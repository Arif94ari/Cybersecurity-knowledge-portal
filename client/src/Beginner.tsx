import { useMemo, useState } from "react";
import { BookOpen, Check, ChevronLeft, ChevronRight, Clock, ExternalLink, Eye, GraduationCap, Headphones, Lightbulb, ListChecks, Lock, Play, Route, Sparkles, Wrench } from "lucide-react";
import { BEGINNER_LEVELS, BEGINNER_LESSONS, beginnerLessonById, type BeginnerLevel, type BeginnerLesson } from "./beginnerData";
import { AUDIO_DURATIONS } from "./audioFiles";
import { Search, X } from "lucide-react";

export const lessonSecs = (lesson: BeginnerLesson) => AUDIO_DURATIONS[`new:${lesson.id}`] ?? 0;
export const fmtSecs = (secs: number) => secs >= 3600
  ? `${Math.floor(secs / 3600)}h ${Math.round(secs % 3600 / 60)}m`
  : `${Math.floor(secs / 60)}:${String(Math.round(secs % 60)).padStart(2, "0")}`;
export const levelSecs = (level: BeginnerLevel) => level.lessons.reduce((a, l) => a + lessonSecs(l), 0);
export const beginnerTotalSecs = () => BEGINNER_LEVELS.reduce((a, l) => a + levelSecs(l), 0);

function Bar({ pct, color }: { pct: number; color?: string }) {
  return <div className="h-2 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
    <div className="h-full rounded-full transition-all" style={{ width: `${Math.min(100, Math.max(0, pct))}%`, background: color ?? "var(--accent)" }} /></div>;
}

