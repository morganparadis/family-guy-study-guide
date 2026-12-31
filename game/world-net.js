// The street network of the whole town as a distance field: where the asphalt, curbs, and sidewalks are,
// how high the ground is, where the water is, where the lots go, and where the car starts.
// Everything here is plain math in world meters (x east, z south), so it also runs without three.js.
import { landmarkSize, harborDecks } from './buildings-landmarks.js';
import { ONE_OF_EACH, GARAGE } from './buildings-signs.js';

export const CURB = .14;        // how far the sidewalk and lawns sit above the asphalt
export const FACE = .1;         // width of the sloped curb face
export const CURB_W = .32;      // curb face plus curb top
export const WALK = 2.5;        // distance from the road edge to the back of the sidewalk
export const EDGE = 26;         // the car can go this far past the edge of town before the hedges stop it
export const PAD_SIDE = 1.5, PAD_FRONT = 3.5, FALL_FRONT = 3; // each lot's level pad: inset from the sides and back, inset from the front, and the front slope
export const WATER = -3.1;      // height of every water surface
const FILLET = 4.2, REACH = 26, CELL = 26, HILL = 1, BED = WATER - 1.4;
const HOME = [455, 1130, 1155, 1690]; // the first neighborhood, in map units: the only blocks with ordinary houses and shops so far
// Where each place stands on the site's town map (the front step, in map units). The same table as SPOT in town-map.js.
const PLACES = { preschool: [1222, 1330], park: [1374, 1354], school: [1215, 1535], church: [817, 1562], pharmacy: [1570, 1391], clam: [1580, 1235], market: [430, 1575], mall: [522, 1846], bowling: [880, 1790],
  theater: [1929, 1146], library: [1480, 1062], cityhall: [1777, 971], court: [1913, 1041], museum: [1902, 963], news: [1811, 1154], police: [2027, 956], ballpark: [2400, 960], hospital: [1980, 1410], brewery: [2350, 1230],
  toy: [2595, 985], harbor: [2400, 1500], mansion: [2700, 1705], airport: [2795, 432], zoo: [1340, 660], cemetery: [1570, 670], burger: [1295, 1120], pets: [400, 1150], superstore: [210, 1612], rink: [350, 895],
  records: [1798, 1050], coffee: [1635, 1060], therapy: [1338, 1024], fuzzy: [2080, 1165], fire: [2160, 1290], minimart: [270, 1428], cheesie: [1400, 1792], golf: [950, 300], retire: [1600, 455], funland: [2120, 425] };

