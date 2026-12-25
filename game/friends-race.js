// Races on a course between friends in the same drive, and "Bring everyone here". friends.js loads this file when a drive begins, so solo play never pays for it.
// The rules (who is asked, who is where, when it is over) are in friends-race-rules.js. The driving itself is races.js, with the rivals and the records left out.
// makeFriendRace(kit) -> { heard(person, e, data), came(id), gone(id, left), update(), html(), act(name, value), quit(), stop(), live, busy, heats }
import { COURSES, MEDALS, ORDINAL } from './races-data.js';
import { makeHeats, OFFER } from './friends-race-rules.js';
import { questionNumber } from './friends-net.js';
import { seeded } from './trivia-bank.js';

const PAY = [0, .27, .42, .6], COME = 20, esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);     // the coins of a solo race you have already won
const CSS = `
.mis-top .fg-card{z-index:3}.mis-top .fg-card.up{bottom:auto;top:calc(max(env(safe-area-inset-top),var(--u)*.8) + var(--u)*1)}.mis-top .fg-card[hidden]{display:none}
.hud.touch.carded :is(.fixer,.hint,.sight,.slot-question){visibility:hidden}@media (orientation:landscape){.hud.touch.carded .msg{top:44%}}@media (orientation:portrait) and (max-width:700px){.hud.touch.carded .goals{visibility:hidden}}
.fg-table{width:100%;margin-top:calc(var(--u)*.8);border-collapse:collapse;text-align:left;font:700 max(14px,calc(var(--u)*1.25))/1.3 "Libre Franklin",system-ui,sans-serif}
.fg-table th,.fg-table td{padding:.35em .5em;border-top:2px solid #111;overflow-wrap:anywhere}.fg-table thead th{border:0;font-size:.85em}.mis-top.touch .fg-table thead th{font-size:max(var(--min,13px),.85em)}.fg-table .me{background:#ffd60a}.fg-table td:nth-child(n+3),.fg-table th:nth-child(n+3){text-align:right;white-space:nowrap}
@media (orientation:landscape) and (max-height:520px){.mis-top.touch .mis-sheet:has(.fg-list) .mis-medal{display:none}.mis-top.touch .fg-table td{padding-block:.15em}}
.mis-sheet .mis-btns button:disabled{opacity:.55;cursor:default}`;

