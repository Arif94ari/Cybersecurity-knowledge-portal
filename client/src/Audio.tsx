import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Headphones, ListMusic, ListPlus, Moon, Pause, Play, RotateCcw, RotateCw, Search, SkipBack, SkipForward, Square, X } from "lucide-react";
import { GUIDES, ITEMS, PATHS, PHASES, REPORTS } from "./data";
import { BEGINNER_LEVELS, beginnerSegments } from "./beginnerData";
import { AUDIO_DURATIONS, AUDIO_FILES, RECORDED_MISSION_TITLE, SOUND_CHECK_URL } from "./audioFiles";

export interface Track {
  id: string; title: string; subtitle: string; kind: string; phase?: string;
  itemId?: string; chapter?: number; hue: number; segments: string[];
  beginnerLessonId?: string; beginnerLevel?: number;
}
const phaseName = (id?: string) => PHASES.find(p => p.id === id)?.name ?? "";
export const estMins = (t: Track, speed = 1) => (AUDIO_DURATIONS[t.id] ?? t.segments.join(" ").split(/\s+/).length / 95 * 60) / 60 / speed;
const fmtDur = (t: Track, speed = 1) => {
  const secs = Math.round(estMins(t, speed) * 60);
  if (secs < 55) return `${secs} sec`;
  const m = Math.floor(secs / 60), s = secs % 60;
  return s ? `${m} min ${s} sec` : `${m} min`;
};

export function buildTracks(daily: { dateLabel: string; title: string; body: string; checkpoint: string }): Track[] {
  const tracks: Track[] = [];
  tracks.push({
    id: "mission", title: `Today's mission: ${daily.title}`, subtitle: `${daily.dateLabel} · 1-hour episode`, kind: "Today's episode", hue: 160,
    segments: [daily.title + ".", ...daily.body.split(/\n+/).filter(Boolean), ...(daily.checkpoint ? [`Checkpoint. ${daily.checkpoint} Pause the audio, answer out loud, then continue.`] : [])],
  });
  for (const level of BEGINNER_LEVELS) {
    level.lessons.forEach((lesson, i) => tracks.push({
      id: `new:${lesson.id}`, title: lesson.title,
      subtitle: `I Am New · Level ${level.n} ${level.title} · Concept ${i + 1} of ${level.lessons.length}`,
      kind: "I Am New lesson", hue: level.hue, beginnerLessonId: lesson.id, beginnerLevel: level.n,
      segments: beginnerSegments(level, lesson),
    }));
  }
  for (const item of ITEMS) {
    const guideChapters = item.guide ? GUIDES[item.guide] : undefined;
    if (guideChapters) {
      guideChapters.forEach((ch, i) => tracks.push({
        id: `guide:${item.id}:${i}`, title: ch.title, subtitle: `${item.title} · Chapter ${i + 1} of ${guideChapters.length}`,
        kind: "Guide chapter", phase: item.phase, itemId: item.id, chapter: i, hue: item.hue,
        segments: [`${item.title}. Chapter ${i + 1}. ${ch.title}.`, ...ch.paras],
      }));
    } else {
      tracks.push({
        id: `overview:${item.id}`, title: item.title, subtitle: `${item.author} · ${item.access} overview`, kind: "Catalogue overview",
        phase: item.phase, itemId: item.id, hue: item.hue,
        segments: [`${item.title}, by ${item.author}, ${item.year}.`, item.desc,
          `This is a listening overview of a ${item.access.toLowerCase()} entry in the ${phaseName(item.phase)} phase, ${item.level} level. Topics: ${item.tags.join(", ")}.`,
          item.access === "Catalogue / buy" ? "The full book is commercial, so only this overview is narrated here. Read the full text by buying or borrowing it." : `Full material is at the original source: ${item.source}. Switch to Book mode to open it.`],
      });
    }
  }
  for (const path of PATHS) {
    path.steps.forEach((s, i) => tracks.push({
      id: `step:${s.id}`, title: s.title, subtitle: `${phaseName(path.phase)} path · Step ${i + 1} of ${path.steps.length}`,
      kind: "Path step", phase: path.phase, hue: 200,
      segments: [`${phaseName(path.phase)} path, step ${i + 1}. ${s.title}.`, s.detail],
    }));
  }
  for (const r of REPORTS) tracks.push({
    id: `report:${r.id}`, title: r.title, subtitle: `${r.kind} · ${r.date} · ${phaseName(r.phase)}`, kind: "Audio briefing",
    phase: r.phase, hue: 350, segments: [`${r.kind} briefing. ${r.title}.`, r.summary, `Lesson for your path. ${r.lesson}`, `Source: ${r.source}.`],
  });
  return tracks;
}

