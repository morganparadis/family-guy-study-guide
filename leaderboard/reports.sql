-- Corrections sent from familyguystudyguide.com, so nobody needs a GitHub account to report a mistake.
-- Run setup.sql first. Then paste all of this into Supabase's SQL Editor and press Run. It is safe to run again.
-- It adds two private tables and one function, and changes nothing else. Visitors can send a note but can never read one.
-- To read them: Table Editor, pick the "private" schema, then "reports". Or run: select * from private.reports order by at desc;

create table if not exists private.reports (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  page text not null, title text not null,      -- where on the site the person was
  wrong text not null,                          -- what is wrong
  fix text not null default '',                 -- what it should say
  source text not null default '',              -- where they saw it
  done bool not null default false              -- tick this once it is handled
);
create table if not exists private.report_hits (who text not null, at timestamptz not null default now());
create index if not exists report_hits_at on private.report_hits (at);
alter table private.reports enable row level security;
alter table private.report_hits enable row level security;

create or replace function public.send_report(p_page text, p_title text, p_wrong text, p_right text default '', p_source text default '')
returns json language plpgsql security definer set search_path = '' as $$
declare h json := nullif(current_setting('request.headers', true), '')::json; caller text; bad text := btrim(coalesce(p_wrong, ''));
begin
  if bad = '' or length(bad) > 1000 or length(coalesce(p_right, '')) > 1000 or length(coalesce(p_source, '')) > 300 then return json_build_object('ok', false, 'why', 'note'); end if;
  -- five an hour from one address, 200 an hour from everybody, and 20,000 kept. Addresses are scrambled and kept for one hour
  delete from private.report_hits x where x.at < now() - interval '1 hour';
  caller := encode(sha256(convert_to((select v from private.salt) || coalesce(h->>'cf-connecting-ip', h->>'x-forwarded-for', 'none'), 'utf8')), 'hex');
  if (select count(*) from private.report_hits x where x.who = caller) >= 5 or (select count(*) from private.report_hits) >= 200
    or (select count(*) from private.reports) >= 20000 then return json_build_object('ok', false, 'why', 'busy'); end if;
  insert into private.report_hits (who) values (caller);
  insert into private.reports (page, title, wrong, fix, source) values (left(coalesce(p_page, ''), 200), left(coalesce(p_title, ''), 200), bad, btrim(coalesce(p_right, '')), btrim(coalesce(p_source, '')));
  return json_build_object('ok', true);
end $$;

revoke all on function public.send_report(text, text, text, text, text) from public;
grant execute on function public.send_report(text, text, text, text, text) to anon, authenticated;
notify pgrst, 'reload schema';
