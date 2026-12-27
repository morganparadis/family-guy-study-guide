// The first drive: seven short lessons for somebody who has never played, from the Griffins' driveway to a race around the block.
// It teaches steering, coins, a question answered with the car, the boost, the drift, a tape, and a race. Every lesson pays a few coins, and all of it can be skipped.
// While it runs, play.busy is 'first', so nothing else starts, no patrol car comes, and the street signs of the other modes are put away.
// Kept in play.save.first: { step, done: 0 not yet, 1 finished, 2 skipped }. A save that already has coins or answers counts as finished.
// buildFirst(ctx) returns { fresh, active, start(), quit(), skip(), step, update }.
const STEP_PAY = 10, END_PAY = 100;
const CSS = `
.first-card{pointer-events:none;width:min(100%,30rem);background:#fff;color:#111;border:calc(var(--u)*.3) solid #111;border-radius:calc(var(--u)*.9);box-shadow:0 calc(var(--u)*.3) 0 #111;padding:calc(var(--u)*.6) calc(var(--u)*.9) calc(var(--u)*.7);display:grid;gap:calc(var(--u)*.45);text-align:left;font:600 max(14px,calc(var(--u)*1.15))/1.35 "Libre Franklin",system-ui,sans-serif}
.first-card[hidden]{display:none}
.hud .prac{position:absolute;left:max(env(safe-area-inset-left),calc(var(--u)*.8));bottom:max(env(safe-area-inset-bottom),calc(var(--u)*1.2));background:#ffd60a;color:#111;border:2.5px solid #111;border-radius:99px;padding:.25em .8em;font:400 max(15px,calc(var(--u)*1.3))/1.1 "Lilita One","Arial Black",sans-serif;letter-spacing:.04em;text-transform:uppercase;pointer-events:none}.hud .prac[hidden]{display:none}
.hud.touch .prac{bottom:calc(max(env(safe-area-inset-bottom),12px) + 96px)}
.first-card .fr{display:flex;align-items:center;gap:.6em}.first-card .fr>:first-child{flex:1;min-width:0}
.first-card h3{margin:0;font:400 max(17px,calc(var(--u)*1.65))/1.1 "Lilita One","Arial Black",sans-serif}
.first-card small{display:block;font-size:max(var(--min,13px),calc(var(--u)*.9));color:#55504a}
.first-card .far{flex:none;font:400 max(15px,calc(var(--u)*1.3))/1 "Lilita One","Arial Black",sans-serif;white-space:nowrap}
.first-card p{margin:0}.first-card p b{display:inline-block;background:#ffd60a;border:2px solid #111;border-radius:.35em;padding:0 .4em;line-height:1.25}
.first-card .bar{height:max(9px,calc(var(--u)*.7));flex:1;border:2px solid #111;border-radius:99px;background:#e6e6e6;overflow:hidden}.first-card .bar i{display:block;height:100%;background:#58c93f;transform-origin:0 50%;transform:scaleX(0)}
.hud .first-card button{pointer-events:auto;flex:none;min-height:36px;padding:0 .9em;background:#fff;font:700 max(var(--min,13px),calc(var(--u)*1))/1 "Libre Franklin",system-ui,sans-serif;border-width:2px;box-shadow:none}
.hud .first-card button:hover{background:#ffd60a}.hud.touch .first-card button{min-height:44px}.hud.touch .first-card .fr[hidden]{display:none}
/* phones: one thin strip. What to do, how far, and Skip. The tag above the steering pad says which lesson it is. */
@media (orientation:portrait) and (max-width:700px),(orientation:landscape) and (max-height:520px){.hud.touch .first-card{grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:0 6px;width:auto;padding:0 0 0 9px;border-width:2.5px;box-shadow:0 2px 0 #111;line-height:1.15;font-size:15px;flex:none}.hud.touch .slot-question:has(.first-card:not([hidden])){max-height:none}
.hud.touch .first-card .fr:not([hidden]){display:contents}.hud.touch .first-card :is(.fr>div,.bar){display:none}.hud.touch .first-card p{grid-area:1/1;padding:4px 0}.hud.touch .first-card .far{grid-area:1/2;font-size:15px}.hud.touch .first-card button{grid-area:1/3;min-height:44px;padding:0 10px;border:0;background:none;text-decoration:underline;color:#111}.hud.touch .first-card button span{display:none}
.hud.touch .prac{font-size:15px}}
`;
const ARROWS = ['\u2191', '\u2197', '\u2192', '\u2198', '\u2193', '\u2199', '\u2190', '\u2196'];

