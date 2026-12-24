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

Each player has one line per board per week, their best. Weeks start on Monday, UTC. "Remove my scores" on the leaderboard page deletes everything from that browser.

## Looking after it

- **Delete a score:** in the SQL Editor, run `delete from private.scores where name = 'The name';`
- **Block another word:** `insert into private.blocked (word) values ('theword');`
- **Spam limits:** 30 scores an hour from one address, 1,000 an hour in all.

The rules turn away impossible scores, but the quizzes run in the visitor's browser, so a determined person can still send a fake one that looks possible.
