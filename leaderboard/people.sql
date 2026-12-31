-- Profiles and friends for familyguystudyguide.com.
-- Run setup.sql, points.sql, and accounts.sql first. Then paste all of this into Supabase's SQL Editor and press Run. It is safe to run again.
-- It adds five private tables, eleven functions visitors can call, and one cleanup rule. It changes nothing that is already saved.
-- Ran it before December 31, 2026? Run it once more: it adds the trophies, yearbook, characters, and daily streaks on a profile.
-- Nobody has a profile until they make one, and a new one is closed: only friends can see it until its owner opens it.
-- Visitors never touch the tables. They only see a nickname, a picture choice, stats, and an 8-letter code. Emails and private ids are never shown.

create table if not exists private.people (
  player uuid primary key,             -- the same random id their scores use. Never shown to anyone.
  code text not null unique,           -- what goes in the link to their profile
  name text not null,
  face text not null default '',       -- the character they picked as their picture
  open bool not null default false,    -- true: anybody with the link or code can see it. false: only friends can.
  shown jsonb not null default '{}',   -- the numbers on the profile
  made timestamptz not null default now(),
  at timestamptz not null default now()  -- last time they were on the site
);
create table if not exists private.friends (
  a uuid not null references private.people (player) on delete cascade on update cascade,  -- who asked
  b uuid not null references private.people (player) on delete cascade on update cascade,  -- who was asked
  yes bool not null default false,     -- true once they said yes
  at timestamptz not null default now(),
  primary key (a, b), check (a <> b)
);
create unique index if not exists friends_pair on private.friends (least(a, b), greatest(a, b));
create index if not exists friends_b on private.friends (b);
create table if not exists private.blocks (
  who uuid not null references private.people (player) on delete cascade on update cascade,
  whom uuid not null references private.people (player) on delete cascade on update cascade,
  primary key (who, whom), check (who <> whom)
);
create index if not exists blocks_whom on private.blocks (whom);
create table if not exists private.invites (
  a uuid not null references private.people (player) on delete cascade on update cascade,  -- who sent it
  b uuid not null references private.people (player) on delete cascade on update cascade,  -- who it is for
  game text not null, room text not null,
  at timestamptz not null default now(),
  primary key (a, b)
);
create index if not exists invites_b on private.invites (b);
alter table private.people add column if not exists shelf jsonb not null default '{}';  -- which trophies, photos, and characters, and the daily streaks
-- Only to slow down spam. Addresses are scrambled and kept for one hour.
create table if not exists private.people_hits (who text not null, what text not null, at timestamptz not null default now());
create index if not exists people_hits_at on private.people_hits (at);
create index if not exists people_hits_who on private.people_hits (who, what);
alter table private.people enable row level security;
alter table private.friends enable row level security;
alter table private.blocks enable row level security;
alter table private.invites enable row level security;
alter table private.people_hits enable row level security;

create or replace function private.people_slow(p_what text, p_most int) returns bool language plpgsql security definer set search_path = '' as $$
declare h json := nullif(current_setting('request.headers', true), '')::json; caller text;
begin
  delete from private.people_hits where at < now() - interval '1 hour';
  caller := encode(sha256(convert_to((select v from private.salt) || coalesce(h->>'cf-connecting-ip', h->>'x-forwarded-for', 'none'), 'utf8')), 'hex');
  if (select count(*) from private.people_hits x where x.who = caller and x.what = p_what) >= p_most then return true; end if;
  insert into private.people_hits (who, what) values (caller, p_what); return false;
end $$;

-- Keeps only the numbers a profile may show, and only sensible ones.
create or replace function private.people_shown(p jsonb) returns jsonb language sql immutable set search_path = '' as $$
  select coalesce(jsonb_object_agg(k, least(1000000, greatest(0, floor((p->>k)::numeric)))::int), '{}')
  from unnest(array['points', 'right', 'of', 'own', 'photos', 'trophies', 'streak']) k
  where jsonb_typeof(p) = 'object' and jsonb_typeof(p->k) = 'number'
