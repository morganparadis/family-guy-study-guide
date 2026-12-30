// The Quahog Cup: four closed circuits, three laps each, seven rivals, points, standings, and a trophy.
//   cup-data.js the circuits and numbers, cup-course.js the racing line, cup-build.js everything that stands on it, cup-menu.js the screens. The rivals are the ones from races-rivals.js.
// buildCup(ctx) returns { go(v), quit(), screen(data), line(), active, update }. update is null unless a race is running, so the cup costs nothing in free roam.
// Everything is kept in play.save.cup: { level, trophies, laps: { circuit: { t, ghost } } }. A cup you step out of can be picked up again until the page is closed.
import { CIRCUITS, LEVELS, POINTS, PLACES, RIGHT, ROSTER, LAPS } from './cup-data.js';
import { buildCircuit, CUT_W } from './cup-course.js';
import { buildDressing } from './cup-build.js';
import { cupScreen } from './cup-menu.js';
import { makeRivals } from './races-rivals.js';
import { clockOf, packGhost, readGhost } from './races.js';

const clamp = (v, a, b) => v < a ? a : v > b ? b : v, PUSH = 2.6, STRIP = 1.1, TICK = .4, READ = 2.4, GIFTS = ['spill', 'coffee', 'ring', 'horn', 'barrel', 'suds', 'crate'];
export const buildCup = ctx => {
  const { THREE, scene, play } = ctx, net = ctx.world.net, car = ctx.car.state, body = ctx.car.physics.s, traffic = ctx.traffic, H = ctx.missions?.fx?.hud, hud = ctx.look.hud, T = () => ctx.trivia; if (!H || !traffic || !ctx.races) throw new Error('needs the races');
  const save = play.save.cup && typeof play.save.cup === 'object' ? play.save.cup : (play.save.cup = {}); save.trophies ||= {}; save.laps ||= {}; if (!LEVELS.some(l => l.id === save.level)) save.level = 'easy';
  const heightAt = (x, z) => ctx.world.heightAt(x, z) || 0, calm = () => !!ctx.look.reducedMotion, say = (t, ms = 1800, loud) => hud.message(t, ms, loud), doc = document;
  const tone = (f0, f1, len, at = 0, type = 'square', vol = .04) => { try { if (!ctx.car.fx.soundOn) return; const X = traffic.audio?.(); if (!X) return; const o = X.createOscillator(), g = X.createGain(), t = X.currentTime + at; o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(X.destination); o.start(t); o.stop(t + len + .05); } catch { /* no sound */ } };

  // ---- words on the screen, in the same look as the street races (their styles are already there). Made with the first race. ----
  let count = null, rush = null, pop = null, popT = 0, rivals = null, ghost = null, row = null, clockEl = null; const add = cls => { const e = doc.createElement('div'); e.className = cls; e.hidden = true; hud.el.append(e); return e; };
  const ready = () => { if (rivals) return; count = add('rc-count'); rush = add('rc-rush'); pop = add('rc-pop ink'); count.setAttribute('role', 'status'); pop.setAttribute('role', 'status'); hud.el.prepend(rush); rivals = makeRivals(ctx, ROSTER); row = doc.querySelector('.mis-pips'); clockEl = doc.querySelector('.mis-clock');
    ghost = new THREE.Mesh(traffic.models.kinds.wagon.geo, new THREE.MeshBasicMaterial({ color: '#8fe3ff', transparent: true, opacity: .38, depthWrite: false })); ghost.renderOrder = 3; ghost.frustumCulled = false; ghost.visible = false; };
  const shout = (big, small = '', bad = false, secs = 1.6) => { pop.innerHTML = '<b></b><span></span>'; pop.firstChild.textContent = big; pop.lastChild.textContent = small; pop.classList.toggle('bad', bad); pop.hidden = false; popT = secs; };

  const lines = new Map(), outline = id => { if (!lines.has(id)) { let l = []; try { const c = buildCircuit(net, CIRCUITS.find(d => d.id === id), LEVELS[0]); for (let i = 0; i < c.n; i += 3) l.push([c.X[i], c.Z[i]]); } catch (e) { console.warn('no outline for ' + id, e); } lines.set(id, l); } return lines.get(id); };

  let run = null, cup = null, solo = false, ending = false, was = null, signs = []; const nextPin = { x: 0, z: 0, color: '#ffd60a', shape: 'ring', edge: true };
  // the town steps aside for a race, and comes back after it
  const take = c => { play.busy = 'cup'; was = { cops: ctx.cops?.enabled ?? null, dens: traffic.density ?? 1 }; ctx.cops?.clear?.(); if (ctx.cops) ctx.cops.enabled = false; try { T()?.cancel?.(); } catch { /* nothing up */ } ctx.items?.clear?.(); traffic.setDensity?.(0);
    for (let s = 0; s < c.lap; s += 26) { const p = c.point(s), off = traffic.keepClear?.({ x: p.x, z: p.z, r: p.w + 6 }); if (typeof off === 'function') run.free.push(off); traffic.clearAt?.(p.x, p.z, 45); }
    signs = (ctx.missions?.spots || []).filter(s => s.beacon?.obj.visible).map(s => s.beacon.obj); for (const o of signs) o.visible = false; ctx.sky?.hold?.(...c.def.sky); };
  const give = () => { const r = run; run = null; api.update = null; if (play.busy === 'cup') play.busy = null; ctx.paved = null; for (const o of signs) o.visible = true; signs = []; if (was?.cops != null && ctx.cops) ctx.cops.enabled = was.cops; traffic.setDensity?.(was?.dens ?? 1); H.meter(null); H.hide(); row.innerHTML = ''; play.route = play.gateRoute = null; play.pins.delete('cup-next'); rivals.stop(); count.hidden = rush.hidden = pop.hidden = true; scene.remove(ghost); ctx.items?.clear?.(); if (r) { for (const f of r.free) f(); r.set?.take(); } ctx.sky?.release?.(); };

  // where the question arch can stand: a straight piece of an ordinary street, clear of the ramps, as near as can be to where the circuit wants it
  const askSpot = c => { const arches = T()?.arches; if (!arches?.okAt) return null; for (let k = 0; k <= 60; k++) { const s = (c.askAt + (k % 2 ? -1 : 1) * Math.ceil(k / 2) * 6 + c.lap) % c.lap, p = c.point(s); if (c.ramps.some(q => Math.abs(q.s - s) < 26) || c.gates.some(g => Math.abs(g - s) < 6)) continue; const hit = net.nearest(p.x, p.z); if (!hit) continue; const q = net.at(hit.road, hit.s), dot = q.tx * Math.sin(p.h) + q.tz * Math.cos(p.h); if (Math.abs(dot) < .97 || Math.hypot(q.x - p.x, q.z - p.z) > 2) continue; const at = arches.okAt(hit.road, hit.s, dot > 0 ? 1 : -1, 4, 44); if (!at) continue; const reach = c.reach(s, at.x, at.z); if (reach > 120) return { s, x: at.x, z: at.z, reach }; } return null; };

  const start = id => { if (run || play.busy) { say('Finish what you are doing first'); return false; } ready(); H.endOff(); H.brief(null); const mineCup = solo ? null : cup, def = CIRCUITS.find(d => d.id === id), level = mineCup?.level || LEVELS.find(l => l.id === save.level); let c = null; try { c = buildCircuit(net, { ...def, rivals: ROSTER.length, rest: 90, items: level.items, credit: 25 }, level); } catch (e) { console.warn('no circuit', e); } if (!c) { say('That circuit is closed today'); return false; }
    const mine = level.id === 'easy' ? 3 : level.id === 'medium' ? 5 : 7, slot = k => ({ s: -5 - k * 5.2, side: k % 2 ? 2 : -2 }), me = slot(mine), best = save.laps[id];
    run = { id, c, cup: mineCup, def: c.def, level, set: null, phase: 'count', left: 3.8, beep: 4, time: 0, prog: me.s, side: me.side, home: 0, gate: 0, lapAt: 0, laps: [], ask: null, asked: 0, asks: [], right: 0, missed: [], readT: 0, boost: 0, boostOf: 1, slow: 0, draft: 0, wrongT: 0, offT: 0, resets: body.resets, place: mine + 1, shown: '', shownT: -1, free: [], order: [], rec: [], recT: 0, best: null, ghost: best?.ghost ? readGhost(best.ghost, c.X[0], c.Z[0]) : null, gifts: [] };
    try { take(c); ctx.paved = c.paved; run.set = buildDressing(ctx, c); rivals.start(c, ROSTER.length, k => slot(k < mine ? k : k + 1)); } catch (e) { console.warn('the circuit could not be set up', e); give(); say('That circuit is closed today'); return false; }
    const at = askSpot(c); if (at) for (let l = 0; l < LAPS; l++) run.asks.push({ ...at, s: at.s + l * c.lap, done: false });
    const p = { ...c.point(me.s, me.side) }; ctx.car.placeAt(p.x, p.z, p.h); ctx.car.freeze(true); if (run.ghost) scene.add(ghost); ghost.visible = false;
    const pts = []; for (let i = 0; i < c.n; i += 2) pts.push([c.X[i], c.Z[i]]); pts.push(pts[0]); play.route = pts; play.pins.set('cup-next', nextPin); aim();
    H.show(def.title); H.clock(0, false); board(); say(`${def.when}. ${LAPS} laps`, 3200); api.update = update; return true; };
  const gateAt = k => { const c = run.c, n = c.gates.length; return Math.floor(k / n) * c.lap + c.gates[k % n]; }, total = () => run.c.gates.length * LAPS;
  const aim = () => { const p = run.c.point(gateAt(Math.min(run.gate, total() - 1))); nextPin.x = p.x; nextPin.z = p.z; };
  const board = () => { const r = run, lap = clamp(Math.floor(r.prog / r.c.lap) + 1, 1, LAPS), key = r.place + ',' + lap; if (key !== r.shown) { r.shown = key; row.innerHTML = `<b class="rc-pos">${PLACES[r.place]}<small> of ${ROSTER.length + 1}</small></b>`; H.step(`Lap ${lap} of ${LAPS}${r.cup ? `, race ${r.cup.k + 1} of ${CIRCUITS.length}` : ''}`); } const t = Math.floor(r.time * 10); if (t !== r.shownT) { r.shownT = t; clockEl.textContent = clockOf(t / 10); clockEl.classList.remove('low'); } };
  const placeGhost = t => { const g = run.ghost, n = g.length / 2, f = t / TICK, i = Math.floor(f); if (i > n - 2) { ghost.visible = false; return; } const k = f - i, x0 = g[i * 2], z0 = g[i * 2 + 1], x1 = g[i * 2 + 2], z1 = g[i * 2 + 3], x = x0 + (x1 - x0) * k, z = z0 + (z1 - z0) * k; if (Math.hypot(x1 - x0, z1 - z0) > .3) { const a = Math.atan2(x1 - x0, z1 - z0); ghost.rotation.y += Math.atan2(Math.sin(a - ghost.rotation.y), Math.cos(a - ghost.rotation.y)) * .2; } ghost.position.set(x, heightAt(x, z), z); ghost.visible = Math.hypot(x - car.x, z - car.z) > 3.4; };
  const push = secs => { run.boost = Math.max(run.boost, secs); run.boostOf = Math.max(.1, run.boost); };

  const onBump = (r, j, x, z, nx, nz) => { ctx.car.fx.sparks(x, heightAt(x, z), z, nx, nz, j * 1.6); tone(130, 55, .14, 0, 'triangle', Math.min(.12, .03 + j * .012)); };
  const onDone = r => { run.home++; run.order.push(r); };
  // ---- questions ----
  play.on('answer', e => { const r = run; if (!r?.ask || (e?.id !== undefined && e.id !== r.ask.q.id)) return; const q = r.ask.q; r.ask = null; r.asked++; r.readT = READ; if (e.right) { r.right++; push(PUSH); shout('Boost!', r.cup ? 'Right answer, +1 point' : 'Right answer', false, 1.3); tone(220, 880, .5, 0, 'sawtooth', .035); }
    else { r.missed.push({ q: q.q, picked: e.picked >= 0 ? q.options[e.picked] : '', answer: q.options[q.answer], why: q.why, link: q.link }); if (e.picked >= 0) { r.slow = .8; shout('Wrong lane', 'The reason comes after the race', true, 1.5); } } });
  const ask = a => { a.done = true; const t = T(); if (!t?.gates) return; try { if (t.busy) t.cancel(); } catch { /* none up */ } const lv = run.level.ask; let q = null; for (let i = 0; i < 6 && !(q && q.q.length <= 110 && q.options.every(o => String(o).length <= 32)); i++) q = t.question({ short: true, level: lv === 4 ? Math.max(4, t.level) : lv || undefined }); if (!q || q.q.length > 140 || q.options.some(o => String(o).length > 40)) return;
    run.ask = { q, s: a.s }; run.readT = 0; const o = play.save.options, cards = o.cards; if (cards) o.cards = false; try { Promise.resolve(t.gates({ question: q, at: { x: a.x, z: a.z }, title: `Lap ${Math.floor(a.s / run.c.lap) + 1} question` })).catch(() => {}); } finally { if (cards) o.cards = cards; } };

  const lapDone = () => { const r = run, t = r.time - r.lapAt; r.lapAt = r.time; r.laps.push(t); if (!r.best || t < r.best.t) r.best = { t, rec: r.rec }; r.rec = []; r.recT = 0; };
  const finish = () => { const r = run; r.phase = 'over'; r.left = 2.2; r.place = r.home + 1; board(); try { if (r.ask || T()?.busy) T().cancel(); } catch { /* none up */ } r.ask = null; r.boost = 0; rush.hidden = true; H.meter(null); shout(r.place === 1 ? 'You won!' : `${PLACES[r.place]} place`, clockOf(r.time), false, 2.2); if (r.place < 4) { tone(523, 523, .12); tone(659, 659, .12, .13); tone(784, 1046, .4, .26); } else tone(330, 262, .3); };
  const dropCup = () => { cup = null; };
  const results = () => { const r = run, cup = r.cup, id = r.id, c = r.c, late = rivals.list.filter(o => !r.order.includes(o)).sort((a, b) => b.s - a.s), names = [...r.order.slice(0, r.place - 1), 'me', ...r.order.slice(r.place - 1), ...late].map(o => o === 'me' ? { me: true, name: 'You', paint: '#ffd60a' } : { name: o.def.name, paint: o.def.paint });
    const old = save.laps[id], newLap = !!r.best && (!old || r.best.t < old.t); if (newLap) { const o = []; for (let i = 0; i < r.best.rec.length; i += 2) o.push(r.best.rec[i] - c.X[0], r.best.rec[i + 1] - c.Z[0]); save.laps[id] = { t: Math.round(r.best.t * 100) / 100, ghost: packGhost(o) }; }
    const card = { id, title: r.def.title, place: r.place, time: r.time, lap: r.best?.t || r.time, newLap, right: r.right, asked: r.asked, missed: r.missed, table: names, cup: null, coins: Math.round((POINTS[r.place] * 3 + r.right * 4) * r.level.pay) };
    if (cup) { names.forEach((n, i) => { const t = cup.table.find(o => o.name === n.name); t.last = POINTS[i + 1] + (n.me ? r.right * RIGHT : 0); t.points += t.last; }); cup.k++; card.cup = cup; if (cup.k >= CIRCUITS.length) { const rank = [...cup.table].sort((a, b) => b.points - a.points || b.last - a.last), at = rank.findIndex(t => t.me) + 1; card.standing = at; card.trophy = at < 4 ? 4 - at : 0; if (card.trophy > (save.trophies[cup.level.id] || 0)) { save.trophies[cup.level.id] = card.trophy; card.coins += Math.round(card.trophy * 60 * cup.level.pay); } } }
    give(); ending = true; ctx.car.freeze(true); play.keep(); play.earn(card.coins, 'cup'); play.emit('cup', { id, place: card.place, time: card.time, trophy: card.trophy || 0 }); if (cup && cup.k >= CIRCUITS.length) dropCup(); api.last = card; ctx.menu?.open?.('cup', { after: card });
    api.update = () => { if (ctx.menu?.screen) return; api.update = null; letGo(); }; };   // the page was closed some other way: the car still gets going again
  const letGo = () => { if (ending) { ending = false; ctx.car.freeze(false); } };
  // show: a race that is already over still gets its results and its points
  const quit = show => { if (show && run?.phase === 'over') { results(); return true; } letGo(); if (!run) return false; const mineCup = run.cup; try { if (run.ask || T()?.busy) T()?.cancel?.(); } catch { /* none up */ } give(); ctx.car.freeze(false); say(mineCup ? 'You can pick the cup up again from the menu' : 'You left the race', 2600); return true; };

  const back = () => { const r = run, p = r.c.point(clamp(r.prog, 0, r.c.goal - 8)); ctx.car.placeAt(p.x, p.z, p.h); r.resets = body.resets; r.offT = r.wrongT = 0; };
  // how far along the car is: on the course, or on the shortcut, which stands for the way round it
  const follow = (live, dt) => { const r = run, c = r.c, lim = gateAt(r.gate) + 14, at = c.locate(car.x, car.z, r.prog - 30, Math.min(lim, r.prog + 70), r.prog), w = c.point(at.s).w; let s = at.s, side = at.side, d = at.d - w; r.cutting = false;
    if (d > 0) { const m = r.prog - Math.floor(r.prog / c.lap) * c.lap; if (m > c.cut.from - 40 && m < c.cut.to + 20) { const q = c.onCut(car.x, car.z); if (q.d < CUT_W + 3) { s = Math.min(lim, r.prog - m + q.s); side = 0; d = 0; r.cutting = true; } } }
    if (d < 7) { r.prog = s; r.side = side; r.offT = 0; } else if (live) { r.offT += dt; const on = c.ahead(car.x, car.z, r.prog, 30); if (on > 0 && on < r.prog + 220) { r.prog = on; r.offT = 0; } else if (r.offT > 3) { r.offT = -4; say(`${on > 0 ? 'You skipped part of the course' : 'Off the course'}. ${hud.el.classList.contains('touch') ? 'Tap the round arrow' : 'Press R'} to go back`, 3000); } } };
  const update = dt => { const r = run; if (!r) return; const c = r.c; if (popT > 0 && (popT -= dt) <= 0) pop.hidden = true; const itemsOn = play.save.options.items !== false; r.set.update(dt, calm(), itemsOn);
    if (r.phase === 'count') { r.left -= dt; const n = Math.ceil(r.left); if (n < r.beep && n <= 3) { r.beep = n; if (n > 0) { count.textContent = n; count.className = 'rc-count' + (calm() ? ' calm' : ''); count.hidden = true; void count.offsetWidth; count.hidden = false; tone(440, 440, .16); } } rivals.update(dt, r, false, onBump, onDone);
      if (r.left <= 0) { r.phase = 'go'; r.goT = .9; count.textContent = 'Go!'; count.classList.add('go'); ctx.car.freeze(false); tone(880, 880, .5); } return; }
    if (r.goT > 0 && (r.goT -= dt) <= 0) count.hidden = true;
    const live = r.phase === 'go'; if (live) r.time += dt; if (body.resets !== r.resets && live) back(); follow(live, dt);
    if (live && r.gate < total() && r.prog >= gateAt(r.gate)) { r.gate++; if (r.gate % c.gates.length === 0) { lapDone(); if (r.gate < total()) shout(r.gate / c.gates.length === LAPS - 1 ? 'Last lap' : `Lap ${r.gate / c.gates.length + 1}`, clockOf(r.laps[r.laps.length - 1]), false, 1.6); } if (r.gate < total()) aim(); }
    rivals.update(dt, r, true, onBump, onDone); let ahead = 0, tail = false; for (const o of rivals.list) { if (o.done || o.s > r.prog) ahead++; const d = o.s - r.prog; if (d > 3.5 && d < 17 && Math.abs(o.side - r.side) < 1.7 && !o.done) tail = true; } if (live) r.place = ahead + 1; r.draft = clamp(r.draft + (tail && car.speed > 9 ? dt : -dt * 2), 0, 2.5);
    const p = c.point(r.prog), facing = Math.cos(car.heading - p.h); if (live && !r.cutting && facing < -.35 && car.speed > 4) { if ((r.wrongT += dt) > 1.1) { r.wrongT = -2.5; say('Wrong way. Turn around', 1800, true); } } else r.wrongT = Math.min(0, r.wrongT + dt);
    // strips and boxes
    const m = r.prog - Math.floor(r.prog / c.lap) * c.lap, ground = !car.airborne && live; if (ground && !r.cutting) for (const s of c.strips) if (Math.abs(m - s.s) < s.len / 2 && Math.abs(r.side - s.side) < s.half + .7 && r.boost < STRIP * .7) { push(STRIP); tone(330, 990, .3, 0, 'triangle', .06); }
    if (live && itemsOn) for (const b of r.set.boxes) { if (b.back > 0) continue; if ((b.x - car.x) ** 2 + (b.z - car.z) ** 2 < 5.8) { b.back = 5; if (!ctx.items?.held) { if (!r.gifts.length) r.gifts = GIFTS.map(g => [Math.random(), g]).sort((x, y) => x[0] - y[0]).map(g => g[1]); ctx.items?.give(r.gifts.pop(), .3); } } else for (const o of rivals.list) if ((b.x - o.x) ** 2 + (b.z - o.z) ** 2 < 4) { b.back = 5; break; } }
    // the push from a right answer or a strip, and the smaller one from tucking in behind a rival
    const s = Math.sin(car.heading), cs = Math.cos(car.heading); if (r.boost > 0) { r.boost -= dt; if (ground && body.speed < 40 && body.forward > 0) { const k = 7 * Math.min(1, r.boost * 2) * dt; body.vx += s * k; body.vz += cs * k; } H.meter('Boost', r.boost / r.boostOf, '#58c93f'); if (r.boost <= 0) H.meter(null); }
    else if (r.draft > .35) { if (ground && body.speed < 37) { const k = 3 * dt; body.vx += s * k; body.vz += cs * k; } H.meter('Slipstream', r.draft / 2.5, '#8fe3ff'); r.wake = true; } else if (r.wake) { r.wake = false; H.meter(null); }
    rush.hidden = calm() || !(r.boost > .3); if (r.slow > 0) { r.slow -= dt; const k = Math.exp(-.5 * dt); body.vx *= k; body.vz *= k; }
    if (live && !r.ask) for (const a of r.asks) if (!a.done) { const d = a.s - r.prog; if (d < 90) { a.done = true; continue; } if (d < Math.min(a.reach, clamp(car.speed * 11.5, 180, 330)) && car.speed > 7) ask(a); break; }
    if (r.ask && r.prog > r.ask.s + 25) { const q = r.ask; if (T()?.active?.id === q.q.id && !T().reading) T().cancel(); r.ask = null; }
    if (r.readT > 0 && (r.readT -= dt) <= 0 && T()?.reading) T().cancel();                     // the full reason waits for the results
    play.gateRoute = null; if (live) { const t = r.time - r.lapAt; if (t >= r.recT) { r.recT += TICK; if (r.rec.length < 1000) r.rec.push(car.x, car.z); } if (r.ghost) placeGhost(t); }
    if (live) board(); if (live && r.prog >= c.goal) finish(); if (r.phase === 'over') { const k = Math.exp(-1.7 * dt); body.vx *= k; body.vz *= k; if ((r.left -= dt) <= 0) results(); } };

  // from the menu: level:easy, start, next, one:harbor, done. Returns true when the menu should close.
  const go = v => { const [what, id] = v.split(':'); if (what === 'level') { save.level = id; play.keep(); return false; } letGo(); if (what === 'done') return true;
    if (what === 'start') cup = { level: LEVELS.find(l => l.id === save.level), k: 0, table: [{ me: true, name: 'You', paint: '#ffd60a', points: 0, last: 0 }, ...ROSTER.map(r => ({ name: r.name, paint: r.paint, points: 0, last: 0 }))] };
    if (what === 'one') { solo = true; start(id); return true; } // a cup that is waiting keeps waiting
    solo = false; if (cup) start(CIRCUITS[cup.k].id); return true; };
  const line = () => { const n = LEVELS.filter(l => save.trophies[l.id]).length; return cup ? `Race ${cup.k + 1} of ${CIRCUITS.length} is waiting` : n ? `${n} of ${LEVELS.length} trophies` : 'Four circuits, seven rivals, one trophy'; };
  const api = { go, quit, start, line, save, outline, clockOf, screen: d => cupScreen(api, d), update: null, last: null, get cup() { return cup; }, get active() { return !!run; }, get run() { return run; }, get rivals() { return rivals; } };
  return api;
};
