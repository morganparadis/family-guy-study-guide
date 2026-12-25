// Other cars. They keep right along the lanes in traffic-graph.js, stop and take turns at corners, brake for
// whatever is ahead, pull round things that block them, honk, and get shoved when hit and then find their way back.
// buildTraffic(ctx) returns { group, cars, parked, graph, models, update, ... }:
//   cars       the moving cars: { x, z, heading, speed, kind, box, mode }
//   parked     cars at the curb (same shape); they move only when hit
//   obstacles  other systems list circles here ({ x, z, r, vx, vz }) for traffic to brake for; cops.js does
//   shove(car, vx, vz, spin)   knock a car loose with this velocity
//   sight(ax, az, bx, bz)      true when no building stands between two spots
//   unseen(x, z)               true when the player cannot see that spot
//   motion                     the player's real travel: { v (m/s), dx, dz, lead (how far ahead things should appear) }
//   audio()                    the sound context, or null while sound is off
// Cars come and go only where the player cannot see. ctx.trivia.zones ({ x, z, r }) are kept clear.
// For missions:
//   clearAt(x, z, r)   take the moving cars out of a circle at once, for something about to be placed there
//   setDensity(0..1)   how busy the streets are (1 is normal). Cars are thinned or brought back only out of sight. `density` reads it back.
//   keepClear(zone)    keep traffic out of a circle { x, z, r } for now: moving cars stop short of it or go another way, parked cars
//                      in it are hidden. Returns a function that lets go of it; keepClear(zone, false) does the same.
//   keepClear(list)    replace all such circles at once; keepClear(null) or keepClear([]) lets go of them all.
//   cops.enabled = false (in cops.js) sends the patrol cars away and stops the wanted meter until it is set true again.
import { makeGraph } from './traffic-graph.js';
import { buildTrafficModels } from './traffic-models.js';
import { circleBox } from './car-physics.js';

const DRIVE = 0, FREE = 1, RECOVER = 2, PARKED = 3, STRANDED = 4;
const KINDS = ['sedan', 'compact', 'wagon', 'pickup', 'van', 'coupe'], WEIGHT = [5, 5, 3, 3, 2, 2];
const MOVING = 30, PARKED_PER_KM = 4.8, NEAR = 62, FAR = 340, KEEP = 265;
const TAU = Math.PI * 2, wrap = a => { a %= TAU; return a > Math.PI ? a - TAU : a < -Math.PI ? a + TAU : a; }, clamp = (v, a, b) => v < a ? a : v > b ? b : v;

