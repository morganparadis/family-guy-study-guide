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
const facts = FACTS_RAW.trim().split('\n').map(l => {
  const [q, a, wrong, level, extra] = l.split('|');
  return { id: 'f:' + q, q, a, wrong: wrong.split(';').map(x => x.trim()), level: +level, extra };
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
const LEVELS = { 1: 'Casual viewer', 2: 'Regular', 3: 'Superfan' };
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
// treats sequels and "The Simpsons"/"Simpsons" style overlaps as the same answer
const stem = t => norm(t).replace(/^(the|a) /, '').replace(/[^a-z0-9 ]/g, '');
const FAMILY = [['the terminator', 'terminator salvation'], ['basic instinct', 'the postman always rings twice'], ['quentin tarantino', 'wes anderson', 'michael bay'], ['star wars', 'return of the jedi', 'the empire strikes back'], ['star trek', 'star trek ii: the wrath of khan', 'star trek: the next generation'], ['raiders of the lost ark', 'indiana jones and the temple of doom'], ['and then there were none', 'clue']];
const related = (a, b) => { const x = stem(a), y = stem(b); return x.startsWith(y) || y.startsWith(x) || x.split(' ').slice(0, 2).join(' ') === y.split(' ').slice(0, 2).join(' ') || FAMILY.some(g => g.includes(norm(a)) && g.includes(norm(b))); };
const build = () => {
  const lv = +store.level, n = +store.len, [lo, hi] = RANGES[store.range], ok = s => s >= lo && s <= hi;
  const pool = shuffle(refs.filter(r => ok(r.s))), ff = store.range ? [] : shuffle(facts.filter(x => lv === 1 ? x.level === 1 : lv === 2 ? x.level <= 2 : x.level >= 2));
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
  <div class="card">${q.img ? `<img src="${q.img}" alt="${esc(q.alt)}">` : ''}<p class="q">${esc(q.q)}</p><div class="ans">${q.opts.map((o, i) => `<button data-i="${i}" ${done ? 'disabled' : ''} class="${done ? (o === q.a ? 'yes' : i === z.pick ? 'no' : '') : ''}">${esc(o)}${done && o === q.a ? ' (correct)' : done && i === z.pick ? ' (your answer)' : ''}</button>`).join('')}</div>${done ? `<p role="status"><b>${q.opts[z.pick] === q.a ? 'Right.' : 'Not quite.'}</b> ${esc(q.extra)}</p>` : ''}</div>
  <div class="row">${done ? `<button class="btn go" id="next">${z.i + 1 < z.qs.length ? 'Next question' : 'See results'}</button>` : ''}<button class="lk" id="setup">Quit quiz</button></div>`;
};
const answer = i => { const z = store.quiz, q = z.qs[z.i]; if (z.pick !== null || !q.opts[i]) return; z.pick = i; if (q.opts[i] === q.a) z.right++; else z.miss.push({ q: q.q, a: q.a }); save(); drawTrivia(); $('next').focus({ preventScroll: true }); };
const advance = () => { const z = store.quiz; z.i++; z.pick = null; if (z.i >= z.qs.length) { const b = store.best[z.key]; z.record = b == null || z.right > b; if (z.record) store.best[z.key] = z.right; } save(); drawTrivia(); $('v-trivia').scrollIntoView(); };
$('trivia').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.i) answer(+b.dataset.i); else if (b.id === 'start') start(); else if (b.id === 'next') advance(); else if (b.id === 'setup') { store.quiz = null; save(); drawTrivia(); }
});
$('trivia').addEventListener('change', e => { const k = { 't-level': 'level', 't-len': 'len', 't-range': 'range' }[e.target.id]; if (k) { store[k] = e.target.value; save(); drawTrivia(); $(e.target.id).focus(); } });

// ---- episodes ----
const drawEps = () => {
  const q = norm($('eq').value), s = $('es').value, hit = eps.filter(e => (!s || e.s === +s) && norm(e.title + ' ' + e.writer).includes(q));
  $('ecount').textContent = hit.length ? `${hit.length} episode${hit.length === 1 ? '' : 's'}` : 'No episode matches that search.';
  $('eps').innerHTML = hit.map(e => { const n = refs.filter(r => r.ep === e).length; return `<li><b>${e.code}</b><div><a href="${link(e)}">${esc(e.title)}</a>${n ? ` <button class="lk" data-t="${esc(e.title)}">${n} reference${n === 1 ? '' : 's'}</button>` : ''}</div><span>${esc(e.writer)}</span><span>${day(e.date)}</span></li>`; }).join('');
};
$('eq').addEventListener('input', drawEps); $('es').addEventListener('change', drawEps);
$('eps').addEventListener('click', e => { if (e.target.dataset.t) { setSearch(e.target.dataset.t); location.hash = 'explore'; } });

// ---- cast wall and scenery ----
const drawCast = () => {
  $('cast').innerHTML = cast.map(x => `<li><figure><img src="${x.img}" alt="${esc(x.name)}" loading="lazy"><figcaption><span class="toon">${esc(x.name)}</span>${x.roles[0] === x.name ? '' : 'Plays ' + esc(x.roles.join(', ')) + '. '}${esc(x.note)}<small><a href="${x.page}">Photo</a>: ${esc(x.by)}, ${x.licUrl ? `<a href="${x.licUrl}">${x.lic}</a>` : x.lic}</small></figcaption></figure></li>`).join('');
};
document.querySelectorAll('[data-art]').forEach(el => { el.innerHTML = ART[el.dataset.art](); });

// ---- routing and keys ----
const views = { explore: drawRefs, cards: drawCards, trivia: drawTrivia, cast: drawCast, episodes: drawEps };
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
