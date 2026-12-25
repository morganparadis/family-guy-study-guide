// "This week," #week: one cutaway, one fact, one episode, and three questions that change by themselves every Monday (UTC), the same for everybody.
// Nobody edits it. Everything is picked by the week number from the site's own data, and #week/2026-12-21 opens the page of that week again.
// weekBook is also used by scripts/week.mjs, which writes week.xml, and by scripts/check-week.mjs. It needs weekNow and MAIN_WHO from playground.js.
const WEEK_ONE = weekNow(Date.UTC(2026, 11, 21)), weekStart = w => (w * 7 - 3) * 864e5, weekId = w => new Date(weekStart(w)).toISOString().slice(0, 10);
const weekDate = (t, o = { month: 'long', day: 'numeric' }) => new Date(t).toLocaleDateString('en-US', { ...o, timeZone: 'UTC' });
// "December 21 to 27, 2026"
const weekSpan = w => { const a = weekStart(w), b = a + 6 * 864e5, year = t => new Date(t).getUTCFullYear(), month = t => new Date(t).getUTCMonth(); return `${weekDate(a)}${year(a) === year(b) ? '' : ', ' + year(a)} to ${month(a) === month(b) ? new Date(b).getUTCDate() : weekDate(b)}, ${year(b)}`; };

