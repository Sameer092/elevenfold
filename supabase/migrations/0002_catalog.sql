-- Elevenfold — content catalog (optional)
-- The game ships with a bundled dataset (src/game/squads.ts) so it runs fully
-- offline. These tables let you move the squad/player archive into the database
-- and grow it to hundreds of squads without redeploying the app.
-- Seed them with `npm run seed` (see scripts/seed.mjs).

create table if not exists public.squads (
  id text primary key,
  nation text not null,
  year integer not null,
  flag text not null,
  accent text not null default '#c6ff3f'
);

create table if not exists public.players (
  id text primary key,
  squad_id text not null references public.squads (id) on delete cascade,
  name text not null,
  pos text not null check (pos in ('GK', 'DF', 'MF', 'FW')),
  role text not null,
  rating integer not null check (rating between 40 and 99)
);

create index if not exists players_squad_idx on public.players (squad_id);

alter table public.squads enable row level security;
alter table public.players enable row level security;

drop policy if exists "squads are public" on public.squads;
create policy "squads are public" on public.squads for select using (true);

drop policy if exists "players are public" on public.players;
create policy "players are public" on public.players for select using (true);
