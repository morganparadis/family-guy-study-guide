// Lists every named place in the driving game: which design it is built from, how big it is, where it stands, and who its neighbors are.
// Flags places with no design of their own, places that share one, parts that stick out past the lot, and names the site's data never uses.
// Run: node scripts/check-places.mjs [slug]
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import vm from 'node:vm'; import { pathToFileURL, fileURLToPath } from 'node:url';
const ROOT = fileURLToPath(new URL('..', import.meta.url)), only = process.argv[2];
// the game's files are browser modules, so node reads a copy that says so
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'places-')); fs.writeFileSync(path.join(tmp, 'package.json'), '{"type":"module"}');
for (const f of fs.readdirSync(path.join(ROOT, 'game'))) if (/^(buildings-.*|world-net|core)\.js$/.test(f)) fs.writeFileSync(path.join(tmp, f), fs.readFileSync(path.join(ROOT, 'game', f), 'utf8').replace(/(from '\.\/[\w-]+\.js)\?v=\w+/g, '$1'));
const get = f => import(pathToFileURL(path.join(tmp, f)).href);
// just enough of a browser: SVG paths for city.js, a canvas that draws nothing, and colors
const flatten = d => { const n = d.match(/[MLCSHVZ]|-?\d*\.?\d+/gi), P = []; let i = 0, c = '', x = 0, y = 0, px = 0, py = 0, sx = 0, sy = 0; const num = () => +n[i++];
  while (i < n.length) { if (/[a-z]/i.test(n[i])) c = n[i++]; if (c === 'Z') { P.push([sx, sy]); continue; }
    if (c === 'M' || c === 'L') { x = num(); y = num(); px = x; py = y; if (c === 'M') { sx = x; sy = y; c = 'L'; } P.push([x, y]); continue; }
    const a = c === 'S' ? [2 * x - px, 2 * y - py] : [num(), num()], b = [num(), num()], e = [num(), num()]; for (let k = 1; k <= 60; k++) { const t = k / 60, u = 1 - t; P.push([0, 1].map(j => u * u * u * [x, y][j] + 3 * u * u * t * a[j] + 3 * u * t * t * b[j] + t * t * t * e[j])); } [px, py] = b; [x, y] = e; }
  const s = [0]; for (let k = 1; k < P.length; k++) s.push(s[k - 1] + Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1])); return { P, s }; };
const svg = () => { let q; return { setAttribute: (k, d) => { q = flatten(d); }, getTotalLength: () => q.s.at(-1), getPointAtLength: v => { let i = 1; while (i < q.s.length - 1 && q.s[i] < v) i++; const t = (v - q.s[i - 1]) / (q.s[i] - q.s[i - 1] || 1), [a, b] = [q.P[i - 1], q.P[i]]; return { x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t }; } }; };
const pen = new Proxy({}, { get: (_, k) => k === 'measureText' ? () => ({ width: 100 }) : /Gradient/.test(k) ? () => ({ addColorStop() {} }) : k === 'getImageData' ? () => ({ data: [] }) : () => {}, set: () => true });
globalThis.document = { createElement: () => ({ getContext: () => pen }), createElementNS: svg };
class Color { constructor(h) { const n = parseInt(h.slice(1), 16); this.r = (n >> 16) / 255; this.g = (n >> 8 & 255) / 255; this.b = (n & 255) / 255; } }
class Geo { constructor() { this.a = {}; } setAttribute(k, v) { this.a[k] = v; } setIndex(v) { this.i = v; } computeBoundingSphere() {} computeBoundingBox() {} }
class Attr { constructor(v) { this.v = v; } }
const THREE = { Color, BufferGeometry: Geo, Float32BufferAttribute: Attr, Uint32BufferAttribute: Attr, Uint16BufferAttribute: Attr, Mesh: class { constructor(g) { this.g = g; } }, CanvasTexture: class {} };
const run = (files, out) => vm.runInNewContext(files.map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n') + ';' + out, { document });
const SPOTS = vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'game/index.html'), 'utf8').match(/const SPOTS = (\{.*?\});?\s*<\/script>/s)[1].replace(/^/, '(') + ')');
globalThis.SPOTS = SPOTS;
const city = run(['city.js'], 'makeCity')(SPOTS), core = await get('core.js'), { makeNet } = await get('world-net.js'), { NAMES } = await get('buildings-names.js'), Q = await get('buildings-landmarks.js');
const MAP = vm.runInNewContext('(' + fs.readFileSync(path.join(ROOT, 'town-map.js'), 'utf8').match(/const SPOT = (\{[\s\S]*?\n  \})/)[1] + ')'); // where the site's own town map puts each place
const net = makeNet({ city, ...core }), data = ['notes', 'lore', 'facts', 'places', 'spots', 'canon', 'hard', 'characters', 'summaries', 'episodes', 'quiz-people', 'quiz-episodes', 'cutaways'].map(f => fs.readFileSync(path.join(ROOT, 'data', f + '.js'), 'utf8')).join('\n').replace(/\\'/g, "'").toLowerCase();
const { makeKit } = await get('buildings-kit.js'), { makeParts } = await get('buildings-parts.js'), { makePlaces, makeAtlas } = await get('buildings-places.js'), { makeHouses } = await get('buildings-houses.js'), { makeSheet, makeFigures } = await get('buildings-signs.js');
const k = makeKit(THREE), atlas = makeAtlas(THREE), p = makeParts(k, atlas), sheet = makeSheet(THREE), figure = makeFigures(k), places = makePlaces(k, p, atlas, sheet, figure), houses = makeHouses(k, p), land = Q.makeLandmarks(k, p, Q.makeBoards(THREE), figure);
const P0 = { wallMat: 'siding', wall: '#ffffff', trim: '#ffffff', frame: '#ffffff', soffit: '#cccccc', shut: '#222222', accent: '#888888', alt: '#888888', roof: '#4b4b50', doorI: 0, gutter: '#ffffff', foundMat: 'concrete', found: '#aeaaa0', brick: '#ffffff', deck: '#a79d8a', garage: '#ffffff' };
const kind = l => ['griffin', 'swanson', 'brown', 'quagmire', 'herbert'].includes(l.slug) ? 'house' : /^(preschool|church)$/.test(l.slug) ? 'own' : land.has(l.slug) ? 'landmark' : 'GENERIC HALL';
const build = l => { const S = p.S; S.P = { ...P0 }; S.r = core.random(5); S.fd = .5; S.ground = () => -.3; let sol = 0, hi = 0; S.sol = (a, b, c, d, h) => { sol++; hi = Math.max(hi, h); }; const t0 = k.tris();
  const how = kind(l); if (how === 'house') houses.T[l.slug](S.r, 20).build(); else if (l.slug === 'church') places.church(); else if (l.slug === 'preschool') places.preschool(16); else if (how === 'landmark') land.build(l.slug); else places.hall(15);
  const B = [1e9, -1e9, 1e9, -1e9, 1e9, -1e9]; let bad = 0; k.meshes({}, { add: m => { const v = m.g.a.position.v; for (let i = 0; i < v.length; i++) { if (!isFinite(v[i])) bad++; const j = i % 3; B[j * 2] = Math.min(B[j * 2], v[i]); B[j * 2 + 1] = Math.max(B[j * 2 + 1], v[i]); } } });
  return { how, tris: k.tris() - t0, B, sol, bad }; };
const out = [], sigs = new Map(); let flags = 0; const flag = (o, t) => { flags++; o.push('   FLAG ' + t); };
const places2 = [...net.lots.filter(l => l.slug)].sort((a, b) => a.slug < b.slug ? -1 : 1);
let total = 0;
for (const l of places2) { if (only && l.slug !== only) continue;
  let r; const o = []; try { r = build(l); } catch (e) { console.log(l.slug, 'BROKEN', e.message); flags++; continue; } total += r.tris;
  const name = NAMES[l.slug] || SPOTS[l.slug]?.[2] || l.slug, m = { x: Math.round(l.x + core.ORIGIN.x), y: Math.round(l.z + core.ORIGIN.z) }, near = net.lots.filter(q => q !== l && Math.hypot(q.x - l.x, q.z - l.z) < 62).sort((a, b) => Math.hypot(a.x - l.x, a.z - l.z) - Math.hypot(b.x - l.x, b.z - l.z)).slice(0, 5).map(q => q.slug || (q.flats ? 'flats' : q.kind));
  const [x0, x1, y0, y1, z0, z1] = r.B.map(v => Math.round(v * 10) / 10), sb = Q.landmarkSize(l.slug), spec = r.how === 'landmark' ? land.spec(l.slug) : null;
  o.push(`${l.slug.padEnd(11)} ${name.padEnd(32)} ${r.how.padEnd(8)} ${String(r.tris).padStart(5)} tris, ${Math.round(x1 - x0)} x ${Math.round(z1 - z0)} m, ${Math.round(y1)} m tall, lot ${l.w} x ${l.d} at map ${m.x}, ${m.y}${l.street ? ' on ' + l.street : ''}; near: ${near.join(', ') || 'nobody'}`);
  if (r.how === 'GENERIC HALL') flag(o, 'no design of its own'); if (r.bad) flag(o, r.bad + ' broken corners');
  const sig = [r.tris, x0, x1, y1, z0, z1].join(); if (sigs.has(sig)) flag(o, 'same building as ' + sigs.get(sig)); sigs.set(sig, l.slug);
  if (spec) { const s = Math.min(1, l.w / spec.w, l.d / spec.d), e = [-x0 - spec.w / 2, x1 - spec.w / 2, z1 - spec.sb, -z0 - (spec.d - spec.sb)].map(v => v * s); if (s < 1) flag(o, `lot is too small, drawn at ${Math.round(s * 100)}%`); if (l.slug !== 'harbor') ['left', 'right', 'front', 'back'].forEach((w, i) => { if (e[i] > 1.2) flag(o, `sticks out ${e[i].toFixed(1)} m past the ${w} of its lot`); }); }
  if (MAP[l.slug]) { const far = Math.hypot(m.x - MAP[l.slug][0], m.y - MAP[l.slug][1]); if (far > 90) flag(o, `stands ${Math.round(far)} m from its spot on the site's town map`); }
  if (NAMES[l.slug] && !data.includes(NAMES[l.slug].toLowerCase().replace(/^the /, ''))) o.push(`   note: "${NAMES[l.slug]}" is a plain name of ours, not one the site's data uses`);
  out.push(o.join('\n')); }
console.log(out.join('\n')); for (const s of net.missing) { flags++; console.log('MISSING', s); }
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`${out.length} places, ${total} triangles, ${flags} flags`);
