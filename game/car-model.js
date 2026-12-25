// Car shapes, built from code (no model files). One builder makes every car in car-fleet.js from its recipe.
// Local space: +z is the front, y is up from the road, the car's right side is -x.
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { ODD, EXTRAS } from './car-odd.js';

// The starter hatchback's numbers; other cars override some of them.
const BASE = {
  len: 1.975, wide: 0.86, low: 0.2, mid: 0.53, belt: 0.985, hood: 0.125, hoodZ: [0.62, 1.12], endPow: [5, 0.4], planPow: [6, 0.3],
  paint: '#17b6ae', roof: '#f6ecd4', dark: '#23272d', seat: '#e2702c', trim: '#0e6d72', bumper: '#f6ecd4', hub: '#f6ecd4', stripe: null,
  cab: { z0: -1.78, z1: 0.98, roof: 0.54, front: 0.78, rear: 0.6, inset: 0.115, lean: 0.2, pow: 2, round: 0.13, side: [[-1.19, -0.47], [-0.38, 0.52]], shield: [0.33, 0.93], back: [-1.7, -1.24] },
  seats: { z: 0, rear: -0.85 }, rack: [-0.05, -0.85], seams: [0.55, -0.45], arches: true, lamp: 0.14, cam: 1, edge: 0.13, plate: 'DRIVE',
};
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const smooth = (v, a, b) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

