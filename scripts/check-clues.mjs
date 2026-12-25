// Checks data/clues.js: five clues to a set, no answer given away, and every clue and statement tied to an episode the site's files list for it.
import fs from 'node:fs';
import vm from 'node:vm';
const root = new URL('../', import.meta.url), load = (f, v) => vm.runInNewContext(fs.readFileSync(new URL('data/' + f, root), 'utf8') + ';' + v);
const rows = s => s.trim().split(/\r?\n/), blocks = s => s.trim().split(/\r?\n(?=# )/).map(rows);
const [CLUES, TRUTHS, LIES] = load('clues.js', '[CLUES_RAW, TRUTHS_RAW, LIES_RAW]');
let bad = 0; const fail = (...a) => { bad++; console.log('FAIL', ...a); };
const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'\u2019]/g, '');

const titles = new Map(); for (const [s, e, t] of load('episodes.js', 'EPISODES')) if (!titles.has(`${s}x${e}`)) titles.set(`${s}x${e}`, t);
// who: the episodes listed in the character's file and in the running gags of the same name; '' when a line of the file names no episode
const who = new Map(); for (const b of blocks(load('characters.js', 'CHARACTERS_RAW'))) {
  const [slug, name, full, , , first] = b[0].slice(2).split('|'), at = new Set([first]);
  for (const l of b.slice(1)) if (l.startsWith('- ')) for (const c of (l.split('|')[1] || '').split(',')) at.add(c.trim());
  who.set(slug, { name, full, at });
}
for (const l of rows(load('ties.js', 'TIES_RAW'))) { const [a, b, , , ep] = l.split('|'); for (const s of [a, b]) if (ep) who.get(s)?.at.add(ep); }
// and the episodes where a summary or somebody else's file mentions them
const told = [...rows(load('summaries.js', 'SUMMARIES_RAW')).map((l, i) => [plain(l), load('episodes.js', 'EPISODES')[i].slice(0, 2).join('x')]), ...rows(load('characters.js', 'CHARACTERS_RAW')).filter(l => l.startsWith('- ')).flatMap(l => l.split('|')[1].split(',').map(c => [plain(l), c.trim()]))];
for (const p of who.values()) { const n = plain(p.name).replace(/^(dr\.|mr\.|mrs\.|miss|aunt) /, ''), short = / jr\./.test(n) ? n : n.split(' ')[0]; for (const [t, ep] of told) if (ep && new RegExp(`\\b${short.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}s?(?![a-z])`).test(t)) p.at.add(ep); }
const gags = new Map(blocks(load('gags.js', 'GAGS_RAW')).map(b => [b[0].slice(2).split('|')[0], new Set(b.slice(1).map(l => l.split('|')[0]))]));
const places = new Set(load('places.js', 'PLACES').map(p => p.slug));
const known = (kind, id) => kind === 'who' ? who.has(id) : kind === 'town' ? places.has(id) : kind === 'gag' ? gags.has(id) : kind === 'ep' && titles.has(id);

const ids = new Set(), said = new Set(), sets = blocks(CLUES), kinds = {};
for (const [head, ...clues] of sets) {
  const [kind, id, answer, also = ''] = head.slice(2).split('|'), at = `${kind} ${id}`;
  if (!known(kind, id)) { fail('nothing here has that id', at); continue; }
  if (ids.has(at)) fail('listed twice', at); ids.add(at); kinds[kind] = (kinds[kind] || 0) + 1;
  if (clues.length !== 5) fail('needs five clues', at, clues.length);
  if (kind === 'ep' && answer !== titles.get(id)) fail('title does not match', at, answer, titles.get(id));
  if (kind === 'gag' && !fs.existsSync(new URL(`gags/${plain(id).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}/index.html`, root))) fail('no page for the gag', id);
  // no clue may hold the answer. A shared last name (Griffin) is fine, and so are the plain words in a title
  const names = [answer, ...also.split(';')].map(plain).filter(Boolean), first = kind === 'who' ? plain(answer.replace(/^(The|Dr\.|Mr\.|Mrs\.|Miss|Aunt|Mayor|Principal) /, '')).split(' ')[0] : '';
  for (const c of clues) {
    const [text, ep, extra] = c.split('|'), p = plain(text), whole = w => new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(p);
    if (extra !== undefined || !/[.!?]"?$/.test(text) || text.length > 110) fail('clue format', at, c);
    if (names.some(n => n.length > 2 && whole(n)) || (first.length > 2 && whole(first))) console.log('LOOK  gives it away?', at, '-', text);
    if (said.has(p)) fail('same clue twice', at, text); said.add(p);
    if (kind === 'ep') { if (ep !== undefined) fail('an episode clue needs no episode', at, c); continue; }
    if (ep === undefined) { fail('no source', at, c); continue; }
    if (ep && !titles.has(ep)) fail('no such episode', at, c);
    if (kind === 'who' && !who.get(id).at.has(ep)) fail('not in the character file', at, c);
    if (kind === 'gag' && !gags.get(id).has(ep)) fail('not listed under the gag', at, c);
  }
}

const truths = new Map(); let count = 0;
for (const [head, ...list] of blocks(TRUTHS)) {
  const [kind, id] = head.slice(2).split('|'); if (!known(kind, id)) fail('nothing here has that id', id); if (truths.has(id)) fail('listed twice', id);
  if (list.length !== 3) fail('needs three statements', id); truths.set(id, { kind, list }); count += list.length;
  for (const l of list) { const [text, ep] = l.split('|'); if (!text.endsWith('.')) fail('statement format', id, l); if (kind === 'who' && !who.get(id).at.has(ep)) fail('not in the character file', id, l); }
}
const sent = new Set();
for (const l of rows(LIES)) {
  const m = l.match(/^(\S+) ([1-3]) ([1-3]) \| (\S+) ([1-3])$/); if (!m) { fail('set format', l); continue; }
  const [, id, a, b, from, n] = m, t = truths.get(id), o = truths.get(from);
  if (!t || !o) { fail('no statements for', l); continue; }
  if (id === from || t.kind !== o.kind) fail('the lie has to belong to somebody else of the same kind', l);
  if (a === b) fail('same statement twice', l); if (sent.has(l)) fail('set listed twice', l); sent.add(l);
  if (t.list.some(x => plain(x.split('|')[0]) === plain(o.list[n - 1].split('|')[0]))) fail('the lie is true', l);
}
if (sets.length < 120) fail('fewer than 120 clue sets'); if (sent.size < 150) fail('fewer than 150 lies');
console.log(`${sets.length} clue sets (${Object.entries(kinds).map(([k, n]) => `${k} ${n}`).join(', ')}), ${count} statements, ${sent.size} lie sets, ${bad} problems`);
process.exitCode = bad ? 1 : 0;
