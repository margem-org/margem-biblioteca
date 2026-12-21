-- Execute this once in the Supabase SQL Editor.
create table if not exists public.routine_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.routine_state enable row level security;
revoke all on table public.routine_state from anon, authenticated;
grant select, insert, update on table public.routine_state to authenticated;

drop policy if exists "Users can read their own routine" on public.routine_state;
create policy "Users can read their own routine"
  on public.routine_state for select to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can create their own routine" on public.routine_state;
create policy "Users can create their own routine"
  on public.routine_state for insert to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own routine" on public.routine_state;
create policy "Users can update their own routine"
  on public.routine_state for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
