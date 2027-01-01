// Standalone localStorage implementation of the Cyber Library state API.
// Same method names/signatures the UI used against the Muse server actions,
// so Book mode, Audio mode, shelf, highlights, notes, progress and
// I Am New beginner progress all persist in the browser — no backend needed.

export interface ShelfRow { itemId: string; status: string; progress: number; chapter: number; updatedAt: string }
export interface HighlightRow { id: number; itemId: string; chapter: number; text: string; createdAt: string }
export interface NoteRow { id: number; itemId: string; chapter: number; text: string; createdAt: string }
export interface HistoryRow { id: number; itemId: string; action: string; createdAt: string }
export interface Daily { dateLabel: string; title: string; body: string; checkpoint: string; done: boolean }
export interface AudioState { mode: string; trackId: string; segment: number; speed: number; queue: string[] }
export interface State {
  shelf: ShelfRow[]; highlights: HighlightRow[]; notes: NoteRow[]; history: HistoryRow[];
  steps: { stepId: string; done: boolean }[]; phases: { phaseId: string; percent: number }[];
  daily: Daily; audio: AudioState;
  beginner: { lessonId: string; done: boolean; updatedAt: string }[]; beginnerLast: string;
}

const KEY = "cyber-library-state-v1";
const DEFAULT_DAILY: Daily = {
  dateLabel: "Fri 1 Jan 2027 · CCNA Month 1, Day 1",
  title: "IPv4 addressing & subnetting troubleshooting",
  body: "15 min IPv4, mask, CIDR (/24, /26) · 20 min network, broadcast, usable range · 15 min private ranges 10/8, 172.16/12, 192.168/16 · 10 min wrong-mask / wrong-gateway faults.\n\nLab: split 192.168.10.0/24 into four /26 subnets — network, broadcast, usable range each. Then diagnose PC 192.168.10.70/26 with gateway 192.168.10.1: .70 is in .64/26 (usable .65–.126), so .1 is outside its subnet.",
  checkpoint: "Host 172.16.5.130/25 — network address, broadcast address, usable host range?",
  done: false,
};
const empty = (): State => ({
  shelf: [], highlights: [], notes: [], history: [], steps: [], phases: [],
  daily: DEFAULT_DAILY, audio: { mode: "book", trackId: "", segment: 0, speed: 1, queue: [] },
  beginner: [], beginnerLast: "",
});

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    return { ...empty(), ...JSON.parse(raw) };
  } catch { return empty(); }
}
function save(s: State) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage full/blocked */ } }
const now = () => new Date().toISOString();
let seq = Date.now();
const nextId = () => ++seq;
function log(s: State, itemId: string, action: string) {
  s.history = [{ id: nextId(), itemId, action, createdAt: now() }, ...s.history].slice(0, 80);
}
const ok = async () => ({ ok: true as const });

