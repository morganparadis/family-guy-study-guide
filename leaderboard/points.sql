-- The points leaderboard for familyguystudyguide.com: who earned the most points this week, and of all time.
-- Run setup.sql first. Then paste all of this into Supabase's SQL Editor and press Run. It is safe to run again.
-- It adds one private table and three functions. It changes nothing about scores, accounts, or online tables.
-- Everyone who earns points is here unless they take themselves off. Visitors never touch the table: they can only call the three functions below.

create table if not exists private.points (
  player uuid primary key,       -- the same random id their scores use. Never shown to anyone.
  name text not null,
  total int not null,            -- every point ever earned. Spending points does not lower it.
  week date not null,            -- the Monday "points" counts from, UTC
  points int not null,           -- earned that week
  room numeric not null,         -- how far the numbers may still climb right now. It refills with time.
  made timestamptz not null default now(),
  at timestamptz not null default now()
);
create index if not exists points_week on private.points (week, points desc);
create index if not exists points_total on private.points (total desc);
alter table private.points enable row level security;

-- Joins the board, or brings one player's numbers up to date. Points are counted in the visitor's browser, so a total
-- can only climb by 40 a minute, with up to 2,000 saved up. Anything over that is added by later saves.
create or replace function public.save_points(p_player uuid, p_name text, p_total int, p_week date, p_points int)
returns json language plpgsql security definer set search_path = '' as $$
declare
  h json := nullif(current_setting('request.headers', true), '')::json;
  caller text; nm text := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g')); wk date := date_trunc('week', now() at time zone 'utc')::date;
  r private.points; had int; pts int; up int; most int;
begin
  if p_player is null or p_total is null or p_points is null or p_total < 0 or p_points < 0 or p_points > p_total then return json_build_object('ok', false, 'why', 'score'); end if;
  pts := case when p_week = wk then p_points else 0 end;    -- a browser with last week's numbers, or a wrong clock
  select * into r from private.points x where x.player = p_player for update;
  if not found then
    if not private.name_ok(nm) then return json_build_object('ok', false, 'why', 'name'); end if;
    delete from private.hits where at < now() - interval '1 day';
    caller := encode(sha256(convert_to((select v from private.salt) || coalesce(h->>'cf-connecting-ip', h->>'x-forwarded-for', 'none'), 'utf8')), 'hex');
    if (select count(*) from private.hits x where x.who = caller and x.at > now() - interval '1 hour') >= 30
      or (select count(*) from private.hits x where x.at > now() - interval '1 hour') >= 1000 then return json_build_object('ok', false, 'why', 'busy'); end if;
    insert into private.hits (who) values (caller);
    insert into private.points (player, name, total, week, points, room) values (p_player, nm, least(p_total, 100000), wk, least(pts, 3000), 1000) on conflict (player) do nothing;
    return json_build_object('ok', true);
  end if;
  if r.at > now() - interval '5 seconds' then return json_build_object('ok', false, 'why', 'soon'); end if;
  r.room := least(2000, r.room + extract(epoch from now() - r.at) / 60 * 40);
  had := case when r.week = wk then r.points else 0 end;
  most := floor(r.room); up := least(greatest(p_total - r.total, pts - had, 0), most);
  update private.points x set
    name = case when private.name_ok(nm) then nm else x.name end,
    total = greatest(r.total, least(p_total, r.total + up)),
    week = wk, points = greatest(had, least(pts, had + up)), room = r.room - up, at = now()
    where x.player = p_player;
  return json_build_object('ok', true, 'more', p_total > r.total + up or pts > had + up);
end $$;

-- The top 20, and the caller's own line wherever it is.
create or replace function public.top_points(p_week bool default true, p_player uuid default null)
returns table (place bigint, name text, points int, mine bool)
language sql stable security definer set search_path = '' as $$
  with l as (
    select x.player, x.name, x.made, case when p_week then x.points else x.total end as n from private.points x
    where not p_week or x.week = date_trunc('week', now() at time zone 'utc')::date
  ), r as (select l.*, row_number() over (order by l.n desc, l.made, l.player) as k from l where l.n > 0)
  select r.k, r.name, r.n, coalesce(r.player = p_player, false) from r where r.k <= 20 or r.player = p_player order by r.k
$$;

create or replace function public.leave_points(p_player uuid) returns int language plpgsql security definer set search_path = '' as $$
declare n int; begin delete from private.points where player = p_player; get diagnostics n = row_count; return n; end $$;

revoke all on function public.save_points(uuid, text, int, date, int), public.top_points(bool, uuid), public.leave_points(uuid) from public;
grant execute on function public.save_points(uuid, text, int, date, int), public.top_points(bool, uuid), public.leave_points(uuid) to anon, authenticated;
notify pgrst, 'reload schema';
