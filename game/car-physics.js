// Arcade car physics. No three.js and no page access here, so it also runs in a plain script for tests.
// heading 0 faces +z and grows toward +x. The car's right side is (-cos h, sin h).
// steer is -1..1, positive = turn right (heading shrinks).

export const STEP = 1 / 120;          // fixed time step, seconds
export const SPEC = {
  wheelbase: 2.45, track: 1.5, wheelR: 0.33,
  topSpeed: 43,       // engine runs out here (m/s); drag makes the real top speed lower
  accel: 10.4,        // launch acceleration, m/s2
  brake: 21, reverseAccel: 7, reverseMax: 11,
  grip: 17,           // sideways tire grip on dry road, m/s2
  steerMax: 0.6,      // front wheel angle at a crawl, radians
  radius: 0.88,       // collision circles along the body
  circles: [1.12, 0, -1.12],
  // feel, changed per car by car-fleet.js
  yawResp: 9,         // how fast the nose answers the wheel
  slideGrip: 0.4,     // grip left with the handbrake on
  powerGrip: 0.7,     // grip while holding a slide on the gas
  offroad: 1,         // 1 = grass slows it fully, 0 = not at all
  drag: 0.075, roll: 1, pitchK: 1, spring: 1,
  tough: 0.95,        // share of speed kept when something smashes
  bounce: 1,
};
const G = 9.81, DROOP = 0.13, BUMP = 0.13;
const KP2 = 1.0, KR2 = 0.4, HCG = 0.5;
const SURF = {
  road:  { grip: 1,    drag: 0,    power: 1 },
  walk:  { grip: 0.94, drag: 0.02, power: 1 },
  grass: { grip: 0.62, drag: 0.16, power: 0.8 },
  dirt:  { grip: 0.7,  drag: 0.1,  power: 0.85 },
  water: { grip: 0.4,  drag: 1.4,  power: 0.4 },
};
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const wrap = a => { a %= Math.PI * 2; return a > Math.PI ? a - Math.PI * 2 : a < -Math.PI ? a + Math.PI * 2 : a; };

// Depth and direction to push a circle out of a turned box, or null when they do not touch.
const hit = { nx: 0, nz: 0, pen: 0, inside: false };
export const circleBox = (cx, cz, r, b) => {
  const c = Math.cos(b.rot || 0), s = Math.sin(b.rot || 0), dx = cx - b.x, dz = cz - b.z;
  const lx = dx * c - dz * s, lz = dx * s + dz * c;
  const qx = clamp(lx, -b.hx, b.hx), qz = clamp(lz, -b.hz, b.hz);
  let nx, nz, pen;
  if (qx === lx && qz === lz) {            // center is inside the box: leave by the nearest face
    const px = b.hx - Math.abs(lx), pz = b.hz - Math.abs(lz);
    if (px < pz) { nx = lx < 0 ? -1 : 1; nz = 0; pen = px + r; } else { nx = 0; nz = lz < 0 ? -1 : 1; pen = pz + r; }
    hit.inside = true;
  } else {
    const ex = lx - qx, ez = lz - qz, d2 = ex * ex + ez * ez;
    if (d2 >= r * r) return null;
    const d = Math.sqrt(d2); nx = ex / d; nz = ez / d; pen = r - d; hit.inside = false;
  }
  hit.nx = nx * c + nz * s; hit.nz = -nx * s + nz * c; hit.pen = pen;
  return hit;
};

// Every car turns in this much harder than its own numbers say, so a street corner can be taken without crawling.
const tune = s => ({ ...s, grip: s.grip * 1.6, yawResp: s.yawResp * 1.35, steerMax: Math.min(0.78, s.steerMax * 1.15), roll: s.roll * 0.63 });

