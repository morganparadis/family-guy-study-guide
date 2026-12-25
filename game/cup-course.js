// Works out a cup circuit: the racing line, the shortcut, and where everything stands on it. No three.js here, so it also runs in a plain script for tests.
import { buildCourse } from './races-course.js';
import { LAPS } from './cup-data.js';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

// a smooth curve through loose points, two meters at a time
const curve = pts => { const out = [], P = i => pts[clamp(i, 0, pts.length - 1)]; for (let i = 0; i < pts.length - 1; i++) { const a = P(i - 1), b = P(i), c = P(i + 1), d = P(i + 2), n = Math.max(1, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / 2));
    for (let k = 0; k < n; k++) { const t = k / n, f = j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t); out.push([f(0), f(1)]); } } out.push(pts[pts.length - 1]); return out; };
const along = (net, r, p) => { let best = 1e9, at = 0; for (let s = 0; s <= r.len; s += 1) { const q = net.at(r, s), d = Math.hypot(q.x - p[0], q.z - p[1]); if (d < best) { best = d; at = s; } } return at; };

export const CUT_W = 4.2; // half the width of a shortcut
export const buildCircuit = (net, def, level) => {
  const line = [], dirt = [], onto = g => { const r = net.roads.find(o => o.id === g[0]), p = net.at(r, along(net, r, g[1])); return [p.x, p.z]; };
  for (const [i, g] of def.legs.entries()) {
    if (g.path) { const A = def.legs[i - 1], B = def.legs[i + 1], c = curve([onto([A.road, A.to]), ...g.path.slice(1, -1), onto([B.road, B.from])]); dirt.push({ pts: c, w: g.w }); for (const p of c) line.push([p[0], p[1], g.w]); continue; }
    const r = net.roads.find(o => o.id === g.road); if (!r) return null; const a = along(net, r, g.from), b = along(net, r, g.to), n = Math.max(1, Math.round(Math.abs(b - a) / 2)); for (let i = 0; i <= n; i++) { const p = net.at(r, a + (b - a) * i / n); line.push([p.x, p.z, r.hw]); } }
  const c = buildCourse(net, { ...def, line, closed: true, laps: LAPS, level: level.name, pace: level.pace, corner: level.corner }); if (!c) return null;
  // how far round the lap a spot is
  const near = (x, z) => { let best = 1e9, i = 0; for (let k = 0; k < c.n; k++) { const d = (c.X[k] - x) ** 2 + (c.Z[k] - z) ** 2; if (d < best) { best = d; i = k; } } return i * c.step; };
  const put = (list, more) => (list || []).map(([x, z, side = 0]) => { const s = near(x, z), p = c.point(s, side); return { s, side, x: p.x, z: p.z, h: p.h, w: p.w, ...more }; });
  c.strips = put(def.strips, { len: 9, half: 1.9 }); c.ramps = put(def.ramps); c.arches = put(def.arches); c.rows = put(def.rows).map(r => ({ ...r, boxes: [-1.5, -.5, .5, 1.5].map(k => { const side = k * Math.min(4, (r.w - 1.2) / 2), p = c.point(r.s, side); return { s: r.s, side, x: p.x, z: p.z, back: 0 }; }) }));
  c.askAt = near(def.ask[0], def.ask[1]);
  // the shortcut starts and ends on the course; its own length stands for the longer way round
  { const pts = curve(def.cut), L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const from = near(...def.cut[0]), to = near(...def.cut[def.cut.length - 1]); c.cut = { pts, L, len: L[L.length - 1], from, to: to < from ? to + c.lap : to, w: CUT_W }; c.cut.saves = c.cut.to - c.cut.from - c.cut.len; }
  const cutAt = { d: 0, s: 0 };
  // the nearest place on the shortcut, told as meters round the lap
  c.onCut = (x, z) => { const { pts, L, len, from, to } = c.cut; let best = 1e9, at = 0; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], ux = b[0] - a[0], uz = b[1] - a[1], l2 = ux * ux + uz * uz || 1, t = clamp(((x - a[0]) * ux + (z - a[1]) * uz) / l2, 0, 1), d = Math.hypot(x - a[0] - ux * t, z - a[1] - uz * t); if (d < best) { best = d; at = L[i - 1] + (L[i] - L[i - 1]) * t; } } cutAt.d = best; cutAt.s = from + at / len * (to - from); return cutAt; };
  // the tracks that are not streets: firm enough to race on. Looked up in 8 m squares, because the car asks 120 times a second
  const cells = new Map(), all = [...dirt, { pts: c.cut.pts, w: CUT_W }]; for (const d of all) for (const p of d.pts) for (let i = Math.floor((p[0] - d.w) / 8); i <= Math.floor((p[0] + d.w) / 8); i++) for (let j = Math.floor((p[1] - d.w) / 8); j <= Math.floor((p[1] + d.w) / 8); j++) { const k = i * 4096 + j, l = cells.get(k); l ? l.push([p[0], p[1], d.w * d.w]) : cells.set(k, [[p[0], p[1], d.w * d.w]]); }
  c.paved = (x, z) => { const l = cells.get(Math.floor(x / 8) * 4096 + Math.floor(z / 8)); if (l) for (let i = 0; i < l.length; i++) { const p = l[i], dx = x - p[0], dz = z - p[1]; if (dx * dx + dz * dz < p[2]) return 'walk'; } return ''; };
  c.dirt = dirt;
  // From how far back a question arch at s can be shown. The way there, shortcut included, must stay on the near side of the arch: crossing its line anywhere, even far off to the side, counts as driving past it
  c.reach = (s, x, z) => { const { sin, cos } = Math, h = c.point(s).h, sh = sin(h), ch = cos(h), near = (px, pz) => (px - x) * sh + (pz - z) * ch < -16; let far = 24; while (far < 330) { const p = c.point((s - far - 2 + c.lap) % c.lap); if (!near(p.x, p.z)) break; far += 2; }
    const { pts, L, len, from, to } = c.cut; for (let i = 0; i < pts.length; i++) { const back = (s - from - L[i] / len * (to - from) + 2 * c.lap) % c.lap; if (back < far && !near(pts[i][0], pts[i][1])) far = back; } return far; };
  // clear of the course and its shortcut by this much? (for things that stand beside the track)
  c.clear = (x, z, gap) => { for (let i = 0; i < c.n; i++) { const r = c.W[i] + gap; if ((c.X[i] - x) ** 2 + (c.Z[i] - z) ** 2 < r * r) return false; } return c.onCut(x, z).d > CUT_W + gap; };
  return c;
};
// A jump across part of the road: a smooth way up 7 m long, then a drop. u runs along the road, v across it.
export const jump = (u, v) => { const t = (u + 7) / 7, a = t < 0 ? 0 : u <= 0 ? t * t * (1.5 - .5 * t) : u < 3 ? 1 - (u / 3) ** 2 * (3 - 2 * u / 3) : 0, e = (Math.abs(v) - 2) / 1.2; return 1.05 * a * (e <= 0 ? 1 : e >= 1 ? 0 : 1 - e * e * (3 - 2 * e)); };
