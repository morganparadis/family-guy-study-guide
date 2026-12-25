// Things to play and win: points (the points), small games, trophies, questions on the pages people read, and a quiz for each character that somebody can own.
// Everything here is kept in this browser (store.play). Only owners and the Sixty Seconds board use the shared scores in scores.js.

// Which questions are about whom. A question belongs to the first of the main characters it names, and to any smaller character it names or whose name is the answer.
// How every quiz and game ends: the score, a line on how it went, what it earned, and the buttons. What was missed, sharing, and the boards come after it.
// pay is a number of points or a few words. stamp marks a good result ("Perfect!"). pic goes beside the score, and more goes between the line and the points.
let endCount = 0;
const endBox = ({ head, say = '', pay = null, row = '', stamp = '', pic = '', more = '', id = '' }) => {
  const n = 'end-say-' + ++endCount;
  return `<div class="end${stamp ? ' good' : ''}${pic ? ' has-pic' : ''}">${pic ? `<div class="end-pic">${pic}</div>` : ''}<div class="end-in">${stamp ? `<b class="end-stamp">${stamp}</b>` : ''}<h2${id ? ` id="${id}"` : ''} tabindex="-1" aria-describedby="${n}">${head}</h2>${say ? `<p id="${n}">${say}</p>` : `<span id="${n}" hidden></span>`}${more}${pay == null ? '' : `<p class="end-pay">${typeof pay === 'number' ? pay > 0 ? `+${pay.toLocaleString('en-US')} point${pay === 1 ? '' : 's'}` : 'No points this time' : pay}</p>`}</div><div class="row">${row}</div></div>`;
};
const MAIN_WHO = { peter: 'Peter', lois: 'Lois', stewie: 'Stewie', brian: 'Brian', chris: 'Chris', meg: 'Meg', quagmire: 'Quagmire', cleveland: 'Cleveland', joe: 'Joe' };
const WHO_ENOUGH = 12, WHO_ROUND = 10, WHO_WEEK = 20;
// The questions about one character that are open this week, the same ones for everybody, changing on Monday (UTC) with the leaderboard.
// Half of them can only come up in even weeks and half in odd weeks, so none repeats from the week before unless a character has too few. New questions join without reshuffling the rest.
const weekNow = (t = Date.now()) => Math.floor((t / 864e5 + 3) / 7), weekEnds = (t = Date.now()) => Math.ceil((weekNow(t) + 1) * 7 - 3 - t / 864e5);
const weekSet = (pool, week, hash) => {
  const l = pool.map(x => ({ x, off: (hash('half ' + x.q) >>> 9 & 1) !== week % 2, n: hash(week + ' ' + x.q) })).sort((a, b) => a.off - b.off || a.n - b.n), mine = l.filter(x => !x.off).length;
  return l.slice(0, Math.max(WHO_ENOUGH, Math.min(WHO_WEEK, mine))).map(x => x.x);
};
const askedAbout = function* (facts, people) {
  // A first name alone is not enough for these: most questions with the name are about somebody else, so only the ones marked as theirs count.
  const marked = new Set(['luke-inmate', 'james-the-cat']);
  const by = new Map(), put = (s, x) => { if (!by.has(s)) by.set(s, []); by.get(s).push(x); }, clean = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), first = { carter: 'Carter', barbara: 'Barbara', bonnie: 'Bonnie', loretta: 'Loretta', jillian: 'Jillian', herbert: 'Herbert', bruce: 'Bruce', mort: 'Mort', jerome: 'Jerome', donna: 'Donna' };
  const main = Object.entries(MAIN_WHO).map(([s, n]) => [s, new RegExp(`\\b${n}\\b(?!'s (Two|Got|Daughter|Def|Sister))`)]);
  const rest = people.filter(p => !MAIN_WHO[p.slug] && !marked.has(p.slug)).map(p => [p.slug, new RegExp(`(^|[^A-Za-z])(${[p.name, p.full, first[p.slug]].filter(Boolean).map(n => clean(n.replace(/ \(.*/, '').replace(/^The /, ''))).join('|')})(?![A-Za-z]| (?!Griffin|Brown)[A-Z][a-z])`)]);
  let done = 0; for (const x of facts) {
    if (++done % 25 === 0) yield; if (x.wrong.length !== 3) continue; if (x.who) { put(x.who, x); continue; }
    const q = x.q.replace(/"[^"]*"/g, ' ').replace(/Cleveland Jr/g, 'Junior').replace(/New Brian/g, 'the new dog'); let at = 1e9, one = null;
    for (const [s, re] of main) { const m = q.search(re); if (m >= 0 && m < at) { at = m; one = s; } if (x.a === MAIN_WHO[s] || x.a.startsWith(MAIN_WHO[s] + ' ' + (s === 'joe' ? 'Swanson' : 'Griffin'))) { one = s; at = -1; } }
    if (one) put(one, x); for (const [s, re] of rest) if (re.test(q) || re.test(x.a)) put(s, x);
  }
  return by;
};

// a saved game with a damaged part keeps everything else: any part that is not the kind of thing it should be starts over
const mend = (fresh, had) => { const out = { ...fresh, ...(had && typeof had === 'object' ? had : {}) }, kind = v => v === null || v === undefined ? '' : Array.isArray(v) ? 'list' : typeof v; for (const k in fresh) if (kind(fresh[k]) && kind(out[k]) !== kind(fresh[k])) out[k] = fresh[k]; return out; };

// Screen readers miss words that are put on the page together with the box that holds them, like the right answer to a question.
// So anything drawn with data-told is also said here, once, in a line that is always on the page. data-told="wait" is for lists that change with every letter typed.
let toldAt, toldLast = ''; const aloud = (t, wait) => { const p = document.getElementById('aloud'); if (!p || !t || (wait && t === toldLast)) return; clearTimeout(toldAt); p.textContent = ''; toldAt = setTimeout(() => { toldLast = t; p.textContent = t; }, wait ? 900 : 120); };
const wordsIn = box => { const c = box.cloneNode(true), l = []; c.querySelectorAll('figure,button,details,.row,.ct-clock').forEach(x => x.remove()); c.querySelectorAll('li strong').forEach(x => x.append(':')); c.querySelectorAll('h1,h2,.meta,.end-pay,li').forEach(x => { if (!/[.!?:]\s*$/.test(x.textContent)) x.append('.'); }); for (const w = document.createTreeWalker(c, 4); w.nextNode();) l.push(w.currentNode.data.trim()); return l.filter(Boolean).join(' ').replace(/ (?=[.,:])/g, ''); }; // what a box says, without its buttons

