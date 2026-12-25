// Street furniture and everything that smashes. All of it is one batched mesh (one draw call),
// with fixed pools for flying bits, water drops, and coins, so nothing is created while you play.
// Coins are paid into the shared wallet (ctx.play) as each one reaches the car. Shapes live in props-models.js. Placement reads the roads, lots, surfaces, and solids that are already there.
import { makeModels } from './props-models.js';
import { MORE_FX, MORE_POOL, MORE_TYPES, moreLot, moreShapes } from './props-more.js';
import { stuntRamps } from './races-spots.js';

const IDLE = 0, FLY = 1, REST = 2, GONE = 3, FALL = 4, WOBBLE = 5;
const GRAV = 20, RESPAWN = 28, FAR = 55;
// how far away each kind is still drawn (the rest: 120 m)
const SEEN = { lamp: 1e9, pole: 1e9, stop: 260, limit: 220, hoop: 220, fence: 150, hedge: 170, pipes: 260, barrier: 200, bench: 150, mailDrop: 150, drum: 160 };

// hx, hz, h: the solid box. cy: center height. r: radius when lying down. k: how lively it flies.
// mode: fly (tumbles away), burst (breaks at once), fall (stops the car below `min` m/s, topples above), fixed.
const TYPES = {
  mailbox: { hx: .14, hz: .3, h: 1.3, cy: .75, r: .16, mode: 'fly', fx: 'post', coins: 2 },
  mailboxBrick: { hx: .27, hz: .27, h: 1.3, cy: .6, r: .3, mode: 'burst', min: 7, fx: 'brick', coins: 3 },
  mailDrop: { hx: .3, hz: .27, h: 1.2, cy: .6, r: .3, mode: 'fly', k: .65, fx: 'mail', coins: 4 },
  trashCan: { hx: .31, hz: .31, h: .9, cy: .4, r: .3, mode: 'fly', roll: 1, fx: 'trash', coins: 2 },
  wheelBin: { hx: .3, hz: .34, h: 1, cy: .5, r: .3, mode: 'fly', k: .85, fx: 'trash', coins: 2 },
  crate: { hx: .32, hz: .23, h: .5, cy: .2, r: .2, mode: 'fly', fx: 'cans', coins: 1 },
  bag: { hx: .3, hz: .28, h: .45, cy: .2, r: .2, mode: 'burst', fx: 'litter', coins: 1 },
  litterBin: { hx: .31, hz: .31, h: 1, cy: .45, r: .3, mode: 'fly', k: .75, roll: 1, fx: 'trash', coins: 2 },
  hydrant: { hx: .2, hz: .2, h: .8, cy: .38, r: .15, mode: 'fly', k: .7, fx: 'metal', coins: 3, water: 1 },
  fence: { hx: 1.18, hz: .07, h: 1.05, cy: .5, r: .05, mode: 'burst', fx: 'fence', coins: .45 },
  hedge: { hx: 1.18, hz: .4, h: 1.15, cy: .5, r: .4, mode: 'burst', fx: 'hedge', coins: .35 },
  lamp: { hx: .2, hz: .2, h: 6.5, cy: 3, r: .1, mode: 'fall', min: 15, lie: .04, len: 6.4, fx: 'metal', coins: 4 },
  pole: { hx: .19, hz: .19, h: 9, cy: 4.5, r: .15, mode: 'fall', min: 21, lie: .03, len: 9, fx: 'post', coins: 5 },
  stop: { hx: .1, hz: .06, h: 3.2, cy: 1.6, r: .05, mode: 'fly', k: .8, fx: 'metal', coins: 2 },
  limit: { hx: .1, hz: .06, h: 2.5, cy: 1.3, r: .05, mode: 'fly', k: .8, fx: 'metal', coins: 2 },
  bench: { hx: .82, hz: .3, h: .9, cy: .4, r: .25, mode: 'fly', k: .6, fx: 'wood', coins: 3 },
  newsBox: { hx: .27, hz: .23, h: 1.3, cy: .7, r: .23, mode: 'fly', k: .75, fx: 'news', coins: 3 },
  meter: { hx: .09, hz: .09, h: 1.4, cy: .8, r: .06, mode: 'fly', k: .9, fx: 'metal', coins: 5 },
  planterPot: { hx: .29, hz: .29, h: .8, cy: .3, r: .25, mode: 'burst', fx: 'pot', coins: 1 },
  planterBox: { hx: .53, hz: .24, h: .8, cy: .3, r: .25, mode: 'burst', fx: 'box', coins: 2 },
  gnome: { hx: .2, hz: .2, h: .95, cy: .4, r: .15, mode: 'burst', fx: 'gnome', coins: 2 },
  flamingo: { hx: .14, hz: .3, h: 1.45, cy: .75, r: .12, mode: 'fly', k: 1.15, fx: 'pink', coins: 1 },
  sprinkler: { hx: .12, hz: .12, h: .38, cy: .15, r: .08, mode: 'fly', fx: 'metal', coins: 1, water: .45 },
  hoop: { hx: .55, hz: .45, h: 3.4, cy: 1.6, r: .2, mode: 'fall', min: 6, lie: .12, len: 3.2, fx: 'metal', coins: 3 },
  bike: { hx: .62, hz: .26, h: .85, cy: .4, r: .12, mode: 'fly', fx: 'metal', coins: 2 },
  bikeLying: { hx: .62, hz: .45, h: .3, cy: .12, r: .1, mode: 'fly', fx: 'metal', coins: 2 },
  cone: { hx: .2, hz: .2, h: .72, cy: .3, r: .13, mode: 'fly', k: 1.2, fx: 'none', coins: .5 },
  barrier: { hx: 1, hz: .34, h: 1.3, cy: .6, r: .2, mode: 'fly', k: .8, fx: 'barrier', coins: 2 },
  drum: { hx: .34, hz: .34, h: 1.1, cy: .55, r: .3, mode: 'fly', roll: 1, fx: 'none', coins: 1 },
  workSign: { hx: .45, hz: .45, h: 2.1, cy: 1.2, r: .1, mode: 'fly', k: .85, fx: 'metal', coins: 2 },
  pipes: { hx: 1.32, hz: .95, h: 1.7, cy: .8, r: .5, mode: 'fixed' },
  ...MORE_TYPES,
};
// what flies off: [kind, count, colors]
const WOODS = [0x9a7147, 0x7b5d3c, 0xb98a55], PAPERS = [0xffffff, 0xf2ead8, 0xdfe6ee], SPARKS = [0xffe27a, 0xfff6c8, 0xffb53a];
const FX = {
  none: [['puff', 2, [0xe8e0d0]]],
  post: [['plank', 3, WOODS], ['paper', 4, PAPERS], ['puff', 2, [0xe8e0d0]]],
  wood: [['plank', 6, [0xa8713f, 0x8f5d32]], ['puff', 3, [0xe8e0d0]]],
  fence: [['plank', 5, [0xf6f6f2, 0xe9e9e2]], ['shard', 2, [0xf6f6f2]], ['puff', 1, [0xf2efe6]]],
  hedge: [['leaf', 12, [0x3f8f3a, 0x4a9d42, 0x2f7a30, 0x6ab04a]], ['puff', 2, [0x6aa85a]]],
  brick: [['shard', 10, [0xb4553d, 0x9c4632, 0xcfc8bb]], ['paper', 3, PAPERS], ['puff', 4, [0xd8b0a0]]],
  mail: [['paper', 9, PAPERS], ['shard', 3, SPARKS], ['puff', 2, [0xe8e0d0]]],
  trash: [['lid', 1, [0xffffff]], ['paper', 4, PAPERS], ['shard', 5, [0x8a5a3a, 0x57b36a, 0xd9483b, 0x2e6fd0, 0xe8d24a]], ['puff', 2, [0xd8d4c8]]],
  cans: [['shard', 8, [0xd9483b, 0xcfd6dc, 0x57b36a, 0x2e6fd0]], ['paper', 3, PAPERS], ['puff', 1, [0xe8e0d0]]],
  litter: [['shard', 6, [0x26272c, 0x8a5a3a, 0xd9483b, 0xe8d24a]], ['paper', 4, PAPERS], ['puff', 2, [0x55565c]]],
  metal: [['shard', 6, SPARKS, .45], ['puff', 2, [0xe8e0d0]]],
  news: [['paper', 10, PAPERS], ['shard', 3, SPARKS, .45], ['puff', 2, [0xe8e0d0]]],
  pot: [['shard', 7, [0xc8683e, 0xa9532f]], ['leaf', 6, [0x4a9d42, 0xff5fa2, 0xffd84a]], ['puff', 2, [0x8a6a4a]]],
  box: [['plank', 5, [0x8d6a48, 0x7a5a3c]], ['leaf', 7, [0x4a9d42, 0xffd84a, 0xff6a4a]], ['puff', 2, [0x8a6a4a]]],
  gnome: [['shard', 9, [0xd8362b, 0x3566c9, 0xf2c29b, 0xf7f7f2]], ['puff', 2, [0xf0ece2]]],
  pink: [['shard', 4, [0xff6fa8, 0xf0508f]], ['puff', 1, [0xffc0d8]]],
  barrier: [['plank', 4, [0xff7a1a, 0xffffff]], ['puff', 2, [0xe8e0d0]]],
  ...MORE_FX,
};
const POOL = { plank: 64, shard: 110, puff: 72, drop: 300, leaf: 64, paper: 84, lid: 6, ...MORE_POOL }, COINS = 120;
const NAMES = ['Maple Avenue', 'Elm Street', 'Oak Street', 'Birch Lane', 'Cedar Court', 'Willow Way', 'Harbor Road', 'Mill Street', 'Pine Street', 'Juniper Drive', 'Chestnut Street', 'Orchard Road', 'Quarry Road', 'Lantern Lane', 'Foundry Street', 'Clover Court', 'Bayview Avenue', 'Granite Street', 'Heron Way', 'Tannery Road', 'Poplar Street', 'Linden Avenue', 'Sycamore Street', 'Ferry Road', 'Cobble Lane', 'Meadow Drive', 'Larch Street', 'Hawthorn Road', 'Alder Street', 'Summit Avenue', 'Canal Street', 'Depot Road', 'Aspen Court', 'Hickory Lane', 'Walnut Street', 'Spruce Street', 'Laurel Way', 'Beacon Road', 'Garden Street', 'Park Avenue'];

