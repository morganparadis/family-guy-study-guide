// Turns a chain of streets into a course: an even line down the middle of the road with the way ahead, the width, and a safe speed at every step.
// No three.js here, so it also runs in a plain script for tests.
export const STEP = 4;
const LEAD = 30, TAIL = 64;            // meters of road before the line and after the finish, for the grid and for slowing down
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

// The end of the long pier, in world terms: where the ramp and the finish stand. Null when the map has no harbor.
export const pierOf = net => { const l = net.named?.harbor; if (!l) return null; const at = (u, v) => ({ x: l.x + u * l.c + v * l.s2, z: l.z - u * l.s2 + v * l.c }), b = -l.d / 2, u = 41.7;
  return { gate: at(u, l.d / 2 + 12), quay: at(u, b), finish: at(u, b - 18), lip: at(u, b - 56.2), end: at(u, b - 62), tx: -l.s2, tz: -l.c, heading: Math.atan2(-l.s2, -l.c) }; };

// where two streets come closest: the distance along each
const meet = (net, a, b) => { let best = 1e9, sa = 0, sb = 0; const pass = (a0, a1, b0, b1, st) => { for (let s = a0; s <= a1; s += st) { const p = net.at(a, clamp(s, 0, a.len)); for (let t = b0; t <= b1; t += st) { const q = net.at(b, clamp(t, 0, b.len)), d = Math.hypot(p.x - q.x, p.z - q.z); if (d < best) { best = d; sa = clamp(s, 0, a.len); sb = clamp(t, 0, b.len); } } } };
  pass(0, a.len, 0, b.len, 12); pass(sa - 12, sa + 12, sb - 12, sb + 12, 1); return [sa, sb, best]; };
const onRoad = (net, r, x, z) => { let best = 1e9, at = 0; for (let s = 0; s <= r.len; s += 2) { const p = net.at(r, s), d = Math.hypot(p.x - x, p.z - z); if (d < best) { best = d; at = s; } } return at; };

