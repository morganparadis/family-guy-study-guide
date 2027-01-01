// Trivia: the heart of the game. Only the hand-written questions in data/facts.js and data/hard.js are asked
// (trivia-bank.js reads them; nothing is generated). They are answered by driving
// through an arch (trivia-gates.js) or on a card when the car is stopped (trivia-card.js), and every answer,
// right or wrong, shows the correct one and why until it has been read. Nobody else writes questions.
//
// buildTrivia(ctx) returns:
//   question({ level, about, kind, avoid, short })  -> { id, q, options, answer, why, link, level, kind, topic, short, ep, place }
//       about: a character slug, a season number, an episode (3x12), or a place slug. stay: true returns null rather than leave the subject. short: true asks for one that fits on the arches.
//   gates({ question, at, seconds, title, optional, coins, note })  -> Promise of { right, picked, time, coins, streak }
//       note(result) gives the line under the answer in place of the coins and the streak. Resolves once the answer has been read. `at` is { x, z }; without it the arches rise on the street ahead.
//       picked is -1 for no answer (missed every arch, drove off, or ran out of time). The 'answer' event fires at the moment of the answer.
//   card({ question, title, seconds })  -> the same result, on a card (keys 1 to 4, gamepad, touch). The car is held still.
//   reveal({ question, right, picked, shown })  -> Promise: records an answer given some other way and shows the answer and why.
//   record(question, right)   the same without showing anything.     cancel()   drops whatever is up (a mission was quit).
//   daily(date, n)            the same n questions for everybody on that date.
//   streak, multiplier, level, stats, missed, mostMissed(), cardOpen, asking, reading, zones, bank.
// Options (ctx.play.save.options): gates = 'often' | 'normal' | 'rare' | 'off' (arches offered in free roam), cards = true (always ask on cards).
import { seenKey, bankSteps, makeSession, dailySet, LEVELS } from './trivia-bank.js';
import { makeUi, readTime } from './trivia-card.js';
import { makeGates } from './trivia-gates.js';
import { makePoints } from './points.js';

const EVERY = { often: 20, normal: 45, rare: 90, off: 0 };
const YES = ['Right!', 'Nailed it!', 'Correct!', 'Yes!', 'You know your stuff!'], NO = ['Not quite.', 'So close.', 'Nope.', 'Not this time.'];
const one = a => a[Math.floor(Math.random() * a.length)];

