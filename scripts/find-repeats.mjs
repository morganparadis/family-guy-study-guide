// Prints pairs of trivia questions that may ask the same thing, or where one gives away the other.
// A person has to read the list: many pairs are fine. It is a helper, not one of the checks.
// node scripts/find-repeats.mjs [how many] [lowest score] [words to look for in either question]
import fs from 'node:fs';
import vm from 'node:vm';
const load = (f, v) => vm.runInNewContext(fs.readFileSync(new URL('../data/' + f, import.meta.url), 'utf8') + ';' + v);
const [most = 200, least = 0, find = ''] = process.argv.slice(2);
const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const SKIP = new Set('the a an and or of to in on at for with from by is was are were be been it its he she they him her his them their that this what which who whose when where how does did do has had have as after before into out up off about not but one two season episode peter lois brian stewie chris meg griffin griffins family'.split(' '));
const stem = w => w.length > 4 ? w.replace(/(ing|ies|ed|es|s)$/, '') : w;
const words = s => new Set(plain(s).split(' ').filter(w => w && !SKIP.has(w)).map(stem));
const titles = [...new Set(load('episodes.js', 'EPISODES').flat().filter(x => typeof x === 'string' && x.length > 3).map(plain))];
const known = new Set(titles);
const Q = [];
for (const f of ['facts', 'hard', 'quiz-episodes', 'quiz-cutaways', 'quiz-people', 'quiz-lore']) {
  fs.readFileSync(new URL(`../data/${f}.js`, import.meta.url), 'utf8').split('\n').forEach((l, i) => {
    const [ask, right, , , why = ''] = l.trim().split('|'); if (!why || l.startsWith('//')) return;
    const text = ask + ' ' + why;
    // every quoted name that is an episode title
    const eps = new Set([...text.matchAll(/"([^"]+?)[,.]?"/g)].map(m => plain(m[1])).filter(t => known.has(t)));
    let rest = plain(text); for (const e of eps) rest = rest.replaceAll(e, ' ');
    Q.push({ at: `${f}:${i + 1}`, ask, right, why, eps, ans: right.split('~').map(plain), a: words(right.split('~')[0]), q: words(ask), all: new Set([...words(rest), ...words(right.split('~')[0])]), text: ' ' + rest + ' ' });
  });
}
const df = new Map(); for (const x of Q) for (const w of x.all) df.set(w, (df.get(w) || 0) + 1);
const worth = w => Math.log(Q.length / (df.get(w) || 1));
const out = [];
for (let i = 0; i < Q.length; i++) for (let j = i + 1; j < Q.length; j++) {
  const x = Q[i], y = Q[j]; let sum = 0; const both = [];
  for (const w of x.all) if (y.all.has(w)) { sum += worth(w); if (worth(w) > 4) both.push(w); }
  if (!sum) continue;
  const mass = s => { let t = 0; for (const w of s) t += worth(w); return t; };
  x.mass ??= mass(x.all); y.mass ??= mass(y.all);
  const ep = [...x.eps].some(e => y.eps.has(e)), same = x.ans.some(a => y.ans.includes(a));
  const tells = (a, b) => a.ans.some(s => s.length > 3 && b.text.includes(' ' + s + ' '));
  const tell = !same && (tells(x, y) || tells(y, x));
  const score = 100 * sum / Math.sqrt(x.mass * y.mass) + (ep ? 14 : 0) + (same ? 22 : 0) + (tell && ep ? 25 : 0);
  if (score < least) continue;
  if (find && !plain(x.ask + x.right + x.why + y.ask + y.right + y.why).includes(plain(find))) continue;
  out.push({ score, x, y, why: [ep && 'same episode', same && 'same answer', tell && 'tells the answer', both.length && both.join(' ')].filter(Boolean).join(', ') });
}
out.sort((a, b) => b.score - a.score);
for (const { score, x, y, why } of out.slice(0, +most)) console.log(`${score.toFixed(0)} [${why}]\n  ${x.at} ${x.ask} = ${x.right.split('~')[0]} > ${x.why}\n  ${y.at} ${y.ask} = ${y.right.split('~')[0]} > ${y.why}`);
console.log(Math.min(out.length, +most), 'of', out.length, 'pairs shown,', Q.length, 'questions read');
