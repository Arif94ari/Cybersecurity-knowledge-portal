# Cyber Library

**Created by Mohammed Arif HAMEED**

A cybersecurity learning library that takes you from complete beginner to
Data + AI Security Architect — in **Book mode** and in **Audio mode** with
natural-voice narration for headphones. This is the standalone version:
a normal Vite + React + TypeScript web app with no backend. Your shelf,
highlights, notes, progress and audio position save in your browser
(localStorage).

## Features

- **I Am New (basic to pro)** — 9 levels (Computer Basics → Networking →
  Security Basics → Linux + Windows → Web Security → Cloud + Identity →
  Data Security / DLP / Purview → AI Security → Career Roadmap), each with
  **20 small concepts** and **about 60 minutes of listening per level**
  (180 concepts, 9.2 hours total). Every concept has a simple-language
  explanation, a real-life example, a glossary, a hands-on task and
  checkpoint questions with revealable answers.
- **Book mode** — curated catalogue with exact search and honest counts,
  original read-here guides with contents/highlights/notes, a 9-phase pro
  path (CCNA → SC-401 Purview → SecAI+ → SC-300 Entra → CISSP → SC-500 →
  SC-100 → CCSP → principal portfolio), report-pattern briefings, and a
  shelf with export/import.
- **Audio mode** — every guide chapter, path step, report briefing,
  catalogue overview, today's mission and all 180 I Am New concepts as
  natural-voice recorded tracks. Playlists per level/phase, queue, speed
  control, sleep timer, tap-a-paragraph seek, saved position, and
  lock-screen/headphone controls where supported.
- **Legal access labels** — original guides are read in-app; open official
  material links to its source; commercial books are catalogue entries only.
  No pirated text.

## Run it locally

You need [Node.js](https://nodejs.org/) 18+ (or Bun).

```bash
git clone https://github.com/Arif94ari/Cybersecurity-knowledge-portal.git
cd Cybersecurity-knowledge-portal
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

Production build:

```bash
npm run build     # typecheck + build into dist/
npm run preview   # preview the production build locally
```

## Deploy

**Vercel (easiest):** import this GitHub repo at
[vercel.com/new](https://vercel.com/new). Framework preset: **Vite**.
Build command `npm run build`, output directory `dist` (already set in
`vercel.json`). Deploy — done.

**Netlify:** import the repo, build command `npm run build`, publish
directory `dist` (SPA fallback is in `public/_redirects`).

**GitHub Pages:** run `npm run build` and publish the `dist/` folder
(the build uses relative asset paths, so subpath hosting works).

## Audio files

The natural-voice narration is **325 MP3 files, about 184 MB**, served
from `public/audio/`. They are **not committed to this GitHub repo**
(too large for a normal push), so a fresh clone runs fully in Book mode,
and Audio mode shows its player but tracks will not play until the MP3s
are added. To add them:

```bash
./scripts/copy-audio.sh /path/to/your/audio-folder
```

or copy the MP3s into `public/audio/` yourself, then rebuild/redeploy.
For hosting the audio with the site, use
[Git LFS](https://git-lfs.com/) (`git lfs track "public/audio/*.mp3"`)
or upload `public/audio/` to your host/CDN alongside `dist/`.
Track filenames are listed in `src/audioFiles.ts`.

## Tech

- Vite + React 19 + TypeScript + Tailwind CSS 4, lucide-react icons,
  TanStack Query for state caching.
- No backend, no accounts, no tracking. All user state is localStorage
  (`cyber-library-state-v1`); use Shelf export/import to move it.

## Credit

Created by **Mohammed Arif HAMEED**.
