// Stunt jumps: spins and flips in the air, a score for every big jump, a floating ring off the harbor pier, and eight goals with medals.
// In the air: steer to spin, tap the brake to flip. Both only start once the car has left the ground, so an ordinary bump stays an ordinary bump.
import { STUNTS, STUNT_PAY, MEDALS } from './races-data.js';
import { stuntRamps } from './races-spots.js';
const TAU = Math.PI * 2, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), FLIP = .68, FEET = 3.281, RING = { ahead: 24, up: 6.5, r: 4.1 };

export const makeStunts = (ctx, { save, tone, shout, say }) => {
  const { THREE, scene, play } = ctx, car = ctx.car.state, body = ctx.car.physics.s, ramps = stuntRamps(ctx.world.net), heightAt = (x, z) => ctx.world.heightAt(x, z) || 0;
  const harbor = ramps.find(r => r.id === 'harbor'), ring = harbor ? { x: harbor.x + harbor.tx * RING.ahead, z: harbor.z + harbor.tz * RING.ahead, y: RING.up } : null; let hoop = null, hoopT = 0, glow = 0;
  if (ring) { const pos = [], nor = [], col = [], c = new THREE.Color(), put = (g0, f) => { const g = g0.toNonIndexed(), n = g.attributes.position.count; pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); for (let i = 0; i < n; i++) { c.set(f(i, n)); col.push(c.r, c.g, c.b); } g.dispose(); g0.dispose(); };
    put(new THREE.TorusGeometry(RING.r + .35, .42, 8, 32), i => Math.floor(i / 6) % 4 < 2 ? '#d2161e' : '#fff8e6'); for (const s of [-1, 1]) { put(new THREE.CylinderGeometry(.12, .12, 5.4, 6).translate(s * 3.4, -5.6, 0), () => '#222'); put(new THREE.SphereGeometry(.95, 12, 8).scale(1, .8, 1).translate(s * 3.4, -9, 0), () => '#ffd60a'); } // striped ring on two yellow floats
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); hoop = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true })); hoop.position.set(ring.x, ring.y, ring.z); hoop.rotation.y = harbor.heading; hoop.visible = false; scene.add(hoop); }
  for (const r of ramps) play.pins.set('stunt:' + r.id, { x: r.x, z: r.z, color: '#1d9bf0', shape: 'star' });

  const st = { on: false, t: 0, x: 0, z: 0, spin: 0, last: 0, flip: 0, flips: 0, turning: false, brakeUp: false, steerUp: false, ringed: false, ramp: null, resets: 0, high: 0, wet: false, settle: 0, gx: 0 };
  const level = (g, v) => v >= g.goal[2] ? 3 : v >= g.goal[1] ? 2 : v >= g.goal[0] ? 1 : 0;
  const reach = (id, v, won) => { const g = STUNTS.find(s => s.id === id), m = save.stunts[id] ||= { best: 0, medal: 0 }; if (v > m.best) { m.best = Math.round(v * 100) / 100; st.dirty = true; } const l = level(g, v); if (l > m.medal) { won.push([g, l, STUNT_PAY[l] - STUNT_PAY[m.medal]]); m.medal = l; st.dirty = true; } };
  const pose = a => { const g = ctx.car.model.group, h = .75; g.rotation.x = a; g.position.set(0, h - h * Math.cos(a), -h * Math.sin(a)); };
  const land = racing => { const s = st, far = Math.hypot(car.x - s.x, car.z - s.z), feet = far * FEET, wet = body.surface === 'water', part = s.flip % TAU, off = Math.min(part, TAU - part), way = Math.abs(wrap(Math.atan2(body.vx, body.vz) - car.heading)), reset = body.resets !== s.resets || far > 130;
    s.on = false; if (s.turning) s.turning = false; if (reset) { pose(0); s.flip = 0; return; }
    if (off > .02) { s.settle = part > Math.PI ? TAU - part : -part; } else pose(0); if (part > TAU - .7) s.flips++;
    const rough = off > .7, clean = !wet && !rough && (way < .6 || way > 2.54) && body.speed > 4, spin = Math.abs(s.spin) * 180 / Math.PI, turned = spin >= 80 ? Math.round(spin / 90) * 90 : 0; if (rough && !wet) { body.vx *= .55; body.vz *= .55; tone(140, 50, .25, 0, 'sawtooth', .06); }
    if (s.t < .6 || far < 7 || s.high < .8) return; const pts = Math.round((s.t * 90 + feet * 2 + turned * 1.1 + s.flips * 260 + (s.ringed ? 300 : 0)) * (clean ? 1.5 : 1)); const won = [];
    if (!wet) { reach('far', feet, won); if (s.flips) reach('flip', !clean ? 1 : s.flips > 1 ? 3 : 2, won); if (clean && turned) reach('spin', spin >= 340 ? 360 : spin, won); if (s.ramp && s.ramp.id !== 'harbor' && (car.x - s.ramp.x) * s.ramp.tx + (car.z - s.ramp.z) * s.ramp.tz > 24) reach(s.ramp.id, clean ? s.flips ? 3 : 2 : 1, won); }
    reach('air', s.t, won); if (!wet || s.ringed) reach('score', pts, won); if (s.ringed) reach('ring', 1 + (s.flips ? 1 : 0) + (turned >= 180 ? 1 : 0), won);
    let coins = 0; for (const w of won) coins += w[2]; if (coins) play.earn(coins, 'stunt'); if (s.dirty) { s.dirty = false; play.keep(); }
    const list = [s.ringed ? 'Through the ring' : '', s.flips ? s.flips > 1 ? s.flips + ' flips' : 'Flip' : '', turned ? turned + ' spin' : '', `${Math.round(feet)} feet`, wet ? 'Splash' : clean ? 'Clean landing' : rough ? 'Rough landing' : ''].filter(Boolean).join(', ');
    if (!racing || s.flips || turned) shout(`${pts} points`, list, rough, 2.4); if (won.length) { const w = won.sort((a, b) => b[1] - a[1])[0]; say(`${MEDALS[w[1]]} medal: ${w[0].title}. +${coins} coins`, 3200); tone(660, 660, .1); tone(880, 1320, .3, .11); } else if (!racing) say(''); /* the points say it all: not a second message about the same jump */ play.emit('stunt', { points: pts, far, air: s.t, spin: turned, flips: s.flips, clean, ring: s.ringed }); };

  const tapped = () => (body.braking || body.reversing) && !body.throttle && !body.handbrake; // the brake itself: gas while flying backward also counts as braking to the physics
  const update = (dt, racing) => { const s = st;
    if (hoop && (hoopT -= dt) <= 0) { hoopT = .5; hoop.visible = Math.hypot(car.x - ring.x, car.z - ring.z) < 320; } if (glow > 0) { glow -= dt; hoop.scale.setScalar(1 + .12 * Math.max(0, Math.sin(glow * 9)) * (ctx.look.reducedMotion ? 0 : 1)); }
    if (!car.airborne || ctx.car.state.frozen) { if (s.on) { if (Math.hypot(car.x - s.gx, car.z - s.gz) > 12) { s.on = false; s.flip = 0; pose(0); } else land(racing); } if (s.settle) { s.settle *= Math.exp(-14 * dt); if (Math.abs(s.settle) < .02) { s.settle = 0; s.flip = 0; } pose(s.settle); } return; }
    if (!s.on) { Object.assign(s, { on: true, t: 0, x: car.x, z: car.z, spin: 0, last: car.heading, flip: 0, flips: 0, turning: false, brakeUp: !tapped(), steerUp: Math.abs(body.steer) < .3, ringed: false, resets: body.resets, high: 0, ramp: ramps.find(r => Math.hypot(r.x - car.x, r.z - car.z) < 12) || null, settle: 0, gx: car.x, gz: car.z, gy: car.y }); pose(0); }
    s.t += dt; s.high = Math.max(s.high, car.y - heightAt(car.x, car.z)); const d = wrap(car.heading - s.last); s.last = car.heading; s.spin += d; if (body.resets !== s.resets || Math.hypot(car.x - s.gx, car.z - s.gz) > 12) { s.on = false; pose(0); return; } // put back on the road, or sent somewhere else
    const up = s.high > .7 && s.t > .06; if (Math.abs(body.steer) < .3) s.steerUp = true; const hit = tapped(); if (!hit) s.brakeUp = true;
    if (up && s.steerUp && Math.abs(body.steer) > .5) { const want = -Math.sign(body.steer) * 7.2; body.yawRate += (want - body.yawRate) * (1 - Math.exp(-7 * dt)); } else if (up && Math.abs(s.spin) > .5) { const off = wrap(Math.atan2(body.vx, body.vz) - car.heading), to = Math.abs(off) > Math.PI / 2 ? wrap(off + Math.PI) : off; body.yawRate += (to * 6 - body.yawRate) * (1 - Math.exp(-9 * dt)); } // let go and it straightens up, forward or backward
    if (up && hit && s.brakeUp && !s.turning) { s.turning = true; s.brakeUp = false; tone(300, 700, .3, 0, 'sine', .05); }
    if (s.turning) { const was = Math.floor(s.flip / TAU); s.flip += TAU / FLIP * dt; if (Math.floor(s.flip / TAU) > was) { s.flips++; s.flip = s.flips * TAU; s.turning = false; } pose(-s.flip); }
    // through the ring: the car crosses its plane inside it
    if (ring && s.ramp === harbor && !s.ringed) { const a = (s.gx - ring.x) * harbor.tx + (s.gz - ring.z) * harbor.tz, b = (car.x - ring.x) * harbor.tx + (car.z - ring.z) * harbor.tz; if (a < 0 && b >= 0) { const side = (car.x - ring.x) * harbor.tz - (car.z - ring.z) * harbor.tx, y = car.y + .7 - ring.y; if (side * side + y * y < RING.r * RING.r) { s.ringed = true; glow = 1.2; tone(880, 880, .1); tone(1320, 1760, .3, .1); } } } s.gx = car.x; s.gz = car.z; };
  const list = () => STUNTS.map(g => { const m = save.stunts[g.id] || {}; return { id: g.id, title: g.title, text: typeof g.text === 'string' ? g.text : '', steps: g.steps || (Array.isArray(g.text) ? g.text : g.goal.map(v => v + g.unit)), counts: !g.steps && !Array.isArray(g.text), best: m.best || 0, medal: m.medal || 0, unit: g.unit, ramp: g.ramp && ramps.some(r => r.id === g.ramp) ? g.ramp : '' }; });
  // put the car at the start of a ramp's run-up, or draw the way there
  const goTo = id => { const r = ramps.find(o => o.id === id); if (!r || play.busy) { say('Finish what you are doing first'); return false; } const run = r.pier ? 96 : 104; ctx.car.placeAt(r.x - r.tx * run, r.z - r.tz * run, r.heading); say('Flat out. In the air: steer to spin, tap the brake to flip', 4200); return true; };
  return { update, list, goTo, ramps, state: st, ring };
};
