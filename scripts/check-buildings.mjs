// Builds the driving game's whole town without a screen and looks for ordinary buildings that look alike to somebody driving by.
// node scripts/check-buildings.mjs [--list] [--json file] [folder with another copy of the site]
// Two buildings within 150 m are "alike" when their outline, their front, and their wall color all match closely.
// It also checks that every shop is one of a kind, that signs only use names from data/ or plain words, and that land use makes sense.
import fs from 'node:fs';
import vm from 'node:vm';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const args = process.argv.slice(2), list = args.includes('--list'), jsonAt = args.indexOf('--json'), out = jsonAt >= 0 ? args[jsonAt + 1] : null;
const here = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), root = args.find((a, i) => !a.startsWith('--') && i !== jsonAt + 1 | jsonAt < 0) || here;
const text = f => fs.readFileSync(path.join(root, f), 'utf8'), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'town-')); // a copy marked as modules, so any version of node can read it
for (const f of fs.readdirSync(path.join(root, 'game'))) if (f.endsWith('.js')) fs.copyFileSync(path.join(root, 'game', f), path.join(tmp, f));
fs.writeFileSync(path.join(tmp, 'package.json'), '{"type":"module"}'); process.on('exit', () => fs.rmSync(tmp, { recursive: true, force: true }));
const load = f => import(pathToFileURL(path.join(tmp, path.basename(f))).href);

// ---- just enough of a browser and of three.js to lay out the town and write its geometry ----
const soft = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => 0 : k === 'width' ? 50 : k === 'data' ? new Uint8ClampedArray(256).fill(190) : soft(), set: () => true, apply: () => soft() });
const curve = d => { // the length of a map path and points along it (M, L, C, and S, all in whole-map units)
  const n = d.match(/[MLCS]|-?[\d.]+/g), P = []; let cmd = 'M', x = 0, y = 0, cx = 0, cy = 0, i = 0;
  while (i < n.length) { if (/[A-Z]/.test(n[i])) cmd = n[i++]; const v = k => +n[i + k];
    if (cmd === 'M' || cmd === 'L') { x = v(0); y = v(1); i += 2; P.push([x, y]); cx = x; cy = y; if (cmd === 'M') cmd = 'L'; continue; }
    const s = cmd === 'S', a = s ? [2 * x - cx, 2 * y - cy] : [v(0), v(1)], o = s ? 0 : 2, b = [v(o), v(o + 1)], e = [v(o + 2), v(o + 3)]; i += o + 4;
    for (let k = 1; k <= 160; k++) { const t = k / 160, u = 1 - t; P.push([0, 1].map(q => u * u * u * [x, y][q] + 3 * u * u * t * a[q] + 3 * u * t * t * b[q] + t * t * t * e[q])); } [cx, cy] = b; [x, y] = e; }
  const S = [0]; for (let k = 1; k < P.length; k++) S.push(S[k - 1] + Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]));
  return { len: S.at(-1), at: l => { let k = S.findIndex(q => q >= l); if (k < 0) k = S.length - 1; if (!k) return { x: P[0][0], y: P[0][1] }; const t = (l - S[k - 1]) / (S[k] - S[k - 1] || 1); return { x: P[k - 1][0] + (P[k][0] - P[k - 1][0]) * t, y: P[k - 1][1] + (P[k][1] - P[k - 1][1]) * t }; } }; };
