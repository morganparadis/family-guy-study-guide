// The land between the buildings: neighborhoods you can tell apart at a glance (street trees, fences, paving, planting), crop fields and
// stone walls out in the country, dock gear by the harbor, clipped hedges by the mansion, bus shelters, corner street signs, plants and rocks
// at the water's edge, and a skyline on the horizon. Shapes live in scenery-models.js.
// Where everything stands is settled at the start, so that props.js (which lays out the far streets later) keeps clear of it. The meshes are
// made a tile at a time near the car: one mesh a tile for things, one for paving. Street trees are baked in with the trees of world-green.js.
import { WALK, EDGE, WATER } from './world-net.js';
import { makeWriter, makeTypes } from './scenery-models.js';
import { event } from './holidays.js';

const T = 128;         // a tile of land is a square this wide
const SHOW = 210;      // things are drawn this near the car
const MAKE = 250;      // and made a little before that
const LOSE = 420;      // and thrown away past this
const SHADE = 24;      // tiles this near cast shadows
const SLICE = 1.5;     // milliseconds a frame spent making tiles
const REGROW = 90000;  // how long a knocked-down thing stays down
const HOMES = /^(griffin|swanson|quagmire|brown|herbert)$/;

// kinds of tree in world-green.js: 0 broad oak, 1 tall column, 2 fir, 3 round shade tree, 4 slim three-puff
// each neighborhood: its trees [kind, size, tint][], what runs along the front of its yards, and how often
const LOOK = {
  spooner: { trees: [[3, .82, [1, 1, 1]], [0, .84, [1.08, 1.02, .9]]], front: 'picket', often: .8 },
  downtown: { trees: [[1, .62, [1.12, 1.08, .95]]], front: '', often: 0, pave: 'brick' },
  blossom: { trees: [[4, .92, [19, 1.6, 27]], [4, .84, [22, 3, 38]]], front: 'iron', often: .6 },
  westside: { trees: [[0, .88, [1, .96, .85]], [3, .85, [8.5, .22, 1.8]]], front: 'stone', often: .75 },
  lakeside: { trees: [[2, .85, [.85, 1, 1.1]], [4, .95, [1.25, 1.12, .8]]], front: 'rail', often: .7 },
  southside: { trees: [[1, .8, [4, 1.4, .6]], [3, .8, [1.1, 1.05, .8]]], front: 'roses', often: .55 },
  works: { trees: [[1, .68, [.95, .98, .9]]], front: 'pallets', often: .3 },
  harbor: { trees: [[2, .68, [.8, .95, 1.05]]], front: 'rope', often: .7, pave: 'cobble' },
  estate: { trees: [[1, .95, [.72, .88, .72]]], front: 'clipped', often: 1, pave: 'cream' },
};

// which neighborhood a point is in, by where it is on the town map
const makeDistrict = net => {
  const { x0, z0 } = net.town, H = net.home, harbor = net.named.harbor, rich = net.named.mansion, near = (l, x, z, r) => l && (l.x - x) ** 2 + (l.z - z) ** 2 < r * r;
  return (x, z) => { const mx = x - x0 + 30, my = z - z0 + 30;
    if (near(rich, x, z, 340)) return 'estate'; if (near(harbor, x, z, 250)) return 'harbor';
    if (mx > 1530 && mx < 2240 && my > 840 && my < 1230) return 'downtown'; if (mx >= 2240 && my > 780 && my < 1260) return 'works';
    if (x > H.x0 - 20 && x < H.x1 + 20 && z > H.z0 - 20 && z < H.z1 + 20) return 'spooner';
    if (my < 840) return 'lakeside'; if (my > 1660) return 'southside'; return mx < 820 ? 'westside' : 'blossom'; };
};

