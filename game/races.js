// Street races, time trials against your own ghost, and stunt jumps.
//   races   - six courses along real streets with three or four rivals. Question arches stand on the course: the right one is a boost, a wrong one costs a little.
//   trials  - the same courses alone, against the clock and a ghost of your best run.
//   stunts  - see races-stunts.js.
// buildRaces(ctx) returns { active, start(id, trial), quit(), courses(), stunts(), spots, update }. The numbers are in races-data.js. Everything is kept in play.save.races.
import { COURSES, MEDALS, ORDINAL } from './races-data.js';
import { buildCourse } from './races-course.js';
import { makeRivals } from './races-rivals.js';
import { makeStunts } from './races-stunts.js';
import { racesScreen } from './races-menu.js';

const clamp = (v, a, b) => v < a ? a : v > b ? b : v, FONT = '"Lilita One","Arial Black",Impact,system-ui,sans-serif';
const PAY = [0, .45, .7, 1], BOOST = 4.6, SPOT_R = 4.6, TICK = .4, MOST = 600;            // the ghost: one point every .4 s, and never more than 600 of them
export const clockOf = t => { t = Math.max(0, Math.round(t * 10) / 10); const m = Math.floor(t / 60), s = t - m * 60; return `${m}:${s < 10 ? '0' : ''}${s.toFixed(1)}`; };

// A ghost is saved as text: four letters for each point, the change in x and z in steps of 20 cm.
const A64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', put = v => { const n = clamp(Math.round(v), -2047, 2047) + 2048; return A64[n >> 6] + A64[n & 63]; }, get = (s, i) => A64.indexOf(s[i]) * 64 + A64.indexOf(s[i + 1]) - 2048;
export const packGhost = pts => { let x = 0, z = 0, out = ''; for (let i = 0; i < pts.length; i += 2) { const dx = clamp(Math.round(pts[i] * 5) - x, -2047, 2047), dz = clamp(Math.round(pts[i + 1] * 5) - z, -2047, 2047); x += dx; z += dz; out += put(dx) + put(dz); } return out; };
export const readGhost = (text, ox, oz) => { const n = Math.floor((text || '').length / 4), out = new Float32Array(n * 2); let x = 0, z = 0; for (let i = 0; i < n; i++) { x += get(text, i * 4); z += get(text, i * 4 + 2); out[i * 2] = x / 5 + ox; out[i * 2 + 1] = z / 5 + oz; } return out; };

const CSS = `
.rc-pos{font:400 calc(var(--u)*2.2)/1 ${FONT};color:#d2161e;white-space:nowrap}.rc-pos small{font-size:.5em;color:#111}
.docked .rc-pos{font-size:calc(var(--u)*1.7)}
.hud.touch .rc-pos small{font-size:max(var(--min,13px),.5em)}.hud.touch .docked:has(.rc-pos:not([hidden])) .mis-step{font-size:max(var(--min,13px),calc(var(--u)*1.05))}
.rc-count{position:absolute;left:50%;top:23%;transform:translate(-50%,-50%);font:400 calc(var(--u)*11)/1 ${FONT};color:#ffd60a;-webkit-text-stroke:calc(var(--u)*.7) #111;paint-order:stroke fill;pointer-events:none;z-index:7}
@media (orientation:landscape) and (max-height:520px){.rc-count{top:15%;font-size:calc(var(--u)*8)}}
@media (orientation:portrait) and (max-width:700px){.hud.touch .rc-count{top:34%;font-size:calc(var(--u)*8)}}
.rc-count.go{color:#58c93f}.rc-count[hidden],.rc-rush[hidden],.rc-pop[hidden]{display:none}
.rc-count:not(.calm){animation:rc-in .3s ease-out}@keyframes rc-in{from{transform:translate(-50%,-50%) scale(1.7)}}
.rc-rush{position:absolute;inset:0;pointer-events:none;background:repeating-conic-gradient(from 0deg at 50% 46%,rgba(255,255,255,.5) 0 .7deg,transparent .7deg 7deg,rgba(255,214,10,.45) 7deg 7.6deg,transparent 7.6deg 13deg);-webkit-mask-image:radial-gradient(ellipse at 50% 46%,transparent 42%,#000 85%);mask-image:radial-gradient(ellipse at 50% 46%,transparent 42%,#000 85%)}
.rc-pop{position:absolute;left:50%;bottom:33%;transform:translateX(-50%);text-align:center;color:#fff;white-space:nowrap;font-size:calc(var(--u)*1.7);line-height:1.15;pointer-events:none}
.rc-pop b{display:block;font-weight:400;font-size:calc(var(--u)*3);color:#ffd60a}.rc-pop.bad b{color:#ff8a7a}
.mis-brief .rc-trial{background:#fff}
@media (prefers-reduced-motion:reduce){.rc-count{animation:none}}`;

