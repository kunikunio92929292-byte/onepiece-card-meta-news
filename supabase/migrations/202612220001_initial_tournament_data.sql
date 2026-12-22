-- One Piece Card Meta News: tournament data ingestion
-- Apply this migration in the Supabase SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.import_runs (
  id uuid primary key default gen_random_uuid(),
  import_type text not null check (import_type in ('entries','matches')),
  source_name text not null,
  source_url text,
  event_name text not null,
  event_date date not null,
  region text not null default 'JP',
  row_count integer not null default 0,
  status text not null default 'completed',
  created_at timestamptz not null default now()
);

create table if not exists public.tournament_entries (
  id uuid primary key default gen_random_uuid(),
  import_run_id uuid references public.import_runs(id) on delete set null,
  event_name text not null,
  event_date date not null,
  source_name text not null,
  source_url text,
  region text not null default 'JP',
  player_name text not null,
  leader text not null,
  placement integer,
  wins integer not null default 0 check (wins >= 0),
  losses integer not null default 0 check (losses >= 0),
  draws integer not null default 0 check (draws >= 0),
  player_count integer,
  format text,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.tournament_matches (
  id uuid primary key default gen_random_uuid(),
  import_run_id uuid references public.import_runs(id) on delete set null,
  event_name text not null,
  event_date date not null,
  source_name text not null,
  source_url text,
  region text not null default 'JP',
  round_number integer,
  player1 text not null,
  player1_leader text not null,
  player2 text not null,
  player2_leader text not null,
  winner text not null check (winner in ('player1','player2','draw')),
  created_at timestamptz not null default now()
);

create index if not exists tournament_entries_date_idx on public.tournament_entries(event_date desc);
create index if not exists tournament_entries_leader_idx on public.tournament_entries(leader);
create index if not exists tournament_matches_date_idx on public.tournament_matches(event_date desc);
create index if not exists tournament_matches_leaders_idx on public.tournament_matches(player1_leader, player2_leader);

alter table public.import_runs enable row level security;
alter table public.tournament_entries enable row level security;
alter table public.tournament_matches enable row level security;

-- No anon/public policies are created. Server-side service-role access is used by
-- the protected ingestion route; add authenticated read policies when login is implemented.

-- Prevent accidental duplicate player rows and match rows when a tournament is imported twice.
create unique index if not exists tournament_entries_event_player_uidx
  on public.tournament_entries(event_name,event_date,source_name,player_name);
create unique index if not exists tournament_matches_event_match_uidx
  on public.tournament_matches(event_name,event_date,source_name,round_number,player1,player2);
