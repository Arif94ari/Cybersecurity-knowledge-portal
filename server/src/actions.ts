import { defineAction, z, type ActionsModule, type Ctx } from "@hatch/space-sdk";
import { desc, eq } from "drizzle-orm";
import * as schema from "./schema";

const ok = z.object({ ok: z.literal(true) });
const dailySchema = z.object({ dateLabel: z.string(), title: z.string(), body: z.string(), checkpoint: z.string(), done: z.boolean() });
const DEFAULT_DAILY = {
  dateLabel: "Fri 1 Jan 2027 · CCNA Month 1, Day 1",
  title: "IPv4 addressing & subnetting troubleshooting",
  body: "15 min IPv4, mask, CIDR (/24, /26) · 20 min network, broadcast, usable range · 15 min private ranges 10/8, 172.16/12, 192.168/16 · 10 min wrong-mask / wrong-gateway faults.\n\nLab: split 192.168.10.0/24 into four /26 subnets — network, broadcast, usable range each. Then diagnose PC 192.168.10.70/26 with gateway 192.168.10.1: .70 is in .64/26 (usable .65–.126), so .1 is outside its subnet.",
  checkpoint: "Host 172.16.5.130/25 — network address, broadcast address, usable host range?",
  done: false,
};

async function log(ctx: Ctx, itemId: string, action: string) {
  await ctx.db<typeof schema>().insert(schema.history).values({ itemId, action });
}