export const buildRaces = ctx => {
  const { THREE, scene, play } = ctx, net = ctx.world.net, car = ctx.car.state, body = ctx.car.physics.s, traffic = ctx.traffic, fx = ctx.missions?.fx, H = fx?.hud, hud = ctx.look.hud, T = () => ctx.trivia; if (!H || !traffic) throw new Error('needs the streets and the missions');
  const save = play.save.races && typeof play.save.races === 'object' ? play.save.races : (play.save.races = {}); save.best ||= {}; save.stunts ||= {}; save.ghosts ||= {};
  const heightAt = (x, z) => ctx.world.heightAt(x, z) || 0, calm = () => !!ctx.look.reducedMotion, say = (t, ms = 1800) => hud.message(t, ms), mineOf = id => save.best[id] ||= { medal: 0, place: 0, time: 0, trial: 0, trialMedal: 0, runs: 0 };
  const doc = document, css = doc.createElement('style'); css.textContent = CSS; doc.head.append(css);
  const add = (cls, tag = 'div') => { const e = doc.createElement(tag); e.className = cls; e.hidden = true; hud.el.append(e); return e; };
  const count = add('rc-count'), rush = add('rc-rush'), pop = add('rc-pop ink'); count.setAttribute('role', 'status'); pop.setAttribute('role', 'status'); hud.el.prepend(rush);
  const tone = (f0, f1, len, at = 0, type = 'square', vol = .04) => { try { if (!ctx.car.fx.soundOn) return; const X = traffic.audio?.(); if (!X) return; const o = X.createOscillator(), g = X.createGain(), t = X.currentTime + at; o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(X.destination); o.start(t); o.stop(t + len + .05); } catch { /* no sound */ } };
  let popT = 0; const shout = (big, small = '', bad = false, secs = 1.8) => { pop.innerHTML = '<b></b><span></span>'; pop.firstChild.textContent = big; pop.lastChild.textContent = small; pop.classList.toggle('bad', bad); pop.hidden = false; popT = secs; };

  // ---- the courses, each one worked out the first time it is needed ----
  const built = new Map(), courseOf = id => { if (!built.has(id)) { const d = COURSES.find(c => c.id === id); let c = null; try { c = d && buildCourse(net, d); } catch (e) { console.warn('no course for ' + id, e); } if (c) c.times = [0, c.par * 1.5, c.par * 1.2, c.par * 1.05]; built.set(id, c); } return built.get(id); };
  const spots = COURSES.filter(d => d.roads.every(id => net.roads.some(r => r.id === id))).map(d => { const r = net.roads.find(o => o.id === d.roads[0]); let best = 1e9, x = 0, z = 0; for (let s = 0; s <= r.len; s += 2) { const p = net.at(r, s), e = Math.hypot(p.x - d.start[0], p.z - d.start[1]); if (e < best) { best = e; x = p.x; z = p.z; } } return { id: d.id, def: d, x, z, beacon: null, pin: { x, z, color: '#ff8a1f', shape: 'star' } }; });
  for (const s of spots) { s.beacon = fx.keep(fx.beacon(s.x, s.z, SPOT_R, '#ff8a1f', 'Race', -1)); s.beacon.see = 90; s.beacon.obj.visible = false; play.pins.set('race:' + s.id, s.pin); }

  // ---- the gates over the road: two of them, moved along as they are passed, plus a finish line. Built with the first race. ----
  const kit = () => { const pos = [], nor = [], col = [], c = new THREE.Color(), box = (w, h, d, x, y, z, color) => { const g = new THREE.BoxGeometry(w, h, d).toNonIndexed(); g.translate(x, y, z); pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); c.set(color); for (let i = 0; i < g.attributes.position.count; i++) col.push(c.r, c.g, c.b); g.dispose(); };
    const done = () => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); return g; }; return { box, done, pos, nor, col, c }; };
  const shapes = new Map(), gateShape = (hw, end) => { const key = hw + (end ? 'f' : 'g'); if (shapes.has(key)) return shapes.get(key); const k = kit(), w = hw + 1.1, n = Math.round(w * 2 / 1.1), cell = w * 2 / n, a = end ? '#ffffff' : '#ffd60a', b = end ? '#15161a' : '#d2161e';
    for (const s of [-1, 1]) { k.box(.75, 7.4, .75, s * w, 3.7, 0, '#111'); for (let y = 0; y < 6; y++) k.box(.82, .6, .82, s * w, .6 + y * 1.2, 0, y % 2 ? a : b); }
    k.box(w * 2 + 1, 2.1, .5, 0, 7.1, 0, '#111'); for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) k.box(cell - (end ? 0 : .22), .86, .62, -w + cell * (i + .5), 6.66 + j * .88, 0, (i + j) % 2 ? a : b); // checks for the finish, blocks for a gate
    if (end) for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) k.box(cell, .02, .9, -w + cell * (i + .5), .07, (j - 1) * .9, (i + j) % 2 ? '#fff' : '#15161a'); // and a painted line
    const g = k.done(); shapes.set(key, g); return g; };
  let gateMat = null, arrows = null; const gates = [];
  const setGate = (m, c, s, end) => { const p = c.point(s), hw = Math.max(4.6, p.w); m.geometry = gateShape(hw, end); m.position.set(p.x, heightAt(p.x, p.z), p.z); m.rotation.y = p.h; m.visible = true; };
  // big arrow boards on the outside of every sharp corner, all in one mesh
  const boards = c => { const k = kit(), M = new THREE.Matrix4(), v = new THREE.Vector3(); for (const q of c.corners) { const h = c.H[q.i], side = q.turn > 0 ? 1 : -1, w = c.W[q.i] * 1.35 + 3.4, x = c.X[q.i] - Math.cos(h) * w * side, z = c.Z[q.i] + Math.sin(h) * w * side, from = k.pos.length; // a turn that grows the heading goes left, so its outside is the right
      for (const s of [-2.4, 2.4]) k.box(.22, 3, .22, s, 1.5, 0, '#111'); k.box(6.6, 2.3, .22, 0, 3.6, 0, '#111'); k.box(6.2, 1.9, .3, 0, 3.6, 0, '#d2161e');
      for (let a = 0; a < 3; a++) for (const face of [-1, 1]) for (const up of [-1, 1]) { const g = new THREE.BoxGeometry(1.15, .38, .06).toNonIndexed(); g.rotateZ(up * side * .75); g.translate((a - 1) * 1.9 , 3.6 + up * .36, face * .19); k.pos.push(...g.attributes.position.array); k.nor.push(...g.attributes.normal.array); for (let i = 0; i < 36; i++) k.col.push(1, 1, 1); g.dispose(); }
      const face = h - q.turn * .5 + Math.PI; M.makeRotationY(face); M.setPosition(x, heightAt(x, z), z); for (let i = from; i < k.pos.length; i += 3) { v.set(k.pos[i], k.pos[i + 1], k.pos[i + 2]).applyMatrix4(M); k.pos[i] = v.x; k.pos[i + 1] = v.y; k.pos[i + 2] = v.z; } M.setPosition(0, 0, 0); for (let i = from; i < k.nor.length; i += 3) { v.set(k.nor[i], k.nor[i + 1], k.nor[i + 2]).applyMatrix4(M); k.nor[i] = v.x; k.nor[i + 1] = v.y; k.nor[i + 2] = v.z; } }
    return k.done(); };
  const dressCourse = c => { if (!gateMat) { gateMat = new THREE.MeshLambertMaterial({ vertexColors: true }); for (let i = 0; i < 2; i++) { const m = new THREE.Mesh(gateShape(6.5, false), gateMat); m.visible = false; scene.add(m); gates.push(m); } arrows = new THREE.Mesh(new THREE.BufferGeometry(), gateMat); arrows.frustumCulled = false; scene.add(arrows); }
    arrows.geometry.dispose(); arrows.geometry = boards(c); arrows.visible = c.corners.length > 0; };
  const undress = () => { for (const m of gates) m.visible = false; if (arrows) arrows.visible = false; };

  // ---- the ghost: a see-through car ----
  let ghost = null; const ghostMesh = () => { if (!ghost) { ghost = new THREE.Mesh(traffic.models.kinds.wagon.geo, new THREE.MeshBasicMaterial({ color: '#8fe3ff', transparent: true, opacity: .38, depthWrite: false })); ghost.renderOrder = 3; ghost.frustumCulled = false; scene.add(ghost); } return ghost; };

  const rivals = makeRivals(ctx), stunts = makeStunts(ctx, { save, tone, shout, say });
  let run = null, copsWere = null, dens = 1, signs = [], shown = null, ending = null; const row = H.el.querySelector('.mis-pips') || hud.el.querySelector('.mis-pips'), clockEl = (H.el.querySelector('.mis-clock') || hud.el.querySelector('.mis-clock'));
  const take = () => { play.busy = 'race'; copsWere = ctx.cops?.enabled ?? null; ctx.cops?.clear?.(); if (ctx.cops) ctx.cops.enabled = false; try { T()?.cancel?.(); } catch { /* nothing up */ } dens = traffic.density ?? 1; traffic.setDensity?.(dens * .14); signs = (ctx.missions?.spots || []).filter(s => s.beacon?.obj.visible).map(s => s.beacon.obj); for (const o of signs) o.visible = false; };
  const give = () => { if (play.busy === 'race') play.busy = null; for (const o of signs) o.visible = true; signs = []; if (copsWere != null && ctx.cops) ctx.cops.enabled = copsWere; copsWere = null; traffic.setDensity?.(dens); H.hide(); play.route = play.gateRoute = null; play.pins.delete('race-next'); rivals.stop(); undress(); count.hidden = rush.hidden = true; if (ghost) ghost.visible = false; if (run) for (const f of run.free) f(); };
  const nextPin = { x: 0, z: 0, color: '#ffd60a', shape: 'ring', edge: true };

  // where on the course a question can stand: a straight piece of an ordinary street, clear of the gates
  const askSpots = c => { const out = [], arches = T()?.arches; if (!arches?.okAt) return out; for (const f of c.def.ask) { let got = null; for (let k = 0; k <= 26 && !got; k++) { const s = c.goal * f + (k % 2 ? -1 : 1) * Math.ceil(k / 2) * 12; if (s < 150 || s > c.goal - 90) continue; const lap = c.lap, near = c.gates.some(g => { const d = Math.abs(((s - g) % lap + lap) % lap); return Math.min(d, lap - d) < 15; }); if (near) continue; const p = c.point(s), hit = net.nearest(p.x, p.z); if (!hit) continue; const q = net.at(hit.road, hit.s), dot = q.tx * Math.sin(p.h) + q.tz * Math.cos(p.h); if (Math.abs(dot) < .97 || Math.hypot(q.x - p.x, q.z - p.z) > 2) continue; const at = arches.okAt(hit.road, hit.s, dot > 0 ? 1 : -1, 4, 44); if (at) got = { s, x: at.x, z: at.z, k: c.def.ask.indexOf(f), done: false }; } if (got && !out.some(o => Math.abs(o.s - got.s) < 200)) out.push(got); } return out; };

  const start = (id, trial = false, short = false, group = null) => { // short: a single, gentler lap that keeps no records, for the first drive
    // group: a race against friends (friends-race.js). No rivals and no records here. { slot, size, asks: [question for each spot], left(), time(), place(), move(s, right), home(time, right), results(run), gone() }
    if (run || play.busy) { say('Finish what you are doing first'); return false; } let c = courseOf(id); if (c && short) c = { ...c, laps: 1, goal: c.lap, def: { ...c.def, laps: 1, title: 'Once around the block', pace: c.def.pace * .82, gentle: true } }; if (!c) { say('That road is closed today'); return false; }
    H.endOff(); H.brief(null); shown = null; ending = null; pop.hidden = true; popT = 0; take(); const n = trial || group ? 0 : c.def.rivals, slots = k => { const s = -4 - k * 5.4; return { s, side: k % 2 ? 1.9 : -1.9 }; }, me = trial ? { s: -4, side: 0 } : slots(group ? group.slot : n);
    const p = { ...c.point(me.s, me.side) }, old = trial && save.ghosts[id] && save.best[id]?.trial ? save.ghosts[id] : null;
    run = { id, c, def: c.def, trial, short, group, size: group ? group.size : n + 1, phase: 'count', left: 3.6, beep: 4, time: 0, prog: me.s, side: me.side, home: 0, gate: 0, asks: trial ? [] : askSpots(c).filter(a => !group || group.asks[a.k]), ask: null, right: 0, missed: [], boost: 0, slow: 0, draft: 0, wrongT: 0, offT: 0, resets: body.resets, place: (group ? group.slot : n) + 1, shown: '', shownT: -1, free: [], order: [], rec: trial ? [] : null, recT: 0, ghost: old ? readGhost(old, c.X[0], c.Z[0]) : null, gi: 0 };
    ctx.car.placeAt(p.x, p.z, p.h); run.from = p; ctx.car.freeze(true); dressCourse(c); if (traffic.keepClear) { const q = c.point(6), off = traffic.keepClear({ x: q.x, z: q.z, r: 34 }); if (typeof off === 'function') run.free.push(off); traffic.clearAt?.(q.x, q.z, 40); }
    if (n) rivals.start(c, n, slots); showGates(); const pts = []; for (let i = 0; i < c.n; i += 2) { if (!c.closed && i * c.step - c.lead > c.goal) break; pts.push([c.X[i], c.Z[i]]); } if (c.closed) pts.push(pts[0]); play.route = pts; play.pins.set('race-next', nextPin);
    if (run.ghost) { const g = ghostMesh(); g.visible = true; placeGhost(0); }
    H.show(c.def.title); H.clock(0, false); board(); say(trial ? (old ? 'Beat your ghost' : 'Set a time. Your ghost will remember it') : c.def.laps > 1 ? `${c.def.laps} laps. The right arch is a boost` : 'The right arch is a boost', 3400); return true; };
  const gateAt = k => { const c = run.c, n = c.gates.length; return Math.floor(k / n) * c.lap + c.gates[k % n]; }, total = () => run.c.gates.length * run.c.laps;
  const showGates = () => { const c = run.c, all = total(); for (let i = 0; i < 2; i++) { const k = run.gate + i; if (k < all) setGate(gates[i], c, gateAt(k), k === all - 1); else gates[i].visible = false; } const p = c.point(Math.min(c.goal, gateAt(Math.min(run.gate, all - 1)))); nextPin.x = p.x; nextPin.z = p.z; };
  const board = () => { const r = run, c = r.c, lap = clamp(Math.floor(r.prog / c.lap) + 1, 1, c.laps), text = `${c.laps > 1 ? `Lap ${lap} of ${c.laps}, gate` : 'Gate'} ${Math.min(r.gate + 1, total())} of ${total()}`, key = r.place + text; if (key !== r.shown) { r.shown = key; row.innerHTML = r.trial ? '' : `<b class="rc-pos">${ORDINAL[r.place]}<small> of ${r.size}</small></b>`; H.step(text); }
    const t = Math.floor(r.time * 10); if (t !== r.shownT) { r.shownT = t; clockEl.textContent = clockOf(t / 10); clockEl.classList.remove('low'); } };
  const placeGhost = t => { const g = run.ghost, f = t / TICK, i = Math.min(Math.floor(f), g.length / 2 - 2); if (i < 0 || f >= g.length / 2) { ghost.visible = false; return; } const k = Math.min(1, f - i), x0 = g[i * 2], z0 = g[i * 2 + 1], x1 = g[i * 2 + 2], z1 = g[i * 2 + 3], x = x0 + (x1 - x0) * k, z = z0 + (z1 - z0) * k; if (Math.hypot(x1 - x0, z1 - z0) > .3) { const a = Math.atan2(x1 - x0, z1 - z0), d = Math.atan2(Math.sin(a - ghost.rotation.y), Math.cos(a - ghost.rotation.y)); ghost.rotation.y += d * .2; } ghost.position.set(x, heightAt(x, z), z); ghost.visible = Math.hypot(x - car.x, z - car.z) > 3.4; };

  const onBump = (r, j, x, z, nx, nz) => { ctx.car.fx.sparks(x, heightAt(x, z), z, nx, nz, j * 1.6); tone(130, 55, .14, 0, 'triangle', Math.min(.12, .03 + j * .012)); };
  const onDone = r => { run.home++; run.order.push(r); if (run.phase === 'go' && run.home === 1) say(`The ${r.def.name.toLowerCase()} has finished`, 1800); };
  const finish = () => { if (run.group) return groupHome(); const r = run, c = r.c, id = r.id, mine = r.short ? { medal: 0, place: 0, time: 0, trial: 0, trialMedal: 0, runs: 0 } : mineOf(id); r.phase = 'over'; r.left = c.pier ? 1.3 : 2; const time = Math.round(r.time * 10) / 10, place = r.home + 1; r.place = place; try { if (r.ask || T()?.busy) T().cancel(); } catch { /* none up */ } r.ask = null; rush.hidden = true; r.boost = 0; mine.runs++;
    let medal, coins, notes = [], stats, head, best;
    if (r.trial) { medal = [3, 2, 1].find(m => time <= c.times[m]) || 0; const was = mine.trial; best = !was || time < was; coins = medal > mine.trialMedal ? Math.round(c.def.pay * (PAY[medal] - PAY[mine.trialMedal])) : best ? 10 : 3; mine.trialMedal = Math.max(mine.trialMedal, medal);
      if (best) { mine.trial = time; if (r.rec.length <= MOST * 2) { const o = []; for (let i = 0; i < r.rec.length; i += 2) o.push(r.rec[i] - c.X[0], r.rec[i + 1] - c.Z[0]); save.ghosts[id] = packGhost(o); } else delete save.ghosts[id]; }
      head = best ? was ? 'New best time!' : 'Time set' : 'Not this time'; stats = [['Time', clockOf(time)], ['Best', clockOf(mine.trial)], ['Coins', '+' + coins]]; if (was) stats.splice(1, 0, ['Ghost', `${time < was ? '\u2212' : '+'}${Math.abs(time - was).toFixed(1)} s`]); if (medal < 3) notes.push(`Gold: ${clockOf(c.times[3])}. Silver: ${clockOf(c.times[2])}. Bronze: ${clockOf(c.times[1])}.`); else notes.push('That is gold. Your ghost is waiting for a rematch.'); }
    else { medal = place > 3 ? 0 : 4 - place; best = !mine.time || time < mine.time; coins = Math.round(c.def.pay * PAY[medal] * (medal > mine.medal ? 1 : .6)) + (medal ? 0 : 5); mine.medal = Math.max(mine.medal, medal); mine.place = mine.place ? Math.min(mine.place, place) : place; if (best) mine.time = time;
      head = place === 1 ? 'You won!' : `${ORDINAL[place]} place`; stats = [['Place', `${place} of ${c.def.rivals + 1}`], ['Time', clockOf(time)], ...(r.short ? [] : [['Best', clockOf(mine.time)]]), ['Coins', '+' + coins]]; if (r.asks.length) stats.splice(-1, 0, ['Right', `${r.right} of ${r.asks.length}`]); if (place > 1) notes.push('Right arches give the longest boost. Tuck in behind a rival to pick up speed.'); else if (best && !r.short) notes.push('That is your best time here.'); }
    play.keep(); play.earn(coins, 'race'); play.emit('race', { id, place, time, trial: r.trial, medal, short: r.short }); shout(r.trial ? clockOf(time) : place === 1 ? '1st place' : `${ORDINAL[place]} place`, r.trial ? head : '', false, 1.8); if (medal) { tone(523, 523, .12); tone(659, 659, .12, .13); tone(784, 1046, .4, .26); } else tone(330, 262, .3);
    r.card = { head, sub: `${c.def.title}${r.trial ? ', time trial' : ''}`, medal, medalName: MEDALS[medal], stats, notes, title: '', titles: [], missed: r.missed, missedHead: 'Worth another look', perfect: r.asks.length && r.right === r.asks.length ? 'Every arch right.' : '', study: 'Read about it' }; };
  const groupHome = () => { const r = run; r.phase = 'over'; r.left = r.c.pier ? 1.3 : 2; try { if (r.ask || T()?.busy) T().cancel(); } catch { /* none up */ } r.ask = null; rush.hidden = true; r.boost = 0; H.meter(null); r.group.home(r.time, r.right); r.place = r.group.place(); shout(r.place === 1 ? '1st place' : `${ORDINAL[r.place]} place`, clockOf(r.time), false, 1.8); if (r.place < 4) { tone(523, 523, .12); tone(659, 659, .12, .13); tone(784, 1046, .4, .26); } else tone(330, 262, .3); };
  const results = () => { const r = run, id = r.id, trial = r.trial; give(); run = null; if (r.group) { ctx.car.freeze(false); r.group.results(r); return; } ending = { id }; ctx.car.freeze(true); const off = fn => () => { H.endOff(); letGo(); fn?.(); }; if (r.short) shown = spots.find(s => s.id === id) || null; /* the car is parked on the race's own spot: no offer until it comes back */
    H.end({ ...r.card, buttons: r.short ? [['Keep driving', off()]] : [['Keep driving', off()], [trial ? 'Try again' : 'Race again', off(() => start(id, trial))], ...(trial ? [] : [['Time trial', off(() => start(id, true))]])] }); };
  const letGo = () => { if (!ending) return; ending = null; ctx.car.freeze(false); };
  // show: a race that is already over still gets its results
  const quit = show => { if (show && run?.phase === 'over') { results(); return true; } if (ending) { H.endOff(); letGo(); } if (!run) return false; const r = run; try { if (r.ask || T()?.busy) T()?.cancel?.(); } catch { /* none up */ } give(); run = null; ctx.car.freeze(false); if (r.group) { r.group.gone(); return true; } say(r.trial ? 'Time trial stopped' : 'You left the race', 1600); return true; };

  play.on('answer', e => { const r = run; if (!r || !r.ask || (e?.id !== undefined && e.id !== r.ask.q.id)) return; const q = r.ask.q; r.ask = null; if (e.right) { r.right++; r.boost = BOOST; shout('Boost!', 'Right answer', false, 1.3); tone(220, 880, .5, 0, 'sawtooth', .035); }
    else { r.missed.push({ q: q.q, picked: e.picked >= 0 ? q.options[e.picked] : '', answer: q.options[q.answer], why: q.why, link: q.link }); if (e.picked >= 0) { r.slow = .7; shout('Wrong arch', 'You lose a little speed', true, 1.3); } } });
  const ask = a => { a.done = true; const t = T(); if (!t?.gates) return; try { if (t.busy) t.cancel(); } catch { /* none up */ } let q = run.group ? run.group.asks[a.k] : null; for (let i = 0; i < 6 && !run.group && !(q && q.q.length <= 110 && q.options.every(o => String(o).length <= 32)); i++) q = t.question({ short: true, level: run.def.level === 'Easy' ? 2 : undefined }); if (!q || q.q.length > 140 || q.options.some(o => String(o).length > 40)) return;
    run.ask = { q, s: a.s }; const o = play.save.options, cards = o.cards; if (cards) o.cards = false; try { Promise.resolve(t.gates({ question: q, at: { x: a.x, z: a.z }, title: 'Boost question' })).catch(() => {}); } finally { if (cards) o.cards = cards; } }; // always arches here: a card would stop the car

  const back = () => { const r = run, p = r.c.point(clamp(r.prog, 0, r.c.goal - 8)); ctx.car.placeAt(p.x, p.z, p.h); r.resets = body.resets; r.offT = r.wrongT = 0; };
  const race = dt => { const r = run, c = r.c;
    if (r.phase === 'count') { if (r.group) r.left = r.group.left(); else r.left -= dt; const n = Math.ceil(r.left); if (n < r.beep && n <= 3) { r.beep = n; if (n > 0) { count.textContent = n; count.className = 'rc-count' + (calm() ? ' calm' : ''); count.hidden = true; void count.offsetWidth; count.hidden = false; tone(440, 440, .16); } } if (!r.trial && !r.group) rivals.update(dt, r, false, onBump, onDone);
      if (r.left <= 0) { r.phase = 'go'; r.goT = .9; count.textContent = 'Go!'; count.classList.add('go'); ctx.car.freeze(false); tone(880, 880, .5); } return; }
    if (r.goT > 0 && (r.goT -= dt) <= 0) count.hidden = true;
    const live = r.phase === 'go'; if (live) r.time = r.group ? r.group.time() : r.time + dt;
    if (body.resets !== r.resets && live) back();                                               // a reset puts you back on the course, not just on any road
    // where the car is along the course. It can be found again anywhere up to the next gate, so a shortcut past a gate does not count.
    const lim = gateAt(r.gate), at = c.locate(car.x, car.z, Math.max(r.prog - 30, c.closed ? -45 : -c.lead), Math.min(lim + 14, r.prog + 90), r.prog); if (at.d < c.point(at.s).w + 9) { r.prog = at.s; r.side = at.side; r.offT = 0; } else if (live && (r.prog > 0 || Math.hypot(car.x - r.from.x, car.z - r.from.z) > 25)) { /* waiting on the starting line is not leaving the course */ r.offT += dt; if (r.offT > 3) { r.offT = -4; say('Off the course. Press R to get back', 3000); } }
    if (live && r.gate < total() && r.prog >= lim) { r.gate++; if (r.gate < total()) { showGates(); tone(660, 990, .09, 0, 'triangle', .06); if (c.laps > 1 && r.gate % c.gates.length === 0) shout(r.gate / c.gates.length === c.laps - 1 ? 'Last lap' : `Lap ${r.gate / c.gates.length + 1}`, r.trial ? clockOf(r.time) : '', false, 1.5); } }
    if (r.group) { if (live) { r.group.move(r.prog, r.right); r.place = r.group.place() || r.place; } }
    else if (!r.trial) { rivals.update(dt, r, true, onBump, onDone); let ahead = 0, tail = false; for (const o of rivals.list) { if (!o.on) continue; if (o.done || o.s > r.prog) ahead++; const d = o.s - r.prog; if (d > 3.5 && d < 17 && Math.abs(o.side - r.side) < 1.7 && !o.done) tail = true; } if (live) r.place = ahead + 1; r.draft = clamp(r.draft + (tail && car.speed > 9 ? dt : -dt * 2), 0, 2.5); }
    const p = c.point(r.prog), facing = Math.cos(car.heading - p.h); if (live && facing < -.35 && car.speed > 4) { if ((r.wrongT += dt) > 1.1) { r.wrongT = -2.5; say('Wrong way. Turn around', 1800); } } else r.wrongT = Math.min(0, r.wrongT + dt);
    // the push from a right answer, and the smaller one from tucking in behind a rival
    const onRoad = !car.airborne && live, s = Math.sin(car.heading), cs = Math.cos(car.heading); if (r.boost > 0) { r.boost -= dt; if (onRoad && body.speed < 45 && body.forward > 0) { const k = 8.5 * Math.min(1, r.boost) * dt; body.vx += s * k; body.vz += cs * k; } H.meter('Boost', r.boost / BOOST, '#58c93f'); if (r.boost <= 0) H.meter(null); }
    else if (r.draft > .35) { if (onRoad && body.speed < 41) { const k = 3 * dt; body.vx += s * k; body.vz += cs * k; } H.meter('Slipstream', r.draft / 2.5, '#8fe3ff'); r.wake = true; } else if (r.wake) { r.wake = false; H.meter(null); }
    rush.hidden = calm() || !(r.boost > .3); if (r.slow > 0) { r.slow -= dt; const k = Math.exp(-.5 * dt); body.vx *= k; body.vz *= k; }
    for (const a of r.asks) if (!a.done && live) { const d = a.s - r.prog; if (d < 90) { a.done = true; continue; } if (d < clamp(car.speed * 11.5, 180, 330) && car.speed > 7) { ask(a); break; } }
    if (r.ask && r.prog > r.ask.s + 25) { const q = r.ask; if (T()?.active?.id === q.q.id && !T().reading) T().cancel(); r.ask = null; }
    play.gateRoute = null;                                                                       // the minimap keeps the course, not the way to the arches
    if (r.rec) { if (live && r.time >= r.recT) { r.recT += TICK; if (r.rec.length <= MOST * 2) r.rec.push(car.x, car.z); } if (r.ghost) placeGhost(r.time); }
    board(); if (live && r.prog >= c.goal) finish();
    if (r.phase === 'over') { const k = Math.exp(-(c.pier ? 3.4 : 1.7) * dt); body.vx *= k; body.vz *= k; if ((r.left -= dt) <= 0) results(); } };

  // free roam: stop in an orange spot and the race is offered
  let farT = 0; const roam = dt => { if ((farT -= dt) <= 0) { farT = .4; for (const s of spots) s.beacon.obj.visible = !play.busy && Math.hypot(car.x - s.x, car.z - s.z) < 260; }
    let at = null; if (!play.busy && !H.open && !ending && !ctx.menu?.screen && !ctx.trivia?.cardOpen) for (const s of spots) if (Math.hypot(car.x - s.x, car.z - s.z) < SPOT_R + .8 && (s === shown || car.speed < 12)) at = s; if (at === shown) return; const was = shown; shown = at; if (!at) { if (was && !play.busy) H.brief(null); return; }
    const d = at.def, m = save.best[d.id]; H.brief({ title: d.title, brief: d.brief, steps: [`Beat ${d.rivals} rivals through every gate`, 'Drive through the right arch for a boost'] }, { tag: `Street race, ${d.level.toLowerCase()}`, best: m?.time ? `Best: ${ORDINAL[m.place]} place, ${clockOf(m.time)}` : '', start: 'Race', onStart: () => start(d.id) });
    const btns = H.top.querySelector('.mis-brief .mis-btns'); if (btns) { const b = doc.createElement('button'); b.type = 'button'; b.className = 'rc-trial'; b.textContent = 'Time trial'; b.addEventListener('click', e => { e.stopPropagation(); start(d.id, true); }); btns.append(b); } };
  const hidePins = () => { const on = !play.busy; if (!on) for (const s of spots) s.beacon.obj.visible = false; for (const s of spots) if (on !== play.pins.has('race:' + s.id)) { if (on) play.pins.set('race:' + s.id, s.pin); else play.pins.delete('race:' + s.id); } };
  let wasBusy = null;
  const update = dt => { if (popT > 0 && (popT -= dt) <= 0) pop.hidden = true; if (ending && !H.open) letGo(); if (play.busy !== wasBusy) { wasBusy = play.busy; hidePins(); farT = 0; } if (run) race(dt); else roam(dt); stunts.update(dt, !!run || play.busy === 'cup'); };
  const view = d => { const m = save.best[d.id] || {}, c = courseOf(d.id); return { id: d.id, title: d.title, level: d.level, brief: d.brief, miles: c ? c.goal / 1609 : 0, laps: d.laps || 1, rivals: d.rivals, medal: m.medal || 0, place: m.place || 0, time: m.time || 0, trial: m.trial || 0, trialMedal: m.trialMedal || 0, times: c?.times || null }; };
  const go = v => { const [kind, id] = v.split(':'); quit(); return kind === 'ramp' ? stunts.goTo(id) : start(id, kind === 'trial'); };
  const line = () => { const n = Object.values(save.best).reduce((a, m) => a + (m.medal > 0) + (m.trialMedal > 0), 0) + Object.values(save.stunts).filter(m => m.medal > 0).length; return n ? `${n} of ${spots.length * 2 + stunts.list().length} medals` : 'Rivals, ghosts, and big jumps'; };
  const api = { go, line, screen: () => racesScreen(api), get active() { return run ? run.trial ? 'trial' : 'race' : null; }, start, quit, update, spots, ramps: stunts.ramps, courses: () => spots.map(s => view(s.def)), stunts: stunts.list, goTo: stunts.goTo, clockOf, get run() { return run; }, rivals, courseOf, stuntState: stunts.state };
  return api;
};
