-- Shared tables for "Last Call at the Clam" on familyguystudyguide.com: friends (or strangers at an open table) play the same round live.
-- Run setup.sql first. Then paste all of this into Supabase's SQL Editor and press Run. It is safe to run again.
-- It changes nothing about scores or accounts. Visitors never touch the tables: they can only call the five functions at the bottom.
-- There is no chat. The only words one player can show another are a nickname, checked by the same rules as the leaderboard.
-- Tables clear themselves out: one that nobody has looked at for two hours is deleted.

create table if not exists private.clam_tables (
  code text primary key,                      -- four letters to share with friends
  open bool not null default false,           -- true: listed for anyone looking for a seat
  phase text not null default 'lobby',        -- lobby, order, ask, give, show, done
  round int not null default 0, rounds int not null default 0,
  turn int not null default 0,                -- the seat number whose round it is
  pour int not null default 1,                -- 1 house pour, 2 top shelf
  q bigint not null default 0,                -- which question: a number each browser looks up in its own list
  gave int,                                   -- the seat that was handed two sips
  until timestamptz,                          -- when this step ends by itself
  barred uuid[] not null default '{}',        -- people the host asked to leave
  at timestamptz not null default now()
);
create table if not exists private.clam_seats (
  code text not null references private.clam_tables (code) on delete cascade,
  seat int not null, player uuid not null, name text not null,
  sips int not null default 0, rights int not null default 0,
  pick int, ok bool,                          -- this round's answer
  cheer int, cheered timestamptz,             -- a tap on one of the ready-made reactions
  seen timestamptz not null default now(),
  primary key (code, seat), unique (code, player)
);
create table if not exists private.clam_hits (who text not null, at timestamptz not null default now());
create index if not exists clam_hits_at on private.clam_hits (at);
create index if not exists clam_tables_at on private.clam_tables (at);
alter table private.clam_tables enable row level security;
alter table private.clam_seats enable row level security;
alter table private.clam_hits enable row level security;

-- Slows down anybody opening or guessing at tables. Addresses are scrambled and kept for one hour.
create or replace function private.clam_slow() returns bool language plpgsql security definer set search_path = '' as $$
declare h json := nullif(current_setting('request.headers', true), '')::json; caller text;
begin
  delete from private.clam_hits where at < now() - interval '1 hour';
  caller := encode(sha256(convert_to((select v from private.salt) || coalesce(h->>'cf-connecting-ip', h->>'x-forwarded-for', 'none'), 'utf8')), 'hex');
  if (select count(*) from private.clam_hits x where x.who = caller) >= 60 or (select count(*) from private.clam_hits) >= 3000 then return true; end if;
  insert into private.clam_hits (who) values (caller); return false;
end $$;

-- Who is still here: a browser with the table on screen checks in every couple of seconds.
create or replace function private.clam_here(s private.clam_seats) returns bool language sql stable set search_path = '' as $$ select s.seen > now() - interval '40 seconds' $$;

-- Starts the next round, or ends the game after the last one.
create or replace function private.clam_next(p_code text) returns void language plpgsql set search_path = '' as $$
declare t private.clam_tables; n int;
begin
  select * into t from private.clam_tables x where x.code = p_code;
  update private.clam_seats s set pick = null, ok = null where s.code = p_code;
  if t.round >= t.rounds then update private.clam_tables x set phase = 'done', until = null, gave = null, at = now() where x.code = p_code; return; end if;
  select s.seat into n from private.clam_seats s where s.code = p_code and private.clam_here(s) order by (s.seat <= t.turn), s.seat limit 1;
  update private.clam_tables x set phase = 'order', round = t.round + 1, turn = coalesce(n, t.turn), gave = null, until = now() + interval '20 seconds', at = now() where x.code = p_code;
end $$;

