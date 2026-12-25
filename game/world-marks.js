// Paint and ironwork on the streets: center lines, edge lines, lane dashes, crosswalks, stop lines, manholes, and drains.
// Flat colored pieces lying a finger above the asphalt, one mesh per block of land. A stretch of street is painted
// the first time a block it runs through is wanted.
import { EDGE } from './world-net.js';

const WHITE = [.9, .9, .86], YELLOW = [.93, .68, .1], LIFT = .022;

// makeMarks(ctx, net, CH) returns { build(ci, cj) }, which gives { mesh, tris } for one block, or null where there is no paint.
export const makeMarks = (ctx, net, CH = 192) => {
  const { THREE } = ctx, { at, base, dist, outside } = net; let rnd = null;
  const tiles = new Map(); let pos = null, col = null, idx = null;
  const use = (x, z) => { const k = Math.floor(x / CH) * 4096 + Math.floor(z / CH); let t = tiles.get(k); if (!t) tiles.set(k, t = { pos: [], col: [], idx: [] }); ({ pos, col, idx } = t); };
  const vert = (x, z, c, k, lift) => { pos.push(x, base(x, z) + lift, z); col.push(c[0] * k, c[1] * k, c[2] * k); return pos.length / 3 - 1; };
  // a flat piece through points [x, z], facing up whichever way round they come
  const poly = (P, c, k = 1, lift = LIFT) => { let area = 0; for (let i = 1; i < P.length - 1; i++) area += (P[i][1] - P[0][1]) * (P[i + 1][0] - P[0][0]) - (P[i][0] - P[0][0]) * (P[i + 1][1] - P[0][1]);
    if (area < 0) P = [...P].reverse(); use(P[0][0], P[0][1]); const f = P.map(q => vert(q[0], q[1], c, k, lift)); for (let i = 1; i < f.length - 1; i++) idx.push(f[0], f[i], f[i + 1]); };
  const pt = (r, s, lat) => { const p = at(r, s); return [p.x + p.nx * lat, p.z + p.nz * lat]; };
  // a painted stripe along road r from s0 to s1, `lat` meters left of the center line
  const stripe = (r, s0, s1, lat, w, c, on = 0, off = 0) => {
    for (let s = s0; s < s1 - .2; s += on ? on + off : 1e9) { const e = on ? Math.min(s + on, s1) : s1, n = Math.max(1, Math.round((e - s) / 4)), k = .9 + rnd() * .14; let a = pt(r, s, lat - w / 2), b = pt(r, s, lat + w / 2);
      for (let i = 1; i <= n; i++) { const q = s + (e - s) * i / n, c2 = pt(r, q, lat - w / 2), d = pt(r, q, lat + w / 2); poly([a, b, d, c2], c, k); a = c2; b = d; } }
  };
  const box = (r, s0, s1, l0, l1, c, k, lift) => poly([pt(r, s0, l0), pt(r, s0, l1), pt(r, s1, l1), pt(r, s1, l0)], c, k, lift);
  const onRoad = (r, s, lat, room = .15) => { const q = pt(r, s, lat); return dist(q[0], q[1]) < -room; };

  // the stretches of every road between crossings, listed under each block they pass through
  const byBlock = new Map(); let count = 0;
  for (const r of net.roads) {
    let from = -1, wasJunction = !!r.join0;
    for (let s = 0; s <= r.len + 1; s++) {
      const p = at(r, Math.min(s, r.len)), far = outside(p.x, p.z) > EDGE + 70; let other = false;
      if (!far && s <= r.len) { const hit = net.scan(p.x, p.z); for (let m = 0; m < hit.found; m++) if (net.roads[hit.rid[m]] !== r && hit.rd[m] < .3) other = true; }
      const open = s <= r.len && !far && !other;
      if (open && from < 0) from = s;
      if (!open && from >= 0) { const run = { r, a: from, b: s - 1, ja: wasJunction, jb: other || (s > r.len && !!r.join1), seed: 977 + count++, done: false }, seen = new Set(); from = -1;
        for (let q = run.a; q < run.b + 8; q += 8) { const e = at(r, Math.min(q, run.b)), g = r.hw + 3; for (const i of [Math.floor((e.x - g) / CH), Math.floor((e.x + g) / CH)]) for (const j of [Math.floor((e.z - g) / CH), Math.floor((e.z + g) / CH)]) { const k = i * 4096 + j; if (seen.has(k)) continue; seen.add(k); byBlock.has(k) ? byBlock.get(k).push(run) : byBlock.set(k, [run]); } } }
      if (!open) wasJunction = other;
    }
  }
  const paint = run => { const { r, a, b, ja, jb } = run, hw = r.hw, big = r.w >= 20, mid = r.w >= 16; rnd = ctx.random(run.seed); run.done = true;
    {
      const A = a + (ja ? 8.4 : 0), Z = b - (jb ? 8.4 : 0); if (Z - A < 4) return;
      if (mid) { stripe(r, A, Z, .14, .11, YELLOW); stripe(r, A, Z, -.14, .11, YELLOW); } else stripe(r, A + 1, Z, 0, .13, YELLOW, 3, 4.5);
      if (big) for (const side of [-1, 1]) stripe(r, A + 2, Z, side * hw * .5, .12, WHITE, 3, 6);
      for (const side of [-1, 1]) stripe(r, A, Z, side * (hw - .5), .11, WHITE);
      for (const [j, s, dir] of [[ja, a, 1], [jb, b, -1]]) if (j && b - a > 18) {
        // zebra crossing, then the stop line for the lane coming in to the crossing
        for (let l = -hw + .7; l < hw - .9; l += .95) if (onRoad(r, s + dir * 4, l, .3) && onRoad(r, s + dir * 6.8, l + .5, .3)) box(r, s + dir * 4, s + dir * 6.8, l, l + .5, WHITE, .92 + rnd() * .1);
        box(r, s + dir * 7.5, s + dir * 7.95, dir * .3, dir * (hw - .5), WHITE, 1);
        // a drain in each gutter
        for (const side of [-1, 1]) { const s0 = s + dir * 9.6, l = side * (hw - .34); if (!onRoad(r, s0, side * (hw - .08), 0) || !onRoad(r, s0 + dir * .9, side * (hw - .08), 0)) continue;
          box(r, s0, s0 + dir * .9, l - .24, l + .24, [.1, .1, .11], 1, LIFT * .6);
          for (let k = 0; k < 4; k++) box(r, s0 + dir * (.1 + k * .22), s0 + dir * (.17 + k * .22), l - .2, l + .2, [.36, .36, .38], 1, LIFT * .8); }
      }
      // manholes now and then
      for (let s = A + 12 + rnd() * 40; s < Z - 10; s += 55 + rnd() * 70) { const l = (rnd() - .5) * hw * .9 + (rnd() < .5 ? -1 : 1) * 1.2, c = pt(r, s, l), ring = (rad, k, lift) => { const P = []; for (let i = 0; i < 12; i++) P.push([c[0] + Math.cos(i / 12 * 6.2832) * rad, c[1] + Math.sin(i / 12 * 6.2832) * rad]); poly(P, [1, 1, 1.03], k, lift); };
        ring(.47, .2, LIFT * .5); ring(.4, .38, LIFT * .7); ring(.3, .3, LIFT * .9); for (let k = -1; k <= 1; k++) poly([[c[0] - .2, c[1] + k * .13 - .025], [c[0] + .2, c[1] + k * .13 - .025], [c[0] + .2, c[1] + k * .13 + .025], [c[0] - .2, c[1] + k * .13 + .025]], [1, 1, 1], .2, LIFT); }
    }
  }
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }); mat.name = 'marks';
  const build = (ci, cj) => { const k = ci * 4096 + cj;
    for (const run of byBlock.get(k) || []) if (!run.done) paint(run); // after this nothing more can land in this block
    let t = tiles.get(k); if (!t) return null;
    if (!t.up) { t = { pos: new Float32Array(t.pos), col: new Float32Array(t.col), idx: t.pos.length / 3 > 65535 ? new Uint32Array(t.idx) : new Uint16Array(t.idx), up: new Float32Array(t.pos.length) }; for (let i = 1; i < t.up.length; i += 3) t.up[i] = 1; tiles.set(k, t); } // kept, so a block that comes back is not painted twice
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(t.pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(t.col, 3)); g.setAttribute('normal', new THREE.BufferAttribute(t.up, 3)); g.setIndex(new THREE.BufferAttribute(t.idx, 1)); g.computeBoundingSphere();
    const mesh = new THREE.Mesh(g, mat); mesh.name = 'marks'; mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; return { mesh, tris: t.idx.length / 3 };
  };
  return { build, runs: count };
};
