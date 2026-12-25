// Checks data/guests.js: columns, episodes, repeats, and that nobody is listed as both a guest and an imitation in one episode.
import fs from 'node:fs';
import vm from 'node:vm';
const load = (f, v) => vm.runInNewContext(fs.readFileSync(new URL('../data/' + f, import.meta.url), 'utf8') + ';' + v);
const rows = s => s.trim().split(/\r?\n/), norm = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
const codes = new Map(); for (const [s, e, title] of load('episodes.js', 'EPISODES')) codes.set(codes.has(`${s}|${e}`) ? `${s}|${e}b` : `${s}|${e}`, title);
let bad = 0; const fail = (...a) => { bad++; console.log('FAIL', ...a); };
// the usual voices belong in cast.js and characters.js, not here
const REGULAR = ['Seth MacFarlane', 'Alex Borstein', 'Seth Green', 'Mila Kunis', 'Mike Henry', 'Arif Zahir', 'Patrick Warburton', 'Jennifer Tilly', 'Adam West', 'John G. Brennan', 'Lori Alan'];
const words = l => { if (/[—–]|\bhimself\b|\bherself\b/.test(l)) fail('use "themselves," and no long dashes', l); if (/ {2}|\s\|(?!$)|\|\s/.test(l)) fail('stray space', l); if (/\b(married|divorced|dating|affair|arrested|rehab|girlfriend of|boyfriend of)\b/i.test(l)) fail('private life', l); };
const real = new Set(), names = new Map(), last = [0];
const same = n => { const k = norm(n); if (names.has(k) && names.get(k) !== n) fail('one person, two spellings', n, names.get(k)); names.set(k, n); };
const guests = rows(load('guests.js', 'GUESTS_RAW')), not = rows(load('guests.js', 'NOT_GUESTS_RAW')), per = new Map();
for (const l of guests) {
  const p = l.split('|'), [s, e, name, role, kind, note] = p; words(l);
  if (p.length !== 6) { fail('columns', l); continue; }
  if (!codes.has(s + '|' + e)) fail('episode', l);
  if (!name || !role) fail('name or role missing', l);
  if (!['role', 'self'].includes(kind)) fail('role or self', l);
  if ((role === 'Themselves') !== (kind === 'self')) fail('"Themselves" goes with self', l);
  if (REGULAR.includes(name)) fail('regular cast', l);
  if (note && (!/[.!?"]$/.test(note) || note.split(' ').length > 20)) fail('note needs a full stop and 20 words at most', l);
  if (+s < last[0]) fail('season out of order', l); last[0] = +s;
  const key = [s, e, norm(name)].join('|'); if (real.has(key)) fail('listed twice', l); real.add(key); same(name);
  per.set(name, (per.get(name) || 0) + 1);
}
const seen = new Set();
for (const l of not) {
  const p = l.split('|'), [s, e, name, kind, voice, note] = p; words(l);
  if (p.length !== 6) { fail('columns', l); continue; }
  if (!codes.has(s + '|' + e)) fail('episode', l);
  if (!['imitated', 'old footage'].includes(kind)) fail('imitated or old footage', l);
  if ((kind === 'imitated') !== !!voice) fail('an imitation names its voice, old footage does not', l);
  if (note && !/[.!?"]$/.test(note)) fail('note needs a full stop', l);
  const key = [s, e, norm(name)].join('|'); if (seen.has(key)) fail('listed twice', l); seen.add(key); same(name); if (voice) same(voice);
  if (real.has(key)) fail('both a guest and an imitation', l);
}
// the reader has to find every episode, and give everybody an address of their own
for (const [k, v] of Object.entries(load('guests.js', 'GUEST_SHOTS'))) { // a picked picture needs a real appearance, and a video of ours from that episode or a clip of ours
  const [at, name] = k.split('|'), [s, e] = at.split('x'); if (!real.has([s, e, norm(name)].join('|'))) fail('a picture for nobody', k);
  if (typeof v === 'string') { if (!load('characters.js', 'CHARACTERS_RAW').includes(`# ${v}|`)) fail('no such character', k); continue; }
  const [id, x, y, z] = v, ok = id.includes('/') ? load('videos.js', 'VIDEOS').some(q => q[0] === id.split('/')[0] && q[2] === at) : load('clips.js', 'CLIPS').some(c => c[1] === id && (!c[3] || c[3] === at));
  if (!ok || !(x >= 0 && x <= 100 && y >= 0 && y <= 100 && z >= 1 && z < 6)) fail('picture', k);
}
const D = load('guests.js', `readGuests({ byCode: c => ({ s: +c.split('x')[0], e: c.split('x')[1], title: c }), people: [], clips: [] })`);
if (D.bySlug.size !== D.all.length) fail('two people share an address');
for (const g of D.all) if (!g.slug || g.slug === 'imitated') fail('address', g.name);
console.log('Most appearances:', [...per].sort((a, b) => b[1] - a[1]).slice(0, 8).map(x => x.join(' ')).join(', '));
console.log(`${per.size} guests, ${guests.length} appearances, ${guests.filter(l => l.includes('|self|')).length} as themselves, ${[...per.values()].filter(n => n > 1).length} with two or more, ${not.length} imitated or in old footage, ${bad} failures`);
process.exit(bad ? 1 : 0);