globalThis.document = { fonts: null, createElement: () => ({ width: 0, height: 0, style: {}, getContext: soft }), createElementNS: () => { let c; return { setAttribute: (k, d) => { c = curve(d); }, getTotalLength: () => c.len, getPointAtLength: l => c.at(l) }; } };
class Color { constructor(h) { const n = parseInt(String(h).slice(1), 16), f = v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; this.r = f(n >> 16 & 255); this.g = f(n >> 8 & 255); this.b = f(n & 255); } }
class Group { constructor() { this.children = []; this.userData = {}; } add(m) { this.children.push(m); } remove(m) { this.children = this.children.filter(c => c !== m); } }
class Geometry { constructor() { this.a = {}; } setAttribute(k, v) { this.a[k] = v; } setIndex(i) { this.i = i.array; } computeBoundingSphere() {} computeBoundingBox() {} dispose() {} }
class Attribute { constructor(a) { this.array = a; } }
const material = () => ({ clone: material, color: { r: 1, g: 1, b: 1 } }), vec = () => ({ set() {} });
const THREE = { Color, Group, BufferGeometry: Geometry, Float32BufferAttribute: Attribute, Uint16BufferAttribute: Attribute, Uint32BufferAttribute: Attribute, Mesh: class { constructor(geometry, material) { Object.assign(this, { geometry, material }); } }, CanvasTexture: class {}, SpriteMaterial: class {}, Sprite: class { constructor() { this.scale = vec(); this.center = vec(); this.position = vec(); this.material = {}; } }, SRGBColorSpace: 1, RepeatWrapping: 1, DoubleSide: 2 };

// ---- the town ----
const quiet = console.info; console.info = () => {}; const warns = [], warn = console.warn; console.warn = (...a) => warns.push(a.map(String).join(' '));
const SPOTS = globalThis.SPOTS = vm.runInNewContext('(' + text('game/index.html').match(/const SPOTS = (\{.*?\});?\s*<\/script>/s)[1] + ')');
const city = vm.runInNewContext(text('city.js') + ';makeCity', { document })(SPOTS), core = await load('game/core.js'), { makeNet } = await load('game/world-net.js'), { buildTown } = await load('game/buildings.js'), signs = await load('game/buildings-signs.js');
const net = makeNet({ city, ...core }), look = { mat: material };
const world = { heightAt: net.heightAt, lots: net.lots, spawn: net.spawn, net };
const town = buildTown({ THREE, world, look, solids: core.makeSolids(), ...core });
const lots = net.lots, plain = lots.filter(l => !l.slug), grab = new Map(); let triangles = 0, calls = 0; const over = [];
const S3 = c => c <= .0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - .055;
for (const b of town.blocks.values()) {
  const x = (b.i + .5) * 256, z = (b.j + .5) * 256; for (let i = 0; i < 4; i++) town.update(0, { x, z }); const g = b.lv[1].group; if (!g) continue;
  calls += g.children.length; const mine = b.lots.map(i => lots[i]);
  for (const m of g.children) { const p = m.geometry.a.position.array, n = m.geometry.a.normal.array, c = m.geometry.a.color.array, I = m.geometry.i; triangles += I.length / 3;
    for (let q = 0; q < I.length; q += 3) { const [a, e, f] = [I[q] * 3, I[q + 1] * 3, I[q + 2] * 3], X = (p[a] + p[e] + p[f]) / 3, Z = (p[a + 2] + p[e + 2] + p[f + 2]) / 3; let l = null;
      for (const o of mine) { const dx = X - o.x, dz = Z - o.z; if (Math.abs(dx * o.c - dz * o.s2) <= o.w / 2 + .8 && Math.abs(dx * o.s2 + dz * o.c) <= o.d / 2 + 3) { l = o; break; } }
      if (!l) { over.push([X, Z]); continue; } if (l.slug) continue; let G = grab.get(l); if (!G) grab.set(l, G = { top: new Float32Array(34), fore: new Float32Array(34).fill(-99), wall: new Map(), roof: new Map(), tris: 0 }); G.tris++;
      const area = .5 * Math.hypot((p[e + 1] - p[a + 1]) * (p[f + 2] - p[a + 2]) - (p[e + 2] - p[a + 2]) * (p[f + 1] - p[a + 1]), (p[e + 2] - p[a + 2]) * (p[f] - p[a]) - (p[e] - p[a]) * (p[f + 2] - p[a + 2]), (p[e] - p[a]) * (p[f + 1] - p[a + 1]) - (p[e + 1] - p[a + 1]) * (p[f] - p[a]));
      const mat = m.name.slice(5), col = [c[a], c[a + 1], c[a + 2]].map(v => Math.round(S3(Math.min(1, v)) * 255)).join(); if (/^(path|leaves)$/.test(mat)) continue;
      if (Math.abs(n[a + 1]) < .3 && /siding|brick|stucco|shingles|planks|trim|concrete/.test(mat)) { const front = n[a] * l.s2 + n[a + 2] * l.c > .8 ? 1 : .15; G.wall.set(mat + '|' + col, (G.wall.get(mat + '|' + col) || 0) + area * front); } else if (n[a + 1] > .3) G.roof.set(mat + '|' + col, (G.roof.get(mat + '|' + col) || 0) + area);
      if (/^(decal|signs|glass|rail)$/.test(mat)) continue;
      // the outline: how high the building is over each meter of its lot, and how far forward its walls come, counted from the driveway side
      const us = [a, e, f].map(k => ((p[k] - l.x) * l.c - (p[k + 2] - l.z) * l.s2) * -(l.drive.side) + l.w / 2), y1 = Math.max(p[a + 1], p[e + 1], p[f + 1]) - l.base, v1 = Math.max(...[a, e, f].map(k => (p[k] - l.x) * l.s2 + (p[k + 2] - l.z) * l.c));
      for (let u = Math.max(0, Math.floor(Math.min(...us) + .3)); u <= Math.min(33, Math.floor(Math.max(...us) - .3)); u++) { if (y1 > G.top[u]) G.top[u] = y1; if (y1 > 2 && v1 > G.fore[u]) G.fore[u] = v1; } } } }
