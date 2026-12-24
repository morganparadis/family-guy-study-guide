// Things to find: coin lines along good routes, 30 hidden tapes that each unlock an official clip
// once you say where it is from, and the daily run (ten questions answered by driving, the same for everyone on a date).
// buildCollect(ctx) returns { tapes, startDaily(), quitDaily(), retry(id), dailyPlan(day), update }.
import { coinParts, tapeParts, ringParts } from './collect-models.js';
import { EDGE } from './world-net.js';

const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h | 0; };
const SITE = 'https://familyguystudyguide.com/';
export const clock = t => { t = Math.max(0, Math.round(t)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
// The share line for a daily run, in the voice of the site's own "brag".
export const brag = r => `I got ${r.right} out of ${r.total} on the Family Guy Study Guide's daily Driving Exam for ${r.day} in ${clock(r.time)}. Beat that.`;

export const buildCollect = ctx => {
  const { THREE, scene, world, solids, play } = ctx, net = world.net, save = play.save, hud = ctx.look.hud;
  const group = new THREE.Group(); group.name = 'collect'; scene.add(group);
  const ground = (x, z) => { const h = world.heightAt(x, z); return h === h ? h : 0; };   // looked up each time: jumps are added on top of the world's ground
  const say = (t, ms) => hud.message(t, ms);
  const pop = (hz, len = .09) => { // a short blip when you pick something up, only if the car's sound is on
    try { if (!ctx.car?.fx?.soundOn) return; const A = pop.a ||= new (window.AudioContext || window.webkitAudioContext)(), o = A.createOscillator(), g = A.createGain(); o.type = 'square'; o.frequency.value = hz; g.gain.value = .022; g.gain.setTargetAtTime(0, A.currentTime + len, .03); o.connect(g).connect(A.destination); o.start(); o.stop(A.currentTime + len + .2); } catch { /* no sound */ }
  };

  // ---- where the car can get to ----
  // In the first neighborhood (where the tapes are hidden): every fixed solid is drawn into a 1 m grid, fattened by half a car, then flooded from the start.
  // In the rest of the town, which is far too big for that, a spot counts when it is on the asphalt of a street the traffic lanes reach from the start
  // and no fixed solid stands within half a car of it.
  const B = net.home || net.B, TOWN = net.B, PAD = EDGE + 2, gx0 = Math.floor(B.x0 - PAD), gz0 = Math.floor(B.z0 - PAD), GW = Math.ceil(B.x1 - B.x0 + PAD * 2), GH = Math.ceil(B.z1 - B.z0 + PAD * 2), HALF = 1.35;
  const blocked = new Uint8Array(GW * GH), reach = new Uint8Array(GW * GH), from = new Int32Array(GW * GH).fill(-1);
  const cellOf = (x, z) => { const i = Math.floor(x - gx0), j = Math.floor(z - gz0); return i < 0 || j < 0 || i >= GW || j >= GH ? -1 : j * GW + i; };
  const cx = k => gx0 + k % GW + .5, cz = k => gz0 + Math.floor(k / GW) + .5;
  const flood = () => {
    blocked.fill(0); reach.fill(0); from.fill(-1);
    const moving = new Set([...(ctx.traffic?.cars || []), ...(ctx.cops?.cars || [])].map(c => c.box).filter(Boolean));
    for (const b of solids.near((B.x0 + B.x1) / 2, (B.z0 + B.z1) / 2, Math.hypot(B.x1 - B.x0, B.z1 - B.z0) / 2 + PAD + 30)) {
      if (b.onHit || moving.has(b)) continue;                              // things that smash and other cars do not wall anything off
      const c = Math.cos(b.rot || 0), s = Math.sin(b.rot || 0), hx = b.hx + HALF, hz = b.hz + HALF, r = Math.hypot(hx, hz);
      const i0 = Math.max(0, Math.floor(b.x - r - gx0)), i1 = Math.min(GW - 1, Math.ceil(b.x + r - gx0)), j0 = Math.max(0, Math.floor(b.z - r - gz0)), j1 = Math.min(GH - 1, Math.ceil(b.z + r - gz0));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const dx = gx0 + i + .5 - b.x, dz = gz0 + j + .5 - b.z; if (Math.abs(dx * c - dz * s) < hx && Math.abs(dx * s + dz * c) < hz) blocked[j * GW + i] = 1; }
    }
    for (let j = 0, k = 0; j < GH; j++) for (let i = 0; i < GW; i++, k++) if (!blocked[k] && net.outside(gx0 + i + .5, gz0 + j + .5) > EDGE - 2) blocked[k] = 1;
    let start = cellOf(world.spawn.x, world.spawn.z); if (start < 0) return;
    const queue = new Int32Array(GW * GH), N = reach.length; let head = 0, tail = 0; blocked[start] = 0; reach[start] = 1; queue[tail++] = start;
    const go = (n, k) => { if (!reach[n] && !blocked[n]) { reach[n] = 1; from[n] = k; queue[tail++] = n; } };
    while (head < tail) { const k = queue[head++], i = k % GW; if (i > 0) go(k - 1, k); if (i < GW - 1) go(k + 1, k); if (k >= GW) go(k - GW, k); if (k + GW < N) go(k + GW, k); }
  };
  flood();
  const gridReach = (x, z) => { const k = cellOf(x, z); return k >= 0 && reach[k] === 1; };
  // the streets the lanes reach from the start
  const graph = ctx.traffic?.graph, laneOk = new Set();
  if (graph?.closest(world.spawn.x, world.spawn.z, e => !e.closed, 200)) { const todo = [graph.hit.e]; laneOk.add(graph.hit.e); if (graph.hit.e.twin && !graph.hit.e.twin.closed) { laneOk.add(graph.hit.e.twin); todo.push(graph.hit.e.twin); }
    while (todo.length) { const e = todo.pop(); for (const t of e.next) { const n = t.into; if (n && !n.closed && !laneOk.has(n)) { laneOk.add(n); todo.push(n); } } } }
  const fixedNear = (x, z, r) => { const out = []; for (const b of solids.near(x, z, r)) if (!b.onHit && !b.car) out.push(b); return out; };
  const clearOf = (list, x, z) => { for (const b of list) { const c = Math.cos(b.rot || 0), s = Math.sin(b.rot || 0), dx = x - b.x, dz = z - b.z; if (Math.abs(dx * c - dz * s) < b.hx + HALF && Math.abs(dx * s + dz * c) < b.hz + HALF) return false; } return true; };
  const inGrid = (x, z) => x >= gx0 && z >= gz0 && x < gx0 + GW && z < gz0 + GH;
  // on a street the lanes reach, clear of walls. `list` is the fixed solids around, when the caller already has them.
  const streetReach = (x, z, list) => net.dist(x, z) < -1.2 && (!graph || (graph.closest(x, z, null, 14) && laneOk.has(graph.hit.e))) && clearOf(list || fixedNear(x, z, 4), x, z);
  const canReach = (x, z, list) => inGrid(x, z) ? gridReach(x, z) : streetReach(x, z, list);
  // the flood's own way from the start to a spot, as a list of [x, z] one meter apart (for tests and for coin trails)
  const route = (x, z) => { const out = []; for (let k = cellOf(x, z), n = 0; k >= 0 && reach[k] && n < 9999; k = from[k], n++) out.push([cx(k), cz(k)]); return out.reverse(); };
  const street = (x, z) => net.nearest(x, z)?.road?.name || '';

  // ---- the 30 tapes: real clips whose episode is known, hidden where a car can still get ----
  const EP = new Map(); for (const e of typeof EPISODES === 'object' ? EPISODES : []) if (!EP.has(e[0] + 'x' + e[1])) EP.set(e[0] + 'x' + e[1], { s: e[0], e: e[1], title: e[2], code: e[1] ? `S${e[0]} E${e[1]}` : `S${e[0]} special`, key: e[0] + 'x' + e[1] });
  const known = [...(typeof CLIPS === 'object' ? CLIPS : []), ...(typeof PLACE_CLIPS === 'object' ? PLACE_CLIPS : [])].filter(c => c[1] && c[3] && EP.has(c[3]));
  const pickClips = () => { // one clip an episode while that lasts, in an order that stays the same from visit to visit
    const order = [...known].sort((a, b) => hash(a[1]) - hash(b[1])), out = [], seen = new Set(), ids = new Set();
    for (const pass of [0, 1]) for (const c of order) { if (out.length === 30 || ids.has(c[1]) || (!pass && seen.has(c[3]))) continue; seen.add(c[3]); ids.add(c[1]); out.push(c); }
    return out;
  };
  const SPOT_KIND = { edge: 'Out past the last houses', behind: 'Behind the houses', open: 'Off the road' };
  const pickSpots = n => {
    const rnd = ctx.random(9917), spots = [], far = (x, z, d) => spots.every(s => (s.x - x) ** 2 + (s.z - z) ** 2 > d * d);
    const take = (list, most, gap, kind) => { let got = 0; for (const c of list) { if (got >= most || spots.length >= n) break; if (far(c.x, c.z, gap)) { spots.push({ x: c.x, z: c.z, kind }); got++; } } };
    const jumps = [...(ctx.props?.debug?.bumps || []), ...(ctx.props?.debug?.ramps || [])], onJump = (x, z) => jumps.some(b => (b.x - x) ** 2 + (b.z - z) ** 2 < 225); // never on or right by a jump
    const edge = [], behind = [], open = [];
    for (let z = gz0 + 2; z < gz0 + GH; z += 3) for (let x = gx0 + 2; x < gx0 + GW; x += 3) {
      if (!gridReach(x, z) || !gridReach(x + 1, z) || !gridReach(x - 1, z) || !gridReach(x, z + 1) || !gridReach(x, z - 1)) continue;
      if (onJump(x, z)) continue; const d = net.dist(x, z), out = net.outside(x, z);
      if (out > 6 && d > 8) edge.push({ x, z }); else if (out <= 0 && d >= 15) behind.push({ x, z }); else if (out <= 0 && d >= 7) open.push({ x, z });
    }
    const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
    for (const a of [edge, behind, open]) mix(a);
    take(edge, 7, 90, 'edge');
    for (let gap = 70; spots.length < n && gap > 8; gap *= .8) { take(behind, n, gap, 'behind'); if (gap < 30) take(open, n, gap, 'open'); }
    return spots;
  };
  const clips = pickClips(), spots = pickSpots(clips.length);
  save.found ||= []; save.tapes ||= {};
  const tapes = clips.slice(0, spots.length).map((c, i) => {
    const s = spots[i], ep = EP.get(c[3]), name = street(s.x, s.z), y = ground(s.x, s.z);
    return { id: c[1], n: i + 1, x: s.x, z: s.z, y, kind: s.kind, hint: SPOT_KIND[s.kind] + (name ? ' near ' + name : ''), clip: c, text: c[2], ep, link: '../#ep/' + ep.key,
      get found() { return save.found.includes(c[1]); }, get unlocked() { return !!save.tapes[c[1]]; }, tries: 0 };
  });
  const byId = new Map(tapes.map(t => [t.id, t]));
  const total = () => tapes.filter(t => t.unlocked).length;

  // The question a tape asks. The words and the answers all come from the site's own lists of clips and episodes.
  const ask = t => {
    const rnd = ctx.random(hash(t.id) + 77 * ++t.tries), others = [...EP.values()].filter(e => e.key !== t.ep.key), near = others.filter(e => Math.abs(e.s - t.ep.s) <= 2), same = near.filter(e => e.s === t.ep.s);
    const wrong = []; for (const pool of [same, near, near, others, others]) { if (wrong.length === 3) break; const e = pool[Math.floor(rnd() * pool.length)]; if (e && !wrong.includes(e) && e.title !== t.ep.title) wrong.push(e); }
    const answer = Math.floor(rnd() * (wrong.length + 1)), options = wrong.map(e => `${e.title} (${e.code})`); options.splice(answer, 0, `${t.ep.title} (${t.ep.code})`);
    return { id: 'tape:' + t.id, q: `The tape shows: ${t.text}. Which episode is that from?`, options, answer, why: `${t.text} is a scene from "${t.ep.title}" (${t.ep.code}).`, link: t.link, level: 3, kind: 'clip', topic: 'Clips', about: String(t.ep.s) };
  };
  let asking = false;
  const quiz = async (t, title) => {
    if (asking) return null; asking = true;
    try {
      const question = ask(t), card = ctx.trivia?.card || ctx.menu?.ask;
      const r = card ? await card({ question, title }) : { right: true };
      if (r?.right && !t.unlocked) { save.tapes[t.id] = 1; play.keep(); play.earn(50 * (ctx.trivia?.multiplier ?? 1), 'tape'); play.emit('tape', { id: t.id, total: total() }); }
      return r;
    } catch (e) { console.warn('tape question failed', e); return null; } finally { asking = false; }
  };
  const pickUp = async t => {
    save.found.push(t.id); play.keep(); showTapes(); play.pins.delete('tape:' + t.id); pop(880, .16);
    if (mustWait()) { say('Tape grabbed! Its question comes in a moment.', 2600); waiting.push(t); return; }
    await askNow(t);
  };
  // a tape can be grabbed any time but during a mission. In a chase, a pop quiz, or the daily run, its question waits its turn.
  const waiting = [], mustWait = () => !!(asking || play.busy || ctx.trivia?.active || ctx.trivia?.cardOpen || (ctx.cops?.stars || 0) > 0);
  const askNow = async t => {
    const r = await quiz(t, `Tape ${t.n} of ${tapes.length} found`);
    if (r?.right) { say(`Tape unlocked! ${total()} of ${tapes.length}`, 2600); setTimeout(() => ctx.menu?.open?.('shelf', { play: t.id }), 900); }
    else say('The tape is on your shelf. Try it again there.', 3200);
  };
  // from the shelf: another go at a tape that is found but still locked
  const retry = async id => { const t = byId.get(id); return t && t.found && !t.unlocked ? quiz(t, `Tape ${t.n}: try again`) : null; };

  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(1, 1, 1), UP = new THREE.Vector3(0, 1, 0), NONE = new THREE.Matrix4().makeScale(0, 0, 0), TILT = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -.3);
  const tp = tapeParts(ctx), rp = ringParts(ctx);
  const tapeMesh = new THREE.InstancedMesh(tp.geometry, tp.material, Math.max(1, tapes.length)), ringMesh = new THREE.InstancedMesh(rp.geometry, rp.material, Math.max(1, tapes.length));
  tapeMesh.frustumCulled = ringMesh.frustumCulled = false; tapeMesh.castShadow = true; group.add(tapeMesh, ringMesh);
  const showTapes = () => {
    tapes.forEach((t, i) => { if (t.found) { tapeMesh.setMatrixAt(i, NONE); ringMesh.setMatrixAt(i, NONE); } else { M.makeTranslation(t.x, t.y + .06, t.z); ringMesh.setMatrixAt(i, M); } });
    tapeMesh.instanceMatrix.needsUpdate = ringMesh.instanceMatrix.needsUpdate = true;
  };
  tapeMesh.count = ringMesh.count = tapes.length; showTapes();

  // ---- coins: lines down the right-hand lane, trails that lead off the road toward a tape, and arcs over the jumps ----
  const coins = [], lines = [], CG = 40, coinGrid = new Map(), COIN_MAX = 3000, SHOWN = 700;
  const addLine = pts => { const line = { left: pts.length, n: pts.length, t: 0 }; lines.push(line); for (const [x, z, lift = 0] of pts) { const c = { x, z, y: ground(x, z) + .95 + lift, on: true, back: 0, line, i: coins.length, phase: coins.length * .7 }; coins.push(c); const k = Math.floor(x / CG) * 4096 + Math.floor(z / CG); coinGrid.has(k) ? coinGrid.get(k).push(c) : coinGrid.set(k, [c]); } };
  { const rnd = ctx.random(5150);
    for (const r of net.roads) { // streets
      if (r.len < 70) continue; let s = 18 + rnd() * 30, dir = rnd() < .5 ? 1 : -1;
      while (s + 40 < r.len && coins.length < COIN_MAX) { const pts = []; let list = null;
        for (let i = 0; i < 8; i++) { const p = net.at(r, s + i * 4.6), off = -dir * r.hw * .5, x = p.x + p.nx * off, z = p.z + p.nz * off; if (!inGrid(x, z) && !list) list = fixedNear(x + p.tx * (3.5 - i) * 4.6, z + p.tz * (3.5 - i) * 4.6, 22);
          if (net.outside(x, z) <= 0 && canReach(x, z, list) && net.dist(x, z) < -1) pts.push([x, z]); }
        if (pts.length >= 6) addLine(pts); s += 95 + rnd() * 70; dir = -dir; }
    }
    tapes.forEach((t, n) => { // every other tape has a trail: the flood's own way back toward the street, thinned out
      if (n % 2) return; const pts = []; let k = cellOf(t.x, t.z);
      for (let i = 0; k >= 0 && i < 34; i++, k = from[k]) if (i >= 9 && i % 5 === 4) pts.push([cx(k), cz(k)]);
      if (pts.length >= 3) addLine(pts);
    });
    for (const b of ctx.props?.debug?.bumps || []) if (canReach(b.x, b.z) && coins.length < COIN_MAX + 90) { const arc = [-5, -1.5, 2].map((u, i) => [b.x + (b.tx ?? 1) * u, b.z + (b.tz ?? 0) * u, [.3, .9, 1.5][i]]).filter(q => canReach(q[0], q[1])); if (arc.length) addLine(arc); } // an arc over each jump
  }
  // only the coins around the car are drawn: the town holds thousands
  const cp = coinParts(ctx), coinMesh = new THREE.InstancedMesh(cp.geometry, cp.material, Math.max(1, Math.min(SHOWN, coins.length)));
  coinMesh.count = 0; coinMesh.frustumCulled = false; group.add(coinMesh); let nShown = 0;
  const setCoin = (c, spin) => { if (!c.on || nShown >= SHOWN) return; Q.setFromAxisAngle(UP, spin + c.phase); P.set(c.x, c.y, c.z); coinMesh.setMatrixAt(nShown++, M.compose(P, Q, S)); };

  // ---- the daily run ----
  save.daily ||= {};
  // places a question can stand: points down the streets, well inside the town, facing along the street. Found the first time they are asked for.
  let stopList = null;
  const findStops = () => { if (stopList) return stopList; stopList = [];
    for (const r of net.roads) for (let s = 30; s < r.len - 30; s += 28) { const p = net.at(r, s); if (p.x > TOWN.x0 + 40 && p.x < TOWN.x1 - 40 && p.z > TOWN.z0 + 40 && p.z < TOWN.z1 - 40 && canReach(p.x, p.z) && (net.nearest(p.x, p.z, r)?.d ?? 99) > 22) stopList.push({ x: p.x, z: p.z, tx: p.tx, tz: p.tz, hw: r.hw, name: r.name }); }
    return stopList; };
  const LEVELS = [2, 2, 3, 3, 3, 4, 4, 4, 5, 5];
  // The course for a date: ten stops, each a fair drive from the one before. Nothing here depends on the player.
  const dailyCourse = day => {
    const rnd = ctx.random(hash('course ' + day)), course = [], stops = findStops(); let x = world.spawn.x, z = world.spawn.z;
    for (let i = 0; i < 10 && stops.length; i++) {
      let pool = stops.filter(s => { const d = Math.hypot(s.x - x, s.z - z); return d > 110 && d < 230 && !course.includes(s); }); if (!pool.length) pool = stops.filter(s => !course.includes(s) && Math.hypot(s.x - x, s.z - z) > 60); if (!pool.length) break;
      const s = pool[Math.floor(rnd() * pool.length)], toward = (s.x - x) * s.tx + (s.z - z) * s.tz >= 0 ? 1 : -1; // face the way the player arrives
      course.push(s); s.heading = Math.atan2(s.tx * toward, s.tz * toward); x = s.x; z = s.z;
    }
    return course.map(s => ({ x: s.x, z: s.z, heading: s.heading, street: s.name, width: s.hw * 2 }));
  };
  // The questions for a date. trivia.js picks them; the date is the seed, so everybody gets the same ten.
  const dailyQuestions = day => {
    const T = ctx.trivia, out = [], avoid = []; if (!T?.question) return out;
    if (typeof T.daily === 'function') { try { const qs = T.daily(day, 10); if (Array.isArray(qs) && qs.length) return qs.slice(0, 10); } catch (e) { console.warn('trivia.daily failed', e); } }
    const real = Math.random, rnd = ctx.random(hash('questions ' + day));
    try { Math.random = rnd; for (let i = 0; i < 10; i++) { const q = T.question({ level: LEVELS[i], avoid, seed: hash(day + '#' + i), daily: day, fresh: false }); if (q) { out.push(q); avoid.push(q.id); } } } finally { Math.random = real; }
    return out;
  };
  const dailyPlan = (day = play.day()) => ({ day, course: dailyCourse(day), questions: dailyQuestions(day) });
  const run = { on: false, i: 0, right: 0, time: 0, ticking: false, plan: null, token: 0, wait: null };
  const readout = document.createElement('div'); readout.className = 'daily-run'; readout.setAttribute('role', 'status'); readout.hidden = true;
  readout.style.cssText = 'position:absolute;left:max(env(safe-area-inset-left),calc(var(--u)*.8));top:calc(max(env(safe-area-inset-top),var(--u)*.8) + var(--u)*8.6);background:#fff;color:#111;border:calc(var(--u)*.3) solid #111;padding:calc(var(--u)*.3) calc(var(--u)*.8);font-size:calc(var(--u)*1.5);line-height:1.2';
  hud.el.append(readout);
  let shown = '';
  const show = () => { const t = run.on ? `Daily run ${Math.min(10, run.i + 1)}/10 · ${run.right} right · ${clock(run.time)}` : ''; if (t !== shown) { shown = t; readout.textContent = t; readout.hidden = !t; } };
  const better = (a, b) => !b || a.right > b.right || (a.right === b.right && a.time < b.time);
  const endDaily = (finished) => {
    const { plan } = run, done = run.on; run.on = false; run.ticking = false; run.token++; run.wait = null; play.busy = play.busy === 'daily' ? null : play.busy; play.pins.delete('daily'); show();
    if (!done || !finished) return;
    const result = { day: plan.day, right: run.right, total: plan.questions.length, time: Math.round(run.time * 10) / 10 }, old = save.daily[plan.day], isBest = better(result, old);
    if (isBest) save.daily[plan.day] = { right: result.right, time: result.time };
    for (const d of Object.keys(save.daily).sort().slice(0, -30)) delete save.daily[d];                      // keep a month
    play.keep(); play.earn(result.right * 20, 'daily');
    const best = save.daily[plan.day];
    play.emit('daily-end', { time: result.time, best: best.time, right: result.right, total: result.total, day: plan.day, isBest });
    ctx.menu?.open?.('results', { kind: 'daily', title: 'Daily run', day: plan.day, right: result.right, total: result.total, time: result.time, best, isBest, old, share: brag(result) + ' ' + SITE + 'game/index.html', missed: run.missed, coins: result.right * 20 });
  };
  // without trivia.js: the question is asked on a card once the car reaches the stop
  const standIn = ({ question, at }) => new Promise(done => { run.wait = { at, question, done }; });
  const startDaily = async () => {
    if (run.on) return false; if (play.busy) { say('Finish the mission first'); return false; }
    const plan = dailyPlan(); if (!plan.questions.length || plan.course.length < plan.questions.length) { say('The daily run needs the trivia questions. Try again in a moment.', 3200); return false; }
    Object.assign(run, { on: true, i: 0, right: 0, time: 0, ticking: false, plan, missed: [] }); const token = ++run.token;
    play.busy = 'daily'; ctx.car?.reset?.(true); ctx.cops?.clear?.(); say('Daily run: 10 questions. Go!', 2600); show();
    for (let i = 0; i < plan.questions.length; i++) {
      const at = plan.course[i], question = plan.questions[i]; run.i = i;
      play.pins.set('daily', { x: at.x, z: at.z, color: '#d2161e', shape: 'ring', edge: true });
      const far = Math.hypot(at.x - ctx.car.state.x, at.z - ctx.car.state.z), seconds = Math.round(25 + far / 9);
      run.ticking = true;
      let r; try { r = await (ctx.trivia?.gates || standIn)({ question, at, seconds, title: `Daily run ${i + 1} of 10` }); } catch (e) { console.warn('daily question failed', e); r = { right: false }; }
      if (token !== run.token) return false;                                                               // the run was quit while this one was up
      run.ticking = false; if (r?.right) run.right++; else run.missed.push(question); show();
    }
    endDaily(true); return true;
  };
  const quitDaily = () => { if (!run.on) return; endDaily(false); ctx.trivia?.cancel?.(); say('Daily run stopped'); };
  play.on('mission-start', () => run.on && quitDaily());

  // ---- every frame ----
  let waitT = 0, spin = 0, pinT = 0, nagT = 0, clockT = 0;
  const update = (dt, car) => {
    spin = (spin + dt * 2.6) % (Math.PI * 2); nagT -= dt;
    // coins near the car turn, and the ones it touches are picked up
    const gi = Math.floor(car.x / CG), gj = Math.floor(car.z / CG), R = Math.abs(car.speed || 0) > 25 ? 7 : 5; let touched = false; nShown = 0;
    for (let a = gi - R; a <= gi + R; a++) for (let b = gj - R; b <= gj + R; b++) { const list = coinGrid.get(a * 4096 + b); if (!list) continue;
      for (let n = 0; n < list.length; n++) { const c = list[n];
        if (!c.on) { if ((c.back -= dt) < 0 && (c.x - car.x) ** 2 + (c.z - car.z) ** 2 > (60 + Math.abs(car.speed || 0) * 4) ** 2) { c.on = true; c.line.left++; } else continue; }
        else if ((c.x - car.x) ** 2 + (c.z - car.z) ** 2 < 4.4 && Math.abs(c.y - car.y - .6) < 2.4) {
          c.on = false; c.back = 90; touched = true; const line = c.line, gain = ctx.trivia?.multiplier ?? 1; play.earn(gain, 'coin'); pop(1320 + (line.n - line.left) * 60);
          if (--line.left === 0 && line.n >= 3) { play.earn(line.n * gain, 'line'); say(`Whole line! +${Math.round(line.n * gain)}`, 1500); }
        }
        setCoin(c, spin);
      } }
    coinMesh.count = nShown; coinMesh.instanceMatrix.needsUpdate = true;
    // tapes turn and bob; touching one asks its question
    for (let i = 0; i < tapes.length; i++) { const t = tapes[i]; if (t.found) continue; const d2 = (t.x - car.x) ** 2 + (t.z - car.z) ** 2; if (d2 > 40000) continue;
      Q.setFromAxisAngle(UP, spin * .6 + i).multiply(TILT); P.set(t.x, t.y + 1.3 + Math.sin(spin * 2 + i) * .12, t.z); tapeMesh.setMatrixAt(i, M.compose(P, Q, S)); touched = true;
      if (d2 < 7.3 && Math.abs(t.y - car.y) < 3) { if (play.busy && play.busy !== 'daily') { if (nagT < 0) { nagT = 5; say('A tape! Come back for it when you are free.', 2200); } } else pickUp(t); }
    }
    if (waiting.length && !mustWait()) { if ((waitT += dt) > 1) { waitT = 0; askNow(waiting.shift()); } } else waitT = 0;
    tapeMesh.instanceMatrix.needsUpdate = true;
    // a tape close by shows on the minimap, so the last few meters are a hunt and not a guess
    if ((pinT -= dt) < 0) { pinT = .5; for (const t of tapes) { const id = 'tape:' + t.id, close = !t.found && (t.x - car.x) ** 2 + (t.z - car.z) ** 2 < 55 * 55; if (close && !play.pins.has(id)) play.pins.set(id, { x: t.x, z: t.z, color: '#ffd60a', shape: 'star', edge: false }); else if (!close && play.pins.has(id)) play.pins.delete(id); } }
    // the daily run's clock, and the stand-in question when there are no gates
    if (run.on) { if (run.ticking && !ctx.trivia?.reading) run.time += dt; if ((clockT -= dt) < 0) { clockT = .25; show(); }
      const w = run.wait; if (w && (w.at.x - car.x) ** 2 + (w.at.z - car.z) ** 2 < 100) { run.wait = null; run.ticking = false; const t0 = performance.now(); Promise.resolve(ctx.menu?.ask?.({ question: w.question, title: `Daily run ${run.i + 1} of 10` }) ?? { right: false }).then(r => w.done({ ...r, time: (performance.now() - t0) / 1000 })); } }
  };

  return { group, tapes, total, retry, startDaily, quitDaily, dailyPlan, brag, get daily() { return run.on ? { i: run.i, right: run.right, time: run.time } : null; }, best: (day = play.day()) => save.daily[day] || null,
    canReach, gridReach, route, reflood: flood, coins, lines, get stops() { return findStops(); }, update };
};
