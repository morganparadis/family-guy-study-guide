// Dresses a cup circuit: the start line, themed arches, barriers across the side streets, corner boards, dirt tracks, boost strips, ramps, and item boxes.
// Every shape is our own. All of it is worked out when a race starts and merged into a few meshes, and take() removes the lot.
import { jump, CUT_W } from './cup-course.js';

const INK = '#15161a', SUN = '#ffd60a', RED = '#d2161e', WHITE = '#fff8e6';
// main and second color, the track's own ground, and the thing that blocks a side street: [width, height, depth]
const THEMES = {
  farm: { a: RED, b: WHITE, dirt: '#b07f49', rut: '#8e6236', block: [3.2, 1.25, 1.3] },
  city: { a: '#1d4ed8', b: SUN, dirt: '#6a6c74', rut: '#53555d', block: [3.4, 1, .7] },
  harbor: { a: '#0f8f8a', b: WHITE, dirt: '#b79a6c', rut: '#957b52', block: [3, 1.3, 1.2] },
  garden: { a: '#2f7d3a', b: '#ff8fbf', dirt: '#d9caa0', rut: '#bba97c', block: [3.4, 1.3, 1.1] },
};
let paint = null, light = null, earth = null; // the three materials, made once and kept. earth is for tracks and ramps: plowed, so snow hardly settles on it

