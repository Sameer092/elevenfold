# ⚽ Elevenfold — *Draft the greatest XI ever*

Elevenfold is a football drafting game. Each turn you're dealt a **random historic
national team**; you pick **one legend** from it to fill an open slot in your
formation. Complete your starting eleven, then send them into a **simulated
World Cup** — group stage to final — and climb the leaderboard.

> One draw. One squad. One pick.

Built as a responsive React app with an optional Supabase backend for accounts
and a global leaderboard. It's a fresh, original take — new name, new UI, new
data — inspired by the "draft an XI" genre.

---

## ✨ Features

- **Draft loop** — roll a squad, pick a player, repeat 11× with limited rerolls.
- **Two modes** — *Classic* (ratings shown) and *Almanac* (ratings hidden — pure knowledge).
- **Four formations** — 4-3-3, 4-4-2, 3-5-2, 4-2-3-1, each with position-locked slots.
- **Tournament sim** — Poisson-based match engine, chemistry bonuses, stage-by-stage results.
- **Leaderboard** — local (localStorage) out of the box; global once Supabase is connected.
- **Fully responsive** — mobile-first pitch, cards and layout.
- **Runs offline** — Supabase is optional; the game is 100% playable without it.

## 🧱 Stack

React 19 · JavaScript + TypeScript · Vite 8 · Tailwind CSS 3 · Zustand 5 · React Router 7 ·
Supabase (optional)

## 🚀 Getting started

Requires Node.js 20.19+ (or 22.12+).

```bash
npm install
npm run dev
```

Open the printed URL. That's it — no backend required to play.

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run lint` | Lint with oxlint |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build locally |

## 🔌 Supabase (optional, not set up yet)

There is no Supabase project connected to this repository yet, and none is needed to play.
The schema is ready for when one is added:

1. Create a Supabase project.
2. In the **SQL Editor**, run the migrations in order:
   - `supabase/migrations/0001_init.sql` (profiles + runs + row-level security)
   - `supabase/migrations/0002_catalog.sql` *(optional — DB-backed squad archive)*
3. Copy the placeholders into a local env file and fill in the project URL and **anon** key:
   ```bash
   cp .env.example .env.local
   ```
4. Restart `npm run dev`. Sign-up / sign-in and the global board turn on automatically.

To serve the squad archive from the database, run the optional catalog migration and seed it
from the bundled data with `npm run seed` (needs `SUPABASE_URL` and
`SUPABASE_SERVICE_ROLE_KEY` in your shell). The service-role key bypasses row-level
security — keep it on your machine only. See [SECURITY.md](SECURITY.md).

## 🌱 Growing the squad archive

The game ships with a curated set of iconic squads in
[`src/game/squads.ts`](src/game/squads.ts). To add more, append `Squad` objects there —
draws, positions and ratings all pick them up.

## 🗂️ Project structure

```
src/
  game/         types, formations, curated dataset, sim engine
  store/        zustand stores (game draft state, auth)
  lib/          supabase client, leaderboard persistence
  components/   Logo, PlayerCard, Pitch, NavBar, Footer
  pages/        Home, Play, Result, Leaderboard, Account
supabase/
  migrations/   SQL schema + row-level security policies
scripts/
  seed.mjs      optional DB seeder
.github/        CI (lint + build), Dependabot, PR template
```

## 🔒 Security

See [SECURITY.md](SECURITY.md) for how to report a vulnerability and how keys are handled.

## 📝 Notes on data

Player names, positions and years are historical fact; player **ratings** are
this game's own estimates for balancing, not official figures.

## License

All rights reserved. No license is granted to copy, modify or distribute this code.
