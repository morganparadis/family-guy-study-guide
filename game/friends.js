// Driving with friends: up to six people in the same Quahog, joined by an eight-letter code. Cars pass through each other.
// buildFriends(ctx) returns { enabled, active, code, players(), send(type, data), on(type, fn), screen, sub(), quit(), update }.
//   For the kart items: send('item', { item: 0 to 63, x, z, heading, target: player id or '' }) goes to everybody, reliably, and is false if it was not sent.
//   on('item', fn) hears { from, name, item, x, z, heading, target }, already checked. players() -> [{ id, name, x, z, heading, speed }], and `me` is this player's id.
// Files: friends-flag.js (the switch), friends-net.js (packing and checking), friends-link.js (connections), friends-cars.js (their cars),
//   friends-race.js and friends-race-rules.js (races on a course, and "Bring everyone here"; loaded with the first drive).
import { FRIENDS_ON, LOCAL } from './friends-flag.js';
import { CODE, FLAG, MAX_PLAYERS, POS_RATE, REACTIONS, checkEvent, cleanCode, cleanName, freeCar, givesWay, isCode, contact, shove, twist, HARDEST, DELAY, makeGuard, makeTrack, newCode, newId, pack, POS_BYTES, questionNumber, readEvent, showCode, unpack, wrap } from './friends-net.js';
import { makeRoom, makeSignal, STUN } from './friends-link.js';
import { DOTS, makeCars } from './friends-cars.js';
import { CARS } from './car-fleet.js';
import { HORNS, PAINTS, fitted, honk } from './mods.js';
import { seeded } from './trivia-bank.js';

const KNOWN = { cars: CARS.map(c => c.id), paints: PAINTS.map(p => p.id), horns: HORNS.map(h => h.id) }, LOANERS = ['wagon', 'hatch', 'pickup', 'city', 'van', 'muscle'], RACE_TIME = 240, PRIZE = [50, 30, 20, 10, 10, 10];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), nth = n => n + (['th', 'st', 'nd', 'rd'][n] || 'th'), clock = () => performance.now() / 1000;
const STYLE = `
.fr-code{font-family:"Lilita One","Arial Black",sans-serif;font-size:clamp(30px,7vw,54px);line-height:1;letter-spacing:.08em;border:4px solid #111;background:#ffd60a;padding:6px 10px 6px 18px;display:inline-block}
.fr-form{display:grid;gap:14px}.fr-form label{display:grid;gap:4px;font-weight:800;justify-items:start}
.dx .fr-form input{font:800 22px/1.2 "Libre Franklin",system-ui,sans-serif;min-height:50px;width:min(100%,14em);padding:4px 12px;border:4px solid #111;border-radius:0;background:#fff;color:#111}
.dx .fr-form input.code{width:min(100%,10em);text-transform:uppercase;letter-spacing:.15em;background:#ffd60a}
.fr-two{display:grid;grid-template-columns:1fr 1fr;gap:14px}.fr-two>section{border:3px solid #111;padding:12px 14px;display:grid;gap:10px;align-content:start;justify-items:start}
@media (max-width:600px){.fr-two{grid-template-columns:1fr}}
.fr-keys{display:flex;flex-wrap:wrap;gap:4px}.dx .fr-keys .btn{min-width:44px;min-height:44px;padding:2px 8px}
.fr-people{border:3px solid #111}.fr-people li{display:flex;align-items:center;gap:10px;padding:8px 12px;font-weight:700;overflow-wrap:anywhere}.fr-people li+li{border-top:2px solid #111}.fr-people small{margin-left:auto;font-weight:600;color:#55504a;white-space:nowrap}
.fr-people i{flex:none;width:18px;height:18px;border:3px solid #111;border-radius:50%}
.hud .fr-chip{position:absolute;right:max(env(safe-area-inset-right),calc(var(--u)*.8));top:calc(max(env(safe-area-inset-top),var(--u)*.8) + var(--u)*11.2);min-height:44px;padding:calc(var(--u)*.4) calc(var(--u)*.8);background:#fff;text-align:left;font-size:max(var(--min,13px),calc(var(--u)*1.15));line-height:1.2;max-width:calc(var(--u)*14)}
.hud .fr-chip span{display:flex;align-items:center;gap:.4em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.hud .fr-chip i{flex:none;width:.8em;height:.8em;border:2px solid #111;border-radius:50%}
@media (orientation:portrait) and (min-width:350px) and (max-width:700px){.drive.touch.chipped .tools{gap:4px}
.hud.touch .fr-chip{top:calc(max(env(safe-area-inset-top),var(--u)*.8) + var(--u)*4.3);right:calc(max(env(safe-area-inset-right),var(--u)*.8) + var(--u)*9.4 + 10px);width:min(80px,calc(100vw - 313px));padding:0 2px;display:flex;flex-wrap:wrap;gap:2px 1px;justify-content:center;align-content:center}
.hud.touch .fr-chip span{font-size:0;gap:0}.hud.touch .fr-chip span:first-child{flex:0 0 100%;justify-content:center}.hud.touch .fr-chip span:first-child::before{content:"Drive";font-size:14px}.hud.touch .fr-chip i{width:9px;height:9px;border-width:1.5px}}
@media (orientation:portrait) and (min-width:375px) and (max-width:700px){.hud.touch .fr-chip span:first-child::before{content:"Friends"}}
@media (orientation:landscape) and (max-height:520px){.hud.touch .fr-chip{display:flex;flex-wrap:wrap;gap:3px;justify-content:center;align-content:center;padding:2px 4px;width:calc(var(--u)*9.4)}.hud.touch .fr-chip span{font-size:0;gap:0}.hud.touch .fr-chip span:first-child{flex:0 0 100%;justify-content:center}.hud.touch .fr-chip span:first-child::before{content:"Friends";font-size:14px}.hud.touch .fr-chip i{width:12px;height:12px}}
@media (orientation:landscape) and (max-height:520px){.hud.touch:has(.wanted.on) .fr-chip{top:calc(max(env(safe-area-inset-top),var(--u)*.8) + var(--u)*10.7 + 56px)}}
.hud .fr-chip em{display:flex;align-items:center;justify-content:space-between;gap:.6em;margin-top:.4em;padding:.25em .5em;background:#ffd60a;border:2px solid #111;border-radius:.4em;font-style:normal;font-weight:800}.hud .fr-chip em b{border:2px solid #111;border-radius:.35em;padding:0 .4em;background:#fff}.hud.touch .fr-chip em{display:none}
.hud .fr-chip[hidden]{display:none!important}`;

