// Street items: things to use on the road, won with right answers. You hold one, and a tackle box can give you a spare for after it.
//   Getting one  - a right answer at an arch gives one about half the time (never two misses in a row), and yellow tackle boxes on some streets ask one quick question.
//   Using one    - F, the right stick pressed in, or the picture on the screen.
//   Alone        - items act on traffic, patrol cars, the poultry truck, things in the street, and coins.
//   With friends - they also act on other players through ctx.friends: { active, players(), send(type, data), on(type, fn) }, message type 'item', { item: its place in WIRE, x, z, heading, target }. Only ever add to the end of WIRE.
//                  Each player's own game decides whether that player was hit. A hit lasts at most 1.5 seconds, then nothing can hit you for 3, and nothing hits you during a question.
// buildItems(ctx) returns { held, give(id), use(), hitMe(kind), clear(), boxes, state, update }. Off switch: play.save.options.items === false.
import { circleBox } from './car-physics.js';
import { itemModels, ICONS } from './items-models.js';

const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, wrap = a => { a %= TAU; return a > Math.PI ? a - TAU : a < -Math.PI ? a + TAU : a; };
// name, what it does in a few words, and how long it stays on your car (0 = over at once)
export const ITEMS = {
  spill: { name: 'Chowder spill', tip: 'Drops behind you', last: 0 },
  coffee: { name: 'Hot coffee', tip: 'Half a tank of boost', last: 0 },
  ring: { name: 'Life ring', tip: 'Stops one hit', last: 12 },
  horn: { name: 'Foghorn', tip: 'Clears the road', last: 0 },
  barrel: { name: 'Runaway barrel', tip: 'Rolls ahead', last: 0 },
  suds: { name: 'Soap suds', tip: 'Everyone nearby slides', last: 0 },
  crate: { name: 'Lobster crate', tip: 'A decoy behind you', last: 0 },
  magnet: { name: 'Coin magnet', tip: 'Pulls coins to you', last: 9 },
};
const IDS = Object.keys(ITEMS), WIRE = ['spill', 'horn', 'barrel', 'suds', 'crate'], SHARED = new Set(WIRE), ROOM = { boxes: 6, barrels: 6, crates: 8, spills: 12, waves: 4 }, HORN_R = 34, SUDS_R = 42;
const HIT = { spill: ['You slipped on chowder', 1.3], barrel: ['A barrel got you', 1.4], crate: ['It was a decoy', 1.3], horn: ['That was loud', .8] }, SAFE = 3, SLICK = 3;
const CSS = `
.drive .item{position:absolute;display:none;left:var(--l);bottom:var(--b);width:calc(var(--u)*8.6);min-width:84px;border-radius:calc(var(--u)*.9);background:#fff;padding:calc(var(--u)*.4);gap:calc(var(--u)*.15);text-align:center;font-size:max(var(--min,13px),calc(var(--u)*1.1));line-height:1.05}
.drive .item.on{display:grid}.drive.off .item{display:none}
.drive .item svg{width:calc(var(--u)*4.6);height:calc(var(--u)*4.6);min-width:44px;min-height:44px;display:block;margin:auto}
.drive .item kbd{position:absolute;right:-6px;top:-8px;background:#ffd60a;border:3px solid #111;border-radius:8px;padding:2px 7px;font:inherit}
.drive .item em{position:absolute;left:-6px;top:-8px;background:#111;color:#fff;border-radius:8px;padding:3px 7px;font:inherit}.drive .item em[hidden]{display:none}
.drive .item i{display:none;width:100%;height:8px;border:2px solid #111;border-radius:99px;background:#fff;overflow:hidden}.drive .item i s{display:block;height:100%;background:#d2161e;transform-origin:0 50%}
.drive .item.going{background:#fff3b8}.drive .item.going i{display:block}.drive .item.going kbd{display:none}
.drive .item.pop{animation:item-pop .35s cubic-bezier(.2,1.6,.4,1)}@keyframes item-pop{from{transform:scale(.4)}}
.drive.touch .item{bottom:calc(var(--b) + 100px);font-size:max(var(--min,13px),calc(var(--u)*1.1))}.drive.touch .item kbd{display:none}
@media (orientation:landscape) and (max-height:520px){.drive.touch .item{left:calc(var(--l) + 184px);bottom:calc(var(--b) + 10px)}}
@media (prefers-reduced-motion:reduce){.drive .item.pop{animation:none}}`;

