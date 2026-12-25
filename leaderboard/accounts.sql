-- "Save my progress" for familyguystudyguide.com: one saved game per signed-in person.
-- Run setup.sql first. Then paste all of this into Supabase's SQL Editor and press Run. It is safe to run again.
-- It changes nothing about scores that are already saved. Visitors never touch the table: they can only call the three
-- functions below, only while signed in, and each one works only on the caller's own account.

create table if not exists private.accounts (
  user_id uuid primary key references auth.users (id) on delete cascade,   -- who it is, from Supabase's own sign-in
  player uuid not null unique,                                             -- the random id their scores are saved under
  data jsonb not null default '{}',                                        -- points, yearbook, trophies, and so on
  rev int not null default 0,                                              -- goes up by one with every save
  made timestamptz not null default now(),
  at timestamptz not null default now()
);
alter table private.accounts enable row level security;

-- Opens the caller's account, or makes it. Scores posted from this browser before signing in move to the account.
create or replace function public.open_account(p_player uuid default null, p_rev int default null)
returns json language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); a private.accounts; nm text;
begin
  if me is null then raise exception 'sign in first' using errcode = '42501'; end if;
  insert into private.accounts (user_id, player)
    values (me, case when p_player is null or exists (select 1 from private.accounts x where x.player = p_player) then gen_random_uuid() else p_player end)
    on conflict (user_id) do nothing;
  select * into a from private.accounts x where x.user_id = me for update;
  if p_player is not null and p_player <> a.player and not exists (select 1 from private.accounts x where x.player = p_player) then
    select s.name into nm from private.scores s where s.player = a.player order by s.at desc limit 1;
    -- where both have a score on the same board in the same week, keep the better one
    delete from private.scores old using private.scores new
      where old.player = a.player and new.player = p_player and old.board = new.board and old.week = new.week
        and (new.score::numeric / new.total, new.total, -coalesce(new.secs, 0)) > (old.score::numeric / old.total, old.total, -coalesce(old.secs, 0));
    delete from private.scores new using private.scores old
      where new.player = p_player and old.player = a.player and old.board = new.board and old.week = new.week;
    update private.scores s set player = a.player, name = coalesce(nm, s.name) where s.player = p_player;
  end if;
  return json_build_object('player', a.player, 'rev', a.rev, 'data', case when p_rev is not null and p_rev = a.rev then null else a.data end);
end $$;

-- Saves the caller's game. If another device saved first, it changes nothing and sends that newer save back to be merged.
create or replace function public.write_save(p_rev int, p_data jsonb)
returns json language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); a private.accounts;
begin
  if me is null then raise exception 'sign in first' using errcode = '42501'; end if;
  if p_data is null or jsonb_typeof(p_data) <> 'object' or octet_length(p_data::text) > 700000 then return json_build_object('ok', false, 'why', 'size'); end if;
  select * into a from private.accounts x where x.user_id = me for update;
  if not found then return json_build_object('ok', false, 'why', 'account'); end if;
  if p_rev is distinct from a.rev then return json_build_object('ok', false, 'rev', a.rev, 'data', a.data); end if;
  update private.accounts x set data = p_data, rev = a.rev + 1, at = now() where x.user_id = me;
  return json_build_object('ok', true, 'rev', a.rev + 1);
end $$;

-- Deletes the caller's scores, saved game, and sign-in, all at once.
create or replace function public.erase_account() returns bool language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'sign in first' using errcode = '42501'; end if;
  delete from private.scores s using private.accounts a where a.user_id = me and s.player = a.player;
  delete from private.accounts a where a.user_id = me;
  delete from auth.users u where u.id = me;
  return true;
end $$;

revoke all on function public.open_account(uuid, int), public.write_save(int, jsonb), public.erase_account() from public, anon;
grant execute on function public.open_account(uuid, int), public.write_save(int, jsonb), public.erase_account() to authenticated;
notify pgrst, 'reload schema';