export const makeFriendRace = ({ ctx, me, people, tell, lookUp, say, paint, clock }) => {
  const { play, car: C } = ctx, car = C.state, R = ctx.races, H = ctx.missions?.fx?.hud, T = () => ctx.trivia, doc = document, hud = ctx.look.hud; if (!R || !H) return null;
  if (!doc.getElementById('fg-css')) { const s = doc.createElement('style'); s.id = 'fg-css'; s.textContent = CSS; doc.head.append(s); }
  const names = new Map(), nameOf = id => id === me() ? 'You' : people.get(id)?.name || names.get(id) || 'Somebody', course = c => { const d = COURSES[c], k = d && R.spots.some(s => s.id === d.id) && R.courseOf(d.id); return k ? { goal: k.goal, par: k.par } : null; };
  const named = () => [...people.values()].filter(p => p.name).map(p => p.id);
  let sheet = null, call = null, calledAt = -99, told = 0, paid = 0;                                                    // sheet: my results are up. call: somebody wants me next to them

  // may a card come up now? 'no' while a mission or a race runs, 'wait' while a question, a chase, or another menu is up
  const when = () => play.busy || ctx.first?.active ? 'no' : T()?.busy || T()?.cardOpen || ctx.cops?.stars > 0 || (H.open && !sheet) || (ctx.menu?.screen && ctx.menu.screen !== 'friends') ? 'wait' : 'yes';
  const closeSheet = () => { if (!sheet) return; sheet = null; H.endOff(); C.freeze(false); };

  const heats = makeHeats({ me, now: clock, people: named, tell, course, on: {
    invite: () => { told = 0; look(); }, close: why => { if (why === 'off' || why === 'gone') say('That race was called off', 2200); else if (why === 'without') say('They started without you', 2200); },
    nobody: () => say('Nobody can race right now', 2400), change: () => { look(); drawSheet(); paint(); },
    begin: h => go(h), home: r => { if (heats.live) say(`${nameOf(r.id)} finished ${ORDINAL[heats.place(r.id)]}`, 2200); }, gone: r => { if (heats.live && people.has(r.id)) say(`${nameOf(r.id)} left the race`, 2000); },
    late: () => { const r = R.run; R.quit(); say('Time is up', 2600); if (r?.group) results(r); }, over: () => { settleUp(); drawSheet(); } } });

  // ---- the questions: picked once by whoever starts, then the same for everybody at the same spots, with the answers in the same order ----
  const fits = it => it.q.length <= 110 && [it.a, ...it.wrong].every(o => String(o).length <= 32);
  const pick = d => { const out = []; for (let i = 0; i < d.ask.length; i++) { let n = 0; for (let k = 0; k < 14 && !n; k++) { const q = T().question({ short: true, level: d.level === 'Easy' ? 2 : undefined }), m = q && questionNumber(q.q), it = m && lookUp(m); if (it && !out.includes(m) && fits(it)) n = m; } if (n) out.push(n); } return out; };
  const made = n => { const it = lookUp(n), q = it && T().bank.make(it, seeded(n % 4294967296 | 0)); return q && q.q.length <= 140 && q.options.every(o => String(o).length <= 40) ? q : null; };

  // ---- the race ----
  const go = h => { closeSheet(); call = null; paid = 0; for (const id of h.ids) names.set(id, nameOf(id)); if (play.busy) { heats.quit(); return; } if (ctx.menu?.screen) ctx.menu.close(); const id = COURSES[h.c].id;
    const group = { slot: h.ids.indexOf(me()), size: h.ids.length, asks: h.q.map(made), left: () => h.go - clock(), time: () => Math.max(0, clock() - h.go), place: () => heats.place(me()), move: heats.move, results,
      home: (time, right) => { heats.home(time, right); settleUp(); }, gone: () => { if (heats.quit()) say('You left the race', 1800); } };
    if (!R.start(id, false, false, group)) { heats.quit(); return; } ctx.settle?.().catch?.(() => {}); };
  // coins as soon as you are home, and the difference if a photo finish turns out better for you
  const settleUp = () => { const r = heats.standings().find(r => r.id === me()); if (r?.state !== 'home') return; const medal = Math.max(0, 4 - r.place), coins = Math.round(COURSES[heats.heat.c].pay * PAY[medal]) + (medal ? 0 : 5); if (coins > paid) { play.earn(coins - paid, 'friends'); paid = coins; play.keep(); } };

  // ---- the results, which keep up while the others come in ----
  const results = r => { const at = heats.standings().find(o => o.id === me()); if (!at) return; const d = r.def, home = at.state === 'home', medal = home ? Math.max(0, 4 - at.place) : 0; C.freeze(true); sheet = { key: '' };
    H.end({ head: !home ? 'Out of time' : at.place === 1 ? 'You won!' : `${ORDINAL[at.place]} place`, sub: `${d.title}, with friends`, medal, medalName: medal ? MEDALS[medal] : home ? `${ORDINAL[at.place]} place` : 'Did not finish', stats: [['Coins', '+' + paid]], notes: [], titles: [], missed: r.missed, missedHead: 'Worth another look', perfect: r.asks.length && r.right === r.asks.length ? 'Every arch right.' : '', study: 'Read about it', buttons: [['Keep driving', closeSheet], ['Race again', again]] });
    const t = doc.createElement('div'); t.className = 'fg-list'; t.setAttribute('aria-live', 'polite'); H.top.querySelector('.mis-end .mis-stats')?.after(t); drawSheet(); };
  const drawSheet = () => { if (!sheet) return; const end = H.top.querySelector('.mis-end'), t = end?.querySelector('.fg-list'); if (!t || !heats.heat) return; const h = heats.heat, list = heats.standings(), left = list.filter(r => r.state === 'on').length, wait = !h.over;
    const html = `<table class="fg-table"><thead><tr><th scope="col">Place</th><th scope="col">Driver</th><th scope="col">Time</th>${h.q.length ? '<th scope="col">Right</th>' : ''}</tr></thead><tbody>${list.map(r => `<tr${r.id === h.me ? ' class="me"' : ''}><td>${r.state === 'home' ? ORDINAL[r.place] : ''}</td><td>${esc(nameOf(r.id))}</td><td>${r.state === 'home' ? R.clockOf(r.ms / 1000) : r.state === 'on' ? 'Driving' : r.state === 'lost' ? 'Lost' : 'Did not finish'}</td>${h.q.length ? `<td>${r.r} of ${h.q.length}</td>` : ''}</tr>`).join('')}</tbody></table>${wait && left ? `<p>${left} still driving. They have ${Math.max(0, Math.ceil(heats.limit() - heats.time()))} seconds left.</p>` : ''}`;
    if (html + wait !== sheet.key) { sheet.key = html + wait; t.innerHTML = html; const b = [...end.querySelectorAll('.mis-btns button')][1], coins = end.querySelector('.mis-stats b'); if (b) b.disabled = wait; if (coins) coins.textContent = '+' + paid; } };
  const again = () => { const c = heats.heat?.c; if (!heats.heat?.over) return; closeSheet(); if (heats.offer) heats.answer(true); else propose(COURSES[c].id); };
  const propose = id => { const c = COURSES.findIndex(d => d.id === id); if (c < 0) return false; if (when() === 'no') { say('Finish what you are doing first'); return false; } if (heats.offer) { say('A race is already being set up'); return false; } if (!named().length) { say('Nobody is here to race yet'); return false; } if (!heats.propose(c, pick(COURSES[c]))) { say('That race cannot start right now'); return false; } return true; };

  // ---- bring everyone here ----
  const bring = () => { const t = clock(); if (when() === 'no') { say('Finish what you are doing first'); return; } if (!named().length) return; if (t - calledAt < COME) { say('You just asked. Give them a moment'); return; } calledAt = t; tell('come'); say('Asked everybody to come here', 2400); };
  const jump = () => { const p = people.get(call?.id); call = null; look(); const l = p?.track.last, g = ctx.traffic?.graph, o = {}; if (!l || !g || when() !== 'yes') return; closeSheet(); if (ctx.menu?.screen) ctx.menu.close(); // onto the street by where they really are, behind them, each friend a little farther back
    const back = 8 * (1 + [...people.keys(), me()].filter(i => i !== p.id).sort().indexOf(me())); if (!g.near(l.x, l.z, o)) { say('They are nowhere near a street', 2400); return; } const way = Math.cos(o.heading - l.heading) < 0 && o.d < 6 ? o.heading + Math.PI : o.heading, x = o.x, z = o.z, q = {}; const s = Math.sin(way), c = Math.cos(way);
    const ok = g.near(x - s * back, z - c * back, q) && q.d < 6; C.placeAt(ok ? q.x : x, ok ? q.z : z, ok ? q.heading : o.heading); ctx.settle?.().catch?.(() => {}); say('You are with ' + p.name, 2200); };

  // ---- the card. It is on its own, because the missions clear theirs every frame ----
  const card = doc.createElement('div'); card.className = 'mis-card fg-card'; card.hidden = true; card.setAttribute('role', 'status'); H.top.append(card); let shown = '', main = '', padWas = true;
  const btn = (act, label, first, off) => `<button type="button" data-fg="${act}"${first ? '' : ' class="alt"'}${off ? ' disabled' : ''}>${label}${first && !off ? ' <span aria-hidden="true">(Enter)</span>' : ''}</button>`;
  // what there is to say now: { tag, title, text, buttons: [[act, label, disabled]] } or null. The friends screen shows the same thing.
  const now = () => { const o = heats.offer, d = o && COURSES[o.c], w = when();
    if (o && o.host === me()) { const yes = named().filter(p => o.answers.get(p)); return { tag: 'Race with friends', title: d.title, text: yes.length ? `${yes.map(nameOf).join(', ')} joined.` : 'Asking your friends.', buttons: [['line', 'Start now', !yes.length], ['off', 'Call it off']] }; }
    if (o && o.mine === 'yes') return { tag: 'Race with friends', title: d.title, text: `You are in. ${nameOf(o.host)} is lining everybody up.`, buttons: [['no', 'Change my mind']] };
    if (o && w === 'yes') return { tag: `${nameOf(o.host)} wants to race`, title: `Race? ${d.title}`, text: d.brief, buttons: [['yes', 'Join'], ['no', 'Not now']] };
    if (!o && call && w === 'yes') return { tag: 'Drive with friends', title: `${nameOf(call.id)} wants you there`, text: 'Jump next to them?', buttons: [['jump', 'Jump there'], ['stay', 'Not now']] };
    return null; };
  const look = () => { const o = heats.offer, w = when(); if (sheet && !H.open) closeSheet(); if (call && (clock() > call.until || !people.has(call.id))) call = null;
    if (o && o.host !== me() && !o.mine && !told && w !== 'yes') { told = 1; say(`${nameOf(o.host)} is starting a race`, 2400); } if (o && o.host !== me() && !o.mine && w === 'no') { heats.answer(false); return; } if (o && o.mine === 'yes' && o.host !== me() && w === 'no') { heats.answer(false); return; }
    const v = w === 'no' || T()?.busy || T()?.cardOpen ? null : now(), up = !!H.open, html = v ? `<small>${esc(v.tag)}</small><h3>${esc(v.title)}</h3><p>${esc(v.text)}</p><div class="mis-btns">${v.buttons.map(([a, l, off], i) => btn(a, l, !i && !up && v.buttons.length > 1, off)).join('')}</div>` : '', key = html + up;
    if (key === shown) return; shown = key; main = v && v.buttons.length > 1 && !v.buttons[0][2] ? v.buttons[0][0] : ''; padWas = true; card.hidden = !v; card.classList.toggle('up', up); hud.el.classList.toggle('carded', !!v && !up); H.top.classList.toggle('touch', hud.el.classList.contains('touch')); if (v) { if (!up) H.brief(null); card.innerHTML = html; } };
  const act = (a, v) => { if (a === 'yes') { closeSheet(); heats.answer(true); } else if (a === 'no') heats.answer(false); else if (a === 'line') heats.lineUp(); else if (a === 'off') heats.callOff(); else if (a === 'jump') jump(); else if (a === 'stay') { call = null; look(); } else if (a === 'course') { ctx.menu?.close(); propose(v); } else if (a === 'bring') { ctx.menu?.close(); bring(); } else if (a === 'quit') { ctx.menu?.close(); quit(); } paint(); };
  card.addEventListener('click', e => { const b = e.target.closest('[data-fg]'); if (!b) return; e.stopPropagation(); b.blur(); act(b.dataset.fg); });
  const key = e => { if (card.hidden || !main || H.open || e.repeat || (e.code !== 'Enter' && e.code !== 'NumpadEnter') || hud.paused || ctx.menu?.screen) return; if (doc.activeElement?.tagName === 'BUTTON' && card.contains(doc.activeElement)) return; e.preventDefault(); e.stopImmediatePropagation(); act(main); };
  addEventListener('keydown', key, true);
  const pad = () => { if (card.hidden || !main || H.open) return; let down = false; for (const p of navigator.getGamepads?.() || []) if (p?.connected && p.buttons[0]?.pressed) down = true; if (down && !padWas && Math.abs(car.speed) < 8) act(main); padWas = down; };

  // the part of the friends screen that belongs to this file
  const html = () => { const b = (a, l, v = '', off = false) => `<button type="button" class="btn" data-fr="fg" data-v="${a}${v && ':' + v}" data-k="fr:fg:${a}${v && ':' + v}"${off ? ' disabled' : ''}>${l}</button>`, v = now(), stuck = !!play.busy;
    const race = heats.live ? `<p>You are racing now.</p><div class="row">${b('quit', 'Leave the race')}</div>` : v && heats.offer ? `<p><b>${esc(v.tag)}: ${esc(COURSES[heats.offer.c].title)}</b><br>${esc(v.text)}</p><div class="row">${v.buttons.map(([a, l, off]) => b(a, l, '', off)).join('')}</div>` : `<p>Pick a race. Everybody gets asked, and whoever joins lines up with you. Same gates, same questions, no rivals.</p><div class="row">${R.spots.map(s => b('course', esc(s.def.title), s.id, stuck)).join('')}</div>`;
    return `<section class="dx-chapter"><h2>Race on a course</h2>${race}</section><section class="dx-chapter"><h2>Meet up</h2><p>${call && v ? `${esc(nameOf(call.id))} wants you there.` : 'Everybody gets asked to jump next to you. Nobody moves unless they say yes.'}</p><div class="row">${call && v && !heats.offer ? b('jump', 'Jump there') + b('stay', 'Not now') : b('bring', 'Bring everyone here', '', stuck)}</div></section>`; };

  const heard = (p, e, d) => { if (e === 'come') { if (play.busy) say(`${p.name} wants everybody to come over`, 2200); else { call = { id: p.id, until: clock() + COME }; look(); paint(); } return; } names.set(p.id, p.name); heats.heard(p.id, e, d); };
  const quit = () => { closeSheet(); return heats.live && R.run?.group ? R.quit() : false; };
  const timer = setInterval(() => { heats.tick(); look(); if (sheet && !heats.heat?.over) drawSheet(); }, 250);
  // leaving the drive: out of the race, cards away, nothing left running
  const stop = () => { clearInterval(timer); removeEventListener('keydown', key, true); quit(); call = null; heats.stop(); card.remove(); hud.el.classList.remove('carded'); };
  return { heard, came: heats.came, gone: (id, left) => { const p = people.get(id); if (p?.name) names.set(id, p.name); heats.gone(id, left); look(); }, update: pad, html, act: v => { const [a, x] = String(v).split(':'); act(a, x); }, quit, stop, propose, bring, heats, get live() { return heats.live; }, get busy() { return !!heats.offer || heats.live; }, OFFER };
};