-- Closes the question: a miss, or no answer, is a sip (two for top shelf). The person whose round it is hands out two after a right top shelf.
create or replace function private.clam_count(p_code text) returns void language plpgsql set search_path = '' as $$
declare t private.clam_tables; hero private.clam_seats;
begin
  select * into t from private.clam_tables x where x.code = p_code;
  update private.clam_seats s set sips = s.sips + case when s.ok or s.pick = -1 then 0 else t.pour end, rights = s.rights + case when s.ok then 1 else 0 end
    where s.code = p_code and (s.pick is not null or private.clam_here(s));
  select * into hero from private.clam_seats s where s.code = p_code and s.seat = t.turn;
  if t.pour = 2 and hero.ok and (select count(*) from private.clam_seats s where s.code = p_code) > 1
    then update private.clam_tables x set phase = 'give', until = now() + interval '20 seconds', at = now() where x.code = p_code;
    else update private.clam_tables x set phase = 'show', until = now() + interval '12 seconds', at = now() where x.code = p_code; end if;
end $$;

-- Moves a table along when its time runs out, so nobody has to wait for somebody who walked off.
create or replace function private.clam_tick(p_code text) returns void language plpgsql set search_path = '' as $$
declare t private.clam_tables;
begin
  select * into t from private.clam_tables x where x.code = p_code;
  if t.phase in ('lobby', 'done') then
    delete from private.clam_seats s where s.code = p_code and s.seen < now() - interval '90 seconds';
  elsif t.phase = 'ask' and (t.until < now() or not exists (select 1 from private.clam_seats s where s.code = p_code and s.pick is null and private.clam_here(s))) then perform private.clam_count(p_code);
  elsif t.until < now() and t.phase = 'give' then update private.clam_tables x set phase = 'show', until = now() + interval '8 seconds' where x.code = p_code;
  elsif t.until < now() and t.phase in ('order', 'show') then perform private.clam_next(p_code); end if;
end $$;

-- What one player sees. Other people's ids are never in it, and nobody's answer is until the question is over.
create or replace function private.clam_view(p_code text, p_player uuid) returns json language sql stable set search_path = '' as $$
  select json_build_object('ok', true, 'code', t.code, 'open', t.open, 'phase', t.phase, 'round', t.round, 'rounds', t.rounds, 'turn', t.turn, 'pour', t.pour, 'q', t.q::text, 'gave', t.gave,
    'left', greatest(0, round(extract(epoch from t.until - now())::numeric, 1)),
    'host', (select min(s.seat) from private.clam_seats s where s.code = t.code), 'me', (select s.seat from private.clam_seats s where s.code = t.code and s.player = p_player),
    'seats', (select json_agg(json_build_object('seat', s.seat, 'name', s.name, 'sips', s.sips, 'rights', s.rights, 'here', private.clam_here(s), 'in', s.pick is not null,
      'pick', case when t.phase in ('give', 'show') then s.pick end, 'right', case when t.phase in ('give', 'show') then s.ok end,
      'cheer', case when s.cheered > now() - interval '6 seconds' then s.cheer end, 'n', extract(epoch from s.cheered)::int) order by s.seat) from private.clam_seats s where s.code = t.code))
  from private.clam_tables t where t.code = p_code
$$;

create or replace function public.clam_open(p_player uuid, p_name text, p_open bool default false) returns json language plpgsql security definer set search_path = '' as $$
declare c text; nm text := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g')); abc text := 'BCDFGHJKLMNPQRSTVWXZ';
begin
  if p_player is null or not private.name_ok(nm) then return json_build_object('ok', false, 'why', 'name'); end if;
  if private.clam_slow() then return json_build_object('ok', false, 'why', 'busy'); end if;
  delete from private.clam_tables x where x.at < now() - interval '2 hours';
  if (select count(*) from private.clam_tables) >= 300 then return json_build_object('ok', false, 'why', 'busy'); end if;
  for i in 1..20 loop
    select string_agg(substr(abc, 1 + floor(random() * 20)::int, 1), '') into c from generate_series(1, 4);
    insert into private.clam_tables (code, open) values (c, coalesce(p_open, false)) on conflict do nothing;
    if found then insert into private.clam_seats (code, seat, player, name) values (c, 1, p_player, nm); return private.clam_view(c, p_player); end if;
  end loop;
  return json_build_object('ok', false, 'why', 'busy');
