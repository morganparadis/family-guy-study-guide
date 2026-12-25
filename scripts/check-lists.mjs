// Checks data/lists.js: real episodes, every field filled in, airing order, no duplicates, related pages that exist, and introductions that do not claim to be complete.
import fs from 'node:fs'; import vm from 'node:vm';
const read = f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const { EPISODES, GAGS_RAW, ARCS, CANON_RAW, readTopLists } = vm.runInNewContext(['data/episodes.js', 'data/gags.js', 'data/arcs.js', 'data/canon.js', 'data/lists.js', 'lists.js'].map(read).join('\n;') + ';({ EPISODES, GAGS_RAW, ARCS, CANON_RAW, readTopLists })');
let bad = 0; const fail = (...a) => { bad++; console.log('FAIL', ...a); }, eps = new Map();
EPISODES.forEach(([s, e, title, date], i) => { const k = s + 'x' + (eps.has(s + 'x' + e) ? e + 'b' : e); eps.set(k, { i, key: k, s, title, date }); });
const slug = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'\u2019]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const heads = raw => raw.trim().split(/\r?\n/).filter(l => l.startsWith('# ')).map(l => l.slice(2).split('|')[0]);
const lists = readTopLists(k => eps.get(k)), known = { list: new Set(lists.map(l => l.id)), gag: new Set(heads(GAGS_RAW).map(slug)), arc: new Set(ARCS.map(a => a.id)), canon: new Set(heads(CANON_RAW)), page: new Set(['songs']) };
if (lists.length < 25 || lists.length > 35) fail('there should be 25 to 35 lists, not', lists.length);
if (known.list.size !== lists.length) fail('two lists share an id');
if (new Set(lists.map(l => l.title)).size !== lists.length) fail('two lists share a title');
const words = (at, t) => { if (/[\u2013\u2014`]/.test(t)) fail('dash or backtick', at); if (t !== t.trim() || / {2}/.test(t)) fail('stray spaces', at); if (/\b(colour|favourite|centre|theatre|cancelled|towards|grey|organise|realise)\b/i.test(t)) fail('not US spelling', at); };
const told = new Map(); let rows = 0;
for (const l of lists) {
  if (!/^[a-z0-9-]+$/.test(l.id)) fail('bad id', l.id);
  if (l.fields !== 5) fail('needs 5 fields, has', l.fields, l.id);
  for (const k of ['title', 'intro', 'words']) if (!l[k]) fail('missing', k, l.id); else words(l.id, l[k]);
  if (l.intro.length < 50 || l.intro.length > 260 || !/[.!?]$/.test(l.intro)) fail('introduction', l.intro.length, l.id);
  if (/\b(complete list|full list|nothing is missing|the whole list)\b/i.test(l.intro)) fail('claims to be complete', l.id);
  if (l.rows.length < 8) fail('only', l.rows.length, 'rows', l.id);
  if (!l.also.length) fail('no related pages', l.id);
  for (const { kind, id } of l.also) if (!known[kind]?.has(id)) fail('no such page', kind, id, l.id); else if (kind === 'list' && id === l.id) fail('related to itself', id);
  if (new Set(l.also.map(a => a.kind + a.id)).size !== l.also.length) fail('the same related page twice', l.id);
  let last = -1; const seen = new Set();
  for (const r of l.rows) {
    const at = `${l.id}: ${r.key} ${r.name}`; rows++;
    if (r.fields !== 4) { fail('needs 4 fields, has', r.fields, at); continue; }
    if (!r.ep) { fail('no such episode', at); continue; }
    if (r.ep.i < last) fail('out of airing order', at); last = r.ep.i;
    if (!r.name || !r.text) { fail('missing words', at); continue; }
    words(at, r.name); words(at, r.text);
    if (r.name.length > 60) fail('long name', r.name.length, at);
    if (r.text.length < 25 || r.text.length > 190) fail('length of what happened', r.text.length, at);
    if (!/[.!?]"?$/.test(r.text)) fail('no end punctuation', at);
    const k = r.key + slug(r.name); if (seen.has(k)) fail('twice in one list', at); seen.add(k);
    if (told.has(r.text)) fail('same sentence as', told.get(r.text), at); told.set(r.text, at);
  }
}
// the words people type have to bring up the list itself, ahead of everything else
const { loadSite } = await import('./search-lib.mjs'), S = loadSite();
for (const [q, id] of Object.entries({ "peter's jobs": 'peter-jobs', 'peters jobs': 'peter-jobs', "stewie's inventions": 'stewie-inventions', "brian's girlfriends": 'brian-girlfriends', "meg's boyfriends": 'meg-boyfriends', "lois's jobs": 'lois-jobs', 'mayor west decrees': 'mayor-west', 'griffins get rich': 'got-rich' })) {
  const top = S.lookup(q)[0]; if (top?.kind !== 'top' || top.x.id !== id) fail('search:', q, 'brings up', top?.kind, top?.x.title || top?.x.name, 'and not', id);
}
console.log(`${lists.length} lists, ${rows} rows, ${bad} failures`);
process.exit(bad ? 1 : 0);
