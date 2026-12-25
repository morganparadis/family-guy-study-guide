// Big chases: five set pieces after famous episodes, two to four minutes each, in phases with checkpoints.
// buildChases(ctx) returns { list, active, start(id), quit(), spots, update }. The words are in chases-data.js, what happens in each phase
// in chases-acts.js, the shared parts in chases-kit.js, and the shapes in chases-models.js. Saved in play.save.chases: { [id]: { medal, best, tries } }.
import { CHASES, MEDAL, COINS, RULES, medalFor } from './chases-data.js';
import { makeKit } from './chases-kit.js';
import { ACTS } from './chases-acts.js';

const RING = 4.6;

export const buildChases = ctx => {
  const { THREE, play, solids } = ctx, world = ctx.world, net = world.net, car = ctx.car.state, traffic = ctx.traffic, graph = traffic?.graph, fx = ctx.missions?.fx, H = fx?.hud, T = () => ctx.trivia; if (!graph || !H) throw new Error('needs the streets and the missions');
  const save = play.save.chases && typeof play.save.chases === 'object' ? play.save.chases : (play.save.chases = {}), k = makeKit(ctx), say = (t, ms = 2000) => ctx.look.hud.message(t, ms);
  const medalOf = id => Math.max(0, Math.min(3, +save[id]?.medal || 0)), locked = i => i > 0 && !medalOf(CHASES[i - 1].id), epOf = c => `${c.epTitle}, season ${c.ep[0]}, episode ${c.ep[1]}`, link = c => `../#ep/${c.ep[0]}x${c.ep[1]}`;
  const clock = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  let r = null, copsWere = null, near = null;                                                   // r: the chase running now

  // ---- start rings on the street ----
  const spots = CHASES.map((c, i) => { const l = net.named[c.at], road = l && net.roads.find(q => q.id === l.road); if (!road) return null;
    let p = null; for (const off of [0, 26, -26, 40, -40, 56, -56]) { const q = net.at(road, Math.max(12, Math.min(road.len - 12, l.s + off))); if ((ctx.missions.spots || []).some(s => Math.hypot(s.x - q.x, s.z - q.z) < 16)) continue; p = q; break; } p ||= net.at(road, l.s); return { c, i, x: p.x, z: p.z, ring: null, pin: { x: p.x, z: p.z, color: '#a24bff', shape: 'star', edge: false } }; }).filter(Boolean);
  const dress = () => { for (const s of spots) { const on = !play.busy && !locked(s.i); if (on && !s.ring) s.ring = fx.keep(fx.beacon(s.x, s.z, RING, '#a24bff', `Big chase ${s.i + 1}`)); if (s.ring) { s.show = on; s.ring.obj.visible = on; } if (on) play.pins.set('chase:' + s.c.id, s.pin); else play.pins.delete('chase:' + s.c.id); } };

  // ---- one run ----
  const makeRun = c => {
    const things = [], mats = [], offs = [], beams = new Set(); let boxIn = null, asked = 0;
    const run = { c, k, car, net, graph, solids, THREE, i: 0, clock: 0, used: 0, right: 0, wrong: 0, falls: 0, pips: [], missed: [], asking: false, lives: 0, over: false, live: false, hold: 0, end: null, sound: k.sound,
      own(o) { o.visible = false; things.push(o); k.group.add(o); return o; },
      see(color, opacity, glow) { const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: !glow, vertexColors: !glow }); mats.push(m); return m; },
      truckMesh(size) { const t = ctx.extras?.truck, m = t ? new THREE.Mesh(t.geometry, t.material) : k.M.mesh('float'); m.scale.setScalar(size); m.castShadow = true; m.rotation.order = 'YXZ'; return m; },
      say(t, ms) { if (k.titled) run.later = [t, ms]; else say(t, ms); }, later: null, step: t => H.step(t), meter: (t, f, color) => H.meter(t, f, color), route(l) { play.route = l; }, line(R, a, b) { play.route = R.line(a, b); },
      pin(x, z) { const p = run.mark ||= { x, z, color: '#a24bff', shape: 'star', edge: true }; p.x = x; p.z = z; play.pins.set('chase', p); }, guideT: 0,
      guide(b, dt) { run.pin(b.x, b.z); if ((run.guideT -= dt) <= 0) { run.guideT = 1.5; play.route = graph.route(car.x, car.z, b.x, b.z, { heading: car.heading }); } },
      beacon: (x, z, size, color, text) => { const b = fx.add(fx.beacon(x, z, size, color, text)); beams.add(b); return b; }, unbeacon(b) { if (b && beams.delete(b)) fx.remove(b); },
      put(p) { ctx.car.placeAt(p.x, p.z, p.h); traffic.clearAt?.(p.x, p.z, 14); },
      solid(b, x, z, h) { b.x === x && b.z === z && boxIn === b || (boxIn === b ? solids.move(b, x, z, h) : (b.x = x, b.z = z, b.rot = h, solids.add(b), boxIn = b)); }, unsolid(b) { if (boxIn === b) { solids.remove(b); boxIn = null; } },
      reading: () => !!T()?.cardOpen,
      get near() { if (!run.asking) return false; const a = T()?.arches?.spot; return !a || Math.hypot(a.x - car.x, a.z - car.z) < 80; },   // the arches are close: let the player read and steer
      bumper(n) { run.lives = run.most = n + Math.min(3, run.tough || 0); }, hurt(why) { if (run.over) return; run.lives--; k.sound.bonk(); if (run.lives <= 0) return run.fail('Your bumper fell off'); run.say(why, 1300); }, bonk(why, secs = 0) { k.sound.bonk(); run.clock = Math.max(2, run.clock - secs); say(secs ? `${why}. ${secs} seconds lost` : why, 1500); },
      // one question for a phase. Call the function it returns every frame with how far along the track the car is.
      quiz(R, at, o) { let state = 0, spot = null; const mine = run.token; const ask = q0 => { const t = T(); if (state || run.over || mine !== run.token || t.busy) return; const card = q0 === 'card', q = t.question(card ? {} : { short: true }); if (!q) { state = 2; return; } state = 1; run.asking = true;
          let settled = false; const settle = (right, picked) => { if (settled || mine !== run.token) return; settled = true; state = 2; run.asking = false; run.pips.push(right ? 1 : 2); if (right) run.right++; else { run.wrong++; run.missed.push({ q: q.q, picked: picked >= 0 ? q.options[picked] : '', answer: q.options[q.answer], why: q.why, link: q.link }); } H.pips(run.pips, -1); (right ? o.right : o.wrong)(); };
          const off = play.on('answer', e => { if (e.id === q.id) settle(!!e.right, e.picked ?? -1); }); offs.push(off); // the effect comes at the arch, not after the reading
          const p = card ? t.card({ question: q, title: o.title }) : t.gates({ question: q, title: o.title, ...(spot ? { at: { x: spot.x, z: spot.z } } : {}) }); Promise.resolve(p).then(a => { off(); if (mine !== run.token || settled) return; run.asking = false; if (a?.canceled) { state = 0; spot = null; if (++asked > 6) state = 2; } else settle(!!a?.right, a?.picked ?? -1); }).catch(() => { off(); run.asking = false; state = 2; }); };
        return s => { if (state || !run.live) return; if (!R) return ask(s); if (o.now) { if (!T().busy) { const m = R.follow(car.x, car.z, { s: 0 }, 1e5, 1e5).s; spot = R.len - m > 260 ? k.archSpot(R, m + 170) : null; ask(); } return; }
          if (!spot) { if (s < at - 330) return; spot = k.archSpot(R, Math.max(at, s + 150)); } if (s > spot.s - 60) { at = s + 170; if (at > R.len - 40) { state = 2; return; } spot = null; return; } if (s > spot.s - 290) ask(); }; },
      done() { if (run.over) return; run.over = true; k.sound.ding(); run.end = { t: .9, then: () => go(run.i + 1) }; },
      fail(why) { if (run.over) return; run.over = true; run.falls++; k.sound.fall(); say(why, 2000); try { T()?.cancel?.(); } catch { /* none up */ } run.end = { t: 1.5, fell: true, then: () => { go(run.i, true); } }; },
      // the last moment of a phase: fn(0..1) moves things, the camera looks from the side for under two seconds, and the next phase follows
      finale(secs, fn, target, far) { if (run.over) return; run.over = true; try { T()?.cancel?.(); } catch { /* none up */ } k.sound.ding(); if (!k.calm()) { let best = -1, a = 0; for (let j = 0; j < 16; j++) { const q = car.heading + 2.4 + j * Math.PI / 8, s = Math.sin(q), c = Math.cos(q); let n = 0; for (let f = .4; f <= 1.05; f += .15) if (k.surface(target.x + s * far * f, target.z + c * far * f) === 'road') n++; if (n > best) { best = n; a = q; } } // from the side with the most open street, so no tree is in the way
        k.shot({ x: target.x + Math.sin(a) * far, y: k.heightAt(target.x, target.z) + far * .26 + 2, z: target.z + Math.cos(a) * far }, { x: target.x, y: target.y, z: target.z }, 1.9); } fn(0); run.end = { t: secs, all: secs, fn, then: () => go(run.i + 1) }; },
      clean() { for (const f of offs) f(); for (const b of [...beams]) run.unbeacon(b); if (boxIn) { solids.remove(boxIn); boxIn = null; } for (const o of things) { o.visible = false; o.removeFromParent(); } for (const m of mats) m.dispose(); }, token: 0 };
    run.phases = ACTS[c.id](run); return run;
  };
  const title = (i, fell) => k.title(fell ? 'Back to the checkpoint' : `Phase ${i + 1} of ${r.phases.length}`, r.c.phases[i][0], 2.1);
  const go = (i, fell) => { const p0 = r.phases[r.i]; p0.leave?.(); k.clear(); r.token++; r.asking = false; try { if (T()?.busy) T().cancel(); } catch { /* none up */ } play.pins.delete('chase'); play.route = null;
    if (i >= r.phases.length) return finish(); r.tough = fell ? (r.tough || 0) + 1 : 0; r.i = i; const p = r.phases[i]; if (fell) { r.put(p.start); k.fade(false); } r.over = false; r.live = true; r.end = null; r.clock = p.secs + Math.min(45, r.tough * 15); r.hold = 1.6; title(i, fell); r.later = null; H.step(r.c.phases[i][1]); p.enter(fell); };

  const take = () => { play.busy = 'chase'; copsWere = ctx.cops?.enabled ?? null; if (ctx.cops) ctx.cops.enabled = false; try { T()?.cancel?.(); } catch { /* nothing up */ } k.group.visible = true; dress(); };
  const give = () => { if (!r) return; const run = r; run.token++; run.over = true; r = null; try { run.phases[run.i]?.leave?.(); } catch (e) { console.warn('chase cleanup', e); } run.clean(); k.clear(); k.tint(null); k.fade(false); k.lookOff(); k.brief(null); ctx.car.freeze(false); try { T()?.cancel?.(); } catch { /* none up */ } if (play.busy === 'chase') play.busy = null; if (copsWere != null && ctx.cops) ctx.cops.enabled = copsWere; copsWere = null; H.hide(); play.route = null; play.pins.delete('chase'); k.group.visible = false; dress(); };
  const start = (id, straight) => {
    const i = CHASES.findIndex(c => c.id === id), c = CHASES[i]; if (!c) return false; if (r) give(); const no = play.busy ? 'Finish what you are doing first' : locked(i) ? `Finish "${CHASES[i - 1].title}" first` : !T()?.gates ? 'The questions are not ready yet. Try again in a moment' : ''; if (no) { say(no, 2600); return false; }
    H.endOff(); k.brief(null); near = null; take(); try { void T().bank; r = makeRun(c); } catch (e) { console.warn('the chase could not start', e); r = null; play.busy = null; if (copsWere != null && ctx.cops) ctx.cops.enabled = copsWere; k.group.visible = false; dress(); say('This chase cannot start right now'); return false; }
    const rec = save[c.id] ||= { medal: 0, best: 0, tries: 0 }; rec.tries++; play.keep(); const p = r.phases[0]; r.put(p.start); H.show(c.title); H.pips([]); r.clock = p.secs; H.clock(p.secs, true);
    const begin = () => { k.lookOff(); ctx.car.freeze(false); go(0); };
    if (straight) { begin(); return true; }
    p.enter(); try { p.tick(0, true); } catch (e) { console.warn('first look', e); } k.lookOff(); say(''); H.step(''); H.meter(null); ctx.car.freeze(true); // its star, in the upper half of the picture, above the card
    const o = p.hero.position, d = p.far, a = p.hero.rotation.y + .7, y = k.heightAt(o.x, o.z); k.shot({ x: o.x + Math.sin(a) * d, y: Math.max(y + d * .22, o.y - d * .45), z: o.z + Math.cos(a) * d }, { x: o.x, y: o.y - d * .3, z: o.z }, 1, true);
    k.brief({ ...card(c, i), off: () => quit(), go: begin }); return true;
  };
  const card = (c, i) => ({ tag: `Big chase ${i + 1} \u00b7 \u201c${c.epTitle},\u201d season ${c.ep[0]}, episode ${c.ep[1]}`, title: c.title, text: c.brief, steps: c.phases.map(p => `${p[0]}: ${p[1][0].toLowerCase()}${p[1].slice(1)}`), best: medalOf(c.id) ? `Best: ${MEDAL[medalOf(c.id)]}, ${clock(save[c.id].best)}` : '' });
  const finish = () => { const run = r, c = run.c, i = CHASES.indexOf(c), medal = medalFor(run), rec = save[c.id], was = rec.medal || 0; give(); rec.medal = Math.max(was, medal); rec.best = rec.best ? Math.min(rec.best, run.used) : run.used; const coins = medal > was ? COINS[medal] - COINS[was] + (was ? 0 : 40) : Math.round(COINS[medal] * .3); play.earn(coins, 'chase'); play.keep(); play.emit('chase', { id: c.id, medal }); dress();
    const next = CHASES[i + 1], notes = [c.win, was || !next ? '' : `Unlocked: ${next.title}.`, medal < 3 ? RULES : ''].filter(Boolean), buttons = [['Keep driving', () => H.endOff()], next ? ['Next chase', () => { H.endOff(); start(next.id); }] : null, ['Play again', () => { H.endOff(); start(c.id); }]].filter(Boolean);
    H.end({ head: c.title, sub: medal > was && was ? 'A better medal' : 'Chase finished', medal, medalName: MEDAL[medal], stats: [['Right', `${run.right} of ${run.right + run.wrong}`], ['Falls', String(run.falls)], ['Time', clock(run.used)], ['Coins', '+' + coins]], notes, title: '', titles: [], missed: run.missed, missedHead: 'Worth another look', perfect: run.right && !run.missed.length ? 'Not one wrong answer.' : '', study: 'Read about it', buttons });
    const at = H.top.querySelector('.mis-end .mis-btns'); if (at) { const p = document.createElement('p'); p.innerHTML = `The real thing: <a href="${link(c)}" target="_blank" rel="noopener">${k.esc(epOf(c))}</a>`; at.before(p); } };
  const quit = () => { if (!r) return false; give(); say('Chase called off', 1600); return true; };

  // ---- every frame ----
  let scanT = 0;
  const roam = dt => { if ((scanT -= dt) > 0) { k.padStart(); return; } scanT = .15; const free = !play.busy && !H.open && !ctx.menu?.screen && !T()?.cardOpen; if (free !== roam.was) { roam.was = free; dress(); }
    let at = null; for (const s of spots) if (s.ring) { const d = Math.hypot(car.x - s.x, car.z - s.z); s.ring.obj.visible = !!s.show && d < 420; if (free && s.show && d < RING + .6 && (s === near || car.speed < 12)) at = s; } if (at === near) return; near = at; if (!at) return k.brief(null); k.brief({ ...card(at.c, at.i), go: () => { near = null; start(at.c.id, true); } }); };
  const update = dt => {
    if (!r) return roam(dt); const t = T(), p = r.phases[r.i]; if (!r.live) { k.update(dt, true); return; }
    const held = !!(t.reading || t.cardOpen) || r.hold > 0; if (r.hold > 0) r.hold -= dt;
    if (r.end) { const e = r.end; e.t -= dt; if (e.fn) e.fn(1 - Math.max(0, e.t) / e.all); if (e.fell && e.t < .35) k.fade(true); k.update(dt, true); if (e.t <= 0) { r.end = null; e.then(); } return; }
    if (!held) { r.clock -= dt; r.used += dt; } H.clock(Math.max(0, r.clock), held);
    if (r.clock <= 0) r.fail('Out of time'); else p.tick(dt, held);
    if (r) k.update(dt, held);
    if (r?.later && !k.titled) { const [m, ms] = r.later; r.later = null; say(m, ms); }
  };
  // how far along each one is, for the menu and the map
  const list = () => CHASES.map((c, i) => ({ id: c.id, n: i + 1, title: c.title, brief: c.brief, ep: `\u201c${c.epTitle},\u201d season ${c.ep[0]}, episode ${c.ep[1]}`, link: link(c), medal: medalOf(c.id), medalName: MEDAL[medalOf(c.id)], best: save[c.id]?.best ? clock(save[c.id].best) : '', locked: locked(i), why: i ? `Finish \u201c${CHASES[i - 1].title}\u201d first` : '' }));
  dress();
  return { get list() { return list(); }, get active() { return r ? r.c.id : null; }, get run() { return r; }, spots, start, quit, kit: k, update };
};
