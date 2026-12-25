// The car gets beat up, and coins or right answers put it right.
// buildDamage(ctx) returns:
//   hit(e)            the car ran into something: car.js reports it through feel.js
//   bonus()           coins for a smashing streak, paid here, and how many (feel.js says it)
//   price(id), step(id), fix(id)   one car's repair, for the garage
//   dress(id, group)  puts the same damage on the garage's own copy of a car
// Damage is kept for each car in the saved game. It only counts while just driving around in a car of one's own:
// races, missions, chases, the cup, the lessons, the daily run, boats, and borrowed cars cost nothing and slow nobody down.
import { FREE, MARKS, NAMES, add, bonusOf, hitCost, marksFor, mend, paceOf, priceOf, smashCost, stepOf, tidy } from './damage-math.js';
import { makeWear } from './damage-looks.js';

const CSS = `
.hud .wear{display:flex;align-items:center;gap:calc(var(--u)*.35);height:calc(var(--u)*3.4);min-height:44px;padding:0 calc(var(--u)*.7);background:#fff}
.hud .wear[hidden]{display:none}.hud .wear svg{width:calc(var(--u)*1.8);height:calc(var(--u)*1.8);display:block}
.hud .wear i{display:block;width:calc(var(--u)*.55);height:calc(var(--u)*1.5);background:#d9d9d9;border:2px solid #111;border-radius:3px}.hud .wear i.on{background:#d2161e}
.hud .fixer{position:absolute;left:50%;bottom:calc(max(env(safe-area-inset-bottom),0px) + var(--u)*2);transform:translateX(-50%);width:min(56%,30rem);padding:calc(var(--u)*.7) calc(var(--u)*1.2);background:#fff;color:#111;border:calc(var(--u)*.3) solid #111;border-radius:calc(var(--u)*.9);box-shadow:0 calc(var(--u)*.3) 0 #111;text-align:center;font:500 max(15px,calc(var(--u)*1.35))/1.35 "Libre Franklin",system-ui,sans-serif}
.hud .fixer[hidden]{display:none}.hud .fixer b{display:block;font:400 max(19px,calc(var(--u)*2))/1.15 "Lilita One","Arial Black",sans-serif}
.hud:has(.fixer:not([hidden])) .hint,.hud:has(.fixer:not([hidden])) .sight{opacity:0}
@media (max-width:1180px){.hud .fixer{bottom:calc(max(env(safe-area-inset-bottom),0px) + var(--u)*5)}}
@media (max-width:560px){.hud .fixer{width:88%;bottom:calc(var(--u)*12)}}
.hud.touch .fixer{bottom:auto;top:calc(max(env(safe-area-inset-top),var(--u)*.8) + var(--u)*11.5);width:min(84%,30rem)}
@media (orientation:landscape){.hud.touch .fixer{top:max(env(safe-area-inset-top),calc(var(--u)*.8));width:42%}}
@media (orientation:portrait) and (max-width:700px){.hud.touch:has(.fixer:not([hidden])) .goals{visibility:hidden}}
`;
const SHOP = { slug: 'quagmire', name: 'Quagmire\'s garage', r: 2.4 };                       // a real garage from the show, next door to where every drive starts
const round = v => Math.round(v * 100) / 100;