$$;

-- Keeps only what a shelf may hold: short lists of ids, and a few numbers. Ids that the site does not know are left out when it is drawn.
create or replace function private.people_shelf(p jsonb) returns jsonb language sql immutable set search_path = '' as $$
  select jsonb_build_object(
    'cups', (select coalesce(jsonb_agg(v), '[]') from (select distinct v from jsonb_array_elements_text(case when jsonb_typeof(p->'cups') = 'array' then p->'cups' else '[]' end) v where v ~ '^[a-z0-9-]{1,60}$' limit 200) x),
    'photos', (select coalesce(jsonb_agg(v), '[]') from (select distinct v from jsonb_array_elements_text(case when jsonb_typeof(p->'photos') = 'array' then p->'photos' else '[]' end) v where v ~ '^[a-z0-9-]{1,60}$' limit 800) x),
    'owns', (select coalesce(jsonb_agg(v), '[]') from (select distinct v from jsonb_array_elements_text(case when jsonb_typeof(p->'owns') = 'array' then p->'owns' else '[]' end) v where v ~ '^[a-z0-9-]{1,60}$' limit 200) x),
    'nums', (select coalesce(jsonb_object_agg(k, least(100000000, greatest(0, floor((p->'nums'->>k)::numeric)))::int), '{}')
      from unnest(array['week', 'sprint', 'quiz', 'road', 'coins', 'tapes', 'cars', 'daily', 'dailytop', 'dailyday', 'sort', 'sorttop', 'sortday', 'sorted']) k
      where jsonb_typeof(p->'nums') = 'object' and jsonb_typeof(p->'nums'->k) = 'number'))
$$;

-- One person as others may see them. The points board has the last word on points.
create or replace function private.people_card(x private.people) returns jsonb language sql stable set search_path = '' as $$
  select jsonb_build_object('code', x.code, 'name', x.name, 'face', x.face, 'since', x.made::date, 'run', coalesce(x.shelf->'nums', '{}'),
    'shown', x.shown || coalesce((select jsonb_build_object('points', p.total) from private.points p where p.player = x.player), '{}'))
$$;

-- Makes the caller's profile, or brings it up to date.
create or replace function public.save_profile(p_player uuid, p_name text, p_face text default '', p_open bool default false, p_shown jsonb default '{}')
returns json language plpgsql security definer set search_path = '' as $$
declare nm text := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g')); fc text := case when p_face ~ '^[a-z0-9-]{1,60}$' then p_face else '' end; c text; r bytea; i int;
begin
  if p_player is null then return json_build_object('ok', false, 'why', 'player'); end if;
  if p_shown is null or octet_length(p_shown::text) > 2000 then return json_build_object('ok', false, 'why', 'size'); end if;
  if not private.name_ok(nm) then return json_build_object('ok', false, 'why', 'name'); end if;
  update private.people x set name = nm, face = fc, open = coalesce(p_open, x.open), shown = private.people_shown(p_shown), at = now() where x.player = p_player returning x.code into c;
  if found then return json_build_object('ok', true, 'code', c); end if;
  if private.people_slow('new', 10) then return json_build_object('ok', false, 'why', 'busy'); end if;
  loop
    r := uuid_send(gen_random_uuid()); c := '';
    foreach i in array array[0, 1, 2, 3, 4, 5, 9, 10] loop c := c || substr('23456789abcdefghjkmnpqrstuvwxyz', get_byte(r, i) % 31 + 1, 1); end loop;
    exit when not exists (select 1 from private.people x where x.code = c);
  end loop;
  insert into private.people (player, code, name, face, open, shown) values (p_player, c, nm, fc, coalesce(p_open, false), private.people_shown(p_shown)) on conflict (player) do nothing;
  select x.code into c from private.people x where x.player = p_player;
  return json_build_object('ok', true, 'code', c);
end $$;

