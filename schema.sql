-- Run this SQL in Supabase > SQL Editor.
create table if not exists public.lesson_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id integer not null check (lesson_id between 1 and 5),
  score integer not null default 0 check (score between 0 and 100),
  passed boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

alter table public.lesson_progress enable row level security;

create policy "Users can read their own lesson progress"
on public.lesson_progress for select
using (auth.uid() = user_id);

create policy "Users can insert their own lesson progress"
on public.lesson_progress for insert
with check (auth.uid() = user_id);

create policy "Users can update their own lesson progress"
on public.lesson_progress for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