// d is { cuts, lore, eps, facts, pics, stills }. The answer is a function: book(week) gives { week, cut, cutPic, fact, factPic, ep, years, qs }.
// Each pick is whatever has waited longest, and the week number decides between equals. So nothing comes back until everything had a turn,
// the order of the data does not matter, and a new entry hardly ever changes a week that is already out.
const weekBook = d => {
  const hash = s => { let n = 2166136261; for (let i = 0; i < s.length; i++) n = Math.imul(n ^ s.charCodeAt(i), 16777619); return n >>> 0; };
  const stir = (n, w) => { n = Math.imul(n ^ Math.imul(w, 0x9E3779B1), 0x85EBCA6B); n = Math.imul(n ^ n >>> 13, 0xC2B2AE35); return (n ^ n >>> 16) >>> 0; };
  const pool = (l, key) => l.map(x => ({ x, key: key(x), n: hash(key(x)), last: 0 }));
  const take = (l, w, fits) => { let best = null, n = 0; for (const i of l) { if (best && i.last > best.last || !fits(i.x)) continue; const m = stir(i.n, w); if (!best || i.last < best.last || m < n || m === n && i.key < best.key) { best = i; n = m; } } if (best) best.last = w; return best?.x; };
  const epKey = e => e.s + 'x' + e.n;

  // a cutaway needs its own clip or video, and a fact a picture of the very thing or person it is about
  const cuts = pool(d.cuts.filter(c => d.pics.exact(c.ep, c.title)), c => epKey(c.ep) + '|' + c.title);
  const tied = x => {
    const p = d.pics.lore(x, new Set()), e = x.eps[0]; if (!p) return null; if (p.exact || p.credit) return p; const s = d.pics.whoIn(x.title, e);
    if (p.tag !== 'From this episode') return s && d.pics.who(s)?.tag === p.tag ? p : null; // a portrait of the person in the title
    const who = s || d.pics.whoIn(x.text, e); return p.clip && who && d.pics.whoIn(p.alt, e) === who ? p : null; // a scene from that episode with that person in it
  };
  const facts = pool(d.lore.filter(x => !x.more && x.eps.length).map(x => ({ x, pic: tied(x) })).filter(f => f.pic), f => f.x.title + '|' + f.x.text);

  // the episode is one that first aired on these seven days in an earlier year. A week without one, like most of the summer, gets one from a busy week
  const eps = pool(d.eps.filter(e => e.e && e.date && d.stills[epKey(e)]), epKey), days = w => new Map(Array.from({ length: 7 }, (_, i) => new Date(weekStart(w) + i * 864e5).toISOString().slice(0, 10)).map(t => [t.slice(5), +t.slice(0, 4)]));
  const perDay = {}; for (const { x } of eps) perDay[x.date.slice(5)] = (perDay[x.date.slice(5)] || 0) + 1;
  const near = (md, n = 0) => { for (let i = -3; i < 4; i++) n += perDay[new Date(Date.UTC(2028, md.slice(0, 2) - 1, +md.slice(3) + i)).toISOString().slice(5, 10)] || 0; return n; }, busy = new Set(eps.filter(i => near(i.x.date.slice(5)) > 5).map(i => i.x));

  // three questions, from easier to harder. Each names one of the main characters, so there is a face to put beside it
  const about = q => { const t = q.replace(/"[^"]*"/g, ' ').replace(/Cleveland (Jr|Browns|Show|, Ohio)|New Brian|Family Guy/g, ' '); let at = 1e9, one = ''; for (const [s, n] of Object.entries(MAIN_WHO)) { const i = t.search(new RegExp(`\\b${n}\\b`)); if (i >= 0 && i < at) { at = i; one = s; } } return one; };
  const asks = [2, 3, 4].map(level => pool(d.facts.filter(x => x.level === level && x.wrong.length === 3 && x.q.length < 130 && !/\bwhich (episode|season)\b/i.test(x.q)).map(x => ({ x, who: about(x.q) })).filter(q => q.who), q => q.x.q));

  const weeks = []; // every week since the first one, since each depends on the ones before it
  return week => {
    for (let w = WEEK_ONE + weeks.length; w <= week; w++) {
      const cut = take(cuts, w, () => true), fact = take(facts, w, f => !f.x.eps.includes(cut.ep)), on = days(w), years = e => on.has(e.date.slice(5)) ? on.get(e.date.slice(5)) - e.date.slice(0, 4) : 0, other = e => e !== cut.ep && !fact.x.eps.includes(e);
      const ep = take(eps, w, e => years(e) > 0 && other(e)) || take(eps, w, e => busy.has(e) && e.date < weekId(w) && other(e));
      // nothing the rest of the page gives away, and three different faces
      const said = [cut.title, cut.text, fact.x.title, fact.x.text, ep.title, ep.about].join(' ').toLowerCase(), titles = [cut.ep, ...fact.x.eps, ep].map(e => `"${e.title}`), faces = [];
      const qs = asks.map(l => { const q = take(l, w, ({ x, who }) => !faces.includes(who) && !said.includes(x.a.toLowerCase()) && !titles.some(t => (x.q + x.extra).includes(t))); faces.push(q.who); return q; });
      weeks.push({ week: w, cut, cutPic: d.pics.exact(cut.ep, cut.title), fact: fact.x, factPic: fact.pic, ep, years: years(ep), qs });
    }
    return weeks[week - WEEK_ONE];
  };
};
// four characters to win or defend: the ones that have waited longest, out of those with enough questions for a whole new set
const weekWho = (slugs, week) => { const l = [...slugs].sort(), n = Math.floor(l.length / 4) || 1, at = (week - WEEK_ONE) % n; return l.map((s, i) => [Math.imul(i + 1, 0x9E3779B1) >>> 0, s]).sort((a, b) => a[0] - b[0]).slice(at * 4, at * 4 + 4).map(x => x[1]); };

let weekPage; const drawWeek = (id, h) => (weekPage ||= startWeek(h))(id);
const startWeek = h => {
  const { esc, code, plural, pics, showPic, card, cardGrid, tube, reel, run, scene, cutHref, epHref, faceOf, day, PLAY } = h, book = weekBook(h), el = document.getElementById('v-week');
  const half = (title, pic, tag, words) => `<section class="tw-one"><h2>${title}</h2><div class="shot">${pic}${tag ? `<span class="tag">${esc(tag)}</span>` : ''}</div><div class="tw-say">${words}</div></section>`;
  document.addEventListener('click', e => { // after each answer, how it is going. On the document, so playground.js has marked the answer first
    if (!e.target.closest('#v-week [data-popped]')) return; const done = el.querySelectorAll('.pop [data-result]').length, right = done - el.querySelectorAll('.pop .no').length;
    el.querySelector('.tw-score').textContent = done < 3 ? `${right} right so far, ${3 - done} to go.` : right === 3 ? 'All three right. Nicely done.' : `${right} of 3 right. The ones you missed are waiting in the makeup test.`;
  });
  return id => {
    const now = weekNow(), week = id ? weekNow(Date.parse(id + 'T00:00Z')) : now; if (id && (!(week >= WEEK_ONE && week <= now) || weekId(week) !== id)) { location.replace('#week'); return; }
    const w = book(week), { cut, cutPic, fact, factPic, ep } = w, live = week === now, next = weekStart(now + 1), left = weekEnds(), link = n => '#week' + (n === now ? '' : '/' + weekId(n)), past = Array.from({ length: now - WEEK_ONE + 1 }, (_, i) => now - i).filter(n => n !== week);
    const who = live ? weekWho(PLAY.plenty(40).map(p => p.slug), week) : [], mine = live ? PLAY.owned().filter(s => !who.includes(s)).slice(0, 4) : [];
    el.innerHTML = `<div class="top tw-head"><p class="tw-day" aria-hidden="true"><b>${weekDate(weekStart(week), { month: 'short' })}</b><span>${new Date(weekStart(week)).getUTCDate()}</span></p><div><h1>${live ? 'This week' : 'An earlier week'}</h1><p>${weekSpan(week)}. One cutaway, one fact, one episode, and three questions, the same for everybody.</p>
  <p class="tw-next">${live ? `The next one opens ${new Date(next).toLocaleString('en-US', { weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' })} your time, ${left < 2 ? 'less than a day from now' : `in about ${left} days`}.` : '<a class="btn" href="#week">Go to this week</a>'}</p></div></div>
  <div class="body"><section class="tw-cut"><div class="shot">${cutPic.film ? tube(cutPic.film) : reel(cutPic.clip)}</div><div class="tw-say"><h2>Cutaway of the week</h2><h3><a href="${cutHref(cut)}">${esc(cut.title)}</a></h3><p>${esc(cut.text)}</p><p class="meta">From <a href="${epHref(cut.ep)}">${esc(cut.ep.title)}</a>, ${code(cut.ep)}${cut.ref ? `. Spoofs ${esc(cut.ref)}` : ''}</p></div></section>
  <div class="tw-two">${half('One deep fact', factPic.film ? tube(factPic.film) : factPic.clip && factPic.exact ? h.play(factPic.clip) : showPic(factPic), factPic.exact ? '' : factPic.tag, `<h3>${esc(fact.title)}</h3><p>${esc(fact.text)}</p><p class="meta">See <a href="${epHref(fact.eps[0])}">${esc(fact.eps[0].title)}</a>, ${code(fact.eps[0])}${factPic.credit ? `. <a class="credit" href="${factPic.credit}">Photo: Wikimedia Commons</a>` : ''}</p>`)}
  ${half(w.years ? 'It first aired this week' : 'Episode of the week', scene(ep, 'original_untouched'), w.years ? `${plural(w.years, 'year')} ago` : '', `<h3><a href="${epHref(ep)}">${esc(ep.title)}</a></h3><p>${esc(ep.about)}</p><p class="meta">${code(ep)}, first aired ${day(ep.date)}</p>`)}</div>
  <h2>Three questions</h2><p class="tw-score" role="status">Easier first. Points count once for each question.</p>
  <ol class="tw-qs">${w.qs.map(({ x, who }, i) => `<li><div class="tw-face">${faceOf(who)}<b aria-hidden="true">${i + 1}</b></div>${PLAY.askThis(x, 'week/' + i, 'Question ' + (i + 1))}</li>`).join('')}</ol>
  ${live ? `<h2>Defend your spot</h2><p>New questions opened for every character quiz on Monday. ${mine.length ? 'The ones you own come first.' : 'Get the best score and that character is yours until somebody beats you.'}</p>${PLAY.stalls([...mine, ...who])}<div class="row tw-more"><a class="btn go" href="#play/owners">See every character</a></div>` : ''}
  <h2>Earlier weeks</h2>${past.length ? cardGrid(past.map(n => { const o = book(n); return card({ ...o.cutPic, film: null, exact: false, tag: '' }, `<a href="${link(n)}">${n === now ? 'This week' : 'Week of ' + weekDate(weekStart(n), { month: 'long', day: 'numeric', year: 'numeric' })}</a>`, `${esc(o.cut.title)}, ${esc(o.fact.title.replace(/[.!?]$/, ''))}, and ${esc(o.ep.title)}`); })) : '<p>This is the very first one. Every week stays here after it ends.</p>'}
  ${week > WEEK_ONE || !live ? `<div class="turn">${week > WEEK_ONE ? `<a href="${link(week - 1)}">The week before</a>` : '<span></span>'}${live ? '' : `<a href="${link(week + 1)}">The week after</a>`}</div>` : ''}
  <p>Use a feed reader? <a href="week.xml">Follow this page's feed</a></p><p class="after">Got a detail wrong? <button type="button" class="lk" data-correct>Submit a correction</button></p></div>`;
    run(el.querySelector('.tw-cut .vid'));
  };
};