end $$;

create or replace function public.clam_join(p_code text, p_player uuid, p_name text) returns json language plpgsql security definer set search_path = '' as $$
declare c text := upper(btrim(coalesce(p_code, ''))); t private.clam_tables; n int; nm text := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g'));
begin
  if p_player is null or not private.name_ok(nm) then return json_build_object('ok', false, 'why', 'name'); end if;
  if private.clam_slow() then return json_build_object('ok', false, 'why', 'busy'); end if;
  select * into t from private.clam_tables x where x.code = c for update;
  if not found then return json_build_object('ok', false, 'why', 'gone'); end if;
  if p_player = any (t.barred) then return json_build_object('ok', false, 'why', 'gone'); end if;
  if exists (select 1 from private.clam_seats s where s.code = c and s.player = p_player) then
    update private.clam_seats s set name = nm, seen = now() where s.code = c and s.player = p_player; return private.clam_view(c, p_player); end if;
  if t.phase in ('lobby', 'done') then delete from private.clam_seats s where s.code = c and s.seen < now() - interval '90 seconds'; end if;
  select g into n from generate_series(1, 8) g where not exists (select 1 from private.clam_seats s where s.code = c and s.seat = g) order by g limit 1;
  if n is null then return json_build_object('ok', false, 'why', 'full'); end if;
  -- somebody who sits down in the middle starts level with the table, and only watches the question that is up.
  -- After the last round they go to the bottom of that finished game, so they cannot win it. The next game starts everybody at zero
  insert into private.clam_seats (code, seat, player, name, sips, pick) values (c, n, p_player, nm,
    case t.phase when 'lobby' then 0 when 'done' then coalesce((select max(s.sips) + 1 from private.clam_seats s where s.code = c), 0) else coalesce((select round(avg(s.sips)) from private.clam_seats s where s.code = c), 0) end, case when t.phase = 'ask' then -1 end);
  update private.clam_tables x set at = now() where x.code = c;
  return private.clam_view(c, p_player);
end $$;

-- Called every couple of seconds by each browser at the table.
create or replace function public.clam_look(p_code text, p_player uuid) returns json language plpgsql security definer set search_path = '' as $$
begin
  perform 1 from private.clam_tables x where x.code = p_code for update; if not found then return json_build_object('ok', false, 'why', 'gone'); end if;
  update private.clam_seats s set seen = now() where s.code = p_code and s.player = p_player and s.seen < now() - interval '5 seconds';
  update private.clam_tables x set at = now() where x.code = p_code and x.at < now() - interval '5 minutes' and exists (select 1 from private.clam_seats s where s.code = p_code and s.player = p_player);
  if not exists (select 1 from private.clam_seats s where s.code = p_code and s.player = p_player) then return json_build_object('ok', false, 'why', 'out'); end if;
  perform private.clam_tick(p_code);
  return private.clam_view(p_code, p_player);
end $$;

