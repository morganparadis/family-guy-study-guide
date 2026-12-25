// How the driving feels: the boost, near misses, dents, hit-stop, and the small words that go with them.
// buildFeel(ctx) returns:
//   addBoost(amount)   put 0 to 1 of a full meter in. Any feature may call it: ctx.feel?.addBoost(.2)
//   boost, boosting    how full the meter is (0 to 1), and whether it is burning right now
//   say(words, small)  a short callout over the road; it keeps quiet while a question is up
//   damage, heal()     how knocked about the player's car looks (0 to 1; looks only), and putting it right
// car.js calls drive() before it moves the car and hit() when it runs into something; main.js asks pace() how fast time runs.
import { makeDents, makeFlames, makeStreaks, makeSwell } from './feel-parts.js';

const BURN = 3.4;                                                         // seconds of boost in a full meter
const FILL = { answer: .5, drift: .08, near: .12, jump: .14, smash: .035, crash: .03, row: .1 };
const CSS = `
.hud .speed .bm{transition:opacity .2s}.hud .speed.full .bm-on{animation:bm-full .7s ease-in-out infinite alternate}
.hud .speed.got .bm-on{stroke:#fff}
.hud .boost-tag{position:absolute;right:calc(max(env(safe-area-inset-right),calc(var(--u)*.8)) + var(--u)*11.2);bottom:calc(max(env(safe-area-inset-bottom),calc(var(--u)*.8)) + var(--u)*.4);display:flex;align-items:center;gap:.4em;padding:calc(var(--u)*.25) calc(var(--u)*.7) calc(var(--u)*.25) calc(var(--u)*.3);background:#fff;color:#111;border:calc(var(--u)*.25) solid #111;border-radius:99px;box-shadow:0 calc(var(--u)*.2) 0 #111;font-size:calc(var(--u)*1.25);line-height:1.2;opacity:0;transition:opacity .25s}
.hud .boost-tag.on{opacity:1}.hud .boost-tag.full{background:#ffd60a}.hud .boost-tag b{font-weight:400;min-width:1.5em;text-align:center;background:#111;color:#ffd60a;border-radius:99px;padding:0 .35em}
.hud.touch .boost-tag{display:none}
.hud .feel-say{position:absolute;left:50%;bottom:calc(24% + var(--u)*5.6);transform:translateX(-50%);max-width:52%;text-align:center;white-space:nowrap;font-size:calc(var(--u)*2.1);line-height:1;color:#ffd60a;opacity:0;transition:opacity .18s}
.hud .feel-say.on{opacity:1}.hud .feel-say.bounce{animation:feel-in .26s cubic-bezier(.2,1.7,.4,1)}
@media (orientation:portrait) and (max-width:700px){.hud.touch .chain{bottom:36%}.hud.touch .feel-say{bottom:calc(36% + var(--u)*5.6);max-width:92%}}
.hud .goals{transition:opacity .2s}
.hud .goals.slim{width:auto;max-width:calc(var(--u)*17);justify-items:start;gap:calc(var(--u)*.35);opacity:.88}
.hud .goals.slim .goal{min-height:0;max-width:100%;padding:calc(var(--u)*.12) calc(var(--u)*.55);border-width:calc(var(--u)*.2);border-radius:99px;box-shadow:none}
.hud .goals.slim .goal b{font-size:max(11px,calc(var(--u)*.95));margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hud .goals.slim .gl,.hud .goals.slim .gb{display:none}
@keyframes bm-full{to{stroke:#fff3a0}}
@keyframes feel-in{from{transform:translateX(-50%) scale(.5)}}
@media (prefers-reduced-motion:reduce){.hud .speed.full .bm-on,.hud .feel-say.bounce{animation:none}}
.hud.calm .speed.full .bm-on,.hud.calm .feel-say.bounce{animation:none}
`;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

