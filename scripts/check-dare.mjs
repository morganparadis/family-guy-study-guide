// Checks "Dare a friend" (dare.js) from both sides in a stand-in browser: finishes real quizzes, copies the link, opens it as somebody else, and
// compares the questions. Then damaged links, questions that are gone, names full of HTML, who wins, and points. Run: node scripts/check-dare.mjs
import { readFileSync } from 'node:fs';
import { openTab } from './page-lib.mjs';
const root = new URL('../', import.meta.url), started = performance.now(), KEY = 'fg-study-v1';
let bad = 0, n = 0; const ok = (what, v) => { n++; if (!v) { bad++; console.log('FAIL', what); } }, eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const REST = /if \(\/\^trivia\\b\/\.test\(page\)\) \{ await fgLate\('trivia'\);/; // where the questions a dare does not ask for start to come. In a tab that keeps "hold," they never do
const change = (f, s) => f === 'dare.js' ? s + '\n;Object.assign(globalThis, { packDare, unpackDare, dareWho, dareName, dareDeck, DARE_ORDERS });'
  : f === 'app.js' ? s.replace(/\}\s*$/, ';globalThis.T = { store, facts, dares, build, LEVELS, parts: () => ({ facts, factQ, typed, openEnded, keyOf }), files: () => QUIZ_IN.filter(Boolean).length, all: () => !!done.quiz };\n}').replace(REST, m => "if (localStorage.getItem('hold')) await new Promise(() => {});" + m) : f === 'data/pieces/dare-where.js' ? s + '\n;globalThis.WHERE = DARE_WHERE;' : f === 'scores.js' ? s.replace(/https:\/\/\w+\.supabase\.co/, 'https://x.invalid') : s;
const somebody = async (kept = {}) => {
  const tab = await openTab({ root, hash: '#trivia', kept, change, onError: e => ok('no errors: ' + (e?.stack || e), false), hide: f => /analytics/.test(f) }); await tab.settle(600);
  const $ = id => tab.doc.getElementById(id), T = tab.box.T; let copied = ''; tab.box.navigator.clipboard.writeText = async t => { copied = t; };
  const me = { tab, $, T, html: () => $('trivia').innerHTML, press: async id => { const b = $(id); if (!b) { ok('there is a button: ' + id, false); return; } tab.fire(b, 'click'); await tab.settle(50); },
    quiz: () => T.store.quiz, points: () => T.store.play.all,
    // plays to the end, getting the first k right
    async play(k) { for (let i = 0; T.store.quiz.i < T.store.quiz.qs.length && i < 50; i++) { const q = T.store.quiz.qs[T.store.quiz.i]; if (q.typed) { if (i < k) { $('t-guess').value = q.a; tab.fire($('type'), 'submit'); } else tab.fire($('skip'), 'click'); } else { const at = i < k ? q.opts.indexOf(q.a) : q.opts.findIndex(o => o !== q.a); tab.fire(tab.doc.querySelectorAll('#trivia .ans button')[at], 'click'); } tab.fire($('next'), 'click'); } await tab.settle(50); },
    async link(name) { await me.press('dare'); $('dare-name').value = name; tab.fire($('dare-form'), 'submit'); await tab.settle(20); return copied.match(/https:\S+$/)?.[0] || ''; },
    async open(url) { tab.go(url.split('#')[1]); await tab.settle(60); } };
  return me;
};
const shape = q => ({ q: q.q, a: q.a, opts: q.typed ? 0 : q.opts, typed: !!q.typed, swap: !!q.swap, img: q.img, extra: q.extra });

