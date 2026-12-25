// Measures whether the picture beside every entry really shows it: node scripts/match.mjs [--list group] [--dir another checkout]
// moment: a clip or video of exactly this. thing: a photo of what it names, or the person it is about.
// episode: another scene from the right episode. person: somebody the entry names, but from somewhere else. general: a stand-in.
import fs from 'node:fs'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const arg = n => { const i = process.argv.indexOf(n); return i < 0 ? '' : process.argv[i + 1]; };
const root = arg('--dir') || fileURLToPath(new URL('..', import.meta.url)), read = f => fs.readFileSync(`${root}/${f}`, 'utf8');
const NAMES = 'EPISODES CUTAWAYS_RAW REFERENCES_RAW LORE_RAW NOTES_RAW STILLS CLIPS CHARACTERS_RAW REFPICS ARCS VIDEOS FRAMES GAGS_RAW PLACES PLACE_CLIPS SPOTS_RAW CANON_RAW makePics'.split(' ');
const D = vm.runInNewContext(['episodes', 'cutaways', 'references', 'lore', 'notes', 'stills', 'clips', 'characters', 'refpics', 'arcs', 'videos', 'frames', 'gags', 'places', 'spots', 'canon'].map(f => read(`data/${f}.js`)).join('\n;\n') + '\n;' + read('pics.js') + `\n;({ ${NAMES} })`);
const lines = s => s.trim().split(/\r?\n/).filter(Boolean), at = new Map(), eps = [];
for (const [s, e, title] of D.EPISODES) { const x = { s, e, title, cuts: [], refs: [], lore: [] }; x.n = at.has(s + 'x' + e) ? e + 'b' : String(e); x.key = s + 'x' + x.n; at.set(x.key, x); eps.push(x); }
const codes = s => (s || '').split(',').map(c => at.get(c.trim())).filter(Boolean);
for (const l of lines(D.CUTAWAYS_RAW)) { const [s, e, title, by, text, ref] = l.split('|'), ep = at.get(s + 'x' + e); ep.cuts.push({ ep, title, by: by ? by.split(', ') : [], text, ref }); }
for (const l of lines(D.REFERENCES_RAW)) { const [s, e, , , title, text] = l.split('|'); at.get(s + 'x' + e).refs.push({ title, text, main: true }); }
const lore = []; for (const l of lines(D.LORE_RAW)) { const [, title, text, c] = l.split('|'); lore.push({ title, text, eps: codes(c) }); }
for (const l of lines(D.NOTES_RAW)) { const [s, e, k, , title, text] = l.split('|'), ep = at.get(s + 'x' + e); k === 'R' ? ep.refs.push({ title, text }) : ep.lore.push({ title, text, eps: [ep] }); }
const people = []; for (const l of lines(D.CHARACTERS_RAW)) { if (l[0] === '#') { const [slug, name] = l.slice(2).split('|'); people.push({ slug, name, facts: [] }); } else if (l[0] === '-') { const [text, c] = l.slice(2).split('|'); people.at(-1).facts.push({ text, eps: codes(c) }); } }
const app = read('app.js'), pick = n => app.match(new RegExp(`^const ${n} = (\\{.*\\});\\r?$`, 'm'))[1], { FACE, PIC } = vm.runInNewContext(`({ FACE: ${pick('FACE')}, PIC: ${pick('PIC')} })`, { STILLS: D.STILLS });
const pics = D.makePics({ clips: D.CLIPS, videos: D.VIDEOS, frames: D.FRAMES, stills: D.STILLS, refPics: D.REFPICS, people, FACE, PIC });
const same = (c, e) => c === e.key || c === e.s + 'x' + e.e, tubeEp = new Map(D.VIDEOS.map(v => [v[0], v[2]]));
const group = (p, on, face) => { if (!p) return 'none'; if (p.exact) return 'moment'; if (p.credit || face) return 'thing'; if (p.clip?.[3] && on.some(e => same(p.clip[3], e))) return 'episode'; if (on.some(e => p.src === pics.scene(e)?.src)) return 'episode'; const y = p.src.match(/ytimg\.com\/vi\/([^/]+)/); return y && p.tag === 'From this episode' && on.some(e => same(tubeEp.get(y[1]) || '', e)) ? 'episode' : 'general'; };
const faceOf = new Map(people.map(p => [pics.who(p.slug)?.src, p.slug])), names = (p, e, text) => { const s = p.clip?.[0] || faceOf.get(p.src); return !!s && s === (pics.whoIn(text, e) || ''); };
const count = {}, shown = []; const add = (what, title, p, on = [], face, text = title) => { let g = group(p, on, face); if (g === 'general' && [title, text].some(t => names(p, on[0], t))) g = 'person'; (count[what] ||= {})[g] = (count[what][g] || 0) + 1; shown.push([what, g, on[0]?.key || '', title, p?.film ? 'video: ' + p.film[1] : p ? (p.credit ? 'photo: ' : '') + p.alt : '']); };
for (const e of eps) { const used = new Set(); // one list, as on the episode's own page
  for (const c of e.cuts) add('cutaway', c.title, pics.cut(c, used), [e], false, c.text);
  for (const r of e.refs) add(r.main ? 'reference' : 'reference note', r.title, pics.refer(e, r.title, r.text, used), [e], false, r.text);
  for (const l of e.lore) add('lore note', l.title, pics.lore(l, used), [e], false, l.text); }
{ let used; lore.forEach((l, i) => { if (i % 40 === 0) used = new Set(); add('lore', l.title, pics.lore(l, used), l.eps, false, l.text); }); }
let gag, used; for (const l of lines(D.GAGS_RAW)) { if (l[0] === '#') { gag = l.slice(2).split('|')[0].trim(); used = new Set(); continue; } const [k, note] = l.split('|'), e = at.get(k), own = D.CLIPS.find(c => c[3] === e.s + 'x' + e.e && c[4]?.split(';').includes(gag)), w = pics.whoIn(gag) || pics.whoIn(note);
  add('gag', gag + ': ' + note, pics.gag ? pics.gag(gag, note, e, used) : own ? pics.clip(own, '', true) : (w && pics.who(w, gag + e.title, e, used)) || pics.scene(e) || pics.any(gag), [e]); }