// The trees along the streets, one to a lot, for world-green.js to plant with the rest. Shops get theirs on the sidewalk, between two shop fronts.
export const streetTrees = (ctx, net) => {
  const district = makeDistrict(net), out = [], rnd = ctx.random(3107), S = net.start;
  for (const l of net.lots) { const a = rnd(), b = rnd(), c = rnd(), D = LOOK[district(l.x, l.z)]; if (HOMES.test(l.slug) || (l.slug && l.kind !== 'house')) continue;
    const shop = l.kind === 'shop', u = -l.drive.side * (shop ? l.w / 2 + .3 : l.w / 2 - 1.2), v = shop ? l.d / 2 + 1.75 : l.d / 2 + .3, x = l.x + u * l.c + v * l.s2, z = l.z - u * l.s2 + v * l.c, d = net.dist(x, z);
    if (a < .08 || d < 1.1 || d > WALK + 1.6 || net.outside(x, z) > 0 || net.wet(x, z) > 0 || Math.hypot(x - S.x, z - S.z) < 8) continue;
    let on = false; for (const e of [-1.3, 0, 1.3]) if (net.driveAt(x + e * l.c, z - e * l.s2)) on = true; if (on) continue;
    let tight = false; for (const o of net.lotsNear(x, z, 8)) if (o !== l && o.kind === 'house' === shop && Math.hypot(o.x - x, o.z - z) < o.w / 2) tight = true; if (tight) continue;
    const [kind, size, tint] = D.trees[b < .68 ? 0 : D.trees.length - 1]; out.push({ x, z, kind, size: (shop ? Math.min(size, .7) : size) * (.92 + c * .16), tint }); }
  return out;
};

