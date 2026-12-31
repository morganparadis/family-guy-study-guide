// Checks data/ontv.js: real episodes and cutaways, valid kinds, every field filled in, plain words, nothing listed twice, and that no picture claims to be something it is not.
import fs from 'node:fs'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url)), read = f => fs.readFileSync(root + f, 'utf8');
const { EPISODES, ONTV_RAW, CUTAWAYS_RAW, ONTV_KINDS, onTvSlug, readOnTv, onTvShot } = vm.runInNewContext(['data/episodes.js', 'data/cutaways.js', 'data/ontv.js', 'ontv.js'].map(read).join('\n;') + ';({ EPISODES, ONTV_RAW, CUTAWAYS_RAW, ONTV_KINDS, onTvSlug, readOnTv, onTvShot })');
let bad = 0; const fail = (...a) => { bad++; console.log('FAIL', ...a); }, lines = raw => raw.trim().split(/\r?\n/);
const eps = [], at = new Map(); for (const [s, e, title] of EPISODES) { const n = at.has(s + '|' + e) ? e + 'b' : String(e), ep = { s, e, n, title, cuts: [] }; eps.push(ep); at.set(s + '|' + n, ep); }
for (const l of lines(CUTAWAYS_RAW)) { const [s, e, title] = l.split('|'); at.get(s + '|' + e).cuts.push({ title }); }
const seen = new Set(), said = new Map(), used = new Set(), count = {};
for (const l of lines(ONTV_RAW)) {
  const f = l.split('|'), [name, k, text, who, codes, spoofs, cut, words] = f, kind = k?.replace('*', ''), id = onTvSlug(name);
  if (f.length !== 8) { fail('needs 8 fields, has', f.length, name); continue; }
  if (!Object.hasOwn(ONTV_KINDS, kind)) fail('unknown kind', k, name); count[kind] = (count[kind] || 0) + 1;
  for (const [n, x] of Object.entries({ name, text, who, words })) if (!x) fail('missing', n, name);
  if (k.endsWith('*') && !spoofs) fail('a changed real one needs to say what it is', name);
  if (!id || seen.has(id) || Object.hasOwn(ONTV_KINDS, id) || /^\d+$/.test(id)) fail('the name is already taken', name); seen.add(id);
  if (said.has(text)) fail('the same words as', said.get(text), name); said.set(text, name);
  const on = codes.split(','); if (new Set(on).size !== on.length) fail('an episode twice', name); for (const c of on) if (!at.has(c.replace('x', '|'))) fail('no such episode', c, name);
  if (cut) { if (!at.get(on[0].replace('x', '|'))?.cuts.some(c => c.title === cut)) fail('no such cutaway in', on[0], cut, '/', name); }
  if (f.some(x => x !== x.trim() || /  /.test(x))) fail('stray spaces', name);
  if (/[\u2013\u2014`]/.test(l)) fail('dash or backtick', name);
  if (/\b(colou?rs?)\b/.test(text) && /colour/.test(text) || /\b(grey|theatre|favourite|programme|centre|humour)\b/i.test(l)) fail('not US spelling', name);
  if (text.length < 40 || text.length > 300) fail('length', text.length, name); if (!/[.!?]"?$/.test(text)) fail('no end punctuation', name);
  if (/"[.,]/.test(text + who)) fail('punctuation goes inside the quotation marks', name);
  for (const q of text.match(/"[^"]+"/g) || []) if (q.split(' ').length > 10) fail('long quote', name, q);
}
// a picture without a label has to be the clip that belongs to the linked cutaway
const all = bad ? [] : readOnTv(eps, k => at.get(k)); let exact = 0;
for (const x of all) { const p = onTvShot(x, { exact: (e, t) => e === x.ep && t === x.cut?.title && { src: 'own', tag: '' }, moment: () => ({ src: 'other', tag: '', exact: true }), any: () => ({ src: 'face', tag: 'Peter' }) }, used); if (p && !p.tag) { exact++; if (!x.cut) fail('a picture with no label and no cutaway', x.name); } }
for (let i = 1; i < all.length; i++) if (eps.indexOf(all[i].ep) < eps.indexOf(all[i - 1].ep)) fail('out of order', all[i].name);
if (seen.size < 300) fail('only', seen.size, 'listings');
// it has to be wired in everywhere
const html = read('index.html'); for (const s of ['href="#ontv"', 'id="v-ontv"', 'src="data/ontv.js', 'src="ontv.js', 'href="ontv.css', 'href="ontv/"']) if (!html.includes(s)) fail('index.html has no', s);
console.log(seen.size, 'listings', JSON.stringify(count) + ',', exact, 'linked to a cutaway,', bad, 'failures');
process.exit(bad ? 1 : 0);
