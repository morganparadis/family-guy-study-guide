// Prints trivia questions that may be weak, worst first. A person has to read the list: many are fine. It is a helper, not one of the checks.
// node scripts/find-weak.mjs [kind, or all] [how many of each]
// It always stops with an error if a line does not have seven parts, three wrong answers, and three notes in the same order.
import fs from 'node:fs';
const [kind = 'all', most = 40] = process.argv.slice(2);
const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const SKIP = new Set('the a an and or of to in on at for with from by is was are were be been it its he she they him her his them their that this what which who whose when where how why does did do has had have as after before into out up off about not but one two my your some peter lois brian stewie chris meg griffin'.split(' '));
const stem = w => w.length > 4 ? w.replace(/(ing|ies|ed|es|s)$/, '') : w;
const words = s => new Set(plain(s).split(' ').filter(w => w && !SKIP.has(w)).map(stem));
const Q = [], broken = [];
for (const f of ['facts', 'hard', 'quiz-episodes', 'quiz-cutaways', 'quiz-people', 'quiz-lore']) fs.readFileSync(new URL(`../data/${f}.js`, import.meta.url), 'utf8').split(/\r?\n/).forEach((l, i) => {
  if (!l.trim() || l.startsWith('//') || l.startsWith('const ') || l.startsWith('`')) return;
  const p = l.split('|'), at = `${f}:${i + 1}`, [ask, right = '', wrongs = '', level, why = '', notes = ''] = p;
  const wrong = wrongs.split(';').map(x => x.trim()), note = notes.split(';;').map(x => x.trim());
  if (p.length < 6 || p.length > 7 || wrong.length !== 3 || note.length !== 3 || [ask, right, why, ...wrong, ...note].some(x => !x.trim())) broken.push(at);
  const [ans, ...also] = right.split('~');
  Q.push({ at, ask, ans, also, wrong, level: +level, why, note });
});
const out = {}, add = (k, x, score, why = '') => (out[k] ||= []).push([score, x, why]);
const df = new Map(); for (const x of Q) for (const w of words(x.ask + ' ' + x.ans)) df.set(w, (df.get(w) || 0) + 1);
const seen = new Map();
for (const x of Q) {
  const len = x.wrong.map(w => w.length), max = Math.max(...len), min = Math.min(...len), n = x.ans.length;
  if (n > max * 1.45 && n - max > 7) add('long', x, n / max);
  if (n * 1.9 < min && min - n > 7) add('short', x, min / n);
  // a mark or shape only the right answer has
  for (const [name, re] of [['number', /\d/], ['comma', /,/], ['quote', /"/], ['capital', /\s[A-Z]/], ['and', /\band\b/]]) { const has = re.test(x.ans), others = x.wrong.filter(w => re.test(w)).length; if (has ? !others : others === 3) add('shape', x, name === 'capital' ? 1 : name === 'and' ? 1.5 : 2, name); }
  const q = words(x.ask), inWrong = words(x.wrong.join(' ')), told = [...words(x.ans)].filter(w => q.has(w) && !inWrong.has(w));
  if (told.length) add('told', x, told.reduce((t, w) => t + 1 / df.get(w), 0) + told.length, told.join(' '));
  const right = [x.ans, ...x.also].map(plain), w = x.wrong.map(plain);
  for (const y of w) if (right.includes(y) || words(y).size && [...words(y)].sort().join() === [...words(x.ans)].sort().join()) add('wrong is right', x, 9, y);
  for (const y of w) for (const r of right) if (y !== r && r.length > 3 && y.length > 3 && (` ${y} `.includes(` ${r} `) || ` ${r} `.includes(` ${y} `))) add('wrong holds right', x, 5, y);
  for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) { const a = words(w[i]), b = words(w[j]), both = [...a].filter(z => b.has(z)); if (w[i] === w[j] || both.length && both.length === Math.min(a.size, b.size)) add('same wrongs', x, w[i] === w[j] ? 9 : both.length, both.join(' ')); }
  if (/^(which|what|in which|in what) episode\b/i.test(x.ask)) add('episode', x, 1);
  if (x.level <= 2) add('level 2', x, 1);
  const k = plain(x.ask); if (seen.has(k)) add('same ask', x, 9, seen.get(k).at); seen.set(k, x);
}
for (const k of Object.keys(out)) {
  if (kind === 'all' ? k === 'level 2' : kind !== k) { if (kind === 'all') console.log(`== ${k}: ${out[k].length}`); continue; }
  console.log(`\n== ${k}: ${out[k].length}`);
  for (const [s, x, why] of out[k].sort((a, b) => b[0] - a[0]).slice(0, +most)) console.log(`${x.at} L${x.level} ${why && `[${why}] `}${x.ask} = ${x.ans} / ${x.wrong.join('; ')}`);
}
const lens = Q.filter(x => x.ans.length > Math.max(...x.wrong.map(w => w.length))).length;
console.log(`\n${Q.length} questions, right answer is the longest in ${Math.round(100 * lens / Q.length)}% (25% would be chance)`);
if (broken.length) { console.log('BROKEN', broken.join(' ')); process.exit(1); }
