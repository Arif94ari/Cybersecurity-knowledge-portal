import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SafeAreaTopScrim } from "@hatch/space-sdk/client";
import { BookOpen, Bookmark, BookmarkCheck, Check, ChevronLeft, ChevronRight, Download, ExternalLink, FileText, Flag, GraduationCap, Headphones, Highlighter, Home, Library, ListChecks, NotebookPen, Play, Route, Search, ShieldCheck, Sparkles, Target, Trash2, Upload, X } from "lucide-react";
import { api, type ApiResponse } from "./api";
import { GUIDES, ITEMS, PATHS, PHASES, REPORTS, type Item } from "./data";
import { AudioHome, FullPlayer, MiniPlayer, buildTracks, usePlayer } from "./Audio";
import { BeginnerTab } from "./Beginner";
import { BEGINNER_LESSONS } from "./beginnerData";

type State = ApiResponse<typeof api, "getState">;
type Tab = "home" | "new" | "browse" | "paths" | "reports" | "shelf";
const itemById = (id: string) => ITEMS.find(i => i.id === id);
const phaseName = (id: string) => PHASES.find(p => p.id === id)?.name ?? id;

function Cover({ item, big }: { item: Item; big?: boolean }) {
  return (
    <div aria-hidden className="relative shrink-0 overflow-hidden rounded-xl" style={{ width: big ? 132 : 84, height: big ? 188 : 120, background: `linear-gradient(150deg,hsl(${item.hue} 65% 32%),hsl(${item.hue + 40} 70% 14%) 70%)` }}>
      <div className="absolute inset-0 opacity-25" style={{ background: "repeating-linear-gradient(115deg,transparent 0 14px,rgba(255,255,255,.14) 14px 15px)" }} />
      <div className="absolute inset-x-0 bottom-0 p-2.5">
        <p className="text-[9px] font-bold uppercase tracking-[.14em] text-white/70">{item.category}</p>
        <p className={`serif font-semibold leading-tight text-white ${big ? "text-lg" : "text-[13px]"}`}>{item.title}</p>
        <p className="mt-1 text-[9px] uppercase tracking-wide text-white/60">{item.author.split("·")[0]}</p>
      </div>
      <ShieldCheck className="absolute right-2 top-2 h-4 w-4 text-white/70" />
    </div>
  );
}
function AccessBadge({ access }: { access: Item["access"] }) {
  const color = access === "Read here" ? "bg-[var(--accent)] text-[var(--on-accent)]" : access === "Open official" ? "bg-sky-500/20 text-sky-300" : access === "Preview" ? "bg-amber-500/20 text-amber-300" : "bg-white/10 text-[var(--dim)]";
  return <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${color}`}>{access}</span>;
}
function Bar({ pct, color }: { pct: number; color?: string }) {
  return <div className="h-1.5 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}><div className="h-full rounded-full transition-all" style={{ width: `${Math.min(100, Math.max(0, pct))}%`, background: color ?? "var(--accent)" }} /></div>;
}

export function App() {
  const qc = useQueryClient();
  const stateQ = useQuery({ queryKey: ["state"], queryFn: () => api.getState({}) });
  const [tab, setTab] = useState<Tab>("home");
  const [detail, setDetail] = useState<Item | null>(null);
  const [reader, setReader] = useState<{ item: Item; chapter: number } | null>(null);
  const [notice, setNotice] = useState("");
  const invalidate = () => qc.invalidateQueries({ queryKey: ["state"] });
  const mut = (fn: (a: any) => Promise<any>, msg?: string) => ({
    mutationFn: fn,
    onSuccess: () => { invalidate(); if (msg) setNotice(msg); },
    onError: (e: Error) => setNotice(e.message),
  });
  const setShelf = useMutation(mut((a: any) => api.setShelf(a)));
  const removeShelf = useMutation(mut((a: any) => api.removeShelf(a), "Removed from shelf."));
  const addHighlight = useMutation(mut((a: any) => api.addHighlight(a), "Highlight saved."));
  const deleteHighlight = useMutation(mut((a: any) => api.deleteHighlight(a)));
  const addNote = useMutation(mut((a: any) => api.addNote(a), "Note saved."));
  const deleteNote = useMutation(mut((a: any) => api.deleteNote(a)));
  const toggleStep = useMutation(mut((a: any) => api.toggleStep(a)));
  const setPhase = useMutation(mut((a: any) => api.setPhasePercent(a)));
  const setDaily = useMutation(mut((a: any) => api.setDaily(a), "Today's mission updated."));
  const importState = useMutation(mut((a: any) => api.importState(a)));
  const setAudioState = useMutation({ mutationFn: (a: any) => api.setAudioState(a) });
  const toggleBeginner = useMutation(mut((a: any) => api.toggleBeginnerLesson(a)));
  const setBeginnerLast = useMutation(mut((a: any) => api.setBeginnerLast(a)));
  const [mode, setModeState] = useState<"book" | "audio">(() => { try { return localStorage.getItem("cyber-library-mode") === "audio" ? "audio" : "book"; } catch { return "book"; } });
  const [fullPlayer, setFullPlayer] = useState(false);
  const tracks = useMemo(() => buildTracks(stateQ.data?.daily ?? { dateLabel: "", title: "Today's mission", body: "", checkpoint: "" }), [stateQ.data?.daily]);
  const player = usePlayer({
    tracks,
    initial: stateQ.data?.audio ?? { trackId: "", segment: 0, speed: 1, queue: [] },
    onPersist: (trackId, segment, speed, queue) => setAudioState.mutate({ mode, trackId, segment, speed, queue }),
    onGuideProgress: (itemId, chapter, total, finished) => setShelf.mutate({ itemId, status: finished && chapter === total - 1 ? "finished" : "reading", progress: finished && chapter === total - 1 ? 100 : Math.round((chapter + 1) / total * 100), chapter }),
    onBeginnerProgress: (lessonId, finished) => { if (finished) toggleBeginner.mutate({ lessonId, done: true }); else setBeginnerLast.mutate({ lessonId }); },
  });
  const setMode = (m: "book" | "audio") => {
    setModeState(m);
    try { localStorage.setItem("cyber-library-mode", m); } catch { /* ignore */ }
    setAudioState.mutate({ mode: m, trackId: player.track?.id ?? "", segment: player.segment, speed: player.speed, queue: player.queue.map(t => t.id) });
    window.scrollTo({ top: 0 });
  };
  // Restore saved mode from server once, if this device has no preference yet
  const restoredMode = useRef(false);
  useEffect(() => {
    if (restoredMode.current || !stateQ.data) return;
    restoredMode.current = true;
    try {
      if (!localStorage.getItem("cyber-library-mode") && stateQ.data.audio.mode === "audio") setModeState("audio");
    } catch { /* ignore */ }
  }, [stateQ.data]);

  const state: State | undefined = stateQ.data;
  const shelfMap = useMemo(() => new Map((state?.shelf ?? []).map(s => [s.itemId, s])), [state]);
  const phasePct = (id: string) => state?.phases.find(p => p.phaseId === id)?.percent ?? PHASES.find(p => p.id === id)?.baseline ?? 0;
  const openReader = (item: Item, chapter?: number) => {
    const saved = shelfMap.get(item.id);
    setReader({ item, chapter: chapter ?? saved?.chapter ?? 0 });
    setDetail(null);
  };

  const listenLesson = (lessonId: string) => {
    const list = tracks.filter(t => t.kind === "I Am New lesson");
    const idx = list.findIndex(t => t.beginnerLessonId === lessonId);
    if (idx >= 0) { player.playQueue(list, idx); setMode("audio"); setFullPlayer(true); }
  };

  if (stateQ.isPending) return <div className="grid min-h-screen place-items-center bg-[var(--bg)] text-[var(--dim)]">Opening your library…</div>;
  if (stateQ.error || !state) return <div className="grid min-h-screen place-items-center bg-[var(--bg)] px-6 text-center"><div><p className="font-bold">Couldn't open the library.</p><button className="mt-4 rounded-full bg-[var(--accent)] px-5 py-2 font-bold text-[var(--on-accent)]" onClick={() => stateQ.refetch()}>Try again</button></div></div>;

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      <main className={`mx-auto w-full max-w-6xl px-4 pt-4 sm:px-6 ${player.track ? "pb-48" : "pb-28"}`}>
        <div className="sticky top-2 z-30 mb-6 flex justify-center pt-safe">
          <div role="tablist" aria-label="Book or Audio mode" className="grid w-full max-w-sm grid-cols-2 rounded-full bg-[var(--surface2)] p-1.5 shadow-xl ring-1 ring-[var(--border)]">
            <button role="tab" aria-selected={mode === "book"} aria-label="Book mode" onClick={() => setMode("book")}
              className={`flex items-center justify-center gap-2 rounded-full py-3 text-sm font-extrabold transition ${mode === "book" ? "bg-[var(--accent)] text-[var(--on-accent)]" : "text-[var(--dim)]"}`}>
              <BookOpen className="h-5 w-5" /> Book
            </button>
            <button role="tab" aria-selected={mode === "audio"} aria-label="Audio mode" onClick={() => setMode("audio")}
              className={`flex items-center justify-center gap-2 rounded-full py-3 text-sm font-extrabold transition ${mode === "audio" ? "bg-[var(--accent)] text-[var(--on-accent)]" : "text-[var(--dim)]"}`}>
              <Headphones className="h-5 w-5" /> Audio
            </button>
          </div>
        </div>
        {mode === "audio" ? <AudioHome tracks={tracks} player={player} phasePct={phasePct} openFull={() => setFullPlayer(true)} beginnerDone={new Set(state.beginner.filter(b => b.done).map(b => b.lessonId))} /> : <>
        {tab === "home" && <HomeTab state={state} shelfMap={shelfMap} phasePct={phasePct} go={setTab} open={setDetail} read={openReader} setDaily={setDaily} />}
        {tab === "new" && <BeginnerTab beginner={state.beginner} beginnerLast={state.beginnerLast} toggleLesson={toggleBeginner} setLast={setBeginnerLast} listenLesson={listenLesson} goPaths={() => setTab("paths")} />}
        {tab === "browse" && <BrowseTab shelfMap={shelfMap} open={setDetail} />}
        {tab === "paths" && <PathsTab state={state} phasePct={phasePct} toggleStep={toggleStep} setPhase={setPhase} open={setDetail} />}
        {tab === "reports" && <ReportsTab />}
        {tab === "shelf" && <ShelfTab state={state} open={setDetail} read={openReader} removeShelf={removeShelf} deleteHighlight={deleteHighlight} deleteNote={deleteNote} importState={importState} setNotice={setNotice} />}
        </>}
        <footer className="mt-14 border-t border-[var(--border)] pt-5 text-center">
          <p className="text-sm font-bold tracking-wide text-[var(--dim)]">Created by <span className="text-[var(--text)]">Mohammed Arif HAMEED</span></p>
          <p className="mt-1 text-xs text-[var(--dim)]">Cyber Library · Learn cybersecurity from basic to pro · Book &amp; Audio</p>
        </footer>
      </main>

      {notice && <div role="status" className="fixed inset-x-4 bottom-24 z-50 mx-auto max-w-md rounded-xl bg-[var(--surface2)] px-4 py-3 text-sm shadow-xl ring-1 ring-[var(--border)]"><span>{notice}</span><button aria-label="Dismiss notice" className="float-right ml-3" onClick={() => setNotice("")}><X className="h-4 w-4" /></button></div>}

      {mode === "audio" ? (
      <nav aria-label="Audio sections" className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-[var(--bg)]/95 pb-safe backdrop-blur">
        <div className="mx-auto grid max-w-xl grid-cols-5">
          {([["audio-listen", Headphones, "Listen"], ["audio-new", GraduationCap, "I Am New"], ["audio-playlists", Route, "Playlists"], ["audio-reports", FileText, "Briefings"], ["audio-queue", ListChecks, "Queue"]] as const).map(([id, Icon, label]) => (
            <button key={id} aria-label={label} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })} className="flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-semibold text-[var(--dim)]">
              <Icon className="h-5 w-5" />{label}
            </button>
          ))}
        </div>
      </nav>) : (
      <nav aria-label="Library sections" className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-[var(--bg)]/95 pb-safe backdrop-blur">
        <div className="mx-auto grid max-w-xl grid-cols-6">
          {([["home", Home, "Home"], ["new", GraduationCap, "I Am New"], ["browse", Library, "Browse"], ["paths", Route, "Paths"], ["reports", FileText, "Reports"], ["shelf", Bookmark, "My Shelf"]] as const).map(([id, Icon, label]) => (
            <button key={id} aria-label={label} aria-current={tab === id ? "page" : undefined} onClick={() => setTab(id)} className={`flex flex-col items-center gap-0.5 px-0.5 py-2.5 text-[10px] font-semibold leading-tight ${tab === id ? "text-[var(--accent)]" : "text-[var(--dim)]"}`}>
              <Icon className="h-5 w-5" />{label}
            </button>
          ))}
        </div>
      </nav>)}

      <MiniPlayer player={player} openFull={() => setFullPlayer(true)} bottomClass="bottom-safe-offset-20" />
      {fullPlayer && player.track && <FullPlayer player={player} close={() => setFullPlayer(false)} />}
      {detail && <Detail item={detail} shelf={shelfMap.get(detail.id)} close={() => setDetail(null)} read={() => openReader(detail)}
        listen={() => { const list = tracks.filter(t => t.itemId === detail.id); if (list.length) { player.playQueue(list); setDetail(null); setMode("audio"); setFullPlayer(true); } }}
        save={() => setShelf.mutate({ itemId: detail.id, status: "saved", progress: shelfMap.get(detail.id)?.progress ?? 0, chapter: shelfMap.get(detail.id)?.chapter ?? 0 })}
        finish={() => setShelf.mutate({ itemId: detail.id, status: "finished", progress: 100, chapter: shelfMap.get(detail.id)?.chapter ?? 0 })}
        remove={() => { removeShelf.mutate({ itemId: detail.id }); setDetail(null); }} />}
      {reader && <Reader item={reader.item} chapter={reader.chapter} setChapter={(c: number) => setReader({ item: reader.item, chapter: c })}
        close={() => setReader(null)} setShelf={setShelf} addHighlight={addHighlight} addNote={addNote}
        highlights={state.highlights.filter(h => h.itemId === reader.item.id)} notes={state.notes.filter(n => n.itemId === reader.item.id)} />}
    </div>
  );
}

function HomeTab({ state, shelfMap, phasePct, go, open, read, setDaily }: any) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(state.daily);
  const continuing = state.shelf.filter((s: any) => s.status !== "finished" && s.progress > 0).map((s: any) => ({ s, item: itemById(s.itemId) })).filter((x: any) => x.item);
  const readHere = ITEMS.filter(i => i.access === "Read here");
  const currentPhase = PHASES.find(p => phasePct(p.id) < 100) ?? PHASES[0]!;
  const forPhase = ITEMS.filter(i => i.phase === currentPhase.id);
  const overall = PHASES.reduce((a, p) => a + phasePct(p.id), 0) / PHASES.length;
  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[var(--accent)]">Data + AI Security Architect · 1 hour a day</p>
        <h1 className="serif mt-1 text-4xl font-semibold leading-tight">Today, learn the<br />exact thing.</h1>
        <p className="mt-2 max-w-xl text-sm text-[var(--dim)]">{ITEMS.length} curated entries · {readHere.length} read here · {ITEMS.filter(i => i.access === "Open official").length} open official · 9 phase paths. No pirated text — commercial books are catalogue entries, open material links to its source.</p>
      </header>

      <section aria-label="I Am New — beginner journey" className="rounded-3xl bg-gradient-to-br from-sky-500/25 via-[var(--surface)] to-[var(--surface)] p-5 ring-1 ring-sky-400/30 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="max-w-xl">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-300"><GraduationCap className="h-4 w-4" /> I Am New · basic to pro</p>
            <h2 className="serif mt-2 text-2xl font-semibold sm:text-3xl">Complete beginner? Learn cybersecurity from zero.</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--dim)]">9 levels, {BEGINNER_LESSONS.length} small concepts, about 60 minutes of listening per level — computer basics, networking, security, Linux & Windows, web, cloud & identity, DLP/Purview, AI security and career roadmap — leading into your 9-phase pro path. Read or listen.</p>
          </div>
          <p className="rounded-full bg-black/25 px-4 py-2 text-sm font-extrabold">{Math.round(state.beginner.filter((b: any) => b.done).length / BEGINNER_LESSONS.length * 100)}% done</p>
        </div>
        <div className="mt-4"><Bar pct={state.beginner.filter((b: any) => b.done).length / BEGINNER_LESSONS.length * 100} color="#38bdf8" /></div>
        <button className="mt-4 flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-extrabold text-[var(--on-accent)]" onClick={() => go("new")}>
          <GraduationCap className="h-5 w-5" /> {state.beginner.some((b: any) => b.done) ? "Continue I Am New" : "Start I Am New — Level 0"}
        </button>
      </section>

      <section aria-label="Today's mission" className="rounded-3xl bg-gradient-to-br from-emerald-500/25 via-[var(--surface)] to-[var(--surface)] p-5 ring-1 ring-emerald-400/30 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--accent)]"><Target className="h-4 w-4" /> Today's 1-hour mission</p>
          <p className="mt-1 text-xs text-[var(--dim)]">{state.daily.dateLabel}</p></div>
          <button className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold" onClick={() => { setForm(state.daily); setEditing(!editing); }}>{editing ? "Cancel" : "Update"}</button>
        </div>
        {!editing ? <>
          <h2 className="serif mt-3 text-2xl font-semibold sm:text-3xl">{state.daily.title}</h2>
          <p className="mt-3 whitespace-pre-line text-sm leading-6 text-[var(--text)]/90">{state.daily.body}</p>
          {state.daily.checkpoint && <div className="mt-4 rounded-2xl bg-black/25 p-4"><p className="text-xs font-bold uppercase tracking-widest text-[var(--amber)]">Checkpoint — answer before you finish</p><p className="serif mt-1 text-lg">{state.daily.checkpoint}</p></div>}
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 font-bold text-[var(--on-accent)]" onClick={() => { const g = itemById("g-subnet"); if (g) read(g); }}><Play className="h-4 w-4" /> Start subnetting guide</button>
            <button aria-pressed={state.daily.done} className={`flex items-center gap-2 rounded-full px-5 py-2.5 font-bold ring-1 ring-[var(--border)] ${state.daily.done ? "bg-emerald-500/20 text-emerald-300" : ""}`} onClick={() => setDaily.mutate({ ...state.daily, done: !state.daily.done })}><Check className="h-4 w-4" /> {state.daily.done ? "Done today ✓" : "Mark done"}</button>
          </div>
        </> : <form className="mt-4 space-y-3" onSubmit={e => { e.preventDefault(); setDaily.mutate(form); setEditing(false); }}>
          <label className="block text-xs font-bold">Date / label<input aria-label="Mission date label" className="mt-1 w-full rounded-xl bg-[var(--bg)] px-3 py-2.5 ring-1 ring-[var(--border)]" value={form.dateLabel} onChange={e => setForm({ ...form, dateLabel: e.target.value })} /></label>
          <label className="block text-xs font-bold">Title<input aria-label="Mission title" className="mt-1 w-full rounded-xl bg-[var(--bg)] px-3 py-2.5 ring-1 ring-[var(--border)]" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></label>
          <label className="block text-xs font-bold">Plan<textarea aria-label="Mission plan" rows={5} className="mt-1 w-full rounded-xl bg-[var(--bg)] px-3 py-2.5 ring-1 ring-[var(--border)]" value={form.body} onChange={e => setForm({ ...form, body: e.target.value })} /></label>
          <label className="block text-xs font-bold">Checkpoint<input aria-label="Mission checkpoint" className="mt-1 w-full rounded-xl bg-[var(--bg)] px-3 py-2.5 ring-1 ring-[var(--border)]" value={form.checkpoint} onChange={e => setForm({ ...form, checkpoint: e.target.value })} /></label>
          <button className="rounded-full bg-[var(--accent)] px-5 py-2.5 font-bold text-[var(--on-accent)]" type="submit">Save mission</button>
        </form>}
      </section>

      <section aria-label="Path progress">
        <div className="flex items-end justify-between"><h2 className="text-lg font-extrabold">Your 9-phase path</h2><span className="text-sm text-[var(--dim)]">{overall.toFixed(1)}% overall</span></div>
        <div className="mt-3 grid grid-cols-3 gap-2.5 lg:grid-cols-9">
          {PHASES.map(p => <button key={p.id} onClick={() => go("paths")} className=" rounded-2xl bg-[var(--surface)] p-4 text-left ring-1 ring-[var(--border)]">
            <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: p.color }}>Phase {p.n}</p>
            <p className="mt-1 font-extrabold leading-tight">{p.name}</p><p className="mt-0.5 text-[11px] leading-tight text-[var(--dim)]">{p.sub}</p>
            <div className="mt-3"><Bar pct={phasePct(p.id)} color={p.color} /></div><p className="mt-1.5 text-xs font-bold">{phasePct(p.id)}%</p>
          </button>)}
        </div>
      </section>

      {continuing.length > 0 && <section aria-label="Continue reading"><h2 className="text-lg font-extrabold">Continue reading</h2>
        <div className="mt-3 space-y-2">{continuing.map(({ s, item }: any) => <button key={s.itemId} onClick={() => item.guide ? read(item) : open(item)} className="flex w-full items-center gap-4 rounded-2xl bg-[var(--surface)] p-3 text-left ring-1 ring-[var(--border)]"><Cover item={item} /><div className="min-w-0 flex-1"><p className="font-bold leading-tight">{item.title}</p><p className="mt-1 text-xs text-[var(--dim)]">Chapter {s.chapter + 1} · {s.progress}%</p><div className="mt-2"><Bar pct={s.progress} /></div></div><ChevronRight className="h-5 w-5 shrink-0 text-[var(--dim)]" /></button>)}</div>
      </section>}

      <Row title="Read here — original guides" items={readHere} open={open} shelfMap={shelfMap} />
      <Row title={`For your current phase: ${currentPhase.name}`} items={forPhase} open={open} shelfMap={shelfMap} />
      <Row title="Open official references" items={ITEMS.filter(i => i.access === "Open official")} open={open} shelfMap={shelfMap} />
    </div>
  );
}
function Row({ title, items, open, shelfMap }: any) {
  return <section aria-label={title}><h2 className="text-lg font-extrabold">{title}</h2>
    <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-8">
      {items.map((item: Item) => <button key={item.id} onClick={() => open(item)} className="text-left">
        <Cover item={item} /><p className="mt-2 line-clamp-2 text-xs font-bold leading-tight">{item.title}</p>
        <p className="mt-0.5 text-[10px] uppercase tracking-wide text-[var(--dim)]">{shelfMap.get(item.id) ? `${shelfMap.get(item.id).status} · ` : ""}{item.access}</p>
      </button>)}
    </div></section>;
}

function BrowseTab({ shelfMap, open }: any) {
  const [q, setQ] = useState(""); const [access, setAccess] = useState("All"); const [cat, setCat] = useState("All");
  const [level, setLevel] = useState("All"); const [phase, setPhase] = useState("All"); const [year, setYear] = useState("All");
  const cats = ["All", ...Array.from(new Set(ITEMS.map(i => i.category)))];
  const years = ["All", ...Array.from(new Set(ITEMS.map(i => String(i.year)))).sort().reverse()];
  const results = useMemo(() => {
    const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
    return ITEMS.filter(i => {
      const hay = `${i.title} ${i.author} ${i.category} ${phaseName(i.phase)} ${i.tags.join(" ")}`.toLowerCase();
      return tokens.every(t => hay.includes(t))
        && (access === "All" || i.access === access) && (cat === "All" || i.category === cat)
        && (level === "All" || i.level === level) && (phase === "All" || i.phase === phase)
        && (year === "All" || String(i.year) === year);
    });
  }, [q, access, cat, level, phase, year]);
  const sel = "rounded-full bg-[var(--surface)] px-3 py-2 text-xs font-bold ring-1 ring-[var(--border)]";
  return <div className="space-y-5">
    <header><h1 className="serif text-3xl font-semibold">Browse the library</h1>
    <p className="mt-1 text-sm text-[var(--dim)]">Exact search — every word must match. Counts are honest, including zero.</p></header>
    <label className="flex items-center gap-2 rounded-2xl bg-[var(--surface)] px-4 py-1 ring-1 ring-[var(--border)] focus-within:ring-[var(--accent)]">
      <Search className="h-5 w-5 shrink-0 text-[var(--dim)]" />
      <input aria-label="Search title, author, topic or tag" placeholder="Search: purview dlp, ccna subnetting, prompt injection…" className="w-full bg-transparent py-3 outline-none" value={q} onChange={e => setQ(e.target.value)} />
      {q && <button aria-label="Clear search" onClick={() => setQ("")}><X className="h-5 w-5" /></button>}
    </label>
    <div className="flex flex-wrap gap-2">
      <select aria-label="Filter by access" className={sel} value={access} onChange={e => setAccess(e.target.value)}>{["All", "Read here", "Open official", "Preview", "Catalogue / buy"].map(x => <option key={x}>{x}</option>)}</select>
      <select aria-label="Filter by category" className={sel} value={cat} onChange={e => setCat(e.target.value)}>{cats.map(x => <option key={x}>{x}</option>)}</select>
      <select aria-label="Filter by level" className={sel} value={level} onChange={e => setLevel(e.target.value)}>{["All", "Foundation", "Intermediate", "Advanced", "Expert"].map(x => <option key={x}>{x}</option>)}</select>
      <select aria-label="Filter by phase" className={sel} value={phase} onChange={e => setPhase(e.target.value)}><option value="All">All phases</option>{PHASES.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
      <select aria-label="Filter by year" className={sel} value={year} onChange={e => setYear(e.target.value)}>{years.map(x => <option key={x}>{x}</option>)}</select>
    </div>
    <p role="status" className="text-sm font-bold">{results.length} {results.length === 1 ? "result" : "results"}{q && <> for “{q}”</>}</p>
    {results.length === 0 ? <div className="rounded-3xl bg-[var(--surface)] p-8 text-center ring-1 ring-[var(--border)]">
      <p className="serif text-2xl">0 results — honestly.</p>
      <p className="mx-auto mt-2 max-w-sm text-sm text-[var(--dim)]">Nothing in the curated catalogue matches every word and filter. Try fewer words — this library would rather show zero than pad results with irrelevant titles.</p>
      <button className="mt-4 rounded-full bg-[var(--accent)] px-5 py-2.5 font-bold text-[var(--on-accent)]" onClick={() => { setQ(""); setAccess("All"); setCat("All"); setLevel("All"); setPhase("All"); setYear("All"); }}>Clear all filters</button>
    </div> : <div className="grid gap-3 sm:grid-cols-2">
      {results.map(item => <button key={item.id} onClick={() => open(item)} className="flex gap-4 rounded-3xl bg-[var(--surface)] p-4 text-left ring-1 ring-[var(--border)]">
        <Cover item={item} /><div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5"><AccessBadge access={item.access} /><span className="text-[10px] font-bold uppercase tracking-wide text-[var(--dim)]">{phaseName(item.phase)} · {item.level} · {item.year}</span></div>
          <p className="mt-1.5 font-extrabold leading-tight">{item.title}</p>
          <p className="text-xs text-[var(--dim)]">{item.author}</p>
          <p className="mt-1.5 line-clamp-3 text-xs leading-5 text-[var(--dim)]">{item.desc}</p>
          {shelfMap.get(item.id) && <p className="mt-1.5 text-xs font-bold text-[var(--accent)]">On your shelf · {shelfMap.get(item.id).status} {shelfMap.get(item.id).progress}%</p>}
        </div></button>)}
    </div>}
  </div>;
}

function PathsTab({ state, phasePct, toggleStep, setPhase, open }: any) {
  const [active, setActive] = useState(PATHS[0]!.phase);
  const doneSet = new Set(state.steps.filter((s: any) => s.done).map((s: any) => s.stepId));
  const path = PATHS.find(p => p.phase === active)!;
  const phase = PHASES.find(p => p.id === active)!;
  const stepPct = Math.round(path.steps.filter(s => doneSet.has(s.id)).length / path.steps.length * 100);
  return <div className="space-y-5">
    <header><h1 className="serif text-3xl font-semibold">One path. Nine phases.</h1>
    <p className="mt-1 text-sm text-[var(--dim)]">CCNA → SC-401 → SecAI+ → SC-300 → CISSP → SC-500 → SC-100 → CCSP → principal portfolio. Tick steps as you finish them; adjust recorded % to match your course progress.</p></header>
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Phases">
      {PHASES.map(p => <button key={p.id} role="tab" aria-selected={active === p.id} onClick={() => setActive(p.id)} className={`shrink-0 rounded-full px-4 py-2 text-xs font-extrabold ring-1 ${active === p.id ? "bg-[var(--accent)] text-[var(--on-accent)] ring-transparent" : "bg-[var(--surface)] ring-[var(--border)]"}`}>{p.n}. {p.name} · {phasePct(p.id)}%</button>)}
    </div>
    <section className="rounded-3xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
      <p className="text-xs font-bold uppercase tracking-widest" style={{ color: phase.color }}>Phase {phase.n} · {phase.sub}</p>
      <h2 className="serif mt-1 text-3xl font-semibold">{phase.name}</h2>
      <p className="mt-2 text-sm leading-6 text-[var(--dim)]">{path.goal}</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div><div className="flex justify-between text-xs font-bold"><span>Recorded progress</span><span>{phasePct(active)}%</span></div><div className="mt-1.5"><Bar pct={phasePct(active)} color={phase.color} /></div>
          <label className="mt-2 block text-xs text-[var(--dim)]">Adjust recorded %<input aria-label={`Recorded progress percent for ${phase.name}`} type="range" min={0} max={100} step={0.5} value={phasePct(active)} onChange={e => setPhase.mutate({ phaseId: active, percent: Number(e.target.value) })} className="w-full accent-emerald-400" /></label></div>
        <div><div className="flex justify-between text-xs font-bold"><span>Path steps done</span><span>{path.steps.filter(s => doneSet.has(s.id)).length}/{path.steps.length} · {stepPct}%</span></div><div className="mt-1.5"><Bar pct={stepPct} color={phase.color} /></div>
          <p className="mt-2 text-xs text-[var(--dim)]">Steps are your checklist here; recorded % mirrors your course progress (e.g. SC-401 21.5%, SecAI+ 8%).</p></div>
      </div>
    </section>
    <ol className="space-y-2">
      {path.steps.map((s, idx) => { const done = doneSet.has(s.id); const linked = s.item ? itemById(s.item) : undefined; return (
        <li key={s.id} className="flex gap-3 rounded-3xl bg-[var(--surface)] p-4 ring-1 ring-[var(--border)]">
          <button aria-label={`${done ? "Unmark" : "Mark done"}: ${s.title}`} aria-pressed={done} onClick={() => toggleStep.mutate({ stepId: s.id, done: !done })}
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ring-2 ${done ? "bg-[var(--accent)] text-[var(--on-accent)] ring-transparent" : "ring-[var(--border)] text-[var(--dim)]"}`}>{done ? <Check className="h-5 w-5" /> : <span className="text-xs font-extrabold">{idx + 1}</span>}</button>
          <div className="min-w-0 flex-1">
            <p className={`font-extrabold leading-tight ${done ? "text-[var(--dim)] line-through" : ""}`}>{s.title}</p>
            <p className="mt-1 text-sm leading-6 text-[var(--dim)]">{s.detail}</p>
            {linked && <button className="mt-2 flex items-center gap-1.5 text-xs font-extrabold text-[var(--accent)]" onClick={() => open(linked)}><BookOpen className="h-3.5 w-3.5" /> {linked.title} · {linked.access}</button>}
          </div></li>); })}
    </ol>
  </div>;
}