console.warn = warn; console.info = quiet;
const most = m => [...m].sort((a, b) => b[1] - a[1])[0]?.[0] || '', rgb = k => k.split('|')[1].split(',').map(Number);
const rows = plain.map(l => { const G = grab.get(l); if (!G) return null; const wall = most(G.wall), roof = most(G.roof); return { l, id: l.id, street: l.street, kind: l.kind, design: l.design, word: l.word, name: l.word !== undefined ? signs.WORDS[l.word].replace('\n', ' ') : '', flats: l.flats, look: l.look, wall, roof, high: +Math.max(...G.top).toFixed(1), G }; }).filter(Boolean);

// ---- who looks like whom ----
const gap = (a, b, k) => { let best = 9; for (const flip of [0, 1]) for (let s = -3; s <= 3; s++) { let e = 0, n = 0; for (let i = 0; i < 34; i++) { const j = (flip ? 33 - i : i) + s + (flip ? Math.round((a.l.w - 34)) : 0), p = a.G[k][i], q = j >= 0 && j < 34 ? b.G[k][j] : k === 'top' ? 0 : -99; if (k === 'fore' && (p < -50 || q < -50)) { if (p > -50 || q > -50) { e += 4; n++; } continue; } if (!p && !q) continue; e += (p - q) ** 2; n++; } if (n) best = Math.min(best, Math.sqrt(e / n)); } return best; };
const alike = [], same = [], kin = [];
for (let i = 0; i < rows.length; i++) for (let j = i + 1; j < rows.length; j++) { const a = rows[i], b = rows[j], d = Math.hypot(a.l.x - b.l.x, a.l.z - b.l.z); if (d > 150) continue; if (a.design === b.design && a.kind === 'house' && b.kind === 'house') kin.push([a, b, d]); if (Math.abs(a.high - b.high) > 1.2) continue;
  const w = Math.hypot(...rgb(a.wall).map((v, k) => v - rgb(b.wall)[k])) + (/brick/.test(a.wall) !== /brick/.test(b.wall) ? 40 : 0), shape = gap(a, b, 'top'); if (shape > .75) continue; const front = gap(a, b, 'fore'); if (front > 1.2) continue; same.push([a, b, d]); if (w < 30) alike.push([a, b, d]); }
