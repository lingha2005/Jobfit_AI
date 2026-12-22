-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run
create table if not exists public.resumes (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  content text not null check (char_length(content) <= 40000),
  updated_at timestamptz not null default now()
);
alter table public.resumes enable row level security;
create policy "read own resume" on public.resumes for select to authenticated using (user_id = auth.uid());
create policy "add own resume" on public.resumes for insert to authenticated with check (user_id = auth.uid());
create policy "update own resume" on public.resumes for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "delete own resume" on public.resumes for delete to authenticated using (user_id = auth.uid());
