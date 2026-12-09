create table if not exists public.game_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  challenge_id text not null,
  best_score integer not null default 0
    check (best_score >= 0 and best_score <= 100),
  attempts integer not null default 0
    check (attempts >= 0),
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, challenge_id)
);

alter table public.game_progress enable row level security;

drop policy if exists "Users read their own game progress" on public.game_progress;
create policy "Users read their own game progress"
  on public.game_progress
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users create their own game progress" on public.game_progress;
create policy "Users create their own game progress"
  on public.game_progress
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users update their own game progress" on public.game_progress;
create policy "Users update their own game progress"
  on public.game_progress
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

grant select, insert, update on public.game_progress to authenticated;