export const buildDressing = (ctx, c) => {
  const { THREE, scene, solids, play } = ctx, heightAt = (x, z) => ctx.world.heightAt(x, z) || 0, T = THEMES[c.def.theme], K = new THREE.Color(), drops = [];
  // ---- writing boxes and flat shapes straight into arrays: at() says where the next ones stand ----
  const sheet = () => ({ pos: [], nor: [], col: [] }), solid = sheet(), glow = sheet(), track = sheet(); let out = solid, ox = 0, oy = 0, oz = 0, oc = 1, os = 0;
  const at = (x, z, h, y = heightAt(x, z)) => { ox = x; oy = y; oz = z; oc = Math.cos(h); os = Math.sin(h); };
  const vert = (p, n) => { out.pos.push(ox + p[0] * oc + p[2] * os, oy + p[1], oz - p[0] * os + p[2] * oc); out.nor.push(n[0] * oc + n[2] * os, n[1], -n[0] * os + n[2] * oc); out.col.push(K.r, K.g, K.b); };
  const quad = (a, b, d, e, n, color) => { K.set(color); const p = d[0] - a[0], q = d[1] - a[1], r = d[2] - a[2], s = e[0] - b[0], t = e[1] - b[1], u = e[2] - b[2], face = (q * u - r * t) * n[0] + (r * s - p * u) * n[1] + (p * t - q * s) * n[2]; for (const v of face >= 0 ? [a, b, d, a, d, e] : [a, d, b, a, e, d]) vert(v, n); }; // turned to face its normal, whichever way round it was given
  const box = (w, h, d, x, y, z, color) => { const a = x - w / 2, b = x + w / 2, e = y + h, f = z - d / 2, g = z + d / 2; // y is the bottom
    quad([a, y, g], [b, y, g], [b, e, g], [a, e, g], [0, 0, 1], color); quad([b, y, f], [a, y, f], [a, e, f], [b, e, f], [0, 0, -1], color); quad([b, y, g], [b, y, f], [b, e, f], [b, e, g], [1, 0, 0], color); quad([a, y, f], [a, y, g], [a, e, g], [a, e, f], [-1, 0, 0], color); quad([a, e, g], [b, e, g], [b, e, f], [a, e, f], [0, 1, 0], color); quad([a, y, f], [b, y, f], [b, y, g], [a, y, g], [0, -1, 0], color); };
  const wall = (x, z, hx, hz, rot, h) => { const b = solids.add({ x, z, hx, hz, rot, h }); drops.push(() => solids.remove(b)); };
  // a V that points up the road (or along a board), in the flat or standing
  const arrow = (x, y, z, w, l, color, up) => { const p = up ? (u, v) => [x + v, y + u, z] : (u, v) => [x + u, y, z + v], n = up ? [0, 0, 1] : [0, 1, 0]; for (const s of [-1, 1]) { const q = [p(0, l), p(0, l * .45), p(s * w, -l * .55), p(s * w, 0)]; if (up ? s < 0 : s > 0) q.reverse(); quad(q[0], q[1], q[2], q[3], n, color); } };

  // ---- arches ----
  const span = s => { const p = c.point(s); return [p.x, p.z, p.h, p.w + 1.5]; };
  const posts = (x, z, h, w) => { for (const s of [-1, 1]) wall(x + Math.cos(h) * w * s, z - Math.sin(h) * w * s, .45, .45, h, 7); };
  const flower = (x, y, z, r, petal) => { for (const f of [-1, 1]) { K.set(petal); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283, b = (i + .5) / 10 * 6.283, d = (i + 1) / 10 * 6.283, P = (t, q) => [x + Math.cos(t) * q * f, y + Math.sin(t) * q, z + f * .02]; for (const v of [P(a, r * .4), P(b, r), P(d, r * .4)]) vert(v, [0, 0, f]); } K.set('#6b3f1c'); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, b = (i + 1) / 8 * 6.283; for (const v of [[x, y, z + f * .04], [x + Math.cos(a) * r * .45 * f, y + Math.sin(a) * r * .45, z + f * .04], [x + Math.cos(b) * r * .45 * f, y + Math.sin(b) * r * .45, z + f * .04]]) vert(v, [0, 0, f]); } } };
  const bulbs = (w, y, z) => { out = glow; for (let i = -6; i <= 6; i++) box(.3, .3, .3, i / 6 * w, y, z, i % 2 ? SUN : '#fff'); out = solid; };
  const ARCH = {
    farm: w => { for (const s of [-1, 1]) { box(.6, 6.6, .6, s * w, -.3, 0, '#7a4d26'); box(.2, .24, 1.6, s * w, 3, 0, '#5f3a1b'); } box(w * 2 + 2, .9, .5, 0, 5.4, 0, T.a); box(w * 2 + 2.4, .22, .7, 0, 6.3, 0, T.b); box(w * 2 + 2.4, .22, .7, 0, 5.2, 0, T.b); for (let i = -3; i <= 3; i++) flower(i * w / 3.4, 5.9, i % 2 ? .4 : -.4, .95, SUN); },
    city: w => { for (const s of [-1, 1]) { box(.7, 6.8, .7, s * w, -.3, 0, INK); for (let y = 0; y < 5; y++) box(.76, .4, .76, s * w, .5 + y * 1.2, 0, y % 2 ? T.a : T.b); } box(w * 2 + 1, 1.3, .45, 0, 5.5, 0, INK); box(w * 2 + .6, .8, .5, 0, 5.75, 0, T.a); bulbs(w, 6.9, 0); bulbs(w, 5.2, 0); },
    harbor: w => { for (const s of [-1, 1]) { for (let y = 0; y < 7; y++) box(.7, 1, .7, s * w, y - .3, 0, y % 2 ? RED : WHITE); box(1, .3, 1, s * w, 6.7, 0, INK); out = glow; box(.55, .55, .55, s * w, 7, 0, SUN); out = solid; } for (let i = 0; i < 12; i++) { const u = (i + .5) / 6 - 1, y = 5.2 + u * u * 1.3; box(w / 6 + .1, .16, .16, u * w, y, 0, '#cbb07a'); if (i % 2) box(.5, .6, .5, u * w, y - .75, 0, i % 4 === 1 ? T.a : '#ff8a1f'); } },
    garden: w => { for (const s of [-1, 1]) { box(1.2, .5, 1.2, s * w, -.2, 0, '#e8e2d2'); box(.8, 5.6, .8, s * w, .3, 0, '#f7f3e8'); box(1.2, .35, 1.2, s * w, 5.5, 0, '#e8e2d2'); } box(w * 2 + 1.6, 1, 1, 0, 5.85, 0, T.a); for (let i = -7; i <= 7; i++) for (const f of [-1, 1]) box(.34, .34, .2, i / 7 * w, 6 + (i & 1) * .4, f * .55, i % 3 ? T.b : '#fff'); },
  };
  for (const a of c.arches) { const [x, z, h, w] = span(a.s); at(x, z, h); ARCH[c.def.theme](w); posts(x, z, h, w); }
  // the start: checks on a board and on the road
  { const [x, z, h, w] = span(0), n = Math.round(w * 2 / 1.1), cell = w * 2 / n; at(x, z, h); for (const s of [-1, 1]) { box(.8, 7.6, .8, s * w, -.3, 0, INK); for (let y = 0; y < 5; y++) box(.88, .6, .88, s * w, .7 + y * 1.3, 0, y % 2 ? T.a : T.b); } box(w * 2 + 1, 2.2, .5, 0, 5.9, 0, INK);
    for (let i = 0; i < n; i++) { for (let j = 0; j < 2; j++) box(cell, .94, .62, -w + cell * (i + .5), 6.06 + j * .94, 0, (i + j) % 2 ? '#fff' : INK); out = glow; if (i > 0 && i < n - 1) for (let j = 0; j < 3; j++) { const u = -w + cell * (i + .5), v = (j - 1) * .9, y = heightAt(x + u * oc + v * os, z - u * os + v * oc) - oy + .05; quad([u - cell / 2, y, v + .45], [u + cell / 2, y, v + .45], [u + cell / 2, y, v - .45], [u - cell / 2, y, v - .45], [0, 1, 0], (i + j) % 2 ? '#e9e9e9' : INK); } out = solid; } posts(x, z, h, w); }

  // ---- barriers wherever another street meets the course ----
  const [bw, bh, bd] = T.block, BLOCK = {
    farm: () => { box(bw, bh, bd, 0, 0, 0, '#dcb14a'); for (const u of [-.8, .8]) box(.1, bh + .04, bd + .04, u, 0, 0, '#a87a24'); },
    city: () => { box(bw, .35, bd + .3, 0, 0, 0, '#c9ccd2'); for (let i = 0; i < 5; i++) box(bw / 5, bh - .35, bd, (i - 2) * bw / 5, .35, 0, i % 2 ? T.a : '#fff'); },
    harbor: () => { box(1.4, bh, bd, -.75, 0, 0, '#a8713c'); box(1.44, .14, bd + .04, -.75, .5, 0, '#7a4d26'); box(1.2, 1.05, 1.1, .75, 0, 0, T.a); box(1.24, .16, 1.14, .75, .45, 0, WHITE); },
    garden: () => { box(bw, .35, bd + .15, 0, 0, 0, '#e8e2d2'); box(bw - .1, bh - .3, bd, 0, .3, 0, T.a); for (const u of [-1.2, 0, 1.2]) box(.3, .3, bd + .1, u, .8, 0, T.b); },
  }[c.def.theme];
  const set = []; for (let i = 0; i < c.n; i++) for (const s of [-1, 1]) { const h = c.H[i], w = c.W[i] + 2, x = c.X[i] - Math.cos(h) * w * s, z = c.Z[i] + Math.sin(h) * w * s;
    if (ctx.world.surfaceAt(x, z) !== 'road' || !c.clear(x, z, 1.3) || set.some(q => (q[0] - x) ** 2 + (q[1] - z) ** 2 < 11)) continue; set.push([x, z]); at(x, z, h + Math.PI / 2); BLOCK(); wall(x, z, bw / 2, bd / 2, h + Math.PI / 2, bh); }
  // boards on the outside of the sharp corners
  for (const q of c.corners) { const h = c.H[q.i], side = q.turn > 0 ? 1 : -1; for (const far of [3.6, 6]) { const w = c.W[q.i] * 1.3 + far, x = c.X[q.i] - Math.cos(h) * w * side, z = c.Z[q.i] + Math.sin(h) * w * side; if (!c.clear(x, z, 1.2)) continue; at(x, z, h - q.turn * .5 + Math.PI); for (const s of [-2, 2]) box(.2, 3, .2, s, -.2, 0, INK); box(6.2, 2.2, .24, 0, 2.3, 0, INK); box(5.8, 1.8, .3, 0, 2.5, 0, T.a); for (let i = -1; i <= 1; i++) arrow(i * 1.7, 3.4, .17, .62, side * .8, c.def.theme === 'garden' ? '#fff' : T.b === SUN ? SUN : '#fff', true); break; } }

  // ---- tracks across open land, with a rut down each side and little posts along the edge ----
  const ribbon = (pts, w, stakes) => { const cols = [-w, -w * .62, -w * .3, w * .3, w * .62, w], tint = [T.dirt, T.rut, T.dirt, T.rut, T.dirt], row = i => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (b[1] - a[1]) / l, nz = -(b[0] - a[0]) / l; return cols.map(k => { const x = pts[i][0] + nx * k, z = pts[i][1] + nz * k; return [x, heightAt(x, z) + .07, z]; }); };
    at(0, 0, 0, 0); out = track; let last = row(0); for (let i = 1; i < pts.length; i++) { const r = row(i); if (ctx.world.surfaceAt(pts[i][0], pts[i][1]) !== 'road') for (let k = 0; k < 5; k++) quad(last[k], last[k + 1], r[k + 1], r[k], [0, 1, 0], tint[k]); last = r;
      if (stakes && i % 7 === 0) for (const k of [0, 5]) { const [x, , z] = r[k]; if (ctx.world.surfaceAt(x, z) === 'grass' && c.clear(x, z, -.4)) { out = solid; at(x, z, 0); box(.16, .8, .16, 0, 0, 0, WHITE); box(.18, .2, .18, 0, .8, 0, T.a); at(0, 0, 0, 0); out = track; } } } };
  for (const d of c.dirt) ribbon(d.pts, d.w, true); ribbon(c.cut.pts, CUT_W * .7, false); out = solid;
  { const p = c.cut.pts[2], q = c.cut.pts[5]; if (p && q) for (const s of [-1, 1]) { const h = Math.atan2(q[0] - p[0], q[1] - p[1]), x = p[0] - Math.cos(h) * s * (CUT_W + .5), z = p[1] + Math.sin(h) * s * (CUT_W + .5); at(x, z, h); box(.24, 1.1, .24, 0, 0, 0, INK); out = glow; box(.32, .32, .32, 0, 1.1, 0, T.b); out = solid; } } // two small lamps are all that marks the shortcut
  // things in the way of a track are knocked flat now, quietly; the town puts them back later
  { const emit = play.emit; play.emit = () => {}; try { const lap = []; for (let i = 0; i < c.n; i++) lap.push([c.X[i], c.Z[i], c.W[i] - 1]); for (const [pts, w] of [...c.dirt.map(d => [d.pts, d.w]), [c.cut.pts, CUT_W], [lap, 0]]) for (let i = 0; i < pts.length; i += 2) { const [x, z] = pts[i]; if (w && ctx.world.surfaceAt(x, z) === 'road') continue; const r = w || pts[i][2]; for (const b of solids.near(x, z, r)) if (b.onHit && !b.car && !b.mission && Math.hypot(b.x - x, b.z - z) < r + .2) { try { b.onHit(16, 9, 9); } catch { /* it stays */ } } } } finally { play.emit = emit; } }

  // ---- ramps, boost strips ----
  for (const r of c.ramps) { const tx = Math.sin(r.h), tz = Math.cos(r.h), base = (x, z) => heightAt(x, z); const H = []; for (let i = 0; i <= 20; i++) { H.push([]); for (let j = 0; j <= 8; j++) { const u = -7 + i / 2, v = (j - 4) * .8, x = r.x + tx * u - tz * v, z = r.z + tz * u + tx * v; H[i].push([x, base(x, z) + jump(u, v) + .06, z]); } }
    out = track; at(0, 0, 0, 0); for (let i = 0; i < 20; i++) for (let j = 0; j < 8; j++) { const a = H[i][j], b = H[i + 1][j], d = H[i + 1][j + 1], e = H[i][j + 1], sl = (b[1] - a[1]) * 1.6, edge = j < 1 || j > 6; quad(a, b, d, e, [-tx * sl, 1, -tz * sl], edge ? INK : i >= 14 ? '#5a5d66' : (i >> 1) % 2 ? T.b : T.a); }
    drops.push(ctx.props.lift({ x: r.x, z: r.z, tx, tz, f: jump, r2: 90, kind: 'cup' })); }
  out = glow; for (const s of c.strips) { const n = 3, l = s.len / n; for (let k = 0; k < n; k++) { const p = c.point(s.s + (k - 1) * l, s.side), th = Math.sin(p.h), tc = Math.cos(p.h), lift = (u, v) => heightAt(p.x + u * tc + v * th, p.z - u * th + v * tc) - heightAt(p.x, p.z) + .06; at(p.x, p.z, p.h); const w = s.half, q = l / 2 - .06; quad([-w, lift(-w, q), q], [w, lift(w, q), q], [w, lift(w, -q), -q], [-w, lift(-w, -q), -q], [0, 1, 0], '#123a8c'); arrow(0, Math.max(lift(0, 0), lift(0, q), lift(w, 0), lift(-w, 0)) + .03, 0, w * .8, l * .6, k % 2 ? '#7be8ff' : SUN, false); } } out = solid;

  // ---- meshes ----
  paint ||= new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }); if (!earth) { earth = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }); earth.userData = { sky: [.12, .12, 0, 0] }; } light ||= new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, side: THREE.DoubleSide });
  const mesh = (s, m) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(s.pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(s.nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(s.col, 3)); const o = new THREE.Mesh(g, m); o.name = 'cup'; scene.add(o); drops.push(() => { scene.remove(o); g.dispose(); }); return o; };
  const main = mesh(solid, paint); const ground = mesh(track, earth); main.receiveShadow = ground.receiveShadow = true; mesh(glow, light);
  // the item boxes: the same tackle box the streets have
  const boxes = c.rows.flatMap(r => r.boxes), M = ctx.items?.meshes, spin = []; if (M) for (const src of [M.tackle, M.disc]) { const o = new THREE.InstancedMesh(src.geometry, src.material, boxes.length); o.frustumCulled = false; o.renderOrder = src.renderOrder; scene.add(o); spin.push(o); drops.push(() => { scene.remove(o); o.dispose(); }); }
  for (const b of boxes) b.y = heightAt(b.x, b.z); const O = new THREE.Object3D(); let clock = 0;
  const update = (dt, still, on) => { clock += dt; for (const [k, o] of spin.entries()) { let n = 0; if (on) for (const b of boxes) { if (b.back > 0) { if (!k) b.back -= dt; continue; } O.position.set(b.x, b.y + (k ? .08 : 1.15 + (still ? 0 : Math.sin(clock * 2.4 + b.x) * .13)), b.z); O.rotation.y = k || still ? 0 : clock * 1.3 + b.z; O.updateMatrix(); o.setMatrixAt(n++, O.matrix); } o.count = n; o.visible = n > 0; o.instanceMatrix.needsUpdate = true; } };
  return { boxes, update, tris: (solid.pos.length + glow.pos.length + track.pos.length) / 9, blocks: set.length, take() { for (const f of drops) f(); drops.length = 0; } };
};
