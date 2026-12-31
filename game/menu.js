// Every menu in the game: title, pause, missions, tape shelf, garage, study record, options, results.
// Plain HTML over the canvas in the study guide's own look. buildMenu(ctx) returns { open(name, data), close(), ask(), update }.
// While a screen is open the game is paused through ctx.look.hud, focus stays inside the screen, and it goes back where it was after.
import { clock } from './collect.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = n => Math.round(n || 0).toLocaleString('en-US');
const VIA = '<p class="via">Clips from the verified GIPHY accounts of <a href="https://giphy.com/family-guy" target="_blank" rel="noopener">Family Guy</a>, <a href="https://giphy.com/foxtv" target="_blank" rel="noopener">FOX TV</a>, and <a href="https://giphy.com/anidom" target="_blank" rel="noopener">AniDom</a></p>';
const MEDAL = ['No medal', 'Bronze', 'Silver', 'Gold'];
// What each car asks for: right answers at a level or harder, then coins. The starter is free.
const GARAGE = { wagon: null, hatch: { level: 1, right: 10, price: 150 }, city: { level: 2, right: 10, price: 250 }, pickup: { level: 2, right: 25, price: 400 }, van: { level: 3, right: 20, price: 600 }, muscle: { level: 4, right: 20, price: 900 }, couch: { level: 5, right: 15, price: 1500 },
  // vehicles from the show ask for what the show is about: different questions about a season gotten right, and sometimes sights, tapes, or medals too
  trike: { price: 200, needs: [{ season: 3, right: 6 }] }, redtoy: { price: 300, needs: [{ season: 21, right: 6 }] }, hybrid: { price: 350, needs: [{ season: 6, right: 8 }] }, icecream: { price: 500, needs: [{ season: 9, right: 8 }] },
  pedalbus: { price: 550, needs: [{ season: 21, right: 12 }, { sights: 10 }] }, rv: { price: 700, needs: [{ season: 4, right: 10 }, { tapes: 4 }] }, sidecar: { price: 800, needs: [{ season: 11, right: 10 }] }, copter: { price: 1000, needs: [{ season: 4, right: 15 }, { season: 20, right: 8 }] },
  heirloom: { price: 1300, needs: [{ season: 19, right: 10 }, { medals: 8 }] }, tank: { price: 2000, needs: [{ season: 5, right: 12 }, { level: 4, right: 30 }] } };
const CONTROLS = [
  ['Steer', 'A D or left and right arrows', 'Left stick or D-pad', 'Steering pad, bottom left'],
  ['Gas', 'W or up arrow', 'Right trigger', 'Gas pedal, bottom right'],
  ['Brake and reverse', 'S or down arrow', 'Left trigger', 'Brake pedal, bottom right'],
  ['Tight turn', 'Hold Space while turning', 'Hold A while turning', 'Hold DRIFT while turning'],
  ['Drift and keep your speed', 'Hold Shift while turning', 'Hold B while turning', 'Hold DRIFT while turning'],
  ['Boost', 'Hold E', 'Hold X', 'Hold BOOST'],
  ['Answer a question', 'Drive through an arch, or press 1 to 4 on a card', 'Drive through an arch, or pick on a card', 'Drive through an arch, or tap an answer'],
  ['Use an item', 'F', 'Press the right stick', 'Tap its picture'],
  ['The hot seat', 'K, and H to take the coins', 'Left bumper while the sign is up, and to take the coins', 'Horn button or the sign'],
  ['Look back', 'B or Q', 'Right bumper', ''],
  ['Honk', 'H', 'Left bumper', 'Horn button'],
  ['Camera', 'C', 'Y', 'Camera button'],
  ['Back on the road', 'R', 'Select', 'Reset button'],
  ['All sound', 'V', 'Start', 'Sound button'],
  ['Map of the town', 'M', 'In the pause menu', 'Tap the round map'],
  ['Zoom the round map', '+ and \u2212, or the mouse wheel over it', '', 'Tap it for the full map, which zooms'],
  ['Close the answer', 'X', '', 'Tap the \u00d7'],
  ['Garage (spend coins)', 'G', 'In the pause menu', 'Tap the next car, under the coins'],
  ['Suggest something else to do', 'J', '', 'Tap the "Next" card'],
  ['Music', 'N', 'In the options', 'In the options and on the pause screen'],
  ['Pause and menu', 'P or Escape', 'Press the left stick', 'Pause button, top left'],
  ['In the menus', 'Arrows or Tab to move, Enter to choose, Escape to go back', 'D-pad or stick to move, A to choose, B to go back', 'Tap'],
];