export const Actions = {
  getState: defineAction({
    description: "Returns shelf, highlights, notes, history, path steps, phase percents and today's mission.",
    request: z.object({}),
    response: z.object({
      shelf: z.array(z.object({ itemId: z.string(), status: z.string(), progress: z.number(), chapter: z.number(), updatedAt: z.string() })),
      highlights: z.array(z.object({ id: z.number(), itemId: z.string(), chapter: z.number(), text: z.string(), createdAt: z.string() })),
      notes: z.array(z.object({ id: z.number(), itemId: z.string(), chapter: z.number(), text: z.string(), createdAt: z.string() })),
      history: z.array(z.object({ id: z.number(), itemId: z.string(), action: z.string(), createdAt: z.string() })),
      steps: z.array(z.object({ stepId: z.string(), done: z.boolean() })),
      phases: z.array(z.object({ phaseId: z.string(), percent: z.number() })),
      daily: dailySchema,
      audio: z.object({ mode: z.string(), trackId: z.string(), segment: z.number(), speed: z.number(), queue: z.array(z.string()) }),
      beginner: z.array(z.object({ lessonId: z.string(), done: z.boolean(), updatedAt: z.string() })),
      beginnerLast: z.string(),
    }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const [shelf, highlights, notes, history, steps, phases, dailyRows, audioRows, beginnerRows, beginnerStateRows] = await Promise.all([
        db.select().from(schema.shelf).orderBy(desc(schema.shelf.updatedAt)),
        db.select().from(schema.highlights).orderBy(desc(schema.highlights.id)),
        db.select().from(schema.notes).orderBy(desc(schema.notes.id)),
        db.select().from(schema.history).orderBy(desc(schema.history.id)).limit(80),
        db.select().from(schema.steps),
        db.select().from(schema.phaseProgress),
        db.select().from(schema.daily).where(eq(schema.daily.id, 1)),
        db.select().from(schema.audioState).where(eq(schema.audioState.id, 1)),
        db.select().from(schema.beginnerLessons),
        db.select().from(schema.beginnerState).where(eq(schema.beginnerState.id, 1)),
      ]);
      const d = dailyRows[0];
      return {
        shelf: shelf.map(r => ({ itemId: r.itemId, status: r.status, progress: r.progress, chapter: r.chapter, updatedAt: r.updatedAt.toISOString() })),
        highlights: highlights.map(r => ({ id: r.id, itemId: r.itemId, chapter: r.chapter, text: r.text, createdAt: r.createdAt.toISOString() })),
        notes: notes.map(r => ({ id: r.id, itemId: r.itemId, chapter: r.chapter, text: r.text, createdAt: r.createdAt.toISOString() })),
        history: history.map(r => ({ id: r.id, itemId: r.itemId, action: r.action, createdAt: r.createdAt.toISOString() })),
        steps: steps.map(r => ({ stepId: r.stepId, done: r.done === 1 })),
        phases: phases.map(r => ({ phaseId: r.phaseId, percent: r.percent })),
        daily: d ? { dateLabel: d.dateLabel, title: d.title, body: d.body, checkpoint: d.checkpoint, done: d.done === 1 } : DEFAULT_DAILY,
        beginner: beginnerRows.map(r => ({ lessonId: r.lessonId, done: r.done === 1, updatedAt: r.updatedAt.toISOString() })),
        beginnerLast: beginnerStateRows[0]?.lastLessonId ?? "",
        audio: audioRows[0] ? { mode: audioRows[0].mode, trackId: audioRows[0].trackId, segment: audioRows[0].segment, speed: audioRows[0].speed, queue: (() => { try { const q = JSON.parse(audioRows[0].queue); return Array.isArray(q) ? q.map(String).slice(0, 200) : []; } catch { return []; } })() } : { mode: "book", trackId: "", segment: 0, speed: 1, queue: [] },
      };
    },
  }),
  setShelf: defineAction({
    description: "Saves an item to the shelf or marks it finished/reading with progress and chapter.",
    request: z.object({ itemId: z.string().min(1).max(80), status: z.enum(["saved", "reading", "finished"]), progress: z.number().int().min(0).max(100).default(0), chapter: z.number().int().min(0).max(50).default(0) }),
    response: ok,
    async handler(ctx, args): Promise<z.infer<typeof ok>> {
      const db = ctx.db<typeof schema>();
      const existing = await db.select().from(schema.shelf).where(eq(schema.shelf.itemId, args.itemId));
      if (existing[0]) await db.update(schema.shelf).set({ status: args.status, progress: args.progress, chapter: args.chapter, updatedAt: new Date() }).where(eq(schema.shelf.itemId, args.itemId));
      else await db.insert(schema.shelf).values({ itemId: args.itemId, status: args.status, progress: args.progress, chapter: args.chapter });
      await log(ctx, args.itemId, args.status === "finished" ? "Finished" : args.status === "reading" ? `Reading · ${args.progress}%` : "Saved to shelf");
      ctx.invalidateQueries(); return { ok: true };
    },
  }),
  removeShelf: defineAction({
    description: "Removes an item from the shelf.",
    request: z.object({ itemId: z.string().min(1) }), response: ok,
    async handler(ctx, args): Promise<z.infer<typeof ok>> {
      await ctx.db<typeof schema>().delete(schema.shelf).where(eq(schema.shelf.itemId, args.itemId));
      await log(ctx, args.itemId, "Removed from shelf"); ctx.invalidateQueries(); return { ok: true };
    },
  }),
  addHighlight: defineAction({
    description: "Adds a highlight for an item chapter.",
    request: z.object({ itemId: z.string().min(1), chapter: z.number().int().min(0), text: z.string().trim().min(1).max(600) }), response: ok,
    async handler(ctx, args): Promise<z.infer<typeof ok>> {
      await ctx.db<typeof schema>().insert(schema.highlights).values(args);
      await log(ctx, args.itemId, "Highlighted a passage"); ctx.invalidateQueries(); return { ok: true };
    },
  }),
  deleteHighlight: defineAction({
    description: "Deletes a highlight by id.",
    request: z.object({ id: z.number().int() }), response: ok,
    async handler(ctx, args): Promise<z.infer<typeof ok>> {
      await ctx.db<typeof schema>().delete(schema.highlights).where(eq(schema.highlights.id, args.id));
      ctx.invalidateQueries(); return { ok: true };
    },
  }),
  addNote: defineAction({
    description: "Adds a note for an item chapter.",
    request: z.object({ itemId: z.string().min(1), chapter: z.number().int().min(0), text: z.string().trim().min(1).max(2000) }), response: ok,
    async handler(ctx, args): Promise<z.infer<typeof ok>> {
      await ctx.db<typeof schema>().insert(schema.notes).values(args);
      await log(ctx, args.itemId, "Added a note"); ctx.invalidateQueries(); return { ok: true };
    },
  }),
  deleteNote: defineAction({
    description: "Deletes a note by id.",
    request: z.object({ id: z.number().int() }), response: ok,
    async handler(ctx, args): Promise<z.infer<typeof ok>> {
      await ctx.db<typeof schema>().delete(schema.notes).where(eq(schema.notes.id, args.id));
      ctx.invalidateQueries(); return { ok: true };
    },
  }),
  toggleStep: defineAction({
    description: "Marks a learning-path step done or not done.",
    request: z.object({ stepId: z.string().min(1).max(80), done: z.boolean() }), response: ok,
    async handler(ctx, args): Promise<z.infer<typeof ok>> {
      const db = ctx.db<typeof schema>();
      const existing = await db.select().from(schema.steps).where(eq(schema.steps.stepId, args.stepId));
      if (existing[0]) await db.update(schema.steps).set({ done: args.done ? 1 : 0, updatedAt: new Date() }).where(eq(schema.steps.stepId, args.stepId));
      else await db.insert(schema.steps).values({ stepId: args.stepId, done: args.done ? 1 : 0 });
      ctx.invalidateQueries(); return { ok: true };
    },
  }),
  setPhasePercent: defineAction({
    description: "Sets the recorded progress percent for a path phase.",
    request: z.object({ phaseId: z.string().min(1), percent: z.number().min(0).max(100) }), response: ok,
    async handler(ctx, args): Promise<z.infer<typeof ok>> {
      const db = ctx.db<typeof schema>();
      const existing = await db.select().from(schema.phaseProgress).where(eq(schema.phaseProgress.phaseId, args.phaseId));
      if (existing[0]) await db.update(schema.phaseProgress).set({ percent: args.percent, updatedAt: new Date() }).where(eq(schema.phaseProgress.phaseId, args.phaseId));
      else await db.insert(schema.phaseProgress).values({ phaseId: args.phaseId, percent: args.percent });
      ctx.invalidateQueries(); return { ok: true };
    },
  }),
  setDaily: defineAction({
    description: "Updates today's exact 1-hour learning mission.",
    request: z.object({ dateLabel: z.string().trim().min(1).max(120), title: z.string().trim().min(1).max(200), body: z.string().trim().min(1).max(4000), checkpoint: z.string().trim().max(500), done: z.boolean() }),
    response: ok,
    async handler(ctx, args): Promise<z.infer<typeof ok>> {
      const db = ctx.db<typeof schema>();
      const vals = { id: 1, dateLabel: args.dateLabel, title: args.title, body: args.body, checkpoint: args.checkpoint, done: args.done ? 1 : 0, updatedAt: new Date() };
      const existing = await db.select().from(schema.daily).where(eq(schema.daily.id, 1));
      if (existing[0]) await db.update(schema.daily).set(vals).where(eq(schema.daily.id, 1));
      else await db.insert(schema.daily).values(vals);
      ctx.invalidateQueries(); return { ok: true };
    },
  }),
  setAudioState: defineAction({
    description: "Saves audio mode preference, current track, paragraph position, speed and queue.",
    request: z.object({ mode: z.enum(["book", "audio"]), trackId: z.string().max(120), segment: z.number().int().min(0).max(500), speed: z.number().min(0.5).max(2.5), queue: z.array(z.string().max(120)).max(200) }),
    response: ok,
    async handler(ctx, args): Promise<z.infer<typeof ok>> {
      const db = ctx.db<typeof schema>();
      const vals = { id: 1, mode: args.mode, trackId: args.trackId, segment: args.segment, speed: args.speed, queue: JSON.stringify(args.queue), updatedAt: new Date() };
      const existing = await db.select().from(schema.audioState).where(eq(schema.audioState.id, 1));
      if (existing[0]) await db.update(schema.audioState).set(vals).where(eq(schema.audioState.id, 1));
      else await db.insert(schema.audioState).values(vals);
      return { ok: true };
    },
  }),
  toggleBeginnerLesson: defineAction({
    description: "Marks an I Am New beginner lesson done or not done, and remembers it as the last lesson opened.",
    request: z.object({ lessonId: z.string().min(1).max(80), done: z.boolean() }),
    response: ok,
    async handler(ctx, args): Promise<z.infer<typeof ok>> {
      const db = ctx.db<typeof schema>();
      const existing = await db.select().from(schema.beginnerLessons).where(eq(schema.beginnerLessons.lessonId, args.lessonId));
      if (existing[0]) await db.update(schema.beginnerLessons).set({ done: args.done ? 1 : 0, updatedAt: new Date() }).where(eq(schema.beginnerLessons.lessonId, args.lessonId));
      else await db.insert(schema.beginnerLessons).values({ lessonId: args.lessonId, done: args.done ? 1 : 0 });
      const st = await db.select().from(schema.beginnerState).where(eq(schema.beginnerState.id, 1));
      if (st[0]) await db.update(schema.beginnerState).set({ lastLessonId: args.lessonId, updatedAt: new Date() }).where(eq(schema.beginnerState.id, 1));
      else await db.insert(schema.beginnerState).values({ id: 1, lastLessonId: args.lessonId });
      ctx.invalidateQueries(); return { ok: true };
    },
  }),
  setBeginnerLast: defineAction({
    description: "Remembers the last I Am New lesson opened so the learner can continue where they left off.",
    request: z.object({ lessonId: z.string().min(1).max(80) }),
    response: ok,
    async handler(ctx, args): Promise<z.infer<typeof ok>> {
      const db = ctx.db<typeof schema>();
      const st = await db.select().from(schema.beginnerState).where(eq(schema.beginnerState.id, 1));
      if (st[0]) await db.update(schema.beginnerState).set({ lastLessonId: args.lessonId, updatedAt: new Date() }).where(eq(schema.beginnerState.id, 1));
      else await db.insert(schema.beginnerState).values({ id: 1, lastLessonId: args.lessonId });
      ctx.invalidateQueries(); return { ok: true };
    },
  }),
  importState: defineAction({
    description: "Imports shelf, highlights, notes, steps and phase percents from exported JSON, merging by id.",
    request: z.object({ json: z.string().min(2).max(500000) }),
    response: z.object({ ok: z.literal(true), imported: z.number() }),
    async handler(ctx, args): Promise<{ ok: true; imported: number }> {
      let data: any; try { data = JSON.parse(args.json); } catch { throw new Error("That file is not valid JSON."); }
      const db = ctx.db<typeof schema>(); let n = 0;
      for (const s of Array.isArray(data.shelf) ? data.shelf : []) {
        if (!s?.itemId) continue;
        const ex = await db.select().from(schema.shelf).where(eq(schema.shelf.itemId, String(s.itemId)));
        const vals = { itemId: String(s.itemId), status: ["saved","reading","finished"].includes(s.status) ? s.status : "saved", progress: Math.min(100, Math.max(0, Number(s.progress)||0)), chapter: Math.max(0, Number(s.chapter)||0), updatedAt: new Date() };
        if (ex[0]) await db.update(schema.shelf).set(vals).where(eq(schema.shelf.itemId, vals.itemId)); else await db.insert(schema.shelf).values(vals);
        n++;
      }
      for (const h of Array.isArray(data.highlights) ? data.highlights : []) if (h?.itemId && h?.text) { await db.insert(schema.highlights).values({ itemId: String(h.itemId), chapter: Number(h.chapter)||0, text: String(h.text).slice(0,600) }); n++; }
      for (const t of Array.isArray(data.notes) ? data.notes : []) if (t?.itemId && t?.text) { await db.insert(schema.notes).values({ itemId: String(t.itemId), chapter: Number(t.chapter)||0, text: String(t.text).slice(0,2000) }); n++; }
      for (const s of Array.isArray(data.steps) ? data.steps : []) if (s?.stepId) {
        const ex = await db.select().from(schema.steps).where(eq(schema.steps.stepId, String(s.stepId)));
        if (ex[0]) await db.update(schema.steps).set({ done: s.done ? 1 : 0, updatedAt: new Date() }).where(eq(schema.steps.stepId, String(s.stepId)));
        else await db.insert(schema.steps).values({ stepId: String(s.stepId), done: s.done ? 1 : 0 });
        n++;
      }
      for (const b of Array.isArray(data.beginner) ? data.beginner : []) if (b?.lessonId) {
        const ex = await db.select().from(schema.beginnerLessons).where(eq(schema.beginnerLessons.lessonId, String(b.lessonId)));
        if (ex[0]) await db.update(schema.beginnerLessons).set({ done: b.done ? 1 : 0, updatedAt: new Date() }).where(eq(schema.beginnerLessons.lessonId, String(b.lessonId)));
        else await db.insert(schema.beginnerLessons).values({ lessonId: String(b.lessonId), done: b.done ? 1 : 0 });
        n++;
      }
      ctx.invalidateQueries(); return { ok: true, imported: n };
    },
  }),
} satisfies ActionsModule;
