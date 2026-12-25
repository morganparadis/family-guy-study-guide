// How the speedboat moves. No three.js and no page access here, so it also runs in a plain script for tests.
// heading 0 faces +z and grows toward +x; steer is -1..1, positive = turn right. The same rules as car-physics.js.
import { circleBox } from './car-physics.js';

export const STEP = 1 / 90, TOP = 33, FAST = 45;                       // seconds a step; meters a second flat out, and with the turbo
const G = 11.5, HULL = [2.3, .3, -1.7], R = 1.08, DRAFT = .55;            // a little extra gravity keeps the hops snappy
const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, ss = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const wrap = a => { a %= TAU; return a > Math.PI ? a - TAU : a < -Math.PI ? a + TAU : a; };

// wave(x, z): height of the sea. bed(x, z): height of the bottom or the land. sea: the still water level.
// boxes: turned boxes that never move. rounds: { x, z, r, on, soft, hit(speed) }: posts, rocks, other boats, buoys (soft ones give way).
// ramps: { x, z, heading, len, hw, h, base }, x and z at the middle of the low end. limits: { x1, z1, x0, zs }: where the open sea turns you round.
export const makeBoatPhysics = ({ wave, bed, sea, boxes, rounds, ramps, limits }) => {
  const s = { x: 0, y: sea, z: 0, heading: 0, vx: 0, vz: 0, vy: 0, yawRate: 0, pitch: 0, roll: 0, pitchRate: 0, rollRate: 0, steer: 0, speed: 0, forward: 0, side: 0, throttle: 0, plane: 0, turbo: 0,
    airborne: false, airT: 0, drifting: false, braking: false, reversing: false, handbrake: false, onRamp: false, surface: 'water', wheelspin: 0, turned: 0, resets: 0, time: 0 };
  const events = [];                                                    // { type: 'land'|'hit'|'beach'|'reset'|'launch', power }
  let was = sea, hitT = 0, beachT = 0, stuckT = 0, mx = 0, mz = 0, safeT = 0; const trail = Array.from({ length: 6 }, () => ({ x: 0, z: 0, heading: 0, ok: false }));
  const over = (r, x, z) => { const a = Math.sin(r.heading), c = Math.cos(r.heading), dx = x - r.x, dz = z - r.z, al = dx * a + dz * c, la = dx * c - dz * a; return al >= 0 && al <= r.len && Math.abs(la) <= r.hw ? r.base + r.h * al / r.len : -1e9; };
  let rampY = -1e9;
  const deck = (x, z) => { let y = -1e9; for (let i = 0; i < ramps.length; i++) { const r = ramps[i]; if (Math.abs(r.x - x) + Math.abs(r.z - z) > 40) continue; y = Math.max(y, over(r, x, z)); } return y; };
  const surf = (x, z) => { const w = wave(x, z); const h = deck(x, z); return h > w ? h + .1 : w; };
  const place = (x, z, heading) => { Object.assign(s, { x, z, heading: wrap(heading), vx: 0, vz: 0, vy: 0, yawRate: 0, pitch: 0, roll: 0, pitchRate: 0, rollRate: 0, steer: 0, speed: 0, forward: 0, side: 0, plane: 0, turbo: 0, airT: 0, airborne: false, drifting: false }); s.y = was = wave(x, z); stuckT = safeT = 0; mx = x; mz = z; for (const t of trail) t.ok = false; };
  const clearAt = (x, z, r = 4) => { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; if (bed(x + Math.sin(a) * r, z + Math.cos(a) * r) > sea - .9) return false; } for (const b of boxes) if (circleBox(x, z, r, b)) return false; for (const o of rounds) if (o.on !== false && !o.soft && Math.hypot(o.x - x, o.z - z) < o.r + r) return false; for (const q of ramps) { const a = q.len / 2; if (Math.hypot(q.x + Math.sin(q.heading) * a - x, q.z + Math.cos(q.heading) * a - z) < a + r) return false; } return true; };
  // Back to the last spot in open water, or the nearest one there is, facing the most room.
  const reset = () => { let best = null; for (const t of trail) if (t.ok && clearAt(t.x, t.z) && Math.hypot(t.x - s.x, t.z - s.z) > 6) { best = t; break; }
    for (let r = 0; r < 400 && !best; r += 6) for (let i = 0, n = r ? 16 : 1; i < n; i++) { const a = i / n * TAU, x = s.x + Math.sin(a) * r, z = s.z + Math.cos(a) * r; if (clearAt(x, z, 5)) { best = { x, z, heading: s.heading }; break; } }
    if (!best) return; let dir = best.heading, far = -1; for (let i = 0; i < 12; i++) { const a = best.heading + i / 12 * TAU; let d = 0; while (d < 60 && bed(best.x + Math.sin(a) * d, best.z + Math.cos(a) * d) < sea - .9) d += 5; d -= Math.abs(wrap(a - best.heading)) * 4; if (d > far) { far = d; dir = a; } }
    place(best.x, best.z, dir); s.resets++; events.push({ type: 'reset', power: 0 }); };

  const push = (nx, nz, pen, lever, hard) => { // out of something solid, with a bounce and a nudge of the nose
    s.x += nx * pen; s.z += nz * pen; const vn = s.vx * nx + s.vz * nz; if (vn >= 0) return; const j = -vn * (1 + hard); s.vx += nx * j; s.vz += nz * j; const tx = -nz, tz = nx, vt = s.vx * tx + s.vz * tz, rub = Math.min(Math.abs(vt), j * .14) * Math.sign(vt); s.vx -= tx * rub; s.vz -= tz * rub;
    s.yawRate = clamp(s.yawRate + lever * j * .07, -2.4, 2.4); s.heading = wrap(s.heading + clamp(lever * pen * .15, -.05, .05)); if (-vn > 2 && s.time - hitT > .25) { hitT = s.time; events.push({ type: 'hit', power: -vn, nx, nz }); } };
  const mouth = r => { const a = Math.sin(r.heading), c = Math.cos(r.heading), dx = s.x - r.x, dz = s.z - r.z; return dx * a + dz * c < 2 && Math.abs(dx * c - dz * a) < r.hw && Math.cos(s.heading - r.heading) > .6; }; // coming at a ramp by its low end
  const collide = () => { const f = Math.sin(s.heading), c = Math.cos(s.heading);
    for (const o of HULL) { const ox = f * o, oz = c * o;
      for (let i = 0; i < boxes.length; i++) { const b = boxes[i]; if (Math.abs(b.x - s.x) + Math.abs(b.z - s.z) > b.far) continue; const h = circleBox(s.x + ox, s.z + oz, R, b); if (h && s.y < sea + b.top) push(h.nx, h.nz, h.pen, oz * h.nx - ox * h.nz, .35); }
      for (let i = 0; i < rounds.length; i++) { const b = rounds[i]; if (b.on === false) continue; const dx = s.x + ox - b.x, dz = s.z + oz - b.z, r = b.r + R; if (dx > r || dx < -r || dz > r || dz < -r) continue; const d2 = dx * dx + dz * dz; if (d2 >= r * r || s.y > sea + (b.top ?? 2.5)) continue; const d = Math.sqrt(d2) || .01, nx = dx / d, nz = dz / d;
        if (b.soft) { b.hit?.(s.speed, -nx, -nz); if (!b.free) { s.vx *= .992; s.vz *= .992; } } else push(nx, nz, r - d, oz * nx - ox * nz, .4); }
      for (let i = 0; i < ramps.length && !s.onRamp; i++) { const r = ramps[i]; if (Math.abs(r.x - s.x) + Math.abs(r.z - s.z) > 40 || mouth(r)) continue; const h = circleBox(s.x + ox, s.z + oz, R, r.box); if (!h) continue; const y = over(r, s.x + ox - h.nx * h.pen, s.z + oz - h.nz * h.pen); if (Math.max(y, over(r, s.x + ox, s.z + oz)) - (s.y + s.pitch * o) > .9) push(h.nx, h.nz, h.pen, oz * h.nx - ox * h.nz, .3); } }
    // the shore: soft at first, then it shoves the boat back to where there is water
    let gx = 0, gz = 0, worst = 0, low = 0;
    for (const o of HULL) { const px = s.x + f * o, pz = s.z + c * o, over2 = bed(px, pz) - (sea - DRAFT); if (over2 <= 0) continue; const ax = bed(px + 1.6, pz) - bed(px - 1.6, pz), az = bed(px, pz + 1.6) - bed(px, pz - 1.6), l = Math.hypot(ax, az); if (l > 1e-3) { gx -= ax / l * over2; gz -= az / l * over2; low += o * over2; } if (over2 > worst) worst = over2; }
    if (worst > 0 && s.y < sea + 1.2) { const l = Math.hypot(gx, gz) || 1, nx = gx / l, nz = gz / l, vn = s.vx * nx + s.vz * nz, k = Math.min(1, worst / .5);
      const shove = Math.min(26, 9 * k + 30 * Math.max(0, worst - .3)) * STEP; s.vx += nx * shove; s.vz += nz * shove; if (vn < 0) { const stop = -vn * Math.min(1, (4 + 22 * k) * STEP); s.vx += nx * stop; s.vz += nz * stop; if (vn < -5 && s.time - beachT > 1.2) { beachT = s.time; events.push({ type: 'beach', power: -vn }); } }
      if (worst > .75) { s.x += nx * Math.min(.3, (worst - .75) * .6); s.z += nz * Math.min(.3, (worst - .75) * .6); if (vn < 0) { s.vx -= nx * vn; s.vz -= nz * vn; } }
      const drag = Math.exp(-2.2 * k * STEP); s.vx *= drag; s.vz *= drag; return true; }
    return false; };

  const step = inp => {
    const dt = STEP; s.time += dt; let thr = clamp(inp.throttle || 0, 0, 1), brk = clamp(inp.brake || 0, 0, 1); if (thr && brk) thr >= brk ? brk = 0 : thr = 0;
    const want = clamp(inp.steer || 0, -1, 1), hb = !!inp.handbrake; let fx = Math.sin(s.heading), fz = Math.cos(s.heading), rx = -fz, rz = fx, vf = s.vx * fx + s.vz * fz, vl = s.vx * rx + s.vz * rz;
    if (s.turbo > 0) s.turbo = Math.max(0, s.turbo - dt); const hot = s.turbo > 0, top = hot ? FAST : TOP; if (hot) thr = Math.max(thr, brk || hb ? 0 : .85);
    // ---- the water under the hull ----
    rampY = deck(s.x, s.z); const hF = surf(s.x + fx * 2.3, s.z + fz * 2.3), hB = surf(s.x - fx * 2.1, s.z - fz * 2.1), hR = surf(s.x + rx * .95, s.z + rz * .95), hL = surf(s.x - rx * .95, s.z - rz * .95), onRamp = rampY > sea + .4 && s.y < rampY + .6; s.onRamp = onRamp;
    s.plane += (ss(8, 19, vf) - s.plane) * Math.min(1, 3 * dt); const target = Math.max((hF + hB + hR + hL) / 4, onRamp ? rampY + .1 : -1e9) + .2 * s.plane, rise = clamp((target - was) / dt, -14, 14); was = target;
    const deep = target - s.y; let wet = deep > -.12;
    if (wet) { let f = 62 * (deep + G / 62) - 8.5 * (s.vy - rise * .8); if (f < 0) f = 0; s.vy += f * dt; const sag = onRamp ? .1 : .5; if (deep > sag) { s.y = target - sag; if (s.vy < rise) s.vy = rise; }
      if (s.airT > .25) { const p = Math.max(0, rise * .5 - s.vy); if (p > 1.6) events.push({ type: 'land', power: p, air: s.airT }); const keep = 1 - Math.min(.12, p * .008); s.vx *= keep; s.vz *= keep; } s.airT = 0; }
    else { if (s.airT === 0 && s.vy > 4) events.push({ type: 'launch', power: s.vy }); s.airT += dt; }
    s.vy -= G * dt; s.y += s.vy * dt; s.airborne = s.airT > .14; const bite = wet ? 1 : 0;
    // ---- steering: eager, a touch lazier flat out, sharper on the gas because the engine is what turns the boat ----
    const rate = Math.abs(want) > Math.abs(s.steer) || want * s.steer < 0 ? 5.5 : 7; s.steer += clamp(want - s.steer, -rate * dt, rate * dt);
    const v = Math.hypot(vf, vl), drift = !!inp.drift && v > 6 && vf > 0 && wet, go = clamp(vf / 7, -1, 1), slip = Math.atan2(vl, Math.max(3, Math.abs(vf)));
    let yawT = -s.steer * go * (1.62 - .5 * ss(16, 40, v)) * (.72 + .28 * thr) * (drift ? 1.42 : 1) * (hb ? 1.5 : 1); if (vf > 4) yawT += -slip * (1 - Math.abs(want)) * 1.9; const wide = Math.abs(slip) - .75; if (wide > 0 && yawT * slip > 0) yawT *= Math.max(0, 1 - wide * 3);
    s.yawRate += (yawT - s.yawRate) * (1 - Math.exp(-(bite ? 5.2 : .5) * dt));
    // ---- the hull: it slides sideways through a turn, and most of that slide comes back as speed ----
    const hold = bite * (drift ? 1.05 : hb ? 1.3 : 3.1 - 1.15 * s.plane), v0 = Math.hypot(vf, vl); vl *= Math.exp(-hold * dt); if (vf > 2 && !hb) vf += (v0 - Math.hypot(vf, vl)) * .72;
    // ---- engine ----
    s.braking = s.reversing = false; let a = 0;
    if (thr > 0) a += bite * thr * (hot ? 21 : 12.5 - 3 * (1 - s.plane) * ss(4, 10, vf)) * Math.max(-.25, 1 - Math.pow(Math.max(0, vf) / top, 2)) * (hb ? .4 : 1);
    if (brk > 0) { if (vf > .8) { a -= bite * 13 * brk; s.braking = true; } else { a -= bite * 6 * brk * Math.max(0, 1 + vf / 8); s.reversing = true; } }
    a -= bite * (vf * .06 + vf * Math.abs(vf) * (hot ? .0008 : .0014) + (hb ? vf * .55 : 0)); if (vf > top && bite) a -= (vf - top) * .9; if (onRamp) a -= 2.2; if (!thr && !brk && Math.abs(vf) < .25) a -= vf * 2;
    vf += a * dt; s.throttle = thr; s.handbrake = hb;
    s.vx = fx * vf + rx * vl; s.vz = fz * vf + rz * vl;
    // ---- the open sea: past the line a current brings the boat about ----
    const ex = Math.max(s.x - limits.x1, 0) - Math.max(limits.x0 - s.x, 0) * (s.z > limits.zs ? 1 : 0), ez = Math.max(s.z - limits.z1, 0), e = Math.hypot(ex, ez); s.turned = e;
    if (e > 0) { const k = Math.min(1, e / 70), home = Math.atan2(-ex || limits.hx - s.x, -ez || limits.hz - s.z), off = wrap(home - s.heading); s.yawRate += clamp(off, -1, 1) * (2 + 7 * k) * dt; const nx = -ex / e, nz = -ez / e, vn = s.vx * nx + s.vz * nz; if (vn < 0) { const q = Math.min(1, (.4 + 3 * k * k) * dt); s.vx -= nx * vn * q; s.vz -= nz * vn * q; } if (e > 110) { s.x += nx * (e - 110); s.z += nz * (e - 110); } }
    // ---- move ----
    s.x += s.vx * dt; s.z += s.vz * dt; s.heading = wrap(s.heading + s.yawRate * dt); const aground = collide(); s.drifting = wet && v > 8 && (drift || Math.abs(slip) > .3);
    // ---- how it leans: the bow comes up as it digs in, drops on the plane, and it banks into a turn ----
    const slope = clamp((hF - hB) / 4.4, -.5, .5), tip = clamp((hL - hR) / 1.9, -.4, .4), bow = thr * (.2 * ss(1, 7, vf) * (1 - ss(9, 20, vf)) + .035) + .045 * s.plane + (hot ? .03 : 0) - (s.braking ? .09 * ss(2, 12, vf) : 0);
    const pT = wet ? slope * (onRamp ? 1 : .8) + bow : clamp(s.vy * .022, -.24, .3), rT = wet ? tip * .75 + s.steer * .36 * ss(3, 18, vf) * (drift ? 1.25 : 1) : s.roll * .9, pk = wet ? 42 : 9, rk = wet ? 46 : 8;
    s.pitchRate += ((pT - s.pitch) * pk - s.pitchRate * 8.4) * dt; s.rollRate += ((rT - s.roll) * rk - s.rollRate * 8) * dt; s.pitch = clamp(s.pitch + s.pitchRate * dt, -.55, .6); s.roll = clamp(s.roll + s.rollRate * dt, -.6, .6);
    s.forward = s.vx * fx + s.vz * fz; s.side = s.vx * rx + s.vz * rz; s.speed = Math.hypot(s.vx, s.vz);
    // ---- getting unstuck, and remembering where the water was good ----
    const trying = thr > .3 || brk > .3; if (Math.hypot(s.x - mx, s.z - mz) > 1.5 || !trying) { mx = s.x; mz = s.z; stuckT = 0; } else stuckT += dt;
    if ((safeT += dt) > .7) { safeT = 0; if (!aground && !s.turned && clearAt(s.x, s.z)) { const t = trail.pop(); t.x = s.x; t.z = s.z; t.heading = s.heading; t.ok = true; trail.unshift(t); } }
    if (!(s.x === s.x && s.z === s.z && s.y === s.y && s.heading === s.heading)) { const t = trail.find(q => q.ok); place(t ? t.x : limits.hx, t ? t.z : limits.hz, 0); } else if (stuckT > 2.6) reset();
  };
  return { s, step, place, reset, events, clearAt };
};
