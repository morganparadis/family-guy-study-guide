// The question bank. The game asks only the hand-written questions in data/facts.js (FACTS_RAW, levels 2 and 3),
// data/hard.js (HARD_RAW, levels 4 and 5), and data/quiz-*.js (MORE_RAW, all levels): question | right answer~other spellings | wrong; wrong; wrong | level | detail.
// Nothing is generated here. This file reads those two lists as they are when the game starts, works out what
// each question is about (characters, seasons, episodes, places), and picks which one to ask next.
// Plain math and strings, so it also runs in Node for checking.
export const Q_MAX = 92, OPT_MAX = 28;   // what fits on the arches: question and answer lengths
export const LEVELS = { 2: 'Regular', 3: 'Superfan', 4: 'Obsessed', 5: 'Freakin\' impossible' };
const norm = s => { s = String(s).toLowerCase(); if (/[^\x00-\x7f]/.test(s)) s = s.normalize('NFD').replace(/[\u0300-\u036f\u2019]/g, ''); return s.includes("'") ? s.replace(/'/g, '') : s; };
const flat = s => norm(s).replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
const dot = s => /[.!?]["')]?$/.test(s) ? s : s + '.';
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export const seeded = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h | 0; };
export const seenKey = id => (hash(id) >>> 0).toString(36);   // the short name a question is remembered by in the saved game
const shuffle = (a, rnd) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// words in a question that point at a place whose name is rarely said in full
const WORDS = { clam: 'drunken clam', brewery: 'pawtucket brewery|brewery', school: 'james woods high|high school', hospital: 'hospital', pharmacy: 'pharmacy', church: 'church', police: 'police station', court: 'courthouse|courtroom', cityhall: 'city hall', airport: 'airport', news: 'channel 5|newsroom|news desk', burger: 'mcburgertown', cemetery: 'cemetery', harbor: 'harbor', bowling: 'bowling alley', mansion: 'pewterschmidt mansion|mansion', zoo: 'zoo', library: 'library', museum: 'museum', mall: 'mall' };

// Thousands of questions times hundreds of names is slow, so names are looked up by their first word, and only those are compared in full.
// bankSteps hands the work out in small pieces for a quiet moment; makeBank does it all at once.
const byWord = (list, wordsOf) => { const at = new Map(); list.forEach((x, i) => { for (const w of wordsOf(x)) at.has(w) ? at.get(w).add(i) : at.set(w, new Set([i])); });
  return words => { const l = new Set(at.get('')); for (const w of words) { const s = at.get(w); if (s) for (const i of s) l.add(i); } return [...l].sort((a, b) => a - b).map(i => list[i]); }; };
export const makeBank = d => { const steps = bankSteps(d); for (;;) { const r = steps.next(); if (r.done) return r.value; } };
export const bankSteps = function* (d) {
  const lines = s => String(s || '').trim().split('\n').filter(l => l.trim() && !/^\s*(\/\/|#)/.test(l));
  // ---- what a question can be about ----
  const eps = (d.EPISODES || []).map(([s, e, title]) => ({ s, e, title, key: s + 'x' + e, f: flat(title || '') })).filter(e => e.title);
  const people = []; for (const l of String(d.CHARACTERS_RAW || '').split('\n')) if (l[0] === '#') { const [slug, name] = l.slice(2).split('|'); if (!slug || !name) continue;
    const one = slug.split('-').length === 1 && name.split(/\s+/).find(w => norm(w) === slug), alias = [...new Set([name, one].filter(Boolean))];
    people.push({ slug, name, first: alias.map(n => /^[A-Za-z]+/.exec(n)?.[0] || ''), re: new RegExp('(^|[^A-Za-z])(' + alias.map(esc).join('|') + ')(?![A-Za-z])') }); }
  const places = (d.PLACES || []).map(p => { const names = [p.name, p.label, p.short].filter(Boolean).map(n => flat(n).replace(/^the /, '')); return { slug: p.slug, name: p.name, names, words: [...names, ...(WORDS[p.slug] || '').split('|').filter(Boolean)] }; });
  const placeOf = answer => { const a = flat(answer).replace(/^the /, ''); return places.find(p => p.names.includes(a)) || null; };

  const whoFor = byWord(people, p => p.first), epFor = byWord(eps.filter(e => e.f.length > 5), e => [e.f.split(' ')[0]]), spotFor = byWord(places, p => p.words.map(w => w.split(' ')[0]));

  // ---- the questions, word for word from the two lists ----
  const items = [], byId = new Map(), common = new Map(); // common: how many questions have each word
  const read = function* (raw, from) { let n = 0; for (const l of lines(raw)) { if (++n % 40 === 0) yield;
    const [q, ans, wrong, level, extra, reasons = ''] = l.split('|').map(x => (x || '').trim()); if (!q || !ans) continue;
    const spell = ans.split('~').map(x => x.trim()).filter(Boolean), a = spell[0], taken = new Set(spell.map(flat)), opts = [], told = reasons.split(';;').map(x => x.trim()), notes = {};
    (wrong || '').split(';').forEach((w, i) => { if (told[i]) notes[w.trim()] = told[i]; }); // column 6: why each wrong answer is wrong
    for (const w of (wrong || '').split(';').map(x => x.trim()).filter(Boolean)) { const k = flat(w); if (!taken.has(k)) { taken.add(k); opts.push(w); } } // a wrong answer may not be another spelling of the right one, or come twice
    const id = 'fact:' + q; if (opts.length < 1 || byId.has(id)) continue;
    const lv = Math.max(1, Math.min(5, Math.round(+level) || (from === 'hard' ? 4 : 2))), text = q + ' ' + a + ' ' + extra, f = ' ' + flat(text) + ' ';
    const words = new Set(f.split(' ')), who = whoFor(new Set(text.match(/[A-Za-z]+/g))).filter(p => p.re.test(text)).map(p => p.slug), mine = text.includes('"') ? epFor(words).filter(e => f.includes(' ' + e.f + ' ')) : [];
    const seasons = new Set(mine.map(e => e.s)); for (const m of text.matchAll(/\bseason (\d{1,2})\b/gi)) seasons.add(+m[1]);
    const at = placeOf(a), near = spotFor(words).filter(p => p === at || p.words.some(w => f.includes(' ' + w + ' '))).map(p => p.slug); if (at && !near.includes(at.slug)) { near.push(at.slug); near.sort((x, y) => places.findIndex(p => p.slug === x) - places.findIndex(p => p.slug === y)); }
    const topic = at ? 'Places' : /\b(voic(e|es|ed|ing)|actor|actress|writer|wrote|written|directed|creator|created|composer|network|aired|emmy)\b/i.test(text) ? 'Behind the scenes' : mine.length ? 'Episodes' : who.length ? 'Characters' : 'Show facts';
    const it = { id, key: id, seen: seenKey(id), kind: 'fact', own: true, from, level: lv, topic, q, a, wrong: opts.slice(0, 3), extra, notes, who, seasons: [...seasons], eps: mine.map(e => e.key), named: mine.filter(e => (q + ' ' + extra).split('"').some(x => flat(x) === e.f)).map(e => e.key), places: near, place: at ? at.slug : '',
      short: q.length <= Q_MAX && a.length <= OPT_MAX && opts.slice(0, 3).every(o => o.length <= OPT_MAX), link: mine[0] ? '../#ep/' + mine[0].key : at ? '../#town/' + at.slug : who[0] ? '../#who/' + who[0] : '../#cards' };
    items.push(it); byId.set(id, it); for (const w of words) common.set(w, (common.get(w) || 0) + 1);
  } };
  yield* read(d.FACTS_RAW, 'facts'); yield* read(d.HARD_RAW, 'hard'); yield* read(d.MORE_RAW || '', 'more');

  const make = (it, rnd = Math.random) => {
    if (typeof it === 'string') it = byId.get(it); if (!it) return null;
    const options = shuffle([it.a, ...it.wrong], rnd);
    return { id: it.id, q: it.q, options, answer: options.indexOf(it.a), why: it.extra ? `${dot(it.a)} ${dot(it.extra)}` : `The answer is ${dot(it.a)}`, reason: it.extra ? dot(it.extra) : '', notes: options.map(o => it.notes[o] || ''), link: it.link, level: it.level, kind: 'fact', topic: it.topic, short: it.short, own: true, ep: it.eps[0] || '', season: it.seasons[0] || 0, place: it.place };
  };
  // what `about` means: a season number, an episode (3x12), a character slug, or a place slug (a few slugs are both)
  const person = new Set(people.map(p => p.slug)), spot = new Set(places.map(p => p.slug));
  const aboutKind = a => a == null || a === '' ? '' : /^\d+x\d+$/.test(String(a)) ? 'episode' : /^\d+$/.test(String(a)) ? 'season' : person.has(a) && spot.has(a) ? 'both' : person.has(a) ? 'who' : spot.has(a) ? 'place' : 'none';
  // asked about somebody, somewhere, or an episode, and the answer is that very thing: no question at all, unless the question or a wrong answer names it too
  const tells = (it, a) => { const t = [...people.filter(p => p.slug === a).map(p => ({ re: p.re, all: flat(p.name) })), ...eps.filter(e => e.key === a).map(e => ({ all: e.f }))]; if (it.place && it.place === a) return true;
    const ans = flat(it.a).replace(/^the /, ''); return t.some(x => (x.re?.test(it.a) || ans && (' ' + x.all + ' ').includes(' ' + ans + ' ')) && ![it.q.replace(/"[^"]*"/g, ' '), ...it.wrong].some(w => x.re?.test(w))); };
  const isAbout = (it, a) => subject(it, a) && !tells(it, a);
  const subject = (it, a) => { const k = aboutKind(a); return k === 'episode' ? it.named.includes(a) : k === 'season' ? it.seasons.includes(+a) : (k === 'who' || k === 'both') && it.who.includes(a) || (k === 'place' || k === 'both') && it.places.includes(a); };
  const about = a => items.filter(it => isAbout(it, String(a)));
  return { items, byId, common, make, about, aboutKind, isAbout, people, places, eps, kinds: ['fact'], topics: [...new Set(items.map(it => it.topic))], size: items.length };
};

// ---- which question comes next ----
// seen: { [seenKey]: turn number } kept in the saved game, so the whole set goes round before anything repeats.
// A narrow request (level, about, kind) is widened in this order: topic, neighboring level, missed questions due
// for review, then whatever was seen longest ago. It returns null only when there are no questions at all.
const PLACE_KINDS = ['where', 'place', 'places'];
// before: ids missed on earlier visits. A question never comes back on the visit it was asked.
// Two questions can be about the same moment in different words, and that feels like a repeat. The rarer the words they share, the closer they are.
const SMALL = new Set('the and for his her him she they them that this with what which who whom whose does did was were has had have from into when where how why season episode one about after before says say get gets not but out all any name'.split(' '));
const makeKin = (items, df) => {
  const bags = new Map(), bag = it => { let b = bags.get(it); if (!b) bags.set(it, b = new Set(flat(`${it.q} ${it.a} ${it.extra}`).split(' ').filter(w => w.length > 2 && !SMALL.has(w)))); return b; };
  const weigh = w => Math.log(items.length / (1 + (df.get(w) || 0))) ** 2, size = b => { let n = 0; for (const w of b) n += weigh(w); return Math.sqrt(n) || 1; };
  return (a, b) => { const x = bag(a), y = bag(b); let n = 0; for (const w of x) if (y.has(w)) n += weigh(w); return n / (size(x) * size(y)) > .42; };
};
export const makeSession = (bank, rnd = Math.random, seen = {}, saved = () => {}, before = []) => {
  const missed = before.filter(id => bank.byId.has(id)).map((id, i) => ({ id, due: 8 + i * 6 })), now = new Set(); let turn = 0, count = 0;
  for (const k of Object.keys(seen)) turn = Math.max(turn, seen[k]);
  { const live = new Set(bank.items.map(it => it.seen)); for (const k of Object.keys(seen)) if (!live.has(k)) delete seen[k]; } // questions that were rewritten or removed are forgotten
  const mark = it => { last.push(it); if (last.length > 60) last.shift(); seen[it.seen] = ++turn; now.add(it.id); saved(); };
  const kin = makeKin(bank.items, bank.common), last = bank.items.filter(it => seen[it.seen]).sort((a, b) => seen[b.seen] - seen[a.seen]).slice(0, 60).reverse(); // the newest ones asked, this visit and before
  const near = it => last.some((x, i) => x !== it && (i > last.length - 15 && flat(x.a) === flat(it.a) || kin(x, it)));
  const pickOf = list => { let it; for (let i = 0; i < 12; i++) { it = list[Math.floor(rnd() * list.length)]; if (!near(it)) break; } return it; };
  return {
    seen, missed, asked: { delete: key => { const it = bank.byId.get(key); if (it) { delete seen[it.seen]; now.delete(it.id); saved(); } } },
    shown(id) { const it = bank.byId.get(id); if (it && !now.has(id)) mark(it); const i = missed.findIndex(m => m.id === id); if (i >= 0) missed.splice(i, 1); }, // asked some other way, such as the daily run
    next(opts = {}) {
      if (!bank.items.length) return null;
      const level = Math.max(2, Math.min(5, Math.round(+opts.level || 2))), avoid = new Set(opts.avoid ? [...opts.avoid] : []);
      const kinds = opts.kind ? [].concat(opts.kind).map(k => String(k).toLowerCase()) : null, wantPlace = !!kinds && kinds.some(k => PLACE_KINDS.includes(k)), topics = kinds ? kinds.filter(k => bank.topics.some(t => t.toLowerCase() === k)) : [];
      const ak = bank.aboutKind(opts.about), byAbout = !!ak && ak !== 'none', narrow = byAbout || wantPlace || topics.length > 0;
      const onTopic = it => (!byAbout || bank.isAbout(it, String(opts.about))) && (wantPlace ? it.topic === 'Places' : !topics.length || topics.includes(it.topic.toLowerCase()));
      const rest = bank.items.filter(it => !avoid.has(it.id) && !avoid.has(it.a) && (!opts.only || opts.only.has(it.id))), unasked = rest.filter(it => !now.has(it.id)), base = unasked.length ? unasked : rest, pool = opts.short ? base.filter(it => it.short) : base;
      if (opts.only && !(unasked.length && pool.length)) return null; // a set of ids to choose from: null once they have all been asked on this visit
      const use = pool.length ? pool : base.length ? base : bank.items; // never empty-handed: a long question goes on a card instead
      const fresh = it => !(it.seen in seen); count++;
      const give = (it, how) => { const q = bank.make(it, rnd); mark(it); if (how) q[how] = true; if (narrow && !onTopic(it)) q.loose = true; return q; };
      if (opts.stay && byAbout) { // stay on the subject: new questions first (a card takes the long ones, which do not fit on the arches), then the nearest level, then whatever was asked longest ago. Null when the subject has run out.
        const on = rest.filter(it => onTopic(it) && (!opts.short || it.short)), cost = it => (now.has(it.id) ? 1e7 : 0) + (seen[it.seen] ? 1e5 + seen[it.seen] * 10 : 0) + Math.abs(it.level - level) + (!opts.short && it.short ? 3 : 0) + rnd() * .9; let got = null, low = 1e12;
        for (const it of on) { const c = cost(it); if (c < low) { low = c; got = it; } } return got && give(got);
      }
      // a missed question waits until there is nothing new left to ask: coming back sooner, it only looked like a repeat
      // 1. the request as asked   2. any topic, same level   3. neighboring levels, on topic first
      let list = use.filter(it => it.level === level && fresh(it) && onTopic(it)); if (list.length) return give(pickOf(list));
      if (narrow) { list = use.filter(it => it.level === level && fresh(it)); if (list.length) return give(pickOf(list)); }
      for (let far = 1; far < 5; far++) for (const on of narrow ? [true, false] : [false]) { list = use.filter(it => Math.abs(it.level - level) === far && fresh(it) && (!on || onTopic(it))); if (list.length) return give(pickOf(list)); }
      // 4. a missed question that is due   5. the one seen longest ago, nearest the request first
      const late = missed.findIndex(m => m.due <= count && bank.byId.has(m.id) && use.includes(bank.byId.get(m.id)));
      if (late >= 0) return give(bank.byId.get(missed.splice(late, 1)[0].id), 'again');
      const rank = it => (seen[it.seen] || 0) + (onTopic(it) ? 0 : 1e9) + Math.abs(it.level - level) * 1e10; let best = use[0];
      for (const it of use) if (rank(it) < rank(best)) best = it;
      return give(best, 'repeat');
    },
    reset() { for (const k of Object.keys(seen)) delete seen[k]; missed.length = 0; now.clear(); turn = 0; saved(); },
  };
};

// the same questions for everybody on one date, with the levels spread evenly from 2 up to 5
export const dailySet = (bank, date, n = 10, short = true) => {
  const rnd = seeded(hash('daily ' + date)), out = [], used = new Set();
  for (let i = 0; i < n; i++) { const level = 2 + Math.floor(i * 4 / n); let got = null;
    for (const wantShort of short ? [true, false] : [false]) { for (let far = 0; far < 5 && !got; far++) { const list = shuffle(bank.items.filter(it => Math.abs(it.level - level) === far && !used.has(it.id) && (!wantShort || it.short)), rnd); if (list.length) got = list[0]; } if (got) break; }
    if (!got) break; used.add(got.id); out.push(bank.make(got, rnd)); }
  return out;
};