-- What is on the caller's shelf: trophies, photos, characters, and streaks. Only somebody with a profile has one.
create or replace function public.save_shelf(p_player uuid, p_shelf jsonb) returns bool language plpgsql security definer set search_path = '' as $$
begin
  if p_shelf is null or jsonb_typeof(p_shelf) <> 'object' or octet_length(p_shelf::text) > 40000 then return false; end if;
  update private.people x set shelf = private.people_shelf(p_shelf) where x.player = p_player; return found;
end $$;

-- Somebody's profile by its code. A closed one gives only a nickname and picture, so that a friend can still ask.
-- Somebody who blocked the caller looks the same as somebody who is not there.
create or replace function public.see_profile(p_code text, p_player uuid default null) returns json language plpgsql security definer set search_path = '' as $$
declare x private.people; f private.friends; tie text := 'none';
begin
  if private.people_slow('see', 300) then return json_build_object('ok', false, 'why', 'busy'); end if;
  select * into x from private.people y where y.code = lower(btrim(p_code));
  if not found or exists (select 1 from private.blocks b where b.who = x.player and b.whom = p_player) then return json_build_object('ok', false, 'why', 'nobody'); end if;
  if x.player = p_player then tie := 'me';
  elsif exists (select 1 from private.blocks b where b.who = p_player and b.whom = x.player) then tie := 'blocked';
  else
    select * into f from private.friends g where (g.a = p_player and g.b = x.player) or (g.a = x.player and g.b = p_player);
    if found then tie := case when f.yes then 'friends' when f.a = p_player then 'sent' else 'asked' end; end if;
  end if;
  if not x.open and tie not in ('me', 'friends') then return json_build_object('ok', true, 'tie', tie, 'closed', true, 'who', json_build_object('code', x.code, 'name', x.name, 'face', x.face)); end if;
  return json_build_object('ok', true, 'tie', tie, 'closed', not x.open, 'who', private.people_card(x) || jsonb_build_object('shelf', x.shelf));
end $$;

-- Asks somebody to be friends. If they already asked the caller, that settles it.
create or replace function public.ask_friend(p_player uuid, p_code text) returns json language plpgsql security definer set search_path = '' as $$
declare x private.people; f private.friends;
begin
  if not exists (select 1 from private.people y where y.player = p_player) then return json_build_object('ok', false, 'why', 'profile'); end if;
  if private.people_slow('ask', 40) then return json_build_object('ok', false, 'why', 'busy'); end if;
  select * into x from private.people y where y.code = lower(btrim(p_code));
  if not found or exists (select 1 from private.blocks b where b.who = x.player and b.whom = p_player) then return json_build_object('ok', false, 'why', 'nobody'); end if;
  if x.player = p_player then return json_build_object('ok', false, 'why', 'self'); end if;
  if exists (select 1 from private.blocks b where b.who = p_player and b.whom = x.player) then return json_build_object('ok', false, 'why', 'blocked'); end if;
  select * into f from private.friends g where (g.a = p_player and g.b = x.player) or (g.a = x.player and g.b = p_player) for update;
  if found then
    if not f.yes and f.a = x.player then update private.friends g set yes = true, at = now() where g.a = f.a and g.b = f.b; f.yes := true; end if;
    return json_build_object('ok', true, 'tie', case when f.yes then 'friends' else 'sent' end);
  end if;
  if (select count(*) from private.friends g where g.a = p_player or g.b = p_player) >= 300
    or (select count(*) from private.friends g where g.b = x.player) >= 300 then return json_build_object('ok', false, 'why', 'full'); end if;
  insert into private.friends (a, b) values (p_player, x.player) on conflict do nothing;
  return json_build_object('ok', true, 'tie', 'sent');
end $$;

-- Says yes or no to somebody who asked. No removes the request, and they are not told.
create or replace function public.answer_friend(p_player uuid, p_code text, p_yes bool) returns bool language plpgsql security definer set search_path = '' as $$
declare them uuid := (select y.player from private.people y where y.code = lower(btrim(p_code)));
begin
  if p_yes then update private.friends g set yes = true, at = now() where g.a = them and g.b = p_player and not g.yes;
  else delete from private.friends g where g.a = them and g.b = p_player and not g.yes; end if;
  return found;
