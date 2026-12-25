// The player's car: physics, model, controls, effects, and the chase camera.
// makeCar(ctx) returns { group, camera, state, update }. heading 0 faces +z and grows toward +x.
// Also on the car: setCar(id), preview(id), freeze(bool), placeAt(x, z, heading), reset(), cars (the garage list).
// Parts: car-physics.js (driving feel, collisions), car-model.js (shape), car-fleet.js (the garage), car-input.js (keys, pad, touch), car-fx.js (marks, smoke, sound).
import { makePhysics, STEP, SPEC } from './car-physics.js';
import { CARS, carById } from './car-fleet.js';
export { CARS };
import { buildCarModel } from './car-model.js';
import { makeInput } from './car-input.js';
import { makeFx } from './car-fx.js';
import { makeAudio } from './car-audio.js';
import { dress, fitted, honk as horn } from './mods.js';

const VIEWS = [{ dist: 6.6, height: 2.55, look: 1.15 }, { dist: 4.5, height: 1.8, look: 1.0 }];
const wrap = a => { a %= Math.PI * 2; return a > Math.PI ? a - Math.PI * 2 : a < -Math.PI ? a + Math.PI * 2 : a; };
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

export const makeCar = (ctx) => {
  const { THREE, scene } = ctx, world = ctx.world || {}, solids = ctx.solids || { near: () => [] };
  const heightAt = (x, z) => { const h = world.heightAt ? world.heightAt(x, z) : 0; return h === h ? h : 0; };
  let kind = carById(ctx.play && ctx.play.save ? ctx.play.save.car : 'wagon'), spec = { ...SPEC, ...kind.spec };
  const phys = makePhysics({ heightAt: world.heightAt, surfaceAt: world.surfaceAt && ((x, z) => (ctx.paved && ctx.paved(x, z)) || world.surfaceAt(x, z)), solids, spawn: world.start || world.spawn, spec, lane: (x, z, heading) => {
    const o = {}, g = ctx.traffic?.graph; if (!g || !g.near(x, z, o) || !(o.d < 14) || !o.edge) return null;
    if (Math.cos(o.heading - heading) >= 0) return o;                                          // already the lane going our way; otherwise the one across the center line
    const hw = o.edge.w / 2, off = 2 * Math.min(hw * 0.47, hw - 1.6);
    return { x: o.x + Math.cos(o.heading) * off, z: o.z - Math.sin(o.heading) * off, heading: o.heading + Math.PI };
  } });
  // group stays the same object for the whole game; the model inside it is swapped by setCar
  const p = phys.s, group = new THREE.Group(), fx = makeFx(ctx);
  const look2 = (c, trying) => dress(ctx.play?.save, c.id, c.design, trying);           // the shape recipe with the player's paint and plate
  let model = buildCarModel(ctx, spec, look2(kind)), frozen = false;
  group.add(model.group); scene.add(group);
  const audio = makeAudio(ctx); audio.setVoice(kind.id, spec.topSpeed * 0.84);
  const motion = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const calm = () => ctx.look && 'reducedMotion' in ctx.look ? !!ctx.look.reducedMotion : motion.matches;

  const camera = new THREE.PerspectiveCamera(60, 16 / 9, 0.45, 900);
  const cam = { yaw: p.heading, yawV: 0, y: p.y, limit: VIEWS[0].dist, view: 0, dist: VIEWS[0].dist, height: VIEWS[0].height, side: 0, shake: 0, fov: 60, snap: true, back: false };

  const state = { car: kind.id, frozen: false, x: p.x, y: p.y, z: p.z, heading: p.heading, speed: 0, steer: 0, braking: false, drifting: false, airborne: false, reversing: false, forward: 0, surface: 'road', mph: 0 };
  let message = null;
  const opts = ctx.play?.save ? ctx.play.save.options ||= {} : null;
  if (opts && opts.audio !== 2) { opts.audio = 2; delete opts.sound; if (opts.musicVolume === .5) delete opts.musicVolume; if (opts.engineVolume === .6) delete opts.engineVolume; } // saves from when music was louder and the engine started off
  const say = (t) => { try { ctx.look && ctx.look.hud && ctx.look.hud.message && ctx.look.hud.message(t, 1400); } catch (e) { /* no HUD yet */ } };
  const input = makeInput(ctx, {
    camera: () => { cam.view = (cam.view + 1) % VIEWS.length; },
    reset: () => { if (!frozen) phys.reset(); },
    horn: () => { if (!frozen) { const id = ctx.play?.save ? fitted(ctx.play.save, 'horn') : 'stock'; horn(audio.shared, id); ctx.play?.emit?.('horn', { id }); } },
    sound: () => { const on = audio.setOn(!audio.on); input.setSound(on); if (opts) { opts.sound = on; ctx.play.keep?.(); } },
  });
  // Sound is on unless the player turned it off. Browsers only allow it after the first key press or tap.
  Object.defineProperty(fx, 'soundOn', { get: () => audio.on });
  input.setSound(!opts || opts.sound !== false);
  const wake = () => { for (const t of WAKE) removeEventListener(t, wake, true); if (!opts || opts.sound !== false) input.setSound(audio.setOn(true)); };
  const WAKE = ['pointerdown', 'keydown', 'touchend']; for (const t of WAKE) addEventListener(t, wake, { capture: true, passive: true });

  if (ctx.play && ctx.play.on) ctx.play.on('sound', e => input.setSound(!!(e && e.on)));     // keeps the button right when music or a menu flips the switch
  // pose before and after the latest physics step, blended so motion is smooth at any frame rate
  const prev = { x: p.x, y: p.y, z: p.z, heading: p.heading, pitch: 0, roll: 0, wy: [0, 0, 0, 0] };
  const keep = () => { prev.x = p.x; prev.y = p.y; prev.z = p.z; prev.heading = p.heading; prev.pitch = p.pitch; prev.roll = p.roll; for (let i = 0; i < 4; i++) prev.wy[i] = p.wheelY[i]; };
  let acc = 0, spinAngle = 0, puffT = [0, 0, 0, 0], idleT = 0;
  const NONE = { throttle: 0, brake: 0, steer: 0, handbrake: true, lookBack: false };

  // How far along the line from a to b the first tall solid is (1 = clear).
  const sight = (ax, ay, az, bx, by, bz) => {
    let best = 1; const mx = (ax + bx) / 2, mz = (az + bz) / 2, r = Math.hypot(bx - ax, bz - az) / 2 + 1;
    for (const b of solids.near(mx, mz, r)) {
      if (b.h !== undefined && b.h < 1.1) continue;
      const c = Math.cos(b.rot || 0), s = Math.sin(b.rot || 0), pad = 0.45;
      const x0 = (ax - b.x) * c - (az - b.z) * s, z0 = (ax - b.x) * s + (az - b.z) * c, x1 = (bx - b.x) * c - (bz - b.z) * s, z1 = (bx - b.x) * s + (bz - b.z) * c;
      const hx = b.hx + pad, hz = b.hz + pad;
      if (Math.abs(x0) < hx && Math.abs(z0) < hz) continue;                  // the car itself is against it
      let t0 = 0, t1 = 1, ok = true;
      for (const [o, d, h] of [[x0, x1 - x0, hx], [z0, z1 - z0, hz]]) {
        if (Math.abs(d) < 1e-9) { if (Math.abs(o) > h) { ok = false; break; } continue; }
        let u = (-h - o) / d, v = (h - o) / d; if (u > v) { const w = u; u = v; v = w; }
        if (u > t0) t0 = u; if (v < t1) t1 = v; if (t0 > t1) { ok = false; break; }
      }
      if (!ok || t0 >= best) continue;
      if (b.h !== undefined && ay + (by - ay) * t0 > heightAt(b.x, b.z) + b.h + 0.4) continue;      // the line passes over the top
      best = t0;
    }
    return best;
  };

  const tmp = new THREE.Vector3(), view = { dist: 6.6, height: 2.55, look: 1.15 };
  const mood = { push: 0, air: 0, dip: 0, dipV: 0, squash: 0, squashV: 0, lean: 1 };          // boost, time in the air, and the bounce of a landing
  const placeCamera = (dt, pose, inp) => {
    const v0 = VIEWS[cam.view], cs = model.cam || 1, v = view; v.dist = v0.dist * cs; v.height = v0.height * (0.6 + 0.4 * cs) + (model.height - 1.52) * 0.35; v.look = v0.look + (model.height - 1.52) * 0.3;
    const still = calm(), k = clamp(p.speed / 36, 0, 1);
    // aim: behind the car, leaning toward where it is actually going when it slides
    let goal = pose.heading;
    if (p.speed > 4 && p.forward > 0) goal += clamp(wrap(Math.atan2(p.vx, p.vz) - pose.heading), -0.6, 0.6) * 0.5;
    if (cam.snap) { cam.yaw = goal; cam.yawV = 0; cam.y = pose.y; cam.limit = v.dist; cam.dist = v.dist; cam.height = v.height; cam.side = 0; }
    // a spring pulls the camera round: it trails a little, then catches up
    const stiff = 34 + 30 * k, damp = 2 * Math.sqrt(stiff) * 0.92;
    cam.yawV += (wrap(goal - cam.yaw) * stiff - cam.yawV * damp) * dt; cam.yaw = wrap(cam.yaw + cam.yawV * dt);
    const ease = 1 - Math.exp(-dt * 6);
    const rush = still ? 0 : clamp((p.speed - 26) / 18, 0, 1), up = still ? 0 : mood.air;
    cam.dist += (v.dist + (still ? 0 : 1.5 * k + 0.5 * rush + 0.9 * mood.push + 1.3 * up) - cam.dist) * ease; cam.height += (v.height + 0.25 * k - 0.2 * mood.push - 0.75 * up - cam.height) * ease;
    cam.y += (pose.y - cam.y) * (1 - Math.exp(-dt * 9));
    // look into the turn: slide the aim point toward the inside of the corner
    const into = clamp(-p.yawRate * 1.5 - p.steer * 0.5 * Math.min(1, p.speed / 8), -2.6, 2.6);
    cam.side += (into - cam.side) * (1 - Math.exp(-dt * 3.2));
    const back = inp.lookBack, yaw = back ? pose.heading + Math.PI : cam.yaw;
    const fx_ = Math.sin(yaw), fz_ = Math.cos(yaw), rx = -fz_, rz = fx_;
    const px = pose.x, py = cam.y + 1.25, pz = pose.z;
    const want = cam.dist, cx = px - fx_ * want, cz = pz - fz_ * want, cy = cam.y + cam.height;
    // stay out of buildings: pull in at once, drift back out slowly
    const clear = sight(px, py, pz, cx, cy, cz), side = Math.min(sight(px, py, pz, cx + rx * 0.7, cy, cz + rz * 0.7), sight(px, py, pz, cx - rx * 0.7, cy, cz - rz * 0.7));
    const room = Math.max(1.5, Math.min(clear, side + 0.08) * want - 0.3);
    if (room < cam.limit || cam.snap || back !== cam.back) cam.limit = Math.min(room, want); else cam.limit += (Math.min(room, want) - cam.limit) * (1 - Math.exp(-dt * 2.5));
    cam.back = back;
    const d = Math.min(cam.limit, want), squeeze = 1 - d / want;
    let x = px - fx_ * d, z = pz - fz_ * d, y = cam.y + cam.height + squeeze * 1.5 - (still ? 0 : mood.dip);
    if (!still && cam.shake > 0.002) { x += (Math.random() - 0.5) * cam.shake; y += (Math.random() - 0.5) * cam.shake; z += (Math.random() - 0.5) * cam.shake; }
    cam.shake *= Math.exp(-dt * 9);
    y = Math.max(y, heightAt(x, z) + 0.75, heightAt((x + px) / 2, (z + pz) / 2) + 0.9);
    camera.position.set(x, y, z);
    const ahead = back ? 0 : 1.6 + 2.2 * k, s = back ? 0 : cam.side;
    tmp.set(px + fx_ * ahead + rx * s, cam.y + v.look - squeeze * 0.3, pz + fz_ * ahead + rz * s);
    camera.lookAt(tmp);
    // wider at speed, and wide enough on a tall phone screen to see the street
    const el = ctx.el, asp = el && el.clientHeight ? el.clientWidth / el.clientHeight : camera.aspect;
    let fov = still ? 62 : 58 + 13 * Math.pow(k, 1.4) + 3 * rush + 10 * mood.push + 5 * up;
    if (asp < 1.25) fov = Math.min(96, 2 * Math.atan(Math.tan(fov * Math.PI / 360) * Math.min(1.9, 1.25 / asp)) * 180 / Math.PI);
    cam.fov += (fov - cam.fov) * (cam.snap ? 1 : 1 - Math.exp(-dt * (mood.push > 0.05 ? 7 : 4)));
    if (Math.abs(camera.fov - cam.fov) > 0.01 || Math.abs(camera.aspect - asp) > 1e-4) { camera.fov = cam.fov; camera.aspect = asp; camera.updateProjectionMatrix(); }
    cam.snap = false;
  };

  const pose = { x: p.x, y: p.y, z: p.z, heading: p.heading, pitch: 0, roll: 0 };
  const update = (dt) => {
    dt = Math.min(0.1, Math.max(0, dt || 0));
    const hud = ctx.look && ctx.look.hud, paused = !!(hud && hud.paused);
    const card = !!(ctx.trivia && ctx.trivia.cardOpen);
    input.block(paused || card || frozen);
    const inp = paused || frozen || card ? NONE : input.read();
    ctx.feel?.drive(dt, inp === NONE ? null : inp, p);                 // decides whether the boost key does anything, and empties the meter
    if (frozen && !paused) { p.vx = p.vz = 0; p.yawRate = 0; }
    if (!paused) {
      acc += dt; let n = 0;
      while (acc >= STEP && n < 14) { keep(); phys.step(inp); acc -= STEP; n++; }
      if (n === 14) acc = 0;
    }
    // things that happened during those steps
    for (const e of phys.events) {
      if (e.type === 'hit') { fx.sparks(e.x, heightAt(e.x, e.z), e.z, e.nx, e.nz, e.power); ctx.feel?.hit(e); audio.thump(e.power); cam.shake = Math.min(0.45, cam.shake + e.power * 0.028); }
      else if (e.type === 'land') { cam.shake = Math.min(0.3, cam.shake + e.power * 0.03); audio.thump(e.power * 0.6); const j = Math.min(1, e.power / 11); mood.dipV += 1.2 + 3.2 * j; mood.squashV -= 1.2 + 2.6 * j; fx.ring(e.x, heightAt(e.x, e.z), e.z, 6 + Math.round(8 * j), 0.5 + 0.6 * j); }
      else if (e.type === 'smash') { audio.smash(1); cam.shake = Math.min(0.2, cam.shake + 0.06); }
      else if (e.type === 'reset') { keep(); cam.snap = true; fx.clearTrails(); if (p.resets > 0) message = 'Back on the road'; }
    }
    phys.events.length = 0;
    if (message) { say(message); message = null; }

    // blend the last two physics poses
    const a = clamp(acc / STEP, 0, 1);
    pose.x = prev.x + (p.x - prev.x) * a; pose.y = prev.y + (p.y - prev.y) * a; pose.z = prev.z + (p.z - prev.z) * a;
    pose.heading = wrap(prev.heading + wrap(p.heading - prev.heading) * a);
    pose.pitch = prev.pitch + (p.pitch - prev.pitch) * a; pose.roll = prev.roll + (p.roll - prev.roll) * a;
    group.position.set(pose.x, pose.y, pose.z); group.rotation.set(0, pose.heading, 0);
    // looks only: the body leans and dives a little more than the springs say, squashes on a landing, and stretches in the air
    if (!paused && dt > 0) { const c = calm(), e = Math.min(dt, 0.033); mood.push += ((ctx.feel?.push || 0) - mood.push) * (1 - Math.exp(-dt * 8)); mood.air += ((p.airborne ? 1 : 0) - mood.air) * (1 - Math.exp(-dt * (p.airborne ? 3 : 7)));
      mood.dipV += (-90 * mood.dip - 13 * mood.dipV) * e; mood.dip += mood.dipV * e; mood.squashV += (-260 * mood.squash - 17 * mood.squashV) * e; mood.squash = c ? 0 : clamp(mood.squash + mood.squashV * e, -0.12, 0.08); mood.lean += ((c ? 1 : 1.4) - mood.lean) * e * 4; }
    model.body.rotation.set(-pose.pitch * (1 + (mood.lean - 1) * 0.5) - (calm() ? 0 : mood.push * 0.018), 0, pose.roll * mood.lean); model.body.scale.set(1 - mood.squash * 0.35, 1 + mood.squash, 1);
    spinAngle = (spinAngle + p.spinRate * (paused ? 0 : dt)) % (Math.PI * 2);
    const fxh = Math.sin(pose.heading), fzh = Math.cos(pose.heading), rxh = -fzh, rzh = fxh;
    const slideK = clamp((Math.abs(p.side) - 1.6) / 5, 0, 1), road = p.surface === 'road' || p.surface === 'walk', soft = p.surface === 'grass' || p.surface === 'dirt';
    let slideSound = 0;
    for (let i = 0; i < 4; i++) {
      const w = model.wheels[i], cr = phys.corner[i][0], cf = phys.corner[i][1], wy = prev.wy[i] + (p.wheelY[i] - prev.wy[i]) * a;
      w.pivot.position.y = w.own ? w.r + pose.pitch * w.own[1] + pose.roll * w.own[0] + wy : spec.wheelR + pose.pitch * cf - pose.roll * cr + wy;
      if (w.turns) w.pivot.rotation.y = -p.steer * (0.1 + (p.lock || 0) * 0.85);
      w.spin.rotation.x = w.r === spec.wheelR ? spinAngle : (w.at = ((w.at || 0) + p.spinRate * spec.wheelR / w.r * (paused ? 0 : dt)) % (Math.PI * 2));      // a bigger wheel turns slower
      if (paused) continue;
      // marks, smoke, dust
      const wx = pose.x + rxh * cr + fxh * cf, wz = pose.z + rzh * cr + fzh * cf, rear = i > 1, onGround = p.wheelOn[i] && !p.airborne;
      let strength = 0;
      if (onGround && road) strength = Math.max(slideK, rear && p.handbrake && p.speed > 3 ? 0.85 : 0, rear ? p.wheelspin * 0.8 : 0);
      else if (onGround && soft && p.speed > 2.5) strength = rear || slideK > 0.2 ? 0.3 + 0.5 * slideK : 0;
      fx.mark(i, wx, wz, pose.heading, strength, soft);
      if (road) slideSound = Math.max(slideSound, strength);
      const rate = !onGround ? 0 : road ? (strength > 0.25 && rear ? strength * (calm() ? 12 : 26) : 0) : soft && rear ? Math.min(20, p.speed * 0.9) + slideK * 12 : 0;
      puffT[i] += rate * dt;
      while (puffT[i] >= 1) { puffT[i] -= 1; (road ? fx.smoke : fx.dust)(wx, p.wheelGround[i], wz, p.vx, p.vz, road ? 0.6 + 0.4 * strength : 1); if (p.surface === 'grass' && p.speed > 7 && Math.random() < (calm() ? 0.15 : 0.55)) fx.leaf(wx, p.wheelGround[i], wz, p.vx, p.vz); }
    }
    model.lights(p.braking, p.reversing);
    if (model.turner) model.turner.rotation.y = model.wheels[0].pivot.rotation.y;
    if (model.spinner && !paused) model.spinner.rotation.y = (model.spinner.rotation.y + dt * (calm() ? 1 : 3 + Math.min(16, p.speed * 0.6))) % (Math.PI * 2);
    audio.update(dt, p, slideSound, paused);
    placeCamera(dt, pose, inp);
    fx.update(paused ? 0 : dt, camera);

    state.x = pose.x; state.y = pose.y; state.z = pose.z; state.heading = pose.heading; state.speed = p.speed; state.forward = p.forward; state.steer = p.steer;
    state.braking = p.braking; state.drifting = p.drifting || (p.handbrake && p.speed > 3); state.airborne = p.airborne; state.reversing = p.reversing; state.surface = p.surface; state.mph = p.speed * 2.23694; state.frozen = frozen; input.gear(p.reversing || p.forward < .8);
  };

  // Swap to another car from the garage, in place: same spot, same speed, new shape and handling.
  const setCar = (id) => {
    const next = carById(id);
    if (next === kind) return next.id;
    kind = next; spec = { ...SPEC, ...kind.spec };
    model.dispose(); model = buildCarModel(ctx, spec, look2(kind)); group.add(model.group);
    phys.setSpec(spec); audio.setVoice(kind.id, spec.topSpeed * 0.84); keep(); fx.clearTrails(); cam.snap = true; state.car = kind.id;
    try { if (ctx.play && ctx.play.save && ctx.play.save.car !== kind.id) { ctx.play.save.car = kind.id; ctx.play.keep(); } } catch (e) { console.warn('could not save the car choice', e); }
    return kind.id;
  };
  // New paint or a new plate on the car being driven: same car, rebuilt where it stands.
  const refit = () => { model.dispose(); model = buildCarModel(ctx, spec, look2(kind)); group.add(model.group); };
  // A model of any car for the garage screen. One is kept per car and handed out again, so nothing piles up.
  const shown = new Map();
  const preview = (id, trying = null) => {
    const c = carById(id);
    const want = JSON.stringify(look2(c, trying)); if (shown.has(c.id) && shown.get(c.id).want !== want) shown.get(c.id).group.userData.dispose();
    if (!shown.has(c.id)) { const m = buildCarModel(ctx, { ...SPEC, ...c.spec }, look2(c, trying)); m.want = want; m.group.userData.car = c.id; m.group.userData.dispose = () => { m.dispose(); shown.delete(c.id); }; shown.set(c.id, m); }
    return shown.get(c.id).group;
  };
  const freeze = (on) => { frozen = !!on; if (frozen) { p.vx = p.vz = 0; p.yawRate = 0; } state.frozen = frozen; };
  const placeAt = (x, z, heading) => { phys.place(x, z, heading === undefined ? p.heading : heading); keep(); fx.clearTrails(); cam.snap = true; state.x = p.x; state.y = p.y; state.z = p.z; state.heading = p.heading; state.speed = 0; };

  return {
    group, camera, state, update, cars: CARS, setCar, refit, preview, freeze, placeAt,
    get id() { return kind.id; }, get model() { return model; }, get spec() { return spec; },
    reset: (toSpawn) => phys.reset(toSpawn), physics: phys, input, fx,
    setSound: (v) => input.setSound(audio.setOn(v)), audio: audio.shared, sound: audio,
    setView: (n) => { cam.view = ((n | 0) % VIEWS.length + VIEWS.length) % VIEWS.length; },
  };
};
