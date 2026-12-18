-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run
create table if not exists public.usage (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.usage enable row level security;
create policy "read own usage" on public.usage for select to authenticated using (user_id = auth.uid());
create policy "add own usage" on public.usage for insert to authenticated with check (user_id = auth.uid());
