// The wanted meter and the patrol cars. Trouble (smashing, crashing, blocking traffic) raises heat: 0 to 5 stars.
// Patrol cars come along the streets, chase, block, and nudge. Get out of their sight and the heat cools.
// The meter always says what is going on: "They see you," then "Keep going" while the call is fresh, then "Hiding" with a green bar that fills until the next star goes out.
// It is meant to be escapable: a warning comes before the first star, the patrol cars tire in a long chase, and a fine never takes more than a quarter of the coins.
// Trivia is the way out: a right answer during a chase drops a star, the chase itself raises answer arches to shake them off,
// and being pulled over (boxed in and nearly stopped for 3 seconds) is a pop quiz: right answers clear the stars, wrong ones cost coins.
// buildCops(ctx) returns { stars, heat, clear(), setHeat(n), enabled, cars, update }.
// The patrol car is an original design from traffic-models.js: navy and white with a gold band and a light bar. No lettering, no badges.
import { circleBox } from './car-physics.js';

const MAX = 5, WANT = [0, 1, 2, 2, 3, 4], CATCH = 3, TAU = Math.PI * 2;
const wrap = a => { a %= TAU; return a > Math.PI ? a - TAU : a < -Math.PI ? a + TAU : a; }, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const CSS = `
.hud .wanted{position:absolute;right:max(env(safe-area-inset-right),calc(var(--u)*.8));top:calc(max(env(safe-area-inset-top),var(--u)*.8) + var(--u)*10.7);width:calc(var(--u)*9.4);padding:calc(var(--u)*.25) calc(var(--u)*.3) calc(var(--u)*.35);background:#111;border:calc(var(--u)*.3) solid #111;border-radius:calc(var(--u)*.8);box-shadow:0 calc(var(--u)*.3) 0 rgba(17,17,17,.4);opacity:0;transition:opacity .3s;text-align:center;white-space:nowrap}
.hud .wanted.on{opacity:1}
.hud .wanted b{display:inline-block;font-weight:400;font-size:calc(var(--u)*1.45);line-height:1;color:#4a4d55;width:calc(var(--u)*1.55)}
.hud .wanted b.lit{color:#ffd60a}
.hud .wanted.lost b.lit{animation:wanted-fade 1.6s ease-in-out infinite}
.hud .wanted i{display:block;height:calc(var(--u)*.45);margin-top:calc(var(--u)*.2);border-radius:99px;background:#33363d;overflow:hidden}
.hud .wanted i s{display:block;height:100%;width:100%;background:#d2161e;transform-origin:0 50%;transform:scaleX(0)}
.hud .wanted.hide i s{background:#58c93f}.hud.touch .wanted small{font-size:14px}
.hud .wanted small{display:block;white-space:normal;font:700 calc(var(--u)*.95)/1.1 system-ui,sans-serif;color:#fff;margin-top:calc(var(--u)*.2);min-height:calc(var(--u)*1.05)}
@keyframes wanted-fade{50%{opacity:.45}}
@media (prefers-reduced-motion:reduce){.hud .wanted{transition:none}.hud .wanted.lost b.lit{animation:none;color:#fff3b8}}
`;

