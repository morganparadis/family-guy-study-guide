// Checks the hot seat of the driving game (game/hotseat-rules.js) without a browser: the climb, the safe rungs, old and damaged saves, the coins it can pay, and that every rung has questions.
// Run: node scripts/check-hotseat.mjs
import { readFileSync } from 'node:fs'; import vm from 'node:vm';
const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8'), load = f => import('data:text/javascript,' + encodeURIComponent(read('game/' + f)));
const R = await load('hotseat-rules.js'), { makeBank } = await load('trivia-bank.js'); let bad = 0, n = 0; const ok = (what, v) => { n++; if (!v) { bad++; console.error('FAILED: ' + what); } };

ok('ten rungs, each worth more and never easier', R.TOP === 10 && R.RUNGS.every((r, i) => !i || r.pot > R.RUNGS[i - 1].pot && r.level >= R.RUNGS[i - 1].level)); ok('the safe rungs are on the way', R.SAFE.every((s, i) => s > (R.SAFE[i - 1] || 0) && s < R.TOP));
{ const c = R.makeClimb(); ok('nothing at the start', c.pot === 0 && c.kept === 0); for (let i = 1; i <= 10; i++) { ok('rung ' + i, c.answer(true) === (i === 10 ? 'top' : 'up') && c.rung === i && c.pot === R.potAt(i)); } ok('it stops at the top', c.answer(true) === 'top' && c.answer(false) === 'top' && c.rung === 10 && c.pot === R.potAt(10)); }
for (let up = 0; up < 10; up++) { const c = R.makeClimb(); for (let i = 0; i < up; i++) c.answer(true); const want = up >= 6 ? R.potAt(6) : up >= 3 ? R.potAt(3) : 0; ok(`wrong after ${up} right leaves ${want}`, c.answer(false) === 'out' && c.pot === want && c.out && c.answer(true) === 'out' && c.pot === want); }
{ const c = R.makeClimb(); c.skipTo(3); ok('a rematch won starts on the first safe rung', c.rung === 3 && c.pot === c.kept && c.next.level === R.RUNGS[3].level); c.skipTo(9); ok('and only from the bottom', c.rung === 3); }
// saves
for (const v of [undefined, null, 5, 'text', [], {}, { best: 'x', runs: -4, tops: null, won: NaN, day: 7, got: {} }, { best: 99, won: Infinity }]) { const t = R.tidy(v); ok('a saved part that is ' + JSON.stringify(v), t.best >= 0 && t.best <= 10 && [t.runs, t.tops, t.won].every(x => Number.isInteger(x) && x >= 0) && typeof t.day === 'string' && typeof t.got === 'string'); }
{ const had = { best: 4, runs: 9, tops: 1, won: 300, day: '2026-12-25', got: 'fact:x', later: 1 }; ok('a good one is kept as it is', JSON.stringify(R.tidy({ ...had })) === JSON.stringify(had) && R.tidy(had) === had); }

// the coins: the best plan for somebody who gets p of the answers right pays about what other ways of playing do (an ordinary right answer is 14 to 26 coins, and up to three times that on a streak)
for (const [p, most] of [[.5, 14], [.75, 26], [.9, 60]]) { let v = R.potAt(R.TOP), steps = 0; const worth = [v]; for (let r = R.TOP - 1; r >= 0; r--) { v = Math.max(R.potAt(r), p * v + (1 - p) * R.keptAt(r)); worth[r] = v; } for (let r = 0, live = 1; r < R.TOP; r++) { const go = p * (r + 1 < R.TOP ? worth[r + 1] ?? R.potAt(R.TOP) : R.potAt(R.TOP)) + (1 - p) * R.keptAt(r); if (go < R.potAt(r)) break; steps += live; live *= p; }
  ok(`${p * 100}% right: ${(worth[0] / steps).toFixed(1)} coins a question, at most ${most}`, worth[0] / steps <= most && worth[0] > 0); }
for (let r = 1; r < R.TOP; r++) { const need = (R.potAt(r) - R.keptAt(r)) / (R.potAt(r + 1) - R.keptAt(r)); ok(`rung ${r}: worth going on when ${Math.round(need * 100)}% sure, so a blind guess loses and knowing it pays`, R.SAFE.includes(r) ? need === 0 : need > .3 && need < .65); }

// the questions
const box = {}; vm.createContext(box); for (const f of ['facts', 'hard', 'quiz-episodes', 'quiz-cutaways', 'quiz-people', 'quiz-lore']) vm.runInContext(read(`data/${f}.js`), box); const get = k => vm.runInContext(`typeof ${k}==='undefined'?'':${k}`, box);
const bank = makeBank({ FACTS_RAW: get('FACTS_RAW'), HARD_RAW: get('HARD_RAW'), MORE_RAW: ['EPISODES', 'CUTAWAYS', 'PEOPLE', 'LORE'].map(k => get(`QUIZ_${k}_RAW`)).join('\n') });
for (const level of new Set(R.RUNGS.map(r => r.level))) { const have = bank.items.filter(i => i.short && i.level === level).length; ok(`level ${level}: ${have} questions fit on the arches`, have >= 100); }
if (bad) { console.error(`${bad} of ${n} hot seat checks failed.`); process.exit(1); } console.log(`Hot seat: ${n} checks passed.`);