export const buildFeel = ctx => {
  const { play } = ctx, car = ctx.car, state = car.state, body = car.physics.s, fx = car.fx, hud = ctx.look.hud, traffic = ctx.traffic, doc = document;
  const calm = () => !!ctx.look?.reducedMotion, T = () => ctx.trivia, asking = () => !!(T()?.busy || T()?.cardOpen), heightAt = (x, z) => { const h = ctx.world.heightAt(x, z); return h === h ? h : 0; };
  const mine = play.save.feel ||= {}; mine.row ||= 0;
  const flames = makeFlames(ctx, car.group), streaks = makeStreaks(ctx, car.group), swell = makeSwell(car), dents = makeDents(car);

  // ---- the screen: a yellow ring round the speedometer, the key that burns it, and one line of words ----
  { const s = doc.createElement('style'); s.textContent = CSS; doc.head.append(s); }
  const dial = hud.el.querySelector('.speed'), NS = 'http://www.w3.org/2000/svg', arc = 'M-47.6 27.5A55 55 0 1 1 47.6 27.5';
  const line = (cls, stroke, width) => { const p = doc.createElementNS(NS, 'path'); p.setAttribute('d', arc); p.setAttribute('class', cls); p.setAttribute('fill', 'none'); p.setAttribute('stroke', stroke); p.setAttribute('stroke-width', width); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('pathLength', '100'); dial.querySelector('svg').append(p); return p; };
  line('bm', '#111', 10.5); line('bm', '#5a5d66', 6); const bar = line('bm bm-on', '#ffd60a', 6);
  const tag = doc.createElement('div'); tag.className = 'boost-tag'; tag.setAttribute('aria-hidden', 'true'); tag.innerHTML = '<b>E</b><span>Boost</span>';
  const words = doc.createElement('div'); words.className = 'feel-say ink'; words.setAttribute('aria-hidden', 'true'); hud.el.append(tag, words);
  const thumb = car.input.el.querySelector('.boost');

  // ---- the meter ----
  let m = .3, on = false, spent = false, push = 0, shown = -1, gotT = 0, stopAt = 0, lastStop = 0;
  const addBoost = n => { if (!(n > 0)) return; m = Math.min(1, m + n); if (n >= .1) { gotT = .25; dial.classList.add('got'); } };
  const drawMeter = () => { const n = Math.round(m * 100); if (n === shown) return; const full = n >= 99, ready = n > 5; shown = n; bar.setAttribute('stroke-dasharray', n + ' 300'); bar.style.display = n ? '' : 'none'; dial.classList.toggle('full', full); tag.classList.toggle('on', ready); tag.classList.toggle('full', full); thumb.style.setProperty('--fill', m.toFixed(2)); thumb.classList.toggle('low', !ready); };
  // inp is null while the car takes no orders (a menu, a question card, a frozen car)
  const drive = (dt, inp, p) => {
    const want = !!inp?.boost; if (!want) spent = false; const was = on;
    on = want && !spent && !body.handbrake && m > (was ? 0 : .06); if (on) { m = Math.max(0, m - dt / BURN); if (m <= 0) { on = false; spent = true; } } // empty: let go and press again
    if (inp) inp.boost = on;
    if (on !== was) { if (on) { swell.start(); if (!calm()) fx.ring(state.x - Math.sin(state.heading) * 2, p.y, state.z - Math.cos(state.heading) * 2, 5, .5); } else swell.stop(); }
    push += ((on ? 1 : 0) - push) * (1 - Math.exp(-dt * (on ? 9 : 4))); if (push < .002 && !on) push = 0;
  };

  // ---- words ----
  let sayT = 0; const say = (text, ms = 1100) => { if (asking() || ctx.menu?.screen) return; words.textContent = text; words.classList.remove('bounce'); if (!calm()) { void words.offsetWidth; words.classList.add('bounce'); } words.classList.add('on'); sayT = ms / 1000; };
  const hush = () => { if (sayT > 0) { sayT = 0; words.classList.remove('on'); } };

  // ---- what fills it ----
  let budget = .2, lastRow = 0;
  play.on('answer', a => { if (!a?.right) return; addBoost(FILL.answer); if (dents.damage > 0) heal(); });
  play.on('jump', j => addBoost(FILL.jump + Math.min(.2, (j?.far || 0) * .004)));
  play.on('smash', e => { if (state.speed < 4) return; if (e?.x === e?.x && e?.x !== undefined && !calm()) fx.pop(e.x, state.y + .9, e.z); const n = Math.min(budget, FILL.smash); budget -= n; addBoost(n);
    const row = ctx.extras?.row || 0; if (row !== lastRow && (row === 5 || row === 10 || (row > 10 && row % 10 === 0))) { addBoost(FILL.row); say(row > mine.row && mine.row >= 5 ? `${row} smashes, your best` : `${row} smashes`); } lastRow = row; if (row > mine.row) { mine.row = row; play.keep(); } });

  // ---- a hit on another car: it hops, spins, and shows it. ----
  const hurt = []; let honkT = 0, honker = null, wreckT = 0;
  const part = (c, name, lx, lz) => { const s = Math.sin(c.heading), k = Math.cos(c.heading); ctx.props?.burst?.(name, c.x + k * lx + s * lz, c.y + .35, c.z - s * lx + k * lz, (c.vx || 0) * .9, (c.vz || 0) * .9, .4); };
  play.on('crash', e => { const c = e?.car, pw = e?.power || 0; if (!c || pw < 4) return; const n = Math.min(budget, FILL.crash); budget -= n; addBoost(n);
    if (pw > 6 && wreckT <= 0) { wreckT = .25; ctx.props?.burst?.('bodywork', e.x, heightAt(e.x, e.z) + .4, e.z, state.speed * Math.sin(state.heading) * .5, state.speed * Math.cos(state.heading) * .5, .5); }
    if (c.dent === undefined) return;                                                         // a patrol car looks after itself
    const s = Math.sin(c.heading), k = Math.cos(c.heading), dx = e.x - c.x, dz = e.z - c.z, lx = clamp(dx * k - dz * s, -c.hx, c.hx), lz = clamp(dx * s + dz * k, -c.hz, c.hz), g = Math.min(1, .2 + pw / 20);
    if (g > c.dent * .8) { c.dentX = lx; c.dentZ = lz; } c.dent = Math.min(1, Math.max(c.dent, g)); c.nearT = 4;
    if (pw > 7) { c.spin = clamp(c.spin * 1.6 + Math.sign(c.spin || lx || 1) * .4, -5, 5); if (!calm()) { c.hopV = Math.min(4.2, pw * .2); c.tipV = clamp(-lx * pw * .22, -3.2, 3.2); } if (!hurt.includes(c)) hurt.push(c); }
    if (pw > 8) { const bit = lz > c.hz * .55 ? 1 : lz < -c.hz * .55 ? 2 : 4; if (!(c.lost & bit)) { c.lost |= bit; part(c, bit === 4 ? 'hubcap' : 'bumper', lx, lz); if (bit !== 4 && pw > 14 && !(c.lost & 4)) { c.lost |= 4; part(c, 'hubcap', c.hx, 1.2); } } }
    if (pw > 12) c.steam = 5;
    if (honkT <= -2.5) { honkT = .45; honker = c; } });
  const shaken = dt => { for (let i = hurt.length - 1; i >= 0; i--) { const c = hurt[i]; c.hopV -= 15 * dt; c.hop += c.hopV * dt; if (c.hop <= 0) { c.hop = 0; c.hopV = c.hopV < -1.6 ? -c.hopV * .3 : 0; }
      c.tipV = (c.tipV || 0) + (-70 * c.tip - 7 * (c.tipV || 0)) * dt; c.tip += c.tipV * dt; if (c.steam > 0) { c.steam -= dt; if (Math.random() < dt * 9) fx.steam(c.x + Math.sin(c.heading) * c.hz * .7, c.y + 1, c.z + Math.cos(c.heading) * c.hz * .7, 0, 0, .15); }
      if (!c.on || (!c.hop && !c.hopV && Math.abs(c.tip) + Math.abs(c.tipV) < .01 && !(c.steam > 0))) { c.hop = c.hopV = c.tip = c.tipV = 0; hurt[i] = hurt[hurt.length - 1]; hurt.pop(); } } };

  // ---- a hit on the player's car: a blink of held time on the big ones, and dents that a right answer or the garage puts right ----
  const hit = e => { const now = performance.now(); if (e.power > 10 && !calm() && now - lastStop > 900) { lastStop = now; stopAt = now + Math.min(70, 34 + e.power * 1.6); } if (e.power > 6.5) dents.add(e, state); };
  const heal = quiet => { if (!(dents.damage > 0)) return; dents.heal(); if (quiet) return; fx.twinkle(state.x, state.y, state.z); say('Good as new'); };
  play.on('garage', () => { heal(true); hush(); });

  // ---- near misses: a car that was ahead is now behind, and hardly any air went between ----
  let nearCool = 0;
  const pass = (c, dt, s, k, still) => { const dx = c.x - state.x, dz = c.z - state.z; if (c.nearT > 0) c.nearT -= dt; if (dx * dx + dz * dz > 144 || c.hidden) { c.nearF = undefined; return; }
    const f = dx * s + dz * k, was = c.nearF; c.nearF = f; if (was === undefined || !(was > 0 && f <= 0) || c.nearT > 0 || nearCool > 0) return;
    const turn = c.heading - state.heading, air = Math.abs(dx * k - dz * s) - .92 - Math.abs(Math.cos(turn)) * c.hx - Math.abs(Math.sin(turn)) * c.hz, close = Math.abs((body.forward || 0) - Math.cos(turn) * (c.speed || 0));
    if (air < -.25 || air > (still ? .75 : 1.25) || close < (still ? 17 : 10)) return; c.nearT = 4; nearCool = .35;
    const head = !still && Math.cos(turn) < -.6 && c.speed > 4; addBoost(FILL.near * (head ? 1.5 : 1)); const name = head ? 'Head-on miss' : air < .45 ? 'By a whisker' : 'Near miss'; if (ctx.extras?.trick) ctx.extras.trick(name, head ? 40 : 25); else say(name); swell.whoosh(); };
  const passing = dt => { nearCool -= dt; const v = state.forward; if (!(v > 11) || state.airborne) return; const s = Math.sin(state.heading), k = Math.cos(state.heading); for (const c of traffic.cars) pass(c, dt, s, k, false); for (const c of traffic.parked) pass(c, dt, s, k, true); };

  // ---- a broken hydrant lifts and shoves the car that drives over it ----
  const jets = () => { const list = ctx.props?.jets; if (!list) return; for (const j of list) { if (!j.on || j.power < .9 || j.t > j.life - 1) continue; const dx = state.x - j.x, dz = state.z - j.z, d = Math.hypot(dx, dz); if (d > 1.9) continue; const up = Math.max(0, 1 - (state.y - j.y) / 1.5) * (1 - d / 2.4); body.vy += 34 * up * step; const l = d || 1; body.vx += dx / l * 5 * up * step; body.vz += dz / l * 5 * up * step; body.yawRate += (dx * Math.cos(state.heading) - dz * Math.sin(state.heading)) * 1.2 * up * step; } };

  // ---- the left cards shrink to a line each while the car is moving fast ----
  let goals = null, slim = false, slimT = 0;
  const tidy = dt => { goals ||= hud.el.querySelector('.goals'); if (!goals) return; const v = Math.abs(state.speed), want = slim ? v > 8 : v > 15; if (want === slim) { slimT = 0; return; } if ((slimT += dt) < (slim ? .7 : .5)) return; slim = want; slimT = 0; goals.classList.toggle('slim', slim); };

  // ---- a long slide throws sparks off the back wheels: white at first, then gold, then orange, so holding it feels like something ----
  let slideT = 0, spitT = 0; const HEAT = [[1, .97, .85], [1, .8, .2], [1, .45, .12]];
  const slide = dt => { if (!state.drifting || state.speed < 8 || state.airborne || state.surface !== 'road') { slideT = 0; return; } slideT += dt; if (slideT < .35 || calm() || (spitT -= dt) > 0) return; spitT = .035;
    const s = Math.sin(state.heading), k = Math.cos(state.heading), c = HEAT[slideT < 1 ? 0 : slideT < 2 ? 1 : 2]; for (const side of [-.8, .8]) fx.spit(state.x - s * 1.5 + k * side, state.y + .12, state.z - k * 1.5 - s * side, body.vx, body.vz, c); };

  let step = 0, driven = 0, smokeT = 0, padT = 0, keyName = 'E';
  const update = dt => {
    step = dt; budget = Math.min(.2, budget + dt * .15); wreckT -= dt; if (lastRow && !ctx.extras?.row) lastRow = 0;
    if (state.drifting && state.speed > 7 && !state.airborne) m = Math.min(1, m + FILL.drift * dt * (.6 + Math.min(1, state.speed / 25)));
    if (gotT > 0 && (gotT -= dt) <= 0) dial.classList.remove('got');
    drawMeter(); flames.update(push, dt, calm()); streaks.update(push, dt, calm()); slide(dt); swell.update(push, state.speed); passing(dt); jets(); tidy(dt);
    if (hurt.length) shaken(dt); if (honkT > -9) { const was = honkT; honkT -= dt; if (was > 0 && honkT <= 0 && honker?.on) { traffic.honk?.(honker); honker = null; } }
    dents.watch(); if (dents.damage > .5 && (smokeT -= dt) <= 0) { smokeT = .32 - .2 * dents.damage; const s = Math.sin(state.heading), k = Math.cos(state.heading), z = (car.model.length || 4.4) * .34; fx.steam(state.x + s * z, state.y + 1, state.z + k * z, body.vx, body.vz, dents.damage); }
    if (sayT > 0) { sayT -= dt; if (sayT <= 0 || asking()) { sayT = 0; words.classList.remove('on'); } }
    if ((padT -= dt) <= 0) { padT = 2; if (car.input.el.classList.contains('touch')) hud.el.classList.add('touch'); let pad = false; try { for (const p of navigator.getGamepads?.() || []) if (p?.connected) pad = true; } catch { /* no gamepads here */ } const n = pad ? 'X' : 'E'; if (n !== keyName) { keyName = n; tag.firstChild.textContent = n; } }
    if (!mine.told) { if (state.speed > 5) driven += dt; if (driven > 24 && m >= .25 && !asking() && !play.busy && !ctx.menu?.screen) { mine.told = true; play.keep(); hud.message(`Hold ${hud.el.classList.contains('touch') ? 'BOOST' : keyName} to boost. Right answers fill it fastest`, 5200); } }
  };
  drawMeter();
  return { update, drive, hit, heal, say, addBoost, pace: now => now < stopAt ? .04 : 1, get push() { return push; }, get boost() { return m; }, get boosting() { return on; }, get damage() { return dents.damage; }, get hurt() { return hurt.length; } };
};