const twins = {}; for (const r of rows) { const k = [r.design, r.wall, r.roof, r.high].join(' '); (twins[k] ||= []).push(r); }
const count = (list, f) => { const o = {}; for (const r of list) o[f(r)] = (o[f(r)] || 0) + 1; return o; };
const shops = rows.filter(r => r.word !== undefined && !r.flats && r.kind === 'shop'), seen = {}; let bad = 0; const fail = t => { bad++; console.log('FAIL ' + t); };
console.log(`${rows.length} ordinary buildings: ${rows.filter(r => r.kind === 'house').length} houses, ${shops.length} shops, ${rows.filter(r => r.flats).length} other`);
console.log('designs', JSON.stringify(count(rows, r => r.design)));
console.log(`triangles ${triangles}, meshes ${calls}, per ordinary building ${Math.round(rows.reduce((n, r) => n + r.G.tris, 0) / rows.length)} (most ${Math.max(...rows.map(r => r.G.tris))}), outside every lot ${over.length}`);
console.log(`houses of the same design within 150 m: ${kin.length} pairs, within 60 m: ${kin.filter(q => q[2] < 60).length}`);
console.log(`pairs within 150 m with the same shape: ${same.length}; the same shape and wall color: ${alike.length}`);
if (list) for (const [a, b, d] of alike) console.log(`  ${a.id} ${a.design} / ${b.id} ${b.design}, ${Math.round(d)} m apart on ${a.street || 'a side street'}, ${a.wall} / ${b.wall}, ${a.high} m / ${b.high} m`);
// ---- shops: one of each, and honest names ----
const flat = s => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(), data = fs.readdirSync(path.join(root, 'data')).filter(f => f.endsWith('.js')).map(f => flat(text('data/' + f).replace(/\\/g, ''))).join(' '), PLAIN = signs.PLAIN || new Set();
const signed = rows.filter(r => r.word !== undefined && r.flats).map(r => r.name); if (new Set(signed).size < signed.length) fail('two working buildings with the same sign');
for (const r of shops) { if (seen[r.name]) fail(`two shops called ${r.name}`); seen[r.name] = 1; if (!data.includes(flat(r.name)) && !PLAIN.has(r.word)) fail(`"${r.name}" is not in data/ and is not marked as a plain word`); }
const figs = signs.figureOf ? count(shops, r => signs.figureOf(r.word)) : {}; for (const f in figs) if (figs[f] > 1) fail(`${figs[f]} shops share roof figure ${f}`);
// ---- land use ----
const near = (r, slugs) => Math.min(...slugs.map(s => net.named[s] ? Math.hypot(net.named[s].x - r.l.x, net.named[s].z - r.l.z) : 1e9)), use = r => r.kind === 'house' ? 'home' : r.flats >= 5 ? 'work' : r.flats ? 'flats' : 'shop';
for (const slug of ['mansion', 'church', 'school', 'preschool', 'hospital', 'harbor', 'brewery', 'toy', 'cityhall', 'cemetery']) console.log('within 130 m of ' + slug + ':', JSON.stringify(count(rows.filter(r => near(r, [slug]) < 130), use)));
for (const r of rows) { const u = use(r); if (u === 'work' && r.word !== signs.GARAGE && near(r, ['harbor', 'brewery', 'toy']) > 330) fail(`lot ${r.id}: industry far from the harbor and brewery`); if (u !== 'home' && near(r, ['mansion']) < 330) fail(`lot ${r.id}: ${u} beside the mansion`); if (u === 'work' && near(r, ['church', 'school', 'preschool', 'hospital']) < 120) fail(`lot ${r.id}: industry beside a church, school, or hospital`); if (u === 'shop' && near(r, ['church', 'school', 'preschool', 'hospital', 'cemetery']) < 75) fail(`lot ${r.id}: ${r.name} beside a church, school, or hospital`); }
for (const [a, b, d] of alike) if (d < 150) fail(`lots ${a.id} and ${b.id} look alike, ${Math.round(d)} m apart (${a.design}, ${b.design})`);
for (const w of warns) fail(w);
if (list) for (const r of rows) console.log([r.id, r.street, use(r), r.design, r.name, r.wall, r.roof, r.high + ' m', JSON.stringify(r.look || {})].join(' ; '));
if (out) fs.writeFileSync(out, JSON.stringify(rows.map(({ l, G, ...r }) => ({ ...r, x: l.x, z: l.z, tris: G.tris }))));
console.log(bad ? bad + ' problems' : 'ok'); process.exitCode = bad ? 1 : 0;