export const buildFriends = ctx => {
  if (!FRIENDS_ON || typeof RTCPeerConnection === 'undefined') return { enabled: false, on: () => () => {}, active: false, players: () => [], send: () => false, update() {} };
  const { play, car: C } = ctx, hud = ctx.look.hud, me = C.state, doc = document, fx = ctx.missions?.fx, H = fx?.hud, graph = ctx.traffic?.graph, T = () => ctx.trivia, mine = play.save.friends ||= { name: '' };
  const cars = makeCars(ctx), say = (t, ms = 2400) => hud.message(t, ms), listeners = new Map(), url = new URL(location.href), invite = cleanCode(url.searchParams.get('drive')), real = !LOCAL || url.searchParams.get('net') === 'real';
  { const s = doc.createElement('style'); s.textContent = STYLE; doc.head.append(s); }
  let room = null, state = 'out', code = isCode(invite) ? invite : '', id = '', note = '', door = true, timer = 0, sendT = 0, seq = 0, honkAt = 0, made = false;
  const people = new Map(), buf = new DataView(new ArrayBuffer(POS_BYTES)), sentAt = { x: 0, z: 0, heading: 0 }, raw = {}, nickname = () => cleanName(mine.name) || cleanName(globalThis.fgScoresOn?.nick?.()) || mine.guess || (mine.guess = 'Driver ' + (10 + Math.floor(Math.random() * 90)));
  const myCar = () => ({ name: nickname(), car: me.car, paint: fitted(play.save, 'paint', me.car), host: made });
  // Everybody gets a car of their own. A loaner is for this drive only: the car somebody owns stays picked in the garage.
  let own = '', chose = false, swapAt = 0; const carName = c => CARS.find(x => x.id === c)?.name || 'car', others = () => [...people.values()].filter(p => p.car).map(p => ({ id: p.id, name: p.name, car: p.car, paint: p.paint, host: p.host })), taken = () => new Set(others().map(o => o.car + '|' + o.paint));
  const borrow = c => { const mineCar = play.save.car; if (c === me.car) return; if (!own) own = mineCar; C.setCar(c); play.save.car = own; play.keep(); if (c === own) own = ''; tell('me', myCar()); paint(); };
  const giveBack = () => { const c = own; own = ''; chose = false; if (c && me.car !== c) C.setCar(c); };
  const sortCars = now => { if (chose || now < swapAt || play.busy || me.frozen) return; const twin = givesWay({ id, ...myCar() }, others()); if (!twin) return; swapAt = now + 2 + Math.random(); borrow(freeCar(LOANERS.filter(c => c !== me.car), taken())); say(`${twin.name} has the same car, so you get the ${carName(me.car)} for this drive`, 4200); };
  const tell = (e, data = {}, to) => { if (!room) return false; const ev = checkEvent({ e, ...data }, KNOWN); if (!ev) { console.warn('friends: not sent', e); return false; } const text = JSON.stringify(ev); to ? room.sendTo(to, text) : room.sendAll(text); return true; };
  const hear = (type, d) => { for (const fn of listeners.get(type) || []) { try { fn(d); } catch (e) { console.error('friends: listener for ' + type, e); } } };

  // ---- people ----
  const dot = () => DOTS.find(c => ![...people.values()].some(p => p.color === c)) || DOTS[0];
  const arrive = pid => { const p = { id: pid, name: '', color: dot(), track: makeTrack(), guard: makeGuard(), pose: { x: 0, y: 0, z: 0, heading: 0, steer: 0, speed: 0, flags: 0, vx: 0, vz: 0 }, raw: {}, apart: false, hitAt: -9, kx: 0, kz: 0, look: null, car: '', paint: '', host: false, want: null, wantAt: 0, seen: false, honked: 0, pin: { x: NaN, z: NaN, color: '', shape: 'dot', edge: true } }; p.pin.color = p.color; people.set(pid, p); state = 'in'; note = ''; tell('me', myCar(), pid); if (!door) tell('door', { open: door }, pid); group?.came(pid); paint(); };
  const depart = (pid, why) => { const p = people.get(pid); if (!p) return; people.delete(pid); play.pins.delete('friend:' + pid); if (p.look) cars.remove(p.look); if (p.name) say(why === 'left' ? p.name + ' left' : 'Lost ' + p.name, 2200); if (race) race.gone(pid); group?.gone(pid, why === 'left'); paint(); };
  const event = (pid, text) => { const p = people.get(pid); if (!p) return; const now = clock(); if (!p.guard.any(now)) return tooMuch(p); const d = readEvent(text, KNOWN); if (!d) { p.guard.bad++; return tooMuch(p); } if (!p.guard.event(d.e, now)) return tooMuch(p);
    if (d.e === 'bye') { room.drop(pid, 'left'); return; }
    if (d.e === 'me') { const fresh = !p.name; p.name = d.name; p.want = d; p.car = d.car; p.paint = d.paint; p.host = d.host; swapAt = Math.max(swapAt, now + .6); if (p.look) { p.look.name = d.name; p.look.drawn = ''; } if (fresh) say(`${d.name} is here. ${hud.el.classList.contains('touch') ? 'Tap Friends' : 'Press O'} to race`, 4200); paint(); return; }
    if (!p.name) return;                                                                                                 // nobody acts before they have said who they are
    if (d.e === 'honk') { heardHonk(p, d.horn); p.look?.say('Honk'); } else if (d.e === 'say') { p.look?.say(REACTIONS[d.say]); if (!p.look?.mesh?.visible) say(`${p.name}: ${REACTIONS[d.say]}`, 1800); }
    else if (d.e === 'hit') heardHit(p, d);
    else if (d.e === 'door') { setDoor(d.open, true); say(`${p.name} ${d.open ? 'let new people in' : 'closed the drive to new people'}`, 2600); }
    else if (d.e === 'race') heardRace(p, d); else if (d.e === 'home') race?.home(pid, d); else if (d.e === 'quit') { if (race?.n === d.n) race.gone(pid); } else if (d.e === 'ask') heardAsk(p, d); else if (d.e === 'ans') heardAns(p, d); else if (GROUP.has(d.e)) { const { e, ...more } = d; group?.heard(p, e, more); }
    const { e, ...rest } = d; if (listeners.has(e)) hear(e, { from: pid, name: p.name, ...rest }); };
  // races on a course are in a file of their own, which only comes once there is a drive
  const GROUP = new Set(['grid', 'seat', 'line', 'at', 'fin', 'out', 'come']); let group = null;
  const loadGroup = () => { const mineRoom = room; import('./friends-race.js').then(m => { if (room !== mineRoom || group) return; group = m.makeFriendRace({ ctx, me: () => id, people, tell, lookUp, say, paint: () => paint(), clock }); paint(); }).catch(e => console.warn('friends: no races', e.message)); };
  const tooMuch = p => { if (p.guard.bad > 200) { console.warn('friends: dropped a noisy connection'); room.drop(p.id, 'noise'); } };
  const place = (pid, b) => { const p = people.get(pid); if (!p) return; const now = clock(); if (!p.guard.pos(now) || !unpack(b, raw)) { p.guard.bad++; return tooMuch(p); } p.track.push(raw, now); };
  // a horn from down the street, quieter the farther it is
  const heardHonk = (p, horn) => { const now = clock(), l = p.track.last, A = C.audio; if (!l || now - p.honked < 1 || !A?.on || !A.context || !A.master) return; p.honked = now; const d = Math.hypot(l.x - me.x, l.z - me.z); if (d > 160) return; const g = A.context.createGain(); g.gain.value = .8 / (1 + d / 18); g.connect(A.master); if (honk({ on: true, context: A.context, master: g }, horn)) setTimeout(() => g.disconnect(), 3000); else g.disconnect(); };
  play.on('horn', d => { if (people.size && KNOWN.horns.includes(d?.id)) { const now = clock(); if (now - honkAt > 1) { honkAt = now; tell('honk', { horn: d.id }); } } });

  // ---- joining and leaving ----
  const link = () => { const u = new URL(location.href); u.search = ''; u.hash = ''; u.searchParams.set('drive', code); if (real && LOCAL) u.searchParams.set('net', 'real'); return u.href; };
  const address = on => { const u = new URL(location.href); on ? u.searchParams.set('drive', code) : u.searchParams.delete('drive'); u.searchParams.delete('friends'); try { history.replaceState(history.state, '', u); } catch { /* a page that cannot change its address */ } };
  const WHY = { full: 'That drive is full. Six people is the most.', shut: 'That drive is closed to new people. Ask them to let you in.', taken: 'That code is taken. Try again.', down: 'The meeting place did not answer. Check your internet and try again.' };
  let again = 0;
  const enter = (want, fresh) => { leave(true); code = want; id = newId(); state = 'joining'; note = ''; door = true; made = fresh; let signal; const db = typeof SCORE_DB === 'object' ? SCORE_DB : null;
    try { if (real && !db?.key) throw new Error('no meeting place'); signal = makeSignal(code, { local: !real, db }); } catch (e) { console.warn('friends:', e.message); state = 'out'; note = WHY.down; paint(); return; }
    room = makeRoom({ code, id, fresh, signal, ice: real ? STUN : [], hooks: { open: arrive, close: depart, pos: place, event, bad: pid => { const p = people.get(pid); if (p) { p.guard.bad += 5; tooMuch(p); } },
      ready: () => { if (state === 'joining') { state = 'in'; address(true); setTimeout(() => { if (room && !people.size && !made && !note) { note = 'Nobody answered yet. Check the code, or wait here for them.'; paint(); } }, 9000); } paint(); },
      refused: why => { if (why === 'taken' && made && again++ < 3) { enter(newCode(), true); return; } leave(true); note = WHY[why]; paint(); }, trouble: () => { note = 'One person could not be reached. Some home and phone networks block a straight connection.'; say('One friend could not be reached', 3000); paint(); }, down: () => { if (people.size) { note = 'Nobody new can join right now, but you can keep driving together.'; paint(); } else { leave(true); note = WHY.down; paint(); } } } });
    cars.warm(); timer = setInterval(beat, 1000 / POS_RATE); loadGroup(); paint(); };
  const leave = quiet => { if (!room) return; race?.end(true); { const g = group; group = null; g?.stop(); } room.leave(); room = null; clearInterval(timer); timer = 0; for (const pid of [...people.keys()]) { const p = people.get(pid); people.delete(pid); play.pins.delete('friend:' + pid); if (p.look) cars.remove(p.look); } ask = null; state = 'out'; giveBack(); if (!quiet) { address(false); code = ''; note = ''; say('You left the drive', 1800); } paint(); };
  // ---- crashes. Each game works out its own car's half of a crash and sends the other half over, so both cars are knocked even when only one screen saw them touch.
  // Nobody can be bumped in a menu, on a boat, before a race starts, or in a mission of their own, and two cars that appear on top of each other have to part first.
  const ghost = () => !!(mine.soft || hud.paused || me.frozen || ctx.boats?.riding || T()?.cardOpen || (play.busy && !race?.driving && !group?.live));
  const bump = {}, theirs = {}; let wasX = NaN, wasZ = NaN;
  const knocked = (p, vx, vz) => { const s = C.physics.s, l = Math.hypot(vx, vz) || 1; s.yawRate += twist(s, p.pose.x - s.x, p.pose.z - s.z, vx, vz); s.vx += vx; s.vz += vz; const fast = Math.hypot(s.vx, s.vz); if (fast > 48) { s.vx *= 48 / fast; s.vz *= 48 / fast; }
    p.hitAt = clock(); p.kx = -vx; p.kz = -vz; C.physics.events.push({ type: 'hit', x: (s.x + p.pose.x) / 2, z: (s.z + p.pose.z) / 2, nx: vx / l, nz: vz / l, power: l }); };
  const crashes = now => { const s = C.physics.s, jumped = !(Math.hypot(s.x - wasX, s.z - wasZ) < 8), off = ghost(); wasX = s.x; wasZ = s.z;
    for (const p of people.values()) { const q = p.pose; if (jumped || off || !p.seen || q.flags & (FLAG.ghost | FLAG.away) || now - p.track.heard > 1) { p.apart = false; continue; }
      if (!p.apart) { p.apart = Math.hypot(s.x - q.x, s.z - q.z) > 5; continue; } if (!contact(s, q, bump)) continue;
      const fresh = now - p.hitAt < .25; theirs.vx = q.vx + (fresh ? p.kx : 0); theirs.vz = q.vz + (fresh ? p.kz : 0); // they have been pushed as well, though their game has not said so yet
      const j = shove(s, theirs, bump); s.x += bump.nx * bump.pen * .6; s.z += bump.nz * bump.pen * .6; if (j <= 0) continue;
      if (j > 1 && now - p.hitAt > .35) { knocked(p, bump.nx * j, bump.nz * j); tell('hit', { vx: +(-bump.nx * j).toFixed(2), vz: +(-bump.nz * j).toFixed(2) }, p.id); sendT = 0; beat(); } else { s.vx += bump.nx * j; s.vz += bump.nz * j; } } };
  const heardHit = (p, d) => { const l = p.track.last, now = clock(); if (ghost() || !p.seen || !l || now - p.hitAt < .35 || Math.hypot(l.x - me.x, l.z - me.z) > 16) return; const k = Math.min(1, HARDEST / (Math.hypot(d.vx, d.vz) || 1)); knocked(p, d.vx * k, d.vz * k); };
  // Far away, a car is shown a moment late, which is smooth. Close by it is shown where it is right now, or a crash would be with thin air, and small corrections are eased in.
  const settle = (p, now, dt) => { const q = p.pose, r = p.raw, far = Math.hypot(q.x - me.x, q.z - me.z); if (!p.track.sample(now, r, DELAY * Math.max(0, Math.min(1, (far - 25) / 40)))) return; const go = r.speed > 0 ? dt : 0, x = q.x + r.vx * go, z = q.z + r.vz * go, k = !p.seen || Math.hypot(r.x - x, r.z - z) > 6 ? 1 : 1 - Math.exp(-14 * dt);
    q.x = x + (r.x - x) * k; q.z = z + (r.z - z) * k; q.y += (r.y - q.y) * Math.min(1, k * 1.5); q.heading = wrap(q.heading + wrap(r.heading - q.heading) * k); q.steer = r.steer; q.speed = r.speed; q.flags = r.flags; q.vx = r.vx; q.vz = r.vz; };
  const setDoor = (open, heard) => { door = open; room?.setDoor(open); if (!heard) tell('door', { open }); paint(); };
  // About 12 times a second while moving, twice a second while parked. This has its own timer because the game stops while a menu is open.
  const beat = () => { if (!room) return; const now = clock(); if (!people.size) return; const away = doc.hidden || hud.paused, still = Math.hypot(me.x - sentAt.x, me.z - sentAt.z) < .02 && Math.abs(wrap(me.heading - sentAt.heading)) < .004; if ((away || still) && now - sendT < .45) return; sendT = now; sentAt.x = me.x; sentAt.z = me.z; sentAt.heading = me.heading;
    const s = C.physics.s, stop = away ? 0 : 1; raw2.x = me.x; raw2.y = me.y; raw2.z = me.z; raw2.vx = s.vx * stop; raw2.vz = s.vz * stop; raw2.heading = me.heading; raw2.steer = me.steer; raw2.turn = s.yawRate * stop; raw2.flags = (me.braking ? FLAG.brake : 0) | (me.reversing ? FLAG.reverse : 0) | (me.airborne ? FLAG.air : 0) | (me.drifting ? FLAG.drift : 0) | (away ? FLAG.away : 0) | (away || ghost() ? FLAG.ghost : 0); room.sendPos(pack(raw2, seq = seq + 1 & 65535, performance.now(), buf));
    if (now - drawnAt > .6) { drawnAt = now; if (ctx.menu?.screen === 'map') ctx.menu.map.repaint?.(); else if (ctx.menu?.screen === 'friends') people2(); } };
  const raw2 = {}; let drawnAt = 0;
  play.on('car', () => { if (room) { own = ''; chose = true; } tell('me', myCar()); }); let mineWas = '', mineT = 0;
  doc.addEventListener('visibilitychange', () => { if (room && !doc.hidden) room.wake(); }); addEventListener('pagehide', () => leave(true));

  // ---- one question for everybody ----
  let ask = null, askNo = 0, byNumber = null, lastAsk = -99, boost = 0;
  const lookUp = n => { if (!byNumber) { byNumber = new Map(); for (const it of T().bank.items) if (it.wrong.length === 3 && it.short) byNumber.set(questionNumber(it.q), it); } return byNumber.get(n); };
  const calm = () => !play.busy || play.busy === 'friends-race';
  const askAll = quiet => { const t = T(), now = clock(); if (!people.size || !t?.gates) return false; if (!calm()) { if (!quiet) say('Finish what you are doing first'); return false; } if (now - lastAsk < 12 || ask) { if (!quiet) say('Give the last question a moment'); return false; } let it = null; for (let i = 0; i < 6 && !it; i++) { const q = t.question({ short: true }); it = q && lookUp(questionNumber(q.q)); } if (!it) return false;
    const d = { n: Math.floor(Math.random() * 4294967296), q: questionNumber(it.q) }; tell('ask', d); runAsk(d, it, 'You'); return true; };
  const heardAsk = (p, d) => { const it = lookUp(d.q); if (!it || ask || !calm() || (ctx.menu?.screen && ctx.menu.screen !== 'friends') || clock() - lastAsk < 5) return; if (ctx.menu?.screen === 'friends') ctx.menu.close(); runAsk(d, it, p.name); };
  // the options are mixed by the question's number, so they stand in the same order for everybody
  const runAsk = async (d, it, who) => { const t = T(), a = ask = { n: d.n, id: it.id, winner: '', done: false }, q = t.bank.make(it, seeded(d.q % 4294967296 | 0)); lastAsk = clock(); say(who === 'You' ? 'First right answer gets a boost' : `${who} asked everybody a question`, 2600);
    let r = null; for (let i = 0; i < 12 && ask === a; i++) { r = await t.gates({ question: q, seconds: 40, optional: true, title: 'Group question' }); if (!(r.canceled && r.time === 0)) break; await new Promise(go => setTimeout(go, 1000)); } if (ask === a) ask = null; lastAsk = clock(); };
  play.on('answer', e => { const a = ask; if (!a || a.done || e.id !== a.id) return; a.done = true; tell('ans', { n: a.n, ok: !!e.right }); if (!e.right) return; if (a.winner) { say('Right, but ' + a.winner + ' was first', 2200); return; } a.winner = 'you'; boost = 2.6; say('First! Boost!', 1800); });
  const heardAns = (p, d) => { const a = ask; if (!a || a.n !== d.n || a.winner || !d.ok) return; a.winner = p.name; say(p.name + ' got it first', 2000); };

  // ---- a race to a place in town, along whatever streets you like ----
  let race = null;
  const goals = () => (ctx.menu?.map?.places || []).filter(p => Math.hypot(p.gx - me.x, p.gz - me.z) > 220).sort((a, b) => Math.hypot(a.gx - me.x, a.gz - me.z) - Math.hypot(b.gx - me.x, b.gz - me.z));
  const spot = to => ctx.menu?.map?.places.find(p => p.slug === to), free = () => !play.busy && !(ctx.cops?.stars > 0);
  const startRace = to => { const p = spot(to), o = {}; if (!p || !people.size || race || group?.busy) return false; if (!free()) { say('Finish what you are doing first'); return false; } if (!graph?.near(me.x, me.z, o) || o.d > 60) { say('Get back to a street first'); return false; }
    const d = { n: Math.floor(Math.random() * 4294967296), to, x: +o.x.toFixed(2), z: +o.z.toFixed(2), heading: +wrap(o.heading).toFixed(4) }; if (!tell('race', d)) return false; runRace(d, p, true); return true; };
  const heardRace = (p, d) => { const to = spot(d.to); if (!to || race || Math.hypot(to.gx - d.x, to.gz - d.z) < 120) return tell('quit', { n: d.n }, p.id); const o = {}; if (!graph?.near(d.x, d.z, o) || o.d > 30) return tell('quit', { n: d.n }, p.id); const m = ctx.menu; if (!free() || (m?.screen && m.screen !== 'friends' && m.screen !== 'pause')) { say(`${p.name} started a race to ${to.name}`, 2600); tell('quit', { n: d.n }); return; } if (m?.screen) m.close(); runRace(d, to, false); };
  const runRace = (d, to, starter) => {
    play.busy = 'friends-race'; H?.brief(null); const cops = ctx.cops?.enabled; ctx.cops?.clear?.(); if (ctx.cops) ctx.cops.enabled = false; try { T()?.cancel?.(); } catch { /* nothing up */ } ctx.menu.map.stop();
    const all = [id, ...people.keys()].sort(), i = all.indexOf(id), back = Math.floor(i / 2) * 6, side = (i % 2 ? 1 : -1) * 1.1, s = Math.sin(d.heading), c = Math.cos(d.heading); C.placeAt(d.x - s * back + c * side, d.z - c * back - s * side, d.heading); C.freeze(true);
    const inIt = new Set(people.keys()), times = new Map(), flag = fx?.add(fx.beacon(to.gx, to.gz, 14, '#ffd60a', 'Finish')); const t0 = clock() + 3.6; let t = -3.6, shown = 9, route = 0, asked = !starter, meHome = false; play.pins.set('friends-race', { x: to.gx, z: to.gz, color: '#ffd60a', shape: 'ring', edge: true }); H?.show('Race to ' + to.name); H?.pips([]); H?.step('Get ready');
    const release = () => { if (play.busy === 'friends-race') play.busy = null; if (ctx.cops && cops != null) ctx.cops.enabled = cops; C.freeze(false); H?.hide(); play.route = null; play.pins.delete('friends-race'); if (flag) fx.remove(flag); };
    const over = quiet => { if (race !== self) return; if (!meHome) { release(); if (ask) { ask = null; T()?.cancel?.(); } } race = null; if (!quiet && !meHome) say('Race over', 2200); paint(); };
    const self = race = { n: d.n, end(quiet) { if (!meHome) tell('quit', { n: d.n }); over(quiet); }, get driving() { return !meHome; },
      gone(pid) { inIt.delete(pid); if (meHome && !inIt.size) over(true); else if (!inIt.size && !times.size && !meHome) { say('Everybody else left the race', 2400); over(true); } },
      home(pid, e) { if (e.n !== d.n || !inIt.has(pid) || t < 3) return; inIt.delete(pid); times.set(pid, e.ms); const p = people.get(pid), n = [...times.values()].filter(v => v < e.ms).length + 1; say(`${p.name} came ${nth(n)}`, 2400); if (meHome && !inIt.size) over(true); },
      step(dt) { t = clock() - t0; if (meHome) { if (t > RACE_TIME) over(true); return; }
        if (t < 0) { const k = Math.ceil(-t); if (k < shown && k <= 3) { shown = k; say(String(k), 900); } return; } if (shown) { shown = 0; C.freeze(false); say('Go!', 900); }
        const far = Math.hypot(me.x - to.gx, me.z - to.gz); if ((route -= dt) <= 0) { route = 1; try { play.route = graph.route(me.x, me.z, to.gx, to.gz, { heading: me.heading }); } catch { play.route = null; } let ahead = times.size; for (const pid of inIt) { const l = people.get(pid)?.track.last; if (l && Math.hypot(l.x - to.gx, l.z - to.gz) < far) ahead++; } H?.step(`${nth(ahead + 1)} of ${inIt.size + times.size + 1}, ${Math.round(far / 10) * 10} m to go`); }
        H?.clock(Math.max(0, RACE_TIME - t), false); if (!asked && t > 5) { asked = true; askAll(true); }
        if (far < 18) { const ms = Math.round(Math.max(3, t) * 1000); tell('home', { n: d.n, ms }); times.set(id, ms); const n = [...times.values()].filter(v => v < ms).length + 1; meHome = true; release(); if (ask) { ask = null; T()?.cancel?.(); } const coins = PRIZE[n - 1] || 10; play.earn(coins, 'friends'); say(n === 1 ? `You won! +${coins} coins` : `You came ${nth(n)}. +${coins} coins`, 4200); if (n === 1) { mine.won = (mine.won || 0) + 1; play.keep(); } if (!inIt.size) over(true); } else if (t > RACE_TIME) over(); } };
    paint();
  };

  // ---- the chip under the round map, and quick words on keys 1 to 6 ----
  const chip = doc.createElement('button'); chip.type = 'button'; chip.className = 'fr-chip'; chip.hidden = true; hud.el.append(chip); let chipKey = '';
  const toScreen = () => { if (ctx.menu?.screen || T()?.asking || T()?.cardOpen) return; hud.setPaused(true); if (ctx.menu.screen !== 'pause') ctx.menu.open('pause'); ctx.menu.open('friends'); };
  chip.addEventListener('click', toScreen);
  const drawChip = () => { const racing = !!race?.driving || !!group?.live, key = room ? code + racing + [...people.values()].map(p => p.name + p.color).join() : ''; if (key === chipKey) return; chipKey = key; chip.hidden = !room; ctx.car.input.el.classList.toggle('chipped', !!room); if (!room) return; chip.innerHTML = `<span>${people.size ? 'Drive ' + esc(showCode(code)) : 'Waiting at ' + esc(showCode(code))}</span>${[...people.values()].map(p => `<span><i style="background:${p.color}"></i>${esc(p.name || 'Joining')}</span>`).join('')}${racing ? '' : `<em>${people.size ? 'Race them' : 'Send the code'}<b>O</b></em>`}`; chip.setAttribute('aria-label', `Driving with ${people.size} friend${people.size === 1 ? '' : 's'}. Code ${code.split('').join(' ')}. Open the friends screen to race`); };
  let quick = 0; const react = n => { const now = clock(); if (!people.size || now - quick < 1) return; quick = now; tell('say', { say: n }); say('You: ' + REACTIONS[n], 1200); };
  addEventListener('keydown', e => { if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || ctx.menu?.screen || hud.paused || T()?.cardOpen) return; if (!room) { if (e.code === 'KeyO' && !play.busy) toScreen(); return; } const m = /^(?:Digit|Numpad)([1-6])$/.exec(e.code); if (m) react(+m[1] - 1); else if (e.code === 'KeyO') toScreen(); });

  // ---- the screen in the menu ----
  let body = null, letters = '';
  const status = p => { const l = p.track.last; if (!p.name || !l) return 'Joining'; if (clock() - p.track.heard > 3) return 'Lost for a moment'; if (l.flags & FLAG.away) return 'In a menu or away'; const d = Math.hypot(l.x - me.x, l.z - me.z); return d < 160 ? Math.round(d * 3.281 / 10) * 10 + ' ft away' : (d / 1609.3).toFixed(1) + ' mi away'; };
  const row = p => `<li><i style="background:${p.color}"></i>${esc(p.name || 'Somebody')}<small data-who="${p.id}">${status(p)}</small></li>`;
  const people2 = () => { for (const p of people.values()) { const el = body?.querySelector(`[data-who="${p.id}"]`), t = status(p); if (el && el.textContent !== t) el.textContent = t; } };
  const btn = (act, label, more = '', cls = '') => `<button type="button" class="btn ${cls}" data-fr="${act}" data-k="fr:${act}" ${more}>${label}</button>`;
  const html = () => {
    const pad = [...(navigator.getGamepads?.() || [])].some(p => p?.connected);
    if (!room) return `<p>Everybody drives the same town in their own car. Up to ${MAX_PLAYERS} people. You can crash into each other, too.</p>
<p class="note"><b>Before you join:</b> the people you drive with connect straight to your device and can see your internet address. Only drive with people you know.</p>
<form class="fr-form"><label>Your nickname, which the others see<input type="text" name="nick" data-k="fr:nick" maxlength="20" autocomplete="off" spellcheck="false" value="${esc(nickname())}"></label>
<div class="fr-two"><section><h2>${code ? 'You are invited' : 'Have a code?'}</h2><label>Eight-letter code<input class="code" type="text" name="code" data-k="fr:code" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(code && showCode(code))}"></label>${pad ? `<div class="fr-keys" role="group" aria-label="Letters for the code">${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(l => `<button type="button" class="btn" data-fr="letter" data-v="${l}" data-k="fr:l${l}">${l}</button>`).join('')}<button type="button" class="btn" data-fr="erase" data-k="fr:erase">Erase</button></div>` : ''}<button class="btn go" data-k="fr:join" ${code ? 'data-first' : ''}>Join the drive</button></section>
<section><h2>Start a drive</h2><p>You get a code to send to your friends.</p>${btn('new', 'Start a drive', code ? '' : 'data-first', 'sun')}</section></div></form><p role="status" class="${note ? 'note' : ''}" data-note>${esc(note)}</p>`;
    const some = people.size > 0, list = race ? [] : goals().filter(p => Math.hypot(p.gx - me.x, p.gz - me.z) < 1500);
    const picks = list.length > 8 ? Array.from({ length: 8 }, (_, i) => list[Math.floor(i * (list.length - 1) / 7)]) : list;
    return `<div class="row"><span class="fr-code" aria-label="Code ${code.split('').join(' ')}">${esc(showCode(code))}</span>${btn('copy', 'Copy the link')}${navigator.share ? btn('share', 'Send the link') : ''}</div><p role="status" class="${note ? 'note' : 'meta'}" data-note>${esc(note || (state === 'joining' ? 'Joining.' : some ? 'You can all keep driving anywhere in town.' : 'Send a friend the code or the link. You can keep driving while you wait.'))}</p>
<button type="button" class="btn go dx-drive" data-fr="drive" data-k="fr:drive" data-first>Keep driving</button>
<ul class="fr-people"><li><i style="background:#d2161e"></i>${esc(nickname())}<small>You</small></li>${[...people.values()].map(row).join('')}</ul>
${some ? `${group && !race ? group.html() : ''}${race ? `<section class="dx-chapter"><h2>Race</h2><div class="row">${race.driving ? btn('norace', 'Leave the race') : '<p>The others are still on their way.</p>'}</div></section>` : `<section class="dx-chapter"><h2>Race to a place</h2><p>Everybody lines up where you are. Take any streets you like.</p><div class="row">${picks.map(p => `<button type="button" class="btn" data-fr="race" data-v="${esc(p.slug)}" data-k="fr:race:${esc(p.slug)}">${esc(p.name)}</button>`).join('')}</div></section>`}` : ''}
<section class="dx-chapter"><h2>Your car for this drive</h2><p>Any of these is free while you drive together.</p><div class="row">${[...new Set([own || play.save.car, ...LOANERS])].map(c => { const by = others().find(o => o.car === c); return `<button type="button" class="btn" data-fr="car" data-v="${c}" data-k="fr:car${c}" aria-pressed="${c === me.car}" ${by && c !== me.car || play.busy ? 'disabled' : ''}>${esc(carName(c))}${c === me.car ? ' (yours)' : by ? ` (${esc(by.name)})` : ''}</button>`; }).join('')}</div></section>
${some ? `<section class="dx-chapter"><h2>Say something</h2><div class="row">${REACTIONS.map((t, i) => `<button type="button" class="btn" data-fr="say" data-v="${i}" data-k="fr:say${i}">${t}</button>`).join('')}</div>${hud.el.classList.contains('touch') ? '' : '<p class="meta">While driving, keys 1 to 6 do the same. O opens this screen.</p>'}</section>
<section class="dx-chapter"><h2>Trivia together</h2><p>Everybody gets the same question on the street ahead. The first right answer gets a boost.</p><div class="row">${btn('ask', 'Ask everybody a question')}</div></section>
` : ''}
<div class="row">${btn('crash', mine.soft ? 'Turn crashes on' : 'Turn crashes off')}${btn('door', door ? 'Close to new people' : 'Let new people in')}${btn('leave', 'Leave the drive')}</div>`;
  };
  const paint = () => { drawChip(); if (!body) return; const at = body.contains(doc.activeElement) ? doc.activeElement.dataset.k : '', typed = {}; for (const i of body.querySelectorAll('input')) typed[i.name] = i.value; const top = body.scrollTop; body.innerHTML = html(); for (const i of body.querySelectorAll('input')) if (i.name in typed && !letters) i.value = typed[i.name]; letters = ''; body.scrollTop = top; if (at || !body.contains(doc.activeElement)) (body.querySelector(`[data-k="${at.replace(/[^\w:-]/g, '')}"]`) || body.querySelector('[data-first]'))?.focus({ preventScroll: true }); };
  const tellNote = t => { note = t; const el = body?.querySelector('[data-note]'); if (el) { el.textContent = t; el.className = 'note'; } };
  const keepName = () => { const v = cleanName(body.querySelector('[name=nick]').value); if (!v) { tellNote('Type a nickname first. Use letters and numbers.'); body.querySelector('[name=nick]').focus(); return false; } if (v !== nickname()) { mine.name = v; play.keep(); } return true; };
  const go = () => { if (!keepName()) return; const c = cleanCode(body.querySelector('[name=code]').value); if (!isCode(c)) { tellNote('A code is eight letters.'); body.querySelector('[name=code]').focus(); return; } again = 0; enter(c, false); };
  const acts = {
    new: () => { if (keepName()) { again = 0; enter(newCode(), true); } }, letter: v => { const i = body.querySelector('[name=code]'); if (cleanCode(i.value).length < CODE) i.value += v; }, erase: () => { const i = body.querySelector('[name=code]'); i.value = i.value.slice(0, -1); },
    drive: () => ctx.menu.close(), leave: () => leave(), crash: () => { mine.soft = !mine.soft; play.keep(); note = mine.soft ? 'Nobody can bump your car now, and you cannot bump theirs.' : 'You can crash into each other again.'; paint(); }, door: () => setDoor(!door), say: v => react(+v), car: v => { if (play.busy) return; chose = true; borrow(v); }, ask: () => { ctx.menu.close(); askAll(); }, race: v => { ctx.menu.close(); startRace(v); }, norace: () => race?.end(), fg: v => group?.act(v),
    copy: () => { const u = link(), bad = () => tellNote(u); try { navigator.clipboard.writeText(u).then(() => tellNote('Copied. Send it to a friend.'), bad); } catch { bad(); } }, share: () => { navigator.share({ title: 'Drive around Quahog with me', url: link() }).catch(() => {}); } };
  const screen = () => ({ title: 'Drive with friends', html: '', bind: b => { body = b; body.innerHTML = html(); body.onclick = e => { const el = e.target.closest('[data-fr]'); if (el) acts[el.dataset.fr]?.(el.dataset.v); }; body.addEventListener('submit', e => { e.preventDefault(); go(); }); }, leave: () => { if (body) body.onclick = null; body = null; } });

  // ---- every frame, only while in a drive ----
  const update = dt => {
    if (!room) return; const now = clock(); sortCars(now); cars.begin(); let built = false;
    if ((mineT -= dt) <= 0) { mineT = 2; const m = JSON.stringify(myCar()); if (m !== mineWas) { mineWas = m; if (people.size) tell('me', myCar()); } }
    for (const p of people.values()) {
      if (p.want && !built && now > p.wantAt) { built = true; p.wantAt = now + 2; const w = p.want; p.want = null; try { if (p.look) p.look.dress(w.car, w.paint); else p.look = cars.add(w.name, w.car, w.paint, p.color); } catch (e) { console.warn('friends: no car for ' + w.car, e); } } // one car a frame at most
      const l = p.track.last; if (!l || !p.look) continue; const q = p.pose; settle(p, now, dt); cars.draw(p.look, q, dt); p.pin.x = q.x; p.pin.z = q.z; if (!p.seen) { p.seen = true; play.pins.set('friend:' + p.id, p.pin); } }
    crashes(now); cars.end(); race?.step(dt); group?.update(); drawChip(); const hide = !!T()?.cardOpen; if (!hide && chip.hidden) chip.hidden = false; else if (hide && !chip.hidden) chip.hidden = true;
    if (boost > 0) { boost -= dt; const s = C.physics.s, top = C.spec.topSpeed * .95; if (!me.frozen && s.forward > 1 && s.speed < top) { s.vx += Math.sin(s.heading) * 9 * dt; s.vz += Math.cos(s.heading) * 9 * dt; } }
  };
  const api = {
    get crew() { return group ? [...people.values()].filter(p => p.name).length : 0; }, askRace: c => group?.propose(c),  // races.js: Enter at a race start asks everybody
    enabled: true, screen, show: () => { if (!play.busy || room) toScreen(); }, invited: !!code || url.searchParams.has('friends'), update, cars, get me() { return id; }, get code() { return room ? code : ''; }, get racing() { return !!race?.driving || !!group?.live; }, get group() { return group; }, get active() { return !!room; },
    players: () => [...people.values()].filter(p => p.name && p.track.last).map(p => { const l = p.pose; return { id: p.id, name: p.name, x: l.x, z: l.z, heading: l.heading, speed: l.speed || 0 }; }),
    dots: () => [...people.values()].filter(p => p.name && p.track.last).map(p => ({ name: p.name, color: p.color, x: p.track.last.x, z: p.track.last.z })),
    send: (type, data) => type === 'item' && people.size > 0 && myItems(clock()) && tell('item', data), on: (type, fn) => { if (!listeners.has(type)) listeners.set(type, new Set()); listeners.get(type).add(fn); return () => listeners.get(type).delete(fn); },
    sub: () => room ? people.size ? `Code ${showCode(code)}, ${people.size + 1} driving` : `Code ${showCode(code)}, waiting for friends` : 'Multiplayer: up to 6 people in one town', quit: () => { if (group?.quit()) return true; if (!race?.driving) return false; race.end(true); say('You left the race', 1800); return true; }, askAll, startRace, leave };
  const myItems = (() => { let left = 5, at = 0; return now => { left = Math.min(5, left + (now - at) * 1.5); at = now; if (left < 1) return false; left--; return true; }; })();
  return api;
};