export function speakable(text: string) {
  return text.replace(/·/g, ", ").replace(/—/g, ", ").replace(/–/g, " to ").replace(/&/g, " and ").replace(/%/g, " percent")
    .replace(/SC-(\d+)/g, "S C $1").replace(/CCNA/g, "C C N A").replace(/DLP/g, "D L P").replace(/DSPM/g, "D S P M")
    .replace(/SecAI\+/g, "Sec A I plus").replace(/CISSP/g, "C I S S P").replace(/CCSP/g, "C C S P")
    .replace(/IPv4/g, "I P version 4").replace(/IPv6/g, "I P version 6").replace(/CIDR/g, "C I D R")
    .replace(/(\d)\.(\d)/g, "$1 dot $2").replace(/(\d)\.(\d)/g, "$1 dot $2")
    .replace(/\bmin\b/g, "minutes").replace(/\bPC\b/g, "P C")
    .replace(/WPA2/g, "W P A 2").replace(/WPA3/g, "W P A 3").replace(/SSID/g, "S S I D").replace(/VPN/g, "V P N")
    .replace(/MFA/g, "M F A").replace(/OWASP/g, "O W A S P").replace(/SQL/g, "S Q L").replace(/SSRF/g, "S S R F")
    .replace(/SOC/g, "S O C").replace(/GRC/g, "G R C").replace(/PII/g, "P I I").replace(/SaaS/g, "S a a S")
    .replace(/SSO/g, "S S O").replace(/LLM/g, "L L M").replace(/NRIC/g, "N R I C").replace(/TLS/g, "T L S")
    .replace(/USB/g, "U S B").replace(/CPU/g, "C P U").replace(/RAM/g, "R A M").replace(/SSD/g, "S S D")
    .replace(/DNS/g, "D N S").replace(/HTTP/g, "H T T P").replace(/HTTPS/g, "H T T P S").replace(/IP\b/g, "I P")
    .replace(/Wi-Fi/g, "Wi Fi").replace(/eDiscovery/g, "e Discovery")
    .replace(/\//g, " slash ").replace(/\+/g, " plus ").replace(/[\u201c\u201d"]/g, "").replace(/\s+/g, " ").trim();
}

export interface Player {
  track: Track | null; queue: Track[]; index: number; segment: number; playing: boolean; paused: boolean;
  speed: number; sleepMins: number; sleepLeft: number; supported: boolean; error: string; status: string; recorded: boolean;
  playQueue: (tracks: Track[], start?: number, segment?: number) => void;
  toggle: () => void; stop: () => void; next: () => void; prev: () => void;
  jumpSegment: (seg: number) => void; jumpTrack: (i: number) => void;
  setSpeed: (s: number) => void; setSleep: (m: number) => void; testSound: () => void;
  addToQueue: (t: Track) => void; removeFromQueue: (i: number) => void; clearQueue: () => void;
}

// Natural-voice narration is pre-recorded MP3 played through a real <audio>
// element — device speechSynthesis is silent inside the iPhone app webview,
// so it is only a labelled fallback (e.g. an edited mission with no recording).
export function recordedUrl(t: Track): string | null {
  if (t.id === "mission" && t.title !== `Today's mission: ${RECORDED_MISSION_TITLE}`) return null;
  return AUDIO_FILES[t.id] ?? null;
}
const segWeights = (t: Track) => t.segments.map(s => Math.max(8, speakable(s).length));
const segFraction = (t: Track, seg: number) => {
  const w = segWeights(t); const total = w.reduce((a, b) => a + b, 0);
  return w.slice(0, seg).reduce((a, b) => a + b, 0) / total;
};
const segmentAtFraction = (t: Track, frac: number) => {
  const w = segWeights(t); const total = w.reduce((a, b) => a + b, 0);
  let acc = 0;
  for (let i = 0; i < w.length; i++) { acc += w[i]! / total; if (frac < acc) return i; }
  return w.length - 1;
};

export function usePlayer(opts: {
  tracks: Track[];
  initial: { trackId: string; segment: number; speed: number; queue: string[] };
  onPersist: (trackId: string, segment: number, speed: number, queueIds: string[]) => void;
  onGuideProgress: (itemId: string, chapter: number, totalChapters: number, finished: boolean) => void;
  onBeginnerProgress?: (lessonId: string, finished: boolean) => void;
}): Player {
  const { tracks } = opts;
  const byId = useMemo(() => new Map(tracks.map(t => [t.id, t])), [tracks]);
  const supported = true; // recorded MP3 playback works in every webview/browser
  const [queue, setQueue] = useState<Track[]>(() => opts.initial.queue.map(id => byId.get(id)).filter((t): t is Track => !!t));
  const [index, setIndex] = useState(() => {
    const i = opts.initial.queue.indexOf(opts.initial.trackId);
    return i >= 0 ? i : 0;
  });
  const [segment, setSegment] = useState(opts.initial.segment || 0);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [speed, setSpeedState] = useState(opts.initial.speed || 1);
  const [sleepMins, setSleepMins] = useState(0);
  const [sleepLeft, setSleepLeft] = useState(0);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [recorded, setRecorded] = useState(true);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const utterRef = useRef<SpeechSynthesisUtterance[]>([]);
  const ref = useRef({ queue, index, segment, playing, paused, speed, gen: 0, mode: "recorded" as "recorded" | "tts" | "test", pendingFrac: -1, loadedId: "" });
  ref.current = { ...ref.current, queue, index, segment, playing, paused, speed };
  const persistRef = useRef(opts.onPersist); persistRef.current = opts.onPersist;
  const guideRef = useRef(opts.onGuideProgress); guideRef.current = opts.onGuideProgress;
  const track = queue[index] ?? null;

  const hydrated = useRef(false);
  useEffect(() => {
    if (hydrated.current) return;
    if (!opts.initial.queue.length && !opts.initial.trackId) return;
    hydrated.current = true;
    const q = opts.initial.queue.map(id => byId.get(id)).filter((t): t is Track => !!t);
    if (q.length && !ref.current.queue.length) {
      setQueue(q);
      const i = q.findIndex(t => t.id === opts.initial.trackId);
      setIndex(i >= 0 ? i : 0);
      setSegment(Math.min(opts.initial.segment || 0, (q[i >= 0 ? i : 0]?.segments.length ?? 1) - 1));
      if (opts.initial.speed) { setSpeedState(opts.initial.speed); ref.current.speed = opts.initial.speed; }
    }
  }, [opts.initial, byId]);

  const persist = useCallback((q: Track[], i: number, seg: number, spd: number) => {
    persistRef.current(q[i]?.id ?? "", seg, spd, q.map(t => t.id));
  }, []);

  const beginnerRef = useRef(opts.onBeginnerProgress); beginnerRef.current = opts.onBeginnerProgress;
  const guideProgress = useCallback((t: Track, finished: boolean) => {
    if (t.beginnerLessonId) beginnerRef.current?.(t.beginnerLessonId, finished);
    if (t.itemId && t.chapter !== undefined) {
      const total = GUIDES[ITEMS.find(x => x.id === t.itemId)?.guide ?? ""]?.length ?? 1;
      guideRef.current(t.itemId, t.chapter, total, finished);
    }
  }, []);

  // Advance after a track finishes (recorded `ended` or TTS fallback end).
  const advanceRef = useRef<(q: Track[], i: number) => void>(() => {});
  const finishTrack = useCallback((q: Track[], i: number) => {
    const t = q[i]; if (!t) return;
    if (i + 1 < q.length) {
      guideProgress(t, false);
      if (t.beginnerLessonId) beginnerRef.current?.(t.beginnerLessonId, true);
      setIndex(i + 1); setSegment(0); persist(q, i + 1, 0, ref.current.speed);
      advanceRef.current(q, i + 1);
    } else {
      guideProgress(t, true);
      setPlaying(false); setPaused(false); setSegment(0); setStatus("Finished — end of queue.");
      persist(q, i, 0, ref.current.speed);
    }
  }, [guideProgress, persist]);

  // ---- Device-voice fallback (labelled; only when no recording exists) ----
  const speakFallback = useCallback((q: Track[], i: number, seg: number) => {
    const t = q[i]; if (!t) return;
    ref.current.mode = "tts"; setRecorded(false);
    if (!("speechSynthesis" in window)) {
      setPlaying(false); setError("No recording exists for this updated text yet, and this browser has no device voice. The text is on screen in Book mode.");
      return;
    }
    const gen = ++ref.current.gen;
    window.speechSynthesis.cancel();
    setStatus("Device-voice fallback — this text was updated after recording, so your phone is reading it live.");
    const sentences = speakable(t.segments[Math.min(seg, t.segments.length - 1)] ?? "")
      .match(/[^.!?]+[.!?]+|\S[^.!?]*$/g)?.map(s => s.trim()).filter(Boolean) ?? [];
    utterRef.current = sentences.map(text => {
      const u = new SpeechSynthesisUtterance(text);
      u.rate = ref.current.speed; u.lang = "en-US"; u.volume = 1;
      return u;
    });
    const last = utterRef.current[utterRef.current.length - 1];
    if (last) last.onend = () => {
      if (ref.current.gen !== gen) return;
      if (seg + 1 < t.segments.length) {
        setSegment(seg + 1); persist(ref.current.queue, i, seg + 1, ref.current.speed);
        speakFallback(ref.current.queue, i, seg + 1);
      } else finishTrack(ref.current.queue, i);
    };
    if (last) last.onerror = (e) => {
      if (ref.current.gen === gen && e.error !== "interrupted" && e.error !== "canceled") {
        setPlaying(false); setPaused(false);
        setError(`Device voice could not speak (${e.error}). Check the silent switch and volume, then press play again.`);
      }
    };
    // cancel() + speak() in the same tick is silently dropped on iOS/Chrome.
    window.setTimeout(() => {
      if (ref.current.gen !== gen) return;
      window.speechSynthesis.resume();
      utterRef.current.forEach(u => window.speechSynthesis.speak(u));
    }, 120);
    guideProgress(t, false);
  }, [finishTrack, guideProgress, persist]);

  // ---- Recorded MP3 playback (primary) ----
  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      const a = new Audio();
      a.preload = "auto";
      a.setAttribute("playsinline", "");
      audioRef.current = a;
      a.addEventListener("ended", () => {
        if (ref.current.mode === "test") { setPlaying(false); setPaused(false); setStatus("Sound check finished — if you heard that, narration will play. Press play on a track."); return; }
        if (ref.current.mode === "recorded") finishTrack(ref.current.queue, ref.current.index);
      });
      a.addEventListener("timeupdate", () => {
        if (ref.current.mode !== "recorded" || !a.duration || a.paused) return;
        const t = ref.current.queue[ref.current.index]; if (!t) return;
        const seg = segmentAtFraction(t, a.currentTime / a.duration);
        if (seg !== ref.current.segment) {
          setSegment(seg);
          persist(ref.current.queue, ref.current.index, seg, ref.current.speed);
        }
      });
      a.addEventListener("loadedmetadata", () => {
        if (ref.current.pendingFrac >= 0 && a.duration) {
          a.currentTime = Math.min(a.duration - 0.05, ref.current.pendingFrac * a.duration);
          ref.current.pendingFrac = -1;
        }
      });
      a.addEventListener("error", () => {
        if (ref.current.mode === "recorded" && ref.current.playing) {
          const q = ref.current.queue, i = ref.current.index;
          setError("The recorded file could not load, so the device voice is reading this track instead.");
          speakFallback(q, i, ref.current.segment);
        }
      });
    }
    return audioRef.current;
  }, [finishTrack, persist, speakFallback]);

  const playTrack = useCallback((q: Track[], i: number, seg: number) => {
    const t = q[i]; if (!t) return;
    setError("");
    const url = recordedUrl(t);
    if (!url) { speakFallback(q, i, seg); return; }
    ref.current.mode = "recorded"; ref.current.gen++;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setRecorded(true);
    const a = getAudio();
    a.playbackRate = ref.current.speed;
    if (ref.current.loadedId !== t.id || a.src !== new URL(url, window.location.href).href) {
      ref.current.loadedId = t.id;
      ref.current.pendingFrac = seg > 0 ? segFraction(t, seg) : 0;
      a.src = url;
      a.load();
    } else if (a.duration) {
      a.currentTime = Math.min(a.duration - 0.05, segFraction(t, seg) * a.duration);
    } else {
      ref.current.pendingFrac = segFraction(t, seg);
    }
    setStatus("Playing recorded natural voice…");
    // Called synchronously from the tap handler so iPhone allows playback.
    a.play().then(() => setStatus("Playing recorded natural voice."))
      .catch(() => {
        setPlaying(false); setPaused(false);
        setError("Playback was blocked before it started. Tap play once more, and check the silent switch and headphone volume.");
        setStatus("");
      });
    guideProgress(t, false);
  }, [getAudio, guideProgress, speakFallback]);
  advanceRef.current = (q, i) => playTrack(q, i, 0);

  const playQueue = useCallback((tracksIn: Track[], start = 0, seg = 0) => {
    if (!tracksIn.length) return;
    setQueue(tracksIn); setIndex(start); setSegment(seg); setPlaying(true); setPaused(false);
    ref.current.queue = tracksIn; ref.current.index = start; ref.current.segment = seg;
    persist(tracksIn, start, seg, ref.current.speed);
    playTrack(tracksIn, start, seg);
  }, [playTrack, persist]);

  const toggle = useCallback(() => {
    const r = ref.current;
    if (r.playing && !r.paused) {
      if (r.mode === "recorded" || r.mode === "test") audioRef.current?.pause();
      else { r.gen++; if ("speechSynthesis" in window) window.speechSynthesis.cancel(); }
      setPaused(true); setStatus("Paused — tap play to continue where you left off.");
      return;
    }
    if (r.queue.length) {
      setPlaying(true); setPaused(false);
      if (r.mode === "recorded" && audioRef.current && r.loadedId === r.queue[r.index]?.id && audioRef.current.src) {
        audioRef.current.playbackRate = r.speed;
        setStatus("Playing recorded natural voice…");
        audioRef.current.play().then(() => setStatus("Playing recorded natural voice."))
          .catch(() => { setPlaying(false); setError("Playback was blocked. Tap play once more."); });
      } else playTrack(r.queue, r.index, r.segment);
    }
  }, [playTrack]);

  const stop = useCallback(() => {
    ref.current.gen++;
    audioRef.current?.pause();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setPlaying(false); setPaused(false); setStatus("");
  }, []);

  const jumpTrack = useCallback((i: number) => {
    const r = ref.current; if (i < 0 || i >= r.queue.length) return;
    setIndex(i); setSegment(0); setPlaying(true); setPaused(false);
    ref.current.index = i; ref.current.segment = 0;
    persist(r.queue, i, 0, r.speed); playTrack(r.queue, i, 0);
  }, [playTrack, persist]);

  const next = useCallback(() => jumpTrack(ref.current.index + 1), [jumpTrack]);
  const prev = useCallback(() => {
    const r = ref.current;
    if (r.segment > 0) {
      setSegment(0); ref.current.segment = 0;
      persist(r.queue, r.index, 0, r.speed);
      if (r.playing) playTrack(r.queue, r.index, 0);
    } else jumpTrack(r.index - 1);
  }, [jumpTrack, playTrack, persist]);

  const jumpSegment = useCallback((seg: number) => {
    const r = ref.current; const t = r.queue[r.index]; if (!t) return;
    const s = Math.max(0, Math.min(t.segments.length - 1, seg));
    setSegment(s); setPlaying(true); setPaused(false); ref.current.segment = s;
    persist(r.queue, r.index, s, r.speed);
    playTrack(r.queue, r.index, s);
  }, [playTrack, persist]);

  const setSpeed = useCallback((s: number) => {
    setSpeedState(s); ref.current.speed = s;
    const r = ref.current; persist(r.queue, r.index, r.segment, s);
    if (audioRef.current) audioRef.current.playbackRate = s;
    if (r.playing && r.mode === "tts") speakFallback(r.queue, r.index, r.segment);
  }, [persist, speakFallback]);

  const testSound = useCallback(() => {
    setError(""); stop();
    ref.current.mode = "test";
    const a = getAudio();
    ref.current.loadedId = "__test";
    a.src = SOUND_CHECK_URL; a.playbackRate = 1; a.load();
    setPaused(false); setStatus("Playing sound check…");
    a.play().then(() => setStatus("Playing sound check — you should hear the natural voice now."))
      .catch(() => { setPlaying(false); setError("Sound check was blocked. Tap it once more, and check the silent switch and volume."); });
  }, [getAudio, stop]);

  const setSleep = useCallback((m: number) => { setSleepMins(m); setSleepLeft(m * 60); }, []);
  useEffect(() => {
    if (!sleepLeft) return;
    const id = setInterval(() => setSleepLeft(s => {
      if (s <= 1) { stop(); setSleepMins(0); return 0; }
      return s - 1;
    }), 1000);
    return () => clearInterval(id);
  }, [sleepLeft > 0, stop]); // eslint-disable-line react-hooks/exhaustive-deps

  // Media Session (lock screen / headphone controls where supported)
  useEffect(() => {
    if (!("mediaSession" in navigator) || !track) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({ title: track.title, artist: "Cyber Library · natural recorded voice", album: track.subtitle });
      navigator.mediaSession.playbackState = playing && !paused ? "playing" : "paused";
      navigator.mediaSession.setActionHandler("play", () => toggle());
      navigator.mediaSession.setActionHandler("pause", () => toggle());
      navigator.mediaSession.setActionHandler("nexttrack", () => next());
      navigator.mediaSession.setActionHandler("previoustrack", () => prev());
      navigator.mediaSession.setActionHandler("seekforward", () => jumpSegment(ref.current.segment + 1));
      navigator.mediaSession.setActionHandler("seekbackward", () => jumpSegment(ref.current.segment - 1));
    } catch { /* unsupported */ }
  }, [track, playing, paused, toggle, next, prev, jumpSegment]);

  const addToQueue = useCallback((t: Track) => {
    setQueue(q => { const nq = q.length ? [...q, t] : [t]; persist(nq, ref.current.index, ref.current.segment, ref.current.speed); return nq; });
  }, [persist]);
  const removeFromQueue = useCallback((i: number) => {
    setQueue(q => { const nq = q.filter((_, x) => x !== i); persist(nq, Math.min(ref.current.index, Math.max(0, nq.length - 1)), ref.current.segment, ref.current.speed); return nq; });
    if (i < ref.current.index) setIndex(x => Math.max(0, x - 1));
  }, [persist]);
  const clearQueue = useCallback(() => { stop(); setQueue([]); setIndex(0); setSegment(0); persist([], 0, 0, ref.current.speed); }, [stop, persist]);

  return {
    track, queue, index, segment, playing, paused, speed, sleepMins, sleepLeft, supported, error, status, recorded,
    playQueue, toggle, stop, next, prev, jumpSegment, jumpTrack, setSpeed, setSleep, testSound,
    addToQueue, removeFromQueue, clearQueue,
  };
}

