// Story missions. Every round is one question from trivia.js, answered by driving: arches, rings, signs, vans, crates.
// buildMissions(ctx) returns { list, active, start(id), quit(), update }. The words are in missions-data.js, the shapes and HUD in missions-fx.js.
// A mission runs as one async script. It only ever waits through until() and guard(), so quitting or failing stops it at once.
import { NAMES } from './buildings-names.js';
import { MISSIONS as EXAM, CHAPTERS as EXAM_CHAPTERS, TYPES as EXAM_TYPES, TEXT } from './missions-data.js';
import { STORY, STORY_CHAPTERS, STORY_TYPES, STORY_TEXT } from './missions-story-data.js';
import { storyModes } from './missions-story.js';
import { makeFx, COLORS, LETTERS } from './missions-fx.js';

const MISSIONS = [...EXAM, ...STORY], CHAPTERS = [...EXAM_CHAPTERS, ...STORY_CHAPTERS], TYPES = { ...EXAM_TYPES, ...STORY_TYPES }; // the study missions, then the jobs around town
const QUIT = { quit: true };
const SPOT_R = 4.2, RING_R = 4.6, TAIL = 5, REACH = 7;
const STATE = { locked: '#9aa0a6', open: '#ffd60a', 1: '#d98a4b', 2: '#d9dde2', 3: '#58c93f' };
const any = list => list[Math.floor(Math.random() * list.length)];