import { makeMap } from './map.js';
import { MUSIC_VOLUME } from './music.js';
import { KINDS, cleanPlate, fitted, honk, modsOf, ownsMod } from './mods.js';
import { ENGINE_VOLUME } from './car-audio.js';
export const buildMenu = ctx => {
  const { THREE, play } = ctx, save = play.save, hud = ctx.look.hud, doc = document;
  save.options ||= {}; save.mastery ||= {}; if (!Array.isArray(save.cars) || !save.cars.length) save.cars = [(ctx.car?.cars || []).find(c => GARAGE[c.id] === null)?.id || ctx.car?.cars?.[0]?.id || 'wagon'];
  const starter = () => (ctx.car?.cars || []).find(c => GARAGE[c.id] === null)?.id || ctx.car?.cars?.[0]?.id || 'wagon';
  for (const [id, href] of [['dx-css', new URL('./menu.css' + new URL(import.meta.url).search, import.meta.url).href], ['dx-font', 'https://fonts.googleapis.com/css2?family=Lilita+One&family=Libre+Franklin:wght@400;600;800&display=swap']]) if (!doc.getElementById(id)) { const l = doc.createElement('link'); l.id = id; l.rel = 'stylesheet'; l.href = href; doc.head.append(l); }
  const root = doc.createElement('div'); root.className = 'dx'; root.hidden = true;
  root.innerHTML = '<div class="dx-screen" role="dialog" aria-modal="true" aria-labelledby="dx-h" tabindex="-1"></div><p class="sr" role="status" aria-live="polite"></p>';
  doc.body.append(root);                                   // on the page, not in the game box, whose touch handling would swallow taps
  const panel = root.firstChild, live = root.lastChild, tell = t => { live.textContent = ''; setTimeout(() => { live.textContent = t; }, 60); };

  // ---- settings that live in the saved game ----
  const media = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const calm = () => save.options.calm === true || (save.options.calm !== false && media.matches);
  try { Object.defineProperty(ctx.look, 'reducedMotion', { get: calm, configurable: true }); } catch { /* the look keeps its own answer */ }
  const applyOptions = sound => {
    hud.el.classList.toggle('calm', calm());
    if ((save.options.graphics || 'auto') !== ctx.look.quality.choice) ctx.look.quality.choose(save.options.graphics);
    if (save.options.view != null) ctx.car?.setView?.(save.options.view);
    if (sound && save.options.sound != null) { try { ctx.car?.setSound?.(!!save.options.sound); } catch { /* sound needs a tap first */ } }
    if (sound && ctx.music) { try { if (save.options.music != null) ctx.music.setOn?.(!!save.options.music); ctx.music.setVolume?.(save.options.musicVolume ?? MUSIC_VOLUME); } catch { /* music needs a tap first */ } }
  };
  const soundOn = () => save.options.sound !== false, musicOn = () => soundOn() && !!(save.options.music ?? ctx.music?.on ?? true);
  const setOption = (k, v) => { save.options[k] = v; play.keep(); applyOptions(k === 'sound' || k === 'music' || k === 'musicVolume'); play.emit('options', { ...save.options }); };
  play.on('answer', a => { if (a?.right) { const l = a.level || 1; save.mastery[l] = (save.mastery[l] || 0) + 1; play.keep(); } });
  const rightAt = level => Object.entries(save.mastery).reduce((n, [l, c]) => n + (+l >= level ? c : 0), 0);

  // ---- what the other systems know, read loosely so a missing or half-built one never breaks a screen ----
  const missions = () => { const m = ctx.missions; return (Array.isArray(m?.list) ? m.list : []).map(x => {
    const kept = save.missions?.[x.id], medal = Math.max(0, Math.min(3, +(x.medal ?? kept?.medal ?? (typeof kept === 'number' ? kept : 0)) || 0));
    return { id: x.id, title: x.title || x.name || x.id, brief: x.brief || x.text || x.about || '', chapter: x.chapter != null && typeof x.chapter !== 'object' ? 'Chapter ' + x.chapter + (x.chapterName ? ': ' + x.chapterName : '') : x.chapterName || x.chapter?.name || '', type: x.typeName || '', questions: x.questions, locked: typeof x.locked === 'function' ? x.locked() : !!x.locked, why: typeof x.locked === 'string' ? x.locked : x.lockedWhy || '', next: !!x.next, medal, best: x.best ?? kept?.time ?? kept?.best, reward: x.reward }; }); };
  const medals = () => missions().filter(m => m.medal > 0).length;
  const tapes = () => ctx.collect?.tapes || [];
  // what a car asks for, one line each: { name, have, of, about } where about is what to ask a question on, or null when questions do not help
  const RULE = { level: 3, right: 20, price: 700 }, ruleOf = id => id in GARAGE ? GARAGE[id] : RULE;
  const needsOf = rule => !rule ? [] : (rule.needs || [rule]).map(n => n.season ? { name: `Season ${n.season} questions`, have: ctx.trivia?.seasonRight?.(n.season) || 0, of: n.right, about: { season: n.season } } : n.sights ? { name: 'Sights found', have: save.sights?.found?.length || 0, of: n.sights } : n.tapes ? { name: 'Tapes unlocked', have: Object.keys(save.tapes || {}).length, of: n.tapes } : n.medals ? { name: 'Mission medals', have: medals(), of: n.medals }
    : { name: n.level > 1 ? `Level ${n.level}${n.level < 5 ? '+' : ''} answers` : 'Right answers', have: rightAt(n.level), of: n.right, about: { level: n.level } }).map(n => ({ ...n, have: Math.min(n.of, n.have), done: n.have >= n.of }));
  const isReady = rule => needsOf(rule).every(n => n.done);
  const topics = () => { const s = ctx.trivia?.stats, out = []; if (!s || typeof s !== 'object') return out;
    const walk = (o, pre) => { for (const [k, v] of Object.entries(o)) { if (!v || typeof v !== 'object') continue; if (typeof v.right === 'number') { const total = v.total ?? v.asked ?? v.right + (v.wrong || 0); if (total > 0) out.push({ name: v.name || v.label || pre + k, right: v.right, total }); } else if (!pre) walk(v, k === 'topics' || k === 'byTopic' ? '' : k[0].toUpperCase() + k.slice(1) + ': '); } };
    walk(s, ''); return out.sort((a, b) => b.total - a.total); };
  const missedList = () => { const m = ctx.trivia?.mostMissed?.() ?? ctx.trivia?.missed, list = Array.isArray(m) ? m : m && typeof m === 'object' ? Object.values(m) : [];
    return list.map(x => ({ q: x.question || x, n: x.count ?? x.misses ?? x.n ?? x.wrong ?? 1 })).filter(x => x.q?.q && x.q.options).sort((a, b) => b.n - a.n).slice(0, 12); };
  const answerOf = q => q.options?.[q.answer] ?? '';
  const learn = q => q.link ? `<a href="${esc(q.link)}" target="_blank" rel="noopener">Read about it on the Study Guide<span class="sr"> (opens in a new tab)</span></a>` : '';
  const missedHtml = list => `<ul class="dx-rows dx-missed">${list.map(({ q, n }) => `<li><div><h3>${esc(q.q)}</h3><p><span class="ans">Answer: ${esc(answerOf(q))}.</span> ${esc(q.why || '')}</p><p class="meta">${n > 1 ? `Missed ${n} times. ` : ''}${learn(q)}</p></div></li>`).join('')}</ul>`;
  const dailyLine = () => { const b = ctx.collect?.best?.(); return b ? `Today: ${b.right} of 10 in ${clock(b.time)}` : 'Ten questions, new every day'; };

  // ---- screens: each returns { title, html, back, bind, leave } ----
  const big = (act, label, sub, cls = '', more = '') => `<li><button class="btn ${cls}" data-act="${act}" data-k="${act}${more ? ':' + more : ''}"${more ? ` data-v="${esc(more)}"` : ''}>${label}${sub ? `<small>${esc(sub)}</small>` : ''}</button></li>`;
  const go = (label, act, v, sub = '') => `<button class="btn go dx-drive" data-act="${act}" data-v="${v}" data-k="${act}:${v}" data-first>${label}${sub ? `<small>${esc(sub)}</small>` : ''}</button>`;
  // driving alone and driving with friends, side by side: nobody should have to look for the second one
  const pair = first => ctx.friends?.enabled ? `<div class="dx-pair">${first}<button class="btn sun dx-drive" data-act="open" data-v="friends" data-k="open:friends">Drive with friends<small>${esc(ctx.friends.sub())}</small></button></div>` : first;
  // the other things to do, on their own screen so the first one stays calm
  const modes = () => (ctx.hotseat ? big('go', 'The hot seat', ctx.hotseat.line(), '', 'hotseat') : '')
      + (ctx.races ? big('open', 'Races and stunts', ctx.races.line(), '', 'races') : '')
      + (ctx.cup ? big('open', 'Quahog Cup', ctx.cup.line(), '', 'cup') : '')
      + (ctx.chases ? big('open', 'Big chases', `${ctx.chases.list.filter(c => c.medal).length} of ${ctx.chases.list.length} finished`, '', 'chases') : '')
      + (ctx.boats ? big('open', 'Boats', ctx.boats.line(), '', 'boats') : '')
      + (ctx.extras ? big('go', 'Odd jobs', save.extras?.shift?.jobs ? `Best shift: ${save.extras.shift.jobs} jobs` : 'Riders, crates, and a clock', '', 'shift') + big('go', 'Poultry feud', save.extras?.feud?.won ? `Won ${save.extras.feud.won}, lost ${save.extras.feud.lost}` : 'A truck holds a grudge', '', 'feud') : '')
      + (ctx.first ? big('go', 'Practice', 'The first drive again, from the driveway', '', 'first') : '');
  const places = (first, lead, extra = '') => { // one big button, a grid of six equal ones, then a smaller last row
    const main = extra + big('go', 'Daily run', ctx.collect?.daily ? 'Running now. Choose to stop it' : dailyLine(), '', ctx.collect?.daily ? 'quit-daily' : 'daily')
      + big('open', 'Missions', missions().length ? `${medals()} of ${missions().length} with a medal` : 'Not ready yet', '', 'missions')
      + big('open', 'Races and more', 'The hot seat, races, chases, and boats', '', 'modes')
      + big('open', 'Tapes and sights', `${ctx.collect?.total?.() ?? 0} of ${tapes().length || 30} clips, ${ctx.life?.sights?.total?.() ?? 0} of ${ctx.life?.sights?.list?.length ?? 0} sights`, '', 'finds')
      + big('open', 'Garage', `${save.cars.length} of ${ctx.car?.cars?.length || 1} cars. Drive there to buy more`, '', 'garage')
      + big('open', 'Map of Quahog', 'Every place, and directions to it', '', 'map');
    const next = !play.busy && ctx.next?.now;
    return `${pair(go(lead, 'go', 'drive', next ? 'Next: ' + next.title : ''))}<ul class="dx-list${extra ? ' seven' : ''}">${main}</ul>
<div class="row dx-last"><button class="btn" data-act="open" data-v="record" data-k="open:record">Study record</button><button class="btn" data-act="open" data-v="options" data-k="open:options">Options</button>${first ? '' : '<button class="btn" data-act="go" data-v="title" data-k="go:title">Title screen</button>'}${!first && ctx.music ? `<button class="btn" data-act="music" data-k="music" aria-pressed="${musicOn()}">Music: ${musicOn() ? 'on' : 'off'}</button>` : ''}<a class="btn" data-k="site" href="../">Back to the Study Guide</a></div>`;
  };
  const map = makeMap(ctx, esc);
  const BRAND = `<div class="dx-brand"><img src="../header-logo.webp" width="1100" height="270" alt="Family Guy Study Guide"></div>`, NAME = `<div class="dx-name"><h1 id="dx-h">The Driving Exam</h1><p class="tag">Study the show by driving. Every answer is a turn of the wheel.</p></div>`,
    SMALL = `<p class="via">A fan-made study game, not connected to the show or its makers. The town, cars, and missions are original. The show appears only as official clips. Google Analytics counts visits.</p>`;
  const screens = {
    ...(ctx.friends?.enabled ? { friends: ctx.friends.screen } : {}),
    map: map.screen(() => close()),
    sights: () => ctx.life.sights.screen(esc),
    modes: () => ({ title: 'Races and more', html: `<ul class="dx-list">${modes()}</ul>` }),
    finds: () => ({ title: 'Tapes and sights', html: `<ul class="dx-list two">${big('open', 'Tape shelf', `${ctx.collect?.total?.() ?? 0} of ${tapes().length || 30} clips unlocked. Find a tape, answer its question, and watch the clip`, '', 'shelf')}${ctx.life?.sights?.list ? big('open', 'Sights', `${ctx.life.sights.line()}. Small jokes by the places of Quahog`, '', 'sights') : ''}</ul>` }),
    // somebody new gets two choices; everything else is a pause away
    title: () => ctx.first?.fresh ? ({ back: false, head: BRAND, html: `${NAME}
${pair(go(ctx.first.begun ? 'Finish your first drive' : 'Start your first drive', 'go', 'first', 'Learn to drive and win some coins'))}
<ul class="dx-list two">${big('go', 'Skip the lessons', 'Have a look around on your own', '', 'skip-first')}${big('open', 'Map of Quahog', 'Every place, and directions to it', '', 'map')}</ul>
<div class="row dx-last"><button class="btn" data-act="open" data-v="options" data-k="open:options">Options</button><a class="btn" data-k="site" href="../">Back to the Study Guide</a></div>
${SMALL}` }) : ({ back: false, head: BRAND, html: `${NAME}
<ul class="dx-facts"><li><b>${num(save.coins)}</b> coins</li>${ctx.points ? `<li><b>${num(ctx.points.now().points)}</b> leaderboard points this week</li>` : ''}<li><b>${num(rightAt(1))}</b> right answers</li><li><b>${ctx.collect?.total?.() ?? 0}</b> of ${tapes().length || 30} tapes</li></ul>
${places(true, 'Drive')}
<p class="dx-turns">${matchMedia('(pointer: coarse)').matches ? 'Stuck? Stop, then hold <b>REVERSE</b>. Tight corner? Hold <b>DRIFT</b> while you turn.' : 'Tight corner? Hold <b>Space</b> to whip around it, or <b>Shift</b> to drift and keep your speed.'}</p>
${SMALL}` }),
    pause: () => ({ title: 'Paused', back: false,
      html: places(false, 'Keep driving', play.busy && play.busy !== 'daily' && ctx.missions?.quit ? big('go', ctx.first?.active && !ctx.first.racing ? 'Skip the lessons' : ctx.boats?.riding ? 'Back to the car' : ctx.friends?.racing || ctx.cup?.active ? 'Leave the race' : ctx.chases?.active ? 'End the chase' : ctx.hotseat?.active ? 'Leave the hot seat' : ctx.extras?.active === 'shift' ? 'End the shift' : ctx.extras?.active ? 'Call off the feud' : ctx.races?.active ? 'Quit the race' : 'Quit the mission', 'You keep your coins', '', 'quit-mission') : '') }),
    races: () => ctx.races.screen(),
    cup: d => ctx.cup.screen(d),
    missions: () => { const list = missions(), groups = new Map(); for (const m of list) groups.has(m.chapter) ? groups.get(m.chapter).push(m) : groups.set(m.chapter, [m]);
      return { title: 'Missions', html: list.length ? `<p>Every mission is a run of questions answered with the car. Medals need right answers, not only speed.</p>` + [...groups].map(([name, ms]) => `<section class="dx-chapter">${name ? `<h2>${esc(name)}</h2>` : ''}<ul class="dx-rows">${ms.map(m => `<li><div><h3>${esc(m.title)}</h3><p>${esc(m.brief)}</p><p class="meta">${m.next ? '<b>Next for you</b> &nbsp; ' : ''}<span class="medal m${m.medal}"><i aria-hidden="true"></i>${MEDAL[m.medal]}</span>${m.best ? ` &nbsp; Best time ${clock(m.best)}` : ''}${m.type ? ` &nbsp; ${esc(m.type)}${m.questions ? ', ' + m.questions + ' questions' : ''}` : ''}${m.locked && m.why ? ` &nbsp; ${esc(m.why)}` : ''}</p></div>
<button class="btn ${m.locked ? '' : 'go'}" data-act="mission" data-v="${esc(m.id)}" data-k="m:${esc(m.id)}"${m.locked ? ' aria-disabled="true"' : ''}>${m.locked ? 'Locked' : m.medal ? 'Play again' : 'Start'}<span class="sr">: ${esc(m.title)}</span></button></li>`).join('')}</ul></section>`).join('')
        : '<p class="note">The missions are still being set up. Free roam, the tapes, and the daily run all work now.</p>' }; },
    chases: () => { const list = ctx.chases?.list || []; return { title: 'Big chases', html: `<p>Five big ones, each after a famous episode. Two to four minutes, three parts, and a checkpoint at every part. Right answers help, and wrong ones make trouble. Finish one to open the next, or look for the purple rings in town.</p><ul class="dx-rows">${list.map(c => `<li><div><h3>${c.n}. ${esc(c.title)}</h3><p>${esc(c.brief)}</p><p class="meta"><a href="${esc(c.link)}" target="_blank" rel="noopener">${esc(c.ep)}<span class="sr"> (opens the episode in a new tab)</span></a></p><p class="meta"><span class="medal m${c.medal}"><i aria-hidden="true"></i>${MEDAL[c.medal]}</span>${c.best ? ` &nbsp; Best time ${c.best}` : ''}${c.locked ? ` &nbsp; ${esc(c.why)}` : ''}</p></div>
<button class="btn ${c.locked ? '' : 'go'}" data-act="chase" data-v="${c.id}" data-k="c:${c.id}"${c.locked ? ' aria-disabled="true"' : ''}>${c.locked ? 'Locked' : c.medal ? 'Play again' : 'Start'}<span class="sr">: ${esc(c.title)}</span></button></li>`).join('')}</ul>` }; },
    boats: () => ({ title: 'Boats', html: ctx.boats?.menu(esc) || '' }),
    shelf: () => { const all = tapes(), open = all.filter(t => t.unlocked).length, wait = all.filter(t => t.found && !t.unlocked).length;
      return { title: 'Tape shelf', html: `<p><b>${open} of ${all.length}</b> clips unlocked${wait ? `, ${wait} waiting for the right answer` : ''}. Tapes are hidden around town: behind houses and out past the last streets. Find one, answer a question about its scene, and the clip is yours to watch. Miss it and the tape waits here with a different question.</p>
<ul class="dx-shelf">${all.map(t => t.unlocked ? `<li><button class="tape" data-act="tape" data-v="${t.id}" data-k="t:${t.id}"><span class="pic"><img src="https://media.giphy.com/media/${t.id}/200_s.gif" alt="" loading="lazy"></span><b>Tape ${t.n}</b><span>${esc(t.ep.code)}: ${esc(t.ep.title)}</span><span class="sr">. Watch the clip</span></button></li>`
        : t.found ? `<li><button class="tape locked"${play.busy ? ' aria-disabled="true"' : ''} data-act="retry" data-v="${t.id}" data-k="t:${t.id}"><span class="pic" aria-hidden="true">?</span><b>Tape ${t.n}</b><span>Found. ${play.busy ? 'Its question waits until you finish what you are doing.' : 'Answer its question to unlock it.'}</span></button></li>`
        : `<li><div class="tape lost"><span class="pic" aria-hidden="true">${t.n}</span><b>Tape ${t.n}</b><span>Not found. ${esc(t.hint)}.</span></div></li>`).join('')}</ul>${VIA}` }; },
    tape: ({ id }) => { const t = tapes().find(t => t.id === id), open = tapes().filter(t => t.unlocked), i = open.indexOf(t); if (!t?.unlocked) return { title: 'Tape', html: '<p class="note">This tape is still locked.</p>' };
      return { title: `Tape ${t.n}`, html: `<div class="dx-watch"><div class="clip"><video src="https://media.giphy.com/media/${t.id}/giphy.mp4" poster="https://media.giphy.com/media/${t.id}/480w_s.jpg" aria-label="${esc(t.text)}" muted loop playsinline></video><button class="btn sun" data-act="video" data-k="video">Play</button></div>
<p class="cap">${esc(t.text)}. <a href="${esc(t.link)}" target="_blank" rel="noopener">${esc(t.ep.code)}: ${esc(t.ep.title)}<span class="sr"> (opens the episode in a new tab)</span></a></p>
${(t.about || []).map(x => `<p class="about">${esc(x)}</p>`).join('')}
<div class="row">${open.length > 1 ? `<button class="btn" data-act="tape" data-v="${open[(i + open.length - 1) % open.length].id}" data-k="prev" data-swap>Previous tape</button><button class="btn" data-act="tape" data-v="${open[(i + 1) % open.length].id}" data-k="next" data-swap>Next tape</button>` : ''}</div>${VIA}</div>`,
        bind: body => { const v = body.querySelector('video'), b = body.querySelector('[data-act=video]'), show = () => { b.textContent = v.paused ? 'Play' : 'Pause'; }; v.onplay = v.onpause = show; if (!calm()) v.play().catch(show); } }; },
    garage: ({ id, trying = null } = {}) => { play.emit('garage'); void ctx.trivia?.bank; const cars = [...(ctx.car?.cars || [])].sort((a, b) => (GARAGE[a.id]?.price || 0) - (GARAGE[b.id]?.price || 0)), c = cars.find(c => c.id === (id || save.car)) || cars[0]; if (!c) return { title: 'Garage', html: '<p class="note">No cars to show yet.</p>' };
      const rule = ruleOf(c.id), owned = save.cars.includes(c.id), needs = needsOf(rule), ready = needs.every(n => n.done), now = save.car === c.id, study = play.busy ? [] : needs.filter(n => !n.done && n.about);
      const state = owned ? (now ? '<p class="note">You are driving this one.</p>' : `<button class="btn go" data-act="car-use" data-v="${c.id}" data-k="car-do">Drive the ${esc(c.name)}</button>`)
        : !ready ? `<div class="dx-need"><h3>To unlock it</h3><ul class="dx-bars">${needs.map(n => `<li class="${n.done ? 'done' : ''}"><span>${esc(n.name)}</span><span class="bar" aria-hidden="true"><i style="width:${Math.round(n.have / n.of * 100)}%"></i></span><small>${n.have} of ${n.of}${n.done ? ', done' : n.name === 'Sights found' ? '. Stop beside the oddities around town' : n.name === 'Tapes unlocked' ? '. Drive to a tape and answer its question' : ''}</small></li>`).join('')}</ul><p class="meta">Then it costs ${num(rule.price)} coins.${needs.some(n => n.about?.season) ? ' Each season question counts once.' : ''}</p>${study.map(n => `<button class="btn go" data-act="study" data-v="${n.about.season ? 'season:' + n.about.season : 'level:' + n.about.level}" data-k="study:${n.about.season || 'l' + n.about.level}">Answer a ${n.about.season ? 'season ' + n.about.season : n.about.level > 1 ? 'level ' + n.about.level : 'trivia'} question</button>`).join('')}</div>`
        : save.coins >= rule.price && !canShop() ? `<p>You have the right answers and the coins for it.</p>${wayIn}` : save.coins >= rule.price ? `<p>You have the right answers for it.</p><button class="btn go" data-act="car-buy" data-v="${c.id}" data-k="car-do">Buy for ${num(rule.price)} coins</button>`
        : `<p class="note">You have the right answers for it. It costs ${num(rule.price)} coins and you have ${num(save.coins)}.</p>`;
      const hurt = owned ? ctx.damage?.price(c.id) || 0 : 0, broken = !hurt ? '' : `<div class="dx-need"><h3>${ctx.damage.name(c.id)}</h3><p>Damage is ${ctx.damage.step(c.id)} of 4. ${save.coins < hurt ? `Fixing it costs ${num(hurt)} coins and you have ${num(save.coins)}. ` : ''}Every right answer on the road fixes some of the car you drive for free, and ${esc(ctx.damage.shop)} on Spooner Street does repairs too.</p>${save.coins < hurt ? '' : !canShop() ? wayIn : `<button class="btn go" data-act="car-fix" data-v="${c.id}" data-k="car-fix">Fix it for ${num(hurt)} coins</button>`}</div>`;
      const lines = Object.entries(KINDS).map(([kind, K]) => { const on = fitted(save, kind, c.id), tried = trying?.kind === kind ? K.list.find(x => x.id === trying.id) : null, m = modsOf(save);
        let foot = ''; if (tried?.event && !ownsMod(save, kind, tried.id)) foot = `<p class="note">${esc(tried.name)} is a holiday prize, free and yours to keep. Get 5 right answers to ${esc(tried.event.title)} questions while driving. They come up ${esc(tried.event.when)}, every year.</p>`;
        else if (tried?.prize && !ownsMod(save, kind, tried.id)) foot = `<p class="note">${esc(tried.name)} is a prize, free and yours to keep. ${esc(tried.prize)}.</p>`;
        else if (tried && !ownsMod(save, kind, tried.id)) { const got = rightAt(tried.level); foot = got < tried.right ? `<p class="note">${esc(tried.name)} is locked. It takes ${tried.right} right answers at level ${tried.level}${tried.level < 5 ? ' or harder' : ''}, and you have ${got}. Then it costs ${num(tried.price)} coins.</p>`
          : save.coins < tried.price ? `<p class="note">${esc(tried.name)} costs ${num(tried.price)} coins and you have ${num(save.coins)}.</p>` : !canShop() ? `<p>${esc(tried.name)} costs ${num(tried.price)} coins, and you have enough.</p>${wayIn}` : `<button class="btn go" data-act="mod-buy" data-v="${kind}:${tried.id}" data-k="mod-buy:${kind}">Buy ${esc(tried.name)} for ${num(tried.price)} coins</button>`; }
        else if (kind === 'plate' && on === 'custom') foot = `<label class="dx-plate">Your plate<input type="text" id="dx-plate" data-k="plate-text" maxlength="7" autocomplete="off" spellcheck="false" autocapitalize="characters" value="${esc(m.text)}" placeholder="YOUR AD"></label><p class="meta">Up to 7 letters and numbers. It stays on this device.</p>`;
        return `<section class="dx-mods"><h2>${K.title}${kind === 'horn' ? ' <small>works in every car</small>' : ''}</h2><div class="dx-swatches" role="group" aria-label="${K.title}">${K.list.map(x => `<button class="btn" data-act="mod" data-v="${kind}:${x.id}" data-k="mod:${kind}:${x.id}" aria-pressed="${tried ? tried === x : on === x.id}">${kind === 'paint' ? `<i style="background:${x.color || c.design?.[c.design?.couch ? 'seat' : 'paint'] || '#fff'}"></i>` : ''}<span>${esc(x.name)}<small>${on === x.id ? 'On now' : ownsMod(save, kind, x.id) ? 'Owned' : x.event ? esc(x.event.title) : x.prize ? 'Prize' : num(x.price) + ' coins'}</small></span></button>`).join('')}</div>${foot}</section>`; }).join('');
      return { title: 'Garage', stage: { id: c.id, trying }, bind: body => { const strip = body.querySelector('.dx-cars'), at = strip?.querySelector('[aria-pressed=true]'); if (at) strip.scrollLeft = at.offsetLeft - strip.offsetLeft - (strip.clientWidth - at.offsetWidth) / 2; const input = body.querySelector('#dx-plate'); if (!input) return; let t = 0; input.addEventListener('input', () => { input.value = modsOf(save).text = cleanPlate(input.value); play.keep(); clearTimeout(t); t = setTimeout(() => { if (save.car === c.id) ctx.car.refit?.(); if (stage.id === c.id) setStage({ id: c.id }); }, 250); }); }, html: `<p class="dx-how">${canShop() ? '' : 'You can look and change cars from here. To buy or repair, drive to the Garage. '}Coins buy cars, paint, plates, and horns, and right answers unlock them. Get coins from right answers, missions, tapes, coin trails, and smashing things.</p><div class="dx-cars" role="group" aria-label="Cars">${cars.map(x => `<button class="btn" data-act="car" data-v="${x.id}" data-k="car:${x.id}" aria-pressed="${x === c}"${x === c ? ' data-first' : ''}>${esc(x.name)}<small>${save.cars.includes(x.id) ? (save.car === x.id ? 'Driving' : 'Owned') : (n => n ? `${n.name.replace(' questions', '')}: ${n.have} of ${n.of}` : num(ruleOf(x.id).price) + ' coins')(needsOf(ruleOf(x.id)).find(n => !n.done))}</small></button>`).join('')}</div>
<div class="dx-stage" role="img" aria-label="The ${esc(c.name)}, turning slowly"></div>
<div class="dx-car"><h2>${esc(c.name)}</h2><p>${esc(c.about || '')}</p>${c.ep ? `<p class="meta">From <a href="../#ep/${c.ep}" target="_blank" rel="noopener">"${esc(c.from)}${/[!?]$/.test(c.from) ? '' : ','}"<span class="sr"> (opens in a new tab)</span></a> season ${c.ep.split('x')[0]}, episode ${c.ep.split('x')[1]}</p>` : ''}<ul class="dx-stats">${Object.entries(c.stats || {}).map(([k, v]) => `<li><span>${esc(k[0].toUpperCase() + k.slice(1))}<span class="sr">: ${v} of 10</span></span><span class="pips" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<i${i < v ? ' class="on"' : ''}></i>`).join('')}</span></li>`).join('')}</ul>${broken}${state}</div>${owned ? lines : ''}` }; },
    record: () => { const t = topics(), right = t.reduce((n, x) => n + x.right, 0), total = t.reduce((n, x) => n + x.total, 0), T = ctx.trivia, miss = missedList();
      return { title: 'Study record', html: `<ul class="dx-big"><li><b>${num(right || rightAt(1))}</b>right answers</li><li><b>${total ? Math.round(right / total * 100) + '%' : 'None yet'}</b>${total ? `right of ${num(total)} asked` : 'questions asked'}</li><li><b>${num(T?.streak)}</b>in a row now</li><li><b>${T?.level ? Math.round(T.level) : 1} of 5</b>question level</li></ul>
<section class="dx-chapter"><h2>By topic</h2>${t.length ? `<ul class="dx-bars">${t.map(x => `<li><span>${esc(x.name)}</span><span class="bar" role="img" aria-label="${x.right} of ${x.total} right"><i style="width:${Math.round(x.right / x.total * 100)}%"></i></span><small>${x.right} of ${x.total} right, ${Math.round(x.right / x.total * 100)}%</small></li>`).join('')}</ul>` : '<p class="note">Nothing yet. Answer a few questions and your record shows up here, topic by topic.</p>'}</section>
<section class="dx-chapter"><h2>Right answers by level</h2><ul class="dx-bars">${[1, 2, 3, 4, 5].filter(l => l > 1 || save.mastery[1]).map(l => `<li><span>Level ${l}</span><span>${num(save.mastery[l])} right</span></li>`).join('')}</ul><p class="meta">Cars in the garage unlock with right answers at harder levels.</p></section>
<section class="dx-chapter"><h2>Missed most</h2>${miss.length ? missedHtml(miss) : '<p class="note">No misses on record. Either you are very good or you have not started.</p>'}</section>` }; },
    options: () => { const o = save.options, sound = soundOn(), pick = (k, v, label, on) => `<button class="btn" role="radio" aria-checked="${on}" data-act="opt" data-o="${k}" data-v="${v}" data-k="${k}:${v}">${label}</button>`,
        slide = (k, label, v) => `<label class="dx-slide"><span>${label}</span><input type="range" min="0" max="100" step="5" value="${Math.round(v * 100)}" data-o="${k}" data-k="${k}" aria-label="${label}, 0 to 100"><output>${Math.round(v * 100)}</output></label>`;
      return { title: 'Options', html: `<div class="dx-opts">
<fieldset><legend>Sound</legend><p>Turns everything on or off: engine, effects, and music.</p><div class="row" role="radiogroup" aria-label="Sound">${pick('sound', 'on', 'On', sound)}${pick('sound', 'off', 'Off', !sound)}</div>${slide('engineVolume', 'Engine and effects volume', o.engineVolume ?? ENGINE_VOLUME)}</fieldset>
${ctx.music ? `<fieldset><legend>Music</legend><div class="row" role="radiogroup" aria-label="Music">${pick('music', 'on', 'On', musicOn())}${pick('music', 'off', 'Off', !musicOn())}</div>${slide('musicVolume', 'Music volume', o.musicVolume ?? MUSIC_VOLUME)}</fieldset>` : ''}
<fieldset><legend>Graphics</legend><p>Automatic lowers the detail when the game runs slowly. Low is the fastest.</p><div class="row" role="radiogroup" aria-label="Graphics">${pick('graphics', 'auto', 'Automatic', !o.graphics || o.graphics === 'auto')}${pick('graphics', 'low', 'Low', o.graphics === 'low')}${pick('graphics', 'high', 'High', o.graphics === 'high')}</div></fieldset>
${ctx.sky ? `<fieldset><legend>Time and weather</legend><p>Automatic runs through a whole day in about 12 minutes, with weather now and then.</p><div class="row" role="radiogroup" aria-label="Time and weather">${[['auto', 'Automatic'], ['day', 'Always day'], ['sunset', 'Sunset'], ['night', 'Night'], ['rain', 'Rain'], ['snow', 'Snow']].map(([v, n]) => pick('sky', v, n, ctx.sky.choice === v)).join('')}</div></fieldset>` : ''}
<fieldset><legend>Camera</legend><div class="row" role="radiogroup" aria-label="Camera">${pick('view', '0', 'Far', !o.view)}${pick('view', '1', 'Close', o.view === 1)}</div></fieldset>
<fieldset><legend>Question arches in free roam</legend><p>How often an arch with a question pops up while you are just driving around.</p><div class="row" role="radiogroup" aria-label="Question arches in free roam">${pick('gates', 'often', 'Often', o.gates === 'often')}${pick('gates', 'normal', 'Now and then', !o.gates || o.gates === 'normal')}${pick('gates', 'rare', 'Rarely', o.gates === 'rare')}</div></fieldset>
${ctx.extras ? `<fieldset><legend>Surprise poultry feuds</legend><p>A poultry truck may pick a fight while you are just driving around.</p><div class="row" role="radiogroup" aria-label="Surprise poultry feuds">${pick('feud', 'on', 'On', o.feud !== false)}${pick('feud', 'off', 'Off', o.feud === false)}</div></fieldset>` : ''}
${ctx.items ? `<fieldset><legend>Street items</legend><p>Right answers and yellow tackle boxes give you things to use on the road. With this off, other players' items cannot hit you.</p><div class="row" role="radiogroup" aria-label="Street items">${pick('items', 'on', 'On', o.items !== false)}${pick('items', 'off', 'Off', o.items === false)}</div></fieldset>` : ''}
${ctx.damage ? `<fieldset><legend>Car damage</legend><p>Smashing things beats up your car. Fix it with coins or right answers. With this off, your car always stays like new.</p><div class="row" role="radiogroup" aria-label="Car damage">${pick('damage', 'on', 'On', o.damage !== false)}${pick('damage', 'off', 'Off', o.damage === false)}</div></fieldset>` : ''}
<fieldset><legend>Reduced motion</legend><p>Turns off camera shake, the speed zoom, speed lines, and the turning car in the garage.</p><div class="row" role="radiogroup" aria-label="Reduced motion">${pick('calm', 'auto', 'Follow my device', o.calm == null)}${pick('calm', 'on', 'On', o.calm === true)}${pick('calm', 'off', 'Off', o.calm === false)}</div></fieldset>
<fieldset><legend>Controls</legend><div class="dx-scroll" tabindex="0" role="region" aria-label="Controls table"><table class="dx-keys"><thead><tr><th scope="col">To do this</th><th scope="col">Keyboard</th><th scope="col">Gamepad</th><th scope="col">Touch</th></tr></thead><tbody>${CONTROLS.map(r => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')}</tbody></table></div></fieldset></div>` }; },
    results: d => { const daily = d.kind === 'daily', miss = (d.missed || []).map(q => ({ q, n: 1 })).filter(x => x.q?.q);
      return { title: d.title || 'Results', back: false, html: `<div class="dx-score">${d.heading ? `<h2>${esc(d.heading)}</h2>` : ''}${d.total != null ? `<p class="n">${d.right} of ${d.total}</p><p><b>right answers</b>${d.time != null ? ` in <b>${clock(d.time)}</b>` : ''}${daily ? ` on ${esc(d.day)}` : ''}</p>` : d.time != null ? `<p class="n">${clock(d.time)}</p>` : ''}
${d.medal != null ? `<p class="medal m${d.medal}"><i aria-hidden="true"></i>${MEDAL[d.medal] || ''}</p>` : ''}${d.isBest ? `<p class="best">${d.old ? 'New best for today!' : 'First run of the day. That is the score to beat.'}</p>` : d.best ? `<p>Your best today is still ${d.best.right} of ${d.total} in ${clock(d.best.time)}.</p>` : ''}${d.coins ? `<p>+${num(d.coins)} coins</p>` : ''}</div>
${d.share ? `<div class="row" style="justify-content:center">${navigator.share ? '<button class="btn go" data-act="share" data-k="share">Share</button>' : ''}<button class="btn" data-act="copy" data-k="copy">Copy your score</button></div><p class="meta" style="text-align:center" role="status" id="dx-shared"></p>` : ''}
${daily && globalThis.fgScoresOn && d.total === 10 && d.right > 0 && d.time >= 30 && !d.posted ? '<div class="dx-sign"></div>' : ''}
${miss.length ? `<section class="dx-chapter"><h2>Worth another look</h2>${missedHtml(miss)}</section>` : d.total ? '<p class="note" style="text-align:center">Nothing missed. Go brag to somebody.</p>' : ''}
<div class="row" style="justify-content:center">${daily ? `<button class="btn" data-act="go" data-v="daily" data-k="again">Run it again</button>` : ''}<button class="btn go" data-act="go" data-v="drive" data-k="drive" data-first>Back to the street</button><button class="btn" data-act="open" data-v="record" data-k="record">Study record</button></div>`,
        bind: body => { const el = body.querySelector('.dx-sign'); if (el) globalThis.fgScoresOn.sign(el, { board: 'drive', score: d.right, total: 10, secs: d.time }, { onDone: () => { d.posted = true; } }); } }; },
    // a plain question card, used only when trivia.js is not there to show its own
    ask: d => { const q = d.question, done = d.picked != null;
      return { title: d.title || 'Question', back: false, html: `<div class="dx-ask"><p class="q" id="dx-q">${esc(q.q)}</p><ol aria-labelledby="dx-q">${q.options.map((o, i) => `<li><button class="btn${done ? (i === q.answer ? ' right' : i === d.picked ? ' wrong' : '') : ''}" data-act="pick" data-v="${i}" data-k="o${i}"${done ? ' aria-disabled="true"' : ''}><b aria-hidden="true">${i + 1}</b>${esc(o)}${done && i === q.answer ? '<span class="sr"> (the right answer)</span>' : ''}</button></li>`).join('')}</ol>
${done ? `<p class="note" role="status"><b>${d.picked === q.answer ? 'Right!' : 'Not quite.'}</b> The answer is ${esc(answerOf(q))}. ${esc(q.why || '')}</p><div class="row"><button class="btn go" data-act="asked" data-k="asked" data-first>Keep going</button>${learn(q)}</div>` : ''}</div>` }; },
  };

  // ---- the garage window: the game's own renderer draws the car into a hole in the page ----
  const stage = { scene: new THREE.Scene(), cam: new THREE.PerspectiveCamera(30, 1.6, .1, 60), turn: new THREE.Group(), id: null, model: null, color: new THREE.Color() };
  { const disc = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 3.3, .14, 40), new THREE.MeshLambertMaterial({ color: '#ffd60a' })); disc.position.y = -.07;
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 3.5, .1, 40), new THREE.MeshBasicMaterial({ color: '#111' })); rim.position.y = -.1;
    const sun = new THREE.DirectionalLight('#ffffff', 2.4); sun.position.set(3, 7, 5);
    stage.turn.add(disc, rim); stage.turn.rotation.y = -.6; stage.scene.add(stage.turn, new THREE.HemisphereLight('#ffffff', '#b9b3a8', 1.5), sun); stage.cam.position.set(0, 2.7, 7.6); stage.cam.lookAt(0, .75, 0); }
  const setStage = want => { const id = want?.id || null; if (stage.model) stage.turn.remove(stage.model); stage.id = id; stage.model = null;
    if (id) { try { stage.model = ctx.car.preview(id, want.trying); ctx.damage?.dress(id, stage.model); stage.model.position.set(0, 0, 0); stage.model.rotation.set(0, 0, 0); stage.turn.add(stage.model); } catch (e) { console.warn('no preview for ' + id, e); } } };
  const drawStage = dt => {
    const el = stage.model && panel.querySelector('.dx-stage'), r = ctx.look.renderer; if (!el || !r) return;
    if (!calm()) stage.turn.rotation.y += dt * .7;
    const b = el.getBoundingClientRect(), c = r.domElement.getBoundingClientRect(), body = panel.querySelector('.dx-body').getBoundingClientRect(), E = el.clientLeft || 4;
    const x = b.left + E - c.left, w = b.width - E * 2, h = b.height - E * 2, top = Math.max(b.top + E, body.top), bottom = Math.min(b.bottom - E, body.bottom); if (w < 8 || bottom - top < 8) return;
    const auto = r.autoClear, alpha = r.getClearAlpha(); r.getClearColor(stage.color);
    r.setViewport(x, c.bottom - (b.bottom - E), w, h); r.setScissor(x, c.bottom - bottom, w, bottom - top); r.setScissorTest(true);
    r.autoClear = false; r.setClearColor('#ffffff', 1); r.clear(true, true, true);
    if (Math.abs(stage.cam.aspect - w / h) > .01) { stage.cam.aspect = w / h; stage.cam.fov = w / h < 1.3 ? 38 : 30; stage.cam.updateProjectionMatrix(); }
    r.render(stage.scene, stage.cam);
    r.setScissorTest(false); r.setViewport(0, 0, c.width, c.height); r.setClearColor(stage.color, alpha); r.autoClear = auto;
  };

  // ---- opening, closing, drawing ----
  const stack = []; let up = false, giveBack = null, current = null, hidden = false, raf = 0, lastT = 0;
  const others = () => [...doc.body.children].filter(e => e !== root && e.tagName !== 'SCRIPT');
  const shut = on => { for (const e of others()) { if (on) { if (!e.inert) { e.inert = true; e.dataset.dxInert = '1'; } } else if (e.dataset.dxInert) { e.inert = false; delete e.dataset.dxInert; } } doc.body.classList.toggle('dx-open', on); };
  const focusables = () => [...panel.querySelectorAll('button,a[href],input,select,[tabindex="0"]')].filter(e => e.offsetParent !== null);
  const draw = keep => {
    const top = stack[stack.length - 1]; if (!top) return; current?.leave?.();
    const s = current = (screens[top.name] || screens.pause)(top.data || {}), y = keep != null ? panel.querySelector('.dx-body')?.scrollTop : 0;
    root.className = 'dx on-' + top.name + (root.classList.contains('keys') ? ' keys' : '');
    panel.innerHTML = (s.head || `<header class="dx-top">${s.back === false ? '' : '<button class="btn dx-back" data-act="back" data-k="back">Back</button>'}<h1 id="dx-h">${esc(s.title)}</h1><span class="dx-coins">${num(save.coins)} coins</span></header>`) + `<div class="dx-body">${s.html}</div>`;
    const body = panel.querySelector('.dx-body'); body.scrollTop = y || 0; setStage(s.stage || null); s.bind?.(body);
    const want = (keep && panel.querySelector(`[data-k="${CSS.escape(keep)}"]`)) || panel.querySelector('[data-first]') || panel.querySelector('.dx-body .btn.go:not([aria-disabled=true])') || focusables().find(e => !e.classList.contains('dx-back')) || focusables()[0] || panel;
    want.focus({ preventScroll: !!keep }); if (!keep) tell(panel.querySelector('#dx-h')?.textContent || '');
  };
  const tick = now => { raf = stack.length && !hidden ? requestAnimationFrame(tick) : 0; const dt = Math.min(.1, (now - lastT) / 1000 || 0); lastT = now; if (!raf) return; pad(); stage.dt = dt; };
  // the car in the garage is drawn right after the game's own picture, so it lands on top of it
  { const look = ctx.look, render = look.render; look.render = camera => { render(camera); if (stack.length && !hidden && stage.model) { try { drawStage(stage.dt || 0); } catch (e) { console.warn('garage picture failed', e); stage.model = null; } stage.dt = 0; } }; }
  const open = (name, data) => {
    if (!screens[name]) { console.warn('no menu screen called ' + name); return; }
    if (!up) { up = true; giveBack = doc.activeElement; hud.setPaused(true, true); root.hidden = false; shut(true); ctx.car?.input?.clear?.(); }
    if (name === 'title' || name === 'pause' || name === 'results') stack.length = 0;                                 // these start a fresh pile
    if (name === 'shelf' && data?.play) { stack.push({ name: 'shelf' }, { name: 'tape', data: { id: data.play } }); }
    else if (stack.length && stack[stack.length - 1].name === name) stack[stack.length - 1].data = data; else stack.push({ name, data });
    hidden = false; root.hidden = false; draw(); if (!raf) { lastT = performance.now(); raf = requestAnimationFrame(tick); }
  };
  const close = () => {
    if (!up) return; up = false; stack.length = 0; current?.leave?.(); current = null; setStage(null); panel.innerHTML = ''; root.hidden = true; shut(false);
    hud.setPaused(false, true); applyOptions(true);
    const to = giveBack && doc.contains(giveBack) && giveBack !== doc.body ? giveBack : ctx.look.renderer?.domElement; giveBack = null; try { to?.focus?.({ preventScroll: true }); } catch { /* nothing to focus */ } doc.activeElement?.blur?.();
  };
  const back = () => { const top = stack[stack.length - 1]; if (top?.name === 'ask' && top.data.picked != null) return acts.asked(); /* an answer that was given always counts */ if (stack.length > 1) { const from = stack.pop(); draw(from.name === 'tape' ? 't:' + from.data?.id : 'open:' + from.name); } else if (stack.length && current?.back !== false) close(); };
  // Step aside for something the game shows itself (a question card), then come back to the same screen.
  const aside = async job => { hidden = true; root.hidden = true; shut(false); let r; try { r = await job(); } finally { if (stack.length) { hidden = false; root.hidden = false; shut(true); hud.setPaused(true, true); draw(); if (!raf) { lastT = performance.now(); raf = requestAnimationFrame(tick); } } } return r; };
  const ask = ({ question, title }) => new Promise(done => { const t0 = performance.now(); open('ask', { question, title, done: picked => done({ right: picked === question.answer, picked, time: (performance.now() - t0) / 1000 }) }); });

  // starting one thing ends whatever else is going on. Only one of them can be running, so the order does not matter
  const stopAll = () => { ctx.collect?.quitDaily?.(); for (const k of ['first', 'friends', 'hotseat', 'cup', 'chases', 'races', 'boats', 'extras', 'missions']) ctx[k]?.quit?.(); ctx.missions?.fx?.hud?.brief?.(null); }; // and the offer of a race or mission you are parked on
  let landing = false;
  // a race, a chase, or a cup starts behind the menu, which stays up for the blink it takes to make the place ready. So the game does not stop once the menu is gone
  const begin = async (el, what, go) => { if (landing) return; landing = true; el?.setAttribute('aria-busy', 'true'); try { stopAll(); go(); if (play.busy) await ctx.settle?.(); } catch (e) { console.warn(what + ' did not start', e); } landing = false; if (up) close(); };
  const acts = {
    back, open: v => open(v),
    go: v => { if (v === 'title') return open('title'); close(); if (v === 'daily') { stopAll(); ctx.collect?.startDaily?.(); } else if (v === 'quit-daily') ctx.collect?.quitDaily?.(); else if (v === 'first') { stopAll(); ctx.first?.start?.(); } else if (v === 'skip-first') ctx.first?.skip?.(); else if (v === 'quit-mission') (ctx.first?.active && !ctx.first.racing && ctx.first.quit()) || ctx.friends?.quit?.() || ctx.cup?.quit?.(true) || ctx.chases?.quit?.() || ctx.hotseat?.quit?.() || ctx.races?.quit?.(true) || ctx.boats?.quit?.() || ctx.extras?.quit?.() || ctx.missions?.quit?.(); else if (v === 'hotseat') { stopAll(); ctx.hotseat?.start?.(); } else if (v === 'shift' || v === 'feud') { if (ctx.extras?.active !== v) stopAll(); ctx.extras?.[v === 'shift' ? 'startShift' : 'startFeud']?.(); } },
    race: (v, el) => begin(el, 'race', () => ctx.races.go(v)),
    boats: v => { close(); if (v === 'land') ctx.boats?.quit?.(); else if (v === 'stop') ctx.boats?.stop?.(); else map.go('harbor'); },
    cup: (v, el) => { if (v.startsWith('level:')) { ctx.cup.go(v); return draw('cl:' + v.slice(6)); } if (v === 'done') { close(); ctx.cup.go(v); return; } begin(el, 'cup', () => ctx.cup.go(v)); },
    chase: (v, el) => begin(el, 'chase', () => ctx.chases?.start?.(v)),
    // the menu stays up for the blink it takes to make the land at the start, and for the car to be put there, so the game does not stop once it is gone
    mission: async v => { if (landing) return; const s = ctx.missions?.spots?.find(o => o.m.id === v); landing = true;
      try { if (s) { await ctx.world.ready?.(s.x, s.z); if (up) { stopAll(); ctx.car.placeAt(s.x, s.z, s.heading); await ctx.settle?.(); } } } catch (e) { console.warn('the start was not made ready', e); } landing = false; if (!up) return;
      close(); try { stopAll(); ctx.missions?.start?.(v); } catch (e) { console.warn('mission did not start', e); } },
    tape: (v, el) => { if (el.hasAttribute('data-swap')) { stack[stack.length - 1].data = { id: v }; draw(el.dataset.k); } else open('tape', { id: v }); },
    retry: async v => { const r = await aside(() => ctx.collect.retry(v)); if (r?.right && stack.length) open('tape', { id: v }); },
    video: (v, el) => { const vid = panel.querySelector('video'); vid.paused ? vid.play().catch(() => {}) : vid.pause(); },
    car: v => { stack[stack.length - 1].data = { id: v }; draw('car:' + v); },
    // a tap puts on what you own, and only tries out what you do not
    mod: v => { const [kind, item] = v.split(':'), car = stage.id || save.car, x = KINDS[kind]?.list.find(x => x.id === item); if (!x || !save.cars.includes(car)) return; const own = ownsMod(save, kind, item);
      if (own) { const m = modsOf(save); if (kind === 'horn') m.horn = item; else m[kind][car] = item; play.keep(); if (kind !== 'horn' && car === save.car) ctx.car.refit?.(); }
      stack[stack.length - 1].data = { id: car, trying: own ? null : { kind, id: item } }; draw('mod:' + v); const heard = kind === 'horn' && honk(ctx.car.audio, item); tell(x.name + (own ? ' is on' : ' is only being tried out') + (kind === 'horn' && !heard && !ctx.car.audio?.on ? '. Turn sound on to hear it' : '')); },
    'mod-buy': v => { const [kind, item] = v.split(':'), x = KINDS[kind]?.list.find(x => x.id === item); if (!x?.price || !canShop() || ownsMod(save, kind, item) || rightAt(x.level) < x.right || !play.spend(x.price)) return; modsOf(save).own.push(v); play.keep(); acts.mod(v); },
    'car-use': v => { ctx.car.setCar(v); save.car = v; play.keep(); play.emit('car', { id: v }); draw('car:' + v); tell('Now driving the ' + (ctx.car.cars.find(c => c.id === v)?.name || 'car')); },
    'car-fix': v => { if (!canShop() || !ctx.damage?.fix(v)) return; draw('car:' + v); tell('Fixed. Good as new'); },
    'shop-way': () => { close(); toGarage(); },
    // one question from the garage: it counts toward the car and the study record, and pays no coins
    study: v => { const [kind, n] = v.split(':'), T = ctx.trivia, q = play.busy ? null : T?.question?.(kind === 'season' ? { about: +n, stay: true } : { level: +n }); if (!q) return; const top = stack[stack.length - 1];
      ask({ question: q, title: kind === 'season' ? 'Season ' + n : 'Level ' + (q.level || n) }).then(r => { T.record(q, r.right, { picked: r.picked, time: r.time }); if (stack[stack.length - 1] === top) { draw('study:' + (kind === 'season' ? n : 'l' + n)); } }); },
    'car-buy': v => { const rule = ruleOf(v); if (!canShop() || !rule || save.cars.includes(v) || !isReady(rule) || !play.spend(rule.price)) return; save.cars.push(v); play.keep(); acts['car-use'](v); },
    opt: (v, el) => { const k = el.dataset.o; if (k === 'sky') { ctx.sky.choose(v); draw(el.dataset.k); return; } if (k === 'music' && v === 'on') save.options.sound = true; setOption(k, k === 'sound' ? v === 'on' : k === 'view' ? +v : k === 'calm' ? (v === 'auto' ? null : v === 'on') : k === 'music' || k === 'feud' || k === 'items' || k === 'damage' ? v === 'on' : v); draw(el.dataset.k); },
    music: () => { setOption('music', !musicOn()); draw('music'); tell('Music ' + (musicOn() ? 'on' : 'off')); },
    share: () => { navigator.share({ text: stack[stack.length - 1].data.share }).catch(() => {}); },
    copy: () => { const t = stack[stack.length - 1].data.share, out = panel.querySelector('#dx-shared'), fail = () => { out.textContent = t; }; try { navigator.clipboard.writeText(t).then(() => { out.textContent = 'Copied. Paste it anywhere.'; }, fail); } catch { fail(); } },
    pick: v => { const top = stack[stack.length - 1]; if (top.name !== 'ask' || top.data.picked != null) return; top.data.picked = +v; draw('asked'); },
    asked: () => { const d = stack.pop().data; stack.length ? draw() : close(); d.done(d.picked); },
  };
  panel.addEventListener('click', e => { const el = e.target.closest('[data-act]'); if (!el || !panel.contains(el)) return; e.preventDefault(); if (landing) return; if (el.getAttribute('aria-disabled') === 'true') return; acts[el.dataset.act]?.(el.dataset.v, el); });
  panel.addEventListener('input', e => { const el = e.target; if (el.type !== 'range' || !el.dataset.o) return; setOption(el.dataset.o, +el.value / 100); const out = el.parentElement.querySelector('output'); if (out) out.textContent = el.value; });
  root.addEventListener('pointerdown', () => root.classList.remove('keys'));

  // ---- moving around without a mouse: arrows and the gamepad pick the nearest thing in that direction ----
  const move = (dx, dy) => {
    root.classList.add('keys'); const list = focusables(), at = doc.activeElement; if (!list.length) return;
    if (!panel.contains(at) || at === panel) { list[0].focus(); return; }
    const a = at.getBoundingClientRect(), ax = a.left + a.width / 2, ay = a.top + a.height / 2; let best = null, score = 1e9;
    for (const el of list) { if (el === at) continue; const b = el.getBoundingClientRect(), ox = b.left + b.width / 2 - ax, oy = b.top + b.height / 2 - ay, along = ox * dx + oy * dy, off = Math.abs(ox * dy) + Math.abs(oy * dx);
      const gap = dx ? Math.max(0, Math.max(a.top, b.top) - Math.min(a.bottom, b.bottom)) : Math.max(0, Math.max(a.left, b.left) - Math.min(a.right, b.right));   // 0 when they share a row or column
      if (along < 6) continue; const s = (gap ? 4000 : 0) + along + gap * 4 + off * .3; if (s < score) { score = s; best = el; } }
    if (best) { best.focus(); best.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } else panel.querySelector('.dx-body')?.scrollBy(dx * 90, dy * 90);
  };
  addEventListener('keydown', e => {
    if (!stack.length || hidden || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.code, range = e.target?.type === 'range', typing = (e.target?.tagName === 'INPUT' || e.target?.tagName === 'SELECT') && !(range && (k === 'ArrowUp' || k === 'ArrowDown'));
    e.stopImmediatePropagation();                                                    // the game underneath hears none of it
    if (k === 'Tab') { const list = focusables(), i = list.indexOf(doc.activeElement); root.classList.add('keys'); e.preventDefault(); if (list.length) list[(i + (e.shiftKey ? -1 : 1) + list.length) % list.length].focus(); }
    else if (k === 'Escape' || (k === 'Backspace' && !typing)) { e.preventDefault(); stack.length === 1 && stack[0].name === 'pause' ? close() : back(); }
    else if ((k === 'KeyM' || k === 'KeyT') && !typing && !e.repeat && stack[stack.length - 1].name === 'map') { e.preventDefault(); back(); }
    else if (k === 'KeyP' && stack[0]?.name === 'pause' && stack.length === 1) { e.preventDefault(); close(); }
    else if (k.startsWith('Arrow') && !typing) { e.preventDefault(); move(k === 'ArrowLeft' ? -1 : k === 'ArrowRight' ? 1 : 0, k === 'ArrowUp' ? -1 : k === 'ArrowDown' ? 1 : 0); }
    else if (/^(Digit|Numpad)[1-4]$/.test(k) && stack[stack.length - 1].name === 'ask') { e.preventDefault(); acts.pick(+k.slice(-1) - 1); }
    else if (k === 'Home' || k === 'End') { e.preventDefault(); const l = focusables(); l[k === 'Home' ? 0 : l.length - 1]?.focus(); }
  }, true);
  addEventListener('keyup', e => { if (stack.length && !hidden) e.stopImmediatePropagation(); }, true);
  const held = {}; let padWas = false;
  const pad = () => { // called every frame while a screen is open
    const p = [...(navigator.getGamepads?.() || [])].find(p => p?.connected); if (!p) return;
    const b = i => !!p.buttons[i]?.pressed, now = performance.now(), ax = p.axes[0] || 0, ay = p.axes[1] || 0;
    const once = (name, on) => { const h = held[name] ||= { on: false, next: 0 }; if (!on) { h.on = false; return false; } if (!h.on) { h.on = true; h.next = now + 420; return true; } if (now > h.next) { h.next = now + 150; return true; } return false; };
    const tap = (name, on) => { const was = held[name]; held[name] = on; return on && was === false; };
    if (once('u', b(12) || ay < -.6)) move(0, -1); if (once('d', b(13) || ay > .6)) move(0, 1); const nudge = d => { const el = doc.activeElement; if (el?.type !== 'range') return false; el.value = +el.value + d * (+el.step || 1); el.dispatchEvent(new Event('input', { bubbles: true })); return true; };
    if (once('l', b(14) || ax < -.6)) nudge(-1) || move(-1, 0); if (once('r', b(15) || ax > .6)) nudge(1) || move(1, 0);
    if (tap('a', b(0))) { root.classList.add('keys'); const el = doc.activeElement; if (panel.contains(el) && el !== panel) el.click(); }
    if (tap('b', b(1))) stack.length === 1 && stack[0].name === 'pause' ? close() : back();
    if (tap('s', b(10) || b(11)) && stack[0]?.name === 'pause') close();
  };
  // ---- what the coins are for: one line, always on screen in free roam. Click it or press G for the way to the garage. ----
  const nextCar = () => { // the cheapest car you could buy right now, or else the next one in line
    const left = (ctx.car?.cars || []).filter(c => !save.cars.includes(c.id)).map(c => { const rule = ruleOf(c.id), needs = needsOf(rule); return { c, rule, need: needs.find(n => !n.done) || needs[0], ready: needs.every(n => n.done) }; }).sort((a, b) => a.rule.price - b.rule.price);
    return left.find(x => x.ready && save.coins >= x.rule.price) || left[0] || null;
  };
  const goal = doc.createElement('button'); goal.type = 'button'; goal.className = 'goal gogo';
  const quest = doc.createElement('button'); quest.type = 'button'; quest.className = 'goal quest'; // what to do next (next.js): what it is, how far, and how many goals are done. A click brings another one
  const goals = doc.createElement('div'); goals.className = 'goals'; goals.hidden = true; goals.append(goal, quest); hud.el.append(goals);
  const crew = doc.createElement('button'); crew.type = 'button'; crew.className = 'goal crew'; crew.innerHTML = '<b>Drive with friends</b><span class="gl"><span>Up to 6 people online</span><span class="gk">O</span></span>'; crew.hidden = !ctx.friends?.enabled; goals.append(crew); crew.addEventListener('click', () => { crew.blur(); ctx.friends.show(); }); // phones have it in the pause menu instead, to keep the road clear
  let goalKey = '', readyFor = null, goalT = 0;
  const drawGoal = () => {
    const x = nextCar(); goal.classList.toggle('done', !x);
    if (!x) { if (goalKey !== 'all') { goalKey = 'all'; goal.innerHTML = '<b>Garage</b><span class="gk">G</span>'; } return; }
    const paid = Math.min(x.rule.price, save.coins), can = x.ready && paid >= x.rule.price, key = [x.c.id, x.need.name, x.need.have, paid].join(); if (key === goalKey) return; goalKey = key;
    goal.classList.toggle('can', can);
    goal.innerHTML = `<b>${can ? `Garage: buy the ${esc(x.c.name)}` : 'Garage'}</b><span class="gk">G</span>`;
    goal.setAttribute('aria-label', can ? `You can buy the ${x.c.name} for ${x.rule.price} coins. Show the way to the garage` : `Next car: ${x.c.name}. ${paid} of ${x.rule.price} coins. ${x.need.name}: ${x.need.have} of ${x.need.of}. Show the way to the garage`);
    if (can && readyFor !== x.c.id) { readyFor = x.c.id; if (!stack.length && !play.busy) setTimeout(() => { if (!stack.length && !play.busy && !ctx.trivia?.busy) hud.message(`You can buy the ${x.c.name} at the garage`, 3200); }, 1600); }
  };
  const openGarage = id => { if (stack.length || play.busy || ctx.trivia?.asking || ctx.trivia?.busy) return; const x = nextCar(); hud.setPaused(true); if (!stack.length) open('pause'); open('garage', { id: typeof id === 'string' ? id : ctx.damage?.price(save.car) ? save.car : x?.c.id }); };
  // buying and repairs happen at the garage itself. G shows the way there, and G again calls it off
  let inShop = false; const canShop = () => inShop || !ctx.damage?.at, wayIn = '<button class="btn go" data-act="shop-way" data-k="shop-way">Show me the way to the Garage</button>';
  const shop = id => { if (!ctx.trivia?.asking) ctx.trivia?.dismiss?.(); inShop = true; openGarage(id); if (!stack.length) inShop = false; };
  const toGarage = () => { if (!ctx.damage?.at) return openGarage(); if (stack.length || play.busy || ctx.trivia?.asking) return; if (play.goal?.slug === 'garage') { map.stop(); hud.message('Directions off', 1600); } else map.go('garage'); };
  goal.addEventListener('click', () => { goal.blur(); toGarage(); });
  let questKey = '';
  const drawQuest = () => {
    const N = ctx.next, next = N?.now; quest.hidden = !next; if (!next) return;
    const far = next.x === undefined ? '' : num(next.far) + ' m', key = [next.title, next.sub, far, N.done].join(); if (key === questKey) return; questKey = key;
    quest.innerHTML = `<b>Next: ${esc(next.title)}</b><span class="gl"><span>${esc(next.sub)}</span><span>${far}</span></span><i class="gb"><i style="width:${N.done / N.of * 100}%"></i></i><span class="gl"><span>${N.done} of ${N.of} goals, then +${N.big}</span><span class="gk">J</span></span>`;
    quest.setAttribute('aria-label', `Next: ${next.title}. ${next.sub}${far ? ', ' + next.far + ' meters away, at the green ring on the map' : ''}. ${N.done} of ${N.of} goals done. Suggest something else`);
  };
  const other = () => { if (stack.length || play.busy || ctx.trivia?.asking || !ctx.next) return; ctx.next.another(); goalT = 0; };
  quest.addEventListener('click', () => { quest.blur(); other(); }); quest.title = 'Suggest something else (J)'; addEventListener('keydown', e => { if (e.code === 'KeyJ' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) other(); });
  addEventListener('keydown', e => { if (e.code !== 'KeyG' || e.repeat || e.ctrlKey || e.metaKey || e.altKey || stack.length) return; toGarage(); });
  // the map: M (or T, its old key), or a tap on the round one. It also opens in the middle of a mission, but not over a question.
  const toMap = () => { if (stack.length || hud.paused || ctx.trivia?.asking || ctx.trivia?.cardOpen) return; open('map'); };
  hud.onMap = toMap; addEventListener('keydown', e => { if ((e.code !== 'KeyM' && e.code !== 'KeyT') || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return; toMap(); });
  play.on('coins', d => { if (d?.n > 0 && !save.options.coinTip && !play.busy && !stack.length) { save.options.coinTip = true; play.keep(); hud.message(`Spend coins at the garage, the green $ on your map${hud.el.classList.contains('touch') ? '' : ', or press G for the way'}`, 5200); } });
  const tickGoal = () => { if (!stack.length) inShop = false; const hide = !!(play.busy || stack.length || ctx.trivia?.busy); if (goals.hidden !== hide) goals.hidden = hide; if (!hide && --goalT <= 0) { goalT = 15; crew.hidden = !ctx.friends?.enabled || ctx.friends.active; drawGoal(); drawQuest(); } };
  // while driving: pressing the left stick opens the pause menu
  // early in the first drive, once: how to get round a corner
  let drove = 0, wasAt = 0;
  const turnTip = () => { const now = performance.now(), dt = Math.min(.1, (now - wasAt) / 1000); wasAt = now; if (save.options.turnTip || stack.length || play.busy || ctx.trivia?.active) return;
    if ((ctx.car?.state?.speed || 0) > 5) drove += dt; if (drove > 14) { save.options.turnTip = true; play.keep(); hud.message(matchMedia('(pointer: coarse)').matches ? 'Tight corner? Hold DRIFT while you turn' : 'Tight corner? Hold SPACE, or SHIFT to drift', 6000); } };
  const update = dt => { tickGoal(); turnTip(); map.update(dt || 0); const p = [...(navigator.getGamepads?.() || [])].find(p => p?.connected), on = !!(p && p.buttons[10]?.pressed); if (on && !padWas && !stack.length) open('pause'); padWas = on; held.s = on; held.a = !!p?.buttons[0]?.pressed; held.b = !!p?.buttons[1]?.pressed; };

  // the pause button and the P key belong to the HUD; its pause becomes this menu
  ctx.el.addEventListener('game-pause', e => { if (e.detail?.paused) { if (!stack.length && !ctx.trivia?.asking) open('pause'); } else if (stack.length && !hidden) close(); });
  play.on('coins', () => { const c = panel.querySelector('.dx-coins'); if (c) c.textContent = num(save.coins) + ' coins'; });
  if (!save.cars.includes(starter())) save.cars.unshift(starter());                 // everybody owns the starter; cars bought before stay bought
  if (!save.cars.includes(save.car) || !(ctx.car?.cars || []).some(c => c.id === save.car)) save.car = starter();
  if (save.car && save.car !== ctx.car?.id) { try { ctx.car?.setCar?.(save.car); } catch { /* the starter will do */ } }
  applyOptions(false);
  open('title'); if (ctx.friends?.invited) open('friends');
  return { open, close, ask, update, map, garage: toGarage, shop, rules: GARAGE, get screen() { return stack.length ? stack[stack.length - 1].name : null; }, el: root };
};