const startPlay = h => {
  const { esc, plural, shuffle, faceOf, person, people, facts, store, save, calm, clips, playClip, epHref, byCode, pickNote, factQ, eps } = h;
  const blank = () => ({ all: 0, now: null, book: {}, sort: {}, streak: 0, last: '', daily: {}, punch: {}, wear: {}, who: {}, seen: {}, best: {}}), F = store.play = mend(blank(), store.play), el = () => document.getElementById('play');
  const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, hash = s => { let n = 2166136261; for (let i = 0; i < s.length; i++) n = Math.imul(n ^ s.charCodeAt(i), 16777619); return n >>> 0; };
  // the questions arrive after the front page is up, so everything sorted from them is filled in by learn()
  // a character can be won without a picture: a plain card stands in, and never a drawing
  const mugOf = s => faceOf(s) || `<span class="face no-photo"><span>No photo</span></span>`;
  const idOf = new Map(); let about = new Map(); const riders = [], rides = new Set(), byQ = new Map(), inEp = new Map(), anyQ = [];
  const know = l => { for (const x of l) byQ.set(x.q, x); }; // a quiz can start before the rest of the questions are here, and its answers still count
  const learn = function* () {
    about = yield* askedAbout(facts, people); riders.push(...people.filter(p => (about.get(p.slug) || []).length >= WHO_ENOUGH).sort((a, b) => about.get(b.slug).length - about.get(a.slug).length)); for (const p of riders) rides.add(p.slug);
    yield; for (const x of facts) { byQ.set(x.q, x); idOf.set(hash(x.q).toString(36), x); if (x.wrong.length !== 3) continue; for (const [, t] of (x.q + ' ' + x.extra).matchAll(/"([^"]+)"/g)) { const k = t.replace(/[,.]$/, ''); if (!inEp.has(k)) inEp.set(k, []); inEp.get(k).push(x); } if ((x.level === 3 || x.level === 4) && !/\bwhich (episode|season)\b/i.test(x.q)) anyQ.push(x); }
    learned = true;
  };
  // a page that opens before the questions are here keeps a place for them, and fill() puts them in
  let learned = false; const fill = () => document.querySelectorAll('[data-wait]').forEach(x => { const [kind, id] = x.dataset.wait.split('/'); x.outerHTML = learned ? kind === 'own' ? ownerBox(id) : popQuiz(kind, id) : ''; });
  const RANKS = [[0, 'Freshman'], [75, 'Sophomore'], [250, 'Junior'], [600, 'Senior'], [1200, 'Honor student'], [2500, 'Class president'], [5000, 'Valedictorian']], rank = n => RANKS.filter(r => r[0] <= n).length - 1;

  // ---- points, and the little note that pops up when you win some ----
  const stub = document.createElement('div'); stub.className = 'stub'; stub.setAttribute('role', 'status'); document.body.append(stub); let gone;
  // Neither note may sit on a question or its answers. Each goes to the bottom of the screen, or to the top when a question is down there, and when there is no room at all it waits.
  const PLAYING = '.ans,.mem,.guess,.gb,[data-check],[data-next],[data-more],[data-on],[data-fake="real"],[data-fake="next"],#type,#flip,#got';
  const questions = () => [...document.querySelectorAll('main .pop,#guess .gs'), ...[...document.querySelectorAll('main .stage')].filter(s => s.offsetParent && s.querySelector(PLAYING) && !s.querySelector('.end')).flatMap(s => [...s.children])].filter(x => x.offsetParent).map(x => x.getBoundingClientRect()).filter(r => r.height && r.bottom > 0 && r.top < innerHeight);
  const clear = box => {
    const q = questions(), w = box.offsetWidth, free = () => { const l = box.offsetLeft - (box === stub ? w / 2 : 0), t = box.offsetTop; return !q.some(r => r.left < l + w + 8 && r.right > l - 8 && r.top < t + box.offsetHeight + 8 && r.bottom > t - 8); };
    if (free()) return true; box.classList.toggle('high'); if (free()) return true; box.classList.toggle('high'); return false;
  };
  const late = []; let minding = 0, upAt = 0;
  const mind = () => {
    if (!note.hidden) note.classList.toggle('held', !clear(note) && !note.contains(document.activeElement));
    if (stub.classList.contains('up') && !clear(stub)) { stub.classList.remove('up'); if (Date.now() - upAt < 1200) late.unshift(stub.textContent); }
    if (late.length && !stub.classList.contains('up')) { stub.textContent = late[0]; if (clear(stub)) { late.shift(); upAt = Date.now(); void stub.offsetWidth; stub.classList.add('up'); clearTimeout(gone); gone = setTimeout(() => stub.classList.remove('up'), 2600); } }
    if (note.hidden && !late.length && !stub.classList.contains('up')) { clearInterval(minding); minding = 0; }
  };
  const watch = () => { minding ||= setInterval(mind, 150); mind(); };
  const heard = new WeakSet(); new MutationObserver(() => { for (const x of document.querySelectorAll('main [data-told]')) if (!heard.has(x)) { heard.add(x); aloud([...x.children].map(c => c.textContent).join(' ').trim() || x.textContent.trim(), x.dataset.told === 'wait'); } }).observe(document.getElementById('main'), { childList: true, subtree: true });
  const tell = t => { for (let i = late.length; i--;) if (late[i][0] === '+') late.splice(i, 1); stub.classList.remove('up'); late.push(t); watch(); }; // news of points gives way to newer news
  const count = () => document.querySelectorAll('[data-tix]').forEach(x => { x.textContent = F.now.toLocaleString('en-US'); });
  const shown = n => [...document.querySelectorAll('.end-pay')].some(x => x.offsetParent && +(x.textContent.match(/^\+([\d,]+)/)?.[1].replace(/,/g, '') || 0) >= n); // the box at the end of a game says it already
  const win = (n, why = '') => { if (n < 1) return; const was = rank(F.all); F.all += n; F.now += n; save(); count(); const is = rank(F.all); if (is > was) tell(`You moved up: ${RANKS[is][1]}!`); else setTimeout(() => { if (!shown(n)) tell(`+${plural(n, 'point')}${why ? ' ' + why : ''}`); }); if (is > was) party(); punches(); };
  const party = () => {
    if (calm.matches || document.querySelector('canvas.party')) return; const c = document.createElement('canvas'), g = c.getContext('2d'); c.className = 'party'; c.width = innerWidth; c.height = innerHeight; document.body.append(c);
    const ink = ['#d2161e', '#ffd60a', '#2f7fc1', '#3f9a4a', '#ef7fa6'];
    const l = Array.from({ length: 90 }, () => ({ x: innerWidth / 2, y: innerHeight * .75, a: (Math.random() - .5) * 13, b: -8 - Math.random() * 13, r: Math.random() * 6, t: (Math.random() - .5) * .3, c: ink[Math.floor(Math.random() * ink.length)] })), t0 = performance.now();
    const step = t => { g.clearRect(0, 0, c.width, c.height); for (const p of l) { p.x += p.a; p.y += p.b; p.b += .38; p.a *= .985; p.r += p.t; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.strokeStyle = '#111'; g.lineWidth = 1.5; g.beginPath(); g.rect(-6, -4, 12, 8); g.fill(); g.stroke(); g.restore(); } if (t - t0 < 2600) requestAnimationFrame(step); else c.remove(); };
    requestAnimationFrame(step);
  };

  if (typeof F.now !== 'number') F.now = F.all;

  // ---- the yearbook: a photo of everybody we have a picture of ----
  const album = people.filter(p => faceOf(p.slug)), PACK = 30;
  const give = (s = shuffle(album)[0].slug) => { const old = !!F.book[s]; F.book[s] = (F.book[s] || 0) + 1; if (old) { F.now += 4; F.all += 4; } save(); count(); return { s, old }; };
  const gotPhotos = () => album.filter(p => F.book[p.slug]).length;
  const book = (fresh = []) => {
    const free = F.freeDay !== day(), n = gotPhotos(), short = PACK - F.now;
    el().innerHTML = `<h2>Your yearbook</h2><p>${n} of ${album.length} photos so far. You get a free one every day, three for ${PACK} points, and now and then somebody hands you one. A photo you already have turns into 4 points.</p>${fresh.length ? `<ul class="new">${fresh.map(({ s, old }) => `<li>${faceOf(s)}<strong>${esc(person.get(s).name)}</strong><small>${old ? 'You have this one: +4 points' : 'New!'}</small></li>`).join('')}</ul>` : ''}
    <div class="row">${free ? '<button class="btn go" data-free>Get today\'s free photo</button>' : ''}<button class="btn${free ? '' : ' go'}" data-pack${F.now < PACK ? ' disabled' : ''}>Three photos for ${PACK} points</button>${back}</div><p><small>You have <b data-tix>${F.now.toLocaleString('en-US')}</b> points to spend.${short > 0 ? ` Win ${short} more and you can buy three photos.` : ''} Spending never lowers your class.</small></p>
    <ul class="album">${album.map(p => F.book[p.slug] ? `<li><a href="#who/${p.slug}">${faceOf(p.slug)}<span>${esc(p.name)}</span></a></li>` : `<li class="blank"><b aria-hidden="true">?</b><span>${esc(p.name)}</span></li>`).join('')}</ul>`;
    el().onclick = e => { let got; if (e.target.closest('[data-free]') && F.freeDay !== day()) { F.freeDay = day(); got = [give()]; } else if (e.target.closest('[data-pack]') && F.now >= PACK) { F.now -= PACK; got = [give(), give(), give()]; } if (!got) return; save(); count(); if (got.some(x => !x.old)) party(); punches(); book(got); el().scrollIntoView({ block: 'start' }); el().querySelector('.row .btn:not(:disabled)')?.focus({ preventScroll: true }); };
  };

  // ---- things that happen while you look around. Jokes of our own, not things from the show ----
  const EVENTS = [['peter', 'Peter naps on your couch all afternoon and leaves some points in the cushions.', 8], ['stewie', 'Stewie needed parts for a machine. He took some points and will not discuss it.', -5], ['brian', 'Brian asks you to read forty pages of his new novel. You earn every one of these points.', 10], ['mayor-west', 'Mayor West names a holiday after you, then forgets which day it is.', 10], ['evil-monkey', 'Something is breathing in your closet. It is pointing at you. You drop a few points on the way out.', -4],
    ['giant-chicken', 'A fight crashes straight through this page. When the feathers settle, there are points on the floor.', 12], ['tom-tucker', 'Tom Tucker reads your score on the evening news. He gets it wrong in your favor.', 7], ['carter', 'Carter heard you had points. Now he has some of them.', -6], ['meg', 'Meg saved you a seat at lunch. You sit in it. She is so happy she gives you a photo.', 'photo'], ['death', 'Death had the wrong address. He leaves some points for the trouble.', 9], ['cleveland', 'A bathtub lands on this page. Cleveland is fine. There are points in the tub.', 8],
    ['bruce', 'Bruce is calling the raffle tonight, and oh, it is your number.', 11], ['seamus', 'Seamus pays you back the points he owed you. You never lent him any.', 6], ['joe', 'Joe runs your license plate. You are clean, and he is a little let down.', 7], ['greased-up-deaf-guy', 'The Greased-up Deaf Guy slides past with some of your points. Nobody could hold on to him.', -5], ['angela', 'Angela signs your brewery time sheet without looking at it.', 9], ['principal-shepherd', 'Principal Shepherd lost the grades, so everybody gets extra credit.', 10], ['rupert', 'Rupert saw the whole thing and says nothing. He slips you a photo.', 'photo'],
    ['jerome', 'Jerome slides one down the bar to you. There are points under the coaster.', 6], ['kool-aid-man', 'The Kool-Aid Man comes through the wall, sees your face, and pays for the wall.', 12], ['chris', 'Chris found a photo in his laundry pile and thinks it might be yours.', 'photo'], ['lois', 'Lois is giving piano lessons for points today. You are very bad. She pays you to stop.', 9]].filter(x => faceOf(x[0]));
  const note = document.createElement('div'); note.className = 'event'; note.hidden = true; note.setAttribute('role', 'status'); document.body.append(note); let from = null; note.addEventListener('focusin', e => { if (!note.contains(e.relatedTarget)) from = e.relatedTarget; });
  const shutNote = () => { const inside = note.contains(document.activeElement); note.hidden = true; if (inside) (from?.getClientRects().length ? from : document.getElementById('main')).focus({ preventScroll: true }); from = null; }; note.onclick = e => { if (e.target.closest('a')) note.hidden = true; else if (e.target.closest('button')) shutNote(); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !note.hidden && !document.querySelector('dialog[open],.menu [aria-expanded=true]')) shutNote(); });
  const happen = () => {
    if (!note.hidden) return; F.evN = (F.evN || 0) + 1; const [s, say, pay] = shuffle(EVENTS.filter(x => x[0] !== F.evLast))[0]; F.evLast = s; let end;
    if (pay === 'photo') { const g = give(); end = g.old ? `It is ${person.get(g.s).name}, and you had that one: +4 points` : `New yearbook photo: ${person.get(g.s).name}`; } else { const n = pay < 0 ? -Math.min(-pay, F.now) : pay; F.now += n; if (n > 0) F.all += n; end = n < 0 ? `You lost ${plural(-n, 'point')}` : n ? `+${n} points` : 'You had no points to lose'; }
    save(); count(); note.innerHTML = `${faceOf(s)}<div><strong>Something happened!</strong><p>${esc(say)}</p><b>${esc(end)}</b></div><button aria-label="Close">\u00d7</button>`; note.hidden = false; watch(); punches();
  };

  // said once, and it stays until it is closed or another page opens
  const warn = t => { note.innerHTML = `${faceOf('stewie') || '<span></span>'}<div><strong>Not being saved</strong><p>${esc(t)}</p></div><button aria-label="Close">\u00d7</button>`; note.hidden = false; watch(); };

  // ---- trophies ----
  const eggs = () => { try { return JSON.parse(localStorage.getItem('fg-secrets')).length || 0; } catch { return 0; } }, tapes = () => { try { const t = JSON.parse(localStorage.getItem('fg-drive-v1')).tapes; return (Array.isArray(t) ? t : Object.keys(t || {})).length; } catch { return 0; } }, seen = k => Object.keys(F.seen).filter(x => x.startsWith(k + '/')).length, tops = () => Object.values(F.who).filter(n => n >= 9).length;
  let more = null; const puzzles = () => more ||= startPuzzles({ scene: h.scene, el, esc, plural, shuffle, faceOf, people, byCode, epHref, eps, F, save, win, party, day, hash, back, calm });
  const PUNCH = [
    ['ep10', 'Channel surfer', 'Open 10 episode pages', () => [seen('ep'), 10]], ['ep100', 'Never leaves the couch', 'Open 100 episode pages', () => [seen('ep'), 100]], ['who25', 'Knows everybody', 'Read 25 character files', () => [seen('who'), 25]],
    ['cut25', 'This is like that time', 'Open 25 cutaways', () => [seen('cut'), 25]], ['canon', 'Continuity police', 'Read every canon section', () => [seen('canon'), 13]], ['story5', 'Follows the thread', 'Open 5 storylines', () => [seen('story'), 5]],
    ['day3', 'Back again', 'Play the Daily Quiz 3 days in a row', () => [F.topStreak || 0, 3]], ['day7', 'Season pass', 'Play the Daily Quiz 7 days in a row', () => [F.topStreak || 0, 7]], ['five', 'Clean sweep', 'Get all of a Daily Quiz right', () => [F.best.daily || 0, 5]],
    ['fast', 'Quick on the draw', 'Score 12 in Sixty Seconds', () => [F.best.sprint || 0, 12]], ['zoom', 'Eagle eye', 'Name 10 in a row in Zoomed In', () => [F.best.zoom || 0, 10]], ['match', 'Steel trap', 'Finish Memory Match in 14 turns or fewer', () => [F.best.match && F.best.match <= 14 ? 1 : 0, 1]],
    ['who1', 'Biggest fan', 'Get 9 or more on a character quiz', () => [tops(), 1]], ['who10', 'Fan club president', 'Get 9 or more on 10 character quizzes', () => [tops(), 10]], ['book', 'Class photographer', 'Collect 25 yearbook photos', () => [gotPhotos(), 25]], ['book2', 'Yearbook editor', 'Collect 100 yearbook photos', () => [gotPhotos(), 100]], ['fake', 'Lie detector', 'Get a streak of 10 in Real or Fake', () => { try { return [JSON.parse(localStorage.getItem('fg-real-or-fake')).top || 0, 10]; } catch { return [0, 10]; } }],
    ['clam', 'Closing time', 'Finish a game at the Clam', () => [F.clamDone || 0, 1]], ['sort', 'A place for everything', 'Solve 7 Sort it out puzzles', () => [F.sorted || 0, 7]], ['order', 'Knows the timeline', 'Get 5 in a row in What came first?', () => [F.best.order || 0, 5]], ['redo', 'Learned something', 'Make up 20 questions you missed', () => [F.fixed || 0, 20]], ['found', 'Finders keepers', 'Find 10 A+ stamps on pictures', () => [F.got || 0, 10]], ['eggs', 'Snoop', 'Find 5 of the site\'s secrets', () => [eggs(), 5]], ['tapes', 'Tape collector', 'Unlock 10 tapes in the driving game', () => [tapes(), 10]]
  ];
  const punches = () => { for (const [id, name, , at] of PUNCH) { const [n, of] = at(); if (n >= of && !F.punch[id]) { F.punch[id] = day(); F.all += 25; F.now += 25; save(); count(); setTimeout(() => { tell(`Trophy: ${name}! +25 points`); party(); }, 900); } } };

  // ---- site colors, one for each class you move up ----
  const PAINTS = [['', 'Griffin red', 0], ['brewery', 'Brewery brown', 1], ['clam', 'Clam green', 2], ['meg', 'Meg pink', 3], ['petoria', 'Petoria purple', 5]];
  const dress = () => { if (F.wear.paint) document.documentElement.dataset.paint = F.wear.paint; else delete document.documentElement.dataset.paint; };

  // ---- owners ----
  // owners start over every Monday (leaderboard/setup.sql). A database without that rule yet sends no "fresh", and the pages say nothing about weeks.
  const newIn = () => { const n = weekEnds(); return n < 2 ? 'within a day' : `in ${n} days`; };
  const HOLD = 7, weekly = () => [...owners?.values() || []].some(o => o.fresh != null);
  let owners = null, ownersAt = 0, asking = null, ownersLost = false;
  const loadOwners = async (now) => {
    if (!fgScores.on) return null; if (!now && Date.now() - ownersAt < 60000) return asking || owners; if (asking) return asking;
    ownersAt = Date.now(); asking = fgScores.owners().then(l => {
      if (!Array.isArray(l)) throw new Error('no list'); ownersLost = false; owners = new Map(l.map(x => [x.who, x]));
      for (const s of Object.keys(F.mine || {})) if (!owners.get(s)?.mine) { delete F.mine[s]; const o = owners.get(s); if (o) { (F.lost ||= {})[s] = o.name; tell(`${o.name} took ${person.get(s)?.name || s} from you!`); } }
      for (const x of l) if (x.mine && F.lost) delete F.lost[x.who]; F.mine = Object.fromEntries(l.filter(x => x.mine).map(x => [x.who, 1])); save(); return owners;
    }).catch(() => { ownersLost = true; ownersAt = 0; return owners; }).finally(() => { asking = null; }); return asking;
  };
  const clock = s => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')}`;
  const plate = s => { const o = owners?.get(s); return o ? `<b>${o.mine ? 'You own this one' : `Owned by ${esc(o.name)}`}</b> ${o.score} of 10 in ${clock(+o.secs)}${o.fresh === false && o.score >= HOLD ? ` <em>${o.mine ? `Defend it: get ${HOLD} right on this week's questions` : `Not defended yet this week: ${HOLD} right takes it`}</em>` : ''}` : owners ? '<b>Nobody owns this one</b> Top score takes it' : F.who[s] ? `<b>Your best</b> ${F.who[s]} of 10` : '<b>You have not played this one</b>'; };
  const fillPlates = () => loadOwners().then(() => document.querySelectorAll('[data-plate]').forEach(x => { x.innerHTML = plate(x.dataset.plate); }));
  const ownerBox = s => !learned ? `<div data-wait="own/${s}"></div>` : rides.has(s) ? (setTimeout(fillPlates), `<div class="deed"><div data-plate="${s}">${plate(s)}</div><a class="btn go" href="#play/who/${s}">Take the ${esc(person.get(s).name)} quiz</a></div>`) : '';

  // ---- one quiz for all the games ----
  let game = null, tick = 0; const stop = () => { clearInterval(tick); game = null; };
  const ask = (g, over) => { // g: { name, qs, i, right, secs, pick }
    const q = g.qs[g.i], done = g.pick != null, ok = done && q.opts[g.pick] === q.a;
    el().innerHTML = `<div class="row spread"><b>${esc(g.name)}: ${g.i + 1} of ${g.qs.length}</b><b>${g.right} right</b></div><div class="bar"><i style="width:${(g.i + done) / g.qs.length * 100}%"></i></div>
    <div class="card">${q.tag ? `<p class="meta">${esc(q.tag)}</p>` : ''}<p class="q" id="ask-q">${esc(q.q)}</p><div class="ans" role="group" aria-labelledby="ask-q">${q.opts.map((o, i) => `<button data-pick="${i}"${done ? ' disabled' : ''} class="${done ? o === q.a ? 'yes' : i === g.pick ? 'no' : '' : ''}">${esc(o)}${done && o === q.a ? ' (correct)' : done && i === g.pick ? ' (your answer)' : ''}</button>`).join('')}</div>${done ? `<div data-told><p><b>${ok ? 'Right.' : 'Not quite.'}</b>${ok ? '' : `<span class="sr"> The answer: ${esc(q.a)}.</span>`} ${esc(q.extra || '')}</p>${ok ? '' : (n => n && `<p class="whynot">${n}</p>`)(pickNote(q, q.opts[g.pick])) || ''}</div>` : ''}</div>
    <div class="row">${done ? `<button class="btn go" data-next>${g.i + 1 < g.qs.length ? 'Next question' : 'See how you did'}</button>` : ''}<a class="lk" href="${g.exit || '#play'}">${g.leave || 'Leave the game'}</a></div>`;
    if (!done) g.from = performance.now();
    el().onclick = e => {
      const p = e.target.closest('[data-pick]'), n = e.target.closest('[data-next]');
      if (p && g.pick == null) { g.pick = +p.dataset.pick; g.secs += (performance.now() - g.from) / 1000; mark(q.q, q.opts[g.pick] === q.a); if (q.opts[g.pick] === q.a) g.right++; else (g.miss ||= []).push(q); g.marks = (g.marks || '') + (q.opts[g.pick] === q.a ? '1' : '0'); g.keep?.(); ask(g, over); const go = el().querySelector('[data-next]'); go.focus({ preventScroll: true }); inView(go); }
      else if (n) { g.i++; g.pick = null; if (g.i >= g.qs.length) { el().onclick = null; n.disabled = true; over(g); land(); } else { ask(g, over); el().querySelector('[data-pick]').focus({ preventScroll: true }); } }
    };
  };
  const missed = g => g.miss?.length ? `<div class="card"><h3 style="margin:0">Worth another look</h3><ul class="miss">${g.miss.map(m => `<li>${esc(m.q)}<br><b>${esc(m.a)}</b></li>`).join('')}</ul></div>` : '';
  const back = '<a class="btn" href="#play">More games</a>', games = '<a class="lk" href="#play">More games</a>'; // the quiet one stands after two buttons
  // a new screen puts the keyboard and screen readers at its heading, and brings the heading into view
  const land = (always) => { const h = el().querySelector('h2'), on = document.activeElement; if (!h || !(always || !on || on === document.body || on.id === 'main' || !on.isConnected || on.disabled)) return; h.tabIndex = -1; h.focus({ preventScroll: true }); if (h.getBoundingClientRect().top < 0 || (h.closest('.end') && matchMedia('(max-width:760px)').matches)) el().scrollIntoView({ block: 'start' }); };

  // ---- the games ----
  const dailyQs = d => { const lv = { 2: 1, 3: 2, 4: 2 }, out = []; for (const [l, n] of Object.entries(lv)) out.push(...facts.filter(x => x.level === +l && x.wrong.length === 3 && x.q.length < 130 && !/\bwhich (episode|season)\b/i.test(x.q)).map(x => [hash(d + x.q), x]).sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1])); return out.map(x => ({ ...factQ(x), opts: [x.a, ...x.wrong].sort((a, b) => hash(d + a) - hash(d + b)) })); };
  const daily = () => {
    const d = day(), had = F.daily.day === d && F.daily, show = z => {
      const row = [...z.marks].map(m => `<i class="${m === '1' ? 'y' : 'n'}">${m === '1' ? 'Right' : 'Wrong'}</i>`).join(''), text = `Family Guy Daily Quiz, ${new Date(z.day + 'T12:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}: ${[...z.marks].map(m => m === '1' ? '\u{1F7E9}' : '\u{1F7E5}').join('')} ${z.right} of 5${F.streak > 1 ? `, ${F.streak} days in a row` : ''}`;
      const now = z.day === day(); el().innerHTML = `${endBox({ head: z.right === 5 ? 'All five!' : `You got ${z.right} of 5`, stamp: z.right === 5 ? 'Perfect!' : '', more: `<p class="marks">${row}</p>`, pay: z.paid || null,
        say: `${F.streak > 1 ? `That is ${F.streak} days in a row.` : now ? 'Come back tomorrow to start a streak.' : ''} ${now ? 'New questions come at midnight.' : 'It is past midnight, so five new questions are ready.'}`,
        row: `${now ? '<a class="btn go" href="#play/sprint">Play Sixty Seconds</a>' : '<button class="btn go" data-new>Play today\'s</button>'}<button class="btn" data-copy>Copy my result</button>${games}` })}<p role="status" data-said></p>${fgScores.on ? `${z.right && !z.sent ? '<div id="play-post"></div>' : ''}<section class="card board"><h3>${now ? 'Today\'s board' : 'The board for that day'}</h3><p>Everybody gets the same five questions.</p><div data-board></div></section>` : ''}${missed(z)}`;
      const board = el().querySelector('[data-board]'), post = document.getElementById('play-post'); if (board) fgScores.list(board, 'daily-' + z.day, false); if (post) fgScores.sign(post, { board: 'daily-' + z.day, score: z.right, total: 5, secs: z.secs }, { name: store.nick, onName: n => { store.nick = n; save(); }, onDone: () => { z.sent = true; save(); show(z); } });
      el().onclick = e => { if (e.target.closest('[data-new]')) { daily(); land(true); } else if (e.target.closest('[data-copy]')) navigator.clipboard.writeText(text + ' https://familyguystudyguide.com/#play/daily').then(() => { el().querySelector('[data-said]').textContent = 'Copied. Paste it anywhere.'; }, () => { el().querySelector('[data-said]').textContent = text; }); };
    };
    if (had) { show(had); return; }
    const so = F.dailyAt?.day === d ? F.dailyAt.so : {}, me = game = { name: 'Daily Quiz', qs: dailyQs(d), i: 0, right: 0, secs: 0, pick: null, ...so, miss: [...so.miss || []] }; // answers already given today stay given
    me.keep = () => { F.dailyAt = { day: d, so: { i: me.i + 1, right: me.right, secs: me.secs, marks: me.marks, miss: me.miss.map(m => ({ q: m.q, a: m.a })) } }; save(); };
    const over = g => { if (F.daily.day >= d) { show(F.daily); return; } delete F.dailyAt; const y = new Date(d + 'T12:00'); y.setDate(y.getDate() - 1); F.streak = F.last === day(y) ? F.streak + 1 : 1; F.last = d; F.topStreak = Math.max(F.topStreak || 0, F.streak); F.best.daily = Math.max(F.best.daily || 0, g.right); const paid = g.right * 5 + Math.min(F.streak, 7) * 2; F.daily = { day: d, right: g.right, paid, secs: Math.min(3600, Math.max(3, Math.round(g.secs * 10) / 10)), marks: g.marks, miss: (g.miss || []).map(m => ({ q: m.q, a: m.a })) }; save(); win(paid, F.streak > 1 ? 'with your streak' : ''); if (g.right === 5) party(); show(F.daily); }; if (me.i < me.qs.length) ask(me, over); else over(me);
  };
  const halves = new Map(); // character quizzes left halfway, until the page is closed
  const whoQuiz = s => {
    if (!rides.has(s)) { location.hash = 'play/owners'; return; } const p = person.get(s), pool = weekSet(about.get(s), weekNow(), hash);
    const begin = () => { const asked = F.asked ||= {}; const qs = ((k, l) => shuffle(l).sort((a, b) => (asked[k(a)] || 0) - (asked[k(b)] || 0)).slice(0, WHO_ROUND).map(x => { asked[k(x)] = (asked[k(x)] || 0) + 1; return x; }))(x => hash(x.q).toString(36), pool);
      play(game = { name: p.name, week: weekNow(), qs: qs.map(factQ), i: 0, right: 0, secs: 0, pick: null }); };
    const play = g => { halves.set(s, g);
      ask(g, async g => { halves.delete(s); F.whoDay = day(); const was = F.who[s] || 0; F.who[s] = Math.max(was, g.right); save(); const secs = Math.min(3600, Math.max(8, Math.round(g.secs * 10) / 10)), paid = g.right * 2 + (g.right === 10 && was < 10 ? 20 : 0); win(paid); if (g.right >= 9) party();
        const next = el().querySelector('[data-next]'); if (next) next.textContent = 'Checking the owner...'; await loadOwners(true); const o = owners?.get(s), blind = !owners || ownersLost, open = o?.fresh === false, held = open && g.right >= HOLD, beats = held || (g.right > 0 && (!o || g.right > o.score || (g.right === o.score && secs < +o.secs))); if (game !== g) return;
        el().innerHTML = `${endBox({ pic: mugOf(s), head: `${g.right} of 10 in ${clock(secs)}`, pay: paid, stamp: g.right === 10 ? 'Perfect!' : !blind && beats && !o?.mine ? 'Top score!' : g.right > 8 ? 'Nice!' : '', say: `${blind ? (g.right > was ? `That is your best on ${esc(p.name)}.` : `Your best on ${esc(p.name)} is ${F.who[s]}.`) + (fgScores.on && g.right > 0 ? ' We could not check who owns them right now, but you can still add your score.' : '') : o?.mine ? (held ? `You defended your spot. Sign your name to keep ${esc(p.name)} this week.` : beats ? 'You beat your own record.' : `You still own ${esc(p.name)}.`) : beats ? `${held ? 'It is a new week. ' : o ? `That beats ${esc(o.name)}. ` : ''}Sign your name and ${esc(p.name)} is yours.` : o ? `${esc(o.name)} still owns ${esc(p.name)} with ${o.score} of 10 in ${clock(+o.secs)}.${open && o.score >= HOLD ? ` Get ${HOLD} right this week and you take over.` : ''}` : `Nobody owns ${esc(p.name)} yet. Get at least one right and you can.`}`, row: `<button class="btn go" data-again>Play again</button><a class="btn" href="#who/${s}">Study up on ${esc(p.name)}</a><a class="lk" href="#play/owners">All the characters</a>` })}${fgScores.on && g.right > 0 ? '<div id="play-post"></div>' : ''}${missed(g)}`; land();
        el().onclick = e => { if (e.target.closest('[data-again]')) { begin(); el().querySelector('[data-pick]').focus({ preventScroll: true }); } }; const post = document.getElementById('play-post');
        if (post) fgScores.sign(post, { board: 'who-' + s, score: g.right, total: 10, secs }, { name: store.nick, onName: n => { store.nick = n; save(); }, onDone: () => loadOwners(true).then(() => { const x = owners?.get(s); if (x?.mine && !ownersLost) { party(); tell(`You own ${p.name}!`); } post.innerHTML = `<p data-told><b>${ownersLost ? 'Your score is saved.' : x?.mine ? `${esc(p.name)} is yours until somebody beats you${x.fresh == null ? '' : ' or a new week starts'}.` : 'Saved, but the owner is still ahead.'}</b></p>`; }) });
      }); };
    let was = halves.get(s); if (was && (was.week !== weekNow() || !was.marks)) { halves.delete(s); was = null; }
    el().innerHTML = `<div class="prize">${mugOf(s)}<div><h2>Who knows ${esc(p.name)} best?</h2><p><b>New questions this week.</b> Ten questions about ${esc(p.name)}, out of the ${pool.length} open this week. Everybody gets the same ${pool.length}, and new ones open ${newIn()}. The most right answers wins, and the clock breaks ties. It only runs while a question is waiting for you.</p>${weekly() ? `<p>Owners hold their spot, but they have to defend it. When new questions open on Monday, the first person to get ${HOLD} or more right takes over, and after that the best score of the week wins.</p>` : ''}<div class="deed-line" data-plate="${s}">${plate(s)}</div>${was ? `<p><b>You left this one after ${plural(was.marks.length, 'question')}, with ${was.right} right.</b>${was.pick == null ? ' The clock is still running.' : ''}</p>` : ''}<div class="row">${was ? `<button class="btn go" data-resume>${was.pick == null ? `Pick up at question ${was.i + 1}` : was.i + 1 < was.qs.length ? `Pick up at question ${was.i + 2}` : 'See how you did'}</button>` : ''}<button class="btn${was ? '' : ' go'}" data-go>${was ? 'Start over' : 'Start the clock'}</button>${back}</div></div></div>${owners ? `<section class="card board"><h3>Best on ${esc(p.name)}</h3><div data-board></div></section>` : ''}`;
    el().onclick = e => {
      if (e.target.closest('[data-resume]')) { game = was; if (was.pick == null) was.secs += (performance.now() - was.from) / 1000; play(was); const next = el().querySelector('[data-next]'); if (next) next.click(); else el().querySelector('[data-pick]').focus({ preventScroll: true }); }
      else if (e.target.closest('[data-go]')) { begin(); el().querySelector('[data-pick]').focus({ preventScroll: true }); }
    };
    const board = el().querySelector('[data-board]'); if (board) fgScores.list(board, 'who-' + s, false); else fillPlates().then(() => { if (owners && el().querySelector('[data-go]') && !el().querySelector('[data-board]')) { const on = el().querySelector('[data-go]') === document.activeElement; whoQuiz(s); if (on) el().querySelector('[data-go]').focus({ preventScroll: true }); } });
  };
  // every character, with a search box, a few filters, and a button that finds a good one to go for
  const isDue = o => o?.fresh === false, flatName = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'\u2019]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const SHOW = [['all', 'All', () => true], ['open', 'Open', o => !o], ['mine', 'Yours', o => !!o?.mine], ['due', 'Needs defending', isDue], ['theirs', 'Owned by others', o => !!o && !o.mine]], NONE = { open: 'Nobody is open right now. Take one from somebody else.', mine: 'You do not own anybody yet.', due: 'Nobody needs defending right now.', theirs: 'Nobody else owns a character right now.' };
  const showing = { q: '', by: 'all' };   // stays as you left it when you come back from a quiz
  const deedOf = s => {
    const o = owners?.get(s), best = F.who[s]; if (!owners) return plate(s);
    return `${!o ? '<b>Nobody owns this one</b>' : `<b>${o.mine ? 'You own this one' : `Owned by ${esc(o.name)}`}</b>${isDue(o) || o.mine ? '' : 'Beat '}${o.score} of 10 in ${clock(+o.secs)}${isDue(o) ? `<em>${o.mine ? `Defend it: get ${HOLD} right` : `${HOLD} right takes it`}</em>` : ''}`}${best ? `<i>Your best: ${best} of 10</i>` : ''}`;
  };
  // open ones you have not tried, then any open one, then one that has to be defended, then the lowest score to beat
  const goodOne = () => {
    const l = shuffle(riders.map(p => ({ s: p.slug, o: owners?.get(p.slug), done: p.slug in F.who }))), from = [x => !x.o && !x.done, x => !x.o, x => isDue(x.o) && x.o.mine, x => isDue(x.o), x => !x.o?.mine, () => true].map(ok => l.filter(ok)).find(x => x.length) || [];
    return (from[0]?.o && !isDue(from[0].o) ? from.sort((a, b) => a.o.score - b.o.score || b.o.secs - a.o.secs) : from)[0]?.s;
  };
  const ownersPage = () => {
    let asks = fgScores.on;
    el().innerHTML = `<h2>Own a character</h2><div class="deed own-top"><div data-stand></div><button class="btn go" data-find>Pick one for me</button></div><div class="own-find"><p>Get the best score on a quiz and that character is yours until somebody beats you.</p><label>Find a character<input type="search" value="${esc(showing.q)}" autocomplete="off" spellcheck="false" enterkeyhint="search"></label><div class="own-by" role="group" aria-label="Which characters to show">${SHOW.map(([k, t]) => `<button data-by="${k}">${t} <span></span></button>`).join('')}</div></div><p class="count" role="status"></p><ul class="stalls own-list">${riders.map(p => `<li data-who="${p.slug}"><a href="#play/who/${p.slug}">${mugOf(p.slug)}<strong>${esc(p.name)}</strong><span></span></a></li>`).join('')}</ul><div class="row" data-none hidden><button class="btn" data-all>Show every character</button></div><div class="row">${back}</div>`;
    const list = el().querySelector('.own-list'), box = el().querySelector('.own-find input'), by = el().querySelector('.own-by'), out = el().querySelector('.count'), cards = [...list.querySelectorAll('li')].map((li, i) => ({ li, p: riders[i], name: flatName(`${riders[i].name} ${riders[i].full || ''}`) }));
    const known = () => !!owners && !ownersLost, put = (x, t) => { if (x.textContent !== t) x.textContent = t; };
    const sift = () => {
      const pick = known() ? SHOW.find(x => x[0] === showing.by) : SHOW[0], words = flatName(showing.q).split(' ').filter(Boolean); let n = 0;
      for (const c of cards) { c.li.hidden = !(pick[2](owners?.get(c.p.slug)) && words.every(w => c.name.includes(w))); if (!c.li.hidden) n++; }
      const order = pick[0] === 'due' ? [...cards].sort((a, b) => !!owners.get(b.p.slug)?.mine - !!owners.get(a.p.slug)?.mine) : cards, now = list.querySelectorAll('li'); if (order.some((c, i) => c.li !== now[i])) list.append(...order.map(c => c.li));
      by.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.by === pick[0])); el().querySelector('[data-none]').hidden = n > 0;
      put(out, n ? `${plural(n, 'character')}${pick[0] === 'due' ? `. Get ${HOLD} right this week to take one or keep yours.` : ''}` : words.length ? `No match for "${showing.q.trim()}"${pick[0] === 'all' ? '' : ` in "${pick[1]}"`}.` : NONE[pick[0]]);
    };
    const paint = () => {
      const n = Object.fromEntries(SHOW.map(([k, , ok]) => [k, riders.filter(p => ok(owners?.get(p.slug))).length])), ok = known();
      el().querySelector('[data-stand]').innerHTML = `<b>${ok ? `You own ${n.mine}. ${n.open} ${n.open === 1 ? 'is' : 'are'} open.` : `${riders.length} characters to own`}</b> ${ok || asks || !fgScores.on ? '' : 'We could not check who owns them right now. '}New questions open ${newIn()}.`;
      by.hidden = !ok;
      by.querySelectorAll('button').forEach(x => { x.querySelector('span').textContent = ok ? n[x.dataset.by] : ''; x.hidden = ok && x.dataset.by !== 'all' && x.dataset.by !== showing.by && (!n[x.dataset.by] || n[x.dataset.by] === riders.length); });
      if (ok && !by.querySelector('button:not([hidden]):not([data-by=all])')) by.hidden = true;   // nothing to narrow down yet
      for (const { li, p } of cards) { const o = owners?.get(p.slug); li.className = o?.mine ? 'mine' : ''; li.querySelector('a').lastElementChild.innerHTML = deedOf(p.slug); }
      sift();
    };
    box.oninput = () => { showing.q = box.value; sift(); };
    el().onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if ('find' in b.dataset) { const s = goodOne(); if (s) location.hash = 'play/who/' + s; }
      else if (b.dataset.by) { showing.by = b.dataset.by; sift(); }
      else if ('all' in b.dataset) { showing.by = 'all'; showing.q = box.value = ''; sift(); box.focus(); }
    };
    paint(); loadOwners().then(() => { asks = false; if (list.isConnected) paint(); });
  };
  const sprint = () => {
    const pool = () => shuffle(facts.filter(x => x.level < 4 && x.wrong.length === 3 && x.q.length < 105 && Math.max(x.a.length, ...x.wrong.map(w => w.length)) < 40));
    const intro = () => { el().innerHTML = `<h2>Sixty Seconds</h2><p>Answer as many as you can in a minute. A right answer adds one, a wrong one takes one away, and five in a row buys five more seconds. Your score is added to your points.</p><p>${F.best.sprint ? `Your best is ${F.best.sprint}.` : 'No score yet.'}</p><div class="row"><button class="btn go" data-go>Start the clock</button>${back}</div>`; el().onclick = e => { if (e.target.closest('[data-go]')) go(); }; };
    const go = () => {
      const qs = pool(), me = game = { sprint: 1 }; let i = 0, n = 0, top = 0, hot = 0, end = Date.now() + 60000;
      el().innerHTML = '<div class="row spread"><b data-left>60 seconds</b><b data-n>Score: 0</b></div><div class="bar"><i data-fuse style="width:100%"></i></div><div class="card quick"><p class="q"></p><div class="ans"></div></div><p data-hot></p>';
      const draw = () => { const q = me.q = factQ(qs[i++ % qs.length]), held = !document.activeElement || document.activeElement === document.body || el().contains(document.activeElement); el().querySelector('.q').textContent = q.q; el().querySelector('.ans').innerHTML = q.opts.map((o, k) => `<button data-pick="${k}">${esc(o)}</button>`).join(''); if (held) el().querySelector('[data-pick]').focus({ preventScroll: true }); };
      el().onclick = e => {
        const b = e.target.closest('[data-pick]'); if (!b || me.wait || me !== game) return; const ok = me.q.opts[+b.dataset.pick] === me.q.a; me.wait = true; mark(me.q.q, ok); if (!ok) (me.miss ||= []).push(me.q); b.className = ok ? 'yes' : 'no'; if (!ok) el().querySelectorAll('.ans button')[me.q.opts.indexOf(me.q.a)].className = 'yes'; aloud(ok ? 'Right.' : `No. ${me.q.a}.`);
        n = Math.max(0, n + (ok ? 1 : -1)); top = Math.max(top, n); hot = ok ? hot + 1 : 0; if (hot && hot % 5 === 0) end += 5000; el().querySelector('[data-n]').textContent = `Score: ${n}`; el().querySelector('[data-hot]').textContent = hot > 1 ? `${hot} in a row${hot % 5 ? '' : '. Five more seconds!'}` : '';
        setTimeout(() => { me.wait = false; if (game === me) draw(); }, ok ? 220 : 900);
      };
      draw(); clearInterval(tick); tick = setInterval(() => {
        if (game !== me) { clearInterval(tick); return; } const ms = Math.max(0, end - Date.now()), left = el().querySelector('[data-left]'); if (left) { left.textContent = plural(Math.ceil(ms / 1000), 'second'); el().querySelector('[data-fuse]').style.width = Math.min(100, ms / 600) + '%'; } if (ms) return; clearInterval(tick); game = null;
        F.sprintDay = day(); const best = n > (F.best.sprint || 0); if (best) F.best.sprint = n; save(); if (n > 11) party(); win(n);
        const owe = owed().length; el().innerHTML = `${endBox({ head: `You scored ${n}`, pay: n, stamp: best && n > 5 ? 'New best!' : n > 11 ? 'Nice!' : '', say: `${best ? 'That is your best yet.' : `Your best is ${F.best.sprint || 0}.`} ${n > 19 ? 'Somebody check this kid for notes.' : n > 11 ? 'The clock wants a rematch.' : n > 5 ? 'Warmed up now. Go again.' : n ? 'The clock won that one.' : 'The clock did not even break a sweat.'}`,
          row: `<button class="btn go" data-go>Play again</button>${owe ? '<a class="btn" href="#play/redo">Make up what you missed</a>' : '<a class="btn" href="#play/daily">Take the Daily Quiz</a>'}${games}` })}${fgScores.on && n ? '<div id="play-post"></div>' : ''}${missed(me)}`; el().onclick = e => { if (e.target.closest('[data-go]')) go(); }; land(); // at the heading, not the button: a key pressed late must not start another minute
        const post = document.getElementById('play-post'); if (post) fgScores.sign(post, { board: 'sprint', score: Math.min(n, 90), total: 1 }, { name: store.nick, onName: x => { store.nick = x; save(); }, onDone: () => { post.insertAdjacentHTML('beforeend', '<p><a href="#scores">See the leaderboard</a></p>'); } });
      }, 200);
    }; intro();
  };
  const faced = people.filter(p => faceOf(p.slug));
  let zoomRun = 0; // the streak lasts through a visit to somebody's page, but not through walking away from a face
  const zoom = () => {
    let run = zoomRun; const known = shuffle(faced.slice(0, 24)).slice(0, 6), deck = [...known, ...shuffle(faced.filter(p => !known.includes(p)))]; let i = 0; // the first six are people most fans know
    const next = () => {
      zoomRun = 0; const p = deck[i++ % deck.length], opts = shuffle([p, ...shuffle((i <= known.length ? faced.slice(0, 40) : faced).filter(x => x !== p)).slice(0, 3)]); let worth = 5, done = false; const face = faceOf(p.slug), z = +(face.match(/--z:([\d.]+)/) || [0, 1])[1];
      el().innerHTML = `<div class="row spread"><b>Zoomed In</b><b>${run ? `${run} in a row` : 'Who is this?'}</b></div><div class="lens">${face}</div><p data-worth role="status">Worth ${worth} points. Zooming out costs one.</p><div class="ans">${opts.map((o, k) => `<button data-pick="${k}">${esc(o.name)}</button>`).join('')}</div><div class="row" data-foot><button class="btn" data-out>Zoom out</button><a class="lk" href="#play">Leave the game</a></div>`;
      const f = el().querySelector('.lens .face'), set = () => f.style.setProperty('--z', (z * (1 + (worth - 1) * .75)).toFixed(2)); set();
      el().onclick = e => {
        if (e.target.closest('[data-out]') && !done && worth > 1) { worth--; set(); el().querySelector('[data-worth]').textContent = `Worth ${plural(worth, 'point')}.${worth > 1 ? '' : ' That is as far as it goes.'}`; e.target.disabled = worth < 2; if (worth < 2) el().querySelector('[data-pick]').focus({ preventScroll: true }); return; }
        const b = e.target.closest('[data-pick]'); if (e.target.closest('[data-more]')) { next(); el().querySelector('[data-pick]').focus({ preventScroll: true }); return; } if (!b || done) return; done = true; const ok = opts[+b.dataset.pick] === p, was = run; f.style.setProperty('--z', z);
        el().querySelectorAll('.ans button').forEach((x, k) => { x.disabled = true; x.className = opts[k] === p ? 'yes' : x === b ? 'no' : ''; }); run = zoomRun = ok ? run + 1 : 0; F.best.zoom = Math.max(F.best.zoom || 0, run); save(); if (ok) win(worth);
        el().querySelector('[data-worth]').innerHTML = `<b>${ok ? 'Right.' : 'Nope.'}</b> <a href="#who/${p.slug}">${esc(p.name)}</a>. ${esc(p.role)}.${!ok && was > 1 ? ` That ends your run at ${was}.` : ''}`; el().querySelector('[data-foot]').innerHTML = `<button class="btn go" data-more>Next face</button>${back}`; el().querySelector('[data-more]').focus({ preventScroll: true });
      };
    }; next();
  };
  const match = () => {
    const cards = shuffle(shuffle(faced).slice(0, 8).flatMap(p => [p, p])); let open = [], turns = 0, left = 8, wait = false;
    el().innerHTML = `<div class="row spread"><b>Memory Match</b><b data-n>0 turns</b></div><p>Turn over two cards at a time and find the eight pairs. The fewer turns you take, the more points you win.</p><p class="sr" role="status" data-say></p><div class="mem">${cards.map((p, i) => `<button data-c="${i}" aria-label="Card ${i + 1}, face down"><span class="flap"></span></button>`).join('')}</div><div class="row" data-foot><a class="lk" href="#play">Leave the game</a></div>`;
    el().onclick = e => {
      if (e.target.closest('[data-more]')) { match(); el().querySelector('[data-c]').focus({ preventScroll: true }); el().scrollIntoView({ block: 'start' }); return; } const b = e.target.closest('[data-c]'); if (!b || wait || b.classList.contains('up')) return; const p = cards[+b.dataset.c]; b.classList.add('up'); b.innerHTML = `${faceOf(p.slug)}<small>${esc(p.name)}</small>`; b.setAttribute('aria-label', p.name); open.push(b);
      if (open.length < 2) return; turns++; el().querySelector('[data-n]').textContent = plural(turns, 'turn'); const [a, c] = open, say = t => { el().querySelector('[data-say]').textContent = t; }; open = [];
      if (cards[+a.dataset.c] === p) { a.classList.add('won'); c.classList.add('won'); left--; say(left ? `${p.name}. A pair. ${left} to go.` : `${p.name}. All matched in ${turns} turns.`); if (!left) { const best = !F.best.match || turns < F.best.match; if (best) F.best.match = turns; save(); win(Math.max(4, 26 - turns)); party(); el().querySelector('[data-foot]').remove(); el().querySelector('.spread + p').remove(); el().querySelector('.spread').outerHTML = endBox({ head: `All matched in ${turns} turns`, stamp: best ? 'New best!' : 'All eight!', pay: Math.max(4, 26 - turns), say: `${best ? 'That is your best.' : `Your best is ${F.best.match}.`} ${turns < 13 ? 'You were not peeking, were you?' : turns < 20 ? 'A memory like that should be on a game show.' : 'You met every one of them. Some of them twice.'}`, row: `<button class="btn go" data-more>Deal again</button><a class="btn" href="#play/zoom">Play Zoomed In</a>${games}` }); land(true); } return; }
      say(`${cards[+a.dataset.c].name} and ${p.name}. Not a pair.`); wait = true; setTimeout(() => { for (const x of [a, c]) { x.classList.remove('up'); x.innerHTML = '<span class="flap"></span>'; x.setAttribute('aria-label', `Card ${+x.dataset.c + 1}, face down`); } wait = false; }, 950);
    };
  };
  const colors = () => {
    el().innerHTML = `<h2>Site colors</h2><p>Move up a class and you get a new color for the whole site.</p><ul class="shelf-list">${PAINTS.map(([v, name, at]) => { const on = (F.wear.paint || '') === v, own = rank(F.all) >= at; return `<li><span class="sample ${v}" aria-hidden="true"></span><strong>${name}</strong><small>${own ? 'Yours' : `Comes with ${RANKS[at][1]}, at ${RANKS[at][0].toLocaleString('en-US')} points`}</small><button class="btn${on ? '' : ' go'}" data-paint-it="${v}"${on || !own ? ' disabled' : ''}>${on ? 'In use' : own ? 'Use it' : 'Locked'}</button></li>`; }).join('')}</ul><div class="row">${back}</div>`;
    el().onclick = e => { const b = e.target.closest('[data-paint-it]'); if (!b) return; F.wear.paint = b.dataset.paintIt; save(); dress(); colors(); land(true); };
  };
  // who owns the most characters, counted from the owners list
  const honors = async () => {
    el().onclick = null; el().innerHTML = '<h2>The honor roll</h2><p role="status">Loading.</p>'; const at = location.hash; await loadOwners(true); if (location.hash !== at) return;
    const by = new Map(); for (const [who, o] of owners || []) if (rides.has(who)) { const x = by.get(o.owner) || by.set(o.owner, { name: o.name, mine: o.mine, who: [] }).get(o.owner); x.who.push(who); } const l = [...by.values()].sort((a, b) => b.who.length - a.who.length).slice(0, 20);
    el().innerHTML = `<h2>The honor roll</h2><p>Who owns the most characters right now. There are ${riders.length} to take.</p>${l.length ? `<ol class="honor">${l.map((x, i) => `<li class="${x.mine ? 'now' : ''}"><b>${i + 1}</b><div><strong>${esc(x.name)}${x.mine ? ' (you)' : ''}</strong><span>${plural(x.who.length, 'character')}</span></div><div class="mugs">${x.who.slice(0, 8).map(w => `<a href="#play/who/${w}" title="Take ${esc(person.get(w).name)}">${mugOf(w)}</a>`).join('')}${x.who.length > 8 ? `<b>+${x.who.length - 8}</b>` : ''}</div></li>`).join('')}</ol>` : `<p><b>${owners ? 'Nobody owns a character yet.' : 'The honor roll did not load.'}</b> ${owners ? 'Take one and you are at the top.' : '<button class="btn" data-again>Try again</button>'}</p>`}<div class="row"><a class="btn go" href="#play/owners">Take a character</a><a class="btn" href="#scores">All the leaderboards</a>${back}</div>`;
    el().onclick = e => { if (e.target.closest('[data-again]')) honors(); };
  };
  // your characters that still need a score this week
  const holdBox = () => { const l = riders.filter(p => { const o = owners?.get(p.slug); return o?.mine && o.fresh === false; }); return l.length ? `<div class="deed lostbox"><div><b>New questions this week</b> Defend your spot on ${l.slice(0, 3).map(p => esc(p.name)).join(', ')}${l.length > 3 ? ` and ${l.length - 3} more` : ''} before somebody takes it.</div><a class="btn go" href="#play/who/${l[0].slug}">Defend ${esc(l[0].name)}</a></div>` : ''; };
  const lostBox = () => holdBox() + takenBox(), takenBox = () => { const l = Object.entries(F.lost || {}).filter(([s]) => rides.size ? rides.has(s) : person.has(s)).slice(0, 3); return l.length ? `<div class="deed lostbox"><div>${l.map(([s, n]) => `<b>${esc(n)} took ${esc(person.get(s).name)} from you</b>`).join('')}</div><a class="btn go" href="#play/who/${l[0][0]}">Take ${esc(person.get(l[0][0]).name)} back</a></div>` : ''; };
  const trophies = () => { const got = Object.keys(F.punch).length; return `<h2 class="sec">Trophy case</h2><p>${got} of ${PUNCH.length} so far. Each one pays 25 points.</p><ul class="badges">${PUNCH.map(([id, name, say, at]) => { const [n, of] = at(); return `<li class="${F.punch[id] ? 'got' : ''}"><strong>${name}</strong><span>${say}</span><div class="bar"><i style="width:${F.punch[id] ? 100 : Math.min(100, n / of * 100)}%"></i></div><small>${F.punch[id] ? 'Got it' : `${Math.min(n, of)} of ${of}`}</small></li>`; }).join('')}</ul>`; };
  const home = () => {
    const r = rank(F.all), up = RANKS[r + 1], d = F.daily.day === day(), y = new Date(); y.setDate(y.getDate() - 1); const live = F.last === day() || F.last === day(y) ? F.streak : 0, look = shuffle(faced), mug = () => faceOf(look.pop().slug);
    const tile = (href, pic, name, say, go, big = '') => `<li class="${big}"><a href="${href}"><span class="pics">${pic}</span><strong>${name}</strong><span>${say}</span><em>${go}</em></a></li>`;
    document.getElementById('play-top').innerHTML = `<div class="top"><h1>Play</h1><p>Win points here, and anywhere else on the site: answer the questions tucked into the pages, open new things, and grab the A+ stamps that turn up on pictures.</p><div class="purse"><span class="points"><b data-tix>${F.now.toLocaleString('en-US')}</b> points</span><div><b>${RANKS[r][1]}</b><div class="bar"><i style="width:${up ? (F.all - RANKS[r][0]) / (up[0] - RANKS[r][0]) * 100 : 100}%"></i></div><small>${up ? `${plural(up[0] - F.all, 'more point')} to reach "${up[1]}"` : 'Top rank'}${live > 1 ? `. ${live} days in a row` : ''}</small></div><a class="btn" data-account-link href="#play/account">${window.fgAccount?.signedIn ? 'Your account' : 'Save my progress'}</a></div></div>`;
    el().innerHTML = `${lostBox()}<h2>Do these every day</h2><ul class="daily">${[['#play/daily', 'Take the Daily Quiz', d], ['#play/sort', 'Solve today\'s Sort it out', puzzles().done()], ['#play/yearbook', 'Get your free yearbook photo', F.freeDay === day()], ['#play/clues', 'Guess today\'s Five clues', F.clues?.day === day() && !!F.clues.over], ['#play/owners', 'Try for a character', F.whoDay === day()], owed().length ? ['#play/redo', `Make up ${plural(owed().length, 'missed question')}`, false] : ['#play/sprint', 'Beat your Sixty Seconds score', F.sprintDay === day()]].map(([h, t, ok]) => `<li class="${ok ? 'done' : ''}"><a href="${h}">${t}</a><b>${ok ? 'Done' : 'Not yet'}</b></li>`).join('')}</ul><h2 class="sec">Games</h2><ul class="games">${tile('#play/course', mug() + mug() + mug() + mug(), 'Study the whole show', 'A lesson for every few episodes, a final exam for every season, and a report card.', F.course ? 'Keep going' : 'Start season 1', 'big wide')}${tile('#play/daily', mug() + mug() + mug(), 'Daily Quiz', 'Five questions, the same ones for everybody, with a new board every day.', d ? `Done: ${F.daily.right} of 5` : 'Play today\'s', 'big')}${tile('#play/owners', mug() + mug() + mug(), 'Own a character', `${riders.length} of them are up for grabs. The best score puts your name on their page.`, 'Pick one', 'big')}${tile('#play/sort', mug() + mug() + mug() + mug(), 'Sort it out', 'Sixteen cards, four groups, four mistakes. A new puzzle every day.', puzzles().done() ? 'Done for today' : 'Play today\'s', 'big')}${tile('#play/order', mug() + mug() + mug(), 'What came first?', 'Four things from the show. Put them in the order they aired.', F.best.order ? `Best run: ${F.best.order}` : 'Line them up', 'big')}${tile('#play/plot', mug() + mug() + mug() + mug(), 'Put the story in order', 'Five moments from one episode, all mixed up. Tell it from start to finish.', F.best.plot ? `Best run: ${F.best.plot}` : 'Tell a story', 'big wide')}${tile('#play/casting', WG_ART.casting, 'Casting call', 'Four guest stars, four parts. Who played whom?', F.best.casting ? `Best: ${F.best.casting} of 20` : 'Start casting', 'big')}${tile('#play/tunes', WG_ART.tunes, 'Whose number is it?', 'We set the scene. You name the song, or who sings it.', F.best.tunes ? `Best: ${F.best.tunes} of 10` : 'Start the music', 'big')}${tile('#play/sprint', mug(), 'Sixty Seconds', 'As many as you can before the clock runs out.', F.best.sprint ? `Best: ${F.best.sprint}` : 'Start')}${tile('#play/zoom', `<span class="near">${mug()}</span>`, 'Zoomed In', 'Who is that? You are standing much too close.', F.best.zoom ? `Best run: ${F.best.zoom}` : 'Look')}${tile('#play/match', mug() + mug(), 'Memory Match', 'Turn over faces and find the pairs.', F.best.match ? `Best: ${F.best.match} turns` : 'Deal')}${tile('#fake', mug(), 'Real or Fake', 'Did the show do this cutaway, or did we make it up?', 'Decide')}${tile('game/', '<img src="game/preview.webp" alt="" loading="lazy">', 'Drive around Quahog', 'The whole town in 3D, with questions to get through.', 'Get in')}${tile('#play/clam', ['peter', 'quagmire', 'joe'].map(faceOf).join(''), 'Last Call at the Clam', 'Sit down across from the guys. Miss a question, take a sip.', 'Take a seat')}${tile('#play/clues', '<b class="big-n" aria-hidden="true">5</b>', 'Five clues', 'Who, where, or what is it? The first clue is no help at all.', F.clues?.day === day() && F.clues.over ? 'Done today. Play more' : 'Give me a clue')}${tile('#play/lie', mug() + mug(), 'Two truths and a lie', 'Three facts about one character or episode. One is stolen from another.', 'Catch it')}${tile('#trivia', mug(), 'Trivia', `${facts.length.toLocaleString('en-US')} questions we wrote ourselves.`, 'Quiz me')}</ul>
    ${tallyBox()}
    <div class="row"><a class="btn go" href="#play/honors">The honor roll</a><a class="btn" href="#play/locker">Your locker</a><a class="btn" href="#play/yearbook">Your yearbook</a></div>`;
    el().onclick = null;
  };

  // ---- Last Call at the Clam: you are in the booth across from the guys, and a miss costs you a sip of whatever you have ----
  // The whole screen is the bar. The far side is the show's own picture of the booth; everything on your side of the table is drawn here.
  const HOUSE = ['Go around the table naming cutaways. The first one to repeat or freeze takes a sip.', 'Everybody points at whoever does the best Stewie voice. That person hands out two sips.', 'First one to hum the theme song hands out a sip.', 'Nobody may say the name "Peter" until the next house rule. Slip up and take a sip.', 'Go around the table naming people who work in Quahog. The first one stuck takes a sip.', 'Everybody who has rewatched an episode this week hands out a sip.', 'Describe a cutaway without naming anybody in it. Whoever guesses it hands out a sip. If nobody does, you take one.', 'Name an episode by its title. The next person names another. Keep going until somebody blanks and sips.', 'Last one to touch the table takes a sip.', 'Quote any character except the Griffins. If the table knows who it is, everybody else sips.'];
  const GUYS = [['peter', 'Peter', .4], ['quagmire', 'Quagmire', .55], ['cleveland', 'Cleveland', .65], ['joe', 'Joe', .7]];
  const mugArt = left => `<svg class="pint" viewBox="0 0 74 76" aria-hidden="true"><path d="M52 22h12q7 0 7 8v16q0 9-8 9H52v-8h9q3 0 3-3V33q0-3-3-3h-9z" fill="#cfe6ea" stroke="#111" stroke-width="3"/><path d="M6 6h48l-3 66H9z" fill="#dceff2" stroke="#111" stroke-width="3" stroke-linejoin="round"/>${left > .02 ? `<path d="M${10.6 - left * 1.6} ${66 - left * 46}h${38.8 + left * 3.2}L48 67H12z" fill="#e59a1c"/><path d="M${10.6 - left * 1.6} ${66 - left * 46}h${38.8 + left * 3.2}v6H${10.6 - left * 1.6}z" fill="#fff6dc"/>` : ''}<path d="M19 62V24q0-6 4-6t4 6v38M34 62V24q0-6 4-6t4 6v38" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2.5"/></svg>`;
  const bottleArt = '<svg class="pint" viewBox="0 0 74 76" aria-hidden="true"><path d="M31 3h12v17q10 5 10 16v36H21V36q0-11 10-16z" fill="#2f7a4a" stroke="#111" stroke-width="3" stroke-linejoin="round"/><path d="M31 3h12v7H31z" fill="#c8202a" stroke="#111" stroke-width="3"/><path d="M21 42h32v18H21z" fill="#fff1c4" stroke="#111" stroke-width="3"/><path d="M37 44l2 4.500 5 .5-3.700 3.300 1.200 4.700-4.500-2.500-4.500 2.500 1.200-4.700L30 49l5-.5z" fill="#c8202a"/></svg>';
  const barClip = (id, alt) => `<figure class="bar-clip"><video src="https://media.giphy.com/media/${id}/giphy.mp4" poster="https://media.giphy.com/media/${id}/480w_s.jpg" aria-label="${alt}" muted loop playsinline${calm.matches ? '' : ' autoplay'}></video></figure>`;
  const LAUGH = ['HyHyk6Ny0NNAAvJAgk', 'The guys laughing over their beers'], CHEER = ['CvLkfARa6hgwansIgv', 'Joe, Peter, and Cleveland dancing at the bar'];
  const sit = (mugs, sheet, foot = '') => { el().innerHTML = `<div class="on-table">${mugs}<div class="placemat">${sheet}</div>${foot}</div>`; };
  const inView = box => { if (matchMedia('(min-width:761px)').matches) box.scrollIntoView({ block: 'nearest' }); }; // the button at the end of a sheet can sit below the screen
  const seated = o => (game = o); seated.is = o => game === o;
  let tables = null; const online = () => fgScores.on && typeof startTables === 'function' ? tables ||= startTables({ el, esc, plural, facts, sit, mugArt, bottleArt, barClip, LAUGH, CHEER, mark, win, party, seated, inView, scores: fgScores, home: () => clam(), done: () => { F.clamDone = 1; save(); punches(); } }) : null;
  const clam = code => {
    document.getElementById('clam-bar').innerHTML = '<div class="booth"><img src="https://i.ytimg.com/vi/_FjpNoSbsoo/maxresdefault.jpg" alt="Peter, Quagmire, Cleveland, and Joe across the table from you in their booth at the Drunken Clam"></div><div class="bar-top"><a class="btn" href="#play">Leave the bar</a></div>';
    if (code && online()) { online().arrive(code); return; }
    const names = F.bar ||= ['']; sit('', `<h1>Last Call at the Clam</h1><p>On your turn, order a question. Miss a <b>house pour</b> and take a sip. Get a <b>top shelf</b> one right and hand out two sips, but miss it and they are yours. Fewest sips after five rounds wins, and beating the guys pays 10 points.</p><form><h2>Who is at the table?</h2><div class="seats">${names.map((n, i) => `<input aria-label="Player ${i + 1}" maxlength="14" placeholder="${i ? `Player ${i + 1}` : 'Your name'}" value="${esc(n)}" autocomplete="off">`).join('')}</div><p>By yourself? The guys will play against you.</p><div class="row"><button class="btn" type="button" data-seat${names.length > 7 ? ' disabled' : ''}>Add a friend</button><button class="btn go">Start the round</button></div></form><section class="ct-ad" hidden><h2>Friends somewhere else?</h2><p>Share a code and play the same round on your own screens, or find an open table.</p><button class="btn go" data-online>Online tables</button></section>`, '<p class="fine">A sip of anything counts, water too. If it is alcohol, be old enough, go slow, and do not drive. Picture from <a href="https://www.youtube.com/watch?v=_FjpNoSbsoo">Family Guy on YouTube</a>, clips from <a href="https://giphy.com/family-guy">its GIPHY account</a>.</p>');
    const read = () => [...el().querySelectorAll('.seats input')].map(x => x.value.trim());
    online()?.open().then(ok => { const ad = el().querySelector('.ct-ad'); if (ad) ad.hidden = !ok; });
    el().onclick = e => { if (e.target.closest('[data-online]')) online().lobby(); else if (e.target.closest('[data-seat]')) { F.bar = [...read(), '']; clam(); [...el().querySelectorAll('.seats input')].at(-1).focus({ preventScroll: true }); } };
    el().querySelector('form').onsubmit = e => {
      e.preventDefault(); const typed = read().filter(Boolean); F.bar = typed.length ? typed : ['']; save();
      const seat = (name, bot, odds) => ({ name, bot, odds, sips: 0 }); bar(typed.length > 1 ? typed.map(n => seat(n)) : [seat(typed[0] || 'You'), ...GUYS.map(([s, n, odds]) => seat(n, s, odds))]);
    };
  };
  const bar = seats => {
    const easy = shuffle(facts.filter(x => x.level < 4 && x.wrong.length === 3)), hard = shuffle(facts.filter(x => x.level > 3 && x.wrong.length === 3)), rules = shuffle(HOUSE), friends = !seats.some(s => s.bot); let turn = 0, dealt = 0, asked = 0; const last = seats.length * 5, me = game = { bar: 1 };
    const you = s => s.name === 'You', sipsLine = (s, n) => `${esc(s.name)} ${you(s) ? 'take' : 'takes'} ${plural(n, 'sip')}.`;
    const tab = () => `<ul class="mugs-row" style="--n:${seats.length}">${seats.map((s, i) => `<li class="${i === turn % seats.length && turn < last ? 'up' : ''}">${mugArt(Math.max(0, 1 - s.sips / 12))}<strong>${esc(s.name)}</strong><small>${plural(s.sips, 'sip')}</small></li>`).join('')}</ul>`, retab = () => { el().querySelector('.mugs-row').outerHTML = tab(); };
    const show = html => { sit(tab(), html, `<p class="fine">Round ${Math.min(5, Math.floor(turn / seats.length) + 1)} of 5</p>`); land(true); inView(el().querySelector('.placemat')); }, tellAll = () => aloud(wordsIn(el().querySelector('.placemat')));
    const names = (skip, cls = '') => seats.map((x, i) => x === skip ? '' : `<button class="btn${cls}" data-sip="${i}">${esc(x.name)}</button>`).join('');
    const next = () => {
      if (game !== me) return;
      if (turn >= last) {
        const low = Math.min(...seats.map(s => s.sips)), won = seats.filter(s => s.sips === low), ok = won.some(s => !s.bot), many = won.length > 1 || you(won[0]); if (ok) { win(10); party(); } F.clamDone = 1; save(); punches();
        show(`${endBox({ head: `${won.map(s => esc(s.name)).join(' and ')} ${many ? 'win' : 'wins'}`, stamp: ok ? 'Cheers!' : '', pay: ok ? 10 : 0, say: `${plural(low, 'sip')}, the fewest at the table.${ok ? '' : ` You had ${seats.find(s => !s.bot).sips}.`}`, row: '<button class="btn go" data-again>Another round</button><a class="btn" href="#play">Leave the bar</a>' })}${barClip(...(ok ? CHEER : LAUGH))}`);
        el().onclick = e => { if (e.target.closest('[data-again]')) bar(seats.map(s => ({ ...s, sips: 0 }))); }; return;
      }
      const s = seats[turn % seats.length];
      if (s.bot) { // the guys take their turns together, so you are never waiting
        const lines = []; while (turn < last && seats[turn % seats.length].bot) {
          const g = seats[turn % seats.length], n = Math.random() < .5 ? 2 : 1, ok = Math.random() < g.odds - (n > 1 ? .15 : 0); let say = ok ? 'Got the house pour right.' : `Missed ${n > 1 ? 'a top shelf one' : 'the house pour'}. ${plural(n, 'sip')}.`;
          if (!ok) g.sips += n; else if (n > 1) { const rest = seats.filter(x => x !== g), t = rest[Math.floor(Math.random() * rest.length)]; t.sips += 2; say = `Got a top shelf one right. ${you(t) ? 'Two sips for you.' : `Two sips for ${esc(t.name)}.`}`; }
          lines.push(`<li>${faceOf(g.bot)}<div><strong>${esc(g.name)}</strong><span>${say}</span></div></li>`); turn++;
        }
        show(`<h2>Across the table</h2><ul class="across">${lines.join('')}</ul><button class="btn go" data-on>${turn < last ? 'Your turn' : 'Settle up'}</button>`); el().querySelector('[data-on]').focus({ preventScroll: true }); tellAll(); el().onclick = e => { if (e.target.closest('[data-on]')) next(); }; return;
      }
      if (friends && turn && turn % 5 === 0 && dealt < turn) { dealt = turn; show(`<h2>House rule</h2><p class="q">${esc(rules[(turn / 5) % rules.length])}</p><p>Who has to sip?</p><div class="row">${names()}<button class="btn go" data-on>Done</button></div>`); el().onclick = e => { const b = e.target.closest('[data-sip]'); if (b) { const x = seats[+b.dataset.sip]; x.sips++; b.classList.add('sipped'); retab(); aloud(`${x.name}: ${plural(x.sips, 'sip')}.`); } else if (e.target.closest('[data-on]')) next(); }; return; }
      show(`<h2>${you(s) ? 'What' : `${esc(s.name)}, what`} are you having?</h2><div class="orders"><button data-pour="1">${mugArt(1)}<strong>House pour</strong><span>Miss it, one sip.</span></button><button data-pour="2">${bottleArt}<strong>Top shelf</strong><span>Harder. Two sips, theirs or yours.</span></button></div>`);
      el().onclick = e => {
        const o = e.target.closest('[data-pour]'); if (!o) return; const n = +o.dataset.pour, q = factQ((n > 1 ? hard : easy)[asked++ % 200]);
        show(`<p class="meta">${you(s) ? 'Yours' : esc(s.name)}, for ${plural(n, 'sip')}</p><p class="q">${esc(q.q)}</p><div class="ans">${q.opts.map((x, i) => `<button data-pick="${i}">${esc(x)}</button>`).join('')}</div>`); el().querySelector('[data-pick]').focus({ preventScroll: true });
        el().onclick = e => {
          const b = e.target.closest('[data-pick]'); if (!b) return; const ok = q.opts[+b.dataset.pick] === q.a, give = ok && n > 1; mark(q.q, ok); if (!ok) s.sips += n;
          const at = turn; show(`${ok ? '' : barClip(...LAUGH)}<h2>${ok ? 'Right.' : `Nope. The answer: ${esc(q.a)}.`}</h2>${q.extra ? `<p>${esc(q.extra)}</p>` : ''}${give ? `<p><b data-left>Hand out two sips.</b></p><div class="row">${names(s)}</div>` : `<p><b>${ok ? (you(s) || !friends ? 'No sip for you.' : `No sip for ${esc(s.name)}.`) : sipsLine(s, n)}</b></p><button class="btn go" data-on>${friends ? 'Pass it on' : 'Next'}</button>`}`); turn = at + 1; let left = 2; el().querySelector('[data-on]')?.focus({ preventScroll: true }); tellAll();
          el().onclick = e => { const g = e.target.closest('[data-sip]'); if (g) { seats[+g.dataset.sip].sips++; if (!--left) next(); else { g.classList.add('sipped'); retab(); const p = el().querySelector('[data-left]'); p.textContent = 'One more sip to hand out.'; aloud(`${seats[+g.dataset.sip].name} takes one. ${p.textContent}`); } } else if (e.target.closest('[data-on]')) next(); };
        };
      };
    }; next();
  };

  // ---- your own page ----
  const locker = () => {
    const lost = ownersLost;
    const mine = riders.filter(p => owners ? owners.get(p.slug)?.mine : F.mine?.[p.slug]), had = album.filter(p => F.book[p.slug]), me = F.book[F.pic] ? F.pic : '', r = rank(F.all), name = (() => { try { return localStorage.getItem('fg-name'); } catch { return ''; } })() || store.nick || 'You';
    el().innerHTML = `<div class="prize">${me ? faceOf(me) : '<span class="face blank-me">?</span>'}<div><h2>${esc(name)}</h2><p><b>${RANKS[r][1]}</b>. ${F.all.toLocaleString('en-US')} points earned, ${F.now.toLocaleString('en-US')} to spend.</p>${had.length ? `<label class="pickme">Your photo<select id="me">${me ? '' : '<option value="">Pick one from your yearbook</option>'}${had.map(p => `<option value="${p.slug}"${p.slug === me ? ' selected' : ''}>${esc(p.name)}</option>`).join('')}</select></label>` : '<p>Get a yearbook photo and you can use it as your picture.</p>'}</div></div>
    ${lostBox()}<p class="acct-line"><a data-account-link href="#play/account">${window.fgAccount?.signedIn ? 'Your account' : 'Save my progress'}</a></p>${tallyBox()}<h2 class="sec">Characters you own</h2>${mine.length ? `<div class="mugs big">${mine.map(p => `<a href="#who/${p.slug}" title="${esc(p.name)}">${mugOf(p.slug)}</a>`).join('')}</div>` : `<p>${owners || !fgScores.on ? 'None yet.' : ownersLost ? 'The list of owners did not load.' : 'Checking.'} <a href="#play/owners">Go take one.</a></p>`}
    <h2 class="sec">Yearbook</h2><p>${had.length} of ${album.length} photos. <a href="#play/yearbook">Open it</a></p>${trophies()}<div class="row"><a class="btn" href="#play/colors">Site colors you have earned</a>${back}</div>`;
    el().onclick = null; const m = document.getElementById('me'); if (m) m.onchange = () => { F.pic = m.value; save(); locker(); }; if (!owners) loadOwners().then(() => { if ((owners || !ownersLost !== !lost) && location.hash === '#play/locker') locker(); });
  };

  // ---- what you got wrong comes back until you get it right twice ----
  // every question you have ever gotten right counts once, here or in the driving game, on the way to all of them
  const DRIVE = 'fg-drive-v1', got = x => !!F.right?.[hash(x.q).toString(36)];
  // questions that were reworded but ask the same thing, old wording to new, so that one you got right stays right (add to it with every rewording)
  const MOVED = 'uu5e9l>1wf6qtw 171jjka>1fwlb4m vximrc>1kgx1c9 g55db6>lx06lb 1cgms2b>uvgo7c wbgyj4>1t2stj3 4cktr7>cweeng 1xxvvnk>warxn2 16f60qz>1domwp0 qxxp9>1xf1px1 goi9y>gorua oygmj>78tyyu 18fg8ym>1o3f647 9j7xw5>1vdm7bh 1n9klu4>nud51h 1ucqese>69x7b0 sful3e>trwhtl 1hakhtl>km695e d0r19s>1878hjl 1nyzywv>zh4air v8scex>1l0plvu 17zf9rv>rnz979 zjh6pk>p4muee rggrmr>17caq95 1m5cnte>1iea6a4 131i61r>2fk1vf 1e09c87>w5p1uy bukusp>10roilh 1mlcxo3>7o9956 3lpy1b>1lzfjru of1o4f>19ay984 oglrro>36w21k 6sj17x>9jodcn 1e23efh>og3aas 1qec0pf>ye2en9 18f38hu>98mvxs 1wfzqq6>1k3dxut 1uainhj>1085af7 1oocjb>ytx8u7 1s30t4t>1vzf0cf 1gsknga>hx75ts nmk0pn>1ezx82y 1i7x2wz>yvorik 1sxaisk>hqn3l2 9w11h1>1xtzyne 1qoapdi>sf2sfm 16guneh>1gw18uh 5dvfex>6noys2 86q50q>kwojgs bkpu0t>15smyxr nfsq0c>1lu5xfi 1oac941>1x9jmy1 26ilru>rrn1qb 138mf6l>fjtzb6 1t5ivbr>unqpma 1ra3ri7>95ihcv suodrb>9svyf4 1m3a3i>rup6cy 16qwfko>f1164x 8dyrei>xb78yh tr057m>yrvfzd 1b3edlo>1rcdj5i 1uu4o6b>q79pvp 9gjbil>ida9ye 17niqcu>52cff6 1q29nd6>2ywxcr qont67>1sms10m 1xmefq3>106lm5u 1rkgp5x>1b4ck8s t2sv4s>11kxqsy 1iwl97t>loruz6 c80d18>3gfiyz jzwm2m>1ab6l4g 1nvlgs>1slun0u 91nkww>28olgt n7cvb3>1p31k24 crg7cq>8bwab7 1i8ozri>1n4ry8u 1bngcrw>1fldl4y 8ht2iy>l2iwlm 1ly4mz2>10ma5q7 1njxhve>1wxyrml 1j2x64y>sdny4k 7xqpy1>fc39pw 6abju>1dqiinh 16pa4ru>ddmyl8 1ufli1o>k6ls5n 1vhfvmn>lv38ir 1h94qp6>t7xudf 1xnzmpz>1jl7rau nuyjyi>47fvb9 up8ga6>bvaou2 1unhrd6>yldlhd lpumfb>4bj45m 8xor63>17w6lx2 1qk7m1z>1uvu4p9 1cr54cd>1yf6zw9 t51dpm>9c7rq 1kdq1tu>891b4t 1x2lpol>17rtkn3 1cmezz8>yaikc6 zjxes3>9iobs1 x2hx3e>b0447k 3jj67o>1dzverd 217w31>1wm2awj 1bcext0>olz6t6 j3iey9>az2ruy ok6if0>1ahlzsm 19p3w6l>lsafyh 1eucwbs>2z74mg 1njy1pv>w7be8j 1jx47sb>afmx6z hqs869>1pd3cxz f53ieo>1j5jccq 1djbv7f>1kh3zt1 dimbkr>qqeyj0 1qk2emc>or2nio 12nd9me>tppi3y 13bqkwo>1kcprho bwkxg2>dyg10w yd5fg9>1u79cvt 1rdm791>1gvl2bf w7be8j>1ryun28'.split(' ').map(x => x.split('>'));
  { let n = 0; for (const [was, is] of MOVED) if (F.right?.[was] && !F.right[is]) { F.right[is] = 1; n++; } if (n) save(); }
  const drove = () => { try { const r = JSON.parse(localStorage.getItem(DRIVE))?.right; let n = 0; for (const [was, is] of MOVED) if (r?.[was]) r[is] = 1; for (const k in r || {}) if (idOf.has(k) && !F.right?.[k]) { (F.right ||= {})[k] = 1; n++; } if (n) save(); } catch { /* no driving game saved here */ } };
  const tally = () => { drove(); const by = { 2: [0, 0], 3: [0, 0], 4: [0, 0], 5: [0, 0] }; let n = 0; for (const [k, x] of idOf) { const b = by[Math.min(5, Math.max(2, x.level))]; b[1]++; if (F.right?.[k]) { b[0]++; n++; } } return { n, of: idOf.size, by }; };
  const num = n => n.toLocaleString('en-US');
  const tallyBox = () => { const t = tally(), left = t.of - t.n; return `<section class="tally" aria-labelledby="tally-h"><h2 id="tally-h">${left ? 'Get every question right' : 'You got every question right'}</h2><p class="tally-n"><b>${num(t.n)}</b> of ${num(t.of)}</p><div class="bar" role="img" aria-label="${num(t.n)} of ${num(t.of)} questions answered right"><i style="width:${t.n ? Math.max(.6, t.n / t.of * 100) : 0}%"></i></div><p>${t.n ? left ? `${plural(left, 'question')} to go. ` : 'There is nothing left to teach you. ' : ''}Each question counts once, from any quiz or game here and from the driving game.</p><ul>${Object.entries(t.by).map(([lv, [a, b]]) => `<li><strong>${LEVEL[lv]}</strong><div class="bar"><i style="width:${b ? a / b * 100 : 0}%"></i></div><small>${num(a)} of ${num(b)}</small>${a < b ? `<button class="btn" data-left="${lv}">Quiz me<span class="sr"> on ${LEVEL[lv]} questions I have not gotten right</span></button>` : '<b>All done</b>'}</li>`).join('')}</ul></section>`; };
  const mark = (q, ok) => { if (!byQ.has(q)) return; if (ok) (F.right ||= {})[hash(q).toString(36)] = 1; const r = F.redo ||= {}; if (!ok) r[q] = 2; else if (r[q] && !--r[q]) { delete r[q]; F.fixed = (F.fixed || 0) + 1; } save(); };
  const owed = () => Object.keys(F.redo || {}).map(q => byQ.get(q)).filter(x => x && x.wrong.length === 3);
  const redo = () => {
    const l = shuffle(owed()).slice(0, 10); if (!l.length) { el().onclick = null; el().innerHTML = `<h2>Nothing to make up</h2><p>Questions you miss anywhere on the site land here, with the right answer and why, until you get them right twice.</p><div class="row"><a class="btn go" href="#play/sprint">Play Sixty Seconds</a>${back}</div>`; return; }
    game = { name: 'Makeup test', qs: l.map(x => ({ ...factQ(x), tag: F.redo[x.q] === 1 ? 'Get it right once more and it is gone' : 'Get it right twice and it is gone' })), i: 0, right: 0, secs: 0, pick: null }; const me = game, was = owed().length; me.keep = () => { if (me.marks.endsWith('1')) win(2); }; // paid right away, so leaving early costs nothing
    ask(game, g => { const n = owed().length, off = was - n; if (!n || g.right >= g.qs.length * .8) party(); el().innerHTML = `${endBox({ head: `You got ${g.right} of ${g.qs.length}`, pay: g.right * 2, stamp: !n ? 'All made up!' : g.right === g.qs.length ? 'Perfect!' : g.right >= g.qs.length * .8 ? 'Nice!' : '', say: `${off > 0 ? `${plural(off, 'question')} crossed off for good. ` : g.right ? 'Good start. The ones you got right need one more. ' : 'The makeup test needs a makeup test. '}${n ? `${plural(n, 'question')} still to make up.` : 'Your permanent record is clean.'}`, row: `${n ? '<button class="btn go" data-again>Keep going</button><a class="btn" href="#play/sprint">Play Sixty Seconds</a>' : '<a class="btn go" href="#play/sprint">Play Sixty Seconds</a><a class="btn" href="#trivia">Try the trivia</a>'}${games}` })}${missed(g)}`; el().onclick = e => { if (e.target.closest('[data-again]')) { redo(); el().querySelector('[data-pick]')?.focus({ preventScroll: true }); } }; });
  };

  // ---- one question on a page people came to read ----
  const lately = []; // questions shown on the last pages, so one missed question does not follow somebody around
  const popQuiz = (kind, id) => { if (!learned) return `<section class="pop wait" data-pop="${kind}/${id}" data-wait="${kind}/${id}"><h2>Quick question</h2><p class="q">Picking a question...</p></section>`; const own = (kind === 'ep' ? inEp.get(byCode(id)?.title)?.filter(x => x.a !== byCode(id).title) : kind === 'who' ? about.get(id) : 0) || [], again = (own.length ? own.filter(x => F.redo?.[x.q]) : owed()).filter(x => !lately.includes(x.q)), l = again.length && Math.random() < .6 ? again : own.length ? own : anyQ, fresh = l.filter(x => !lately.includes(x.q)), left = fresh.filter(x => l === again || !(F.popped ||= {})[hash(x.q).toString(36)]), pick = shuffle(left.length ? left : fresh.length ? fresh : l)[0]; if (!pick) return ''; lately.push(pick.q); if (lately.length > 40) lately.shift(); return `<section class="pop" data-pop="${kind}/${id}">${popAsk(pick)}</section>`; };
  const asks = new Map(), popAsk = (x, title) => { const popQ = factQ(x), n = asks.size; asks.set(n, popQ); return `<h2>${title || (F.redo?.[x.q] ? 'You missed this one before' : 'Quick question')}${F.popped?.[hash(x.q).toString(36)] ? '' : ' <small>2 points</small>'}</h2><p class="q">${esc(popQ.q)}</p><div class="ans" data-n="${n}">${popQ.opts.map((o, i) => `<button data-popped="${i}">${esc(o)}</button>`).join('')}</div>`; };
  const askThis = (x, id, title) => `<section class="pop" data-pop="${id}">${popAsk(x, title)}</section>`; // one certain question, on the page of the week (thisweek.js)
  document.addEventListener('click', e => {
    const box = e.target.closest('[data-pop]'); if (!box) return; const [kind, id] = box.dataset.pop.split('/'), b = e.target.closest('[data-popped]');
    if (e.target.closest('[data-another]')) { const t = document.createElement('div'); t.innerHTML = popQuiz(kind, id); box.innerHTML = t.firstChild.innerHTML; box.querySelector('[data-popped]').focus({ preventScroll: true }); return; } if (!b) return;
    const q = asks.get(+box.querySelector('[data-n]').dataset.n), pick = q.opts[+b.dataset.popped], ok = pick === q.a, k = hash(q.q).toString(36), first = !(F.popped ||= {})[k]; F.popped[k] = 1; mark(q.q, ok);
    box.querySelectorAll('.ans button').forEach((x, i) => { x.disabled = true; x.className = q.opts[i] === q.a ? 'yes' : x === b ? 'no' : ''; }); const n = pickNote(q, pick);
    box.insertAdjacentHTML('beforeend', `<div${kind === 'week' ? ' data-result' : ' data-result data-told'}><p><b>${ok ? 'Right.' : 'Not quite.'}</b>${ok ? '' : `<span class="sr"> The answer: ${esc(q.a)}.</span>`} ${esc(q.extra || '')}</p>${!ok && n ? `<p class="whynot">${n}</p>` : ''}</div>${kind === 'week' ? '' : '<button class="btn" data-another>Another one</button>'}`); if (ok && first) win(2); const to = box.querySelector(kind === 'week' ? '[data-result]' : '[data-another]'); if (kind === 'week') to.tabIndex = -1; to.focus({ preventScroll: true }); if (kind !== 'week') to.scrollIntoView({ block: 'nearest' });
  });

  // ---- the course (course.js), made the first time somebody opens it ----
  let course = null; const study = sub => (course ||= startCourse({ ...h, ...h.course, el, F, win, party, owed, missed, quiz: (g, over) => { game = g; ask(g, over); }, name: () => { try { return localStorage.getItem('fg-name') || store.nick || 'Student'; } catch { return 'Student'; } } })).draw(sub);

  // "Five clues" and "Two truths and a lie" live in spotit.js
  let spotted = null; const spot = () => spotted ||= startSpotIt({ el, esc, plural, shuffle, faceOf, person, people, byCode, epHref, F, save, day, hash, win, party, back });
  // "Casting call" and "Whose number is it?" live in whogame.js
  let whoGame = null; const whoGames = () => whoGame ||= startWhoGame({ el, esc, plural, shuffle, faceOf, people, byCode, epHref, F, save, win, party, back });
  const room = () => { if (/^#play\/clam(\/|$)/.test(location.hash)) document.documentElement.dataset.room = 'clam'; else delete document.documentElement.dataset.room; }; addEventListener('hashchange', room); room();
  const draw = (at, sub) => { stop(); room(); document.getElementById('clam-bar').hidden = at !== 'clam'; document.getElementById('play-top').innerHTML = ''; punches(); ({ daily, owners: ownersPage, who: () => whoQuiz(sub), sprint, zoom, match, sort: () => puzzles().sort(sub), order: () => puzzles().order(), plot: () => puzzles().plot(), colors, honors, yearbook: () => book(), account: () => { el().onclick = null; el().innerHTML = '<div class="card acct"></div>'; if (window.fgAccount) fgAccount.panel(el().firstChild); else el().firstChild.textContent = 'This browser is not letting sites save anything, so signing in would not work here.'; }, locker, redo, course: () => study(sub), clam: () => clam(sub), clues: () => spot().clues(sub), lie: () => spot().lie(sub), casting: () => whoGames().casting(), tunes: () => whoGames().tunes() }[at] || home)(); };

  // ---- around the rest of the site ----
  const PAYS = { ep: 1, who: 1, cut: 1, story: 1, canon: 1, town: 1 };
  // the question goes above what the page is about, but never above its title, and on a phone it waits until after the first list
  const settle = (at, quiz) => {
    if (!matchMedia('(max-width:760px)').matches) { const h = at.querySelector(':scope>h1'); if (h) h.after(quiz); else if (at.matches('.body')) at.prepend(quiz); else (at.firstElementChild || at).after(quiz); return; }
    let list = at.matches('.body') ? [...at.children].find(x => x.matches('.cards,.list,.facts,.clashes,.lore,.shots,.faces,.file,.two,.gs-one,.tm-room,.tm-list')) || at.lastElementChild : at.firstElementChild;
    while (list?.nextElementSibling?.matches('.rest,[hidden],[data-rest],.more,.all')) list = list.nextElementSibling;
    if (list) list.after(quiz); else at.prepend(quiz);
  };
  let pages = 0, soon = 0; const visit = (v, a, b) => {
    clearTimeout(soon); // whatever was about to happen on the last page stays there
    if (v !== 'play') stop(); if (v === 'explore') topBar();
    if (v !== 'play' && v !== 'explore' && v !== 'trivia' && v !== 'fake' && v !== 'scores' && v !== 'cards') { const box = document.getElementById('v-' + v), at = box?.querySelector('.body') || box; if (at && !box.querySelector('[data-pop]')) { const t = document.createElement('div'); t.innerHTML = v === 'cut' ? popQuiz('ep', a) : popQuiz('any', v); if (t.firstChild) settle(at, t.firstChild); } }
    if (PAYS[v] && a) { if (v === 'canon') a = a.split('-')[0] === 'conflicts' ? 'conflicts' : a; const k = v + '/' + a + (b ? '/' + b : ''); if (!F.seen[k]) { F.seen[k] = 1; save(); setTimeout(() => win(1), 500); } }
    note.hidden = true; if (F.foundDay !== day()) { F.foundDay = day(); F.foundN = 0; F.evN = 0; } pages++; if (pages > 2 && v !== 'play' && v !== 'trivia' && v !== 'fake' && !(/^(town|map|gags)$/.test(v) && matchMedia('(max-width:760px)').matches) && F.evN < 8 && Math.random() < .14) { soon = setTimeout(happen, 900); return; } if (F.foundN >= 8 || v === 'play' || Math.random() > .3) return;
    setTimeout(() => { const l = [...document.querySelectorAll(`#v-${v} .shot`)].filter(x => x.offsetParent && !x.querySelector('.lost')); if (!l.length) return; const at = l[Math.floor(Math.random() * Math.min(l.length, 12))], t = document.createElement('button'); t.className = 'lost'; t.setAttribute('aria-label', 'An A plus stamp. Pick it up for 5 points'); t.textContent = 'A+'; t.onclick = e => { e.preventDefault(); e.stopPropagation(); t.remove(); F.foundN++; F.got = (F.got || 0) + 1; win(5, 'found'); }; at.append(t); }, 700);
  };
  // ---- the leaderboard at the very top of the front page ----
  const LEVEL = { 2: 'Regular', 3: 'Superfan', 4: 'Obsessed', 5: 'Freakin\' impossible' };
  const topBar = async () => {
    const at = document.getElementById('ranks'); if (!at) return; const paint = (rows, lv, week, wait = '') => {
      const me = rows.find(x => x.mine), top = rows.slice(0, 3), n = learned ? owed().length : Object.keys(F.redo || {}).length;
      at.innerHTML = `<div class="rk"><div class="rk-say"><h2>Think you know Family Guy?</h2><p class="rk-what">A fan-made study guide. Find that cutaway you half remember, then prove you know the rest.</p><p>${!rows.length ? 'Ten questions. The best score goes right here.' : me && +me.place === 1 ? 'You are at the top. Somebody is coming for it.' : me ? `You are number ${me.place}. ${esc(top[0].name)} has the score to beat.` : `${esc(top[0].name)} has the score to beat. <span class="rk-more">Ten questions, and your name goes here.</span>`}</p><div class="row"><button class="btn go" data-level="${lv}">${me && +me.place === 1 ? 'Defend it' : rows.length ? `Beat ${esc(top[0].name)}` : 'Take the quiz'}</button><button class="btn" data-look>Find a cutaway</button><a class="btn" href="#play/owners">Own a character</a></div></div>
      <div class="rk-list"><h3>${LEVEL[lv]} trivia, ${week ? 'this week' : 'all time'}</h3><ol>${[0, 1, 2].map(i => top[i] ? `<li class="${top[i].mine ? 'now' : ''}"><b>${i + 1}</b><span>${esc(top[i].name)}${top[i].mine ? ' (you)' : ''}</span><em>${top[i].score} of ${top[i].total}</em></li>` : `<li class="open"><b>${i + 1}</b><span>${wait ? i ? '' : wait : i ? 'Open' : 'Nobody yet'}</span><em>${i || wait ? '' : 'Yours?'}</em></li>`).join('')}</ol><p><a href="#scores">All leaderboards</a> <a href="#play/honors">Honor roll</a> <a data-account-link href="#play/account">${window.fgAccount?.signedIn ? 'Your account' : 'Save my progress'}</a>${n ? ` <a href="#play/redo">${plural(n, 'missed question')} to make up</a>` : ''}</p></div></div>`;
      at.onclick = async e => { const b = e.target.closest('[data-level]'), q = document.getElementById('q'); if (b) { const was = b.textContent; b.textContent = 'One moment...'; await h.startQuiz(b.dataset.level); b.textContent = was; } else if (e.target.closest('[data-look]')) { q.scrollIntoView({ block: 'center' }); q.focus({ preventScroll: true }); } };
    };
    if (!at.onclick || at.dataset.lost) paint([], 2, true, fgScores.on ? 'Loading scores' : ''); delete at.dataset.lost; if (!fgScores.on) return;
    const ask = async (l, week, left = 2) => { const t = Date.now(); try { return [l, await fgScores.top('trivia-' + l, week)]; } catch { if (!left || Date.now() - t > 5000) return [l, null]; await new Promise(r => setTimeout(r, 1500)); return ask(l, week, left - 1); } }; // one list that fails must not hide the others
    let lost = 0; const look = async week => (await Promise.all([2, 3, 4, 5].map(l => ask(l, week)))).filter(x => { if (!Array.isArray(x[1])) lost++; return x[1]?.length; }).sort((a, b) => b[1].length - a[1].length)[0];
    try { let hit = await look(true), week = true; if (!hit && lost < 4) { hit = await look(false); week = false; } if (hit) paint(hit[1], hit[0], week); else if (lost) { if (!at.querySelector('.rk-list li:not(.open)')) { at.dataset.lost = 1; paint([], 2, true, 'The scores did not load'); } } else paint([], 2, true); } catch { /* the bar keeps what it has */ }
  };
  const stalls = l => { setTimeout(fillPlates); return `<ul class="stalls">${l.map(s => person.get(s)).map(p => `<li><a href="#play/who/${p.slug}">${mugOf(p.slug)}<strong>${esc(p.name)}</strong><span data-plate="${p.slug}">${plate(p.slug)}</span></a></li>`).join('')}</ul>`; };
  const band = () => { const open = shuffle(riders.length ? riders : Object.keys(MAIN_WHO).map(s => person.get(s))).slice(0, 4), d = F.daily.day === day(); return `<div class="band owned"><h2>Who knows them best?</h2><p>${riders.length ? `${riders.length} characters have a quiz` : 'These characters have quizzes'}. Get the best score and your name goes on their page.</p>${lostBox()}${stalls(open.map(p => p.slug))}<div class="row"><a class="btn go" href="#play/${d ? 'sprint' : 'daily'}">${d ? 'Play Sixty Seconds' : 'Play today\'s five questions'}</a><a class="btn" href="#play">Everything to play</a></div></div>`; };
  dress(); count(); if (Object.keys(F.mine || {}).length) loadOwners();
  const adopt = p => { for (const k in F) delete F[k]; Object.assign(F, mend(blank(), JSON.parse(JSON.stringify(p)))); if (typeof F.now !== 'number') F.now = F.all; store.play = F; ownersAt = 0; count(); dress(); };
  return { warn, know, learn, fill, tally, tallyBox, got, adopt, party, busy: () => !!game || /^#play\/(zoom|match|clam|daily|redo|sprint|sort|order|plot|course\/\d+-|clues|lie|casting|tunes)/.test(location.hash), mark, owed, topBar, draw, win, visit, band, ownerBox, popQuiz, askThis, stalls, riders, plenty: n => riders.filter(p => about.get(p.slug).length >= n), owned: () => Object.keys(F.mine || {}).filter(s => rides.has(s)) };
};