export function BeginnerTab({ beginner, beginnerLast, toggleLesson, setLast, listenLesson, goPaths }: {
  beginner: { lessonId: string; done: boolean }[];
  beginnerLast: string;
  toggleLesson: any; setLast: any;
  listenLesson: (lessonId: string) => void;
  goPaths: () => void;
}) {
  const doneSet = useMemo(() => new Set(beginner.filter(b => b.done).map(b => b.lessonId)), [beginner]);
  const total = BEGINNER_LESSONS.length;
  const doneCount = BEGINNER_LESSONS.filter(x => doneSet.has(x.lesson.id)).length;
  const pct = Math.round(doneCount / total * 100);
  const continueEntry = (beginnerLast && !doneSet.has(beginnerLast) ? beginnerLessonById(beginnerLast) : undefined)
    ?? BEGINNER_LESSONS.find(x => !doneSet.has(x.lesson.id));
  const [openId, setOpenId] = useState<string | null>(null);
  const [openLevel, setOpenLevel] = useState<number | null>(continueEntry?.level.n ?? 0);
  const [query, setQuery] = useState("");
  const searchResults = useMemo(() => {
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return [];
    return BEGINNER_LESSONS.filter(({ level, lesson }) => {
      const hay = `${level.title} ${lesson.title} ${lesson.terms.map(t => t.term).join(" ")} ${lesson.explain.join(" ")}`.toLowerCase();
      return tokens.every(t => hay.includes(t));
    }).slice(0, 40);
  }, [query]);
  const openEntry = openId ? beginnerLessonById(openId) : undefined;

  const openLesson = (id: string) => {
    setOpenId(id);
    setLast.mutate({ lessonId: id });
    window.scrollTo({ top: 0 });
  };

  if (openEntry) {
    const { level, lesson } = openEntry;
    const idx = BEGINNER_LESSONS.findIndex(x => x.lesson.id === lesson.id);
    const next = BEGINNER_LESSONS[idx + 1];
    const prev = BEGINNER_LESSONS[idx - 1];
    const done = doneSet.has(lesson.id);
    return <LessonView level={level} lesson={lesson} done={done} pct={pct} doneCount={doneCount} total={total}
      back={() => setOpenId(null)}
      toggle={() => toggleLesson.mutate({ lessonId: lesson.id, done: !done })}
      listen={() => listenLesson(lesson.id)}
      next={next ? { title: next.lesson.title, levelN: next.level.n, go: () => openLesson(next.lesson.id) } : null}
      prev={prev ? { title: prev.lesson.title, go: () => openLesson(prev.lesson.id) } : null}
      goPaths={goPaths} />;
  }

  return (
    <div className="space-y-8">
      <header>
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-[var(--accent)]"><GraduationCap className="h-4 w-4" /> I Am New · basic to pro</p>
        <h1 className="serif mt-1 text-4xl font-semibold leading-tight">New to cybersecurity?<br />Start here.</h1>
        <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--dim)]">
          No background needed. Nine friendly levels, each about 60 minutes of listening in small concepts of a few
          minutes — {total} concepts, {fmtSecs(beginnerTotalSecs())} in total — from “what is inside a computer?” to data security,
          AI security and a career roadmap, then straight into the 9-phase pro path. Simple words, real-life examples,
          one small task and checkpoint questions in every concept. Read here, or listen in Audio mode.
        </p>
      </header>

      <section aria-label="Your beginner progress" className="rounded-3xl bg-gradient-to-br from-emerald-500/25 via-[var(--surface)] to-[var(--surface)] p-5 ring-1 ring-emerald-400/30 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">Your journey</p>
            <p className="serif mt-1 text-3xl font-semibold">{pct}% complete</p>
            <p className="mt-1 text-sm text-[var(--dim)]">{doneCount} of {total} lessons done · progress saves on the server</p>
          </div>
          <p className="rounded-full bg-black/25 px-4 py-2 text-sm font-extrabold">{doneCount === total ? "Beginner journey complete 🎓" : `Level ${continueEntry?.level.n ?? 0} of 8`}</p>
        </div>
        <div className="mt-4"><Bar pct={pct} /></div>
        {continueEntry ? (
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button className="flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-extrabold text-[var(--on-accent)]" onClick={() => openLesson(continueEntry.lesson.id)}>
              <Play className="h-5 w-5" /> {doneCount === 0 ? "Start Level 0, Lesson 1" : "Continue where you left off"}
            </button>
            <button className="flex items-center gap-2 rounded-full px-5 py-3 font-extrabold ring-1 ring-[var(--border)]" onClick={() => listenLesson(continueEntry.lesson.id)}>
              <Headphones className="h-5 w-5" /> Listen instead
            </button>
            <p className="w-full text-sm text-[var(--dim)]">Next: <strong className="text-[var(--text)]">Level {continueEntry.level.n} · {continueEntry.lesson.title}</strong> · {fmtSecs(lessonSecs(continueEntry.lesson))} listening</p>
          </div>
        ) : (
          <div className="mt-5 flex flex-wrap gap-3">
            <button className="flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-extrabold text-[var(--on-accent)]" onClick={goPaths}>
              <Route className="h-5 w-5" /> Enter the 9-phase pro path
            </button>
            <p className="w-full text-sm text-[var(--dim)]">You finished all {total} beginner lessons. Phase 1 (CCNA) is your next step.</p>
          </div>
        )}
      </section>

      <section aria-label="Search I Am New concepts">
        <label className="flex items-center gap-2 rounded-2xl bg-[var(--surface)] px-4 py-1 ring-1 ring-[var(--border)] focus-within:ring-[var(--accent)]">
          <Search className="h-5 w-5 shrink-0 text-[var(--dim)]" />
          <input aria-label="Search I Am New concepts" placeholder="Search concepts: subnetting, phishing, DLP, prompt injection…"
            className="w-full bg-transparent py-3 outline-none" value={query} onChange={e => setQuery(e.target.value)} />
          {query && <button aria-label="Clear concept search" onClick={() => setQuery("")}><X className="h-5 w-5" /></button>}
        </label>
        {query && <div className="mt-3 space-y-2">
          <p role="status" className="text-sm font-bold">{searchResults.length} concept{searchResults.length === 1 ? "" : "s"} for “{query}”</p>
          {searchResults.map(({ level, lesson }) => (
            <div key={lesson.id} className="flex items-center gap-3 rounded-2xl bg-[var(--surface)] p-3 ring-1 ring-[var(--border)]">
              <button className="min-w-0 flex-1 text-left" onClick={() => openLesson(lesson.id)} aria-label={`Open concept: ${lesson.title}`}>
                <span className="block text-[10px] font-bold uppercase tracking-widest" style={{ color: level.color }}>Level {level.n} · {level.title} · {fmtSecs(lessonSecs(lesson))} listening{doneSet.has(lesson.id) ? " · done ✓" : ""}</span>
                <span className="block font-bold leading-tight">{lesson.title}</span>
              </button>
              <button aria-label={`Listen to concept: ${lesson.title}`} className="shrink-0 rounded-full bg-white/5 p-2.5 text-[var(--accent)]" onClick={() => listenLesson(lesson.id)}>
                <Headphones className="h-5 w-5" />
              </button>
            </div>
          ))}
          {searchResults.length === 0 && <p className="rounded-3xl bg-[var(--surface)] p-6 text-center text-sm text-[var(--dim)] ring-1 ring-[var(--border)]">0 concepts match. Try fewer words.</p>}
        </div>}
      </section>

      <section aria-label="Level map">
        <h2 className="text-lg font-extrabold">Level map — basic to pro</h2>
        <ol className="mt-4 space-y-3">
          {BEGINNER_LEVELS.map(level => {
            const levelDone = level.lessons.filter(l => doneSet.has(l.id)).length;
            const levelPct = Math.round(levelDone / level.lessons.length * 100);
            const listenSecs = levelSecs(level);
            const open = openLevel === level.n;
            const isCurrent = continueEntry?.level.n === level.n;
            return (
              <li key={level.id} className={`overflow-hidden rounded-3xl bg-[var(--surface)] ring-1 ${isCurrent ? "ring-emerald-400/50" : "ring-[var(--border)]"}`}>
                <button className="flex w-full items-center gap-4 p-4 text-left sm:p-5" aria-expanded={open}
                  aria-label={`Level ${level.n}: ${level.title}, ${levelDone} of ${level.lessons.length} concepts done, ${fmtSecs(listenSecs)} listening`}
                  onClick={() => setOpenLevel(open ? null : level.n)}>
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-xl font-black text-[var(--on-accent)]" style={{ background: level.color }}>
                    {levelDone === level.lessons.length ? <Check className="h-7 w-7" /> : level.n}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: level.color }}>Level {level.n}</span>
                      {isCurrent && <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-300">You are here</span>}
                      {levelDone === level.lessons.length && <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[var(--dim)]">Complete</span>}
                    </span>
                    <span className="mt-0.5 block font-extrabold leading-tight">{level.title}</span>
                    <span className="block text-xs text-[var(--dim)]">{level.tagline} · {level.lessons.length} concepts · {fmtSecs(listenSecs)} listening · {levelPct}%</span>
                    <span className="mt-2 block"><Bar pct={levelPct} color={level.color} /></span>
                  </span>
                  <ChevronRight className={`h-5 w-5 shrink-0 text-[var(--dim)] transition-transform ${open ? "rotate-90" : ""}`} />
                </button>
                {open && (
                  <div className="px-4 pb-4 sm:px-5 sm:pb-5">
                    <p className="rounded-2xl bg-black/20 p-4 text-sm leading-6 text-[var(--dim)]"><strong className="text-[var(--text)]">After this level:</strong> {level.outcome}</p>
                    <div className="mt-3 space-y-2">
                      {level.lessons.map((lesson, i) => {
                        const done = doneSet.has(lesson.id);
                        return (
                          <div key={lesson.id} className="flex items-center gap-3 rounded-2xl bg-white/[.03] p-3 ring-1 ring-[var(--border)]">
                            <button aria-label={`${done ? "Mark not done" : "Mark done"}: ${lesson.title}`} aria-pressed={done}
                              onClick={() => toggleLesson.mutate({ lessonId: lesson.id, done: !done })}
                              className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ring-2 ${done ? "bg-[var(--accent)] text-[var(--on-accent)] ring-transparent" : "text-[var(--dim)] ring-[var(--border)]"}`}>
                              {done ? <Check className="h-5 w-5" /> : <span className="text-xs font-extrabold">{i + 1}</span>}
                            </button>
                            <button className="min-w-0 flex-1 text-left" onClick={() => openLesson(lesson.id)} aria-label={`Open lesson: ${lesson.title}`}>
                              <span className={`block font-bold leading-tight ${done ? "text-[var(--dim)]" : ""}`}>{lesson.title}</span>
                              <span className="mt-0.5 flex items-center gap-1 text-xs text-[var(--dim)]"><Clock className="h-3.5 w-3.5" /> {fmtSecs(lessonSecs(lesson))} listening · example · glossary · task · {lesson.questions.length} questions</span>
                            </button>
                            <button aria-label={`Listen to lesson: ${lesson.title}`} className="shrink-0 rounded-full bg-white/5 p-2.5 text-[var(--accent)]" onClick={() => listenLesson(lesson.id)}>
                              <Headphones className="h-5 w-5" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                    {level.sourceUrl && (
                      <a href={level.sourceUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-extrabold text-[var(--accent)]">
                        {level.sourceLabel ?? "Official source"} <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-label="After Level 8" className="rounded-3xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)] sm:p-6">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--amber)]"><Sparkles className="h-4 w-4" /> After Level 8</p>
        <h2 className="serif mt-2 text-2xl font-semibold">You graduate into the pro path</h2>
        <p className="mt-2 text-sm leading-6 text-[var(--dim)]">
          CCNA → SC-401 Purview → SecAI+ → SC-300 Entra → CISSP → SC-500 → SC-100 → CCSP → principal portfolio.
          Same library, same one hour a day — the beginner levels simply make sure the first step feels easy.
        </p>
        <button className="mt-4 flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 font-extrabold text-[var(--on-accent)]" onClick={goPaths}>
          <Route className="h-4 w-4" /> See the 9-phase path
        </button>
      </section>
    </div>
  );
}

function LessonView({ level, lesson, done, pct, doneCount, total, back, toggle, listen, next, prev, goPaths }: any) {
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const reveal = (i: number) => setRevealed(s => new Set(s).add(i));
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button className="flex items-center gap-1 font-extrabold" onClick={back} aria-label="Back to I Am New level map">
          <ChevronLeft className="h-5 w-5" /> I Am New
        </button>
        <p className="text-sm font-bold text-[var(--dim)]">{doneCount}/{total} lessons · {pct}%</p>
      </div>
      <div><Bar pct={pct} color={level.color} /></div>

      <header className="rounded-3xl p-5 ring-1 ring-[var(--border)] sm:p-6" style={{ background: `linear-gradient(150deg,hsl(${level.hue} 60% 22%),var(--surface) 75%)` }}>
        <p className="text-xs font-bold uppercase tracking-widest" style={{ color: level.color }}>Level {level.n} · {level.title}</p>
        <h1 className="serif mt-2 text-3xl font-semibold leading-tight sm:text-4xl">{lesson.title}</h1>
        <p className="mt-2 flex flex-wrap items-center gap-3 text-sm text-[var(--dim)]">
          <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {fmtSecs(lessonSecs(lesson))} listening</span>
          <span className="flex items-center gap-1"><BookOpen className="h-4 w-4" /> simple words, no jargon without explanation</span>
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button className="flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 font-extrabold text-[var(--on-accent)]" onClick={listen}>
            <Headphones className="h-4 w-4" /> Listen to this lesson
          </button>
          <button aria-pressed={done} className={`flex items-center gap-2 rounded-full px-5 py-2.5 font-extrabold ring-1 ring-[var(--border)] ${done ? "bg-emerald-500/20 text-emerald-300" : ""}`} onClick={toggle}>
            <Check className="h-4 w-4" /> {done ? "Done ✓" : "Mark done"}
          </button>
        </div>
      </header>

      <section aria-label="Lesson explanation" className="space-y-4">
        {lesson.explain.map((p: string, i: number) => (
          <p key={i} className="serif text-lg leading-8 text-[var(--text)]/95">{p}</p>
        ))}
      </section>

      <section aria-label="Real-life example" className="rounded-3xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
        <h2 className="flex items-center gap-2 font-extrabold"><Lightbulb className="h-5 w-5 text-[var(--amber)]" /> Real-life example</h2>
        <p className="mt-2 leading-7 text-[var(--dim)]">{lesson.example}</p>
      </section>

      <section aria-label="Key terms glossary" className="rounded-3xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
        <h2 className="flex items-center gap-2 font-extrabold"><BookOpen className="h-5 w-5 text-[var(--accent)]" /> Key terms — glossary</h2>
        <dl className="mt-3 grid gap-3 sm:grid-cols-2">
          {lesson.terms.map((t: any) => (
            <div key={t.term} className="rounded-2xl bg-black/20 p-4">
              <dt className="font-extrabold" style={{ color: level.color }}>{t.term}</dt>
              <dd className="mt-1 text-sm leading-6 text-[var(--dim)]">{t.meaning}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-label="Hands-on task" className="rounded-3xl bg-emerald-500/10 p-5 ring-1 ring-emerald-400/30">
        <h2 className="flex items-center gap-2 font-extrabold"><Wrench className="h-5 w-5 text-[var(--accent)]" /> Your small hands-on task</h2>
        <p className="mt-2 leading-7">{lesson.task}</p>
        <p className="mt-2 text-sm text-[var(--dim)]">Do it now if you can — doing beats re-reading. Then answer the checkpoint.</p>
      </section>

      <section aria-label="Checkpoint questions" className="rounded-3xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
        <h2 className="flex items-center gap-2 font-extrabold"><ListChecks className="h-5 w-5 text-[var(--amber)]" /> Checkpoint — {lesson.questions.length} questions</h2>
        <p className="mt-1 text-sm text-[var(--dim)]">Answer in your head or out loud first. Then reveal and compare.</p>
        <ol className="mt-4 space-y-3">
          {lesson.questions.map((qa: any, i: number) => (
            <li key={i} className="rounded-2xl bg-black/20 p-4">
              <p className="font-bold leading-6"><span className="text-[var(--accent)]">Q{i + 1}.</span> {qa.q}</p>
              {revealed.has(i)
                ? <p className="mt-2 leading-6 text-emerald-200"><strong>Answer:</strong> {qa.a}</p>
                : <button className="mt-2.5 flex items-center gap-1.5 rounded-full bg-white/5 px-4 py-2 text-sm font-extrabold ring-1 ring-[var(--border)]"
                    aria-label={`Reveal answer to checkpoint question ${i + 1}`} onClick={() => reveal(i)}>
                    <Eye className="h-4 w-4" /> Reveal answer
                  </button>}
            </li>
          ))}
        </ol>
      </section>

      {level.sourceUrl && (
        <p className="text-sm text-[var(--dim)]">
          Go deeper at the official source:{" "}
          <a href={level.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-extrabold text-[var(--accent)]">
            {level.sourceLabel ?? "Official source"} <ExternalLink className="h-4 w-4" />
          </a>
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
        {prev
          ? <button className="flex items-center gap-1 rounded-full px-4 py-2.5 font-bold ring-1 ring-[var(--border)]" onClick={prev.go} aria-label={`Previous lesson: ${prev.title}`}><ChevronLeft className="h-4 w-4" /> Previous</button>
          : <span className="flex items-center gap-1.5 text-sm text-[var(--dim)]"><Lock className="h-4 w-4" /> This is the very first lesson</span>}
        {next
          ? <button className="flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-extrabold text-[var(--on-accent)]"
              onClick={() => { if (!done) toggle(); next.go(); }} aria-label={`Next lesson: ${next.title}`}>
              {done ? "Next lesson" : "Mark done & next lesson"} <ChevronRight className="h-5 w-5" />
            </button>
          : <button className="flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-extrabold text-[var(--on-accent)]"
              onClick={() => { if (!done) toggle(); goPaths(); }}>
              Finish & enter the pro path <Route className="h-5 w-5" />
            </button>}
      </div>
      {next && <p className="pb-2 text-center text-sm text-[var(--dim)]">Next: Level {next.levelN} · {next.title}</p>}
    </div>
  );
}
