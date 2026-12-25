// Checks every episode's story, beat by beat: node scripts/check-stories.mjs   (add --game to list the episodes the ordering game cannot use)
// Episodes without a story are listed, but they are not failures.
import fs from 'node:fs';
import vm from 'node:vm';
const read = f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const EPISODES = vm.runInNewContext(read('data/episodes.js') + ';EPISODES'), order = [], seen = new Set();
for (const [s, e] of EPISODES) { const c = s + '|' + e, k = seen.has(c) ? c + 'b' : c; seen.add(k); order.push(k); }
let bad = 0; const fail = (...a) => { bad++; console.log('FAIL', ...a); }, KINDS = ['open', 'A', 'B', 'C', 'end'], by = new Map(), said = new Map(); let beats = 0;
const start = s => s.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();
for (const n of [1, 2, 3, 4]) {
  const file = 'data/stories-' + n + '.js', src = read(file), body = src.match(/String\.raw`([^]*)`;?\s*$/)?.[1]; if (body == null) { fail(file, 'is not written the usual way'); continue; }
  if (/`|\$\{/.test(body)) { fail(file, 'has a backtick or a dollar brace in its text'); continue; }
  const raw = vm.runInNewContext(src + ';STORIES_' + n + '_RAW'), here = new Set(); let last = '';
  for (const l of raw.split(/\r?\n/)) {
    if (!l.trim()) continue; const p = l.trim().split('|'), k = p[0] + '|' + p[1], [, , kind, text] = p;
    if (p.length !== 4) { fail('wrong number of pipes', l.slice(0, 80)); continue; }
    if (!seen.has(k)) { fail('no such episode', l.slice(0, 80)); continue; }
    if (!KINDS.includes(kind)) fail('kind', k, kind);
    if (!text.trim()) { fail('no words', k); continue; }
    if (/\u2014/.test(text)) fail('long dash', k, text.slice(0, 60));
    if (k !== last && (here.has(k) || by.has(k))) fail('episode is in two places', k); here.add(k); last = k;
    for (const s of text.split(/(?<=[.!?]["']?)\s+(?=[A-Z"])/).map(start)) if (s.split(' ').length > 3) { if (said.has(s)) fail('repeated sentence', k, 'and', said.get(s), s.slice(0, 60)); said.set(s, k); }
    by.has(k) ? by.get(k).push(kind) : by.set(k, [kind]); beats++;
  }
}
for (const [k, l] of by) {
  if (l.length < 5 || l.length > 9) fail('needs 5 to 9 beats', k, l.length);
  if (l.lastIndexOf('open') > 0) fail('"open" is not first, or is there twice', k);
  if (l.includes('end') && l.indexOf('end') !== l.length - 1) fail('"end" is not last, or is there twice', k);
}
const none = order.filter(k => !by.has(k)), fits = l => ['A', 'B', 'C'].some(k => l.filter(x => x === k || x === 'open' || x === 'end').length > 4), short = [...by].filter(([, l]) => !fits(l)).map(q => q[0]);
if (none.length) console.log('No story yet (' + none.length + '): ' + none.map(k => k.replace('|', 'x')).join(' '));
if (process.argv.includes('--game')) console.log('Too short for the game: ' + short.join(' '));
console.log(`${beats} beats in ${by.size} of ${order.length} episodes, ${by.size - short.length} of them long enough for the game, ${bad} failures`);
process.exit(bad ? 1 : 0);