export const buildProps = ctx => {
  const { THREE, scene, solids, city, AREA, ORIGIN } = ctx, world = ctx.world || {};
  let rnd = ctx.random(4242); const fr = ctx.random(977), R = (a, b) => a + rnd() * (b - a), pick = a => a[Math.floor(rnd() * a.length)];
  const calm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches, few = calm ? .35 : 1;
  const BX = { x0: AREA.x0 - ORIGIN.x, z0: AREA.z0 - ORIGIN.z, x1: AREA.x1 - ORIGIN.x, z1: AREA.z1 - ORIGIN.z };
  const inB = (x, z, pad = 0) => x > BX.x0 - pad && x < BX.x1 + pad && z > BX.z0 - pad && z < BX.z1 + pad;
  // The first neighborhood is laid out first, exactly as it was when it was all there was, so nothing in it moves when more of the town is opened.
  // The rest of the town is then laid out around it from its own run of random numbers.
  const HB = (() => { const h = world.net?.home; return h ? { x0: Math.max(h.x0, BX.x0), z0: Math.max(h.z0, BX.z0), x1: Math.min(h.x1, BX.x1), z1: Math.min(h.z1, BX.z1) } : BX; })();
  const inH = (x, z, pad = 0) => x > HB.x0 - pad && x < HB.x1 + pad && z > HB.z0 - pad && z < HB.z1 + pad;
  const more = HB.x0 > BX.x0 + 1 || HB.x1 < BX.x1 - 1 || HB.z0 > BX.z0 + 1 || HB.z1 < BX.z1 - 1; // is there town beyond the first neighborhood?
  let allow = (x, z) => inH(x, z, -3);
  const spawn = world.spawn || { x: 0, z: 0, heading: 0 };

  // ---- roads: center lines in world meters ----
  const roads = [];
  (city?.roads || []).forEach((r, id) => {
    const pts = String(r.d || '').slice(1).split('L').map(s => { const [x, y] = s.trim().split(/[ ,]+/).map(Number); return [x - ORIGIN.x, y - ORIGIN.z]; }).filter((q, i, a) => q[0] === q[0] && (!i || Math.hypot(q[0] - a[i - 1][0], q[1] - a[i - 1][1]) > .5));
    if (pts.length < 2 || !pts.some(q => inB(q[0], q[1], 60))) return;
    const s = [0]; for (let i = 1; i < pts.length; i++) s.push(s[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    roads.push({ id, i: 0, w: r.w, hw: r.w / 2, pts, s, len: s[s.length - 1], raw: r.name, home: pts.some(q => inH(q[0], q[1], 60)) });
  });
  roads.sort((a, b) => (b.home - a.home) || a.id - b.id); roads.forEach((r, i) => { r.i = i; }); const homeRoads = roads.filter(r => r.home), restRoads = more ? roads : [];
  let spare = 0; const title = s => s.replace(/\b[a-z]/g, c => c.toUpperCase());
  for (const r of roads) r.name = r.raw === 'highway' ? 'Shore Highway' : r.raw ? title(r.raw) : NAMES[spare++ % NAMES.length];
  const at = (r, s) => {
    s = Math.max(0, Math.min(r.len, s)); let lo = 0, hi = r.s.length - 1; while (hi - lo > 1) { const m = lo + hi >> 1; r.s[m] <= s ? lo = m : hi = m; }
    const a = r.pts[lo], b = r.pts[hi], t = (s - r.s[lo]) / (r.s[hi] - r.s[lo] || 1), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return { x: a[0] + (b[0] - a[0]) * t, z: a[1] + (b[1] - a[1]) * t, tx: (b[0] - a[0]) / l, tz: (b[1] - a[1]) / l };
  };
  const SG = 32, segCells = new Map(), SEG = [];
  for (const r of roads) for (let i = 1; i < r.pts.length; i++) {
    const [ax, az] = r.pts[i - 1], [bx, bz] = r.pts[i], k = SEG.length, pad = r.hw + 16; SEG.push([ax, az, bx - ax, bz - az, (bx - ax) ** 2 + (bz - az) ** 2 || 1, r.i]);
    for (let a = Math.floor((Math.min(ax, bx) - pad) / SG); a <= Math.floor((Math.max(ax, bx) + pad) / SG); a++) for (let b = Math.floor((Math.min(az, bz) - pad) / SG); b <= Math.floor((Math.max(az, bz) + pad) / SG); b++) { const key = a * 4096 + b; segCells.has(key) ? segCells.get(key).push(k) : segCells.set(key, [k]); }
  }
  // distance to the nearest road edge by the map's widths (negative on the roadway); `hitRoad` is that road
  let hitRoad = -1, hitMid = 0;
  const roadEdge = (x, z, skip = -1) => {
    const list = segCells.get(Math.floor(x / SG) * 4096 + Math.floor(z / SG)); let best = 16; hitRoad = -1;
    if (list) for (const k of list) { const g = SEG[k]; if (g[5] === skip) continue; let t = ((x - g[0]) * g[2] + (z - g[1]) * g[3]) / g[4]; t = t < 0 ? 0 : t > 1 ? 1 : t; const mid = Math.hypot(x - g[0] - g[2] * t, z - g[1] - g[3] * t), d = mid - roads[g[5]].hw; if (d < best) { best = d; hitRoad = g[5]; hitMid = mid; } }
    return best;
  };
  const surf = world.surfaceAt ? (x, z) => world.surfaceAt(x, z) : (x, z) => { const d = roadEdge(x, z); return d < 0 ? 'road' : d < 2.5 ? 'walk' : 'grass'; };
  const baseH = world.heightAt ? world.heightAt.bind(world) : () => 0;

  // ---- jumps: bumps added on top of the world's ground, so the car really drives up them ----
  const bumps = [], smooth = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
  const kicker = (u, v) => { const a = u < -6 ? 0 : u <= 0 ? (t => t * t * (1.5 - .5 * t))((u + 6) / 6) : 1 - smooth(u / 3.2); return 1.25 * a * (1 - smooth((Math.abs(v) - 1.5) / 1.3)); };
  const mound = (u, v) => 1.05 * (1 - smooth(Math.hypot(u, v) / 4.6));
  // the big ramps: a painted deck 8 m long, a lip 2.1 m up, and dirt behind it that can be driven up the wrong way without a crash
  const launch = (u, v) => { const a = u < -8 ? 0 : u <= 0 ? (t => t * t * (1.5 - .5 * t))((u + 8) / 8) : 1 - smooth(u / 4.5); return 2.1 * a * (1 - smooth((Math.abs(v) - 2.3) / 1.6)); };
  const bumpAt = (x, z) => { let h = 0; for (let i = 0; i < bumps.length; i++) { const b = bumps[i], dx = x - b.x, dz = z - b.z; if (dx * dx + dz * dz > (b.r2 || 64)) continue; const e = b.f(dx * b.tx + dz * b.tz, dz * b.tx - dx * b.tz); if (e > h) h = e; } return h; };
  const heightAt = (x, z) => baseH(x, z) + bumpAt(x, z);
  if (world.heightAt) { try { world.heightAt = heightAt; } catch (e) { /* a frozen world keeps its own ground: the jumps are then only scenery */ } }

  // ---- placing: every thing is tested against surfaces, solids, and the things already placed ----
  const props = [], wires = [], grid = new Map(), PG = 12, counts = {};
  const sat = (a, b, m) => {
    const ca = Math.cos(a.rot), sa = Math.sin(a.rot), cb = Math.cos(b.rot), sb = Math.sin(b.rot), dx = b.x - a.x, dz = b.z - a.z;
    const ax = [ca, sa, cb, sb], az = [-sa, ca, -sb, cb];
    for (let i = 0; i < 4; i++) { const ex = ax[i], ez = az[i];
      const ra = a.hx * Math.abs(ca * ex - sa * ez) + a.hz * Math.abs(sa * ex + ca * ez), rb = b.hx * Math.abs(cb * ex - sb * ez) + b.hz * Math.abs(sb * ex + cb * ez);
      if (Math.abs(dx * ex + dz * ez) > ra + rb + m) return false; }
    return true;
  };
  const probe = { x: 0, z: 0, hx: 0, hz: 0, rot: 0 };
  const GRASS = ['grass'], WALK = ['walk'], ROAD = ['road'];
  // driveways count as sidewalk in the world, so they are found from the lots themselves
  const drives = (world.lots || []).filter(l => l.drive).map(l => ({ x: l.x, z: l.z, c: Math.cos(l.rot || 0), s: Math.sin(l.rot || 0), u: l.drive.u, hw: l.drive.w / 2 + .2, v0: l.d / 2 - l.drive.len - .2, v1: l.d / 2 + 3.3 }));
  const DG = 40, driveCells = new Map(), NONE = []; // each driveway is listed in the squares its circle of 40 m touches
  for (const l of drives) for (let i = Math.floor(l.x / DG) - 1; i <= Math.floor(l.x / DG) + 1; i++) for (let j = Math.floor(l.z / DG) - 1; j <= Math.floor(l.z / DG) + 1; j++) { const k = i * 4096 + j; driveCells.has(k) ? driveCells.get(k).push(l) : driveCells.set(k, [l]); }
  const onDrive = (x, z) => { for (const l of driveCells.get(Math.floor(x / DG) * 4096 + Math.floor(z / DG)) || NONE) { const px = x - l.x, pz = z - l.z; if (px * px + pz * pz > 1600) continue; const u = px * l.c - pz * l.s - l.u, v = px * l.s + pz * l.c; if (u > -l.hw && u < l.hw && v > l.v0 && v < l.v1) return true; } return false; };
  const free = (x, z, hx, hz, rot, on, gap = .12) => {
    if (!allow(x, z) || Math.hypot(x - spawn.x, z - spawn.z) < 9) return false;
    const c = Math.cos(rot), s = Math.sin(rot), nu = Math.max(1, Math.ceil(hx / .6)), nv = Math.max(1, Math.ceil(hz / .6));
    for (let i = -nu; i <= nu; i++) for (let j = -nv; j <= nv; j++) { const u = hx * i / nu, v = hz * j / nv; if (!on.includes(surf(x + u * c + v * s, z - u * s + v * c))) return false; }
    if (on !== ROAD) for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) if (onDrive(x + hx * i * c + hz * j * s, z - hx * i * s + hz * j * c)) return false;
    if (city?.water?.(x + ORIGIN.x, z + ORIGIN.z, 4)) return false;
    probe.x = x; probe.z = z; probe.hx = hx; probe.hz = hz; probe.rot = rot; const reach = Math.hypot(hx, hz);
    for (const b of solids.near(x, z, reach + 1)) if (sat(probe, b, gap)) return false;
    for (let i = Math.floor((x - reach - 2) / PG); i <= Math.floor((x + reach + 2) / PG); i++) for (let j = Math.floor((z - reach - 2) / PG); j <= Math.floor((z + reach + 2) / PG); j++) for (const p of grid.get(i * 4096 + j) || []) if (sat(probe, p.box, gap)) return false;
    return true;
  };
  // put one thing down, or return null when the spot is taken or the wrong kind of ground
  const put = (type, geo, x, z, rot, on = GRASS, more) => {
    const T = TYPES[type], sc = more?.s || 1;
    if (!free(x, z, T.hx * sc, T.hz * sc, rot, on, more?.gap)) return null;
    const p = { type, T, geo, x, y: heightAt(x, z), z, rot, s: sc, id: -1, state: IDLE, t: 0, tDown: 0, hits: 0, wires: null, solid: null, box: null, seen: true, far2: (SEEN[type] || 120) ** 2,
      px: 0, py: 0, pz: 0, vx: 0, vy: 0, vz: 0, qx: 0, qy: 0, qz: 0, qw: 1, wx: 0, wy: 0, wz: 0, ang: 0, angV: 0, ax: 0, az: 1, amp: 0, done: false };
    p.box = p.solid = { x, z, hx: T.hx * sc, hz: T.hz * sc, rot, h: T.h * sc };
    if (T.mode !== 'fixed') p.solid.onHit = (speed, vx, vz) => hit(p, speed, vx, vz);
    const key = Math.floor(x / PG) * 4096 + Math.floor(z / PG); grid.has(key) ? grid.get(key).push(p) : grid.set(key, [p]);
    props.push(p); counts[type] = (counts[type] || 0) + 1; return p;
  };
  // where the roadway ends and how wide the sidewalk is, looking sideways from a point on a center line
  const profile = (x, z, nx, nz) => {
    if (surf(x, z) !== 'road') return null;
    let t = 0; while (t < 30 && surf(x + nx * t, z + nz * t) === 'road') t += .2; if (t >= 30) return null;
    const edge = t; while (t < edge + 8 && surf(x + nx * t, z + nz * t) === 'walk') t += .2;
    return { edge, walk: t - edge };
  };
  const yaw = (dx, dz) => Math.atan2(dx, dz);          // turn that points a thing's front (+z) along (dx, dz)
  // a spot on the sidewalk beside road r at distance s, `inset` meters in from the curb; slides along to dodge driveways
  const curbSpot = (r, s, side, inset) => {
    for (const ds of [0, 3, -3, 6, -6]) {
      const q = at(r, s + ds), nx = q.tz * side, nz = -q.tx * side, pr = profile(q.x, q.z, nx, nz);
      if (!pr || pr.walk < 1.2 || pr.walk > 3.6) continue;
      const off = pr.edge + (inset < 0 ? pr.walk + inset : inset), x = q.x + nx * off, z = q.z + nz * off;
      roadEdge(x, z, r.i); if (hitRoad >= 0 && hitMid < roads[hitRoad].hw + 4.5) continue; // too close to a crossing street
      return { x, z, nx, nz, tx: q.tx, tz: q.tz };
    }
    return null;
  };

  const sites = [];
  // 1. lamps, poles with wires, hydrants, and speed signs along every street
  // (s0, s1 is the stretch of the street to do: all of it in the first neighborhood, 150 m at a time in the rest of the town)
  const roadJob = (r, s0 = 0, s1 = 1e9) => {
    const side = r.side ??= rnd() < .5 ? 1 : -1, end = Math.min(s1, r.len - 8); let first = null, tail = null;
    for (let s = s0 + 12 + rnd() * 10; s < end; s += 40 + rnd() * 6) { const c = curbSpot(r, s, side, .75); if (c) put('lamp', 'lamp', c.x, c.z, yaw(-c.nx, -c.nz), WALK); }
    if (r.w <= 20) { let last = null;
      for (let s = s0 + 30 + rnd() * 10; s < end; s += 44 + rnd() * 5) { const c = curbSpot(r, s, -side, .8), p = c && put('pole', rnd() < .3 ? 'poleCan' : 'pole', c.x, c.z, Math.atan2(-c.tz, c.tx), WALK);
        if (p && last && Math.hypot(p.x - last.x, p.z - last.z) < 64) wires.push({ a: last, b: p, id: -1 }); last = p || null; if (p) { first ||= p; tail = p; } } }
    for (let s = s0 + 20 + rnd() * 40; s < end; s += 80 + rnd() * 40) { const sd = rnd() < .5 ? 1 : -1, c = curbSpot(r, s, sd, .7); if (c) put('hydrant', rnd() < .7 ? 'hydrant' : 'hydrantYellow', c.x, c.z, yaw(-c.nx, -c.nz), WALK); }
    if (r.w < 30) for (let s = s0 + 60 + rnd() * 60; s < Math.min(s1, r.len - 30); s += 170 + rnd() * 80) for (const dir of [1, -1]) { const q = at(r, s + dir * 12), c = curbSpot(r, s + dir * 12, -dir, .6); if (c) put('limit', 'limit', c.x, c.z, yaw(-q.tx * dir, -q.tz * dir), WALK); }
    return [first, tail];
  };
  // 2. stop signs, carrying both street names, where a street ends on or crosses another
  const stopAt = (r, sJ, dir, o) => { // r is driven toward the junction at sJ, in direction dir along its line
    for (const back of [3.4, 5.4, 7.4, 9.4]) {
      const s = sJ - dir * (o.hw + back); if (s < 1 || s > r.len - 1) return;
      const q = at(r, s), dx = q.tx * dir, dz = q.tz * dir, nx = -dz, nz = dx, pr = profile(q.x, q.z, nx, nz); if (!pr || pr.walk < 1 || pr.walk > 3.6) continue;
      if (put('stop', 'stop|' + r.name + '|' + o.name, q.x + nx * (pr.edge + .65), q.z + nz * (pr.edge + .65), yaw(-dx, -dz), WALK)) return;
    }
  };
  const stopJob = (r, s0 = 0, s1 = 1e9) => { if (r.w >= 30) return;
    for (const end of [0, 1]) { if (end ? s1 < r.len : s0 > 0) continue; const e = r.pts[end ? r.pts.length - 1 : 0]; roadEdge(e[0], e[1], r.i); if (hitRoad >= 0 && hitMid < roads[hitRoad].hw + 3) stopAt(r, end ? r.len : 0, end ? 1 : -1, roads[hitRoad]); }
    let was = -1;
    for (let s = Math.max(14, s0); s < Math.min(s1, r.len - 14); s += 1.5) { const q = at(r, s); roadEdge(q.x, q.z, r.i); const o = hitRoad >= 0 && hitMid < 1.6 ? roads[hitRoad] : null;
      if (o && o.i !== was && (r.w < o.w || (r.w === o.w && r.id > o.id))) { stopAt(r, s, 1, o); stopAt(r, s, -1, o); }
      was = o ? o.i : -1; }
  };
  // 3. roadwork with a jump: cones, barricades, drums, pipe, and a plank kicker over a dirt pile
  const works = (RD, inB, farMax, nSites) => { for (let k = 0; k < nSites; k++) { let best = null;
    for (let n = 0; n < 400 && !best; n++) { const r = pick(RD); if (r.w > 16 || r.len < 80) continue; const s = R(36, r.len - 40), q = at(r, s), far = Math.hypot(q.x - spawn.x, q.z - spawn.z);
      if (far < 55 || far > farMax || !inB(q.x, q.z, -30) || !allow(q.x, q.z) || sites.some(o => Math.hypot(o.x - q.x, o.z - q.z) < 320)) continue; let ok = true;
      for (let d = -28; d <= 32 && ok; d += 4) { const e = at(r, s + d); roadEdge(e.x, e.z, r.i); if (hitRoad >= 0 && hitMid < roads[hitRoad].hw + 8) ok = false; if (Math.abs(e.tx * q.tx + e.tz * q.tz) < .985) ok = false; }
      if (ok) best = { r, s }; }
    if (best) { const { r, s } = best, q = at(r, s), nx = -q.tz, nz = q.tx, pr = profile(q.x, q.z, nx, nz);
      if (pr) { const e = pr.edge, mid = e / 2, P = (ds, o) => { const a = at(r, s + ds); return [a.x - a.tz * o, a.z + a.tx * o, a]; }, along = yaw(q.tx, q.tz);
        const [kx, kz] = P(1, mid); bumps.push({ x: kx, z: kz, tx: q.tx, tz: q.tz, f: kicker, kind: 'kicker' }); sites.push({ x: kx, z: kz, heading: along, road: r.name });
        for (let i = 0; i < 6; i++) { const [x, z] = P(-19 + i * 1.5, e - .5 - (e - 1) * i / 5); put('cone', 'cone', x, z, rnd() * 6, ROAD); }
        for (let i = 0; i < 6; i++) { const [x, z] = P(23 - i * 1.5, e - .5 - (e - 1) * i / 5); put('cone', 'cone', x, z, rnd() * 6, ROAD); }
        for (let d = -8; d <= 13; d += 3.4) { const [x, z] = P(d, .45); put('cone', 'cone', x, z, rnd() * 6, ROAD); }
        for (const [d, o] of [[-9.6, mid], [14.4, mid - .9], [14.4, mid + 1.3]]) { const [x, z] = P(d, o); put('barrier', 'barrier', x, z, along + (d < 0 ? Math.PI : 0) + R(-.08, .08), ROAD); }
        for (const [d, o] of [[-10, e - .7], [-10.2, 1.1], [15.2, e - .6], [6.5, e - .6], [5.3, e - .75]]) { const [x, z] = P(d, o); put('drum', 'drum', x, z, rnd() * 6, ROAD); }
        { const [x, z] = P(-6.2, e - 1.25); put('pipes', 'pipes', x, z, Math.atan2(-q.tz, q.tx), ROAD); }
        { const [x, z] = P(-25, e - .7); put('workSign', 'workSign', x, z, yaw(-q.tx, -q.tz), ROAD); }
        { const [x, z] = P(29, -e + .7); put('workSign', 'workSign', x, z, yaw(q.tx, q.tz), ROAD); }
      } }
  } };
  // 4. every lot: mailbox, cans, lawn things, and a fence or hedge round the edge
  const lots = world.lots || [], MAILS = ['mailboxA', 'mailboxA', 'mailboxB', 'mailboxC', 'mailboxBrick', 'mailboxModern', 'mailboxModern2'];
  const lotJob = l => {
    const w = l.w || 20, d = l.d || 24, c = Math.cos(l.rot || 0), s = Math.sin(l.rot || 0), rot = l.rot || 0;
    const L = (u, v) => [l.x + u * c + v * s, l.z - u * s + v * c], side = l.drive?.side || (rnd() < .5 ? 1 : -1), du = l.drive ? l.drive.u : side * (w / 2 - 3.4), dw = l.drive ? l.drive.w : 3.4;
    const tryAt = (type, geo, u, v, turn, on, more) => { const [x, z] = L(u, v); return put(type, geo, x, z, turn, on, more); };
    const lawn = (type, geo, n, turn, v0 = .5, v1 = d / 2 - 1.2, more) => { for (let k = 0; k < 8 && n > 0; k++) if (tryAt(type, geo, R(-w / 2 + 1.6, w / 2 - 1.6), R(v0, v1), turn ?? rnd() * 6.28, GRASS, more)) n--; };
    if (l.kind === 'shop') {
      // shops: benches, news boxes, planters at the back of the sidewalk; meters, a bin, a mail drop at the curb
      let v0 = d / 2; while (v0 < d / 2 + 3 && surf(...L(0, v0)) !== 'walk') v0 += .2; let v1 = v0; while (v1 < v0 + 6 && surf(...L(0, v1)) === 'walk') v1 += .2;
      if (v1 - v0 > 1.6 && v1 - v0 < 4) {
        if (rnd() < .7) tryAt('bench', 'bench', R(-w * .32, -w * .12), v0 + .45, rot, WALK);
        if (rnd() < .6) { let u = R(w * .08, w * .22); for (const g of ['newsRed', 'newsBlue', 'newsYellow'].slice(0, 1 + Math.floor(rnd() * 3))) { tryAt('newsBox', g, u, v0 + .4, rot, WALK); u += .64; } }
        for (const u of [-w * .42, w * .42]) if (rnd() < .6) tryAt('planterBox', pick(['planterBox', 'planterBox2']), u, v0 + .4, rot, WALK);
        if (rnd() < .7) tryAt('litterBin', 'litterBin', R(-2, 2), v1 - .75, rot, WALK);
        if (rnd() < .3) tryAt('mailDrop', 'mailDrop', R(w * .25, w * .35), v1 - .8, rot, WALK);
        for (let u = -w / 2 + 2; u < w / 2 - 1; u += 6) if (Math.abs(u - du) > dw / 2 + 1) tryAt('meter', 'meter', u, v1 - .55, rot, WALK);
      }
      return;
    }
    // mailbox on the strip of grass by the sidewalk, next to the driveway
    { const u = du - side * (dw / 2 + R(.7, 1.3)); for (let v = d / 2 + .5; v > d / 2 - .6; v -= .1) if (tryAt('mailbox', pick(MAILS), u, v, rot, GRASS)) break; }
    // cans and bins waiting on the narrow side of the driveway
    if (rnd() < .62) { const u = du + side * (dw / 2 + .75); let v = d / 2 - R(.4, 1.2);
      for (const g of [pick(['trashCan', 'trashCan', 'wheelGreen', 'wheelGray']), pick(['wheelBlue', 'crate', 'bag', 'trashCanDark']), pick(['bag', 'crate', '', ''])]) if (g) { const type = g.startsWith('wheel') ? 'wheelBin' : g.startsWith('trashCan') ? 'trashCan' : g; tryAt(type, g, u + R(-.12, .12), v, rot + R(-.3, .3), GRASS); v -= .82; } }
    if (rnd() < .2) { const u = du - side * (dw / 2 + 1.1), v = d / 2 - R(4.5, 7), [fx, fz] = [side * c, -side * s]; tryAt('hoop', 'hoop', u, v, yaw(fx, fz), GRASS); }
    if (rnd() < .34) lawn('gnome', pick(['gnomeRed', 'gnomeBlue', 'gnomeGreen']), rnd() < .3 ? 2 : 1, rot + R(-.5, .5), 1, d / 2 - 1.5, { s: R(1, 1.25) });
    if (rnd() < .24) { const u = R(-w / 2 + 3, w / 2 - 3), v = R(2, d / 2 - 2), a = rot + R(-1, 1); tryAt('flamingo', 'flamingo', u, v, a, GRASS); if (rnd() < .7) tryAt('flamingo', 'flamingo', u + R(.6, .9), v + R(-.5, .5), a + R(-.8, .8), GRASS, { s: R(.85, 1) }); }
    if (rnd() < .3) lawn('sprinkler', 'sprinkler', 1, rot, 2.5, d / 2 - 3);
    if (rnd() < .26) rnd() < .5 ? lawn('bikeLying', pick(['bikeLyingPink', 'bikeLyingBlue']), 1) : lawn('bike', pick(['bikePink', 'bikeBlue', 'bikeGreen']), 1);
    if (rnd() < .5) lawn('planterPot', pick(['potPink', 'potBlue', 'potWhite']), 1 + Math.floor(rnd() * 2), undefined, -1, 3);
    if (rnd() < .2) lawn('planterBox', pick(['planterBox', 'planterBox2']), 1, rot, -1, 3);
    // the edge: panels down both sides and across the back, sometimes along the front
    const e = rnd(), type = e < .3 ? 'fence' : e < .5 ? 'hedge' : '';
    if (type) { const geo = type === 'fence' ? (rnd() < .8 ? 'fence' : 'fenceWood') : 'hedge', inset = type === 'fence' ? .2 : .55, along = Math.atan2(-c, s), front = rnd() < .35, back = rnd() < .75;
      for (const sd of [-1, 1]) for (let v = -d / 2 + 1.5; v < d / 2 - 1.3; v += 2.4) tryAt(type, geo, sd * (w / 2 - inset), v, along + (sd > 0 ? Math.PI : 0), GRASS, { gap: 0 });
      if (back) for (let u = -w / 2 + 1.9; u < w / 2 - 1.5; u += 2.4) tryAt(type, geo, u, -d / 2 + inset, rot + Math.PI, GRASS, { gap: 0 });
      if (front) for (let u = -w / 2 + 1.9; u < w / 2 - 1.5; u += 2.4) if (Math.abs(u - du) > dw / 2 + 1.5) tryAt(type, geo, u, d / 2 - inset - .1, rot, GRASS, { gap: 0 }); }
  };
  // 5. a few dirt mounds on open grass, to jump
  const mounds = (BX, nMounds, tries) => { for (let n = 0, made = 0; n < 500 * tries && made < nMounds; n++) {
    const x = R(BX.x0 + 20, BX.x1 - 20), z = R(BX.z0 + 20, BX.z1 - 20); if (Math.hypot(x - spawn.x, z - spawn.z) < 40 || !allow(x, z) || roadEdge(x, z) < 9 || bumps.some(b => Math.hypot(b.x - x, b.z - z) < 60)) continue;
    let ok = true; for (let a = 0; a < 6.28 && ok; a += .5) for (const rr of [2.5, 5.5]) if (surf(x + Math.cos(a) * rr, z + Math.sin(a) * rr) !== 'grass') ok = false;
    if (!ok || solids.near(x, z, 7).length) continue; probe.x = x; probe.z = z; probe.hx = probe.hz = 5.5; probe.rot = 0;
    for (const l of lots) if (Math.hypot(l.x - x, l.z - z) < 40 && sat(probe, { x: l.x, z: l.z, hx: (l.w || 20) / 2, hz: (l.d || 24) / 2, rot: l.rot || 0 }, 1)) { ok = false; break; }
    for (const p of props) if (Math.hypot(p.x - x, p.z - z) < 7) { ok = false; break; }
    if (ok) { bumps.push({ x, z, tx: 1, tz: 0, f: mound, kind: 'mound' }); made++; }
  } };
  // 6. ramps on open ground close to a street, each with room to get up to speed and a clear place to come down
  const ramps = [], rampJob = (B, want, tries, gap) => { const r = ctx.random(7331 + want), say = (a, b) => a + r() * (b - a); let made = 0;
    for (let n = 0; n < tries && made < want; n++) {
      const x = say(B.x0 + 45, B.x1 - 45), z = say(B.z0 + 45, B.z1 - 45), turn = say(0, 6.283); if (surf(x, z) !== 'grass' || Math.hypot(x - spawn.x, z - spawn.z) < 35 || ramps.some(b => Math.hypot(b.x - x, b.z - z) < gap) || bumps.some(b => Math.hypot(b.x - x, b.z - z) < 30)) continue;
      const e = roadEdge(x, z); if (e < 10 || e > 60 || solids.near(x, z, 9).length) continue;
      const by = lots.filter(l => Math.hypot(l.x - x, l.z - z) < 85);
      for (let k = 0; k < 12; k++) { const a = turn + k * Math.PI / 6, tx = Math.sin(a), tz = Math.cos(a); let ok = true;
        for (let u = -30; u <= 42 && ok; u += 3) for (const v of [-3, 0, 3]) { const px = x + tx * u - tz * v, pz = z + tz * u + tx * v, s = surf(px, pz); if (s === 'water' || (u > -10 && u < 6 && s !== 'grass') || city?.water?.(px + ORIGIN.x, pz + ORIGIN.z, 5)) { ok = false; break; } }
        if (!ok || Math.abs(baseH(x - tx * 30, z - tz * 30) - baseH(x, z)) > 2 || baseH(x + tx * 36, z + tz * 36) - baseH(x, z) > 1.2) continue;
        probe.x = x + tx * 6; probe.z = z + tz * 6; probe.hx = 3; probe.hz = 36; probe.rot = a;
        if (by.some(l => sat(probe, { x: l.x, z: l.z, hx: (l.w || 20) / 2, hz: (l.d || 24) / 2, rot: l.rot || 0 }, .5))) continue;
        if (solids.near(probe.x, probe.z, 37).some(b => !b.onHit && sat(probe, b, .5))) continue;
        probe.hx = 4.6; probe.hz = 9; probe.x = x; probe.z = z; if (props.some(p => Math.hypot(p.x - x, p.z - z) < 14 && sat(probe, p.box, .3))) continue;
        const b = { x, z, tx, tz, f: launch, kind: 'ramp', r2: 90 }; ramps.push(b); made++; break; } }
    return made; };
  // the first neighborhood, all at once
  for (const r of homeRoads) roadJob(r); for (const r of homeRoads) stopJob(r); works(homeRoads, inH, 170, 1); for (const l of lots) lotJob(l); mounds(HB, 3, 1); const extra = l => moreLot(l, { put, surf, random: ctx.random }); for (const l of lots) if (inH(l.x, l.z, 40)) extra(l);
  // The rest of the town: its street works and jumps now (traffic and the coins need to know about them), everything else a little each frame,
  // nearest the car first and always well out of sight. Each piece of work has its own run of random numbers, so the town comes out the same whatever the order.
  const jobs = []; let cap = props.length;
  if (more) {
    rnd = ctx.random(4243); allow = (x, z) => inB(x, z, -3) && !inH(x, z, -3); works(restRoads, inB, 1e9, 5); mounds(BX, 12, 8); rampJob({ x0: spawn.x - 330, x1: spawn.x + 330, z0: spawn.z - 330, z1: spawn.z + 330 }, 5, 40000, 90); rampJob(BX, 32, 60000, 170);
    for (const r of stuntRamps(world.net)) ramps.push({ ...r, f: launch, kind: 'ramp', r2: 90 }); // the ones made for stunts (races-data.js)
    bumps.push(...ramps); for (const b of ramps) for (const v of [-3.6, 3.6]) put('drum', 'drum', b.x - b.tx * 9 - b.tz * v, b.z - b.tz * 9 + b.tx * v, 0, GRASS);
    const inside = (x, z) => inH(x, z, -25); let km = 0;
    for (const r of restRoads) { r.side ??= r.id & 1 ? 1 : -1; r.parts = [];
      for (let s0 = 0, k = 0; s0 < r.len; s0 += 150, k++) { const s1 = Math.min(r.len, s0 + 150), a = at(r, s0), m = at(r, (s0 + s1) / 2), b = at(r, s1); if (inside(a.x, a.z) && inside(m.x, m.z) && inside(b.x, b.z)) continue;
        km += (s1 - s0) / 1000; jobs.push({ x: m.x, z: m.z, r, k, s0, s1, l: null, stop: false, seed: 60000 + r.id * 64 + k }); if (r.w < 30) jobs.push({ x: m.x, z: m.z, r, k, s0, s1, l: null, stop: true, seed: 0 }); } }
    let n = 0; for (const l of lots) { n++; if (inside(l.x, l.z)) continue; jobs.push({ x: l.x, z: l.z, r: null, k: 0, s0: 0, s1: 0, l, stop: false, seed: 9000 + n }); }
    cap = props.length + Math.min(60000, Math.round(2000 + lots.length * 24 + km * 150));
  }

  // ---- shapes ----
  const names = [...new Set(roads.map(r => r.name))], models = makeModels(THREE, names), M = models.M;
  const SHAPES = {
    mailboxA: () => M.mailbox('#2b3038'), mailboxB: () => M.mailbox('#b33a2e', '#f1f1ec'), mailboxC: () => M.mailbox('#3a6a4a'), mailboxBrick: M.mailboxBrick, mailboxModern: () => M.mailboxModern(), mailboxModern2: () => M.mailboxModern('#7fa7c9'),
    mailDrop: M.mailDrop, trashCan: () => M.trashCan(), trashCanDark: () => M.trashCan('#6f7a72'), wheelGreen: () => M.wheelBin('#2f7d46'), wheelGray: () => M.wheelBin('#4c5258'), wheelBlue: () => M.wheelBin('#2e6fd0', 'recycle'),
    crate: M.crate, bag: () => M.bag(), litterBin: M.litterBin, hydrant: () => M.hydrant(), hydrantYellow: () => M.hydrant('#f0c020', '#3a8a4a'),
    fence: () => M.fence(), fenceWood: () => M.fence('#b98a55'), hedge: M.hedge, lamp: M.lamp, pole: () => M.pole(false), poleCan: () => M.pole(true), wire: M.wire, limit: M.limit,
    bench: M.bench, newsRed: () => M.newsBox('#d8362b'), newsBlue: () => M.newsBox('#2e6fd0'), newsYellow: () => M.newsBox('#f0c020'), meter: M.meter,
    potPink: () => M.planterPot('#ff5fa2'), potBlue: () => M.planterPot('#6a8cff'), potWhite: () => M.planterPot('#ffffff'), planterBox: () => M.planterBox(), planterBox2: () => M.planterBox('#c77dff'),
    gnomeRed: () => M.gnome(), gnomeBlue: () => M.gnome('#2e6fd0', '#d8862b'), gnomeGreen: () => M.gnome('#3a9a4a', '#8a4a9a'), flamingo: M.flamingo, sprinkler: M.sprinkler, hoop: M.hoop,
    bikePink: () => M.bike('#e23b6d'), bikeBlue: () => M.bike('#2e8fd0'), bikeGreen: () => M.bike('#4aa83a'), bikeLyingPink: () => M.bike('#e23b6d', true), bikeLyingBlue: () => M.bike('#2e8fd0', true),
    cone: M.cone, barrier: M.barrier, drum: M.drum, workSign: M.workSign, pipes: M.pipes,
    coin: M.coin, ...moreShapes(THREE, models), plank: M.plank, shard: M.shard, puff: M.puff, drop: M.drop, leaf: M.leaf, paper: M.paper, lid: M.lid,
  };
  // the ground of a jump, drawn from the same height function the car drives on
  const bumpShape = b => {
    const P = [], N = [], U = [], I = [], P2 = [], N2 = [], U2 = [], I2 = [], y0 = baseH(b.x, b.z), big = b.kind === 'ramp', kick = big || b.kind === 'kicker', u0 = big ? -8.5 : kick ? -6.5 : -5, u1 = big ? 5 : kick ? 3.5 : 5, v0 = big ? -4 : kick ? -3 : -5, v1 = -v0, st = .5, dw = big ? 2.5 : 1.25, d0 = big ? -7.5 : -5.5, P3 = [], N3 = [], U3 = [], I3 = [];
    const yAt = (u, v) => { const x = b.x + u * b.tx - v * b.tz, z = b.z + u * b.tz + v * b.tx, e = b.f(u, v); return [x - b.x, baseH(x, z) + e - y0 + (e > .02 ? .03 : -.08), z - b.z]; };
    for (let u = u0; u < u1 - .01; u += st) for (let v = v0; v < v1 - .01; v += st) {
      if (b.f(u, v) + b.f(u + st, v) + b.f(u, v + st) + b.f(u + st, v + st) < .01) continue;
      const deck = kick && u >= d0 && u < 0 && Math.abs(v + st / 2) < dw, red = deck && big && ((u + 20 + Math.abs(v + st / 2)) % 3) < 1.5, p = red ? P3 : deck ? P2 : P, nn = red ? N3 : deck ? N2 : N, uu = red ? U3 : deck ? U2 : U, ii = red ? I3 : deck ? I2 : I, k = p.length / 3;
      const a = yAt(u, v), c = yAt(u + st, v), d = yAt(u + st, v + st), e = yAt(u, v + st), lift = deck ? .05 : 0;
      const nx = (c[1] - a[1]) * -1, nz = (e[1] - a[1]) * -1, nl = Math.hypot(nx, st, nz); // slope of this cell
      for (const q of [a, c, d, e]) { p.push(q[0], q[1] + lift, q[2]); nn.push((nx * b.tx - nz * b.tz) / nl, st / nl, (nx * b.tz + nz * b.tx) / nl); }
      uu.push(0, 0, 0, 1, 1, 1, 1, 0); ii.push(k, k + 3, k + 1, k + 1, k + 3, k + 2);
    }
    const geo = (p, n, u, i) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(i); return g; };
    const out = new models.B().add(geo(P, N, U, I), { color: '#8a6747', tile: 'dirt' });
    if (P2.length) { out.add(geo(P2, N2, U2, I2), { color: big ? '#ffd60a' : '#c79a62', tile: 'wood', flat: true }); if (P3.length) out.add(geo(P3, N3, U3, I3), { color: '#d2161e', tile: 'wood', flat: true });
      for (const v of [-dw, dw]) for (let u = d0; u < -.2; u += .5) { const a = yAt(u, v), c = yAt(u + .5, v), mx = (a[0] + c[0]) / 2, mz = (a[2] + c[2]) / 2; out.box(.56, .09, .09, { at: [mx, (a[1] + c[1]) / 2 + .06, mz], rot: [0, Math.atan2(-b.tz, b.tx), Math.atan2(c[1] - a[1], .5)], color: '#8a6238', tile: 'wood' }); } }
    return out.done();
  };

  // ---- one batched mesh for everything ----
  const shapes = new Map(), shape = key => { if (!shapes.has(key)) { const g = key.startsWith('stop|') ? M.stop(key.split('|')[1], key.split('|')[2]) : SHAPES[key](); shapes.set(key, { g, id: -1 }); } return shapes.get(key); };
  for (const p of props) shape(p.geo); if (wires.length || jobs.length) shape('wire'); shape('coin'); for (const k in POOL) shape(k);
  if (jobs.length) for (const k in SHAPES) shape(k); // every shape the rest of the town may use
  const bumpGeos = bumps.map(bumpShape);
  let nv = 0, ni = 0; for (const s of shapes.values()) { nv += s.g.attributes.position.count; ni += s.g.index.count; } for (const g of bumpGeos) { nv += g.attributes.position.count; ni += g.index.count; }
  const poolN = Object.values(POOL).reduce((a, b) => a + b, 0) + COINS, total = cap + (jobs.length ? cap >> 2 : wires.length) + bumps.length + poolN;
  if (jobs.length) { const g = M.stop('Maple Avenue', 'Elm Street'); nv += g.attributes.position.count * 700; ni += g.index.count * 700; g.dispose(); } // room for the stop signs still to come
  const material = new THREE.MeshLambertMaterial({ map: models.atlas, vertexColors: true });
  const mesh = new THREE.BatchedMesh(total + 4, nv + 16, ni + 16, material);
  mesh.frustumCulled = false; mesh.sortObjects = false; mesh.perObjectFrustumCulled = true; mesh.castShadow = true; mesh.receiveShadow = true; mesh.name = 'props';
  for (const s of shapes.values()) s.id = mesh.addGeometry(s.g);
  const group = new THREE.Group(); group.name = 'props'; group.add(mesh); scene.add(group);

  const _m = new THREE.Matrix4(), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _s = new THREE.Vector3(), _c = new THREE.Color(), _x = new THREE.Vector3(), _y = new THREE.Vector3(), _z = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
  const stand = p => { _m.compose(_p.set(p.x, p.y, p.z), _q.setFromAxisAngle(UP, p.rot), _s.set(p.s, p.s, p.s)); mesh.setMatrixAt(p.id, _m); };
  for (const p of props) { p.id = mesh.addInstance(shape(p.geo).id); stand(p); solids.add(p.solid); }
  const span = w => { // a span from the top of one pole to the next
    w.id = mesh.addInstance(shape('wire').id); const a = w.a, b = w.b; _x.set(b.x - a.x, b.y - a.y, b.z - a.z); const len = _x.length(); _x.normalize(); _z.crossVectors(_x, UP).normalize(); _y.crossVectors(_z, _x);
    _m.makeBasis(_x.multiplyScalar(len), _y, _z).setPosition(a.x, a.y + 8.5, a.z); mesh.setMatrixAt(w.id, _m); (a.wires ||= []).push(w); (b.wires ||= []).push(w);
  };
  for (const w of wires) span(w);
  let wiresIn = wires.length, propsIn = props.length, spans = wires.length;
  bumps.forEach((b, i) => { const id = mesh.addInstance(mesh.addGeometry(bumpGeos[i])); _m.makeTranslation(b.x, baseH(b.x, b.z), b.z); mesh.setMatrixAt(id, _m); });

  // ---- pools: loose bits and coins, reused round and round ----
  const bits = [], ring = {}, coins = []; let coinNext = 0;
  for (const kind in POOL) { ring[kind] = { list: [], next: 0 }; for (let i = 0; i < POOL[kind]; i++) { const b = { kind, id: mesh.addInstance(shape(kind).id), on: false, t: 0, life: 1, s: 1, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, qx: 0, qy: 0, qz: 0, qw: 1, wx: 0, wy: 0, wz: 0 }; mesh.setMatrixAt(b.id, ZERO); mesh.setVisibleAt(b.id, false); ring[kind].list.push(b); bits.push(b); } }
  for (let i = 0; i < COINS; i++) { const c = { id: mesh.addInstance(shape('coin').id), on: false, mode: 0, t: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, spin: 0, hops: 0 }; mesh.setMatrixAt(c.id, ZERO); mesh.setVisibleAt(c.id, false); coins.push(c); }
  let bitsOn = 0, coinsOn = 0; mesh.setColorAt(bits[0].id, _c.setHex(0xffffff)); // makes the color table now, not at the first smash
  const bit = (kind, x, y, z, vx, vy, vz, hex, s, life) => {
    const g = ring[kind], b = g.list[g.next]; g.next = (g.next + 1) % g.list.length;
    if (!b.on) { b.on = true; bitsOn++; mesh.setVisibleAt(b.id, true); }
    b.t = 0; b.life = life; b.s = s; b.x = x; b.y = y; b.z = z; b.vx = vx; b.vy = vy; b.vz = vz; b.qx = fr() - .5; b.qy = fr() - .5; b.qz = fr() - .5; b.qw = fr() + .1;
    const n = 1 / Math.hypot(b.qx, b.qy, b.qz, b.qw); b.qx *= n; b.qy *= n; b.qz *= n; b.qw *= n; b.wx = (fr() - .5) * 18; b.wy = (fr() - .5) * 18; b.wz = (fr() - .5) * 18;
    mesh.setColorAt(b.id, _c.setHex(hex));
  };
  const coin = (x, y, z, vx, vz) => {
    const c = coins[coinNext]; coinNext = (coinNext + 1) % COINS; if (!c.on) { c.on = true; coinsOn++; mesh.setVisibleAt(c.id, true); }
    const a = fr() * 6.28, sp = 1.5 + fr() * 3; c.mode = 0; c.t = 0; c.hops = 0; c.x = x; c.y = y; c.z = z; c.vx = vx * .45 + Math.cos(a) * sp; c.vz = vz * .45 + Math.sin(a) * sp; c.vy = 6 + fr() * 4.5; c.spin = a;
  };
  // a burst of bits from one of the FX recipes
  const burst = (name, x, y, z, vx, vz, h) => {
    for (const [kind, n, cols, sc = 1, last = 0] of FX[name] || FX.none) { const m = Math.max(1, Math.round(n * few));
      for (let i = 0; i < m; i++) { const hex = cols[Math.floor(fr() * cols.length)], a = fr() * 6.28, out = 1 + fr() * 3;
        if (kind === 'puff') for (let j = 0; j < 2; j++) { const a2 = a + j * 2.4; bit(kind, x + Math.cos(a2) * .45, y + .15 + fr() * h * .5, z + Math.sin(a2) * .45, vx * .1 + Math.cos(a2) * (1.2 + fr() * 1.6), .8 + fr() * 1.6, vz * .1 + Math.sin(a2) * (1.2 + fr() * 1.6), hex, .28 + fr() * .34, .4 + fr() * .35); }
        else if (kind === 'leaf' || kind === 'paper') bit(kind, x + Math.cos(a) * .3, y + fr() * h, z + Math.sin(a) * .3, vx * (.3 + fr() * .5) + Math.cos(a) * out, 2.5 + fr() * 5, vz * (.3 + fr() * .5) + Math.sin(a) * out, hex, sc * (.8 + fr() * .6), 1.6 + fr() * 1.4);
        else bit(kind, x + Math.cos(a) * .2, y + fr() * h, z + Math.sin(a) * .2, vx * (.5 + fr() * .6) + Math.cos(a) * out * 1.4, 3 + fr() * 6, vz * (.5 + fr() * .6) + Math.sin(a) * out * 1.4, hex, kind === 'hub' || kind === 'bumper' ? 1 : sc * (.75 + fr() * .6), last ? last * (.8 + fr() * .4) : sc < 1 ? .35 + fr() * .3 : 1.6 + fr() * 1.2); } }
  };
  // water: hydrants gush for a while after they go
  const jets = Array.from({ length: 6 }, () => ({ on: false, x: 0, y: 0, z: 0, t: 0, life: 0, power: 1, acc: 0 }));
  const jet = (x, y, z, power) => { let j = jets[0]; for (const k of jets) { if (!k.on) { j = k; break; } if (k.t > j.t) j = k; } j.on = true; j.x = x; j.y = y; j.z = z; j.t = 0; j.life = 9 * power + 2; j.power = power; j.acc = 0; };

  // ---- getting hit ----
  const api = { group, smashed: 0, coins: 0, update: null,
    lift: b => { bumps.push(b); return () => { const i = bumps.indexOf(b); if (i >= 0) bumps.splice(i, 1); }; } }; // raises the ground for a while: { x, z, tx, tz, f(u, v), r2 }. Returns a way to put it back
  const active = [], down = []; let time = 0;
  const hit = (p, speed, vx, vz) => {
    if (p.state !== IDLE && p.state !== WOBBLE) return true;
    const T = p.T, car = ctx.car?.state; let sp = Math.hypot(vx || 0, vz || 0), dx, dz;
    if (sp > .2) { dx = vx / sp; dz = vz / sp; } else { sp = Math.abs(speed) || 0; dx = car ? p.x - car.x : 0; dz = car ? p.z - car.z : 1; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; }
    if (T.min && sp < T.min) { // too heavy for this speed: it shudders and the car stops
      if (p.state === IDLE) active.push(p); p.state = WOBBLE; p.t = 0; p.ax = dx; p.az = dz; p.amp = Math.min(.09, .012 + sp * .006) * (T.mode === 'fall' ? 1 : .35); return false;
    }
    if (p.state === IDLE && T.mode !== 'burst') active.push(p);
    solids.remove(p.solid); api.smashed++; p.tDown = time; p.done = false; down.push(p);
    const n = T.coins < 1 ? (fr() < T.coins ? 1 : 0) : Math.round(T.coins * (.6 + fr() * .8)); for (let i = 0; i < n; i++) coin(p.x, p.y + Math.min(1.2, T.cy), p.z, vx || 0, vz || 0);
    ctx.play?.emit?.('smash', { x: p.x, z: p.z, kind: p.type, coins: n * (ctx.trivia?.multiplier ?? 1) });
    burst(T.fx, p.x, p.y, p.z, dx * sp, dz * sp, Math.min(T.h, 1.6));
    if (T.water) jet(p.x, p.y + .05, p.z, T.water);
    if (p.wires) for (const w of p.wires) mesh.setVisibleAt(w.id, false);
    if (T.mode === 'burst') { p.state = GONE; mesh.setVisibleAt(p.id, false); p.done = true; return true; }
    if (T.mode === 'fall') { p.state = FALL; p.t = 0; p.ax = dx; p.az = dz; p.ang = .04; p.angV = .5 + sp * .07; p.hits = 0; return true; }
    const k = T.k ?? 1, lat = car ? Math.max(-1, Math.min(1, ((p.x - car.x) * -dz + (p.z - car.z) * dx) / .9)) : fr() * 2 - 1, j = fr();
    p.state = FLY; p.t = 0; p.hits = 0; p.px = p.x; p.py = p.y + T.cy * p.s; p.pz = p.z; p.qx = p.qy = p.qz = 0; p.qw = 1;
    p.vx = (dx * sp * (.85 + .4 * j) - dz * lat * sp * .3) * k; p.vz = (dz * sp * (.85 + .4 * j) + dx * lat * sp * .3) * k; p.vy = Math.min(13, 3 + sp * (.22 + .2 * fr())) * k;
    const tum = -(2.5 + sp * .32) * (.6 + fr() * .8); p.wx = dz * tum + (fr() - .5) * 3; p.wz = -dx * tum + (fr() - .5) * 3; p.wy = lat * 5 + (fr() - .5) * 4;
    return true;
  };
  const drawFlying = p => { // the body turns about its center, cy above its base
    const T = p.T, cy = T.cy * p.s; _q.set(p.qx, p.qy, p.qz, p.qw); _p.set(0, -cy, 0).applyQuaternion(_q); _p.x += p.px; _p.y += p.py; _p.z += p.pz;
    _q.multiply(_q2.setFromAxisAngle(UP, p.rot)); _m.compose(_p, _q, _s.set(p.s, p.s, p.s)); mesh.setMatrixAt(p.id, _m);
  };
  const drawLeaning = p => { _q.setFromAxisAngle(_x.set(p.az, 0, -p.ax), p.ang).multiply(_q2.setFromAxisAngle(UP, p.rot)); _m.compose(_p.set(p.x, p.y, p.z), _q, _s.set(p.s, p.s, p.s)); mesh.setMatrixAt(p.id, _m); };
  // one step for a thing that is moving; returns false when it has come to rest
  const stepProp = (p, dt) => {
    const T = p.T; p.t += dt; if (p.state === GONE || p.state === IDLE) return false;
    if (p.state === WOBBLE) { p.ang = p.amp * Math.exp(-5 * p.t) * Math.sin(22 * p.t); if (p.t > 1) { p.state = IDLE; stand(p); return false; } drawLeaning(p); return true; }
    if (p.state === FALL) {
      p.angV += (3.4 * Math.sin(p.ang) + .3) * dt; p.ang += p.angV * dt; const max = Math.PI / 2 - T.lie;
      if (p.ang >= max) { p.ang = max; const x = p.x + p.ax * T.len * .7, z = p.z + p.az * T.len * .7;
        if (p.hits++ === 0) { burst('metal', x, heightAt(x, z), z, 0, 0, .3); burst('none', p.x + p.ax * T.len * .35, p.y, p.z + p.az * T.len * .35, 0, 0, .3); }
        if (p.angV > 1.2) p.angV = -p.angV * .2; else { drawLeaning(p); p.state = REST; p.done = true; return false; } }
      drawLeaning(p); return true;
    }
    // flying
    p.vy -= GRAV * dt; p.px += p.vx * dt; p.py += p.vy * dt; p.pz += p.vz * dt;
    const hx = p.wx * dt * .5, hy = p.wy * dt * .5, hz = p.wz * dt * .5, qx = p.qx, qy = p.qy, qz = p.qz, qw = p.qw;
    p.qx = qx + hx * qw + hy * qz - hz * qy; p.qy = qy + hy * qw + hz * qx - hx * qz; p.qz = qz + hz * qw + hx * qy - hy * qx; p.qw = qw - hx * qx - hy * qy - hz * qz;
    const n = 1 / Math.hypot(p.qx, p.qy, p.qz, p.qw); p.qx *= n; p.qy *= n; p.qz *= n; p.qw *= n;
    const up = 1 - 2 * (p.qx * p.qx + p.qz * p.qz), reach = (T.r + (T.cy - T.r) * Math.abs(up)) * p.s, g = heightAt(p.px, p.pz) + reach;
    if (p.py < g) {
      p.py = g;
      if (p.vy < -2.2) { // a bounce: lose speed, pick up the spin of rolling
        const hard = -p.vy; p.vy = hard * .36; p.vx *= .72; p.vz *= .72; const rr = Math.max(.25, reach);
        p.wx = p.wx * .45 + p.vz / rr * .5 + (fr() - .5) * 2; p.wz = p.wz * .45 - p.vx / rr * .5 + (fr() - .5) * 2; p.wy *= .6;
        if (p.hits++ < 2 && hard > 4) bit('puff', p.px, g - reach + .12, p.pz, (fr() - .5) * 2, .8, (fr() - .5) * 2, 0xe8e0d0, .25 + fr() * .2, .4);
      } else {
        p.vy = 0; const flat = Math.abs(up) < .22 || Math.abs(up) > .97;
        if (T.roll && Math.abs(up) < .3 && p.t < 6 && p.vx * p.vx + p.vz * p.vz > .5) { // on its side: it slides to a stop along its length but rolls freely across it
          let ax = 2 * (p.qx * p.qy - p.qw * p.qz), az = 2 * (p.qy * p.qz + p.qw * p.qx); const l = Math.hypot(ax, az) || 1; ax /= l; az /= l; const along = p.vx * ax + p.vz * az, cut = along * Math.min(1, 5 * dt), f = Math.max(0, 1 - .55 * dt), rr = Math.max(.2, reach);
          p.vx = (p.vx - ax * cut) * f; p.vz = (p.vz - az * cut) * f; p.wx = p.vz / rr; p.wz = -p.vx / rr; p.wy *= f; drawFlying(p); return true; }
        const f = Math.max(0, 1 - 5 * dt); p.vx *= f; p.vz *= f; p.wy *= f;
        if (flat) { p.wx *= Math.max(0, 1 - 9 * dt); p.wz *= Math.max(0, 1 - 9 * dt); }
        else { // keep tipping over until it lies flat
          const yx = 2 * (p.qx * p.qy - p.qw * p.qz), yz = 2 * (p.qy * p.qz + p.qw * p.qx), l = Math.hypot(yx, yz) || 1, sg = up > 0 ? 1 : -1, k = 4.5;
          p.wx += (sg * yz / l * k - p.wx) * Math.min(1, 6 * dt); p.wz += (-sg * yx / l * k - p.wz) * Math.min(1, 6 * dt);
        }
        if ((flat && p.vx * p.vx + p.vz * p.vz < .3 && p.wx * p.wx + p.wz * p.wz < 1) || p.t > 7) { drawFlying(p); p.state = REST; p.done = true; return false; }
      }
    }
    drawFlying(p); return true;
  };
  const bringBack = p => {
    p.state = IDLE; p.done = false; p.seen = true; mesh.setVisibleAt(p.id, true); stand(p); solids.add(p.solid);
    if (p.wires) for (const w of p.wires) if (w.a.state === IDLE && w.b.state === IDLE) mesh.setVisibleAt(w.id, true);
  };

  // ---- every frame ----
  const sprinklers = props.filter(p => p.type === 'sprinkler'), wet = [], clock = typeof performance === 'object' ? () => performance.now() : () => 0;
  // one piece of the rest of the town: lay it out, then give the new things their shapes and make them solid. They start hidden; the sweep below shows them.
  const anyStop = () => { for (const [k, v] of shapes) if (k.startsWith('stop|') && v.id >= 0) return v.id; return shape('limit').id; };
  const runJob = j => {
    rnd = ctx.random(j.seed);
    if (j.l) { lotJob(j.l); extra(j.l); } else if (j.stop) stopJob(j.r, j.s0, j.s1); else { const ends = roadJob(j.r, j.s0, j.s1); j.r.parts[j.k] = ends;
      for (const [a, b] of [[j.r.parts[j.k - 1]?.[1], ends[0]], [ends[1], j.r.parts[j.k + 1]?.[0]]]) if (a && b && Math.hypot(a.x - b.x, a.z - b.z) < 64) wires.push({ a, b, id: -1 }); }
    for (; propsIn < props.length; propsIn++) { const p = props[propsIn], sh = shape(p.geo);
      if (sh.id < 0) { try { sh.id = mesh.addGeometry(sh.g); } catch (e) { sh.id = anyStop(); } } // out of room: a sign that is already there
      p.id = mesh.addInstance(sh.id); stand(p); p.seen = false; mesh.setVisibleAt(p.id, false); solids.add(p.solid); if (p.type === 'sprinkler') sprinklers.push(p); }
    for (; wiresIn < wires.length; wiresIn++) if (spans < cap >> 2) { spans++; span(wires[wiresIn]); }
  };
  const moreTown = (cx, cz, ms = 3) => {
    const t0 = clock(); let room = ms;
    while (jobs.length && props.length < cap - 80) {
      let best = 0, bd = 1e18; for (let i = 0; i < jobs.length; i++) { const j = jobs[i], d = (j.x - cx) ** 2 + (j.z - cz) ** 2; if (d < bd) { bd = d; best = i; } }
      if (bd < 420 * 420) room = Math.max(ms, 6); // the car is getting close to ground that is not done yet: hurry
      const j = jobs[best]; jobs[best] = jobs[jobs.length - 1]; jobs.pop(); runJob(j);
      if (clock() - t0 > room) break;
    }
    if (props.length >= cap - 80) jobs.length = 0;
  }; let scanT = 0, backT = 0, sprayAcc = 0, sweep = -1;
  // while the game is paused or a menu is up, nothing calls update: the rest of the town is then laid out on a timer instead
  let lastX = spawn.x, lastZ = spawn.z, lastT = -1e9;
  if (jobs.length && typeof setTimeout === 'function') { const idle = () => { if (!jobs.length || !group.parent) return; if (clock() - lastT > 200) moreTown(lastX, lastZ, 12); setTimeout(idle, 40); }; setTimeout(idle, 300); }
  let air = null; api.burst = burst; api.jets = jets;
  api.update = (dt, state) => {
    // time in the air pays, by how far the car flew
    if (state?.airborne) { if (!air) air = { x: state.x, z: state.z, t: 0 }; air.t += dt; } else if (air) { const far = Math.hypot(state.x - air.x, state.z - air.z), t = air.t; air = null;
      if (t > .65 && far > 8 && far < 120 && ctx.play?.earn) { const n = Math.min(40, Math.round(far * .6)) * (ctx.trivia?.multiplier ?? 1); ctx.play.earn(n, 'jump'); ctx.look?.hud?.message?.(`${far > 28 ? 'Huge jump' : 'Big air'}! ${Math.round(far * 3.281)} feet, +${Math.trunc(n)}`, 2000); ctx.play.emit('jump', { far, t }); } }
    time += dt; const cx = state?.x ?? 0, cy = (state?.y ?? 0) + .6, cz = state?.z ?? 0;
    if (jobs.length) { moreTown(cx, cz); lastX = cx; lastZ = cz; lastT = clock(); }
    for (let i = active.length - 1; i >= 0; i--) if (!stepProp(active[i], dt)) { active[i] = active[active.length - 1]; active.pop(); }
    // loose bits
    if (bitsOn) for (let i = 0; i < bits.length; i++) { const b = bits[i]; if (!b.on) continue;
      b.t += dt; const k = b.t / b.life; let s = b.s, dead = k >= 1;
      if (b.kind === 'puff') { b.vx *= 1 - 2.5 * dt; b.vz *= 1 - 2.5 * dt; s *= k < .2 ? .35 + k * 3.25 : Math.max(0, 1 - (k - .2) / .8) ** .7; }
      else { const light = b.kind === 'leaf' || b.kind === 'paper'; b.vy -= (light ? 7 : GRAV) * dt; if (light) { const f = 1 - 1.6 * dt; b.vx *= f; b.vz *= f; b.vy *= f; b.vx += Math.sin(b.t * 9 + b.id) * 2.2 * dt; }
        if (k > .8) s *= (1 - k) / .2;
        if (b.vy < 0) { const g = heightAt(b.x, b.z) + .04; if (b.y < g) { if (b.kind === 'drop') dead = true; else { const ball = b.kind === 'ball' || b.kind === 'hub', f = ball ? .9 : .6; b.y = g; b.vy *= ball ? -.5 : -.35; b.vx *= f; b.vz *= f; b.wx *= .5; b.wy *= .5; b.wz *= .5; if (b.kind === 'hub' || b.kind === 'bumper') { b.qx *= .5; b.qz *= .5; b.y += .06; } if (b.vy < 1) { b.vy = 0; b.wx = b.wy = b.wz = 0; } } } }
        const hx = b.wx * dt * .5, hy = b.wy * dt * .5, hz = b.wz * dt * .5, qx = b.qx, qy = b.qy, qz = b.qz, qw = b.qw;
        b.qx = qx + hx * qw + hy * qz - hz * qy; b.qy = qy + hy * qw + hz * qx - hx * qz; b.qz = qz + hz * qw + hx * qy - hy * qx; b.qw = qw - hx * qx - hy * qy - hz * qz;
        const n = 1 / Math.hypot(b.qx, b.qy, b.qz, b.qw); b.qx *= n; b.qy *= n; b.qz *= n; b.qw *= n; }
      if (dead) { b.on = false; bitsOn--; mesh.setVisibleAt(b.id, false); continue; }
      b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt;
      _m.compose(_p.set(b.x, b.y, b.z), _q.set(b.qx, b.qy, b.qz, b.qw), _s.set(s, s, s)); mesh.setMatrixAt(b.id, _m); }
    // coins: pop out, bounce, wait, then fly to the car
    if (coinsOn) for (let i = 0; i < COINS; i++) { const c = coins[i]; if (!c.on) continue;
      c.t += dt; c.spin += (c.mode === 2 ? 16 : 5) * dt; let s = 1;
      const dx = cx - c.x, dy = cy - c.y, dz = cz - c.z, far = dx * dx + dy * dy + dz * dz;
      if (c.mode < 2 && ((c.t > .45 && far < 64) || (c.t > .7 && c.t < 3 && far < 3600))) { c.mode = 2; c.hops = 0; } // near the car, or just knocked loose by it
      if (c.mode === 0) { c.vy -= GRAV * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt; const g = heightAt(c.x, c.z) + .34;
        if (c.y < g && c.vy < 0) { c.y = g; c.vy *= -.55; c.vx *= .6; c.vz *= .6; if (++c.hops > 3 || c.vy < 1.6) { c.mode = 1; c.vy = 0; c.hops = g + .22; } } }
      else if (c.mode === 1) { c.y += (c.hops + Math.sin(c.t * 3 + i) * .08 - c.y) * Math.min(1, 6 * dt); if (c.t > 24) s = Math.max(0, 1 - (c.t - 24)); }
      else { c.hops += dt; const pull = Math.min(1, dt * (5 + c.hops * 22)); c.x += dx * pull; c.y += dy * pull; c.z += dz * pull; s = Math.max(.45, 1 - c.hops);
        if (far < 1.3 || c.hops > 1.2) { c.on = false; coinsOn--; mesh.setVisibleAt(c.id, false); const gain = ctx.trivia?.multiplier ?? 1; api.coins += gain; ctx.play?.earn ? ctx.play.earn(gain, 'smash') : ctx.look?.hud?.coins?.(api.coins); continue; } }
      if (c.mode === 1 && c.t > 25) { c.on = false; coinsOn--; mesh.setVisibleAt(c.id, false); continue; }
      _m.compose(_p.set(c.x, c.y, c.z), _q.setFromAxisAngle(UP, c.spin), _s.set(s, s, s)); mesh.setMatrixAt(c.id, _m); }
    // water
    for (let i = 0; i < jets.length; i++) { const j = jets[i]; if (!j.on) continue; j.t += dt; if (j.t > j.life) { j.on = false; continue; }
      const ease = Math.min(1, (j.life - j.t) / 2), pw = j.power * (.35 + .65 * ease); j.acc += dt * 90 * few * (.4 + .6 * j.power); if (fr() < dt * 9) bit('puff', j.x + (fr() - .5) * .5, j.y + .15, j.z + (fr() - .5) * .5, (fr() - .5) * 2, 1.5, (fr() - .5) * 2, 0xe6f6ff, .22 + fr() * .2 * pw, .45);
      while (j.acc > 1) { j.acc--; const a = fr() * 6.28, out = (.4 + fr() * 1.3) * pw; bit('drop', j.x, j.y + .1, j.z, Math.cos(a) * out, (9 + fr() * 4.5) * Math.sqrt(pw), Math.sin(a) * out, fr() < .35 ? 0xffffff : 0x8fd0ff, 1 + fr() * 1.1, 3); } }
    scanT -= dt; if (scanT <= 0) { scanT = .5; wet.length = 0; if (!calm) for (const p of sprinklers) if (p.state === IDLE && wet.length < 3 && (p.x - cx) ** 2 + (p.z - cz) ** 2 < 42 * 42) wet.push(p); }
    if (wet.length) { sprayAcc += dt * 26; const n = Math.floor(sprayAcc); sprayAcc -= n;
      for (let i = 0; i < wet.length; i++) { const p = wet[i]; if (p.state !== IDLE) continue; const a = p.rot + Math.sin(time * .9 + p.x) * 1.5, sx = Math.sin(a), sz = Math.cos(a);
        _m.compose(_p.set(p.x, p.y, p.z), _q.setFromAxisAngle(UP, a), _s.set(p.s, p.s, p.s)); mesh.setMatrixAt(p.id, _m);
        for (let k = 0; k < n; k++) { const v = 5.5 + fr() * 2.5; bit('drop', p.x + sx * .16, p.y + .38, p.z + sz * .16, sx * v + (fr() - .5) * .8, 5 + fr() * 2, sz * v + (fr() - .5) * .8, fr() < .3 ? 0xffffff : 0xa8dcff, .55 + fr() * .4, 2.5); } } }
    // far things are not drawn: a rolling sweep, a slice of the list each frame (all of it the first time)
    if (props.length) { // the faster the car, the farther ahead they show: the circle grows and slides down the road
      const v = Math.min(55, Math.abs(state?.speed || 0)), w = 1 + v / 60, sx = cx + (state?.vx || 0) * 1.6, sz = cz + (state?.vz || 0) * 1.6, w2 = w * w;
      for (let n = sweep < 0 ? props.length : Math.min(props.length, Math.max(500, props.length >> 4)); n > 0; n--) { sweep = (sweep + 1) % props.length; const p = props[sweep]; if (p.state === GONE) continue;
      const show = (p.x - sx) ** 2 + (p.z - sz) ** 2 < p.far2 * w2; if (show !== p.seen) { p.seen = show; mesh.setVisibleAt(p.id, show); } } }
    // smashed things come back once they have had their time and the car is far away and not facing them
    backT -= dt; if (backT <= 0) { backT = .5; const fx = Math.sin(state?.heading || 0), fz = Math.cos(state?.heading || 0), ahead2 = (150 + Math.abs(state?.speed || 0) * 5) ** 2;
      for (let i = down.length - 1; i >= 0; i--) { const p = down[i], ox = p.x - cx, oz = p.z - cz, d2 = ox * ox + oz * oz; if (!p.done || time - p.tDown < RESPAWN || d2 < FAR * FAR || (d2 < ahead2 && ox * fx + oz * fz > 0)) continue; bringBack(p); down[i] = down[down.length - 1]; down.pop(); } }
  };
  // for tests and tuning
  api.debug = { props, wires, bumps: bumps.filter(b => b.kind !== 'ramp'), ramps, sites, counts, roads, mesh, models, pending: () => jobs.length, room: () => cap, TYPES, shape, SHAPES, pools: () => ({ bitsOn, coinsOn, active: active.length, down: down.length }), hit,
    restore: () => { for (let i = down.length - 1; i >= 0; i--) { const p = down[i]; const k = active.indexOf(p); if (k >= 0) active.splice(k, 1); bringBack(p); } down.length = 0; } };
  return api;
};