const ann = await somebody(), bob = await somebody(), { packDare: pack, unpackDare: unpack, dareWho, dareName } = ann.tab.box; let longest = 0, usual = 0;
// ---- both sides, at every level and with every kind of answer ----
for (const level of ['2', '3', '4', '5']) for (const answers of level === '5' ? ['mix'] : ['mix', 'pick', 'type']) for (const [len, range] of answers === 'mix' ? [['10', ''], ['40', '6-10']] : [['10', '']]) {
  const at = `level ${level}, ${answers}, ${len}`; Object.assign(ann.T.store, { level, answers, len, range, only: '', quiz: null }); ann.tab.go('explore'); await ann.tab.settle(20); ann.tab.go('trivia'); await ann.tab.settle(20); await ann.press('start');
  const asked = ann.quiz().qs.map(shape); await ann.play(6); const url = await ann.link('Ann'); if (len === '10') usual = Math.max(usual, url.length); longest = Math.max(longest, url.length);
  await bob.open(url); const seen = bob.html(); ok(at + ': says who and what to beat', /Ann/.test(seen) && seen.includes(`Beat 6 out of ${asked.length}`)); ok(at + ': one Start button', bob.tab.doc.querySelectorAll('#trivia button').length === 1);
  ok(at + ': nothing is given away', !asked.some(q => seen.includes(q.q) || bob.$('trivia').textContent.includes(q.q))); await bob.press('dare-go');
  ok(at + ': the same questions, order, and choices', eq(bob.quiz().qs.map(shape), asked)); ok(at + ': nobody is told of changes', !bob.quiz().dare.swaps);
  const board = JSON.stringify([bob.T.store.board, bob.T.store.best]), was = bob.points(); await bob.play(7); ok(at + ': the winner is right', /You win!/.test(bob.html())); ok(at + ': off the leaderboard', board === JSON.stringify([bob.T.store.board, bob.T.store.best]) && !bob.$('post'));
  const won = bob.points() - was; ok(`${at}: points once per question (${won})`, won > 0 && won <= 7); const back = await bob.link('Bob');
  const again = bob.points(); await bob.open(url); await bob.press('dare-go'); await bob.play(9); ok(at + ': the same link pays nothing twice', bob.points() === again);
  const mine = ann.points(); await ann.open(back); ok(at + ': sent back with the new score', /Bob/.test(ann.html()) && /Beat 7 out of/.test(ann.html())); await ann.press('dare-go'); await ann.play(3); ok(at + ': the loser is told', /<bdi>Bob<\/bdi> wins/.test(ann.html())); ok(at + ': your own dare pays you nothing', ann.points() === mine);
}
ok(`a usual link fits in a text (${usual})`, usual < 220); ok(`the longest is still a link (${longest})`, longest < 900);

// ---- damaged and made-up links ----
const url = await ann.link('Ann'), code = url.split('/').pop(), d = unpack(code); ok('a link reads back', d && pack(d) === code);
for (let i = 0; i < code.length; i++) if (unpack(code.slice(0, i)) || unpack(code.slice(0, i) + (code[i] === 'A' ? 'B' : 'A') + code.slice(i + 1))) ok('damage at ' + i + ' is noticed', false);
for (const x of ['', '1', 'no-such-thing', '%3Cimg%20src=x%3E', code.toLowerCase(), 'A'.repeat(5000), null]) ok('refused: ' + String(x).slice(0, 20), unpack(x) === null);
ok('a period on the end does not matter', eq(unpack(code + '.'), d) && eq(unpack(code + ')'), d) && eq(unpack(code + '&x=1'), d));
for (const [what, x] of [['more right than asked', { right: d.qs.length + 1 }], ['no questions', { qs: [], right: 0 }], ['the same question twice', { qs: [d.qs[0], d.qs[0]], right: 0 }], ['too many questions', { qs: Array.from({ length: 41 }, (_, i) => ({ id: 'AAA' + String(i).padStart(2, '0'), form: 0, wrong: [] })) }]]) ok('refused: ' + what, unpack(pack({ ...d, ...x })) === null);
await bob.open('#trivia/' + code.slice(0, 30)); ok('a damaged link says so', /scrambled/.test(bob.html()) && !bob.$('dare-go'));

// ---- a name somebody made nasty ----
for (const name of ['<img src=x onerror=a>', '"><b id=pwn>hi</b>', '&lt;b&gt;']) { await bob.open('#trivia/' + pack({ ...d, name })); await bob.press('dare-go'); await bob.play(0); ok('a name is only ever text: ' + name, !bob.$('pwn') && !bob.tab.doc.querySelector('#trivia .dn img') && !bob.tab.doc.querySelector('#trivia .duel img') && bob.$('trivia').textContent.includes(dareName(name))); }
ok('names are cut to 20, on one line, with no direction tricks', dareName('x'.repeat(50)).length === 20 && dareName(' a\n\u202eb\u0000 ') === 'a b' && [...dareName('\u{1F600}'.repeat(30))].length === 20 && unpack(pack({ ...d, name: '\u{1F600}'.repeat(30) })).name === '\u{1F600}'.repeat(20));

