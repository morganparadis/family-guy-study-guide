// One climb in the hot seat (hotseat.js). The arches rise on the way to wherever the player was going, so a long drive becomes the game:
// the goal's line stays on the map, each question stands a few seconds up that road, and the pot is there to take until an arch is driven through.
// The question that ends a climb comes back first next time. Right, and the climb starts on the first safe rung.
// over(headline, words) is called at the end, and hotseat.js puts that on its sign. startRun(ctx, mine, double, over) returns { tick(dt), take(), quit(), climb }.
import { makeClimb, RUNGS, SAFE, TOP } from './hotseat-rules.js';
import { modsOf } from './mods.js';
import { wayTo } from './first.js';

const SECONDS = 35, TRIES = [0, 30, 60, 95, 140, 190];   // time to answer once the arches are up, and where else to look for room for them

export const startRun = (ctx, mine, double, over) => {
  const { play } = ctx, T = ctx.trivia, car = ctx.car.state, H = ctx.missions.fx.hud, say = (t, ms = 2600) => ctx.look.hud.message(t, ms), climb = makeClimb(), times = double ? 2 : 1, n = v => (v * times).toLocaleString('en-US');
  const asked = play.goal ? { ...play.goal } : null, next = ctx.next?.now, gap = p => Math.hypot(p.x - car.x, p.z - car.z); let goal = asked || (next?.x !== undefined ? { x: next.x, z: next.z } : null); // where the player was going
  // going nowhere, or nearly there: any place well down the road will do, best of all one straight ahead, so there is always a road to put the next question on
  const onward = () => { const list = (ctx.extras?.stops || []).filter(p => gap(p) > 500 && gap(p) < 1700).map(p => ({ p, turn: 1 - ((p.x - car.x) * Math.sin(car.heading) + (p.z - car.z) * Math.cos(car.heading)) / gap(p) + Math.random() * .3 })).sort((a, b) => a.turn - b.turn); return list[0]?.p || null; };
  try { T.cancel(); } catch { /* nothing up */ }
  play.busy = 'hotseat'; const cops = ctx.cops?.enabled ?? null; ctx.cops?.clear?.(); if (ctx.cops) ctx.cops.enabled = false;
  let phase = 'wait', t = .8, k = 0, q = null, how = '', ended = false, lost = 0, again = 0, card = false, rematch = '' /* no second go at the question that just got you: it comes back another day, like any other miss */, routeT = 0, line = null; const had = mine.best;

  // ---- the panel: the ten rungs, the pot, and the way out ----
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'hs-take'; btn.hidden = true; btn.addEventListener('click', () => { btn.blur(); take(); });
  H.show('The hot seat'); (ctx.look.hud.el.querySelector('.mis-panel') || H.el).append(btn);
  const draw = () => { const r = climb.rung, pot = climb.pot; H.pips(RUNGS.map((_, i) => i < r ? 1 : 0), climb.out ? -1 : r); H.meter(`Pot: ${n(pot)} coins`, r / TOP, climb.out ? '#d2161e' : SAFE.includes(r) ? '#58c93f' : '#ffd60a');
    H.step(climb.out ? 'Wrong answer' : rematch ? `Rematch! Right starts you on rung ${SAFE[0]}` : `Right: ${n(climb.next.pot)}. Wrong: ${climb.kept ? 'back to ' + n(climb.kept) : 'nothing'}`);
    btn.hidden = !pot || climb.out || r >= TOP; btn.textContent = `Take ${n(pot)}${ctx.look.hud.el.classList.contains('touch') ? '' : ' (H)'}`; btn.setAttribute('aria-label', `Take ${n(pot)} coins and leave the hot seat`); };
  const note = () => climb.out ? `Back to ${climb.kept ? `rung ${SAFE.filter(s => s <= climb.rung).pop()}, and you leave with ${n(climb.kept)}` : 'the street with nothing'}.` : how === 'none' ? (climb.pot ? `Your ${n(climb.pot)} coins are safe.` : '') : climb.rung >= TOP ? 'That is the top!' : climb.pot ? `The pot is ${n(climb.pot)}. ${ctx.look.hud.el.classList.contains('touch') ? 'Take it now' : 'Honk to take it'}, or drive on for ${n(climb.next.pot)}.` : 'That one cost you nothing. Now the real climb.';

  // ---- one question ----
  const off = play.on('answer', e => { if (phase !== 'ask' || !q || e.id !== q.id || how) return; card = !!T.cardOpen; how = e.right ? 'right' : e.picked < 0 ? 'none' : 'wrong';
    if (rematch) { if (how === 'right') { climb.skipTo(SAFE[0]); mine.got = ''; } if (how !== 'none') rematch = ''; } else if (how !== 'none') climb.answer(how === 'right'); mine.best = Math.max(mine.best, climb.rung); draw(); });
  const ask = at => { phase = 'ask'; how = ''; card = false; q = rematch ? T.bank.make(rematch) : T.question({ level: climb.next.level, short: true }); if (!q) return finish('none');
    const mineQ = q, title = rematch ? 'Rematch: the one that got you' : `${ctx.look.hud.el.classList.contains('touch') ? 'Rung' : 'Hot seat, rung'} ${climb.rung + 1}: ${n(climb.next.pot)} coins`;
    Promise.resolve(T.gates({ question: q, title, seconds: SECONDS, coins: false, note, ...(at ? { at } : {}) })).then(() => { if (ended || q !== mineQ) return;
      if (!how) { if (++lost > 3) return finish('take'); phase = 'wait'; t = 1.5; return; }                     // something took the arches down before an answer
      if (how === 'none' || climb.out || climb.rung >= TOP) return finish(climb.out ? 'wrong' : how === 'none' ? 'none' : 'top');
      lost = 0; phase = 'wait'; t = card ? 5 : .3; draw(); }).catch(() => { if (!ended) finish('take'); }); }; // after a card the car was standing still: time to honk or to pull away
  // a point so many meters up the road to the goal, and which way the road runs there
  const along = far => { const r = line; if (!r || r.length < 2) return null; let had = 0; for (let i = 1; i < r.length; i++) { const dx = r[i][0] - r[i - 1][0], dz = r[i][1] - r[i - 1][1], d = Math.hypot(dx, dz); if (d > 0 && had + d >= far) { const f = (far - had) / d; return { x: r[i - 1][0] + dx * f, z: r[i - 1][1] + dz * f, dx: dx / d, dz: dz / d }; } had += d; } return null; };
  const look = () => { // one try a frame, so looking never holds up the picture. No room up this road: drive on a little and look again, and after a few of those the game picks a spot itself
    if (play.save.options.cards === true || play.save.options.cards === 'on') return ask(null); if (k >= TRIES.length && ++again < 6) { phase = 'wait'; t = 1; routeT = 0; return; }
    const p = k < TRIES.length ? along(Math.max(150, Math.min(360, 60 + Math.abs(car.speed) * 11)) + TRIES[k++]) : null; if (!p) { if (k >= TRIES.length && again >= 6) { again = 0; ask(null); } return; }
    const s = T.arches.find(car, { at: p, n: 4 }); if (s && Math.hypot(s.x - p.x, s.z - p.z) < 36 && s.fx * p.dx + s.fz * p.dz > .5 && gap(s) > Math.max(110, Math.abs(car.speed) * 8)) { again = 0; ask({ x: s.x, z: s.z }); } };

  // ---- the end ----
  const finish = why => { if (ended) return false; ended = true; off(); const paid = climb.pot * times, answer = why === 'take' && phase === 'ask' && !how && q ? q.options[q.answer] : '', record = climb.rung > had; why = climb.out ? 'wrong' : climb.rung >= TOP ? 'top' : why;
    play.earn(paid, 'hotseat'); mine.runs++; mine.won += paid; if (paid) mine.day = play.day(); mine.got = ''; if (why === 'top') { mine.tops++; const own = modsOf(play.save).own; if (!own.includes('plate:hotseat')) own.push('plate:hotseat'); }
    try { T.cancel(); } catch { /* nothing up */ } btn.remove(); H.hide(); if (play.route === line) play.route = null; if (play.busy === 'hotseat') play.busy = null; if (cops != null && ctx.cops) ctx.cops.enabled = cops; play.keep();
    if (asked) ctx.menu?.map?.go?.(asked.slug); const best = record && climb.rung > 1 ? ` Rung ${climb.rung} is your best yet.` : '';
    const sum = paid.toLocaleString('en-US'); if (why === 'top') ctx.music?.sting?.('won');
    if (why === 'top') over(`The top! +${sum} coins`, 'The HOTSEAT plate is in your garage.'); else if (why === 'wrong') over(paid ? `You leave with ${sum} coins` : 'No coins this time', `That question will be back.${best}`);
    else over(paid ? `${why === 'none' ? 'No answer, so you keep' : 'You took'} ${sum} coins` : 'You left the hot seat', (answer ? `The answer was "${answer}."` : '') + best);
    return true; };
  const take = () => { if (ended || climb.out || climb.rung >= TOP || T.cardOpen) return false; if (!climb.pot) { say('Nothing to take yet. Get one right first', 1800); return false; } return finish('take'); };
  const tick = dt => { if (ended) return; if ((routeT -= dt) <= 0 && phase !== 'look') { routeT = 2; if (phase === 'wait' && (!goal || gap(goal) < 260)) goal = onward() || goal; if (goal) play.route = line = wayTo(ctx, goal.x, goal.z); }
    if (phase === 'wait' && !T.busy && (t -= dt) <= 0) { phase = 'look'; k = 0; } else if (phase === 'look') look(); };
  draw(); say(rematch ? 'Hot seat! First, the one that got you' : `Hot seat! ${double ? 'Double pay, first one today' : 'Honk any time to take the pot'}`, 3000);
  return { tick, take, quit: () => finish('take'), climb };
};
