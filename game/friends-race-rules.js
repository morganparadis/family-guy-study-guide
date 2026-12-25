// Races between friends: who is asked, who lines up, who is where, and when it is over. No page access and no three.js, so it runs in Node too
// (scripts/check-friendrace.mjs). friends-net.js has already checked the shape of every message; this file checks that it makes sense right now.
//   grid { n, c, q }  come and race course c, with these questions      seat { n, yes }  the answer, to whoever asked      line { n, ids }  line up in this order
//   at { n, s, r }    s meters along, r right answers                   fin { n, ms, r } finished                          out { n }  left, or called it off
// Everybody starts their own clock when the line-up arrives, and times are measured on it, so a slow connection never costs anybody time.
export const OFFER = 20, COUNT = 4.5, AFTER = 60, GRACE = 15, TICK = .5, FASTEST = 80;   // seconds, and the quickest anybody can be in m/s
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

// makeHeats({ me(), now(), people(), tell(e, data, to), course(c) -> { goal, par } or null, roll(), on: { invite, close, begin, late, over, nobody, change } })
export const makeHeats = ({ me, now, people, tell, course, roll = Math.random, on }) => {
  let offer = null, heat = null, sentAt = 0;
  const call = (k, ...a) => on[k]?.(...a), number = () => Math.floor(roll() * 4294967296);
  const live = () => !!heat && !heat.over && heat.racers.get(heat.me).state === 'on', drop = why => { if (!offer) return; offer = null; call('close', why); call('change'); };

  // ---- asking around ----
  const propose = (c, q) => { if (offer || live() || !people().length || !course(c)) return false; offer = { n: number(), c, q, host: me(), until: now() + OFFER, answers: new Map(), mine: 'yes' }; tell('grid', { n: offer.n, c, q }); call('change'); return true; };
  const answer = yes => { const o = offer; if (!o || o.host === me()) return false; tell('seat', { n: o.n, yes }, o.host); if (yes) { o.mine = 'yes'; call('change'); } else drop('no'); return true; };
  const mix = l => { for (let i = l.length - 1; i > 0; i--) { const k = Math.floor(roll() * (i + 1)); [l[i], l[k]] = [l[k], l[i]]; } return l; };
  const lineUp = () => { const o = offer; if (!o || o.host !== me()) return false; const here = people(), yes = here.filter(p => o.answers.get(p)); if (!yes.length) { tell('out', { n: o.n }); drop('nobody'); call('nobody'); return false; }
    const ids = mix([me(), ...yes]); tell('line', { n: o.n, ids }); begin(o, ids); return true; };
  const callOff = () => { if (offer?.host !== me()) return false; tell('out', { n: offer.n }); drop('off'); return true; };
  const allIn = () => { const o = offer; if (o?.host === me() && people().every(p => o.answers.has(p))) lineUp(); };
  const begin = (o, ids) => { offer = null; const t = now(), k = course(o.c), here = new Set(people()), mine = me(); sentAt = t;
    heat = { n: o.n, c: o.c, q: o.q, host: o.host, me: mine, go: t + COUNT, goal: k.goal, most: clamp(k.par * 3, 240, 780), ids, over: false, racers: new Map(ids.map(id => [id, { id, s: 0, v: 0, r: 0, ms: 0, at: t + COUNT, state: id === mine || here.has(id) ? 'on' : 'lost', lostAt: t }])) };
    call('close', 'line'); call('begin', heat); call('change'); };

  // ---- the race ----
  const time = () => heat ? now() - heat.go : 0, limit = () => { let first = Infinity; for (const r of heat.racers.values()) if (r.state === 'home') first = Math.min(first, r.ms / 1000); return Math.min(heat.most, first + AFTER); };
  const est = r => clamp(r.s + r.v * clamp(now() - r.at, 0, .8), -60, heat.goal - .1);
  const racer = (from, n) => { const r = heat && heat.n === n && from !== heat.me ? heat.racers.get(from) : null; return r && (r.state === 'on' || r.state === 'lost') ? r : null; };
  const settle = () => { const h = heat; if (!h || h.over) return; for (const r of h.racers.values()) if (r.state === 'on' || (r.state === 'lost' && now() - r.lostAt < GRACE)) return; h.over = true; call('over', h); call('change'); };
  const move = (s, right) => { const r = heat?.racers.get(heat.me); if (r?.state !== 'on') return; r.s = s; r.r = right; };
  const report = to => { const h = heat, r = h?.racers.get(h.me); if (!r) return; if (r.state === 'home') tell('fin', { n: h.n, ms: r.ms, r: r.r }, to); else if (r.state === 'on') tell('at', { n: h.n, s: Math.round(clamp(r.s, -60, h.goal)), r: r.r }, to); else tell('out', { n: h.n }, to); };
  const home = (seconds, right) => { const h = heat, r = h?.racers.get(h.me); if (r?.state !== 'on') return false; r.state = 'home'; r.ms = Math.round(seconds * 1000); r.s = h.goal; r.r = right; report(); call('change'); settle(); return true; };
  const quit = () => { const r = heat?.racers.get(heat.me); if (r?.state !== 'on') return false; r.state = 'out'; report(); call('change'); settle(); return true; };

  const heard = (from, e, d) => {
    if (e === 'grid') { if (live() || !course(d.c)) { tell('seat', { n: d.n, yes: false }, from); return; } const o = offer; if (o && o.host !== from && !(from < o.host)) return; // two people asked at the same moment: the lower id is the one that counts, for everybody
      const keen = !!o && o.host !== from && o.mine === 'yes'; if (o) call('close', 'again'); offer = { n: d.n, c: d.c, q: d.q, host: from, until: now() + OFFER, answers: new Map(), mine: '' }; if (keen) answer(true); else call('invite', offer); call('change'); }
    else if (e === 'seat') { if (offer?.host !== me() || offer.n !== d.n || !people().includes(from)) return; offer.answers.set(from, d.yes); call('change'); allIn(); }
    else if (e === 'line') { const o = offer; if (!o || o.host !== from || o.n !== d.n || !d.ids.includes(from)) return; if (!d.ids.includes(me())) return drop('without'); if (o.mine !== 'yes' || live()) { tell('out', { n: d.n }); return drop('late'); } begin(o, d.ids); }
    else if (e === 'at') { const r = racer(from, d.n); if (!r || heat.over) return; const t = now(), gone = Math.max(0, t - r.at), was = r.s; if (d.s > heat.goal || d.s > was + gone * FASTEST + 40 || d.r < r.r || d.r > heat.q.length) return;
      r.v = gone > .1 ? clamp((d.s - was) / gone, -20, FASTEST) : r.v; r.s = d.s; r.r = d.r; r.at = Math.max(r.at, t); r.state = 'on'; }
    else if (e === 'fin') { const r = racer(from, d.n); if (!r) return; const t = time(), sec = d.ms / 1000;
      // a time has to fit what everybody saw: fast enough for a car, not ahead of the clock, not from before we last saw them on the road, and close enough to the line
      if (sec < heat.goal / FASTEST || sec > t + 6 || sec < r.at - heat.go - 10 || heat.goal > r.s + (now() - r.at) * FASTEST + 40 || sec > limit() + 3 || d.r < r.r || d.r > heat.q.length) return;
      r.state = 'home'; r.ms = d.ms; r.r = d.r; r.s = heat.goal; call('home', r); call('change'); settle(); }
    else if (e === 'out') { if (offer?.n === d.n) { if (offer.host === from) drop('off'); else if (offer.host === me()) { offer.answers.set(from, false); call('change'); allIn(); } return; } const r = racer(from, d.n); if (r) { r.state = 'out'; call('gone', r); call('change'); settle(); } } };

  // a connection came back (or is new), and one that ended
  const came = pid => { if (offer?.host === me()) tell('grid', { n: offer.n, c: offer.c, q: offer.q }, pid); if (heat?.racers.has(pid)) report(pid); };
  const gone = (pid, left) => { if (offer?.host === pid) drop('gone'); else if (offer?.host === me()) { offer.answers.delete(pid); if (people().some(p => p !== pid)) allIn(); else { drop('gone'); call('nobody'); } } const r = heat && !heat.over ? racer(pid, heat.n) : null; if (!r) return; if (left) r.state = 'out'; else if (r.state === 'on') { r.state = 'lost'; r.lostAt = now(); } call('gone', r); call('change'); settle(); };

  // a few times a second, from a timer of its own, so a menu or a hidden tab cannot hold anybody up
  const tick = () => { const t = now(); if (offer && offer.host === me() && t > offer.until) lineUp(); else if (offer && t > offer.until + 6) drop('late');
    const h = heat; if (!h || h.over) return; const r = h.racers.get(h.me), late = time() - limit(); if (r.state === 'on') { if (late > 0) { r.state = 'out'; report(); call('late'); call('change'); } else if (t - sentAt >= TICK && t > h.go) { sentAt = t; report(); } }
    for (const o of h.racers.values()) if (o.state === 'on' && o !== r && t - Math.max(o.at, h.go) > GRACE) { o.state = 'lost'; o.lostAt = t - GRACE; call('gone', o); call('change'); } // silent for that long is gone, even if nobody said so (a last message can arrive after the goodbye)
    if (late > 5) for (const o of h.racers.values()) if (o.state === 'on' || o.state === 'lost') { o.state = 'out'; } settle(); };

  // home first by time (the same time is the same place), then whoever is farthest along, then whoever is out. The same list on every screen.
  const standings = () => { const h = heat; if (!h) return []; const all = [...h.racers.values()].map(r => h.over && r.state === 'lost' ? { ...r, state: 'out' } : r), in1 = all.filter(r => r.state === 'home').sort((a, b) => a.ms - b.ms || (a.id < b.id ? -1 : 1)), far = r => r.id === h.me ? r.s : est(r), on1 = all.filter(r => r.state === 'on').map(r => [r, far(r)]).sort((a, b) => b[1] - a[1] || (a[0].id < b[0].id ? -1 : 1)).map(p => p[0]), rest = all.filter(r => r.state === 'out' || r.state === 'lost').sort((a, b) => a.id < b.id ? -1 : 1);
    return [...in1.map(r => ({ ...r, place: 1 + in1.filter(o => o.ms < r.ms).length })), ...on1.map((r, i) => ({ ...r, place: in1.length + i + 1 })), ...rest.map(r => ({ ...r, place: 0 }))]; };
  const place = id => standings().find(r => r.id === id)?.place || 0;
  const stop = () => { if (offer) { if (offer.host === me()) tell('out', { n: offer.n }); offer = null; call('close', 'stop'); } quit(); heat = null; };
  return { propose, answer, lineUp, callOff, heard, came, gone, tick, move, home, quit, stop, standings, place, time, limit: () => heat ? limit() : 0, get live() { return live(); }, get offer() { return offer; }, get heat() { return heat; } };
};