for (const l of lines(D.CANON_RAW)) { if (l[0] === '#') { used = new Set(); continue; } const [title, , c] = l.split('|'), on = codes(c); if (on.length) add('canon', title, pics.lore({ title, text: '', eps: on }, used), on); }
for (const a of D.ARCS) { used = new Set(); for (const b of a.beats) { const e = at.get(b.ep), c = b.pic && D.CLIPS.find(c => c[1] === b.pic); add('storyline beat', a.id + ': ' + b.name, c ? pics.clip(c, '', true) : pics.exact(e, b.name) || pics.moment(e, used, b.name + ' ' + b.say, pics.whoIn(b.say, e)), [e]); } }
for (const p of people) { add('character', p.name, pics.who(p.slug) || pics.scene(p.facts.flatMap(f => f.eps)[0] || eps[0]), p.facts.flatMap(f => f.eps), !!pics.who(p.slug)); used = new Set(); for (const f of p.facts) add('character fact', p.name + ': ' + f.text, pics.fact(p, f, used), f.eps, false, p.name); }
for (const p of D.PLACES) add('place', p.name, pics.any(p.name), [], p.rooms.some(r => r.clips || r.stills) || !!p.videos);
for (const l of lines(D.SPOTS_RAW)) { if (l[0] === '#') { const [, name, , , first] = l.slice(2).split('|'); shown.spot = [name, at.get(first), false]; (shown.spots ||= []).push(shown.spot); } else if (l[0] === '*' || l[0] === '+') shown.spot[2] = true; }
for (const [name, e, own] of shown.spots) add('place', name, e ? pics.scene(e) : null, e ? [e] : [], own);
const G = ['moment', 'thing', 'episode', 'person', 'general', 'none'], total = {}; console.log('entry'.padEnd(16), ...G.map(g => g.padStart(8)));
for (const [k, v] of Object.entries(count)) { console.log(k.padEnd(16), ...G.map(g => String(v[g] || 0).padStart(8))); for (const g of G) total[g] = (total[g] || 0) + (v[g] || 0); }
console.log('all'.padEnd(16), ...G.map(g => String(total[g]).padStart(8)));
if (arg('--list')) for (const s of shown) if (s[1] === arg('--list')) console.log(s.join(' | '));
if (arg('--json')) fs.writeFileSync(arg('--json'), JSON.stringify(shown));