end $$;

-- Ends a friendship, or takes back a request.
create or replace function public.drop_friend(p_player uuid, p_code text) returns bool language plpgsql security definer set search_path = '' as $$
declare them uuid := (select y.player from private.people y where y.code = lower(btrim(p_code))); gone bool;
begin
  delete from private.friends g where (g.a = p_player and g.b = them) or (g.a = them and g.b = p_player); gone := found;
  delete from private.invites i where (i.a = p_player and i.b = them) or (i.a = them and i.b = p_player);
  return gone;
end $$;

-- Blocks somebody, or lets them back in. Blocking ends the friendship too.
create or replace function public.block_person(p_player uuid, p_code text, p_on bool default true) returns bool language plpgsql security definer set search_path = '' as $$
declare them uuid := (select y.player from private.people y where y.code = lower(btrim(p_code)));
begin
  if them is null or them = p_player or not exists (select 1 from private.people y where y.player = p_player) then return false; end if;
  if not p_on then delete from private.blocks b where b.who = p_player and b.whom = them; return found; end if;
  if (select count(*) from private.blocks b where b.who = p_player) >= 1000 then return false; end if;
  insert into private.blocks (who, whom) values (p_player, them) on conflict do nothing;
  perform public.drop_friend(p_player, p_code);
  return true;
end $$;

-- Everything the friends page needs at once. "here" means that they were on the site in the last three minutes.
create or replace function public.my_friends(p_player uuid) returns json language plpgsql security definer set search_path = '' as $$
declare me private.people;
begin
  update private.people x set at = now() where x.player = p_player and x.at < now() - interval '1 minute';
  select * into me from private.people x where x.player = p_player;
  if not found then return null; end if;
  delete from private.invites i where i.b = p_player and i.at < now() - interval '15 minutes';
  return json_build_object('me', private.people_card(me) || jsonb_build_object('open', me.open),
    'friends', coalesce((select json_agg(private.people_card(x) || jsonb_build_object('here', x.at > now() - interval '3 minutes') order by x.at desc) from private.friends g join private.people x on x.player = case when g.a = p_player then g.b else g.a end where g.yes and p_player in (g.a, g.b)), '[]'),
    'asked', coalesce((select json_agg(json_build_object('code', x.code, 'name', x.name, 'face', x.face) order by g.at desc) from private.friends g join private.people x on x.player = g.a where g.b = p_player and not g.yes), '[]'),
    'sent', coalesce((select json_agg(json_build_object('code', x.code, 'name', x.name, 'face', x.face) order by g.at desc) from private.friends g join private.people x on x.player = g.b where g.a = p_player and not g.yes), '[]'),
    'blocked', coalesce((select json_agg(json_build_object('code', x.code, 'name', x.name) order by x.name) from private.blocks b join private.people x on x.player = b.whom where b.who = p_player), '[]'),
    'invites', coalesce((select json_agg(json_build_object('code', x.code, 'name', x.name, 'game', i.game, 'room', i.room, 'at', i.at) order by i.at desc) from private.invites i join private.people x on x.player = i.a where i.b = p_player), '[]'));
end $$;

-- Invites a friend into a game. Only friends can be invited, and an invite lasts 15 minutes. An empty room takes it back.
create or replace function public.invite_friend(p_player uuid, p_code text, p_game text, p_room text default '') returns json language plpgsql security definer set search_path = '' as $$
declare them uuid := (select y.player from private.people y where y.code = lower(btrim(p_code)));
begin
  if not exists (select 1 from private.friends g where g.yes and ((g.a = p_player and g.b = them) or (g.a = them and g.b = p_player))) then return json_build_object('ok', false, 'why', 'friends'); end if;
  if coalesce(p_room, '') = '' then delete from private.invites i where i.a = p_player and i.b = them; return json_build_object('ok', true); end if;
  if p_game is null or p_game not in ('drive', 'clam') or p_room !~ '^[A-Za-z0-9-]{3,20}$' then return json_build_object('ok', false, 'why', 'game'); end if;
  if private.people_slow('invite', 120) then return json_build_object('ok', false, 'why', 'busy'); end if;
  insert into private.invites (a, b, game, room) values (p_player, them, p_game, p_room) on conflict (a, b) do update set game = excluded.game, room = excluded.room, at = now();
  return json_build_object('ok', true);