// ---- questions that are gone, and ones whose choices changed ----
const gone = { ...d, qs: d.qs.map((q, i) => i === 1 || i === 4 ? { ...q, id: 'zzzz' + i } : q) }; await bob.open('#trivia/' + pack(gone)); ok('missing questions are owned up to', /2 questions have been changed or taken out/.test(bob.html())); await bob.press('dare-go');
{ const qs = bob.quiz().qs, first = qs.map(shape); ok('stand-ins fill the gaps and the rest stay put', qs.length === d.qs.length && new Set(qs.map(q => q.q)).size === qs.length); await bob.open('#trivia/' + pack(gone)); await bob.press('dare-go'); ok('everybody gets the same stand-ins', eq(bob.quiz().qs.map(shape), first)); await bob.play(5); ok('and the end says it too', /2 questions have been changed/.test(bob.html())); await bob.open(await bob.link('')); ok('sent back, it has nothing missing, and no name is fine', /A friend dares you/.test(bob.html()) && !/taken out/.test(bob.html())); }
{ const x = ann.T.facts.find(x => x.wrong.length === 3), p = ann.T.parts(), make = f => ann.tab.box.dareDeck({ ...p, facts: [f], made: [] }), q = make(x).note(p.factQ(x)); ok('a question is found by its words', make(x).find(q)?.q === x.q); ok('a new answer or choice makes it a different question', !make({ ...x, a: 'x' }).find(q) && !make({ ...x, wrong: ['x', ...x.wrong.slice(1)] }).find(q)); }
{ const p = ann.T.dares(), ids = new Map(); for (const x of ann.T.facts) ids.set([x.q, x.a, ...x.wrong].join('|'), 1); const deck = ann.tab.box.dareDeck({ ...ann.T.parts(), made: [] }); ok(`no two questions share a code (${deck.own.size} of ${ids.size})`, p && deck.own.size === ids.size); }

// ---- a link opened on a new page gets only the files its questions are in ----
{ await ann.tab.box.fgLate('dare-where'); await ann.tab.settle(50); const W = ann.tab.box.WHERE, deck = ann.tab.box.dareDeck({ ...ann.T.parts(), made: [] }), ids = [...deck.own.keys()]; ok('data/pieces/dare-where.js knows every question, in order', W.length === ids.length * 3 && ids.every((id, i) => id.slice(2) === W.slice(i * 3, i * 3 + 3)));
  ok('app.js still has the line this holds back', REST.test(readFileSync(new URL('app.js', root), 'utf8')));
  const parts = ann.T.parts(), four = parts.facts.filter(x => x.wrong.length === 3), pick = [0, 12, 25].map(i => four.find(x => x === parts.facts[i + 1200]) || four[i]), part = { ...d, name: 'Ann', right: 1, qs: pick.map(x => deck.note(parts.factQ(x))) };
  for (const [what, link, few] of [['three questions', part, true], ['one of them gone', { ...part, qs: part.qs.map((q, i) => i ? q : { ...q, id: 'zzzz1' }) }, false]]) {
    await ann.open('#trivia/' + pack(link)); await ann.press('dare-go'); const want = ann.quiz().qs.map(shape), cold = await openTab({ root, hash: '#trivia/' + pack(link), kept: { hold: '1' }, change, onError: e => ok('no errors: ' + (e?.stack || e), false), hide: f => /analytics/.test(f) }); await cold.settle(600);
    cold.fire(cold.doc.getElementById('dare-go'), 'click'); await cold.settle(600); const T = cold.box.T; ok(what + ': a new page asks the same', eq(T.store.quiz?.qs.map(shape), want)); ok(`${what}: ${few ? 'only their files' : 'all of the files'} (${T.files()})`, few ? T.files() <= 5 && !T.all() : T.all()); } }

// ---- who wins ----
for (const [a, b, who] of [[[8, 50], [7, 5], 1], [[7, 5], [8, 50], -1], [[8, 50], [8, 60], 1], [[8, 60], [8, 50], -1], [[8, 50], [8, 50], 0], [[8, 0], [8, 50], 0]]) ok(`${a} against ${b}`, dareWho({ right: a[0], secs: a[1] }, { right: b[0], secs: b[1] }) === who);
console.log(`${bad ? `${bad} of ${n} failed` : `dares: ${n} checks passed`}. A usual link is up to ${usual} characters, the longest ${longest}. ${((performance.now() - started) / 1000).toFixed(1)} seconds`); process.exit(bad ? 1 : 0);