function ReportsTab() {
  const [kind, setKind] = useState("All");
  const kinds = ["All", ...Array.from(new Set(REPORTS.map(r => r.kind)))];
  const list = REPORTS.filter(r => kind === "All" || r.kind === kind);
  return <div className="space-y-5">
    <header><h1 className="serif text-3xl font-semibold">Reports & patterns</h1>
    <p className="mt-1 text-sm text-[var(--dim)]">Bug-bounty patterns and threat-intel themes, summarised in our own words with the lesson for your path. Full reports stay at their source.</p></header>
    <div className="flex flex-wrap gap-2">{kinds.map(k => <button key={k} aria-pressed={kind === k} onClick={() => setKind(k)} className={`rounded-full px-4 py-2 text-xs font-extrabold ring-1 ${kind === k ? "bg-[var(--accent)] text-[var(--on-accent)] ring-transparent" : "bg-[var(--surface)] ring-[var(--border)]"}`}>{k}</button>)}</div>
    <p role="status" className="text-sm font-bold">{list.length} reports</p>
    <div className="grid gap-3 sm:grid-cols-2">{list.map(r => <article key={r.id} className="rounded-3xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
      <div className="flex flex-wrap gap-1.5 text-[10px] font-bold uppercase tracking-wide"><span className="rounded-full bg-rose-500/20 px-2 py-0.5 text-rose-300">{r.kind}</span><span className="rounded-full bg-white/10 px-2 py-0.5 text-[var(--dim)]">{phaseName(r.phase)}</span><span className="rounded-full bg-white/10 px-2 py-0.5 text-[var(--dim)]">{r.date}</span></div>
      <h2 className="serif mt-2.5 text-xl font-semibold leading-tight">{r.title}</h2>
      <p className="mt-2 text-sm leading-6 text-[var(--dim)]">{r.summary}</p>
      <div className="mt-3 rounded-2xl bg-black/20 p-3.5"><p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[var(--amber)]"><Sparkles className="h-3.5 w-3.5" /> Lesson for your path</p><p className="mt-1 text-sm leading-6">{r.lesson}</p></div>
      <p className="mt-3 text-xs text-[var(--dim)]">{r.source}</p>
      {r.url && <a href={r.url} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm font-extrabold text-[var(--accent)]">Original source <ExternalLink className="h-4 w-4" /></a>}
    </article>)}</div>
  </div>;
}

function ShelfTab({ state, open, read, removeShelf, deleteHighlight, deleteNote, importState, setNotice }: any) {
  const [view, setView] = useState<"saved" | "finished" | "highlights" | "notes" | "history">("saved");
  const fileRef = useRef<HTMLInputElement>(null);
  const saved = state.shelf.filter((s: any) => s.status !== "finished");
  const finished = state.shelf.filter((s: any) => s.status === "finished");
  const exportJson = () => {
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), shelf: state.shelf, highlights: state.highlights, notes: state.notes, steps: state.steps, phases: state.phases, daily: state.daily, beginner: state.beginner, beginnerLast: state.beginnerLast }, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "cyber-library-export.json"; a.click(); URL.revokeObjectURL(a.href);
    setNotice("Export downloaded.");
  };
  const onImport = async (f: File | undefined) => {
    if (!f) return;
    const text = await f.text();
    importState.mutate({ json: text }, { onSuccess: (r: any) => setNotice(`Imported ${r.imported} records.`) });
  };
  const tabs = [["saved", `Saved (${saved.length})`], ["finished", `Finished (${finished.length})`], ["highlights", `Highlights (${state.highlights.length})`], ["notes", `Notes (${state.notes.length})`], ["history", "History"]] as const;
  const shelfList = (list: any[]) => list.length === 0
    ? <Empty text={view === "finished" ? "Nothing finished yet. Finish a guide and it lands here." : "Your shelf is empty. Save anything from Browse and it will wait for you here — stored on the server, not just this browser."} />
    : <div className="space-y-2">{list.map((s: any) => { const item = itemById(s.itemId); if (!item) return null; return (
      <div key={s.itemId} className="flex items-center gap-4 rounded-3xl bg-[var(--surface)] p-3 ring-1 ring-[var(--border)]">
        <button className="flex min-w-0 flex-1 items-center gap-4 text-left" onClick={() => item.guide ? read(item) : open(item)} aria-label={`Open ${item.title}`}>
          <Cover item={item} /><span className="min-w-0"><span className="block font-extrabold leading-tight">{item.title}</span>
          <span className="mt-1 block text-xs text-[var(--dim)]">{s.status} · {s.progress}% · chapter {s.chapter + 1} · updated {new Date(s.updatedAt).toLocaleDateString()}</span>
          <span className="mt-2 block"><Bar pct={s.progress} /></span></span></button>
        <button aria-label={`Remove ${item.title} from shelf`} className="shrink-0 rounded-full bg-white/5 p-2.5 text-[var(--dim)]" onClick={() => removeShelf.mutate({ itemId: s.itemId })}><Trash2 className="h-4 w-4" /></button>
      </div>); })}</div>;
  return <div className="space-y-5">
    <header className="flex flex-wrap items-end justify-between gap-3"><div><h1 className="serif text-3xl font-semibold">My Shelf</h1>
      <p className="mt-1 text-sm text-[var(--dim)]">Saved on the server — survives browser clears and follows you across devices.</p></div>
      <div className="flex gap-2">
        <button className="flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-4 py-2 text-xs font-extrabold ring-1 ring-[var(--border)]" onClick={exportJson}><Download className="h-4 w-4" /> Export</button>
        <button className="flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-4 py-2 text-xs font-extrabold ring-1 ring-[var(--border)]" onClick={() => fileRef.current?.click()}><Upload className="h-4 w-4" /> Import</button>
        <input ref={fileRef} type="file" accept="application/json" className="hidden" aria-label="Import library JSON file" onChange={e => onImport(e.target.files?.[0])} />
      </div></header>
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Shelf views">
      {tabs.map(([id, label]) => <button key={id} role="tab" aria-selected={view === id} onClick={() => setView(id)} className={`rounded-full px-4 py-2 text-xs font-extrabold ring-1 ${view === id ? "bg-[var(--accent)] text-[var(--on-accent)] ring-transparent" : "bg-[var(--surface)] ring-[var(--border)]"}`}>{label}</button>)}
    </div>
    {view === "saved" && shelfList(saved)}
    {view === "finished" && shelfList(finished)}
    {view === "highlights" && (state.highlights.length === 0 ? <Empty text="No highlights yet. In the reader, tap the highlighter on any paragraph to keep it here." /> :
      <div className="space-y-2">{state.highlights.map((h: any) => <div key={h.id} className="rounded-3xl bg-[var(--surface)] p-4 ring-1 ring-[var(--border)]">
        <p className="serif text-lg leading-snug"><mark>{h.text}</mark></p>
        <p className="mt-2 text-xs text-[var(--dim)]">{itemById(h.itemId)?.title ?? h.itemId} · chapter {h.chapter + 1} · {new Date(h.createdAt).toLocaleDateString()}</p>
        <button className="mt-2 text-xs font-extrabold text-rose-300" onClick={() => deleteHighlight.mutate({ id: h.id })} aria-label="Delete highlight">Delete</button></div>)}</div>)}
    {view === "notes" && (state.notes.length === 0 ? <Empty text="No notes yet. Add notes while reading and they collect here." /> :
      <div className="space-y-2">{state.notes.map((n: any) => <div key={n.id} className="rounded-3xl bg-[var(--surface)] p-4 ring-1 ring-[var(--border)]">
        <p className="whitespace-pre-line text-sm leading-6">{n.text}</p>
        <p className="mt-2 text-xs text-[var(--dim)]">{itemById(n.itemId)?.title ?? n.itemId} · chapter {n.chapter + 1} · {new Date(n.createdAt).toLocaleDateString()}</p>
        <button className="mt-2 text-xs font-extrabold text-rose-300" onClick={() => deleteNote.mutate({ id: n.id })} aria-label="Delete note">Delete</button></div>)}</div>)}
    {view === "history" && (state.history.length === 0 ? <Empty text="No activity yet. Saving, reading, highlighting and finishing will appear here." /> :
      <ol className="space-y-1.5">{state.history.map((h: any) => <li key={h.id} className="flex items-baseline justify-between gap-3 rounded-2xl bg-[var(--surface)] px-4 py-3 text-sm ring-1 ring-[var(--border)]">
        <span><strong>{h.action}</strong> <span className="text-[var(--dim)]">· {itemById(h.itemId)?.title ?? h.itemId}</span></span>
        <span className="shrink-0 text-xs text-[var(--dim)]">{new Date(h.createdAt).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</span></li>)}</ol>)}
  </div>;
}
function Empty({ text }: { text: string }) {
  return <div className="rounded-3xl bg-[var(--surface)] p-8 text-center ring-1 ring-[var(--border)]"><Bookmark className="mx-auto h-8 w-8 text-[var(--dim)]" /><p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[var(--dim)]">{text}</p></div>;
}

