{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g, '');
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uniq = a => [...new Set(a)];

// ---- data ----
const eps = EPISODES.map(([s, e, title, date, writer, wiki]) => ({ s, e, title, date, writer, wiki, code: e ? `S${s} E${e}` : `S${s} special` }));
// specials have no episode number, so they are keyed 0 and 0b
const epAt = new Map();
for (const x of eps) { x.n = epAt.has(x.s + '|' + x.e) ? x.e + 'b' : String(x.e); epAt.set(x.s + '|' + x.n, x); }
const WHO = ['Peter', 'Lois', 'Stewie', 'Brian', 'Chris', 'Meg', 'Quagmire', 'Cleveland', 'Joe', 'Mayor West', 'Carter'];
// extra search words, so a franchise name finds its sequels
const ALSO = { 'Return of the Jedi': 'Star Wars', 'The Empire Strikes Back': 'Star Wars', 'Raiders of the Lost Ark': 'Indiana Jones', 'Friday the 13th': 'Jason', 'Watergate': 'Deep Throat' };
const refs = REFERENCES_RAW.trim().split('\n').map(l => {
  const [s, e, type, how, target, clue] = l.split('|'), ep = epAt.get(s + '|' + e);
  return { id: `r:${s}:${e}:${target}`, s: +s, ep, type, how, target, clue, who: WHO.filter(w => clue.includes(w)), hay: norm([target, ALSO[target] || '', clue, ep.title, type, ep.code].join(' ')) };
});
// the quiz questions and the full episode notes come in late, so the front page can open without them (see absorb below)
// The questions come dealt into 12 files (scripts/pieces.mjs), each with its share of every level and season. hand holds the ones that are here so far, and facts fills up once all of them are.
const facts = [], hand = [], dealt = [], byTitle = new Map(eps.map(e => [norm(e.title), e.s])), readFact = l => {
  const [q, ans, wrong, level, extra, why = '', about] = l.trim().split('|'), reasons = why.split(';;').map(x => x.trim()), [a, ...also] = ans.split('~');
  const t = q + ' ' + extra, seasons = uniq([...[...t.matchAll(/\bseason (\d{1,2})\b/gi)].map(m => +m[1]), ...[...t.matchAll(/"([^"]+)"/g)].map(m => byTitle.get(norm(m[1].replace(/[,.]$/, '')))).filter(Boolean)]); // the seasons it names, by number or by episode title, so a season range can use it
  return { id: 'f:' + q, q, a, also, seasons, who: about, wrong: wrong.split(';').map(x => x.trim()), level: +level, extra, notes: Object.fromEntries(wrong.split(';').map((x, i) => [x.trim(), reasons[i]]).filter(x => x[1])) };
};
const takeIn = k => { if (dealt[k]) return; dealt[k] = QUIZ_IN[k].trim().split('\n').map(readFact); hand.push(...dealt[k]); };
const readFacts = () => { QUIZ_IN.forEach((_, k) => takeIn(k)); return Array.from({ length: hand.length }, (_, i) => dealt[i % dealt.length][Math.floor(i / dealt.length)]); }; // back in the order they have in data/
const seasons = uniq(eps.map(e => e.s));
const HOW = { title: 'Episode title', plot: 'Whole plot', scene: 'Scene or gag' };
// episodes with a Wikipedia article link there; later ones link to the fan wiki, which has fuller notes
const link = ep => ep.wiki || ep.s < 11 ? 'https://en.wikipedia.org/wiki/' + encodeURIComponent((ep.wiki || `Family Guy season ${ep.s}`).replace(/ /g, '_')) : 'https://familyguy.fandom.com/wiki/' + encodeURIComponent(ep.title.replace(/ /g, '_'));
const cast = CAST.map(([name, file, roles, note, by, lic, licUrl, page]) => ({ id: 'c:' + name, name, img: `photos/${file}.jpg`, roles, note, by, lic, licUrl, page }));
const day = d => new Date(d + 'T12:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

// ---- saved progress (this browser, and account.js for people who sign in) ----
const KEY = 'fg-study-v1';
const store = mend({ box: {}, best: {}, deck: 'all', level: '2', len: '10', range: '', card: null, quiz: null }, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })());
if (!Array.isArray(store.quiz?.qs) || !Array.isArray(store.quiz.miss)) store.quiz = null; if (store.board && !Array.isArray(store.board)) delete store.board; for (const k of ['asked', 'caught', 'seen']) if (typeof store[k] !== 'object') delete store[k]; // damaged parts start over
let unsaved = 0; const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { unsaved ||= setTimeout(() => PLAY.warn('This browser is not letting the site save. What you win now lasts only until you close this page.'), 3000); } window.fgAccount?.touch(); };