// lane(x, z, heading) may return a better { x, z, heading } to come back to after a reset: the right-hand lane, facing along it.
export const makePhysics = ({ heightAt, surfaceAt, solids, spawn, spec, lane }) => {
  let P = tune({ ...SPEC, ...spec }), K = 34 * P.spring, DAMP = 2.9 * Math.sqrt(P.spring), SAG = G / (4 * K);
  const corner = [[0, 0], [0, 0], [0, 0], [0, 0]];   // [toward right, toward front]: FL FR RL RR (right = +)
  const fit = () => { const hw = P.track / 2, hl = P.wheelbase / 2; [[-hw, hl], [hw, hl], [-hw, -hl], [hw, -hl]].forEach((c, i) => { corner[i][0] = c[0]; corner[i][1] = c[1]; }); K = 34 * P.spring; DAMP = 2.9 * Math.sqrt(P.spring); SAG = G / (4 * K); };
  fit();
  const frontHit = { nx: 0, nz: 0, t: -1 }; let slideT = 0, slideSide = 1;
  const s = {
    x: 0, y: 0, z: 0, heading: 0, vx: 0, vz: 0, vy: 0, yawRate: 0,
    pitch: 0, pitchRate: 0, roll: 0, rollRate: 0,
    steer: 0, speed: 0, forward: 0, side: 0, slip: 0,
    throttle: 0, braking: false, reversing: false, drifting: false, airborne: false, handbrake: false,
    surface: 'road', grounded: 4, gripNow: 1, wheelSpin: 0, spinRate: 0, wheelspin: 0,
    wheelY: [0, 0, 0, 0], wheelOn: [true, true, true, true], wheelGround: [0, 0, 0, 0],
    time: 0, resets: 0, lastImpact: 0,
  };
  const events = [];                       // { type: 'hit'|'land'|'smash'|'reset', x, z, nx, nz, power }
  const passed = new WeakMap(), called = new WeakMap();
  let stuckT = 0, slowT = 0, pinT = 0, pinX = 0, pinZ = 0, boxA = 0, boxB = 0, boxC = 0, boxD = 0, wetT = 0, gripF = 1, safe = null, airT = 0, engineDir = 1;
  const surf = (x, z) => SURF[surfaceAt ? surfaceAt(x, z) : 'road'] || SURF.road;
  const ground = (x, z) => { const h = heightAt ? heightAt(x, z) : 0; return h === h ? h : 0; };
  const tall = b => !(b.h < 0.15);

  const blocked = (x, z, heading) => {
    const fx = Math.sin(heading), fz = Math.cos(heading);
    for (const b of solids.near(x, z, 3.2)) {
      if (!tall(b)) continue;
      for (const o of P.circles) if (circleBox(x + fx * o, z + fz * o, P.radius + 0.25, b)) return true;
    }
    return false;
  };
  const isRoad = (x, z) => !surfaceAt || surfaceAt(x, z) === 'road';
  const run = (x, z, a, max) => { let d = 0; while (d < max && isRoad(x + Math.sin(a) * (d + 2), z + Math.cos(a) * (d + 2))) d += 2; return d; };

  const place = (x, z, heading) => {
    s.x = x; s.z = z; s.heading = wrap(heading); s.vx = s.vz = s.vy = s.yawRate = 0;
    s.pitch = s.roll = s.pitchRate = s.rollRate = 0; s.steer = 0; gripF = 1; stuckT = wetT = slowT = pinT = 0; pinX = x; pinZ = z; boxA = boxB = x; boxC = boxD = z; safe = null;
    const fx = Math.sin(s.heading), fz = Math.cos(s.heading), rx = -fz, rz = fx;
    let top = -1e9;
    for (const [cr, cf] of corner) top = Math.max(top, ground(x + rx * cr + fx * cf, z + rz * cr + fz * cf));
    s.y = top + 0.05;
  };

  // Put the car on the nearest clear piece of road, pointing along it.
  const reset = (toSpawn) => {
    let best = null;
    if (!toSpawn && surfaceAt) {
      search: for (let r = 0; r <= 160; r += 2.5) {
        const n = r ? Math.max(8, Math.round(r * 1.6)) : 1;
        for (let i = 0; i < n; i++) {
          const a = s.heading + i / n * Math.PI * 2, x = s.x + Math.sin(a) * r, z = s.z + Math.cos(a) * r;
          if (!isRoad(x, z) || !isRoad(x + 2, z) || !isRoad(x - 2, z) || !isRoad(x, z + 2) || !isRoad(x, z - 2)) continue;
          let dir = s.heading, len = -1;
          for (let k = 0; k < 24; k++) {
            const d = s.heading + k / 24 * Math.PI * 2, l = run(x, z, d, 40) + 0.5 * run(x, z, d + Math.PI, 20) - Math.abs(wrap(d - s.heading)) * 1.5;
            if (l > len) { len = l; dir = d; }
          }
          // slide to the middle of the road
          const l = run(x, z, dir + Math.PI / 2, 14), rr = run(x, z, dir - Math.PI / 2, 14), m = (l - rr) / 2;
          const px = x + Math.sin(dir + Math.PI / 2) * m, pz = z + Math.cos(dir + Math.PI / 2) * m;
          if (!blocked(px, pz, dir)) { best = [px, pz, dir]; break search; }
          if (!blocked(x, z, dir)) { best = [x, z, dir]; break search; }
        }
      }
    }
    if (!best) best = spawn ? [spawn.x, spawn.z, spawn.heading || 0] : [0, 0, 0];
    const l = !toSpawn && lane ? lane(best[0], best[1], best[2]) : null;
    if (l && Math.hypot(l.x - best[0], l.z - best[1]) < 16 && !blocked(l.x, l.z, l.heading)) best = [l.x, l.z, l.heading];
    place(best[0], best[1], best[2]);
    s.resets++;
    events.push({ type: 'reset', x: s.x, z: s.z });
  };

  const collide = () => {
    let touching = false, deep = false;
    for (let pass = 0; pass < 3; pass++) {
      let any = false;
      const near = solids.near(s.x, s.z, 3.4);
      for (const b of near) {
        if (!tall(b)) continue;
        const until = passed.get(b);
        if (until !== undefined) { if (until > s.time) { continue; } passed.delete(b); }
        for (const o of P.circles) {
          const fx = Math.sin(s.heading), fz = Math.cos(s.heading), ox = fx * o, oz = fz * o;
          const h = circleBox(s.x + ox, s.z + oz, P.radius, b);
          if (!h) continue;
          const nx = h.nx, nz = h.nz, pen = h.pen, inside = h.inside;
          // speed of this part of the car into the box
          const px = s.vx + s.yawRate * oz, pz = s.vz - s.yawRate * ox, vn = px * nx + pz * nz, speed = Math.hypot(s.vx, s.vz);
          if (b.onHit && (called.get(b) || 0) <= s.time) {
            called.set(b, s.time + 0.3);
            let gave = false;
            try { gave = b.onHit(speed, s.vx, s.vz) === true; } catch (e) { gave = false; }
            if (gave) {
              passed.set(b, s.time + 1.5); s.vx *= P.tough; s.vz *= P.tough;
              events.push({ type: 'smash', x: s.x + ox, z: s.z + oz, nx, nz, power: speed });
              break;
            }
          }
          any = touching = true; if (inside) deep = true;
          if (o === P.circles[0] && !inside) { frontHit.nx = nx; frontHit.nz = nz; frontHit.t = s.time; }
          s.x += nx * pen; s.z += nz * pen;
          const lever = oz * nx - ox * nz;             // turns the car away from what it hit
          s.heading = wrap(s.heading + clamp(lever * pen * 0.22, -0.05, 0.05));
          if (vn < 0) {
            const e = (0.12 + Math.min(0.28, -vn / 45)) * P.bounce, j = -(1 + e) * vn;
            s.vx += nx * j; s.vz += nz * j;
            // rub along the wall: lose a little of the sliding speed
            const tx = -nz, tz = nx, vt = s.vx * tx + s.vz * tz, rub = Math.min(Math.abs(vt), j * 0.16) * Math.sign(vt);
            s.vx -= tx * rub; s.vz -= tz * rub;
            s.yawRate = clamp(s.yawRate + lever * j * 0.16, -4, 4);
            if (-vn > 1.2 && s.time - s.lastImpact > 0.08) {
              s.lastImpact = s.time;
              events.push({ type: 'hit', x: s.x + ox - nx * P.radius, z: s.z + oz - nz * P.radius, nx, nz, power: -vn });
            }
          }
        }
      }
      if (!any) break;
    }
    return { touching, deep };
  };

  const step = (inp) => {
    const dt = STEP; s.time += dt;
    let thr = clamp(inp.throttle || 0, 0, 1), brk = clamp(inp.brake || 0, 0, 1);
    const bo = inp.boost && !inp.handbrake && !(brk > 0) ? 1 : 0; if (bo) thr = 1;      // boost: full gas and then some (feel.js decides when)
    const hb = !!inp.handbrake, want = clamp(inp.steer || 0, -1, 1);
    let fx = Math.sin(s.heading), fz = Math.cos(s.heading), rx = -fz, rz = fx;
    let vf = s.vx * fx + s.vz * fz, vl = s.vx * rx + s.vz * rz;

    // --- suspension: four springs under a stiff body ---
    let force = 0, tp = 0, tr = 0, on = 0, gF = 0, gR = 0, gL = 0, gRt = 0, floor = 0;
    for (let i = 0; i < 4; i++) {
      const cr = corner[i][0], cf = corner[i][1];
      const g = ground(s.x + rx * cr + fx * cf, s.z + rz * cr + fz * cf);
      const body = s.y + s.pitch * cf - s.roll * cr, comp = g - body;
      const vel = s.vy + s.pitchRate * cf - s.rollRate * cr;
      s.wheelGround[i] = g;
      if (cf > 0) gF += g / 2; else gR += g / 2;
      if (cr > 0) gRt += g / 2; else gL += g / 2;
      s.wheelOn[i] = comp > -DROOP - SAG;
      s.wheelY[i] = clamp(comp, -DROOP - SAG, BUMP + 0.04);     // wheel center relative to its rest spot on the body
      if (!s.wheelOn[i]) continue;
      on++;
      let f = K * (comp + SAG) - DAMP * vel;
      if (comp > BUMP) f += K * 9 * (comp - BUMP);
      if (f < 0) f = 0;
      force += f; tp += f * cf; tr -= f * cr;
      if (comp - BUMP - 0.07 > floor) floor = comp - BUMP - 0.07;
    }
    s.grounded = on;
    const air = on === 0;
    if (air) airT += dt; else {
      if (airT > 0.22 && s.vy < -2) events.push({ type: 'land', x: s.x, z: s.z, power: -s.vy });
      airT = 0;
    }
    s.airborne = airT > 0.08;
    const trac = on / 4;

    // --- surface ---
    const sf = surf(s.x, s.z), sfGrip = 1 - (1 - sf.grip) * P.offroad, sfPower = 1 - (1 - sf.power) * P.offroad, sfDrag = sf.drag * P.offroad;
    s.surface = surfaceAt ? surfaceAt(s.x, s.z) : 'road';
    wetT = s.surface === 'water' && !air ? wetT + dt : 0;   // flying over water is not being in it

    // --- steering: quick, and it tightens as the car slows ---
    const speed0 = Math.hypot(vf, vl);
    const dr = !!inp.drift && !hb && speed0 > 5 && vf > 0 && !air;      // drift held: the tail steps out, the engine keeps pulling
    const rate = (Math.abs(want) > Math.abs(s.steer) || want * s.steer < 0) ? 7.5 : 10;
    s.steer += clamp(want - s.steer, -rate * dt, rate * dt);
    const av = Math.abs(vf);
    let lock = Math.min(P.steerMax, Math.atan(P.wheelbase * P.grip * (bo ? 1.12 : 1) * 0.96 * Math.sqrt(sfGrip) / Math.max(1, av * av)));
    lock = Math.min(P.steerMax, lock * (1 + 1.6 * (1 - gripF)) + 0.05 * (1 - gripF));   // a sliding car turns in harder
    s.lock = lock;
    let yawT = -vf * Math.tan(s.steer * lock) / P.wheelbase * (dr ? 1.25 : 1);
    const slip = Math.atan2(vl, Math.max(2, av));
    s.slip = speed0 > 2 ? slip : 0;
    // in a slide, ease the nose back toward the way the car is going when the player lets go of the wheel
    if (speed0 > 4 && vf > 0) yawT += -slip * 2.6 * (1 - Math.abs(want)) * (Math.abs(slip) > 0.06 ? 1 : 0);
    const over = Math.abs(slip) - 0.6;                               // past about 35 degrees the nose stops swinging out
    if (over > 0 && yawT * slip > 0) yawT *= Math.max(0, 1 - over * 3.5);
    s.yawRate += (yawT - s.yawRate) * (1 - Math.exp(-P.yawResp * dt)) * (0.15 + 0.85 * trac);
    // gas held against a wall: swing the nose along the wall so the car slides off instead of sitting there
    if (thr > 0.3 && !hb && s.time - frontHit.t < 0.3 && speed0 < 5) {
      slideT += dt;
      const into = -(fx * frontHit.nx + fz * frontHit.nz);
      if (into > 0.04) {
        let tx = -frontHit.nz, tz = frontHit.nx; const along = fx * tx + fz * tz;
        if (Math.abs(along) > 0.2) slideSide = along > 0 ? 1 : -1;
        else if (want) { const turn = wrap(Math.atan2(tx, tz) - s.heading); slideSide = (turn < 0) === (want > 0) ? 1 : -1; }
        tx *= slideSide; tz *= slideSide;
        const turn = wrap(Math.atan2(tx, tz) - s.heading), k = Math.min(1, slideT / 0.15);
        s.heading = wrap(s.heading + clamp(turn * 1.6, -1, 1) * 3.4 * k * dt);
        s.vx += tx * 7 * k * thr * dt; s.vz += tz * 7 * k * thr * dt;
        fx = Math.sin(s.heading); fz = Math.cos(s.heading); rx = -fz; rz = fx; vf = s.vx * fx + s.vz * fz; vl = s.vx * rx + s.vz * rz;
      }
    } else slideT = 0;

    // --- grip ---
    const gripGoal = hb ? P.slideGrip : dr && (Math.abs(want) > 0.15 || s.drifting) ? Math.min(0.62, P.slideGrip * 1.2) : (s.drifting && thr > 0.3 && Math.abs(want) > 0.3 ? P.powerGrip : 1);
    gripF += clamp(gripGoal - gripF, -9 * dt, 3.2 * dt);
    let grip = P.grip * (bo ? 1.2 : 1) * sfGrip * gripF * trac * (s.weather || 1); // rain and snow: sky.js
    if (Math.abs(slip) > 0.9) grip *= 1 + 3 * (Math.abs(slip) - 0.9);
    s.gripNow = sfGrip * gripF;

    // --- engine, brakes, reverse ---
    let aL = 0;
    s.reversing = false; s.braking = false;
    if (thr > 0 && brk > 0 && thr >= brk) brk = 0;
    if (brk > 0) {
      if (vf > 0.6) { aL -= P.brake * sfGrip * brk; s.braking = true; }
      else { if (vf > -P.reverseMax) aL -= P.reverseAccel * brk * sfPower * (1 - Math.min(1, -vf / P.reverseMax) ** 2); s.reversing = true; }
      thr = 0;
    }
    if (thr > 0) {
      if (vf < -0.6) { aL += P.brake * sfGrip * thr; s.braking = true; }
      else {
        const top = P.topSpeed * (s.worn || 1), r = clamp(vf / top, 0, 1);                 // worn: a badly beat-up car (damage.js)
        aL += P.accel * thr * sfPower * (1 - r * r) * (hb ? 0.5 : 1);
        if (bo) { const q = clamp(vf / (top * 1.02), 0, 1); aL += (3.5 + P.accel * 0.4) * (0.6 + 0.4 * sfPower) * (1 - q * q * q); }
      }
    }
    if (hb) s.braking = true;
    s.throttle = thr; s.handbrake = hb;
    const lowGripSpin = thr > 0.5 && (sfGrip < 0.8 || gripF < 0.85) && speed0 > 1.5 ? 1 : 0;
    s.wheelspin = thr > 0.5 && vf < 5 && vf > -0.5 ? 1 - vf / 5 : lowGripSpin * 0.6;
    aL *= trac;
    // drag: air, rolling, and soft ground
    const dragK = P.drag + (air ? 0 : sfDrag);   // grass and water only slow a car that touches them
    aL -= vf * dragK + Math.sign(vf) * Math.min(Math.abs(vf) / dt, 0.35) * trac;
    if (hb && trac) { const d = Math.min(speed0 / dt, 5.5 * sfGrip); if (speed0 > 0.01) { vf -= vf / speed0 * d * dt; vl -= vl / speed0 * d * dt; } }
    // slopes pull the car downhill
    if (on >= 3) {
      aL -= G * clamp((gF - gR) / P.wheelbase, -0.5, 0.5);
      vl -= G * clamp((gRt - gL) / P.track, -0.5, 0.5) * dt * 0.6;
    }
    vf += aL * dt;
    if (thr === 0 && brk === 0 && Math.abs(vf) < 0.12 && trac) vf = 0;
    // sideways: tires scrub off slide speed up to the grip limit
    const scrub = clamp(-vl, -grip * dt, grip * dt), before2 = Math.hypot(vf, vl);
    vl += scrub;
    // a slide keeps most of its speed (the tires turn the car's path, they do not just rub speed away)
    if (!s.braking && vf > 1) vf += (before2 - Math.hypot(vf, vl)) * (dr ? 0.9 : 0.75);
    const aLat = scrub / dt;                       // toward the right
    // a spinning rear end on throttle pushes the car along its nose when sliding
    s.vx = fx * vf + rx * vl; s.vz = fz * vf + rz * vl;

    // --- drift state ---
    const slipNow = Math.abs(Math.atan2(vl, Math.max(2, Math.abs(vf))));
    if (!s.drifting && speed0 > 6 && slipNow > 0.2 && trac) s.drifting = true;
    else if (s.drifting && (slipNow < 0.09 || speed0 < 3.5)) s.drifting = false;

    // --- body motion ---
    s.vy += (force - G) * dt;
    s.pitchRate += (tp / KP2 + clamp(aL, -22, 12) * HCG * 1.5 * P.pitchK / KP2 * trac - s.pitchRate * 1.2) * dt;
    s.rollRate += (tr / KR2 - aLat * HCG / KR2 * 0.85 * P.roll - s.rollRate * 1.2) * dt;
    if (air) { s.pitchRate -= s.pitchRate * 2 * dt + s.pitch * 6 * dt; s.rollRate -= s.rollRate * 2 * dt + s.roll * 6 * dt; }
    s.y += s.vy * dt; s.pitch += s.pitchRate * dt; s.roll += s.rollRate * dt;
    if (floor > 0) { s.y += floor; if (s.vy < 0) s.vy *= 0.3; }
    s.pitch = clamp(s.pitch, -0.3, 0.3); s.roll = clamp(s.roll, -0.3, 0.3);

    // --- move, in two halves at speed so nothing thin is skipped ---
    const before = safe ? null : { x: s.x, z: s.z, heading: s.heading };
    const parts = Math.hypot(s.vx, s.vz) * dt > 0.2 ? 2 : 1;
    let touching = false, deep = false;
    for (let i = 0; i < parts; i++) {
      s.x += s.vx * dt / parts; s.z += s.vz * dt / parts; s.heading = wrap(s.heading + s.yawRate * dt / parts);
      const c = collide(); touching = touching || c.touching; deep = deep || c.deep;
    }
    if (deep && blocked(s.x, s.z, s.heading) && insideAny()) {
      // squeezed into something: go back to the last clear spot
      if (safe) { s.x = safe.x; s.z = safe.z; s.heading = safe.heading; s.vx *= -0.2; s.vz *= -0.2; s.yawRate = 0; }
    } else if (!touching) { safe = safe || {}; safe.x = s.x; safe.z = s.z; safe.heading = s.heading; }
    void before;

    // --- wheels ---
    vf = s.vx * fx + s.vz * fz;
    const roll = vf / P.wheelR;
    s.spinRate = hb ? roll * 0.15 : roll + s.wheelspin * 22 * (s.reversing ? -1 : 1);
    s.wheelSpin = (s.wheelSpin + roll * dt) % (Math.PI * 2);
    s.forward = vf; s.side = s.vx * rx + s.vz * rz; s.speed = Math.hypot(s.vx, s.vz);
    if (vf > 0.5) engineDir = 1; else if (vf < -0.5) engineDir = -1;
    s.dir = engineDir;

    // --- recovery ---
    const trying = (inp.throttle > 0.3 || inp.brake > 0.3) && !hb;
    // stuck = asking to move, yet every spot visited for a while fits in a box about a meter wide
    if (s.x < boxA) boxA = s.x; if (s.x > boxB) boxB = s.x; if (s.z < boxC) boxC = s.z; if (s.z > boxD) boxD = s.z;
    if (!trying || boxB - boxA > 1.05 || boxD - boxC > 1.05) { boxA = boxB = s.x; boxC = boxD = s.z; stuckT = 0; } else stuckT += dt;
    slowT = trying && s.speed < 0.3 ? slowT + dt : 0;
    if (!trying || Math.hypot(s.x - pinX, s.z - pinZ) > 0.5) { pinX = s.x; pinZ = s.z; pinT = 0; } else pinT += dt;
    const bad = !(s.x === s.x && s.z === s.z && s.y === s.y && s.heading === s.heading && s.vx === s.vx && s.vz === s.vz && s.pitch === s.pitch && s.roll === s.roll);
    if (bad) { s.x = safe ? safe.x : 0; s.z = safe ? safe.z : 0; s.y = 0; s.heading = 0; s.vx = s.vz = s.vy = s.yawRate = 0; reset(!safe); }
    else if (stuckT > 2.1 || slowT > 2.1 || pinT > 2.4 || wetT > 1.3 || s.y < ground(s.x, s.z) - 6 || s.y > ground(s.x, s.z) + 60) reset();
  };

  const insideAny = () => {
    for (const b of solids.near(s.x, s.z, 3.2)) {
      if (!tall(b) || passed.has(b)) continue;
      for (const o of P.circles) { const h = circleBox(s.x + Math.sin(s.heading) * o, s.z + Math.cos(s.heading) * o, 0.3, b); if (h && h.inside) return true; }
    }
    return false;
  };

  if (spawn) place(spawn.x, spawn.z, spawn.heading || 0); else place(0, 0, 0);
  if (spawn && blocked(s.x, s.z, s.heading)) { reset(); s.resets = 0; events.length = 0; }
  // Change to another car's numbers without moving it.
  const setSpec = (next) => { P = tune({ ...SPEC, ...next }); fit(); s.y += 0.04; gripF = 1; };
  return { s, step, reset, place, events, corner, setSpec, get spec() { return P; } };
};

// Runs fixed steps for a frame of any length and reports how far into the next step the frame ended.
export const makeStepper = (phys) => {
  let acc = 0;
  return (frameDt, input) => {
    acc += Math.min(0.1, Math.max(0, frameDt));
    let n = 0;
    while (acc >= STEP && n < 14) { phys.step(input); acc -= STEP; n++; }
    if (n === 14) acc = 0;
    return { steps: n, alpha: acc / STEP };
  };
};