export const makeNet = ctx => {
  const { city, AREA, ORIGIN } = ctx, MW = city.W || 3200, MH = city.H || 2100, INSET = 30;
  const town = { x0: INSET - ORIGIN.x, z0: INSET - ORIGIN.z, x1: MW - INSET - ORIGIN.x, z1: MH - INSET - ORIGIN.z }; // all the land there is: the whole map
  const B = { x0: Math.max(town.x0, AREA.x0 - ORIGIN.x), z0: Math.max(town.z0, AREA.z0 - ORIGIN.z), x1: Math.min(town.x1, AREA.x1 - ORIGIN.x), z1: Math.min(town.z1, AREA.z1 - ORIGIN.z) }; // the part core.js names as in play: traffic, coins, and missions keep to it
  const home = { x0: HOME[0] - ORIGIN.x, z0: HOME[1] - ORIGIN.z, x1: HOME[2] - ORIGIN.x, z1: HOME[3] - ORIGIN.z };
  const inHome = (x, z, pad) => x > home.x0 - pad && x < home.x1 + pad && z > home.z0 - pad && z < home.z1 + pad;
  const inTown = (x, z, pad) => x > town.x0 - pad && x < town.x1 + pad && z > town.z0 - pad && z < town.z1 + pad;

  // ---- roads: smooth center lines through the map's nodes ----
  const unit = (x, z) => { const l = Math.hypot(x, z) || 1; return [x / l, z / l]; };
  const smooth = (p, step = 2) => { // a curve through every point, with no overshoot where the spacing changes
    const out = [], n = p.length, dir = i => unit(p[Math.min(n - 1, i + 1)][0] - p[Math.max(0, i - 1)][0], p[Math.min(n - 1, i + 1)][1] - p[Math.max(0, i - 1)][1]);
    for (let i = 0; i < n - 1; i++) {
      const a = p[i], b = p[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ta = dir(i), tb = dir(i + 1), k = Math.max(1, Math.round(L / step));
      for (let j = 0; j < k; j++) { const t = j / k, t2 = t * t, t3 = t2 * t, h0 = 2 * t3 - 3 * t2 + 1, h1 = t3 - 2 * t2 + t, h2 = -2 * t3 + 3 * t2, h3 = t3 - t2;
        out.push([h0 * a[0] + h1 * L * ta[0] + h2 * b[0] + h3 * L * tb[0], h0 * a[1] + h1 * L * ta[1] + h2 * b[1] + h3 * L * tb[1]]); }
    }
    out.push(p[n - 1]); return out;
  };
  const segDist = (x, z, ax, az, bx, bz) => { const ux = bx - ax, uz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz || 1))); return Math.hypot(x - ax - ux * t, z - az - uz * t); };
  let roads = city.roads.map((road, id) => {
    const raw = road.d.slice(1).split('L').map(s => { const [x, y] = s.trim().split(/[ ,]+/).map(Number); return [x - ORIGIN.x, y - ORIGIN.z]; }).filter((q, i, a) => !i || Math.hypot(q[0] - a[i - 1][0], q[1] - a[i - 1][1]) > .5);
    return { id, name: road.name || '', w: road.w, hw: road.w / 2, raw };
  }).filter(r => r.raw.length > 1);
  for (const r of roads) { r.box = [1e9, 1e9, -1e9, -1e9]; for (const q of r.raw) { r.box[0] = Math.min(r.box[0], q[0]); r.box[1] = Math.min(r.box[1], q[1]); r.box[2] = Math.max(r.box[2], q[0]); r.box[3] = Math.max(r.box[3], q[1]); } }
  // distance from a point to a road's center line (1e9 if it is plainly farther than `reach`)
  const lineDist = (r, x, z, reach = 1e9) => { if (x < r.box[0] - reach || x > r.box[2] + reach || z < r.box[1] - reach || z > r.box[3] + reach) return 1e9;
    let m = 1e9; for (let i = 1; i < r.raw.length; i++) { const a = r.raw[i - 1], b = r.raw[i], e = segDist(x, z, a[0], a[1], b[0], b[1]); if (e < m) m = e; } return m; };
  const homeRoad = r => r.raw.some(q => inHome(q[0], q[1], 290)); // the streets the first neighborhood was laid out from
  for (const r of roads) {
    let pts = smooth(r.raw);
    // an end that stops on another street is pulled back so its round cap does not poke out of the far curb
    for (const end of [0, 1]) {
      const e = r.raw[end ? r.raw.length - 1 : 0], on = roads.filter(o => o !== r && lineDist(o, e[0], e[1], o.hw) < o.hw); if (!on.length) continue;
      if (homeRoad(r) && !on.some(homeRoad)) r['late' + end] = r.hw; // an end the first neighborhood never knew was joined: its lots are still counted from the old end
      if (end) pts.reverse(); let cut = r.hw;
      while (pts.length > 2 && cut > 0) { const L = Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]); if (L <= cut) { pts.shift(); cut -= L; } else { const t = cut / L; pts[0] = [pts[0][0] + (pts[1][0] - pts[0][0]) * t, pts[0][1] + (pts[1][1] - pts[0][1]) * t]; cut = 0; } }
      if (end) pts.reverse(); r['join' + end] = true;
    }
    r.pts = pts; r.s = [0]; for (let i = 1; i < pts.length; i++) r.s.push(r.s[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    r.len = r.s[pts.length - 1];
  }
  roads.forEach((r, i) => r.i = i);
  // point, direction, and left-hand normal at a distance s along a road
  const at = (r, s) => {
    s = Math.max(0, Math.min(r.len, s)); let lo = 0, hi = r.s.length - 1; while (hi - lo > 1) { const m = lo + hi >> 1; r.s[m] <= s ? lo = m : hi = m; }
    const a = r.pts[lo], b = r.pts[hi], t = (s - r.s[lo]) / (r.s[hi] - r.s[lo] || 1), [tx, tz] = unit(b[0] - a[0], b[1] - a[1]);
    return { x: a[0] + (b[0] - a[0]) * t, z: a[1] + (b[1] - a[1]) * t, tx, tz, nx: tz, nz: -tx };
  };

  // ---- the field: distance to the nearest road edge, negative on asphalt, with rounded corners where streets meet ----
  const cells = new Map(), SX = [], SZ = [], SU = [], SV = [], SR = [], SS = [], SL = [], SW = [], SQ = [];
  for (const r of roads) for (let i = 1; i < r.pts.length; i++) {
    const [ax, az] = r.pts[i - 1], [bx, bz] = r.pts[i];
    const k = SX.length, pad = r.hw + REACH; SX.push(ax); SZ.push(az); SU.push(bx - ax); SV.push(bz - az); SR.push(r.i); SS.push(r.s[i - 1]); SL.push((bx - ax) ** 2 + (bz - az) ** 2 || 1); SW.push(r.hw); SQ.push(Math.sqrt(SL[k]));
    for (let i = Math.floor((Math.min(ax, bx) - pad) / CELL); i <= Math.floor((Math.max(ax, bx) + pad) / CELL); i++) for (let j = Math.floor((Math.min(az, bz) - pad) / CELL); j <= Math.floor((Math.max(az, bz) + pad) / CELL); j++) {
      const key = i * 4096 + j; cells.has(key) ? cells.get(key).push(k) : cells.set(key, [k]); }
  }
  for (const [k, v] of cells) cells.set(k, Int32Array.from(v));
  const rid = new Int32Array(16), rd = new Float64Array(16), rs = new Float64Array(16), rside = new Float64Array(16);
  let found = 0;
  const scan = (x, z) => { // fills rid/rd with the distance to each nearby road's edge
    found = 0; const list = cells.get(Math.floor(x / CELL) * 4096 + Math.floor(z / CELL)); if (!list) return;
    for (let q = 0; q < list.length; q++) {
      const k = list[q], px = x - SX[k], pz = z - SZ[k], u = SU[k], v = SV[k]; let t = (px * u + pz * v) / SL[k]; t = t < 0 ? 0 : t > 1 ? 1 : t;
      const ex = px - u * t, ez = pz - v * t, r = SR[k], d = Math.sqrt(ex * ex + ez * ez) - SW[k];
      let m = 0; while (m < found && rid[m] !== r) m++;
      if (m === found) { if (found === 16) continue; found++; rid[m] = r; rd[m] = 1e9; }
      if (d < rd[m]) { rd[m] = d; rs[m] = SS[k] + t * SQ[k]; rside[m] = u * pz - v * px; }
    }
  };
  const dist = (x, z) => {
    scan(x, z); if (!found) return REACH;
    let d = rd[0]; for (let m = 1; m < found; m++) { const b = rd[m], h = FILLET - Math.abs(d - b); d = (d < b ? d : b) - (h > 0 ? h * h / FILLET * .25 : 0); }
    return d < REACH ? d : REACH;
  };
  const blend = (x, z) => { // how much the corner rounding is changing the field here, in meters
    scan(x, z); if (found < 2) return 0; let d = rd[0], most = 0;
    for (let m = 1; m < found; m++) { const b = rd[m], h = FILLET - Math.abs(d - b), cut = h > 0 ? h * h / FILLET * .25 : 0; most = Math.max(most, cut); d = Math.min(d, b) - cut; }
    return most;
  };
  // the nearest road: { road, s (distance along it), side (+1 left of travel, -1 right), d (to its edge) }
  const nearest = (x, z, skip) => { scan(x, z); let best = -1; for (let m = 0; m < found; m++) if (roads[rid[m]] !== skip && (best < 0 || rd[m] < rd[best])) best = m; return best < 0 ? null : { road: roads[rid[best]], s: rs[best], side: rside[best] > 0 ? -1 : 1, d: rd[best] }; };

  // ---- water: the map's bay, lake, river, and brook, as a smooth 0..1 value on a 16 m grid that is filled in only where someone asks ----
  const WM = 256, BIG = 128, wx0 = Math.floor((town.x0 - WM) / BIG) * BIG, wz0 = Math.floor((town.z0 - WM) / BIG) * BIG, cc = Math.ceil((town.x1 + WM - wx0) / BIG) + 1, cr = Math.ceil((town.z1 + WM - wz0) / BIG) + 1, wc = (cc - 1) * 8 + 1, wr = (cr - 1) * 8 + 1;
  const wetB = new Int8Array(wc * wr).fill(-1), wetV = new Float32Array(wc * wr).fill(-1), coarse = new Int8Array(cc * cr).fill(-1), shore = new Int8Array((cc + 1) * (cr + 1)).fill(-1);
  const clamp = (v, lo, hi) => v < lo ? lo : v > hi ? hi : v;
  const isWet = city.water ? (x, z, r) => city.water(clamp(x + ORIGIN.x, 2, MW - 2), clamp(z + ORIGIN.z, 16, MH - 2), r) : () => false; // past the edge of the map the water carries on
  const corner = (I, J) => { const k = J * (cc + 1) + I; let v = shore[k]; if (v < 0) shore[k] = v = isWet(wx0 + I * BIG, wz0 + J * BIG, 0) ? 1 : 0; return v; };
  // a 128 m square: 0 dry all over, 2 open water all over, 1 some of each (only these are looked at closely)
  const maybe = (I, J) => { I = clamp(I, 0, cc - 1); J = clamp(J, 0, cr - 1); const k = J * cc + I; let v = coarse[k];
    if (v < 0) { const n = corner(I, J) + corner(I + 1, J) + corner(I, J + 1) + corner(I + 1, J + 1), x = wx0 + I * BIG + 64, z = wz0 + J * BIG + 64; coarse[k] = v = n === 4 && isWet(x, z, 0) ? 2 : n || isWet(x, z, 110) ? 1 : 0; }
    return v; };
  const wb = (i, j) => { i = clamp(i, 0, wc - 1); j = clamp(j, 0, wr - 1); const k = j * wc + i; let v = wetB[k]; if (v < 0) { const m = maybe(i >> 3, j >> 3); wetB[k] = v = m === 2 || (m && isWet(wx0 + i * 16, wz0 + j * 16, 16)) ? 1 : 0; } return v; };
  const wv = (i, j) => { const k = j * wc + i; let v = wetV[k]; if (v < 0) wetV[k] = v = (4 * wb(i, j) + 2 * (wb(i - 1, j) + wb(i + 1, j) + wb(i, j - 1) + wb(i, j + 1)) + wb(i - 1, j - 1) + wb(i + 1, j - 1) + wb(i - 1, j + 1) + wb(i + 1, j + 1)) / 16; return v; };
  // the harbor's basin: behind its lot the bank is dug straight down, so there is deep water right up to the sea wall
  const basin = (x, z) => { const l = named.harbor; if (!l) return 0; const dx = x - l.x, dz = z - l.z; if (dx * dx + dz * dz > 14400) return 0; const c = Math.cos(l.rot), s = Math.sin(l.rot), u = dx * c - dz * s, v = -(dx * s + dz * c) - l.d / 2; return clamp(Math.min(l.w / 2 + 3 - Math.abs(u), v + 1.7, 75 - v) / 1.4, 0, 1); };
  const named = {};
  const wet = (x, z) => Math.max(bayWet(x, z), basin(x, z));
  const bayWet = (x, z) => { const fx = clamp((x - wx0) / 16, 0, wc - 1.001), fz = clamp((z - wz0) / 16, 0, wr - 1.001), i = Math.floor(fx), j = Math.floor(fz), a = wv(i, j), b = wv(i + 1, j), c = wv(i, j + 1), d = wv(i + 1, j + 1);
    if (!(a + b + c + d)) return 0; const u = fx - i, v = fz - j; return (a + (b - a) * u) * (1 - v) + (c + (d - c) * u) * v; };
  // a quick answer for the whole 128 m square round a point and its neighbors: false means it is all dry land
  const nearWater = (x, z) => { const I = Math.floor((x - wx0) / BIG), J = Math.floor((z - wz0) / BIG); for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) if (maybe(I + i, J + j)) return true; return false; };
  // 0..1: how far the land has sunk to the bed here. Streets stay up, so they cross water on a bank of their own.
  const sink = (x, z, d) => { const w = wet(x, z); if (w <= .04) return 0; if (d === undefined) d = dist(x, z); if (d <= 3.5) return 0;
    const t = w >= .74 ? 1 : (w - .04) / .7, r = d >= 20 ? 1 : (d - 3.5) / 16.5; return t * t * (3 - 2 * t) * r * r * (3 - 2 * r); };

  // ---- lots ----
  const rnd = ctx.random(4021), lots = [], lotGrid = new Map(), LG = 48;
  const corners = (l, grow = 0) => { const c = Math.cos(l.rot), s = Math.sin(l.rot), hw = l.w / 2 + grow, hd = l.d / 2 + grow; return [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]].map(([u, v]) => [l.x + u * c + v * s, l.z - u * s + v * c]); };
  const apart = (a, b, gap) => { // two turned boxes do not touch
    const A = corners(a, gap / 2), C = corners(b, gap / 2);
    for (const P of [A, C]) for (let i = 0; i < 2; i++) { const nx = P[i + 1][1] - P[i][1], nz = P[i][0] - P[i + 1][0]; let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
      for (const q of A) { const t = q[0] * nx + q[1] * nz; a0 = Math.min(a0, t); a1 = Math.max(a1, t); } for (const q of C) { const t = q[0] * nx + q[1] * nz; b0 = Math.min(b0, t); b1 = Math.max(b1, t); }
      if (a1 <= b0 || b1 <= a0) return true; }
    return false;
  };
  // every lot is listed in each 48 m square within 26 m of it, so one square holds all the lots that matter at a point
  const lotsAt = (x, z) => lotGrid.get(Math.floor(x / LG) * 4096 + Math.floor(z / LG));
  const lotsNear = (x, z, r) => { const out = new Set(); for (let i = Math.floor((x - r) / LG); i <= Math.floor((x + r) / LG); i++) for (let j = Math.floor((z - r) / LG); j <= Math.floor((z + r) / LG); j++) for (const l of lotGrid.get(i * 4096 + j) || []) out.add(l); return out; };
  const fits = (l, town) => {
    const P = corners(l); if (P.some(([x, z]) => !(town ? inTown(x, z, -3) : inHome(x, z, -3)))) return false;
    if (town && dist(l.x, l.z) < WALK + .35) return false;
    for (const o of lotsNear(l.x, l.z, 60)) if (!apart(l, o, 1.6)) return false;
    const c = Math.cos(l.rot), s = Math.sin(l.rot), nu = Math.ceil(l.w / (town ? 3 : 2)), nv = Math.ceil(l.d / (town ? 3 : 2));
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const u = (i / nu - .5) * l.w, v = (j / nv - .5) * l.d, x = l.x + u * c + v * s, z = l.z - u * s + v * c; if (dist(x, z) < WALK + .35 || (town && wet(x, z) > .01)) return false; }
    return true;
  };
  // a lot of width w and depth d whose front edge sits just behind the sidewalk at distance s along road r
  const lotAt = (r, s, side, w, d, more) => { const p = at(r, s), off = side * (r.hw + WALK + .6 + d / 2); return { x: p.x + p.nx * off, z: p.z + p.nz * off, rot: Math.atan2(-p.nx * side, -p.nz * side), w, d, kind: 'house', road: r.id, street: r.name, s, side, ...more }; };
  const keep = l => { lots.push(l); const r = Math.hypot(l.w, l.d) / 2 + 26;
    for (let i = Math.floor((l.x - r) / LG); i <= Math.floor((l.x + r) / LG); i++) for (let j = Math.floor((l.z - r) / LG); j <= Math.floor((l.z + r) / LG); j++) { const k = i * 4096 + j; lotGrid.has(k) ? lotGrid.get(k).push(l) : lotGrid.set(k, [l]); }
    return l; };
  const tryLot = (r, s, side, w, d, more) => { const l = lotAt(r, s, side, w, d, more); return fits(l) ? keep(l) : null; };
  const project = (r, x, z) => { let best = 0, m = 1e9; for (let i = 0; i < r.pts.length; i++) { const e = Math.hypot(r.pts[i][0] - x, r.pts[i][1] - z); if (e < m) { m = e; best = i; } } const p = at(r, r.s[best]); return { s: r.s[best], side: (x - p.x) * p.nx + (z - p.z) * p.nz > 0 ? 1 : -1 }; };
  // the named places first: bigger lots, on their own side of their street, in map order
  const spots = typeof SPOTS === 'object' ? SPOTS : {};
  const place = (slug, r, s, side, w, d, more) => { for (let k = 0; k < 60 && !named[slug]; k++) { const l = tryLot(r, s + (k % 2 ? -1 : 1) * Math.ceil(k / 2) * 2, side, w, d, { slug, ...more }); if (l) named[slug] = l; } return named[slug]; };
  const spooner = roads.find(r => r.name === 'Spooner Street');
  const doorOf = slug => { const q = city.door?.[slug]?.[0]; return q ? [q.x - ORIGIN.x, q.y - ORIGIN.z, roads.find(r => r.id === q.r)] : null; };
  if (spooner) { // Spooner Street as the show's own map has it: herbert, swanson, griffin, quagmire along the north side (west to east), brown across the street
    const g = doorOf('griffin') || [(spots.griffin?.[0] ?? ORIGIN.x) - ORIGIN.x, (spots.griffin?.[1] ?? ORIGIN.z) - ORIGIN.z], sg = project(spooner, g[0], g[1]).s, p = at(spooner, sg);
    const north = p.nz < 0 ? 1 : -1, east = p.tx >= 0 ? 1 : -1, W = 30, D = 32, step = W + .8; // north: the side with the smaller z; east: the way s grows toward +x
    const G = place('griffin', spooner, sg, north, W, D);
    if (G) {
      place('swanson', spooner, G.s - east * step, north, W - 2, D);            // next door, toward -x
      place('quagmire', spooner, G.s + east * step, north, W - 2, D);           // next door, toward +x
      place('herbert', spooner, (named.swanson || G).s - east * step, north, W - 2, D); // past the Swansons
      place('brown', spooner, G.s, -north, W - 2, D);                           // across the street, opposite
    }
  }
  for (const slug in spots) if (!named[slug]) { // any other named place: on the nearest street, on the side the map shows it
    const x = spots[slug][0] - ORIGIN.x, z = spots[slug][1] - ORIGIN.z; if (!inHome(x, z, -20)) continue;
    const hit = nearest(x, z); if (!hit) continue; const p = project(hit.road, x, z); place(slug, hit.road, p.s, p.side, 40, 34, { kind: 'shop' });
  }
  // then every street, both sides: houses on the small streets, shops along the wide ones
  for (const r of roads.filter(homeRoad).sort((a, b) => (b.name === 'Spooner Street') - (a.name === 'Spooner Street') || a.w - b.w)) if (r.w < 30) for (const side of [1, -1]) {
    const shop = r.w >= 20, o0 = r.late0 || 0, len = r.len + o0 + (r.late1 || 0); let s = 4 + rnd() * 6;
    while (s < len - 4) { const w = shop ? 24 + Math.floor(rnd() * 4) * 2 : 20 + Math.floor(rnd() * 3) * 2, d = shop ? 26 : 25 + Math.floor(rnd() * 3) * 1.5;
      const p = at(r, s - o0); if (!inHome(p.x, p.z, 0)) { s += 6; continue; }
      if (tryLot(r, s + w / 2 - o0, side, w, d, shop ? { kind: 'shop' } : null)) s += w + 1.8 + rnd() * 2.4; else s += 2; }
  }
  // then the rest of the town's places, each beside the street the map shows it on, as close to its spot as a lot of its size fits
  const missing = [];
  for (const slug in PLACES) if (!named[slug]) {
    const x = PLACES[slug][0] - ORIGIN.x, z = PLACES[slug][1] - ORIGIN.z, size = landmarkSize(slug);
    const by = roads.map(r => [lineDist(r, x, z, 210) - r.hw + (r.w > 30 ? 60 : 0), r]).filter(q => q[0] < 190).sort((a, b) => a[0] - b[0]).slice(0, 4).map(q => [q[1], project(q[1], x, z)]);
    for (const flip of [1, -1]) for (const [r, p] of by) for (let k = 0; k < 90 && !named[slug]; k++) { const l = lotAt(r, p.s + (k % 2 ? -1 : 1) * Math.ceil(k / 2) * 3, p.side * flip, size.w, size.d, { slug, kind: 'shop', town: true }); if (fits(l, true)) named[slug] = keep(l); }
    if (!named[slug]) missing.push(slug);
  }
  // then ordinary houses along the rest of the town's streets (shops along the wide ones), by the same rules as the first neighborhood but spaced a little wider
  { const r2 = ctx.random(7331), thr = WALK + .35;
    const quick = l => { // the same test as fits(), made cheap: a street cannot get into a lot without crossing its edge, so only the edge is walked
      if (dist(l.x, l.z) < thr) return false; const P = corners(l); for (const q of P) if (!inTown(q[0], q[1], -3) || dist(q[0], q[1]) < thr) return false;
      const list = lotsAt(l.x, l.z); if (list) for (const o of list) if (!apart(l, o, 1.6)) return false;
      if (nearWater(l.x, l.z)) { if (wet(l.x, l.z) > .01) return false; for (const q of P) if (wet(q[0], q[1]) > .01) return false; }
      for (let e = 0; e < 4; e++) { const a = P[e], b = P[(e + 1) % 4], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2); for (let i = 1; i < n; i++) if (dist(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n) < thr) return false; }
      return true; };
    for (const r of [...roads].sort((a, b) => a.w - b.w || a.id - b.id)) if (r.w < 30) for (const side of [1, -1]) {
      const wide = r.w >= 20, rich = named.mansion; let s = 5 + r2() * 8;
      while (s < r.len - 5) { const q = at(r, s + 14), far = rich ? Math.hypot(q.x - rich.x, q.z - rich.z) : 1e9; if (far < 150) { s += 8; continue; } // the mansion has the hill to itself, and only big, widely spaced houses near it
        const estate = far < 340, shop = wide && !estate, w = estate ? 30 : shop ? 24 + Math.floor(r2() * 4) * 2 : 20 + Math.floor(r2() * 3) * 2, d = shop ? 26 : 25 + Math.floor(r2() * 3) * 1.5, p = at(r, s + w / 2);
        if (inHome(p.x, p.z, 0)) { s += 10; continue; }
        const l = lotAt(r, s + w / 2, side, w, d, shop ? { kind: 'shop', fill: true } : { fill: true });
        if (quick(l)) { keep(l); s += w + 2.2 + (estate ? 24 : 0) + r2() * 5 + (r2() < .14 ? 18 + r2() * 30 : 0); } else s += 3; }
    } }
  // One shop of each kind in the whole town, spread out so each is a place of its own. The rest of the wide streets are apartment houses and offices downtown, and mostly homes elsewhere.
  { const city2 = l => { const x = l.x + ORIGIN.x, y = l.z + ORIGIN.z; return x > 1530 && x < 2240 && y > 840 && y < 1230; };
    for (const l of lots) if (l.fill && city2(l)) l.kind = 'shop'; // no lawns and garages downtown
    const off = (l, slugs) => Math.min(...slugs.map(s => named[s] ? Math.hypot(named[s].x - l.x, named[s].z - l.z) : 1e9)), CALM = ['church', 'school', 'preschool', 'hospital', 'cemetery', 'retire'];
    // people work by the harbor, the brewery, and the toy factory: boat sheds, mills, and warehouses instead of homes
    const work = lots.filter(l => l.fill && !city2(l) && Math.min(off(l, ['harbor', 'brewery']), off(l, ['toy']) + 70) < 235 && off(l, ['mansion']) > 380 && off(l, CALM) > 130);
    for (const l of work) { l.kind = 'shop'; l.flats = 5; }
    const all = lots.filter(l => l.kind === 'shop' && !l.slug && !l.flats), near = all.filter(l => !l.fill);
    const down = all.filter(l => l.fill && city2(l)), rest = all.filter(l => l.fill && !city2(l)), got = [], seeds = [...lots.filter(l => l.slug)];
    const choose = (from, n) => { for (let i = 0; i < n; i++) { let best = null, far = -1; for (const l of from) if (!l.shop && off(l, CALM) > 85) { let d = 1e9; for (const o of got) d = Math.min(d, Math.hypot(o.x - l.x, o.z - l.z)); for (const o of seeds) d = Math.min(d, 2 * Math.hypot(o.x - l.x, o.z - l.z)); if (d > far) { far = d; best = l; } } if (best) { best.shop = true; got.push(best); } } };
    choose(near, 10); choose(down, 12); choose(rest, ONE_OF_EACH.length - 22);
    got.forEach((l, i) => l.word = ONE_OF_EACH[i * 11 % ONE_OF_EACH.length]); // neighbors in the list are the same sort of shop, so step through it
    { const sea = got.reduce((a, b) => off(b, ['harbor']) < off(a, ['harbor']) ? b : a, got[0]), lob = got.find(l => l.word === 52); if (sea && lob) [sea.word, lob.word] = [lob.word, sea.word]; } // the lobster place goes nearest the water
    // the garage: a building of its own on the shopping street nearest to where every drive starts
    { const spare = near.filter(l => !l.shop), l = spare.reduce((a, b) => !a || off(b, ['griffin']) < off(a, ['griffin']) ? b : a, null); if (l) { l.shop = l.garage = true; l.flats = 5; l.word = GARAGE; } }
    for (const l of all) if (!l.shop) { if (city2(l) && l.fill) l.flats = 2 + (l.s * 7 | 0) % 3; else if ((l.s * 13 | 0) % 4 === 0) l.flats = 1 + (l.s * 7 | 0) % 2; else l.kind = 'house'; } }
  // each lot gets a driveway down one side and a level pad to build on
  lots.forEach((l, i) => {
    const c = Math.cos(l.rot), s = Math.sin(l.rot), side = l.slug ? (/^(brown|griffin|quagmire)$/.test(l.slug) ? -1 : 1) : rnd() < .5 ? -1 : 1, u = side * (l.w / 2 - 3.4), len = l.kind === 'shop' ? 9 : Math.min(l.d * .58, 15);
    // local to world: u runs along the street, v runs from the back (-d/2) to the street (+d/2)
    l.c = c; l.s2 = s; l.id = i;
    l.drive = { side, u, w: l.kind === 'shop' ? 5 : 3.4, len, x: l.x + u * c + (l.d / 2 - len / 2) * s, z: l.z - u * s + (l.d / 2 - len / 2) * c };
    l.tint = rnd();
  });

  // ---- heights ----
  const hill = (x, z) => HILL * (1.5 * Math.sin(x * .0115 + 1.2) * Math.cos(z * .0098 - .5) + .8 * Math.sin(x * .021 - z * .017 + 2.1) + .35 * Math.sin(x * .043 + .6) * Math.sin(z * .047 + 1.9));
  const outside = (x, z) => Math.max(town.x0 - x, x - town.x1, town.z0 - z, z - town.z1, 0); // how far past the edge of town
  const base = (x, z) => { const e = outside(x, z) - EDGE - 8; if (e <= 0) return hill(x, z); return hill(x, z) + e * e * 1e-4 * (9 + 5 * Math.sin(x * .017 + z * .013)); }; // the land climbs toward the far hills
  // the slope of the bare land: writes [dh/dx, dh/dz] into `to`
  const slope = (x, z, to) => {
    if (outside(x, z) > EDGE + 8) { to[0] = (base(x + .5, z) - base(x - .5, z)); to[1] = (base(x, z + .5) - base(x, z - .5)); return; }
    const a = x * .0115 + 1.2, b = z * .0098 - .5, c = Math.cos(x * .021 - z * .017 + 2.1), e = x * .043 + .6, f = z * .047 + 1.9;
    to[0] = HILL * (1.5 * .0115 * Math.cos(a) * Math.cos(b) + .8 * .021 * c + .35 * .043 * Math.cos(e) * Math.sin(f));
    to[1] = HILL * (-1.5 * .0098 * Math.sin(a) * Math.sin(b) - .8 * .017 * c + .35 * .047 * Math.sin(e) * Math.cos(f));
  };
  const fade = (x, z) => { const o = outside(x, z); return o <= EDGE + 1 ? 1 : o >= EDGE + 5 ? 0 : 1 - (o - EDGE - 1) / 4; }; // no curbs out past the hedges
  for (const l of lots) l.base = l.town ? .3 * base(l.x, l.z) + .7 * base(l.x + (l.d / 2) * l.s2, l.z + (l.d / 2) * l.c) : base(l.x, l.z); // big lots are leveled nearer to the height of their street
  const FALL = PAD_SIDE;
  // 1 on a lot's level pad, falling to 0 just outside it. Sets `padLot` to the lot it found.
  let padLot = null;
  const pad = (x, z) => {
    padLot = null; let best = 0;
    const list = lotsAt(x, z); if (!list) return 0;
    for (let q = 0; q < list.length; q++) { const l = list[q], px = x - l.x, pz = z - l.z, u = px * l.c - pz * l.s2, v = px * l.s2 + pz * l.c;
      const w = 1 - Math.max((Math.abs(u) - l.w / 2 + PAD_SIDE) / FALL, (-v - l.d / 2 + PAD_SIDE) / FALL, (v - l.d / 2 + PAD_FRONT) / FALL_FRONT, 0);
      if (w > best) { best = w; padLot = l; } }
    return best > 1 ? 1 : best;
  };
  // the bare land with the water cut into it (d: the field here, if the caller already has it)
  const land = (x, z, d) => { const b = base(x, z), s = sink(x, z, d); return s > 0 ? b + (BED - b) * s : b; };
  const ground = (x, z, d) => { const b = land(x, z, d), w = pad(x, z); return w > 0 ? b + (padLot.base - b) * w : b; };
  // 0..1: how much a driveway has flattened the curb here
  const cut = (x, z) => { let best = 0;
    const list = lotsAt(x, z); if (!list) return 0;
    for (let q = 0; q < list.length; q++) { const l = list[q], px = x - l.x, pz = z - l.z, u = px * l.c - pz * l.s2 - l.drive.u, v = px * l.s2 + pz * l.c - l.d / 2; if (v < -1 || v > WALK + 3) continue;
      const w = 1 - (Math.abs(u) - l.drive.w / 2) / .7; if (w > best) best = w; }
    return best > 1 ? 1 : best;
  };
  // the harbor's quay and piers: flat boards the car can drive on, some of them out over the water. [u from, to, v from, to], as the lot counts
  const decks = named.harbor ? harborDecks(named.harbor) : [], deckAt = (x, z) => { const l = named.harbor; if (!l) return false; const dx = x - l.x, dz = z - l.z; if (dx * dx + dz * dz > 14400) return false; const u = dx * l.c - dz * l.s2, v = dx * l.s2 + dz * l.c; for (const d of decks) if (u >= d[0] && u <= d[1] && v >= d[2] && v <= d[3]) return true; return false; };
  const rise = (d, c) => d <= 0 ? 0 : (d >= CURB_W ? 1 : (1 - c) * Math.min(1, d / FACE) + c * d / CURB_W) * CURB;
  const heightAt = (x, z) => { if (deckAt(x, z)) return named.harbor.base + CURB + .08; const d = dist(x, z); return ground(x, z, d) + (d <= 0 ? 0 : (d >= CURB_W ? CURB : rise(d, cut(x, z))) * fade(x, z)); };
  // is this spot on a driveway? Returns its lot.
  const driveAt = (x, z) => { const list = lotsAt(x, z); if (list) for (let q = 0; q < list.length; q++) { const l = list[q], px = x - l.x, pz = z - l.z, u = px * l.c - pz * l.s2 - l.drive.u, v = px * l.s2 + pz * l.c - l.d / 2; if (Math.abs(u) < l.drive.w / 2 && v > -l.drive.len && v < WALK + 3) return l; } return null; };
  const surfaceAt = (x, z) => { if (deckAt(x, z)) return 'road'; const d = dist(x, z); return d < 0 ? 'road' : d < WALK ? 'walk' : driveAt(x, z) ? 'walk' : wet(x, z) > .04 && land(x, z, d) < WATER - .2 ? 'water' : 'grass'; };
  for (const l of lots) l.y = l.base + CURB;

  // ---- where the car starts: the right-hand lane of Spooner Street, outside the first house ----
  let spawn = { x: 0, z: 0, heading: 0 };
  { const r = spooner || roads[0], g = named.griffin, s = g ? g.s : r.len / 2, p = at(r, s), east = p.tx >= 0 ? 1 : -1; // drive toward +x
    const fx = p.tx * east, fz = p.tz * east, off = r.hw * .5; spawn = { x: p.x - fz * off, z: p.z + fx * off, heading: Math.atan2(fx, fz) }; }

  // the car itself waits in the Griffins' driveway, nose toward the street
  const gl = lots.find(l => l.slug === 'griffin'), v0 = gl ? gl.d / 2 - 3.2 : 0, start = gl ? { x: gl.x + gl.drive.u * gl.c + v0 * gl.s2, z: gl.z - gl.drive.u * gl.s2 + v0 * gl.c, heading: gl.rot } : spawn;
  return { start, B, town, roads, at, dist, blend, nearest, scan: (x, z) => { scan(x, z); return { found, rid, rd, rs }; }, base, ground, slope, fade, pad, padLot: () => padLot, cut, rise, heightAt, surfaceAt, driveAt, lots, lotsNear, lotsAt, corners, named, missing, spawn, outside, REACH, home, wet, nearWater, sink, land, BED, decks };
};