export const buildCops = ctx => {
  const traffic = ctx.traffic; if (!traffic?.graph) throw new Error('cops need the traffic lanes');
  const { THREE, scene, solids } = ctx, play = ctx.play, graph = traffic.graph, world = ctx.world, heightAt = world.heightAt;
  const group = new THREE.Group(); group.name = 'cops'; scene.add(group);
  const M = traffic.models.mesh('patrol', MAX), K = M.kind, paint = traffic.models.patrolPaint; group.add(M.mesh);
  const rnd = ctx.random(4417), calm = () => !!ctx.look?.reducedMotion, hud = ctx.look?.hud, say = (t, ms) => { try { hud?.message?.(t, ms); } catch { /* no HUD */ } };
  let heat = 0, stars = 0, enabled = true, time = 0, unseen = 0, seen = false, caught = 0, grace = 0, alert = 0, quiz = false, spawnT = 0, gateT = 8, gateBusy = false, told = false, shownStars = -1, shownLost = null, shownBar = -1, shownNote = '', shownHide = false, chaseT = 0, riseT = 0, warned = false;
  const last = { x: 0, z: 0 };

  // ---- the wanted meter: one element on the HUD, under the minimap ----
  let meter = null, barEl = null, noteEl = null, starEls = [];
  if (hud?.el) { if (!document.getElementById('wanted-css')) { const s = document.createElement('style'); s.id = 'wanted-css'; s.textContent = CSS; document.head.append(s); }
    meter = document.createElement('div'); meter.className = 'wanted'; meter.setAttribute('role', 'status'); meter.setAttribute('aria-label', 'Not wanted');
    meter.innerHTML = '<b aria-hidden="true">\u2605</b>'.repeat(5) + '<i aria-hidden="true"><s></s></i><small></small>'; hud.el.append(meter); starEls = [...meter.querySelectorAll('b')]; barEl = meter.querySelector('s'); noteEl = meter.querySelector('small'); }
  const showMeter = () => { if (!meter) return; const lost = stars > 0 && !seen && unseen > 2.5, hide = lost && caught <= .4, bar = Math.round((hide ? 1 - clamp(heat - stars, 0, 1) : clamp(caught / CATCH, 0, 1)) * 20), note = quiz ? 'Pop quiz!' : caught > .4 ? 'Boxed in! Drive off' : lost ? 'Hiding. Stay away' : seen ? 'They see you' : stars ? 'Keep going' : '';
    if (hide !== shownHide) { shownHide = hide; meter.classList.toggle('hide', hide); }
    if (stars !== shownStars) { shownStars = stars; meter.classList.toggle('on', stars > 0); meter.setAttribute('aria-label', stars ? 'Wanted level ' + stars + ' of 5' : 'Not wanted'); starEls.forEach((b, i) => b.classList.toggle('lit', i < stars)); }
    if (lost !== shownLost) { shownLost = lost; meter.classList.toggle('lost', lost); }
    if (bar !== shownBar) { shownBar = bar; barEl.style.transform = 'scaleX(' + bar / 20 + ')'; }
    if (note !== shownNote) { shownNote = note; noteEl.textContent = note; } };

  // ---- the patrol cars ----
  const mk = id => { const c = { id, on: false, patrol: true, kind: 'patrol', x: 0, y: 0, z: 0, heading: 0, speed: 0, pitch: 0, roll: 0, dive: 0, hx: K.hx, hz: K.hz, kx: 0, kz: 0, route: null, ri: 0, think: 0, slow: 0, rev: 0, lost: 0, leaving: false, sees: false, brake: 0, inS: false, tx: 0, tz: 0, wander: 0,
    box: { x: 0, z: 0, hx: K.hx, hz: K.hz, rot: 0, h: 1.05, car: true, patrol: true, onHit: null }, pin: { x: 0, z: 0, color: '#2b6cff', shape: 'dot', edge: false }, rings: [{ x: 1e6, z: 1e6, r: K.hx + .25, vx: 0, vz: 0 }, { x: 1e6, z: 1e6, r: K.hx + .25, vx: 0, vz: 0 }] };
    c.box.onHit = (speed, vx, vz) => rammed(c, vx, vz); c.box.owner = c; traffic.obstacles.push(c.rings[0], c.rings[1]); return c; };
  const cars = Array.from({ length: MAX }, (_, i) => mk(i));
  const active = () => { let n = 0; for (const c of cars) if (c.on && !c.leaving) n++; return n; };
  const settle = c => { const s = Math.sin(c.heading), k = Math.cos(c.heading), f = heightAt(c.x + s * 1.3, c.z + k * 1.3), b = heightAt(c.x - s * 1.3, c.z - k * 1.3), l = heightAt(c.x + k * .7, c.z - s * .7), r = heightAt(c.x - k * .7, c.z + s * .7); c.y = (f + b + l + r) / 4; c.pitch = Math.atan2(f - b, 2.6); c.roll = Math.atan2(l - r, 1.4); };
  const drop = c => { c.on = false; c.leaving = false; if (c.inS) { solids.remove(c.box); c.inS = false; } c.rings[0].x = c.rings[1].x = 1e6; play?.pins?.delete('cop' + c.id); };
  const spot = {};
  const arrive = ps => { // a new patrol car, somewhere down the street where the player cannot see it
    const c = cars.find(q => !q.on); if (!c) return;
    const m = traffic.motion, v = m?.v || 0, dir = m ? Math.atan2(m.dx, m.dz) : ps.heading; // ahead means where the player is going, and farther off the faster they go
    for (let k = 0; k < 8; k++) { const a = k < 4 ? dir + (rnd() - .5) * (2.4 - Math.min(1.2, v * .03)) : rnd() * TAU, r = (k < 4 ? 95 + v * 2.5 : 95) + rnd() * 90, x = ps.x + Math.sin(a) * r, z = ps.z + Math.cos(a) * r; if (!graph.near(x, z, spot) || spot.d > 50 || !traffic.unseen(spot.x, spot.z)) continue;
      let room = true; for (const o of traffic.cars) if (Math.hypot(o.x - spot.x, o.z - spot.z) < 12) { room = false; break; } for (const o of cars) if (o.on && Math.hypot(o.x - spot.x, o.z - spot.z) < 12) room = false; if (!room) continue;
      c.on = true; c.leaving = false; c.x = spot.x; c.z = spot.z; c.heading = spot.heading; c.speed = 8; c.kx = c.kz = 0; c.route = null; c.think = 0; c.slow = c.rev = c.lost = c.dive = 0; c.sees = false; settle(c); return; } };

  // ---- heat ----
  const setStars = () => { const n = Math.min(5, Math.floor(heat + 1e-6)); if (n === stars) return; const up = n > stars; stars = n; play?.emit('stars', { n });
    if (up && !told) { told = true; say('Wanted! Get out of sight of the blue dots', 4200); } else if (up) say(n > 1 ? n + ' stars. More patrol cars' : 'Wanted! Get out of sight', 1800); else if (!n && !quiz) say('You lost them', 2000); };
  // trouble is called in: for a while the patrol cars know where the player is, seen or not
  const report = () => { const ps = ctx.car?.state; alert = Math.max(alert, chaseT > 40 ? 3 : 6); if (ps && !seen) { last.x = ps.x; last.z = ps.z; } };
  const warm = n => { if (!enabled || quiz || grace > 0) return; if (stars) n *= .5; heat = clamp(heat + n, 0, riseT > 0 ? Math.max(heat, stars + .9) : 5); /* bumps on the run count half, and stars come one at a time */ const was = stars; if (!stars && heat >= 1 && !warned) heat = .95; /* never a star without a warning first */ setStars(); if (stars > was) riseT = 18; if (stars) report(); else if (heat > .6 && !warned) { warned = true; if (!play?.busy) say('Easy! More smashing and the patrol cars come', 2800); } };
  const watched = () => seen ? 1.6 : 1; let budget = .4;
  const offs = [
    play?.on('smash', () => { const n = Math.min(budget, (stars ? .1 : .07) * watched()); budget -= n; warm(n); }), // a whole fence going down at once counts as one bit of trouble
    play?.on('crash', e => warm((e?.car?.patrol ? .7 : clamp((e?.power || 6) / 40, .15, .5)) * watched())),
    play?.on('honked', () => warm(.05)),
    play?.on('answer', e => { if (e?.right && stars > 0 && !quiz) { heat = Math.max(0, heat - 1); setStars(); if (stars) say('Right answer: one star gone', 1800); } }),
  ];

  // ---- pulled over: the pop quiz ----
  const pulledOver = async () => {
    if (quiz) return; quiz = true; caught = 0; const had = Math.max(1, stars), trivia = ctx.trivia; let lost = 0, right = 0, asked = 0;
    for (const c of cars) c.speed = 0;
    try { if (trivia?.question && trivia?.card) for (let k = 0; k < Math.ceil(had / 2); k++) { // one question for every two stars
      const q = trivia.question({ level: clamp(had, 1, 5) }); if (!q) break; const res = await Promise.race([trivia.card({ question: q, title: k ? 'Pop quiz: one more' : 'Pulled over! Pop quiz', skip: 'Skip and pay the fine' }), new Promise(done => setTimeout(done, 120000, null))]); if (res == null) break; asked++;
      if (res?.right) right++; else lost += 15 + 5 * had; } } catch (e) { console.warn('pop quiz failed', e); }
    if (!asked && !(trivia?.question && trivia?.card)) lost = 15 + 5 * had; // no questions to ask: a plain fine
    lost = Math.min(lost, Math.ceil((play?.save?.coins ?? 0) / 4)); if (lost > 0) play?.earn?.(-lost, 'busted');
    heat = 0; setStars(); grace = 8; unseen = 0; for (const c of cars) if (c.on) c.leaving = true;
    play?.emit('busted', { lost, right, asked });
    say(!asked ? 'Busted! Fine: ' + lost + ' coins' : lost ? 'Fine: ' + lost + ' coins. Back on the road' : right === asked ? 'All correct! Free to go' : 'Let off with a warning', 2600);
    try { ctx.car?.reset?.(); } catch { /* stay put */ }
    quiz = false; };
  // arches to shake them off, when nothing else is asking questions
  const shake = ps => { const trivia = ctx.trivia; if (!trivia?.gates || !trivia?.question || play?.busy || trivia.active || trivia.cardOpen || trivia.asking) return;
    // straight ahead on this street if there is room, else the next good street in front of the car; with neither, it waits for a better moment
    const ahead = p => { const dx = p.x - ps.x, dz = p.z - ps.z, d = Math.hypot(dx, dz) || 1; return (dx * Math.sin(ps.heading) + dz * Math.cos(ps.heading)) / d > .75; };
    const at = trivia.arches?.find(ps, { n: 4, strict: true }) || trivia.arches?.find(ps, { n: 4 }); if (!at || !ahead(at)) return;
    try { const q = trivia.question({ level: clamp(stars, 1, 5) }); if (!q) return; gateBusy = true; say('Shake them off: drive through the right answer', 2600);
      Promise.resolve(trivia.gates({ question: q, at: { x: at.x, z: at.z }, seconds: 40, title: 'Shake them off' })).catch(() => {}).finally(() => { gateBusy = false; gateT = 20; }); } catch { gateBusy = false; } };

  // ---- hits ----
  function rammed(c, vx, vz) { // the player drove into a patrol car
    const ps = ctx.car?.state; if (!ps || !c.on) return false; const dx = c.x - ps.x, dz = c.z - ps.z, d = Math.hypot(dx, dz) || 1, nx = dx / d, nz = dz / d, closing = (vx - Math.sin(c.heading) * c.speed) * nx + (vz - Math.cos(c.heading) * c.speed) * nz;
    if (closing < 1.5 || vx * nx + vz * nz < 1.5) return false; /* a patrol car running into the player is not the player's crash */ const j = Math.min(11, closing * .6); c.kx += nx * j; c.kz += nz * j; c.speed *= .5; play?.emit('crash', { x: c.x, z: c.z, power: closing, car: c }); return false; }
  const solid = b => !b.car && !(b.h < .3) && !(b.onHit && Math.max(b.hx, b.hz) < .45);
  const collide = (c, ps) => { let hard = false; const s = Math.sin(c.heading), k = Math.cos(c.heading);
    for (const b of solids.near(c.x, c.z, c.hz + 1.5)) { if (!solid(b)) continue; for (const o of [c.hz * .55, -c.hz * .55]) { const h = circleBox(c.x + s * o, c.z + k * o, c.hx, b); if (!h) continue; c.x += h.nx * h.pen; c.z += h.nz * h.pen;
      const into = -(s * h.nx + k * h.nz) * Math.sign(c.speed || 1); if (into > .3) { c.speed *= 1 - Math.min(.9, into * .5); hard = true; } c.heading = wrap(c.heading + clamp((k * o * h.nx - s * o * h.nz) * h.pen * .2, -.06, .06)); } }
    const rr = c.hx + .95;
    for (const list of [traffic.cars, traffic.parked, cars]) for (const o of list) { if (o === c || !o.on || o.hidden) continue; const dx = o.x - c.x, dz = o.z - c.z; if (dx * dx + dz * dz > 30) continue;
      const os = Math.sin(o.heading), ok = Math.cos(o.heading);
      for (const a of [c.hz * .55, -c.hz * .55]) for (const b of [o.hz * .55, -o.hz * .55]) { const ex = o.x + os * b - c.x - s * a, ez = o.z + ok * b - c.z - k * a, d2 = ex * ex + ez * ez; if (d2 >= rr * rr) continue; const d = Math.sqrt(d2) || .01, nx = ex / d, nz = ez / d;
        c.x -= nx * (rr - d); c.z -= nz * (rr - d); const vn = (s * c.speed - os * o.speed) * nx + (k * c.speed - ok * o.speed) * nz; if (vn > 2 && !o.patrol) traffic.shove(o, os * o.speed + nx * vn * .6, ok * o.speed + nz * vn * .6, (ok * b * nx - os * b * nz) * vn * .08); if (vn > 1) { c.speed *= .7; hard = true; } } }
    // the player: a nudge, never a squeeze
    const ph = ps.heading, pss = Math.sin(ph), pk = Math.cos(ph), pr = c.hx + .9, body = ctx.car?.physics?.s;
    for (const a of [c.hz * .55, -c.hz * .55]) for (const b of [1.12, 0, -1.12]) { const ex = ps.x + pss * b - c.x - s * a, ez = ps.z + pk * b - c.z - k * a, d2 = ex * ex + ez * ez; if (d2 >= pr * pr) continue; const d = Math.sqrt(d2) || .01, nx = ex / d, nz = ez / d;
      c.x -= nx * (pr - d); c.z -= nz * (pr - d); const pv = ps.forward ?? ps.speed ?? 0, vn = (s * c.speed - pss * pv) * nx + (k * c.speed - pk * pv) * nz;
      if (vn > 1.5 && body && !quiz) { const j = Math.min(5, vn * .45); body.vx += nx * j; body.vz += nz * j; c.speed *= .55; hard = true; } else if (vn > 0) c.speed *= .8; }
    return hard; };

  // ---- driving ----
  const steerTo = (c, tx, tz, vmax, dt) => {
    const dx = tx - c.x, dz = tz - c.z, L = Math.hypot(dx, dz) || 1, aim = wrap(Math.atan2(dx, dz) - c.heading);
    if (c.rev > 0) { c.rev -= dt; c.speed += clamp(-3.5 - c.speed, -9 * dt, 9 * dt); c.heading = wrap(c.heading + clamp(aim, -1, 1) * Math.abs(c.speed) / 5.5 * dt); c.brake = 1; return; }
    const bend = Math.abs(2 * Math.sin(aim) / L), vt = Math.min(vmax, Math.sqrt(7 / Math.max(bend, .004)), Math.abs(aim) > 1.2 ? 5 : 99), dv = vt - c.speed, a = dv > 0 ? Math.min(dv / dt, 5.5) : Math.max(dv / dt, -12);
    c.speed = Math.max(0, c.speed + a * dt); c.brake = a < -2 ? 1 : 0; c.dive += (clamp(a, -9, 4) * .006 - c.dive) * Math.min(1, dt * 6);
    const yaw = clamp(2 * c.speed * Math.sin(aim) / L, -Math.min(c.speed / 5.5, 7.5 / Math.max(c.speed, 1)), Math.min(c.speed / 5.5, 7.5 / Math.max(c.speed, 1))); c.heading = wrap(c.heading + yaw * dt); };
  const follow = (c, reach) => { const r = c.route; if (!r || !r.length) return false; while (c.ri < r.length - 1 && Math.hypot(r[c.ri][0] - c.x, r[c.ri][1] - c.z) < reach) c.ri++; c.tx = r[c.ri][0]; c.tz = r[c.ri][1]; return true; };
  const drive = (c, dt, ps, i) => {
    const dx = ps.x - c.x, dz = ps.z - c.z, d = Math.hypot(dx, dz), pv = ps.forward ?? ps.speed ?? 0;
    if ((c.think -= dt) <= 0) { c.think = .8 + i * .13; c.sees = !c.leaving && d < 95 && (d < 16 || traffic.sight(c.x, c.z, ps.x, ps.z));
      if (c.leaving) { if (!c.route || c.ri >= c.route.length - 1) { const a = rnd() * TAU; c.route = graph.route(c.x, c.z, c.x + Math.sin(a) * 160, c.z + Math.cos(a) * 160, { heading: c.heading }); c.ri = 0; } }
      else if (seen || unseen < 2.5) { c.route = graph.route(c.x, c.z, ps.x, ps.z, { heading: c.heading }); c.ri = 0; }                // after the player
      else if (!c.route || c.ri >= c.route.length - 1 || (c.wander -= 1) < 0) { c.wander = 6; const a = rnd() * TAU, r = rnd() * 70; c.route = graph.route(c.x, c.z, last.x + Math.sin(a) * r, last.z + Math.cos(a) * r, { heading: c.heading }); c.ri = 0; } } // looking around where the player was last seen
    let vmax = c.leaving ? 10 : seen || unseen < 2.5 ? (15.5 + 2.3 * stars) * (1 - clamp((chaseT - 40) / 200, 0, .25)) : 11, tx = c.x + Math.sin(c.heading) * 10, tz = c.z + Math.cos(c.heading) * 10;
    if (c.sees && d < 30 && !c.leaving) { // close and in view: straight at the player, or a little ahead to cut them off
      const lead = (i % 2 && stars >= 3 ? 1.5 : .25) * Math.min(1.5, d / 14); tx = ps.x + Math.sin(ps.heading) * pv * lead; tz = ps.z + Math.cos(ps.heading) * pv * lead;
      const hs = Math.sin(ps.heading), hc = Math.cos(ps.heading), back = dx * hs + dz * hc, side = dx * hc - dz * hs;                  // where the player is from here: ahead, and across
      if (back > 2 && d < 20 && pv > 5) { const o = Math.abs(side) > .5 ? -Math.sign(side) : i % 2 ? 1 : -1; tx += hc * o * 3.4; tz -= hs * o * 3.4; } // right behind: hang off one corner, not in front of the camera
      if (d < 11) vmax = Math.min(vmax, Math.max(0, pv + (d - 5.2) * 1.6));                                                           // settle in beside them instead of plowing through
    } else if (follow(c, 6 + c.speed * .45)) { tx = c.tx; tz = c.tz; if (c.ri >= c.route.length - 1 && Math.hypot(tx - c.x, tz - c.z) < 7) vmax = Math.min(vmax, 3); }
    steerTo(c, tx, tz, quiz ? 0 : vmax, dt);
    const s = Math.sin(c.heading), k = Math.cos(c.heading); c.x += (s * c.speed + c.kx) * dt; c.z += (k * c.speed + c.kz) * dt; const kd = Math.exp(-4 * dt); c.kx *= kd; c.kz *= kd;
    const hard = collide(c, ps);
    // boxed in or wedged: back out
    if (!quiz && c.rev <= 0 && Math.abs(c.speed) < 1.2 && !(d < 9 && pv < 3)) { if ((c.slow += dt) > 1.4 || (hard && c.slow > .5)) { c.slow = 0; c.rev = 1.1; c.lost += 1; } } else if (Math.abs(c.speed) > 3) { c.slow = 0; c.lost = Math.max(0, c.lost - dt * .3); }
    if (!(c.x === c.x && c.z === c.z) || c.lost > 6) { if (traffic.unseen(c.x, c.z) || !(c.x === c.x)) drop(c); else c.lost = 4; }
  };

  // ---- siren: a slow two-tone wail, only while the player's sound is on. It fades by itself if the game stops updating. ----
  let sir = null;
  const siren = near => { const on = !!ctx.car?.fx?.soundOn; if (!sir) { if (!on || near > 200) return; const ac = traffic.audio(); if (!ac) return;
      const o = ac.createOscillator(), lfo = ac.createOscillator(), depth = ac.createGain(), lp = ac.createBiquadFilter(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = 640; lfo.frequency.value = .42; depth.gain.value = 130; lfo.connect(depth); depth.connect(o.frequency);
      lp.type = 'lowpass'; lp.frequency.value = 1500; g.gain.value = 0; o.connect(lp); lp.connect(g); g.connect(ac.destination); o.start(); lfo.start(); sir = { ac, g }; }
    const t = sir.ac.currentTime, vol = on && near < 200 ? .03 / (1 + near / 22) : 0; sir.g.gain.cancelScheduledValues(t); sir.g.gain.setTargetAtTime(vol, t, .1); sir.g.gain.setTargetAtTime(0, t + .4, .12); };

  const draw = (c, n, left, right) => { const a = M.mesh.instanceMatrix.array, o = n * 16, sh = Math.sin(c.heading), ch = Math.cos(c.heading), p = -(c.pitch + c.dive), sp = Math.sin(p), cp = Math.cos(p), sr = Math.sin(c.roll), cr = Math.cos(c.roll);
    a[o] = cr * ch + sr * sp * sh; a[o + 1] = sr * cp; a[o + 2] = -cr * sh + sr * sp * ch; a[o + 3] = 0; a[o + 4] = -sr * ch + cr * sp * sh; a[o + 5] = cr * cp; a[o + 6] = sr * sh + cr * sp * ch; a[o + 7] = 0;
    a[o + 8] = cp * sh; a[o + 9] = -sp; a[o + 10] = cp * ch; a[o + 11] = 0; a[o + 12] = c.x; a[o + 13] = c.y; a[o + 14] = c.z; a[o + 15] = 1;
    const pa = M.paint.array, la = M.lamp.array; pa[n * 3] = paint[0]; pa[n * 3 + 1] = paint[1]; pa[n * 3 + 2] = paint[2]; la[n * 3] = c.brake; la[n * 3 + 1] = left; la[n * 3 + 2] = right; };

  const update = (dt, ps) => {
    if (!(dt > 0) || !ps) return; dt = Math.min(dt, .05); time += dt; if (grace > 0) grace -= dt; if (riseT > 0) riseT -= dt; if (stars) chaseT += dt; else if (chaseT) chaseT = 0; if (heat < .2) warned = false; if (alert > 0) alert -= dt; budget = Math.min(.4, budget + .25 * dt);
    // who can see the player
    seen = false; let near = 1e9, close = 1e9;
    for (const c of cars) if (c.on && !c.leaving) { const d = Math.hypot(c.x - ps.x, c.z - ps.z); if (c.sees) { seen = true; if (d < near) near = d; } if (d < close) close = d; }
    if (seen || alert > 0) { unseen = 0; last.x = ps.x; last.z = ps.z; } else unseen += dt;
    if (!quiz) { // heat cools unless a patrol car is watching
      if (stars < 1) heat = Math.max(0, heat - .035 * dt); else if (!seen && unseen > 2.5) heat = Math.max(0, heat - .22 * dt); setStars();
      const pv = Math.abs(ps.forward ?? ps.speed ?? 0); if (stars > 0 && close < 7.5 && pv < 2.3) { caught += dt; if (caught >= CATCH) pulledOver(); } else caught = Math.max(0, caught - dt * 1.5);
      if (stars > 0 && !gateBusy && (gateT -= dt) <= 0) { gateT = 5; shake(ps); } if (!stars) gateT = Math.min(gateT, 8); }
    // arrivals and departures
    if (enabled && !quiz && (spawnT -= dt) <= 0) { spawnT = .5; const want = WANT[stars]; if (active() < want) arrive(ps);
      for (const c of cars) if (c.on) { if (!stars && !c.leaving) c.leaving = true; else if (stars && c.leaving && active() < want) c.leaving = false; if (c.leaving && Math.hypot(c.x - ps.x, c.z - ps.z) > 60 && traffic.unseen(c.x, c.z)) drop(c); } }
    // drive, collide, draw
    let n = 0; const wave = .5 + .5 * Math.sin(time * TAU * .8), still = calm();
    for (let i = 0; i < MAX; i++) { const c = cars[i]; if (!c.on) continue; drive(c, dt, ps, i); if (!c.on) continue; settle(c);
      const d2 = (c.x - ps.x) * (c.x - ps.x) + (c.z - ps.z) * (c.z - ps.z), b = c.box;
      if (d2 < 4900) { if (!c.inS) { b.x = c.x; b.z = c.z; b.rot = c.heading; solids.add(b); c.inS = true; } else solids.move(b, c.x, c.z, c.heading); } else { if (c.inS) { solids.remove(b); c.inS = false; } b.x = c.x; b.z = c.z; b.rot = c.heading; }
      const s = Math.sin(c.heading), k = Math.cos(c.heading), o = c.hz * .55, vx = s * c.speed, vz = k * c.speed; c.rings[0].x = c.x + s * o; c.rings[0].z = c.z + k * o; c.rings[1].x = c.x - s * o; c.rings[1].z = c.z - k * o; c.rings[0].vx = c.rings[1].vx = vx; c.rings[0].vz = c.rings[1].vz = vz;
      c.pin.x = c.x; c.pin.z = c.z; if (play?.pins && !play.pins.has('cop' + c.id)) play.pins.set('cop' + c.id, c.pin);
      const lit = !c.leaving && stars > 0; draw(c, n++, lit ? (still ? .7 : .2 + .8 * wave) : .08, lit ? (still ? .7 : .2 + .8 * (1 - wave)) : .08); }
    M.mesh.count = n; if (n) M.mesh.instanceMatrix.needsUpdate = M.paint.needsUpdate = M.lamp.needsUpdate = true;
    siren(stars > 0 && !quiz ? close : 1e9); showMeter();
  };

  const api = { cars, update, group,
    get stars() { return stars; }, get heat() { return heat; }, get seen() { return seen; }, get quiz() { return quiz; },
    get enabled() { return enabled; }, set enabled(v) { enabled = !!v; if (!enabled) api.clear(); },
    clear() { heat = 0; caught = 0; setStars(); for (const c of cars) if (c.on) { if (traffic.unseen(c.x, c.z)) drop(c); else c.leaving = true; } showMeter(); },
    setHeat(n) { if (!enabled) return; heat = clamp(+n || 0, 0, 5); grace = 0; setStars(); if (stars) report(); showMeter(); },
    dispose() { for (const f of offs) f?.(); for (const c of cars) drop(c); meter?.remove(); } };
  return api;
};
