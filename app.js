{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g, '');
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uniq = a => [...new Set(a)];

// ---- data ----
const eps = EPISODES.map(([s, e, title, date, writer, wiki]) => ({ s, e, title, date, writer, wiki, code: e ? `S${s} E${e}` : `S${s} special` }));
const epAt = new Map(eps.filter(x => x.e).map(x => [x.s + '|' + x.e, x]));
const WHO = ['Peter', 'Lois', 'Stewie', 'Brian', 'Chris', 'Meg', 'Quagmire', 'Cleveland', 'Joe', 'Mayor West', 'Carter'];
// extra search words, so a franchise name finds its sequels
const ALSO = { 'Return of the Jedi': 'Star Wars', 'The Empire Strikes Back': 'Star Wars', 'Raiders of the Lost Ark': 'Indiana Jones', 'Friday the 13th': 'Jason', 'Watergate': 'Deep Throat' };
const refs = REFERENCES_RAW.trim().split('\n').map(l => {
  const [s, e, type, how, target, clue] = l.split('|'), ep = epAt.get(s + '|' + e);
  return { id: `r:${s}:${e}:${target}`, s: +s, ep, type, how, target, clue, who: WHO.filter(w => clue.includes(w)), hay: norm([target, ALSO[target] || '', clue, ep.title, type, ep.code].join(' ')) };
});
const facts = (FACTS_RAW.trim() + '\n' + HARD_RAW.trim()).split('\n').map(l => {
  const [q, ans, wrong, level, extra] = l.split('|'), [a, ...also] = ans.split('~');
  return { id: 'f:' + q, q, a, also, wrong: wrong.split(';').map(x => x.trim()), level: +level, extra };
});
const seasons = uniq(eps.map(e => e.s));
const HOW = { title: 'Episode title', plot: 'Whole plot', scene: 'Scene or gag' };
// episodes with a Wikipedia article link there; later ones link to the fan wiki, which has fuller notes
const link = ep => ep.wiki || ep.s < 11 ? 'https://en.wikipedia.org/wiki/' + encodeURIComponent((ep.wiki || `Family Guy season ${ep.s}`).replace(/ /g, '_')) : 'https://familyguy.fandom.com/wiki/' + encodeURIComponent(ep.title.replace(/ /g, '_'));
const cast = CAST.map(([name, file, roles, note, by, lic, licUrl, page]) => ({ id: 'c:' + name, name, img: `photos/${file}.jpg`, roles, note, by, lic, licUrl, page }));
const day = d => new Date(d + 'T12:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

// ---- saved progress (this browser only) ----
const KEY = 'fg-study-v1';
const store = Object.assign({ box: {}, best: {}, deck: 'all', level: '2', len: '10', range: '', card: null, quiz: null }, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch {} };

// ---- references ----
const f = { q: '', type: '', season: '', who: '', how: '' };
let shown = 30;
const options = (el, first, list) => { el.innerHTML = `<option value="">${first}</option>` + list.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join(''); };
options($('f-type'), 'All types', uniq(refs.map(r => r.type)).sort().map(t => [t, t]));
options($('f-season'), 'All seasons', uniq(refs.map(r => r.s)).sort((a, b) => a - b).map(s => [s, 'Season ' + s]));
options($('f-who'), 'Anyone', WHO.map(w => [w, w]));
options($('es'), 'All seasons', seasons.map(s => [s, 'Season ' + s]));

const drawRefs = () => {
  const words = norm(f.q).split(/\s+/).filter(Boolean);
  const hit = refs.filter(r => (!f.type || r.type === f.type) && (!f.season || r.s === +f.season) && (!f.how || r.how === f.how) && (!f.who || r.who.includes(f.who)) && words.every(w => r.hay.includes(w)));
  $('count').textContent = hit.length ? `${hit.length} reference${hit.length === 1 ? '' : 's'}` : 'Nothing matches yet. Try a shorter search or clear a filter.';
  $('refs').innerHTML = hit.slice(0, shown).map(r => `<li><h3>${esc(r.target)}</h3><p>${esc(r.clue)}</p><p class="meta">${esc(r.type)}, ${HOW[r.how].toLowerCase()}. <a href="${link(r.ep)}">${esc(r.ep.title)}</a>, ${r.ep.code}</p></li>`).join('');
  $('more').hidden = hit.length <= shown;
};
const setSearch = q => { Object.assign(f, { q, type: '', season: '', who: '', how: '' }); $('q').value = q; for (const k of ['type', 'season', 'who', 'how']) $('f-' + k).value = ''; shown = 30; drawRefs(); };
$('q').addEventListener('input', e => { f.q = e.target.value; shown = 30; drawRefs(); });
for (const k of ['type', 'season', 'who', 'how']) $('f-' + k).addEventListener('change', e => { f[k] = e.target.value; shown = 30; drawRefs(); });
$('more').addEventListener('click', () => { shown += 30; drawRefs(); });
$('quick').innerHTML = ['Star Wars', 'Shining', 'Simpsons', 'Back to the Future'].map(t => `<button>${t}</button>`).join('');
$('quick').addEventListener('click', e => { if (e.target.matches('button')) { setSearch(e.target.textContent); $('count').scrollIntoView({ block: 'center' }); } });

let turn = 0, last;
const tune = () => {
  let r; do r = refs[Math.floor(Math.random() * refs.length)]; while (r === last); last = r;
  $('screen').innerHTML = `<small>${r.ep.code}: ${esc(r.ep.title)}</small><b>${esc(r.target)}</b><span>${esc(r.clue)}</span>`;
};
$('channel').addEventListener('click', () => { $('channel').style.transform = `rotate(${turn += 45}deg)`; tune(); });

// ---- flashcards: five boxes, missed cards go back to box 0 ----
const deckOf = { all: () => [...cards.values()], refs: () => [...cards.values()].filter(c => c.id[0] === 'r'), facts: () => [...cards.values()].filter(c => c.id[0] === 'f'), cast: () => [...cards.values()].filter(c => c.id[0] === 'c') };
const cards = new Map([
  ...refs.map(r => [r.id, { id: r.id, tag: `What is this a reference to? ${r.type}, ${r.ep.code}`, q: r.clue, a: r.target, extra: `From "${r.ep.title}."` }]),
  ...cast.map(x => [x.id, { id: x.id, tag: 'Voice cast', img: x.img, alt: x.name, q: `Who does ${x.name} play on Family Guy?`, a: x.roles.join(', '), extra: x.note }]),
  ...facts.map(x => [x.id, { id: x.id, tag: 'Show fact', q: x.q, a: x.a, extra: x.extra }])
]);
const inBox = c => store.box[c.id] ?? -1;
let flipped = false;
const nextCard = () => {
  const deck = deckOf[store.deck]().filter(c => c.id !== store.card), w = deck.map(c => ({ '-1': 6, 0: 14, 1: 7, 2: 3, 3: 1.2, 4: .3 }[inBox(c)]));
  let x = Math.random() * w.reduce((a, b) => a + b, 0), i = 0;
  while (i < deck.length - 1 && (x -= w[i]) > 0) i++;
  store.card = deck[i].id; flipped = false; save();
};
const drawCards = () => {
  if (!cards.has(store.card)) nextCard();
  const c = cards.get(store.card), deck = deckOf[store.deck](), n = t => deck.filter(t).length;
  $('cards').innerHTML = `<h2>Flashcards</h2>
  <div class="opts"><label>Deck<select id="deck"><option value="all">Everything</option><option value="refs">References</option><option value="facts">Show facts</option><option value="cast">Voice cast</option></select></label></div>
  <div class="card">${c.img ? `<img src="${c.img}" alt="${esc(c.alt)}">` : ''}<p class="meta">${esc(c.tag)}</p><p class="q">${esc(c.q)}</p>${flipped ? `<p class="a">${esc(c.a)}</p><p>${esc(c.extra)}</p>` : ''}</div>
  <div class="row">${flipped ? '<button class="btn" id="miss">Missed it</button><button class="btn go" id="got">Got it</button>' : '<button class="btn go" id="flip">Show answer</button>'}</div>
  <div class="levels"><div><b>${n(c => inBox(c) < 0)}</b>Not seen</div><div><b>${n(c => inBox(c) === 0)}</b>Missed</div><div><b>${n(c => inBox(c) > 0 && inBox(c) < 4)}</b>Learning</div><div><b>${n(c => inBox(c) === 4)}</b>Mastered</div></div>
  <p>Cards you miss come back more often. Get one right four times in a row to master it. On a keyboard, press space to flip, 1 for missed, 2 for got it.</p>
  <div class="row"><button class="lk" id="reset">Reset flashcard progress</button></div>`;
  $('deck').value = store.deck;
};
const grade = ok => { store.box[store.card] = ok ? Math.min(4, Math.max(0, store.box[store.card] ?? 0) + 1) : 0; nextCard(); drawCards(); $('flip').focus({ preventScroll: true }); };
const flip = () => { flipped = true; drawCards(); $('got').focus({ preventScroll: true }); };
$('cards').addEventListener('click', e => {
  const id = e.target.id;
  if (id === 'flip') flip(); else if (id === 'got' || id === 'miss') grade(id === 'got');
  else if (id === 'reset') { if (e.target.dataset.sure) { store.box = {}; save(); drawCards(); } else { e.target.dataset.sure = 1; e.target.textContent = 'Tap again to erase all flashcard progress'; } }
});
$('cards').addEventListener('change', e => { if (e.target.id === 'deck') { store.deck = e.target.value; nextCard(); drawCards(); $('deck').focus(); } });

// ---- trivia ----
const LEVELS = { 1: 'Casual viewer', 2: 'Regular', 3: 'Superfan', 4: 'Obsessed', 5: 'Freakin\' impossible' };
const ABOUT = { 4: 'Obscure details, with wrong answers picked to fool you.', 5: 'The most obscure details in the show, and you type every answer. Small spelling mistakes are fine.' };
const RANGES = { '': [1, 99], '1-5': [1, 5], '6-10': [6, 10], '11-24': [11, 24] };
const factQ = x => ({ q: x.q, a: x.a, opts: shuffle([x.a, ...x.wrong]), extra: x.extra });
const castQ = x => { const others = shuffle(uniq(cast.filter(o => !o.roles.some(r => x.roles.includes(r))).map(o => o.roles[0]))).slice(0, 3); return { img: x.img, alt: x.name, q: `Who does ${x.name} play?`, a: x.roles[0], opts: shuffle([x.roles[0], ...others]), extra: x.roles.length > 1 ? `Also: ${x.roles.slice(1).join(', ')}. ${x.note}` : x.note }; };
const makers = {
  target: r => ({ q: `In "${r.ep.title}": ${r.clue} What is this a reference to?`, a: r.target, opts: shuffle([r.target, ...shuffle(uniq(refs.filter(o => o.type === r.type && !related(o.target, r.target)).map(o => o.target))).slice(0, 3)]), extra: `Season ${r.s}, episode ${r.ep.e}.` }),
  episode: r => {
    const has = new Set(refs.filter(o => related(o.target, r.target)).map(o => o.ep.title));
    return { q: `Which episode is this from? ${r.clue}`, a: r.ep.title, opts: shuffle([r.ep.title, ...shuffle(uniq(refs.map(o => o.ep.title)).filter(t => !has.has(t))).slice(0, 3)]), extra: `It refers to ${r.target}. ${r.ep.code}.` };
  },
  season: ep => { const near = shuffle(seasons.filter(s => s !== ep.s && Math.abs(s - ep.s) <= 6)).slice(0, 3); return { q: `Which season is "${ep.title}" from?`, a: 'Season ' + ep.s, opts: [ep.s, ...near].sort((a, b) => a - b).map(s => 'Season ' + s), extra: `It first aired ${day(ep.date)}.` }; }
};
// ---- the two hardest levels ----
const near = (list, ep) => [...shuffle(list.filter(t => t.s === ep.s)), ...shuffle(list.filter(t => t.s !== ep.s && Math.abs(t.s - ep.s) < 3)), ...shuffle(list)];
const aired = eps.filter(e => e.e);
const hardMakers = {
  // wrong answers come from the same season
  scene: r => { const has = new Set(refs.filter(o => related(o.target, r.target)).map(o => o.ep)); return { q: `Which episode is this from? ${r.clue}`, a: r.ep.title, opts: shuffle([r.ep.title, ...uniq(near(aired.filter(e => e !== r.ep && !has.has(e)), r.ep).map(e => e.title)).slice(0, 3)]), extra: `It refers to ${r.target}. ${r.ep.code}.` }; },
  // wrong answers are other episodes with the same gag
  gag: ({ g, x }) => ({ q: `${g.name}: ${x.note}. Which episode is it?`, a: x.ep.title, opts: shuffle([x.ep.title, ...shuffle(g.at.filter(o => o !== x)).slice(0, 3).map(o => o.ep.title)]), extra: `${x.ep.code}.` }),
  writer: ep => ({ q: `Who wrote "${ep.title}"?`, a: ep.writer, opts: shuffle([ep.writer, ...uniq(near(aired.filter(e => e.writer && !shares(e.writer, ep.writer)), ep).map(e => e.writer)).slice(0, 3)]), extra: `${ep.code}, first aired ${day(ep.date)}.` }),
  first: ep => { const l = [ep, ...shuffle(aired.filter(e => e.s === ep.s && e.date > ep.date)).slice(0, 3)]; return { q: `Season ${ep.s}: which of these episodes aired first?`, a: ep.title, opts: shuffle(l.map(e => e.title)), extra: `It first aired ${day(ep.date)}.` }; }
};
const names = w => w.split(/,|&| and /).map(s => s.trim()).filter(Boolean);
const shares = (a, b) => names(a).some(n => names(b).includes(n));
const typed = (q, also = []) => ({ q: q.q, a: q.a, also, typed: true, extra: q.extra });
const plain = s => norm(String(s)).replace(/&/g, ' and ').replace(/[^a-z0-9 ]/g, ' ').replace(/^\s*(the|a|an) /, '').replace(/ /g, '');
const edits = (a, b) => { let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p[b.length]; };
// forgives small typos in words, but never in numbers
const matches = (q, text) => { const t = plain(text); return !!t && [q.a, ...q.also].map(plain).some(a => a === t || (!/\d/.test(a + t) && a.length > 4 && edits(a, t) <= (a.length > 7 ? 2 : 1))); };
const isRight = (q, pick) => q.typed ? pick.ok : q.opts[pick] === q.a;
// notes too vague to point at one episode
const VAGUE = /again|another|back once|once more|they perform|first appearance|first time|still at it|strikes|heard in|in the crowd|robot version|listed in|returns?\b/i;
const buildHard = () => {
  const lv = +store.level, n = +store.len, [lo, hi] = RANGES[store.range], ok = s => s >= lo && s <= hi;
  const pool = shuffle(refs.filter(r => ok(r.s) && !norm(r.clue).includes(norm(r.ep.title))));
  const notes = shuffle(gags.filter(g => g.at.length > 3).flatMap(g => g.at.filter(x => ok(x.ep.s) && x.note.length > 24 && !VAGUE.test(x.note) && !norm(x.note).includes(norm(x.ep.title))).map(x => ({ g, x }))));
  const mine = store.range ? [] : [...shuffle(facts.filter(x => x.level === lv)), ...(lv === 5 ? shuffle(facts.filter(x => x.level === 4)) : [])];
  const used = new Set(), out = [], add = q => { if (out.length < n && !used.has(q.a) && !used.has(q.q) && (q.typed || q.opts.length === 4)) { used.add(q.a).add(q.q); out.push(q); } };
  if (lv === 5) {
    mine.slice(0, Math.round(n * .6)).forEach(x => add(typed(x, x.also)));
    const rest = shuffle([...notes.map(x => typed(hardMakers.gag(x))), ...pool.filter(r => r.how !== 'title').map(r => typed(hardMakers.scene(r))), ...pool.filter(r => r.how === 'scene').map(r => typed(makers.target(r)))]);
    rest.forEach(add);
  } else {
    mine.slice(0, Math.round(n * .5)).forEach(x => add(factQ(x)));
    const E = shuffle(aired.filter(e => ok(e.s))), kinds = [notes.map(hardMakers.gag), pool.map(hardMakers.scene), E.filter(e => e.writer).map(hardMakers.writer), E.map(hardMakers.first)];
    for (let i = 0; i < n; i++) for (const k of kinds) if (k[i]) add(k[i]);
  }
  return shuffle(out);
};
// treats sequels and "The Simpsons"/"Simpsons" style overlaps as the same answer
const stem = t => norm(t).replace(/^(the|a) /, '').replace(/[^a-z0-9 ]/g, '');
const FAMILY = [['the terminator', 'terminator salvation'], ['basic instinct', 'the postman always rings twice'], ['quentin tarantino', 'wes anderson', 'michael bay'], ['star wars', 'return of the jedi', 'the empire strikes back'], ['star trek', 'star trek ii: the wrath of khan', 'star trek: the next generation'], ['raiders of the lost ark', 'indiana jones and the temple of doom'], ['and then there were none', 'clue']];
const related = (a, b) => { const x = stem(a), y = stem(b); return x.startsWith(y) || y.startsWith(x) || x.split(' ').slice(0, 2).join(' ') === y.split(' ').slice(0, 2).join(' ') || FAMILY.some(g => g.includes(norm(a)) && g.includes(norm(b))); };
const build = () => {
  if (+store.level > 3) return buildHard();
  const lv = +store.level, n = +store.len, [lo, hi] = RANGES[store.range], ok = s => s >= lo && s <= hi;
  const pool = shuffle(refs.filter(r => ok(r.s))), ff = store.range ? [] : shuffle(facts.filter(x => lv === 1 ? x.level === 1 : lv === 2 ? x.level <= 2 : x.level === 2 || x.level === 3));
  const seas = shuffle(eps.filter(e => e.e && ok(e.s) && !new RegExp('season ' + e.s, 'i').test(e.title)));
  const mix = { 1: [.5, .5, 0, 0], 2: [.3, .45, .25, 0], 3: [.2, .2, .4, .2] }[lv], take = mix.map(m => Math.round(m * n));
  const pics = store.range ? [] : shuffle(cast.filter(x => x.name !== x.roles[0])).slice(0, Math.round(n / 10));
  const out = [...pics.map(castQ), ...ff.slice(0, take[0] - pics.length).map(factQ)];
  // clues that spell out the episode name make poor "which episode" questions
  const usable = pool.filter(r => !norm(r.clue).includes(norm(r.ep.title)));
  const E = usable.slice(0, take[2]), T = pool.filter(r => !E.includes(r));
  out.push(...E.map(makers.episode), ...seas.slice(0, take[3]).map(makers.season));
  out.push(...T.slice(0, n - out.length).map(makers.target));
  // later seasons have fewer references, so top up with season questions
  out.push(...seas.slice(take[3], take[3] + n - out.length).map(makers.season));
  return shuffle(out);
};
const start = () => { store.quiz = { qs: build(), i: 0, pick: null, right: 0, miss: [], key: [store.level, store.len, store.range].join('/') }; save(); drawTrivia(); };
const drawTrivia = () => {
  const z = store.quiz, el = $('trivia');
  if (!z) {
    const best = store.best[[store.level, store.len, store.range].join('/')];
    el.innerHTML = `<h2>Trivia</h2><div class="opts">
    <label>Difficulty<select id="t-level">${Object.entries(LEVELS).map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>
    <label>Questions<select id="t-len"><option>10</option><option>20</option><option>40</option></select></label>
    <label>Seasons<select id="t-range"><option value="">All seasons and show facts</option><option value="1-5">Seasons 1 to 5</option><option value="6-10">Seasons 6 to 10</option><option value="11-24">Seasons 11 to 24</option></select></label></div>
    ${ABOUT[store.level] ? `<p>${ABOUT[store.level]}</p>` : ''}
    <p>${best == null ? 'No score yet at these settings.' : `Your best at these settings: ${best} out of ${store.len}.`}</p>
    <div class="row"><button class="btn go" id="start">Start quiz</button></div>`;
    $('t-level').value = store.level; $('t-len').value = store.len; $('t-range').value = store.range; return;
  }
  if (z.i >= z.qs.length) {
    el.innerHTML = `<h2>You got ${z.right} out of ${z.qs.length}</h2><p>${z.record ? 'That is your best score at these settings.' : `Your best at these settings is ${store.best[z.key]}.`}</p>
    ${z.miss.length ? `<div class="card"><h3 style="margin:0">Worth another look</h3><ul class="miss">${z.miss.map(m => `<li>${esc(m.q)}<br><b>${esc(m.a)}</b></li>`).join('')}</ul></div>` : ''}
    <div class="row"><button class="btn go" id="start">Play again</button><button class="btn" id="setup">Change settings</button></div>`; return;
  }
  const q = z.qs[z.i], done = z.pick !== null;
  el.innerHTML = `<div class="row" style="justify-content:space-between"><b>Question ${z.i + 1} of ${z.qs.length}</b><b>${z.right} right</b></div><div class="bar"><i style="width:${(z.i + done) / z.qs.length * 100}%"></i></div>
  <div class="card">${q.img ? `<img src="${q.img}" alt="${esc(q.alt)}">` : ''}<p class="q">${esc(q.q)}</p>${q.typed ? (done ? `<p class="typed ${z.pick.ok ? 'yes' : 'no'}">${z.pick.text ? `You typed: ${esc(z.pick.text)}` : 'You skipped this one.'}</p>${z.pick.ok ? '' : `<p class="a">${esc(q.a)}</p>`}` : `<form id="type" class="type"><label for="guess">Your answer</label><input id="guess" type="text" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="row"><button class="btn go">Check answer</button><button class="btn" type="button" id="skip">I don't know</button></div></form>`) : `<div class="ans">${q.opts.map((o, i) => `<button data-i="${i}" ${done ? 'disabled' : ''} class="${done ? (o === q.a ? 'yes' : i === z.pick ? 'no' : '') : ''}">${esc(o)}${done && o === q.a ? ' (correct)' : done && i === z.pick ? ' (your answer)' : ''}</button>`).join('')}</div>`}${done ? `<p role="status"><b>${isRight(q, z.pick) ? 'Right.' : 'Not quite.'}</b> ${q.typed && z.pick.ok ? `The answer is ${esc(q.a.replace(/[.]$/, ''))}. ` : ''}${esc(q.extra)}</p>` : ''}</div>
  <div class="row">${done ? `<button class="btn go" id="next">${z.i + 1 < z.qs.length ? 'Next question' : 'See results'}</button>${q.typed && !z.pick.ok && z.pick.text ? '<button class="btn" id="countit">Count it as right</button>' : ''}` : ''}<button class="lk" id="setup">Quit quiz</button></div>`;
};
const answer = i => { const z = store.quiz, q = z.qs[z.i]; if (z.pick !== null || !q.opts?.[i]) return; z.pick = i; if (q.opts[i] === q.a) z.right++; else z.miss.push({ q: q.q, a: q.a }); save(); drawTrivia(); $('next').focus({ preventScroll: true }); };
const guess = text => { const z = store.quiz, q = z.qs[z.i]; if (z.pick !== null) return; z.pick = { text, ok: matches(q, text) }; if (z.pick.ok) z.right++; else z.miss.push({ q: q.q, a: q.a }); save(); drawTrivia(); $('next').focus({ preventScroll: true }); };
const countIt = () => { const z = store.quiz; z.pick.ok = true; z.right++; z.miss.pop(); save(); drawTrivia(); $('next').focus({ preventScroll: true }); };
const advance = () => { const z = store.quiz; z.i++; z.pick = null; if (z.i >= z.qs.length) { const b = store.best[z.key]; z.record = b == null || z.right > b; if (z.record) store.best[z.key] = z.right; } save(); drawTrivia(); $('v-trivia').scrollIntoView(); $('guess')?.focus({ preventScroll: true }); };
$('trivia').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.i) answer(+b.dataset.i); else if (b.id === 'start') start(); else if (b.id === 'next') advance(); else if (b.id === 'skip') guess(''); else if (b.id === 'countit') countIt(); else if (b.id === 'setup') { store.quiz = null; save(); drawTrivia(); }
});
$('trivia').addEventListener('submit', e => { e.preventDefault(); const t = $('guess').value.trim(); if (t) guess(t); else $('guess').focus(); });
$('trivia').addEventListener('change', e => { const k = { 't-level': 'level', 't-len': 'len', 't-range': 'range' }[e.target.id]; if (k) { store[k] = e.target.value; save(); drawTrivia(); $(e.target.id).focus(); } });

// ---- episodes ----
const drawEps = () => {
  const q = norm($('eq').value), s = $('es').value, hit = eps.filter(e => (!s || e.s === +s) && norm(e.title + ' ' + e.writer).includes(q));
  $('ecount').textContent = hit.length ? `${hit.length} episode${hit.length === 1 ? '' : 's'}` : 'No episode matches that search.';
  $('eps').innerHTML = hit.map(e => { const n = refs.filter(r => r.ep === e).length; const m = gagCount(e); return `<li><b>${e.code}</b><div><a href="${link(e)}">${esc(e.title)}</a>${n ? ` <button class="lk" data-t="${esc(e.title)}">${n} reference${n === 1 ? '' : 's'}</button>` : ''}${m ? ` <button class="lk" data-m="${e.s}|${e.e}">${m} on the gag map</button>` : ''}</div><span>${esc(e.writer)}</span><span>${day(e.date)}</span></li>`; }).join('');
};
$('eq').addEventListener('input', drawEps); $('es').addEventListener('change', drawEps);
$('eps').addEventListener('click', e => { if (e.target.dataset.t) { setSearch(e.target.dataset.t); location.hash = 'explore'; } else if (e.target.dataset.m) { pick = epAt.get(e.target.dataset.m); location.hash = 'gags'; } });

// ---- gag map: pick a gag to see its episodes, or an episode to see its gags ----
const KIND = { gag: 'Gags', who: 'Characters', theme: 'Themes' };
const gags = [];
for (const l of GAGS_RAW.trim().split('\n')) {
  const p = l.split('|');
  if (l[0] === '#') gags.push({ i: gags.length, name: p[0].slice(2), kind: p[1], about: p[2], at: [] });
  else { const [s, e] = p[0].split('x'); gags.at(-1).at.push({ ep: epAt.get(s + '|' + e), note: p[1] }); }
}
const gagsIn = new Map();
for (const g of gags) for (const x of g.at) gagsIn.set(x.ep, [...(gagsIn.get(x.ep) || []), { g, note: x.note }]);
const gagCount = ep => (gagsIn.get(ep) || []).length;
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
let pick = null; // a gag, an episode, or null for the whole web
const pinsFor = k => `<h3 class="toon">${KIND[k]}</h3>` + gags.filter(g => g.kind === k).map(g => `<button class="pin ${k}" data-g="${g.i}">${esc(g.name)}</button>`).join('');
$('pins-l').innerHTML = pinsFor('gag'); $('pins-r').innerHTML = pinsFor('who') + pinsFor('theme');
const wide = Math.max(...eps.map(e => e.e));
$('grid').style.setProperty('--n', wide);
$('grid').innerHTML = seasons.map(s => `<b>${s}</b>` + Array.from({ length: wide }, (_, i) => { const ep = epAt.get(s + '|' + (i + 1)), n = ep ? gagCount(ep) : 0; return ep ? `<i data-e="${s}|${i + 1}" title="${esc(ep.code + ': ' + ep.title)}" class="${n > 3 ? 'n3' : n > 1 ? 'n2' : n ? 'n1' : ''}"></i>` : '<s></s>'; }).join('')).join('');
$('gep').innerHTML = '<option value="">Choose an episode</option>' + eps.filter(gagCount).map(e => `<option value="${e.s}|${e.e}">${esc(e.code + ': ' + e.title)} (${gagCount(e)})</option>`).join('');
const pinEl = g => document.querySelector(`[data-g="${g.i}"]`), cellEl = ep => document.querySelector(`[data-e="${ep.s}|${ep.e}"]`);
const COLOR = { gag: '#c4161f', who: '#17529b', theme: '#14663a' };
const drawStrings = () => {
  const box = $('web').getBoundingClientRect(); if (!box.width) return;
  const side = getComputedStyle($('web')).display === 'grid';
  const line = (g, ep, w, o) => {
    const a = pinEl(g).getBoundingClientRect(), b = cellEl(ep).getBoundingClientRect(), x2 = b.x + b.width / 2 - box.x, y2 = b.y + b.height / 2 - box.y;
    let x1, y1, c;
    if (side) { x1 = (a.x < b.x ? a.right : a.x) - box.x; y1 = a.y + a.height / 2 - box.y; const m = (x1 + x2) / 2; c = `${m} ${y1} ${m} ${y2}`; }
    else { x1 = a.x + a.width / 2 - box.x; y1 = (a.y < b.y ? a.bottom : a.y) - box.y; const m = (y1 + y2) / 2; c = `${x1} ${m} ${x2} ${m}`; }
    return `<path d="M${x1} ${y1}C${c} ${x2} ${y2}" stroke="${COLOR[g.kind]}" stroke-width="${w}" opacity="${o}"/>`;
  };
  let out = '';
  if (!pick) out = gags.map(g => g.at.map(x => line(g, x.ep, 1.5, .3)).join('')).join('');
  else if (pick.at) {
    for (const x of pick.at) for (const o of gagsIn.get(x.ep)) if (o.g !== pick) out += line(o.g, x.ep, 1.25, .4);
    out += pick.at.map(x => line(pick, x.ep, 3, 1)).join('');
  } else out = (gagsIn.get(pick) || []).map(x => line(x.g, pick, 3.5, 1)).join('');
  $('strings').setAttribute('viewBox', `0 0 ${box.width} ${box.height}`); $('strings').innerHTML = out;
};
const drawGags = () => {
  const near = new Map(), on = new Set(), lit = new Set();
  if (pick?.at) { on.add(pick); for (const x of pick.at) { lit.add(x.ep); for (const o of gagsIn.get(x.ep)) if (o.g !== pick) near.set(o.g, (near.get(o.g) || 0) + 1); } }
  else if (pick) { lit.add(pick); for (const x of gagsIn.get(pick) || []) on.add(x.g); }
  for (const g of gags) { const el = pinEl(g); el.classList.toggle('on', on.has(g)); el.classList.toggle('dim', !!pick && !on.has(g) && !near.has(g)); el.setAttribute('aria-pressed', pick === g); }
  $('grid').classList.toggle('picked', !!pick);
  $('grid').querySelectorAll('.lit').forEach(c => c.classList.remove('lit'));
  for (const ep of lit) cellEl(ep).classList.add('lit');
  $('gep').value = pick && !pick.at ? pick.s + '|' + pick.e : '';
  const clear = '<button class="lk" data-clear>Show the whole map</button>';
  if (!pick) {
    $('gsum').innerHTML = `<p>${gags.length} gags, characters, and themes, tied to ${gagsIn.size} episodes. Pick one to follow its strings, or pick a colored square to see everything in that episode.</p>`;
    const top = [...gagsIn].sort((a, b) => b[1].length - a[1].length).slice(0, 8);
    $('glist').innerHTML = `<h3 class="toon sub">Episodes with the most connections</h3><ul class="refs">${top.map(([ep, l]) => `<li><h3><button class="ttl" data-e="${ep.s}|${ep.e}">${esc(ep.title)}</button></h3><p>${l.map(x => esc(x.g.name)).join(', ')}</p><p class="meta">${ep.code}, ${plural(l.length, 'connection')}</p></li>`).join('')}</ul>`;
  } else if (pick.at) {
    const ties = [...near].sort((a, b) => b[1] - a[1]).slice(0, 6);
    $('gsum').innerHTML = `<p><b class="toon">${esc(pick.name)}</b> ${esc(pick.about)} ${clear}</p>`;
    $('glist').innerHTML = (ties.length ? `<h3 class="toon sub">Shares the most episodes with</h3><div class="ties">${ties.map(([g, n]) => `<button class="pin ${g.kind}" data-g2="${g.i}">${esc(g.name)} (${n})</button>`).join('')}</div>` : '')
      + `<h3 class="toon sub">${plural(pick.at.length, 'episode')}</h3><ul class="refs">${pick.at.map(x => { const n = gagCount(x.ep) - 1; return `<li><h3><button class="ttl" data-e="${x.ep.s}|${x.ep.e}">${esc(x.ep.title)}</button></h3><p>${esc(x.note)}.</p><p class="meta">${x.ep.code}${n ? `, ${n} more on the map` : ''}</p></li>`; }).join('')}</ul>`;
  } else {
    const l = gagsIn.get(pick) || [], n = refs.filter(r => r.ep === pick).length;
    $('gsum').innerHTML = `<p><b class="toon">${esc(pick.title)}</b> ${pick.code}, with ${plural(l.length, 'connection')} on the map. ${clear}</p>`;
    $('glist').innerHTML = `<h3 class="toon sub">In this episode</h3><ul class="refs">${l.map(x => `<li><h3><button class="ttl" data-g2="${x.g.i}">${esc(x.g.name)}</button></h3><p>${esc(x.note)}.</p><p class="meta">In ${plural(x.g.at.length, 'episode')}</p></li>`).join('')}</ul><p class="after"><a href="${link(pick)}">Read about this episode</a>${n ? ` <button class="lk" data-t="${esc(pick.title)}">See its ${plural(n, 'reference')}</button>` : ''}</p>`;
  }
  drawStrings();
};
const choose = (p, up) => { pick = p; drawGags(); if (up) { $('v-gags').scrollIntoView(); (p?.at ? pinEl(p) : $('gep')).focus({ preventScroll: true }); } };
$('v-gags').addEventListener('click', e => {
  const b = e.target.closest('button'), d = b?.dataset;
  if (d?.g) choose(pick === gags[d.g] ? null : gags[d.g]);
  else if (d?.g2) choose(gags[d.g2], true);
  else if (d?.e) choose(epAt.get(d.e), true);
  else if (d?.t) { setSearch(d.t); location.hash = 'explore'; }
  else if (d && 'clear' in d) choose(null);
  else if (e.target.closest('#grid')) {
    // squares are small on a phone, so take the nearest colored one
    let best, far = 24;
    for (const c of $('grid').querySelectorAll('.n1,.n2,.n3')) { const r = c.getBoundingClientRect(), q = Math.hypot(r.x + r.width / 2 - e.clientX, r.y + r.height / 2 - e.clientY); if (q < far) { far = q; best = c; } }
    if (best) choose(epAt.get(best.dataset.e));
  }
});
$('gep').addEventListener('change', e => choose(epAt.get(e.target.value) || null));
new ResizeObserver(drawStrings).observe($('web'));

// ---- cast wall and scenery ----
const drawCast = () => {
  $('cast').innerHTML = cast.map(x => `<li><figure><img src="${x.img}" alt="${esc(x.name)}" loading="lazy"><figcaption><span class="toon">${esc(x.name)}</span>${x.roles[0] === x.name ? '' : 'Plays ' + esc(x.roles.join(', ')) + '. '}${esc(x.note)}<small><a href="${x.page}">Photo</a>: ${esc(x.by)}, ${x.licUrl ? `<a href="${x.licUrl}">${x.lic}</a>` : x.lic}</small></figcaption></figure></li>`).join('');
};
document.querySelectorAll('[data-art]').forEach(el => { el.innerHTML = ART[el.dataset.art](); });

// ---- routing and keys ----
const views = { explore: drawRefs, cards: drawCards, trivia: drawTrivia, gags: drawGags, cast: drawCast, episodes: drawEps };
let view;
const route = () => {
  view = location.hash.slice(1); if (!views[view]) view = 'explore';
  for (const v in views) $('v-' + v).hidden = v !== view;
  document.querySelectorAll('nav a').forEach(a => a.hash === '#' + view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  views[view](); scrollTo(0, 0);
};
addEventListener('hashchange', route);
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.target.matches('input,select,a')) return;
  if (view === 'cards') {
    if (e.key === ' ' && !flipped && e.target.id !== 'reset') { e.preventDefault(); flip(); }
    else if (flipped && (e.key === '1' || e.key === '2')) grade(e.key === '2');
  } else if (view === 'trivia' && store.quiz && store.quiz.i < store.quiz.qs.length && /^[1-4]$/.test(e.key)) answer(+e.key - 1);
});
tune(); route();
}