export const buildItems = ctx => {
  const { THREE, solids, play } = ctx, world = ctx.world, net = world.net, car = ctx.car.state, save = play.save, hud = ctx.look.hud, traffic = ctx.traffic, fx = ctx.car.fx, body = ctx.car.physics.s;
  const T = () => ctx.trivia, calm = () => !!ctx.look?.reducedMotion, ground = (x, z) => { const h = world.heightAt(x, z); return h === h ? h : 0; };
  const M = itemModels(ctx, ROOM), O = new THREE.Object3D(); O.rotation.order = 'YXZ';
  const say = (t, ms = 1800) => hud.message(t, ms);

  // ---- sound: short notes through the car's own sound switch ----
  const note = (from, to, len, at = 0, type = 'square', vol = .06) => { try { const A = ctx.car.audio; if (!A?.on) return; const ac = A.context, out = A.master; if (!ac || !out) return;
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at + .01; o.type = type; o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .015); g.gain.setValueAtTime(vol, t + len * .6); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(out); o.onended = () => g.disconnect(); o.start(t); o.stop(t + len + .05); } catch { /* no sound */ } };
  const SOUND = {
    get: () => { note(523, 523, .08); note(784, 784, .08, .09); note(1046, 1046, .16, .18); },
    spill: () => note(420, 90, .28, 0, 'sine', .14), coffee: () => { note(180, 900, .5, 0, 'sawtooth', .05); note(90, 450, .5, 0, 'square', .04); }, ring: () => { note(392, 392, .1, 0, 'triangle', .12); note(587, 587, .2, .1, 'triangle', .12); },
    horn: () => { note(98, 92, 1.1, 0, 'sawtooth', .13); note(147, 139, 1.1, 0, 'sawtooth', .09); note(73, 69, 1.1, 0, 'square', .06); }, barrel: () => { for (let i = 0; i < 4; i++) note(120 - i * 8, 60, .09, i * .1, 'triangle', .14); },
    suds: () => { for (let i = 0; i < 5; i++) note(700 + i * 170, 1200 + i * 170, .07, i * .06, 'sine', .07); }, crate: () => { note(200, 110, .1, 0, 'square', .06); note(160, 90, .12, .12, 'square', .06); }, magnet: () => note(220, 440, .45, 0, 'triangle', .1),
    hit: () => note(500, 90, .5, 0, 'triangle', .14), save: () => { note(300, 900, .14, 0, 'triangle', .12); note(900, 1300, .1, .14, 'triangle', .1); }, burst: () => note(170, 50, .18, 0, 'square', .08),
  };

  // ---- the button: a picture, its name, and a bar while the item is working ----
  if (!document.getElementById('items-css')) { const s = document.createElement('style'); s.id = 'items-css'; s.textContent = CSS; document.head.append(s); }
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'item'; btn.innerHTML = '<span class="pic"></span><span class="nm"></span><kbd>F</kbd><em hidden>+1</em><i aria-hidden="true"><s></s></i>'; ctx.car.input.el.append(btn);
  const pic = btn.querySelector('.pic'), nm = btn.querySelector('.nm'), bar = btn.querySelector('s'), more = btn.querySelector('em'); let shown = '', barAt = -1;
  const showSlot = pop => { const id = held || (going.t > 0 ? going.id : ''), key = id + (held ? '!' : '') + spare; if (key === shown) return; shown = key; btn.classList.toggle('on', !!id); btn.classList.toggle('going', !!id && !held); if (!id) return;
    pic.innerHTML = ICONS[id]; nm.textContent = ITEMS[id].name; more.hidden = !spare; btn.setAttribute('aria-label', held ? `Use the item: ${ITEMS[id].name}. ${ITEMS[id].tip}${spare ? '. Next: ' + ITEMS[spare].name : ''}` : `${ITEMS[id].name} is working`); btn.classList.remove('pop'); if (pop && !calm()) { void btn.offsetWidth; btn.classList.add('pop'); } };

  // ---- what you hold ----
  let on = save.options.items !== false, held = '', spare = '', bag = [], dry = 0, told = 0, tellT = 0, time = 0, asking = false, padWas = true, nagT = 0;
  const going = { id: '', t: 0, of: 1 };                                                       // the item working on your own car
  const blocked = () => !!(hud.paused || T()?.cardOpen || car.frozen || ctx.menu?.screen);
  const draw = () => { // every item comes round before any repeats; in a chase, coins can wait
    if (!bag.length) { bag = [...IDS]; for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = bag[i]; bag[i] = bag[j]; bag[j] = t; } }
    const k = ctx.cops?.stars > 0 ? bag.findIndex(i => i !== 'magnet') : 0; return bag.splice(Math.max(0, k), 1)[0]; };
  const give = (id, later = .01, extra = false) => { if (!on || held && (!extra || spare)) return false; id ||= draw(); if (!ITEMS[id]) return false; if (held) { spare = id; SOUND.get(); showSlot(true); say(`Spare item: ${ITEMS[id].name}`, 1800); play.emit('item-got', { id }); return true; } held = id; padWas = true; tellT = later; SOUND.get(); showSlot(true); play.emit('item-got', { id }); return true; };
  const tell = () => { if (!held) return; const i = ITEMS[held]; if (told++ < 2) say(`${i.name}: ${ctx.car.input.el.classList.contains('touch') ? 'tap it to use it' : 'press F to use it'}`, 2200); /* its picture says the rest */ };
  play.on('answer', e => { if (!on || held || asking || play.busy === 'daily' || !e?.right || !T()?.arches?.active) return; if (Math.random() < .5 || ++dry > 1) { dry = 0; give('', 1); } });

  // ---- who is around: fills a list that is used again and again ----
  const nearO = [], nearK = []; let nearN = 0;
  const pick = (list, k, x, z, r2) => { for (const o of list) if (o.on && !o.hidden && (o.x - x) * (o.x - x) + (o.z - z) * (o.z - z) < r2) { nearK[nearN] = k; nearO[nearN++] = o; } };
  const sweep = (x, z, r, parked) => { nearN = 0; const r2 = r * r; if (traffic) { pick(traffic.cars, 'car', x, z, r2); if (parked) pick(traffic.parked, 'car', x, z, r2); } if (ctx.cops) pick(ctx.cops.cars, 'cop', x, z, r2);
    if (ctx.extras?.active === 'feud') { const k = ctx.extras.state.k; if ((k.x - x) ** 2 + (k.z - z) ** 2 < r2) { nearK[nearN] = 'truck'; nearO[nearN++] = k; } }
    if (ctx.foes) for (const o of ctx.foes.list) if (ctx.foes.open(o) && (o.x - x) ** 2 + (o.z - z) ** 2 < r2) { nearK[nearN] = 'foe'; nearO[nearN++] = o; } }; // the rivals in a race
  // chasers that are spinning, sliding about, or looking into a crate
  const dizzy = Array.from({ length: 10 }, () => ({ o: null, t: 0, spin: 0, how: '' }));
  const isDizzy = o => { for (const d of dizzy) if (d.t > 0 && d.o === o) return true; return false; };
  const daze = (o, t, spin, how) => { let d = dizzy[0]; for (const q of dizzy) if (q.o === o) { d = q; break; } else if (q.t < d.t) d = q; d.o = o; d.t = t; d.spin = spin; d.how = how; };
  const side = () => Math.random() < .5 ? -1 : 1;
  const knock = (k, o, vx, vz, spin) => { // send one of them off with this push
    if (k === 'foe') return ctx.foes.hit(o, vx, vz, spin);
    if (k === 'car') { if (o.mode === traffic.modes.FREE) return false; const v = (o.speed || 0) * .5; traffic.shove(o, Math.sin(o.heading) * v + vx, Math.cos(o.heading) * v + vz, spin); return true; }
    if (isDizzy(o)) return false; o.kx += vx; o.kz += vz; o.speed *= .25; daze(o, 1.4, spin * 2, 'spin'); return true; };

  // ---- things on the road, in fixed pools ----
  const pool = (n, more) => Array.from({ length: n }, () => ({ t: 0, age: 0, x: 0, y: 0, z: 0, h: 0, mine: true, ...more }));
  const spills = pool(ROOM.spills), crates = pool(ROOM.crates), barrels = pool(ROOM.barrels, { v: 0, roll: 0, aim: 0, off: 0, think: 0, hits: 0, on: false }), waves = pool(ROOM.waves); let live = 0;
  const lay = (list, x, z, h, t, mine) => { let o = list[0]; for (const q of list) if (q.t < o.t) o = q; o.t = t; o.age = 0; o.x = x; o.z = z; o.y = ground(x, z); o.h = h; o.mine = mine; live = 1; return o; };
  const puffs = (x, y, z, n, r, how = 'dust') => { if (calm()) n = Math.ceil(n / 3); for (let i = 0; i < n; i++) { const a = i / n * TAU; fx[how](x + Math.sin(a) * r, y + .3, z + Math.cos(a) * r, Math.sin(a) * 14, Math.cos(a) * 14, 1.6); } };
  const burst = o => { o.t = 0; puffs(o.x, o.y, o.z, 9, .5); fx.sparks(o.x, o.y + .4, o.z, 0, 0, 9); if (Math.hypot(o.x - car.x, o.z - car.z) < 90) SOUND.burst(); };
  const roll = (x, z, h, mine) => { const b = lay(barrels, x, z, h, 5, mine); b.v = 27; b.roll = 0; b.aim = h; b.think = 0; b.hits = 0; b.on = false; return b; };
  // the foghorn pushes whatever is in front, or right beside, off to its own side of the street: 1, -1, or 0 for out of reach
  const across = (x, z, h, ox, oz) => { const dx = ox - x, dz = oz - z, s = Math.sin(h), c = Math.cos(h); return Math.hypot(dx, dz) > (dx * s + dz * c > 0 ? HORN_R : 10) ? 0 : dx * c - dz * s >= 0 ? 1 : -1; };
  const spot = d => [car.x + Math.sin(car.heading) * d, car.z + Math.cos(car.heading) * d];

  const act = {
    spill: () => { const at = spot(-4.6); lay(spills, at[0], at[1], car.heading, 26, true); return at; },
    crate: () => { const at = spot(-4.4); lay(crates, at[0], at[1], car.heading + .4, 40, true); return at; },
    barrel: () => { const at = spot(3.8); roll(at[0], at[1], car.heading, true); return at; },
    horn: () => { const s = Math.sin(car.heading), c = Math.cos(car.heading); sweep(car.x, car.z, HORN_R); for (let i = 0; i < nearN; i++) { const o = nearO[i], w = across(car.x, car.z, car.heading, o.x, o.z); if (w) knock(nearK[i], o, c * w * 9 + s * 3, -s * w * 9 + c * 3, nearK[i] === 'foe' ? 0 : w * .5); } lay(waves, car.x, car.z, 0, .55, true); },
    suds: () => { sweep(car.x, car.z, SUDS_R); for (let i = 0; i < nearN; i++) { const o = nearO[i], v = o.speed || 0; if (nearK[i] === 'foe') ctx.foes.soap(o); else if (nearK[i] !== 'car') daze(o, SLICK, side(), 'slide'); else if (v > 2 && o.mode !== traffic.modes.FREE) traffic.shove(o, Math.sin(o.heading) * v, Math.cos(o.heading) * v, side() * 1.1); } puffs(car.x, car.y, car.z, 26, 2.4, 'smoke'); },
    coffee: () => { ctx.feel?.addBoost(.5); const v = ctx.feel ? 4 : 10; body.vx += Math.sin(body.heading) * v; body.vz += Math.cos(body.heading) * v; }, // a kick at once, and half a meter to burn
    ring: () => {}, magnet: () => { magT = 0; },
  };
  const send = (n, at) => { const F = ctx.friends; if (!F?.active || !SHARED.has(n)) return; try { F.send('item', { item: WIRE.indexOf(n), x: +(at?.[0] ?? car.x).toFixed(2), z: +(at?.[1] ?? car.z).toFixed(2), heading: +car.heading.toFixed(3), target: '' }); } catch (e) { console.warn('item was not sent', e); } };
  const use = () => { if (!on || !held || blocked()) return false; if (play.busy === 'daily') { say('No items in the daily run'); return false; }
    const id = held, i = ITEMS[id]; held = spare; spare = ''; tellT = 0; if (i.last) stop(); const at = act[id](); if (i.last) { going.id = id; going.t = going.of = i.last; barAt = -1; } SOUND[id](); send(id, at); showSlot(); play.emit('item-used', { id }); return true; };

  // ---- getting hit ----
  let hitT = 0, hitOf = 1, safeT = 0, slickT = 0, spin = 1, slickP = null, grip0 = 0, yaw0 = 0;
  const unslick = () => { if (slickP) { slickP.grip = grip0; slickP.yawResp = yaw0; slickP = null; } };
  const turned = a => { const g = ctx.car.model?.group; if (g && g.rotation.y !== a) g.rotation.y = a; };                 // only the picture of the car spins, so the camera stays steady
  const canHit = () => on && safeT <= 0 && !blocked() && !T()?.busy;
  const hitMe = (kind, vx = 0, vz = 0) => { if (!canHit()) return false;
    if (going.id === 'ring' && going.t > 0) { stop(); safeT = SAFE; SOUND.save(); say('Your life ring took it', 1500); showSlot(); return true; }
    if (kind === 'suds') { slickT = SLICK; safeT = SLICK + SAFE; say('Soap! Steer gently', 1700); SOUND.suds(); return true; }
    const [words, secs] = HIT[kind] || HIT.spill; hitT = hitOf = secs; safeT = secs + SAFE; spin = kind === 'horn' ? 0 : side(); body.vx += vx; body.vz += vz; say(words, 1500); SOUND.hit(); return true; };
  // a message from another player: checked, because it comes from outside
  const heard = d => { if (!on || !d || typeof d !== 'object' || !SHARED.has(d.n)) return; const x = +d.x, z = +d.z, h = +d.heading || 0; if (!Number.isFinite(x) || !Number.isFinite(z) || !Number.isFinite(h)) return;
    const F = ctx.friends, me = F?.id ?? F?.me?.id, gap = Math.hypot(x - car.x, z - car.z); if (gap > 400 || (d.target && me != null && d.target !== me)) return;
    if (d.n === 'spill') lay(spills, x, z, h, 26, false); else if (d.n === 'crate') lay(crates, x, z, h + .4, 40, false); else if (d.n === 'barrel') { roll(x, z, h, false); if (gap < 60) SOUND.barrel(); }
    else if (d.n === 'horn') { lay(waves, x, z, 0, .55, false); if (gap < 90) SOUND.horn(); const w = across(x, z, h, car.x, car.z); if (w) hitMe('horn', Math.cos(h) * w * 6, -Math.sin(h) * w * 6); }
    else { puffs(x, ground(x, z), z, 18, 2.4, 'smoke'); if (gap < SUDS_R) hitMe('suds'); } };
  const foe = (n, x, z, heading) => heard({ n, x, z, heading });                                // a rival in a race uses one
  let joined = null, joinT = 0, people = null;
  const friendAt = (x, z, r) => { if (people) for (const p of people) if ((p.x - x) * (p.x - x) + (p.z - z) * (p.z - z) < r * r) return true; return false; };

  // ---- the coin magnet: coins close by leave their line and fly to the car; ones it did not reach go back ----
  const pulled = Array.from({ length: 40 }, () => ({ c: null, x: 0, y: 0, z: 0 })); let magT = 0;
  const putBack = p => { const c = p.c; c.x = p.x; c.y = p.y; c.z = p.z; p.c = null; };
  const magnet = dt => { const coins = ctx.collect?.coins; if (!coins) return;
    for (const p of pulled) if (p.c && !p.c.on) putBack(p);
    if ((magT -= dt) <= 0) { magT = .15; for (const c of coins) { if (!c.on || (c.x - car.x) * (c.x - car.x) + (c.z - car.z) * (c.z - car.z) > 324) continue; let slot = null, have = false; for (const p of pulled) { if (p.c === c) { have = true; break; } if (!p.c) slot ||= p; } if (have) continue; if (!slot) break; slot.c = c; slot.x = c.x; slot.y = c.y; slot.z = c.z; } }
    const v = 20 + Math.abs(car.speed || 0); for (const p of pulled) { const c = p.c; if (!c) continue; const dx = car.x - c.x, dy = car.y + .7 - c.y, dz = car.z - c.z, d = Math.hypot(dx, dy, dz) || 1, m = Math.min(1, v * dt / d); c.x += dx * m; c.y += dy * m; c.z += dz * m; } };
  function stop() { if (going.id === 'magnet') for (const p of pulled) if (p.c) putBack(p); going.t = 0; going.id = ''; }

  // ---- tackle boxes: about two dozen streets, the same ones every time ----
  const boxes = (() => { const rnd = ctx.random(2718), all = [], out = [], jumps = [...(ctx.props?.debug?.bumps || []), ...(ctx.props?.debug?.ramps || [])], start = world.spawn || world.start;
    for (const r of net.roads) if (r.len > 90) for (let s = 35 + rnd() * 30; s < r.len - 35; s += 60 + rnd() * 40) { const p = net.at(r, s), off = (rnd() < .5 ? 1 : -1) * r.hw * .45; all.push({ x: p.x + p.nx * off, z: p.z + p.nz * off, k: rnd() }); }
    for (const p of all) { const d = Math.hypot(p.x - start.x, p.z - start.z); if (d > 60 && d < 200) p.k = d / 1000 - 1; } all.sort((a, b) => a.k - b.k);  // the first one is close to where you start
    for (const p of all) { if (out.length >= 26) break; if (out.some(q => Math.hypot(q.x - p.x, q.z - p.z) < 190) || jumps.some(q => Math.hypot(q.x - p.x, q.z - p.z) < 18)) continue; if (net.outside?.(p.x, p.z) > 0 || world.surfaceAt(p.x, p.z) !== 'road' || ctx.collect?.canReach?.(p.x, p.z) === false) continue; out.push({ id: 'box' + out.length, x: p.x, z: p.z, y: ground(p.x, p.z), back: 0, pin: { x: p.x, z: p.z, color: '#19a59a', shape: 'dot', edge: false } }); }
    return out; })();
  const close = []; let lookT = 0;
  const openBox = async b => { const t = T(); if (!t?.card || !t.question) return; const q = t.question({ short: true }); if (!q) return; asking = true; b.back = time + 60; const v = clamp(car.forward || 0, 0, 24);
    try { const r = await t.card({ question: q, title: 'Tackle box' }); if (r?.right) give('', .3, true); else if (!r?.canceled) say('It stays shut this time', 1600); } catch (e) { console.warn('tackle box question failed', e); }
    asking = false; safeT = Math.max(safeT, 1.5); if (!car.frozen) { body.vx = Math.sin(body.heading) * v * .85; body.vz = Math.cos(body.heading) * v * .85; } }; // roll on at about the speed you came in with
  const findBoxes = () => { close.length = 0; for (const b of boxes) { const d2 = (b.x - car.x) ** 2 + (b.z - car.z) ** 2; if (b.back && time > b.back && d2 > 3600) b.back = 0; const show = !b.back && !play.busy && d2 < 32400 && close.length < ROOM.boxes;
    if (show) { close.push(b); if (!play.pins.has(b.id)) play.pins.set(b.id, b.pin); } else if (play.pins.has(b.id)) play.pins.delete(b.id); } };
  const nag = t => { if (nagT < 0) { nagT = 5; say(t, 1600); } };
  const touchBox = () => { for (const b of close) { if (b.back || (b.x - car.x) ** 2 + (b.z - car.z) ** 2 > 6.8 || Math.abs(b.y - car.y) > 3) continue; if (spare) nag('You are holding two items. Use one first'); else if (ctx.cops?.stars > 0) nag('Lose the patrol cars first'); else if (!play.busy && !asking && !T()?.busy) openBox(b); } };

  // ---- drawing ----
  const set = (mesh, n, x, y, z, rx, ry, s = 1) => { O.position.set(x, y, z); O.rotation.set(rx, ry, 0); O.scale.setScalar(s); O.updateMatrix(); mesh.setMatrixAt(n, O.matrix); };
  const count = (mesh, n) => { if (n || mesh.count) { mesh.count = n; mesh.visible = n > 0; mesh.instanceMatrix.needsUpdate = true; } };
  const drawBoxes = () => { let n = 0; const still = calm(); for (const b of close) { if (b.back) continue; set(M.tackle, n, b.x, b.y + 1.15 + (still ? 0 : Math.sin(time * 2.4 + b.x) * .13), b.z, 0, still ? .5 : time * 1.3 + b.z); set(M.disc, n++, b.x, b.y + .07, b.z, 0, 0); } count(M.tackle, n); count(M.disc, n); };

  // ---- a barrel follows the bends of its street, knocks things about, and breaks on anything that will not move ----
  const rollOn = (b, dt) => {
    if ((b.think -= dt) <= 0) { b.think = .12; const hit = net.nearest(b.x, b.z); if (hit && hit.d < 1) { const p = net.at(hit.road, hit.s), dot = p.tx * Math.sin(b.h) + p.tz * Math.cos(b.h); if (Math.abs(dot) > .6) { const w = dot > 0 ? 1 : -1, lat = (b.x - p.x) * p.nx + (b.z - p.z) * p.nz; if (!b.on) { b.on = true; b.off = clamp(lat * w, -hit.road.hw * .6, hit.road.hw * .6); } const k = clamp((lat - b.off * w) * .15, -.5, .5); b.aim = Math.atan2(p.tx * w - p.nx * k, p.tz * w - p.nz * k); } } }
    b.h = wrap(b.h + clamp(wrap(b.aim - b.h), -2.6 * dt, 2.6 * dt)); const s = Math.sin(b.h), c = Math.cos(b.h); b.x += s * b.v * dt; b.z += c * b.v * dt; b.y = ground(b.x, b.z); b.roll += b.v * dt / .74;
    if (world.surfaceAt(b.x, b.z) === 'water') return burst(b);
    for (const q of solids.near(b.x, b.z, 1.2)) { if (q.car || q.h < .3 || !circleBox(b.x, b.z, .7, q)) continue; let gave = false; if (q.onHit) { try { gave = q.onHit(b.v, s * b.v, c * b.v) === true; } catch { gave = false; } } if (!gave) return burst(b); }
    sweep(b.x, b.z, 2.3, true); for (let i = 0; i < nearN; i++) { const o = nearO[i], w = (o.x - b.x) * c - (o.z - b.z) * s >= 0 ? 1 : -1; if (knock(nearK[i], o, s * 9 + c * w * 4, c * 9 - s * w * 4, w * 2)) { SOUND.burst(); fx.sparks(b.x, b.y + .4, b.z, 0, 0, 7); if (++b.hits > 4) return burst(b); } }
    if (b.mine ? friendAt(b.x, b.z, 2.4) : Math.hypot(b.x - car.x, b.z - car.z) < 2.4 && hitMe('barrel', s * 5, c * 5)) burst(b); };

  const things = dt => { let any = 0, n = 0; people = null; if (ctx.friends?.active) { try { people = ctx.friends.players(); } catch { people = null; } }
    for (const o of spills) { if (o.t <= 0) continue; o.t -= dt; o.age += dt; any = 1;
      sweep(o.x, o.z, 2.9); for (let i = 0; i < nearN; i++) if ((nearO[i].speed || 0) > 2) knock(nearK[i], nearO[i], 0, 0, side() * 2.6);
      if (!o.mine && Math.hypot(o.x - car.x, o.z - car.z) < 2.7 && Math.abs(car.speed) > 3 && !car.airborne) hitMe('spill');
      if (o.t > 0) set(M.spill, n++, o.x, o.y + .02, o.z, 0, o.h, Math.min(1, .3 + o.age * 3, Math.max(.01, o.t * 2))); } count(M.spill, n); n = 0;
    for (const o of crates) { if (o.t <= 0) continue; o.t -= dt; o.age += dt; any = 1;
      sweep(o.x, o.z, 13); for (let i = 0; i < nearN && o.t > 0; i++) { const q = nearO[i], k = nearK[i]; // a chaser stops to look; regular traffic just runs into it
        if (k === 'car' || k === 'foe') { if (Math.hypot(q.x - o.x, q.z - o.z) < 2.4 && knock(k, q, 0, 0, side())) burst(o); } else if (!isDizzy(q)) { daze(q, 4, 0, 'look'); o.t = Math.min(o.t, 4); } }
      if (o.t > 0 && (o.mine ? friendAt(o.x, o.z, 2.3) : Math.hypot(o.x - car.x, o.z - car.z) < 2.3 && hitMe('crate'))) burst(o);
      if (o.t > 0) set(M.crate, n++, o.x, o.y, o.z, 0, o.h, Math.min(1, .3 + o.age * 4, Math.max(.01, o.t * 2))); } count(M.crate, n); n = 0;
    for (const o of barrels) { if (o.t <= 0) continue; o.t -= dt; any = 1; if (o.t <= 0) burst(o); else rollOn(o, dt); if (o.t > 0) set(M.barrel, n++, o.x, o.y + .76, o.z, o.roll, o.h); } count(M.barrel, n); n = 0;
    for (const o of waves) { if (o.t <= 0) continue; o.t -= dt; any = 1; if (o.t > 0) set(M.wave, n++, o.x, o.y + .5, o.z, 0, 0, calm() ? 12 : 3 + (1 - o.t / .55) * HORN_R); } count(M.wave, n);
    for (const d of dizzy) { if (d.t <= 0) continue; d.t -= dt; any = 1; const o = d.o; if (d.t <= 0 || o.on === false) { d.t = 0; d.o = null; continue; }
      if (d.how === 'slide') { o.speed *= Math.exp(-.8 * dt); if (!calm()) o.heading = wrap(o.heading + Math.sin(time * 6 + d.spin) * 1.6 * dt); } else { o.speed = Math.min(o.speed, d.how === 'look' ? .4 : 2); if (d.spin && !calm()) o.heading = wrap(o.heading + d.spin * dt); } }
    live = any; };

  // what is working on your own car
  const mine = dt => { const ok = !blocked();
    if (going.t > 0) { going.t -= dt; if (going.id === 'magnet') magnet(dt); if (going.t <= 0) stop(); }
    if (going.id === 'ring') { set(M.ring, 0, car.x, car.y + .75, car.z, 0, calm() ? 0 : time * 1.5); count(M.ring, 1); } else count(M.ring, 0);
    if (hitT > 0) { hitT -= dt; const k = Math.exp(-.9 * dt); if (ok) { body.vx *= k; body.vz *= k; } const f = 1 - Math.max(0, hitT) / hitOf; turned(hitT > 0 && spin && !calm() ? spin * TAU * f * f * (3 - 2 * f) : 0); }
    if (slickT > 0) { slickT -= dt; const P = ctx.car.physics.spec; if (P !== slickP) { unslick(); slickP = P; grip0 = P.grip; yaw0 = P.yawResp; P.grip *= .55; P.yawResp *= .3; } if (ok && !calm()) body.yawRate += Math.sin(time * 4.2) * 2 * dt * Math.min(1, Math.abs(car.speed) / 12); if (slickT <= 0) unslick(); }
    if (safeT > 0) safeT -= dt; };

  const clear = () => { stop(); held = spare = ''; hitT = slickT = safeT = tellT = 0; turned(0); unslick(); for (const l of [spills, crates, barrels, waves, dizzy]) for (const o of l) o.t = 0; for (const b of boxes) play.pins.delete(b.id); close.length = 0; live = 0; for (const k in M) count(M[k], 0); showSlot(); };

  // ---- every frame ----
  let warm = 2; // the first two frames, still behind the loading screen, draw one of everything far below the town, so nothing has to be prepared mid-drive
  const update = dt => {
    if (warm) { for (const k in M) { set(M[k], 0, 0, -400, 0, 0, 0); count(M[k], 1); } if (!--warm) { lookT = 0; live = 1; } return; }
    if (warm === 0) { warm = false; for (const k in M) count(M[k], 0); }
    const want = save.options.items !== false; if (want !== on) { on = want; if (!on) clear(); } if (!on) return;
    time += dt; nagT -= dt;
    if ((lookT -= dt) <= 0) { lookT = .25; findBoxes(); }
    if (close.length || M.tackle.count) { drawBoxes(); touchBox(); }
    if (live) things(dt);
    if (going.t > 0 || hitT > 0 || slickT > 0 || safeT > 0 || M.ring.count) mine(dt);
    if (tellT > 0 && (tellT -= dt) <= 0) tell();
    if (held) { let down = false; for (const p of navigator.getGamepads?.() || []) if (p?.connected && p.buttons[11]?.pressed) down = true; if (down && !padWas) use(); padWas = down || blocked(); }
    showSlot(); if (going.t > 0 && !held) { const b = Math.ceil(going.t / going.of * 40); if (b !== barAt) { barAt = b; bar.style.transform = `scaleX(${b / 40})`; } }
    if ((joinT -= dt) <= 0) { joinT = 1; const F = ctx.friends; if (F && F !== joined && F.on) { joined = F; F.on('item', d => heard({ ...d, n: WIRE[d?.item] })); } }
  };
  addEventListener('keydown', e => { const t = e.target; if (e.code !== 'KeyF' || e.repeat || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(t?.tagName) || t?.isContentEditable) return; use(); });
  btn.addEventListener('pointerdown', e => { e.stopPropagation(); if (e.pointerType === 'touch') { e.preventDefault(); use(); } }); btn.addEventListener('click', () => { use(); btn.blur(); });

  return { get held() { return held; }, give, use, hitMe, foe, clear, boxes, meshes: M, button: btn, update,
    get state() { return { on, going: { ...going }, hitT, safeT, slickT, slick: !!slickP, spills: spills.filter(o => o.t > 0), crates: crates.filter(o => o.t > 0), barrels: barrels.filter(o => o.t > 0), dizzy: dizzy.filter(d => d.t > 0).map(d => d.how), pulled: pulled.filter(p => p.c).length }; } };
};