export const buildCourse = (net, c) => {
  const roads = (c.line ? [] : c.roads).map(id => net.roads.find(r => r.id === id)); if (roads.some(r => !r)) return null;
  const raw = [], go = (r, a, b) => { const d = b >= a ? 1 : -1, n = Math.max(1, Math.round(Math.abs(b - a) / 2)); for (let i = 0; i <= n; i++) { const p = net.at(r, clamp(a + (b - a) * i / n, 0, r.len)); raw.push([p.x, p.z, r.hw]); } return d; };
  const s0 = c.line ? 0 : onRoad(net, roads[0], c.start[0], c.start[1]), n = roads.length, joins = []; for (let i = 0; i < n - (c.closed ? 0 : 1); i++) joins.push(meet(net, roads[i], roads[(i + 1) % n]));
  const pier = c.pier ? pierOf(net) : null; if (c.pier && !pier) return null;
  if (c.line) raw.push(...c.line); // a line already worked out: cup-course.js
  else if (c.closed) { go(roads[0], s0, joins[0][0]); for (let i = 1; i < n; i++) go(roads[i], joins[i - 1][1], joins[i][0]); go(roads[0], joins[n - 1][1], s0); }
  else {
    const last = roads[n - 1], first = n > 1 ? joins[0][0] : onRoad(net, last, c.end[0], c.end[1]), way = Math.sign(first - s0) || 1; let from = clamp(s0 - way * LEAD, 0, roads[0].len);
    for (let i = 0; i < n - 1; i++) { go(roads[i], from, joins[i][0]); from = joins[i][1]; }
    if (pier) { go(last, from, onRoad(net, last, pier.gate.x, pier.gate.z)); for (const [p, q] of [[pier.gate, pier.quay], [pier.quay, pier.end]]) { const m = Math.hypot(q.x - p.x, q.z - p.z) / 2; for (let i = 0; i <= m; i++) raw.push([p.x + (q.x - p.x) * i / m, p.z + (q.z - p.z) * i / m, 5]); } }
    else { const e = onRoad(net, last, c.end[0], c.end[1]); go(last, from, clamp(e + (Math.sign(e - from) || 1) * TAIL, 0, last.len)); }
  }
  // even steps, then rounded corners
  const even = (pts, step, loop) => { const out = [], p = loop ? [...pts, pts[0]] : pts; let left = 0; for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d < 1e-6) continue; let t = left; while (t < d) { const f = t / d; out.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2]]); t += step; } left = t - d; } return out; };
  let pts = even(raw, 2, c.closed); const N = pts.length, idx = i => c.closed ? (i % N + N) % N : clamp(i, 0, N - 1);
  for (let pass = 0; pass < 2; pass++) pts = pts.map((p, i) => { const w = c.closed ? 5 : Math.min(5, i, N - 1 - i); let x = 0, z = 0; for (let k = -w; k <= w; k++) { const q = pts[idx(i + k)]; x += q[0]; z += q[1]; } return [x / (w * 2 + 1), z / (w * 2 + 1), p[2]]; });
  // a whole number of steps around a loop, so the line closes exactly
  let L = 0; for (let i = 1; i < N + (c.closed ? 1 : 0); i++) { const a = pts[i - 1], b = pts[i % N]; L += Math.hypot(b[0] - a[0], b[1] - a[1]); }
  const M = Math.round(L / STEP), step = c.closed ? L / M : STEP; pts = even(pts, step, c.closed); if (c.closed) pts.length = M; const m = pts.length;
  const X = new Float32Array(m), Z = new Float32Array(m), H = new Float32Array(m), W = new Float32Array(m), V = new Float32Array(m), at = i => c.closed ? (i % m + m) % m : clamp(i, 0, m - 1);
  pts.forEach((p, i) => { X[i] = p[0]; Z[i] = p[1]; W[i] = p[2]; });
  for (let i = 0; i < m; i++) { const a = at(i - 1), b = at(i + 1); H[i] = Math.atan2(X[b] - X[a], Z[b] - Z[a]); }
  const turn = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a)), bend = i => turn(H[at(i - 2)], H[at(i + 2)]) / (4 * step);
  const speeds = (corner, top) => { for (let i = 0; i < m; i++) V[i] = Math.min(top, Math.sqrt(corner / Math.max(1e-4, Math.abs(bend(i))))); for (let r = 0; r < (c.closed ? 2 : 1); r++) for (let i = m - 1; i >= 0; i--) { const n1 = c.closed ? at(i + 1) : i + 1; if (n1 < m) V[i] = Math.min(V[i], Math.sqrt(V[n1] * V[n1] + 2 * 8 * step)); } return V; };
  speeds(c.corner, 60);
  // sharp corners, for the arrow boards: the middle of each stretch that turns
  const corners = []; for (let i = 0; i < m; i++) { if (Math.abs(bend(i)) < .022) continue; let j = i, sum = 0; while (j < m && Math.abs(bend(j)) >= .022) sum += bend(j++) * step; if (Math.abs(sum) > .6) corners.push({ i: (i + j) >> 1, turn: sum }); i = j; }
  const lead = c.closed ? 0 : LEAD; let goal = c.closed ? m * step * c.laps : m * step - LEAD - TAIL;
  if (pier) { let best = 1e9; for (let i = 0; i < m; i++) { const d = Math.hypot(X[i] - pier.finish.x, Z[i] - pier.finish.z); if (d < best) { best = d; goal = i * step - LEAD; } } }
  const lap = c.closed ? m * step : goal, o = { x: 0, z: 0, h: 0, w: 0, v: 0, i: 0 };
  // the point `s` meters past the start line, `side` meters to the right. Handed out in one shared object.
  const point = (s, side = 0, out = o) => { const f = (s + lead) / step, i0 = Math.floor(f), t = f - i0, a = at(i0), b = at(i0 + 1), h = H[a] + turn(H[a], H[b]) * t; out.h = h; out.x = X[a] + (X[b] - X[a]) * t - Math.cos(h) * side; out.z = Z[a] + (Z[b] - Z[a]) * t + Math.sin(h) * side; out.w = W[a]; out.v = V[a]; out.i = a; return out; };
  // how far along the course (x, z) is, looked for between `from` and `to`
  const fit = { s: 0, side: 0, d: 0 };
  const locate = (x, z, from, to, near) => { let best = 1e9; const i0 = Math.floor((from + lead) / step), i1 = Math.ceil((to + lead) / step); for (let i = i0; i < i1; i++) { const a = at(i), b = at(i + 1), ux = X[b] - X[a], uz = Z[b] - Z[a], l2 = ux * ux + uz * uz; if (l2 < .01) continue; const t = clamp(((x - X[a]) * ux + (z - Z[a]) * uz) / l2, 0, 1), dx = x - X[a] - ux * t, dz = z - Z[a] - uz * t, d = Math.hypot(dx, dz), s = (i + t) * step - lead, cost = d + Math.abs(s - near) * .06; if (cost < best) { best = cost; fit.s = s; fit.d = d; fit.side = (-dx * uz + dz * ux) / Math.sqrt(l2); } } return fit; };
  // back on the road somewhere past the next gate? How far along that is, or 0. The road must run the way it is looked for: the nearest stretch counts
  const ahead = (x, z, from, back = 0) => { const q = locate(x, z, Math.max(from - back, -lead), Math.min(goal + 20, from + (c.closed ? lap * .8 : goal)), from); return q.d < point(q.s).w && q.s > from ? q.s : 0; };
  // checkpoints: about every 170 m, never in the middle of a corner; the last one of each lap is the line itself
  const count = Math.max(3, Math.round(lap / 170)), gates = []; for (let k = 1; k <= count; k++) { let s = lap * k / count; if (k < count) for (const off of [0, 12, -12, 24, -24, 36, -36, 48]) if (Math.abs(bend(at(Math.round((s + off + lead) / step)))) < .008) { s += off; break; } gates.push(s); }
  // an honest lap by a tidy driver, for the time trial medals
  const par = (corner, top, acc) => { const v0 = V.slice(); speeds(corner, top); let t = 0, v = 0; for (let s = 0; s < goal; s += step) { const lim = V[at(Math.round((s + lead) / step))]; v = Math.min(lim, Math.sqrt(v * v + 2 * acc * Math.max(.12, 1 - v / 38) * step)); t += step / Math.max(v, 3); } V.set(v0); return t; };
  return { def: c, X, Z, H, W, V, n: m, step, lead, lap, laps: c.closed ? c.laps : 1, goal, gates, corners, point, locate, ahead, bend: i => bend(at(i)), index: s => at(Math.round((s + lead) / step)), par: par(11, 33, 9), closed: !!c.closed, pier };
};