export const buildDamage = ctx => {
  const { THREE, scene, play } = ctx, save = play.save, car = ctx.car, state = car.state, body = car.physics.s, hud = ctx.look.hud, doc = document, wear = makeWear(THREE), T = () => ctx.trivia;
  const kept = save.damage && typeof save.damage === 'object' && !Array.isArray(save.damage) ? save.damage : save.damage = {}; if (!kept.cars || typeof kept.cars !== 'object' || Array.isArray(kept.cars)) kept.cars = {};
  const ready = new Set(), rec = id => { if (!ready.has(id)) { ready.add(id); if (Object.hasOwn(kept.cars, id)) kept.cars[id] = tidy(kept.cars[id]); } return Object.hasOwn(kept.cars, id) ? kept.cars[id] : kept.cars[id] = { d: 0, m: [] }; };
  const on = () => save.options.damage !== false, mine = () => on() && car.id === save.car, free = () => mine() && !play.busy, asking = () => !!(T()?.busy || T()?.cardOpen), level = id => on() ? rec(id).d : 0;

  // ---- how the car looks ----
  const dents = c => { const n = marksFor(c.d); return n ? c.m.slice(-n) : []; }; // the newest ones
  let model = null, look = null, loose = false, shownStep = 0;
  const draw = () => { loose = false; const c = mine() ? rec(car.id) : { d: 0, m: [] }; shownStep = stepOf(c.d); look.show(c.d, dents(c)); };
  const watch = () => { if (car.model === model) return; look?.drop(); model = car.model; car.group.userData.half = (model.length || 4.84) / 2; look = wear.dress(model.body, model.length || 4.84); draw(); };
  // where the car was hit, in its own space
  const markOf = (x, z, nx, nz, power) => { const s = Math.sin(state.heading), c = Math.cos(state.heading), dx = x - state.x, dz = z - state.z, half = car.group.userData.half; return [Math.max(-1.3, Math.min(1.3, dx * c - dz * s)), Math.max(-half, Math.min(half, dx * s + dz * c)), nx * c - nz * s, nx * s + nz * c, Math.min(1, power / 20)].map(round); };
  const worse = (more, mark) => { const c = rec(car.id), old = c.d; c.d = add(c.d, more); if (c.d === old && !mark) return; if (mark) { c.m.push(mark); if (c.m.length > MARKS) c.m.shift(); }
    if (stepOf(c.d) !== shownStep) draw(); else if (mark) look.press(mark); play.keep(); };

  // ---- what adds to it ----
  let lastT = -1e9, lastN = 0, owed = 0, front = 0;
  const hit = e => { watch(); if (!on()) return; const now = performance.now(), cost = hitCost(e.power), again = now - lastT < 280; if (again && cost <= lastN) return; const more = again ? cost - lastN : cost; lastT = now; lastN = cost;
    const mark = !again && e.power > 6.5 ? markOf(e.x, e.z, e.nx, e.nz, e.power) : null;
    if (free()) { if (more > 0) worse(more, mark); } else if (mark) { loose = true; look.press(mark); } }; // a dent from a race is only for show, and gone after it
  play.on('smash', e => { if (!free() || state.speed < 4) return; watch(); const c = rec(car.id), cost = smashCost(e?.kind), room = 100 - c.d; owed += Math.min(room, cost); front += cost; let mark = null;
    if (front > 13 && e?.x === e?.x && e?.x !== undefined) { front = 0; const s = Math.sin(state.heading), k = Math.cos(state.heading); mark = markOf(e.x, e.z, -s, -k, 9); } worse(cost, mark); });
  const bonus = () => { const n = free() ? bonusOf(owed) : 0; owed = 0; if (n) play.earn(n, 'streak'); return n; };

  // ---- what takes it off ----
  let words = '', wordsT = 0; const tell = t => { words = t; wordsT = 6; };
  play.on('answer', a => { if (!a?.right || !mine()) return; const c = rec(car.id), was = stepOf(c.d); if (!c.d) { if (loose) draw(); return; } c.d = mend(c.d); c.m = dents(c); draw(); play.keep(); if (was) tell(c.d ? 'Right answer: some damage fixed for free' : 'Right answer: good as new'); });
  const price = id => priceOf(level(id)), step = id => stepOf(level(id));
  const fix = id => { const n = price(id); if (!n || !play.spend(n)) return false; kept.cars[id] = { d: 0, m: [] }; play.keep(); if (id === car.id) draw(); return true; };
  play.on('options', () => { if (look) draw(); });

  // ---- the garage's own copy of a car ----
  const copies = new WeakMap();
  const dress = (id, group) => { const b = group?.children[0]; if (!b) return; const c = on() ? rec(id) : { d: 0, m: [] }; let w = copies.get(group); if (!w) { if (!stepOf(c.d)) return; copies.set(group, w = wear.dress(b, group.userData.long || 4.4)); const old = group.userData.dispose; group.userData.dispose = () => { old?.(); w.drop(); }; } w.show(c.d, dents(c)); };

  // ---- the sign by the coins, there only while something is broken ----
  { const s = doc.createElement('style'); s.textContent = CSS; doc.head.append(s); }
  const sign = doc.createElement('button'); sign.type = 'button'; sign.className = 'wear'; sign.hidden = true; sign.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 2.5a6 6 0 0 0-5.7 7.9L2.6 17.6a2.7 2.7 0 0 0 3.8 3.8l7.2-7.2a6 6 0 0 0 7.6-7.7l-3.6 3.6-3.1-.6-.6-3.1 3.6-3.6a6 6 0 0 0-2-.3Z" fill="#111"/></svg><i></i><i></i><i></i><i></i>'; hud.el.querySelector('.tl').append(sign);
  const pips = [...sign.querySelectorAll('i')]; sign.addEventListener('click', () => { sign.blur(); ctx.menu?.garage?.(car.id); });
  let signKey = ''; const drawSign = () => { const n = free() && !asking() && !ctx.menu?.screen ? step(car.id) : 0, key = n ? n + '|' + price(car.id) : ''; if (key === signKey) return; signKey = key; sign.hidden = !n; if (!n) return; pips.forEach((p, i) => p.classList.toggle('on', i < n)); sign.title = `${NAMES[n]}: fix it for ${price(car.id)} coins (garage)`; sign.setAttribute('aria-label', `${NAMES[n]}, damage ${n} of 4. Open the garage to fix it for ${price(car.id)} coins`); };

  // ---- the repair spot: the driveway by Quagmire's garage. The price is up before the car gets there ----
  const lot = ctx.world.net?.named?.[SHOP.slug], at = lot?.drive ? { x: lot.drive.x, z: lot.drive.z } : null, card = doc.createElement('div'); card.className = 'fixer'; card.hidden = true; card.setAttribute('role', 'status'); hud.el.append(card);
  let ring = null, cardKey = '', cardT = 0, doneT = 0;
  const drawCard = (key, text) => { if (key === cardKey) return; cardKey = key; card.hidden = !key; cardT = 0; if (key) { card.innerHTML = '<b></b><span></span>'; card.firstChild.textContent = SHOP.name; card.lastChild.textContent = text; } };
  const dropRing = () => { if (ring) { ctx.missions?.fx?.remove(ring); ring = null; } play.pins.delete('repair'); };
  const spot = dt => { if (!at) return; const n = free() ? price(car.id) : 0, d = Math.hypot(state.x - at.x, state.z - at.z), fx = ctx.missions?.fx;
    if (n && !play.pins.has('repair')) play.pins.set('repair', { x: at.x, z: at.z, color: '#9fd4f5', shape: 'ring' });
    if (!n) { if (ring || play.pins.has('repair')) dropRing(); } else if (!ring && d < 120 && fx?.beacon) ring = fx.add(fx.beacon(at.x, at.z, SHOP.r, '#9fd4f5', 'Repairs')); else if (ring && d > 150) { fx.remove(ring); ring = null; }
    if (doneT > 0) { if ((doneT -= dt) <= 0 || asking() || play.busy) { doneT = 0; drawCard('', ''); } return; }
    if (!n || d > 24 || asking() || ctx.menu?.screen) return drawCard('', '');
    const can = save.coins >= n; drawCard(n + '|' + can, can ? `Fix everything for ${n} coins. Roll into the blue ring to pay.` : `A repair costs ${n} coins and you have ${save.coins}. Every right answer fixes some for free.`); cardT += dt;
    if (can && cardT > 1.2 && d < SHOP.r + .5 && state.speed < 8 && fix(car.id)) { car.fx.twinkle(state.x, state.y, state.z); drawCard('done', `Good as new for ${n} coins. Drive safe, or do not.`); doneT = 3; } };

  // ---- every frame ----
  const warmed = wear.warm(); warmed.position.set(state.x, state.y - 2, state.z); scene.add(warmed); let warmN = 4, time = 0, smokeT = 0, slowT = 0;
  const update = dt => {
    if (warmN && !--warmN) warmed.removeFromParent(); watch(); time += dt; const now = free();
    if (loose && !play.busy) draw(); if (shownStep >= 3 && state.speed > 1 && !ctx.look.reducedMotion) look.swing(time);
    if (shownStep === 4 && (smokeT -= dt) <= 0) { smokeT = ctx.look.reducedMotion ? .7 : .24; const s = Math.sin(state.heading), k = Math.cos(state.heading), z = (model.length || 4.4) * .34; car.fx.steam(state.x + s * z, state.y + 1, state.z + k * z, body.vx, body.vz, .45); }
    if ((slowT -= dt) > 0) return; const gone = .1 - slowT; slowT = .1; body.worn = paceOf(level(car.id), save.coins, now); drawSign(); spot(gone); // ten times a second is plenty for the rest
    if (words && (wordsT -= gone) > 0) { if (!asking() && !ctx.menu?.screen) { ctx.feel?.say(words, 1800); words = ''; } } else words = '';
    if (!kept.told && shownStep && now && !asking() && !ctx.menu?.screen && !hud.paused) { kept.told = true; play.keep(); hud.hint(`Dented! Right answers fix the car for free, or pay in the garage${hud.el.classList.contains('touch') ? '' : ' (G)'}.`, 8000); }
  };
  return { hit, bonus, price, step, fix, dress, update, name: id => NAMES[step(id)], shop: SHOP.name, at, FREE, get on() { return on(); }, get level() { return level(car.id); } };
};
