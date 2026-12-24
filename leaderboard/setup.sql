-- The shared leaderboard for familyguystudyguide.com.
-- Paste all of this into Supabase's SQL Editor and press Run. It is safe to run again.
-- Visitors never touch the tables. They can only call the three functions at the bottom.

create schema if not exists private;
revoke all on schema private from public;

create table if not exists private.scores (
  id bigint generated always as identity primary key,
  board text not null,
  week date not null,            -- the Monday the week began, UTC
  player uuid not null,          -- a random id each browser makes for itself. Never shown to anyone.
  name text not null,
  score int not null,
  total int not null,            -- questions asked, or 1 when the score is a streak
  secs numeric(7,1),
  seasons text not null default '',
  at timestamptz not null default now(),
  unique (board, week, player)
);
create index if not exists scores_board on private.scores (board, at);
alter table private.scores enable row level security;

-- Recent posts, only to slow down spam. Addresses are scrambled and kept for one day.
create table if not exists private.hits (who text not null, at timestamptz not null default now());
create index if not exists hits_at on private.hits (at);
alter table private.hits enable row level security;

create table if not exists private.salt (one bool primary key default true check (one), v text not null);
insert into private.salt (v) values (gen_random_uuid()::text || gen_random_uuid()::text) on conflict do nothing;
alter table private.salt enable row level security;

-- Words that names may not hold. Add a row to block another one.
-- "whole" means it only counts as a word of its own, so "grape" and "peacock" are fine.
create table if not exists private.blocked (word text primary key, whole bool not null default false);
alter table private.blocked enable row level security;
insert into private.blocked (word, whole) values
  ('f+u+c+k', false), ('s+h+i+t', false), ('c+u+n+t', false), ('n+i+g+g+(e+r|a|u)', false), ('f+a+g+g+o+t', false),
  ('r+e+t+a+r+d', false), ('b+i+t+c+h', false), ('p+u+s+s+y', false), ('w+h+o+r+e', false), ('s+l+u+t', false),
  ('t+r+a+n+n+y', false), ('a+s+s+h+o+l+e', false), ('h+i+t+l+e+r', false), ('p+o+r+n', false), ('p+e+n+i+s', false),
  ('v+a+g+i+n+a', false), ('c+h+i+n+k+s?', true), ('k+i+k+e+s?', true), ('f+a+g+s?', true), ('c+o+o+n+s?', true), ('n+a+z+i+s?', true),
  ('k+k+k+', true), ('r+a+p+(e+|e+d|i+s+t)', true), ('s+p+i+c+s?', true), ('c+o+c+k+s?', true), ('c+u+m+', true)
on conflict do nothing;

create or replace function private.name_ok(p text) returns bool language sql stable set search_path = '' as $$
  with f as (select translate(lower(p), '013457', 'oieast') as t)
  select p ~ '^[A-Za-z0-9 ._''!-]{1,20}$' and p ~ '[A-Za-z0-9]' and not exists (
    select 1 from private.blocked b, f
    where case when b.whole then regexp_replace(f.t, '[^a-z]+', ' ', 'g') ~ ('(^| )(' || b.word || ')( |$)')
               else regexp_replace(f.t, '[^a-z]+', '', 'g') ~ b.word end)
$$;

create or replace function public.post_score(p_board text, p_player uuid, p_name text, p_score int, p_total int, p_secs numeric default null, p_seasons text default '')
returns json language plpgsql security definer set search_path = '' as $$
declare
  h json := nullif(current_setting('request.headers', true), '')::json;
  caller text; nm text := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g')); wk date := date_trunc('week', now() at time zone 'utc')::date;
begin
  if p_player is null or p_board is null or p_score is null or p_total is null then return json_build_object('ok', false, 'why', 'score'); end if;
  if not coalesce(case
    when p_board ~ '^trivia-[1-5]$' then p_total in (10, 20, 40) and p_score between 1 and p_total and p_secs is null and p_seasons in ('', '1-5', '6-10', '11-24')
    when p_board = 'fake' then p_total = 1 and p_score between 2 and 1000 and p_secs is null and p_seasons = ''
    when p_board = 'drive' then p_total = 10 and p_score between 1 and 10 and p_secs between 30 and 3600 and p_seasons = ''
    else false end, false) then return json_build_object('ok', false, 'why', 'score'); end if;
  if not private.name_ok(nm) then return json_build_object('ok', false, 'why', 'name'); end if;

  delete from private.hits where at < now() - interval '1 day';
  caller := encode(sha256(convert_to((select v from private.salt) || coalesce(h->>'cf-connecting-ip', h->>'x-forwarded-for', 'none'), 'utf8')), 'hex');
  if (select count(*) from private.hits x where x.who = caller and x.at > now() - interval '1 hour') >= 30
    or (select count(*) from private.hits x where x.at > now() - interval '1 hour') >= 1000 then return json_build_object('ok', false, 'why', 'busy'); end if;
  insert into private.hits (who) values (caller);

  -- one line per player on each board each week: the best one
  insert into private.scores as s (board, week, player, name, score, total, secs, seasons) values (p_board, wk, p_player, nm, p_score, p_total, p_secs, p_seasons)
  on conflict (board, week, player) do update set score = excluded.score, total = excluded.total, secs = excluded.secs, seasons = excluded.seasons, at = now()
    where (excluded.score::numeric / excluded.total, excluded.total, -coalesce(excluded.secs, 0)) > (s.score::numeric / s.total, s.total, -coalesce(s.secs, 0));
  update private.scores set name = nm where player = p_player and name <> nm;
  return json_build_object('ok', true);
end $$;

create or replace function public.top_scores(p_board text, p_week bool default true, p_player uuid default null)
returns table (place bigint, name text, score int, total int, secs numeric, seasons text, day date, mine bool)
language sql stable security definer set search_path = '' as $$
  with best as (
    select distinct on (s.player) s.* from private.scores s
    where s.board = p_board and (not p_week or s.week = date_trunc('week', now() at time zone 'utc')::date)
    order by s.player, s.score::numeric / s.total desc, s.total desc, s.secs asc nulls last, s.at
  ), r as (select b.*, row_number() over (order by b.score::numeric / b.total desc, b.total desc, b.secs asc nulls last, b.at, b.id) as n from best b)
  select r.n, r.name, r.score, r.total, r.secs, r.seasons, (r.at at time zone 'utc')::date, coalesce(r.player = p_player, false)
  from r where r.n <= 20 or r.player = p_player order by r.n
$$;

create or replace function public.remove_my_scores(p_player uuid) returns int language plpgsql security definer set search_path = '' as $$
declare n int; begin delete from private.scores where player = p_player; get diagnostics n = row_count; return n; end $$;

revoke all on function private.name_ok(text) from public;
revoke all on function public.post_score(text, uuid, text, int, int, numeric, text), public.top_scores(text, bool, uuid), public.remove_my_scores(uuid) from public;
grant execute on function public.post_score(text, uuid, text, int, int, numeric, text), public.top_scores(text, bool, uuid), public.remove_my_scores(uuid) to anon, authenticated;
notify pgrst, 'reload schema';
