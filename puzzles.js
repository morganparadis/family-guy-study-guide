// Two games for the Play page: "Sort it out" (a new puzzle each day, the puzzles are in data/puzzles.js) and "What came first?" (made from the character facts and the storylines).
// playground.js hands over what they need and puts them on the page.
const startPuzzles = h => {
  const { el, esc, plural, shuffle, scene, faceOf, people, byCode, epHref, eps, F, save, win, party, day, hash, back } = h;
  const TRIES = 4, FIRST = new Date(2026, 11, 10), all = readPuzzles();
  const squares = ['\u{1F7E8}', '\u{1F7E9}', '\u{1F7E6}', '\u{1F7EA}'];
  F.sort ||= {};

  // ---- sort it out ----
  const dayNo = () => { const n = new Date(); return Math.max(0, Math.round((new Date(n.getFullYear(), n.getMonth(), n.getDate()) - FIRST) / 864e5)); };
  const todays = () => dayNo() % all.length, open = () => all.map((_, i) => i).filter(i => i < dayNo() && i !== todays());
  const byName = new Map(people.flatMap(p => [[p.full, p.slug], [p.name, p.slug]]).concat([['Quagmire', 'quagmire']])), starts = n => { const l = people.filter(p => p.name.startsWith(n + ' ')); return l.length === 1 ? l[0].slug : ''; };
  const mug = c => c.pic === '-' || c.full ? '' : faceOf(c.pic || byName.get(c.name) || starts(c.name));
  // a long word gets one place where it may break, so its letters can stay big on a small card
  const parts = w => {
    if (w.length < 10 || w.includes('_')) return [w]; let cut = 0; const far = n => Math.abs(n - w.length / 2);
    for (const m of w.matchAll(/(?<=[aeiouy][a-z]*)(?:[cspt]h|[b-df-hj-np-tv-xz])(?=[aeiouy])/gi)) if (m.index > 2 && w.length - m.index > 3 && (!cut || far(m.index) < far(cut))) cut = m.index;
    return cut ? [w.slice(0, cut), w.slice(cut)] : [w];
  }, soft = s => s.split(/([\s-])/).map(w => parts(w).join('\u00AD')).join(''), widest = s => Math.max(6, ...s.split(/[\s-]/).flatMap(w => parts(w).map((x, i, l) => x.length + (l.length > 1 && !i ? .5 : 0))));
  const isDone = z => !!z && (z.won || z.tries.length - z.tries.filter(t => right(z.n, t)).length >= TRIES);
  const cardsOf = n => all[n].flatMap(g => g.cards), right = (n, t) => new Set(t.map(i => cardsOf(n)[i].g)).size === 1;
  const misses = z => z.tries.filter(t => !right(z.n, t)).length;
  let facts = null; const proof = c => puzzleProof(facts ||= puzzleFacts({ characters: CHARACTERS_RAW, spots: SPOTS_RAW, gags: GAGS_RAW, cutaways: CUTAWAYS_RAW, notes: NOTES_RAW, lore: LORE_RAW, episodes: EPISODES, summaries: SUMMARIES_RAW, references: REFERENCES_RAW, guides: GUIDES_RAW, canon: CANON_RAW }), c);
  const sort = sub => {
    if (sub === 'more') { archive(); return; }
    const today = sub == null || sub === '' || +sub - 1 === todays(), n = today ? todays() : +sub - 1;
    if (!today && !open().includes(n)) { location.hash = 'play/sort/more'; return; }
    const z = today ? (F.sortNow?.day === day() && F.sortNow.n === n ? F.sortNow : F.sortNow = { day: day(), n, tries: [], won: false }) : F.sort[n] ||= { n, tries: [], won: false };
    board(z, today);
  };
  const board = (z, today) => {
    const cards = cardsOf(z.n), order = cards.map((_, i) => i).sort((a, b) => hash(z.n + 'card' + a) - hash(z.n + 'card' + b)); let picked = [];
    const solved = () => z.tries.filter(t => right(z.n, t)).map(t => cards[t[0]].g), at = s => el().querySelector(s), say = t => { at('[data-say]').textContent = t; };
    const row = g => `<li class="g${g}"><strong>${esc(all[z.n][g].label)}</strong><span>${all[z.n][g].cards.map(c => esc(c.name)).join(', ')}</span></li>`;
    const paint = () => {
      const got = solved(), left = TRIES - misses(z);
      at('[data-got]').innerHTML = got.map(row).join(''); at('[data-got]').hidden = !got.length;
      at('[data-cards]').innerHTML = order.filter(i => !got.includes(cards[i].g)).map(i => { const c = cards[i]; return `<button data-card="${i}" aria-pressed="${picked.includes(i)}" style="--n:${widest(c.name)}">${mug(c)}<span>${esc(soft(c.name)).replace('___', '<u aria-label="blank">&nbsp;&nbsp;&nbsp;&nbsp;</u>')}</span></button>`; }).join('');
      at('[data-left]').innerHTML = `Mistakes left: <b>${left}</b> <span aria-hidden="true">${'<i></i>'.repeat(left)}</span>`; buttons();
    };
    const buttons = () => { at('[data-check]').setAttribute('aria-disabled', picked.length !== 4); at('[data-clear]').setAttribute('aria-disabled', !picked.length); };
    if (isDone(z)) { over(z, today); return; }
    el().innerHTML = `<h2>${today ? 'Sort it out' : `Sort it out, puzzle ${z.n + 1}`}</h2><p>Find four groups of four. Some cards look like they fit in two places, but there is only one way to sort them all.${today ? ' It pays 20 points, minus 3 for each mistake, plus 1 for each day in a row, up to 10.' : z.paid ? ' You already took your shot at the points here, so this one is just for fun.' : ' It pays 8 points, minus 1 for each mistake.'}</p>
    <ul class="so-got" data-got hidden></ul><div class="so-cards" data-cards role="group" aria-label="Cards"></div><p class="so-say" data-say role="status"></p><p class="so-left" data-left></p>
    <div class="row so-do"><button class="btn go" data-check>Check these four</button><button class="btn" data-mix>Shuffle</button><button class="btn" data-clear>Clear</button></div><div class="row"><a class="lk" href="#play/sort/more">Older puzzles</a><a class="lk" href="#play">Leave the game</a></div>`; paint();
    el().onclick = e => {
      const b = e.target.closest('[data-card]');
      if (b) {
        const i = +b.dataset.card; if (picked.includes(i)) picked = picked.filter(x => x !== i); else if (picked.length < 4) picked.push(i); else { say('You already have four. Take one out first.'); return; }
        b.setAttribute('aria-pressed', picked.includes(i)); say(picked.length ? `${picked.length} of 4 picked.` : ''); buttons(); return;
      }
      if (e.target.closest('[data-mix]')) { order.splice(0, order.length, ...shuffle([...order])); paint(); at('[data-mix]').focus({ preventScroll: true }); return; }
      if (e.target.closest('[data-clear]')) { picked = []; el().querySelectorAll('[data-card]').forEach(x => x.setAttribute('aria-pressed', false)); say(''); buttons(); return; }
      if (!e.target.closest('[data-check]')) return; if (picked.length !== 4) { say('Pick four cards first.'); return; }
      const t = [...picked].sort((a, b) => a - b); if (z.tries.some(x => x.join() === t.join())) { say('You tried those four already.'); return; }
      const now = today ? F.sortNow : F.sort[z.n]; // a sync may have put another copy in place of this one
      if (now !== z) { if (now?.n === z.n && now.day === z.day && isDone(now)) { over(now, today, true); return; } if (!today) F.sort[z.n] = z; else if ((now?.day || '') <= z.day) F.sortNow = z; }
      z.tries.push(t); const hit = right(z.n, t), most = Math.max(...[0, 1, 2, 3].map(g => t.filter(i => cards[i].g === g).length));
      if (hit) picked = []; z.won = solved().length === 4; save();
      if (isDone(z)) { finish(z, today); return; }
      paint(); say(hit ? `Yes: ${all[z.n][cards[t[0]].g].label}.` : `${most === 3 ? 'So close. One card is wrong.' : 'Not a group.'} ${plural(TRIES - misses(z), 'mistake')} left.`);
      if (hit) at('[data-card]').focus({ preventScroll: true }); else if (!h.calm.matches) { const c = at('[data-cards]'); c.classList.remove('no'); void c.offsetWidth; c.classList.add('no'); }
    };
  };
  const finish = (z, today) => {
    const found = z.tries.filter(t => right(z.n, t)).length, m = misses(z), before = F.sort[z.n]?.paid;
    if (today) { const y = new Date(z.day + 'T12:00'); y.setDate(y.getDate() - 1); if ((F.sortLast || '') < z.day) { F.sortStreak = F.sortLast === day(y) ? (F.sortStreak || 0) + 1 : 1; F.sortLast = z.day; } F.best.sortStreak = Math.max(F.best.sortStreak || 0, F.sortStreak); F.sort[z.n] = { n: z.n, tries: z.tries, won: z.won, ...(F.sort[z.n]?.did ? { did: 1 } : {}) }; }
    const kept = F.sort[z.n]; if (z.won && !before) F.sorted = (F.sorted || 0) + 1; if (z.won || before) kept.paid = 1; if (z.won) kept.did = 1; save();
    const n = today ? z.won ? 20 - m * 3 + Math.min(10, F.sortStreak) : found * 2 : before ? 0 : z.won ? 8 - m : found; win(n); if (z.won) party(); over(z, today, true, n);
  };
  const over = (z, today, fresh, paid = null) => {
    const m = misses(z), cards = cardsOf(z.n), grid = z.tries.map(t => t.map(i => squares[cards[i].g]).join('')).join('\n');
    const text = `Family Guy Sort it out, puzzle ${z.n + 1}: ${z.won ? m ? `solved with ${plural(m, 'mistake')}` : 'solved with no mistakes' : 'not this time'}${today && F.sortStreak > 1 ? `, ${F.sortStreak} days in a row` : ''}\n${grid}\n`;
    el().innerHTML = `${endBox({ head: z.won ? m ? 'Sorted!' : 'Sorted, with no mistakes!' : 'Not this time', pay: paid, stamp: z.won ? m ? 'Solved!' : 'Perfect!' : '', say: `${z.won ? m ? `You solved it with ${plural(m, 'mistake')}. ` : '' : `You found ${z.tries.length - m} of the 4 groups. `}${today ? `${F.sortStreak > 1 ? `That is ${F.sortStreak} days in a row. ` : ''}A new one comes at midnight.` : `This was puzzle ${z.n + 1}.`}`,
      row: `${today ? '<a class="btn go" href="#play/sort/more">Play an older puzzle</a>' : '<button class="btn go" data-over>Play it again</button>'}<button class="btn" data-copy>Copy my result</button>${today ? '' : '<a class="lk" href="#play/sort/more">Older puzzles</a>'}<a class="lk" href="#play">More games</a>` })}<p role="status" data-said></p>${today ? '<p>Everybody gets the same puzzle today. This is how your guesses went:</p>' : ''}
    <div class="so-grid" role="img" aria-label="${plural(z.tries.length, 'guess').replace(/guesss$/, 'guesses')}, ${plural(m, 'mistake')}">${grid.split('\n').map(l => `<div>${l}</div>`).join('')}</div>
    <h3 class="so-why">Why they go together</h3>${all[z.n].map((g, i) => `<section class="so-group g${i}"><h4>${esc(g.label)}</h4><ul>${g.cards.map(c => { const f = proof(c), ep = f?.ep && byCode(f.ep); return `<li>${mug(c)}<div><b>${esc(c.full || c.name)}</b> ${f ? esc((c.is.test(f.name) ? '' : f.name + ': ') + f.text) : ''}${ep ? ` <a href="${epHref(ep)}">${esc(ep.title)}</a>` : ''}</div></li>`; }).join('')}</ul></section>`).join('')}`;
    if (fresh) el().querySelector('h2').focus({ preventScroll: true }); if (fresh) el().scrollIntoView({ block: 'start' });
    el().onclick = e => {
      const said = el().querySelector('[data-said]');
      if (e.target.closest('[data-copy]')) navigator.clipboard.writeText(text + 'https://familyguystudyguide.com/#play/sort').then(() => { said.textContent = 'Copied. Paste it anywhere.'; }, () => { said.textContent = text; });
      else if (e.target.closest('[data-over]')) { const { paid, did } = F.sort[z.n] || {}; F.sort[z.n] = { n: z.n, tries: [], won: false, ...(did || z.won ? { did: 1 } : {}), ...(paid || z.tries.length ? { paid: 1 } : {}) }; save(); board(F.sort[z.n], false); }
    };
  };
  const archive = () => {
    const l = open().reverse(), did = n => F.sort[n]?.won || F.sort[n]?.did; el().onclick = null;
    el().innerHTML = `<h2>Older puzzles</h2><p>Every puzzle lands here the day after it comes out. Each one pays 8 points the first time, minus 1 for each mistake. <b>${l.filter(did).length} of ${l.length} solved.</b></p><div class="row"><a class="btn go" href="#play/sort">Today's puzzle</a>${back}</div>
    <ul class="so-old">${l.map(n => { const z = F.sort[n], s = did(n) ? 'Solved' : !z || !z.tries.length ? z?.paid ? 'Play again' : 'Not played' : z.won ? 'Solved' : isDone(z) ? 'Missed' : 'Started'; return `<li class="${s === 'Solved' ? 'done' : ''}"><a href="#play/sort/${n + 1}"><b>Puzzle ${n + 1}</b><span>${s}</span></a></li>`; }).join('')}</ul>`;
  };

  // ---- what came first? ----
  let pool = null; const place = new Map(eps.map((e, i) => [e, i]));
  const events = () => pool ||= orderEvents(people.map(p => ({ slug: p.slug, name: p.name, facts: p.facts.map(f => ({ text: f.text, eps: f.eps || [] })) })), ARCS.map(a => ({ beats: a.beats }))).map(x => ({ ...x, ep: typeof x.ep === 'string' ? byCode(x.ep) : x.ep })).filter(x => x.ep && x.ep.e && place.has(x.ep));
  let seen = [];
  const deal = run => { // far apart to begin with, closer together as the streak grows
    const gap = run < 3 ? 45 : run < 7 ? 25 : run < 12 ? 12 : 4;
    for (let k = 0; k < 60; k++) { const out = []; for (const x of shuffle(events().filter(x => k > 30 || !seen.includes(x.text)))) { if (out.every(y => Math.abs(place.get(x.ep) - place.get(y.ep)) >= gap && y.who !== x.who)) out.push(x); if (out.length === 4) { seen = [...seen, ...out.map(x => x.text)].slice(-120); return out; } } }
    return shuffle(events()).slice(0, 4);
  };
  // the board for a game about order. o: { top, want: the right order, pic(x), note(x), key: where the best run is kept, more: [after a right one, after a wrong one] }
  const runs = {}; // going off to read about an answer keeps the streak, and leaving a board without an answer ends it
  const rack = o => {
    let run = runs[o.key] || 0;
    const next = () => {
      runs[o.key] = 0;
      const { want, top, pic, note, after = '' } = o.deal(run), N = want.length; let l = shuffle(want); if (l.every((x, i) => x === want[i])) l = [l[1], l[0], ...l.slice(2)];
      el().innerHTML = `${top(run)}
      <ol class="or-list">${l.map((x, i) => `<li data-i="${i}"><span class="or-grip" aria-hidden="true"></span><p>${esc(x.brief || x.text)}</p><span class="or-move"><button data-up aria-label="Move up: ${esc(x.brief || x.text)}">\u25B2</button><button data-down aria-label="Move down: ${esc(x.brief || x.text)}">\u25BC</button></span></li>`).join('')}</ol>
      <p class="so-say" role="status" data-say></p><div class="row" data-foot><button class="btn go" data-check>Check the order</button><a class="lk" href="#play">Leave the game</a></div>`;
      const list = el().querySelector('.or-list'), say = t => { el().querySelector('[data-say]').textContent = t; }, rows = () => [...list.children];
      const ends = () => rows().forEach((x, i, a) => { x.querySelector('[data-up]').setAttribute('aria-disabled', i === 0); x.querySelector('[data-down]').setAttribute('aria-disabled', i === a.length - 1); }); ends();
      let done = false;
      list.onpointerdown = e => {
        const li = e.target.closest('li'); if (!li || done || e.button || e.target.closest('button') || (e.pointerType !== 'mouse' && !e.target.closest('.or-grip'))) return; e.preventDefault();
        let from = e.clientY; li.classList.add('held'); list.setPointerCapture(e.pointerId);
        const move = v => {
          const y = v.clientY, top = li.offsetTop; // a quick drag can pass several rows at once
          for (let up; (up = li.previousElementSibling) && y < up.getBoundingClientRect().top + up.offsetHeight / 2;) up.before(li);
          for (let down; (down = li.nextElementSibling) && y > down.getBoundingClientRect().top + down.offsetHeight / 2;) down.after(li);
          from += li.offsetTop - top; li.style.transform = `translateY(${y - from}px)`;
        }, end = () => { list.removeEventListener('pointermove', move); list.removeEventListener('pointerup', end); list.removeEventListener('pointercancel', end); li.classList.remove('held'); li.style.transform = ''; ends(); say(`Now number ${rows().indexOf(li) + 1} of ${N}.`); };
        list.addEventListener('pointermove', move); list.addEventListener('pointerup', end); list.addEventListener('pointercancel', end);
      };
      el().onclick = e => {
        const u = e.target.closest('[data-up],[data-down]'), li = u?.closest('li');
        if (u && !done) { const by = u.matches('[data-up]') ? li.previousElementSibling : li.nextElementSibling; if (!by) { say(`Already at the ${u.matches('[data-up]') ? 'top' : 'bottom'}.`); return; } if (u.matches('[data-up]')) by.before(li); else by.after(li); ends(); u.focus({ preventScroll: true }); say(`Now number ${rows().indexOf(li) + 1} of ${N}.`); return; }
        if (e.target.closest('[data-more]')) { next(); el().scrollIntoView({ block: 'start' }); el().querySelector('.or-move button').focus({ preventScroll: true }); const t = el().querySelector('h2'); aloud(t ? `New story: ${t.textContent}.` : `${el().querySelectorAll('.or-list li').length} new ones to put in order.`); return; }
        if (!e.target.closest('[data-check]') || done) return; done = true;
        const mine = rows().map(x => l[+x.dataset.i]), good = mine.filter((x, i) => x === want[i]).length, ok = good === N; run = runs[o.key] = ok ? run + 1 : 0; F.best[o.key] = Math.max(F.best[o.key] || 0, run); F[o.key + 'Day'] = day(); save(); if (ok) { win(4 + Math.min(4, run - 1)); if (run % 5 === 0) party(); }
        list.classList.add('told'); list.innerHTML = want.map((x, i) => { const p = mine.indexOf(x); return `<li class="${p === i ? 'yes' : 'no'}">${pic(x)}<div><p>${esc(x.text)}</p><p class="meta"><b>${p === i ? 'Right spot' : `You had this at number ${p + 1}`}</b> ${note(x)}</p></div></li>`; }).join('');
        list.before(el().querySelector('[data-say]'), el().querySelector('[data-foot]')); if (el().getBoundingClientRect().top < 0) el().scrollIntoView({ block: 'start' }); // the answer reads from the top
        say(ok ? `${run > 1 ? `Right. That is ${run} in a row.` : 'Right. Get the next one and you have a streak.'}` : `Not quite. ${good ? `${good} of ${N} ${good === 1 ? 'was' : 'were'} in the right spot.` : 'None were in the right spot.'} Here is the real order.`); const s = el().querySelector('[data-say]'); s.removeAttribute('role'); aloud(s.textContent);
        el().querySelector('[data-foot]').innerHTML = `<button class="btn go" data-more>${o.more[ok ? 0 : 1]}</button>${after}${back}`; el().querySelector('[data-more]').focus({ preventScroll: true });
      };
    }; next();
  };
  const order = () => rack({ key: 'order', more: ['Next four', 'Try four more'], deal: run => ({
    want: deal(run).sort((a, b) => place.get(a.ep) - place.get(b.ep)),
    top: run => `<div class="row spread"><b>What came first?</b><b>${run ? `${run} in a row` : F.best.order ? `Best run: ${F.best.order}` : 'Oldest at the top'}</b></div><p>Put these in the order the episodes aired, with the oldest at the top. Drag them, or use the arrows. Getting it right pays 4 points, and more when you do it several times in a row.</p>`,
    pic: x => `<a class="or-pic" href="${epHref(x.ep)}" tabindex="-1" aria-hidden="true">${scene(x.ep) || faceOf(x.who)}</a>`,
    note: x => `<a href="${epHref(x.ep)}">${esc(x.ep.title)}</a>, ${x.ep.code}, ${new Date(x.ep.date + 'T12:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}` }) });
  return { sort, order, plot: () => plotGame({ ...h, rack }), done: () => F.sortNow?.day === day() && F.sortNow.n === todays() && isDone(F.sortNow) };
};
