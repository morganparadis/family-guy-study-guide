// Driving with friends: what goes over the wire, and the checks on everything that arrives. No page access and no three.js, so it runs in Node too
// (scripts/check-friends.mjs). Nothing another player sends is trusted: wrong type, size, range, or rate and it is dropped.
export const MAX_PLAYERS = 6, POS_RATE = 12, POS_BYTES = 26, EVENT_CHARS = 600, SIGNAL_CHARS = 12000, NAME_MAX = 20;
export const FAR = 8000;                                      // meters from the middle of town that anything may be
const KINDLY = 'BCDFGHJKLMNPQRSTVWXZ';                        // no vowels, so a made-up code spells nothing
export const CODE = 8;                                        // letters in a code: 25 billion codes, far too many to guess one that is in use
export const REACTIONS = ['Nice one', 'Follow me', 'Wait for me', 'So close', 'Ouch', 'Good game'];
export const FLAG = { brake: 1, reverse: 2, air: 4, drift: 8, away: 16, ghost: 32 }; // ghost: nothing can bump this car just now
const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, whole = (v, a, b) => Number.isInteger(v) && v >= a && v <= b, real = (v, a, b) => typeof v === 'number' && v >= a && v <= b;
export const wrap = a => { a %= TAU; return a > Math.PI ? a - TAU : a < -Math.PI ? a + TAU : a; };

