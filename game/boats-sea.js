// What is out in the bay besides the player: islands, the lighthouse, ramps, buoys, coins, crates, boats going by, gulls, fish, and a whale.
// makeSea(ctx, water, H) returns { rounds, ramps, boxes, buoys, crates, starts, docks, update, ... }. Nothing here is drawn or moved unless the player is near the bay.
import { WATER, ISLES } from './water.js';
import { makeModels } from './boats-models.js';
import { coinParts } from './collect-models.js';

const TAU = Math.PI * 2;
// the slalom's center line; its gates are laid along it, one to the left, one to the right
const COURSE = [[1668, 34], [1760, -60], [1852, -190], [1890, -330], [1975, -430], [2100, -405], [2180, -285], [2135, -160], [2010, -108], [1880, -60], [1785, 28], [1700, 106]];
export const GAP = 7.5;                                                 // half the width of a gate
const RAMPS = [[1860, 104, 1.5], [1945, -205, .1], [2125, 45, 1.25], [2290, -210, -2.6], [2370, 330, .6], [1960, 560, -1.75], [1500, 650, 1.6], [2160, -650, 1.2]];
const CRATES = [[1652, -58], [1980, 22], [1636, -553], [2150, -566], [2318, 172], [2222, 70], [2420, -420], [2062, 330], [1690, 752], [1300, 660]];
const BOATS = [['sail', '#1d4ed8', 2255, -420, 95, 70, 3.4, 0], ['sail', RED(), 2440, 150, 90, 130, 3, 2], ['sail', '#15803d', 1900, 690, 110, 50, 3.2, 4], ['trawl', '#2f6f8f', 2170, 430, 80, 55, 2.6, 1], ['trawl', '#8a5a34', 2330, -640, 95, 60, 2.4, 3]];
function RED() { return '#d2161e'; }
const LINES = [[1640, 112, 1.62, 9], [1735, 60, 1.35, 9], [1880, 30, 1.9, 8], [2000, -480, 1.2, 9], [2200, -90, 1.2, 9], [2240, 250, 1, 8], [1790, 620, 1.7, 9], [1560, 600, 1.5, 9], [2120, 560, -2.4, 9], [2060, -608, 1.7, 8]]; // trails of coins: x, z, heading, how many