// a way to a tape: the streets first, then the open ground the tape can be reached over. Also used by next.js
export const wayToTape = (ctx, t) => { const s = ctx.car.state, trail = (ctx.collect?.route?.(t.x, t.z) || []).filter((_, i, a) => i % 4 === 0 || i === a.length - 1); if (!trail.length) return wayTo(ctx, t.x, t.z);
  let near = -1, low = 20 * 20; trail.forEach(([x, z], i) => { const d = (x - s.x) ** 2 + (z - s.z) ** 2; if (d < low) { low = d; near = i; } });
  let off = trail.length - 1; while (off > 0 && ctx.world.net.dist(trail[off][0], trail[off][1]) > -1) off--;          // where it leaves the asphalt
  if (near >= off) return [[s.x, s.z], ...trail.slice(near + 1)]; const [x, z] = trail[off]; return [...wayTo(ctx, x, z), ...trail.slice(off)]; };
export const wayTo = (ctx, x, z) => { const s = ctx.car.state; if (Math.hypot(x - s.x, z - s.z) < 25) return [[s.x, s.z], [x, z]]; let r = null; try { r = ctx.traffic?.graph?.route(s.x, s.z, x, z, { heading: s.heading }); } catch { r = null; } return r && r.length > 1 ? r : [[s.x, s.z], [x, z]]; };

