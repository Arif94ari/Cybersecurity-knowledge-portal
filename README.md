# Cyber Library

**Created by Mohammed Arif HAMEED**

A cybersecurity learning library that takes you from complete beginner to
Data + AI Security Architect — in Book mode and in Audio mode with
natural-voice narration for headphones.

## Features

- **I Am New (basic to pro)** — 9 levels (Computer Basics → Networking →
  Security Basics → Linux + Windows → Web Security → Cloud + Identity →
  Data Security / DLP / Purview → AI Security → Career Roadmap), each with
  **20 small concepts** and **about 60 minutes of listening per level**
  (9.2 hours total, measured). Every concept has a simple-language explanation, a
  real-life example, a glossary, a hands-on task and checkpoint questions
  with revealable answers. Progress, % complete, continue-where-you-left-off
  and in-section search are built in.
- **Book mode** — curated catalogue with exact search and honest counts,
  original read-here guides with contents/highlights/notes, a 9-phase pro
  path (CCNA → SC-401 Purview → SecAI+ → SC-300 Entra → CISSP → SC-500 →
  SC-100 → CCSP → principal portfolio), report-pattern briefings, and a
  server-saved shelf with export/import.
- **Audio mode** — every guide chapter, path step, report briefing,
  catalogue overview, today's mission and all 180 I Am New concepts as
  natural-voice recorded tracks. Playlists per level/phase, queue, speed
  control, sleep timer, tap-a-paragraph seek, saved position, and
  lock-screen/headphone controls where supported. Finishing a concept
  recording marks it done in Book mode too.
- **Legal access labels** — original guides are read in-app; open official
  material links to its source; commercial books are catalogue entries only.
  No pirated text.

## Tech

- TypeScript, React client (`client/`), typed server actions
  (`server/src/actions.ts`), Drizzle schema + SQL migrations (`drizzle/`).
- User state (shelf, highlights, notes, progress, audio position) is stored
  server-side in SQLite via the Muse web-artifact runtime.
- Narration MP3s are owned assets under `client/src/assets/audio/`
  (pre-recorded; no device text-to-speech, no external audio service).

## How to run

This project is a **Muse web artifact** (TypeScript space). It runs inside
the Muse runtime, which provides the server-action host, database and
build pipeline described in `AGENTS.md` and `space.json`.

For local development inside that environment:

```bash
bun install
bun run typecheck   # client + server
```

Build and publish through the Muse web-artifact tools; do not hand-edit
the built bundle. Note that `package.json` references Muse SDK packages
by local path, so a plain clone outside Muse will not install as-is —
the source is published for reading, learning and reuse of the content
structure.

> **GitHub note:** the narration audio is large (~150 MB of MP3s).
> Use [Git LFS](https://git-lfs.com/) for `client/src/assets/audio/*.mp3`
> before pushing, or exclude the audio folder and regenerate narration
> from the concept text in `client/src/beginnerData.ts` and
> `client/src/beginnerConcepts.ts`.

## Repository hygiene

- No secrets, credentials or personal data are stored in this repository.
  Runtime databases (`app.db*`), build output, audits and environment
  files are excluded via `.gitignore`.
- Learning content is original. External references link to official
  sources (Cisco, Microsoft Learn, CompTIA, NIST, MITRE, ISC2) and are
  summarised, never copied.

## Credit

Created by **Mohammed Arif HAMEED**.
