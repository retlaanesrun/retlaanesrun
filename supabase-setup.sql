-- =====================================================================
-- retlaanesrun.com — Supabase Shared Community Database Setup
-- Run this entire script ONCE inside Supabase -> SQL Editor -> New Query
-- Creates 3 shared tables: letters (Mektuplar), sheep (Koyunlar), travelers (Gezginler)
-- =====================================================================

-- 1. MEKTUPLAR (Posta Kutusu)
create table if not exists public.letters (
  id bigint generated always as identity primary key,
  author text not null check (char_length(author) between 1 and 50),
  subject text not null check (char_length(subject) between 1 and 80),
  body text not null check (char_length(body) between 1 and 1200),
  date_label text not null default '',
  created_at timestamptz not null default now()
);

-- 2. KOYUN SÜRÜSÜ (Küçük Prens Çizimleri)
create table if not exists public.sheep (
  id bigint generated always as identity primary key,
  author text not null check (char_length(author) between 1 and 40),
  note text not null default '' check (char_length(note) <= 100),
  img text not null check (char_length(img) <= 350000),
  created_at timestamptz not null default now()
);

-- 3. GEZGİNLER (Başarı Sıralaması)
create table if not exists public.travelers (
  nickname_key text primary key check (char_length(nickname_key) between 1 and 40),
  nickname text not null check (char_length(nickname) between 1 and 40),
  avatar text not null default '✦',
  note text not null default '' check (char_length(note) <= 180),
  puzzles jsonb not null default '[]'::jsonb,
  tetris_best_score integer not null default 0,
  packing_best integer not null default 0,
  packing_solved boolean not null default false,
  sheep_img text not null default '' check (char_length(sheep_img) <= 350000),
  sheep_note text not null default '' check (char_length(sheep_note) <= 100),
  updated_at timestamptz not null default now()
);

-- Enable Row Level Security (RLS)
alter table public.letters enable row level security;
alter table public.sheep enable row level security;
alter table public.travelers enable row level security;

-- Safe Public Policies:
-- Anyone can READ and ADD letters/sheep (NO public DELETE so nobody can erase posts!)
drop policy if exists "Public read letters" on public.letters;
create policy "Public read letters" on public.letters for select using (true);

drop policy if exists "Public insert letters" on public.letters;
create policy "Public insert letters" on public.letters for insert with check (true);

drop policy if exists "Public read sheep" on public.sheep;
create policy "Public read sheep" on public.sheep for select using (true);

drop policy if exists "Public insert sheep" on public.sheep;
create policy "Public insert sheep" on public.sheep for insert with check (true);

drop policy if exists "Public read travelers" on public.travelers;
create policy "Public read travelers" on public.travelers for select using (true);

drop policy if exists "Public insert travelers" on public.travelers;
create policy "Public insert travelers" on public.travelers for insert with check (true);

drop policy if exists "Public update travelers" on public.travelers;
create policy "Public update travelers" on public.travelers for update using (true) with check (true);

-- Explicit role grants for Supabase publishable (anon) API access
grant usage on schema public to anon, authenticated;
grant select, insert on public.letters to anon, authenticated;
grant select, insert on public.sheep to anon, authenticated;
grant select, insert, update on public.travelers to anon, authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;