export const buildFirst = ctx => {
  const { play } = ctx, save = play.save, hud = ctx.look.hud, car = ctx.car.state, traffic = ctx.traffic, doc = document, T = () => ctx.trivia, fx = ctx.missions?.fx;
  if (!save.first || typeof save.first !== 'object') save.first = { step: 0, done: save.coins > 0 || save.found.length || save.stats.trivia?.right || save.stats.trivia?.wrong || save.options?.turnTip ? 1 : 0 };
  const rec = save.first; rec.step = Math.max(0, rec.step | 0);
  { const s = doc.createElement('style'); s.textContent = CSS; doc.head.append(s); }
  const card = doc.createElement('div'); card.className = 'first-card'; card.hidden = true;
  card.innerHTML = '<div class="fr"><div><small></small><h3></h3></div><span class="far" aria-hidden="true"></span></div><p role="status"></p><div class="fr"><span class="bar" aria-hidden="true"><i></i></span><button type="button" aria-label="Skip the lessons">Skip<span> the lessons</span></button></div>';
  hud.slot('question').prepend(card);
  const prac = doc.createElement('div'); prac.className = 'prac'; prac.textContent = 'Practice'; prac.hidden = true; hud.el.append(prac); // up for the whole of the lessons, their questions, and the practice lap
  const $ = q => card.querySelector(q), kick = $('small'), head = $('h3'), far = $('.far'), text = $('p'), bar = $('.bar i');
  card.querySelector('button').addEventListener('click', e => { e.currentTarget.blur(); quit(); });
  const touch = () => hud.el.classList.contains('touch'), pad = () => { try { return [...(navigator.getGamepads?.() || [])].some(p => p?.connected); } catch { return false; } };
  const say = (t, ms = 1800) => hud.message(t, ms), k = t => `<b>${t}</b>`, keys = (key, gamepad, thumb) => touch() ? k(thumb) : pad() ? k(gamepad) : k(key);
  const tone = (f, at = 0, len = .3) => { try { if (!ctx.car.fx.soundOn) return; const A = traffic.audio?.(); if (!A) return; const o = A.createOscillator(), g = A.createGain(), t = A.currentTime + at; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.05, t + .01); g.gain.exponentialRampToValueAtTime(.0005, t + len); o.connect(g); g.connect(A.destination); o.start(t); o.stop(t + len + .02); } catch { /* no sound */ } };

  // ---- the green ring that marks where to go: one for the whole drive ----
  let ring = null; const pin = { x: 0, z: 0, color: '#58c93f', shape: 'ring', edge: true };
  const mark = (x, z, tall) => { if (!fx) return; if (!ring) { ring = fx.keep(fx.beacon(x, z, 4.4, '#58c93f', '', -1)); } ring.x = x; ring.z = z; ring.obj.position.set(x, ctx.world.heightAt(x, z) || 0, z); ring.obj.visible = true; ring.beam.scale.y = tall ? 26 : 9; };
  const unmark = () => { if (ring) ring.obj.visible = false; };

  // ---- the lessons. enter(r) sets things up, tick(r, dt) returns true when the lesson is learned; r.to is where to go ----
  const start0 = ctx.world.net.nearest(ctx.world.start.x, ctx.world.start.z), dist = o => Math.hypot(o.x - car.x, o.z - car.z);
  const firstStop = () => { const r = start0.road; let best = null, low = 1e9; for (let s = 0; s < r.len; s += 3) { const p = ctx.world.net.at(r, s), d = Math.abs(Math.hypot(p.x - ctx.world.start.x, p.z - ctx.world.start.z) - 62) + (p.x > ctx.world.start.x ? 200 : 0); if (d < low) { low = d; best = { x: p.x, z: p.z }; } } return best; }; // a right turn out of the driveway, past the first coins
  const coinNear = () => { let best = null, low = 1e9; const s = Math.sin(car.heading), c = Math.cos(car.heading); for (const q of ctx.collect.coins) { if (!q.on) continue; const dx = q.x - car.x, dz = q.z - car.z, d = Math.hypot(dx, dz), cost = d + (dx * s + dz * c < 0 ? 45 : 0) + (q.line.n < 5 ? 30 : 0); if (cost < low) { low = cost; best = q; } } return best; };
  const tapeNear = () => { let best = null, low = 1e9; for (const t of ctx.collect.tapes) if (!t.found) { const d = dist(t); if (d < low) { low = d; best = t; } } return best; }; // also where the map leads during the boost and the drift, so there is always somewhere to go
  const STEPS = [
    { title: 'Take the wheel', short: 'Hold <b>GAS</b> and steer to the green ring.', text: () => `Hold ${keys('W', 'RT', 'GAS')} to go and ${touch() ? 'slide the ' + k('steering pad') : pad() ? 'use the ' + k('left stick') : k('A') + ' ' + k('D')} to steer. Turn right out of the driveway and drive to the green ring.`,
      enter: r => { r.to = firstStop(); }, tick: r => { r.part = 1 - Math.min(1, dist(r.to) / 62); return dist(r.to) < 6.5; } },
    { title: 'Grab some coins', short: 'Pick up five coins.', text: () => 'Coins buy cars, paint, and horns. Follow the arrow and pick up five. A whole line pays double.',
      enter: r => { r.n = 0; r.scan = 0; }, tick: (r, dt) => { if ((r.scan -= dt) <= 0) { r.scan = .4; r.to = coinNear(); r.bare = true; } r.part = r.n / 5; return r.n >= 5; } },
    { title: 'Answer with the car', short: 'Drive through the arch with the right answer.', text: () => 'The question is at the top of the screen. Read it, pick a lane, and drive through the arch with your answer.',
      enter: r => { r.asked = false; r.t = 0; }, tick: r => { if (!r.asked && !T().busy) { r.asked = true; const q = T().question({ level: 2, short: true }); if (!q) return true; T().gates({ question: q, title: 'Your first question' }).then(a => { if (a?.canceled) r.over = true; else { r.over = true; r.right = !!a?.right; } }).catch(() => { r.over = true; }); } return !!r.over && !T().busy; }, praise: r => r.right ? 'Right answers pay the most!' : 'Wrong answers cost nothing here' },
    { title: 'Hit the boost', short: 'Hold <b>BOOST</b> on a straight road.', text: () => `Right answers fill the yellow ring around your speed. Yours is full, so hold ${keys('E', 'X', 'BOOST')} on a straight road.`,
      enter: r => { r.n = 0; r.way = tapeNear(); ctx.feel?.addBoost(1); }, tick: (r, dt) => { if (!ctx.feel) return true; if (ctx.feel.boosting) r.n += dt; else if (ctx.feel.boost < .15) ctx.feel.addBoost(.5); r.part = r.n / 1.2; return r.n >= 1.2; } },
    { title: 'Swing around a corner', short: 'Get some speed, then hold <b>DRIFT</b> in a corner.', text: () => touch() ? `Get some speed, then hold ${k('DRIFT')} while you turn. Try it at the next corner.` : `Get some speed, then hold ${keys('Shift', 'B', 'DRIFT')} while you turn to drift, or ${keys('Space', 'A', 'DRIFT')} to turn tighter. Try it at the next corner.`,
      enter: r => { r.n = 0; r.way = tapeNear(); }, tick: (r, dt) => { if (car.drifting && car.speed > 5 && Math.abs(car.steer) > .1) r.n += dt; r.part = r.n / .9; return r.n >= .9; } },
    { title: 'Find a hidden tape', short: 'Drive to the tape in the green light.', text: () => '30 tapes are hidden off the streets. Drive to the one in the green light, then answer its question to unlock a real clip.',
      enter: r => { r.to = r.tape = tapeNear(); r.tall = true; }, tick: r => !r.tape || (r.tape.found && !T().busy && (r.wait = (r.wait || 0) + 1) > 30) },
    { title: 'Once around the block', short: 'Drive to the green ring for a practice lap.', text: () => 'Last one: a race. Drive to the green ring to line up. Go through every gate, and take the right arch for a boost.',
      enter: r => { r.spot = ctx.races?.spots?.find(s => s.id === 'spooner'); r.to = r.spot; }, tick: r => { if (!r.spot) return true; if (dist(r.spot) < 9) race(); return false; } },
  ];
  const PRAISE = ['Nice driving!', 'Ka-ching!', '', 'That is fast!', 'Smooth!', 'One tape down!', ''];

  // ---- running it ----
  let on = false, racing = false, r = null, i = 0, copsWere = null, dens = 1, signs = [], pins = [], routeT = 0, signT = 0, line = null, idle = 0, shownFar = '', shownPart = -1;
  const take = () => { play.busy = 'first'; copsWere = ctx.cops?.enabled ?? null; ctx.cops?.clear?.(); if (ctx.cops) ctx.cops.enabled = false; dens = traffic.density ?? 1; traffic.setDensity?.(dens * .3);
    signs = []; signT = 0; pins = [...play.pins].filter(([id]) => id.startsWith('mission:')); for (const [id] of pins) play.pins.delete(id); };
  const give = () => { if (play.busy === 'first') play.busy = null; if (copsWere != null && ctx.cops) ctx.cops.enabled = copsWere; copsWere = null; traffic.setDensity?.(dens); for (const o of signs) o.visible = true; signs = []; for (const [id, p] of pins) if (!play.pins.has(id)) play.pins.set(id, p); pins = [];
    if (play.route === line) play.route = null; line = null; play.pins.delete('first'); unmark(); card.hidden = true; };
  const enter = n => { i = n; rec.step = n; play.keep(); const s = STEPS[n]; r = { t: 0, part: 0 }; s.enter(r); routeT = 0; idle = 0; shownFar = ''; shownPart = -1; far.textContent = ''; bar.style.transform = 'scaleX(0)'; kick.textContent = `Practice, ${n + 1} of ${STEPS.length}`; head.textContent = s.title; text.innerHTML = touch() ? s.short : s.text(); prac.textContent = `Practice ${n + 1} of ${STEPS.length}`; };
  const race = () => { racing = true; give(); if (!ctx.races.start('spooner', false, true)) { racing = false; end(1); } };
  const next = () => { const s = STEPS[i], word = s.praise?.(r) || PRAISE[i]; const paid = rec.done !== 1; if (paid) play.earn(STEP_PAY, 'first'); say(paid ? `${word ? word + ' ' : ''}+${STEP_PAY} coins` : word || 'Done!', 2200); // a second time around is only for practice
    tone(660); tone(880, .1); i + 1 < STEPS.length ? enter(i + 1) : end(1); };
  const end = how => { const again = rec.done === 1; on = racing = false; give(); r = null; rec.done = how; rec.step = 0; save.options.turnTip = save.options.coinTip = true; play.keep(); if (how === 1) { if (!again) play.earn(END_PAY, 'first'); say(again ? 'Practice is over!' : `Practice is over! +${END_PAY} coins`, 3600); for (const [f, a] of [[523, 0], [659, .12], [784, .24], [1046, .36]]) tone(f, a, .5); } play.emit('first', { done: how }); };
  const start = () => { if (on || play.busy) { say('Finish what you are doing first'); return false; } try { T()?.cancel?.(); } catch { /* nothing up */ } if (rec.done) rec.step = 0; on = true; take(); if (rec.step === 0) ctx.car.reset?.(true), ctx.car.placeAt(ctx.world.start.x, ctx.world.start.z, ctx.world.start.heading); enter(Math.min(rec.step, STEPS.length - 1)); return true; };
  const quit = () => { if (!on) return false; if (racing) { racing = false; ctx.races.quit(); end(1); return true; } const asking = r?.asked && !r.over, was = rec.done; end(2); rec.done = was || 2; if (asking) try { T().cancel(); } catch { /* nothing up */ } say('Practice skipped. The town is yours', 2600); return true; };
  // said no before starting: show the keys once instead
  let keysT = 0; const skip = () => { rec.done = 2; play.keep(); keysT = 14; kick.textContent = 'How to drive'; head.textContent = 'Have a look around'; far.textContent = ''; text.innerHTML = touch() ? 'Stopped? The brake turns into <b>REVERSE</b>.' : pad() ? '<b>RT</b> gas, <b>LT</b> brake, <b>left stick</b> steer, <b>B</b> drift, <b>X</b> boost, <b>Select</b> back on the road.' : '<b>W A S D</b> or arrows drive, <b>Shift</b> drift, <b>Space</b> tight turn, <b>E</b> boost, <b>R</b> back on the road, <b>M</b> map, <b>P</b> menu.'; card.querySelector('.fr:last-child').hidden = true; play.emit('first', { done: 2 }); };

  play.on('coins', d => { if (on && r && i === 1 && d?.why === 'coin') r.n++; });
  const show = v => { if (card.hidden === v) card.hidden = !v; };
  const update = dt => {
    if (prac.hidden === on) prac.hidden = !on;
    if (keysT > 0) { const busy = !!(T()?.busy || play.busy || ctx.menu?.screen); show(!busy); if ((!busy && (keysT -= dt) <= 0) || play.busy) { keysT = 0; show(false); card.querySelector('.fr:last-child').hidden = false; } }
    if (!on) return;
    if (racing) { if (prac.textContent !== 'Practice lap') prac.textContent = 'Practice lap'; if (!ctx.races.active && !fx.hud.open) end(1); return; }
    if (play.busy !== 'first') { quit(); return; }                                                                       // something else took the wheel
    if ((signT -= dt) <= 0) { signT = .3; for (const o of ctx.missions?.spots || []) if (o.beacon?.obj.visible) { o.beacon.obj.visible = false; signs.push(o.beacon.obj); } } // more of them are lit while the car moves
    const s = STEPS[i]; r.t += dt; if (s.tick(r, dt)) { next(); return; } if (!on || racing) return;
    if (r.t > 100 && i !== 2 && i !== 5 && i !== 6) { say('Good enough. On to the next one', 2200); i + 1 < STEPS.length ? enter(i + 1) : end(1); return; }
    show(!T()?.busy); if (touch()) card.classList.toggle('rolling', r.t > 8 && car.speed > (card.classList.contains('rolling') ? 1.5 : 4));
    const to = r.to; if (to) { pin.x = to.x; pin.z = to.z; play.pins.set('first', pin); if (r.bare) unmark(); else mark(to.x, to.z, r.tall);
      const d = dist(to), a = Math.atan2(to.x - car.x, to.z - car.z) - car.heading, w = `${ARROWS[((Math.round(-a / (Math.PI / 4)) % 8) + 8) % 8]} ${Math.round(d / 5) * 5} m`; if (w !== shownFar) { shownFar = w; far.textContent = w; }
      if ((routeT -= dt) <= 0) { routeT = 1.2; play.route = line = r.tape ? wayToTape(ctx, r.tape) : wayTo(ctx, to.x, to.z); } }
    else { play.pins.delete('first'); unmark(); if (!r.way) { if (play.route === line) play.route = line = null; } else if ((routeT -= dt) <= 0) { routeT = 1.2; play.route = line = wayTo(ctx, r.way.x, r.way.z); } }
    const p = Math.round(Math.max(0, Math.min(1, r.part || 0)) * 50) / 50; if (p !== shownPart) { shownPart = p; bar.style.transform = `scaleX(${p})`; }
    // stopped for a while: how to get going again
    if (car.speed < 1 && !T()?.busy && !ctx.menu?.screen) { if ((idle += dt) > 9) { idle = -20; say(touch() ? 'Stuck? The round arrow puts you back on the road' : pad() ? 'Stuck? Select puts you back on the road' : 'Stuck? R puts you back on the road', 3600); } } else if (idle > 0) idle = 0;
  };
  return { start, quit, skip, update, get fresh() { return !rec.done && !on; }, get active() { return on; }, get racing() { return racing; }, get step() { return on ? i + 1 : 0; }, get begun() { return rec.step > 0; }, count: STEPS.length };
};