export const makeSea = (ctx, water, { calm }) => {
  const { THREE, scene, play } = ctx, net = ctx.world.net, harbor = net.named.harbor, models = makeModels(ctx, water.bed), group = new THREE.Group(); group.name = 'bay'; group.visible = false; scene.add(group);
  const M = new THREE.Matrix4(), P = new THREE.Vector3(), Q = new THREE.Quaternion(), E = new THREE.Euler(0, 0, 0, 'YXZ'), S = new THREE.Vector3(1, 1, 1), ZERO = new THREE.Matrix4().makeScale(0, 0, 0), C = new THREE.Color();
  const local = (u, v) => [harbor.x + u * harbor.c + v * harbor.s2, harbor.z - u * harbor.s2 + v * harbor.c], out = harbor.rot + Math.PI; // the harbor's own directions, turned into the world's; out: away from land
  // ---- what the harbor already has standing in the water ----
  const box = (u, v, hx, hz, top) => { const [x, z] = local(u, v); return { x, z, hx, hz, rot: harbor.rot, top, far: (hx + hz) * 1.45 + 6 }; }, boxes = [], rounds = [];
  for (const [a, b, c, d, over] of net.decks) if (over) { boxes.push(box((a + b) / 2, (c + d) / 2, (b - a) / 2, (d - c) / 2, 3.2)); const L = d - c > b - a; for (let i = 0, n = Math.round((L ? d - c : b - a) / 7); i <= n; i++) for (const e of [0, 1]) { const [x, z] = local(L ? (e ? b : a) : a + (b - a) * i / n, L ? c + (d - c) * i / n : e ? d : c); if (net.wet(x, z) > .3) water.ring(x, z, .62); } }
  for (const [u, v, hx, hz] of [[20, -33, 2.4, 7.4], [-15, -33, 1.4, 5], [6, -28, 1.4, 5], [-31, -28, 1.3, 3.4], [-31, -42, 1.3, 3.4], [1.5, -47, 1.3, 3.4], [-45.5, -37, 1.4, 5], [26, -83, 3.6, 1.3], [-17, -22, .9, 2], [30, -24, 2, .9]]) boxes.push(box(u, v, hx, hz, 2.2));
  { const [x, z] = local(-26, -77); rounds.push({ x, z, r: 1 }); water.ring(x, z, 1.1); }
  for (const [ix, iz, a, b, t] of [ISLES.light, ISLES.north]) for (let i = 0; i < 16; i++) { const q = i / 16 * TAU, u = Math.cos(q) * a * .92, v = Math.sin(q) * b * .92; water.ring(ix + u * Math.cos(t) + v * Math.sin(t), iz - u * Math.sin(t) + v * Math.cos(t), 2 + (i % 3) * .6); }
  // docks: where the car stops, where the boat comes and goes, and where it waits: to one side, clear of a car that goes off the end
  const docks = [[41.7, -73.5, -85.5], [-7, -55.5, -67], [-39, -45.5, -57]].map(([u, v, w]) => { const [x, z] = local(u, v), [bx, bz] = local(u, w), [mx, mz] = local(u + (u < -20 ? -8.5 : 8.5), w + 5); return { x, z, bx, bz, mx, mz, out, home: harbor.rot }; });

  // ---- things that never move ----
  group.add(models.islands());
  const ramps = RAMPS.map(([x, z, heading]) => { const r = { x, z, heading, len: 11, hw: 3.8, h: 2.9, base: WATER + .05 }; r.box = { x: x + Math.sin(heading) * 5.5, z: z + Math.cos(heading) * 5.5, hx: 3.8, hz: 5.5, rot: heading }; for (const s of [-1, 1]) for (const l of [2.4, 6, 9.8]) water.ring(x + Math.sin(heading) * l + Math.cos(heading) * s * 4.3, z + Math.cos(heading) * l - Math.sin(heading) * s * 4.3, .9); return r; }); group.add(models.rampMesh(ramps));
  const [lx, lz] = ISLES.light, lampY = water.bed(lx, lz) + 19.7, lampMat = new THREE.MeshBasicMaterial({ color: '#fff3b0', transparent: true, opacity: .16, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false, toneMapped: false });
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(.5, 6, 70, 10, 1, true).rotateX(-Math.PI / 2).translate(0, 0, 35), lampMat); lamp.position.set(lx, lampY, lz); lamp.renderOrder = 5; group.add(lamp);

  // ---- buoys: the slalom's gates, red on the left and yellow on the right, and a few that mark the way out ----
  const pts = []; { const cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t), n = COURSE.length; for (let i = 0; i < n - 1; i++) for (let k = 0; k < 24; k++) { const t = k / 24, q = j => COURSE[Math.max(0, Math.min(n - 1, j))]; pts.push([cr(q(i - 1)[0], q(i)[0], q(i + 1)[0], q(i + 2)[0], t), cr(q(i - 1)[1], q(i)[1], q(i + 1)[1], q(i + 2)[1], t)]); } pts.push(COURSE[n - 1]); }
  const gates = []; { let run = 0, next = 0; for (let i = 1; i < pts.length; i++) { const [ax, az] = pts[i - 1], [bx, bz] = pts[i], d = Math.hypot(bx - ax, bz - az); while (next <= run + d + 1e-6) { const t = (next - run) / d, tx = (bx - ax) / d, tz = (bz - az) / d, side = gates.length === 0 ? 0 : gates.length % 2 ? 12 : -12, x = ax + (bx - ax) * t + tz * side, z = az + (bz - az) * t - tx * side; gates.push({ x, z, tx, tz }); next += 66; } run += d; } }
  for (let i = 0; i < gates.length; i++) { const a = gates[Math.max(0, i - 1)], b = gates[Math.min(gates.length - 1, i + 1)], g = gates[i], l = Math.hypot(b.x - a.x, b.z - a.z); g.nx = (b.x - a.x) / l; g.nz = (b.z - a.z) / l; g.heading = Math.atan2(g.nx, g.nz); } // each gate faces the way the boat comes through it
  const buoys = [], putBuoy = (x, z, color) => { const b = { x, z, hx: x, hz: z, r: .55, soft: true, color, wob: 0, wx: 0, wz: 0, on: true, last: 0, phase: x * .31 + z * .17 }; b.hit = (speed, nx, nz) => { b.wob = Math.min(1, .35 + speed / 26); b.wx = nx; b.wz = nz; b.x = b.hx + nx * Math.min(3.4, 1 + speed * .09); b.z = b.hz + nz * Math.min(3.4, 1 + speed * .09); if (sea.time - b.last > .5) { b.last = sea.time; sea.onBuoy?.(b, speed); } }; buoys.push(b); rounds.push(b); return b; };
  for (const g of gates) for (const s of [1, -1]) putBuoy(g.x + g.nz * s * GAP, g.z - g.nx * s * GAP, s > 0 ? '#e0202a' : '#ffd21a'); // s = 1 is the driver's left
  for (const [u, v] of [[52, -92], [32, -98], [52, -128], [32, -134], [4, -92], [-18, -92]]) { const [x, z] = local(u, v); putBuoy(x, z, u > 40 || u < -10 ? '#22a35a' : '#ffffff'); }
  const buoyMesh = new THREE.InstancedMesh(models.buoy(), models.paint, buoys.length); buoys.forEach((b, i) => { buoyMesh.setColorAt(i, C.set(b.color)); buoyMesh.setMatrixAt(i, M.makeTranslation(b.x, WATER, b.z)); }); buoyMesh.frustumCulled = false; group.add(buoyMesh);

  // ---- crates to smash (each once, kept in the save) and the bits they break into ----
  const mine = play.save.boats, crates = CRATES.map(([x, z], i) => { const c = { x, z, r: 1, i, soft: true, free: true, on: !mine.crates.includes(i) }; c.hit = speed => { if (speed > 4 && c.on) sea.onCrate?.(c, speed); }; rounds.push(c); return c; });
  const crateMesh = new THREE.InstancedMesh(models.crate(), models.paint, crates.length); crateMesh.frustumCulled = false; crateMesh.castShadow = false; group.add(crateMesh);
  const CH = 26, chips = Array.from({ length: CH }, () => ({ t: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, a: 0, b: 0 })), chipMesh = new THREE.InstancedMesh(models.chip(), models.paint, CH); chipMesh.frustumCulled = false; chipMesh.count = 0; group.add(chipMesh); let nextChip = 0;
  const burst = (x, z, vx, vz) => { for (let i = 0; i < (calm() ? 6 : 13); i++) { const p = chips[nextChip = (nextChip + 1) % CH], a = Math.random() * TAU, v = 2 + Math.random() * 5; Object.assign(p, { t: 2.2 + Math.random(), x, y: WATER + .8, z, vx: Math.cos(a) * v + vx * .35, vy: 4 + Math.random() * 5, vz: Math.sin(a) * v + vz * .35, a: Math.random() * 6, b: 3 + Math.random() * 8 }); } };

  // ---- coins: trails, a ring round the lighthouse, and arcs over the ramps ----
  const coins = [], putCoin = (x, z, lift = 0) => coins.push({ x, z, lift, on: true, back: 0, y: WATER + 1.1, phase: coins.length * .6 });
  for (const [x, z, h, n] of LINES) for (let i = 0; i < n; i++) putCoin(x + Math.sin(h) * i * 8 + Math.cos(h) * Math.sin(i * .8) * 4, z + Math.cos(h) * i * 8 - Math.sin(h) * Math.sin(i * .8) * 4);
  for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; putCoin(lx + Math.cos(a) * 44, lz + Math.sin(a) * 44); } for (const r of ramps) for (const [d, l] of [[15, 3.7], [20, 4.5], [25, 4.6], [30, 3.9]]) putCoin(r.x + Math.sin(r.heading) * d, r.z + Math.cos(r.heading) * d, l);
  const cp = coinParts(ctx), coinMesh = new THREE.InstancedMesh(cp.geometry.scale(1.5, 1.5, 1.5), cp.material, coins.length); coinMesh.frustumCulled = false; group.add(coinMesh);

  // ---- other boats, going round and round ----
  const kinds = { sail: c => models.sailboat(c), trawl: c => models.trawler(c) }, fleet = BOATS.map(([kind, color, cx, cz, rx, rz, speed, at]) => { const mesh = new THREE.Mesh(kinds[kind](color), models.both); mesh.rotation.order = 'YXZ'; mesh.castShadow = true; mesh.userData.shadowNear = 45; group.add(mesh); const long = kind === 'sail' ? 3.2 : 4.6, hull = [-1, 0, 1].map(k => { const r = { x: cx, z: cz, r: kind === 'sail' ? 1.5 : 2.3, k: k * long, top: 3 }; rounds.push(r); return r; }); return { mesh, cx, cz, rx, rz, speed, a: at, long, hull, foam: 0 }; });
  // ---- gulls: a few flocks turning over the harbor, the light, and the wreck ----
  const flocks = [[harbor.x + 58, harbor.z - 10, 16], [lx, lz, 24], [ISLES.wreck[0], ISLES.wreck[1], 15]], birds = Array.from({ length: 15 }, (_, i) => ({ f: flocks[i % 3], r: 12 + (i * 7.3) % 26, h: (i * 3.7) % 9, v: .22 + (i * .037) % .16, a: i * 2.4, w: 5 + i % 4 })), birdMesh = new THREE.InstancedMesh(models.gull(), models.both, birds.length); birdMesh.frustumCulled = false; group.add(birdMesh);
  // ---- a fish that jumps now and then, and a whale far out ----
  const fish = new THREE.Mesh(models.fish(), models.both); fish.visible = false; fish.rotation.order = 'YXZ'; group.add(fish); const leap = { t: -1, wait: 6, x: 0, z: 0, a: 0, v: 0 };
  const whale = new THREE.Mesh(models.whale(), models.paint), fluke = new THREE.Mesh(models.fluke(), models.both); whale.visible = fluke.visible = false; whale.rotation.order = fluke.rotation.order = 'YXZ'; group.add(whale, fluke); const deep = { t: -8, x: 0, z: 0, a: 0, blew: false };

  // ---- places to start something: a wide ring on the water under a board ----
  const starts = [['slalom', 1650, 66, '#ffd60a', 'Buoy slalom'], ['trivia', 1650, 170, '#ff8a1f', 'Trivia run']].map(([id, x, z, color, text]) => { const b = ctx.missions.fx.beacon(x, z, 7, color, text); b.obj.position.y = WATER + .35; b.board.scale.set(11, 5.5, 1); b.board.position.y = 9; group.add(b.obj); return { id, x, z, b }; });
  const arrow = new THREE.Mesh(models.arrow(), new THREE.MeshLambertMaterial({ vertexColors: true, emissive: '#ffd60a', emissiveIntensity: .25 })); arrow.visible = false; group.add(arrow);
  const floats = new THREE.InstancedMesh(new THREE.CylinderGeometry(.8, .8, 1.7, 10).rotateX(Math.PI / 2), new THREE.MeshLambertMaterial({ color: '#ff7a1a' }), 5); floats.frustumCulled = false; floats.visible = false; group.add(floats); // what the answer arches float on

  const sea = { group, rounds, ramps, boxes, docks, gates, buoys, crates, starts, coins, arrow, floats, burst, models, harbor, time: 0, near: false, onBuoy: null, onCrate: null, onCoin: null, out };
  const bob = (o, y, x, z, yaw, k) => { E.set((water.height(x, z + 1.2) - water.height(x, z - 1.2)) * -k, yaw, (water.height(x + 1.2, z) - water.height(x - 1.2, z)) * k); o.position.set(x, y, z); o.rotation.copy(E); };
  let slow = 0;
  sea.update = (dt, me, riding) => {
    const near = sea.near = riding || (me.x > 1150 && Math.abs(me.z) < 1100); if (group.visible !== near) group.visible = near; if (!near) return; const t = sea.time += dt, still = calm();
    for (let i = 0; i < buoys.length; i++) { const b = buoys[i]; if (Math.abs(b.x - me.x) + Math.abs(b.z - me.z) > 240 && (i + (slow | 0)) % 8) continue; const y = water.height(b.x, b.z); if (b.wob > 0) { b.wob = Math.max(0, b.wob - dt * .55); const k = 1 - Math.exp(-1.1 * dt); b.x += (b.hx - b.x) * k; b.z += (b.hz - b.z) * k; } const lean = Math.sin(t * 9) * b.wob * .9, idle = still ? 0 : .09; E.set(b.wz * lean + Math.sin(t * 1.4 + b.phase) * idle, 0, -b.wx * lean + Math.cos(t * 1.2 + b.phase) * idle); buoyMesh.setMatrixAt(i, M.compose(P.set(b.x, y, b.z), Q.setFromEuler(E), S)); } buoyMesh.instanceMatrix.needsUpdate = true; slow += 1;
    for (let i = 0; i < crates.length; i++) { const c = crates[i]; if (!c.on) { crateMesh.setMatrixAt(i, ZERO); continue; } E.set(Math.sin(t * 1.1 + i) * .1, i, Math.cos(t * .9 + i) * .1); crateMesh.setMatrixAt(i, M.compose(P.set(c.x, water.height(c.x, c.z) - .1, c.z), Q.setFromEuler(E), S)); } crateMesh.instanceMatrix.needsUpdate = true;
    let n = 0; for (const p of chips) { if (p.t <= 0) continue; p.t -= dt; p.vy -= 13 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.a += p.b * dt; const w = water.height(p.x, p.z); if (p.y < w) { p.y = w; p.vy = 0; p.b *= .9; p.vx *= .94; p.vz *= .94; } E.set(p.a, p.a * .7, 0); const k = Math.min(1, p.t * 2); chipMesh.setMatrixAt(n++, M.compose(P.set(p.x, p.y, p.z), Q.setFromEuler(E), S.setScalar(k))); } S.setScalar(1); if (n || chipMesh.count) { chipMesh.count = n; chipMesh.instanceMatrix.needsUpdate = true; }
    n = 0; for (const c of coins) { if (!c.on) { if ((c.back -= dt) <= 0) c.on = true; continue; } const dx = c.x - me.x, dz = c.z - me.z, d2 = dx * dx + dz * dz; if (d2 > 90000) continue; c.y = c.lift ? WATER + c.lift : water.height(c.x, c.z) + 1.15; if (riding && d2 < 7 && Math.abs(c.y - me.y - .9) < 2.5) { c.on = false; c.back = 80; sea.onCoin?.(c); continue; } E.set(0, t * 2.4 + c.phase, 0); coinMesh.setMatrixAt(n++, M.compose(P.set(c.x, c.y, c.z), Q.setFromEuler(E), S)); } coinMesh.count = n; coinMesh.instanceMatrix.needsUpdate = true;
    for (const b of fleet) { b.a += b.speed / Math.max(b.rx, b.rz) * dt; const x = b.cx + Math.cos(b.a) * b.rx, z = b.cz + Math.sin(b.a) * b.rz, yaw = Math.atan2(-Math.sin(b.a) * b.rx, Math.cos(b.a) * b.rz), s = Math.sin(yaw), c = Math.cos(yaw); bob(b.mesh, water.height(x, z), x, z, 0, .16); b.mesh.rotation.y = yaw; b.mesh.rotation.x += Math.sin(t * .8 + b.cx) * .03; b.mesh.rotation.z += Math.sin(t * .6 + b.cz) * .04; for (const r of b.hull) { r.x = x + s * r.k; r.z = z + c * r.k; } if ((b.foam -= dt) <= 0 && Math.abs(x - me.x) + Math.abs(z - me.z) < 160) { b.foam = 1.1; water.spread(x - s * b.long * 1.3, z - c * b.long * 1.3, 1.3); } }
    for (let i = 0; i < birds.length; i++) { const b = birds[i], a = b.a + t * b.v * (still ? .5 : 1), glide = Math.sin(t * .7 + i) > .1, flap = glide ? .8 : 1 + Math.sin(t * b.w * 2) * 1.5; E.set(0, -a, .35); birdMesh.setMatrixAt(i, M.compose(P.set(b.f[0] + Math.cos(a) * b.r, WATER + b.f[2] + b.h + Math.sin(t * .5 + i) * 1.4, b.f[1] + Math.sin(a) * b.r), Q.setFromEuler(E), S.set(1.35, 1.35 * flap, 1.35))); } S.setScalar(1); birdMesh.instanceMatrix.needsUpdate = true;
    if (!still) lamp.rotation.y = t * .55; lamp.visible = Math.abs(lx - me.x) + Math.abs(lz - me.z) < 700;
    if (riding) { // the fish
      if (leap.t < 0) { if ((leap.wait -= dt) <= 0) { leap.wait = 7 + Math.random() * 9; const a = me.heading + (Math.random() - .5) * 1.1, d = 24 + Math.random() * 26 + Math.abs(me.speed) * 1.1, x = me.x + Math.sin(a) * d, z = me.z + Math.cos(a) * d; if (water.depth(x, z) > .97) { leap.x = x; leap.z = z; leap.a = Math.random() * TAU; leap.t = 0; leap.v = 6.5 + Math.random() * 2; water.splash(x, z, .5); } } }
      else { leap.t += dt; const y = leap.v * leap.t - 6 * leap.t * leap.t, x = leap.x + Math.sin(leap.a) * leap.t * 5, z = leap.z + Math.cos(leap.a) * leap.t * 5; fish.visible = y > -.4; fish.position.set(x, WATER + y - .2, z); fish.rotation.set(-Math.atan2(leap.v - 12 * leap.t, 5), leap.a, 0); if (y < -.4) { leap.t = -1; fish.visible = false; water.splash(x, z, .7); } }
      // the whale comes up a long way off, breathes out, and shows its tail
      deep.t += dt; if (deep.t >= 0 && !whale.visible && deep.t < 1) { const a = 1.57 + (Math.random() - .5) * 1.8, d = 130 + Math.random() * 70, x = Math.max(2260, me.x + Math.sin(a) * d), z = me.z + Math.cos(a) * d; if (water.depth(x, z) > .97 && Math.hypot(x - me.x, z - me.z) > 90) { Object.assign(deep, { x, z, a: Math.random() * TAU, blew: false }); whale.visible = true; } else deep.t = -3; }
      if (whale.visible) { const k = deep.t / 9, up = Math.sin(Math.min(1, k) * Math.PI), x = deep.x + Math.sin(deep.a) * deep.t * 2.2, z = deep.z + Math.cos(deep.a) * deep.t * 2.2; whale.position.set(x, WATER - 3 + up * 3, z); whale.rotation.set(.1 - k * .3, deep.a, 0); if (k > .3 && k < .5 && Math.random() < dt * 40) { deep.blew = true; const R = water.R; for (let i = 0; i < 3; i++) water.drop(x + Math.sin(deep.a) * 3.4, WATER + 2, z + Math.cos(deep.a) * 3.4, R() * 2.6, 9 + Math.random() * 4, R() * 2.6, .55, 1.3, 1.5); }
        fluke.visible = k > .75; fluke.position.set(x - Math.sin(deep.a) * 6, WATER - 2.4 + Math.sin(Math.max(0, (k - .75) / .35) * Math.PI) * 3.4, z - Math.cos(deep.a) * 6); fluke.rotation.set(0, deep.a, 0); if (k > 1.1) { whale.visible = fluke.visible = false; water.splash(x, z, 2.6); deep.t = -22 - Math.random() * 20; } } }

  };
  return sea;
};