export const api = {
  async getState(_args: Record<string, never> = {}): Promise<State> { return load(); },

  async setShelf(a: { itemId: string; status: "saved" | "reading" | "finished"; progress?: number; chapter?: number }) {
    const s = load();
    const row: ShelfRow = { itemId: a.itemId, status: a.status, progress: a.progress ?? 0, chapter: a.chapter ?? 0, updatedAt: now() };
    s.shelf = [row, ...s.shelf.filter(r => r.itemId !== a.itemId)];
    log(s, a.itemId, a.status === "finished" ? "Finished" : a.status === "reading" ? `Reading · ${row.progress}%` : "Saved to shelf");
    save(s); return ok();
  },
  async removeShelf(a: { itemId: string }) {
    const s = load(); s.shelf = s.shelf.filter(r => r.itemId !== a.itemId);
    log(s, a.itemId, "Removed from shelf"); save(s); return ok();
  },
  async addHighlight(a: { itemId: string; chapter: number; text: string }) {
    const s = load();
    s.highlights = [{ id: nextId(), itemId: a.itemId, chapter: a.chapter, text: a.text.slice(0, 600), createdAt: now() }, ...s.highlights];
    log(s, a.itemId, "Highlighted a passage"); save(s); return ok();
  },
  async deleteHighlight(a: { id: number }) {
    const s = load(); s.highlights = s.highlights.filter(r => r.id !== a.id); save(s); return ok();
  },
  async addNote(a: { itemId: string; chapter: number; text: string }) {
    const s = load();
    s.notes = [{ id: nextId(), itemId: a.itemId, chapter: a.chapter, text: a.text.slice(0, 2000), createdAt: now() }, ...s.notes];
    log(s, a.itemId, "Added a note"); save(s); return ok();
  },
  async deleteNote(a: { id: number }) {
    const s = load(); s.notes = s.notes.filter(r => r.id !== a.id); save(s); return ok();
  },
  async toggleStep(a: { stepId: string; done: boolean }) {
    const s = load();
    s.steps = [...s.steps.filter(r => r.stepId !== a.stepId), { stepId: a.stepId, done: a.done }];
    save(s); return ok();
  },
  async setPhasePercent(a: { phaseId: string; percent: number }) {
    const s = load();
    s.phases = [...s.phases.filter(r => r.phaseId !== a.phaseId), { phaseId: a.phaseId, percent: Math.min(100, Math.max(0, a.percent)) }];
    save(s); return ok();
  },
  async setDaily(a: Daily) { const s = load(); s.daily = a; save(s); return ok(); },
  async setAudioState(a: { mode: "book" | "audio"; trackId: string; segment: number; speed: number; queue: string[] }) {
    const s = load(); s.audio = { ...a, queue: a.queue.slice(0, 200) }; save(s); return ok();
  },
  async toggleBeginnerLesson(a: { lessonId: string; done: boolean }) {
    const s = load();
    s.beginner = [...s.beginner.filter(r => r.lessonId !== a.lessonId), { lessonId: a.lessonId, done: a.done, updatedAt: now() }];
    s.beginnerLast = a.lessonId; save(s); return ok();
  },
  async setBeginnerLast(a: { lessonId: string }) {
    const s = load(); s.beginnerLast = a.lessonId; save(s); return ok();
  },
  async importState(a: { json: string }): Promise<{ ok: true; imported: number }> {
    let data: any; try { data = JSON.parse(a.json); } catch { throw new Error("That file is not valid JSON."); }
    const s = load(); let n = 0;
    for (const r of Array.isArray(data.shelf) ? data.shelf : []) if (r?.itemId) {
      s.shelf = [{ itemId: String(r.itemId), status: ["saved", "reading", "finished"].includes(r.status) ? r.status : "saved", progress: Math.min(100, Math.max(0, Number(r.progress) || 0)), chapter: Math.max(0, Number(r.chapter) || 0), updatedAt: now() }, ...s.shelf.filter(x => x.itemId !== String(r.itemId))]; n++;
    }
    for (const h of Array.isArray(data.highlights) ? data.highlights : []) if (h?.itemId && h?.text) { s.highlights.unshift({ id: nextId(), itemId: String(h.itemId), chapter: Number(h.chapter) || 0, text: String(h.text).slice(0, 600), createdAt: now() }); n++; }
    for (const t of Array.isArray(data.notes) ? data.notes : []) if (t?.itemId && t?.text) { s.notes.unshift({ id: nextId(), itemId: String(t.itemId), chapter: Number(t.chapter) || 0, text: String(t.text).slice(0, 2000), createdAt: now() }); n++; }
    for (const r of Array.isArray(data.steps) ? data.steps : []) if (r?.stepId) { s.steps = [...s.steps.filter(x => x.stepId !== String(r.stepId)), { stepId: String(r.stepId), done: !!r.done }]; n++; }
    for (const b of Array.isArray(data.beginner) ? data.beginner : []) if (b?.lessonId) { s.beginner = [...s.beginner.filter(x => x.lessonId !== String(b.lessonId)), { lessonId: String(b.lessonId), done: !!b.done, updatedAt: now() }]; n++; }
    save(s); return { ok: true, imported: n };
  },
};

// Compatibility type helper used by App.tsx: ApiResponse<typeof api, "getState">
export type ApiResponse<T, K extends keyof T> = T[K] extends (...args: any[]) => Promise<infer R> ? R : never;
export type ApiRequest<T, K extends keyof T> = T[K] extends (args: infer A) => any ? A : never;