export const buildCarModel = (ctx, spec, design = {}) => {
  const { THREE } = ctx, look = ctx.look;
  const D = { ...BASE, ...design }, C = D.cab ? { ...BASE.cab, ...D.cab } : null;
  const R = spec.wheelR, axle = D.axle || spec.wheelbase / 2, halfTrack = spec.track / 2, LEN = D.len, WIDE = D.wide, MID = D.mid, LOW = D.low, ARCH = R + 0.1, TG = !!D.tailgate;     // TG: a square wagon tail, cut off flat and closed with its own panels
  const trash = [];                                            // everything this car must free when it is swapped out
  const mine = o => { trash.push(o); return o; };
  const shared = (name, color, make) => { let m = null; try { m = look && look.mat ? look.mat(name, { color }) : null; } catch (e) { m = null; } return m || mine(make()); };
  const std = (color, rough, metal = 0) => () => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
  const M = {
    paint: shared('paint', D.paint, std(D.paint, 0.35, 0.2)), roof: shared('paint', D.roof, std(D.roof, 0.4, 0.1)), bumper: D.bumperChrome ? shared('chrome', undefined, std('#eef2f5', 0.15, 1)) : shared('paint', D.bumper, std(D.bumper, 0.4, 0.1)),
    stripe: D.stripe ? shared('paint', D.stripe, std(D.stripe, 0.4, 0.1)) : null,
    dark: shared('plastic', D.dark, std(D.dark, 0.8)), trim: shared('plastic', D.trim, std(D.trim, 0.6)), seat: shared('plastic', D.seat, std(D.seat, 0.8)),
    chrome: shared('chrome', undefined, std('#eef2f5', 0.15, 1)),
    bits: mine(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.05 })),      // small things in many colors
  };
  // glass: tinted, with a painted sky reflection, so the inside is only hinted at
  { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; const g = cv.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, '#e6f5ff'); gr.addColorStop(0.3, '#a9d6ee'); gr.addColorStop(0.62, '#5f9cc4'); gr.addColorStop(1, '#3a6f96'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    g.globalAlpha = 0.34; g.fillStyle = '#ffffff'; for (const x of [40, 150]) { g.beginPath(); g.moveTo(x, 256); g.lineTo(x + 34, 256); g.lineTo(x + 124, 0); g.lineTo(x + 90, 0); g.fill(); g.beginPath(); g.moveTo(x - 256, 256); g.lineTo(x - 222, 256); g.lineTo(x - 132, 0); g.lineTo(x - 166, 0); g.fill(); }
    const t = mine(new THREE.CanvasTexture(cv)); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping;
    M.glass = mine(new THREE.MeshStandardMaterial({ map: t, transparent: true, opacity: 0.8, roughness: 0.12, metalness: 0.1 })); }
  // lamps change brightness, so they are this car's own materials
  const lamp = (color, glow, power) => mine(new THREE.MeshStandardMaterial({ color, emissive: glow, emissiveIntensity: power, roughness: 0.25 }));
  M.head = lamp('#fff6d8', '#ffe9a8', 0.9); M.tail = lamp('#a80f16', '#ff1a1a', 0.12); M.back = lamp('#f2f2f2', '#ffffff', 0); M.amber = lamp('#ff9a1f', '#ff7a00', 0.25);

  // ---- body outline ----
  const end = t => TG && t < 0 ? 0 : 1 - Math.pow(1 - Math.pow(Math.min(1, Math.abs(t)), D.endPow[0]), D.endPow[1]);             // how much the ends round off, 0..1
  const halfWide = z => TG && z < 0 ? WIDE * (1 - 0.03 * smooth(-z, LEN * 0.5, LEN)) : Math.max(0.012, WIDE * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(z / LEN), D.planPow[0])), D.planPow[1]));
  const deck = z => D.belt - (D.hood ? D.hood * smooth(z, D.hoodZ[0], D.hoodZ[1]) : 0) - 0.02 * smooth(-z, LEN * 0.76, LEN * 0.99);
  const topY = z => { const d = deck(z); return d - (d - MID) * end(z / LEN); };
  const lowY = z => LOW + (MID - LOW) * end(z / LEN);
  const archY = z => { let y = -1; if (!D.arches) return y; for (const c of [axle, -axle]) { const d = Math.abs(z - c); if (d < ARCH) y = Math.max(y, R + Math.sqrt(ARCH * ARCH - d * d)); } return y; };
  // z of the body skin at a given side offset and height, at the front (dir 1) or the back (dir -1)
  const skin = (x, y, dir) => { let lo = 0.3, hi = 1; for (let i = 0; i < 24; i++) { const t = (lo + hi) / 2, z = dir * t * LEN; (halfWide(z) * 0.97 > x && topY(z) > y + 0.015 && lowY(z) < y - 0.015 ? lo = t : hi = t); } return dir * lo * LEN; };

  // Skin stretched over rings. ring(z) gives the right half from bottom center to top center; pick(q, z) names a material slot.
  const loft = (zs, ring, pick, mats, uvOf) => {
    const pos = [], uv = [], lists = mats.map(() => []), rings = zs.map(ring), H = rings[0].length, N = 2 * H - 2;
    rings.forEach((half, i) => {
      for (let j = 0; j < N; j++) { const p = j < H ? half[j] : half[N - j], x = j < H ? p[0] : -p[0]; pos.push(x, p[1], zs[i]); if (uvOf) uvOf(x, p[1], zs[i], uv); else uv.push(j / N, zs[i] / 4); }
    });
    for (let i = 0; i < zs.length - 1; i++) for (let j = 0; j < N; j++) {
      const a = i * N + j, b = i * N + (j + 1) % N, c = a + N, d = b + N, q = j < H - 1 ? j : N - 1 - j;
      let slot = pick(q, (zs[i] + zs[i + 1]) / 2); if (!mats[slot]) slot = 0;
      lists[slot].push(a, b, c, b, d, c);
    }
    const g = mine(new THREE.BufferGeometry());
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    // make sure the faces point outward
    let out = 0; const all = lists.flat(), P = (k, o) => pos[k * 3 + o];
    for (let k = 0; k < all.length; k += 3) {
      const [a, b, c] = [all[k], all[k + 1], all[k + 2]];
      const ux = P(b, 0) - P(a, 0), uy = P(b, 1) - P(a, 1), uz = P(b, 2) - P(a, 2), vx = P(c, 0) - P(a, 0), vy = P(c, 1) - P(a, 1), vz = P(c, 2) - P(a, 2);
      out += (uy * vz - uz * vy) * P(a, 0) + (uz * vx - ux * vz) * (P(a, 1) - 0.75);
    }
    const index = [], used = []; let at = 0;
    lists.forEach((l, s) => { if (!l.length) return; if (out < 0) for (let k = 0; k < l.length; k += 3) { const t = l[k + 1]; l[k + 1] = l[k + 2]; l[k + 2] = t; } index.push(...l); g.addGroup(at, l.length, used.length); used.push(mats[s]); at += l.length; });
    g.setIndex(index); g.computeVertexNormals();
    return new THREE.Mesh(g, used);
  };
  const stations = (a, b, n, extra = []) => {
    const zs = []; for (let i = 0; i <= n; i++) zs.push(a + (b - a) * i / n);
    zs.push(...extra.filter(z => z > a && z < b)); zs.sort((p, q) => p - q);
    return zs.filter((z, i) => i === 0 || z - zs[i - 1] > 0.006);
  };

  // ---- lower body ----
  const bodyRing = z => {
    const hw = halfWide(z), yb = lowY(z), yt = topY(z), h = yt - yb, rb = Math.min(0.07, h * 0.3), rs = Math.min(D.edge, h * 0.36, hw * 0.5);
    const well = archY(z), xi = hw * 0.62, pts = [];
    const side = y => hw * (1 - 0.05 * Math.pow((clamp((y - yb) / Math.max(1e-4, h), 0, 1) - 0.5) / 0.5, 2));
    const put = (x, y, raise) => pts.push([x, raise && well > y ? Math.min(well, yt - 0.02) : y]);
    put(0, yb); put(xi * 0.5, yb); put(xi - 0.004, yb); put(xi, yb, 1); put(side(yb) - rb, yb, 1);
    for (const a of [0.5, 1]) { const an = a * Math.PI / 2; put(side(yb + rb) - rb + Math.sin(an) * rb, yb + rb - Math.cos(an) * rb, 1); }
    for (let k = 1; k <= 6; k++) { const y = yb + rb + (yt - rs - yb - rb) * k / 6; put(side(y), y, 1); }
    for (const a of [1 / 3, 2 / 3, 1]) { const an = a * Math.PI / 2, x0 = side(yt - rs) - rs; put(x0 + Math.cos(an) * rs, yt - rs + Math.sin(an) * rs); }
    const xs = side(yt - rs) - rs, crown = 0.035 * (1 - end(z / LEN));
    for (const f of [0.66, 0.33, 0]) put(xs * f, yt + crown * (1 - f * f));
    return pts;
  };
  const bodyZs = [];
  for (let i = 0; i <= 36; i++) bodyZs.push(LEN * Math.sin((i / 36 * 2 - 1) * Math.PI / 2));
  if (D.arches) for (const c of [axle, -axle]) for (let k = 0; k <= 14; k++) bodyZs.push(c + ARCH * Math.cos(k / 14 * Math.PI) * 0.999);
  const floorA = C ? C.z0 + 0.02 : 9, floorB = C ? C.z1 - 0.01 : 9, bed = D.bed || [9, 9];
  bodyZs.push(floorA, floorB, bed[0], bed[1]);
  // slots: 0 paint, 1 dark (underside, wheel wells, cabin floor, pickup bed), 2 stripe
  const bodyPick = (q, z) => q < 4 ? 1 : q >= 15 && ((z > floorA && z < floorB) || (z > bed[0] && z < bed[1])) ? 1 : q >= 17 && M.stripe ? 2 : 0;
  const body = new THREE.Group(); if (!D.odd) body.add(loft(stations(-LEN, LEN, 2, bodyZs), bodyRing, bodyPick, [M.paint, M.dark, M.stripe]));

  // ---- cabin: glass all round, painted roof and pillars ----
  let roofY = topY(0), cabin = null, glassTop = null, wipeZ = 0, cabRingAt = null, glassV = null;
  if (C) {
    const rise = z => { const u = clamp(Math.min((C.z1 - z) / C.front, TG ? 1 : (z - C.z0) / C.rear), 0, 1); return 1 - Math.pow(1 - u, C.pow); };
    const cabRing = z => {
      const w = rise(z), y0 = topY(z) - 0.03, h = 0.03 + (C.roof + 0.02 * smooth(-z, -0.2, 1.1)) * w, xb = Math.max(0.02, halfWide(z) - C.inset), xt = xb * (1 - C.lean * Math.min(1, h / 0.5));
      const rr = Math.min(C.round, h * 0.45, xt * 0.5), yc = y0 + h - rr, pts = [[0, y0], [xb * 0.5, y0], [xb, y0]];
      for (let k = 1; k <= 6; k++) { const f = k / 6; pts.push([xb + (xt - xb) * f + 0.018 * Math.sin(f * Math.PI) * w, y0 + (yc - y0) * f]); }
      for (const a of [0.5, 1]) { const an = a * Math.PI / 2; pts.push([xt - rr + Math.cos(an) * rr, yc + Math.sin(an) * rr]); }
      const xs = xt - rr; for (const f of [0.66, 0.33, 0]) pts.push([xs * f, yc + rr + 0.03 * w * (1 - f * f)]);
      return pts;
    };
    const inAny = (z, list) => list.some(r => r && z > r[0] && z < r[1]);
    // windshield and rear window run almost the full width, down to a thin dark cowl; the frontmost side window reaches the pillar
    const lipU = 1 - Math.pow(0.9, 1 / C.pow);                                       // where the glass has risen a tenth of the way: its bottom edge
    const shield = [Math.min(C.shield[0], C.z1 - C.front * 0.86), C.z1 - C.front * lipU], back = C.back && !TG ? [C.z0 + C.rear * lipU, Math.max(C.back[1], C.z0 + C.rear * 0.86)] : null;
    const fz = Math.max(...C.side.map(r => r[1])), side = C.side.map(r => r[1] === fz ? [r[0], Math.max(fz, C.z1 - C.front * 0.45)] : r);
    const roofA = back ? back[1] : TG ? C.z0 : C.z0 + C.rear, roofB = shield[0], LIP = 0.028;
    // slots: 0 roof paint, 1 glass, 2 dark, 3 stripe
    const cabPick = (q, z) => {
      if (q < 3) return 2;                                                           // underside, and a dark sill line under the glass
      if (q <= 7) return inAny(z, side) && !(q === 7 && z > shield[0]) ? 1 : 0;      // side windows, with pillars between
      if (q === 8) return 0;                                                         // slim pillar and roof edge
      if (z > shield[1] || (back && z < back[0])) return 2;                          // cowl at the hood, lip at the tail
      if (inAny(z, [shield, back])) return 1;                                        // windshield and rear window
      if ((z <= shield[0] && z > shield[0] - LIP) || (back && z >= back[1] && z < back[1] + LIP)) return 2;   // dark line where glass meets roof
      return q >= 12 && M.stripe ? 3 : 0;
    };
    const top = topY(C.z0 + C.rear) + C.roof + 0.1, base = topY((C.z0 + C.z1) / 2) - 0.05;
    const glassUv = (x, y, z, uv) => uv.push(z * 0.42 + x * 0.25, clamp((y - base) / (top - base), 0.02, 0.98));
    cabin = loft(stations(C.z0, C.z1, 46, [...side.flat(), ...shield, shield[0] - LIP, ...(back ? [...back, back[1] + LIP] : []), ...Array.from({ length: 12 }, (_, k) => C.z1 - C.front * Math.pow((k + 0.5) / 12, 1.6)), ...Array.from({ length: 12 }, (_, k) => C.z0 + C.rear * Math.pow((k + 0.5) / 12, 1.6))]), cabRing, cabPick, [M.roof, M.glass, M.dark, M.stripe], glassUv);
    body.add(cabin); cabRingAt = cabRing; glassV = y => clamp((y - base) / (top - base), 0.02, 0.98);
    glassTop = z => topY(z) + (C.roof + 0.03) * rise(z); wipeZ = shield[1] - 0.03;
    const zr = (roofA + roofB) / 2; roofY = topY(zr) + C.roof + 0.06;
  }

  // ---- small parts, gathered by material ----
  const bins = {}; const add = (key, g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => {
    const src = g; g = g.index ? g.toNonIndexed() : g; if (g !== src) src.dispose();
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(sx, sy, sz));
    g.applyMatrix4(m); for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k);
    (bins[key] ||= []).push(g); return g;
  };
  // a box with rounded edges and corners
  const rbox = (w, h, d, r, seg = 4) => {
    const g = new THREE.BoxGeometry(w, h, d, seg, seg, seg), p = g.attributes.position, n = g.attributes.normal, half = [w / 2, h / 2, d / 2];
    r = Math.min(r, w / 2, h / 2, d / 2);
    for (let i = 0; i < p.count; i++) {
      const v = [p.getX(i), p.getY(i), p.getZ(i)], inner = v.map((c, k) => clamp(c, -(half[k] - r), half[k] - r)), dir = v.map((c, k) => c - inner[k]), len = Math.hypot(...dir);
      if (len > 1e-6) { p.setXYZ(i, inner[0] + dir[0] / len * r, inner[1] + dir[1] / len * r, inner[2] + dir[2] / len * r); n.setXYZ(i, dir[0] / len, dir[1] / len, dir[2] / len); }
    }
    return g;
  };
  const mirror = f => { f(1); f(-1); };
  const cyl = (r, len, seg = 10) => new THREE.CylinderGeometry(r, r, len, seg);
  const bumperY = MID - 0.09;

  // bumpers: fat tubes that wrap each end
  for (const dir of D.odd ? [] : TG ? [1] : [1, -1]) {
    const from = D.arches ? clamp((axle + ARCH + 0.06) / LEN, 0.6, 0.93) : 0.8, pts = [], ts = [from, from + (0.993 - from) * 0.33, from + (0.993 - from) * 0.66, from + (0.993 - from) * 0.9, 0.993];
    for (const t of ts) pts.push(new THREE.Vector3(halfWide(t * LEN) + 0.035, bumperY, dir * t * LEN));
    pts.push(new THREE.Vector3(0, bumperY, dir * (LEN + 0.035)));
    for (const t of ts.slice().reverse()) pts.push(new THREE.Vector3(-halfWide(t * LEN) - 0.035, bumperY, dir * t * LEN));
    add('bumper', new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), 40, 0.085, 8, false), 0, 0, 0, 0, 0, 0, 1, 1.15, 1);
    for (const p of [pts[0], pts[pts.length - 1]]) add('bumper', new THREE.SphereGeometry(0.085, 10, 8), p.x, p.y, p.z, 0, 0, 0, 1, 1.15, 1);
  }
  // wheel arch lips
  if (D.arches) mirror(s => { for (const c of [axle, -axle]) add('trim', new THREE.TorusGeometry(ARCH + 0.012, 0.05, 8, 22, Math.PI), s * (halfWide(c) - 0.035), R, c, 0, Math.PI / 2, 0, 1, 1, 0.75); });
  // lamps and face
  const lx = WIDE * 0.58, ly = MID + 0.135, lr = D.lamp, ty = Math.min(MID + 0.21, D.belt - 0.14), tx = WIDE * 0.66;
  if (!D.odd) mirror(s => {
    const hz = skin(lx, ly, 1) - lr * 0.72;
    if (D.lampBox) { const bz = skin(lx, ly, 1); add('head', rbox(0.3, 0.16, 0.1, 0.03), s * lx, ly, bz - 0.02); add('chrome', rbox(0.34, 0.2, 0.08, 0.03), s * lx, ly, bz - 0.04); add('amber', rbox(0.1, 0.16, 0.09, 0.03), s * (lx + 0.21), ly, bz - 0.05); }
    else { add('head', new THREE.SphereGeometry(lr, 18, 12), s * lx, ly, hz, 0, 0, 0, 1, 1, 0.62); add('chrome', new THREE.TorusGeometry(lr + 0.002, 0.022, 8, 24), s * lx, ly, hz + 0.015); }
    if (!TG) add('tail', rbox(0.25, 0.17, 0.16, 0.06), s * tx, ty, skin(tx, ty, -1) + 0.1, 0, s * -0.35, 0);
    if (!TG) add('back', rbox(0.12, 0.1, 0.12, 0.04), s * tx * 0.58, ty - 0.02, skin(tx * 0.58, ty - 0.02, -1) + 0.06, 0, s * -0.12, 0);
    add('amber', new THREE.SphereGeometry(0.05, 10, 8), s * (halfWide(LEN * 0.82) - 0.02), MID + 0.07, LEN * 0.82, 0, 0, 0, 1, 1, 0.7);
  });
  if (!D.odd) { const gy = MID + 0.11, gz = skin(0.2, gy, 1);
  add('dark', rbox(WIDE * 0.72, 0.1, 0.1, 0.045), 0, gy, gz - 0.02);
  add('chrome', rbox(WIDE * 0.58, 0.018, 0.02, 0.008), 0, gy, gz + 0.032);
  add('chrome', cyl(0.035, 0.22, 12), -WIDE * 0.49, LOW + 0.05, -LEN + 0.115, Math.PI / 2); }

  if (C) {
    const mz = C.z1 - 0.38, my = topY(mz) + 0.105, mxw = halfWide(mz);
    mirror(s => {
      add('paint', rbox(0.2, 0.13, 0.1, 0.045), s * (mxw + 0.07), my, mz, 0, s * 0.15, 0);
      add('chrome', rbox(0.16, 0.095, 0.02, 0.008), s * (mxw + 0.072), my, mz - 0.052, 0, s * 0.15, 0);
      add('dark', rbox(0.14, 0.04, 0.05, 0.015), s * (mxw - 0.06), my - 0.05, mz + 0.01);
      // door seams and handle: thin dark grooves so the side reads as panels
      for (const z of D.seams) add('dark', rbox(0.012, (D.belt - LOW) * 0.62, 0.014, 0.004, 1), s * (halfWide(z) - 0.007), (D.belt + LOW) / 2 + 0.06, z);
      add('chrome', rbox(0.03, 0.035, 0.15, 0.012), s * (halfWide(D.seams[0] - 0.85) - 0.018), D.belt - 0.125, D.seams[0] - 0.85);
    });
    for (const z of D.rack || []) { add('chrome', cyl(0.02, WIDE * 1.35, 8), 0, roofY + 0.045, z, 0, 0, Math.PI / 2); mirror(s => add('dark', rbox(0.05, 0.09, 0.07, 0.02), s * WIDE * 0.58, roofY + 0.005, z)); }
    add('dark', new THREE.CylinderGeometry(0.006, 0.01, 0.5, 6), WIDE * 0.49, roofY + 0.2, C.z0 + 0.73, -0.35);
    // inside: seats, dash, steering wheel on the left (+x)
    const S = D.seats, floor = topY(S.z) - 0.02, sx = Math.min(0.36, WIDE * 0.42), tall = Math.min(1, (C.roof - 0.1) / 0.44);
    mirror(s => {
      add('seat', rbox(0.46, 0.14, 0.46, 0.06), s * sx, floor + 0.05, S.z);
      add('seat', rbox(0.46, 0.36 * tall, 0.13, 0.06), s * sx, floor + 0.2 * tall, S.z - 0.24, -0.2);
      add('seat', rbox(0.24, 0.12, 0.1, 0.045), s * sx, floor + 0.41 * tall, S.z - 0.29, -0.2);
    });
    if (S.rear !== null) { add('seat', rbox(WIDE * 1.4, 0.14, 0.4, 0.06), 0, floor + 0.05, S.rear); add('seat', rbox(WIDE * 1.4, 0.34 * tall, 0.13, 0.06), 0, floor + 0.2 * tall, S.rear - 0.21, -0.22); }
    add('dark', rbox(WIDE * 1.58, 0.1, 0.3, 0.05), 0, floor + 0.03, S.z + 0.66);
    mirror(s => add('dark', rbox(0.36, 0.014, 0.024, 0.006, 1), s * 0.24 + 0.05, glassTop(wipeZ) + 0.012, wipeZ, 0, 0.06, 0));      // wipers parked on the cowl
    add('dark', cyl(0.022, 0.26, 8), sx, floor + 0.17, S.z + 0.5, 1.15);
    add('dark', new THREE.TorusGeometry(0.155, 0.024, 8, 22), sx, floor + 0.225, S.z + 0.385, -0.42);
    add('chrome', cyl(0.04, 0.03, 12), sx, floor + 0.225, S.z + 0.385, 1.15);
  }
  // ---- square wagon tail: flat panels that close the cut-off loft ----
  const gateY = MID + 0.125;                                    // middle of the plate recess
  if (TG && C) {
    const zb = -LEN, hwB = halfWide(zb);
    const outline = half => { const sh = new THREE.Shape(); half.forEach((p, i) => i ? sh.lineTo(p[0], p[1]) : sh.moveTo(p[0], p[1])); for (let i = half.length - 2; i > 0; i--) sh.lineTo(-half[i][0], half[i][1]); sh.closePath(); return sh; };
    const round = (path, pts, r) => { pts.forEach((p, i) => { const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length], la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]), sx = p[0] + (a[0] - p[0]) / la * r, sy = p[1] + (a[1] - p[1]) / la * r; if (i) path.lineTo(sx, sy); else path.moveTo(sx, sy); path.quadraticCurveTo(p[0], p[1], p[0] + (b[0] - p[0]) / lb * r, p[1] + (b[1] - p[1]) / lb * r); }); path.closePath(); return path; };
    add('paint', new THREE.ShapeGeometry(outline(bodyRing(zb))), 0, 0, zb, 0, Math.PI, 0);                     // the tailgate
    // upper half: a painted frame with a rectangular window cut in it
    const ring = cabRingAt(C.z0), y0 = ring[2][1], xb = ring[2][0], yc = ring[8][1], xt = ring[8][0], yTop = ring[10][1], fr = 0.085;
    const ga = y0 + fr + 0.015, gb = yTop - fr, xa = y => xb + (xt - xb) * clamp((y - y0) / (yc - y0), 0, 1) - fr - 0.01;
    const win = [[-xa(ga), ga], [xa(ga), ga], [xa(gb), gb], [-xa(gb), gb]], seal = win.map(p => [p[0] + Math.sign(p[0]) * 0.016, p[1] + (p[1] > (ga + gb) / 2 ? 0.016 : -0.016)]);
    const cap = outline(ring), doors = D.tailgate === 'doors'; if (!doors) cap.holes.push(round(new THREE.Path(), win, 0.035));   // 'doors': a windowless van back
    add('roof', new THREE.ShapeGeometry(cap), 0, 0, C.z0, 0, Math.PI, 0); add('roof', new THREE.ShapeGeometry(cap), 0, 0, C.z0 + 0.004);
    if (doors) { add('dark', rbox(0.014, yTop - gateY - 0.24, 0.014, 0.004, 1), 0, (yTop + gateY + 0.16) / 2, C.z0 - 0.001); add('chrome', rbox(0.035, 0.16, 0.035, 0.012), 0.07, y0 + 0.3, C.z0 - 0.008); } else {
    const pane = new THREE.ShapeGeometry(round(new THREE.Shape(), win, 0.035)), pp = pane.attributes.position, pu = pane.attributes.uv;
    for (let i = 0; i < pp.count; i++) pu.setXY(i, pp.getX(i) * 0.25 + 0.3, glassV(pp.getY(i)));
    add('glass', pane, 0, 0, C.z0 + 0.002, 0, Math.PI, 0);
    const rim = round(new THREE.Shape(), seal, 0.045); rim.holes.push(round(new THREE.Path(), win, 0.035));
    add('dark', new THREE.ShapeGeometry(rim), 0, 0, C.z0 - 0.003, 0, Math.PI, 0); }
    add('roof', rbox(2 * xt + 0.02, 0.04, 0.09, 0.014), 0, yTop + 0.012, C.z0 - 0.005);                        // roof edge, a small lip over the glass
    // lower half: handle, plate recess, lamps, bumper
    if (!doors) add('chrome', rbox(0.22, 0.04, 0.04, 0.012), 0, gateY + 0.175, zb - 0.006);
    add('dark', rbox(0.52, 0.26, 0.03, 0.01, 1), 0, gateY, zb + 0.002);
    const lw = 0.2, lb = bumperY + 0.105, lt = D.belt - 0.09, lh = lt - lb, lyc = (lt + lb) / 2, lxc = hwB * 0.975 - 0.025 - lw / 2;
    mirror(s => {
      add('chrome', rbox(lw + 0.03, lh + 0.03, 0.03, 0.01, 1), s * lxc, lyc, zb - 0.004);
      add('tail', rbox(lw, lh, 0.05, 0.012, 2), s * lxc, lyc, zb - 0.012);
      add('amber', rbox(0.085, 0.072, 0.05, 0.01, 1), s * (lxc + lw / 2 - 0.052), lb + 0.135, zb - 0.02);
      add('back', rbox(0.085, 0.072, 0.05, 0.01, 1), s * (lxc + lw / 2 - 0.052), lb + 0.052, zb - 0.02);
      add('dark', rbox(0.012, lh, 0.012, 0.004, 1), s * (lxc - lw / 2 - 0.045), lyc, zb);                      // gate seam
      const from = axle + ARCH + 0.05, l = LEN - 0.02 - from;
      add('bumper', rbox(0.07, 0.17, l, 0.025), s * (hwB + 0.025), bumperY, -from - l / 2);
    });
    add('bumper', rbox(2 * hwB + 0.12, 0.17, 0.17, 0.028), 0, bumperY, zb - 0.045);
    add('dark', rbox(2 * hwB - 0.1, 0.032, 0.02, 0.008, 1), 0, bumperY, zb - 0.128);
  }
  // ---- extras that make each car its own ----
  if (D.rails && C) { const [a, b] = D.rails; mirror(s => { add('chrome', cyl(0.022, b - a, 8), s * WIDE * 0.56, roofY + 0.05, (a + b) / 2, Math.PI / 2); for (const z of [a + 0.08, (a + b) / 2, b - 0.08]) add('chrome', rbox(0.04, 0.07, 0.07, 0.015, 1), s * WIDE * 0.56, roofY + 0.012, z); }); }
  if (D.sideTrim) mirror(s => add('chrome', rbox(0.014, 0.035, 2 * (axle - ARCH) - 0.16, 0.006, 1), s * (halfWide(0) + 0.001), MID + 0.1, 0));
  if (D.roofBox) { const [z, l, h, w] = D.roofBox; add('trim', rbox(w * 2, h, l, 0.08), 0, roofY + 0.07 + h / 2, z); }
  if (D.bed) {                                                  // pickup bed: walls, tailgate, a crate
    const [a, b] = D.bed, l = b - a, y = D.belt + 0.1;
    mirror(s => add('paint', rbox(0.1, 0.26, l, 0.04), s * (halfWide((a + b) / 2) - 0.09), y, (a + b) / 2));
    add('paint', rbox(WIDE * 1.8, 0.26, 0.1, 0.04), 0, y, a + 0.02); add('paint', rbox(WIDE * 1.8, 0.3, 0.1, 0.04), 0, y + 0.02, b);
    add('seat', rbox(0.5, 0.36, 0.5, 0.03, 2), -0.2, D.belt + 0.17, a + 0.55, 0, 0.3, 0); add('trim', rbox(0.56, 0.05, 0.56, 0.02, 1), -0.2, D.belt + 0.36, a + 0.55, 0, 0.3, 0);
  }
  if (D.rollBar !== undefined) { mirror(s => add('chrome', cyl(0.035, 0.62, 10), s * WIDE * 0.72, D.belt + 0.3, D.rollBar)); add('chrome', cyl(0.035, WIDE * 1.5, 10), 0, D.belt + 0.6, D.rollBar, 0, 0, Math.PI / 2); mirror(s => add('head', new THREE.SphereGeometry(0.075, 12, 8), s * WIDE * 0.4, D.belt + 0.68, D.rollBar + 0.03, 0, 0, 0, 1, 1, 0.7)); }
  if (D.scoop) { add('dark', rbox(0.42, 0.13, 0.62, 0.055), 0, topY(D.scoop) + 0.05, D.scoop); mirror(s => add('chrome', cyl(0.04, 0.7, 10), s * (WIDE + 0.01), LOW + 0.03, -0.35, Math.PI / 2)); }
  if (D.spoiler) { add('paint', rbox(WIDE * 1.75, 0.045, 0.26, 0.02), 0, topY(D.spoiler) + 0.24, D.spoiler, 0.12); mirror(s => add('dark', rbox(0.05, 0.24, 0.12, 0.015, 1), s * WIDE * 0.6, topY(D.spoiler) + 0.12, D.spoiler + 0.02)); }
  if (D.sign && C) {                                            // a made-up bakery name on the van's sides and back
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256; const g = cv.getContext('2d');
    g.fillStyle = '#f7f4ea'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#e0a23a'; g.beginPath(); g.roundRect(56, 44, 150, 96, 44); g.fill(); g.fillStyle = '#c9812a'; for (const x of [96, 131, 166]) { g.save(); g.translate(x, 92); g.rotate(-0.4); g.fillRect(-5, -30, 10, 60); g.restore(); }
    g.fillStyle = '#1e3f6b'; g.font = '900 60px "Arial Black", Arial, sans-serif'; g.textBaseline = 'middle'; g.fillText('FRESH', 232, 66); g.fillText('LOAF', 232, 126);
    g.fillStyle = '#d2161e'; g.fillRect(40, 176, 432, 12); g.fillStyle = '#1e3f6b'; g.font = '700 30px Arial, sans-serif'; g.fillText('bread on wheels', 150, 220);
    const tex = mine(new THREE.CanvasTexture(cv)); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; M.sign = mine(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 }));
    const [z, h] = D.sign, zc = z + 0.9, y = D.belt + 0.1 + h / 2, tilt = Math.atan(C.lean * (halfWide(zc) - C.inset) / 0.5);
    mirror(s => { const p = new THREE.PlaneGeometry(1.8, h); add('sign', p, s * (halfWide(zc) - C.inset + 0.03), y, zc, 0, s * Math.PI / 2, 0, 1, 1, 1); void tilt; });
    add('dark', rbox(0.014, C.roof * 0.86, 0.02, 0.004, 1), 0, D.belt + C.roof * 0.48, C.z0 + 0.075); add('chrome', rbox(0.035, 0.14, 0.03, 0.01), 0.07, D.belt + C.roof * 0.4, C.z0 + 0.06);
  }
  if (D.couch) {                                                // a sofa on a go-kart frame, with a reading lamp
    const y = D.belt;
    add('seat', rbox(1.56, 0.26, 0.9, 0.09), 0, y + 0.13, -0.1); add('seat', rbox(1.56, 0.66, 0.26, 0.11), 0, y + 0.52, -0.56, -0.12);
    mirror(s => { add('seat', rbox(0.26, 0.5, 0.98, 0.11), s * 0.82, y + 0.3, -0.12); add('roof', rbox(0.6, 0.15, 0.62, 0.07), s * 0.34, y + 0.31, -0.02); add('roof', rbox(0.6, 0.4, 0.15, 0.07), s * 0.34, y + 0.6, -0.4, -0.12); });
    add('amber', rbox(0.34, 0.34, 0.13, 0.06), -0.5, y + 0.56, -0.3, -0.3, 0, 0.35);
    add('dark', cyl(0.025, 0.62, 8), 0.34, y + 0.3, 0.62, 0.55); add('dark', new THREE.TorusGeometry(0.17, 0.026, 8, 22), 0.34, y + 0.585, 0.455, -1.02); add('chrome', cyl(0.04, 0.03, 12), 0.34, y + 0.585, 0.455, 0.55);
    add('chrome', cyl(0.02, 1.25, 8), -0.84, y + 0.72, -0.72); add('chrome', cyl(0.11, 0.03, 14), -0.84, y + 0.11, -0.72);
    add('head', new THREE.CylinderGeometry(0.13, 0.24, 0.3, 16, 1, true), -0.84, y + 1.38, -0.72);
    mirror(s => { add('trim', cyl(0.03, 0.5, 8), s * 0.66, R + 0.02, axle, 0, 0, Math.PI / 2); add('trim', cyl(0.03, 0.5, 8), s * 0.66, R + 0.02, -axle, 0, 0, Math.PI / 2); });
  }
  // the vehicles that are not cars, and the bigger extras, are built in car-odd.js
  if (D.odd || D.extra) {
    const bits = (color, g, x, y, z, rx, ry, rz, sx, sy, sz, on = '') => { g = add(on + 'bits', g, x, y, z, rx, ry, rz, sx, sy, sz); const c = new THREE.Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
    const rod = (key, a, b, r) => { const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), g = cyl(r, d.length(), 8); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize())); A.addScaledVector(d, 0.5); return add(key, g, A.x, A.y, A.z); };
    const kit = { THREE, add, bits, rod, rbox, cyl, mirror, side: halfWide, top: topY };
    if (D.odd) ODD[D.odd](kit);
    if (D.extra) EXTRAS[D.extra](kit, { roofY, belt: D.belt, len: LEN, wall: (z, up) => { const xb = halfWide(z) - C.inset; return xb * (1 - C.lean * Math.min(1, up / C.roof) * Math.min(1, C.roof / 0.5)) + 0.018; } });
  }
  if (bins.roof && D.couch) { bins.cushion = bins.roof; delete bins.roof; M.cushion = shared('plastic', '#e9dcb8', std('#e9dcb8', 0.8)); }

  // '@' parts turn with the front wheel, '#' parts spin
  const holder = spot => { const g = new THREE.Group(); if (spot) { g.position.set(...spot); body.add(g); } return g; }, turner = D.turner ? holder(D.turner) : null, spinner = D.spinner ? holder(D.spinner) : null;
  for (const bin of Object.keys(bins)) { const on = bin[0] === '@' ? turner : bin[0] === '#' ? spinner : null, key = on ? bin.slice(1) : bin, g = mine(mergeGeometries(bins[bin])); bins[bin].forEach(b => b.dispose()); if (on === turner && on) g.translate(-D.turner[0], -D.turner[1], -D.turner[2]); else if (on) g.translate(0, -D.spinner[1], 0); const mesh = new THREE.Mesh(g, M[key]); mesh.name = key; if (key === 'head' && D.couch) mesh.material = mine(M.head.clone()), mesh.material.side = THREE.DoubleSide; (on || body).add(mesh); }

  // license plates
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128;
  const g2 = cv.getContext('2d');
  g2.fillStyle = '#111'; g2.fillRect(0, 0, 256, 128); g2.fillStyle = '#ffd60a'; g2.beginPath(); g2.roundRect(8, 8, 240, 112, 14); g2.fill();
  g2.fillStyle = '#111'; g2.font = '900 74px "Arial Black", Arial, sans-serif'; g2.textAlign = 'center'; g2.textBaseline = 'middle'; g2.font = '900 ' + (D.plate.length > 5 ? 52 : 66) + 'px "Arial Black", Arial, sans-serif'; g2.fillText(D.plate, 128, 68, 224);
  const plateTex = mine(new THREE.CanvasTexture(cv)); plateTex.colorSpace = THREE.SRGBColorSpace; plateTex.anisotropy = 4;
  const plateMat = mine(new THREE.MeshStandardMaterial({ map: plateTex, roughness: 0.6 }));
  const pf = new THREE.PlaneGeometry(0.4, 0.2).toNonIndexed(), pr = new THREE.PlaneGeometry(0.4, 0.2).toNonIndexed();
  const [front, rear] = D.plates || [[0, bumperY, LEN + 0.128], [0, TG ? gateY : bumperY, TG ? -LEN - 0.02 : -LEN - 0.128]];       // [x, y, z], and no front plate on the smallest ones
  if (front) pf.translate(...front); pr.rotateY(Math.PI); pr.translate(...rear);
  body.add(new THREE.Mesh(mine(mergeGeometries(front ? [pf, pr] : [pr])), plateMat)); pf.dispose(); pr.dispose();

  // ---- wheels: one mesh each, colored per vertex ----
  const tint = (g, color) => { const src = g; g = g.index ? g.toNonIndexed() : g; if (g !== src) src.dispose(); const c = new THREE.Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
  const W = D.tire || D.couch ? D.tire || 0.3 : Math.min(0.3, 0.25 * R / 0.33 + 0.02 * (R > 0.34)), ri = R * 0.6, prof = [];
  for (const [r, x] of [[ri - 0.01, -W / 2], [R - 0.06, -W / 2], [R - 0.02, -W / 2 + 0.015], [R, -W / 2 + 0.05], [R, W / 2 - 0.05], [R - 0.02, W / 2 - 0.015], [R - 0.06, W / 2], [ri - 0.01, W / 2]]) prof.push(new THREE.Vector2(r, x));
  const parts = [tint(new THREE.LatheGeometry(prof, 28), '#24252b'), tint(new THREE.CylinderGeometry(ri, ri, W - 0.03, 24), D.hub)];
  for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2, h = new THREE.CylinderGeometry(ri * 0.215, ri * 0.215, W + 0.004, 10); h.translate(Math.cos(a) * ri * 0.625, 0, Math.sin(a) * ri * 0.625); parts.push(tint(h, '#2a2d33')); }
  for (const side of [1, -1]) { const cap = new THREE.SphereGeometry(ri * 0.3, 12, 8); cap.scale(1, 0.5, 1); cap.translate(0, side * (W / 2 - 0.005), 0); parts.push(tint(cap, '#dfe5ea')); }
  if (D.whitewall) for (const side of [1, -1]) parts.push(tint(new THREE.RingGeometry(ri + 0.012, R - 0.062, 28).rotateX(side * -Math.PI / 2).translate(0, side * (W / 2 + 0.003), 0), '#f3f1ea'));
  for (const g of parts) for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) g.deleteAttribute(k);
  const wheelGeo = mine(mergeGeometries(parts)); parts.forEach(g => g.dispose()); wheelGeo.rotateZ(Math.PI / 2);     // made upright; laid on the axle (x)
  const wheelMat = mine(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, metalness: 0.05 }));
  const group = new THREE.Group(), wheels = [];
  group.add(body);
  // order matches the physics corners: front left, front right, rear left, rear right (right = -x)
  // D.wheels puts them somewhere else: [x, z, radius] for each corner, or null for a corner without one
  [[1, axle], [-1, axle], [1, -axle], [-1, -axle]].forEach(([side, z], i) => {
    const pivot = new THREE.Group(), spin = new THREE.Mesh(wheelGeo, wheelMat), own = D.wheels ? D.wheels[i] : [side * halfTrack, z, R], r = own ? own[2] || R : R;
    if (own) pivot.position.set(own[0], r, own[1]); else pivot.visible = false;
    if (r !== R) spin.scale.set(1, r / R, r / R);
    pivot.add(spin); group.add(pivot); wheels.push({ pivot, spin, side, z, r, own: D.wheels ? own : null, turns: i < 2 && !D.fixed });
  });
  group.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });

  let brakeOn = null, backOn = null;
  const lights = (brake, back) => {
    if (brake !== brakeOn) { brakeOn = brake; M.tail.emissiveIntensity = brake ? 1.15 : 0.12; M.tail.color.set(brake ? '#ff1e1e' : '#a80f16'); }
    if (back !== backOn) { backOn = back; M.back.emissiveIntensity = back ? 2.2 : 0; }
  };
  lights(false, false); group.userData.long = LEN * 2;
  // Free everything this car made. Materials borrowed from look.mat are shared and stay.
  const dispose = () => { if (group.parent) group.parent.remove(group); for (const o of trash) o.dispose(); trash.length = 0; };
  return { group, body, wheels, turner, spinner, lights, roofY, length: LEN * 2, height: D.tall || (C ? roofY : D.belt + 1.0), cam: D.cam, dispose };
};
