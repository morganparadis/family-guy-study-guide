// The ground mesh: one watertight sheet cut into asphalt, curb, sidewalk, driveway, and grass, made one block of land at a time.
// A grid of squares (small near the road edges, big elsewhere) is sliced along the field's contour lines,
// so streets merge cleanly where they meet and nothing overlaps or leaves a gap, inside a block or between two.
import { CURB, FACE, CURB_W, WALK, EDGE, PAD_SIDE, PAD_FRONT, FALL_FRONT, WATER } from './world-net.js';
import { makeWater } from './water.js';

const FLARE = .7;

// makeGround(ctx, net, CH, OUT) returns { group, has(ci, cj), build(ci, cj) }. build is a generator: it stops for breath after
// every 16 m square, and ends by returning { meshes, tris } for the block of CH meters whose corner is (ci * CH, cj * CH).
export const makeGround = (ctx, net, CH = 192, OUT = 176) => {
  const { THREE, look } = ctx, { town: B, dist, blend, base, slope, fade, rise, outside, wet, sink, land, BED } = net;
  const X0 = Math.floor((B.x0 - OUT) / 16) * 16, Z0 = Math.floor((B.z0 - OUT) / 16) * 16, X1 = Math.ceil((B.x1 + OUT) / 16) * 16, Z1 = Math.ceil((B.z1 + OUT) / 16) * 16; // where there is ground at all
  const key = (x, z) => (x + 16384) * 65536 + (z + 16384), isFar = (x, z) => outside(x, z) > EDGE + 14; // out there: no curbs, bigger squares
  const NAMES = ['asphalt', 'curb', 'sidewalk', 'grass', 'concrete'], ASPH = 0, CURBM = 1, WALKM = 2, GRASS = 3, DRIVE = 4;
  const wave = (x, z) => Math.sin(x * .071 + Math.sin(z * .053) * 1.7) * Math.sin(z * .063 + Math.sin(x * .047) * 1.3); // slow blotches, -1..1
  const fine = (x, z) => Math.sin(x * .93 + z * .31) * Math.sin(z * .77 - x * .43);
  const tinted = name => { const m = look.mat(name).clone(); m.vertexColors = true; m.needsUpdate = true; return m; }; // our own copy, so the shared one is untouched
  const mats = NAMES.map(tinted), water = ctx.water = makeWater(ctx, net), sea = water.material; sea.name = 'water'; // one moving material for all the water
  const group = new THREE.Group(); group.name = 'ground'; group.add(water.group);
  // a dark sheet far below, so a hairline between two squares can never show the sky
  const under = new THREE.Mesh(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#2c4a23' })); under.position.set((X0 + X1) / 2, -9, (Z0 + Z1) / 2); under.updateMatrix(); under.matrixAutoUpdate = false; group.add(under);
  // each lot's cut lines: [A, Bz, C] in world terms, which local axis it is constant on (0 = u along the street, 1 = v toward it), its value, and the stretch of the other axis it matters on
  const owned = new Map();
  for (const l of net.lots) {
    const c = Math.cos(l.rot), s = Math.sin(l.rot), U = (k, lo, hi) => [c, -s, -l.x * c + l.z * s - k, 0, k, lo, hi], V = (k, lo, hi) => [s, c, -l.x * s - l.z * c - k, 1, k, lo, hi], dv = l.drive;
    const w = l.w / 2, d = l.d / 2, f = d - PAD_FRONT + FALL_FRONT, a = dv.u - dv.w / 2, b = dv.u + dv.w / 2, far = d + WALK + 3;
    l.cuts = { lawn: [U(w, -d, f), U(-w, -d, f), V(-d, -w, w), V(f, -w, w), U(a, d - dv.len, far), U(b, d - dv.len, far), V(d - dv.len, a, b)], drive: [U(a, d - dv.len, far), U(b, d - dv.len, far), V(d - dv.len, a, b)], w, d, f,
      curb: [U(a, d - 1, far), U(b, d - 1, far), U(a - FLARE, d - 1, far), U(b + FLARE, d - 1, far)], c, s, R: Math.hypot(w, d) + WALK + 2 };
    const k = Math.floor(l.x / CH) * 4096 + Math.floor(l.z / CH); owned.has(k) ? owned.get(k).push(l) : owned.set(k, [l]); // a lot is meshed with the block its middle is in
  }
  const has = (ci, cj) => ci * CH < X1 && (ci + 1) * CH > X0 && cj * CH < Z1 && (cj + 1) * CH > Z0;
  const none = [];

  const build = function* (ci, cj) {
  const CX = ci * CH, CZ = cj * CH, mine = owned.get(ci * 4096 + cj) || none, rims = new Map(mine.map(l => [l, new Map()]));
  let wetHere = false; for (let x = CX - 16; x <= CX + CH + 16 && !wetHere; x += 16) for (let z = CZ - 16; z <= CZ + CH + 16; z += 16) if (wet(x, z) > 0) { wetHere = true; break; }

  // ---- the squares: this block's own, the ones outside it that touch one of its lots, and a ring round both so every shared edge is cut the same way from either side ----
  const corner = new Set(); let leaves = null;
  const visit = (x, z, s) => {
    const cx = x + s / 2, cz = z + s / 2, o = outside(cx, cz), far = o > EDGE + 14, min = far ? (o > EDGE + 40 ? 8 : 4) : 1;
    let split = s > (far ? 16 : 8);
    if (!split && s > min) { const d = dist(cx, cz), r = s * .7072, edge = d > -r - .2 && d < WALK + r + .2;
      if (s > 4) split = edge;
      else if (edge) { // 4 m squares do for straight curbs; bends get 2 m, tight corners 1 m
        const bend = Math.abs(d - (dist(x, z) + dist(x + s, z) + dist(x, z + s) + dist(x + s, z + s)) / 4);
        split = s === 4 ? bend > .012 || blend(cx, cz) > .02 : bend > .02 && blend(cx, cz) > .04; } }
    if (!split && s > 2) { const a = sink(cx, cz), b = sink(x, z), c = sink(x + s, z), d = sink(x, z + s), e = sink(x + s, z + s); split = (a + b + c + d + e > 0 && a * b * c * d * e < 1); } // banks curve, so they get 2 m squares
    if (split) { const h = s / 2; visit(x, z, h); visit(x + h, z, h); visit(x, z + h, h); visit(x + h, z + h, h); return; }
    leaves && leaves.push(x, z, s); corner.add(key(x, z)); corner.add(key(x + s, z)); corner.add(key(x, z + s)); corner.add(key(x + s, z + s));
  };
  const roots = new Map(), root = (x, z, mode) => { if (x < X0 || z < Z0 || x >= X1 || z >= Z1) return; const k = key(x, z), r = roots.get(k); if (!r) roots.set(k, { x, z, mode, leaves: mode ? [] : null }); else if (mode > r.mode) { r.mode = mode; r.leaves = []; } };
  for (let x = CX; x < CX + CH; x += 16) for (let z = CZ; z < CZ + CH; z += 16) root(x, z, 2);                                  // 2: meshed here
  for (const l of mine) { const R = l.cuts.R + 16; for (let x = Math.floor((l.x - R) / 16) * 16; x < l.x + R; x += 16) for (let z = Math.floor((l.z - R) / 16) * 16; z < l.z + R; z += 16) root(x, z, 1); } // 1: only looked at for where it meets a lot of ours
  for (const r of [...roots.values()]) for (let i = -16; i <= 16; i += 16) for (let j = -16; j <= 16; j += 16) root(r.x + i, r.z + j, 0);   // 0: only its corners matter
  { let n = 0; for (const r of roots.values()) { leaves = r.leaves; visit(r.x, r.z, 16); if (++n % 40 === 0) yield; } }
  const dAt = new Map(), vert = (x, z) => { const k = key(x, z); let q = dAt.get(k); if (q === undefined) dAt.set(k, q = [x, z, dist(x, z)]); return q; };

  // ---- output buffers, one per material ----
  const out = NAMES.map(() => ({ pos: [], nor: [], uv: [], col: [], idx: [], n: 0 })); let quiet = false;
  const sl = [0, 0];
  // the curb flattening from the driveways of the lots near this square
  const cutBy = (L, x, z) => { let best = 0; for (const l of L) { const px = x - l.x, pz = z - l.z, v = px * l.cuts.s + pz * l.cuts.c - l.d / 2; if (v < -1 || v > WALK + 3) continue; const w = 1 - (Math.abs(px * l.cuts.c - pz * l.cuts.s - l.drive.u) - l.drive.w / 2) / FLARE; if (w > best) best = w; } return best > 1 ? 1 : best; };
  const put = (m, P, band, lot, L) => {
    const n = P.length; if (n < 3 || quiet) return;
    let area = 0; for (let i = 1; i < n - 1; i++) area += (P[i][1] - P[0][1]) * (P[i + 1][0] - P[0][0]) - (P[i][0] - P[0][0]) * (P[i + 1][1] - P[0][1]);
    if (area < 1e-5) return;
    const o = out[m], first = o.n;
    for (let i = 0; i < n; i++) {
      const q = P[i], x = q[0], z = q[1], d = q[2]; let p = 0, r, g, b;
      if (q.length < 9) { q[3] = base(x, z); slope(x, z, sl); q[4] = sl[0]; q[5] = sl[1]; q[6] = wave(x, z); q[7] = fine(x, z); q[8] = wetHere ? sink(x, z, d) : 0; // worked out once per corner, however many pieces share it
        if (q[8] > 0) { q[3] += (BED - q[3]) * q[8]; q[4] = (land(x + .75, z) - land(x - .75, z)) / 1.5; q[5] = (land(x, z + .75) - land(x, z - .75)) / 1.5; } } // a bank or the bed
      let y = q[3]; sl[0] = q[4]; sl[1] = q[5];
      if (band === 4 && L.length) { p = net.pad(x, z); if (p > 0) { y += (net.padLot().base - y) * p; sl[0] *= 1 - p; sl[1] *= 1 - p; } }
      if (band) y += (band > 2 ? CURB : rise(d, L.length ? cutBy(L, x, z) : 0)) * fade(x, z);
      const l = 1 / Math.hypot(sl[0], 1, sl[1]); o.pos.push(x, y, z); o.nor.push(-sl[0] * l, l, -sl[1] * l); o.uv.push(x / 4, -z / 4);
      const w = q[6], f = q[7];
      if (m === GRASS) { const t = lot ? lot.tint : 0; if (!lot) p = 0; // mown lawns on the lots, rougher grass elsewhere
        r = (1 - p) * (.86 + .1 * w + .04 * f) + p * (.94 + .16 * t); g = (1 - p) * (.93 + .07 * w + .03 * f) + p * (1 + .06 * t); b = (1 - p) * (.8 + .1 * w) + p * (.84 + .2 * t);
        if (q[8] > 0) { const sand = Math.max(0, 1 - Math.abs(y - WATER - .2) / 1.3), deep = Math.max(0, Math.min(1, (WATER - y) / 1.2)); r *= (1 + .8 * sand) * (1 - .45 * deep); g *= (1 + .2 * sand) * (1 - .3 * deep); b *= (1 + .4 * sand) * (1 - .1 * deep); } } // sand at the waterline, dark under it
      else if (m === ASPH) { const e = d > -.01 ? .72 : d > -2.2 ? .93 : 1; r = g = b = e * (1 + .05 * w + .03 * f); }
      else if (m === DRIVE) { r = g = b = .93 + (lot ? lot.tint * .1 : 0) + .02 * f; }
      else if (m === CURBM) { r = g = b = band === 1 ? .88 : 1.04; }
      else { r = g = b = 1 + .04 * w + .02 * f; }
      o.col.push(r, g, b);
    }
    if (band === 1) { // the sloped curb face is flat shaded: one normal for the whole piece
      const q = o.pos, k = first * 3; let nx = 0, ny = 0, nz = 0;
      for (let i = 1; i < n - 1; i++) { const ax = q[k + i * 3] - q[k], ay = q[k + i * 3 + 1] - q[k + 1], az = q[k + i * 3 + 2] - q[k + 2], bx = q[k + i * 3 + 3] - q[k], by = q[k + i * 3 + 4] - q[k + 1], bz = q[k + i * 3 + 5] - q[k + 2]; nx += ay * bz - az * by; ny += az * bx - ax * bz; nz += ax * by - ay * bx; }
      const l = 1 / (Math.hypot(nx, ny, nz) || 1); for (let i = 0; i < n; i++) { o.nor[k + i * 3] = nx * l; o.nor[k + i * 3 + 1] = ny * l; o.nor[k + i * 3 + 2] = nz * l; } }
    for (let i = 1; i < n - 1; i++) o.idx.push(first, first + i, first + i + 1);
    o.n += n;
  };

  // ---- cutting ----
  const mid = (a, b, va, vb) => { // the point between a and b where the value crosses zero, the same from either side
    if (a[0] > b[0] || (a[0] === b[0] && a[1] > b[1])) { const t = a; a = b; b = t; const v = va; va = vb; vb = v; }
    const t = va / (va - vb); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  };
  let NEG = null, POS = null;
  const cutD = (P, t) => { // split by field level
    const n = P.length, neg = [], pos = [];
    for (let i = 0; i < n; i++) { const a = P[i], b = P[i + 1 === n ? 0 : i + 1], va = a[2] - t, vb = b[2] - t;
      if (va <= 0) neg.push(a); if (va >= 0) pos.push(a);
      if ((va < 0 && vb > 0) || (va > 0 && vb < 0)) { const m = mid(a, b, va, vb); m[2] = t; neg.push(m); pos.push(m); } }
    NEG = neg.length > 2 ? neg : null; POS = pos.length > 2 ? pos : null;
  };
  const cutL = (P, A, Bz, C) => { // split by the straight line A x + Bz z + C = 0
    const n = P.length, neg = [], pos = []; let any = 0;
    for (let i = 0; i < n; i++) { const a = P[i], b = P[i + 1 === n ? 0 : i + 1]; let va = A * a[0] + Bz * a[1] + C, vb = A * b[0] + Bz * b[1] + C;
      if (va > -1e-7 && va < 1e-7) va = 0; if (vb > -1e-7 && vb < 1e-7) vb = 0;
      if (va <= 0) neg.push(a); if (va >= 0) pos.push(a);
      if ((va < 0 && vb > 0) || (va > 0 && vb < 0)) { const m = mid(a, b, va, vb); neg.push(m); pos.push(m); any = 1; } }
    NEG = neg.length > 2 ? neg : null; POS = pos.length > 2 ? pos : null; return any;
  };
  const local = (l, x, z) => { const px = x - l.x, pz = z - l.z; return [px * l.cuts.c - pz * l.cuts.s, px * l.cuts.s + pz * l.cuts.c]; };
  const ext = [0, 0, 0, 0];
  const slice = (pieces, l, lines) => { // cut the pieces along a lot's lines, but only where each line means something
    const stack = pieces.map(Q => [Q, 0]), done = [], c = l.cuts.c, s = l.cuts.s;
    while (stack.length) { const [Q, from] = stack.pop(); let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9, hit = false;
      for (const q of Q) { const px = q[0] - l.x, pz = q[1] - l.z, u = px * c - pz * s, v = px * s + pz * c; if (u < u0) u0 = u; if (u > u1) u1 = u; if (v < v0) v0 = v; if (v > v1) v1 = v; }
      for (let i = from; i < lines.length; i++) { const ln = lines[i], a0 = ln[3] ? v0 : u0, a1 = ln[3] ? v1 : u1, b0 = ln[3] ? u0 : v0, b1 = ln[3] ? u1 : v1;
        if (ln[4] <= a0 + 1e-5 || ln[4] >= a1 - 1e-5 || b1 <= ln[5] + 1e-5 || b0 >= ln[6] - 1e-5) continue;
        cutL(Q, ln[0], ln[1], ln[2]); NEG && stack.push([NEG, i + 1]); POS && stack.push([POS, i + 1]); hit = true; break; }
      hit || done.push(Q); }
    return done;
  };
  const band = (P, k, L) => {
    if (quiet && k !== 4) return;
    if (k === 0) return put(ASPH, P, 0, null, L); if (k === 3) return put(WALKM, P, 3, null, L);
    if (!L.length) return put(k === 4 ? GRASS : CURBM, P, k, null, L);
    let pieces = [P]; for (const l of L) pieces = slice(pieces, l, k === 4 ? l.cuts.lawn : l.cuts.curb);
    for (const Q of pieces) {
      let x = 0, z = 0; for (const q of Q) { x += q[0]; z += q[1]; } x /= Q.length; z /= Q.length;
      let mat = k === 4 ? GRASS : CURBM, lot = null, inside = false;
      for (const l of L) { const [u, v] = local(l, x, z), dv = l.drive, on = Math.abs(u - dv.u) < dv.w / 2, c = l.cuts;
        if (k === 4) { if (Math.abs(u) < c.w && v > -c.d && v < c.f) { inside = true; break; } // the lot itself is meshed on its own, below
          if (on && v > l.d / 2 - dv.len && v < l.d / 2 + WALK + 3) { mat = DRIVE; lot = l; break; } if (Math.abs(u) < l.w / 2 && Math.abs(v) < l.d / 2) lot = l; }
        else if (on && v > l.d / 2 - 1 && v < l.d / 2 + WALK + 3) { mat = DRIVE; lot = l; break; } }
      if (inside) continue;
      if (k === 4) for (const l of L) { const c = l.cuts, rim = rims.get(l); if (rim) for (const q of Q) { const [u, v] = local(l, q[0], q[1]), e = 1e-6; // remember every corner that lands on a lot's rim
        if (Math.abs(u) <= c.w + e && v >= -c.d - e && v <= c.f + e && (Math.abs(Math.abs(u) - c.w) < e || Math.abs(v + c.d) < e || Math.abs(v - c.f) < e)) rim.set(Math.round(u * 2000) + ',' + Math.round(v * 2000), [u, v]); } }
      put(mat, Q, k, lot, L);
    }
  };
  const TN = [0, FACE, CURB_W, WALK], KN = [0, 1, 2, 3], TF = [0, WALK], KF = [0, 3];
  const tri = (a, b, c, L, far) => {
    const lo = Math.min(a[2], b[2], c[2]), hi = Math.max(a[2], b[2], c[2]), T = far ? TF : TN, K = far ? KF : KN;
    if (hi <= 0) return put(ASPH, [a, b, c], 0, null, L);
    if (lo >= WALK) return band([a, b, c], 4, L);
    let rest = [a, b, c];
    for (let k = 0; k < T.length && rest; k++) { if (hi <= T[k]) { band(rest, K[k], L); rest = null; break; } if (lo >= T[k]) continue; cutD(rest, T[k]); const up = POS; NEG && band(NEG, K[k], L); rest = up; }
    rest && band(rest, 4, L);
  };
  for (const R of roots.values()) if (R.mode) {
    const rx = R.x + 8, rz = R.z + 8; let RL = none; quiet = R.mode < 2; leaves = R.leaves;
    for (const l of net.lotsAt(rx, rz) || none) if (Math.max(Math.abs(rx - l.x), Math.abs(rz - l.z)) < 8 + l.cuts.R) (RL === none ? RL = [l] : RL).push(l);
    if (quiet && !RL.some(l => rims.has(l))) continue;
    for (let q = 0; q < leaves.length; q += 3) {
      const x = leaves[q], z = leaves[q + 1], s = leaves[q + 2], cx = x + s / 2, cz = z + s / 2, far = isFar(cx, cz);
      let L = RL; if (s < 16 && RL !== none) { L = none; for (const l of RL) if (Math.max(Math.abs(cx - l.x), Math.abs(cz - l.z)) < s / 2 + l.cuts.R) (L === none ? L = [l] : L).push(l); }
      if (quiet && L === none) continue;
      const ring = [vert(x, z)];
      for (let t = 1; t <= s; t++) if (t === s || corner.has(key(x, z + t))) ring.push(vert(x, z + t));
      for (let t = 1; t <= s; t++) if (t === s || corner.has(key(x + t, z + s))) ring.push(vert(x + t, z + s));
      for (let t = 1; t <= s; t++) if (t === s || corner.has(key(x + s, z + s - t))) ring.push(vert(x + s, z + s - t));
      for (let t = 1; t < s; t++) if (corner.has(key(x + s - t, z))) ring.push(vert(x + s - t, z));
      if (ring.length === 4) { if (Math.abs(ring[0][2] - ring[2][2]) <= Math.abs(ring[1][2] - ring[3][2])) { tri(ring[0], ring[1], ring[2], L, far); tri(ring[0], ring[2], ring[3], L, far); } else { tri(ring[0], ring[1], ring[3], L, far); tri(ring[1], ring[2], ring[3], L, far); } }
      else { const c = [cx, cz, dist(cx, cz)]; for (let i = 0; i < ring.length; i++) tri(c, ring[i], ring[(i + 1) % ring.length], L, far); }
    }
    yield;
  }
  quiet = false;
  // Each lot: a level pad, four banks down to the land around it, and its driveway, stitched to the rim corners found above.
  for (const l of mine) {
    const c = l.cuts, { w, d, f } = c, rimOf = rims.get(l), H = f + d, wi = w - PAD_SIDE, world = (u, v) => [l.x + u * c.c + v * c.s, l.z - u * c.s + v * c.c, 9];
    const turn = (u, v) => Math.abs(v + d) < 1e-6 && u < w - 1e-6 ? u + w : Math.abs(u - w) < 1e-6 && v < f - 1e-6 ? 2 * w + v + d : Math.abs(v - f) < 1e-6 && u > -w + 1e-6 ? 2 * w + H + w - u : 4 * w + H + f - v; // how far round the rim, from the back left corner
    for (const [u, v] of [[-w, -d], [w, -d], [w, f], [-w, f]]) rimOf.set(Math.round(u * 2000) + ',' + Math.round(v * 2000), [u, v]);
    const rim = [...rimOf.values()].map(q => [turn(q[0], q[1]), q[0], q[1]]).sort((a, b) => a[0] - b[0]), stops = [0, 2 * w, 2 * w + H, 4 * w + H, 4 * w + 2 * H];
    // each bank is a strip from the rim to the pad edge straight across from it, so it follows the land along its whole length
    const tris = [], edge = [], lo = [-wi, -d + PAD_SIDE, -wi, -d + PAD_SIDE], hi = [wi, d - PAD_FRONT, wi, d - PAD_FRONT], clamp = (t, k) => Math.max(lo[k], Math.min(hi[k], t));
    const across = (q, k) => k === 0 ? [clamp(q[0], 0), -d + PAD_SIDE] : k === 1 ? [wi, clamp(q[1], 1)] : k === 2 ? [clamp(q[0], 2), d - PAD_FRONT] : [-wi, clamp(q[1], 3)];
    for (let k = 0; k < 4; k++) { const o = rim.filter(q => q[0] >= stops[k] - 1e-6 && q[0] <= stops[k + 1] + 1e-6).map(q => [q[1], q[2]]); if (k === 3) o.push([-w, -d]);
      const i = o.map(q => across(q, k)); for (let j = 0; j < o.length - 1; j++) { tris.push([o[j], o[j + 1], i[j + 1]]); if (Math.hypot(i[j][0] - i[j + 1][0], i[j][1] - i[j + 1][1]) > 1e-9) { tris.push([o[j], i[j + 1], i[j]]); edge.push([i[j], i[j + 1]]); } } }
    const mid = [0, (PAD_SIDE - PAD_FRONT) / 2]; for (const [p, q] of edge) tris.push([mid, p, q]); // the level pad, fanned from its middle
    for (const t of tris) { let P = t.map(q => world(q[0], q[1])); if ((P[1][1] - P[0][1]) * (P[2][0] - P[0][0]) - (P[1][0] - P[0][0]) * (P[2][1] - P[0][1]) < 0) P.reverse();
      for (const Q of slice([P], l, c.drive)) { let x = 0, z = 0; for (const q of Q) { x += q[0]; z += q[1]; } const [u, v] = local(l, x / Q.length, z / Q.length);
        put(Math.abs(u - l.drive.u) < l.drive.w / 2 && v > l.d / 2 - l.drive.len ? DRIVE : GRASS, Q, 4, l, [l]); } }
    yield;
  }

  // ---- meshes ----
  const meshes = []; let tris = 0;
  out.forEach((o, i) => {
    if (!o.n) return; const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(o.pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(o.nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(o.uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(o.col, 3));
    g.setIndex(o.n > 65535 ? new THREE.Uint32BufferAttribute(o.idx, 1) : new THREE.Uint16BufferAttribute(o.idx, 1)); g.computeBoundingSphere();
    const mesh = new THREE.Mesh(g, mats[i]); mesh.name = NAMES[i]; mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; meshes.push(mesh); tris += o.idx.length / 3;
  });
  if (wetHere) { // the water: one flat sheet over the whole block; the land hides it wherever it is dry
    const g = new THREE.PlaneGeometry(CH, CH).rotateX(-Math.PI / 2).translate(CX + CH / 2, WATER, CZ + CH / 2); g.computeBoundingSphere();
    const mesh = new THREE.Mesh(g, sea); mesh.name = 'water'; mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; meshes.push(mesh); tris += 2; }
  return { meshes, tris };
  };
  return { group, has, build, box: { X0, Z0, X1, Z1 } };
};
