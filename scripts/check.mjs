// Checks the data files. Optional: pass a folder holding eps.json and arts.json
// (raw source notes) to confirm each target is mentioned in its episode's notes.
import fs from 'node:fs';
import vm from 'node:vm';
const load = (f, v) => vm.runInNewContext(fs.readFileSync(new URL('../data/' + f, import.meta.url), 'utf8') + ';' + v);
const EP = load('episodes.js', 'EPISODES'), TYPES = ['Movies', 'TV', 'Music', 'Books & stage', 'History & news', 'Brands & games', 'People', 'Sports', 'Places'];
const lines = s => s.trim().split('\n').map(l => l.split('|'));
const refs = lines(load('references.js', 'REFERENCES_RAW')), facts = [...lines(load('facts.js', 'FACTS_RAW')), ...lines(load('hard.js', 'HARD_RAW')), ...[['episodes', 'EPISODES'], ['cutaways', 'CUTAWAYS'], ['people', 'PEOPLE'], ['lore', 'LORE']].flatMap(([f, n]) => lines(load(`quiz-${f}.js`, `QUIZ_${n}_RAW`)))].filter(f => f[0]);
let bad = 0; const fail = (...a) => { bad++; console.log('FAIL', ...a); };
const norm = s => s.toLowerCase().replace(/[’']/g, '').replace(/&(nbsp;)?/g, 'and').replace(/[^a-z0-9]+/g, ' ').trim();
const seen = new Set();
for (const r of refs) {
  const [s, e, type, how, target, clue] = r, id = [s, e, target].join('|');
  if (r.length !== 6) fail('columns', r.join('|'));
  if (!TYPES.includes(type)) fail('type', id);
  if (!['title', 'plot', 'scene'].includes(how)) fail('how', id);
  if (!EP.some(x => x[0] == s && x[1] == e)) fail('episode', id);
  if (seen.has(id)) fail('duplicate', id); seen.add(id);
  if (clue && norm(clue).includes(norm(target))) fail('clue gives away the answer', id);
}
const about = new Set(load('characters.js', 'CHARACTERS_RAW').split(/\r?\n/).filter(l => l.startsWith('# ')).map(l => l.slice(2).split('|')[0]));
for (const f of facts) if (f.length < 5 || f.length > 7 || (f[6] && !about.has(f[6].trim())) || (f[5] && f[5].split(';;').length !== 3) || f[2].split(';').length !== 3 || f[2].split(';').some(w => f[1].split('~').includes(w.trim()))) fail('fact', f[0]);
for (const f of facts) if (!/^[2-5]$/.test(f[3])) fail('question level (the easy level 1 is gone)', f[0]);
if (new Set(facts.map(f => f[0])).size !== facts.length) fail('duplicate fact question');
// a wrong answer's note has to be about its own question, so a stock line cannot be shared between two
const stock = new Map(); for (const f of facts) for (const n of (f[5] || '').split(';;')) if (/ is the one (who|that|whose|with) | is where .* in "/.test(n)) { if (stock.has(n.trim())) fail('one note under two questions', n); stock.set(n.trim(), f[0]); }
const dir = process.argv[2];
if (dir) {
  const eps = JSON.parse(fs.readFileSync(dir + '/eps.json')), arts = JSON.parse(fs.readFileSync(dir + '/arts.json'));
  const fan = fs.existsSync(dir + '/fandom.json') ? JSON.parse(fs.readFileSync(dir + '/fandom.json')) : [];
  for (const [s, e, , how, target] of refs) {
    const x = eps.find(x => x.s == s && x.e == e); if (!x) continue;
    const a = x.l && arts.find(a => a.t === x.l || (a.from && a.from === x.l));
    if (!norm(x.sum + ' ' + (a ? a.w : '') + ' ' + (fan.find(f => norm(f.t) === norm(x.t))?.w || '')).includes(norm(target))) console.log('NOT IN NOTES', how, s + 'x' + e, target);
  }
}
const ok = code => EP.some(x => x[0] + 'x' + x[1] === code.replace('b', '')), codes = (s, id) => { for (const k of (s || '').split(',')) if (k && !ok(k)) fail('episode code', k, id); };
const cuts = lines(load('cutaways.js', 'CUTAWAYS_RAW')), lore = lines(load('lore.js', 'LORE_RAW')), sums = lines(load('summaries.js', 'SUMMARIES_RAW')), people = load('characters.js', 'CHARACTERS_RAW').trim().split('\n');
for (const x of cuts) { if (x.length !== 7 || !x[2] || !x[4]) fail('cutaway', x.join('|')); codes(x[0] + 'x' + x[1], x[2]); }
for (const x of lore) { if (x.length !== 4) fail('lore', x[1]); codes(x[3], x[1]); }
const notes = lines(load('notes.js', 'NOTES_RAW')), noted = new Set();
const CATS = ['Contradictions and retcons', 'Hidden details', 'Behind the scenes', 'Callbacks across seasons', 'Banned, cut, and changed', 'Quahog history', 'Deaths and returns', 'Places and things', 'Time travel and other universes', 'Small facts'];
for (const x of notes) {
  const id = x.slice(0, 5).join('|');
  if (x.length !== 6 || !x[4] || !x[5] || !(x[2] === 'R' ? TYPES : x[2] === 'L' ? CATS : []).includes(x[3])) fail('note', x.join('|'));
  if (noted.has(id)) fail('duplicate note', id); noted.add(id); codes(x[0] + 'x' + x[1], x[4]);
}
if (sums.length !== EP.length || sums.some(x => x.length !== 2 || x[0].length < 20)) fail('episode summaries');
const slugs = new Set();
for (const l of people) { const x = l.slice(2).split('|'); if (l[0] === '#') { if (x.length !== 6 || slugs.has(x[0])) fail('character', l); slugs.add(x[0]); codes(x[5], x[0]); } else if (l[0] === '-') codes(x[1], l); else if (l[0] !== '>') fail('character line', l); }
for (const [who, id] of load('clips.js', 'CLIPS')) if (who && !slugs.has(who)) fail('clip has no character file', who, id);
const clips = load('clips.js', 'CLIPS'), stills = load('stills.js', 'STILLS'), count = {}, keys = new Set();
const gagAt = new Set(); let gagName; for (const l of load('gags.js', 'GAGS_RAW').trim().split('\n')) if (l[0] === '#') gagName = l.slice(2).split('|')[0]; else gagAt.add(l.split('|')[0].replace(/[a-z]$/, '') + '|' + gagName);
// canon facts and storyline beats can have their own clip or video, too
const told = new Set(load('arcs.js', 'ARCS').flatMap(a => a.beats.map(b => b.ep + '|' + b.name))); for (const l of load('canon.js', 'CANON_RAW').trim().split(/\r?\n/)) if (l[0] !== '#') for (const k of (l.split('|')[2] || '').split(',')) told.add(k.trim() + '|' + l.split('|')[0]);
for (const c of clips) { codes(c[3], c[1]); for (const n of (c[4] || '').split(';')) if (n && !cuts.some(x => x[0] + 'x' + x[1] === c[3] && x[2] === n) && !refs.some(x => x[0] + 'x' + x[1] === c[3] && x[4] === n) && !gagAt.has(c[3] + '|' + n) && !notes.some(x => x[0] + 'x' + x[1] === c[3] && x[4] === n) && !lore.some(x => x[3].split(',').includes(c[3]) && x[1] === n) && !told.has(c[3] + '|' + n)) fail('clip entry', c[3], n); }
for (const x of EP) { const k = x[0] + 'x' + x[1]; count[k] = (count[k] || 0) + 1; keys.add(k + (count[k] > 1 ? 'b' : '')); }
for (const k in stills) if (!keys.has(k) || !(stills[k] > 0)) fail('still', k);
if (new Set(Object.values(stills)).size !== Object.keys(stills).length) fail('two episodes share a still');
const videos = load('videos.js', 'VIDEOS');
if (new Set(videos.map(v => v[0])).size !== videos.length) fail('a video is listed twice');
for (const [ep, l] of Object.entries(load('scenes.js', 'SCENES'))) if (!keys.has(ep) || !l.split(' ').every(s => /^([\w-]{11}:([0-3]n?){1,4}|tv:[\w/]+\.jpg)$/.test(s))) fail('scene frames', ep, l);
for (const [id, f] of Object.entries(load('frames.js', 'FRAMES'))) if (!videos.some(v => v[0] === id && v[2]) || !/^([1-3]n?){1,3}$/.test(f)) fail('video frames', id, f);
for (const [id, say, code, name] of videos) { if (!/^[\w-]{11}$/.test(id) || !say || (code && !keys.has(code))) fail('video', id, code); for (const n of (name || '').split(';')) if (n && ![...cuts, ...refs, ...notes].some(x => x[0] + 'x' + x[1] === code && (x[2] === n || x[4] === n)) && !lore.some(x => x[1] === n && x[3].split(',').includes(code)) && !gagAt.has(code + '|' + n) && !told.has(code + '|' + n)) fail('video entry', code, n); }
for (const l of load('guides.js', 'GUIDES_RAW').trim().split(/\r?\n/)) if (l[0] === '#' ? l.split('|').length !== 3 : !l.split(',').every(c => keys.has(c))) fail('watch list', l);
const fakes = load('fakes.js', 'FAKES_RAW').trim().split(/\r?\n/).map(l => l.split('|'));
for (const f of fakes) if (f.length !== 2 || f[1].length < 60 || f[1].length > 175 || cuts.some(x => x[2] === f[0])) fail('made-up cutaway', f.join('|'));
if (new Set(fakes.map(f => f[0])).size !== fakes.length) fail('two made-up cutaways share a title');
const places = load('places.js', 'PLACES'), extra = load('places.js', 'PLACE_CLIPS'), ids = new Set([...clips, ...extra].map(c => c[1])), words = s => s.split(' ').filter(Boolean);
if (ids.size !== clips.length + extra.length || extra.some(c => !c[2])) fail('place clips repeat a clip or lack a caption');
const drawn = fs.readFileSync(new URL('../town-map.js', import.meta.url), 'utf8'), entries = new Set([...cuts.map(x => x[0] + 'x' + x[1] + '|' + x[2]), ...refs.map(x => x[0] + 'x' + x[1] + '|' + x[4]), ...notes.map(x => x[0] + 'x' + x[1] + '|' + x[4]), ...lore.flatMap(x => x[3].split(',').map(k => k + '|' + x[1]))]);
for (const x of places) {
  if (!new RegExp(`\\b${x.slug}: \\[`).test(drawn) || !new RegExp(`\\b${x.slug}: \\(\\) =>`).test(drawn)) fail('place is not on the map', x.slug);
  if (new Set(places.map(p => p.slug)).size !== places.length) fail('two places share a name');
  for (const [id, say, code, at = 0] of x.videos || []) if (!/^[\w-]{11}$/.test(id) || !say || !(at >= 0) || (code && !EP.some(x => x[0] + 'x' + x[1] === code))) fail('place video', x.slug, id, code);
  for (const l of x.eps || []) if (l.split('|').length !== 2 || !stills[l.split('|')[0]]) fail('place episode', x.slug, l);
  for (const m of x.rooms) {
    for (const id of words(m.clips)) if (!ids.has(id)) fail('place clip', x.slug, id);
    for (const k of words(m.stills)) if (!stills[k]) fail('place still', x.slug, k);
    for (const n of m.notes) if (!entries.has(n)) fail('place entry', x.slug, n);
  }
}
{ // every smaller place is on the town map or on one of its road signs, once, and its episodes link back to it
  const T = vm.runInNewContext(['data/clips.js', 'data/places.js', 'data/spots.js', 'town.js'].map(f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8')).join('\n') + ';TOWN'), away = T.AWAY.flatMap(a => a.list);
  for (const s of T.spots) if (!!T.MORE[s.slug] + away.filter(x => x === s.slug).length !== 1) fail('place needs one spot on the town map or a road sign', s.slug);
  for (const s of [...Object.keys(T.MORE), ...away]) if (!T.by.has(s)) fail('town map names a place with no entry', s);
  for (const x of T.all) if (!T.codes(x).length) fail('place has no episodes tied to it', x.slug);
  for (const s of T.spots) if (!s.facts.some(f => f.eps.some(k => T.inEp(k).some(o => o.x === s)))) fail('place is not linked from an episode', s.slug);
}
const KINDS = ['Shop', 'Food & drink', 'School', 'Work', 'Fun', 'Stay', 'Health', 'Worship', 'Home', 'Out of town'], spotSlugs = new Set(places.map(p => p.slug)); let spotN = 0;
const clipIds = new Set(vm.runInNewContext(['clips', 'places'].map(f => fs.readFileSync(new URL(`../data/${f}.js`, import.meta.url), 'utf8')).join('\n') + ';[...CLIPS, ...PLACE_CLIPS]').map(c => c[1]));
for (const l of load('spots.js', 'SPOTS_RAW').trim().split(/\r?\n/).filter(Boolean)) { const p = l.slice(2).split('|');
  if (l[0] === '#') { spotN++; if (p.length !== 5 || !KINDS.includes(p[2]) || !keys.has(p[4]) || spotSlugs.has(p[0])) fail('more places', l); spotSlugs.add(p[0]); }
  else if (l[0] === '-') { if (p.length !== 2 || (p[1] && !p[1].split(',').every(c => keys.has(c.trim())))) fail('more places', l); }
  else if (l[0] === '*') { if (!l.slice(2).split(' ').every(id => clipIds.has(id))) fail('more places clip', l); } else if (l[0] === '+') { if (p.length !== 3 || !/^[\w-]{11}$/.test(p[0]) || !keys.has(p[2])) fail('more places video', l); }
  else if (l[0] === '!') { const [k, id = ''] = l.slice(2).split(' '); if (!({ still: () => stills[id], yt: () => /^[\w-]{11}\/[123]n?$/.test(id), gif: () => /^\w+$/.test(id), tenor: () => /^[\w-]{11}\/[\w-]+$/.test(id) })[k]?.()) fail('more places picture', l); }
  else if (l[0] === '=') { if (!entries.has(l.slice(2))) fail('more places entry', l); } else if (l[0] !== '>' || p.length !== 1) fail('more places', l); }
console.log(spotN, 'more places');
console.log(places.length, 'places,', places.flatMap(x => x.rooms.flatMap(m => words(m.clips))).length, 'clips on the map');
console.log(Object.keys(stills).length, 'episode stills, none for:', [...keys].filter(k => !stills[k]).join(', '));
console.log(notes.filter(x => x[2] === 'R').length, 'more references,', notes.filter(x => x[2] === 'L').length, 'more lore entries');
// canon: every line whole, every episode and character real, no two conflicts with one address
{ const src = fs.readFileSync(new URL('../data/canon.js', import.meta.url), 'utf8'), known = new Set(people.filter(l => l[0] === '#').map(l => l.slice(2).split('|')[0].trim())), { CANON_KIND, canon, raw, fights } = new Function('byCode', src + '; return { CANON_KIND, canon: readCanon(byCode), raw: CANON_RAW, fights: CONFLICTS_RAW };')(c => keys.has(c) ? { c } : null);
  for (const l of raw.trim().split('\n')) if (l.split('|').length !== (l[0] === '#' ? 3 : 4)) fail('canon fields', l.slice(0, 60)); for (const l of fights.trim().split('\n')) if (l.split('|').length !== 9) fail('conflict fields', l.slice(0, 60));
  const items = canon.sections.flatMap(s => s.items), seen = new Set(); for (const x of [...items, ...canon.clashes]) { const k = x.slug || x.title; if (seen.has(k)) fail('canon twice', k); seen.add(k); for (const w of x.who) if (!known.has(w)) fail('canon character', w, x.title); }
  for (const x of items) if (!x.text || !x.eps.length) fail('canon entry', x.title); for (const c of canon.clashes) if (!CANON_KIND[c.kind] || !c.first.text || !c.later.text || !c.now) fail('conflict', c.title);
  console.log(items.length, 'canon facts,', canon.clashes.length, 'canon conflicts'); }
console.log(cuts.length, 'cutaways,', lore.length, 'lore entries,', slugs.size, 'characters');
console.log(refs.length, 'references,', facts.length, 'facts,', EP.length, 'episodes,', bad, 'failures');
process.exit(bad ? 1 : 0);