export const buildTrivia = ctx => {
  const play = ctx.play, save = play.save, hud = ctx.look?.hud, car = () => ctx.car;
  save.options ||= {}; save.stats ||= {};
  const rec = save.stats.trivia ||= {}; rec.level ||= 2; rec.right ||= 0; rec.wrong ||= 0; rec.best ||= 0; rec.topics ||= {}; rec.missed ||= {};
  const points = ctx.points = makePoints(ctx); // right answers also pay on the site's leaderboard
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const calm = () => save.options.calm === true || save.options.calm === 'on' || (save.options.calm !== false && save.options.calm !== 'off' && media.matches);
  const ui = makeUi(ctx, { calm }), arches = makeGates(ctx, { calm });

  // ---- the questions ----
  let bank = null, session = null;
  // the data files are plain scripts, so their constants are global names, not properties of window
  const data = () => ({ EPISODES: typeof EPISODES === 'undefined' ? [] : EPISODES, REFERENCES_RAW: typeof REFERENCES_RAW === 'undefined' ? '' : REFERENCES_RAW, FACTS_RAW: typeof FACTS_RAW === 'undefined' ? '' : FACTS_RAW, HARD_RAW: typeof HARD_RAW === 'undefined' ? '' : HARD_RAW, MORE_RAW: [typeof QUIZ_EPISODES_RAW === 'undefined' ? '' : QUIZ_EPISODES_RAW, typeof QUIZ_CUTAWAYS_RAW === 'undefined' ? '' : QUIZ_CUTAWAYS_RAW, typeof QUIZ_PEOPLE_RAW === 'undefined' ? '' : QUIZ_PEOPLE_RAW, typeof QUIZ_LORE_RAW === 'undefined' ? '' : QUIZ_LORE_RAW].join('\n'),
    CAST: typeof CAST === 'undefined' ? [] : CAST, GAGS_RAW: typeof GAGS_RAW === 'undefined' ? '' : GAGS_RAW, SUMMARIES_RAW: typeof SUMMARIES_RAW === 'undefined' ? '' : SUMMARIES_RAW, CHARACTERS_RAW: typeof CHARACTERS_RAW === 'undefined' ? '' : CHARACTERS_RAW,
    NOTES_RAW: typeof NOTES_RAW === 'undefined' ? '' : NOTES_RAW, LORE_RAW: typeof LORE_RAW === 'undefined' ? '' : LORE_RAW, CUTAWAYS_RAW: typeof CUTAWAYS_RAW === 'undefined' ? '' : CUTAWAYS_RAW, PLACES: typeof PLACES === 'undefined' ? [] : PLACES });
  let steps = null; const work = ms => { steps ||= bankSteps(data()); for (const t = performance.now(); performance.now() - t < ms;) { const r = steps.next(); if (r.done) return r.value; } }; // the bank, once it is done
  const open = (made = null) => { if (!bank) { bank = made || work(Infinity); rec.seen ||= {}; try { const site = JSON.parse(localStorage.getItem('fg-study-v1')) || {}, asked = site.asked || {}, right = site.play?.right || {}, here = save.right || {}; for (const it of bank.items) { const k = seenKey(it.q); if (!rec.seen[it.seen] && (asked[seenKey('f:' + it.q)] || right[k] || here[k])) rec.seen[it.seen] = 1; } } catch { /* nothing asked on the site yet */ } session = makeSession(bank, Math.random, rec.seen ||= {}, () => safely('saving', () => play.keep()), Object.keys(rec.missed).filter(id => !(Date.now() - rec.missed[id].t < 72e6))); } return bank; }; // what has been seen is saved, so the whole set goes round before anything repeats
  const quiet = () => { if (bank) return; try { const early = !!document.getElementById('load'), made = work(early ? 20 : 5); if (made) open(made); else setTimeout(quiet, early ? 0 : 30); } catch (e) { console.warn('trivia bank failed to build', e); } }; // a little at a time: most of it behind the loading screen, and any that is left between frames, so the car never stutters
  setTimeout(quiet, 0); // or all at once, at the first question
  let level = Math.max(2, Math.min(5, Math.round(rec.level))), streak = 0, ups = 0, downs = 0;
  let theme = null; // holiday-event.js sets this: now and then it gives { only: a set of question ids, title } for a question with no subject or level of its own, asked while just driving around
  const question = (o = {}) => { open(); if (!bank.size) return null;
    const t = !o.about && !o.kind && o.level === undefined && play.busy == null && theme?.(), q = t && session.next({ level, avoid: o.avoid, only: t.only, short: !!(o.short || o.fit === 'gate') }); if (q) { q.holiday = t.title; return q; }
    let lv = o.level ?? level; if (lv === 2 && !o.about && !o.kind && (o.short || o.fit === 'gate') && Math.random() < .65) lv = 3; // few of the easiest questions fit on the arches, so most come from the next level up, or two friends keep getting the same ones
    return session.next({ level: lv, about: o.about, kind: o.kind, avoid: o.avoid, stay: o.stay, short: !!(o.short || o.fit === 'gate') }); };

  // ---- the study record ----
  const missed = [], stats = { get right() { return rec.right; }, get wrong() { return rec.wrong; }, get best() { return rec.best; }, topics: rec.topics };
  const multiplierOf = n => 1 + Math.min(4, Math.floor(n / 3)) * .5;
  const hash = s => { let n = 2166136261; for (let i = 0; i < s.length; i++) n = Math.imul(n ^ s.charCodeAt(i), 16777619); return (n >>> 0).toString(36); };
  const slim = q => ({ id: q.id, q: q.q, options: q.options, answer: q.answer, why: q.why, reason: q.reason, notes: q.notes, link: q.link, level: q.level, topic: q.topic });
  // a fault in saving must never lose an answer
  const safely = (what, fn) => { try { return fn(); } catch (e) { console.warn('trivia: ' + what + ' failed', e); } };
  // one answer: the streak, the record, the level, the coins, and the event. picked -1 on an optional question is a pass, not a miss.
  const settle = (q, picked, time, o = {}) => {
    const right = o.right ?? picked === q.answer, skipped = !right && picked < 0 && !!(o.optional || o.pass); let coins = 0, pts = 0;
    if (!skipped) {
      if (right && q.id && seasonGot && !save.right?.[hash(q.q)]) for (const n of bank?.byId.get(q.id)?.seasons || []) seasonGot[n] = (seasonGot[n] || 0) + 1;
      if (right && q.id) (save.right ||= {})[hash(q.q)] = 1; // the site adds these to its count of questions gotten right
      const t = rec.topics[q.topic || 'Other'] ||= { right: 0, wrong: 0 };
      if (right) { streak++; rec.right++; t.right++; rec.best = Math.max(rec.best, streak); downs = 0; if (++ups >= 3 && q.level >= level) { ups = 0; level = Math.min(5, level + 1); }
        const m = rec.missed[q.id]; if (m && --m.n <= 0) delete rec.missed[q.id]; }
      else { streak = 0; rec.wrong++; t.wrong++; ups = 0; if (++downs >= 2) { downs = 0; level = Math.max(2, level - 1); }
        if (q.id) { const m = rec.missed[q.id] ||= { n: 0, q: slim(q) }; m.n++; m.q = slim(q); m.t = Date.now();
          const ids = Object.keys(rec.missed); if (ids.length > 40) { ids.sort((a, b) => rec.missed[a].n - rec.missed[b].n || rec.missed[a].t - rec.missed[b].t); delete rec.missed[ids[0]]; } }
        missed.push({ question: q, picked }); if (missed.length > 60) missed.shift(); }
      rec.level = level;
      if (right && o.coins !== false && o.coins !== 0) { coins = Math.round((o.coins > 0 ? o.coins : 6 + 4 * (q.level || 1)) * multiplierOf(streak)); safely('paying coins', () => play.earn(coins, 'trivia')); }
      if (right) pts = safely('paying points', () => points.right()) || 0;
      safely('saving', () => play.keep());
    }
    play.emit('answer', { id: q.id, right, level: q.level || level, streak, time, picked, skipped });
    return { right, picked, time, coins, points: pts, streak, skipped, question: q };
  };
  // How many different questions about a season have been gotten right, ever. Counted once from the saved record, then kept up by settle().
  let seasonGot = null;
  const seasonRight = n => { if (!bank) return 0; if (!seasonGot) { seasonGot = {}; const got = save.right || {}; for (const it of bank.items) if (it.seasons.length && got[hash(it.q)]) for (const s of it.seasons) seasonGot[s] = (seasonGot[s] || 0) + 1; } return seasonGot[n] || 0; };
  const streakText = () => streak >= 2 ? `${streak} in a row${multiplierOf(streak) > 1 ? ' \u00d7' + multiplierOf(streak) : ''}` : '';
  const noteOf = r => r.skipped ? 'No answer this time. It does not count against you.' : r.right ? `${[r.points && `+${r.points} points`, r.coins && `+${r.coins} coins`].filter(Boolean).join(', ')}${r.points || r.coins ? '. ' : ''}${r.streak > 1 ? r.streak + ' in a row' + (multiplierOf(r.streak) > 1 ? ', coins \u00d7' + multiplierOf(r.streak) : '') + '.' : ''}` : '';
  const headOf = (r, why) => r.right ? one(YES) : r.picked < 0 ? (why === 'time' ? 'Out of time.' : why === 'left' ? 'You drove off.' : 'Missed the arches.') : one(NO);

  // a short chime, only when the player has turned the car's sound on
  let ac = null;
  const chime = good => { try { if (!ctx.car?.fx?.soundOn) return; ac ||= ctx.car.audio?.context || new (window.AudioContext || window.webkitAudioContext)(); const t = ac.currentTime;
    (good ? [[660, 0], [880, .09], [1320, .18]] : [[330, 0], [262, .14]]).forEach(([f, d]) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = good ? 'triangle' : 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t + d); g.gain.linearRampToValueAtTime(.07, t + d + .02); g.gain.exponentialRampToValueAtTime(.001, t + d + .3); o.connect(g); g.connect(ac.destination); o.start(t + d); o.stop(t + d + .32); }); } catch (e) { /* no sound is fine */ } };

  // ---- what is up now: one question at a time ----
  let job = null, queued = null, roam = 0, nextOffer = 7, probe = 0;
  const lost = t => ({ right: false, picked: -1, time: t || 0, coins: 0, streak, canceled: true });
  const done = (j, result) => { if (job === j) job = null; play.pins.delete('gates'); play.gateRoute = null; j.resolve(result); if (queued && !job) { const n = queued; queued = null; n(); } };
  const startRead = (j, result, why) => { // the answer and the reason stay up until read; no timer runs meanwhile
    j.phase = 'read'; j.result = result; j.readAll = j.read = readTime(j.shown || j.q, j.shownPick ?? result.picked) * (result.skipped ? .75 : 1); if (car()?.state && !car().state.frozen) j.readAll = j.read = Math.min(j.read, result.right ? 2.5 : 9); /* on the road: long enough to read, and X or the corner button closes it sooner */ result.note = j.o.note ? j.o.note(result) : noteOf(result);
    if (ui.banner.phone) j.readAll = j.read = result.right ? 1.8 : 6; // on a phone the road matters more: one short line, a tap for the reason, and a button that closes it
    ui.banner.result(j.shown || j.q, { right: result.right, picked: j.shownPick ?? result.picked, note: result.note }, headOf(result, why)); if (!result.skipped) chime(result.right);
  };
  // phones: the whole question while there is something to read, then only the answers. A tap brings the question back for a while
  const shrink = (j, dt, m) => { if (!ui.banner.phone) return ui.banner.small(false); j.look = (j.look ?? Math.max(4, Math.min(9, 2 + (j.q.q + ' ' + j.q.options.join(' ')).split(/\s+/).length / 4))) - dt; ui.banner.small(j.look <= 0 || (m < 32 && !j.again)); };
  ui.banner.onTap = () => { const j = job; if (!j) return; if (j.phase === 'read') { if (j.opened) return endRead(j); j.opened = true; j.readAll = j.read = readTime(j.shown || j.q, j.shownPick ?? j.result.picked); ui.banner.open(); } else { j.look = 5; j.again = true; ui.banner.small(false); } };
  const shut = () => { if (job?.phase !== 'read' || ui.card.open) return false; endRead(job); return true; };
  // no thanks: the question goes away at once. Nothing is counted against the player, and the next one takes longer to come
  const pass = () => { const j = job; if (!j || j.phase !== 'ask' || j.mode === 'card' || ui.card.open) return false; const r = settle(j.q, -1, j.t, { ...j.o, pass: true }); if (j.o.optional) nextOffer *= 2; ui.banner.hide(); arches.hideNow(); done(j, r); return true; };
  const dismiss = () => shut() || pass();
  ui.banner.onClose = dismiss; addEventListener('keydown', e => { if (e.code === 'KeyX' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName) && !hud?.paused && (shut() || (performance.now() - (job?.born || 0) > 600 && pass()))) e.preventDefault(); });
  const endRead = j => { ui.banner.hide(); arches.lower(); done(j, j.result); };
  const finish = (j, picked, why) => { const r = settle(j.q, picked, j.t, j.o); arches.mark(j.q.answer, picked); play.pins.delete('gates'); play.gateRoute = null; startRead(j, r, why); };
  const dist = at => { const s = car()?.state; return s && at ? Math.hypot(at.x - s.x, at.z - s.z) : 0; };

  const askCard = (q, o, resolve, parent) => {
    const c = car(), hold = !!c?.freeze && !c.state?.frozen, j = parent || { q, o, resolve, t: 0 }; j.mode = 'card'; j.phase = 'ask'; job = j; if (hold) c.freeze(true);
    const t0 = performance.now(); let result = null;
    if (!parent) { session?.shown(q.id); play.emit('question', { id: q.id, level: q.level }); }
    ui.card.show(q, { title: o.title || 'Pop quiz', tag: streakText(), seconds: o.seconds > 0 && !parent ? o.seconds : 0, next: o.next, skip: o.skip,
      onSkip: () => { result = settle(q, -1, j.t + (performance.now() - t0) / 1000, { ...o, pass: true }); },
      onPick: i => { result = settle(q, i, j.t + (performance.now() - t0) / 1000, o); chime(result.right); j.phase = 'read'; return { right: result.right, picked: i, note: o.note ? o.note(result) : noteOf(result), head: headOf(result, 'time'), next: result.right ? o.won : '' }; },
      onClose: () => { if (hold) c.freeze(false); done(j, result || lost(j.t)); } });
  };
  // the way to the arches, for the map; returns how many meters it is by road
  const wayTo = (j, at) => { j.wayT = 1.2; const s = car()?.state, g = ctx.traffic?.graph; play.gateRoute = null; if (!s || !at) return 0; const straight = Math.hypot(at.x - s.x, at.z - s.z); if (!g || straight < 25) return straight;
    try { const r = g.route(s.x, s.z, at.x, at.z, { heading: s.heading }); if (r && r.length > 1) { play.gateRoute = r; return Math.min(straight * 3 + 60, Math.max(straight, g.length(r))); } } catch { /* the straight line will do */ } return straight; };
  const startGates = (q, o, resolve) => {
    const s = car()?.state, cards = save.options.cards === true || save.options.cards === 'on';
    const tooLong = q.q.length > 140 || q.options.some(x => String(x).length > 40); // a long one is asked on a card instead
    const spot = !cards && !tooLong && s ? arches.find(s, { at: o.at || null, n: q.options.length, strict: !!o.strict }) : null;
    if (!spot && o.optional) { session?.asked.delete(bank?.byId.get(q.id)?.key); return resolve(lost(0)); } // an offer with nowhere to stand just waits for a better street
    const j = job = { q, o, resolve, born: performance.now(), t: 0, left: o.seconds > 0 ? o.seconds : 0, phase: 'ask', mode: spot ? 'gates' : 'walk', pin: false, away: 0, last: 1e9, far0: 0 };
    { session?.shown(q.id); play.emit('question', { id: q.id, level: q.level }); }
    if (!spot) { // no room for arches (or the player asked for cards): drive to the spot, then answer on a card
      if (!o.at || dist(o.at) < 16) return askCard(q, o, resolve);
      ui.banner.show(q, { title: o.title || 'Pop quiz', streak: streakText(), timed: j.left > 0, how: 'Drive to the marker to answer.' }); return;
    }
    arches.raise(q, spot); j.far0 = dist(spot); const way = wayTo(j, spot); if (j.left) j.left = Math.max(j.left, 15 + way / 6); j.total = j.left; // time to read it, then to drive there at a gentle 13 mph
    play.pins.set('gates', arches.pin());
    ui.banner.show(q, { title: o.title || 'Pop quiz', streak: streakText(), timed: j.left > 0 });
  };
  const drop = () => { // take down whatever is up, without an answer
    if (queued) { const n = queued; queued = null; n(true); }
    const j = job; if (!j) return;
    if (ui.card.open) return ui.card.close(); // its onClose finishes the job
    ui.banner.hide(); arches.hideNow(); done(j, j.phase === 'read' ? j.result : lost(j.t));
  };
  // a new question waits for the last answer to be read, and replaces one that is still being asked
  const begin = (start, resolve) => { if (job && job.phase === 'read') { if (queued) queued(true); queued = gone => gone ? resolve(lost(0)) : start(); } else { if (job) drop(); start(); } };
  const gates = (o = {}) => new Promise(resolve => { const q = o.question || question({ level: o.level, about: o.about, short: true }); if (!q) return resolve(lost(0)); begin(() => startGates(q, o, resolve), resolve); });
  const card = (o = {}) => new Promise(resolve => { const q = o.question || question({ level: o.level, about: o.about }); if (!q) return resolve(lost(0)); begin(() => askCard(q, o, resolve), resolve); });
  const record = (q, right, o = {}) => settle(q, right ? q.answer : o.picked ?? -1, o.time || 0, { ...o, right: !!right, coins: o.coins ?? 0 });
  const reveal = (o = {}) => new Promise(resolve => { const q = o.question; if (!q) return resolve(lost(0));
    begin(() => { const r = settle(q, o.right ? q.answer : o.picked ?? -1, o.time || 0, { right: !!o.right, coins: o.coins ?? 0 }), shown = o.shown && o.shown.options ? o.shown : q; const j = job = { q, o, resolve, t: 0, mode: 'reveal', shown, shownPick: o.right ? shown.answer : shown === q ? o.picked ?? -1 : -1 }; startRead(j, r, ''); }, resolve); });

  addEventListener('keydown', e => { if ((e.code === 'Enter' || e.code === 'NumpadEnter') && !e.repeat && job && job.phase === 'read' && job.mode !== 'card' && job.readAll - job.read > .6 && !hud?.paused) endRead(job); }); // Enter: I have read it

  const update = (dt, s) => {
    const hit = arches.update(dt, s), j = job;
    if (j && j.phase === 'read') { if (j.mode !== 'card') { j.read -= dt; ui.banner.time(j.read / j.readAll); if (j.read <= 0) endRead(j); } }
    else if (j && j.mode === 'gates') {
      j.t += dt; const info = arches.info; ui.banner.far(info.dist, info.bearing); shrink(j, dt, info.dist);
      if (j.left) { j.left -= dt; ui.banner.time(j.left / j.total); }
      if ((j.wayT -= dt) <= 0) wayTo(j, arches.spot);
      if (info.dist > j.last + .005 && info.dist > 50) j.away += dt; else j.away = Math.max(0, j.away - dt * 2); j.last = info.dist;
      if (hit) finish(j, hit.picked, 'around');
      else if (j.left < 0 || (j.o.seconds > 0 && j.left <= 0)) finish(j, -1, 'time');
      else if (info.dist > Math.max(j.far0, 60) + (j.o.at ? 150 : 130) || (!j.o.at && j.away > 14)) finish(j, -1, 'left');
    } else if (j && j.mode === 'walk') {
      j.t += dt; const d = dist(j.o.at); ui.banner.far(d, Math.atan2(j.o.at.x - s.x, j.o.at.z - s.z) - (s.heading || 0));
      if (j.left) { j.left -= dt; ui.banner.time(j.left / j.o.seconds); if (j.left <= 0) { j.mode = 'gates'; return finish(j, -1, 'time'); } }
      if (d < 14) { ui.banner.hide(); askCard(j.q, j.o, j.resolve, j); }
    }
    // free roam: an arch question now and then, so trivia is always there
    const every = EVERY[save.options.gates] ?? EVERY.normal;
    if (every && !job && !queued && play.busy == null && !s.frozen) {
      if (Math.abs(s.speed || 0) > 5 && !s.airborne) roam += dt;
      if (roam >= nextOffer && (probe -= dt) <= 0) { probe = 1.2;
        if (arches.find(s, { n: 4, strict: true })) { const q = question({ short: true }); if (q) { roam = 0; nextOffer = every; gates({ question: q, optional: true, strict: true, title: `${q.holiday || 'Pop quiz'} \u00b7 ${LEVELS[q.level] || 'Level ' + q.level}` }); } } }
    }
  };

  return {
    update, question, gates, card, reveal, record, seasonRight, cancel: drop,
    daily: (date = play.day(), n = 10) => dailySet(open(), date, n, true),
    get streak() { return streak; }, get multiplier() { return multiplierOf(streak); },
    get level() { return level; }, set level(v) { level = Math.max(2, Math.min(5, Math.round(+v || 2))); rec.level = level; ups = downs = 0; },
    stats, missed, dismiss, mostMissed: (n = 12) => Object.values(rec.missed).map(m => ({ question: m.q, count: m.n })).sort((a, b) => b.count - a.count).slice(0, n),
    get busy() { return !!job || ui.card.open; }, get cardOpen() { return ui.card.open; }, get asking() { return ui.card.open; }, get reading() { return !!job && job.phase === 'read'; }, get active() { return job ? job.q : null; },
    set theme(fn) { theme = fn; }, get items() { return bank?.items || null; }, // items: null until the bank is ready, so asking never holds up a frame
    get zones() { return arches.zones; }, get bank() { return open(); }, levels: LEVELS, arches, ui,
  };
};
