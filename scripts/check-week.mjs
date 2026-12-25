// Checks the page of the week (thisweek.js) and its feed (week.xml): 60 weeks ahead fill every slot with a picture that belongs, nothing repeats within
// a year, the order of the data makes no difference, and the feed says what the page says. It does not fail because a Monday went by. Run: node scripts/check-week.mjs
import { existsSync, readFileSync } from 'node:fs';
import { feed, load, oldFeed, tell } from './week.mjs';
let bad = 0; const fail = (...a) => { bad++; console.log('FAIL', ...a); }, AHEAD = 60, YEAR = 52;
const d = load(), back = load(l => [...l].reverse()), first = d.WEEK_ONE, now = Math.max(d.weekNow(), first), end = now + AHEAD, html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
if (d.weekId(first) !== '2026-12-21') fail('the first week is not December 21, 2026');
if (d.weekSpan(first) !== 'December 21 to 27, 2026' || d.weekSpan(first + 1) !== 'December 28, 2026 to January 3, 2027' || d.weekSpan(first + 5) !== 'January 25 to 31, 2027') fail('the dates of a week are written wrong', d.weekSpan(first + 1));
const name = { cutaway: w => w.cut.ep.title + '|' + w.cut.title, fact: w => w.fact.title, episode: w => w.ep.s + 'x' + w.ep.n, 'question 1': w => w.qs[0]?.x.q, 'question 2': w => w.qs[1]?.x.q, 'question 3': w => w.qs[2]?.x.q }, last = Object.fromEntries(Object.keys(name).map(k => [k, new Map()])); let aired = 0;
for (let n = first; n <= end; n++) {
  const w = d.book(n), o = back.book(n), at = d.weekId(n); if (!w.cut || !w.fact || !w.ep || w.qs.length !== 3 || w.qs.some(q => !q?.x)) { fail(at, 'has an empty slot'); continue; }
  for (const [k, of] of Object.entries(name)) { const v = of(w); if (v !== of(o)) fail(at, k, 'depends on the order of the data'); if (n - last[k].get(v) <= YEAR) fail(at, k, 'came up', n - last[k].get(v), 'weeks before:', v); last[k].set(v, n); }
  if (!w.cutPic?.exact || !(w.cutPic.film || w.cutPic.clip)) fail(at, 'the cutaway has no clip of its own', w.cut.title);
  if (!/^https:\/\/\S+$/.test(w.factPic?.src || '') || !w.factPic.alt) fail(at, 'the fact has no picture', w.fact.title);
  if (!d.STILLS[w.ep.s + 'x' + w.ep.n]) fail(at, 'the episode has no picture', w.ep.title);
  if (w.ep.date >= at) fail(at, 'the episode has not aired yet', w.ep.title); if (w.years) aired++;
  if (w.years && ![0, 1, 2, 3, 4, 5, 6].some(i => new Date(d.weekStart(n) + i * 864e5).toISOString().slice(5, 10) === w.ep.date.slice(5))) fail(at, 'not the week it aired', w.ep.title);
  for (const { x, who } of w.qs) { if (!d.FACE[who] && !d.PIC[who]) fail(at, 'nobody to show beside', x.q); if (new Set([x.a, ...x.wrong]).size !== 4 || !x.extra) fail(at, 'needs four choices and an explanation', x.q); }
  if (new Set(w.qs.map(q => q.who)).size !== 3) fail(at, 'the same face twice');
  if (tell(w).some(l => /undefined|null|NaN/.test(l.join(' ')))) fail(at, 'a hole in the words');
}
// the characters to defend: four different ones, not the same as the week before
const run = d.askedAbout(d.facts, d.people); let step; do step = run.next(); while (!step.done);
const plenty = [...step.value].filter(([s, l]) => l.length >= 40 && (d.FACE[s] || d.PIC[s])).map(x => x[0]); let before = [];
for (let n = first; n <= end; n++) { const l = d.weekWho(plenty, n); if (new Set(l).size !== 4 || l.some(s => before.includes(s))) fail(d.weekId(n), 'the characters to defend are', l.join(), 'after', before.join()); if (d.weekWho([...plenty].reverse(), n).join() !== l.join()) fail('the characters depend on the order'); before = l; }
// the feed has to match the data, for whichever week it was written
const xml = oldFeed(), top = xml.match(/<guid[^>]*>familyguystudyguide-week-([\d-]+)</)?.[1], n = top ? d.weekNow(Date.parse(top + 'T00:00Z')) : 0;
if (!n) fail('there is no week.xml. Run: node scripts/week.mjs'); else { if (feed(d, n) !== xml) fail('week.xml does not match the data. Run: node scripts/week.mjs'); if (n > now) fail('week.xml is ahead of the calendar'); if (n < now) console.log(`Note: week.xml is ${now - n} week(s) behind. Run: node scripts/week.mjs`); }
if (/[\u2013\u2014]/.test(readFileSync(new URL('../thisweek.js', import.meta.url), 'utf8'))) fail('a long dash in thisweek.js');
for (const s of ['href="#week"', 'id="v-week"', 'data-late="week" src="thisweek.js', 'data-late="week" href="thisweek.css', 'href="week.xml"']) if (!html.includes(s)) fail('index.html has no', s);
console.log(bad ? bad + ' problems' : `${end - first + 1} weeks filled, ${aired} with an episode that first aired that week. ${plenty.length} characters take turns.`); process.exit(bad ? 1 : 0);