export const buildScenery = ctx => {
  const { THREE, scene, solids, world, look } = ctx, t0 = performance.now(), net = world.net, { dist, wet, outside, nearWater, land, town: B } = net, heightAt = (x, z) => world.heightAt(x, z);
  const district = makeDistrict(net), group = new THREE.Group(); group.name = 'scenery'; scene.add(group);
  const w = makeWriter(THREE), TYPES = makeTypes(w), tiles = new Map(), keyOf = (x, z) => Math.floor(x / T) * 4096 + Math.floor(z / T);
  const tileAt = (x, z) => { const k = keyOf(x, z); let t = tiles.get(k); if (!t) tiles.set(k, t = { i: Math.floor(x / T), j: Math.floor(z / T), items: [], pave: [], group: null, things: null, tris: 0 }); return t; };
  const counts = {}, stats = { counts, items: 0, built: 0, tris: 0, ms: 0 };
  world.parts.green.standRow?.(); // the street trees become solid now, once the ramps have found their places

  // ---- what must stay clear: ramps with their run-up and landing, dirt mounds, roadwork, and where the car waits ----
  const dbg = ctx.props?.debug || {}, ramps = dbg.ramps || [], bumps = dbg.bumps || [], waits = [net.start, net.spawn];
  const runway = (x, z, r = 0) => { for (const b of ramps) { const dx = x - b.x, dz = z - b.z; if (dx * dx + dz * dz > 2600) continue; const u = dx * b.tx + dz * b.tz, v = dz * b.tx - dx * b.tz; if (u > -36 - r && u < 48 + r && Math.abs(v) < 6 + r) return true; }
    for (const b of bumps) if ((x - b.x) ** 2 + (z - b.z) ** 2 < (11 + r) ** 2) return true; for (const p of waits) if ((x - p.x) ** 2 + (z - p.z) ** 2 < 81) return true; return false; };
  const inLot = (x, z, grow, skip) => { const list = net.lotsAt(x, z); if (list) for (const l of list) if (l !== skip) { const px = x - l.x, pz = z - l.z; if (Math.abs(px * l.c - pz * l.s2) < l.w / 2 + grow && Math.abs(px * l.s2 + pz * l.c) < l.d / 2 + grow) return true; } return false; };
  const touch = (x, z, hx, hz, rot, gap) => { const c = Math.cos(rot), s = Math.sin(rot);
    for (const b of solids.near(x, z, Math.hypot(hx, hz) + 1)) { const cb = Math.cos(b.rot), sb = Math.sin(b.rot), dx = b.x - x, dz = b.z - z; let apart = false;
      for (const [ex, ez] of [[c, -s], [s, c], [cb, -sb], [sb, cb]]) if (Math.abs(dx * ex + dz * ez) > hx * Math.abs(c * ex - s * ez) + hz * Math.abs(s * ex + c * ez) + b.hx * Math.abs(cb * ex - sb * ez) + b.hz * Math.abs(sb * ex + cb * ez) + gap) { apart = true; break; }
      if (!apart) return true; } return false; };

  // ---- standing things ----
  const smash = ctx.play, knock = (o, speed, vx, vz) => { const [hx, , h, min, fx] = TYPES[o.type]; if (o.down) return true; if (speed < min) return false;
    o.down = performance.now(); solids.remove(o.sol); fold(o); ctx.props?.burst?.(fx, o.x, o.y + .1, o.z, vx * .6, vz * .6, Math.min(1.6, h)); if (hx) smash?.emit?.('smash', { x: o.x, z: o.z, kind: o.type, coins: 0 }); return true; };
  const fold = o => { const list = [[tiles.get(keyOf(o.x, o.z))?.things, o.a, o.b]]; if (o.blade) list.push([blades, o.blade[0], o.blade[1]]); // squeeze its corners into one point inside the tile's mesh
    for (const [mesh, a, b] of list) { const p = mesh?.geometry.attributes.position; if (!p || b <= a) continue; for (let i = a; i < b; i += 3) { p.array[i] = p.array[a]; p.array[i + 1] = p.array[a + 1]; p.array[i + 2] = p.array[a + 2]; } p.addUpdateRange(a, b - a); p.needsUpdate = true; } };
  // put(type, x, z, rot, { lo, hi: how far from the road edge every part must be, lot: the lot it belongs to, gap })
  const put = (type, x, z, rot, { lo = .3, hi = 99, lot = null, gap = .12, scale = 1, open = false } = {}) => { const [bx, bz, h, , fx] = TYPES[type], hx = bx * scale, hz = bz * scale, c = Math.cos(rot), s = Math.sin(rot), n = Math.max(1, Math.ceil(hx / 1.1));
    if (runway(x, z, Math.max(hx, hz)) || outside(x, z) > EDGE - 5) return null;
    for (let i = -n; i <= n; i++) for (const j of [-1, 1]) { const u = hx * i / n, v = hz * j, px = x + u * c + v * s, pz = z - u * s + v * c, d = dist(px, pz); if (d < lo || d > hi || net.driveAt(px, pz) || net.driveAt(px + .7 * c, pz - .7 * s) || net.driveAt(px - .7 * c, pz + .7 * s) || wet(px, pz) > .02 || net.surfaceAt(px, pz) === 'road' || (open && inLot(px, pz, 1))) return null; }
    if (touch(x, z, hx, hz, rot, gap)) return null;
    const o = { type, x, z, y: 0, rot, scale, seed: Math.round(x * 13 + z * 29), a: 0, b: 0, down: 0, sol: { x, z, hx, hz, rot, h: h * scale } }; o.sol.onHit = (speed, vx, vz) => knock(o, speed, vx, vz); solids.add(o.sol);
    tileAt(x, z).items.push(o); counts[type] = (counts[type] || 0) + 1; stats.items++; return o; };

  // ---- 1. yards and shop fronts ----
  const rnd = ctx.random(8086), any = a => a[rnd() * a.length | 0];
  const onLot = (l, u, v) => [l.x + u * l.c + v * l.s2, l.z - u * l.s2 + v * l.c];
  for (const l of net.lots) { const where = district(l.x, l.z), D = LOOK[where], side = -l.drive.side, W = l.w / 2, Dp = l.d / 2; if (l.slug && where !== 'harbor') continue; const roll = rnd();
    const lp = (type, u, v, turn = 0, more) => { const [x, z] = onLot(l, u, v); return put(type, x, z, l.rot + turn, { lo: WALK + .1, lot: l, ...more }); };
    if (l.kind === 'shop') { if (where === 'downtown' || where === 'blossom') { if (rnd() < .3) lp('planter', side * (W + .3) + 1.5, Dp + 1.8, 0, { lo: 1 }); if (rnd() < .16) lp('rack', side * (W + .3) - 2, Dp + 1.75, 0, { lo: .95 }); }
      else if (where === 'harbor' && l.slug !== 'harbor') lp(any(['crates', 'barrels', 'coil', 'traps']), side * (W - .9), Dp - .1);
      else if (where === 'works' && rnd() < .6) lp(any(['pallets', 'drumreel', 'crates']), side * (W - .9), Dp - .2);
      continue; }
    // the front corner away from the driveway: a short run along the sidewalk and a turn back along the side of the yard, so the front walk stays open
    if (D.front && roll < D.often) { const L = TYPES[D.front][0] * 2, v = Dp - .15, one = D.front === 'roses' || D.front === 'pallets';
      for (let k = 0; k < (one ? 1 : 2); k++) { const u = side * (W - .35 - L * (k + .5)); if (D.front === 'clipped' || l.w / 2 - Math.abs(u) < l.w * .42) lp(D.front, u, v - (one ? .6 : 0), side > 0 ? Math.PI : 0, { gap: k ? -.06 : .12 }); }
      if (!one) for (let k = 0; k < 2; k++) lp(D.front, side * (W - .2), v - .25 - L * (k + .5), side * Math.PI / 2, { gap: -.06 });
      if (D.front === 'clipped') lp(any(['cone', 'spiral']), side * (W - .3), Dp + .4); }
    if (where === 'harbor' && rnd() < .6) lp(any(['buoys', 'traps', 'coil', 'barrels']), side * (W - 3.4), Dp - 1.5);
    if (where === 'southside' && rnd() < .3) lp('beds', side * (W - 2), Dp - 3.6); }
  // the harbor's own lot: gear along its front, clear of the lane, the quay, and the piers
  { const l = net.named.harbor; if (l) { const list = ['traps', 'coil', 'buoys', 'crates', 'anchor', 'barrels', 'traps', 'buoys', 'coil', 'crates']; list.forEach((type, i) => { const u = -l.w / 2 + 4 + i * (l.w - 24) / list.length; if (Math.abs(u) > 4) { const [x, z] = onLot(l, u, l.d / 2 - 1.2); put(type, x, z, l.rot, { lo: WALK + .1 }); } }); } }

  // ---- 2. along the streets, where there are no lots: walls, rails, hedges, and now and then a bus shelter or a clock ----
  const beside = (r, s, side, off) => { const p = net.at(r, s), k = side * (r.hw + off); return { x: p.x + p.nx * k, z: p.z + p.nz * k, rot: Math.atan2(-p.nx * side, -p.nz * side) }; };
  const RUN = { spooner: 'picket', blossom: 'iron', westside: 'stone', lakeside: 'rail', southside: 'rail', works: '', harbor: 'rope', estate: 'clipped', downtown: '' };
  for (const r of net.roads) for (const side of [1, -1]) { let bus = 90 + rnd() * 200;
    for (let s = 6, k = 0; s < r.len - 6; k++) { const p = beside(r, s, side, WALK + 1.3), where = district(p.x, p.z), type = RUN[where], L = type ? TYPES[type][0] * 2 : 3, stretch = Math.sin(s * .021 + r.i * 2.4 + side) > (where === 'estate' ? -2 : .05);
      if (type && stretch && r.w < 30 && outside(p.x, p.z) <= 0) { const open = put(type, p.x, p.z, p.rot, { lo: WALK + .15, hi: WALK + 4, open: true, gap: -.25 });
        if (open && where === 'estate' && k % 4 === 0) { const q = beside(r, s, side, WALK + 2.6); put(any(['cone', 'cone', 'spiral']), q.x, q.z, q.rot, { lo: WALK + .5, open: true }); } }
      if (r.w >= 18 && r.w < 30 && s > bus) { const q = beside(r, s, side, WALK + .95), l = net.lotsNear(q.x, q.z, 9); let front = false; for (const o of l) if (o.kind === 'shop' || o.slug) front = true;
        if (!front && put('shelter', q.x, q.z, q.rot, { lo: WALK - .4, hi: WALK + 2.4, open: true })) bus = s + 330 + rnd() * 160; }
      s += L; } }
  { const c = []; for (const l of net.lots) if (l.kind === 'shop' && !l.slug && district(l.x, l.z) === 'downtown') { const [x, z] = onLot(l, l.drive.side * (l.w / 2 + .3), l.d / 2 + 1.7); if (c.every(q => Math.hypot(q[0] - x, q[1] - z) > 170) && put('clock', x, z, l.rot, { lo: 1 })) c.push([x, z]); } }

  // ---- 3. fields and gardens on open land by the streets out of town ----
  const fields = [], CROPS = { westside: ['corn', 'pumpkin'], lakeside: ['corn', 'sunflower', 'hay'], southside: ['corn', 'corn', 'sunflower', 'pumpkin', 'hay'], blossom: ['beds'], works: ['sunflower'] };
  for (const r of net.roads) if (r.w < 30) for (const side of [1, -1]) for (let s = 30; s < r.len - 30; s += 17) {
    const m = beside(r, s, side, WALK + 16), crops = CROPS[district(m.x, m.z)]; if (!crops || outside(m.x, m.z) > 0 || fields.length > 46 || fields.some(f => Math.hypot(f.x - m.x, f.z - m.z) < 135)) continue;
    let ok = true; for (let u = -17; u <= 17 && ok; u += 8.5) for (let v = -11; v <= 11 && ok; v += 5.5) { const x = m.x + u * Math.cos(m.rot) + v * Math.sin(m.rot), z = m.z - u * Math.sin(m.rot) + v * Math.cos(m.rot); if (dist(x, z) < WALK + 2 || inLot(x, z, 2) || wet(x, z) > 0 || runway(x, z, 2)) ok = false; }
    if (!ok) continue; const type = event?.field && crops[0] !== 'beds' && fields.length % 3 ? event.field : crops[fields.length % crops.length], beds = type === 'beds', hay = type === 'hay', du = beds ? 4 : hay ? 9 : 2.8, dv = beds ? 3.2 : hay ? 8 : 2.8; fields.push({ x: m.x, z: m.z, type });
    for (let u = -16.8; u <= 16.9; u += du) for (let v = -11.2; v <= 11.3; v += dv) { const j = hay ? rnd() * 4 : 0, x = m.x + (u + j) * Math.cos(m.rot) + v * Math.sin(m.rot), z = m.z - (u + j) * Math.sin(m.rot) + v * Math.cos(m.rot); put(type, x, z, m.rot + (hay ? rnd() * 3 : 0), { lo: WALK + 2, open: true, gap: 0 }); } }

  // ---- 4. street names on the corners of the bigger crossings: one mesh for the whole town. The names are the ones the stop signs carry. ----
  let blades = null; { const roads = dbg.roads || [], names = [...new Set(roads.map(r => r.name))].slice(0, 64), cv = document.createElement('canvas'); cv.width = 1024; cv.height = 2048; const g = cv.getContext('2d');
    names.forEach((n, i) => { const x = i % 2 * 512, y = (i >> 1) * 64; g.fillStyle = '#ffffff'; g.fillRect(x, y, 512, 64); g.fillStyle = '#17693f'; g.fillRect(x + 5, y + 5, 502, 54); g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; let size = 44; do g.font = `700 ${size}px "Libre Franklin", system-ui, sans-serif`; while (g.measureText(n).width > 470 && --size > 20); g.fillText(n, x + 256, y + 34); });
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const pos = [], nor = [], uv = [], nameOf = new Map(roads.map(r => [r.id, r.name])), byId = new Map(net.roads.map(r => [r.id, r])), taken = [];
    const blade = (x, y, z, tx, tz, name) => { const i = names.indexOf(name); if (i < 0) return; const u0 = i % 2 / 2 + .002, v1 = 1 - (i >> 1) / 32 - .001, u1 = u0 + .496, v0 = v1 - .029, h = .19, L = .78;
      for (const s of [1, -1]) { const ax = tx * s, az = tz * s, nx = -az, nz = ax, o = .03; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) { pos.push(x + ax * a * L + nx * o, y + b * h, z + az * a * L + nz * o); nor.push(nx, 0, nz); uv.push(a < 0 ? u0 : u1, b < 0 ? v0 : v1); } } };
    for (const r of net.roads) for (const end of [0, 1]) if (r['join' + end]) { const e = net.at(r, end ? r.len : 0), hit = net.nearest(e.x, e.z, r), o = hit?.road; if (!o || o.w < 13 || hit.d > 3 || taken.some(q => Math.hypot(q[0] - e.x, q[1] - e.z) < 40)) continue;
      for (const back of [2.4, 3.6, 5, 6.5, 8]) { const s = end ? r.len - back : back, p = net.at(r, s), k = (end ? -1 : 1) * -(r.hw + 1.25), x = p.x + p.nx * k, z = p.z + p.nz * k, post = put('post', x, z, 0, { lo: .7, hi: WALK }); // the left-hand corner; the stop sign has the right
        if (!post) continue; const q = net.at(o, hit.s), y = heightAt(x, z), a = pos.length; blade(x, y + 2.72, z, q.tx, q.tz, nameOf.get(o.id)); blade(x, y + 3.13, z, p.tx, p.tz, nameOf.get(r.id)); post.blade = [a, pos.length]; taken.push([e.x, e.z]); break; } }
    if (pos.length) { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.computeBoundingSphere();
      blades = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: tex })); blades.name = 'street-names'; blades.matrixAutoUpdate = false; group.add(blades); blades.userData.copy = Float32Array.from(pos); } }

  // ---- 5. paving: brick downtown, cobbles by the harbor, pale stone by the mansion, laid on the sidewalk between corners and driveways ----
  const PAVE = { brick: [.64, .19, .13], cobble: [.36, .43, .5], cream: [.95, .83, .62] }, IN = .37, OUT = WALK - .06;
  for (const r of net.roads) if (r.w < 30) for (const side of [1, -1]) { let last = null;
    for (let s = 1; s < r.len - 1; s += 2) { const a = beside(r, s, side, IN), b = beside(r, s, side, OUT), m = beside(r, s, side, 1.4), kind = LOOK[district(m.x, m.z)].pave;
      const ok = kind && Math.abs(dist(m.x, m.z) - 1.4) < .06 && Math.abs(dist(a.x, a.z) - IN) < .05 && dist(b.x, b.z) > OUT - .12 && !net.driveAt(b.x, b.z) && !net.driveAt(a.x, a.z) && !net.driveAt(m.x, m.z) && outside(m.x, m.z) <= 0; // driveAt only knows the outer part of the sidewalk
      if (!ok) { last = null; continue; } const now = { a, b, s, kind }; if (last && last.kind === kind) tileAt(m.x, m.z).pave.push([last, now, side]); last = now; } }

  // ---- materials ----
  const solidMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const paveMat = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d'), r = ctx.random(12); g.fillStyle = '#b4b0aa'; g.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 8; y++) for (let x = -1; x < 4; x++) { const c = 206 + r() * 44 | 0; g.fillStyle = `rgb(${c},${c},${c})`; for (const dx of x < 0 || x === 3 ? [0, x < 0 ? 256 : -256] : [0]) g.fillRect(x * 64 + (y % 2) * 32 + 2 + dx, y * 32 + 2, 60, 28); }
    const tex = new THREE.CanvasTexture(cv); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; return new THREE.MeshLambertMaterial({ map: tex, vertexColors: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }); })();

  // ---- 6. the water's edge: worked out with its tile ----
  const shore = (out, t) => { const r = ctx.random(t.i * 733 + t.j * 91 + 5), X = t.i * T, Z = t.j * T, bayEast = X > B.x0 + 1900; if (!nearWater(X + T / 2, Z + T / 2)) return;
    for (let x = X; x < X + T; x += 4.6) for (let z = Z; z < Z + T; z += 4.6) { const px = x + r() * 4.2, pz = z + r() * 4.2, q = r(), pick = r(), W = wet(px, pz); if (W < .05 || W > .97 || outside(px, pz) > EDGE + 20) continue; const d = dist(px, pz); if (d < WALK + 2.5 || net.surfaceAt(px, pz) === 'road' || inLot(px, pz, 2) || runway(px, pz)) continue;
      const y = land(px, pz, d), up = y - WATER; let type = '';
      if (up > .5 && up < 1.9 && q < .4) type = bayEast ? (pick < .6 ? 'dune' : pick < .85 ? 'rocks' : 'drift') : pick < .5 ? 'wild' : 'rocks';
      else if (up > -.5 && up <= .5 && q < .6) type = bayEast ? (pick < .7 ? 'rocks' : 'dune') : pick < .75 ? 'reeds' : 'rocks';
      else if (up <= -.7 && up > -1.35 && q < .16 && !bayEast) type = 'lily'; if (!type) continue;
      w.at(out, px, type === 'lily' ? WATER + .05 : y - .04, pz, r() * 6.283); TYPES[type][5](r); } };

  // ---- one tile ----
  const make = function* (t) { const out = { pos: [], nor: [], col: [] }; let n = 0;
    for (const o of t.items) { if (o.down) { if (performance.now() - o.down < REGROW) { o.a = o.b = 0; continue; } o.down = 0; solids.add(o.sol); if (o.blade && blades) { const [a, b] = o.blade, p = blades.geometry.attributes.position; for (let i = a; i < b; i++) p.array[i] = blades.userData.copy[i]; p.addUpdateRange(a, b - a); p.needsUpdate = true; } }
      const hx = Math.max(.3, o.sol.hx), hz = Math.max(.3, o.sol.hz), c = Math.cos(o.rot), s = Math.sin(o.rot), e = heightAt(o.x + c * hx, o.z - s * hx), f = heightAt(o.x - c * hx, o.z + s * hx), g = heightAt(o.x + s * hz, o.z + c * hz), h = heightAt(o.x - s * hz, o.z - c * hz), lim = v => Math.max(-.4, Math.min(.4, v));
      o.y = (e + f) / 2 - .02; w.at(out, o.x, o.y, o.z, o.rot, lim((e - f) / 2 / hx), lim((g - h) / 2 / hz), o.scale); o.a = out.pos.length; TYPES[o.type][5](ctx.random(o.seed)); o.b = out.pos.length; if (++n % 14 === 0) yield; }
    shore(out, t); yield;
    const g = new THREE.Group(); g.matrixAutoUpdate = false; t.tris = out.pos.length / 9; t.things = null;
    if (out.pos.length) { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(out.pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(out.nor, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(out.col, 3)); geo.computeBoundingSphere(); const m = t.things = new THREE.Mesh(geo, solidMat); m.name = 'scenery-things'; m.matrixAutoUpdate = false; m.receiveShadow = true; g.add(m); }
    if (t.pave.length) { const pos = [], uv = [], col = [], nor = [], up = (x, z) => heightAt(x, z) + .022; for (const [p, q, side] of t.pave) { const c = PAVE[q.kind], V = [[p.a, 0, p.s], [p.b, 1, p.s], [q.b, 1, q.s], [q.a, 0, q.s]]; for (const i of side > 0 ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) { const [e, k, s] = V[i]; pos.push(e.x, up(e.x, e.z), e.z); uv.push(s / 1.6, k * (OUT - IN) / 1.6); nor.push(0, 1, 0); col.push(...c); } }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeBoundingSphere(); const m = new THREE.Mesh(geo, paveMat); m.name = 'scenery-paving'; m.matrixAutoUpdate = false; m.receiveShadow = true; g.add(m); t.tris += pos.length / 9; }
    group.add(g); t.group = g; stats.built++; stats.tris += t.tris; };
  const lose = t => { group.remove(t.group); for (const m of t.group.children) m.geometry.dispose(); t.group = t.things = null; stats.built--; stats.tris -= t.tris; };

  // ---- 7. the horizon: hills, a few steeples, and a small city in the haze. It rides with the camera like the sky and takes its color from the haze, whatever the light. ----
  const far = (() => { const pos = [], tone = [], idx = [], strip = (n, h, k0, k1) => { for (let i = 0; i <= n; i++) { const a = i / n * 6.28318, y = h(a), b = pos.length / 3; pos.push(Math.cos(a), -.02, Math.sin(a), Math.cos(a), y, Math.sin(a)); tone.push(k0, k1); if (i < n) idx.push(b, b + 1, b + 3, b, b + 3, b + 2); } };
    const block = (a, wd, y, k) => { const b = pos.length / 3; for (const [q, h] of [[a - wd, 0], [a + wd, 0], [a + wd, y], [a - wd, y]]) { pos.push(Math.cos(q), h, Math.sin(q)); tone.push(h ? k : .97); } idx.push(b, b + 1, b + 2, b, b + 2, b + 3); };
    const spike = (a, wd, y0, y1, k) => { const b = pos.length / 3; for (const [q, h] of [[a - wd, y0], [a + wd, y0], [a, y1]]) { pos.push(Math.cos(q), h, Math.sin(q)); tone.push(k); } idx.push(b, b + 1, b + 2); };
    strip(150, a => .055 + .022 * Math.sin(a * 3 + 1) + .014 * Math.sin(a * 7 + 2) + .006 * Math.sin(a * 17), 1, .9);
    const r = ctx.random(77); for (const [mid, wide, n, tall] of [[-2.2, .3, 26, .115], [.75, .2, 13, .07]]) for (let i = 0; i < n; i++) { const o = (r() * 2 - 1), a = mid + o * wide, h = .03 + tall * (1 - Math.abs(o)) * (.35 + r() * .65), wd = .007 + r() * .011; block(a, wd, h, .8 + r() * .07); if (r() < .3) spike(a, wd * .35, h, h + .02 + r() * .015, .8); }
    strip(170, a => .03 + .012 * Math.sin(a * 4 + 4) + .007 * Math.sin(a * 11) + .004 * Math.sin(a * 29), 1, .82);
    for (let i = 0; i < 7; i++) { const a = i * .9 + r() * .5; block(a, .0055, .046, .83); spike(a, .0065, .046, .066, .83); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('tone', new THREE.Float32BufferAttribute(tone, 1)); geo.setIndex(idx);
    const mat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, depthWrite: false, depthTest: false, fog: false, uniforms: { haze: { value: new THREE.Color('#c4e3f6') } },
      vertexShader: 'attribute float tone; varying float vTone; void main(){ vTone = tone; gl_Position = (projectionMatrix * vec4(mat3(viewMatrix) * position, 1.)).xyww; }',
      fragmentShader: 'uniform vec3 haze; varying float vTone; void main(){ float k = 1. - vTone; gl_FragColor = vec4(haze * vec3(1. - k * 2.6, 1. - k * 1.9, 1. - k * 1.2), 1.);\n#include <colorspace_fragment>\n}' });
    const m = new THREE.Mesh(geo, mat); m.name = 'skyline'; m.frustumCulled = false; m.renderOrder = -9999; m.matrixAutoUpdate = false; group.add(m); return m; })();

  // ---- every frame ----
  const away = (t, x, z) => Math.hypot(Math.max(t.i * T - x, x - (t.i + 1) * T, 0), Math.max(t.j * T - z, z - (t.j + 1) * T, 0));
  for (let x = B.x0; x < B.x1 + T; x += T) for (let z = B.z0; z < B.z1 + T; z += T) if (nearWater(x, z)) tileAt(x, z); // shores have plants even where nothing else stands
  let job = null, cur = null, tick = 0, lx = 1e9, lz = 1e9;
  const pick = (x, z, reach) => { let low = reach; cur = null; for (const t of tiles.values()) if (!t.group) { const d = away(t, x, z); if (d < low) { low = d; cur = t; } } return cur; };
  const work = (x, z, reach, time) => { const t = performance.now(); do { if (!job) { if (!pick(x, z, reach)) return false; job = make(cur); } if (job.next().done) job = null; } while (performance.now() - t < time); return true; };
  const see = (x, z) => { const shade = look?.quality?.level !== undefined ? look.quality.level < 3 : true; for (const t of tiles.values()) if (t.group) { const d = away(t, x, z); t.group.visible = d < SHOW; if (t.things) t.things.castShadow = shade && d < SHADE; } };
  const update = (dt, s) => { if (!s || s.x !== s.x) return; const { x, z } = s, ahead = 2, ax = x + (s.vx || 0) * ahead, az = z + (s.vz || 0) * ahead;
    if (scene.fog) far.material.uniforms.haze.value = scene.fog.color;
    if (job || Math.abs(x - lx) + Math.abs(z - lz) > 8) if (!work(ax, az, MAKE, SLICE)) { lx = x; lz = z; }
    if (++tick >= 12) { tick = 0; see(x, z); for (const t of tiles.values()) if (t.group && away(t, x, z) > LOSE) { lose(t); break; } } };
  const ready = (x, z) => new Promise(ok => { const piece = () => { if (work(x, z, 120, 5)) setTimeout(piece, 16); else { see(x, z); ok(); } }; piece(); }); // the fences and plants around a place the car has been put, a little at a time
  work(net.start.x, net.start.z, 120, 1e9); see(net.start.x, net.start.z);
  stats.ms = Math.round(performance.now() - t0); stats.fields = fields;
  return { group, stats, tiles, update, ready, district, debug: { fields, blades, far, runway } };
};