export const buildMissions = ctx => {
  const { play, solids } = ctx, net = ctx.world.net, fx = makeFx(ctx), H = fx.hud, car = ctx.car.state, rnd = ctx.random(9917);
  const save = play.save.missions && typeof play.save.missions === 'object' ? play.save.missions : (play.save.missions = {});
  const T = () => ctx.trivia, graph = () => ctx.traffic?.graph, say = (t, ms) => ctx.look.hud.message(t, ms);
  const B = net.B, inside = (x, z, pad) => x > B.x0 + pad && x < B.x1 - pad && z > B.z0 + pad && z < B.z1 - pad;
  const placeName = slug => (typeof PLACES === 'object' && PLACES.find(p => p.slug === slug)?.name) || '';

  // ---- places to put things: points along the middle of every street, away from the corners ----
  const cands = [];
  for (const road of net.roads) {
    if (road.w > 26) continue;
    for (let s = 18; s < road.len - 18; s += 12) {
      const p = net.at(road, s); if (!inside(p.x, p.z, 24) || ctx.world.surfaceAt(p.x, p.z) !== 'road') continue;
      const sc = net.scan(p.x, p.z); let ok = true; for (let k = 0; k < sc.found; k++) if (sc.rid[k] !== road.i && sc.rd[k] < 18) ok = false;
      if (ok) cands.push({ x: p.x, z: p.z, tx: p.tx, tz: p.tz, hw: road.hw, road, s });
    }
  }
  const far = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
  const clearAt = (x, z, r) => !solids.near(x, z, r + 3).some(b => !(b.h < .15) && Math.hypot(b.x - x, b.z - z) < r + Math.max(b.hx, b.hz));
  // the best street point about `dist` meters in front of the car, facing away from it
  // It also weighs the drive there along the lanes, so the next question is not behind a U-turn when it can be helped.
  const top = [], topScore = [];
  const ahead = (dist, room = 0, from = car) => { // room: meters of the same street needed past the point
    const fx_ = Math.sin(from.heading), fz = Math.cos(from.heading), g = graph(); top.length = topScore.length = 0;
    for (const c of cands) {
      const dx = c.x - from.x, dz = c.z - from.z, d = Math.hypot(dx, dz); if (d < dist * .6 || d > dist * 2.4) continue;
      if (room) { const s = c.s + (dx * c.tx + dz * c.tz >= 0 ? room : -room), p = s > 8 && s < c.road.len - 8 ? net.at(c.road, s) : null; if (!p || !inside(p.x, p.z, 10)) continue; }
      const score = Math.abs(d - dist) + (1 - (dx * fx_ + dz * fz) / d) * 70 + (1 - Math.abs(c.tx * dx + c.tz * dz) / d) * 30;
      let k = top.length; while (k > 0 && topScore[k - 1] > score) k--; if (k < 6) { top.splice(k, 0, c); topScore.splice(k, 0, score); if (top.length > 6) { top.pop(); topScore.pop(); } }
    }
    let best = top[0] || cands[0], low = 1e9;
    if (g && top.length > 1) for (let k = 0; k < top.length; k++) { const c = top[k]; let len = 0; try { len = g.length(g.route(from.x, from.z, c.x, c.z, { heading: from.heading })); } catch (e) { len = 0; } const cost = topScore[k] + Math.max(0, len - far(c, from) * 1.3 - 12) * 1.2; if (cost < low) { low = cost; best = c; } }
    const way = (best.x - from.x) * best.tx + (best.z - from.z) * best.tz >= 0 ? 1 : -1;
    return { x: best.x, z: best.z, heading: Math.atan2(best.tx * way, best.tz * way), c: best };
  };
  // how far off a question should stand so it can be read without slowing down, whatever the speed
  const reading = (least, secs) => Math.max(least, Math.min(380, 40 + Math.abs(car.speed || 0) * secs));
  // n street points between near and wide meters away, as far from each other as they can be
  const spread = (n, near, wide, from = car, easy = false) => { // easy: only ends a van can drive to without doubling back
    let pool = cands.filter(c => { const d = far(c, from); return d > near && d < wide; }); const out = [], g = graph();
    if (easy && g) { const ok = pool.filter(c => { try { return g.length(g.route(from.x, from.z, c.x, c.z, { heading: from.heading })) < far(c, from) * 1.45 + 30; } catch (e) { return true; } }); if (ok.length >= n) pool = ok; }
    const list = pool.length >= n ? pool : cands.slice();
    for (let k = 0; k < n; k++) {
      let best = null, top = -1;
      for (const c of list) { if (out.includes(c)) continue; let m = k ? 1e9 : rnd() * 50 + 50; for (const o of out) m = Math.min(m, far(c, o)); m += rnd() * 12; if (m > top) { top = m; best = c; } }
      out.push(best);
    }
    return out;
  };
  const about = (dist, from = car) => { let best = cands[0], low = 1e9; for (const c of cands) { const e = Math.abs(far(c, from) - dist) + rnd() * 30; if (e < low) { low = e; best = c; } } return best; };
  const lots = () => ctx.world.lots.filter(l => l.slug && placeName(l.slug));
  const mouth = l => { const v = l.d / 2 - 3.2, u = l.drive ? l.drive.u : 0; return { x: l.x + u * l.c + v * l.s2, z: l.z - u * l.s2 + v * l.c }; };   // the street end of a lot's driveway
  const front = l => { const road = net.roads.find(r => r.id === l.road), p = road ? net.at(road, l.s) : null; return p ? { x: p.x, z: p.z, road, s: l.s } : { x: l.x, z: l.z }; };

  // ---- where each mission starts: spread over the streets, the first ones closest to where the car starts ----
  const home = ctx.world.spawn, spots = [];
  const light = s => { s.beacon = fx.keep(fx.beacon(s.x, s.z, SPOT_R, s.color, `${s.n + 1}. ${s.m.title}`, -1, '#fff')); s.beacon.see = 130; };
  // the story missions are all over town, so their beacons are only built while the car is near: one spot is looked at per frame
  let look = 0; const lights = () => { const s = spots[look = (look + 1) % spots.length]; if (!s.m.ep) return; const d = Math.hypot(car.x - s.x, car.z - s.z);
    if (!s.beacon && d < 240 && !run) light(s); else if (s.beacon && (d > 300 || run)) { fx.kept.delete(s.beacon); fx.free(s.beacon); s.beacon = null; } };
  MISSIONS.forEach((m, n) => {
    const reach = [0, 190, 300, 1e4][m.chapter], by = m.start && net.named[m.start] ? front(net.named[m.start]) : null; let best = null, top = -1e9; // a story mission starts beside a place
    for (const c of cands) {
      const d = far(c, home); let near = 1e9; for (const s of spots) near = Math.min(near, far(c, s));
      const score = by ? -far(c, by) - (near < 40 ? 500 : 0) - (far(c, by) < 14 ? 30 : 0) : n === 0 ? -Math.abs(d - 45) - Math.abs(c.z - home.z) * 4 : Math.min(near, 140) - (d > reach ? (d - reach) * 2 : 0) - (near < 60 ? 500 : 0);
      if (score > top) { top = score; best = c; }
    }
    const side = best.hw * .45, heading = Math.atan2(best.tx, best.tz), x = best.x - best.tz * side, z = best.z + best.tx * side; // in the right-hand lane
    spots.push({ m, n, x, z, heading, beacon: null, color: STATE.open }); if (!m.ep) light(spots[spots.length - 1]);
  });
  const spotOf = id => spots.find(s => s.m.id === id);
  const medalOf = m => save[m.id]?.medal || 0;
  const medalsIn = ch => MISSIONS.filter(m => m.chapter === ch && medalOf(m)).length;
  const lockOf = m => {
    if (m.boss) { const n = EXAM.filter(o => o !== m && !medalOf(o)).length; return n ? TEXT.bossLocked(n) : ''; }
    if (m.ep) return ''; const n = CHAPTERS[m.chapter - 1].needs - (m.chapter > 1 ? medalsIn(m.chapter - 1) : 0); return n > 0 ? TEXT.locked(n) : '';
  };
  // the mission to take next: the nearest unfinished one in the earliest chapter that still has an open one. It stays the same until another is clearly nearer, and it is the only star with an arrow at the edge of the round map
  let aim = null; const nextUp = () => { let best = null, ch = 1e9, low = 1e9; for (const s of spots) { if (s.m.chapter > ch || medalOf(s.m) || lockOf(s.m)) continue; if (s.m.chapter < ch) { ch = s.m.chapter; low = 1e9; } const d = Math.hypot(s.x - car.x, s.z - car.z) - (s === aim ? 150 : 0); if (d < low) { low = d; best = s; } }
    if (best !== aim) { for (const [s, on] of [[aim, false], [best, true]]) { const p = s && play.pins.get('mission:' + s.m.id); if (p) p.edge = on; } aim = best; } return aim; };
  const dress = () => { // colors and minimap pins for the start spots
    nextUp();
    for (const s of spots) {
      const locked = !!lockOf(s.m), medal = medalOf(s.m), color = locked ? STATE.locked : medal ? STATE[medal] : STATE.open;
      s.color = color; if (s.beacon) { fx.setColor(s.beacon, color); s.beacon.obj.visible = !run; }
      if (run || locked) play.pins.delete('mission:' + s.m.id); else { play.pins.set('mission:' + s.m.id, { x: s.x, z: s.z, color, shape: 'star', edge: s === aim }); }
    }
  };

  // ---- the running mission ----
  let run = null, shown = null, padWas = false, lastEnd = null;
  const until = (r, fn) => new Promise((res, rej) => { if (r.dead) rej(r.dead); else r.waits.push({ fn, res, rej }); });
  const guard = (r, promise) => new Promise((res, rej) => { // a promise from trivia.js that a quit can cut short
    if (r.dead) return rej(r.dead); const w = { fn: null, res, rej }; r.waits.push(w);
    Promise.resolve(promise).then(v => { const k = r.waits.indexOf(w); if (k >= 0) { r.waits.splice(k, 1); res(v); } }, e => { const k = r.waits.indexOf(w); if (k >= 0) { r.waits.splice(k, 1); console.warn('question failed', e); res(null); } });
  });
  const stop = (r, why) => { r.dead = why; for (const w of r.waits.splice(0)) w.rej(why); };
  const fail = (r, why) => { if (!r.dead) stop(r, { fail: why }); };
  const pause = (r, sec) => until(r, dt => (sec -= dt) <= 0);

  // the gold time for a trip whose length is not known ahead: 17 m/s along the streets and a moment to answer
  const pace = (r, to) => { const w = route(car.x, car.z, to.x, to.z, car.heading); r.par += 8; for (let k = 1; k < w.length; k++) r.par += Math.hypot(w[k][0] - w[k - 1][0], w[k][1] - w[k - 1][1]) / 17; };
  const guide = (r, x, z, color = '#ffd60a', shape = 'ring') => { r.target = { x, z }; r.routeT = 0; play.pins.set('mission-target', { x, z, color, shape, edge: true }); };
  const unguide = r => { r.target = null; play.route = null; play.pins.delete('mission-target'); for (let i = 0; i < 4; i++) play.pins.delete('mission-opt-' + i); };
  const route = (ax, az, bx, bz, heading) => { let p = null; try { p = graph()?.route(ax, az, bx, bz, heading == null ? undefined : { heading }); } catch (e) { p = null; } return p && p.length > 1 ? p : [[ax, az], [bx, bz]]; };
  // A stretch of lane near the car with room for n vans in a row, clear of corners, and a drive for each that starts straight ahead.
  const LINE = 7.5;
  const lineUp = (n, first) => { // first: the first question, when the car may still be moved to the end of the row
    const g = graph(), fx0 = Math.sin(car.heading), fz0 = Math.cos(car.heading), room = (n - 1) * LINE, list = [], p = {}, q = {};
    for (const e of g.lanes) {
      if (e.closed || e.len < room + 16) continue;
      for (let t = first ? 19 : 5; t < e.len - room - 10; t += 4) {
        g.at(e, t, p); const dx = p.x - car.x, dz = p.z - car.z, d = Math.hypot(dx, dz); if (d > 130) continue;
        g.at(e, t + room, q); if (d < 13 || Math.hypot(q.x - car.x, q.z - car.z) < 13) continue; // not on top of the player
        const ahead = (dx * fx0 + dz * fz0) / d, same = p.dx * fx0 + p.dz * fz0;
        list.push({ e, t, same, cost: d + (1 - ahead) * 45 + (1 - same) * 35 });
      }
    }
    list.sort((a, b) => a.cost - b.cost); let best = null; const used = [];
    for (const c of list) {
      if (used.length >= 8) break; if (used.some(u => u.e === c.e && Math.abs(u.t - c.t) < 16)) continue; used.push(c);
      const at = [...Array(n)].map((_, i) => { const o = g.at(c.e, c.t + (n - 1 - i) * LINE, {}); return { x: o.x, z: o.z, heading: Math.atan2(o.dx, o.dz) }; }); // van A is at the front
      const ends = spread(n, 150, 330, at[0], true), routes = at.map((a, i) => route(a.x, a.z, ends[i].x, ends[i].z, a.heading));
      let bad = 0; routes.forEach((r, i) => { const a = at[i], h = [Math.sin(a.heading), Math.cos(a.heading)]; for (let k = 1, m = 0; k < r.length && m < 9; k++) { const x = r[k][0] - r[k - 1][0], z = r[k][1] - r[k - 1][1], l = Math.hypot(x, z); m += l; if (l > .3 && (x * h[0] + z * h[1]) / l < .5) { bad++; break; } } if (r.direct) bad++; });
      if (!best || bad < best.bad) best = { at, routes, bad, c }; if (!bad) break;
    }
    if (first) { const b = best.c, dx = best.at[n - 1].x - car.x, dz = best.at[n - 1].z - car.z, d = Math.hypot(dx, dz); if (b.same < .6 || (dx * fx0 + dz * fz0) / d < .6 || d > 45) { g.at(b.e, b.t - 14, p); put(p.x, p.z, Math.atan2(p.dx, p.dz)); } }
    return best;
  };
  // time won back by doing it with style: it comes off the medal time too
  const back = (r, sec, words) => { r.used = Math.max(0, r.used - sec); r.clock += sec; say(`${words} ${sec} seconds back`, 1700); };
  // sweets along the drive to the next arch, each worth a second
  const lay = (r, to) => { for (const s of r.sweets.splice(0)) fx.remove(s); const p = route(car.x, car.z, to.x, to.z, car.heading); let next = 30, d = 0, all = 0; for (let k = 1; k < p.length; k++) all += Math.hypot(p[k][0] - p[k - 1][0], p[k][1] - p[k - 1][1]);
    const gap = Math.max(24, (all - 45) / 10); for (let k = 1; k < p.length; k++) { const x = p[k][0] - p[k - 1][0], z = p[k][1] - p[k - 1][1], L = Math.hypot(x, z) || 1; while (next <= d + L && next < all - 14) { const f = (next - d) / L; r.sweets.push(fx.sweet(p[k - 1][0] + x * f, p[k - 1][1] + z * f, next, r.m.tickets)); next += gap; } d += L; } };
  const pips = r => H.pips(r.marks, r.i);
  const ask = o => { // one question from trivia.js; a place or topic that has run dry falls back to any question of that level
    const t = T(); if (!t?.question) return null; let q = null;
    if (run?.m.ep && !o.about) { // a story mission asks about its own episode, then its season, and never the same thing twice
      const of = about => t.question({ level: o.level, short: o.short, about, stay: true, avoid: run.asked }); try { q = of(run.m.ep) || of(run.m.ep.split('x')[0]); } catch (e) { console.warn('no question', e); } if (q) { run.asked.add(q.id); return q; }
    }
    try { q = t.question(o) || (o.about || o.kind ? t.question({ level: o.level, short: o.short }) : null); } catch (e) { console.warn('no question', e); }
    return q && Array.isArray(q.options) && q.options.length > 1 ? q : null;
  };
  // A round can bring its own question ({ q, a, wrong, why }). It is asked until it has been gotten right once, and then the bank takes over.
  const ownOf = (r, o) => { const a = [o.a, ...o.wrong].map(v => [rnd(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]); return { id: 'own:' + r.m.id, q: o.q, options: a, answer: a.indexOf(o.a), why: `${o.a}. ${o.why}`, reason: o.why, notes: a.map(() => ''), link: '../#ep/' + r.m.ep, level: 3, kind: 'fact', topic: 'Episodes', short: true, own: true, ep: r.m.ep, season: +r.m.ep.split('x')[0], place: '' }; };
  const need = (r, o, own) => { if (own && !save[r.m.id]?.own) return r.q = ownOf(r, own); const q = ask(o); if (!q) throw { fail: 'noQuestions' }; r.q = q; return q; };

  // The question banner for rounds answered with rings, signs, or vans: trivia's own banner, so every question looks the same.
  const titleOf = r => `${r.m.title} \u00b7 ${r.i + 1} of ${r.m.rounds.length}`;
  const showQ = (r, q, how) => { const b = T()?.ui?.banner; r.q = q; if (b?.show) { b.show(q, { title: titleOf(r), how, far: false }); r.banner = true; } else H.question(q); };
  const hideQ = r => { if (r.banner) { r.banner = false; try { T()?.ui?.banner?.hide(); } catch (e) { /* already gone */ } } H.question(null); };
  // Show the answer and the reason, and hold the clock while it is read. trivia.reveal does it and keeps the study record.
  // q is the question as the player saw it; base is trivia's own (they differ when the answers were places on the map).
  const explain = async (r, q, picked, base = q) => {
    const right = picked === q.answer, t = T(); r.held = true; unguide(r);
    if (t?.reveal) {
      r.banner = false; H.question(null);
      await guard(r, t.reveal({ question: base, shown: q, right, picked: q === base ? picked : right ? base.answer : picked < 0 ? -1 : (base.answer + 1) % base.options.length, coins: 6 + 4 * (base.level || 1) }));
    } else {
      hideQ(r); try { t?.record?.(base, right); } catch (e) { /* the study record is trivia's to keep */ }
      let done = false, time = 0; const read = Math.min(14, 2.6 + String(q.why || '').split(/\s+/).length / 3) * (right ? .65 : 1);
      H.why({ right, question: q, picked }, { head: any(right ? TEXT.right : TEXT.wrong), next: TEXT.next, study: TEXT.study, onDone: () => { done = true; } });
      try { await until(r, dt => { time += dt; H.whyLeft(1 - time / read); return done || time >= read; }); } finally { H.whyOff(); }
    }
    r.held = false; return { right, picked, question: q };
  };
  // An arch question, run by trivia.js. The arches may stand a little way from `at`, where the street is straight and clear.
  const arch = async (r, q, at, seconds) => {
    r.q = q; r.live = true; r.asking = q.id; r.readT = 6;
    const wait = guard(r, T().gates({ question: q, at, seconds, title: titleOf(r) })), spot = T().arches?.spot;
    guide(r, spot?.x ?? at.x, spot?.z ?? at.z); if (r.m.sweets) { lay(r, spot || at); tally(r); }
    const from = r.used, res = await wait;
    r.live = false; r.held = false; r.asking = null; unguide(r);
    if (r.m.draw && res?.right && r.used - from <= r.m.draw) back(r, 4, 'Quick draw!');
    return { right: !!res?.right, picked: res?.picked ?? -1, question: q };
  };

  const crateName = r => r.m.cargo || 'Crates', tally = r => H.meter([r.m.type === 'carry' && `${crateName(r)}: ${r.crates}`, r.m.sweets && `${r.m.sweets}: ${r.got}`].filter(Boolean).join(' \u00b7 '), 1), loaded = r => { r.crates++; fx.crates(r.crates); say(TEXT.crateWon, 1200); tally(r); };
  // a stretch of street by a place with room for a row of signs, facing the way the car will come from
  const nearest = slug => { const f = front(net.named[slug]); let c = cands[0], low = 1e9; for (const o of cands) { if (o.road.len < 100 || o.s < 46 || o.s > o.road.len - 46) continue; const d = far(o, f) + (far(o, car) < 60 ? 90 : 0); if (d < low) { low = d; c = o; } }
    const way = (c.x - car.x) * c.tx + (c.z - car.z) * c.tz >= 0 ? 1 : -1; return { x: c.x, z: c.z, heading: Math.atan2(c.tx * way, c.tz * way), c }; };
  // the card itself, with the clock held right
  const card = async (r, q) => { r.live = true; r.asking = q.id; const res = await guard(r, T().card({ question: q, title: titleOf(r), seconds: 30 })); r.live = false; r.held = false; r.asking = null; return { right: !!res?.right, picked: res?.picked ?? -1, question: q }; };
  const story = storyModes({ ctx, fx, H, car, net, play, say, until, guide, unguide, route, need, arch, card, far, mouth, placeName, fail });

  const MODES = {
    careful: story.careful, race: story.race, shadow: story.shadow,

    async gates(r, round) {
      const q = need(r, { level: round.level, short: true }, round.own), at = round.at ? story.near(round.at) : ahead(reading(110, 11), r.m.drone ? 110 : 60);
      H.step(round.at ? STORY_TEXT.drive(story.name(round.at)) : TEXT.pickGate); if (round.sky && round.sky !== r.sky && ctx.sky?.hold) { r.sky = round.sky; ctx.sky.hold(.3, round.sky); } if (round.say) say(round.say, 3600);
      const res = await arch(r, q, at, Math.round(22 + far(at, car) / 7)); if (round.crate && res.right) loaded(r); return res;
    },

    async rings(r, round) {
      const here = lots(); let q = null, where = null, place = false;
      if (r.m.place && here.length > 1) { // a real place race: each ring is in the driveway of a place in town
        const lot = here[(r.i + r.seed) % here.length], name = placeName(lot.slug), raw = ask({ level: round.level, about: lot.slug, kind: ['where', 'place'] });
        if (raw && (raw.kind === 'where' || raw.kind === 'place') && raw.options[raw.answer] === name) {
          const others = here.filter(l => l !== lot).sort((a, b) => (raw.options.includes(placeName(b.slug)) - raw.options.includes(placeName(a.slug))) || far(a, lot) - far(b, lot)).slice(0, 3);
          const picks = [lot, ...others].sort((a, b) => a.x - b.x || a.z - b.z); // west to east, so the list reads like the street
          r.base = raw; q = { ...raw, options: picks.map(l => NAMES[l.slug] || placeName(l.slug)), answer: picks.indexOf(lot) }; where = picks.map(mouth); place = true;
        } else if (raw) { // nothing asks "where" about this place: drive there and answer a question about it at the curb
          const f = front(lot), side = Math.atan2(f.x - car.x, f.z - car.z); r.q = raw; pace(r, f); H.step(TEXT.toPlace(name));
          return arch(r, raw, { x: f.x, z: f.z, heading: f.road ? (() => { const p = net.at(f.road, f.s), way = Math.sin(side) * p.tx + Math.cos(side) * p.tz >= 0 ? 1 : -1; return Math.atan2(p.tx * way, p.tz * way); })() : side }, Math.round(25 + far(f, car) / 7));
        }
      }
      if (!q) { q = r.base = need(r, { level: round.level, short: true }); where = spread(q.options.length, 60, 150); }
      r.q = q; const size = place ? 3.4 : RING_R;
      const rings = where.map((p, i) => fx.zone(fx.add(fx.beacon(p.x, p.z, size, COLORS[i], q.options[i], i)), size + 2));   // traffic keeps out of the rings
      where.forEach((p, i) => play.pins.set('mission-opt-' + i, { x: p.x, z: p.z, color: COLORS[i], shape: 'ring', edge: true }));
      if (r.m.place) pace(r, where[q.answer]);
      showQ(r, q, place ? 'Each ring is in the driveway of one of these places. Pull into the right one.' : 'Each answer is a glowing ring on a different street. Drive into the right one.'); H.step(place ? 'Pull into the right driveway' : TEXT.pickRing); r.live = true;
      let picked = -1, armed = false; // a ring only counts once the car has been clear of all of them
      await until(r, () => { let inside = -1; for (let i = 0; i < rings.length; i++) if (Math.hypot(car.x - rings[i].x, car.z - rings[i].z) < size) inside = i; if (inside < 0) armed = true; else if (armed) picked = inside; return picked >= 0; });
      r.live = false; rings.forEach(fx.remove);
      return explain(r, q, picked, r.base);
    },

    async smash(r, round) {
      const q = need(r, { level: round.level, short: true }), at = round.at ? nearest(round.at) : ahead(reading(75, 8), 48), c = at.c, way = Math.cos(at.heading) * c.tz + Math.sin(at.heading) * c.tx >= 0 ? 1 : -1, n = q.options.length;
      const wide = Math.min(c.hw + 1.5, 9), lanes = (n > 3 ? [-.75, -.25, .25, .75] : n > 2 ? [-.56, 0, .56] : [-.4, .4]).sort(() => rnd() - .5), signs = [];
      for (let i = 0; i < n; i++) { // each sign has its own strip of the street, one every 13 meters, so none hides another
        const p = net.at(c.road, Math.max(6, Math.min(c.road.len - 6, c.s + way * i * 13))), off = lanes[i] * wide;
        signs.push(fx.zone(fx.sign(p.x + p.nx * off, p.z + p.nz * off, at.heading + Math.PI, q.options[i], i), 7));   // and away from the signs
      }
      guide(r, at.x, at.z); showQ(r, q, r.m.lies ? 'One sign ahead tells the truth. Flatten all the others.' : 'Each answer is a sign on the street ahead. Knock down the right one.'); H.step(r.m.lies ? STORY_TEXT.lies(n - 1) : TEXT.pickSign); r.live = true;
      let picked = -1, down = 0, top = car.mph;
      if (r.m.lies) { // every lying sign has to go, and the true one has to stay
        await until(r, () => { for (const s of signs) if (s.hit && !s.falling) { if (s.i === q.answer) return true; fx.fell(s); down++; H.step(STORY_TEXT.lies(n - 1 - down)); } return down >= n - 1; });
        r.live = false; for (const s of signs) if (!s.falling) s.hit ? fx.fell(s) : fx.sink(s); return explain(r, q, down >= n - 1 ? q.answer : -1);
      }
      await until(r, () => { for (const s of signs) if (s.hit && picked < 0) picked = s.i; if (picked < 0) top = Math.max(car.mph, top - .5); return picked >= 0; });
      if (r.m.homer && picked === q.answer && top >= r.m.homer) back(r, 4, 'Home run!');
      r.live = false; for (const s of signs) s.i === picked ? fx.fell(s) : fx.sink(s);
      return explain(r, q, picked);
    },

    async follow(r, round) {
      const q = need(r, { level: round.level, short: true }), n = q.options.length, speed = r.m.vanSpeed || 12, line = lineUp(n, r.i === 0);
      for (const a of line.at) ctx.traffic?.clearAt?.(a.x, a.z, 9); ctx.traffic?.clearAt?.(car.x, car.z, 9);
      const vans = q.options.map((o, i) => fx.zone(fx.van(line.at[i].x, line.at[i].z, line.at[i].heading, o, i), 6));   // nobody drives into the line of parked vans
      const names = vans.map((v, i) => `${TEXT.tailing} ${LETTERS[i]}`);
      showQ(r, q, 'Each answer is on the roof of a van. Follow the right van.'); H.step(TEXT.pickVan); H.meter(TEXT.pickVan, 0); r.live = true;
      let picked = -1, wait = 2.2, who = -1, tail = 0, lost = 0;
      await until(r, dt => {
        if (wait > 0 && (wait -= dt) <= 0) vans.forEach((v, i) => { fx.unzone(v); fx.drive(v, line.routes[i], speed, i * .7); }); // the front van leaves first
        let a = -1, d1 = 1e9, d2 = 1e9, parked = wait <= 0;
        for (let i = 0; i < n; i++) { const v = vans[i], d = Math.hypot(car.x - v.x, car.z - v.z); if (d < d1) { d2 = d1; d1 = d; a = i; } else if (d < d2) d2 = d; if (!v.parked) parked = false; }
        const close = wait <= 0 && d1 < 22 && d2 - d1 > 8 && (vans[a].s > 40 || vans[a].parked); // only counts once the vans have gone their own ways
        if (close) { if (a !== who) { who = a; tail = 0; } tail += dt; H.meter(names[a], tail / TAIL, COLORS[a]); } else { tail = Math.max(0, tail - dt * .6); H.meter(who >= 0 && tail > 0 ? names[who] : TEXT.pickVan, tail / TAIL); }
        if (tail >= TAIL) { picked = who; return true; }
        if (parked && (lost += dt) > 14) return true;
        return false;
      });
      r.live = false; H.meter(null); if (picked < 0) say(TEXT.lost, 2200);
      vans.forEach(v => fx.remove(v));
      return explain(r, q, picked);
    },

    async card(r, round) {
      const s = round.at ? story.stopAt(round.at) : round.crate ? r.spot : ahead(60); if (round.clue) await story.clueHunt(r, round, s);
      const ring = fx.add(fx.beacon(s.x, s.z, SPOT_R, '#fff', round.at ? story.sign(round.at) : round.crate ? 'Pick up' : 'Final question', -1));
      guide(r, s.x, s.z, '#fff'); H.step(round.at ? round.clue ? STORY_TEXT.park : STORY_TEXT.drive(story.name(round.at)) : TEXT.toPickup); r.live = !round.crate;
      await until(r, () => Math.hypot(car.x - s.x, car.z - s.z) < SPOT_R + 1 && Math.abs(car.speed) < 1.6);
      fx.remove(ring); unguide(r); if (round.say) say(round.say, 3600);
      const res = await card(r, need(r, { level: round.level }, round.own));
      if (round.crate && res.right) loaded(r);
      return res;
    },

    async haul(r, round) {
      if (r.crates + 1 < r.m.need) throw { fail: 'short' };
      const to = round.to ? story.stopAt(round.to) : about(round.far ? 430 : 270), drop = fx.add(fx.beacon(to.x, to.z, SPOT_R + 1, '#fff', 'Drop off', -1)), whole = far(to, car);
      const go = () => { guide(r, to.x, to.z, '#fff'); H.step(round.to ? STORY_TEXT.careful(story.name(round.to)) : TEXT.toDrop); };
      const cool = r.m.cool; let warm = cool || 0; if (cool) r.tick = dt => { if (!r.live || r.held || !r.crates) return; warm -= dt; if (warm <= 0) { warm = cool; r.crates--; fx.crates(r.crates); say(STORY_TEXT.cold, 1600); } H.meter(`${crateName(r)}: ${r.crates}`, warm / cool, warm > 10 ? '#ffb35c' : '#7cc7ff'); };
      go(); r.live = true; r.hauling = true; r.was = car.speed; H.meter(`${crateName(r)}: ${r.crates}`, 1);
      await until(r, () => far(to, car) < Math.max(110, whole * .55));
      // one arch on the way: a right answer wins a crate back
      const q = need(r, { level: round.level, short: true }), path = play.route || route(car.x, car.z, to.x, to.z, car.heading); let d = 0, k = 1;
      while (k < path.length - 1 && d < 58) { d += Math.hypot(path[k][0] - path[k - 1][0], path[k][1] - path[k - 1][1]); k++; }
      const at = { x: path[k][0], z: path[k][1], heading: Math.atan2(path[k][0] - path[k - 1][0], path[k][1] - path[k - 1][1]) };
      H.step(TEXT.pickGate);
      const res = await arch(r, q, at, 30); if (res.right) warm = cool || 0;
      if (res.right && r.crates < r.top) { r.crates++; fx.crates(r.crates); say(TEXT.crateBack, 1400); } else if (!res.right && r.m.fragile && r.crates) { r.crates--; fx.spill(); say(TEXT.crateLost, 1400); }
      H.meter(`${crateName(r)}: ${r.crates}`, 1); go(); r.live = true;
      await until(r, () => far(to, car) < SPOT_R + 1.5);
      r.live = false; r.hauling = false; r.tick = null; fx.remove(drop); unguide(r); H.meter(null); r.delivered = r.crates; fx.crates(0);
      if (r.delivered < r.m.need) throw { fail: 'dropped' };
      return res;
    },
  };

  const script = async r => {
    const m = r.m;
    for (; r.i < m.rounds.length; r.i++) {
      const round = m.rounds[r.i]; pips(r);
      const res = await MODES[round.mode === 'follow' && !graph() ? 'rings' : round.mode](r, round);
      if (r.dead) throw r.dead;
      if (res.right && res.question.id === 'own:' + m.id) save[m.id].own = 1;
      r.marks[r.i] = res.right ? 1 : 2; res.right ? r.right++ : r.wrong++; pips(r);
      if (!res.right) { const q = res.question; r.missed.push({ q: q.q, picked: res.picked >= 0 ? q.options[res.picked] : '', answer: q.options[q.answer], why: q.why, link: q.link }); }
      play.emit('mission-step', { id: m.id, text: `${r.i + 1} of ${m.rounds.length}`, right: res.right });
      if (r.drone) { if (res.right) { r.drone.stun = m.hide || 4; r.cells--; say(r.cells ? m.hide ? STORY_TEXT.hidden : TEXT.drained : TEXT.away, 1600); if (m.hide) r.drone.put(car.x - Math.sin(car.heading) * 130, car.z - Math.cos(car.heading) * 130, car.heading); } else { r.boost += .12; say(m.hide ? STORY_TEXT.seen : TEXT.charged, 1600); } }
      if (m.jury) say(STORY_TEXT.jury(r.right * m.jury, m.need * m.jury), 2200);
      const left = m.rounds.length - r.i - 1;
      if (m.lives && r.wrong >= m.lives) throw { fail: 'strikes' };
      if (r.drone && r.right >= m.need) { if (!m.rounds[m.rounds.length - 1].at || !left) break; fx.remove(r.drone); r.drone = null; r.i = m.rounds.length - 2; H.meter(null); await pause(r, .6); continue; }   // away clean: straight on to the last stop, if there is one
      if (m.type !== 'carry' && r.right + left < m.need) throw { fail: 'short' };
      // checkpoint: a later failure picks up from here
      r.cp = { i: r.i + 1, marks: r.marks.slice(), missed: r.missed.slice(), right: r.right, wrong: r.wrong, crates: r.crates, cells: r.cells, boost: r.boost, got: r.got, clock: Math.max(r.clock, m.ep ? m.time * left / m.rounds.length : 22 + left * 14), x: car.x, z: car.z, heading: car.heading };
      if (left && !round.crate) await pause(r, m.drone ? 1.2 : .6);
    }
  };

  const clean = r => { if (r) hideQ(r); fx.clear(); H.hide(); play.route = null; play.pins.delete('mission-target'); for (let i = 0; i < 4; i++) play.pins.delete('mission-opt-' + i); if (r?.sky) { r.sky = null; ctx.sky?.release?.(); } };
  const put = (x, z, heading) => { const c = ctx.car; if (c.placeAt) c.placeAt(x, z, heading); else if (c.physics?.place) { c.physics.place(x, z, heading); c.physics.events.push({ type: 'reset', x, z }); } else c.reset?.(true); car.x = x; car.z = z; car.heading = heading; car.speed = car.mph = 0; }; // car.state is set at once, because the script reads it before the next frame

  // While a mission runs the streets are thinner and the patrol cars stay home, so a loss is the player's own. settle() puts both back.
  const calm = r => { const tr = ctx.traffic, cops = ctx.cops; r.hush = .9;
    try { if (tr?.setDensity && r.density == null) { r.density = tr.density ?? 1; tr.setDensity(r.density * .4); } } catch (e) { r.density = null; }
    try { if (cops && 'enabled' in cops && r.cops == null) { r.cops = !!cops.enabled; if (r.cops) cops.enabled = false; } } catch (e) { r.cops = null; } };
  const settle = r => { try { if (r.density != null) ctx.traffic?.setDensity?.(r.density); if (r.cops) ctx.cops.enabled = true; } catch (e) { /* they look after themselves */ } r.density = r.cops = null; };
  const begin = (m, cp) => {
    if (!ready(m)) return false;
    clean(null); H.endOff(); H.brief(null); shown = null;
    const n = m.rounds.length, spot = spotOf(m.id), old = lastEnd?.m === m ? lastEnd : null;
    const r = run = { m, spot, i: 0, marks: new Array(n).fill(0), missed: [], right: 0, wrong: 0, clock: m.time, used: cp && old ? old.used : 0, live: false, held: false, asking: null, waits: [], dead: null, q: null,
      banner: false, crates: 0, top: m.rounds.filter(o => o.crate).length, delivered: 0, hauling: false, was: 0, spillT: 9, knock: false, cells: m.drone?.cells || 0, boost: 0, danger: 0, bump: false, wasV: 0, grace: 6, readT: 0, mercy: 0, hush: 0, density: null, cops: null, label: '', cellsShown: -1, wrongShown: -1, drone: null, target: null, routeT: 0, slow: 0, cp: null, par: 0, sweets: [], got: 0, sky: null, seed: Math.floor(rnd() * 97), again: !!cp, asked: new Set(m.skip || []), tick: null };
    if (cp) { Object.assign(r, { i: cp.i, right: cp.right, wrong: cp.wrong, crates: m.type === 'carry' && !m.rounds[cp.i]?.crate ? Math.max(cp.crates, Math.min(m.need, r.top)) : cp.crates, got: cp.got || 0, cells: cp.cells, boost: cp.boost, clock: cp.clock, cp }); r.marks = cp.marks.slice(); r.missed = cp.missed.slice(); put(cp.x, cp.z, cp.heading); fx.crates(r.crates); }
    const tries = save[m.id] ||= { medal: 0, best: 0, right: 0, total: n, tries: 0, wins: 0, paid: 0 }; tries.tries++; play.keep();
    play.busy = m.id; calm(r); ctx.cops?.clear?.(); try { T().cancel?.(); } catch (e) { /* nothing was up */ } dress();   // a free-roam pop quiz makes way for the mission
    H.show(m.title); H.clock(r.clock, true); H.step(m.steps[0]); pips(r);
    if (m.drone) { const bx = car.x - Math.sin(car.heading) * 55, bz = car.z - Math.cos(car.heading) * 55; r.drone = fx.drone(bx, bz, REACH); }
    if (m.lives) H.meter(`Strikes left: ${m.lives - r.wrong}`, 1 - r.wrong / m.lives, '#ffd60a');
    play.emit('mission-start', { id: m.id });
    script(r).then(() => finish(r, true), e => { if (run !== r) return; if (e && e.fail) finish(r, false, e.fail); else if (e !== QUIT) { console.error('mission stopped', e); finish(r, false, 'noQuestions'); } });
    return true;
  };

  // while the results are up the car rolls to a stop and waits, so it does not drive on behind the page
  let sheet = 0, parked = false; const letGo = () => { sheet = 0; if (parked) { parked = false; ctx.car.freeze?.(false); } };
  const park = dt => { if (!H.open) return letGo(); if (parked) return; sheet -= dt; const b = ctx.car.physics?.s, k = Math.exp(-3.4 * dt); if (b) { b.vx *= k; b.vz *= k; } if (sheet <= 0) { parked = true; ctx.car.freeze?.(true); } };
  const limits = m => ({ gold: m.gold || Math.round(m.time * .6), silver: m.silver || Math.round(m.time * .82) });
  const mmss = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const finish = (r, won, why) => {
    if (run !== r) return; if (!r.dead) r.dead = QUIT;
    for (const w of r.waits.splice(0)) w.rej(QUIT);
    try { if (!won) T()?.cancel?.(); } catch (e) { /* nothing to cancel */ }
    run = null; play.busy = null; settle(r); clean(r); lastEnd = r;
    const m = r.m, total = r.marks.length, asked = r.right + r.wrong, lim = m.place && r.par ? { gold: Math.round(r.par), silver: Math.round(r.par * 1.35) } : limits(m)   /* house calls go somewhere new every time, so their medals go by the distance */, mine = save[m.id];
    const medal = !won ? 0 : r.wrong === 0 && r.used <= lim.gold && !r.again ? 3 :   // gold is for one clean run, not one picked up from a checkpoint
       r.wrong <= Math.max(1, Math.floor(total / 4)) && r.used <= lim.silver ? 2 : 1;
    let coins = 0, unlock = '', opened = '';   // trivia.js has already paid for each right answer
    if (won) {
      const before = CHAPTERS.map(c => !MISSIONS.some(o => o.chapter === c.id && !lockOf(o))), due = Math.round(m.reward * [0, .5, .75, 1][medal]);
      coins += Math.max(0, due - (mine.paid || 0)); mine.paid = Math.max(mine.paid || 0, due);
      if (!mine.wins && m.unlock) { unlock = m.unlock; mine.unlock = m.unlock; }
      mine.wins++; mine.medal = Math.max(mine.medal, medal); mine.best = mine.best ? Math.min(mine.best, Math.round(r.used * 10) / 10) : Math.round(r.used * 10) / 10; mine.right = Math.max(mine.right, r.right); mine.total = total;
      CHAPTERS.forEach((c, k) => { if (before[k] && MISSIONS.some(o => o.chapter === c.id && !lockOf(o))) opened = `${c.name} is open!`; });
    }
    sheet = 1.1; play.keep(); if (coins) play.earn(coins, 'mission'); dress();
    play.emit('mission-end', { id: m.id, won, time: Math.round(r.used * 10) / 10, medal, reward: coins, unlock, right: r.right, total, why: why || '' });
    const again = () => { H.endOff(); letGo(); start(m.id); }, leave = () => { H.endOff(); letGo(); };
    const canResume = !won && r.cp && r.cp.i < m.rounds.length && (why === 'timeUp' || why === 'caught' || why === 'dropped' || why in STORY_TEXT), resume = () => { H.endOff(); letGo(); begin(m, r.cp); };
    const notes = [];
    if (won) { if (opened) notes.push(opened); if (medal < 3) notes.push(`${TEXT.goldHint} Gold: under ${mmss(lim.gold)}. Silver: under ${mmss(lim.silver)} with at most ${Math.max(1, Math.floor(total / 4))} wrong.`); }
    else if (canResume) notes.push(`${TEXT.checkpoint}: question ${r.cp.i + 1} of ${total}.`);
    H.end({ from: storyOf(m, won), head: won ? any(TEXT.win) : TEXT[why] || STORY_TEXT[why] || TEXT.short, sub: won ? m.title : `${m.title}: ${TYPES[m.type]}`, medal, medalName: TEXT.medal[medal],
      stats: [['Right', `${r.right} / ${won && !m.drone ? total : asked}`], ['Time', mmss(r.used)], ...(m.type === 'carry' && won ? [[crateName(r), String(r.delivered)]] : []), ['Coins', '+' + coins]], notes,
      title: unlock, titles: MISSIONS.filter(o => save[o.id]?.unlock && save[o.id].unlock !== unlock).map(o => save[o.id].unlock),
      missed: r.missed, missedHead: TEXT.missed, perfect: won && !r.missed.length ? TEXT.perfect : '', study: TEXT.study,
      buttons: won ? [[TEXT.leave, leave], ['Play again', again]] : canResume ? [[TEXT.retry, resume], [TEXT.over, again], [TEXT.leave, leave]] : [[TEXT.retry, again], [TEXT.leave, leave]] });
  };
  // where a story mission comes from: the episode, its picture, and what really happened, kept for after a win
  const storyOf = (m, won) => { if (!m.ep || !won) return null; const [s, e] = m.ep.split('x'), ep = typeof EPISODES === 'object' && EPISODES.find(x => x[0] === +s && x[1] === +e); return { src: `https://static.tvmaze.com/uploads/images/medium_landscape/${Math.floor(m.still / 2500)}/${m.still}.jpg`, head: ep ? STORY_TEXT.from(ep[2], s, e) : '', text: m.truth, link: '../#ep/' + m.ep, alt: ep ? `Scene from "${ep[2]}"` : '' }; };
  const quit = () => {
    const r = run; letGo(); if (!r) { H.endOff(); return false; }
    stop(r, QUIT); try { T()?.cancel?.(); } catch (e) { /* nothing to cancel */ }
    run = null; play.busy = null; settle(r); clean(r); dress(); lastEnd = null;
    play.emit('mission-end', { id: r.m.id, won: false, time: Math.round(r.used * 10) / 10, medal: 0, reward: 0, quit: true });
    say('Mission stopped', 1600); return true;
  };
  const ready = m => { // can a mission start right now? Says why not.
    const t = T(), why = run ? ' ' : !t?.question || !t?.gates || !t?.card ? 'Missions need the trivia questions. Try again in a moment.' : play.busy ? 'Finish what you are doing first' : lockOf(m);
    if (why.trim()) say(why, 3000); return !why;
  };
  const start = id => { const s = spotOf(id); if (!s || !ready(s.m)) return false; H.endOff(); put(s.x, s.z, s.heading); return begin(s.m, null); };

  // the clock holds while trivia.js shows its explanation
  play.on('answer', e => { if (run && run.asking && (!e || e.id === undefined || e.id === run.asking)) run.held = true; });   // and stays held until the promise resolves
  play.on('crash', e => { const r = run; if (!r) return; const p = e?.power ?? 9; if ((r.hauling && p > (r.m.fragile ? 7 : 9)) || (r.tick && !r.hauling && p > 4)) r.knock = true; if (r.drone && p > 3) r.bump = true; });   // a light tap costs nothing

  const roam = () => { // free roam: driving into a glowing spot offers its mission
    let at = null; if (!play.busy && !H.open && !ctx.trivia?.cardOpen) for (const s of spots) if (Math.hypot(car.x - s.x, car.z - s.z) < SPOT_R + .6 && (s === shown || car.speed < 12)) at = s;   // not to somebody racing past: the card would cover the road
    if (at === shown) return; shown = at;
    if (!at) { H.brief(null); return; }
    const m = at.m, locked = lockOf(m), mine = save[m.id], ch = CHAPTERS[m.chapter - 1];
    H.brief(m, { tag: `Chapter ${ch.id}: ${ch.name} · ${TYPES[m.type]}`, locked, start: TEXT.start, best: mine?.medal ? `Best: ${TEXT.medal[mine.medal]}, ${mmss(mine.best)}` : '', onStart: () => begin(m, null) });
  };

  const update = (dt) => {
    fx.update(dt, car);
    const pads = navigator.getGamepads ? navigator.getGamepads() : null; let down = false;
    if (pads) for (let i = 0; i < pads.length; i++) { const p = pads[i]; if (p && p.connected && p.buttons[0] && p.buttons[0].pressed) down = true; }
    if (down && !padWas && Math.abs(car.speed) < 8) H.press(); padWas = down;
    lights(); const r = run; if (!r) { if (sheet > 0 || parked) park(dt); roam(); return; }
    const m = r.m, ticking = r.live && !r.held;
    if (r.hush > 0) { r.hush -= dt; ctx.look.hud.message(''); }   // no free-roam notice over the first arches
    if (ticking) {
      let rate = 1;
      if (m.minMph || m.maxMph) { const hush = m.maxMph; r.slow = (hush ? car.mph > hush : car.mph < m.minMph) ? r.slow + dt : 0; if (r.slow > (hush ? 1.5 : 3)) rate = 2; H.meter(rate > 1 ? hush ? STORY_TEXT.loud : TEXT.slow : (r.label ||= hush ? `Quiet: stay under ${hush} MPH` : `Keep it over ${m.minMph} MPH`), rate > 1 ? 1 : Math.min(1, car.mph / (hush || m.minMph)), rate > 1 ? '#ff8a7a' : '#ffd60a'); }
      r.clock -= dt * rate; r.used += dt * rate;
      if (r.clock <= 0) { r.clock = 0; H.clock(0, false); fail(r, 'timeUp'); return; }
    }
    H.clock(r.clock, !ticking);
    if (r.drone && !r.held && !T()?.cardOpen && (r.grace -= dt) < 0) { // the drone flies straight at the car; a right answer knocks it back and stuns it. It waits while a card is up, because the car cannot move then
      const d = r.drone, dx = car.x - d.x, dz = car.z - d.z, gap = Math.hypot(dx, dz) || 1, v0 = Math.abs(car.speed);
      r.mercy -= dt; if (r.readT > 0) r.readT -= dt;
      if ((r.bump || r.wasV - v0 > 4) && r.mercy <= 0 && d.stun <= 0) { r.mercy = 8; d.stun = 2.5; r.danger = Math.min(r.danger, .3); }   // a crash is bad luck: the drone backs off once in a while
      r.bump = false; r.wasV = v0;
      if (d.stun > 0) { d.stun -= dt; d.put(d.x - dx / gap * 9 * dt, d.z - dz / gap * 9 * dt, Math.atan2(dx, dz)); }
      else { const v = Math.min(gap, (m.drone.speed * (1 + r.boost) * (r.readT > 0 ? .55 : 1) + Math.max(0, gap - 80) * .25) * dt); d.put(d.x + dx / gap * v, d.z + dz / gap * v, Math.atan2(dx, dz)); }   // it eases off while a new question is being read
      r.danger = Math.max(0, Math.min(1, r.danger + (gap < REACH && d.stun <= 0 ? dt / 3.5 : -dt * .5)));
      if (r.cells !== r.cellsShown) { r.cellsShown = r.cells; r.label = m.hide ? `New identities to go: ${r.cells}` : `Battery cells left: ${r.cells}`; } H.meter(r.label, r.danger, '#ff8a7a'); H.step(r.danger > 0 ? 'The drone is right on top of you!' : TEXT.pickGate);
      if (r.danger >= 1) { fail(r, 'caught'); return; }
    }
    if (r.hauling) { // a hard knock loses the top crate
      const drop = r.was - Math.abs(car.speed); r.was = Math.abs(car.speed); r.spillT += dt;
      const hard = (drop > (m.fragile ? 4 : 5.5) && drop / Math.max(dt, .016) > 60) || r.knock; r.knock = false;
      if (hard && r.spillT > 3) { r.spillT = 0; if (r.crates) { r.crates--; fx.spill(); say(TEXT.crateLost, 1400); H.meter(`${crateName(r)}: ${r.crates}`, 1); } }
    }
    if (m.lives && !r.drone && r.wrong !== r.wrongShown) { r.wrongShown = r.wrong; H.meter(`Strikes left: ${m.lives - r.wrong}`, 1 - r.wrong / m.lives, '#ffd60a'); }
    if (r.target && (r.routeT -= dt) <= 0) { r.routeT = 1.5; play.route = route(car.x, car.z, r.target.x, r.target.z, car.heading); }
    for (let k = r.sweets.length - 1; k >= 0; k--) { const s = r.sweets[k]; if (Math.hypot(car.x - s.x, car.z - s.z) > 2.8) continue; fx.remove(s); r.sweets.splice(k, 1); r.got++; r.used = Math.max(0, r.used - 1); r.clock++; tally(r); }
    if (r.tick) { r.tick(dt); if (r.dead) return; }
    for (let k = r.waits.length - 1; k >= 0; k--) { const w = r.waits[k]; if (!w) break; if (w.fn && w.fn(dt)) { r.waits.splice(k, 1); w.res(); } }
  };

  dress();
  const view = s => { const m = s.m, mine = save[m.id], ch = CHAPTERS[m.chapter - 1]; return { id: m.id, n: s.n + 1, title: m.title, chapter: m.chapter, chapterName: ch.name, type: m.type, typeName: TYPES[m.type], brief: m.brief, steps: m.steps, questions: m.rounds.length, need: m.need, time: m.time, reward: m.reward, x: s.x, z: s.z, locked: !!lockOf(m), lockedWhy: lockOf(m), next: s === aim, medal: mine?.medal || 0, best: mine?.best || 0, tries: mine?.tries || 0 }; };
  return { nextUp, get list() { return spots.map(view); }, get active() { return run ? run.m.id : null; }, start, quit, update, chapters: CHAPTERS, spots, fx, get run() { return run; } };
};