function Detail({ item, shelf, close, read, listen, save, finish, remove }: any) {
  return <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 p-4 pb-safe" role="dialog" aria-modal="true" aria-label={item.title} onClick={close}>
    <div className="mx-auto my-6 max-w-2xl rounded-3xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)] sm:p-7" onClick={e => e.stopPropagation()}>
      <div className="flex gap-5"><Cover item={item} big />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2"><AccessBadge access={item.access} />
            <button aria-label="Close details" onClick={close} className="rounded-full bg-white/5 p-2"><X className="h-5 w-5" /></button></div>
          <h2 className="serif mt-2 text-2xl font-semibold leading-tight sm:text-3xl">{item.title}</h2>
          <p className="mt-1 text-sm text-[var(--dim)]">{item.author} · {item.year}{item.pages ? ` · ${item.pages}` : ""}</p>
          <p className="mt-1 text-xs font-bold uppercase tracking-wide text-[var(--dim)]">{phaseName(item.phase)} · {item.category} · {item.level}</p>
          {shelf && <div className="mt-3"><p className="text-xs font-bold text-[var(--accent)]">On your shelf · {shelf.status} · {shelf.progress}%</p><div className="mt-1.5"><Bar pct={shelf.progress} /></div></div>}
        </div></div>
      <p className="mt-5 leading-7 text-[var(--text)]/90">{item.desc}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">{item.tags.map((t: string) => <span key={t} className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-[var(--dim)]">#{t}</span>)}</div>
      <p className="mt-4 flex items-center gap-1.5 text-xs text-[var(--dim)]"><ShieldCheck className="h-4 w-4 shrink-0 text-[var(--accent)]" /> {item.access === "Read here" ? "Original guide written for this library — full text here, legally." : item.access === "Catalogue / buy" ? "Commercial book: catalogue entry only. Read via purchase or your library — no pirated text." : `Access at the original source: ${item.source}.`}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {item.guide && <button className="flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 font-extrabold text-[var(--on-accent)]" onClick={read}><BookOpen className="h-4 w-4" /> {shelf?.progress ? "Continue reading" : "Read here"}</button>}
        <button className="flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 font-extrabold text-[var(--on-accent)]" onClick={listen}><Headphones className="h-4 w-4" /> Listen{item.guide ? " to chapters" : " to overview"}</button>
        {item.url && <a href={item.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 font-extrabold text-[var(--on-accent)]">Original source <ExternalLink className="h-4 w-4" /></a>}
        {!item.url && !item.guide && <span className="rounded-full bg-amber-500/15 px-4 py-2.5 text-xs font-bold text-amber-300">Source link to verify — search the title at the publisher</span>}
        <button className="flex items-center gap-2 rounded-full px-5 py-2.5 font-extrabold ring-1 ring-[var(--border)]" onClick={save}>{shelf ? <BookmarkCheck className="h-4 w-4 text-[var(--accent)]" /> : <Bookmark className="h-4 w-4" />} {shelf ? "Saved" : "Save to shelf"}</button>
        <button className="flex items-center gap-2 rounded-full px-5 py-2.5 font-extrabold ring-1 ring-[var(--border)]" onClick={finish}><Flag className="h-4 w-4" /> Mark finished</button>
        {shelf && <button className="rounded-full px-4 py-2.5 text-sm font-bold text-rose-300" onClick={remove}>Remove</button>}
      </div>
    </div></div>;
}

function Reader({ item, chapter, setChapter, close, setShelf, addHighlight, addNote, highlights, notes }: any) {
  const chapters = GUIDES[item.guide] ?? [];
  const [font, setFont] = useState(19);
  const [showContents, setShowContents] = useState(false);
  const [note, setNote] = useState("");
  const [noteError, setNoteError] = useState("");
  const ch = chapters[Math.min(chapter, chapters.length - 1)];
  const pct = chapters.length ? Math.round((chapter + 1) / chapters.length * 100) : 0;
  const goChapter = (c: number) => {
    const next = Math.max(0, Math.min(chapters.length - 1, c));
    setChapter(next); setShowContents(false);
    setShelf.mutate({ itemId: item.id, status: next === chapters.length - 1 ? "reading" : "reading", progress: Math.round((next + 1) / chapters.length * 100), chapter: next });
    window.scrollTo({ top: 0 });
  };
  if (!ch) return null;
  const highlighted = new Set(highlights.map((h: any) => h.text));
  return <div className="fixed inset-0 z-50 overflow-y-auto bg-[var(--bg)] pb-safe" role="dialog" aria-modal="true" aria-label={`Reading ${item.title}`}>
    <div className="sticky top-0 z-10 border-b border-[var(--border)] bg-[var(--bg)]/95 pt-safe backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center gap-2 px-4 py-3">
        <button aria-label="Back to library" className="flex items-center gap-1 font-bold" onClick={close}><ChevronLeft className="h-5 w-5" /> Library</button>
        <p className="min-w-0 flex-1 truncate text-center text-sm font-extrabold">{item.title}</p>
        <button aria-label="Decrease font size" className="rounded-full bg-white/5 px-3 py-1.5 text-sm font-bold" onClick={() => setFont(Math.max(15, font - 1))}>A−</button>
        <button aria-label="Increase font size" className="rounded-full bg-white/5 px-3 py-1.5 font-bold" onClick={() => setFont(Math.min(26, font + 1))}>A+</button>
        <button aria-label="Save to shelf" className="rounded-full bg-white/5 p-2" onClick={() => setShelf.mutate({ itemId: item.id, status: "reading", progress: pct, chapter })}><Bookmark className="h-5 w-5" /></button>
      </div>
      <div className="h-1 bg-white/10"><div className="h-full bg-[var(--accent)] transition-all" style={{ width: `${pct}%` }} /></div>
    </div>
    <div className="mx-auto grid max-w-4xl gap-8 px-4 py-6 sm:px-6 md:grid-cols-[220px_1fr]">
      <aside>
        <button className="font-extrabold md:pointer-events-none" aria-expanded={showContents} onClick={() => setShowContents(!showContents)}>Contents <span className="text-[var(--dim)] md:hidden">{showContents ? "▴" : "▾"}</span></button>
        <ol className={`mt-3 space-y-1 ${showContents ? "" : "hidden"} md:block`}>
          {chapters.map((c, i) => <li key={c.title}><button aria-current={i === chapter ? "true" : undefined} onClick={() => goChapter(i)}
            className={`flex w-full items-baseline gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm ${i === chapter ? "bg-[var(--surface2)] font-extrabold ring-1 ring-[var(--border)]" : "text-[var(--dim)]"}`}>
            <span className="text-xs font-bold text-[var(--accent)]">{String(i + 1).padStart(2, "0")}</span>{c.title}</button></li>)}
        </ol>
        <p className="mt-4 hidden text-xs leading-5 text-[var(--dim)] md:block">Tap the highlighter beside any paragraph to save it. Highlights and notes live on your shelf.</p>
      </aside>
      <article>
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--dim)]">Chapter {chapter + 1} of {chapters.length} · {pct}%</p>
        <h2 className="serif mt-2 text-4xl font-semibold leading-tight">{ch.title}</h2>
        <div className="serif mt-6 space-y-5" style={{ fontSize: font, lineHeight: 1.75 }}>
          {ch.paras.map((p, i) => <div key={i} className="group flex items-start gap-2">
            <p className="flex-1">{highlighted.has(p) ? <mark>{p}</mark> : p}</p>
            <button aria-label={`Highlight paragraph ${i + 1} of this chapter`} title="Highlight this paragraph"
              className="mt-1.5 shrink-0 rounded-full bg-white/5 p-2 text-[var(--dim)] hover:text-[var(--amber)]"
              onClick={() => addHighlight.mutate({ itemId: item.id, chapter, text: p.slice(0, 600) })}><Highlighter className="h-4 w-4" /></button>
          </div>)}
        </div>
        <section aria-label="Chapter notes" className="mt-10 rounded-3xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
          <h3 className="flex items-center gap-2 font-extrabold"><NotebookPen className="h-4 w-4 text-[var(--accent)]" /> Your notes on this chapter</h3>
          {notes.filter((n: any) => n.chapter === chapter).map((n: any) => <p key={n.id} className="mt-3 whitespace-pre-line rounded-2xl bg-black/20 p-3.5 text-sm leading-6">{n.text}</p>)}
          <form className="mt-3" onSubmit={e => { e.preventDefault(); if (!note.trim()) { setNoteError("Write something first — even one line counts."); return; } setNoteError(""); addNote.mutate({ itemId: item.id, chapter, text: note.trim() }); setNote(""); }}>
            <label className="sr-only" htmlFor="chapter-note">Add a note on this chapter</label>
            <textarea id="chapter-note" rows={3} value={note} onChange={e => setNote(e.target.value)} placeholder="What will you remember? What will you lab?" className="w-full rounded-2xl bg-[var(--bg)] px-4 py-3 ring-1 ring-[var(--border)]" />
            {noteError && <p role="alert" className="mt-1.5 text-sm text-rose-300">{noteError}</p>}
            <button type="submit" className="mt-2.5 rounded-full bg-[var(--accent)] px-5 py-2.5 font-extrabold text-[var(--on-accent)]">Save note</button>
          </form>
        </section>
        <div className="mt-8 flex items-center justify-between gap-3 pb-10">
          <button disabled={chapter === 0} className="flex items-center gap-1 rounded-full px-4 py-2.5 font-bold ring-1 ring-[var(--border)] disabled:opacity-40" onClick={() => goChapter(chapter - 1)}><ChevronLeft className="h-4 w-4" /> Previous</button>
          {chapter < chapters.length - 1
            ? <button className="flex items-center gap-1 rounded-full bg-[var(--accent)] px-5 py-2.5 font-extrabold text-[var(--on-accent)]" onClick={() => goChapter(chapter + 1)}>Next chapter <ChevronRight className="h-4 w-4" /></button>
            : <button className="flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 font-extrabold text-[var(--on-accent)]" onClick={() => { setShelf.mutate({ itemId: item.id, status: "finished", progress: 100, chapter }); close(); }}><Check className="h-4 w-4" /> Finish guide</button>}
        </div>
        <p className="flex items-center gap-1.5 pb-6 text-xs text-[var(--dim)]"><ListChecks className="h-4 w-4" /> Progress saves automatically as you move chapters.</p>
      </article>
    </div>
  </div>;
}
