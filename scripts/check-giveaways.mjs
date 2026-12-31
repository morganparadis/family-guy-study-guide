// Fails when a question gives itself away or a quiz repeats itself. It reads every written question, then has the real site build hundreds of
// quizzes, at every level, and reads those too. Run: node scripts/check-giveaways.mjs
import { openTab } from './page-lib.mjs';
const root = new URL('../', import.meta.url), change = (f, s) => f === 'app.js' ? s.replace(/\}\s*$/, ';globalThis.T = { store, facts, cards: () => makeCards(), build, remember, epQuiz, eps, says, PLAY, getHand, all: () => need("trivia") };\n}') : s;
let bad = 0; const fail = (what, ...x) => { if (++bad < 25) console.log('FAIL', what, ...x); };
const tab = await openTab({ root, hash: '#trivia', change, onError: e => fail('error', e?.stack || e), hide: f => /analytics/.test(f) }); await tab.settle(900); const T = tab.box.T; await T.all(); await tab.settle(200);

const PLAIN = new Set('the and his her their its for with from she was were are has have had him them they that this into not one two all does did who what which where when why how out off can too your you'.split(' '));
const words = s => (s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’]s\b/g, '').match(/[a-z0-9]+/g) || []).filter(w => w.length > 2 && !PLAIN.has(w)).map(w => w.length > 4 ? w.replace(/(ing|ed|es|s)$/, '') : w);
// every word of the right answer is in the question, and at least one of them is in no wrong answer
const tells = (q, a, wrong) => { const at = new Set(words(q)), mine = words(a); return mine.length && mine.every(w => at.has(w)) && mine.some(w => !wrong.some(x => words(x).includes(w))); };
// read by a person and kept: the word in the question is what makes the answer a surprise
const FINE = new Set(['Brian and Stewie chase the FBI reward for Mort in "The Unkindest Cut." Who ends up with the money?', 'Nicole visits Ernie in the hospital with her new partner. Whom else does she bring?', 'Peter plans to look brave by saving Lois at sea in "Baby, It\'s Cold Inside." What happens?']);
for (const x of T.facts) if (!FINE.has(x.q) && tells(x.q, x.a, x.wrong)) fail('the answer is in the question:', x.q, '|', x.a);
for (const c of T.cards().values()) if (c.id[0] !== 'f' && T.says(c.q, c.id[0] === 'r' ? c.a : c.a.split(',')[0])) fail('the answer is on the front of a flashcard:', c.q, '|', c.a);

let quizzes = 0, asked = 0; const look = (q, at) => { asked++; const l = q.opts || []; if (!FINE.has(q.q) && tells(q.q, q.a, (l.length ? l : q.wrong || []).filter(o => o !== q.a))) fail(`${at}: the answer is in the question:`, q.q, '|', q.a); if (l.length && new Set(l).size !== 4) fail(`${at}: not four choices:`, q.q); if (/^Who does .* play/.test(q.q)) fail(`${at}: a voice cast question`, q.q); };
for (const level of ['2', '3', '4', '5']) for (const answers of level === '5' ? ['mix'] : ['mix', 'pick', 'type']) for (const range of ['', '1-5', '6-10', '11-24']) {
  Object.assign(T.store, { level, answers, range, len: '20', only: '', asked: {}, askedN: 0 }); const seen = new Set();
  for (let i = 0; i < 5; i++) { const qs = T.remember(T.build()); quizzes++; if (qs.length !== 20) fail(`level ${level}, ${answers}, seasons ${range || 'all'}: ${qs.length} questions, not 20`); for (const q of qs) { look(q, `level ${level}`); if (seen.has(q.q)) fail(`level ${level}, ${answers}, seasons ${range || 'all'}: came twice in ${i + 1} quizzes:`, q.q); seen.add(q.q); } } }
// somebody who plays all day, and answers questions in other games too: 40 quizzes of ten with nothing twice, even what was missed
for (const level of ['2', '3', '4', '5']) { Object.assign(T.store, { level, answers: 'mix', range: '', len: '10', only: '', asked: {}, askedN: 0 }); const seen = new Set();
  for (const x of T.facts.filter(x => x.level < 4).slice(0, 60)) { T.PLAY.mark(x.q, false); seen.add(x.q); }
  for (let i = 0; i < 40; i++) for (const q of T.remember(T.build())) { if (seen.has(q.q)) fail(`level ${level}: a repeat in quiz ${i + 1}:`, q.q); seen.add(q.q); T.PLAY.mark(q.q, i % 2 > 0); } quizzes += 40; }
for (const ep of T.eps) { if (ep.cuts.length + ep.refs.length > 4) { quizzes++; for (const q of T.epQuiz(ep)) look(q, ep.code); } }
console.log(`${T.facts.length} questions and ${T.cards().size} flashcards read, ${quizzes} quizzes built (${asked} questions looked at), ${bad} problems`); process.exit(bad ? 1 : 0);