end $$;

-- After somebody signs in, their browser goes from its own id to their account's id. This brings the profile and friends along.
-- Only a browser that knows both private ids can do it.
create or replace function public.move_profile(p_from uuid, p_to uuid) returns bool language plpgsql security definer set search_path = '' as $$
begin
  if p_from is null or p_to is null or p_from = p_to or not exists (select 1 from private.people x where x.player = p_from) then return false; end if;
  if not exists (select 1 from private.people x where x.player = p_to) then update private.people x set player = p_to where x.player = p_from; return true; end if;
  insert into private.blocks (who, whom) select p_to, b.whom from private.blocks b where b.who = p_from and b.whom <> p_to on conflict do nothing;
  insert into private.blocks (who, whom) select b.who, p_to from private.blocks b where b.whom = p_from and b.who <> p_to on conflict do nothing;
  update private.friends g set yes = true where not g.yes and p_to in (g.a, g.b) and exists (select 1 from private.friends o where o.yes and p_from in (o.a, o.b) and case when o.a = p_from then o.b else o.a end = case when g.a = p_to then g.b else g.a end);
  insert into private.friends (a, b, yes, at) select case when g.a = p_from then p_to else g.a end, case when g.b = p_from then p_to else g.b end, g.yes, g.at from private.friends g where p_from in (g.a, g.b) and p_to not in (g.a, g.b) on conflict do nothing;
  delete from private.friends g using private.blocks b where p_to in (g.a, g.b) and ((b.who = g.a and b.whom = g.b) or (b.who = g.b and b.whom = g.a));
  delete from private.people x where x.player = p_from;
  return true;
end $$;

-- Deletes the caller's profile, friends, requests, blocks, and invites.
create or replace function public.leave_profile(p_player uuid) returns bool language plpgsql security definer set search_path = '' as $$
begin delete from private.people x where x.player = p_player; return found; end $$;

-- Deleting an account deletes its profile and friends as well.
create or replace function private.people_gone() returns trigger language plpgsql security definer set search_path = '' as $$
begin delete from private.people x where x.player = old.player; return old; end $$;
drop trigger if exists people_gone on private.accounts;
create trigger people_gone after delete on private.accounts for each row execute function private.people_gone();

revoke all on function private.people_slow(text, int), private.people_shown(jsonb), private.people_shelf(jsonb), private.people_card(private.people), private.people_gone() from public, anon, authenticated;
revoke all on function public.save_profile(uuid, text, text, bool, jsonb), public.save_shelf(uuid, jsonb), public.see_profile(text, uuid), public.ask_friend(uuid, text), public.answer_friend(uuid, text, bool), public.drop_friend(uuid, text), public.block_person(uuid, text, bool), public.my_friends(uuid), public.invite_friend(uuid, text, text, text), public.move_profile(uuid, uuid), public.leave_profile(uuid) from public;
grant execute on function public.save_profile(uuid, text, text, bool, jsonb), public.save_shelf(uuid, jsonb), public.see_profile(text, uuid), public.ask_friend(uuid, text), public.answer_friend(uuid, text, bool), public.drop_friend(uuid, text), public.block_person(uuid, text, bool), public.my_friends(uuid), public.invite_friend(uuid, text, text, text), public.move_profile(uuid, uuid), public.leave_profile(uuid) to anon, authenticated;
notify pgrst, 'reload schema';
