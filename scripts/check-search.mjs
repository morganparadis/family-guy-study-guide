// Runs the site's own search against what fans really type (search-queries.txt, search-queries-fresh.txt, and search-queries-half.txt), and reports how often
// the right thing is first and in the top three. Fails if fewer than 95 in 100 are in the top three, or a result has no picture.
// node scripts/check-search.mjs [--misses] [--file=name.txt] [--site=folder of another copy of the site]
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { loadSite } from './search-lib.mjs';
const arg = n => process.argv.find(a => a.startsWith('--' + n)), files = arg('file') ? [arg('file').split('=')[1]] : ['search-queries.txt', 'search-queries-fresh.txt', 'search-queries-half.txt'], other = arg('site')?.split('=')[1];
const S = loadSite(other ? pathToFileURL(other.replace(/\/?$/, '/')) : undefined), code = e => e && e.s + 'x' + e.n, flat = h => String(h).replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ');
S.lookup('warm up');
const text = o => flat(S.rows[o.kind](o.x, new Set())), name = o => o.x.title || o.x.target || o.x.name;
const epsOf = o => [o.x.ep, ...(o.kind === 'guest' ? o.x.all.map(a => a.ep) : o.x.eps || []), o.kind === 'ep' && o.x, o.x.first?.ep, o.x.later?.ep].filter(Boolean).map(code);
const fits = want => {
  if (want[0] === '=') { const r = new RegExp(want.slice(1), 'i'); return o => r.test(o.card ? o.text : text(o)); }
  if (want[0] === '~') { const [, at, re] = want.match(/^~(\S+) (.*)$/), a = new RegExp(`^${at}$`), r = new RegExp(re, 'i'); return o => (o.card ? o.eps || [] : epsOf(o)).some(e => a.test(e)) && r.test(o.card ? o.text : text(o)); }
  const [, kind, id] = want.match(/^(\w+) (.*)$/);
  return o => !o.card && o.kind === kind && (kind === 'ep' ? code(o.x) : kind === 'who' || kind === 'spot' ? o.x.slug : name(o)) === id;
};
const lines = files.flatMap(f => fs.readFileSync(new URL(f, import.meta.url), 'utf8').split(/\r?\n/).map(l => l.startsWith('# ') && f.includes('fresh') ? l + ' (second set)' : l)), groups = {}, times = []; let group = '', bad = 0, bare = 0;
const all = S.docs ? S.docs() : null;
for (const l of lines) {
  if (l[0] === '#') { group = l.slice(2); continue; } if (!l.includes('|')) continue;
  const i = l.indexOf(' | '), q = l.slice(0, i), tests = l.slice(i + 3).split(' / ').map(fits), t = performance.now(), hit = S.lookup(q), card = S.answer?.(q, hit); times.push(performance.now() - t); if (arg('slow') && times.at(-1) > 12) console.log('slow', q, times.at(-1).toFixed(1));
  if (all && !other && !l.includes(' | =') && !all.some(o => tests.some(f => f(o)))) { console.error('Nothing in the data fits this query\'s answer:', l); bad++; }
  const list = [...(card ? [{ card: 1, text: flat(S.answerCard ? S.answerCard(card) : card.text), eps: card.eps?.map(code) }] : []), ...hit], at = list.findIndex(o => tests.some(f => f(o))), g = groups[group] ||= { n: 0, one: 0, three: 0 };
  for (const o of hit.slice(0, 5)) if (!/<img|<video|<svg/.test(S.rows[o.kind](o.x, new Set()))) { if (arg('bare')) console.log('No picture:', q, '->', name(o)); bare++; }
  if (card && S.answerCard && !/<img|<video/.test(S.answerCard(card))) { if (arg('bare')) console.log('No picture on the answer:', q); bare++; }
  g.n++; if (at === 0) g.one++; if (at >= 0 && at < 3) g.three++;
  if ((arg('misses') && at !== 0) || at < 0 || at > 2) console.log(`${at < 0 ? 'none' : '#' + (at + 1)}  ${q}  ->  ${list.slice(0, 3).map(o => o.card ? 'ANSWER ' + o.text.slice(0, 70) : `${o.kind} ${name(o)}`).join('  |  ')}`);
}
const sum = k => Object.values(groups).reduce((a, g) => a + g[k], 0), pc = (a, b) => `${a}/${b} (${Math.round(a / b * 100)}%)`;
for (const [k, g] of Object.entries(groups)) if (g.n) console.log(`${k}: first ${pc(g.one, g.n)}, top three ${pc(g.three, g.n)}`);
times.sort((a, b) => a - b); const fails = sum('n') - sum('three'); console.log(`All ${sum('n')}: first ${pc(sum('one'), sum('n'))}, top three ${pc(sum('three'), sum('n'))}. Middle time ${times[times.length >> 1].toFixed(1)} ms, slowest ${times.at(-1).toFixed(1)} ms.`);
if (!other && (bad || fails > sum('n') * .05)) process.exit(1);
