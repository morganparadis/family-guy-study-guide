// Geometry kit for buildings: everything is written straight into a few big buffers, one per material and map chunk.
// A building is drawn in its own frame: x across the lot, y up from the main floor, +z toward the street.
export const PX = 1, NX = 2, PY = 4, NY = 8, PZ = 16, NZ = 32, SIDES = PY | NY;

export const makeKit = (THREE, chunked = new Set(), TS = .25) => {
  const buckets = new Map(), colors = new Map(), WHITE = [1, 1, 1];
  let T = { a: 1, b: 0, c: 0, d: 1, x: 0, y: 0, z: 0, s: 1, f: false }, chunk = 0, part = 0, tris = 0, peak = -1e9; // peak: the highest point drawn since it was last reset
  // At night (sky-shade.js) a large u in the texture position means light: 128 a lamp, 96 a wall of glass, 64 to 79 a window on a far building; on a near window the whole part of u is its number.
  const LAMP = /^#(fff1b0|fff6c9)$/, PANE = /^#(2f4354|55809c|7fb9dd|a9cfe2|a5cbe6|9fc3e6|7fa3bd|7f9fb0|cfe3ea)$/, glowOf = h => typeof h !== 'string' ? 0 : LAMP.test(h) ? 128 : PANE.test(h) ? 96 : 0; let pane = 0;
  const col = h => { if (!h) return WHITE; if (typeof h !== 'string') return h; let c = colors.get(h); if (!c) { const k = new THREE.Color(h); colors.set(h, c = [k.r, k.g, k.b]); } return c; };
  const tint = (h, f) => { const c = col(h); return [c[0] * f, c[1] * f, c[2] * f]; };
  // Everything is kept apart per map chunk. The materials in `chunked` (the big ones) are split again by the part of the chunk they are in.
  // In far mode everything goes into one plain mesh per chunk, painted with each material's own average color (farTint), and what has none is left out.
  let f0 = 1, f1 = 1, f2 = 1, farTint = () => null, farSign = null; // farSign gives the average color of one sign, so a far one is not a blank black board
  const get = m => { let name = m; f0 = f1 = f2 = 1;
    if (far) { const t = farTint(m); if (!t) return null; f0 = t[0]; f1 = t[1]; f2 = t[2]; name = 'far'; }
    const k = chunk, key = (chunked.has(name) ? k + ':' + part : k) + '|' + name; let b = buckets.get(key); if (!b) buckets.set(key, b = { m: name, k, p: [], n: [], u: [], c: [], i: [], count: 0 }); return b; };

  // Far mode: anything thinner than LIM meters across its second-widest side is left out, so a distant building is just its walls and roof.
  let far = false, flat = false; const LIM = 1.5; // flat: a window or door being drawn in far mode, kept as one plain patch
  const thin = (a, b, c) => { a = Math.abs(a); b = Math.abs(b); c = Math.abs(c); return (a + b + c - Math.max(a, b, c) - Math.min(a, b, c)) * T.s < LIM; };
  const thinP = P => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9; for (const p of P) { if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1]; if (p[2] < z0) z0 = p[2]; if (p[2] > z1) z1 = p[2]; } return thin(x1 - x0, y1 - y0, z1 - z0); };
  // A flat face. Points go counterclockwise seen from outside. Without uv the texture is laid on by size: one tile per 4 m, rows level.
  const poly = (m, P, color, uv) => {
    if (far && !flat && thinP(P)) return;
    const n = P.length; let nx = 0, ny = 0, nz = 0;
    for (let i = 0; i < n; i++) { const p = P[i], q = P[(i + 1) % n]; nx += (p[1] - q[1]) * (p[2] + q[2]); ny += (p[2] - q[2]) * (p[0] + q[0]); nz += (p[0] - q[0]) * (p[1] + q[1]); }
    const l = Math.hypot(nx, ny, nz); if (l < 1e-9) return; nx /= l; ny /= l; nz /= l;
    let tx = 1, tz = 0; const h = Math.hypot(nx, nz); if (h > .02) { tx = nz / h; tz = -nx / h; }
    const bx = ny * tz, by = nz * tx - nx * tz, bz = -ny * tx;
    const b = get(m); if (!b) return; const c = col(color), base = b.count, mark = pane || glowOf(color), wnx = (T.a * nx + T.b * nz) / T.s, wnz = (T.c * nx + T.d * nz) / T.s;
    for (let i = 0; i < n; i++) { const p = P[i], wy = T.s * p[1] + T.y; if (wy > peak) peak = wy;
      b.p.push(T.a * p[0] + T.b * p[2] + T.x, T.s * p[1] + T.y, T.c * p[0] + T.d * p[2] + T.z); b.n.push(wnx, ny, wnz); b.c.push(c[0] * f0, c[1] * f1, c[2] * f2);
      if (uv) b.u.push(uv[i][0], uv[i][1]); else b.u.push(mark || (p[0] * tx + p[2] * tz) * TS, (p[0] * bx + p[1] * by + p[2] * bz) * TS); }
    for (let i = 1; i < n - 1; i++) T.f ? b.i.push(base, base + i + 1, base + i) : b.i.push(base, base + i, base + i + 1);
    b.count += n; tris += n - 2;
  };
  // The same, turned to face away from the point ref, so the order of the points does not matter.
  const polyO = (m, P, color, ref, uv) => {
    if (far && thinP(P)) return;
    const n = P.length; let nx = 0, ny = 0, nz = 0, cx = 0, cy = 0, cz = 0;
    for (let i = 0; i < n; i++) { const p = P[i], q = P[(i + 1) % n]; nx += (p[1] - q[1]) * (p[2] + q[2]); ny += (p[2] - q[2]) * (p[0] + q[0]); nz += (p[0] - q[0]) * (p[1] + q[1]); cx += p[0]; cy += p[1]; cz += p[2]; }
    if (nx * (cx / n - ref[0]) + ny * (cy / n - ref[1]) + nz * (cz / n - ref[2]) < 0) { P = [...P].reverse(); if (uv) uv = [...uv].reverse(); }
    poly(m, P, color, uv);
  };
  const up = (m, P, color, uv) => polyO(m, P, color, [P[0][0], P[0][1] - 1e3, P[0][2]], uv);

  // A box from corner to corner. skip leaves faces out (PX, NX, PY, NY, PZ, NZ).
  const box = (m, x0, y0, z0, x1, y1, z1, color, skip = 0) => {
    if (far && thin(x1 - x0, y1 - y0, z1 - z0)) return;
    if (x0 > x1) [x0, x1] = [x1, x0]; if (y0 > y1) [y0, y1] = [y1, y0]; if (z0 > z1) [z0, z1] = [z1, z0];
    if (!(skip & PZ)) poly(m, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], color);
    if (!(skip & NZ)) poly(m, [[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], color);
    if (!(skip & PX)) poly(m, [[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], color);
    if (!(skip & NX)) poly(m, [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], color);
    if (!(skip & PY)) poly(m, [[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], color);
    if (!(skip & NY)) poly(m, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], color);
  };
  // A flat picture facing +z at depth z; uv = [u0, v0, u1, v1].
  const panel = (m, x0, y0, x1, y1, z, color, uv = [0, 0, 1, 1]) => {
    const wide = m.startsWith('window') ? (q => { const v = Math.abs(Math.sin(q[0] * 12.9 + q[1] * 37.7 + q[2] * 78.2) * 43758.5); return Math.floor((v - Math.floor(v)) * 16); })(toWorld((x0 + x1) / 2, (y0 + y1) / 2, 0)) : 0;
    if (far && farSign && (m === 'boards' || m === 'signs')) { const c = farSign(m, uv); if (c) poly('trim', [[x0, y0, z + .1], [x1, y0, z + .1], [x1, y1, z + .1], [x0, y1, z + .1]], c); return; }
    if (far) { if (!/^(window|door)/.test(m) || (x1 - x0) * (y1 - y0) * T.s * T.s < .5) return; flat = true; pane = m.startsWith('window') ? 64 + wide : 0; poly(m, [[x0, y0, z + .1], [x1, y0, z + .1], [x1, y1, z + .1], [x0, y1, z + .1]], color); flat = false; pane = 0; return; }
    let [u0, v0, u1, v1] = uv; if (m.startsWith('window')) { u0 = wide + Math.max(.003, u0); u1 = wide + Math.min(.997, u1); } poly(m, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], color, T.f && (m === 'decal' || m === 'signs') ? [[u1, v0], [u0, v0], [u0, v1], [u1, v1]] : [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]);
  };
  // A square bar from p to q, w wide and h tall.
  const beam = (m, p, q, w, color, h = w, caps = false) => {
    if (far && Math.max(w, h) * T.s < LIM) return;
    let dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2]; const l = Math.hypot(dx, dy, dz); if (l < 1e-6) return; dx /= l; dy /= l; dz /= l;
    let sx = dz, sz = -dx, sl = Math.hypot(sx, sz); if (sl < 1e-4) { sx = 1; sz = 0; sl = 1; } sx /= sl; sz /= sl;
    const ux = -sz * dy, uy = sz * dx - sx * dz, uz = sx * dy, a = w / 2, b = h / 2;
    const c = (o, i, j) => [o[0] + sx * a * i + ux * b * j, o[1] + uy * b * j, o[2] + sz * a * i + uz * b * j];
    const P = [c(p, -1, -1), c(p, 1, -1), c(p, 1, 1), c(p, -1, 1)], Q = [c(q, -1, -1), c(q, 1, -1), c(q, 1, 1), c(q, -1, 1)], mid = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2];
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; polyO(m, [P[i], P[j], Q[j], Q[i]], color, mid); }
    if (caps) { polyO(m, P, color, mid); polyO(m, Q, color, mid); }
  };
  // A lumpy ball for bushes and treetops.
  const blob = (m, cx, cy, cz, rx, ry, rz, color, seg = 6, seed = 1) => {
    if (far && thin(rx * 2, ry * 2, rz * 2)) return;
    const lat = [1.0, .3, -.55], ring = lat.map((a, k) => { const out = []; for (let i = 0; i < seg; i++) { const t = (i + (k % 2) * .5) / seg * Math.PI * 2, j = .86 + .28 * Math.abs(Math.sin(seed * 12.9898 + i * 78.233 + k * 37.719) * 43758.5453 % 1);
      out.push([cx + Math.cos(t) * Math.cos(a) * rx * j, cy + Math.sin(a) * ry * j, cz + Math.sin(t) * Math.cos(a) * rz * j]); } return out; }), ref = [cx, cy, cz], c = col(color);
    const top = [cx, cy + ry * 1.02, cz];
    for (let i = 0; i < seg; i++) polyO(m, [ring[0][i], ring[0][(i + 1) % seg], top], tint(c, 1.12), ref);
    for (let k = 0; k < 2; k++) for (let i = 0; i < seg; i++) { const j = (i + 1) % seg, s = k % 2 ? j : i, f = [.95, .7][k];
      polyO(m, [ring[k][i], ring[k][j], ring[k + 1][s]], tint(c, f), ref); polyO(m, [ring[k + 1][k % 2 ? i : (i + seg - 1) % seg], ring[k + 1][s], ring[k][i]], tint(c, f * .95), ref); }
  };

  // A smooth lumpy ball for bushes: shared corners with rounded normals, darker toward the ground.
  const ball = (m, cx, cy, cz, rx, ry, rz, color, seg = 5, seed = 1) => {
    if (far && thin(rx * 2, ry * 2, rz * 2)) return;
    const lat = [1.0, .3, -.55], shade = [1.05, .86, .6], b = get(m); if (!b) return; const c = col(color), base = b.count, V = [];
    const put = (x, y, z, f) => { const nx = (x - cx) / rx, ny = (y - cy) / ry + .4, nz = (z - cz) / rz, wx = T.a * nx + T.b * nz, wy = T.s * ny, wz = T.c * nx + T.d * nz, l = Math.hypot(wx, wy, wz) || 1;
      b.p.push(T.a * x + T.b * z + T.x, T.s * y + T.y, T.c * x + T.d * z + T.z); b.n.push(wx / l, wy / l, wz / l); b.c.push(c[0] * f * f0, c[1] * f * f1, c[2] * f * f2); b.u.push((x + z) * TS, y * TS); V.push([x, y, z]); };
    put(cx, cy + ry * 1.02, cz, 1.18);
    lat.forEach((a, k) => { for (let i = 0; i < seg; i++) { const t = (i + (k % 2) * .5) / seg * Math.PI * 2, j = .86 + .28 * Math.abs(Math.sin(seed * 12.9898 + i * 78.233 + k * 37.719) * 43758.5453 % 1); put(cx + Math.cos(t) * Math.cos(a) * rx * j, cy + Math.sin(a) * ry * j, cz + Math.sin(t) * Math.cos(a) * rz * j, shade[k]); } });
    const tri = (i, j, k2) => { const p = V[i], q = V[j], r = V[k2], ux = q[0] - p[0], uy = q[1] - p[1], uz = q[2] - p[2], vx = r[0] - p[0], vy = r[1] - p[1], vz = r[2] - p[2];
      const out = (uy * vz - uz * vy) * ((p[0] + q[0] + r[0]) / 3 - cx) + (uz * vx - ux * vz) * ((p[1] + q[1] + r[1]) / 3 - cy) + (ux * vy - uy * vx) * ((p[2] + q[2] + r[2]) / 3 - cz) > 0;
      out !== T.f ? b.i.push(base + i, base + j, base + k2) : b.i.push(base + i, base + k2, base + j); tris++; };
    const at2 = (k, i) => 1 + k * seg + (i + seg) % seg;
    for (let i = 0; i < seg; i++) tri(0, at2(0, i), at2(0, i + 1));
    for (let k = 0; k < 2; k++) for (let i = 0; i < seg; i++) { const s = k % 2 ? i + 1 : i; tri(at2(k, i), at2(k, i + 1), at2(k + 1, s)); tri(at2(k + 1, s - 1), at2(k + 1, s), at2(k, i)); }
    b.count += 1 + 3 * seg;
  };

  // Smooth shapes for sign figures. raw() takes corners, their normals, colors (one, or one per corner), and triangles; it turns each triangle to match its normals.
  const raw = (m, V, N, C, F) => { if (far && thinP(V)) return; const b = get(m); if (!b) return; const base = b.count, each = Array.isArray(C[0]);
    for (let i = 0; i < V.length; i++) { const p = V[i], n = N[i], c = each ? C[i] : C, wx = T.a * n[0] + T.b * n[2], wy = T.s * n[1], wz = T.c * n[0] + T.d * n[2], l = Math.hypot(wx, wy, wz) || 1, top = T.s * p[1] + T.y; if (top > peak) peak = top;
      b.p.push(T.a * p[0] + T.b * p[2] + T.x, T.s * p[1] + T.y, T.c * p[0] + T.d * p[2] + T.z); b.n.push(wx / l, wy / l, wz / l); b.c.push(c[0] * f0, c[1] * f1, c[2] * f2); b.u.push((p[0] + p[2]) * TS, p[1] * TS); }
    for (const [i, j, q] of F) { const p = V[i], e = V[j], r = V[q], ux = e[0] - p[0], uy = e[1] - p[1], uz = e[2] - p[2], vx = r[0] - p[0], vy = r[1] - p[1], vz = r[2] - p[2];
      const out = (uy * vz - uz * vy) * (N[i][0] + N[j][0] + N[q][0]) + (uz * vx - ux * vz) * (N[i][1] + N[j][1] + N[q][1]) + (ux * vy - uy * vx) * (N[i][2] + N[j][2] + N[q][2]) > 0;
      out !== T.f ? b.i.push(base + i, base + j, base + q) : b.i.push(base + i, base + q, base + j); tris++; }
    b.count += V.length; };
  const orb = (m, cx, cy, cz, rx, ry, rz, color, seg = 8, rings = 5) => { const V = [[cx, cy + ry, cz]], N = [[0, 1, 0]], F = [];
    for (let k = 1; k < rings; k++) { const a = Math.PI * k / rings, s = Math.sin(a), c = Math.cos(a); for (let i = 0; i < seg; i++) { const t = i / seg * Math.PI * 2, x = Math.cos(t) * s, z = Math.sin(t) * s; V.push([cx + x * rx, cy + c * ry, cz + z * rz]); N.push([x / rx, c / ry, z / rz]); } }
    V.push([cx, cy - ry, cz]); N.push([0, -1, 0]); const id = (k, i) => 1 + (k - 1) * seg + i % seg, last = V.length - 1;
    for (let i = 0; i < seg; i++) { F.push([0, id(1, i), id(1, i + 1)], [last, id(rings - 1, i), id(rings - 1, i + 1)]); for (let k = 1; k < rings - 1; k++) F.push([id(k, i), id(k, i + 1), id(k + 1, i)], [id(k, i + 1), id(k + 1, i + 1), id(k + 1, i)]); }
    raw(m, V, N, col(color), F); };
  // A round bar or cone from p to q with radius r0 at p and r1 at q. caps: 1 closes the p end, 2 the q end, 3 both.
  const tube = (m, p, q, r0, r1, color, seg = 10, caps = 3, capColor) => {
    let dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2]; const l = Math.hypot(dx, dy, dz); if (l < 1e-6) return; dx /= l; dy /= l; dz /= l;
    let sx = dz, sy = 0, sz = -dx, sl = Math.hypot(sx, sz); if (sl < 1e-4) { sx = 1; sz = 0; sl = 1; } sx /= sl; sz /= sl; const ux = dy * sz - dz * sy, uy = dz * sx - dx * sz, uz = dx * sy - dy * sx;
    const V = [], N = [], F = [], A = [], B = [], sl2 = (r0 - r1) / l;
    for (let i = 0; i < seg; i++) { const t = i / seg * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), nx = sx * c + ux * s, ny = sy * c + uy * s, nz = sz * c + uz * s, a = [p[0] + nx * r0, p[1] + ny * r0, p[2] + nz * r0], e = [q[0] + nx * r1, q[1] + ny * r1, q[2] + nz * r1];
      V.push(a, e); N.push([nx + dx * sl2, ny + dy * sl2, nz + dz * sl2], [nx + dx * sl2, ny + dy * sl2, nz + dz * sl2]); A.push(a); B.push(e); const j = (i + 1) % seg; F.push([i * 2, j * 2, i * 2 + 1], [j * 2, j * 2 + 1, i * 2 + 1]); }
    raw(m, V, N, col(color), F); const mid = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2];
    if (caps & 1 && r0 > .01) polyO(m, A, capColor || color, mid); if (caps & 2 && r1 > .01) polyO(m, B, capColor || color, mid); };
  // A ring around the x, y, or z axis. colorAt(j / sides) can paint part of it another color.
  const torus = (m, c, axis, R, r, color, seg = 12, sides = 7, colorAt) => { const V = [], N = [], C = [], F = [], base = col(color);
    const map = axis === 'y' ? (a, b, h) => [a, h, b] : axis === 'x' ? (a, b, h) => [h, a, b] : (a, b, h) => [a, b, h];
    for (let i = 0; i < seg; i++) { const t = i / seg * Math.PI * 2, ct = Math.cos(t), st = Math.sin(t); for (let j = 0; j < sides; j++) { const u = j / sides * Math.PI * 2, cu = Math.cos(u), su = Math.sin(u), o = map((R + r * cu) * ct, (R + r * cu) * st, r * su), n = map(cu * ct, cu * st, su);
      V.push([c[0] + o[0], c[1] + o[1], c[2] + o[2]]); N.push(n); C.push(colorAt ? col(colorAt(j / sides) || color) : base); const a = i * sides + j, b = ((i + 1) % seg) * sides + j, a2 = i * sides + (j + 1) % sides, b2 = ((i + 1) % seg) * sides + (j + 1) % sides; F.push([a, b, a2], [b, b2, a2]); } }
    raw(m, V, N, C, F); };

  // Draw inside a moved, turned, mirrored, or scaled frame.
  const at = (x, y, z, ang, fn, mirror = false, sc = 1) => {
    const o = T, c = Math.cos(ang) * sc, s = Math.sin(ang) * sc, m = mirror ? -1 : 1, l00 = m * c, l01 = s, l10 = -m * s, l11 = c;
    T = { a: o.a * l00 + o.b * l10, b: o.a * l01 + o.b * l11, c: o.c * l00 + o.d * l10, d: o.c * l01 + o.d * l11, x: o.a * x + o.b * z + o.x, y: o.s * y + o.y, z: o.c * x + o.d * z + o.z, s: o.s * sc, f: o.f !== mirror };
    try { return fn(); } finally { T = o; }
  };
  const toWorld = (x, y, z) => [T.a * x + T.b * z + T.x, T.s * y + T.y, T.c * x + T.d * z + T.z];
  const localY = wy => (wy - T.y) / T.s;
  const heading = () => Math.atan2(T.b, T.d);   // which way the frame's +z points in the world

  // Turns everything written so far into meshes and starts afresh. group is a Group, or a function that gives the Group for a chunk.
  const FLAT = /^(path|glass|far|xmas|decal|signs|garage|window|door\d)/; // lie flat on a wall or the ground, or are too far off: no shadow of their own
  const meshes = (mats, group) => {
    const out = [];
    for (const b of buckets.values()) { if (!b.i.length) continue;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(b.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3));
      g.setIndex(b.count > 65535 ? new THREE.Uint32BufferAttribute(b.i, 1) : new THREE.Uint16BufferAttribute(b.i, 1)); g.computeBoundingSphere(); g.computeBoundingBox();
      const mesh = new THREE.Mesh(g, mats[b.m] || mats.trim); mesh.name = 'town-' + b.m; mesh.castShadow = !FLAT.test(b.m); mesh.receiveShadow = true; mesh.matrixAutoUpdate = false;
      (typeof group === 'function' ? group(b.k) : group).add(mesh); out.push(mesh); }
    buckets.clear(); return out;
  };
  return { glow: v => { pane = v; }, peak: reset => { const h = peak; if (reset) peak = -1e9; return h; }, poly, polyO, up, box, panel, beam, blob, ball, raw, orb, tube, torus, at, toWorld, localY, heading, col, tint, meshes, setChunk: (c, p = 0) => { chunk = c; part = p; }, setFar: (on, tint, sign) => { far = !!on; if (tint) farTint = tint; if (sign) farSign = sign; }, flipped: () => T.f, scale: () => T.s, tris: () => tris };
};
