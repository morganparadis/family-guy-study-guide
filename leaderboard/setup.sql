-- The shared leaderboard for familyguystudyguide.com.
-- Paste all of this into Supabase's SQL Editor and press Run. It is safe to run again.
-- Visitors never touch the tables. They can only call the four functions at the bottom.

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

-- The characters somebody can own, so that nobody can make up boards. Rerun this file after adding a character to the site.
create table if not exists private.characters (slug text primary key);
alter table private.characters enable row level security;
insert into private.characters (slug) select unnest(string_to_array('peter lois chris meg stewie brian quagmire cleveland joe bonnie mort carter barbara herbert tom-tucker diane-simmons joyce-kinney tricia-takanawa ollie-williams hartman seamus bruce loretta jerome francis thelma mickey-mcfinnigan karen-griffin carol-west patrick-pewterschmidt neil-goldman connie-damico kevin-swanson susie-swanson jillian rupert principal-shepherd angela horace opie fouad carl jake-tucker jasper ricardo bertram vinny new-brian nate-griffin buzz-killington pearl-burton randy-fulcher quagmires-kids sheila mayor-west evil-monkey consuela death giant-chicken james-woods jesus god greased-up-deaf-guy ida-davis brenda-quagmire muriel-goldman cleveland-jr dylan-flannigan kool-aid-man wild-west doug vern-and-johnny penelope conway-twitty jonathan-weed paddy-tanniger donna-tubbs-brown rallo-tubbs roberta-tubbs olivia-fuller stacy-tucker judge-blackman al-harrington marguerite-pewterschmidt ruth-cochamer patty gina miss-tammy jeff-fecalman jess-schlotz nicole-chicken james-bottomtooth santos-and-pasquel bert-and-sheila preston-lloyd jim-kaplan tomik-and-bellgarde stella mr-washee-washee lana-lockhart derek-wilcox phineas-and-barnaby chip-griffin big-fat-paulie principessa nigel-pinchley jeffrey elle-hitler fjurg-van-der-ploeg holden-caulfield eddie-the-ostrich barbershop-quartet pawtucket-pat mr-berler esther beth lou-spinazola crystal-quagmire anna-lee-quagmire joan-quagmire bud-swanson boston-stewie evil-stewie doug-the-pimple brooke-roberts carolyn rita kate tracy-flannigan miss-emily ellie seabreeze alana-fitzgerald old-west nugget brick-baker billy-finn cecil-pritchfield franz-gutentag bobby-briggs griffin-peterson gretchen-mercer evelyn max-weinstein priscilla stryker-foxx mr-fargus charmese sonja mahmoud eli-amish deirdre-jackson ross-fishman muddy-drawers george-townsend miss-tiggywinkles kitt-and-dog-holloway hudson pouncy isabella courtney sujin kimi lindsey charles-yamamoto chadley mac-bookpro georgie-pizza-man ivan-hacker joey-goodtimes natalia-nanny antonio-monatti arthur-valentine robot-brian tatum-orphan hammer-millennial heather-mannequin sheldon-turtle lyle-robot scotty-jennings janet-daycare kent-lastname oscar-bear stephanie-bully pam-jerome mike-pulaski julie-jolly-farm anthony-boyfriend kyle-paperboy michael-milano scott-boyfriend sam-southern nora-police amanda-barrington reginald-barrington liza-baby seymour-crook gonzo-parrot dottie-airbnb becky-widow holly-and-kyle brad-swimmer lady-redbush king-stewart shellie-barnes heddy-toothbrace frances-waitress blofella carmen-perez amber-carny ladawn-babysitter naomi-and-dale tori-and-vic hendersons emma-vet-nurse padma-tech-support miles-musket quiet-burp lucy-stools vivienne-tycoon guillermo-softball dr-kaplan meredith-nanny stu-griffin francois daggermouth salty hennessey black-knight dallas-portland shelby-jeweler gloria-ironbachs sarah-bennett boothbishop anna-vet-intern adrien-beaky jamie-handyman chase-stuntman dennis-boyfriend bj-bruce-jeffrey the-devil steve-bellows eliza-pinchley amanda-rebecca luke-inmate martha-hotline toby-kidney mr-cow mother-maggie randall-jolly-farm prince-faisal mr-stone mrs-wilson omar-speller flappy leonard-cornfeathers snuffles rufus-griffin ulysses-griffin griffin-ancestors james-the-cat loka carrie-dog-lover dr-snelling commander-bensinger widow-lloyd peter-hologram terminator-peter baby-squirrel zac-sawyer lando-griffin no-trash-cougar phil-and-candy-straight lonely-exterminator vernon-water-bear allen-stepfather pope santa-claus cult-leader jennifer-cult human-brian happy-asking-panda shauna rabbi-goldberg seamus-son-woody frank-sinatra-jr cheryl-tiegs moses-watchman michael-eisner karina made-in biscuit hops stewies-clones irene-takanawa pip-heiress horatio landon chloe-runner corey patrick-mccloskey scottish-brute jerry-kirkwood victor-playmate alyssa wework-lunatic kathy-ireland-cutout sydney-and-odette rachel-goldman desmond-voyage rj doug-the-jock weenie-and-the-butt nancy-postal-lady dave-and-dotty-campbell the-storyteller evelyn-brown naafp sheriff-nichols barbara-classmate jennifaire pengrove-pig mass-media-murderer craig-hoffman ezekiel-amish jimmy-woodchuck edgar-the-bull bingo-the-dingo coach-doyle magic-clam allison-janney-giraffe helen-disingenuous mayor-wests-mother mebr super-devil mrs-parkers bat-damon dj-butcher mike-drunkbeater marlin-johnson tim-28 von-jiner cobain-playmate loiss-old-classmates joanne-fuller bernie-the-hamster the-dean-of-jokes blake-walker dean-distantfaraway gayle-pta noel-counselor marvin-astley greg-mitchell viscount-and-duke taylor-castaway gail-devaraux jenny-cats abby-quagmire-niece clark-new-guy tim-and-the-stump mittens-quagmire barnaby-bananas sensei-dan marla-tsa justin-candy-thief janet-and-robert coach-herrera jesse-dog johnson-toy-factory dumb-beaver til-death jeremy-wish-kid xerxes-falcon cocky-jogger pawtucket-patriot todd-goldstein helen-schlotz jamie-karen-becca charlie-stag-party keith-guitar parker-stanton cinnamon-horse matt-and-kate albert-caretaker johnny-wind-chimes captain-beckman harold-pig captain-jim tony-mobster smarmy-tiestraightener rupert-the-giraffe dr-gravitas doris-billingsly bentley-brewery mr-trampledon mr-fields jack-and-sarah fluffy-cat jeremy-in-the-trunk house-of-brews-baristas jumpy-kangaroo quahog-thugs inspector-daniels raj-crow phil-who-crowed boise-and-jacksonville broderick-brown silas-pewterschmidt donny-sciberra ermagerd-and-the-tweeters carson-producer timmy-cordray brenda-old-flame the-stevensons denise-and-wendell topsy-horse the-turtlenecks hope-and-ben-jennings mr-harrison denise-protester gerardo-groundskeeper sandy-belford wanda-keptmymaidenname officer-reeses ethan-closet-monster meg-peterson', ' ')) on conflict do nothing;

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
    when p_board = 'sprint' then p_total = 1 and p_score between 1 and 90 and p_secs is null and p_seasons = ''
    when p_board in ('daily-' || (now() at time zone 'utc')::date, 'daily-' || ((now() at time zone 'utc')::date - 1), 'daily-' || ((now() at time zone 'utc')::date + 1))
      then p_total = 5 and p_score between 1 and 5 and p_secs between 3 and 3600 and p_seasons = ''
    when p_board ~ '^who-' then p_total = 10 and p_score between 1 and 10 and p_secs between 8 and 3600 and p_seasons = ''
      and exists (select 1 from private.characters c where c.slug = substr(p_board, 5))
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

