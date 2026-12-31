# The shared leaderboard

Scores live in a free Supabase database. The site works without it: until the two values in `scores.js` are filled in, trivia scores stay in each browser and nothing else shows.

## Turning it on (about ten minutes, once)

1. Sign up at [supabase.com](https://supabase.com) and create a project on the free plan. Any name works. Let it make the database password, and keep that password to yourself. The site never needs it.
2. In the project, open **SQL Editor**, paste in all of [setup.sql](setup.sql), and press **Run**.
3. Open **Project Settings**, then **API Keys**, and copy the **publishable key**. It starts with `sb_publishable_`.
4. Copy the **Project URL**. It looks like `https://abcdefgh.supabase.co`.
5. Put both in the `SCORE_DB` line at the top of `scores.js`, run `node scripts/stamp.mjs`, and publish.

The URL and the publishable key are meant to be public. **Never put a secret key (`sb_secret_...`), a `service_role` key, or the database password in this repository.**

## What it keeps

- The nickname somebody types, their score, the date, and a random id their browser made up. The id is never shown to anyone.
- A scrambled form of the sender's internet address, only to limit spam. It is deleted when the next score arrives after a day has passed.

Each player has one line per board per week, their best. Weeks start on Monday, UTC. "Remove my scores" on the leaderboard page deletes everything from that browser. Character owners hold their spot until somebody gets 7 or more right in a new week, so run `setup.sql` again after this rule changes.

## The points board

Run all of [points.sql](points.sql) in the **SQL Editor** once, after `setup.sql`. Until then the front page shows the trivia scores and there is no Points tab. It adds one private table and three functions, and changes nothing about scores or accounts.

- Everyone who earns points is on it, as "Student" and a number until they type a nickname, unless they press "Remove my scores." It holds that name, points earned this week and in all, and the random id their scores use.
- Points are counted in the visitor's browser, so somebody could fake them. A total can climb by 40 a minute, with up to 2,000 saved up, and somebody new starts with at most 100,000 in all and 3,000 for the week.
- **Take somebody off:** `delete from private.points where name = 'The name';` They can join again, so block the name too if you need to.
- **Remove the board:** `drop function public.save_points, public.top_points, public.leave_points; drop table private.points;`

## Online tables at the Clam

Run all of [clam.sql](clam.sql) in the **SQL Editor** once, after `setup.sql`. Until then the "Online tables" button stays hidden. It adds three private tables and five functions, and changes nothing about scores or accounts. The code is `clam.js`.

## Profiles and friends

Run all of [people.sql](people.sql) in the **SQL Editor**, after `setup.sql`, `points.sql`, and `accounts.sql`. It is safe to run again, and it has to be run again after it changes. Without the newest version, profiles still work, but they show no trophies, yearbook, characters, or streaks. The code is `profiles.js`.

## Corrections

Run all of [reports.sql](reports.sql) once, after `setup.sql`. Notes from the "Submit a correction" form then go to `private.reports`, which visitors cannot read. Until then the form offers a GitHub issue instead. To read them: `select * from private.reports order by at desc;`

## Before a big day

Run all of [launch.sql](launch.sql) once, after the three files above. It raises the hourly limit on new players from 1,000 to 20,000 and keeps the boards fast when they fill up. It deletes nothing. If you ever run one of the other files again, run this one after it.

- A table holds up to eight nicknames, their sips, and the current question's number. There is no chat, only eight ready-made reactions.
- Tables that nobody has looked at for two hours are deleted the next time somebody starts one.
- **Close a table:** `delete from private.clam_tables where code = 'ABCD';`
- **Remove online tables altogether:** `drop function public.clam_open, public.clam_join, public.clam_look, public.clam_do, public.clam_tables; drop table private.clam_seats, private.clam_tables, private.clam_hits cascade;`

## Looking after it

- **Delete a score:** in the SQL Editor, run `delete from private.scores where name = 'The name';`
- **Block another word:** `insert into private.blocked (word) values ('theword');`
- **Spam limits:** 30 scores an hour from one address, 1,000 an hour in all.

The rules turn away impossible scores, but the quizzes run in the visitor's browser, so a determined person can still send a fake one that looks possible.

## Accounts ("Save my progress")

Signing in with Google or Discord is optional for visitors, and each button stays hidden until that one is switched on in Supabase. The code is `account.js`.

1. In the **SQL Editor**, run all of [accounts.sql](accounts.sql). It needs `setup.sql` first.
2. In Supabase, under **Authentication**, **URL Configuration**, set the Site URL to `https://familyguystudyguide.com/` and add the same address to the redirect URLs.
3. In Google Cloud, set up the consent screen (external, published, with the site's `/privacy/` page) and create an OAuth client of the type "Web application." Its authorized redirect URI is the callback address Supabase shows on its Google provider page.
4. For Discord, make an application at [discord.com/developers](https://discord.com/developers/applications), and under **OAuth2** add the callback address from Supabase's Discord provider page as a redirect.
5. In Supabase, under **Authentication**, **Providers**, open **Google** and **Discord**, paste each client ID and client secret, and switch them on. **The secrets go only there, never in this repository.**

Each account has one row in `private.accounts`: the saved game and the random player id that its scores use. Deleting a user in Supabase deletes that row. Their scores go only if they use "Delete my account."
