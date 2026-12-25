// "Study the whole show": one unit for each season, made from the files in data/. Every season is cut into short lessons
// (picture cards, then a five-question check) and ends with a final exam. A report card adds it all up.
// makeCourse only plans, so scripts/check-course.mjs can test it; startCourse draws the pages. Progress is kept in store.play.course.
const makeCourse = ({ eps, facts, cuts, refs, lore, pics, norm }) => {
  const hash = s => { let n = 2166136261; for (let i = 0; i < s.length; i++) n = Math.imul(n ^ s.charCodeAt(i), 16777619); return n >>> 0; };
  const CHECK = 5, FINAL = 20, PASS = 12, stem = s => norm(String(s)).replace(/[^a-z0-9 ]/g, '').replace(/^(the|a|an|his|her|their) /, '').trim();
  // jokes that need more care than a lesson card gives them stay on their own pages
  const HEAVY = /holocaust|auschwitz|hitler|nazi|9\/11|slave|\brap(e|ed|es|ist)\b|molest|pedophil|incest|abortion|suicid|lynch|\bnude|naked|porn|prostitut|erection|orgasm|penis|vagina|genital|testicle|\bsex|herbert|terroris/i;
  const byTitle = new Map(eps.map(e => [norm(e.title), e])), WHICH = /\b(which|what) (episode|season)\b/i;
  // A question belongs to an episode when that is the only episode it names, and any season number it gives agrees.
  const homeOf = x => {
    const t = x.q + ' ' + x.extra, named = new Set([...t.matchAll(/"([^"]+)"/g)].map(m => byTitle.get(norm(m[1])) || byTitle.get(norm(m[1].replace(/[,.]$/, '')))).filter(Boolean)); if (named.size !== 1) return null;
    const [ep] = named; return [...t.matchAll(/\bseason (\d{1,2})\b/gi)].every(m => +m[1] === ep.s) ? ep : null;
  };
  const home = new Map(), pool = new Map(eps.map(e => [e, []])), had = new Set();
  for (const x of facts) {
    const ep = x.wrong.length === 3 && homeOf(x); if (!ep) continue; const k = ep.s + 'x' + ep.n + '|' + stem(x.a);
    if (had.has(k) || WHICH.test(x.q) || HEAVY.test(x.q + x.a + x.wrong.join())) continue; had.add(k); home.set(x.q, ep); pool.get(ep).push(x); // two questions with one answer in one episode count as the same question
  }
  // no two questions in one quiz share an answer, and none gives another's answer away
  const fits = (set, x) => set.every(y => stem(y.a) !== stem(x.a) && !(stem(y.a).length > 3 && stem(x.q).includes(stem(y.a))) && !(stem(x.a).length > 3 && stem(y.q).includes(stem(x.a))));
  const take = (list, n, levels, left) => {
    const set = []; for (let more = true; more && set.length < n;) { more = false; for (const e of list) { if (set.length >= n) break; const l = left.get(e), x = [...l].sort((a, b) => levels.indexOf(a.level) - levels.indexOf(b.level) || hash(a.q) - hash(b.q)).find(x => fits(set, x)); if (x) { l.splice(l.indexOf(x), 1); set.push(x); more = true; } } }
    return set;
  };
  const plans = new Map(), seasons = [...new Set(eps.filter(e => e.e).map(e => e.s))]; // a season with only specials so far has no unit yet
  const plan = s => {
    if (plans.has(s)) return plans.get(s);
    const all = eps.filter(e => e.s === s), k = Math.max(1, Math.round(all.length / 4)), left = new Map(all.map(e => [e, [...pool.get(e)]])), mixed = [...all].sort((a, b) => hash(a.title) - hash(b.title)); let at = 0;
    const lessons = Array.from({ length: k }, (_, i) => { const n = Math.floor(all.length / k) + (i < all.length % k ? 1 : 0), l = all.slice(at, at + n); at += n; return { id: `${s}-${i + 1}`, s, n: i + 1, eps: l, checks: [] }; });
    const back = put => { for (const x of put) left.get(home.get(x.q)).push(x); };
    for (const l of lessons) l.checks.push(take(l.eps, CHECK, [2, 3, 4, 5], left));
    const again = l => { const more = take(l.eps, CHECK, [2, 3, 4, 5], left), ok = more.length === CHECK; if (ok) l.checks.push(more); else back(more); return ok; };
    const finals = [take(mixed, FINAL, [3, 4, 2, 5], left)]; lessons.forEach(again); const second = take([...mixed].reverse(), FINAL, [3, 4, 2, 5], left); if (second.length === FINAL) finals.push(second); else back(second);
    // whatever is left makes new checks for people who take a lesson again
    for (const l of lessons) while (again(l));
    const unit = { s, eps: all, lessons, finals }; plans.set(s, unit); return unit;
  };
  const lessonOf = q => { const ep = home.get(q); return ep && plan(ep.s).lessons.find(l => l.eps.includes(ep)); };
  const inFinal = (q, s) => plan(s).finals.some(f => f.some(x => x.q === q));

  // ---- the cards: each episode gets its story and three more things to know, pictures of the exact moment first ----
  const kinds = { Cutaway: x => pics.cut(x), Reference: x => pics.refer(x.ep, x.target, x.clue), Lore: x => pics.lore(x) }, draw = { Cutaway: (x, u) => pics.cut(x, u), Reference: (x, u) => pics.refer(x.ep, x.target, x.clue, u), Lore: (x, u) => pics.lore(x, u) };
  const cardsFor = lesson => {
    if (lesson.cards) return lesson.cards; const used = new Set(), shown = new Set(), asked = lesson.checks[0];
    const fresh = p => p && !shown.has(p.src) && shown.add(p.src);
    lesson.cards = lesson.eps.map(ep => {
      const who = pics.whoIn(ep.about, ep), top = [pics.scene(ep), pics.moment(ep, used), who && pics.who(who, ep.title, ep), pics.any(ep.title)].find(fresh), out = [];
      const mine = asked.filter(q => home.get(q.q) === ep).map(q => stem(q.a)).filter(a => a.length > 2);
      const list = [...cuts.filter(c => c.ep === ep).map(x => ({ kind: 'Cutaway', x, title: x.title, text: x.text })), ...refs.filter(r => r.ep === ep).map(x => ({ kind: 'Reference', x, title: x.target, text: x.clue })), ...lore.filter(x => x.eps[0] === ep).map(x => ({ kind: 'Lore', x, title: x.title, text: x.text }))]
        .filter(c => c.text && c.text.length > 30 && !HEAVY.test(c.title + ' ' + c.text)).map(c => { const p = kinds[c.kind](c.x), t = stem(c.title + ' ' + c.text); return { ...c, rank: (p?.exact ? 3 : p?.credit ? 1 : p?.clip ? .7 : 0) + (mine.some(a => t.includes(a)) ? 2.5 : 0) + (c.text.length > 60 && c.text.length < 280 ? .6 : 0) + hash(c.title + c.text) / 2 ** 32 * .5 }; }).sort((a, b) => b.rank - a.rank);
      const seen = new Set(), add = c => { const k = stem(c.title); if (out.length > 2 || seen.has(k)) return; const p = draw[c.kind](c.x, used); if (!p || shown.has(p.src)) return; shown.add(p.src); seen.add(k); out.push({ ...c, pic: p }); };
      for (const kind of ['Cutaway', 'Reference', 'Lore'].sort((a, b) => (list.find(c => c.kind === b)?.rank || 0) - (list.find(c => c.kind === a)?.rank || 0))) { const n = out.length; for (const c of list) if (c.kind === kind && out.length === n) add(c); }
      for (const c of list) if (!out.some(o => o.x === c.x)) add(c);
      return { ep, pic: top, cards: out };
    });
    return lesson.cards;
  };
  // a lesson with nothing right is not done yet, and a season is finished when every lesson is done and the final is passed
  const isDone = (c, l) => c.l[l.id] > 0, finished = (c, s) => plan(s).lessons.every(l => isDone(c, l)) && c.x[s] >= PASS;
  return { seasons, plan, cardsFor, lessonOf, inFinal, home, isDone, finished, CHECK, FINAL, PASS };
};
const gradeOf = pct => pct >= 97 ? 'A+' : pct >= 90 ? 'A' : pct >= 80 ? 'B' : pct >= 70 ? 'C' : pct >= 60 ? 'D' : 'F';

const startCourse = h => {
  const { el, esc, plural, F, save, win, party, owed, quiz, factQ, missed, card, showPic, pics, epHref, cutHref, shareRow, site, name } = h, K = makeCourse(h);
  // l: best score on each lesson's check. x: best final. n and t: how often each was taken. d: the day of the best final.
  // g: the diploma, as the day it was earned and how many seasons there were. who: the name on it.
  // o: an exam somebody left halfway, as text, so two devices never mix two halves
  const C = () => { const c = F.course ||= {}; for (const k of ['l', 'x', 'n', 't', 'd', 'o']) c[k] ||= {}; return c; };
  const half = s => { try { const o = JSON.parse(C().o[s]), all = K.plan(s).finals.flat(), qs = o.q.map(t => all.find(x => x.q === t)); return qs.length === K.FINAL && qs.every(Boolean) && /^[01]+$/.test(o.m) && o.m.length <= qs.length ? { qs, marks: o.m } : null; } catch { return null; } };
  const day = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }, says = d => new Date(d + 'T12:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const pct = s => C().x[s] == null ? null : C().x[s] / K.FINAL * 100, mark = s => pct(s) == null ? '' : gradeOf(pct(s)), done = u => u.lessons.filter(l => K.isDone(C(), l)).length;
  const sticker = g => `<b class="gr${g ? ` g${g[0]}` : ' none'}">${g ? `<span class="sr">Grade: </span>${g}` : '<span class="sr">No grade yet</span>'}</b>`;
  const go = hash => { if (location.hash === hash) draw(hash.split('/')[2]); else location.hash = hash; };
  const top = (focus = 'h2') => { scrollTo(0, 0); const t = el().querySelector(focus); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } };
  const crumbs = s => `<div class="crumbs" role="navigation" aria-label="Course"><a href="#play/course">The course</a>${s ? `<a href="#play/course/${s}">Season ${s}</a>` : ''}<a href="#play/course/report">Report card</a><a href="#play/course/diploma">Diploma</a></div>`;
  const nextUp = () => { for (const s of K.seasons) { const u = K.plan(s), l = u.lessons.find(l => !K.isDone(C(), l)); if (l) return { href: `#play/course/${l.id}`, say: `Season ${s}, lesson ${l.n}` }; if (C().x[s] == null) return { href: `#play/course/${s}-final`, say: `Season ${s} final exam` }; } const s = K.seasons.find(s => !K.finished(C(), s)); return s == null ? null : { href: `#play/course/${s}-final`, say: `Season ${s} final exam again` }; };
  // the diploma is kept once it is earned, even when a new season joins the course
  const grad = () => { const c = C(); if (!c.g && K.seasons.every(s => K.finished(c, s))) { c.g = `${day()}|${K.seasons.length}`; save(); party(); return true; } return false; };
  const average = () => { const got = K.seasons.filter(s => pct(s) != null); return got.length ? Math.round(got.reduce((t, s) => t + pct(s), 0) / got.length) : null; };
  const oldOnes = () => owed().filter(x => { const l = K.lessonOf(x.q); return l && (C().l[l.id] != null || C().x[l.s] != null) && (C().x[l.s] != null || !K.inFinal(x.q, l.s)); });
  const sceneOf = u => showPic(pics.scene(u.eps.find(e => pics.scene(e)))).replace(/alt="[^"]*"/, 'alt=""');

  const home = () => {
    const units = K.seasons.map(K.plan), n = units.reduce((t, u) => t + u.lessons.length, 0), got = units.reduce((t, u) => t + done(u), 0), up = nextUp(), fresh = !got && !Object.keys(C().x).length;
    document.getElementById('play-top').innerHTML = `<div class="top"><h1>Study the whole show</h1><p>${K.seasons.length} seasons, a few episodes at a time. Look through the picture cards, answer five questions, and take a final exam at the end of each season.</p><div class="purse"><div><b>${got} of ${plural(n, 'lesson')} done</b><div class="bar"><i style="width:${got / n * 100}%"></i></div><small>${plural(Object.keys(C().x).length, 'final exam')} taken</small></div></div></div>`;
    el().innerHTML = `<div class="row">${up ? `<a class="btn go" href="${up.href}">${fresh ? 'Start' : 'Keep going'}: ${up.say}</a>` : '<b>You finished every season.</b>'}<a class="btn${up ? '' : ' go'}" href="#play/course/diploma">${C().g ? 'Your diploma' : 'Diploma'}</a><a class="btn" href="#play/course/report">Report card</a><a class="btn" href="#play">More games</a></div><p>Start anywhere you like. Know a season already? Go straight to its final. Finish every lesson and pass every final to earn the diploma.</p>
    <ul class="units">${units.map(u => `<li><a href="#play/course/${u.s}"><span class="upic">${sceneOf(u)}${mark(u.s) ? sticker(mark(u.s)) : ''}</span><strong>Season ${u.s}</strong><span>${done(u)} of ${plural(u.lessons.length, 'lesson')}</span><span class="bar" aria-hidden="true"><i style="width:${done(u) / u.lessons.length * 100}%"></i></span></a></li>`).join('')}</ul>`;
    el().onclick = null;
  };
  const unit = s => {
    const u = K.plan(s), x = C().x[s], i = K.seasons.indexOf(s), ready = done(u) === u.lessons.length;
    el().innerHTML = `${crumbs()}<h2>Season ${s}</h2><p>${plural(u.eps.length, 'episode')} in ${plural(u.lessons.length, 'short lesson')}, then a final exam.</p><ol class="lessons">${u.lessons.map(l => { const b = C().l[l.id], ok = K.isDone(C(), l); return `<li><a href="#play/course/${l.id}"><span class="lpics">${l.eps.slice(0, 3).map(e => showPic(pics.scene(e)).replace(/alt="[^"]*"/, 'alt=""')).join('')}</span><span class="lsay"><strong>Lesson ${l.n}</strong><span>${l.eps.map(e => esc(e.title)).join(', ')}</span></span><em class="${ok ? 'got' : ''}">${b == null ? 'Start' : ok ? `${b} of ${K.CHECK}` : 'Try again'}</em></a></li>`; }).join('')}
      <li class="fin"><a href="#play/course/${s}-final"><span class="paper-pic">${sticker(mark(s))}</span><span class="lsay"><strong>Final exam</strong><span>${K.FINAL} questions on the whole season.${x == null ? ready ? ' You are ready.' : ' Best after the lessons, but you can take it now.' : ` Your best is ${x} of ${K.FINAL}.`}</span></span><em class="${x == null ? '' : 'got'}">${half(s) ? 'Finish it' : x == null ? 'Take it' : 'Retake it'}</em></a></li></ol>
      <div class="row">${i > 0 ? `<a class="btn" href="#play/course/${K.seasons[i - 1]}">Season ${K.seasons[i - 1]}</a>` : ''}${K.seasons[i + 1] ? `<a class="btn" href="#play/course/${K.seasons[i + 1]}">Season ${K.seasons[i + 1]}</a>` : ''}</div>`;
    el().onclick = null; top();
  };

  const LINK = { Cutaway: c => cutHref(c.x), Reference: c => epHref(c.x.ep), Lore: c => epHref(c.x.eps[0]) };
  const lesson = l => {
    const pages = K.cardsFor(l); let at = 0;
    const show = () => {
      const { ep, pic, cards } = pages[at], last = at === pages.length - 1;
      el().innerHTML = `${crumbs(l.s)}<div class="row spread"><b>Season ${l.s}, lesson ${l.n}</b><b>Episode ${at + 1} of ${pages.length}</b></div><div class="bar" aria-hidden="true"><i style="width:${(at + 1) / (pages.length + 1) * 100}%"></i></div>
      <article class="epcard"><div class="shot">${showPic(pic)}${pic.tag && pic.tag !== 'From this episode' ? `<span class="tag">${esc(pic.tag)}</span>` : ''}</div><div><p class="meta">${ep.code}</p><h2>${esc(ep.title)}</h2><p>${esc(ep.about)}</p><p><a href="${epHref(ep)}">Open the episode page</a></p></div></article>
      ${cards.length ? `<ul class="cards study">${cards.map(c => card(c.pic, `<a href="${LINK[c.kind](c)}">${esc(c.title)}</a>`, esc(c.text), `<p class="meta">${c.kind === 'Reference' ? `Reference: ${esc(c.x.type)}` : c.kind === 'Cutaway' && c.x.ref ? `Cutaway, spoofs ${esc(c.x.ref)}` : c.kind}</p>`)).join('')}</ul>` : ''}
      <div class="row">${at ? '<button class="btn" data-step="-1">Back</button>' : ''}<button class="btn go" data-step="1">${last ? 'Take the five-question check' : 'Next episode'}</button>${last ? '' : '<button class="btn" data-quiz>Skip to the check</button>'}</div>`;
      el().onclick = e => { const b = e.target.closest('[data-step]'); if (e.target.closest('[data-quiz]') || (b && at + +b.dataset.step >= pages.length)) check(l); else if (b) { at += +b.dataset.step; show(); } }; top();
    }; show();
  };
  const first = () => { scrollTo(0, 0); el().querySelector('[data-pick]')?.focus({ preventScroll: true }); };
  const atEnd = () => { if (matchMedia('(max-width:760px)').matches) el().querySelector('.end').scrollIntoView({ block: 'start' }); }; // on a phone the score comes before the links above it
  const check = l => {
    const set = l.checks[(C().n[l.id] || 0) % l.checks.length], again = h.shuffle(oldOnes().filter(x => K.lessonOf(x.q) !== l)).slice(0, 2);
    quiz({ name: `Season ${l.s}, lesson ${l.n}`, exit: `#play/course/${l.s}`, leave: 'Leave the lesson', qs: [...h.shuffle(set).map(factQ), ...again.map(x => ({ ...factQ(x), tag: 'You missed this one before' }))], i: 0, right: 0, secs: 0, pick: null }, g => {
      const c = C(), right = [...g.marks.slice(0, set.length)].filter(m => m === '1').length, back = [...g.marks.slice(set.length)].filter(m => m === '1').length, was = c.l[l.id], u = K.plan(l.s), next = u.lessons[l.n];
      c.n[l.id] = (c.n[l.id] || 0) + 1; c.l[l.id] = Math.max(was ?? 0, right); save(); const paid = Math.max(0, right - (was ?? 0)) * 2; win(paid); if (right === set.length) party(); const out = grad();
      el().innerHTML = `${crumbs(l.s)}${endBox({ head: right === set.length ? 'All five!' : `You got ${right} of ${set.length}`, stamp: right === set.length ? 'Perfect!' : '', pay: paid || (was != null && right ? 'No extra points without a new best' : 0), say: `${right === set.length ? 'Not one mistake. Somebody did the reading.' : right > 3 ? 'That lesson is in the books.' : `${right ? 'You were there for some of it.' : `Were you asleep in the back row?${c.l[l.id] ? '' : ' Get at least one right and this lesson counts as done.'}`}${l.checks.length > 1 ? ' Study it again and you get different questions.' : ' Study it again and beat that.'}`}${again.length ? ` You also got ${back} of ${again.length} right from before.` : ''}${g.miss?.length ? ' The ones you missed come back later.' : ''}`,
      row: `<a class="btn${right > 2 ? ' go' : ''}" href="${next ? `#play/course/${next.id}` : `#play/course/${l.s}-final`}">${next ? `Lesson ${next.n}` : 'Take the final exam'}</a><button class="btn${right > 2 ? '' : ' go'}" data-again>Study this again</button><a class="lk" href="#play/course/${l.s}">All of season ${l.s}</a>` })}${out ? OUT : ''}${missed(g)}`;
      el().onclick = e => { if (e.target.closest('[data-again]')) lesson(l); }; top(); atEnd();
    }); first();
  };
  const OUT = '<div class="card grad"><h2>You finished the whole show</h2><p>Every lesson is done and every final is passed. Your diploma is ready.</p><div class="row"><a class="btn go" href="#play/course/diploma">Get your diploma</a></div></div>';
  const SAY = { A: 'Straight to the front of the class.', B: 'Solid work. The fridge door is waiting.', C: 'A pass is a pass. Walk out like you meant it.', D: 'You passed the way a car passes inspection in a friend\'s garage.', F: 'The good news is that nobody has to sign this one.' };
  const final = s => {
    const u = K.plan(s), left = u.lessons.length - done(u), x = C().x[s], now = half(s), n = now?.marks.length;
    el().innerHTML = `${crumbs(s)}<div class="card exam"><p class="meta">Family Guy Study Guide</p><h2>Season ${s} final exam</h2><p>${K.FINAL} questions from across the season. None of them were in the lessons' checks.</p>${left ? `<p><b>${plural(left, 'lesson')} left in this season.</b> You can take the final anyway.</p>` : ''}${x == null ? '' : `<p>Your best is ${x} of ${K.FINAL}, ${/^[AF]/.test(mark(s)) ? 'an' : 'a'} ${mark(s)}. A retake can only raise your grade.</p>`}<p><small>A perfect paper is an A+. 18 right is an A, 16 a B, 14 a C, and 12 a D. Every right answer that beats your best pays 2 points. Leave halfway and your place is kept.</small></p>${now ? `<p><b>You left this one after ${plural(n, 'question')}, with ${[...now.marks].filter(m => m === '1').length} right.</b></p>` : ''}<div class="row"><button class="btn go" data-go>${now ? n < K.FINAL ? `Pick up at question ${n + 1}` : 'See how you did' : 'Start the exam'}</button><a class="btn" href="#play/course/${s}">Study first</a></div></div>`; top();
    el().onclick = e => {
      if (!e.target.closest('[data-go]')) return; const on = half(s), qs = on?.qs || h.shuffle(u.finals[(C().t[s] || 0) % u.finals.length]), marks = on?.marks || '';
      const me = { name: `Season ${s} final`, exit: `#play/course/${s}`, leave: 'Leave the exam', qs: qs.map(factQ), i: marks.length, right: [...marks].filter(m => m === '1').length, marks, miss: qs.filter((x, i) => marks[i] === '0'), secs: 0, pick: null, keep: () => { C().o[s] = JSON.stringify({ q: qs.map(x => x.q), m: me.marks }); save(); } };
      const end = g => {
        const c = C(); delete c.o[s]; const was = c.x[s], g1 = gradeOf(g.right / g.qs.length * 100), i = K.seasons.indexOf(s); c.t[s] = (c.t[s] || 0) + 1; if (was == null || g.right > was) { c.x[s] = g.right; c.d[s] = day(); } save(); const paid = Math.max(0, g.right - (was ?? 0)) * 2; win(paid); if (g.right >= K.FINAL * .9) party(); const out = grad();
        el().innerHTML = `${crumbs(s)}${endBox({ pic: sticker(g1), head: `${g.right} of ${g.qs.length} on season ${s}`, stamp: g.right === K.FINAL ? 'Perfect!' : g.right >= K.FINAL * .9 ? 'Nice!' : '', pay: paid || (was != null && g.right ? 'No extra points without a new best' : 0), say: `${SAY[g1[0]]} ${was != null && g.right <= was ? `Your best is still ${was} of ${K.FINAL}, so your grade stays ${mark(s)}.` : 'That grade is on your report card.'}${g.miss?.length ? ' The ones you missed are in the makeup test now.' : ''}`,
          row: `<a class="btn go" href="#play/course/report">See your report card</a><button class="btn" data-again>Retake the final</button>${K.seasons[i + 1] ? `<a class="lk" href="#play/course/${K.seasons[i + 1]}">Season ${K.seasons[i + 1]}</a>` : ''}` })}${out ? OUT : ''}${missed(g)}`;
        el().onclick = e => { if (e.target.closest('[data-again]')) final(s); }; top(); atEnd();
      };
      if (me.i < me.qs.length) { quiz(me, end); first(); } else end(me);
    };
  };
  const sharing = text => e => {
    if (e.target.closest('[data-print]')) print(); const b = e.target.closest('[data-c]')?.dataset.c, say = t => { el().querySelector('[data-c=shared]').textContent = t; }, u = site + '#play/course';
    if (b === 'share') navigator.share({ text, url: u }).catch(() => {}); else if (b === 'copy') navigator.clipboard.writeText(text + ' ' + u).then(() => say('Copied. Paste it anywhere.'), () => say(text + ' ' + u));
  };
  const report = () => {
    const c = C(), graded = K.seasons.filter(s => c.x[s] != null), mean = average(), all = K.seasons.map(K.plan), got = all.reduce((t, u) => t + done(u), 0), n = all.reduce((t, u) => t + u.lessons.length, 0);
    const by = new Map(); for (const x of oldOnes()) { const l = K.lessonOf(x.q); by.set(l, (by.get(l) || 0) + 1); }
    const look = all.flatMap(u => u.lessons).filter(l => by.has(l) || (c.l[l.id] != null && c.l[l.id] < 4)).sort((a, b) => (by.get(b) || 0) - (by.get(a) || 0) || (c.l[a.id] ?? 9) - (c.l[b.id] ?? 9)).slice(0, 6), low = graded.filter(s => pct(s) < 80);
    const text = graded.length ? `My Family Guy report card: ${gradeOf(mean)} average over ${plural(graded.length, 'season')}, ${got} of ${n} lessons done. ${graded.slice(0, 8).map(s => `S${s} ${mark(s)}`).join(', ')}${graded.length > 8 ? ', and more' : ''}.` : `I am studying all of Family Guy: ${got} of ${n} lessons done.`;
    el().innerHTML = `${crumbs()}<section class="rc"><header><p>Family Guy Study Guide</p><h2>Report card</h2><p><b>${esc(name())}</b></p><p>${says(day())}</p></header><div class="rc-sum"><div>${sticker(mean == null ? '' : gradeOf(mean))}<span>${mean == null ? 'Take a final to get a grade' : `Average, ${mean} percent`}</span></div><p><b>${got} of ${n}</b> lessons</p><p><b>${graded.length} of ${K.seasons.length}</b> finals</p></div>
      <table><caption class="sr">Grades for every season</caption><thead><tr><th scope="col">Season</th><th scope="col">Lessons</th><th scope="col">Final</th><th scope="col">Grade</th></tr></thead><tbody>${all.map(u => `<tr><th scope="row"><a href="#play/course/${u.s}">Season ${u.s}</a></th><td>${done(u)} of ${u.lessons.length}</td><td>${c.x[u.s] == null ? 'Not taken' : `${c.x[u.s]} of ${K.FINAL}`}</td><td>${sticker(mark(u.s))}</td></tr>`).join('')}</tbody></table></section>
      <section class="card review"><h2>What to review</h2>${look.length || low.length ? `<ul>${look.map(l => `<li><a href="#play/course/${l.id}">Season ${l.s}, lesson ${l.n}</a> ${by.has(l) ? `${plural(by.get(l), 'question')} to make up` : `${c.l[l.id]} of ${K.CHECK} on the check`}</li>`).join('')}${low.map(s => `<li><a href="#play/course/${s}-final">Season ${s} final</a> ${mark(s)}. A retake can raise it</li>`).join('')}</ul>${owed().length ? '<div class="row"><a class="btn go" href="#play/redo">Take the makeup test</a></div>' : ''}` : `<p>${got || graded.length ? 'Nothing right now. Nice work.' : 'Nothing yet. Finish a lesson and anything you miss shows up here.'}</p>`}</section>
      <div class="row noprint"><button class="btn go" data-print>Print it</button><a class="btn" href="#play/course">Back to the course</a></div>${shareRow(null, text, site + '#play/course', 'Share your report card').replace(/\bid="(\w+)"/g, 'data-c="$1"')}`;
    el().onclick = sharing(text); top();
  };
  const diploma = () => {
    grad(); const c = C(), [when, many] = (c.g || '').split('|'), up = nextUp(), all = K.seasons.length, n = c.g ? +many : all, fin = K.seasons.filter(s => K.finished(c, s)).length, mean = average();
    const pickOf = [0, 1, 2, 3].map(i => K.plan(K.seasons[Math.round(i * (all - 1) / 3)])), honors = mean >= 90 ? 'With top honors' : mean >= 80 ? 'With honors' : '', who = () => c.who || name();
    const left = K.seasons.filter(s => !K.finished(c, s)).map(s => { const u = K.plan(s), l = u.lessons.length - done(u), f = c.x[s] == null ? 'the final' : c.x[s] < K.PASS ? 'pass the final' : ''; return `<li><a href="#play/course/${s}">Season ${s}</a> ${[l ? plural(l, 'lesson') : '', f].filter(Boolean).join(' and ')}</li>`; });
    el().innerHTML = `${crumbs()}<section class="dip${c.g ? '' : ' blank'}"><div class="dip-in"><p>Family Guy Study Guide</p><h2>Diploma</h2><div class="dip-pics" aria-hidden="true">${pickOf.map(sceneOf).join('')}</div>${c.g ? `<p>This certifies that</p><p class="dip-who">${esc(who())}</p><p>has finished all ${n} seasons of the course,<br>one lesson and one final exam at a time.</p>${honors ? `<p class="dip-hon">${honors}</p>` : ''}<div class="dip-foot"><p><b>${says(when)}</b>Date</p>${sticker(gradeOf(mean))}<p><b>${mean} percent</b>Average on the finals</p></div><p><small>Good for winning arguments on the couch, and nothing else.</small></p>` : `<p><b>${fin} of ${all}</b> seasons finished</p><div class="bar" aria-hidden="true"><i style="width:${fin / all * 100}%"></i></div><p>Get at least one question right in every lesson and pass every final with 12 or more, and your name goes here.</p>`}</div></section>
      ${c.g ? `<label class="dip-name noprint">Name on the diploma<input maxlength="40" autocomplete="off" value="${esc(who())}"></label><div class="row noprint"><button class="btn go" data-print>Print it</button><a class="btn" href="#play/course/report">Report card</a></div>${shareRow(null, `I finished all ${n} seasons of the Family Guy Study Guide course with ${/^[AF]/.test(gradeOf(mean)) ? 'an' : 'a'} ${gradeOf(mean)} average.`, site + '#play/course', 'Share your diploma').replace(/\bid="(\w+)"/g, 'data-c="$1"')}` : `<div class="row">${up ? `<a class="btn go" href="${up.href}">Next: ${up.say}</a>` : ''}</div><section class="card review"><h2>Still to do</h2><ul>${left.join('')}</ul></section>`}`;
    el().querySelector('.dip-name input')?.addEventListener('input', e => { c.who = e.target.value.trim(); if (!c.who) delete c.who; el().querySelector('.dip-who').textContent = who(); save(); });
    el().onclick = sharing(`I finished all ${n} seasons of the Family Guy Study Guide course with ${/^[AF]/.test(gradeOf(mean ?? 0)) ? 'an' : 'a'} ${gradeOf(mean ?? 0)} average.`); top();
  };
  // 1 to 4 picks an answer in a lesson or an exam
  addEventListener('keydown', e => { if (!/^[1-4]$/.test(e.key) || e.ctrlKey || e.metaKey || e.altKey || e.repeat || !/^#play\/course\/\d+-/.test(location.hash) || e.target.matches('input,select,textarea')) return; const b = el().querySelector(`[data-pick="${e.key - 1}"]:not(:disabled)`); if (b) { e.preventDefault(); b.click(); } });
  const draw = sub => {
    if (sub === 'report') return report(); if (sub === 'diploma') return diploma(); const [, s, part] = /^(\d+)(?:-(\d+|final))?$/.exec(sub || '') || [], n = +s; if (!K.seasons.includes(n)) return home();
    if (!part) return unit(n); if (part === 'final') return final(n); const l = K.plan(n).lessons[part - 1]; return l ? lesson(l) : unit(n);
  };
  return { draw };
};