export const buildTraffic = ctx => {
  const { THREE, scene, solids } = ctx, world = ctx.world, net = world.net, play = ctx.play;
  const graph = makeGraph(ctx), models = buildTrafficModels(ctx), group = new THREE.Group(); group.name = 'traffic'; scene.add(group);
  const rnd = ctx.random(9311), heightAt = world.heightAt, lanes = graph.lanes.filter(e => !e.closed);
  const calm = () => !!ctx.look?.reducedMotion;
  let time = 0, frame = 0, target = MOVING, manageT = 0, honkT = 0, ac = null;
  // how the player is really moving (from where the car goes, not where it points): speed v, direction (dx, dz), and how far ahead things must appear
  const motion = { v: 0, dx: 0, dz: 1, x: NaN, z: NaN, lead: 90 };
  const track = (ps, dt) => { const m = motion, mx = ps.x - m.x, mz = ps.z - m.z, d = Math.hypot(mx, mz), v = d / dt; m.x = ps.x; m.z = ps.z;
    if (!(v < 75)) return; // the first frame, or a reset moved the car
    m.v += (v - m.v) * Math.min(1, dt * 6); if (v > 1.5) { const k = Math.min(1, dt * 8), ax = m.dx + (mx / d - m.dx) * k, az = m.dz + (mz / d - m.dz) * k, l = Math.hypot(ax, az) || 1; m.dx = ax / l; m.dz = az / l; } else if (m.v < 1) { m.dx = Math.sin(ps.heading); m.dz = Math.cos(ps.heading); }
    m.lead = Math.max(90, 40 + m.v * 5); };
  const aheadOf = (x, z) => (x - motion.x) * motion.dx + (z - motion.z) * motion.dz; // meters ahead of the player along their travel
  const stats = { spawned: 0, removed: 0, shoved: 0, stranded: 0, honks: 0, passes: 0, gone: [0, 0, 0, 0, 0, 0] };

  // ---- the cars ----
  const pick = () => { let r = rnd() * 20; for (let i = 0; i < KINDS.length; i++) if ((r -= WEIGHT[i]) < 0) return i; return 0; };
  const P = { x: 0, z: 0, dx: 0, dz: 1, i: 1, e: null }, Q = { x: 0, z: 0, dx: 0, dz: 1, i: 1, e: null };
  const mk = id => { const c = { id, on: false, parked: false, kind: 'sedan', k: 0, paint: 0, x: 0, y: 0, z: 0, heading: 0, speed: 0, pitch: 0, roll: 0, dive: 0, hx: .9, hz: 2.2, mode: DRIVE,
    edge: null, t: 0, i: 1, turn: null, node: null, nodeTurn: null, prev: null, prevTurn: null, noRoom: false, why: 0, lat: 0, latGoal: 0, latV: 0, vx: 0, vz: 0, spin: 0, rest: 0, waited: 0, still: 0, blocked: 0, honked: 0, brake: 0, signal: 0, temper: 1, tries: 0, rev: 0, wait: 0, think: 0, passT: 0, loose: 0, inS: false, sx: 0, sz: 0, sr: 0, moved: false, hidden: false, home: null, dentX: 0, dentZ: 1, dent: 0, lost: 0, hop: 0, hopV: 0, tip: 0, // dents and the bounce of a hit: feel.js
   
    box: { x: 0, z: 0, hx: .9, hz: 2.2, rot: 0, h: 1.05, car: true, onHit: null } };
    c.box.onHit = (speed, vx, vz) => struck(c, vx, vz); c.box.owner = c; return c; };
  const pool = Array.from({ length: MOVING + 6 }, (_, i) => mk(i)), cars = [], parked = [];
  const dress = (c, k) => { const d = models.kinds[KINDS[k]]; c.k = k; c.kind = KINDS[k]; c.hx = d.hx; c.hz = d.hz; c.box.hx = d.hx; c.box.hz = d.hz; c.paint = Math.floor(rnd() * models.paints.length); };
  // height and lean from the ground under the car
  const settle = c => { const s = Math.sin(c.heading), k = Math.cos(c.heading), f = heightAt(c.x + s * 1.3, c.z + k * 1.3), b = heightAt(c.x - s * 1.3, c.z - k * 1.3), l = heightAt(c.x + k * .7, c.z - s * .7), r = heightAt(c.x - k * .7, c.z + s * .7);
    c.y = (f + b + l + r) / 4; c.pitch = Math.atan2(f - b, 2.6); c.roll = Math.atan2(l - r, 1.4); };

  // ---- what the player can see ----
  const cam = { x: 0, z: 0, fx: 0, fz: 1, tan: 1 }, v3 = new THREE.Vector3();
  const look = () => { const c = ctx.car?.camera; if (!c) return; c.getWorldDirection(v3); const l = Math.hypot(v3.x, v3.z) || 1; cam.x = c.position.x; cam.z = c.position.z; cam.fx = v3.x / l; cam.fz = v3.z / l; cam.tan = Math.tan(c.fov * Math.PI / 360) * (c.aspect || 1.6) * 1.2; };
  const segBox = (ax, az, bx, bz, b) => { const c = Math.cos(b.rot || 0), s = Math.sin(b.rot || 0), x0 = (ax - b.x) * c - (az - b.z) * s, z0 = (ax - b.x) * s + (az - b.z) * c, x1 = (bx - b.x) * c - (bz - b.z) * s, z1 = (bx - b.x) * s + (bz - b.z) * c;
    let t0 = 0, t1 = 1, d = x1 - x0; if (Math.abs(d) < 1e-9) { if (Math.abs(x0) > b.hx) return false; } else { let u = (-b.hx - x0) / d, v = (b.hx - x0) / d; if (u > v) { const w = u; u = v; v = w; } if (u > t0) t0 = u; if (v < t1) t1 = v; if (t0 > t1) return false; }
    d = z1 - z0; if (Math.abs(d) < 1e-9) { if (Math.abs(z0) > b.hz) return false; } else { let u = (-b.hz - z0) / d, v = (b.hz - z0) / d; if (u > v) { const w = u; u = v; v = w; } if (u > t0) t0 = u; if (v < t1) t1 = v; if (t0 > t1) return false; }
    return true; };
  const sight = (ax, az, bx, bz) => { const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(L / 30));
    for (let k = 0; k < n; k++) { const m = (k + .5) / n; for (const b of solids.near(ax + (bx - ax) * m, az + (bz - az) * m, 16)) if (b.h >= 3.4 && Math.min(b.hx, b.hz) >= 1.5 && segBox(ax, az, bx, bz, b)) return false; }
    return true; };
  const inView = (x, z, pad) => { const dx = x - cam.x, dz = z - cam.z, f = dx * cam.fx + dz * cam.fz; return f > -4 && Math.abs(dx * cam.fz - dz * cam.fx) < f * cam.tan + pad; };
  let showD = 300;
  const unseen = (x, z) => { const d = Math.hypot(x - cam.x, z - cam.z); if (d > showD + 6) return true; /* past where cars are drawn at all */ if (!inView(x, z, 8)) return d > 70; return d > 110 && !sight(cam.x, cam.z, x, z); };

  // ---- things in the way: the player, patrol cars, and any car that is off its lane ----
  const OB = 256, obX = new Float32Array(OB), obZ = new Float32Array(OB), obR = new Float32Array(OB), obVx = new Float32Array(OB), obVz = new Float32Array(OB), obRef = new Array(OB).fill(null); let nOb = 0;
  const obstacles = []; // filled by other systems
  const addOb = (x, z, r, vx, vz, ref) => { if (nOb >= OB) return; obX[nOb] = x; obZ[nOb] = z; obR[nOb] = r; obVx[nOb] = vx; obVz[nOb] = vz; obRef[nOb++] = ref; };
  const addCar = c => { let o; const s = Math.sin(c.heading), k = Math.cos(c.heading), vx = c.mode === FREE ? c.vx : s * c.speed, vz = c.mode === FREE ? c.vz : k * c.speed; o = c.hz * .62; addOb(c.x + s * o, c.z + k * o, c.hx + .2, vx, vz, c); addOb(c.x, c.z, c.hx + .2, vx, vz, c); addOb(c.x - s * o, c.z - k * o, c.hx + .2, vx, vz, c); };
  const PLAYER = { player: true };
  const keep = [], zoneList = []; let keepVer = 0;
  let zones = null, zoneStamp = 0, zoneKey = 0; // lanes that run through a zone are stamped, and nobody turns into them
  const inZone = (x, z, pad) => { if (zones) for (let i = 0; i < zones.length; i++) { const q = zones[i], r = (q.r || 6) + pad; if ((x - q.x) * (x - q.x) + (z - q.z) * (z - q.z) < r * r) return true; } return false; };

  // ---- following the lane ----
  const open = e => !e.closed && e.zoned !== zoneStamp;
  const pickTurn = c => { const list = c.edge.next; let total = 0; for (const t of list) if (open(t.into)) total += t.turn ? 1.5 : 3;
    if (!total) return list[0] || null; let r = rnd() * total; for (const t of list) if (open(t.into) && (r -= t.turn ? 1.5 : 3) < 0) return t; return list[0]; };
  // the spot s meters ahead along the car's planned path, shifted `lat` to the right: fills Q, returns false past the plan
  const ahead = (c, s, lat) => { let e = c.edge, t = c.t + s;
    if (t > e.len) { t -= e.len; e = e.kind === 'lane' ? c.turn : e.into; if (!e) return false; if (t > e.len) { t -= e.len; e = e.into; if (!e || t > e.len) return false; } }
    if (t < 0) t = 0; graph.at(e, t, Q); Q.x -= Q.dz * lat; Q.z += Q.dx * lat; return true; };
  const hit = { gap: 0, v: 0, ref: null, lat: 0, zone: false }; let leading = false;
  // the first thing in the car's way within `reach` meters, with the path bending toward a sideways goal. Fills `hit`.
  const probe = (c, reach, from, lat, goal) => {
    hit.ref = null; hit.zone = false; let any = false; const R2 = (reach + 8) * (reach + 8);
    for (let j = 0; j < nOb; j++) if (obRef[j] !== c && (obX[j] - c.x) * (obX[j] - c.x) + (obZ[j] - c.z) * (obZ[j] - c.z) < R2) { any = true; break; }
    const zone = zones && zones.length && !leading && !inZone(c.x, c.z, 2); if (!any && !zone) return false;
    for (let s = from; s <= reach; s += 2) {
      const l = lat + (goal - lat) * clamp(s / 3.5, 0, 1); if (!ahead(c, s, l)) break;
      for (let j = 0; j < nOb; j++) { if (obRef[j] === c) continue; const dx = obX[j] - Q.x, dz = obZ[j] - Q.z, rr = c.hx + obR[j] + .3;
        if (dx * dx + dz * dz < rr * rr) { hit.gap = s - c.hz - 1; hit.v = Math.max(0, obVx[j] * Q.dx + obVz[j] * Q.dz); hit.ref = obRef[j]; hit.lat = l - dx * Q.dz + dz * Q.dx; return true; } }
      if (zone && inZone(Q.x, Q.z, 1.5)) { hit.gap = s - c.hz - 1; hit.v = 0; hit.ref = zones; hit.zone = true; return true; }
    }
    return false; };
  // can the car swing `shift` meters sideways and get past? Road under it, nothing in the way, nobody coming.
  const canPass = (c, shift) => {
    for (let s = 2; s <= 20; s += 2.5) { const l = c.lat + (shift - c.lat) * clamp(s / 3.5, 0, 1); if (!ahead(c, s, l)) break;
      if (net.dist(Q.x, Q.z) > -(c.hx + .25)) return false;
      for (let j = 0; j < nOb; j++) { if (obRef[j] === c) continue; const dx = obX[j] - Q.x, dz = obZ[j] - Q.z, rr = c.hx + obR[j] + .35; if (dx * dx + dz * dz < rr * rr) return false; }
      for (const o of cars) if (o !== c && o.mode === DRIVE && (o.x - Q.x) * (o.x - Q.x) + (o.z - Q.z) * (o.z - Q.z) < 7.5) return false; }
    if (shift < 0 && c.edge.twin) { const far = c.edge.len - c.t; for (const o of c.edge.twin.cars) if (o.t > far - 50 && o.t < far + 6) return false; }
    return true; };
  const leave = (c, N) => { const l = N.inside, i = l.indexOf(c); if (i >= 0) { l[i] = l[l.length - 1]; l.pop(); } };
  const release = c => { if (c.node) { leave(c, c.node); c.node = null; } if (c.prev) { leave(c, c.prev); c.prev = null; } };
  // Several cars may be in a corner at once as long as their turns do not cross.
  const mayEnter = (c, N, turn) => {
    if (c.node === N) return true; const n = N.turns.length, row = turn.k * n, l = N.inside;
    for (let i = l.length - 1; i >= 0; i--) { const o = l[i]; if (!(o.on && o.mode === DRIVE && (o.node === N || o.prev === N))) { l[i] = l[l.length - 1]; l.pop(); continue; }
      if (o.node === N ? N.clash[row + o.nodeTurn.k] && (o.edge !== o.nodeTurn || o.t - o.hz < N.until[o.nodeTurn.k * n + turn.k]) : o.prevTurn.into === turn.into || o.t - o.hz < o.edge.clear) return false; } // a car already past where the turns cross is no longer in the way
    c.noRoom = false; const need = (turn.into.clear || 0) + c.hz * 2 + 1.5; for (const o of turn.into.cars) if (o.t - o.hz < need) { c.noRoom = true; return false; }   // no room past the corner yet
    if (turn.stop) { if (c.waited < .25) return false; for (const o of N.line) if (o !== c && !o.noRoom && o.waited > c.waited + .05 && o.turn && N.clash[row + o.turn.k]) return false; } // stop, then first come first served
    else for (const o of N.line) if (o !== c && !o.noRoom && o.waited > 2.5 && o.turn && N.clash[row + o.turn.k]) return false;                 // the main street lets someone out now and then
    l.push(c); c.node = N; c.nodeTurn = turn; return true; };
  const safe = (gap, v) => gap <= 0 ? 0 : Math.sqrt(v * v + 2 * 3.2 * gap);

  const drive = (c, dt, ps) => {
    let e = c.edge; if (e.kind === 'lane') { if (!e.to.clash) graph.prep(e.to); if (!e.from.clash) graph.prep(e.from); } // corners are worked out the first time a car needs them
    const dEnd = e.len - c.t; let vt = e.lim[c.i < e.lim.length ? c.i : e.lim.length - 1] * c.temper, hard = false;
    // the car ahead in this lane, or just past the corner
    let lead = null, gap = 1e9;
    for (const o of e.cars) if (o !== c && (o.t > c.t || (o.t === c.t && o.id > c.id)) && o.t - c.t < gap) { gap = o.t - c.t; lead = o; }
    const first = !lead; // nobody between this car and the corner
    if (lead) gap -= lead.hz + c.hz; else { const n = e.kind === 'lane' ? (c.node === e.to && c.turn ? c.turn.into : null) : e.into, more = e.kind === 'lane' && c.turn ? c.turn.len : 0;
      if (n) for (const o of n.cars) { const g = dEnd + more + o.t - o.hz - c.hz; if (g < gap) { gap = g; lead = o; } } }
    c.why = 0; if (lead) { const v = safe(gap - 2.4, lead.speed); if (v < vt) { vt = v; c.why = 1; } if (gap < 1.2) hard = true; }
    // corners
    if (e.kind === 'lane') {
      if (!c.turn) c.turn = pickTurn(c);
      const turn = c.turn, N = e.to; c.signal = turn && dEnd < 32 ? turn.turn : 0;
      if (turn && dEnd < c.speed * c.speed / 6 + 7) {
        const line = c.hz + e.hold; if (c.speed < .3 && dEnd < line + 3) c.waited += dt;
        let go = first && mayEnter(c, N, turn);
        if (!go && first && c.waited > 2.5 && (c.think -= dt) <= 0) { c.think = .4; for (const t of e.next) if (t !== turn && open(t.into) && mayEnter(c, N, t)) { c.turn = t; c.signal = t.turn; go = true; break; } } // waited long enough: any way that is free will do
        if (go) vt = Math.min(vt, Math.sqrt(c.turn.lim[0] * c.turn.lim[0] + 4.8 * dEnd) * c.temper);
        else { const v = safe(dEnd - line, 0); if (v < vt) { vt = v; c.why = 2; } }
      } else if (!turn) vt = Math.min(vt, safe(dEnd - c.hz - 1, 0));
    } else c.signal = e.turn;
    // anything else in the way
    const reach = clamp(c.speed * c.speed / 6 + 9, 10, 44); let thing = null, gone = false;
    // a car just ahead of the player and going the same way drives on through a trivia zone rather than stopping in the player's road
    leading = false; if (zones && zones.length) { const s = Math.sin(c.heading), k = Math.cos(c.heading), f = (c.x - ps.x) * s + (c.z - ps.z) * k; leading = f > 0 && f < 110 && Math.abs((c.x - ps.x) * k - (c.z - ps.z) * s) < 9 && s * Math.sin(ps.heading) + k * Math.cos(ps.heading) > .5; if (leading) vt *= 1.25; }
    if (probe(c, reach, c.hz * .5, c.lat, c.latGoal)) {
      thing = hit.ref; const still = hit.v < .5, v = safe(hit.gap - (still ? 1.2 : .8), hit.v); if (v < vt) { vt = v; c.why = 3; if (hit.gap < c.speed * .9 + 1) hard = true; }
      if (still && c.speed < .4 && vt < .4) {
        c.blocked += dt;
        if (thing === PLAYER && c.blocked > 1.3 && time - c.honked > 4.5 && time - honkT > 1.6) { c.honked = honkT = time; honk(c); }
        if (!hit.zone && c.blocked > 2.4 && (c.think -= dt) <= 0) { // try to pull round it: away from its side first
          c.think = .5; const need = c.hx + 1.25 + .55, a = hit.lat - need, b = hit.lat + need, first = hit.lat >= c.lat ? a : b, second = first === a ? b : a;
          for (const s of [first, second]) if (Math.abs(s) < 6 && canPass(c, s)) { c.latGoal = s; c.passT = 0; c.blocked = 0; stats.passes++; break; } }
      }
    } else { c.blocked = Math.max(0, c.blocked - dt * 2); gone = true; }
    if (c.latGoal !== 0) { // out of lane: go gently, and come back once the lane is clear
      vt = Math.min(vt, 4.5); c.passT += dt;
      if ((c.think -= dt) <= 0) { c.think = .3; const g = c.latGoal; if (c.passT > 1 && !probe(c, 9, -c.hz - 2.5, 0, 0)) c.latGoal = 0; else if (c.passT > 14 && gone) c.latGoal = 0; void g; }
    }
    // speed
    const dv = vt - c.speed, a = dv > 0 ? Math.min(dv / dt, 3.1 * (1 - .45 * c.speed / (e.speed + 1))) : Math.max(dv / dt, hard ? -11 : -4.6);
    c.speed = Math.max(0, c.speed + a * dt); c.brake = a < -1.2 || (c.speed < .2 && vt < .2) ? 1 : 0; c.dive += (clamp(a, -9, 3) * .006 - c.dive) * Math.min(1, dt * 6);
    c.still = c.speed < .25 ? c.still + dt : 0;
    // move along the plan
    let t = c.t + c.speed * dt;
    while (t >= e.len) {
      if (e.kind === 'lane') { if (!c.turn || c.node !== e.to) { t = e.len - .001; c.speed = 0; break; } t -= e.len; e = c.turn; c.waited = 0; if (c.prev) { leave(c, c.prev); c.prev = null; } }
      else { t -= e.len; e = e.into; c.turn = null; c.prev = c.node; c.prevTurn = c.nodeTurn; c.node = null; }
      c.edge = e; c.i = 1; if (e.kind === 'lane') c.turn = pickTurn(c);
    }
    c.t = t; if (c.prev && e.kind === 'lane' && t - c.hz > e.clear + .5) { leave(c, c.prev); c.prev = null; }
    graph.at(e, t, P); c.i = P.i; P.e = null;
    const rate = Math.min(2.4, (Math.abs(c.latGoal) > Math.abs(c.lat) ? .85 : .5) * c.speed), dl = clamp(c.latGoal - c.lat, -rate * dt, rate * dt); c.lat += dl;
    c.x = P.x - P.dz * c.lat; c.z = P.z + P.dx * c.lat;
    const want = Math.atan2(P.dx, P.dz) - (c.speed > .3 ? Math.atan2(dl / dt, c.speed) : 0);
    c.heading = wrap(c.heading + wrap(want - c.heading) * (1 - Math.exp(-dt * (c.speed > .3 ? 7 : 0))));
  };

  // ---- knocked loose ----
  const shove = (c, vx, vz, spin = 0) => {
    if (!c.on) return; release(c); const sp = Math.hypot(vx, vz), k = sp > 16 ? 16 / sp : 1;
    c.vx = vx * k; c.vz = vz * k; c.spin = clamp(c.spin * (c.mode === FREE ? 1 : 0) + spin, -3.5, 3.5); c.mode = FREE; c.rest = 0; c.lat = c.latGoal = 0; c.turn = null; c.waited = 0; c.blocked = 0; c.moved = true; stats.shoved++; };
  function struck(c, vx, vz) { // called by the player's physics when the player's car touches this one
    const ps = ctx.car?.state; if (!ps || !c.on) return false;
    const dx = c.x - ps.x, dz = c.z - ps.z, d = Math.hypot(dx, dz) || 1, nx = dx / d, nz = dz / d, free = c.mode === FREE, cvx = free ? c.vx : Math.sin(c.heading) * c.speed, cvz = free ? c.vz : Math.cos(c.heading) * c.speed;
    const closing = (vx - cvx) * nx + (vz - cvz) * nz; if (closing < 1.3) return false;
    const k = c.parked ? .5 : .78, j = Math.min(15, closing * k), jx = nx * j + (vx - cvx) * .1, jz = nz * j + (vz - cvz) * .1, rx = -nx * Math.min(d - 1, c.hz), rz = -nz * Math.min(d - 1, c.hz);
    shove(c, cvx + jx, cvz + jz, (rz * jx - rx * jz) * .2);
    play?.emit('crash', { x: c.x - nx * c.hx, z: c.z - nz * c.hx, power: closing, car: c });
    return false; }
  const solid = b => !b.car && !(b.h < .3) && !(b.onHit && Math.max(b.hx, b.hz) < .45);
  // push the car out of walls, trees, and fences. Returns true if it touched one.
  const walls = (c, bounce) => { let touched = false; const s = Math.sin(c.heading), k = Math.cos(c.heading);
    for (const b of solids.near(c.x, c.z, c.hz + 1.5)) { if (!solid(b)) continue;
      for (const o of [c.hz * .55, -c.hz * .55]) { const h = circleBox(c.x + s * o, c.z + k * o, c.hx, b); if (!h) continue; touched = true; const nx = h.nx, nz = h.nz;
        c.x += nx * h.pen; c.z += nz * h.pen; if (!bounce) continue; const vn = c.vx * nx + c.vz * nz; if (vn < 0) { c.vx -= 1.25 * vn * nx; c.vz -= 1.25 * vn * nz; c.spin = clamp(c.spin + (k * o * nx - s * o * nz) * -vn * .12, -3.5, 3.5); } } }
    return touched; };
  // two cars as two circles each: push apart, and pass the knock on
  const bump = (c, o, soft) => { const dx0 = o.x - c.x, dz0 = o.z - c.z; if (dx0 * dx0 + dz0 * dz0 > 36) return false; let touched = false;
    const cs = Math.sin(c.heading), ck = Math.cos(c.heading), os = Math.sin(o.heading), ok = Math.cos(o.heading), rr = c.hx + o.hx + .06;
    for (const a of [c.hz * .55, -c.hz * .55]) for (const b of [o.hz * .55, -o.hz * .55]) { const dx = o.x + os * b - c.x - cs * a, dz = o.z + ok * b - c.z - ck * a, d2 = dx * dx + dz * dz; if (d2 >= rr * rr) continue;
      touched = true; if (soft) return true; const d = Math.sqrt(d2) || .01, nx = dx / d, nz = dz / d, pen = rr - d, of = o.mode === FREE;
      if (c.mode === FREE) { c.x -= nx * pen * (of ? .5 : 1); c.z -= nz * pen * (of ? .5 : 1); } if (of) { o.x += nx * pen * .5; o.z += nz * pen * .5; }
      const ovx = of ? o.vx : os * o.speed, ovz = of ? o.vz : ok * o.speed, cvx = c.mode === FREE ? c.vx : cs * c.speed, cvz = c.mode === FREE ? c.vz : ck * c.speed, vn = (cvx - ovx) * nx + (cvz - ovz) * nz; if (vn <= 0) continue;
      const j = vn * .85; if (c.mode === FREE) { c.vx -= nx * j * .5; c.vz -= nz * j * .5; c.spin = clamp(c.spin - (ck * a * nx - cs * a * nz) * j * .1, -3.5, 3.5); }
      if (of) { o.vx += nx * j * .5; o.vz += nz * j * .5; } else if (vn > 1.6 && o.mode !== RECOVER) shove(o, ovx + nx * j * (o.parked ? .35 : .5), ovz + nz * j * (o.parked ? .35 : .5), (ok * b * nx - os * b * nz) * j * .1); }
    return touched; };
  const slide = (c, dt) => {
    const s = Math.sin(c.heading), k = Math.cos(c.heading); let vf = c.vx * s + c.vz * k, vl = -c.vx * k + c.vz * s;
    vf -= clamp(vf, -7.5 * dt, 7.5 * dt) + vf * .25 * dt; vl -= clamp(vl, -10.5 * dt, 10.5 * dt) + vl * .5 * dt;
    c.vx = s * vf - k * vl; c.vz = k * vf + s * vl; c.spin *= Math.exp(-2.4 * dt); c.spin -= clamp(c.spin, -1.2 * dt, 1.2 * dt);
    c.x += c.vx * dt; c.z += c.vz * dt; c.heading = wrap(c.heading + c.spin * dt); c.speed = Math.hypot(c.vx, c.vz); c.brake = 1; c.signal = 0; c.moved = true;
    walls(c, true); for (const o of cars) if (o !== c) bump(c, o); for (const o of parked) if (o !== c && !o.hidden) bump(c, o);
    if (c.speed < .35 && Math.abs(c.spin) < .25) { if ((c.rest += dt) > .45) { c.vx = c.vz = c.spin = c.speed = 0; if (c.parked) { c.mode = PARKED; settle(c); } else { c.mode = RECOVER; c.tries = 0; c.rev = 0; c.think = 0; c.still = 0; } } } else c.rest = 0;
  };
  // drive back to the nearest lane like a car would: steer for a spot down the road, back up when boxed in
  const laneOk = e => !e.closed;
  const recover = (c, dt) => {
    c.signal = 0; c.brake = 0; c.still = c.speed < .25 ? c.still + dt : 0;
    if ((c.think -= dt) <= 0 || !c.edge) { c.think = .35; if (!graph.closest(c.x, c.z, laneOk, 90)) { c.mode = STRANDED; return; }
      let e = graph.hit.e, t = graph.hit.t; graph.at(e, t, Q); if (Math.sin(c.heading) * Q.dx + Math.cos(c.heading) * Q.dz < -.25 && e.twin && !e.twin.closed && graph.closest(c.x, c.z, o => o === e.twin, 90)) { e = graph.hit.e; t = graph.hit.t; }
      c.edge = e; c.t = t; }
    const e = c.edge; graph.at(e, c.t, Q); const off = (c.x - Q.x) * -Q.dz + (c.z - Q.z) * Q.dx, err = wrap(Math.atan2(Q.dx, Q.dz) - c.heading);
    const slack = c.loose > 7 ? 2 : 1; // the longer it takes, the less fussy the car is about merging back
    if (Math.abs(off) < 1.1 * slack && Math.abs(err) < .5 * slack && c.rev <= 0) { // back in the lane, once there is a gap in it
      const tt = clamp(c.t, 0, Math.max(0, e.len - 4)); if (tt !== c.t) graph.at(e, tt, Q); // where on the lane the car will stand: nobody may be there
      for (const o of cars) { if (o === c || o.mode !== DRIVE) continue; const dx = o.x - Q.x, dz = o.z - Q.z; if (Math.abs(dx * Q.dx + dz * Q.dz) < o.hz + c.hz + (o.speed > 1 ? 1.5 : .5) && Math.abs(dx * Q.dz - dz * Q.dx) < 1.9) { c.speed = 0; return; } } // a car that has stopped for this one does not hold it up
      c.t = tt; c.mode = DRIVE; c.lat = off; c.latGoal = 0; c.i = 1; c.turn = pickTurn(c); c.waited = 0; c.blocked = 0; c.node = c.prev = null; return; }
    graph.at(e, Math.min(e.len, c.t + 7), Q); const tx = Q.x - c.x, tz = Q.z - c.z, L = Math.hypot(tx, tz) || 1, aim = wrap(Math.atan2(tx, tz) - c.heading);
    if (c.rev > 0) c.rev -= dt; else if (Math.abs(aim) > 2.1) c.rev = 1.2;
    if (Math.abs(off) > 1.5 && Math.abs(off) < 7) for (const o of cars) if (o.mode === DRIVE && o.speed > 1 && (o.x - c.x) * (o.x - c.x) + (o.z - c.z) * (o.z - c.z) < 110 && Math.sin(o.heading) * (c.x - o.x) + Math.cos(o.heading) * (c.z - o.z) > 0) { c.speed = Math.max(0, c.speed - 8 * dt); if (c.speed < .1) return; break; } // let moving traffic by first
    const back = c.rev > 0, goal = back ? -2.4 : 4.8 * (1 - .5 * Math.min(1, Math.abs(aim))); c.speed += clamp(goal - c.speed, -5 * dt, 3 * dt);
    const turn = clamp(back ? aim * 1.2 : 2 * c.speed * Math.sin(aim) / L, -Math.abs(c.speed) / 5, Math.abs(c.speed) / 5), ox = c.x, oz = c.z, oh = c.heading;
    c.heading = wrap(c.heading + turn * dt); c.x += Math.sin(c.heading) * c.speed * dt; c.z += Math.cos(c.heading) * c.speed * dt; c.moved = true; c.brake = back ? 1 : 0;
    let stop = walls(c, false); if (!stop) { for (const o of cars) if (o !== c && bump(c, o, true)) { stop = true; break; } if (!stop) for (const o of parked) if (!o.hidden && bump(c, o, true)) { stop = true; break; } }
    if (!stop) for (let j = 0; j < nOb; j++) { const r = obRef[j]; if (r === c || (r && r.on !== undefined)) continue; const dx = obX[j] - c.x - Math.sin(c.heading) * (back ? -1.6 : 1.6), dz = obZ[j] - c.z - Math.cos(c.heading) * (back ? -1.6 : 1.6), rr = c.hx + obR[j] + .5; if (dx * dx + dz * dz < rr * rr) { stop = true; break; } }
    if (stop) { c.x = ox; c.z = oz; c.heading = oh; c.speed = 0; if ((c.wait += dt) > .5) { c.wait = 0; c.rev = back ? 0 : 1.1; if (++c.tries > 7) { c.mode = STRANDED; c.still = 0; stats.stranded++; } } }
  };

  // ---- sound: a short honk, only while the player has sound on ----
  const audio = () => { if (!ctx.car?.fx?.soundOn) return null; if (!ac) { try { ac = ctx.car.audio?.context || new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } } if (ac.state === 'suspended') ac.resume().catch(() => {}); return ac; };
  const honk = c => { stats.honks++; play?.emit('honked', { x: c.x, z: c.z }); const a = audio(), ps = ctx.car?.state; if (!a || !ps) return;
    const t = a.currentTime, g = a.createGain(), vol = .06 / (1 + Math.hypot(c.x - ps.x, c.z - ps.z) / 14); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .02); g.gain.setValueAtTime(vol, t + .28); g.gain.linearRampToValueAtTime(0, t + .34); g.connect(a.destination);
    for (const f of [392 + c.k * 14, 494 + c.k * 14]) { const o = a.createOscillator(); o.type = 'square'; o.frequency.value = f; const lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1700; o.connect(lp); lp.connect(g); o.start(t); o.stop(t + .36); } };

  // ---- coming and going ----
  const roomAt = (x, z, r) => { for (const o of cars) if ((o.x - x) * (o.x - x) + (o.z - z) * (o.z - z) < r * r) return false; for (let j = 0; j < nOb; j++) if ((obX[j] - x) * (obX[j] - x) + (obZ[j] - z) * (obZ[j] - z) < r * r) return false; return true; };
  const place = (e, t) => { const c = pool.find(q => !q.on); if (!c) return null; graph.at(e, t, P); P.e = null;
    c.on = true; c.parked = false; c.mode = DRIVE; c.edge = e; c.t = t; c.i = P.i; c.x = P.x; c.z = P.z; c.heading = Math.atan2(P.dx, P.dz); c.lat = c.latGoal = 0; c.temper = .86 + rnd() * .22; c.speed = e.lim[P.i] * c.temper * .9;
    c.node = c.prev = null; c.noRoom = false; c.waited = c.still = c.blocked = c.rest = c.dive = c.spin = c.vx = c.vz = 0; c.honked = -9; c.loose = 0; c.signal = 0; c.brake = 0; c.tries = 0; c.moved = true; c.dent = c.lost = c.hop = c.hopV = c.tip = 0; dress(c, pick()); c.turn = pickTurn(c); settle(c); cars.push(c); stats.spawned++; return c; };
  const remove = c => { release(c); c.on = false; if (c.inS) { solids.remove(c.box); c.inS = false; } const i = cars.indexOf(c); if (i >= 0) { cars[i] = cars[cars.length - 1]; cars.pop(); } stats.removed++; };
  const trySpawn = (ps, anywhere) => {
    // mostly ahead of where the player is going, and farther ahead the faster they go, so the road is never empty when they get there
    const m = motion, fast = clamp(m.v / 40, 0, 1), front = !anywhere && rnd() < .65 + .2 * fast, dir = Math.atan2(m.dx, m.dz);
    const a = anywhere ? rnd() * TAU : front ? dir + (rnd() - .5) * (2.2 - 1.1 * fast) : m.v > 20 ? dir + (rnd() < .5 ? -1 : 1) * (1 + rnd() * .6) : dir + Math.PI + (rnd() - .5) * 3.2, /* at speed the rest come from the sides: anything behind would be left at once */ r = anywhere ? 45 + rnd() * 200 : front ? m.lead + 8 + rnd() * 125 : 105 + rnd() * 115, x = ps.x + Math.sin(a) * r, z = ps.z + Math.cos(a) * r;
    if (!graph.closest(x, z, laneOk, 60 + m.v)) return null; const e = graph.hit.e, t = graph.hit.t, hx = graph.hit.x, hz = graph.hit.z;
    if (t < 9 || t > e.len - 26 || inZone(hx, hz, 12) || !roomAt(hx, hz, 16)) return null; const d = Math.hypot(hx - ps.x, hz - ps.z);
    if (d > m.lead + 150 || d < (anywhere ? 40 : aheadOf(hx, hz) > 0 ? m.lead : 90) || (!anywhere && !unseen(hx, hz))) return null; return place(e, t); };
  const manage = ps => {
    const more = motion.lead - 90, quick = motion.v > 20; // at speed, cars ahead are kept from farther off and cars left behind are let go sooner
    for (let i = cars.length - 1; i >= 0; i--) { const c = cars[i], d = Math.hypot(c.x - ps.x, c.z - ps.z), fwd = aheadOf(c.x, c.z), far = fwd > 0 ? more : 0;
      // why a car goes: 1 lost, 2 far away, 3 left behind at speed, 4 stuck or knocked loose too long, 5 thinning out. Only ever out of sight.
      const hid = d > 75 && unseen(c.x, c.z), why = !(c.x === c.x && c.z === c.z) ? 1 : d > FAR + 60 + far || (d > FAR + far && !inView(c.x, c.z, 8)) || (hid && d > KEEP + far) ? 2 : hid && quick && fwd < -20 && d > 90 ? 3
        : (hid && (c.mode === STRANDED || c.still > 7 || c.loose > 12)) || (c.loose > 12 && d > 28 && !inView(c.x, c.z, 4)) ? 4 : hid && cars.length > target ? 5 : 0;
      if (why) { stats.gone[why]++; remove(c); }
      else if (c.mode === STRANDED && (c.still += .25) > 5) { c.mode = RECOVER; c.tries = 0; c.still = 0; } }
    for (let k = 0; k < (quick ? 14 : 3) && cars.length < target; k++) trySpawn(ps, false);
    for (const c of parked) { // a parked car that was knocked away goes home once nobody is looking; none stand in a trivia zone
      const hide = inZone(c.home.x, c.home.z, 2.5) || (c.mode === PARKED && inZone(c.x, c.z, 2.5));
      if (hide !== c.hidden) { c.hidden = hide; if (hide && c.inS) { solids.remove(c.box); c.inS = false; } else if (!hide) c.moved = true; }
      if (c.mode === PARKED && (c.x !== c.home.x || c.z !== c.home.z) && Math.hypot(c.x - ps.x, c.z - ps.z) > 110 && unseen(c.x, c.z) && unseen(c.home.x, c.home.z)) { c.x = c.home.x; c.z = c.home.z; c.heading = c.home.heading; c.dent = c.lost = 0; c.moved = true; settle(c); } }
  };

  // ---- parked cars: at the curb on the small streets, clear of corners and driveways ----
  { const spots = [], sp = world.spawn || { x: 0, z: 0 }; let km = 0; for (const e of lanes) km += e.len / 1000; const PARKED_MAX = clamp(Math.round(km * PARKED_PER_KM), 12, 160); // more streets, more parked cars, up to a point
    for (const e of lanes) { if (e.w > 17) continue; const hw = e.w / 2, shift = hw - 1.1 - Math.min(hw * .47, hw - 1.6);
      for (let t = 17; t < e.len - 19; t += 6.5) { graph.at(e, t, P); const x = P.x - P.dz * shift, z = P.z + P.dx * shift; let ok = Math.hypot(x - sp.x, z - sp.z) > 30 && net.dist(x, z) < -1 && net.dist(x - P.dz * 1.2, z + P.dx * 1.2) > -.6;
        for (const s of [-2.4, 0, 2.4]) if (ok && net.cut(x + P.dx * s - P.dz * 1.6, z + P.dz * s + P.dx * 1.6) > .05) ok = false;
        if (ok) for (const b of solids.near(x, z, 3)) if (!(b.h < .2) && Math.hypot(b.x - x, b.z - z) < 2.6 + Math.max(b.hx, b.hz)) { ok = false; break; }
        if (ok) spots.push([x, z, Math.atan2(P.dx, P.dz), rnd()]); } P.e = null; }
    spots.sort((a, b) => a[3] - b[3]);
    for (const [x, z, h] of spots) { if (parked.length >= PARKED_MAX) break; if (parked.some(o => Math.hypot(o.x - x, o.z - z) < 13)) continue;
      const c = mk(100 + parked.length); c.on = true; c.parked = true; c.mode = PARKED; c.x = x + (rnd() - .5) * .2; c.z = z + (rnd() - .5) * .2; c.heading = h + (rnd() - .5) * .06; dress(c, pick()); settle(c); c.home = { x: c.x, z: c.z, heading: c.heading }; c.moved = true; parked.push(c); } }

  // ---- drawing: one instanced mesh per body style ----
  const count = KINDS.map((_, k) => parked.filter(c => c.k === k).length), meshes = KINDS.map((name, k) => { const m = models.mesh(name, MOVING + 6 + count[k]); group.add(m.mesh); return m; }), used = new Int32Array(KINDS.length + 1);
  // far off, every style is the same few boxes stretched to size: about 60 triangles in place of 1,000
  const farM = models.mesh('far', MOVING + 6 + parked.length), FK = KINDS.length, fk = models.kinds.far, DETAIL = 115; farM.mesh.castShadow = false; group.add(farM.mesh); meshes.push(farM);
  const stretch = KINDS.map(n => { const d = models.kinds[n]; return [d.hx / fk.hx, d.h / fk.h, d.hz / fk.hz]; });
  let dents = 0, dentsWere = 0;
  const draw = (c, brake, left, right, far) => { const mk = far ? FK : c.k, M = meshes[mk], n = used[mk]++; if (n >= M.max) { used[mk]--; return; }
    const a = M.mesh.instanceMatrix.array, o = n * 16, sh = Math.sin(c.heading), ch = Math.cos(c.heading), p = -(c.pitch + c.dive), sp = Math.sin(p), cp = Math.cos(p), sr = Math.sin(c.roll + c.tip), cr = Math.cos(c.roll + c.tip);
    a[o] = cr * ch + sr * sp * sh; a[o + 1] = sr * cp; a[o + 2] = -cr * sh + sr * sp * ch; a[o + 3] = 0;
    a[o + 4] = -sr * ch + cr * sp * sh; a[o + 5] = cr * cp; a[o + 6] = sr * sh + cr * sp * ch; a[o + 7] = 0;
    a[o + 8] = cp * sh; a[o + 9] = -sp; a[o + 10] = cp * ch; a[o + 11] = 0; a[o + 12] = c.x; a[o + 13] = c.y + c.hop; a[o + 14] = c.z; a[o + 15] = 1;
    if (far) { const st = stretch[c.k]; a[o] *= st[0]; a[o + 1] *= st[0]; a[o + 2] *= st[0]; a[o + 4] *= st[1]; a[o + 5] *= st[1]; a[o + 6] *= st[1]; a[o + 8] *= st[2]; a[o + 9] *= st[2]; a[o + 10] *= st[2]; }
    const q = models.paints[c.paint], pa = M.paint.array, la = M.lamp.array; pa[n * 3] = q[0]; pa[n * 3 + 1] = q[1]; pa[n * 3 + 2] = q[2]; la[n * 3] = brake; la[n * 3 + 1] = left; la[n * 3 + 2] = right;
    const de = M.dent.array; de[n * 4 + 2] = far ? 0 : c.dent; if (c.dent && !far) { de[n * 4] = c.dentX; de[n * 4 + 1] = c.dentZ; de[n * 4 + 3] = c.lost; dents++; } };

  const usedEdges = [], usedNodes = [], lists = [cars, parked];
  const update = (dt, ps) => {
    if (!(dt > 0) || !ps) return; track(ps, dt); dt = Math.min(dt, .05); time += dt; frame++; look();
    { const tz = ctx.trivia?.zones; zoneList.length = 0; if (tz) for (let i = 0; i < tz.length; i++) zoneList.push(tz[i]); for (let i = 0; i < keep.length; i++) zoneList.push(keep[i]); zones = zoneList.length ? zoneList : null; }
    { let key = keepVer * .37; if (zones) for (let i = 0; i < zones.length; i++) key += zones[i].x * 7 + zones[i].z * 13 + i + 1; if (key !== zoneKey) { zoneKey = key; zoneStamp++; if (zones) for (let i = 0; i < zones.length; i++) { const q = zones[i], r = (q.r || 6) + 3, r2 = r * r; for (const e of lanes) { if (e.zoned === zoneStamp) continue; const p = e.pts; for (let j = 0; j < p.length; j += 2) if ((p[j] - q.x) * (p[j] - q.x) + (p[j + 1] - q.z) * (p[j + 1] - q.z) < r2) { e.zoned = zoneStamp; break; } } }
      for (const c of cars) if (c.mode === DRIVE && c.edge.kind === 'lane' && c.node !== c.edge.to) c.turn = null; } } // the zones changed: cars think again about their next turn
    // who is where
    for (const e of usedEdges) e.cars.length = 0; usedEdges.length = 0; for (const N of usedNodes) N.line.length = 0; usedNodes.length = 0; nOb = 0;
    { const s = Math.sin(ps.heading), k = Math.cos(ps.heading), v = ps.forward ?? ps.speed ?? 0, vx = s * v, vz = k * v; addOb(ps.x + s * .95, ps.z + k * .95, 1.15, vx, vz, PLAYER); addOb(ps.x - s * .95, ps.z - k * .95, 1.15, vx, vz, PLAYER);
      if (v > 6) addOb(ps.x + vx * .8, ps.z + vz * .8, 1.15, vx, vz, PLAYER); } // where a fast player is about to be
    for (const o of obstacles) addOb(o.x, o.z, o.r || 1.2, o.vx || 0, o.vz || 0, o);
    for (const c of cars) {
      if (c.mode === DRIVE && Math.abs(c.lat) < 1.2 && Math.abs(c.latGoal) < 1.2) { const e = c.edge; if (!e.cars.length) usedEdges.push(e); e.cars.push(c);
        if (e.kind === 'lane' && e.len - c.t < 30) { const N = e.to; if (!N.line.length) usedNodes.push(N); N.line.push(c); } }
      else addCar(c); }
    for (const c of parked) if (!c.hidden && (c.mode === FREE || c.x !== c.home.x || c.z !== c.home.z)) addCar(c);
    if ((manageT -= dt) <= 0) { manageT = .25; manage(ps); }
    // move
    for (let i = 0; i < cars.length; i++) { const c = cars[i];
      if (c.mode === DRIVE) { c.loose = 0; drive(c, dt, ps); } else { c.loose += dt; if (c.mode === FREE) slide(c, dt); else if (c.mode === RECOVER) recover(c, dt); else { c.speed = 0; c.still += dt; } }
      const far = (c.x - cam.x) * (c.x - cam.x) + (c.z - cam.z) * (c.z - cam.z) > 14400; if (!far || (frame + c.id) % 6 === 0) settle(c); }
    for (const c of parked) if (c.mode === FREE) { slide(c, dt); settle(c); }
    // solid boxes near the player, and the picture
    used.fill(0); const blink = calm() || (time * 1.3) % 1 < .55 ? 1 : 0, show = clamp((ctx.look?.quality?.viewDistance || 400) * .7, 200, 320), show2 = show * show, nearA = NEAR + motion.v * 1.6, detailA = DETAIL + motion.v * 2.6; showD = show; /* ahead of a fast player, cars turn solid and detailed from farther off */
    for (const list of lists) for (const c of list) { const d2 = (c.x - ps.x) * (c.x - ps.x) + (c.z - ps.z) * (c.z - ps.z), b = c.box;
      const fwd = aheadOf(c.x, c.z) > 0, nr = fwd ? nearA : NEAR;
      if (d2 < nr * nr && !c.hidden) { if (!c.inS) { b.x = c.x; b.z = c.z; b.rot = c.heading; solids.add(b); c.inS = true; } else if (Math.abs(b.x - c.x) > .04 || Math.abs(b.z - c.z) > .04 || Math.abs(b.rot - c.heading) > .01) solids.move(b, c.x, c.z, c.heading); }
      else { if (c.inS) { solids.remove(b); c.inS = false; } b.x = c.x; b.z = c.z; b.rot = c.heading; }
      if (c.hidden) continue; const cd2 = (c.x - cam.x) * (c.x - cam.x) + (c.z - cam.z) * (c.z - cam.z); if (cd2 > show2 || (cd2 > 1600 && !inView(c.x, c.z, 14))) continue; // out of the picture (a car close behind still casts its shadow)
      if (cd2 < 90) { const bx = ps.x - cam.x, bz = ps.z - cam.z, q = clamp(((c.x - cam.x) * bx + (c.z - cam.z) * bz) / (bx * bx + bz * bz || 1), 0, 1); if (q < .55 && (c.x - cam.x - bx * q) ** 2 + (c.z - cam.z - bz * q) ** 2 < 6.2) continue; } // a car between the camera and the player would fill the picture
      const haz = c.mode === STRANDED; draw(c, c.brake, haz || c.signal < 0 ? blink : 0, haz || c.signal > 0 ? blink : 0, cd2 > (fwd ? detailA * detailA : DETAIL * DETAIL)); };
    for (let k = 0; k < meshes.length; k++) { const M = meshes[k]; M.mesh.count = used[k]; if (used[k]) { M.mesh.instanceMatrix.needsUpdate = M.paint.needsUpdate = M.lamp.needsUpdate = true; if (dents || dentsWere) M.dent.needsUpdate = true; } } dentsWere = dents; dents = 0;
  };

  // fill the streets before the first frame; the title screen covers it
  { look(); const ps = ctx.car?.state || world.spawn || { x: 0, z: 0, heading: 0 }; for (let k = 0; k < 600 && cars.length < target; k++) trySpawn(ps, true); }

  // The corners are worked out a few at a time once the game is up, nearest the start first, so none is left to do on the frame a car first needs it.
  if (typeof setTimeout === 'function') { const sp = ctx.world?.spawn || { x: 0, z: 0 }, todo = graph.nodes.slice().sort((a, b) => Math.hypot(b.x - sp.x, b.z - sp.z) - Math.hypot(a.x - sp.x, a.z - sp.z));
    const tick = () => { if (!group.parent) return; let n = 0; while (todo.length && n < 1) { const N = todo.pop(); if (!N.clash) { graph.prep(N); n++; } } if (todo.length) setTimeout(tick, 30); }; setTimeout(tick, 400); }
  const api = { group, cars, parked, graph, models, obstacles, update, shove, sight, unseen, audio, honk, stats, motion, modes: { DRIVE, FREE, RECOVER, PARKED, STRANDED },
    setDensity(n) { target = Math.round(clamp(+n || 0, 0, 1) * MOVING); }, get density() { return target / MOVING; },
    keepClear(a, on) { const drop = z => { const i = keep.indexOf(z); if (i >= 0) { keep.splice(i, 1); keepVer++; } };
      if (a == null) { if (keep.length) { keep.length = 0; keepVer++; } return; }
      if (Array.isArray(a)) { keep.length = 0; for (const z of a) if (z && z.x === z.x && z.z === z.z) keep.push(z); keepVer++; return; }
      if (on === false) { drop(a); return; } if (!(a.x === a.x && a.z === a.z)) return () => {}; if (!keep.includes(a)) { keep.push(a); keepVer++; } return () => drop(a); },
    clearAt(x, z, r) { for (let i = cars.length - 1; i >= 0; i--) if (Math.hypot(cars[i].x - x, cars[i].z - z) < r) remove(cars[i]); },
    clear() { while (cars.length) remove(cars[0]); } };
  return api;
};
