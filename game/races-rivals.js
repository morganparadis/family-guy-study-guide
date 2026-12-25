// The other cars in a race. Each one rides the course line at its own place across the road, so it can never get lost: it looks ahead, brakes for bends,
// steers around whatever is in the way, eases off or pushes on to stay near the player, and trades paint when it touches them.
// Each has its own skill, line, and temper (races-data.js), has better and worse days, now and then runs wide in a bend, and answers when it is passed.
import { RIVALS, FIELD } from './races-data.js';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, LANES = [-.8, -.4, 0, .4, .8], OFF = [1.35, 0, -1.35], MINE = [1.2, 0, -1.2], REACH = 1.86, TOP = 37; // TOP: no rival is ever faster than the family wagon at full gas

// roster: who drives. While a race is on, ctx.foes lets items.js find these cars and knock them about.
export const makeRivals = (ctx, roster = RIVALS) => {
  const { THREE, scene, solids, traffic } = ctx, models = traffic.models || null, car = ctx.car.state, heightAt = (x, z) => ctx.world.heightAt(x, z) || 0;
  const list = [], pt = { x: 0, z: 0, h: 0, w: 0, v: 0, i: 0 }; let course = null, mask = null;
  const make = (def, k) => { const M = models.mesh(def.kind, 1), c = new THREE.Color(def.paint); M.paint.setXYZ(0, c.r, c.g, c.b); M.paint.needsUpdate = true; scene.add(M.mesh);
    return { def, k, M, s: 0, side: 0, slide: 0, want: 0, speed: 0, x: 0, y: 0, z: 0, vy: 0, heading: 0, pitch: 0, roll: 0, wait: 0, done: 0, think: 0, spinT: 0, spinOf: 1, soapT: 0, safe: 0, turbo: 0, turn: 0, twist: 0, cool: 0, brake: 0, form: 1, lean: 0, slip: 0, slipIn: 9, out: 0, fight: 0, near: 0, ring: { x: 1e6, z: 1e6, r: 1.6, vx: 0, vz: 0 }, pin: { x: 0, z: 0, color: def.paint } }; };
  // which of five places across the road are free of cones, parked cars, and posts, for every step of the course
  const scan = c => { const n = c.n, out = new Uint8Array(n), parked = new Set((traffic.parked || []).map(q => q.box)); for (let i = 0; i < n; i++) { const h = c.H[i], rx = -Math.cos(h), rz = Math.sin(h), w = c.W[i] - 1.7, near = solids.near(c.X[i], c.Z[i], c.W[i] + 3); let m = 0;
    for (let l = 0; l < 5; l++) { const x = c.X[i] + rx * LANES[l] * w, z = c.Z[i] + rz * LANES[l] * w; let ok = true; for (const b of near) { if (b.h < .15 || (b.car && !parked.has(b))) continue; const cs = Math.cos(b.rot || 0), sn = Math.sin(b.rot || 0), dx = x - b.x, dz = z - b.z, ex = Math.max(0, Math.abs(dx * cs - dz * sn) - b.hx), ez = Math.max(0, Math.abs(dx * sn + dz * cs) - b.hz); if (ex * ex + ez * ez < 2.6) { ok = false; break; } } if (ok) m |= 1 << l; } out[i] = m; } return out; };
  const start = (c, n, slot) => { course = c; mask = scan(c); for (let k = 0; k < n; k++) { const r = list[k] ||= make(roster[k], k), g = slot(k); Object.assign(r, { s: g.s, side: g.side, want: g.side, slide: 0, speed: 0, vy: 0, wait: .15 + Math.random() * .45, done: 0, think: 0, cool: 0, spinT: 0, soapT: 0, safe: 0, turbo: 0, twist: 0, on: true, form: .97 + Math.random() * .06, slip: 0, slipIn: 7 + Math.random() * 12, out: 0, fight: 0, near: 0, shown: false }); pose(r, 0); r.y = heightAt(r.x, r.z); traffic.obstacles?.push(r.ring); ctx.play.pins.set('rival' + k, r.pin); draw(r); } ctx.foes = foes; toolT = 9; };
  const stop = () => { for (const r of list) { r.on = false; r.M.mesh.count = 0; ctx.play.pins.delete('rival' + r.k); const o = traffic.obstacles, i = o ? o.indexOf(r.ring) : -1; if (i >= 0) o.splice(i, 1); } course = null; if (ctx.foes === foes) ctx.foes = null; };
  // hit by an item: a spin (or only a shove, spin 0) that costs a second or so, then nothing can touch it for three. soap: it slides about and lifts off
  const open = r => r.on && !r.done && r.safe <= 0;
  const hit = (r, vx, vz, spin = 1) => { if (!open(r)) return false; const h = course.point(r.s, r.side, pt).h, s = Math.sin(h), c = Math.cos(h); r.speed = Math.max(0, r.speed * .55 + (vx * s + vz * c) * .3); r.slide = clamp(r.slide - vx * c + vz * s, -7, 7); r.spinT = r.spinOf = spin ? 1.2 : .5; r.turn = Math.sign(spin); r.safe = r.spinT + 3; return true; };
  const soap = r => { if (!open(r)) return false; r.soapT = 2; r.safe = 5; return true; };
  const foes = { list, open, hit, soap };
  // now and then, in the harder races, one of them uses an item of its own: something dropped when it is just ahead of you, a barrel when it is behind. Never while a question is up
  let toolT = 9; const tools = (dt, run) => { const rate = course.def.items ?? ({ Medium: .12, Hard: .3 }[course.def.level] || 0); if (!rate || !ctx.items?.foe || (toolT -= dt) > 0) return; toolT = 1.5; if (ctx.trivia?.busy) return;
    for (const r of list) { if (!open(r)) continue; const d = r.s - run.prog, ahead = d > 9 && d < 40; if (!ahead && !(d < -9 && d > -34 && Math.abs(r.side - run.side) < 3)) continue; if (Math.random() > rate) continue; const k = ahead ? -4.6 : 4.6; ctx.items.foe(ahead ? Math.random() < .6 ? 'spill' : 'crate' : 'barrel', r.x + Math.sin(r.heading) * k, r.z + Math.cos(r.heading) * k, r.heading); toolT = 9 + Math.random() * 9; return; } };

  const pose = (r, dt) => { const p = course.point(r.s, r.side, pt), h = p.h - clamp(r.slide / Math.max(r.speed, 4), -.5, .5); r.x = p.x; r.z = p.z; r.heading = h; if (dt) { const sn = Math.sin(h), cs = Math.cos(h), f = heightAt(r.x + sn * 1.25, r.z + cs * 1.25), b = heightAt(r.x - sn * 1.25, r.z - cs * 1.25), y = (f + b) / 2;
      if (r.y > y + .04) { r.vy -= 14 * dt; r.y += r.vy * dt; if (r.y <= y) { r.y = y; r.vy = 0; } } else { const up = (y - r.y) / dt; r.vy = clamp(up, 0, 9); r.y = y; }
      const k = 1 - Math.exp(-9 * dt), air = r.y > y + .25; r.pitch += ((air ? .06 : Math.atan2(f - b, 2.5) - r.brake * .035) - r.pitch) * k; r.lean = clamp(course.bend(p.i) * r.speed * r.speed * .006, -.09, .09); r.roll += (r.lean - r.roll) * k; } };
  const draw = r => { const M = r.M, a = M.mesh.instanceMatrix.array, sh = Math.sin(r.heading + r.twist), ch = Math.cos(r.heading + r.twist), p = -r.pitch, sp = Math.sin(p), cp = Math.cos(p), sr = Math.sin(r.roll), cr = Math.cos(r.roll);
    a[0] = cr * ch + sr * sp * sh; a[1] = sr * cp; a[2] = -cr * sh + sr * sp * ch; a[4] = -sr * ch + cr * sp * sh; a[5] = cr * cp; a[6] = sr * sh + cr * sp * ch; a[8] = cp * sh; a[9] = -sp; a[10] = cp * ch; a[12] = r.x; a[13] = r.y; a[14] = r.z; a[15] = 1; M.mesh.instanceMatrix.needsUpdate = true; M.mesh.count = 1; M.lamp.setXYZ(0, r.brake ? 1 : 0, 0, 0); M.lamp.needsUpdate = true; };

  // the player and a rival touch: both are pushed, and both feel the knock
  const touch = (r, onBump) => { const dx = car.x - r.x, dz = car.z - r.z; if (dx * dx + dz * dz > 30 || Math.abs(car.y - r.y) > 1.5) return; const ps = Math.sin(car.heading), pc = Math.cos(car.heading), rs = Math.sin(r.heading), rc = Math.cos(r.heading); let pen = 0, nx = 0, nz = 0;
    for (const a of OFF) for (const b of MINE) { const ex = dx + ps * b - rs * a, ez = dz + pc * b - rc * a, d2 = ex * ex + ez * ez; if (d2 >= REACH * REACH) continue; const d = Math.sqrt(d2) || .01; if (REACH - d > pen) { pen = REACH - d; nx = ex / d; nz = ez / d; } }
    if (!pen) return; const b = ctx.car.physics.s, h = course.point(r.s, r.side, pt).h, th = Math.sin(h), tc = Math.cos(h), along = nx * th + nz * tc, across = -nx * tc + nz * th;
    b.x += nx * pen * .5; b.z += nz * pen * .5; r.s -= along * pen * .5; r.side -= across * pen * .5;
    const rvx = th * r.speed - tc * r.slide, rvz = tc * r.speed + th * r.slide, rel = (b.vx - rvx) * nx + (b.vz - rvz) * nz; if (rel >= 0) return;
    const j = Math.min(9, -rel * .56); b.vx += nx * j; b.vz += nz * j; r.speed = Math.max(0, r.speed - along * j); r.slide = clamp(r.slide - across * j, -7, 7); if (j > 1.2 && r.cool <= 0) { r.cool = .5; onBump(r, j, r.x + nx, r.z + nz, nx, nz); } };

  // prog: the player's own meters along the course. live: the race is on. limit: where a finished car comes to rest
  const update = (dt, run, live, onBump, onDone) => { const def = course.def, F = FIELD[def.level] || FIELD.Medium, up = def.gentle ? .2 : F.up, late = run.prog > course.goal * .85 ? .5 : 1; if (live) tools(dt, run);
    for (const r of list) { if (!r.on) continue; r.cool -= dt; const p = course.point(r.s, 0, pt), w = Math.max(1.4, p.w - 1.7), here = p.i;
      let vmax = 0;
      if (live && r.wait > 0) r.wait -= dt; else if (live && !r.done) { const gap = run.prog - r.s, b = clamp((gap + F.lead - r.k * F.apart - (run.right || 0) * (def.credit ?? 45)) / F.reach, -F.down, up) * late; // ground won with right answers is the player's to keep: nobody hurries to take it back
        if (r.near < 0 && gap > 3) { r.fight = 2.5 + 2.5 * (r.def.temper ?? .5); r.near = 1; } else if (gap < -3) r.near = -1; if (r.fight > 0) r.fight -= dt; // just passed: it answers for a moment
        // a lapse: in the next bend it carries too much speed, runs wide, and has to gather itself. Sooner with the player on its bumper
        if (r.slip > 0) r.slip -= dt; else if ((r.slipIn -= gap < 0 && gap > -14 ? dt * 2 : dt) <= 0) { const q = course.bend(course.index(r.s + r.speed * .5)); if (Math.abs(q) > .012) { r.slip = 1.1; r.out = q > 0 ? 1 : -1; r.slipIn = F.slip * (.7 + Math.random() * .8) * (r.def.skill * 6 - 4.6); } }
        let tow = 0; if (r.speed > 12) { if (gap > 4 && gap < 17 && Math.abs(run.side - r.side) < 1.7) tow = 1; else for (const o of list) if (o !== r && o.on && !o.done && o.s - r.s > 4 && o.s - r.s < 17 && Math.abs(o.side - r.side) < 1.7) { tow = 1; break; } } // the same slipstream the player gets
        vmax = Math.min(course.V[course.index(r.s + r.speed * .25)] * (.97 + .03 * r.def.skill) * Math.min(1 + Math.max(0, b) * .6, Math.max(1, Math.sqrt(F.bend / def.corner))), def.pace * r.def.skill * r.form * (1 + b) * (r.fight > 0 ? 1.05 : 1) * (tow ? 1.04 : 1), TOP) * (r.slip > 0 ? .78 : 1); }
      else if (r.done) { const left = course.goal + r.rest - r.s; vmax = left > 0 ? Math.sqrt(2 * 6 * left) : 0; vmax = Math.min(vmax, def.pace); }
      if (r.safe > 0) r.safe -= dt; if (r.turbo > 0) { r.turbo -= dt; vmax = Math.min(vmax * 1.24, course.V[here] * 1.05); } if (r.soapT > 0) { r.soapT -= dt; vmax *= .6; r.twist = ctx.look?.reducedMotion ? 0 : Math.sin(r.soapT * 7) * .3 * Math.min(1, r.soapT); }
      if (r.spinT > 0) { r.spinT -= dt; vmax = Math.min(vmax, 4); const f = 1 - Math.max(0, r.spinT) / r.spinOf; r.twist = r.spinT > 0 && !ctx.look?.reducedMotion ? r.turn * Math.PI * 2 * f * f * (3 - 2 * f) : 0; }
      if (course.strips && r.turbo < .4 && live && !r.done) { const m = (r.s % course.lap + course.lap) % course.lap; for (const q of course.strips) if (Math.abs(m - q.s) < q.len / 2 && Math.abs(r.side - q.side) < q.half + .5) r.turbo = 1; }
      // where to be across the road: looked at four times a second
      if ((r.think -= dt) <= 0) { r.think = .25; const near = 16 + r.speed * 1.4, steps = Math.ceil(near / course.step); let free = 31; for (let k = 1; k <= steps; k++) free &= mask[course.closed ? (here + k) % course.n : Math.min(course.n - 1, here + k)] || 31; if (!free) free = 31;
        const turn = course.bend(course.index(r.s + r.speed * 1.1)), line = clamp(turn * -16 * (r.def.cut ?? 1), -.8, .8); let best = 0, low = 1e9; // cut toward the inside of the next bend
        for (let l = 0; l < 5; l++) { const at = LANES[l] * w; let cost = Math.abs(at - r.side) * .5 + Math.abs(LANES[l] - line - (r.k % 4 - 1.5) * .22) * 2.2 + (r.slip > 0 ? Math.abs(LANES[l] - r.out * .8) * 7 : 0); if (!(free >> l & 1)) cost += 40;
          for (const o of list) if (o !== r && o.on) { const d = o.s - r.s; if (d > -4 && d < 16 && Math.abs(o.side - at) < 2.4) cost += (o.speed < r.speed + 1 ? 14 : 5); }
          const d = run.prog - r.s; if (d > 2 && d < 18 && Math.abs(run.side - at) < 2.3) cost += 9; if (d > -3 && d < 3 && def.level !== 'Easy') cost += Math.abs(run.side - at) * .3; // alongside, it leans on you a little
          if (cost < low) { low = cost; best = at; } } r.want = best; }
      // whatever is straight ahead sets the pace
      for (const o of list) if (o !== r && o.on) { const d = o.s - r.s; if (d > 0 && d < 9 && Math.abs(o.side - r.side) < 1.9) vmax = Math.min(vmax, Math.max(0, o.speed + (d - 5.4) * 1.5)); }
      { const d = run.prog - r.s; if (d > 0 && d < 9 && Math.abs(run.side - r.side) < 1.7) vmax = Math.min(vmax, Math.max(2, (car.speed || 0) + (d - 4) * 1.6)); }
      const dv = vmax - r.speed; r.brake = dv < -1.5 ? 1 : 0; r.speed = Math.max(0, r.speed + clamp(dv, -15 * dt, (r.turbo > 0 ? 14 : r.fight > 0 ? 10.4 : 9.2) * Math.max(.2, 1 - r.speed / 46) * dt));
      const go = clamp((r.want - r.side) * 1.6, -3.4, 3.4) * Math.min(1, r.speed / 8); r.slide += (go - r.slide) * (1 - Math.exp(-4 * dt)); r.side = clamp(r.side + r.slide * dt, -w, w); r.s += r.speed * dt;
      if (live && !r.done && r.s >= course.goal) { r.done = run.time; onDone(r); r.rest = (def.rest ?? 40) - run.home * 7; if (def.pier) { r.rest = 24 - run.home * 6; r.want = r.k % 2 ? 2.6 : -2.6; } }
      pose(r, dt); touch(r, onBump);
      for (const o of traffic.cars) { if (o.on === false || o.hidden) continue; const dx = o.x - r.x, dz = o.z - r.z, d2 = dx * dx + dz * dz; if (d2 > 14) continue; const d = Math.sqrt(d2) || .01, vn = (Math.sin(r.heading) * dx + Math.cos(r.heading) * dz) / d * r.speed; if (vn > 1.5) { traffic.shove(o, dx / d * vn * .8, dz / d * vn * .8, 1); r.speed *= .9; } }
      const g = r.ring; g.x = r.x; g.z = r.z; g.vx = Math.sin(r.heading) * r.speed; g.vz = Math.cos(r.heading) * r.speed; r.pin.x = r.x; r.pin.z = r.z; draw(r); } };
  return { list, start, stop, update, hit, soap };
};