function Art({ track, size = 56 }: { track: Track; size?: number }) {
  return <div aria-hidden className="relative grid shrink-0 place-items-center overflow-hidden rounded-2xl" style={{ width: size, height: size, background: `linear-gradient(150deg,hsl(${track.hue} 65% 34%),hsl(${track.hue + 40} 70% 15%))` }}>
    <Headphones className="text-white/85" style={{ width: size * 0.42, height: size * 0.42 }} />
  </div>;
}
function PlayingBars() {
  return <span aria-hidden className="flex items-end gap-[3px]">{[10, 16, 7].map((h, i) => <span key={i} className="w-[3px] animate-pulse rounded bg-[var(--accent)]" style={{ height: h, animationDelay: `${i * 180}ms` }} />)}</span>;
}

export function TrackRow({ track, player, onPlay }: { track: Track; player: Player; onPlay: () => void }) {
  const active = player.track?.id === track.id;
  return <div className={`flex items-center gap-3 rounded-3xl p-3 ring-1 ${active ? "bg-emerald-500/10 ring-emerald-400/40" : "bg-[var(--surface)] ring-[var(--border)]"}`}>
    <button aria-label={`${active && player.playing && !player.paused ? "Pause" : "Play"} ${track.title}`} onClick={() => active ? player.toggle() : onPlay()}
      className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-[var(--on-accent)]">
      {active && player.playing && !player.paused ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5" />}
    </button>
    <Art track={track} size={48} />
    <div className="min-w-0 flex-1">
      <p className="truncate font-extrabold leading-tight">{track.title}</p>
      <p className="mt-0.5 truncate text-xs text-[var(--dim)]">{track.subtitle}</p>
      <p className="mt-0.5 text-[11px] font-bold uppercase tracking-wide text-[var(--dim)]">{track.kind} · ~{fmtDur(track, player.speed)} narration</p>
    </div>
    {active && player.playing && !player.paused && <PlayingBars />}
    <button aria-label={`Add ${track.title} to queue`} className="shrink-0 rounded-full bg-white/5 p-2.5 text-[var(--dim)]" onClick={() => player.addToQueue(track)}><ListPlus className="h-5 w-5" /></button>
  </div>;
}

export function AudioHome({ tracks, player, phasePct, openFull, beginnerDone }: { tracks: Track[]; player: Player; phasePct: (id: string) => number; openFull: () => void; beginnerDone?: Set<string> }) {
  const [q, setQ] = useState("");
  const [openPhase, setOpenPhase] = useState<string | null>(PHASES[0]!.id);
  const [openNewLevel, setOpenNewLevel] = useState<number | null>(0);
  const newTracks = tracks.filter(t => t.kind === "I Am New lesson");
  const newDone = beginnerDone ?? new Set<string>();
  const newDoneCount = newTracks.filter(t => t.beginnerLessonId && newDone.has(t.beginnerLessonId)).length;
  const newContinue = newTracks.find(t => !(t.beginnerLessonId && newDone.has(t.beginnerLessonId))) ?? newTracks[0];
  const mission = tracks.find(t => t.id === "mission")!;
  const guides = ITEMS.filter(i => i.guide);
  const reportTracks = tracks.filter(t => t.kind === "Audio briefing");
  const phaseTracks = (pid: string) => tracks.filter(t => t.phase === pid);
  const results = useMemo(() => {
    const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return [];
    return tracks.filter(t => tokens.every(tok => `${t.title} ${t.subtitle} ${t.kind}`.toLowerCase().includes(tok))).slice(0, 30);
  }, [q, tracks]);

  return <div className="space-y-9">
    <header>
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-[var(--accent)]"><Headphones className="h-4 w-4" /> Audio mode · headphones in</p>
      <h1 className="serif mt-1 text-4xl font-semibold leading-tight">Listen to the<br />whole library.</h1>
      <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--dim)]">
        {tracks.length} listenable tracks — today's mission, {tracks.filter(t => t.kind === "I Am New lesson").length} I Am New concepts (about 60 minutes per level, {Math.round(tracks.filter(t => t.kind === "I Am New lesson").reduce((a, t) => a + estMins(t), 0) / 60 * 10) / 10} hours), every guide chapter, path steps, report briefings and catalogue overviews.
        Every track is a natural-voice recording that plays like a podcast episode in your headphones — no robotic device voice.
        Commercial books are narrated as overviews only.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button className="flex items-center gap-2 rounded-full bg-[var(--surface2)] px-5 py-3 font-extrabold ring-1 ring-[var(--accent)]" onClick={player.testSound}>
          <Play className="h-4 w-4 text-[var(--accent)]" /> Test sound — hear the voice
        </button>
        {player.status && <p role="status" className="text-sm font-bold text-[var(--accent)]">{player.status}</p>}
      </div>
      {player.error && <p role="alert" className="mt-3 rounded-2xl bg-amber-500/15 p-4 text-sm font-semibold text-amber-200">{player.error}</p>}

    </header>

    <section id="audio-listen" aria-label="Today's episode" className="scroll-mt-32 rounded-3xl bg-gradient-to-br from-emerald-500/25 via-[var(--surface)] to-[var(--surface)] p-5 ring-1 ring-emerald-400/30 sm:p-6">
      <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">Today's 1-hour episode</p>
      <h2 className="serif mt-2 text-2xl font-semibold leading-tight sm:text-3xl">{mission.title.replace("Today's mission: ", "")}</h2>
      <p className="mt-1 text-sm text-[var(--dim)]">{mission.subtitle} · ~{fmtDur(mission, player.speed)} spoken plan + checkpoint</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button className="flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-extrabold text-[var(--on-accent)]"
          onClick={() => player.track?.id === "mission" ? player.toggle() : player.playQueue([mission, ...phaseTracks("ccna").filter(t => t.kind === "Guide chapter")])}>
          {player.track?.id === "mission" && player.playing && !player.paused ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          {player.track?.id === "mission" && player.playing ? (player.paused ? "Resume episode" : "Pause episode") : "Play today's episode"}
        </button>
        <button className="rounded-full px-5 py-3 font-extrabold ring-1 ring-[var(--border)]" onClick={() => { if (!player.track) player.playQueue([mission, ...phaseTracks("ccna").filter(t => t.kind === "Guide chapter")]); openFull(); }}>Open player</button>
      </div>
      <p className="mt-3 text-xs text-[var(--dim)]">After the mission, the queue continues into the CCNA guide chapters automatically.</p>
    </section>

    {player.track && <section aria-label="Continue listening">
      <h2 className="text-lg font-extrabold">Continue listening</h2>
      <div className="mt-3"><TrackRow track={player.track} player={player} onPlay={() => player.toggle()} /></div>
      <p className="mt-2 text-xs text-[var(--dim)]">Paragraph {player.segment + 1} of {player.track.segments.length} · position saves automatically and syncs with Book mode progress.</p>
    </section>}

    <section id="audio-new" aria-label="I Am New playlist" className="scroll-mt-32">
      <div className="rounded-3xl bg-gradient-to-br from-sky-500/20 via-[var(--surface)] to-[var(--surface)] p-5 ring-1 ring-sky-400/30 sm:p-6">
        <p className="text-xs font-bold uppercase tracking-widest text-sky-300">I Am New · basic to pro</p>
        <h2 className="serif mt-1 text-2xl font-semibold sm:text-3xl">New to cybersecurity? Listen from zero.</h2>
        <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--dim)]">
          {newTracks.length} beginner concepts across Levels 0–8, about 60 minutes of listening per level — computer basics to AI security and career roadmap —
          each narrated in the natural voice with example, glossary, hands-on task and checkpoint answers.
          Finishing a lesson here marks it done in Book mode too. {newDoneCount} of {newTracks.length} done ({Math.round(newDoneCount / Math.max(1, newTracks.length) * 100)}%).
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button className="flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-extrabold text-[var(--on-accent)]"
            onClick={() => newContinue && player.playQueue(newTracks, newTracks.indexOf(newContinue))}>
            <Play className="h-5 w-5" /> {newDoneCount === 0 ? "Play Level 0, Lesson 1" : "Continue I Am New"}
          </button>
          <button className="rounded-full px-5 py-3 font-extrabold ring-1 ring-[var(--border)]" onClick={() => player.playQueue(newTracks)}>
            Play all {newTracks.length} in order
          </button>
        </div>
        {newContinue && <p className="mt-3 text-sm text-[var(--dim)]">Next up: <strong className="text-[var(--text)]">{newContinue.title}</strong> · {newContinue.subtitle}</p>}
      </div>
      <div className="mt-3 space-y-3">
        {BEGINNER_LEVELS.map(level => {
          const list = newTracks.filter(t => t.beginnerLevel === level.n);
          const doneInLevel = list.filter(t => t.beginnerLessonId && newDone.has(t.beginnerLessonId)).length;
          const total = Math.round(list.reduce((a, t) => a + estMins(t, player.speed), 0));
          const open = openNewLevel === level.n;
          return <div key={level.id} className="overflow-hidden rounded-3xl bg-[var(--surface)] ring-1 ring-[var(--border)]">
            <div className="flex items-center gap-3 p-4">
              <button aria-label={`Play I Am New Level ${level.n} ${level.title} playlist`} className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-[var(--on-accent)]" style={{ background: level.color }}
                onClick={() => player.playQueue(list)}><Play className="ml-0.5 h-5 w-5" /></button>
              <button className="min-w-0 flex-1 text-left" aria-expanded={open} onClick={() => setOpenNewLevel(open ? null : level.n)}>
                <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: level.color }}>I Am New · Level {level.n} · {doneInLevel}/{list.length} done</p>
                <p className="font-extrabold leading-tight">{level.title}</p>
                <p className="text-xs text-[var(--dim)]">{list.length} concepts · {total >= 60 ? `${Math.floor(total / 60)}h ${total % 60}m` : `${total} min`} narration at {player.speed}× · {level.tagline}</p>
              </button>
              <ChevronDown className={`h-5 w-5 shrink-0 text-[var(--dim)] transition-transform ${open ? "rotate-180" : ""}`} />
            </div>
            {open && <div className="space-y-2 px-3 pb-3">{list.map((t, i) => <TrackRow key={t.id} track={t} player={player} onPlay={() => player.playQueue(list, i)} />)}</div>}
          </div>;
        })}
      </div>
    </section>

    <section aria-label="Search audio">
      <label className="flex items-center gap-2 rounded-2xl bg-[var(--surface)] px-4 py-1 ring-1 ring-[var(--border)] focus-within:ring-[var(--accent)]">
        <Search className="h-5 w-5 shrink-0 text-[var(--dim)]" />
        <input aria-label="Search audio tracks" placeholder="Search tracks: subnetting, prompt injection, DLP…" className="w-full bg-transparent py-3 outline-none" value={q} onChange={e => setQ(e.target.value)} />
        {q && <button aria-label="Clear audio search" onClick={() => setQ("")}><X className="h-5 w-5" /></button>}
      </label>
      {q && <div className="mt-3 space-y-2">
        <p role="status" className="text-sm font-bold">{results.length} track{results.length === 1 ? "" : "s"} for “{q}”</p>
        {results.map((t, i) => <TrackRow key={t.id} track={t} player={player} onPlay={() => player.playQueue(results, i)} />)}
        {results.length === 0 && <p className="rounded-3xl bg-[var(--surface)] p-6 text-center text-sm text-[var(--dim)] ring-1 ring-[var(--border)]">0 tracks match. Try fewer words.</p>}
      </div>}
    </section>

    <section id="audio-playlists" aria-label="Phase playlists" className="scroll-mt-32">
      <h2 className="flex items-center gap-2 text-lg font-extrabold"><ListMusic className="h-5 w-5 text-[var(--accent)]" /> Phase playlists</h2>
      <p className="mt-1 text-sm text-[var(--dim)]">One playlist per phase of your path — steps, chapters and overviews in order.</p>
      <div className="mt-4 space-y-3">
        {PHASES.map(p => {
          const list = phaseTracks(p.id);
          const total = Math.round(list.reduce((a, t) => a + estMins(t, player.speed), 0));
          const open = openPhase === p.id;
          return <div key={p.id} className="overflow-hidden rounded-3xl bg-[var(--surface)] ring-1 ring-[var(--border)]">
            <div className="flex items-center gap-3 p-4">
              <button aria-label={`Play ${p.name} playlist`} className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-[var(--on-accent)]" style={{ background: p.color }}
                onClick={() => player.playQueue(list)}><Play className="ml-0.5 h-5 w-5" /></button>
              <button className="min-w-0 flex-1 text-left" aria-expanded={open} onClick={() => setOpenPhase(open ? null : p.id)}>
                <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: p.color }}>Phase {p.n} · {phasePct(p.id)}% done</p>
                <p className="font-extrabold leading-tight">{p.name} playlist</p>
                <p className="text-xs text-[var(--dim)]">{list.length} tracks · ~{total >= 60 ? `${Math.floor(total / 60)}h ${total % 60}m` : `${total} min`} at {player.speed}× · {p.sub}</p>
              </button>
              <ChevronDown className={`h-5 w-5 shrink-0 text-[var(--dim)] transition-transform ${open ? "rotate-180" : ""}`} />
            </div>
            {open && <div className="space-y-2 px-3 pb-3">{list.map((t, i) => <TrackRow key={t.id} track={t} player={player} onPlay={() => player.playQueue(list, i)} />)}</div>}
          </div>;
        })}
      </div>
    </section>

    <section aria-label="Guide albums">
      <h2 className="text-lg font-extrabold">Guides as audiobooks</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {guides.map(item => {
          const list = tracks.filter(t => t.itemId === item.id && t.kind === "Guide chapter");
          return <div key={item.id} className="rounded-3xl bg-[var(--surface)] p-4 ring-1 ring-[var(--border)]">
            <div className="flex items-center gap-3">
              <Art track={list[0]!} size={52} />
              <div className="min-w-0 flex-1"><p className="font-extrabold leading-tight">{item.title}</p>
                <p className="text-xs text-[var(--dim)]">{list.length} chapters · ~{Math.round(list.reduce((a, t) => a + estMins(t, player.speed), 0))} min · {phaseName(item.phase)}</p></div>
              <button aria-label={`Play ${item.title} from chapter 1`} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-[var(--on-accent)]" onClick={() => player.playQueue(list)}><Play className="ml-0.5 h-5 w-5" /></button>
            </div>
            <div className="mt-3 space-y-1.5">{list.map((t, i) => (
              <button key={t.id} onClick={() => player.playQueue(list, i)} aria-label={`Play chapter ${i + 1}: ${t.title}`}
                className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm ${player.track?.id === t.id ? "bg-emerald-500/10 font-extrabold" : "bg-white/[.03]"}`}>
                <span className="text-xs font-bold text-[var(--accent)]">{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0 flex-1 truncate">{t.title}</span>
                {player.track?.id === t.id && player.playing && !player.paused && <PlayingBars />}
                <span className="shrink-0 text-xs text-[var(--dim)]">~{fmtDur(t, player.speed)}</span>
              </button>))}
            </div>
          </div>;
        })}
      </div>
    </section>

    <section id="audio-reports" aria-label="Report briefings" className="scroll-mt-32">
      <div className="flex items-end justify-between gap-3">
        <h2 className="text-lg font-extrabold">Report briefings</h2>
        <button className="flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-extrabold text-[var(--on-accent)]" onClick={() => player.playQueue(reportTracks)}><Play className="h-3.5 w-3.5" /> Play all {reportTracks.length}</button>
      </div>
      <div className="mt-3 space-y-2">{reportTracks.map((t, i) => <TrackRow key={t.id} track={t} player={player} onPlay={() => player.playQueue(reportTracks, i)} />)}</div>
    </section>

    <section id="audio-queue" aria-label="Queue" className="scroll-mt-32">
      <div className="flex items-end justify-between gap-3">
        <h2 className="text-lg font-extrabold">Up next {player.queue.length > 0 && <span className="text-sm font-bold text-[var(--dim)]">({player.queue.length - player.index} incl. current)</span>}</h2>
        {player.queue.length > 0 && <button className="text-xs font-extrabold text-rose-300" onClick={player.clearQueue}>Clear queue</button>}
      </div>
      {player.queue.length === 0
        ? <p className="mt-3 rounded-3xl bg-[var(--surface)] p-6 text-center text-sm text-[var(--dim)] ring-1 ring-[var(--border)]">Queue is empty. Press play on any playlist, or tap + on a track to line it up.</p>
        : <div className="mt-3 space-y-2">{player.queue.map((t, i) => (
          <div key={`${t.id}-${i}`} className="flex items-center gap-2">
            <div className="min-w-0 flex-1"><TrackRow track={t} player={player} onPlay={() => player.jumpTrack(i)} /></div>
            <button aria-label={`Remove ${t.title} from queue`} className="shrink-0 rounded-full bg-white/5 p-2 text-[var(--dim)]" onClick={() => player.removeFromQueue(i)}><X className="h-4 w-4" /></button>
          </div>))}
        </div>}
    </section>
    <p className="pb-2 text-xs leading-5 text-[var(--dim)]">
      Narration is a natural-voice recording for every track, played as real audio — that is why it works in headphones inside the app, where the phone's built-in reading voice stays silent.
      If you edit today's mission, that one episode falls back to the device voice (labelled in the player) until it is re-recorded.
      Lock-screen and headphone buttons work where the browser supports Media Session. Your place, speed and queue are saved on the server.
    </p>
  </div>;
}

export function MiniPlayer({ player, openFull, bottomClass }: { player: Player; openFull: () => void; bottomClass: string }) {
  if (!player.track) return null;
  const t = player.track;
  return <div className={`fixed inset-x-3 z-40 mx-auto max-w-xl rounded-3xl bg-[var(--surface2)] p-2.5 shadow-2xl ring-1 ring-[var(--border)] ${bottomClass}`}>
    <div className="flex items-center gap-3">
      <button className="flex min-w-0 flex-1 items-center gap-3 text-left" onClick={openFull} aria-label={`Open player: ${t.title}`}>
        <Art track={t} size={44} />
        <span className="min-w-0"><span className="block truncate text-sm font-extrabold">{t.title}</span>
          <span className="block truncate text-xs text-[var(--dim)]">{t.subtitle} · para {player.segment + 1}/{t.segments.length} · {player.speed}×</span></span>
      </button>
      <button aria-label="Previous track in mini player" className="rounded-full bg-white/5 p-2.5" onClick={player.prev}><SkipBack className="h-5 w-5" /></button>
      <button aria-label={player.playing && !player.paused ? "Pause in mini player" : "Play in mini player"} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-[var(--on-accent)]" onClick={player.toggle}>
        {player.playing && !player.paused ? <Pause className="h-6 w-6" /> : <Play className="ml-0.5 h-6 w-6" />}
      </button>
      <button aria-label="Next track in mini player" className="rounded-full bg-white/5 p-2.5" onClick={player.next}><SkipForward className="h-5 w-5" /></button>
    </div>
    <div className="mx-1 mt-2 h-1 overflow-hidden rounded-full bg-white/10"><div className="h-full bg-[var(--accent)] transition-all" style={{ width: `${((player.segment + 1) / t.segments.length) * 100}%` }} /></div>
  </div>;
}

export function FullPlayer({ player, close }: { player: Player; close: () => void }) {
  const t = player.track;
  if (!t) return null;
  const pct = ((player.segment + 1) / t.segments.length) * 100;
  return <div className="fixed inset-0 z-50 overflow-y-auto bg-[var(--bg)] pb-safe" role="dialog" aria-modal="true" aria-label={`Now playing ${t.title}`}>
    <div className="mx-auto max-w-xl px-4 pb-12 pt-safe">
      <div className="flex items-center justify-between py-3">
        <button aria-label="Close player" className="rounded-full bg-white/5 p-2.5" onClick={close}><ChevronDown className="h-6 w-6" /></button>
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--dim)]">Now playing · natural recorded voice</p>
        <span className="w-11" />
      </div>
      <div className="relative overflow-hidden rounded-[2rem] p-6" style={{ background: `linear-gradient(155deg,hsl(${t.hue} 65% 34%),hsl(${t.hue + 40} 70% 13%) 75%)` }}>
        <Headphones className="h-14 w-14 text-white/85" />
        <p className="mt-8 text-[11px] font-bold uppercase tracking-[.16em] text-white/70">{t.kind} · ~{fmtDur(t, player.speed)}</p>
        <h2 className="serif mt-1 text-3xl font-semibold leading-tight text-white">{t.title}</h2>
        <p className="mt-1 text-sm text-white/75">{t.subtitle}</p>
        {player.playing && !player.paused && <div className="mt-4"><PlayingBars /></div>}
      </div>

      {player.error && <p role="alert" className="mt-4 rounded-2xl bg-amber-500/15 p-4 text-sm font-semibold text-amber-200">{player.error}</p>}
      <div className="mt-6">
        <div className="h-2 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} aria-label="Track progress by paragraph">
          <div className="h-full rounded-full bg-[var(--accent)] transition-all" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-1.5 flex justify-between text-xs font-bold text-[var(--dim)]">
          <span>Paragraph {player.segment + 1} of {t.segments.length}</span>
          <span>Track {player.index + 1} of {player.queue.length}</span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-3">
        <button aria-label="Previous paragraph" className="grid h-12 w-12 place-items-center rounded-full bg-white/5" onClick={() => player.jumpSegment(player.segment - 1)}><RotateCcw className="h-5 w-5" /></button>
        <button aria-label="Previous track" className="grid h-14 w-14 place-items-center rounded-full bg-white/5" onClick={player.prev}><SkipBack className="h-6 w-6" /></button>
        <button aria-label={player.playing && !player.paused ? "Pause narration" : "Play narration"} className="grid h-20 w-20 place-items-center rounded-full bg-[var(--accent)] text-[var(--on-accent)] shadow-lg" onClick={player.toggle}>
          {player.playing && !player.paused ? <Pause className="h-9 w-9" /> : <Play className="ml-1 h-9 w-9" />}
        </button>
        <button aria-label="Next track" className="grid h-14 w-14 place-items-center rounded-full bg-white/5" onClick={player.next}><SkipForward className="h-6 w-6" /></button>
        <button aria-label="Next paragraph" className="grid h-12 w-12 place-items-center rounded-full bg-white/5" onClick={() => player.jumpSegment(player.segment + 1)}><RotateCw className="h-5 w-5" /></button>
      </div>
      <div className="mt-3 text-center">
        <button aria-label="Stop narration" className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold text-[var(--dim)] ring-1 ring-[var(--border)]" onClick={player.stop}><Square className="h-3.5 w-3.5" /> Stop</button>
      </div>

      <section aria-label="Playback settings" className="mt-7 space-y-4 rounded-3xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--dim)]">Speed</p>
          <div className="mt-2 grid grid-cols-5 gap-1.5">
            {[0.75, 1, 1.25, 1.5, 2].map(s => <button key={s} aria-pressed={player.speed === s} aria-label={`Playback speed ${s} times`}
              className={`rounded-full py-2.5 text-sm font-extrabold ring-1 ${player.speed === s ? "bg-[var(--accent)] text-[var(--on-accent)] ring-transparent" : "ring-[var(--border)]"}`}
              onClick={() => player.setSpeed(s)}>{s}×</button>)}
          </div>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--dim)]">Voice</p>
          <p className="mt-2 text-sm leading-6 text-[var(--dim)]">{player.recorded
            ? "Natural recorded voice — the same human-sounding narration on every track, played as real audio in your headphones."
            : "Device-voice fallback for this track only, because its text was updated after recording. Every other track uses the natural recorded voice."}</p>
          <button className="mt-2 flex items-center gap-2 rounded-full bg-[var(--bg)] px-4 py-2.5 text-sm font-extrabold ring-1 ring-[var(--accent)]" onClick={player.testSound}>
            <Play className="h-4 w-4 text-[var(--accent)]" /> Test sound
          </button>
          {player.status && <p role="status" className="mt-2 text-sm font-bold text-[var(--accent)]">{player.status}</p>}
        </div>
        <div>
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[var(--dim)]"><Moon className="h-3.5 w-3.5" /> Sleep timer {player.sleepLeft > 0 && <span className="text-[var(--accent)]">· stops in {Math.floor(player.sleepLeft / 60)}:{String(player.sleepLeft % 60).padStart(2, "0")}</span>}</p>
          <div className="mt-2 grid grid-cols-6 gap-1.5">
            {[0, 5, 10, 15, 30, 60].map(m => <button key={m} aria-pressed={player.sleepMins === m} aria-label={m === 0 ? "Sleep timer off" : `Sleep timer ${m} minutes`}
              className={`rounded-full py-2.5 text-sm font-extrabold ring-1 ${player.sleepMins === m ? "bg-[var(--accent)] text-[var(--on-accent)] ring-transparent" : "ring-[var(--border)]"}`}
              onClick={() => player.setSleep(m)}>{m === 0 ? "Off" : `${m}m`}</button>)}
          </div>
        </div>
      </section>

      <section aria-label="Paragraphs — tap to jump" className="mt-7">
        <h3 className="font-extrabold">Tap a paragraph to jump there</h3>
        <div className="mt-3 space-y-2">
          {t.segments.map((seg, i) => <button key={i} onClick={() => player.jumpSegment(i)} aria-current={i === player.segment ? "true" : undefined}
            aria-label={`Play from paragraph ${i + 1}`}
            className={`w-full rounded-2xl p-4 text-left text-sm leading-6 ring-1 ${i === player.segment ? "bg-emerald-500/10 ring-emerald-400/40" : "bg-[var(--surface)] ring-[var(--border)] text-[var(--dim)]"}`}>
            <span className="mb-1 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wide text-[var(--accent)]">
              {i === player.segment && player.playing && !player.paused ? <PlayingBars /> : <Play className="h-3 w-3" />} Paragraph {i + 1}
            </span>{seg}
          </button>)}
        </div>
      </section>

      {player.queue.length > 1 && <section aria-label="Up next" className="mt-7">
        <h3 className="font-extrabold">Up next</h3>
        <div className="mt-3 space-y-2">
          {player.queue.slice(player.index + 1).map((qt, i) => <TrackRow key={`${qt.id}-${i}`} track={qt} player={player} onPlay={() => player.jumpTrack(player.index + 1 + i)} />)}
          {player.index + 1 >= player.queue.length && <p className="text-sm text-[var(--dim)]">End of queue — narration stops after this track.</p>}
        </div>
      </section>}
    </div>
  </div>;
}