// ---- flashcards: five boxes, missed cards go back to box 0 ----
const deckOf = { all: () => [...cards.values()], refs: () => [...cards.values()].filter(c => c.id[0] === 'r'), facts: () => [...cards.values()].filter(c => c.id[0] === 'f') };
let cards; const makeCards = () => new Map([
  ...refs.filter(r => !says(r.clue, r.target)).map(r => [r.id, { id: r.id, tag: `What is this a reference to? ${r.type}, ${r.ep.code}`, q: r.clue, a: r.target, extra: `From "${r.ep.title}."`, ep: r.ep }]),
  ...facts.map(x => [x.id, { id: x.id, tag: 'Show fact', q: x.q, a: x.a, extra: x.extra }])
]);
const inBox = c => store.box[c.id] ?? -1;
let flipped = false;
// the episode a card is about: a reference has one, and a fact names one in quotation marks
const cardEp = c => c.ep || [...`${c.q} ${c.extra || ''}`.matchAll(/"([^"]+?)[,.]?"/g)].map(m => eps.find(e => e.title === m[1])).find(Boolean), cardPic = c => { const e = !c.img && cardEp(c), p = e && scene(e, 'original_untouched'); return p ? `<figure class="card-pic">${p}<figcaption>A scene from "${esc(e.title)}."</figcaption></figure>` : ''; };
const nextCard = () => {
  const deck = deckOf[store.deck]().filter(c => c.id !== store.card), w = deck.map(c => ({ '-1': 6, 0: 14, 1: 7, 2: 3, 3: 1.2, 4: .3 }[inBox(c)]));
  let x = Math.random() * w.reduce((a, b) => a + b, 0), i = 0;
  while (i < deck.length - 1 && (x -= w[i]) > 0) i++;
  store.card = deck[i].id; flipped = false; save();
};
const drawCards = () => {
  cards ||= makeCards(); if (!cards.has(store.card)) nextCard();
  const c = cards.get(store.card), deck = deckOf[store.deck](), n = t => deck.filter(t).length;
  $('cards').innerHTML = `<h2>Flashcards</h2>
  <div class="opts"><label>Deck<select id="deck"><option value="all">Everything</option><option value="refs">References</option><option value="facts">Show facts</option></select></label></div>
  <div class="card">${c.img ? `<img src="${c.img}" alt="${esc(c.alt)}">` : ''}<p class="meta">${esc(c.tag)}</p><p class="q" id="card-q">${esc(c.q)}</p>${flipped ? `<div data-told style="display:contents"><p class="a">${esc(c.a)}</p><p>${esc(c.extra)}</p></div>` : ''}</div>
  <div class="row">${flipped ? '<button class="btn" id="miss">Missed it</button><button class="btn go" id="got">Got it</button>' : '<button class="btn go" id="flip" aria-describedby="card-q">Show answer</button>'}</div>${flipped ? cardPic(c) : ''}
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
  else if (id === 'reset') { if (e.target.dataset.sure) { store.box = {}; save(); drawCards(); $('reset').focus({ preventScroll: true }); } else { e.target.dataset.sure = 1; e.target.textContent = 'Tap again to erase all flashcard progress'; } }
});
$('cards').addEventListener('change', e => { if (e.target.id === 'deck') { store.deck = e.target.value; nextCard(); drawCards(); $('deck').focus(); } });

// ---- trivia ----
const LEVELS = { 2: 'Regular', 3: 'Superfan', 4: 'Obsessed', 5: 'Freakin\' impossible' };
const ABOUT = { 4: 'Obscure details, with wrong answers picked to fool you.', 5: 'The most obscure details in the show, and you type every answer. Small spelling mistakes are fine, and first names usually count.' };
const ANSWERS = { pick: 'Pick from four', mix: 'Some of each', type: 'Type every answer' };
const RANGES = { '': [1, 99], '1-5': [1, 5], '6-10': [6, 10], '11-24': [11, 99] };
const factQ = x => ({ q: x.q, a: x.a, opts: shuffle([x.a, ...x.wrong]), extra: x.extra, notes: x.notes, k: keyOf(x) });
// what the wrong answer somebody picked really is: our own note if there is one, or what our files say about it
const pickNote = (q, pick) => { if (!pick || pick === q.a) return ''; const own = Object.entries(q.notes || {}).find(x => norm(x[0]) === norm(pick))?.[1]; if (own) return `<b>Why not ${/"/.test(pick) ? esc(pick) : `"${esc(pick)}"`}?</b> ${esc(own)}`; const is = whatIs(pick, q.a); return is && `<b>You picked ${esc(pick)}:</b> ${esc(is)}`; };
// what each question the site puts together says, without its choices, so a dare (dare.js) can find it again
const asks = {
  cast: x => ({ img: x.img, alt: x.name, q: `Who does ${x.name} play?`, a: x.roles[0], extra: x.roles.length > 1 ? `Also: ${x.roles.slice(1).join(', ')}. ${x.note}` : x.note }),
  target: r => ({ q: `In "${r.ep.title}": ${r.clue} What is this a reference to?`, a: r.target, extra: `Season ${r.s}, episode ${r.ep.e}.` }),
  gag: ({ g, x }) => ({ q: `${g.name}: ${x.note}. Which episode is it?`, a: x.ep.title, extra: `${x.ep.code}.` }),
  cut: c => ({ q: `Which episode has this cutaway? ${c.text}`, a: c.ep.title, extra: `${c.title}. ${c.ep.code}.` }),
  writer: ep => ({ q: `Who wrote "${ep.title}"?`, a: ep.writer, extra: `${ep.code}, first aired ${day(ep.date)}.` })
};

// The wrong answers are the same kind of thing: a clue about "this novelist" gets four writers, or it is not asked.
const KINDS = [/novelist|author|writer|poet|playwright/, /singer|rapper|musician|band|group/, /actor|actress|star|comedian|comic|host|director/, /president|politician|senator/, /player|athlete/, /song|ballad|hit/, /movie|film/, /show|series|sitcom|drama|cartoon/, /musical|play\b/, /book|novel\b|tale/, /commercial|\bad\b|brand|chain/, /painting|statue/, /event|war/];
const kindIn = r => { const m = r.clue.match(/\bthis (?:[\w'".-]+ ){0,4}?(novelist|author|writer|poet|playwright|singer|rapper|musician|band|group|actor|actress|star|comedian|comic|host|director|president|politician|senator|player|athlete|song|ballad|hit|movie|film|show|series|sitcom|drama|cartoon|musical|play|book|novel|tale|commercial|ad|brand|chain|painting|statue|event|war)\b/i); return m ? KINDS.findIndex(k => k.test(m[1].toLowerCase())) : -1; };
const makers = {
  target: r => ({ ...asks.target(r), opts: shuffle([r.target, ...shuffle(uniq(refs.filter(o => o.type === r.type && kindIn(o) === kindIn(r) && !related(o.target, r.target)).map(o => o.target))).slice(0, 3)]) }),
};
// ---- the two hardest levels ----
const near = (list, ep) => [...shuffle(list.filter(t => t.s === ep.s)), ...shuffle(list.filter(t => t.s !== ep.s && Math.abs(t.s - ep.s) < 3)), ...shuffle(list)];
const aired = eps.filter(e => e.e);
const hardMakers = {
  // wrong answers are other episodes with the same gag
  gag: ({ g, x }) => ({ ...asks.gag({ g, x }), opts: shuffle([x.ep.title, ...shuffle(g.at.filter(o => o !== x)).slice(0, 3).map(o => o.ep.title)]) }),
  // only cutaways with enough detail to point at one episode
  cut: c => ({ ...asks.cut(c), opts: shuffle([c.ep.title, ...uniq(near(aired.filter(e => e !== c.ep), c.ep).map(e => e.title)).slice(0, 3)]) }),
  writer: ep => ({ ...asks.writer(ep), opts: shuffle([ep.writer, ...uniq(near(aired.filter(e => e.writer && !shares(e.writer, ep.writer)), ep).map(e => e.writer)).slice(0, 3)]) })
};
const names = w => w.split(/,|&| and /).map(s => s.trim()).filter(Boolean);
const shares = (a, b) => names(a).some(n => names(b).includes(n));
const typed = (q, also = []) => ({ q: q.q, a: q.a, also, typed: true, wrong: q.opts ? q.opts.filter(o => o !== q.a) : q.wrong || [], extra: q.extra, notes: q.notes, k: q.k });
const plain = s => norm(String(s)).replace(/&/g, ' and ').replace(/[^a-z0-9 ]/g, ' ').replace(/^\s*(the|a|an) /, '').replace(/ /g, '');
const edits = (a, b) => { let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p[b.length]; };
const COUNT = Object.fromEntries('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ').map((w, i) => [w, String(i)]));
// the words that matter in an answer: no "a" or "his," numbers as digits, plurals as singulars
const gist = s => { const all = norm(String(s)).replace(/(\d),(?=\d)/g, '$1').replace(/&/g, ' and ').split(/[^a-z0-9]+/).filter(Boolean).map(w => COUNT[w] || w), l = all.filter(w => !/^(the|a|an|his|her|their|its|some|in|on|at|to)$/.test(w)); return (l.length ? l : all).map(w => w.length > 3 && !/ss$/.test(w) ? w.replace(/s$/, '') : w); };
const same = (a, b) => a === b || (!/\d/.test(a + b) && a.length > 4 && edits(a, b) <= (a.length > 7 ? 2 : 1));
const holds = (big, small) => small.length > 0 && small.every(w => big.some(x => same(w, x)));
// Forgives small typos in words, but never in numbers. A longer answer counts when it says the right thing and none of the wrong ones,
// and a person's last name is enough.
// A character's first name, full name, or nickname is enough too, as long as it can only mean that one character: "Mort," or "Adam West" for Mayor West.
const NICK = { quagmire: 'Quagmire', barbara: 'Babs', hartman: 'Doctor Hartman;Hartman', 'mayor-west': 'Mayor Adam West', 'giant-chicken': 'Ernie;Giant Chicken;The Chicken', 'cleveland-jr': 'Cleveland Junior;Junior', 'jonathan-weed': 'Mister Weed;Weed', 'greased-up-deaf-guy': 'Deaf Guy', 'tricia-takanawa': 'Trish' };
const PLACE_NICK = { drunkenclam: ['clam'] }, NOT_FIRST = /^(the|new|old|evil|wild|boston|big|mr|mrs|ms|miss|dr|doctor|judge|mayor|principal|aunt|kool-aid|greased-up|pawtucket|barbershop)\b/i;
let nicks, taken; const nicksOf = a => {
  if (!nicks) {
    const own = new Map(), count = new Map(); for (const p of people) {
      const full = p.full.replace(/\(.*?\)|"[^"]*"/g, ' ').trim(), l = [full, ...(NICK[p.slug] || '').split(';')]; for (const n of [p.name, full]) if (/ /.test(n) && !NOT_FIRST.test(n) && !/ (and|the) |,/.test(n)) l.push(n.split(' ')[0]);
      const set = new Set(l.map(plain).filter(Boolean)); own.set(plain(p.name), set); for (const n of new Set([...set, plain(p.name), ...(/ /.test(p.name) ? [] : [plain(p.name.split(' ')[0])])])) count.set(n, (count.get(n) || 0) + 1);
    }
    taken = new Set([...count.keys(), ...people.map(p => plain(p.name.split(' ')[0]))]); nicks = new Map([...own].map(([k, s]) => [k, [...s].filter(n => count.get(n) === 1)]));
  }
  return nicks.get(plain(a)) || PLACE_NICK[plain(a)] || [];
};
const nicked = (q, t) => !/\b(first|last|middle|full|real|maiden|whole|what|which) name\b|\bcalled\b/i.test(q.q) && nicksOf(q.a).some(n => n === t || (!taken.has(t) && same(n, t))) && ![q.q, ...(q.wrong || [])].some(s => norm(s).split(/[^a-z0-9]+/).some(w => w === t) || plain(s).includes(t));
const matches = (q, text) => {
  const t = plain(text); if (!t) return false; const right = [q.a, ...q.also], g = gist(text), wrong = (q.wrong || []).map(w => [plain(w), gist(w)]);
  if (right.some(a => plain(a) === t)) return true; if (wrong.some(w => w[0] === t)) return false;
  if (right.map(plain).some(a => same(a, t))) return true;
  if (nicked(q, t)) return true;
  if (/\b(not|or)\b/i.test(text)) return false;
  if (right.map(gist).some(a => g.length <= a.length + 3 && holds(g, a) && !wrong.some(w => holds(g, w[1]) && !holds(a, w[1])))) return true;
  return g.length === 1 && /\b(who|whom|whose|actor|actress|singer|star|author|painter|president|celebrity)\b/i.test(q.q) && right.some(a => /^(?!New |The )[A-Z][\w.'’-]+ [A-Z][\w'’-]+$/.test(a) && same(gist(a)[1] || '', g[0]));
};
// a question that still makes sense with no choices showing, and whose answer is a name or a thing rather than a sentence
const openEnded = x => !/of these|which excuse|the fake|did we (invent|make)|\.\.\.$/i.test(x.q) && [x.a, ...x.also].some(a => a.length < 27 && a.split(' ').length < 4 && !/^(he|she|they|it|to|by|not|so|being|because)\b/i.test(a)) && (x.also.length > 0 || !/ /.test(x.a) || /^(a|an|the|his|her|their|\d+) [^ ]+( [^ ]+)?$/i.test(x.a) || x.a.split(' ').every(w => /^[A-Z0-9$]/.test(w)));
// Only a name or a number has one right wording. Anything else gets four choices, unless somebody asked to type every answer.
const isName = a => /^[A-Z\d$][\w$.,'’&-]*( (of|the|and|&|[A-Z\d][\w.'’-]*))*$/.test(a) && (/ (?!of |the )[A-Z]/.test(a) || /\d/.test(a)) && !/^(A|An|His|Her|Their|In|On|At|To|By|With|From) /.test(a);
const isRight = (q, pick) => q.typed ? pick.ok : q.opts[pick] === q.a;
// notes too vague to point at one episode
const VAGUE = /again|another|back once|once more|they perform|first appearance|first time|still at it|strikes|heard in|in the crowd|robot version|listed in|returns?\b/i;
// Quizzes remember what they have asked, in this browser, so the whole pool goes round before anything comes back.
store.asked ??= {}; if (!store.picks) { store.picks = 1; if (store.answers !== 'type') store.answers = 'pick'; } // four choices unless you ask to type: once, this also moves everybody off the old default, a mix
if (!LEVELS[store.level]) store.level = '2'; if (store.boardLevel === '1') store.boardLevel = '2'; if (store.quiz?.key?.startsWith('1/')) store.quiz = null; // the Casual level is gone
const keyOf = x => { const s = x.id || (x.g ? x.g.name + x.x.ep.code + x.x.note : x.ep ? x.ep.code + x.title : x.code || x.name || x.q); let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0).toString(36); };
// The first level has only a few hundred questions of its own, so it shares the next level's: nobody should run out and see one twice.
const asLevel = (x, lv) => x.level === lv || (lv === 2 && x.level === 3);
// What nobody has asked you yet comes first, then what the driving game has asked you, then what you saw longest ago.
const fresh = l => { const heard = PLAY.heard(), at = x => store.asked[keyOf(x)] || (x.wrong && heard(x) ? .5 : 0); return shuffle(l).sort((a, b) => at(a) - at(b)); };
const keyed = m => x => { const q = m(x); return q && { ...q, k: keyOf(x) }; };
const remember = qs => { let n = store.askedN || 0; for (const q of qs) if (q.k) store.asked[q.k] = ++n; store.askedN = n; store.lately = [...(Array.isArray(store.lately) ? store.lately : []), ...qs.map(q => q.k).filter(Boolean)].slice(-50); return qs; }; // and the last 50 asked, so the next quiz stays off the same moments too
for (const set of [makers, hardMakers]) for (const k in set) set[k] = keyed(set[k]);
// treats sequels and "The Simpsons"/"Simpsons" style overlaps as the same answer
const stem = t => norm(t).replace(/^(the|a) /, '').replace(/[^a-z0-9 ]/g, '');
const FAMILY = [['the terminator', 'terminator salvation'], ['basic instinct', 'the postman always rings twice'], ['quentin tarantino', 'wes anderson', 'michael bay'], ['star wars', 'return of the jedi', 'the empire strikes back'], ['star trek', 'star trek ii: the wrath of khan', 'star trek: the next generation'], ['raiders of the lost ark', 'indiana jones and the temple of doom'], ['and then there were none', 'clue']];
const related = (a, b) => { const x = stem(a), y = stem(b); return x.startsWith(y) || y.startsWith(x) || x.split(' ').slice(0, 2).join(' ') === y.split(' ').slice(0, 2).join(' ') || FAMILY.some(g => g.includes(norm(a)) && g.includes(norm(b))); };
// Mostly our own questions. No more than one in ten asks which episode something is from, and none do on Regular.
const WHICH_EP = /\b(which|what) (episode|season)\b/i;
const allTyped = () => store.level === '5' || store.answers === 'type', pool = () => done.quiz ? facts : hand;
const suited = () => { const lv = +store.level, [lo, hi] = RANGES[store.range], all = allTyped(), left = store.only === 'left'; return pool().filter(x => (!left || !PLAY.got(x)) && (!store.range || x.seasons.some(s => s >= lo && s <= hi)) && (left || lv === 5 || !all || openEnded(x))); }; // the questions that fit the settings
const build = () => {
  const lv = +store.level, n = +store.len, [lo, hi] = RANGES[store.range], ok = s => s >= lo && s <= hi, all = allTyped(), tenth = Math.round(n / 10);
  const open = q => typed(q, q.also), show = x => all || (store.answers === 'mix' && openEnded(x) && isName(x.a)) ? { ...open({ ...x, k: keyOf(x) }), swap: !all } : factQ(x);
  const left = store.only === 'left', mine = suited(), at = l => fresh(mine.filter(x => asLevel(x, l) && !WHICH_EP.test(x.q)));
  const late = new Set(store.lately), recent = pool().filter(x => late.has(keyOf(x))); let strict = true; const used = new Set(), out = [], add = q => { if (out.length < n && !used.has(q.a) && !used.has(q.q) && (q.typed || q.opts.length === 4) && !(strict && (out.some(x => sameScene(x, q)) || recent.some(x => sameScene(x, q))))) { used.add(q.a).add(q.q); out.push(q); } }, some = (list, k) => { const to = Math.min(n, out.length + k); for (const q of list) { if (out.length >= to) break; add(q); } };
  if (left) { const l = fresh(mine.filter(x => x.level === lv)).map(x => lv === 5 || x.wrong.length !== 3 || (all && openEnded(x)) ? open({ ...x, k: keyOf(x) }) : all ? factQ(x) : show(x)); some(l, n); strict = false; some(l, n); return out; } // only the ones still to get right, at this level

  if (lv > 2) { // the one in ten
    const notes = fresh(gags.filter(g => g.at.length > 3).flatMap(g => g.at.filter(x => ok(x.ep.s) && x.note.length > 24 && !VAGUE.test(x.note) && !says(`${g.name} ${x.note}`, x.ep.title)).map(x => ({ g, x }))));
    const E = fresh(aired.filter(e => ok(e.s))), C = fresh(cuts.filter(c => ok(c.ep.s) && c.ref && c.text.length > 95 && !says(c.text, c.ep.title))), W = lv === 4 && !all ? E.filter(e => e.writer).slice(0, n).map(hardMakers.writer) : [];
    some(shuffle([...notes.slice(0, n).map(hardMakers.gag), ...C.slice(0, n).map(hardMakers.cut), ...W].map(q => all ? open({ ...q, also: [] }) : q).concat(fresh(mine.filter(x => x.level === lv && WHICH_EP.test(x.q))).slice(0, n).map(x => all ? open({ ...x, k: keyOf(x) }) : factQ(x)))), tenth);
  }
  some(at(lv).slice(0, n * 3).map(show), n);
  for (const l of [lv + 1, lv - 1]) if (l > 2 && l < 6) some(at(l).filter(x => (l < 5 && (!all || lv === 5)) || openEnded(x)).slice(0, n * 3).map(show), n); // a narrow season range borrows from the next level
  if (out.length < n) { strict = false; some(at(lv).slice(0, n * 3).map(show), n); }
  return shuffle(out);
};
// What a quiz needs before it can start: enough questions that fit the settings and have not been asked yet. That is almost always one file of the 12.
// When few are left, it goes on to the next files, and to all of them if it has to, so nothing is repeated early or left out.
const plenty = () => { if (done.quiz) return true; const heard = PLAY.heard(), lv = +store.level, l = suited().filter(x => (store.only ? x.level === lv : asLevel(x, lv)) && !heard(x) && (store.only === 'left' || !WHICH_EP.test(x.q)) && !store.asked[keyOf(x)]); return l.length >= store.len * 1.3 + 2; };
const getHand = async () => {
  if (done.quiz) return; await fgLate('trivia'); let lost = null;
  for (const f of fgLate.deal) { if (plenty()) return; try { await fgLate(f); addHand(+f.slice(5)); } catch (e) { lost = e; } }
  if (lost && !plenty()) throw lost; // one file that did not come is no trouble while the others have enough
};
const addHand = k => { if (!dealt[k]) { takeIn(k); PLAY.know(dealt[k]); } };
// ---- leaderboard, kept in this browser ----
store.board ??= Object.entries(store.best).map(([k, right]) => { const [level, len, range] = k.split('/'); return { name: '', right, of: +len, level, range }; });
const RANGE = r => r ? 'Seasons ' + r.replace('-', ' to ') : 'All seasons';
const ranked = level => store.board.filter(x => x.level === level).sort((a, b) => b.right / b.of - a.right / a.of || b.of - a.of).slice(0, 10);
const drawBoard = mark => {
  const on = store.boardLevel || store.level, top = ranked(on), span = fgScores.on ? store.boardSpan || 'week' : 'here';
  const spans = fgScores.on ? `<div class="tabs">${[['week', 'This week'], ['all', 'All time'], ['here', 'This device']].map(([v, t]) => `<button data-span="${v}" aria-pressed="${v === span}">${t}</button>`).join('')}</div>` : '';
  if (span !== 'here') setTimeout(() => { const el = document.querySelector('#trivia [data-shared]'); if (el) fgScores.list(el, el.dataset.shared, span === 'week'); });
  return `<section class="card board"><h3>Leaderboard</h3>${span === 'here' ? '<p>Scores from this browser. Pass the device around.</p>' : ''}<div class="tabs">${Object.entries(LEVELS).map(([v, t]) => `<button data-board="${v}" aria-pressed="${v === on}">${t}</button>`).join('')}</div>${spans}${span !== 'here' ? `<div data-shared="trivia-${on}"></div>` : top.length ? `<ol>${top.map(x => `<li${x === mark ? ' class="now"' : ''}><b>${esc(x.name || 'No name')}</b><span>${x.right} of ${x.of}</span><small>${RANGE(x.range)}${x.how === 'type' ? ', all typed' : ''}${x.day ? ', ' + esc(x.day) : ''}</small></li>`).join('')}</ol>` : '<p><b>Nobody yet.</b> Finish a quiz at this level to take the top spot.</p>'}</section>`;
};
const SITE = 'https://familyguystudyguide.com/';
const brag = z => `I got ${z.right} out of ${z.qs.length} on ${LEVELS[z.key.split('/')[0]]} level Family Guy trivia. Beat that.`;
const shareRow = (z, text = brag(z), url = SITE + '#trivia', head = 'Share your score') => { const t = encodeURIComponent(text), u = encodeURIComponent(url); return `<div class="share"><h3>${head}</h3><div class="row">${navigator.share ? '<button class="btn go" id="share">Share</button>' : ''}<button class="btn" id="copy">Copy</button><a class="btn" target="_blank" rel="noopener" href="https://x.com/intent/post?text=${t}&url=${u}">X</a><a class="btn" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${u}">Facebook</a><a class="btn" target="_blank" rel="noopener" href="https://www.reddit.com/submit?title=${t}&url=${u}">Reddit</a><button class="btn" data-share="this" data-url="${esc(url)}" data-text="${esc(text)}" data-head="${esc(text)}">Instagram</button></div><p id="shared" role="status"></p></div>`; };
const setKey = (len = store.len) => [store.level, len, store.range, ...(store.answers === 'type' && store.level !== '5' ? ['type'] : []), ...(store.only ? ['left'] : [])].join('/');
// A quiz with fewer questions than asked for is scored, and kept, by the number it really has.
let allDone = false; // nothing is left to ask at these settings
// ---- dares: a link with the same questions for a friend (dare.js, which is here on every #trivia page) ----
let facing = null, dareKit; // the dare somebody opened and has not started yet
const dares = () => dareKit ||= startDares({ esc, plural, store, save, LEVELS, RANGES, RANGE, remember, files: fgLate.deal.length, all: () => !!done.quiz, site: SITE, nick: () => fgScores.nick() || store.nick || '', draw: () => { facing = null; drawTrivia(); }, inRange: (x, range) => { const [lo, hi] = RANGES[range]; return !range || x.seasons.some(s => s >= lo && s <= hi); },
  deck: () => { const titles = eps.map(e => e.title), wrote = aired.filter(e => e.writer); return { facts, hand, factQ, typed, openEnded, keyOf, made: [[refs, asks.target, refs.map(r => r.target)], [cast, asks.cast, cast.map(x => x.roles[0])], [gags.flatMap(g => g.at.map(x => ({ g, x }))), asks.gag, titles], [cuts, asks.cut, titles], [wrote, asks.writer, wrote.map(e => e.writer)]] }; } });
// A dare needs only the files its questions are in. When that is not enough (a question is gone, or a file did not come), it gets all of them.
const getThese = async list => { for (const f of await Promise.all(list.map(k => fgLate('quiz-' + k).then(() => k)))) addHand(f); };
const getDare = async code => {
  if (done.quiz) return; await fgLate('trivia');
  try { await fgLate('dare-where'); const list = dares().files(code); if (list) { await getThese(list); if (!dares().open(code).short) return; } } catch { /* all of them, then */ }
  await need('trivia');
};
// the time a question took, at most five minutes, and which ones were right
const clockIn = (z, ok) => { if (z.at) z.secs = (z.secs || 0) + Math.min(300, Math.max(0, (Date.now() - z.at) / 1000)); if (ok) (z.good ||= []).push(z.i); };
const putAway = () => { const z = store.quiz; if (z && z.i >= z.qs.length && Date.now() - (z.over || z.at || 0) > 36e5) { store.quiz = null; save(); } }; // somebody who comes back an hour later wants a new quiz, not the old score
const start = () => { facing = null; const qs = remember(build()); allDone = !qs.length; store.quiz = allDone ? null : { qs, i: 0, pick: null, right: 0, miss: [], secs: 0, at: Date.now(), key: setKey(qs.length) }; save(); drawTrivia(); if (allDone) $('all-done').focus({ preventScroll: true }); else { if (phone()) $('trivia').scrollIntoView(); atQuestion(); } };
// a new question puts the keyboard and screen readers at its answers, and the end of a quiz puts them at the score
const atQuestion = () => { const h = $('trivia').querySelector('h2'), to = $('next') || $('t-guess') || $('dare-end') || $('trivia').querySelector('.ans button') || h; if (to === h && h) h.tabIndex = -1; to?.focus({ preventScroll: true }); };
// ---- a quiz on one episode, made from its cutaways and references ----
const says = (text, name) => { const t = ' ' + norm(text).replace(/[^a-z0-9]+/g, ' '); return norm(name).replace(/['’]s\b/g, '').split(/[^a-z0-9]+/).some(w => w.length > 2 && !['the', 'and', 'for', 'with', 'from', 'who', 'you', 'that', 'his', 'her'].includes(w) && t.includes(' ' + (w.length > 4 ? w.replace(/s$/, '') : w))); };
const epQuiz = ep => {
  const away = shuffle(cuts.filter(c => c.ep !== ep)), first = c => (c.ref || '').split(';')[0].trim(), one = c => c.ref && !says(c.title + ' ' + c.text, first(c)), mine = [...ep.cuts.flatMap(c => (c.ref || '').split(';')), ...ep.refs.map(r => r.target)].map(x => x.trim()).filter(Boolean);
  const pool = shuffle(uniq(cuts.filter(c => c.ref && !c.ref.includes(';')).map(c => c.ref))).filter(r => !/holocaust|auschwitz|hitler|9\/11|slavery/i.test(r) && !mine.some(m => related(r, m))), extra = c => `It is the cutaway "${c.title}."`, crew = ['Peter Griffin', 'Lois Griffin', 'Stewie Griffin', 'Brian Griffin', 'Chris Griffin', 'Meg Griffin', 'Glenn Quagmire', 'Joe Swanson'];
  const made = shuffle(ep.cuts).flatMap(c => {
    if (one(c)) return { q: `${c.text} What is this cutaway spoofing?`, a: first(c), opts: shuffle([first(c), ...pool.splice(0, 3)]), extra: extra(c) };
    if (c.by.length === 1 && crew.includes(c.by[0]) && !norm(c.text + c.title).includes(norm(c.by[0].split(' ')[0])) && !norm(c.text + c.title).includes(norm(c.by[0].split(' ')[1]))) return { q: `Who sets up this cutaway? ${c.text}`, a: c.by[0], opts: shuffle([c.by[0], ...shuffle(crew.filter(n => n !== c.by[0] && !c.text.includes(n.split(' ')[0]))).slice(0, 3)]), extra: extra(c) };
    const o = away.splice(0, 3); return { q: `Which of these is a cutaway in "${ep.title}"?`, a: c.text, opts: shuffle([c.text, ...o.map(x => x.text)]), extra: extra(c), which: 1 };
  });
  const asked = shuffle(ep.refs.filter(r => !says(`${r.clue} ${ep.title}`, r.target) && !ep.cuts.some(c => related(c.ref || '', r.target)))).map(r => makers.target(r));
  return shuffle([...asked, ...made.filter(x => !x.which), ...made.filter(x => x.which)].filter((x, i, l) => new Set(x.opts).size === 4 && l.findIndex(y => y.a === x.a) === i).slice(0, 10));
};
const canQuiz = ep => ep.cuts.length + ep.refs.length > 4;
const makeEpQuiz = code => { store.quiz = { ep: code, qs: epQuiz(byCode(code)), i: 0, pick: null, right: 0, miss: [], key: 'ep/' + code }; save(); };
// Somebody halfway through one quiz who asks for another is told first, and can go on with the old one. With nothing answered there is nothing to lose.
let asking = null; // the quiz they asked for: { head, go }
const midway = () => { const z = store.quiz; return !!z && z.i < z.qs.length && (z.i > 0 || z.pick !== null); };
const askFirst = (head, go, ep) => { asking = { head, go, same: !!ep && store.quiz.ep === ep }; };
const askBox = () => { const z = store.quiz; return `<h2>${asking.head}</h2><div class="card"><p>You are in the middle of ${asking.same ? 'this one already' : 'another quiz'}, on question ${z.i + 1} of ${z.qs.length}. ${asking.same ? 'Starting over' : 'Starting this one'} ends it.</p><div class="row"><button class="btn go" id="ask-go">${asking.same ? 'Start over' : 'Start'}</button><button class="btn" id="ask-back">${asking.same ? 'Go on with it' : 'Go on with the old one'}</button></div></div>`; };
const askEp = code => askFirst(`A quiz on "${esc(byCode(code).title)}"`, () => { makeEpQuiz(code); drawTrivia(); atQuestion(); }, code);
const toTrivia = () => { if (location.hash === '#trivia') { drawTrivia(); scrollTo(0, 0); atQuestion(); } else location.hash = 'trivia'; };
const startEp = async code => { await getNotes('ep/' + code).catch(() => {}); if (!canQuiz(byCode(code))) return; if (midway()) { askEp(code); toTrivia(); return; } makeEpQuiz(code); if (location.hash === '#trivia') drawTrivia(); else location.hash = 'trivia'; };
// The shared board takes full rounds only, and leaves out answers the player waved through as right.
const canPost = z => fgScores.on && !z.posted && [10, 20, 40].includes(z.qs.length) && z.right - (z.waved || 0) > 0;
const nameIt = nick => { store.nick = nick; const x = store.board.find(x => x.id === store.quiz?.id); if (x) x.name = nick; save(); };
const leftAt = (lv, range) => { const [lo, hi] = RANGES[range]; return pool().filter(x => x.level === lv && !PLAY.got(x) && (!range || x.seasons.some(s => s >= lo && s <= hi))).length; };
const doneBox = () => {
  const lv = +store.level, next = [lv, ...[2, 3, 4, 5].filter(l => l !== lv).sort((a, b) => (a < lv) - (b < lv) || a - b)].map(l => [l, l === lv && store.range ? leftAt(l, '') : l === lv ? 0 : leftAt(l, store.range)]).filter(x => x[1]);
  return `<div class="card"><h3 id="all-done" tabindex="-1" style="margin:0">You got them all</h3><p>You have answered every ${LEVELS[lv]} question${store.range ? ` from ${RANGE(store.range).replace('S', 's')}` : ''} right, so nothing is left to ask.</p><div class="row">${next.slice(0, 2).map(([l, n], i) => `<button class="btn${i ? '' : ' go'}" data-go="${l}" data-in="${l === lv ? '' : store.range}">${l === lv ? 'All seasons' : LEVELS[l]}: ${n.toLocaleString('en-US')} left</button>`).join('')}<button class="btn${next.length ? '' : ' go'}" data-go="any">Play them again</button></div></div>`;
};
// the end of a quiz: how it went in a line, and what to do next
const paidFor = z => z.right - (z.waved || 0), endStamp = z => { const p = z.right / z.qs.length; return p === 1 ? 'Perfect!' : z.beat && p >= .5 ? 'New best!' : p >= .8 ? 'Nice!' : ''; };
const endLine = z => { const p = z.right / z.qs.length; return p === 1 ? 'Not one miss. Somebody check your sleeves for notes.' : p >= .8 ? 'You have clearly been sitting on that couch for years.' : p >= .5 ? 'More right than wrong. The Clam would pour you one for that.' : z.right ? 'A rough night, but everybody has one.' : 'Zero. That takes a kind of talent too.'; };
const nextStep = z => { const [level, , range] = z.key.split('/'), up = +level + 1; return z.right / z.qs.length >= .8 && LEVELS[up] ? `<button class="btn" data-go="${up}" data-in="${range}">Try ${LEVELS[up]}</button>` : PLAY.owed().length ? '<a class="btn" href="#play/redo">Make up what you missed</a>' : '<a class="btn" href="#play/daily">Take the Daily Quiz</a>'; };
const missedList = z => z.miss.length ? `<div class="card"><h3 style="margin:0">Worth another look</h3><ul class="miss">${z.miss.map(m => { const e = !z.ep && cardEp(z.qs.find(x => x.q === m.q) || m); return `<li>${esc(m.q)}<br><b>${esc(m.a)}</b>${e ? `<br><a href="${epHref(e)}">${e.code}, ${esc(e.title)}</a>` : ''}</li>`; }).join('')}</ul></div>` : '';
// the settings show before the questions are here, and Start waits for them
const begin = async () => { const b = $('start'); if (!done.quiz) { b.textContent = 'Getting the questions...'; b.disabled = true; try { await getHand(); } catch { if (b.isConnected) b.parentElement.innerHTML = SORRY; return; } if (!$('start') || view !== 'trivia') return; } start(); };
const tallyHere = () => done.quiz ? PLAY.tallyBox() : '<div id="tally-in"></div>'; // how many you have right out of all of them, so it waits for all of them
// a dare opens before its questions are here, so Start waits for them, and so does the button that makes one, for the little it has to look up
const dareFrom = async b => {
  const go = b.id === 'dare-go' && facing.code;
  if (!done.quiz) { b.textContent = 'One moment...'; b.disabled = true; try { await (go ? getDare(go) : fgLate('trivia').then(() => fgLate('dare-where')).then(() => getThese(dares().filesFor(store.quiz))).catch(() => need('trivia'))); } catch { if (b.isConnected) b.parentElement.innerHTML = SORRY; return; } if (!b.isConnected) return; }
  if (go) facing = dares().open(go); dares().press(b.id, facing);
};
// its questions came while somebody was reading what it says: that changes only if one turned out to be gone, or was in a dare before
const dareIn = code => { if (view !== 'trivia' || facing?.code !== code || !facing.short) return; facing = dares().open(code); const b = $('dare-go'), el = document.createElement('div'); if (!b || b.disabled) return; el.innerHTML = dares().intro(facing); if (el.innerHTML === $('trivia').innerHTML) return; const on = document.activeElement === b; drawTrivia(); if (on) $('dare-go').focus({ preventScroll: true }); };
const drawTrivia = () => { if (facing || store.quiz) drawQuiz(); else drawSetup(); }; // askBox stands in front of a quiz that is half done
const drawSetup = () => {
  const el = $('trivia');
  const best = store.best[setKey()], all = allDone && store.only === 'left' ? doneBox() : '';
  el.innerHTML = `<h2>Trivia</h2>${all}<div class="opts">
  <label>Difficulty<select id="t-level">${Object.entries(LEVELS).map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>
  <label>Questions<select id="t-len"><option>10</option><option>20</option><option>40</option></select></label>
  ${store.level === '5' ? '' : `<label>Answers<select id="t-ans">${Object.entries(ANSWERS).map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>`}
  <label>Seasons<select id="t-range"><option value="">All seasons and show facts</option><option value="1-5">Seasons 1 to 5</option><option value="6-10">Seasons 6 to 10</option><option value="11-24">Season 11 and later</option></select></label>
  <label>Ask me<select id="t-only"><option value="">Any question</option><option value="left">Only ones I have not gotten right</option></select></label></div>
  <div class="row"><button class="btn go" id="start">Start quiz</button></div>
  ${ABOUT[store.level] ? `<p>${ABOUT[store.level]}</p>` : ''}${store.level === '5' || store.answers === 'pick' ? '' : `<p>${store.answers === 'type' ? store.only === 'left' ? 'You type the answers, and small spelling mistakes are fine. A few with long answers still come with choices, so you can get every question right.' : 'No choices to lean on: you type every answer, and each right one pays 2 points. Small spelling mistakes are fine.' : 'Some questions come with four choices, and some make you type the answer. A right answer pays 1 point, or 2 if you typed it. Stuck on a typed one? Ask for the choices.'}</p>`}
  <p>${best == null ? 'No score yet at these settings.' : `Your best at these settings: ${best} out of ${store.len}.`}</p>${tallyHere()}${drawBoard()}`;
  $('t-level').value = store.level; $('t-len').value = store.len; $('t-range').value = store.range; $('t-only').value = store.only || ''; if ($('t-ans')) $('t-ans').value = store.answers;
};
const drawQuiz = () => {
  const z = store.quiz, el = $('trivia');
  if (facing) { el.innerHTML = dares().intro(facing); return; }
  if (asking) { el.innerHTML = askBox(); return; }
  if (z.i >= z.qs.length && z.ep) {
    const ep = byCode(z.ep);
    el.innerHTML = endBox({ head: `You got ${z.right} out of ${z.qs.length} on "${esc(ep.title)}"`, stamp: endStamp(z), pay: paidFor(z), say: z.miss.length ? endLine(z) : 'You know this one cold.', row: `<button class="btn go" data-epquiz="${z.ep}">Play again</button><a class="btn" href="${epHref(ep)}">Back to the episode</a><button class="lk" id="setup">Main trivia</button>` }) + missedList(z); return;
  }
  if (z.i >= z.qs.length && z.dare) { el.innerHTML = dares().ending(z); return; }
  if (z.i >= z.qs.length) {
    el.innerHTML = `${endBox({ head: `You got ${z.right} out of ${z.qs.length}`, stamp: endStamp(z), pay: paidFor(z), say: `${endLine(z)} ${z.record ? 'That is your best score at these settings.' : `Your best at these settings is ${store.best[z.key]}.`}`, row: `<button class="btn go" id="start">Play again</button>${nextStep(z)}<button class="lk" id="setup">Change settings</button>` })}${canPost(z) ? '<div id="post"></div>' : z.posted ? '<p role="status"><b>You are on the board.</b></p>' : ''}${missedList(z)}${dares().offer(z)}${shareRow(z)}<form class="type" id="sign"${canPost(z) || z.posted ? ' hidden' : ''}><label for="nick">Name for the leaderboard</label><div class="field"><input id="nick" type="text" maxlength="20" autocomplete="off" value="${esc(store.nick || '')}"><button class="btn go">Save</button></div></form>${drawBoard(store.board.find(x => x.id === z.id))}${tallyHere()}`;
    if (canPost(z)) { const [level, , seasons] = z.key.split('/'); fgScores.sign($('post'), { board: 'trivia-' + level, score: z.right - (z.waved || 0), total: z.qs.length, seasons }, { name: store.nick, onName: nameIt, onDone: () => { z.posted = true; store.boardSpan = 'week'; save(); if (store.quiz === z && view === 'trivia') { drawTrivia(); atQuestion(); } } }); }
    return;
  }
  const q = z.qs[z.i], done = z.pick !== null;
  el.innerHTML = `<div class="row" style="justify-content:space-between"><b>${z.ep ? esc(byCode(z.ep).title) + ': question' : 'Question'} ${z.i + 1} of ${z.qs.length}</b><b>${z.right} right${z.dare ? `, ${+z.dare.right} to beat` : ''}</b></div><div class="bar"><i style="width:${(z.i + done) / z.qs.length * 100}%"></i></div>
  <div class="card">${q.img ? `<img src="${q.img}" alt="${esc(q.alt)}">` : ''}<p class="q" id="t-q">${esc(q.q)}</p>${q.typed ? (done ? `<p class="typed ${z.pick.ok ? 'yes' : 'no'}">${z.pick.text ? `You typed: ${esc(z.pick.text)}` : 'You skipped this one.'}</p>${z.pick.ok ? '' : `<p class="a">${esc(q.a)}</p>`}` : `<form id="type" class="type"><label for="t-guess">Your answer</label><input id="t-guess" type="text" aria-describedby="t-q" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="row"><button class="btn go">Check answer</button><button class="btn" type="button" id="skip">I don't know</button>${q.swap && q.wrong.length === 3 ? '<button class="btn" type="button" id="choices">Show me four choices</button>' : ''}</div></form>`) : `<div class="ans" role="group" aria-labelledby="t-q">${q.opts.map((o, i) => `<button data-i="${i}" ${done ? 'disabled' : ''} class="${done ? (o === q.a ? 'yes' : i === z.pick ? 'no' : '') : ''}">${esc(o)}${done && o === q.a ? ' (correct)' : done && i === z.pick ? ' (your answer)' : ''}</button>`).join('')}</div>`}${done ? `<div data-told><p><b>${isRight(q, z.pick) ? 'Right.' : 'Not quite.'}</b> ${!isRight(q, z.pick) || q.typed ? `The answer: ${esc(q.a.replace(/[.]$/, ''))}. ` : ''}${esc(q.extra || (is => is && is[0].toUpperCase() + is.slice(1))(whatIs(q.a, q.a)))}</p>${isRight(q, z.pick) ? '' : (n => n && `<p class="whynot">${n}</p>`)(pickNote(q, q.typed ? z.pick.text : q.opts[z.pick]))}</div>` : ''}</div>
  <div class="row">${done ? `<button class="btn go" id="next">${z.i + 1 < z.qs.length ? 'Next question' : 'See results'}</button>${q.typed && !z.pick.ok && z.pick.text ? '<button class="btn" id="countit">I was close enough (no points)</button>' : ''}` : ''}<button class="lk" id="setup">Quit quiz</button></div>`;
};
const answer = i => { const z = store.quiz, q = z.qs[z.i]; if (z.pick !== null || !q.opts?.[i]) return; z.pick = i; clockIn(z, q.opts[i] === q.a); PLAY.mark(q.q, q.opts[i] === q.a); if (q.opts[i] === q.a) z.right++; else z.miss.push({ q: q.q, a: q.a }); save(); drawTrivia(); $('next').focus({ preventScroll: true }); };
const guess = text => { const z = store.quiz, q = z.qs[z.i]; if (z.pick !== null) return; z.pick = { text, ok: matches(q, text) }; clockIn(z, z.pick.ok); PLAY.mark(q.q, z.pick.ok); if (z.pick.ok) { z.right++; z.wrote = (z.wrote || 0) + 1; } else z.miss.push({ q: q.q, a: q.a }); save(); drawTrivia(); $('next').focus({ preventScroll: true }); };
const countIt = () => { const z = store.quiz; z.pick.ok = true; z.right++; z.waved = (z.waved || 0) + 1; z.miss.pop(); save(); drawTrivia(); $('next').focus({ preventScroll: true }); };
const advance = () => { const z = store.quiz; z.i++; z.pick = null; if (z.at) z.at = Date.now(); if (z.i >= z.qs.length) { z.over = Date.now(); const n = z.dare ? dares().pay(z) : paidFor(z) + (z.wrote || 0); const good = z.dare ? dares().won(z) : paidFor(z) >= z.qs.length * .8; setTimeout(() => { PLAY.win(n, 'for that quiz'); if (good) PLAY.party(); }); } if (z.i >= z.qs.length && !z.ep && !z.dare) { const b = store.best[z.key]; const mine = paidFor(z); z.record = b == null || mine > b; z.beat = b != null && mine > b; if (z.record) store.best[z.key] = mine; const [level, , range, how] = z.key.split('/'); z.id = Date.now(); store.boardLevel = level; store.board.push({ id: z.id, name: store.nick || '', right: paidFor(z), of: z.qs.length, level, range, how, day: new Date().toLocaleDateString('en-US') }); store.board = ['1', ...Object.keys(LEVELS)].flatMap(l => ranked(l)); } save(); drawTrivia(); $(phone() ? 'trivia' : 'v-trivia').scrollIntoView(); atQuestion(); };
$('trivia').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.span) { store.boardSpan = b.dataset.span; save(); drawTrivia(); document.querySelector(`[data-span="${b.dataset.span}"]`)?.focus({ preventScroll: true }); } else if (b.dataset.board) { store.boardLevel = b.dataset.board; save(); drawTrivia(); document.querySelector(`[data-board="${b.dataset.board}"]`)?.focus({ preventScroll: true }); } else if (b.id === 'share') navigator.share({ text: brag(store.quiz), url: SITE + '#trivia' }).catch(() => {}); else if (b.id === 'copy') navigator.clipboard.writeText(brag(store.quiz) + ' ' + SITE + '#trivia').then(() => { $('shared').textContent = 'Copied. Paste it anywhere.'; }, () => { $('shared').textContent = brag(store.quiz) + ' ' + SITE + '#trivia'; }); else if (/^dare\b/.test(b.id)) { if (b.type !== 'submit' || !b.form) dareFrom(b); } else if (b.id === 'ask-go') { const { go } = asking; asking = null; go(b); } else if (b.id === 'ask-back') { asking = null; drawTrivia(); atQuestion(); } else if (b.dataset.i) answer(+b.dataset.i); else if (b.dataset.go) { if (b.dataset.go === 'any') store.only = ''; else { store.level = b.dataset.go; store.range = b.dataset.in; } begin(); } else if (b.id === 'start') begin(); else if (b.id === 'next') advance(); else if (b.id === 'skip') guess(''); else if (b.id === 'choices') { const z = store.quiz, q = z.qs[z.i]; q.typed = false; q.opts = shuffle([q.a, ...q.wrong]); save(); drawTrivia(); document.querySelector('#trivia .ans button')?.focus({ preventScroll: true }); } else if (b.id === 'countit') countIt(); else if (b.id === 'setup') { store.quiz = null; save(); drawTrivia(); }
});
$('trivia').addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'dare-form') { dares().send(); return; } if (e.target.id === 'sign') { nameIt($('nick').value.trim().slice(0, 20)); drawTrivia(); atQuestion(); return; } const t = $('t-guess').value.trim(); if (t) guess(t); else $('t-guess').focus(); });
$('trivia').addEventListener('change', e => { const k = { 't-level': 'level', 't-len': 'len', 't-range': 'range', 't-ans': 'answers', 't-only': 'only' }[e.target.id]; if (k) { store[k] = e.target.value; allDone = false; save(); drawTrivia(); $(e.target.id).focus(); } });

// ---- cutaways, lore, and characters ----
const plural = (n, w) => `${n.toLocaleString('en-US')} ${w}${n === 1 ? '' : 's'}`;
const code = ep => ep.code;
const cutSlug = t => norm(t).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const cutHref = c => `#cut/${c.ep.s}x${c.ep.n}/${cutSlug(c.title)}`;
const epHref = ep => `#ep/${ep.s}x${ep.n}`;
const byCode = c => epAt.get(c.trim().replace('x', '|'));
eps.forEach(e => { e.cuts = []; e.lore = []; e.refs = []; });
SUMMARIES_RAW.trim().split('\n').forEach((l, i) => { [eps[i].about, eps[i].words] = l.split('|'); });
const cuts = CUTAWAYS_RAW.trim().split('\n').map(l => {
  const [s, e, title, by, text, ref, words] = l.split('|'), ep = epAt.get(s + '|' + e);
  const c = { ep, title, by: by ? by.split(', ') : [], text, ref, words }; ep.cuts.push(c); return c;
});
const lore = LORE_RAW.trim().split('\n').map(l => { const [cat, title, text, codes] = l.split('|'), x = { cat, title, text, eps: codes ? codes.split(',').map(byCode) : [] }; x.eps.forEach(e => e.lore.push(x)); return x; });
// the full episode notes: more references (R) and lore (L). Their text may name the target, so they stay out of the quizzes and flashcards.
const allRefs = [...refs]; refs.forEach(r => r.ep.refs.push(r));
// An episode page gets only its own season's notes (data/pieces), and the pages that list everything get the whole file. A note that came with its season is not added twice.
const noted = new Map(), ownLore = lore.length, addNote = l => {
  if (!noted.has(l)) {
    const [s, e, kind, type, name, text] = l.split('|'), ep = epAt.get(s + '|' + e), x = kind === 'R' ? { s: +s, ep, type, how: 'scene', target: name, clue: text, more: true } : { cat: type, title: name, text, eps: [ep], more: true };
    noted.set(l, x); (kind === 'R' ? ep.refs : ep.lore).push(x);
  }
  const x = noted.get(l); (x.how ? allRefs : lore).push(x);
};
const noteLines = raw => raw.trim().split('\n').map(l => l.trim()).filter(Boolean);
const addNotes = () => {
  const nth = new Map(eps.map((e, i) => [e, i])); lore.length = ownLore; allRefs.length = refs.length; // start over from our own, so the order never depends on which season came first
  noteLines(NOTES_RAW).forEach(addNote); allRefs.sort((a, b) => nth.get(a.ep) - nth.get(b.ep));
};
const noteSeason = page => { const s = /^ep\/(\d+)x/.exec(page)?.[1]; return s && !done.notes && !done['notes-' + s] ? s : ''; }; // the season whose notes this page still waits for
const getNotes = async page => { const s = noteSeason(page); if (!s) return; await fgLate('notes-' + s); if (!noteSeason(page)) return; noteLines(window.NOTES_IN?.[s] || '').forEach(addNote); done['notes-' + s] = true; };
const people = [];
for (const l of CHARACTERS_RAW.trim().split('\n')) {
  if (l[0] === '#') { const [slug, name, full, role, voice, first] = l.slice(2).split('|'); people.push({ slug, name, full, role, voice, first: first && byCode(first), facts: [] }); }
  else if (l[0] === '>') people.at(-1).about = l.slice(2);
  else { const [text, codes] = l.slice(2).split('|'); people.at(-1).facts.push({ text, eps: codes ? codes.split(',').map(byCode) : [] }); }
}
const person = new Map(people.map(p => [p.slug, p]));
const byName = new Map(people.map(p => [p.name, p]));
const whoLink = n => byName.has(n) ? `<a href="#who/${byName.get(n).slug}">${esc(n)}</a>` : esc(n);
const epLinks = l => l.map(e => `<a href="${epHref(e)}">${esc(e.title)}</a>`).join(', ');
const num = n => n.toLocaleString('en-US');

// ---- still pictures from the show's own GIPHY account ----
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const still = ([, id, alt], size = '480w_s.jpg') => `<img src="https://media.giphy.com/media/${id}/${size}" alt="${esc(alt)}" loading="lazy">`;
const small = (c, name = '') => still([0, c[1], name], '200_s.gif');
const FACE = { 'eddie-the-ostrich': ['Eddie the Ostrich','l0HluN8PywCl6Hckg',52,23,2.1], 'muddy-drawers': ['Muddy Drawers', 'z1JfG2FfyOaJmt7xBy', 47, 4, 1.7], 'pawtucket-pat': ['Pawtucket Pat', 'VIFZ0BlqIFTj6A6ZXz', 0, 0, 1.6], bruce: ['Bruce', 0, 62], peter: ['Peter', 'bde85oEbffF2pv6b6g', 50], lois: ['Lois', 'lMcs0xFI3WczVses6I', 72], chris: ['Chris', 0, 45], meg: ['Meg', 'Y1JUwqDqyyHY6pDjtE', 50], stewie: ['Stewie', 'l0HlSFMhjVbgyA32U', 50], brian: ['Brian', '3o6Zt7Yq2gzB0detqw', 30, 14, 1.5], quagmire: ['Quagmire', 0, 35], cleveland: ['Cleveland', 0, 28], joe: ['Joe', 'J5S3cgHv6Vgwi6Zpo3', 45], 'tom-tucker': ['Tom Tucker', 0, 18], hartman: ['Hartman', 0, 88], 'evil-monkey': ['Evil Monkey', 0, 50], 'ollie-williams': ['Ollie', 0, 50], 'jerome': ['Jerome', 0, 50], 'connie-damico': ['Connie', 0, 75], 'principal-shepherd': ['Shepherd', 0, 15], 'god': ['God', 3, 50], 'elle-hitler': ['Elle Hitler', 0, 55], 'boston-stewie': ['Boston Stewie', 0, 55], 'seymour-crook': ['Seymour', 'd7Bn4wKpHnzWJZwKgg', 16, 25, 1.9], 'natalia-nanny': ['Natalia', '3o7aD1zHHJXferUFkk', 50, 16, 1.7], 'peter-hologram': ["Peter's Hologram", 'm3uoCMogqNgc1Eqknu', 48, 21, 1.7], 'baby-squirrel': ['Baby Squirrel', 'KH8a5ZvncISVKcbq0B', 95, 76, 3.8], 'santa-claus': ['Santa', 'iFynBNhtWSUHXWEPfa', 50, 32, 1.6], 'jamie-handyman': ['Jamie', 'SkedTVO61qh1HkSBdO', 51, 28, 2.4], 'allen-stepfather': ['Allen', 'jskCxDqrfbUtJaiWZ4', 18, 18, 2.3], 'scottish-brute': ['Scottish Brute', 'i3QDFVOvbxkKxmqxoH', 77, 2, 2.2] };
const shots = slug => CLIPS.filter(c => c[0] === slug);
// pictures of smaller characters from TVmaze: [image number, shape, across %, down %, zoom], or a frame of an official video: ['video id/frame', 'yt', ...], or a still from Tenor: ['id/name', 'tn', ...], or a picture on another site, with the page it is on for credit: [address, 'web', across, down, zoom, page]
const PIC = { 'rj': ['/photos/who/rj.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:RJ.jpg'], 'doug-the-jock': ['/photos/who/doug-the-jock.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Doug4.png'], 'weenie-and-the-butt': ['/photos/who/weenie-and-the-butt.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Wennie_Butt.jpg'], 'nancy-postal-lady': ['/photos/who/nancy-postal-lady.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Nancy_Postal_Lady.jpg'], 'dave-and-dotty-campbell': ['/photos/who/dave-and-dotty-campbell.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Dave_c.PNG'], 'the-storyteller': ['/photos/who/the-storyteller.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Storyteller.jpg'], 'evelyn-brown': ['/photos/who/evelyn-brown.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Cleveland%27s_Parents.png'], 'naafp': ['/photos/who/naafp.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:NAFFP.png'], 'sheriff-nichols': ['/photos/who/sheriff-nichols.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:9acx05_083_0274.jpg'], 'barbara-classmate': ['/photos/who/barbara-classmate.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Barbara.jpg'], 'jennifaire': ['/photos/who/jennifaire.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Jennifaire.png'], 'pengrove-pig': ['/photos/who/pengrove-pig.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Pengrove_1.jpg'], 'mass-media-murderer': ['/photos/who/mass-media-murderer.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Mass_Media_Murderer.JPG'], 'craig-hoffman': ['/photos/who/craig-hoffman.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Vlcsnap-156338.png'], 'ezekiel-amish': ['/photos/who/ezekiel-amish.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:8acx22_361a_0033.jpg'], 'jimmy-woodchuck': ['/photos/who/jimmy-woodchuck.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Woodchuck.png'], 'edgar-the-bull': ['/photos/who/edgar-the-bull.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:EdgarBull.png'], 'bingo-the-dingo': ['/photos/who/bingo-the-dingo.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Bingodingo.png'], 'coach-doyle': ['/photos/who/coach-doyle.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Dacx10_057_04-0033_hires2.jpg'], 'magic-clam': ['/photos/who/magic-clam.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Magic_Clam.jpg'], 'allison-janney-giraffe': ['/photos/who/allison-janney-giraffe.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Allison_Janney.jpg'], 'helen-disingenuous': ['/photos/who/helen-disingenuous.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Helen_disingenuous.png'], 'mayor-wests-mother': ['/photos/who/mayor-wests-mother.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Adamwestmom.png'], 'mebr': ['/photos/who/mebr.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:macx01_052_01-0049.jpg'], 'super-devil': ['/photos/who/super-devil.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Best_Friends.jpg'], 'mrs-parkers': ['/photos/who/mrs-parkers.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Dacx14_052_03_0121_hires2.jpg'], 'bat-damon': ['/photos/who/bat-damon.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Eacx03_029_02_0052_hires2.jpg'], 'dj-butcher': ['/photos/who/dj-butcher.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:DJButcher.png'], 'mike-drunkbeater': ['/photos/who/mike-drunkbeater.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Drunkbeater.png'], 'marlin-johnson': ['/photos/who/marlin-johnson.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:MarlinJohnson.png'], 'tim-28': ['/photos/who/tim-28.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:TimFast.png'], 'von-jiner': ['/photos/who/von-jiner.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:VonJiner.png'], 'cobain-playmate': ['/photos/who/cobain-playmate.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Cobain.png'], 'loiss-old-classmates': ['/photos/who/loiss-old-classmates.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Madison_Lexington_Broadway.png'], 'joanne-fuller': ['/photos/who/joanne-fuller.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:JoAnneFuller.png'], 'bernie-the-hamster': ['/photos/who/bernie-the-hamster.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Bernie.jpg'], 'the-dean-of-jokes': ['/photos/who/the-dean-of-jokes.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:The_Dean.jpg'], 'blake-walker': ['/photos/who/blake-walker.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Blake_Walker.png'], 'dean-distantfaraway': ['/photos/who/dean-distantfaraway.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Dean_Distantfaraway.png'], 'gayle-pta': ['/photos/who/gayle-pta.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Gayle.png'], 'noel-counselor': ['/photos/who/noel-counselor.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Noel.png'], 'marvin-astley': ['/photos/who/marvin-astley.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Earth_Angel.png'], 'greg-mitchell': ['/photos/who/greg-mitchell.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:GregMitchell.png'], 'viscount-and-duke': ['/photos/who/viscount-and-duke.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:DukeVicount.png'], 'taylor-castaway': ['/photos/who/taylor-castaway.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:TaylorIsland.png'], 'gail-devaraux': ['/photos/who/gail-devaraux.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Gail_Devaraux.png'], 'jenny-cats': ['/photos/who/jenny-cats.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Aljenny.png'], 'abby-quagmire-niece': ['/photos/who/abby-quagmire-niece.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Abby.png'], 'clark-new-guy': ['/photos/who/clark-new-guy.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Clark_Jersey.png'], 'tim-and-the-stump': ['/photos/who/tim-and-the-stump.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:StumpTim.png'], 'mittens-quagmire': ['/photos/who/mittens-quagmire.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Mittens1.png'], 'barnaby-bananas': ['/photos/who/barnaby-bananas.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:FG161010.jpg'], 'sensei-dan': ['/photos/who/sensei-dan.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:SenseiDan.png'], 'marla-tsa': ['/photos/who/marla-tsa.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Cacx10_631h_03_0067_hires2.jpg'], 'justin-candy-thief': ['/photos/who/justin-candy-thief.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Justinhalloween.jpg'], 'janet-and-robert': ['/photos/who/janet-and-robert.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Janet_and_Robert.png'], 'coach-herrera': ['/photos/who/coach-herrera.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:CoachHerrera.png'], 'jesse-dog': ['/photos/who/jesse-dog.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:307_jesse.jpg'], 'johnson-toy-factory': ['/photos/who/johnson-toy-factory.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Johnson.jpg'], 'dumb-beaver': ['/photos/who/dumb-beaver.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Dumb_Beaver.jpg'], 'til-death': ['/photos/who/til-death.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Til_Death.png'], 'jeremy-wish-kid': ['/photos/who/jeremy-wish-kid.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Jeremy_Terminally_Ill_boy.jpg'], 'xerxes-falcon': ['/photos/who/xerxes-falcon.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Xerxes.png'], 'cocky-jogger': ['/photos/who/cocky-jogger.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Cocky_Jogger.png'], 'pawtucket-patriot': ['/photos/who/pawtucket-patriot.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Pawtucket_Patriot.jpg'], 'todd-goldstein': ['/photos/who/todd-goldstein.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:FGuy_HouseofPain_0001F.jpg'], 'helen-schlotz': ['/photos/who/helen-schlotz.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:HelenSchwatz.png'], 'jamie-karen-becca': ['/photos/who/jamie-karen-becca.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:JamieKarenBecca.png'], 'charlie-stag-party': ['/photos/who/charlie-stag-party.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Charlie_drunk.jpg'], 'keith-guitar': ['/photos/who/keith-guitar.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Keith.png'], 'parker-stanton': ['/photos/who/parker-stanton.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:ParkerStanton.png'], 'cinnamon-horse': ['/photos/who/cinnamon-horse.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Cinnamonhorse.png'], 'matt-and-kate': ['/photos/who/matt-and-kate.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Kacx15_618_04-0013.jpg'], 'albert-caretaker': ['/photos/who/albert-caretaker.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Albert.png'], 'johnny-wind-chimes': ['/photos/who/johnny-wind-chimes.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Johnnywindchimes.png'], 'captain-beckman': ['/photos/who/captain-beckman.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Captainbeckham.png'], 'harold-pig': ['/photos/who/harold-pig.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:HaroldPig.png'], 'captain-jim': ['/photos/who/captain-jim.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Pilotjim.png'], 'tony-mobster': ['/photos/who/tony-mobster.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:MobTony.png'], 'smarmy-tiestraightener': ['/photos/who/smarmy-tiestraightener.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:SmarmyJ.png'], 'rupert-the-giraffe': ['/photos/who/rupert-the-giraffe.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:RupertGiraffe.png'], 'dr-gravitas': ['/photos/who/dr-gravitas.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:DrGravitas.png'], 'doris-billingsly': ['/photos/who/doris-billingsly.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Doris_Billingsly.png'], 'bentley-brewery': ['/photos/who/bentley-brewery.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Bentley.png'], 'mr-trampledon': ['/photos/who/mr-trampledon.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Mr_Trampledon.png'], 'mr-fields': ['/photos/who/mr-fields.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Mr._Fields.png'], 'jack-and-sarah': ['/photos/who/jack-and-sarah.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Jack_Sarah.jpg'], 'fluffy-cat': ['/photos/who/fluffy-cat.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Fluffy.jpg'], 'jeremy-in-the-trunk': ['/photos/who/jeremy-in-the-trunk.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Jeremy.jpg'], 'house-of-brews-baristas': ['/photos/who/house-of-brews-baristas.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Kacx13_024_04-0038.jpg'], 'jumpy-kangaroo': ['/photos/who/jumpy-kangaroo.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:PaulHogan1.png'], 'quahog-thugs': ['/photos/who/quahog-thugs.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Eacx13_316_03_0027_hires2.jpg'], 'inspector-daniels': ['/photos/who/inspector-daniels.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Inspector_Daniels.png'], 'raj-crow': ['/photos/who/raj-crow.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Raj.png'], 'phil-who-crowed': ['/photos/who/phil-who-crowed.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:PhilRobert.png'], 'boise-and-jacksonville': ['/photos/who/boise-and-jacksonville.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Lacx11_660_03-0001.jpg'], 'broderick-brown': ['/photos/who/broderick-brown.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Broderick.PNG'], 'silas-pewterschmidt': ['/photos/who/silas-pewterschmidt.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Silas_Pewterschmit_1.jpg'], 'donny-sciberra': ['/photos/who/donny-sciberra.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Donnys.png'], 'ermagerd-and-the-tweeters': ['/photos/who/ermagerd-and-the-tweeters.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:ErmagerdandtheTweeters.png'], 'carson-producer': ['/photos/who/carson-producer.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Carson.png'], 'timmy-cordray': ['/photos/who/timmy-cordray.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Timmy_Cordray.jpg'], 'brenda-old-flame': ['/photos/who/brenda-old-flame.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Brenda.jpg'], 'the-stevensons': ['/photos/who/the-stevensons.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Stevensons.png'], 'denise-and-wendell': ['/photos/who/denise-and-wendell.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Denise1.png'], 'topsy-horse': ['/photos/who/topsy-horse.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Topsy.png'], 'the-turtlenecks': ['/photos/who/the-turtlenecks.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:TheTurtlenecks.png'], 'hope-and-ben-jennings': ['/photos/who/hope-and-ben-jennings.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:BenHope.png'], 'mr-harrison': ['/photos/who/mr-harrison.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Conner.jpg'], 'denise-protester': ['/photos/who/denise-protester.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Denise.jpg'], 'gerardo-groundskeeper': ['/photos/who/gerardo-groundskeeper.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Gerardo.jpg'], 'sandy-belford': ['/photos/who/sandy-belford.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Sandy_Belford.jpg'], 'wanda-keptmymaidenname': ['/photos/who/wanda-keptmymaidenname.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Wanda_Keptmymaidenname.png'], 'officer-reeses': ['/photos/who/officer-reeses.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Reeces1.png'], 'ethan-closet-monster': ['/photos/who/ethan-closet-monster.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Ethanmon.png'], 'meg-peterson': ['/photos/who/meg-peterson.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:MegPeterson.png'], 'ricardo': ['/photos/who/ricardo.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Ricardo.PNG'], 'randy-fulcher': ['/photos/who/randy-fulcher.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Randy_Fulcher.jpg'], 'sheila': ['/photos/who/sheila.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Shiela.png'], 'stacy-tucker': ['/photos/who/stacy-tucker.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Stacy_Tucker.jpg'], 'marguerite-pewterschmidt': ['/photos/who/marguerite-pewterschmidt.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Auntmarge.PNG'], 'gina': ['/photos/who/gina.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Lisagina.png'], 'fjurg-van-der-ploeg': ['/photos/who/fjurg-van-der-ploeg.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Fjurg.jpg'], 'mr-berler': ['/photos/who/mr-berler.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Mr_Burler.jpg'], 'lou-spinazola': ['/photos/who/lou-spinazola.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:LouSpinazola.png'], 'doug-the-pimple': ['/photos/who/doug-the-pimple.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Doug.jpg'], 'miss-emily': ['/photos/who/miss-emily.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Miss_Emily.png'], 'charles-yamamoto': ['/photos/who/charles-yamamoto.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Yammamoto.png'], 'sheldon-turtle': ['/photos/who/sheldon-turtle.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:FG1005_SC665.jpg'], 'shellie-barnes': ['/photos/who/shellie-barnes.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Shepherd_and_Shellie.png'], 'ladawn-babysitter': ['/photos/who/ladawn-babysitter.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Ledawn.jpg'], 'miles-musket': ['/photos/who/miles-musket.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Chatterbox.jpg'], 'guillermo-softball': ['/photos/who/guillermo-softball.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Guillermo.jpg'], 'dallas-portland': ['/photos/who/dallas-portland.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Dallas_Portland.png'], 'sarah-bennett': ['/photos/who/sarah-bennett.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Sarah_Bennett.jpg'], 'eliza-pinchley': ['/photos/who/eliza-pinchley.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Eliza_Pinchley.jpg'], 'prince-faisal': ['/photos/who/prince-faisal.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Prince_Faisal.png'], 'mr-stone': ['/photos/who/mr-stone.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:MrStone.png'], 'flappy': ['/photos/who/flappy.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Flappy.jpg'], 'rufus-griffin': ['/photos/who/rufus-griffin.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Black2future.PNG'], 'ulysses-griffin': ['/photos/who/ulysses-griffin.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Usg.PNG'], 'james-the-cat': ['/photos/who/james-the-cat.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:James_cat.png'], 'phil-and-candy-straight': ['/photos/who/phil-and-candy-straight.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Phil_Candy_Straight.png'], 'rabbi-goldberg': ['/photos/who/rabbi-goldberg.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Rabbi_Goldberg.jpg'], 'irene-takanawa': ['/photos/who/irene-takanawa.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:IreneTakanawa.png'], 'horatio': ['/photos/who/horatio.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Horatio.png'], 'landon': ['/photos/who/landon.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Cacx15_638_03_0165_hires2.jpg'], 'alyssa': ['/photos/who/alyssa.webp', 'web', 50, 35, 1, 'https://familyguy.fandom.com/wiki/File:Alyssa.jpg'], 'biscuit': ['https://artworks.thetvdb.com/banners/episodes/75978/181134.jpg', 'web', 51, 32, 1.5, 'https://thetvdb.com/series/family-guy'], 'francois': ['https://artworks.thetvdb.com/banners/episodes/75978/4092831.jpg', 'web', 49, 22, 2.1, 'https://thetvdb.com/series/family-guy'], 'opie': ['B66lqmglwUw/opie-dumb', 'tn', 50, 26, 1.0], 'jake-tucker': ['KdZYVvel1CU/family-guy-tucker', 'tn', 68, 0, 1.2], 'vinny': ['FFNLGqbdqGk/family-guy-vinny-marcos', 'tn', 0, 0, 1.1], 'greased-up-deaf-guy': ['65G271kegWo/youre-never-gonna-catch-me-greased-up-deaf-guy', 'tn', 14, 97, 1.2], 'kool-aid-man': ['o2zhig655WY/familyguy-kool-aid', 'tn', 50, 50, 1.0], 'conway-twitty': ['WMRtDlT-jH4/conway-twitty-family-guy', 'tn', 50, 0, 1.0], 'james-bottomtooth': ['oh6bMZHoxSA/bottomtooth-family', 'tn', 0, 0, 1.3], 'tomik-and-bellgarde': ['YuRvTGK-pA8/tomik-and-bellgarde-foreign-guys', 'tn', 50, 26, 1.5], 'big-fat-paulie': ['psSkrMmWDjc/big-fat-paulie-family-guy', 'tn', 8, 3, 1.5], 'holden-caulfield': ['O4cJVFIbHhg/family-guy-phony', 'tn', 100, 34, 1.3], 'mr-fargus': ['GBX17CIvp6k/family-guy-fargus', 'tn', 68, 0, 1.2], 'fouad': ['gIAWQj8FV8w/family-guy-sarcastic', 'tn', 16, 7, 1.7], 'paddy-tanniger': ['IQeDbIKB3WI/fight-asking-for-a-fight', 'tn', 50, 0, 1.0], 'karina': ['Qzv6l3dd3Cg/family-guy-stewie-griffin', 'tn', 100, 45, 1.4], 'julie-jolly-farm': ['Qzv6l3dd3Cg/family-guy-stewie-griffin', 'tn', 29, 50, 1.4], 'stewies-clones': ['GySOEK_GP6s/family-guy-stewie', 'tn', 57, 94, 1.4], 'phineas-and-barnaby': ['J8R3SmXE2-c/bully-familyguy', 'tn', 50, 50, 1.0], 'principessa': ['4fRm3GLgdZc/family-guy-cat', 'tn', 15, 0, 1.3], hops: ['shxq5fQTcvc/hqdefault', 'yt', 78, 40, 2.4], corey: ['BvFTmhN_vfA/hq2', 'yt', 50, 38, 2], 'vivienne-tycoon': ['QU6QqYNBO2Y/hq3', 'yt', 51, 32, 3], 'vernon-water-bear': ['y_dDow_5OJ4/hq2', 'yt', 53, 36, 2.4], 'vern-and-johnny': ['1fDIusI1tLg/maxresdefault', 'yt', 56, 0, 2.8], 'jim-kaplan': ['n41nCUbrS00/maxresdefault', 'yt', 54, 34, 3.2], 'roberta-tubbs': ['ZT_u1kQCG10/maxresdefault', 'yt', 57, 62, 3.9], 'rallo-tubbs': ['je3Q77tze68/maxresdefault', 'yt', 43, 79, 2.3], 'new-brian': ['33M6UpNkKxM/maxresdefault', 'yt', 16, 76, 2.8], bertram: ['yZtbwLx1YVY/hq1', 'yt', 55, 22, 2], 'jonathan-weed': ['MRUbC32loA4/hq3', 'yt', 42, 38, 1.5], loretta: ['ZjVWXs7C_QQ/maxres2', 'yt', 31, 26, 2.3], jasper: [224138, 'original_untouched', 49, 46, 3.1], esther: [224501, 'original_untouched', 25, 35, 2.1], patty: [224501, 'original_untouched', 2, 24, 2.4], 'ruth-cochamer': [224501, 'original_untouched', 81, 36, 2.2], 'george-townsend': ['FglhSBPcPBo/hq2', 'yt', 74, 36, 2], 'miss-tiggywinkles': ['x4MYEgY7sY0/hq3', 'yt', 18, 44, 1.5], 'ross-fishman': ['eBr733gywHk/hq2', 'yt', 44, 24, 2.8], 'carmen-perez': ['z5KjVlQVnTk/hqdefault', 'yt', 28, 36, 3.1], priscilla: [1502901, 'original_untouched', 95, 76, 3.2], 'derek-wilcox': [1502901, 'original_untouched', 85, 63, 4.3], 'muriel-goldman': [1502901, 'original_untouched', 73.5, 44, 6.6], 'mr-washee-washee': ['LB6oQPy1N9c/maxresdefault', 'yt', 16, 13, 1.9], 'lyle-robot': ['siygmQQegd0/hq1', 'yt', 59, 32, 2.2], 'emma-vet-nurse': ['A08YT94XhB0/hq1', 'yt', 44, 12, 2.2], 'quiet-burp': ['oMMSHv5slt8/hq2', 'yt', 55, 14, 2.1], 'lucy-stools': ['oMMSHv5slt8/hq1', 'yt', 57, 16, 2.4], 'kitt-and-dog-holloway': ['wgF8JOrljhc/hq1', 'yt', 50, 18, 1.8], blofella: ['HGUmVG0c2Eo/hq2', 'yt', 50, 30, 1.8], 'georgie-pizza-man': ['fJu90n4bM_c/hq2', 'yt', 63, 40, 2.8], 'kevin-swanson': ['ks-b1zjx8q0/hqdefault', 'yt', 51, 22, 2.3], 'buzz-killington': ['3EFkMuN4Apw/hqdefault', 'yt', 42, 19, 2.2], 'robot-brian': ['BP8xV5LzqCM/hq2', 'yt', 17, 29, 2.4], 'hammer-millennial': ['MTGui2GuXxg/hq2', 'yt', 65, 23, 2.3], 'chadley': ['rXWiMGLyIpI/hq2', 'yt', 84, 31, 2.2], 'ivan-hacker': ['RHfiF6E-mHk/hq3', 'yt', 58, 25, 2], 'al-harrington': ['NRIeesNf4sk/hq3', 'yt', 50, 5, 1.8], 'dottie-airbnb': ['EfYxxXDjPyE/hq2', 'yt', 76, 27, 2.8], 'susie-swanson': ['shxq5fQTcvc/hq2', 'yt', 42, 43, 3.8], bonnie: [133964], horace: [303443], 'james-woods': [STILLS['6x9'], 'original_untouched', 88, 5, 2.3], mort: [1566617], carter: [288890], herbert: [227315], 'tricia-takanawa': [133970], 'joyce-kinney': [133967], consuela: [289014], seamus: [289960], 'tom-tucker': [133969], hartman: [1341688], 'giant-chicken': [STILLS['5x16'], 'original_untouched', 78, 25, 1.7], death: [STILLS['3x6'], 'original_untouched', 76, 30, 1.5], jillian: [STILLS['5x7'], 'original_untouched', 33, 25, 1.7], rupert: [STILLS['24x1'], 'original_untouched', 13, 70, 2.6], francis: [STILLS['4x18'], 'original_untouched', 15, 2, 2.1], 'diane-simmons': [STILLS['7x11'], 'original_untouched', 70, 25, 1.9], 'pearl-burton': [STILLS['3x17'], 'original_untouched', 67, 0, 2], 'mickey-mcfinnigan': [STILLS['5x10'], 'original_untouched', 95, 0, 1.5], 'neil-goldman': [STILLS['4x8'], 'original_untouched', 71, 23, 2.4], 'cleveland-jr': [STILLS['2x21'], 'original_untouched', 98, 50, 2.1], 'mayor-west': [STILLS['9x15'], 'original_untouched', 18, 19, 2.2], 'carol-west': [STILLS['9x15'], 'original_untouched', 45, 22, 2], barbara: [STILLS['10x9'], 'original_untouched', 13, 10, 2.2], 'quagmires-kids': [STILLS['8x6'], 'original_untouched', 38, 29, 2.4], 'ida-davis': [STILLS['8x18'], 'original_untouched', 12, 15, 2.2], penelope: [STILLS['10x19'], 'original_untouched', 77, 93, 1.3], 'patrick-pewterschmidt': [STILLS['4x17'], 'original_untouched', 93, 0, 1.6], 'dylan-flannigan': [STILLS['6x11'], 'original_untouched', 93, 32, 2.2], thelma: [STILLS['5x2'], 'original_untouched', 31, 23, 2.7], angela: [STILLS['8x14'], 'original_untouched', 16, 23, 2.1], 'karen-griffin': [STILLS['14x6'], 'original_untouched', 28, 4, 1.9], 'wild-west': [STILLS['19x7'], 'original_untouched', 53, 7, 1.6], 'donna-tubbs-brown': [282894], 'bert-and-sheila': [466357], 'preston-lloyd': [1024722], 'olivia-fuller': [STILLS['5x7'], 'original_untouched', 66, 51, 3], 'jeff-fecalman': [STILLS['10x3'], 'original_untouched', 14, 0, 2], 'jess-schlotz': [STILLS['17x1'], 'original_untouched', 70, 8, 2.6], 'chip-griffin': [STILLS['12x2'], 'original_untouched', 28, 40, 2.4], 'miss-tammy': [STILLS['13x17'], 'original_untouched', 70, 16, 2.4], jesus: [STILLS['20x11'], 'original_untouched', 83, 18, 1.7], doug: [STILLS['20x6'], 'original_untouched', 78, 45, 1.6], 'barbershop-quartet': [STILLS['4x5'], 'original_untouched', 48, 8, 1.5], 'anna-lee-quagmire': [STILLS['8x6'], 'original_untouched', 41, 32, 2.6], 'joan-quagmire': [STILLS['4x21'], 'original_untouched', 66, 16, 2.3], 'bud-swanson': [STILLS['14x2'], 'original_untouched', 24, 12, 2.3], 'brooke-roberts': [STILLS['4x7'], 'original_untouched', 72, 8, 1.9], 'carolyn': [STILLS['7x1'], 'original_untouched', 48, 38, 2], 'kate': [STILLS['10x11'], 'original_untouched', 37, 20, 2.3], 'tracy-flannigan': [STILLS['6x11'], 'original_untouched', 66, 16, 2.3], 'ellie': [STILLS['16x10'], 'original_untouched', 28, 30, 1.8], 'seabreeze': [STILLS['3x13'], 'original_untouched', 31, 32, 1.9], 'alana-fitzgerald': [STILLS['20x17'], 'original_untouched', 57, 26, 3], 'old-west': [STILLS['21x12'], 'original_untouched', 77, 30, 1.9], 'nugget': [STILLS['23x5'], 'original_untouched', 68, 28, 1.9], 'brick-baker': [STILLS['20x13'], 'original_untouched', 78, 28, 2.3], 'billy-finn': [STILLS['10x14'], 'original_untouched', 14, 84, 2.4], 'cecil-pritchfield': [STILLS['16x12'], 'original_untouched', 30, 20, 2.4], 'franz-gutentag': [STILLS['9x11'], 'original_untouched', 86, 18, 2.3], 'bobby-briggs': [STILLS['11x5'], 'original_untouched', 79, 16, 2.3], 'griffin-peterson': [STILLS['7x16'], 'original_untouched', 77, 20, 2], 'stryker-foxx': [STILLS['16x2'], 'original_untouched', 73, 18, 2.4], 'dr-kaplan': [STILLS['2x4'], 'original_untouched', 17, 38, 2.8], 'janet-daycare': [STILLS['2x15'], 'original_untouched', 26, 24, 2], 'nate-griffin': [STILLS['3x14'], 'original_untouched', 19, 16, 1.9], 'sam-southern': [STILLS['3x12'], 'original_untouched', 38, 35, 3], 'scott-boyfriend': [STILLS['7x8'], 'original_untouched', 18, 0, 2.6], 'naomi-and-dale': [STILLS['8x0'], 'original_untouched', 2, 28, 2.4], 'anthony-boyfriend': [STILLS['8x13'], 'original_untouched', 4, 0, 2.3], 'eli-amish': [STILLS['10x7'], 'original_untouched', 16, 37, 2.6], lindsey: [STILLS['10x13'], 'original_untouched', 89, 18, 2.5], 'scotty-jennings': [STILLS['10x12'], 'original_untouched', 50, 65, 3.2], 'kent-lastname': [STILLS['11x7'], 'original_untouched', 75, 15, 2.5], charmese: [STILLS['11x11'], 'original_untouched', 84, 27, 2.6], mahmoud: [STILLS['11x15'], 'original_untouched', 17, 22, 2.6], sonja: [STILLS['12x3'], 'original_untouched', 64, 23, 2.4], 'pam-jerome': [STILLS['12x18'], 'original_untouched', 79, 21, 2.4], 'tori-and-vic': [STILLS['14x8'], 'original_untouched', 50, 4, 2.3], sujin: [STILLS['14x10'], 'original_untouched', 48, 40, 3.4], isabella: [STILLS['15x19'], 'original_untouched', 84, 28, 2.4], hudson: [STILLS['17x3'], 'original_untouched', 78, 53, 2.6], courtney: [STILLS['17x15'], 'original_untouched', 28, 37, 2.6], 'holly-and-kyle': [STILLS['19x11'], 'original_untouched', 26, 3, 2.6], hendersons: [STILLS['19x16'], 'original_untouched', 48, 23, 2.4], pouncy: [STILLS['19x19'], 'original_untouched', 42, 44, 2.6], 'heddy-toothbrace': [STILLS['20x9'], 'original_untouched', 56, 31, 2.8], 'mac-bookpro': [STILLS['20x9'], 'original_untouched', 37, 26, 2.6], 'amber-carny': [STILLS['21x9'], 'original_untouched', 62, 25, 2.3], 'gonzo-parrot': [STILLS['21x16'], 'original_untouched', 80, 22, 3.2], 'tatum-orphan': [STILLS['21x15'], 'original_untouched', 61, 66, 2.8], 'liza-baby': [STILLS['22x1'], 'original_untouched', 36, 58, 3], jeffrey: [STILLS['22x1'], 'original_untouched', 18, 11, 2.6], 'joey-goodtimes': [STILLS['24x14'], 'original_untouched', 23, 5, 2.4], 'michael-milano': [STILLS['6x7'], 'original_untouched', 11, 4, 2.3], 'stu-griffin': [STILLS['4x30'], 'original_untouched', 43, 13, 1.9], 'black-knight': [STILLS['3x9'], 'original_untouched', 50, 0, 1.7], 'gloria-ironbachs': [STILLS['2x8'], 'original_untouched', 17, 5, 2], loka: [STILLS['4x13'], 'original_untouched', 69, 31, 2], 'carrie-dog-lover': ['UL84KXnQPoI/hq1', 'yt', 82, 43, 2.2], 'dr-snelling': ['ZJ75q6Rivk4/hq1', 'yt', 19, 38, 2.8], 'commander-bensinger': ['j1k5uwBT2ow/hq2', 'yt', 55, 27, 2.2], 'terminator-peter': ['5ptR8hc5ZF4/hq2', 'yt', 75, 37, 2.4], 'lando-griffin': [STILLS['2x14'], 'original_untouched', 32, 9, 1.7], pope: [STILLS['2x2'], 'original_untouched', 57, 11, 2], 'happy-asking-panda': ['WZiTUr6-ZNQ/hq2', 'yt', 52, 48, 2], shauna: [STILLS['4x11'], 'original_untouched', 38, 13, 2.3], 'martha-hotline': ['UnmEVmud4zc/hq1', 'yt', 82, 28, 2.4], 'human-brian': ['ztt7-Mlfytk/hqdefault', 'yt', 50, 37, 2], 'the-devil': ['eJrB83d2nj8/maxres2', 'yt', 55, 18, 2.2], carl: ['-clrssBxiuk/maxres1', 'yt', 93, 13, 2.2], 'nicole-chicken': ['cFNlQuCavWk/maxres2', 'yt', 14, 23, 2.5], 'chase-stuntman': ['4YD5HIejnDs/maxres2', 'yt', 54, 16, 1.9], boothbishop: ['k0vagFYWwJM/maxresdefault', 'yt', 21, 78, 2.9], 'bj-bruce-jeffrey': ['2w9V39lnRiQ/oar3', 'yt', 100, 53, 2.3], 'stephanie-bully': ['qmJZCMY5tE8/maxresdefault', 'yt', 22, 17, 3], 'made-in': ['9H8I7O2DTfg/hq1', 'yt', 50, 40, 1.6], 'desmond-voyage': ['8pZTT06ET0Y/hqdefault', 'yt', 50, 36, 2.3], 'sydney-and-odette': ['6n84JS8Q5sM/hqdefault', 'yt', 48, 22, 2.6], 'pip-heiress': [STILLS['17x8'], 'original_untouched', 36, 28, 2.6], 'chloe-runner': [STILLS['13x2'], 'original_untouched', 36, 26, 3], 'frank-sinatra-jr': ['lFMgNRPoY6s/hqdefault', 'yt', 57, 24, 2.6], 'zac-sawyer': ['0Wjsvpxh7mw/hq1', 'yt', 50, 30, 1.6], 'rachel-goldman': ['T0pugepT9L0/hq2', 'yt', 66, 30, 2.4], 'adrien-beaky': ['fposjxSqjHc/hqdefault', 'yt', 17, 28, 2.6], 'dennis-boyfriend': ['qAAQg_jtuyc/hqdefault', 'yt', 50, 28, 2.4], 'judge-blackman': [378600, 'original_untouched', 55, 28, 2], 'mr-cow': [1582263, 'original_untouched', 50, 38, 1], 'rita': ['https://www.looper.com/img/gallery/the-worst-things-brian-griffin-has-ever-done-on-family-guy/cheating-on-rita-1669132517.jpg', 'web', 62, 33, 1.3, 'https://www.looper.com/1113218/the-worst-things-brian-griffin-has-ever-done-on-family-guy/'], 'gretchen-mercer': ['https://www.bubbleblabber.com/wp-content/uploads/2016/04/dacx15_339_03a_0053_preview.png', 'web', 34, 33, 2.0, 'https://www.bubbleblabber.com/2016/04/review-family-guy-take-a-letter-s14ep17/'], 'evelyn': ['https://www.looper.com/img/gallery/family-guy-voice-actors-you-may-not-know-passed-away/lauren-bacall-evelyn-1678362536.jpg', 'web', 16, 39, 1.2, 'https://www.looper.com/1222483/family-guy-voice-actors-you-may-not-know-passed-away/'], 'max-weinstein': ['https://www.slashfilm.com/img/gallery/fox-faced-legal-backlash-after-a-family-guy-season-3-parody-stirred-trouble/l-intro-1708712812.jpg', 'web', 66, 20, 1.5, 'https://www.slashfilm.com/1524985/fox-lawsuit-family-guy-parody-backlash/'], 'mike-pulaski': ['https://imgix.ranker.com/user_node_img/3914/78277434/original/a-fistful-of-meg-photo-u3?auto=format&q=60&fit=crop&fm=pjpg&dpr=2&w=650', 'web', 55, 37, 1.7, 'https://www.ranker.com/list/the-best-meg-episodes-of-family-guy/ranker-tv'], 'becky-widow': ['HyWn2iHQaxM/maxresdefault', 'yt', 36, 33, 2.4], 'meredith-nanny': ['https://cdn.seat42f.com/wp-content/uploads/2021/11/14144318/lacx04_384_03b-0009.jpg', 'web', 1, 34, 3.9, 'https://seat42f.com/family-guy-season-20-episode-7-photos/'], 'daggermouth': ['https://familyguyaddicts.com/wp-content/uploads/2016/09/image261.jpg', 'web', 62, 15, 2.0, 'https://familyguyaddicts.com/2016/09/27/peters-booty-haul-questline-daggermouth/'], 'salty': ['https://familyguyaddicts.com/wp-content/uploads/2016/09/image70.jpg', 'web', 12, 24, 1.9, 'https://familyguyaddicts.com/2016/09/07/peters-booty-haul-character-profile-salty/'], 'shelby-jeweler': ['RxL3zaSna7U/hqdefault', 'yt', 58, 44, 2.7], 'steve-bellows': ['https://familyguyaddicts.com/wp-content/uploads/2017/10/steve-bellows.png', 'web', 45, 5, 1.2, 'https://familyguyaddicts.com/2017/11/01/a-very-griffin-holo-ween-character-profile-questline-steve-bellows/'], 'widow-lloyd': ['https://www.laughingplace.com/uploads/ddimages/2024/11/22/tv-recap-review-stewie-tries-to-get-on-santas-nice-list-in-the-family-guy-hulu-holiday-special-gift-of-the-white-guy-3.jpeg', 'web', 71, 56, 3.0, 'https://www.laughingplace.com/w/entertainment/family-guy-holiday-special-gift-white-guy-hulu-recap-review/'], 'cult-leader': ['https://comicbook.com/wp-content/uploads/sites/4/2025/03/Family-Guy-Chitty-Chitty-Death-Bang.jpg', 'web', 31, 24, 2.0, 'https://comicbook.com/anime/news/family-guy-season-1-best-episodes/'], 'patrick-mccloskey': ['https://comicbook.com/wp-content/uploads/sites/4/2024/10/Family-Guy-Halloween-Special-Glen-Powell.jpg', 'web', 45, 42, 1.1, 'https://comicbook.com/anime/news/family-guy-halloween-special/'], 'cheryl-tiegs': [224318, 'original_untouched', 56, 38, 2.4], 'moses-watchman': ['https://www.pogdesign.co.uk/cat/imgs/episodes/Family-Guy/Family-Guy-S21E18-ca5c1cc9ca396a29fcf9ab171f238a24-full.jpg', 'web', 77.5, 38, 2.7, 'https://www.pogdesign.co.uk/cat/Family-Guy/Season-21/Episode-18'], 'seamus-son-woody': ['https://familyguyaddicts.com/wp-content/uploads/2019/12/img_3751.png', 'web', 60, 44, 1, 'https://familyguyaddicts.com/2019/12/15/quick-questing-character-tasks-woody-a-gift-from-woody/'], beth: [STILLS['2x12'], 'original_untouched', 89, 56, 2.7], 'nigel-pinchley': ['https://3.bp.blogspot.com/-cb2Bs-F_QFg/TZTqc9M_8xI/AAAAAAAAABw/QQMDkfBFmrA/s1600/nigel_pinchley.png', 'web', 45, 28, 1.7, 'https://www.austriansoccerboard.at/topic/104273-kingdom-come-deliverance/'], 'mother-maggie': ['https://familyguyaddicts.com/wp-content/uploads/2016/05/mother-maggie.png', 'web', 50, 3, 1, 'https://familyguyaddicts.com/2016/05/05/return-to-jolly-farms-live/'], 'no-trash-cougar': ['https://familyguyaddicts.com/wp-content/uploads/2015/05/gary-the-no-trash-cougar.png', 'web', 50, 4, 1.1, 'https://familyguyaddicts.com/2015/05/12/where-the-hell-bear-man-ben-the-bear-no-trash-cougar/'], 'griffin-ancestors': ['https://familyguyaddicts.com/wp-content/uploads/2020/03/img_6570.png', 'web', 55, 37, 1, 'https://familyguyaddicts.com/2020/03/20/quick-questing-character-tasks-angus-griffin-a-hole-in-one/'], 'lonely-exterminator': ['https://familyguyaddicts.com/wp-content/uploads/2018/11/fg_facespace_exterminator_default_680154x.png', 'web', 60, 33, 1, 'https://familyguyaddicts.com/2018/11/12/quick-questing-character-tasks-exterminator-lady-killer/'], 'deirdre-jackson': ['https://familyguyaddicts.com/wp-content/uploads/2017/05/image91.jpg', 'web', 50, 2, 1.1, 'https://familyguyaddicts.com/2017/05/16/rocky-times-in-quahog-premium-character-profile-deirdre-jackson/'], 'kimi': ['WIh7LhhN56A/maxresdefault', 'yt', 91, 38, 3.2], 'heather-mannequin': ['https://www.pogdesign.co.uk/cat/imgs/episodes/Family-Guy/Family-Guy-S13E11-0ee65fbdbcffb8b1a18589ea05f87eff-bg.jpg', 'web', 38.5, 43, 3.6, 'https://www.pogdesign.co.uk/cat/Family-Guy/Season-13/Episode-11'], 'oscar-bear': ['https://www.pogdesign.co.uk/cat/imgs/episodes/Family-Guy/Family-Guy-S12E03-e4c7f5d85def47d46966a1307528c995-bg.jpg', 'web', 23, 51, 1.9, 'https://www.pogdesign.co.uk/cat/Family-Guy/Season-12/Episode-3'], 'nora-police': ['https://is1-ssl.mzstatic.com/image/thumb/u4HYOkJ70kF1Nj9SWSzWVg/1200x675.jpg', 'web', 64, 35, 1.8, 'https://tv.apple.com/us/episode/internal-affairs/umc.cmc.544a2v6reydtbedq52zdujkvs'], 'reginald-barrington': ['https://is1-ssl.mzstatic.com/image/thumb/bOTlknGMEeOGUe2U57ls3Q/1200x675.jpg', 'web', 69, 39, 3.6, 'https://tv.apple.com/us/episode/no-country-club-for-old-men/umc.cmc.25ayjxc3dsvid2ftwuvh8rgdw'], 'lady-redbush': ['https://www.pogdesign.co.uk/cat/imgs/episodes/Family-Guy/Family-Guy-S07E16-0846a1bd19686b2e60b7bd57418515a7-bg.jpg', 'web', 25, 30, 1.7, 'https://www.pogdesign.co.uk/cat/Family-Guy/Season-7/Episode-16'], 'king-stewart': ['https://familyguyaddicts.com/wp-content/uploads/2019/10/img_2338.png', 'web', 50, 70, 1, 'https://familyguyaddicts.com/2019/11/04/quick-questing-character-tasks-king-stewart-iii-royal-boredom/'], 'padma-tech-support': ['https://familyguyaddicts.com/wp-content/uploads/2017/01/image123.jpg', 'web', 23, 55, 3.4, 'https://familyguyaddicts.com/2017/01/15/family-guy-flashback-road-to-india/'], 'lana-lockhart': ['https://is1-ssl.mzstatic.com/image/thumb/0fnzFRIxZ3_VpINNpSYMcg/1200x675.jpg', 'web', 80, 40, 1.2, 'https://tv.apple.com/us/episode/fast-times-at-buddy-cianci-jr-high/umc.cmc.3dx54t6xib73x9vr3gbez3u6w'], 'brenda-quagmire': ['https://is1-ssl.mzstatic.com/image/thumb/RuD82xG8WMTqs9nOmsKdlQ/1200x675.jpg', 'web', 62, 32, 2, 'https://tv.apple.com/us/episode/screams-of-silence-the-story-of-brenda-q/umc.cmc.5v5h35m1ynyok9b68h5apce99'], 'crystal-quagmire': ['https://is1-ssl.mzstatic.com/image/thumb/GXPkJAZxqZsu6L55s3LFWw/1200x675.jpg', 'web', 33, 30, 2, 'https://tv.apple.com/us/episode/quagmires-mom/umc.cmc.35sh6b71bnql3gswuugzob60o'], 'evil-stewie': ['https://is1-ssl.mzstatic.com/image/thumb/RNiUsuGxEoNSgnsJWjdAvg/1200x675.jpg', 'web', 73, 48, 2, 'https://tv.apple.com/us/episode/the-hand-that-rocks-the-wheelchair/umc.cmc.21ec57o5y6itgrv6iyid9nrkp'], 'luke-inmate': ['https://is1-ssl.mzstatic.com/image/thumb/MgBMrGZajNbbUAthNs6Z5w/1200x675.jpg', 'web', 65, 18, 1.8, 'https://tv.apple.com/us/episode/dial-meg-for-murder/umc.cmc.3zb4rxpf4k06iiwxw0aqvh0aa'], 'jennifer-cult': ['https://is1-ssl.mzstatic.com/image/thumb/pU032obBggDwvTzCok9SLg/1200x675.jpg', 'web', 69, 26, 1.4, 'https://tv.apple.com/us/episode/chitty-chitty-death-bang/umc.cmc.2e5m9jbqyh8pecufe1r7ctt3x'], 'anna-vet-intern': ['https://is1-ssl.mzstatic.com/image/thumb/Q30SwqImQAzu-fBO9T_pVQ/1200x675.jpg', 'web', 76, 30, 1.9, 'https://tv.apple.com/us/episode/long-john-peter/umc.cmc.47b734945db98kqkhmkxn970q'], 'jerry-kirkwood': ['VbDIrXJyr7g/hq2', 'yt', 50, 26, 2.1], 'leonard-cornfeathers': ['lzTuXLFrulo/hq3', 'yt', 50, 44, 1.2], 'hennessey': ['bho28Ug2aiY/sddefault', 'yt', 63, 46, 2.7], 'antonio-monatti': ['GwpiGkMfKjc/hq2', 'yt', 48, 34, 1.7], 'amanda-rebecca': ['RHNP_-s0Jw8/hq2', 'yt', 45, 43, 1.5], 'kyle-paperboy': ['YAv80SEW0Hw/hq2', 'yt', 36, 52, 2.4], 'michael-eisner': ['MBQZC0CKq3U/hq3', 'yt', 72, 32, 1.4], 'omar-speller': ['2tSEf__c3JQ/hq3', 'yt', 48, 32, 2.2], 'mrs-wilson': ['2tSEf__c3JQ/sddefault', 'yt', 41, 28, 6], 'kathy-ireland-cutout': ['zlxykCbtJTY/maxres1', 'yt', 51, 41, 1.2], 'randall-jolly-farm': ['1o2xBsGyzlw/maxres2', 'yt', 59, 50, 2.9], 'stella': ['MLyywBT-hqE/maxres1', 'yt', 48, 36, 2], 'toby-kidney': ['E4cBIBu81ZM/maxres2', 'yt', 70, 39, 1.9], 'amanda-barrington': ['D5aHpkKrX4g/maxres2', 'yt', 68, 32, 1.8], 'victor-playmate': ['https://familyguyaddicts.com/wp-content/uploads/2015/03/olivia-victor.png', 'web', 70, 25, 4, 'https://familyguyaddicts.com/2015/03/03/where-the-hell-olivia-fuller/'] };
const picSrc = (id, kind) => kind === 'web' ? id : kind === 'tn' ? `https://media.tenor.com/${id.replace('/', 'AAAAD/')}.png` : kind === 'yt' ? `https://i.ytimg.com/vi/${id}.jpg` : `https://static.tvmaze.com/uploads/images/${kind}/${Math.floor(id / 2500)}/${id}.jpg`;
const picOf = (slug, name = '') => { const [id, kind = 'medium_portrait'] = PIC[slug] || []; return id ? `<img src="${picSrc(id, kind)}" alt="${esc(name)}" loading="lazy">` : ''; };
const faceClip = slug => { const n = FACE[slug][1]; return typeof n === 'string' ? [slug, n, person.get(slug)?.name || ''] : shots(slug)[n]; };
const face = slug => { const [, , x, y, z] = FACE[slug], c = faceClip(slug); return `<span class="face" style="--x:${x}%${z ? `;--y:${y}%;--z:${z}` : ''}">${small(c)}</span>`; };
const faceOf = slug => { const [, , x = 50, y = 12, z = 1] = PIC[slug] || []; return PIC[slug] ? `<span class="face" style="--x:${x}%;--y:${y}%;--z:${z}">${picOf(slug)}</span>` : FACE[slug] ? face(slug) : ''; };
// a scene from the episode itself; the large size is for the episode's own page
const scene = (ep, size = 'medium_landscape') => { const id = STILLS[ep.s + 'x' + ep.n]; return id ? `<img src="https://static.tvmaze.com/uploads/images/${size}/${Math.floor(id / 2500)}/${id}.jpg" alt="Scene from ${esc(ep.title)}" loading="lazy">` : ''; };
const tile = (label, href, c, img = c ? small(c, c[2]) : '') => `<a class="tile${img ? '' : ' plain'}" href="${href}">${img}<span class="code">${label}</span></a>`;
// a picture belongs to an entry only when it is from that exact moment
const shotFor = (ep, name) => ep && CLIPS.find(c => c[3] === ep.s + 'x' + ep.e && c[4]?.split(';').includes(name));
const shotsIn = ep => CLIPS.filter(c => c[3] === ep.s + 'x' + ep.e);
const play = c => `<div class="clip" data-clip="${c[1]}">${still(c)}<button aria-label="Play: ${esc(c[2])}"></button></div>`;
// a short, silent clip that loops; the button pauses it
const video = (id, alt) => `<video src="https://media.giphy.com/media/${id}/giphy.mp4" poster="https://media.giphy.com/media/${id}/480w_s.jpg" aria-label="${esc(alt)}" muted loop playsinline></video>`;
const reel = c => `<div class="clip vid">${video(c[1], c[2])}<button aria-label="Play: ${esc(c[2])}"></button></div>`;
// on a character's page a GIF simply runs while it is on screen; the button is only for people who asked their device for less motion
const seeLoop = 'IntersectionObserver' in window && new IntersectionObserver(l => { for (const { target: v, isIntersecting: on } of l) on ? v.play().catch(() => {}) : v.pause(); }, { rootMargin: '80px' });
const runLoops = box => { if (calm.matches || !seeLoop) return; box.querySelectorAll('.shot>img[src*="media.giphy.com/media/"]').forEach(i => { const d = document.createElement('div'); d.innerHTML = video(i.src.split('/media/')[1].split('/')[0], i.alt).replace('<video ', '<video role="img" preload="none" '); i.replaceWith(d.firstChild); }); box.querySelectorAll('.shot>video,[data-loop] video').forEach(v => { v.muted = true; seeLoop.observe(v); }); };
const loop = c => calm.matches || !seeLoop ? play(c) : `<div class="clip vid" data-loop>${video(c[1], c[2]).replace('<video ', '<video role="img" preload="none" ')}</div>`;
const run = (box, on = !calm.matches) => { const v = box?.querySelector('video'), b = box?.querySelector('button'); if (!v) return; const show = () => { box.classList.toggle('on', !v.paused); b?.setAttribute('aria-label', (v.paused ? 'Play: ' : 'Pause: ') + v.getAttribute('aria-label')); }; v.onplay = show; v.onpause = () => { if (!v.ended) show(); }; v.muted = true; if (on) v.play().catch(show); };
document.addEventListener('click', e => {
  const b = e.target.closest('.clip button'); if (!b) return; const d = b.parentElement;
  if (d.dataset.clip) { const c = CLIPS.find(c => c[1] === d.dataset.clip); d.outerHTML = reel(c).replace('vid"', 'vid" data-new'); const n = document.querySelector('[data-new]'); n.removeAttribute('data-new'); run(n, true); n.querySelector('button').focus(); }
  else { const v = d.querySelector('video'); v.paused ? run(d, true) : v.pause(); }
});
// longer scenes with sound: a picture until somebody presses play, so nothing loads from YouTube's player before that
const tube = v => `<div class="yt" data-yt="${v[0]}"><img src="https://i.ytimg.com/vi/${v[0]}/${v.cover || 'hqdefault'}.jpg" alt="" loading="lazy"><button aria-label="Play: ${esc(v[1])}"></button></div>`;
const tubes = (l, plain) => `<ul class="shots tubes">${l.map(v => { const x = v[2] && byCode(v[2]); return `<li>${tube(v)}<p>${esc(v[1])}</p>${x && !plain ? `<p class="meta"><a href="${epHref(x)}">${code(x)}, ${esc(x.title)}</a></p>` : ''}</li>`; }).join('')}</ul>`;
const TUBE_NOTE = '<p class="via">These play in YouTube\'s player, from the show\'s official channels and the networks that air it. <a href="videos/">All the videos</a></p>', videosIn = x => VIDEOS.filter(v => v[2] === x.s + 'x' + x.n);
document.addEventListener('click', e => {
  const b = e.target.closest('.yt button'); if (!b) return; const d = b.parentElement, f = Object.assign(document.createElement('iframe'), { src: `https://www.youtube-nocookie.com/embed/${d.dataset.yt}?autoplay=1&rel=0`, title: b.getAttribute('aria-label').slice(6), allow: 'autoplay; encrypted-media; fullscreen; picture-in-picture', allowFullscreen: true, referrerPolicy: 'strict-origin-when-cross-origin' });
  d.replaceChildren(f); f.focus();
});
// what a matched clip shows: the cutaway, reference, or running gag it belongs to
const about = c => {
  const ep = byCode(c[3]), names = (c[4] || '').split(';'), cut = ep.cuts.find(x => names.includes(x.title)); if (cut) return { ep, cut, title: cut.title, text: cut.text, ref: cut.ref, href: cutHref(cut) };
  const r = ep.refs.find(x => names.includes(x.target)); if (r) return { ep, title: r.target, text: r.clue, href: epHref(ep) };
  const g = gags.find(g => names.includes(g.name)), at = g?.at.find(x => x.ep === ep);
  const l = !at && ep.lore.find(x => names.includes(x.title)); if (l) return { ep, title: l.title, text: l.text, href: epHref(ep) };
  return at && { ep, title: g.name, text: at.note + '.', href: '#gags/' + g.i };
};
const VIA = '<p class="via">Pictures from <a href="https://giphy.com/family-guy">Family Guy\'s verified GIPHY account</a></p>';

// an entry gets its own clip, the thing it jokes about, or the character it is about, and otherwise no picture (pics.js decides)
const pics = makePics({ clips: CLIPS, videos: VIDEOS, frames: FRAMES, stills: STILLS, refPics: REFPICS, people, FACE, PIC });
const showPic = p => !p || !(p.src || p.plate) ? '' : p.plate ? p.plate : p.x != null ? `<span class="face" style="--x:${p.x}%;--y:${p.y}%;--z:${p.z || 1}"><img src="${p.src}" alt="${esc(p.alt)}" loading="lazy"></span>` : `<img src="${p.src}" alt="${esc(p.alt)}" loading="lazy"${p.fit ? ' class="fit"' : ''}>`;
const placePic = x => pics.place(x) || (id => id ? pics.clip(CLIPS.concat(PLACE_CLIPS).find(c => c[1] === id)) : x.videos ? { src: `https://i.ytimg.com/vi/${x.videos[0][0]}/hqdefault.jpg`, alt: x.videos[0][1] } : null)(x.rooms.flatMap(m => m.clips.split(' '))[0]);
const credit = p => p?.credit ? ` <a class="credit" href="${p.credit}">Photo: Wikimedia Commons</a>` : '';
const pictured = (label, href, p) => tile(label, href, null, showPic(p));
// a card for the episode page: picture on top, a few words under it. Clips play in place.
const card = (p, title, text, more = '') => (p = p && (p.src || p.plate) ? p : null, `<li class="pcard">${p ? '<div class="shot">' : ''}${p?.film ? tube(p.film) : p?.clip && p.exact ? play(p.clip) : showPic(p)}${p?.tag && !p.exact ? `<span class="tag">${esc(p.tag)}</span>` : ''}${p ? '</div>' : ''}${title ? `<h3>${title}</h3>` : ''}<p>${text}</p>${more}${credit(p)}</li>`);
const cardGrid = (all, first = 8) => { const has = c => c.includes('<div class="shot">'), l = [...all.filter(has), ...all.filter(c => !has(c))]; if (l.length <= first + 2) first = l.length; return `<ul class="cards">${l.slice(0, first).join('')}</ul>${l.length > first ? `<ul class="cards rest" hidden>${l.slice(first).join('')}</ul><button class="btn all" data-rest>Show all ${l.length}</button>` : ''}`; };

let CANON; const inCanon = ep => [CANON.clashes.filter(c => [c.first, c.later, ...c.more].some(s => s.ep === ep)), CANON.sections.flatMap(s => s.items).filter(x => x.eps[0] === ep)];
// ---- one row for each kind of thing ----
const arcPic = a => { const b = a.beats.find(b => b.pic); return b ? pics.clip(CLIPS.find(c => c[1] === b.pic)) : pics.who(a.who[0]) || pics.scene(byCode(a.beats[0].ep)); };
const rows = {
  spot: x => `<li>${tile('Place', '#town/' + x.slug, null, drawTown.art(x.slug) || showPic(placePic(x)))}<div><h3><a href="#town/${x.slug}">${esc(x.name)}</a></h3><p>${esc(x.say)}</p><p class="meta">On the town map</p></div></li>`,
  arc: a => `<li>${pictured('Story', '#story/' + a.id, arcPic(a))}<div><h3><a href="#story/${a.id}">${esc(a.name)}</a></h3><p>${esc(a.hook)}</p><p class="meta">A ${a.theme ? 'theme' : 'storyline'} across ${plural(new Set(a.beats.map(b => b.ep)).size, 'episode')}</p></div></li>`,
  cut: (c, used) => { const p = pics.cut(c, used); return `<li>${pictured(code(c.ep), cutHref(c), p)}<div><h3><a href="${cutHref(c)}">${esc(c.title)}</a></h3><p>${esc(c.text)}</p>${c.ref || p?.credit ? `<p class="meta">${c.ref ? `Spoofs ${esc(c.ref)}` : ''}${credit(p)}</p>` : ''}</div></li>`; },
  ref: (r, used) => { const p = pics.refer(r.ep, r.target, r.clue, used); return `<li>${pictured(code(r.ep), epHref(r.ep), p)}<div><h3>${esc(r.target)}</h3><p>${esc(r.clue)}</p>${p?.credit ? `<p class="meta">${credit(p)}</p>` : ''}</div></li>`; },
  lore: (x, used) => { const p = pics.lore(x, used); return `<li>${pictured(x.eps[0] ? code(x.eps[0]) : 'Lore', x.eps[0] ? epHref(x.eps[0]) : '#lore', p)}<div><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p><p class="meta">${esc(x.cat)}${credit(p)}</p></div></li>`; },
  canon: (x, used) => { const e = x.first ? x.first.ep : x.eps[0], to = x.first ? 'conflicts' : x.sec.id, p = x.first ? pics.moment(e, used, x.title + ' ' + x.first.text) || pics.who(pics.whoIn(x.title + ' ' + x.first.text)) : pics.lore({ ...x, text: '' }, used); return `<li>${pictured(code(e), '#canon/' + to, p)}<div><h3><a href="#canon/${to}">${esc(x.title)}</a></h3><p>${esc(x.first ? `First: ${x.first.text} Later: ${x.later.text}` : x.text)}</p><p class="meta">${x.first ? 'Canon conflict' : 'Canon'}</p></div></li>`; },
  gag: g => { const own = g.at.map(x => shotFor(x.ep, g.name)).find(Boolean), s = pics.whoIn(g.name) || pics.whoIn(g.about); return `<li>${pictured('Gag', '#gags/' + g.i, own ? pics.clip(own) : s ? pics.who(s, g.name) : pics.ref(g.name))}<div><h3><a href="#gags/${g.i}">${esc(g.name)}</a></h3><p>${esc(g.about)}</p><p class="meta">${plural(g.at.length, 'moment')} listed</p></div></li>`; },
  who: p => `<li>${pictured('Who', '#who/' + p.slug, pics.who(p.slug) || pics.plate(p))}<div><h3><a href="#who/${p.slug}">${esc(p.name)}</a></h3><p>${esc(p.role)}</p></div></li>`,
  ep: e => { const s = pics.whoIn(e.about); return `<li>${pictured(code(e), epHref(e), pics.scene(e) || (s && pics.who(s, e.title)) || pics.any(e.title))}<div><h3><a href="${epHref(e)}">${esc(e.title)}</a></h3><p>${esc(e.about)}</p></div></li>`; }
};

// ---- search: ranks everything by how well it fits a loose description ----
// (search.js does the work; the data is only handed over when somebody uses the box)
// it is made the first time it is needed, once its files are here: need('search').then(...)
let finder; const search = () => { if (!finder) { finder = makeSearch(() => ({ eps, cuts, allRefs, lore, people, gags, facts, cast, CANON, arcs: ARCS, spots: TOWN.all, names, byCode, stories: STORIES, lists: GUIDES_RAW, tops: topLists(kit), videos: VIDEOS, clips: CLIPS, songs: SONGS.songs, ontv: ONTV.all, guests: guestData(kit).all, games: WG_GAMES.map(g => ({ ...g, art: WG_ART[g.id] })), ties: TIES_RAW.trim().split('\n').map(l => { const [a, b, kind, how] = l.trim().split('|'); return { a, b, kind, how }; }) }), { norm, esc, day, extra: ALSO }); Object.assign(rows, finder.row({ pictured, showPic, pics, epHref, play, tube, songPic: x => songPic(x, x.ep.s + 'x' + x.ep.n, CLIPS, VIDEOS), songKinds: SONG_KINDS, onTvPic: (x, used) => onTvShot(x, pics, used), onTvKinds: ONTV_KINDS })); } return finder; };
// the full search needs over a megabyte of late files. Until they are here, this one looks through what the front page already has, and needs only search.js
let quick; const quickSearch = () => { if (!quick) { quick = makeSearch(() => ({ eps, cuts, allRefs, lore, people, gags, facts: [], cast, CANON: { clashes: [], sections: [] }, arcs: [], spots: [], names, byCode, stories: new Map(), lists: '', videos: VIDEOS, clips: CLIPS, songs: [], ontv: [], guests: [], ties: [] }), { norm, esc, day, extra: ALSO }); Object.assign(rows, quick.row({ pictured, showPic, pics, epHref, play, tube })); } return quick; };
const lookup = q => search().lookup(q), findAnswer = (q, all) => search().answer(q, all), answerCard = a => search().card(a, { showPic, pics, credit, epHref });
const wake = () => fgLate('find').then(() => { ready('search') || quickSearch().warm(); return need('search'); }).then(() => search().warm()).catch(() => {}); // the search itself comes before the rest of what it looks through
$('q').addEventListener('focus', wake); if (document.activeElement === $('q')) setTimeout(wake); // somebody was quicker than this file
const TABS = { '': 'Everything', cut: 'Cutaways', clip: 'Clips and videos', ref: 'References', ep: 'Episodes', who: 'Characters', song: 'Songs', tv: 'On TV in Quahog', guest: 'Guest stars', game: 'Games', top: 'The Lists', arc: 'Storylines and themes', spot: 'Places', lore: 'Lore', canon: 'Canon', gag: 'Running gags', cast: 'Voice cast', writer: 'Writers', list: 'Watch lists', tie: 'Connections' };
let query = '', tab = '', shown = 25, finding = false;
const pickSome = (a, n) => shuffle(a).slice(0, n);
// each season's square shows a scene from it, and plays a clip (or flips through scenes) when pointed at
const seasonCell = s => { const n = cuts.filter(c => c.ep.s === s).length, e = pickSome(eps.filter(e => e.s === s && scene(e)), 1)[0]; return n ? `<a href="#cutaways/${s}" data-s="${s}" aria-label="Season ${s}, ${n} cutaways">${e ? scene(e).replace(/alt="[^"]*"/, 'alt=""') : (v => v ? `<img src="https://i.ytimg.com/vi/${v[0]}/hqdefault.jpg" alt="" loading="lazy">` : '')(VIDEOS.find(v => v[2]?.startsWith(s + 'x') && v[3]))}<span><b>${s}</b>${n}</span></a>` : ''; };
let flips;
const stopSeason = () => { clearInterval(flips); document.querySelectorAll('.seasons .on').forEach(a => { a.classList.remove('on'); a.querySelector('video')?.remove(); }); };
const playSeason = a => {
  if (a.classList.contains('on')) return; stopSeason(); if (calm.matches) return; a.classList.add('on');
  const s = a.dataset.s, c = pickSome(CLIPS.filter(c => c[3]?.split('x')[0] === s), 1)[0];
  if (c) { a.insertAdjacentHTML('afterbegin', video(c[1], c[2])); const v = a.querySelector('video'); v.muted = true; v.play().catch(() => {}); return; }
  const l = shuffle(eps.filter(e => e.s === +s && scene(e))), src = e => scene(e).match(/src="([^"]+)/)[1]; let i = 0;
  flips = setInterval(() => { const e = l[i++ % l.length], im = new Image(); im.onload = () => { if (a.classList.contains('on')) a.querySelector('img').src = im.src; }; im.src = src(e); }, 650);
};
$('results').addEventListener('pointerover', e => { const a = e.target.closest('.seasons a'); if (a && e.pointerType === 'mouse') playSeason(a); else if (!a) stopSeason(); });
$('results').addEventListener('pointerleave', stopSeason);
$('results').addEventListener('focusin', e => { const a = e.target.closest('.seasons a'); if (a?.matches(':focus-visible')) playSeason(a); else if (!a) stopSeason(); });
// name that episode: an official scene with sound, four episodes to pick from, then what else happens in it
const bigWords = t => norm(t).split(/[^a-z0-9]+/).filter(w => w.length > 3), guessable = VIDEOS.filter(v => { const x = v[2] && byCode(v[2]), say = norm(v[1]); return x && x.about && !/episode|season|throwback/.test(say) && !bigWords(x.title).some(w => say.includes(w)); });
let scenes = [], onAir, streak = 0;
const nextScene = () => { if (!scenes.length) scenes = shuffle(guessable); const v = scenes.pop(), ep = byCode(v[2]); onAir = { v, ep, said: null, picks: shuffle([ep, ...pickSome(eps.filter(e => e !== ep && e.n && Math.abs(e.s - ep.s) < 4 && e.title !== ep.title), 3)]) }; };
const drawGuess = () => {
  if (!onAir) nextScene(); const { v, ep, said, picks } = onAir, right = said === ep, cut = said && ep.cuts.length && pickSome(ep.cuts, 1)[0];
  if (!said || !$('guess').firstChild) $('guess').innerHTML = `<h2>Name that episode</h2><div class="gs"><div>${tube(v)}<p class="say">${esc(v[1])}</p></div><div class="gp"></div></div><p class="via">Scenes play with sound in YouTube's player, from the show's official channels and the networks that air it. <a href="videos/">All the videos</a></p>`;
  $('guess').querySelector('.gp').innerHTML = `<p class="gq"${said ? ' data-told' : ''}>${said ? (right ? `Right! ${streak > 1 ? `That is ${streak} in a row.` : ''}` : `No, that is from “${esc(ep.title)}.”`) : 'Press play, then pick where it is from.'}</p>${said ? '' : `<div class="gb">${picks.map((e, i) => `<button class="btn" data-g="${i}">${esc(e.title)}</button>`).join('')}</div>`}${said ? `<h3><a href="${epHref(ep)}">${code(ep)}: ${esc(ep.title)}</a></h3><p>${esc(ep.about)}</p>${cut ? `<p>Also in this one: <a href="${cutHref(cut)}">${esc(cut.title)}</a>. ${esc(cut.text)}</p>` : ''}<button class="btn" data-g="next">Next scene</button>` : ''}`;
};
document.addEventListener('click', e => {
  const b = e.target.closest('#guess [data-g]'); if (!b) return; const next = b.dataset.g === 'next';
  if (next) nextScene(); else { onAir.said = onAir.picks[b.dataset.g]; streak = onAir.said === onAir.ep ? streak + 1 : 0; }
  drawGuess(); $('guess').querySelector(next ? '.yt button' : '.gp [data-g]').focus({ preventScroll: !next });
});
const drawResults = () => {
  const el = $('results'); el.classList.toggle('home', !query.trim());
  if (!query.trim()) {
    const used = new Set(), facts = pickSome(lore, 40).map(x => [x, pics.lore(x, used)]).filter(f => f[1]).slice(0, 3);
    el.innerHTML = `${PLAY.band()}<div class="band yarn" id="h-story"></div>
    <div class="band shelf"><h2>Cutaways by season</h2><div class="seasons">${seasons.map(seasonCell).join('')}</div></div>
    <div class="band rugs"><h2>Did you know?</h2><ul class="dyk">${facts.map(([x, pic]) => `<li>${pic.clip && pic.exact ? play(pic.clip) : showPic(pic)}<h3>${esc(x.title)}</h3><p>${esc(x.text)}${credit(pic)}</p></li>`).join('')}</ul><a class="btn more" href="#lore">All the lore</a> <a class="btn more" href="#week">This week's picks</a></div>
    <div class="band yarn" id="h-canon"></div>
    <div class="band hall" id="guess"></div>`; drawGuess(); need('home').then(drawLower, () => { for (const id of ['h-story', 'h-canon']) $(id)?.remove(); }); return;
  }
  const full = ready('search'), again = () => { if (view === 'explore' && query.trim()) drawResults(); };
  if (!full) {
    if (!finding) { finding = true; fgLate('find').then(() => { if (!ready('search')) again(); return need('search'); }).then(() => { finding = false; if (el.contains(document.activeElement) || el.querySelector('iframe')) { const b = $('rest'); if (b) b.innerHTML = '<button class="lk" id="all-in">Songs, places, and more are ready. Show them</button>'; } else again(); }, () => { finding = false; if (view === 'explore' && query.trim()) { if ($('rest')) $('rest').textContent = 'Songs, places, and a few more did not load. Check your connection and search again.'; else el.innerHTML = SORRY; } }); }
    if (!fgLate.has('find')) { el.innerHTML = '<h2 role="status">Looking...</h2>'; return; }
  }
  const all = full ? lookup(query) : quickSearch().lookup(query), n = k => all.filter(o => !k || o.kind === k).length; if (tab && !n(tab)) tab = '';
  const hit = all.filter(o => !tab || o.kind === tab), said = full && !tab && findAnswer(query, all);
  el.innerHTML = (full ? '' : '<p id="rest" role="status">Still checking songs, places, and more...</p>') + (said ? answerCard(said) : '') + (all.length ? `<h2 data-told="wait">${all.near ? 'Nothing fits that exactly. These come closest' : all.length === 1 ? 'One match' : `${num(all.length)} matches`}${all.near ? '' : ', best first'}</h2>${all.near ? '<p>Or try the most unusual word you remember, like an object, a job, or a celebrity.</p>' : ''}<div class="tabs">${Object.entries(TABS).filter(([k]) => n(k)).map(([k, t]) => `<button data-tab="${k}" aria-pressed="${k === tab}">${t} (${num(n(k))})</button>`).join('')}</div>
  <ul class="list" style="margin-top:20px">${(used => hit.slice(0, shown).map(o => rows[o.kind](o.x, used)).join(''))(new Set())}</ul>${hit.length > shown ? '<button class="btn" id="more">Show more</button>' : ''}`
    : `<h2 data-told="wait">Nothing fits that yet</h2><p>Try the most unusual word you remember, like an object, a job, or a celebrity.</p>`);
};
// the two parts of the front page whose files come right after it
const drawLower = () => {
  const s = $('h-story'), c = $('h-canon'); if (!s || !c) return;
  s.innerHTML = `<h2>Pull a thread</h2><ul class="dyk">${pickSome(ARCS, 3).map(a => `<li><a href="#story/${a.id}" tabindex="-1" aria-hidden="true">${showPic(arcPic(a))}</a><h3><a href="#story/${a.id}">${esc(a.name)}</a></h3><p>${esc(a.hook)}</p></li>`).join('')}</ul><a class="btn more" href="#story">See how all ${ARCS.length} storylines and themes tie together</a>`;
  c.innerHTML = `<h2>The show versus itself</h2>${pickSome(CANON.clashes.slice(0, 30), 1).map(x => canonBits(kit).clash(x)).join('')}<a class="btn more" href="#canon/conflicts">All ${CANON.clashes.length} canon conflicts</a>`;
};
const setSearch = q => { query = q; tab = ''; shown = 25; $('q').value = q; drawResults(); };
let wait; $('q').addEventListener('input', e => { clearTimeout(wait); wait = setTimeout(() => { query = e.target.value; tab = ''; shown = 25; drawResults(); }, 140); });
$('find').addEventListener('submit', e => { e.preventDefault(); clearTimeout(wait); setSearch($('q').value); $('results').scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' }); });
$('results').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const list = () => $('results').querySelector('ul.list'); if (b.id === 'all-in') { drawResults(); $('results').querySelector('a,button')?.focus({ preventScroll: true }); } else if (b.id === 'more') { const n = list().children.length; shown += 25; drawResults(); list().children[n]?.querySelector('a,button')?.focus(); } else if ('tab' in b.dataset) { tab = b.dataset.tab; shown = 25; drawResults(); $('results').querySelector(`[data-tab="${tab}"]`)?.focus(); } });
// oddly specific cutaways that have a clip: what you might type, and where it goes
const NICHE = [['cat doing eye surgery', '20x1', 'Take your cat to work day'], ['truth or dare with madonna', '18x17', 'Truth or Dare with Madonna'], ['camping with one direction', '14x19', 'One Direction'], ['stewie eats play-doh', '20x6', 'Eating Play-Doh'], ['peter late to normandy', '16x16', 'Late to Normandy'], ['fart balloon animals', '18x12', 'Fart balloon animals'], ['how\'s waldo', '18x2', 'How\'s Waldo'], ['pizza with a new yorker', '16x19', 'Pizza with a New Yorker'], ['russian version of rocky iv', '16x7', 'Russian Rocky IV'], ['toilet that flushes too hard', '16x8', 'High-powered toilet'], ['kid who fights dirty at karate', '18x11', 'Dirty karate fighter'], ['baby\'s first haircut', '20x4', 'Baby\'s first haircut'], ['meg\'s creepy black hole sun smile', '19x6', 'Black Hole Sun'], ['peter as an nfl referee', '20x13', 'NFL referee'], ['jet skiing with chris', '19x1', 'Jet skiing with Chris'], ['chris as a twitch streamer', '21x7', 'Twitch streamer']]
  .map(([say, ep, t]) => ({ say, cut: byCode(ep).cuts.find(c => c.title === t) }));
const niche = shuffle(NICHE);
$('q').placeholder = niche[4].say;
$('quick').innerHTML = niche.slice(0, 4).map(x => `<a href="${cutHref(x.cut)}">${esc(x.say)}</a>`).join('');

// ---- the living room TV ----
// Everything there is a clip or a video of. Known moments, scenes with sound, and the other clips take turns, and nothing comes back until all of it has been on.
let turn = 0, channels = [], idle = 0;
const lineUp = () => {
  const l = shuffle(CLIPS), known = l.filter(c => c[4] && about(c)), piles = [[...known.filter(c => about(c).cut), ...known.filter(c => !about(c).cut)], shuffle(VIDEOS.filter(v => v[2] && byCode(v[2]))).map(film => ({ film })), l.filter(c => !known.includes(c) && (c[3] ? byCode(c[3]) : person.has(c[0])))], out = [];
  for (let i = 0; piles.some(p => p.length > i); i++) for (const p of piles) if (p[i]) out.push(p[i]); return out.reverse();
};
const tune = () => {
  clearTimeout(idle); if (!channels.length) channels = lineUp();
  const c = channels.pop(), busyTv = () => { const r = $('screen').getBoundingClientRect(); return !r.height || $('screen').parentElement.matches(':hover,:focus-within') || r.bottom < 0 || r.top > innerHeight; };
  if (c.film) { // a scene with sound waits for a press, and gives way to the next thing when nobody wants it
    const v = c.film, ep = byCode(v[2]); $('screen').innerHTML = tube(v); $('tvsay').innerHTML = `<h2>${esc(v[1])}</h2><p>Press play to watch this one with sound.</p><p class="meta">From <a href="${epHref(ep)}">${code(ep)}: ${esc(ep.title)}</a></p>`;
    const wait = () => { idle = setTimeout(() => { if ($('screen').querySelector('iframe')) return; if (busyTv() || calm.matches || document.hidden) wait(); else tune(); }, 9000); }; wait(); return;
  }
  const ep = c[3] && byCode(c[3]), who = person.get(c[0]), x = (c[4] && about(c)) || { title: who?.name || ep.title, href: who ? '#who/' + who.slug : epHref(ep), text: c[2] + '.', ep };
  $('screen').innerHTML = reel(c);
  $('tvsay').innerHTML = `<h2><a href="${x.href}">${esc(x.title)}</a></h2><p>${esc(x.text)}</p>${x.ep ? `<p class="meta">${x.ref ? `Spoofs ${esc(x.ref)}${/[?!.]$/.test(x.ref) ? '' : '.'} ` : ''}From <a href="${epHref(x.ep)}">${code(x.ep)}: ${esc(x.ep.title)}</a></p>` : ''}`;
  // each clip plays for about 12 seconds, then the next one comes on, unless someone is reading or using the TV
  const box = $('screen').firstElementChild, v = box.querySelector('video'); let played = 0; v.loop = false;
  v.onended = () => { const busy = busyTv(); played += v.duration || 3; if (played > 12 && !busy && !calm.matches) tune(); else v.play().catch(() => {}); };
  run(box);
};
$('channel').addEventListener('click', () => { $('channel').style.transform = `rotate(${turn += 45}deg)`; tune(); });

// ---- cutaway and reference lists ----
const options = (first, list, now) => `<option value="">${first}</option>` + list.map(([v, t]) => `<option value="${esc(v)}"${String(v) === String(now) ? ' selected' : ''}>${esc(t)}</option>`).join('');
const tellers = Object.entries(cuts.reduce((o, c) => { c.by.forEach(b => o[b] = (o[b] || 0) + 1); return o; }, {})).filter(x => x[1] > 3).sort((a, b) => b[1] - a[1]);
const catalog = (view, title, intro, items, row, picks, hay, first = 's', noun = title.toLowerCase().slice(0, -1)) => {
  const f = { text: '' }; let shown = 24; const el = $('v-' + view);
  const list = () => {
    const w = norm(f.text).split(/\s+/).filter(Boolean), hit = items.filter(x => picks.every(([k, , , test]) => !f[k] || test(x, f[k])) && w.every(t => hay(x).includes(t)));
    el.querySelector('.count').textContent = hit.length ? plural(hit.length, noun).replace('entrys', 'entries') : 'Nothing matches. Clear a filter or try a shorter word.';
    // entries from one episode sit together under its picture, so nothing is shown beside a scene it is not from
    const used = new Set(); el.querySelector('.list').innerHTML = hit.slice(0, shown).map((x, i) => (x.ep && x.ep !== hit[i - 1]?.ep ? `<li class="from">${scene(x.ep)}<h2><a href="${epHref(x.ep)}"><span>${code(x.ep)}</span> ${esc(x.ep.title)}</a></h2></li>` : '') + row(x, used)).join(''); el.querySelector('.more').hidden = hit.length <= shown;
  };
  return season => {
    if (season !== undefined) { for (const p of picks) f[p[0]] = ''; f.text = ''; f[first] = season; shown = 24; }
    el.innerHTML = `<div class="top"><h1>${title}</h1><p>${intro}</p></div><div class="body"><div class="filters">${picks.map(([k, label, opts]) => `<label>${label}<select data-k="${k}">${options(...opts, f[k])}</select></label>`).join('')}<label>Containing<input type="search" data-k="text" value="${esc(f.text)}" autocomplete="off"></label></div><p class="count" role="status"></p><ul class="list${items[0].ep ? ' by-ep' : ''}"></ul><button class="btn more">Show more</button>${VIA}</div>`;
    list();
    el.oninput = e => { if (e.target.dataset.k) { f[e.target.dataset.k] = e.target.value; shown = 24; list(); } };
    el.onclick = e => { if (e.target.matches('.more')) { shown += 24; list(); } };
  };
};
const bySeason = ['s', 'Season', ['All seasons', seasons.filter(s => cuts.some(c => c.ep.s === s)).map(s => [s, 'Season ' + s])], (x, v) => x.ep.s === +v];
const later = make => { let draw; return x => (draw ||= make())(x); }; // a list is put together the first time somebody opens it
const drawCuts = later(() => catalog('cutaways', 'Cutaways', `${num(cuts.length)} cutaway gags from ${eps.filter(e => e.cuts.length).length} episodes, in the order they air.`, cuts, rows.cut, [bySeason, ['by', 'Set up by', ['Anyone', tellers.map(([t, n]) => [t, `${t} (${n})`])], (x, v) => x.by.includes(v)], ['ref', 'Kind', ['Any kind', [['1', 'Spoofs something real']]], x => !!x.ref]], c => c.hay ||= norm([c.title, c.text, c.ref, c.words, c.ep.title].join(' '))));
const drawRefs = later(() => catalog('refs', 'References by episode', `${num(allRefs.length)} movies, shows, songs, books, and real events the show has spoofed, in the order they aired. Looking for one title? <a href="#catalog">See every reference in one list</a>.`, allRefs, rows.ref, [bySeason, ['type', 'Type', ['All types', uniq(allRefs.map(r => r.type)).sort().map(t => [t, t])], (x, v) => x.type === v], ['how', 'Kind', ['Any kind', Object.entries(HOW)], (x, v) => x.how === v]], r => r.hay ||= norm([r.target, ALSO[r.target] || '', r.clue, r.ep.title, r.type, r.ep.code].join(' ')), 's', 'reference'));

// ---- one cutaway, with its clip ----
const drawCut = (at, slug) => {
  const ep = byCode(at || ''), c = ep?.cuts.find(c => cutSlug(c.title) === slug); if (!c) { location.replace('#cutaways'); return; }
  const i = cuts.indexOf(c), prev = cuts[i - 1], next = cuts[i + 1], shot = shotFor(ep, c.title), film = videosIn(ep).find(v => v[3]?.split(';').includes(c.title)), more = ep.cuts.filter(x => x !== c), pic = shot ? reel(shot) : scene(ep, 'original_untouched');
  $('v-cut').innerHTML = `<div class="top pic cutaway"><div><span class="code">Cutaway from ${code(ep)}</span><h1>${esc(c.title)}</h1><p>${esc(c.text)}</p>
  <dl><dt>Episode</dt><dd><a href="${epHref(ep)}">${esc(ep.title)}</a>, ${day(ep.date)}</dd>${c.by.length ? `<dt>Set up by</dt><dd>${c.by.map(whoLink).join(', ')}</dd>` : ''}${c.ref ? `<dt>Spoofs</dt><dd>${esc(c.ref)}</dd>` : ''}</dl></div>
  ${film ? `<figure>${tube(film)}<figcaption>${esc(film[1])}, from the show's official YouTube channel.</figcaption></figure>` : pic ? `<figure>${pic}${shot ? '' : '<figcaption>There is no clip of this cutaway here yet. This is another scene from the same episode.</figcaption>'}</figure>` : ''}</div>
  <div class="body">${more.length ? `<h2>More cutaways from this episode</h2><ul class="list">${(used => more.map(x => rows.cut(x, used)).join(''))(new Set())}</ul>` : ''}
  <div class="turn">${prev ? `<a href="${cutHref(prev)}">Previous: ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="${cutHref(next)}">Next: ${esc(next.title)}</a>` : ''}</div><p class="after">Got a detail wrong? <button type="button" class="lk" data-correct>Submit a correction</button></p></div>`;
  run($('v-cut').querySelector('.vid'));
};

// ---- episodes ----
$('es').innerHTML = options('All seasons', seasons.map(s => [s, 'Season ' + s]));
let epShown = 40;
const drawEps = () => {
  const q = norm($('eq').value), s = $('es').value, w = $('eseen').value, hit = eps.filter(e => (!s || e.s === +s) && (!w || !!store.seen[epId(e)] === (w === 'yes')) && norm(e.title + ' ' + e.writer).includes(q)); drawSeen();
  $('ecount').textContent = hit.length ? plural(hit.length, 'episode') : 'No episode matches that search.';
  $('eps').innerHTML = hit.slice(0, s ? 99 : epShown).map(rows.ep).join('') + (!s && hit.length > epShown ? '<li><span></span><button class="btn" id="emore">Show more</button></li>' : '');
};
$('eq').addEventListener('input', () => { epShown = 40; drawEps(); }); $('es').addEventListener('change', drawEps);
$('eps').addEventListener('click', e => { if (e.target.id === 'emore') { epShown += 60; drawEps(); } });
// ---- which episodes you have watched, kept in this browser ----
store.seen ||= {};
const epId = e => e.s + 'x' + e.n;
const seenBtn = e => `<button class="btn" data-seen="${epId(e)}" aria-pressed="${!!store.seen[epId(e)]}">${store.seen[epId(e)] ? 'Watched' : 'Mark as watched'}</button>`;
document.addEventListener('click', e => {
  const s = e.target.closest('[data-seen]'), q = e.target.closest('[data-epquiz]');
  if (s) { const id = s.dataset.seen; if (store.seen[id]) delete store.seen[id]; else store.seen[id] = 1; save(); s.outerHTML = seenBtn(byCode(id)); document.querySelector(`[data-seen="${id}"]`)?.focus({ preventScroll: true }); if (view === 'episodes') drawSeen(); }
  if (q) startEp(q.dataset.epquiz);
});
const drawSeen = () => {
  const s = $('es').value, l = eps.filter(e => !s || e.s === +s), n = l.filter(e => store.seen[epId(e)]).length;
  $('seen').innerHTML = `<b>You have watched ${n} of ${l.length}${s ? ` in season ${s}` : ''}</b><div class="bar"><i style="width:${n / l.length * 100}%"></i></div>`;
};
// ---- help choosing one ----
const MOODS = [['', 'Anything'], ['cuts', 'Loads of cutaways'], ['spoof', 'A full parody'], ['music', 'Songs and music'], ['lore', 'Deep lore'], ...['Peter', 'Lois', 'Meg', 'Chris', 'Stewie', 'Brian', 'Quagmire', 'Cleveland', 'Joe'].map(n => [n, `A ${n} story`])];
const suits = { '': () => true, cuts: e => e.cuts.length > 9, spoof: e => e.refs.some(r => r.how === 'plot'), music: e => /\b(song|sing|sings|singing|singer|musical|band|broadway)\b/i.test(e.about + ' ' + e.words), lore: e => e.lore.length > 12 };
$('mood').innerHTML = MOODS.map(([v, t]) => `<option value="${v}">${t}</option>`).join('');
let lastPick;
$('pick').addEventListener('click', async () => {
  const m = $('mood').value; await need('lore').catch(() => {}); // the episode notes hold most of the lore it counts
  const fit = suits[m] || (e => e.about.includes(m)), all = eps.filter(e => e.e && fit(e)), fresh = all.filter(e => !store.seen[epId(e)] && e !== lastPick), e = shuffle(fresh.length ? fresh : all)[0], spoof = e.refs.find(r => r.how === 'plot');
  lastPick = e;
  $('picked').innerHTML = `<div class="top pic"><div><span class="code">${code(e)}</span><h2><a href="${epHref(e)}">${esc(e.title)}</a></h2><p>${esc(e.about)}</p><p class="meta">${[spoof && `Parodies ${esc(spoof.target)}`, e.cuts.length && plural(e.cuts.length, 'cutaway'), e.lore.length && plural(e.lore.length, 'lore entry').replace('entrys', 'entries')].filter(Boolean).join(', ')}.${fresh.length ? '' : ' You have watched every match, so this is a rewatch.'}</p><div class="row do">${seenBtn(e)}</div></div>${scene(e, 'original_untouched')}</div>`;
});
$('eseen').addEventListener('change', () => { epShown = 40; drawEps(); });

// long lists start short, with a button that opens the rest
const FIRST = 8, longList = items => `<ul class="facts">${items.slice(0, FIRST).join('')}</ul>${items.length > FIRST + 2 ? `<ul class="facts rest" hidden>${items.slice(FIRST).join('')}</ul><button class="btn all" data-rest>Show all ${items.length}</button>` : items.length > FIRST ? `<ul class="facts rest">${items.slice(FIRST).join('')}</ul>` : ''}`;
document.addEventListener('click', e => { const b = e.target.closest('[data-rest]'); if (!b) return; const u = b.previousElementSibling; u.hidden = false; b.remove(); const h = u.querySelector('h3 a, h2, h3, p'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } });
// places on the town map, for the episode, character, and storyline pages
const spotCards = l => `<ul class="tm-spots">${l.map(({ x, say }) => `<li><a href="#town/${x.slug}">${drawTown.art(x.slug) || showPic(placePic(x))}${esc(x.name)}</a><p>${esc(say)}</p></li>`).join('')}</ul>`;
const placeChips = codes => { const n = new Map(); for (const k of new Set(codes)) for (const { x } of TOWN.inEp(k)) n.set(x, (n.get(x) || 0) + 1); const l = [...n].sort((a, b) => b[1] - a[1]).slice(0, 10); return l.length ? `<h3 class="toon sub">Places these episodes visit</h3><ul class="tm-chips">${l.map(([x, k]) => `<li><a href="#town/${x.slug}">${esc(x.name)}${k > 1 ? ` <span>${k}</span>` : ''}</a></li>`).join('')}</ul>` : ''; };
let epParts; const SOON = { story: 'Getting the story...', notes: 'Getting the references and lore...' }, epHas = (k, ep) => k === 'notes' || k === 'quiz' ? !noteSeason('ep/' + epId(ep)) : ready('ep');
// puts in the parts whose files have come. Somebody already reading further down stays where they are (most browsers see to that themselves).
const fillEp = lost => {
  if (view !== 'ep') return; const { ep, parts } = epParts;
  for (const box of $('v-ep').querySelectorAll('[data-part]')) {
    const k = box.dataset.part, here = epHas(k, ep), sorry = !here && lost === (k === 'notes' || k === 'quiz' ? 'notes' : 'rest'); if (!here && !sorry) continue;
    const next = box.nextElementSibling, was = next && !('overflowAnchor' in document.body.style) && next.getBoundingClientRect().top;
    box.outerHTML = here ? parts[k]() : SOON[k] ? `<div class="soon lost-part" role="alert"><p><b>${k === 'notes' ? 'The references and lore' : 'The story and a few other parts'} did not load.</b> Check your connection, then <button class="lk" onclick="location.reload()">try again</button>.</p></div>` : '';
    if (was && was < 0) scrollBy(0, next.getBoundingClientRect().top - was);
  }
};
const drawEp = (c, sub) => {
  const ep = byCode(c || ''), el = $('v-ep'); if (!ep) { location.replace('#episodes'); return; }
  if (sub === 'quiz') { if (!canQuiz(ep)) { location.replace(epHref(ep)); return; } if (midway()) askEp(epId(ep)); else makeEpQuiz(epId(ep)); location.replace('#trivia'); return; } // #ep/4x1/quiz starts it. Going back skips this address, so it cannot start over by itself
  const i = eps.indexOf(ep), prev = eps[i - 1], next = eps[i + 1], g = gagsIn.get(ep) || [], notes = x => x.eps.length && x.eps.includes(ep);
  const files = people.flatMap(p => p.facts.filter(notes).map(f => ({ p, f })));
  const pic = scene(ep, 'original_untouched'), used = new Set();
  // The page opens on what is already here. These parts need files of their own, so each keeps a place until fillEp puts it in.
  const parts = {
    scenes: () => (l => l.length ? `<h2>Scenes from this episode</h2><ul class="shots wide">${l.map(p => `<li><div class="clip">${showPic(p)}</div></li>`).join('')}</ul>${sceneNote(l)}` : '')(scenePics(epId(ep), esc(ep.title))),
    story: () => storyStrip(ep, kit, used) + threadStrip(epId(ep), kit),
    town: () => (s => s.length ? `<h2>Clips from this episode</h2><ul class="shots wide">${s.map(c => `<li>${play(c)}<p>${esc(c[2])}</p></li>`).join('')}</ul>` : '')(shotsIn(ep).filter(c => !used.has(c[1]) && !ep.cuts.some(x => shotFor(ep, x.title) === c))) + guestStars(ep, kit) + (l => l.length ? `<h2>Where this episode goes</h2>${spotCards(l)}` : '')(TOWN.inEp(epId(ep)).slice(0, 8)),
    songs: () => SONGS.inEp(ep, used),
    notes: () => (ep.refs.length ? `<h2>${plural(ep.refs.length, 'reference')}</h2>${cardGrid(ep.refs.map(r => [pics.refer(ep, r.target, r.clue, used), r]).sort((a, b) => !!(b[0]?.exact || b[0]?.credit) - !!(a[0]?.exact || a[0]?.credit)).map(([p, r]) => card(p, esc(r.target), esc(r.clue))))}` : '') + (ep.lore.length || files.length ? `<h2>Lore from this episode</h2>${cardGrid([...ep.lore.map(x => card(pics.lore(x, used), esc(x.title), esc(x.text))), ...files.map(({ p, f }) => card(pics.fact(p, f, used), `<a href="#who/${p.slug}">${esc(p.name)}</a>`, esc(f.text)))])}` : ''),
    canon: () => (([a, b]) => a.length || b.length ? `<h2>Canon in this episode</h2>${a.map(c => canonBits(kit).clash(c, used)).join('')}${b.length ? cardGrid(b.map(x => canonBits(kit).fact(x, used))) : ''}` : '')(inCanon(ep)),
    quiz: () => canQuiz(ep) ? `<button class="btn go" data-epquiz="${epId(ep)}">Quiz me on this episode</button>` : ''
  };
  epParts = { ep, parts }; const part = k => epHas(k, ep) ? parts[k]() : `<div class="soon" data-part="${k}">${SOON[k] ? `<p>${SOON[k]}</p>` : ''}</div>`;
  el.innerHTML = `<div class="top${pic ? ' pic' : ''}"><div><span class="code">Season ${ep.s}, ${ep.e ? 'episode ' + ep.e : 'special'}</span><h1>${esc(ep.title)}</h1><p>${esc(ep.about)}</p><p class="meta">First aired ${day(ep.date)}${ep.writer ? `. Written by ${esc(ep.writer)}` : ''}. <a href="${link(ep)}">Read the full plot</a></p><div class="row do">${canQuiz(ep) ? parts.quiz() : part('quiz')}${seenBtn(ep)}</div></div>${pic}</div>
  <div class="body picks">${PLAY.popQuiz('ep', ep.s + 'x' + ep.n)}${part('story')}${part('scenes')}${videosIn(ep).length ? `<h2>Longer scenes from this episode</h2>${tubes(videosIn(ep), true)}${TUBE_NOTE}` : ''}${part('town')}
  ${ep.cuts.length ? `<h2>${plural(ep.cuts.length, 'cutaway')}</h2>${cardGrid(ep.cuts.map(c => card(pics.cut(c, used), `<a href="${cutHref(c)}">${esc(c.title)}</a>`, esc(c.text), c.ref ? `<p class="meta">Spoofs ${esc(c.ref)}</p>` : '')))}` : ''}
  ${part('songs')}
  ${part('notes')}
  ${part('canon')}
  ${g.length ? `<h2>Running gags</h2>${cardGrid(g.map(x => { return card(pics.gag(x.g.name, x.note, ep, used), `<a href="#gags/${x.g.i}">${esc(x.g.name)}</a>`, esc(x.note) + '.'); }))}<button class="lk" data-m="${ep.s}x${ep.n}">See these on the gag map</button>` : ''}
  <div class="turn">${prev ? `<a href="${epHref(prev)}">Previous: ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="${epHref(next)}">Next: ${esc(next.title)}</a>` : ''}</div></div>`;
};
$('v-ep').addEventListener('click', e => { if (e.target.dataset.m) location.hash = 'gags/' + e.target.dataset.m; });

// ---- characters ----
const clipsOf = p => shots(p.slug);
// for people nobody has a portrait of: a card with their initials. Never a scene that shows somebody else
const sceneFor = p => pics.plate(p);
const drawPeople = () => {
  if ($('v-characters').innerHTML) return;
  const seen = p => FACE[p.slug] || PIC[p.slug], [a, b] = [people.filter(seen), people.filter(p => !seen(p))];
  $('v-characters').innerHTML = `<div class="top"><h1>Characters</h1><p>${people.length} files on the people, pets, and talking dogs of Quahog. Open one for the details most viewers miss.</p></div>
  <div class="body"><ul class="faces">${a.map(p => `<li><a class="clip" href="#who/${p.slug}" tabindex="-1" aria-hidden="true">${FACE[p.slug] && !FACE[p.slug][4] ? still(faceClip(p.slug)) : faceOf(p.slug)}</a><h2><a href="#who/${p.slug}">${esc(p.name)}</a></h2><p>${esc(p.role)}</p></li>`).join('')}</ul>
  ${VIA}<h2 class="sec">Everyone else</h2>${cardGrid(b.map(p => card(sceneFor(p), `<a href="#who/${p.slug}">${esc(p.name)}</a>`, esc(p.role))))}<p class="after"><a href="#cast">Meet the people who voice them</a> or <a href="#guests">see every guest star</a></p></div>`;
};
const drawWho = slug => {
  const p = person.get(slug); if (!p) { location.replace('#characters'); return; }
  const told = cuts.filter(c => c.by.includes(p.name)), cs = clipsOf(p);
  $('v-who').innerHTML = `<div class="top">${(f => f && `<span class="who-mug" aria-hidden="true">${f}</span>`)(faceOf(slug))}<span class="code">${esc(p.role)}</span><h1>${esc(p.name)}</h1><p>${esc(p.about)}</p></div>
  <div class="body">${PLAY.ownerBox(slug)}${PLAY.popQuiz('who', slug)}${(l => l.length ? `<h2>Watch ${esc(p.name)}</h2>${tubes(shuffle(l).slice(0, 6))}${TUBE_NOTE}` : '')(pics.watch(slug))}<div class="file"><div><h2${pics.watch(slug).length ? ' class="sec"' : ''}>The file on ${esc(p.name)}</h2>${(used => cardGrid(p.facts.map(f => card(pics.about(p, f, used), '', esc(f.text) + (f.eps.length ? ` <a href="${epHref(f.eps[0])}">${code(f.eps[0])}</a>` : ''))), 12))(new Set())}</div>
  <div class="side">${cs.length ? cs.slice(0, pics.watch(slug).length ? 3 : 6).map(loop).join('') : faceOf(slug) || `<div class="clip">${showPic(sceneFor(p))}</div>`}${cs.length ? VIA : ''}<dl>${p.full && p.full !== p.name ? `<dt>Full name</dt><dd>${esc(p.full)}</dd>` : ''}${p.voice ? `<dt>Voice</dt><dd>${esc(p.voice)}</dd>` : ''}${p.first ? `<dt>First episode</dt><dd><a href="${epHref(p.first)}">${esc(p.first.title)}</a></dd>` : ''}${told.length ? `<dt>Cutaways set up</dt><dd>${told.length} in the catalog</dd>` : ''}${PIC[slug]?.[5] ? `<dt>Picture from</dt><dd><a href="${PIC[slug][5]}">${new URL(PIC[slug][5]).host.replace('www.', '')}</a></dd>` : ''}</dl></div></div>
  ${(l => l.length ? `<h2 class="sec">Around town with ${esc(p.name)}</h2>${spotCards(l)}` : '')(TOWN.where(p).slice(0, 8))}${[['Storylines', a => !a.theme], ['Themes', a => a.theme]].map(([head, fits]) => { const l = ARCS.filter(a => fits(a) && a.who.includes(slug)); return l.length ? `<h2 class="sec">${head} with ${esc(p.name)}</h2><ul class="tm-chips">${l.map(a => `<li><a href="#story/${a.id}">${esc(a.name)}</a></li>`).join('')}</ul>` : ''; }).join('')}
  ${(l => l.length ? `<h2 class="sec">Where the show changed its story on ${esc(p.name)}</h2><ul class="tm-chips">${l.map(c => `<li><a href="#canon/conflicts" data-clash="${c.slug}">${esc(c.title)}</a></li>`).join('')}</ul>` : '')(CANON.clashes.filter(c => c.who.includes(slug)))}
  ${told.length ? `<h2 class="sec">Some cutaways ${esc(p.name)} set up</h2><ul class="list">${(used => pickSome(told, 6).map(x => rows.cut(x, used)).join(''))(new Set())}</ul>` : ''}<div class="turn"><a href="#characters">All characters</a><a href="#map/${slug}">See who ${esc(p.name)} knows</a></div></div>`;
  runLoops($('v-who'));
};

// ---- deep lore ----
let cats; const slugOf = c => c.toLowerCase().replace(/[^a-z]+/g, '-');
const loreList = later(() => catalog('lore', 'Lore', `${num(lore.length)} entries on what the show changed, hid, contradicted, or hoped you forgot.`, lore, rows.lore, [['s', 'Season', ['All seasons', seasons.map(s => [s, 'Season ' + s])], (x, v) => x.eps.some(e => e.s === +v)], ['cat', 'Kind', ['Everything', cats.map(c => [c, c])], (x, v) => x.cat === v]], x => x.hay ||= norm([x.title, x.text, x.eps.map(e => e.title + ' ' + e.code).join(' ')].join(' ')), 'cat', 'entry'));
const drawLore = slug => loreList(((cats ||= uniq(lore.map(x => x.cat))).find(c => slugOf(c) === slug) || ''));

// ---- running gags, drawn by gagmap.js ----
// only gags that are about one character get that character's face
const STAR = { 'Peter hurts his knee': 'peter', 'Surfin\' Bird': 'peter', 'Road House': 'peter', 'Peter gets a new job': 'peter', 'Peter\'s bad vehicles': 'peter', 'Cleveland\'s bathtub': 'cleveland', 'Cool Whip': 'stewie', 'Time machine': 'stewie', 'Stewie vs. Lois': 'stewie', '"Whaaa?"': 'chris', '"Giggity"': 'quagmire', '"Shut up, Meg"': 'meg', 'Evil Monkey': 'evil-monkey', Bruce: 'bruce', 'Dr. Hartman': 'hartman', 'Joe gets his legs back': 'joe', 'Brian the writer': 'brian', 'Brian the dad': 'brian', 'Brian\'s habits': 'brian' };
const gags = [];
for (const l of GAGS_RAW.trim().split('\n')) {
  const p = l.split('|');
  if (l[0] === '#') gags.push({ i: gags.length, name: p[0].slice(2), kind: p[1], about: p[2], at: [] });
  else { const [s, e] = p[0].split('x'); gags.at(-1).at.push({ ep: epAt.get(s + '|' + e), note: p[1] }); }
}
for (const g of gags) g.star = STAR[g.name] || '';
const gagsIn = new Map();
for (const g of gags) for (const x of g.at) gagsIn.set(x.ep, [...(gagsIn.get(x.ep) || []), { g, note: x.note }]);
let gagBoard; const gagMap = { draw: at => (gagBoard ||= makeGagMap({ $, eps, epAt, seasons, byCode, epHref, code, esc, num, plural, norm, day, calm, gags, gagsIn, pics, showPic, card, cardGrid, play, tube, reel, run, placeChips, clips: CLIPS })).draw(at) }; // made the first time it is opened, once its file is here

// ---- cast wall and scenery ----
const drawCast = () => {
  $('cast').innerHTML = cast.map(x => `<li><figure><img src="${x.img}" alt="${esc(x.name)}" loading="lazy"><figcaption><span class="toon">${esc(x.name)}</span>${x.roles[0] === x.name ? '' : 'Plays ' + esc(x.roles.join(', ').replace(/\.$/, '')) + '. '}${esc(x.note)}<small><a href="${x.page}">Photo</a>: ${esc(x.by)}, ${x.licUrl ? `<a href="${x.licUrl}">${x.lic}</a>` : x.lic}</small></figcaption></figure></li>`).join('');
};
document.querySelectorAll('[data-art]').forEach(el => { el.innerHTML = ART[el.dataset.art](); });

// a new mix on every visit: a few regulars and more of the smaller characters
const STARS = ['peter', 'lois', 'chris', 'meg', 'stewie', 'brian', 'quagmire', 'cleveland', 'joe'], side = shuffle(Object.keys({ ...FACE, ...PIC }).filter(s => !STARS.includes(s)));
const hung = shuffle([...pickSome(STARS, 1), ...side.slice(0, 4)]).concat(shuffle([...pickSome(STARS, 9), ...side.slice(4)])).filter((s, i, a) => a.indexOf(s) === i);
const regulars = hung.slice(5).filter(s => STARS.includes(s)).slice(0, 2), others = side.slice(4, 6);
$('wall').innerHTML = [...hung.slice(0, 5), ...shuffle([...regulars, ...others])].map(s => `<a href="#who/${s}" title="${esc(person.get(s).name)}">${faceOf(s)}<span>${esc(FACE[s]?.[0] || (s === 'giant-chicken' ? 'Giant Chicken' : /^(Wild|Mayor|Old|Anna|Griffin|Barbershop|The|Dr\.|Mr\.|Mrs\.|Miss|New|Robot|Human|Evil|Terminator|Commander|Quiet|Made|Big|\S+'s) | and | Jr\.?$/.test(person.get(s).name) ? person.get(s).name : person.get(s).name.split(' ')[0])).replace('Tiggyw', 'Tiggy&shy;w')}</span></a>`).join('');

// ---- routing and keys ----
const kit = { byCode, epHref, cutHref, code, esc, plural, still, scene, faceOf, people, person, play, shotFor, calm, placeChips, card, cardGrid, showPic, pics }; // and CANON, from absorb
document.addEventListener('click', e => { const s = e.target.closest('[data-clash]')?.dataset.clash; if (s) setTimeout(() => { const c = $('v-canon').querySelector(`#clash-${s}`) /* an episode page opened before may hold one with the same name */, rest = c?.closest('[hidden]'); if (rest?.matches('.clashes')) { rest.hidden = false; rest.nextElementSibling.remove(); } c?.scrollIntoView(); }, 60); });
let catNow; const CAT = () => catNow ||= makeCatalog(allRefs, cuts, norm);
const PLAY = startPlay({ scene, showPic, esc, plural, shuffle, faceOf, person, people, facts, store, save, calm, clips: CLIPS, playClip: play, epHref, byCode, pickNote, factQ, eps, course: { cuts, refs: allRefs, lore, pics, norm, card, showPic, cutHref, shareRow, site: SITE }, startQuiz: async lv => {
  const go = async b => { if (b) { b.textContent = 'One moment...'; b.disabled = true; } store.level = lv; store.len = '10'; store.range = ''; store.only = ''; store.quiz = null; try { await getHand(); } catch { if (b) drawTrivia(); location.hash = 'trivia'; return; } start(); location.hash = 'trivia'; };
  if (midway()) { askFirst(`${LEVELS[lv]} trivia`, go); toTrivia(); } else await go();
} });
document.addEventListener('click', e => { const b = e.target.closest('button[data-left]'); if (!b) return; const go = () => { Object.assign(store, { level: b.dataset.left, len: '10', range: '', only: 'left', quiz: null }); start(); if (location.hash === '#trivia') scrollTo(0, 0); else location.hash = 'trivia'; }; if (midway()) { askFirst(`${LEVELS[b.dataset.left]} trivia, only what is left`, go); toTrivia(); } else go(); });
const addSongs = () => { SONGS = startSongs({ eps, epAt, clips: CLIPS, videos: VIDEOS, seasons, norm, catalog, esc, code, num, epHref, whoLink, pictured, tube, reel, run, scene, day, card, cardGrid, pics }); }; // once the late files are in
const addOnTv = () => { ONTV = startOnTv({ eps, epAt, seasons, norm, esc, code, num, epHref, cutHref, whoLink, pictured, people, pics, plural }); };
const views = { explore: drawResults, play: (at, sub) => PLAY.draw(at, sub), fake: () => drawFake({ ...kit, cuts, shuffle, cutHref, tube, videosIn, win: PLAY.win, party: PLAY.party }), story: id => drawStory(id, kit), cutaways: drawCuts, cut: drawCut, songs: s => SONGS.draw(s), song: (at, id) => SONGS.one(at, id), ontv: at => ONTV.draw(at), refs: drawRefs, catalog: slug => drawCatalog(slug, { CAT: CAT(), esc, num, plural, pics, showPic, epHref, cutHref, store, save, eps, play }), episodes: drawEps, ep: drawEp, characters: drawPeople, who: drawWho, guests: id => drawGuests(id, kit), lists: id => drawLists(id, { ...kit, gags, arcs: ARCS }), map: slug => drawPeopleMap(slug, { people, person, eps, byCode, epHref, code, esc, plural, faceOf, calm }), town: (slug, room) => drawTown(slug, room, { byCode, epHref, cutHref, code, esc, plural, still, reel, run, scene, longList, calm, people, faceOf, gagsIn, placePic: x => showPic(placePic(x)) }), lore: drawLore, canon: id => drawCanon(id, kit), gags: at => gagMap.draw(at), cast: drawCast, trivia: code => { putAway(); facing = code ? dares().open(code) : null; if (code || asking?.shown || !midway()) asking = null; if (asking) asking.shown = true; /* asked once: the next visit goes on with the old quiz */ drawTrivia(); }, cards: drawCards, week: id => drawWeek(id, { ...kit, cuts, lore, eps, facts, stills: STILLS, tube, reel, run, day, PLAY }), ...(fgScores.on ? { scores: () => fgScores.page($('scores')) } : {}) };
const UNDER = { cut: 'cutaways', song: 'songs', ep: 'episodes', who: 'characters', cast: 'characters' }; // which menu item each inner page lights up
const NAMES = { story: 'Storylines and themes', cutaways: 'Cutaways', songs: 'Songs', ontv: 'On TV in Quahog', refs: 'References by episode', catalog: 'Every reference', episodes: 'Episodes', characters: 'Characters', guests: 'Guest stars', lists: 'The Lists', map: 'Character map', town: 'Map of Quahog', lore: 'Lore', canon: 'Canon', gags: 'Gag map', cast: 'Voice cast', play: 'Play', trivia: 'Trivia', fake: 'Real or Fake Cutaway', scores: 'Leaderboard', cards: 'Flashcards', week: 'This week' };
if (!fgScores.on) document.querySelectorAll('[href="#scores"]').forEach(a => a.remove());
// ---- header menus: one open at a time ----
const menus = [...document.querySelectorAll('.menu > button')];
const shut = (but = null) => menus.forEach(b => { if (b !== but) { b.setAttribute('aria-expanded', 'false'); b.nextElementSibling.hidden = true; } });
menus.forEach(b => {
  b.onclick = () => { shut(b); const open = b.nextElementSibling.hidden; b.nextElementSibling.hidden = !open; b.setAttribute('aria-expanded', open); const m = b.nextElementSibling; m.style.marginRight = ''; const off = m.getBoundingClientRect().left; if (open && off < 8 && getComputedStyle(m).right !== 'auto' && !phone()) m.style.marginRight = off - 8 + 'px'; };
  b.parentElement.addEventListener('focusout', e => { if (e.relatedTarget && !b.parentElement.contains(e.relatedTarget)) shut(); });
  b.parentElement.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !b.nextElementSibling.hidden) { shut(); b.focus(); }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return; e.preventDefault(); if (b.nextElementSibling.hidden) b.onclick();
    const all = [...b.nextElementSibling.querySelectorAll('a,button')], n = all.indexOf(document.activeElement); all[(n + (e.key === 'ArrowDown' ? 1 : n < 0 ? 0 : -1) + all.length) % all.length].focus();
  });
});
document.addEventListener('pointerdown', e => { if (!e.target.closest('.menu')) shut(); });

let SONGS, ONTV, view, waiting = '';
const SORRY = '<h2 role="alert">Part of the site did not load</h2><p>Check your connection, then <button class="lk" onclick="location.reload()">try again</button>.</p>';
// need(page) gets everything a page uses, then puts it to work. Which files those are is written beside them near the end of index.html.
// A page can start before the trivia questions are here: QUIZ lists the ones that cannot, and the rest fill in their question when it comes.
const QUIZ = /^((quiz|play|trivia|cards|search|week)\b)/, breathe = () => new Promise(ok => { const c = new MessageChannel(); c.port1.onmessage = ok; c.port2.postMessage(0); });
const here = { songs: () => typeof SONGS_RAW !== 'undefined' && typeof startSongs !== 'undefined', ontv: () => typeof ONTV_RAW !== 'undefined' && typeof startOnTv !== 'undefined', stories: () => ![typeof STORIES_1_RAW, typeof STORIES_2_RAW, typeof STORIES_3_RAW, typeof STORIES_4_RAW, typeof readStories].includes('undefined') };
const did = {}, done = {}, once = (k, here, f) => here ? did[k] ||= f() : null;
const absorb = page => Promise.all([ // files that have to be worked into what is already here, each one time
  once('canon', typeof readCanon !== 'undefined', async () => { kit.CANON = CANON = readCanon(byCode); done.canon = true; }),
  once('notes', typeof NOTES_RAW !== 'undefined', async () => { await breathe(); addNotes(); channels = []; done.notes = true; }),
  once('songs', here.songs(), async () => { addSongs(); done.songs = true; }),
  once('ontv', here.ontv(), async () => { addOnTv(); done.ontv = true; }),
  once('stories', here.stories(), async () => { readStories(); done.stories = true; }),
  QUIZ.test(page) && once('quiz', fgLate.has('quiz'), async () => {
    for (const f of fgLate.deal) { await breathe(); addHand(+f.slice(5)); } for (const x of readFacts()) facts.push(x); await breathe();
    for (let t = performance.now(), l = PLAY.learn(); !l.next().done;) if (performance.now() - t > 30) { await breathe(); t = performance.now(); }
    done.quiz = true;
  })
]);
const ready = page => fgLate.has(page) && (done.canon || typeof readCanon === 'undefined') && (done.notes || typeof NOTES_RAW === 'undefined') && (done.songs || !here.songs()) && (done.ontv || !here.ontv()) && (done.stories || !here.stories()) && (done.quiz || !QUIZ.test(page)) && !noteSeason(page);
const need = async page => { if (ready(page)) return; await Promise.all([fgLate(page), QUIZ.test(page) && fgLate('quiz'), getNotes(page)]); await absorb(page); };
// Some pages open before all of their files are here. An episode page fills in its parts as they come, trivia needs only a few of the questions to start, and a dare says what it is while its questions come.
const dareAt = page => page.startsWith('trivia/') && page.slice(7), knows = code => fgLate.has('trivia') && fgLate.has('dare-where') && !!dares().files(code);
const epQuizAt = page => /^ep\/\w+\/quiz$/.test(page), sketch = page => dareAt(page) ? knows(dareAt(page)) : page === 'trivia' ? !store.quiz || fgLate.has('trivia') : epQuizAt(page) ? !noteSeason(page) : /^ep\b/.test(page);
const toOpen = page => dareAt(page) ? Promise.all([fgLate('trivia'), fgLate('dare-where')]).then(() => knows(dareAt(page)) || need(page), () => need(page)) : page === 'trivia' ? fgLate('trivia') : epQuizAt(page) ? getNotes(page) : need(page);
// what is needed first comes first, and the rest after it, so they do not slow each other down
const finish = async page => {
  if (dareAt(page)) { await getDare(dareAt(page)); dareIn(dareAt(page)); }
  if (/^trivia\b/.test(page)) { await fgLate('trivia'); const l = [...fgLate.deal]; for (let n = 1; l.length; n = 3) await Promise.all(l.splice(0, n).map(f => fgLate(f))); }
  else if (/^ep\//.test(page)) await getNotes(page).then(() => fillEp(), () => { if (location.hash.startsWith('#' + page)) fillEp('notes'); });
  await need(page.split('/')[0]);
};
let finishing = Promise.resolve();
let place = 0, goTo = 0; // this page's place in the history, and how far down to open the next one
const soon = f => window.requestIdleCallback ? requestIdleCallback(f) : setTimeout(f, 30);
const route = () => {
  let rest, sub; [view, rest, sub] = location.hash.slice(1).split('/'); if (!Object.hasOwn(views, view)) view = 'explore'; const at = location.hash, page = rest ? view + '/' + rest + (sub === 'quiz' ? '/quiz' : '') : view, early = (page === 'trivia' && putAway(), !ready(page) && sketch(page)), open = view === 'explore' || early || ready(page);
  for (const v in views) $('v-' + v).hidden = v !== view;
  document.querySelectorAll('nav a').forEach(a => { if (a.hash === '#' + (UNDER[view] || view) && !/^#play\/(account|profile|friends)/.test(location.hash)) { a.setAttribute('aria-current', 'page'); } else a.removeAttribute('aria-current'); });
  $('wait').hidden = open; if (!open && waiting !== at) { $('wait').innerHTML = 'One moment...'; setTimeout(() => { if (waiting === at && !$('wait').hidden) $('wait').innerHTML = 'Still loading. A slow connection can take a minute.'; }, 10000); }
  if (arrived) shut(); document.querySelectorAll('video').forEach(v => v.pause()); document.querySelectorAll('iframe').forEach(f => f.remove());
  if (!open) { for (const v in views) $('v-' + v).hidden = true; scrollTo(0, 0); if (waiting !== at) { waiting = at; const mine = () => waiting === at && location.hash === at; toOpen(page).then(() => { if (mine()) { waiting = ''; route(); } }, () => { if (mine()) { waiting = ''; $('wait').innerHTML = SORRY; } }); } return; }
  waiting = '';
  $('play-h').hidden = !rest || rest === 'clam' || at === '#play/course'; stopSeason(); views[view](rest, sub); if (location.hash !== at) return; // an address that does not exist was sent on, and gets drawn on its own
  shorten(rest);
  if (view === 'explore') run($('screen').querySelector('.vid'));
  const name = view === 'ep' ? byCode(rest || '')?.title : view === 'cut' ? byCode(rest || '')?.cuts.find(c => cutSlug(c.title) === sub)?.title : view === 'song' ? SONGS.find(rest, sub)?.title : view === 'who' ? person.get(rest)?.name : (view === 'story' && ARCS.find(a => a.id === rest)?.name) || (view === 'town' && (TOWN.by.get(rest) || TOWN.AWAY.find(a => a.slug === rest))?.name) || (view === 'catalog' && CAT().by.get(rest)?.name) || (view === 'ontv' && (ONTV.find(rest)?.name || (Object.hasOwn(ONTV_KINDS, rest || '') && ONTV_KINDS[rest][0] + ' on TV in Quahog'))) || (view === 'guests' && guestData(kit).bySlug.get(rest)?.name) || (view === 'lists' && topLists(kit).find(l => l.id === rest)?.title) || NAMES[view];
  document.title = name ? name + ' - Family Guy Study Guide' : 'Family Guy Clips, Lore, References, and Cutaways | Family Guy Study Guide'; scrollTo(0, 1); scrollTo(0, 0); /* Chrome is about to jump to the box named like the page (#play, #cards), and only a scroll that moves stops it */ PLAY.visit(view, rest, sub); if (goTo) { scrollTo(0, goTo); goTo = 0; }
  if (early && !epQuizAt(page)) finishing = finish(page).then(() => { if (view === 'ep') fillEp(); if ($('tally-in')) $('tally-in').outerHTML = PLAY.tallyBox(); }, () => { if (view === 'ep') fillEp('rest'); });
  if (document.querySelector('main > section:not([hidden]) [data-wait]')) finishing.then(() => need('quiz')).then(PLAY.fill, PLAY.fill);
  // after a link is followed, the keyboard and screen readers start at the new page, not back at the menu
  if (arrived && !$('main').contains(document.activeElement?.offsetParent ? document.activeElement : null)) $('main').focus({ preventScroll: true }); arrived = false;
};
let arrived = false;
// on a phone, the button that comes after an answer can land below the screen, so it is brought up just far enough to see
const phone = () => matchMedia('(max-width:760px)').matches;
// and a long introduction there shows two lines, with a button for the rest, so the page itself starts on the first screen
const brief = p => {
  if (!p || !phone() || p.classList.contains('brief')) return;
  p.classList.add('brief'); const note = p.parentElement.querySelector(':scope > .tl-note'); if (!note && p.scrollHeight <= p.clientHeight + 2) return p.classList.remove('brief');
  const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', 'More about this page'); b.innerHTML = '<span>More</span>';
  b.onclick = () => { p.classList.remove('brief'); b.remove(); p.tabIndex = -1; p.focus({ preventScroll: true }); }; p.append(b);
};
const shorten = rest => { if (!rest || rest === 'course' || view === 'guests' || view === 'canon' || view === 'ontv') brief($('v-' + view).querySelector('.top h1 + p:not(.pm-say), .st-head h1 + p')); };
document.addEventListener('focusin', e => { if (phone() && e.target.matches('#next,[data-next],[data-more],[data-on],[data-fake="next"]')) e.target.scrollIntoView({ block: 'nearest' }); });
// a game on a phone fills the screen: its board starts at the top, long directions show two lines, and the result of an answer comes into view
const board = st => {
  const end = phone() && !!st.querySelector('.end'); st.classList.toggle('ended', end); // the end of a game (endBox in playground.js) is a page to read, not a board
  const on = phone() && !document.documentElement.dataset.room && (!end || !!st.querySelector('.mem')) && !!st.querySelector('.ans,.mem,.guess,[data-check],[data-next],[data-more],[data-on],[data-fake="real"],[data-fake="next"],#type,#flip,#got'); st.classList.toggle('live', on); if (!on) return;
  if (st.querySelector('.mem,.guess,[data-check]')) brief(st.querySelector('h2 + p:not(.end p), .spread + p')); scrollBy(0, st.getBoundingClientRect().top);
  const said = st.querySelector('.card [data-told]'), row = said && st.querySelector('.row:has(> .btn.go)'); if (!row) return;
  const r = said.getBoundingClientRect(); scrollBy(0, Math.max(0, Math.min(r.top - 8, r.bottom + 12 - innerHeight + row.offsetHeight)));
};
for (const id of ['play', 'trivia', 'fake', 'cards']) new MutationObserver(() => board($(id))).observe($(id), { childList: true });
document.querySelector('.skip').addEventListener('click', e => { e.preventDefault(); $('main').focus(); });
// progress that arrives from another device, or from another tab on this one
const adopt = s => { for (const k of ['box', 'best', 'seen', 'caught', 'asked', 'askedN', 'board', 'nick']) if (s[k] !== undefined) store[k] = s[k]; else if (k === 'nick') delete store.nick; else store[k] = k === 'askedN' ? 0 : k === 'board' ? [] : {}; if (view !== 'trivia' && s.quiz !== undefined) store.quiz = s.quiz; /* a quiz going in another tab stays whole when this one saves */ PLAY.adopt(s.play || {});
  // redraw what is showing, without counting it as a visit, jumping to the top, or taking away a name being typed or a scene being watched
  if (((view === 'play' && $('wait').hidden && !PLAY.busy()) || view === 'explore') && !document.activeElement?.closest('#play form') && !document.querySelector('#results iframe')) { const at = location.hash.slice(1).split('/').slice(1); views[view](...at); shorten(at[0]); } };
addEventListener('storage', e => { if (e.key === KEY && !e.newValue) location.reload(); /* signed out in another tab: this one must not write the old progress back */ else if (e.newValue) try { if (e.key === KEY) adopt(JSON.parse(e.newValue)); else if (e.key === 'fg-real-or-fake' && fgLate.has('fake')) Object.assign(fakeRec, JSON.parse(e.newValue)); } catch { /* keep what this tab has */ } });
history.scrollRestoration = 'manual'; // every page opens at its top, except that Back and Forward return to where you were on it
const spots = new Map(), mark = () => { place = history.state?.spot || 0; if (!place) history.replaceState({ ...history.state, spot: place = Date.now() + Math.random() }, ''); };
mark(); addEventListener('scroll', () => { if (!goTo) spots.set(place, scrollY); }, { passive: true });
addEventListener('hashchange', () => { arrived = true; mark(); goTo = spots.get(place) || 0; route(); });
addEventListener('keydown', e => {
  if (!$('wait').hidden || e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.target.matches('input,select,a,nav button')) return;
  if (view === 'cards') {
    if (e.key === ' ' && !flipped && !e.target.closest?.('button:not(#flip),dialog,[role=button]')) { e.preventDefault(); flip(); }
    else if (flipped && (e.key === '1' || e.key === '2')) grade(e.key === '2');
  } else if (view === 'trivia' && !facing && !asking && store.quiz && store.quiz.i < store.quiz.qs.length && /^[1-4]$/.test(e.key)) answer(+e.key - 1);
});
// pointing at a link or pressing it starts on that page's files, and once the front page has settled the rest are put in the browser's cache
for (const on of ['pointerover', 'pointerdown', 'focusin']) document.addEventListener(on, e => { const a = e.target.closest?.('a[href^="#"]'), page = a && a.getAttribute('href').slice(1).split('/').slice(0, 2).join('/'); if (page && Object.hasOwn(views, page.split('/')[0]) && page !== 'explore' && !(on === 'pointerover' && e.pointerType !== 'mouse')) (page === 'trivia' ? fgLate(page).then(() => fgLate(fgLate.deal[0])) : /^ep\//.test(page) ? getNotes(page) : need(page)).catch(() => {}); }, { passive: true });
if (!navigator.connection?.saveData) { const later = () => { for (const t of ['pointerdown', 'keydown']) removeEventListener(t, later); setTimeout(() => finishing.then(() => soon(fgLate.ahead)), 1500); }; for (const t of ['pointerdown', 'keydown']) addEventListener(t, later, { passive: true }); }
tune(); route(); fgLate.live = true; if ($('q').value.trim()) setSearch($('q').value); /* typed while the page was still loading */ if (window.fgAccount) fgAccount.onNick = nameIt; window.fgAccount?.start(d => { if (d.fake && fgLate.has('fake')) Object.assign(fakeRec, d.fake); adopt(d.s || {}); }); startEggs({ $, esc, calm, tube, cutHref, epHref, byCode, gags, people, niche, lore, pickSome, cuts, videos: VIDEOS });
}
