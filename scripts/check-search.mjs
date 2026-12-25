// Runs the site's own search against what fans really type (scripts/search-queries.txt), and reports how often the right thing
// is first and how often it is in the top five. node scripts/check-search.mjs [--misses] [--file=name.txt]
import fs from 'node:fs';
import { loadSite } from './search-lib.mjs';
const arg = n => process.argv.find(a => a.startsWith('--' + n)), file = arg('file')?.split('=')[1] || 'search-queries.txt';
const S = loadSite(), code = e => e && e.s + 'x' + e.n, flat = h => String(h).replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ');
S.lookup('warm up');
const text = o => flat(S.rows[o.kind](o.x, new Set())), name = o => o.x.title || o.x.target || o.x.name;
const epsOf = o => [o.x.ep, ...(o.x.eps || []), o.kind === 'ep' && o.x, o.x.first?.ep, o.x.later?.ep].filter(Boolean).map(code);
const fits = want => {
  if (want[0] === '=') { const r = new RegExp(want.slice(1), 'i'); return o => r.test(o.card ? o.text : text(o)); }
  if (want[0] === '~') { const [, at, re] = want.match(/^~(\S+) (.*)$/), a = new RegExp(`^${at}$`), r = new RegExp(re, 'i'); return o => (o.card ? o.eps || [] : epsOf(o)).some(e => a.test(e)) && r.test(o.card ? o.text : text(o)); }
  const [, kind, id] = want.match(/^(\w+) (.*)$/);
  return o => !o.card && o.kind === kind && (kind === 'ep' ? code(o.x) : kind === 'who' || kind === 'spot' ? o.x.slug : name(o)) === id;
};
const lines = fs.readFileSync(new URL(file, import.meta.url), 'utf8').split(/\r?\n/), groups = {}, times = []; let group = '', bad = 0, bare = 0;
const all = S.docs ? S.docs() : null;
for (const l of lines) {
  if (l[0] === '#') { group = l.slice(2); continue; } if (!l.includes('|')) continue;
  const i = l.indexOf(' | '), q = l.slice(0, i), tests = l.slice(i + 3).split(' / ').map(fits), t = performance.now(), hit = S.lookup(q), card = S.answer?.(q, hit); times.push(performance.now() - t); if (arg('slow') && times.at(-1) > 12) console.log('slow', q, times.at(-1).toFixed(1));
  if (all && !l.includes(' | =') && !all.some(o => tests.some(f => f(o)))) { console.error('Nothing in the data fits this query\'s answer:', l); bad++; }
  const list = [...(card ? [{ card: 1, text: flat(S.answerCard ? S.answerCard(card) : card.text), eps: card.eps?.map(code) }] : []), ...hit], at = list.findIndex(o => tests.some(f => f(o))), g = groups[group] ||= { n: 0, one: 0, five: 0 };
  for (const o of hit.slice(0, 5)) if (!/<img|<video|<svg/.test(S.rows[o.kind](o.x, new Set()))) { console.error('No picture:', q, '->', name(o)); bare++; }
  if (card && S.answerCard && !/<img|<video/.test(S.answerCard(card))) { console.error('No picture on the answer:', q); bare++; }
  g.n++; if (at === 0) g.one++; if (at >= 0 && at < 5) g.five++;
  if (arg('misses') && at !== 0) console.log(`${at < 0 ? 'none' : '#' + (at + 1)}  ${q}  ->  ${list.slice(0, 3).map(o => o.card ? 'ANSWER ' + o.text.slice(0, 70) : `${o.kind} ${name(o)}`).join('  |  ')}`);
}
const sum = k => Object.values(groups).reduce((a, g) => a + g[k], 0), pc = (a, b) => `${a}/${b} (${Math.round(a / b * 100)}%)`;
for (const [k, g] of Object.entries(groups)) if (g.n) console.log(`${k}: first ${pc(g.one, g.n)}, top five ${pc(g.five, g.n)}`);
times.sort((a, b) => a - b); console.log(`All ${sum('n')}: first ${pc(sum('one'), sum('n'))}, top five ${pc(sum('five'), sum('n'))}. Middle time ${times[times.length >> 1].toFixed(1)} ms, slowest ${times.at(-1).toFixed(1)} ms.`);
if (bad || bare) process.exit(1);
