// Checks the character map data: who knows whom, and the episodes each character is in.
import fs from 'node:fs';
import vm from 'node:vm';
const load = (f, v) => vm.runInNewContext(fs.readFileSync(new URL('../data/' + f, import.meta.url), 'utf8') + ';' + v);
const rows = s => s.trim().split('\n');
const codes = new Set();
for (const [s, e] of load('episodes.js', 'EPISODES')) codes.add(codes.has(`${s}x${e}`) ? `${s}x${e}b` : `${s}x${e}`);
const slugs = rows(load('characters.js', 'CHARACTERS_RAW')).filter(l => l[0] === '#').map(l => l.slice(2).split('|')[0]);
const KINDS = ['family', 'love', 'friends', 'work', 'enemies', 'knows'];
let bad = 0; const fail = (...a) => { bad++; console.log('FAIL', ...a); };

const pairs = new Set(), tied = new Set(), kinds = {}, ties = rows(load('ties.js', 'TIES_RAW'));
for (const line of ties) {
  const p = line.split('|'), [a, b, kind, how, ep] = p;
  if (p.length !== 5) { fail('columns', line); continue; }
  for (const s of [a, b]) slugs.includes(s) ? tied.add(s) : fail('unknown character', s, line);
  if (!KINDS.includes(kind)) fail('kind', line);
  if (!how || how.split(/\s+/).length >= 25) fail('explanation missing or 25 words and up', line);
  if (ep && !codes.has(ep)) fail('episode', line);
  if (a === b) fail('tied to self', line);
  const key = [a, b].sort().join('|'); if (pairs.has(key)) fail('duplicate pair', line); pairs.add(key);
  kinds[kind] = (kinds[kind] || 0) + 1;
}

const listed = new Set(), none = [], every = []; let links = 0;
for (const line of rows(load('ties.js', 'SEEN_RAW'))) {
  const p = line.split('|'), [slug, list] = p;
  if (p.length !== 2) { fail('columns', line); continue; }
  if (!slugs.includes(slug)) fail('unknown character', slug);
  if (listed.has(slug)) fail('character listed twice', slug); listed.add(slug);
  if (list === '*') { every.push(slug); continue; }
  const l = list ? list.split(',') : []; links += l.length;
  if (!l.length) none.push(slug);
  if (new Set(l).size !== l.length) fail('repeated episode', slug);
  for (const c of l) if (!codes.has(c)) fail('episode', slug, c);
}
console.log('No connection:', slugs.filter(s => !tied.has(s)).join(', ') || 'nobody');
console.log('No episodes:', [...none, ...slugs.filter(s => !listed.has(s))].join(', ') || 'nobody');
console.log('Nearly every episode:', every.join(', '));
console.log(ties.length, 'connections', JSON.stringify(kinds) + ',', links, 'appearances,', bad, 'failures');
process.exit(bad ? 1 : 0);
