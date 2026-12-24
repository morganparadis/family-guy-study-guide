// The lane network: one lane each way along every street, joined by smooth turns at the corners.
// makeGraph(ctx) reads the streets from ctx.world.net and returns:
//   near(x, z, out?)            the closest spot on a lane: { x, z, heading, d (meters away), edge, t (meters along edge), road }
//   route(ax, az, bx, bz, o?)   a list of [x, z] along the lanes from a to b. o.heading prefers leaving the way you already face.
//   length(route)               its length in meters
//   at(edge, t, out)            point and direction at t meters along an edge: out = { x, z, dx, dz, i }
//   prep(node)                  works out which turns cross at a corner (node.clash, node.until, lane.hold, lane.clear); call it before using them
//   edges, lanes, nodes         the raw network, for traffic and tests
// An edge is { id, kind: 'lane'|'turn', pts [x0, z0, x1, z1, ...], cum, len, from, to, next [edges], speed, lim, road, w, turn }.
// Plain math, no three.js. heading 0 faces +z and grows toward +x, like everything else.

const PAD = 13;          // lanes run this far past the built area, short of the road-closed barriers
const MIN_ARM = 16;      // a stub shorter than this past a corner is not worth a lane
const CELL = 24;

export const makeGraph = ctx => {
  const net = ctx.world?.net; if (!net) throw new Error('traffic graph needs ctx.world.net');
  const B = net.B, R = { x0: B.x0 - PAD, x1: B.x1 + PAD, z0: B.z0 - PAD, z1: B.z1 + PAD };
  const inside = (x, z) => x > R.x0 && x < R.x1 && z > R.z0 && z < R.z1;

  // ---- 1. the part of each street inside the area ----
  const pieces = [];
  for (const r of net.roads) {
    let run = null;
    const open = cut => { run = { road: r, p: [], s: [], cut0: cut, cut1: false, at: [] }; };
    const shut = cut => { run.cut1 = cut; if (run.s[run.s.length - 1] - run.s[0] > 30) { run.id = pieces.length; pieces.push(run); } run = null; };
    for (let i = 0; i < r.pts.length; i++) {
      const [x, z] = r.pts[i], inn = inside(x, z);
      if (i) {
        const [px, pz] = r.pts[i - 1];
        if (inside(px, pz) !== inn) { // find where the street crosses the edge
          let lo = 0, hi = 1; for (let k = 0; k < 18; k++) { const m = (lo + hi) / 2; inside(px + (x - px) * m, pz + (z - pz) * m) === inn ? hi = m : lo = m; }
          const t = inn ? hi : lo, cx = px + (x - px) * t, cz = pz + (z - pz) * t, cs = r.s[i - 1] + (r.s[i] - r.s[i - 1]) * t;
          if (inn) { open(true); run.p.push([cx, cz]); run.s.push(cs); } else { run.p.push([cx, cz]); run.s.push(cs); shut(true); }
        }
      }
      if (inn) { if (!run) open(false); if (!run.s.length || r.s[i] - run.s[run.s.length - 1] > .05) { run.p.push([x, z]); run.s.push(r.s[i]); } }
    }
    if (run) shut(false);
  }
  for (const P of pieces) { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const [x, z] of P.p) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); } P.box = [x0, x1, z0, z1]; }
  // center line of a piece at road distance s: [x, z, tx, tz]
  const center = (P, s) => {
    const S = P.s, n = S.length; s = Math.max(S[0], Math.min(S[n - 1], s)); let lo = 0, hi = n - 1; while (hi - lo > 1) { const m = lo + hi >> 1; S[m] <= s ? lo = m : hi = m; }
    const a = P.p[lo], b = P.p[hi], L = S[hi] - S[lo] || 1, t = (s - S[lo]) / L, dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1;
    return [a[0] + dx * t, a[1] + dz * t, dx / l, dz / l];
  };
  // distance from a point to a piece's center line, and where along it: [d, s]
  // lo and hi, when given, are the stretch of the piece (in road distance) worth looking at: a long street is not walked end to end
  const toPiece = (P, x, z, lo = -1e9, hi = 1e9) => {
    let best = 1e9, bs = 0, i0 = 1; const S = P.s, n = P.p.length;
    if (lo > S[0]) { let a = 0, b = n - 1; while (b - a > 1) { const m = a + b >> 1; S[m] <= lo ? a = m : b = m; } i0 = Math.max(1, a); }
    for (let i = i0; i < n && S[i - 1] <= hi; i++) { const a = P.p[i - 1], b = P.p[i], ux = b[0] - a[0], uz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * ux + (z - a[1]) * uz) / (ux * ux + uz * uz || 1))), d = Math.hypot(x - a[0] - ux * t, z - a[1] - uz * t);
      if (d < best) { best = d; bs = P.s[i - 1] + (P.s[i] - P.s[i - 1]) * t; } }
    return [best, bs];
  };

  // ---- 2. where streets meet ----
  const marks = []; // { P, s, x, z, g }: a street touches a corner here
  const parent = []; const find = i => { while (parent[i] !== i) i = parent[i] = parent[parent[i]]; return i; }, join = (a, b) => { parent[find(a)] = find(b); };
  const mark = (P, s, x, z) => { marks.push({ P, s, x, z }); parent.push(marks.length - 1); return marks.length - 1; };
  for (let a = 0; a < pieces.length; a++) for (let b = a + 1; b < pieces.length; b++) {
    const A = pieces[a], C = pieces[b]; if (A.road === C.road || A.box[0] > C.box[1] || C.box[0] > A.box[1] || A.box[2] > C.box[3] || C.box[2] > A.box[3]) continue;
    for (let i = 1; i < A.p.length; i++) { const p = A.p[i - 1], p2 = A.p[i], rx = p2[0] - p[0], rz = p2[1] - p[1], lx = Math.min(p[0], p2[0]), hx = Math.max(p[0], p2[0]), lz = Math.min(p[1], p2[1]), hz = Math.max(p[1], p2[1]);
      if (lx > C.box[1] || hx < C.box[0] || lz > C.box[3] || hz < C.box[2]) continue;
      for (let j = 1; j < C.p.length; j++) { const q = C.p[j - 1], q2 = C.p[j]; if (Math.min(q[0], q2[0]) > hx || Math.max(q[0], q2[0]) < lx || Math.min(q[1], q2[1]) > hz || Math.max(q[1], q2[1]) < lz) continue;
        const sx = q2[0] - q[0], sz = q2[1] - q[1], den = rx * sz - rz * sx; if (Math.abs(den) < 1e-9) continue;
        const t = ((q[0] - p[0]) * sz - (q[1] - p[1]) * sx) / den, u = ((q[0] - p[0]) * rz - (q[1] - p[1]) * rx) / den; if (t < 0 || t >= 1 || u < 0 || u >= 1) continue;
        const x = p[0] + rx * t, z = p[1] + rz * t; join(mark(A, A.s[i - 1] + (A.s[i] - A.s[i - 1]) * t, x, z), mark(C, C.s[j - 1] + (C.s[j] - C.s[j - 1]) * u, x, z)); } }
  }
  // a street that ends on another one
  for (const P of pieces) for (const end of [0, 1]) {
    if (end ? P.cut1 : P.cut0) continue; const n = P.p.length - 1, e = P.p[end ? n : 0], es = P.s[end ? n : 0];
    if (marks.some(m => m.P === P && Math.abs(m.s - es) < 20)) continue; // it already crosses something right here
    let best = null; for (const O of pieces) { if (O.road === P.road) continue; const m = O.road.hw + P.road.hw + 4; if (e[0] < O.box[0] - m || e[0] > O.box[1] + m || e[1] < O.box[2] - m || e[1] > O.box[3] + m) continue; const [d, s] = toPiece(O, e[0], e[1]); if (d < O.road.hw + P.road.hw + 4 && (!best || d < best[1])) best = [O, d, s]; }
    if (best) { const c = center(best[0], best[2]); join(mark(P, es, c[0], c[1]), mark(best[0], best[2], c[0], c[1])); }
  }
  // corners that sit on top of each other are one corner
  for (let i = 0; i < marks.length; i++) for (let j = i + 1; j < marks.length; j++) { const a = marks[i], b = marks[j];
    if (Math.hypot(a.x - b.x, a.z - b.z) < 9 || (a.P === b.P && Math.abs(a.s - b.s) < 26)) join(i, j); }

  let nodes = [];
  const build = () => { nodes = []; const byGroup = new Map(); for (const P of pieces) P.at = [];
  marks.forEach((m, i) => { const g = find(i); let N = byGroup.get(g); if (!N) { N = { id: nodes.length, x: 0, z: 0, n: 0, kind: 'corner', arms: [], ins: [], outs: [], owner: null, line: [], pieces: [] }; byGroup.set(g, N); nodes.push(N); }
    if (!N.pieces.includes(m.P)) N.pieces.push(m.P);
    N.x += m.x; N.z += m.z; N.n++; let on = m.P.at.find(q => q.node === N); if (!on) m.P.at.push(on = { node: N, lo: m.s, hi: m.s, m: i }); on.lo = Math.min(on.lo, m.s); on.hi = Math.max(on.hi, m.s); });
  for (const N of nodes) { N.x /= N.n; N.z /= N.n; }
  // ends of streets: a place to turn round
  for (const P of pieces) {
    P.at.sort((a, b) => a.lo - b.lo); const s0 = P.s[0], s1 = P.s[P.s.length - 1];
    const cap = (s, cut) => { const c = center(P, s), N = { id: nodes.length, x: c[0], z: c[1], kind: cut ? 'gate' : 'end', arms: [], ins: [], outs: [], owner: null, line: [], pieces: [P] }; nodes.push(N); return { node: N, lo: s, hi: s, cap: true }; };
    if (!P.at.length || P.at[0].lo - s0 > MIN_ARM) P.at.unshift(cap(s0, P.cut0));
    if (P.at[P.at.length - 1].cap ? P.at.length === 1 : s1 - P.at[P.at.length - 1].hi > MIN_ARM) P.at.push(cap(s1, P.cut1));
  }
  };
  build();

  // ---- 3. lanes between the corners ----
  const edges = [], lanes = [];
  const offOf = r => Math.min(r.hw * .47, r.hw - 1.6), speedOf = r => r.w >= 30 ? 17 : r.w >= 20 ? 13.5 : r.w >= 15 ? 10.5 : 9.5;
  // how far from a corner along P (stepping by dir) the lanes are clear of the crossing streets
  const clearAt = (P, on, dir, limit) => {
    const N = on.node, off = offOf(P.road), s0 = dir > 0 ? on.hi : on.lo; if (on.cap) return s0 + dir * Math.min(limit, off + .8);
    const others = []; for (const O of N.pieces) if (O !== P && O.road !== P.road) { const q = O.at.find(q => q.node === N); others.push([O, q.lo - limit - 40, q.hi + limit + 40]); }
    for (let d = 0; d < limit; d += .75) { const c = center(P, s0 + dir * d); let ok = true;
      for (const [O, lo, hi] of others) for (const k of [-1, 1]) { if (toPiece(O, c[0] - c[3] * off * k, c[1] + c[2] * off * k, lo, hi)[0] < O.road.hw + 1.4) { ok = false; break; } }
      if (ok) return s0 + dir * d; }
    return s0 + dir * limit;
  };
  // Two corners so close that no lane fits between them clear of the crossing streets (a wide street crossed at a slant, with a side street
  // joining a few meters on) are one corner: otherwise the short lane between them lies across the other street's lanes and cars meet on it.
  for (let round = 0; round < 5; round++) { let joined = false;
    for (const P of pieces) for (let i = 1; i < P.at.length; i++) { const a = P.at[i - 1], b = P.at[i], span = b.lo - a.hi; if (a.cap || b.cap || span > 35 || find(a.m) === find(b.m)) continue; // (farther apart than that they stay two corners: one corner 100 m across has turns that leave the road)
      if (clearAt(P, b, -1, span) - clearAt(P, a, 1, span) < 9) { join(a.m, b.m); joined = true; } }
    if (!joined) break; build(); }
  const finish = e => { // lengths, speed limits for bends, and a slot in the list
    const n = e.pts.length / 2; e.cum = new Float32Array(n); for (let i = 1; i < n; i++) e.cum[i] = e.cum[i - 1] + Math.hypot(e.pts[i * 2] - e.pts[i * 2 - 2], e.pts[i * 2 + 1] - e.pts[i * 2 - 1]);
    e.len = e.cum[n - 1]; e.lim = new Float32Array(n).fill(e.speed);
    for (let i = 1; i < n - 1; i++) { const ax = e.pts[i * 2] - e.pts[i * 2 - 2], az = e.pts[i * 2 + 1] - e.pts[i * 2 - 1], bx = e.pts[i * 2 + 2] - e.pts[i * 2], bz = e.pts[i * 2 + 3] - e.pts[i * 2 + 1];
      const bend = Math.abs(Math.atan2(ax * bz - az * bx, ax * bx + az * bz)) / ((Math.hypot(ax, az) + Math.hypot(bx, bz)) / 2 || 1); if (bend > 1e-4) e.lim[i] = Math.min(e.speed, Math.max(3.2, Math.sqrt(2.6 / bend))); }
    e.lim[0] = Math.min(e.lim[0], e.lim[1] ?? e.speed); e.lim[n - 1] = Math.min(e.lim[n - 1], e.lim[n - 2] ?? e.speed);
    for (let i = n - 2; i >= 0; i--) e.lim[i] = Math.min(e.lim[i], Math.sqrt(e.lim[i + 1] ** 2 + 2 * 2.4 * (e.cum[i + 1] - e.cum[i]))); // room to slow down for the bend
    e.id = edges.length; e.next = []; e.cars = []; edges.push(e); return e;
  };
  const lane = (P, sa, sb, from, to) => { // from sa to sb along P (either way), keeping right
    const r = P.road, off = offOf(r), dir = sb > sa ? 1 : -1, ss = [sa]; for (const s of dir > 0 ? P.s : [...P.s].reverse()) if ((s - sa) * dir > .6 && (sb - s) * dir > .6) ss.push(s); ss.push(sb);
    const pts = []; for (const s of ss) { const c = center(P, s), tx = c[2] * dir, tz = c[3] * dir; pts.push(c[0] - tz * off, c[1] + tx * off); }
    const run = Math.abs(sb - sa), top = run < 45 ? Math.min(speedOf(r), Math.max(5, Math.sqrt(4.8 * Math.max(3, run - 7)))) : speedOf(r); // on a short stretch between two corners, no faster than a car can stop from before the next one
    const e = finish({ kind: 'lane', pts: Float32Array.from(pts), from, to, speed: top, road: r.name || '', w: r.w, roadId: r.id, piece: P, turn: 0 }); lanes.push(e); from.outs.push(e); to.ins.push(e); return e;
  };
  for (const P of pieces) for (let i = 1; i < P.at.length; i++) {
    const a = P.at[i - 1], b = P.at[i], span = b.lo - a.hi, half = Math.max(1, span * .42);
    let sa = clearAt(P, a, 1, half), sb = clearAt(P, b, -1, half); if (sb - sa < 2) { const m = (sa + sb) / 2; sa = m - 1; sb = m + 1; }
    const f = lane(P, sa, sb, a.node, b.node), g = lane(P, sb, sa, b.node, a.node); f.twin = g; g.twin = f;
    a.node.arms.push({ P, dir: 1 }); b.node.arms.push({ P, dir: -1 });
  }

  // ---- 4. turns at the corners ----
  const endDir = (e, last) => { const n = e.pts.length / 2, i = last ? n - 1 : 1, dx = e.pts[i * 2] - e.pts[i * 2 - 2], dz = e.pts[i * 2 + 1] - e.pts[i * 2 - 1], l = Math.hypot(dx, dz) || 1; return [dx / l, dz / l]; };
  for (const N of nodes) {
    // the main street goes straight through without stopping; every other way in stops
    const through = N.arms.filter(a => N.arms.some(b => b !== a && b.P.road === a.P.road)), widest = Math.max(0, ...through.map(a => a.P.road.w));
    const main = through.filter(a => a.P.road.w === widest), mainRoad = main.length === 2 && N.arms.length > 2 ? main[0].P.road : null;
    N.main = mainRoad ? mainRoad.name || 'main' : '';
    for (const a of N.ins) {
      const n = a.pts.length / 2, ax = a.pts[n * 2 - 2], az = a.pts[n * 2 - 1], [atx, atz] = endDir(a, true);
      for (const b of N.outs) {
        if (b === a.twin && N.outs.length > 1) continue; // no turning round at a corner
        const bx = b.pts[0], bz = b.pts[1], [btx, btz] = endDir(b, false), d = Math.hypot(bx - ax, bz - az), ang = Math.atan2(atx * btz - atz * btx, atx * btx + atz * btz), th = Math.abs(ang);
        const k0 = d * (th < .05 ? 1 / 3 : 2 / 3 * Math.tan(th / 4) / Math.sin(th / 2)), steps = Math.max(4, Math.ceil(d / 1.2 + th * 4));
        let pts = null, worst = 1e9;
        for (const [m, pull] of th < .35 ? [[1, 0]] : [[1, 0], [1.3, 0], [1.6, 0], [1.9, 0], [2.3, 0], [2.7, 0], [.75, 0], [.55, 0], [.35, 0], [1, .5], [1, 1], [.6, 1], [1.5, 1]]) { // a wider or tighter sweep, or one pulled toward the middle of the corner, if the plain one clips the curb
          const k = k0 * m, c1x = ax + atx * k + (N.x - ax - atx * k) * pull, c1z = az + atz * k + (N.z - az - atz * k) * pull, c2x = bx - btx * k + (N.x - bx + btx * k) * pull, c2z = bz - btz * k + (N.z - bz + btz * k) * pull, list = []; let w = -1e9;
          for (let i = 0; i <= steps; i++) { const t = i / steps, u = 1 - t, w0 = u * u * u, w1 = 3 * u * u * t, w2 = 3 * u * t * t, w3 = t * t * t, x = w0 * ax + w1 * c1x + w2 * c2x + w3 * bx, z = w0 * az + w1 * c1z + w2 * c2z + w3 * bz; list.push(x, z); w = Math.max(w, net.dist(x, z)); }
          if (w < worst - .05) { worst = w; pts = list; } if (worst < -1.1) break;
        }
        // turn: 1 right, -1 left, 0 straight on
        let run = 0; for (let i = 2; i < pts.length; i += 2) run += Math.hypot(pts[i] - pts[i - 2], pts[i + 1] - pts[i - 1]); // a long sweep across a wide corner is taken faster than a tight turn, so it does not hold the corner up
        const t = finish({ kind: 'turn', pts: Float32Array.from(pts), from: N, to: N, node: N, speed: th < .35 ? Math.min(a.speed, b.speed) : run > 30 ? Math.min(a.speed, b.speed, 7.5 + (run - 30) * .1) : 7.5, road: b.road, w: b.w, turn: th < .35 ? 0 : ang > 0 ? 1 : -1, uturn: b === a.twin });
        t.next.push(b); a.next.push(t); t.into = b;
        t.stop = N.kind === 'corner' && !(mainRoad && a.piece.road === mainRoad && b.piece.road === mainRoad);
      }
      a.stop = a.next.some(t => t.stop);
    }
  }
  // a lane with street works or anything else standing in it is closed to traffic (the player can still be routed down it)
  for (const e of lanes) {
    e.closed = !e.next.length;
    if (ctx.solids) for (let i = 0; i < e.pts.length && !e.closed; i += 2) for (const b of ctx.solids.near(e.pts[i], e.pts[i + 1], 1.4)) {
      if (b.h < .5 || b.car) continue; const c = Math.cos(b.rot || 0), s = Math.sin(b.rot || 0), dx = e.pts[i] - b.x, dz = e.pts[i + 1] - b.z;
      if (Math.abs(dx * c - dz * s) < b.hx + 1.25 && Math.abs(dx * s + dz * c) < b.hz + 1.25) { e.closed = true; break; } }
  }

  // ---- 5. finding the nearest lane ----
  const grid = new Map();
  for (const e of lanes) for (let i = 1; i < e.pts.length / 2; i++) {
    const ax = e.pts[i * 2 - 2], az = e.pts[i * 2 - 1], bx = e.pts[i * 2], bz = e.pts[i * 2 + 1];
    for (let cx = Math.floor(Math.min(ax, bx) / CELL); cx <= Math.floor(Math.max(ax, bx) / CELL); cx++) for (let cz = Math.floor(Math.min(az, bz) / CELL); cz <= Math.floor(Math.max(az, bz) / CELL); cz++) { const key = cx * 4096 + cz; let l = grid.get(key); if (!l) grid.set(key, l = []); l.push(e.id, i); }
  }
  const hit = { d: 0, e: null, t: 0, x: 0, z: 0, i: 0 };
  // the closest lane spot to (x, z). want(e) may turn lanes down. Fills `hit`; returns false if nothing is within reach.
  const closest = (x, z, want, reach = 400) => {
    const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL); hit.d = 1e9; hit.e = null;
    for (let ring = 0; ring * CELL < reach + CELL; ring++) {
      if (hit.e && (ring - 1) * CELL > hit.d) break;
      for (let i = cx - ring; i <= cx + ring; i++) for (let j = cz - ring; j <= cz + ring; j++) {
        if (Math.max(Math.abs(i - cx), Math.abs(j - cz)) !== ring) continue; const l = grid.get(i * 4096 + j); if (!l) continue;
        for (let q = 0; q < l.length; q += 2) { const e = edges[l[q]]; if (want && !want(e)) continue; const k = l[q + 1], ax = e.pts[k * 2 - 2], az = e.pts[k * 2 - 1], ux = e.pts[k * 2] - ax, uz = e.pts[k * 2 + 1] - az, L2 = ux * ux + uz * uz || 1;
          let t = ((x - ax) * ux + (z - az) * uz) / L2; t = t < 0 ? 0 : t > 1 ? 1 : t; const px = ax + ux * t, pz = az + uz * t, d = Math.hypot(x - px, z - pz);
          if (d < hit.d) { hit.d = d; hit.e = e; hit.t = e.cum[k - 1] + (e.cum[k] - e.cum[k - 1]) * t; hit.x = px; hit.z = pz; hit.i = k; } }
      }
    }
    return !!hit.e && hit.d <= reach;
  };
  const near = (x, z, out = {}) => {
    if (!closest(x, z)) return null; const e = hit.e, k = hit.i;
    out.x = hit.x; out.z = hit.z; out.d = hit.d; out.edge = e; out.t = hit.t; out.road = e.road; out.heading = Math.atan2(e.pts[k * 2] - e.pts[k * 2 - 2], e.pts[k * 2 + 1] - e.pts[k * 2 - 1]); return out;
  };
  // point and direction t meters along an edge. out.i remembers the place, which makes the next call quick.
  const at = (e, t, out) => {
    const c = e.cum, n = c.length; let i = out.e === e ? out.i : 1; if (!(i >= 1 && i < n)) i = 1;
    if (c[i - 1] > t || c[i] < t) { if (c[i] < t && i + 1 < n && c[i + 1] >= t) i++; else { let lo = 0, hi = n - 1; while (hi - lo > 1) { const m = lo + hi >> 1; c[m] <= t ? lo = m : hi = m; } i = hi; } }
    const ax = e.pts[i * 2 - 2], az = e.pts[i * 2 - 1], dx = e.pts[i * 2] - ax, dz = e.pts[i * 2 + 1] - az, L = c[i] - c[i - 1] || 1, f = Math.max(0, Math.min(1, (t - c[i - 1]) / L));
    out.x = ax + dx * f; out.z = az + dz * f; out.dx = dx / L; out.dz = dz / L; out.i = i; out.e = e; return out;
  };

  // which turns at a corner cross each other, and how far back a waiting car must stay to be clear of the others' turns
  const toLine = (e, x, z) => { let m = 1e9; for (let i = 1; i < e.pts.length / 2; i++) { const ax = e.pts[i * 2 - 2], az = e.pts[i * 2 - 1], ux = e.pts[i * 2] - ax, uz = e.pts[i * 2 + 1] - az, t = Math.max(0, Math.min(1, ((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz || 1))); m = Math.min(m, Math.hypot(x - ax - ux * t, z - az - uz * t)); } return m; };
  const apart = (a, b) => { let m = 1e9; for (let i = 0; i < a.pts.length; i += 2) m = Math.min(m, toLine(b, a.pts[i], a.pts[i + 1])); for (let i = 0; i < b.pts.length; i += 2) m = Math.min(m, toLine(a, b.pts[i], b.pts[i + 1])); return m; };
  const spot = {};
  for (const N of nodes) { const T = N.turns = []; for (const a of N.ins) for (const t of a.next) { t.k = T.length; t.inn = a; T.push(t); } N.inside = []; N.clash = null; for (const a of N.ins) a.hold = .4; for (const b of N.outs) b.clear = 0; }
  // Worked out for a corner the first time a car comes near it (about half a millisecond), so a big town does not pay for every corner at the start.
  // is (x, z) within lim of the line of e? The box around the line throws out most of the askers at once.
  const boxOf = e => { let b = e.box; if (!b) { b = e.box = [1e9, -1e9, 1e9, -1e9]; for (let i = 0; i < e.pts.length; i += 2) { const px = e.pts[i], pz = e.pts[i + 1]; if (px < b[0]) b[0] = px; if (px > b[1]) b[1] = px; if (pz < b[2]) b[2] = pz; if (pz > b[3]) b[3] = pz; } } return b; };
  const touch = (a, b, lim) => { const A = boxOf(a), B = boxOf(b); return A[0] - lim <= B[1] && B[0] - lim <= A[1] && A[2] - lim <= B[3] && B[2] - lim <= A[3]; };
  // a long sweeping turn has a point every meter; for these tests every third one draws the same line to within a hand's width, which `close` allows for
  const coarse = e => { if (e.thin) return e.thin; const n = e.pts.length / 2, k = n > 40 ? 3 : 1; if (k < 2) return e.thin = e.pts; const out = []; for (let i = 0; i < n - 1; i += k) out.push(e.pts[i * 2], e.pts[i * 2 + 1]); out.push(e.pts[n * 2 - 2], e.pts[n * 2 - 1]); return e.thin = Float32Array.from(out); };
  const close = (e, x, z, lim) => {
    const b = boxOf(e);
    if (x < b[0] - lim || x > b[1] + lim || z < b[2] - lim || z > b[3] + lim) return false; const P = coarse(e), l2 = P === e.pts ? lim * lim : (lim + .15) * (lim + .15);
    for (let i = 2; i < P.length; i += 2) { const ax = P[i - 2], az = P[i - 1], ux = P[i] - ax, uz = P[i + 1] - az; let t = ((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz || 1); t = t < 0 ? 0 : t > 1 ? 1 : t; const dx = x - ax - ux * t, dz = z - az - uz * t; if (dx * dx + dz * dz < l2) return true; }
    return false; };
  const nearTurn = (a, b, lim) => { for (let i = 0; i < a.pts.length; i += 2) if (close(b, a.pts[i], a.pts[i + 1], lim)) return true; for (let i = 0; i < b.pts.length; i += 2) if (close(a, b.pts[i], b.pts[i + 1], lim)) return true; return false; };
  const prep = N => {
    if (N.clash) return N; const T = N.turns;
    const n = T.length; N.clash = new Uint8Array(n * n);
    for (let i = 0; i < n; i++) for (let j = i; j < n; j++) N.clash[i * n + j] = N.clash[j * n + i] = i === j || T[i].into === T[j].into || T[i].inn === T[j].inn || (touch(T[i], T[j], 2.3) && nearTurn(T[i], T[j], 2.3)) ? 1 : 0;
    // until[i * n + j]: how far along turn i a car must be before turn j is clear of it
    N.until = new Float32Array(n * n).fill(-1);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { if (!N.clash[i * n + j]) continue; if (i === j || T[i].into === T[j].into) { N.until[i * n + j] = 1e9; continue; }
      const m = T[i].pts.length / 2, k = Math.ceil(m / 60); let far = 0; for (let q = 0; q < m; q += k) if (close(T[j], T[i].pts[q * 2], T[i].pts[q * 2 + 1], 2.7)) far = T[i].cum[Math.min(m - 1, q + k - 1)] + 1.3; N.until[i * n + j] = far; }
    for (const a of N.ins) { let back = 0; for (let d = 0; d <= Math.min(16, a.len * .5); d += .5) { at(a, a.len - d, spot); for (const t of T) if (t.inn !== a && close(t, spot.x, spot.z, 2.5)) { back = d + .5; break; } } a.hold = back + .4; }
    for (const b of N.outs) { let fwd = 0; for (let d = 0; d <= Math.min(16, b.len * .5); d += .5) { at(b, d, spot); for (const t of T) if (t.into !== b && close(t, spot.x, spot.z, 2.5)) { fwd = d + .5; break; } } b.clear = fwd; }
    return N;
  };

  // ---- 6. routes ----
  const cost = new Float64Array(edges.length), came = new Int32Array(edges.length), done = new Uint8Array(edges.length), heap = [];
  const pushHeap = (c, id) => { let i = heap.length; heap.push(c, id); while (i > 0) { const p = ((i / 2 - 1) >> 1) * 2; if (heap[p] <= heap[i]) break; const a = heap[p], b = heap[p + 1]; heap[p] = heap[i]; heap[p + 1] = heap[i + 1]; heap[i] = a; heap[i + 1] = b; i = p; } };
  const popHeap = () => { const id = heap[1], lc = heap[heap.length - 2], li = heap[heap.length - 1]; heap.length -= 2; const n = heap.length; if (n) { heap[0] = lc; heap[1] = li; let i = 0; for (;;) { let m = i; const l = i * 2 + 2, r = l + 2; if (l < n && heap[l] < heap[m]) m = l; if (r < n && heap[r] < heap[m]) m = r; if (m === i) break; const a = heap[m], b = heap[m + 1]; heap[m] = heap[i]; heap[m + 1] = heap[i + 1]; heap[i] = a; heap[i + 1] = b; i = m; } } return id; };
  // both lanes of the street next to a point, as [edge, t, extra cost]
  const sides = (x, z, heading) => {
    if (!closest(x, z)) return []; const e = hit.e, t = hit.t, d = hit.d, out = [[e, t, 0]];
    if (e.twin && closest(x, z, o => o === e.twin)) out.push([e.twin, hit.t, (hit.d - d) * 2]);
    if (heading !== undefined) for (const o of out) { const p = at(o[0], o[1], {}); if (Math.sin(heading) * p.dx + Math.cos(heading) * p.dz < -.2) o[2] += 30; } // turning round costs time
    return out;
  };
  const route = (ax, az, bx, bz, o = {}) => {
    const starts = sides(ax, az, o.heading), ends = sides(bx, bz), path = [], direct = () => { const p = [[ax, az], [bx, bz]]; p.direct = true; return p; };
    if (!starts.length || !ends.length) return direct();
    let best = 1e18, bestEnd = null, bestFrom = -1, same = null;
    for (const s of starts) for (const g of ends) if (s[0] === g[0] && g[1] >= s[1] - 1 && g[1] - s[1] + s[2] + g[2] < best) { best = g[1] - s[1] + s[2] + g[2]; same = [s, g]; }
    cost.fill(1e18); done.fill(0); came.fill(-1); heap.length = 0;
    // cost[e] is the distance to the far end of lane e. The heap is ordered by that plus the straight line left to go, so the search heads for the goal
    // and looks at a small part of a big town.
    const left = e => { const p = e.pts, n = p.length; return Math.hypot(p[n - 2] - bx, p[n - 1] - bz); };
    for (const s of starts) { const c = s[0].len - s[1] + s[2]; if (c < cost[s[0].id]) { cost[s[0].id] = c; pushHeap(c + left(s[0]), s[0].id); } }
    while (heap.length) {
      const f = heap[0], id = popHeap(); if (done[id]) continue; done[id] = 1; const c = cost[id]; if (f - 1 >= best) break;
      for (const t of edges[id].next) { const n = t.into; if (!n) continue;
        for (const g of ends) if (g[0] === n && c + t.len + g[1] + g[2] < best) { best = c + t.len + g[1] + g[2]; bestEnd = g; bestFrom = id; same = null; }
        const nc = c + t.len + n.len + (n.closed ? 80 : 0); if (nc < cost[n.id] && !done[n.id]) { cost[n.id] = nc; came[n.id] = id; pushHeap(nc + left(n), n.id); } }
    }
    if (best >= 1e17) return direct();
    const add = (e, t0, t1, step) => { const p = {}; at(e, t0, p); path.push([p.x, p.z]); for (let i = p.i; i < e.cum.length && e.cum[i] < t1; i += step) if (e.cum[i] > t0 + .5) path.push([e.pts[i * 2], e.pts[i * 2 + 1]]); at(e, t1, p); path.push([p.x, p.z]); };
    if (same) add(same[0][0], same[0][1], Math.max(same[0][1], same[1][1]), 2);
    else {
      const chain = []; for (let id = bestFrom; id >= 0; id = came[id]) chain.unshift(edges[id]);
      const s = starts.find(q => q[0] === chain[0]) || [chain[0], 0, 0]; chain.push(bestEnd[0]);
      chain.forEach((e, i) => { if (i) { const t = chain[i - 1].next.find(q => q.into === e); if (t) add(t, 0, t.len, 1); } add(e, i ? 0 : s[1], i === chain.length - 1 ? bestEnd[1] : e.len, 2); });
    }
    const out = path.filter((p, i) => !i || Math.hypot(p[0] - path[i - 1][0], p[1] - path[i - 1][1]) > .05); out.meters = best; return out;
  };
  const length = r => { let L = 0; for (let i = 1; i < (r ? r.length : 0); i++) L += Math.hypot(r[i][0] - r[i - 1][0], r[i][1] - r[i - 1][1]); return L; };

  return { near, route, length, at, closest, hit, prep, edges, lanes, nodes, pieces, area: R };
};