const dice = n => { const a = new Uint32Array(n); crypto.getRandomValues(a); return a; };
export const newCode = () => [...dice(CODE)].map(n => KINDLY[n % KINDLY.length]).join('');
export const newId = () => [...dice(2)].map(n => n.toString(16).padStart(8, '0')).join('').slice(0, 12);
export const cleanCode = s => String(s ?? '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, CODE);
export const isCode = s => typeof s === 'string' && s.length === CODE && /^[A-Z]+$/.test(s);
export const showCode = s => s.slice(0, CODE / 2) + ' ' + s.slice(CODE / 2);              // easier to read out loud
// Which of these cars is not taken? `taken` holds 'car|paint' of everybody else.
export const freeCar = (loaners, taken) => loaners.find(c => ![...taken].some(t => t.startsWith(c + '|'))) || loaners[0];
// Two people came in the same car: whoever started the drive keeps it, and otherwise the one with the lower id does.
export const givesWay = (me, others) => others.find(o => o.car === me.car && o.paint === me.paint && !me.host && (o.host || o.id < me.id)) || null;
export const isId = s => typeof s === 'string' && /^[0-9a-f]{12}$/.test(s);
// the cleaning from scores.js, then only the letters the score database allows in a name
export const cleanName = s => (typeof s === 'string' ? s : '').slice(0, 80).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u2018\u2019]/g, "'").replace(/[^A-Za-z0-9 ._'!-]/g, '').replace(/\s+/g, ' ').trim().slice(0, NAME_MAX).trim();
// a question travels as this number; each browser looks it up in its own list (the same numbers as the tables in clam.js)
const hash = (s, n = 2166136261) => { for (let i = 0; i < s.length; i++) n = Math.imul(n ^ s.charCodeAt(i), 16777619); return n >>> 0; };
export const questionNumber = q => hash(q) * 1048576 + (hash(q, 99991) & 1048575);

// so many at once, refilled so many a second
export const bucket = (burst, perSecond) => { let left = burst, at = 0; return now => { left = Math.min(burst, left + Math.max(0, now - at) * perSecond); at = now; if (left < 1) return false; left--; return true; }; };

// ---- where a car is: 26 bytes, about 12 times a second ----
// type, flags, number, sender's clock in ms, x, z (meters), y, vx, vz (centimeters), heading, steering, turning
export const pack = (p, seq, ms, view = new DataView(new ArrayBuffer(POS_BYTES))) => {
  const cm = v => clamp(Math.round((v || 0) * 100), -32767, 32767);
  view.setUint8(0, 1); view.setUint8(1, p.flags & 255); view.setUint16(2, seq & 65535); view.setUint32(4, Math.round(ms) >>> 0);
  view.setFloat32(8, p.x); view.setFloat32(12, p.z); view.setInt16(16, cm(p.y)); view.setInt16(18, cm(p.vx)); view.setInt16(20, cm(p.vz));
  view.setUint16(22, Math.round(((p.heading % TAU + TAU) % TAU) / TAU * 65536) & 65535); view.setInt8(24, clamp(Math.round((p.steer || 0) * 127), -127, 127)); view.setInt8(25, clamp(Math.round((p.turn || 0) * 20), -127, 127));
  return view.buffer;
};
export const unpack = (buf, out = {}) => {
  if (!(buf instanceof ArrayBuffer) || buf.byteLength !== POS_BYTES) return null; const v = new DataView(buf); if (v.getUint8(0) !== 1) return null;
  const x = v.getFloat32(8), z = v.getFloat32(12), vx = v.getInt16(18) / 100, vz = v.getInt16(20) / 100;
  if (!(Math.abs(x) <= FAR && Math.abs(z) <= FAR && vx * vx + vz * vz <= 14400)) return null;                 // also catches NaN
  out.flags = v.getUint8(1) & 63; out.seq = v.getUint16(2); out.t = v.getUint32(4) / 1000; out.x = x; out.z = z; out.y = v.getInt16(16) / 100; out.vx = vx; out.vz = vz;
  out.heading = wrap(v.getUint16(22) / 65536 * TAU); out.steer = v.getInt8(24) / 127; out.turn = v.getInt8(25) / 20;
  return out;
};

// ---- two cars touching: three circles along each one ----
export const HARDEST = 14, TOUCH = 4.4; const ALONG = [1.2, 0, -1.2], REACH = 1.86;
// where a overlaps b: how deep, and which way out for a. null when they are clear of each other
export const contact = (a, b, out = {}) => {
  const dx = a.x - b.x, dz = a.z - b.z; if (dx * dx + dz * dz > TOUCH * TOUCH || Math.abs(a.y - b.y) > 1.5) return null;
  const as = Math.sin(a.heading), ac = Math.cos(a.heading), bs = Math.sin(b.heading), bc = Math.cos(b.heading); out.pen = 0;
  for (const i of ALONG) for (const j of ALONG) { const ex = dx + as * i - bs * j, ez = dz + ac * i - bc * j, d = Math.hypot(ex, ez); if (REACH - d > out.pen) { out.pen = REACH - d; out.nx = d > .01 ? ex / d : ac; out.nz = d > .01 ? ez / d : -as; } }
  return out.pen > 0 ? out : null;
};
// how hard a is pushed along the way out; b gets the same push the other way. 0 when they are already parting
export const shove = (a, b, c) => clamp(((b.vx - a.vx) * c.nx + (b.vz - a.vz) * c.nz) * .62, 0, HARDEST);
// what a push does to the way a car points: hit near one end, it turns
export const twist = (a, towardX, towardZ, vx, vz) => { const s = Math.sin(a.heading), c = Math.cos(a.heading); return clamp(-clamp(towardX * s + towardZ * c, -1.2, 1.2) * (vz * s - vx * c) * .2, -2, 2); };

// ---- things that happen: short JSON on the reliable channel ----
export const COURSES_MOST = 32, ASKS_MOST = 4;                 // the races in races-data.js, and questions in one of them
const num32 = v => whole(v, 0, 4294967295), list = (l, least, most, fits) => Array.isArray(l) && l.length >= least && l.length <= most && l.every(fits), spot = (x, z) => real(x, -FAR, FAR) && real(z, -FAR, FAR);
const SHAPES = { // each returns a fresh object holding only what it checked, or null
  me: (d, k) => { const name = cleanName(d.name); return name && k.cars.includes(d.car) && k.paints.includes(d.paint) ? { name, car: d.car, paint: d.paint, host: d.host === true } : null; },
  honk: (d, k) => k.horns.includes(d.horn) ? { horn: d.horn } : null,
  say: d => whole(d.say, 0, REACTIONS.length - 1) ? { say: d.say } : null,
  door: d => typeof d.open === 'boolean' ? { open: d.open } : null,
  race: d => num32(d.n) && typeof d.to === 'string' && /^[a-z0-9-]{1,40}$/.test(d.to) && spot(d.x, d.z) && real(d.heading, -7, 7) ? { n: d.n, to: d.to, x: d.x, z: d.z, heading: d.heading } : null,
  home: d => num32(d.n) && whole(d.ms, 3000, 900000) ? { n: d.n, ms: d.ms } : null,
  quit: d => num32(d.n) ? { n: d.n } : null,
  ask: d => num32(d.n) && whole(d.q, 0, Number.MAX_SAFE_INTEGER) ? { n: d.n, q: d.q } : null,
  ans: d => num32(d.n) && typeof d.ok === 'boolean' ? { n: d.n, ok: d.ok } : null,
  item: d => whole(d.item, 0, 63) && spot(d.x, d.z) && real(d.heading, -7, 7) && (d.target === '' || isId(d.target)) ? { item: d.item, x: d.x, z: d.z, heading: d.heading, target: d.target } : null,
  grid: d => num32(d.n) && whole(d.c, 0, COURSES_MOST - 1) && list(d.q, 0, ASKS_MOST, q => whole(q, 0, Number.MAX_SAFE_INTEGER)) ? { n: d.n, c: d.c, q: [...d.q] } : null, // these six are the races on a course: friends-race-rules.js
  seat: d => num32(d.n) && typeof d.yes === 'boolean' ? { n: d.n, yes: d.yes } : null,
  line: d => num32(d.n) && list(d.ids, 2, MAX_PLAYERS, isId) && new Set(d.ids).size === d.ids.length ? { n: d.n, ids: [...d.ids] } : null,
  at: d => num32(d.n) && whole(d.s, -60, 20000) && whole(d.r, 0, ASKS_MOST) ? { n: d.n, s: d.s, r: d.r } : null,
  fin: d => num32(d.n) && whole(d.ms, 3000, 900000) && whole(d.r, 0, ASKS_MOST) ? { n: d.n, ms: d.ms, r: d.r } : null,
  out: d => num32(d.n) ? { n: d.n } : null,
  hit: d => real(d.vx, -HARDEST, HARDEST) && real(d.vz, -HARDEST, HARDEST) ? { vx: d.vx, vz: d.vz } : null, // I ran into you, and this is the push it gave you
  come: () => ({}),                                            // come over to where I am: friends-race.js
  bye: () => ({}),
};
const RATE = { hit: [5, 3], me: [4, .5], honk: [3, 1], say: [3, .7], door: [3, .3], race: [2, .1], home: [2, .2], quit: [3, .3], ask: [2, .1], ans: [3, .3], item: [6, 2], grid: [2, .1], seat: [4, .3], line: [2, .1], at: [6, 3], fin: [3, .2], out: [4, .3], come: [2, .06], bye: [1, .1] };
export const checkEvent = (data, known) => { if (!data || typeof data !== 'object' || Array.isArray(data) || !Object.hasOwn(SHAPES, data.e)) return null; const got = SHAPES[data.e](data, known); return got && { e: data.e, ...got }; };
export const readEvent = (text, known) => { if (typeof text !== 'string' || text.length > EVENT_CHARS) return null; let d; try { d = JSON.parse(text); } catch { return null; } return checkEvent(d, known); };
// one per player: true while they keep to a sensible pace. `bad` counts what was thrown away, and too much of it ends the connection.
export const makeGuard = () => { const b = {}, pos = bucket(20, 30), any = bucket(24, 10); for (const k of Object.keys(RATE)) b[k] = bucket(...RATE[k]); const g = { bad: 0, pos: now => pos(now) || (g.bad++, false), any: now => any(now) || (g.bad++, false), event: (e, now) => b[e](now) || (g.bad++, false) }; return g; };

// ---- smooth movement: the last few places, shown a moment late, so there is nearly always a next one to head for ----
export const DELAY = .17, AHEAD = .25;
export const makeTrack = () => {
  const N = 16, S = Array.from({ length: N }, () => ({ t: 0, x: 0, y: 0, z: 0, vx: 0, vz: 0, heading: 0, steer: 0, turn: 0, flags: 0 })); let n = 0, head = 0, off = null, seq = -1, heard = -1e9;
  const at = i => S[(head - n + i + N * 2) % N], reset = () => { n = 0; off = null; seq = -1; };
  return {
    get size() { return n; }, get heard() { return heard; }, get last() { return n ? at(n - 1) : null; }, reset,
    push(p, now) {
      if (now - heard > 3) reset(); if (seq >= 0) { const d = p.seq - seq & 65535; if (!d || d > 32767) return false; } // late or doubled
      const o = now - p.t; if (off !== null && Math.abs(o - off) > 2) { n = 0; off = null; }                              // their clock jumped
      if (n && p.t <= at(n - 1).t) return false; const was = n && at(n - 1);
      if (was && Math.hypot(p.x - was.x, p.z - was.z) > 30 + 80 * (p.t - was.t)) n = 0;                                     // put back on the road, or a race start: jump, do not glide
      off = off === null ? o : Math.min(o, off + Math.min(.004, (o - off) * .02)); seq = p.seq; heard = now;               // the quickest trip is the truest clock
      const s = S[head]; for (const k in s) s[k] = p[k]; head = (head + 1) % N; n = Math.min(N, n + 1); return true;
    },
    sample(now, out, delay = DELAY) {
      if (!n) return false; const T = now - off - delay, last = at(n - 1); let a = at(0), b = null;
      if (T >= last.t) { // past the newest: carry on for a moment, then stop there
        const k = Math.min(T - last.t, AHEAD); out.x = last.x + last.vx * k; out.z = last.z + last.vz * k; out.y = last.y; out.vx = last.vx; out.vz = last.vz; out.heading = wrap(last.heading + last.turn * k); out.steer = last.steer; out.flags = last.flags; out.speed = T - last.t > AHEAD ? 0 : Math.hypot(last.vx, last.vz); return true; }
      for (let i = n - 1; i > 0; i--) if (at(i - 1).t <= T) { a = at(i - 1); b = at(i); break; }
      if (!b) { b = a; }
      const h = b.t - a.t, u = h > 0 ? clamp((T - a.t) / h, 0, 1) : 0, u2 = u * u, u3 = u2 * u, m = h > .6 ? 0 : h; // a curve through both, leaving and arriving at the real speeds
      const h0 = 2 * u3 - 3 * u2 + 1, h1 = u3 - 2 * u2 + u, h2 = 3 * u2 - 2 * u3, h3 = u3 - u2;
      out.x = h0 * a.x + h1 * m * a.vx + h2 * b.x + h3 * m * b.vx; out.z = h0 * a.z + h1 * m * a.vz + h2 * b.z + h3 * m * b.vz; out.y = a.y + (b.y - a.y) * u;
      out.vx = a.vx + (b.vx - a.vx) * u; out.vz = a.vz + (b.vz - a.vz) * u; out.heading = wrap(a.heading + wrap(b.heading - a.heading) * u); out.steer = a.steer + (b.steer - a.steer) * u; out.flags = b.flags; out.speed = Math.hypot(out.vx, out.vz); return true;
    },
  };
};
