-- Elevenfold — initial schema
-- Run in the Supabase SQL editor, or via `supabase db push` with the CLI.

-- =====================================================================
-- profiles: one row per auth user (manager name shown on leaderboard)
-- =====================================================================
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null default 'Gaffer',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "profiles are viewable by everyone" on public.profiles;
create policy "profiles are viewable by everyone"
  on public.profiles for select using (true);

drop policy if exists "users manage their own profile" on public.profiles;
create policy "users manage their own profile"
  on public.profiles for all
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- auto-create a profile when a new auth user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, username)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'username', 'Gaffer'))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- =====================================================================
-- runs: a completed campaign / leaderboard entry
-- =====================================================================
create table if not exists public.runs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete set null,
  username text not null,
  formation text not null,
  mode text not null check (mode in ('classic', 'almanac')),
  team_rating numeric(5, 1) not null,
  outcome text not null,
  score integer not null,
  xi jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists runs_score_idx on public.runs (score desc);
create index if not exists runs_user_idx on public.runs (user_id);

alter table public.runs enable row level security;

-- anyone can read the leaderboard
drop policy if exists "runs are viewable by everyone" on public.runs;
create policy "runs are viewable by everyone"
  on public.runs for select using (true);

-- guests (anon) and signed-in users can insert; a signed-in user's row must
-- carry their own uid, guests insert with a null user_id.
drop policy if exists "anyone can submit a run" on public.runs;
create policy "anyone can submit a run"
  on public.runs for insert
  with check (user_id is null or auth.uid() = user_id);

-- only the owner can delete their run
drop policy if exists "owners can delete their runs" on public.runs;
create policy "owners can delete their runs"
  on public.runs for delete using (auth.uid() = user_id);