-- Everything a player can do at the table. p_n is the pour, the pick (0 to 3, or -1 to sit it out), the seat, or the reaction.
create or replace function public.clam_do(p_code text, p_player uuid, p_act text, p_n int default 0, p_ok bool default false, p_q bigint default 0) returns json language plpgsql security definer set search_path = '' as $$
declare t private.clam_tables; me private.clam_seats; host int; many int;
begin
  select * into t from private.clam_tables x where x.code = p_code for update; if not found then return json_build_object('ok', false, 'why', 'gone'); end if;
  select * into me from private.clam_seats s where s.code = p_code and s.player = p_player; if not found then return json_build_object('ok', false, 'why', 'out'); end if;
  update private.clam_seats s set seen = now() where s.code = p_code and s.seat = me.seat;
  perform private.clam_tick(p_code); select * into t from private.clam_tables x where x.code = p_code;
  select min(s.seat), count(*) into host, many from private.clam_seats s where s.code = p_code;
  if p_act = 'leave' then
    delete from private.clam_seats s where s.code = p_code and s.seat = me.seat;
    if many <= 1 then delete from private.clam_tables x where x.code = p_code;
    elsif t.phase in ('order', 'give') and t.turn = me.seat then perform private.clam_next(p_code); end if;
    return json_build_object('ok', true, 'why', 'left');
  elsif p_act = 'cheer' and p_n between 0 and 7 then update private.clam_seats s set cheer = p_n, cheered = now() where s.code = p_code and s.seat = me.seat;
  elsif p_act = 'open' and me.seat = host then update private.clam_tables x set open = (p_n = 1) where x.code = p_code;
  elsif p_act = 'kick' and me.seat = host and p_n <> host then
    update private.clam_tables x set barred = x.barred || (select s.player from private.clam_seats s where s.code = p_code and s.seat = p_n) where x.code = p_code and exists (select 1 from private.clam_seats s where s.code = p_code and s.seat = p_n);
    delete from private.clam_seats s where s.code = p_code and s.seat = p_n; if t.phase in ('order', 'give') and t.turn = p_n then perform private.clam_next(p_code); end if;
  elsif p_act = 'start' and me.seat = host and t.phase in ('lobby', 'done') and many > 1 then
    update private.clam_seats s set sips = 0, rights = 0, pick = null, ok = null where s.code = p_code;
    update private.clam_tables x set round = 0, rounds = greatest(6, least(12, many * 2)), turn = 0, phase = 'show' where x.code = p_code; perform private.clam_next(p_code);
  elsif p_act = 'pour' and t.phase = 'order' and t.turn = me.seat and p_n in (1, 2) and p_q > 0 then
    update private.clam_tables x set phase = 'ask', pour = p_n, q = p_q, until = now() + interval '25 seconds', at = now() where x.code = p_code;
  elsif p_act = 'answer' and t.phase = 'ask' and me.pick is null and p_n between -1 and 3 then
    update private.clam_seats s set pick = p_n, ok = (p_n >= 0 and coalesce(p_ok, false)) where s.code = p_code and s.seat = me.seat; perform private.clam_tick(p_code);
  elsif p_act = 'give' and t.phase = 'give' and t.turn = me.seat and p_n <> me.seat then
    update private.clam_seats s set sips = s.sips + 2 where s.code = p_code and s.seat = p_n;
    if found then update private.clam_tables x set phase = 'show', gave = p_n, until = now() + interval '10 seconds' where x.code = p_code; end if;
  elsif p_act = 'next' and t.phase = 'show' and (t.turn = me.seat or me.seat = host) then perform private.clam_next(p_code);
  end if;
  return private.clam_view(p_code, p_player);
end $$;

-- Open tables with a free seat and somebody at them right now.
create or replace function public.clam_tables() returns table (code text, host text, people bigint, playing bool) language sql stable security definer set search_path = '' as $$
  select t.code, (select s.name from private.clam_seats s where s.code = t.code order by s.seat limit 1), (select count(*) from private.clam_seats s where s.code = t.code and private.clam_here(s)), t.phase not in ('lobby', 'done')
  from private.clam_tables t where t.open and (select count(*) from private.clam_seats s where s.code = t.code) < 8 and exists (select 1 from private.clam_seats s where s.code = t.code and private.clam_here(s))
  order by 4, t.at desc limit 20
$$;

revoke all on function private.clam_slow(), private.clam_here(private.clam_seats), private.clam_next(text), private.clam_count(text), private.clam_tick(text), private.clam_view(text, uuid) from public;
revoke all on function public.clam_open(uuid, text, bool), public.clam_join(text, uuid, text), public.clam_look(text, uuid), public.clam_do(text, uuid, text, int, bool, bigint), public.clam_tables() from public;
grant execute on function public.clam_open(uuid, text, bool), public.clam_join(text, uuid, text), public.clam_look(text, uuid), public.clam_do(text, uuid, text, int, bool, bigint), public.clam_tables() to anon, authenticated;
notify pgrst, 'reload schema';
