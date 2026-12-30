-- Gets the boards ready for a crowd on familyguystudyguide.com.
-- Run setup.sql, points.sql, and clam.sql first. Then paste all of this into Supabase's SQL Editor and press Run. It is safe to run again.
-- It deletes nothing and changes no score. It lets more new players in per hour, and it finds the top of each board with an index instead of sorting everybody.
-- Running setup.sql, points.sql, or clam.sql again later puts the old versions back, so run this one again after them.

create index if not exists hits_who on private.hits (who, at);
create index if not exists clam_hits_who on private.clam_hits (who);
create index if not exists clam_seats_seen on private.clam_seats (code, seen);
create index if not exists points_week_top on private.points (week, points desc, made, player);
create index if not exists points_total_top on private.points (total desc, made, player);
create index if not exists scores_best on private.scores (board, week, (score::numeric / total) desc, total desc, secs, at, id);
create index if not exists scores_owner on private.scores (board, week desc, score desc, secs, at, id) where board like 'who-%' and score >= 7;
create index if not exists scores_player on private.scores (player);

-- The site-wide limits stop a flood, not a crowd: 20,000 new players or scores an hour, where it was 1,000, and 1,000 Clam tables, where it was 300.
-- One address still gets 30 an hour. Each function is changed in place, and only its limit.
do $$
declare f text; d text;
begin
  foreach f in array array['public.post_score(text, uuid, text, int, int, numeric, text)', 'public.save_points(uuid, text, int, date, int)'] loop
    d := pg_get_functiondef(f::regprocedure); if d like '%>= 1000 then%' then execute replace(d, '>= 1000 then', '>= 20000 then'); end if;
  end loop;
  d := pg_get_functiondef('private.clam_slow()'::regprocedure); if d like '%>= 3000 then%' then execute replace(d, '>= 3000 then', '>= 20000 then'); end if;
  d := pg_get_functiondef('public.clam_open(uuid, text, boolean)'::regprocedure); if d like '%>= 300 then%' then execute replace(d, '>= 300 then', '>= 1000 then'); end if;
end $$;

-- The same answers as before: the top 20, and the caller's own line wherever it is.
create or replace function public.top_points(p_week bool default true, p_player uuid default null)
returns table (place bigint, name text, points int, mine bool)
language plpgsql stable security definer set search_path = '' as $$
declare wk date := date_trunc('week', now() at time zone 'utc')::date; me private.points; n int; k bigint;
begin
  if p_week then
    return query select row_number() over (order by t.points desc, t.made, t.player), t.name, t.points, coalesce(t.player = p_player, false)
      from (select * from private.points x where x.week = wk and x.points > 0 order by x.points desc, x.made, x.player limit 20) t order by 1;
  else
    return query select row_number() over (order by t.total desc, t.made, t.player), t.name, t.total, coalesce(t.player = p_player, false)
      from (select * from private.points x where x.total > 0 order by x.total desc, x.made, x.player limit 20) t order by 1;
  end if;
  select * into me from private.points x where x.player = p_player and (not p_week or x.week = wk); if not found then return; end if;
  n := case when p_week then me.points else me.total end; if n < 1 then return; end if;
  if p_week then select 1 + count(*) into k from private.points x where x.week = wk and x.points >= n and (x.points > n or (x.made, x.player) < (me.made, me.player));
  else select 1 + count(*) into k from private.points x where x.total >= n and (x.total > n or (x.made, x.player) < (me.made, me.player)); end if;
  if k > 20 then return query select k, me.name, n, true; end if;
end $$;

-- This week's list needs no search for each player's best, because there is only one line for each player on a board in a week.
create or replace function public.top_scores(p_board text, p_week bool default true, p_player uuid default null)
returns table (place bigint, name text, score int, total int, secs numeric, seasons text, day date, mine bool)
language plpgsql stable security definer set search_path = '' as $$
declare wk date := date_trunc('week', now() at time zone 'utc')::date; me private.scores; k bigint;
begin
  if not p_week then
    return query with best as (
      select distinct on (s.player) s.* from private.scores s where s.board = p_board
      order by s.player, s.score::numeric / s.total desc, s.total desc, s.secs asc nulls last, s.at
    ), r as (select b.*, row_number() over (order by b.score::numeric / b.total desc, b.total desc, b.secs asc nulls last, b.at, b.id) as n from best b)
    select r.n, r.name, r.score, r.total, r.secs, r.seasons, (r.at at time zone 'utc')::date, coalesce(r.player = p_player, false) from r where r.n <= 20 or r.player = p_player order by r.n;
    return;
  end if;
  return query select row_number() over (order by t.score::numeric / t.total desc, t.total desc, t.secs, t.at, t.id), t.name, t.score, t.total, t.secs, t.seasons, (t.at at time zone 'utc')::date, coalesce(t.player = p_player, false)
    from (select * from private.scores s where s.board = p_board and s.week = wk order by s.score::numeric / s.total desc, s.total desc, s.secs, s.at, s.id limit 20) t order by 1;
  select * into me from private.scores s where s.board = p_board and s.week = wk and s.player = p_player; if not found then return; end if;
  select 1 + count(*) into k from private.scores s where s.board = p_board and s.week = wk and s.score::numeric / s.total >= me.score::numeric / me.total
    and (-s.score::numeric / s.total, -s.total, coalesce(s.secs, 1e9), s.at, s.id) < (-me.score::numeric / me.total, -me.total, coalesce(me.secs, 1e9), me.at, me.id);
  if k > 20 then return query select k, me.name, me.score, me.total, me.secs, me.seasons, (me.at at time zone 'utc')::date, true; end if;
end $$;

-- One quick look for each character: the best score of 7 or more in the latest week that has one, or else the best score so far.
create or replace function public.character_owners(p_player uuid default null)
returns table (who text, name text, score int, secs numeric, mine bool, owner bigint, fresh bool)
language sql stable security definer set search_path = '' as $$
  with best as (
    select b.* from private.characters c cross join lateral (
      select * from (select s.* from private.scores s where s.board = 'who-' || c.slug and s.board like 'who-%' and s.score >= 7 order by s.week desc, s.score desc, s.secs, s.at, s.id limit 1) a
      union all
      select * from (select s.* from private.scores s where s.board = 'who-' || c.slug and not exists (select 1 from private.scores z where z.board = 'who-' || c.slug and z.board like 'who-%' and z.score >= 7) order by s.score desc, s.secs, s.at, s.id limit 1) o
    ) b
  )
  select substr(b.board, 5), b.name, b.score, b.secs, coalesce(b.player = p_player, false), dense_rank() over (order by b.player), b.week = date_trunc('week', now() at time zone 'utc')::date from best b
$$;

notify pgrst, 'reload schema';
