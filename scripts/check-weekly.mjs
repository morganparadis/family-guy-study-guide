// Checks the weekly question sets for the character quizzes (playground.js): at least ten to ask, the same for everybody, new every Monday,
// and nothing from the week before when a character has plenty. Run: node scripts/check-weekly.mjs
import fs from 'node:fs';
import vm from 'node:vm';
const read = f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8'), src = read('playground.js');
const D = vm.runInNewContext([...['characters', 'facts', 'hard', 'quiz-episodes', 'quiz-cutaways', 'quiz-people', 'quiz-lore'].map(f => read(`data/${f}.js`)), src.slice(src.indexOf('const MAIN_WHO'), src.indexOf('// a saved game with'))].join('\n;\n')
  + '\n;({ CHARACTERS_RAW, RAW: [FACTS_RAW, HARD_RAW, QUIZ_EPISODES_RAW, QUIZ_CUTAWAYS_RAW, QUIZ_PEOPLE_RAW, QUIZ_LORE_RAW], askedAbout, weekSet, weekNow, weekEnds, WHO_ENOUGH, WHO_ROUND, WHO_WEEK })', {});
let bad = 0; const fail = (...a) => { bad++; console.log('FAIL', ...a); };
const hash = s => { let n = 2166136261; for (let i = 0; i < s.length; i++) n = Math.imul(n ^ s.charCodeAt(i), 16777619); return n >>> 0; };
const facts = D.RAW.flatMap(x => x.trim().split('\n')).filter(l => l.trim()).map(l => { const p = l.trim().split('|'); return { q: p[0], a: p[1].split('~')[0], wrong: p[2].split(';').map(x => x.trim()), who: p[6] }; });
const people = D.CHARACTERS_RAW.trim().split('\n').map(l => l.trim()).filter(l => l[0] === '#').map(l => { const [slug, name, full] = l.slice(2).split('|'); return { slug, name, full }; });
const run = D.askedAbout(facts, people); let step; do step = run.next(); while (!step.done);
const at = s => Date.parse(s), w = D.weekNow(at('2026-12-28T00:00:00Z'));
if (D.weekNow(at('2026-12-27T23:59:59Z')) !== w - 1 || D.weekNow(at('2027-01-03T23:59:59Z')) !== w) fail('the week does not turn over on Monday, UTC');
if (D.weekEnds(at('2026-12-28T00:00:01Z')) !== 7 || D.weekEnds(at('2027-01-03T12:00:00Z')) !== 1) fail('the countdown to Monday is wrong');
// the score database only takes a character on its own list, so a quiz for anybody else could never be won
const owned = new Set(read('leaderboard/setup.sql').match(/insert into private\.characters[^']*'([^']+)'/)[1].split(' ')), missing = [...step.value].filter(([s, pool]) => pool.length >= D.WHO_ENOUGH && !owned.has(s)).map(([s]) => s); if (missing.length) fail('not on the list in leaderboard/setup.sql:', missing.join(', '));
// in a quiz about somebody, their own name is never the answer, unless the question or a wrong answer says it too
for (const p of people) for (const x of step.value.get(p.slug) || []) if ([p.name, p.full].includes(x.a) && ![x.q.replace(/"[^"]*"/g, ' '), ...x.wrong].some(t => p.name.split(' ').some(w => w.length > 2 && t.includes(w)))) fail(p.slug, 'is the answer in their own quiz:', x.q);
let n = 0; const small = [];
for (const [slug, pool] of step.value) {
  if (pool.length < D.WHO_ENOUGH) continue; n++; let again = 0; const seen = new Set();
  for (let k = w; k < w + 12; k++) {
    const set = D.weekSet(pool, k, hash), last = new Set(D.weekSet(pool, k - 1, hash)); if (set.length < D.WHO_ENOUGH || set.length > D.WHO_WEEK || new Set(set).size !== set.length) fail(slug, 'has a set of', set.length);
    if (D.weekSet([...pool].reverse(), k, hash).some((x, i) => x !== set[i])) fail(slug, 'depends on the order of the questions'); again = Math.max(again, set.filter(x => last.has(x)).length); set.forEach(x => seen.add(x));
  }
  if (again && pool.length >= 40) fail(slug, `repeats ${again} from the week before, with ${pool.length} questions`); if (again) small.push(`${slug} ${again}`);
}
console.log(bad ? bad + ' problems' : `${n} characters get a new set every week.${small.length ? ' Too few questions to change them all: ' + small.join(', ') : ''}`); process.exit(bad ? 1 : 0);
