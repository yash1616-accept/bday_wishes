-- Run this once in your Supabase Dashboard -> SQL Editor

create table if not exists public.wishes (
  id text primary key,
  name text not null check (char_length(trim(name)) between 1 and 80),
  wish text not null check (char_length(trim(wish)) between 1 and 500),
  cheers integer not null default 0 check (cheers >= 0),
  created_at timestamptz not null default now()
);

alter table public.wishes enable row level security;

-- Allow everyone with the invitation link to read birthday wishes
drop policy if exists "Public read wishes" on public.wishes;
create policy "Public read wishes"
  on public.wishes
  for select
  to anon, authenticated
  using (true);

-- Allow guests to post new birthday wishes
drop policy if exists "Public insert wishes" on public.wishes;
create policy "Public insert wishes"
  on public.wishes
  for insert
  to anon, authenticated
  with check (
    char_length(trim(name)) between 1 and 80
    and char_length(trim(wish)) between 1 and 500
  );

-- Safe atomic increment for heart cheers (avoids open UPDATE on rows)
create or replace function public.increment_wish_cheer(wish_id text)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  new_count integer;
begin
  update public.wishes
  set cheers = cheers + 1
  where id = wish_id
  returning cheers into new_count;

  return coalesce(new_count, 0);
end;
$$;

grant execute on function public.increment_wish_cheer(text) to anon, authenticated;

-- Optional starter blessing
insert into public.wishes (id, name, wish, cheers, created_at)
values (
  'seed-patil-family',
  'Patil Family',
  'Happy 1st Birthday to our little lion Shivansh! May your life always shine with joy, health, and laughter.',
  5,
  '2026-12-30T10:30:00+05:30'
)
on conflict (id) do nothing;