-- Who owns each character. Every Monday (UTC) they are up for grabs again: the best score of 7 or more this week wins, and the faster one if two are tied.
-- Until somebody scores 7 this week, the winner of the last week that had one stays the owner. If nobody ever got 7, the best score so far owns it.
-- "fresh" says whether the owner's score is from this week.
-- "owner" is a small number that only tells two people with the same nickname apart. It is not the browser's id.
drop function if exists public.character_owners(uuid);
create function public.character_owners(p_player uuid default null)
returns table (who text, name text, score int, secs numeric, mine bool, owner bigint, fresh bool)
language sql stable security definer set search_path = '' as $$
  with best as (
    select distinct on (s.board) s.* from private.scores s where s.board like 'who-%'
    order by s.board, s.score >= 7 desc, case when s.score >= 7 then s.week end desc nulls last, s.score desc, s.secs asc nulls last, s.at, s.id
  )
  select substr(b.board, 5), b.name, b.score, b.secs, coalesce(b.player = p_player, false), dense_rank() over (order by b.player), b.week = date_trunc('week', now() at time zone 'utc')::date from best b
$$;

create or replace function public.remove_my_scores(p_player uuid) returns int language plpgsql security definer set search_path = '' as $$
declare n int; begin delete from private.scores where player = p_player; get diagnostics n = row_count; return n; end $$;

revoke all on function private.name_ok(text) from public;
revoke all on function public.post_score(text, uuid, text, int, int, numeric, text), public.top_scores(text, bool, uuid), public.remove_my_scores(uuid), public.character_owners(uuid) from public;
grant execute on function public.post_score(text, uuid, text, int, int, numeric, text), public.top_scores(text, bool, uuid), public.remove_my_scores(uuid), public.character_owners(uuid) to anon, authenticated;
notify pgrst, 'reload schema';
