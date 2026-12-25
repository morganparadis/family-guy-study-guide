// ---- "Real or Fake Cutaway": ten at a time. The real ones come from the catalog, the fakes from data/fakes.js ----
const FAKES = FAKES_RAW.trim().split(/\r?\n/).map(l => { const [title, text] = l.split('|'); return { title, text }; });
const FAKE_KEY = 'fg-real-or-fake', ROUND = 10;
const fakeRec = mend({ seen: [], best: 0, streak: 0, top: 0 }, (() => { try { return JSON.parse(localStorage.getItem(FAKE_KEY)) || {}; } catch { return {}; } })());
const fakeSave = () => { try { localStorage.setItem(FAKE_KEY, JSON.stringify(fakeRec)); } catch { /* the game still works without it */ } };
let fakeGame = null;
// a real one has to describe the joke, not only say that somebody mentions it
const fakeReal = cuts => cuts.filter(c => c.text.length > 75 && c.text.length < 175 && !/\b(cutaway|episode|flashback|scene|gag|clip|than|since|likens?|compares?|ranks?|mentions?|similar)\b/i.test(c.text));
const fakeDeal = kit => {
  const seen = new Set(fakeRec.seen), take = (l, n, id) => {
    let left = l.filter(x => !seen.has(id(x))); if (left.length < n) { const all = new Set(l.map(id)); fakeRec.seen = fakeRec.seen.filter(k => !all.has(k)); left = l; }
    return kit.shuffle(left).slice(0, n);
  };
  const lies = 4 + Math.floor(Math.random() * 3), rid = c => `${c.ep.s}x${c.ep.e}|${c.title}`;
  const real = take(fakeReal(kit.cuts), ROUND - lies, rid), made = take(FAKES, lies, f => 'fake|' + f.title);
  return kit.shuffle([...real.map(c => ({ real: c, id: rid(c), text: c.text })), ...made.map(f => ({ id: 'fake|' + f.title, title: f.title, text: f.text }))]);
};
const drawFake = kit => {
  const el = document.getElementById('fake'), { esc, plural } = kit, g = fakeGame;
  const begin = () => { fakeGame = { qs: fakeDeal(kit), i: 0, right: 0, top: 0, pick: null }; drawFake(kit); };
  const focus = q => el.querySelector(q)?.focus({ preventScroll: true });
  if (!g) {
    el.innerHTML = `<h2>Real or Fake Cutaway</h2><p>Read what happens and decide: did the show really do this, or did we make it up? Ten at a time, and each one you get right pays 2 points.</p>
    <p>${fakeRec.best ? `Your best round is ${fakeRec.best} out of ${ROUND}. Your longest streak is ${fakeRec.top}.` : 'No score yet.'}</p><div class="row"><button class="btn go" data-fake="begin">Start</button></div>`;
  } else if (g.i >= g.qs.length) {
    el.innerHTML = `${endBox({ head: `You got ${g.right} out of ${g.qs.length}`, pay: g.right * 2, stamp: g.right === ROUND ? 'Perfect!' : g.record && g.right > 5 ? 'New best!' : g.right > 7 ? 'Nice!' : '', say: `${g.right === ROUND ? 'Nobody lies to you and gets away with it.' : g.right > 7 ? 'You can smell a fake from across the street.' : g.right > 4 ? 'About as good as flipping a coin, but with more reading.' : 'We could sell you a bridge.'} ${g.record ? 'That is your best round so far.' : `Your best round is ${fakeRec.best}.`} Your longest streak is ${fakeRec.top}.`,
      row: '<button class="btn go" data-fake="begin">Play again</button><a class="btn" href="#trivia">Try the trivia</a><a class="lk" href="#play">More games</a>' })}${fgScores.on && g.top > 1 && !g.posted ? '<div id="fake-post"></div>' : ''}
    <div class="card"><h3 style="margin:0">The real ones in this round</h3><ul class="miss">${g.qs.filter(q => q.real).map(q => `<li><a href="${kit.cutHref(q.real)}">${esc(q.real.title)}</a>, from "${esc(q.real.ep.title)}"</li>`).join('')}</ul></div>
    <div class="card"><h3 style="margin:0">The ones we made up</h3><ul class="miss">${g.qs.filter(q => !q.real).map(q => `<li>${esc(q.title)}</li>`).join('')}</ul></div>`;
    const post = document.getElementById('fake-post'); if (post) fgScores.sign(post, { board: 'fake', score: Math.min(g.top, 1000), total: 1 }, { onDone: () => { g.posted = true; post.insertAdjacentHTML('beforeend', '<p><a href="#scores">See the leaderboard</a></p>'); } });
  } else {
    const q = g.qs[g.i], done = g.pick !== null, c = q.real, ok = done && g.pick === !!c;
    const film = done && c && kit.videosIn(c.ep).find(v => v[3] === c.title);
    el.innerHTML = `<div class="row" style="justify-content:space-between"><b>Cutaway ${g.i + 1} of ${g.qs.length}</b><b>${g.right} right${fakeRec.streak > 1 ? `, ${fakeRec.streak} in a row` : ''}</b></div><div class="bar"><i style="width:${(g.i + done) / g.qs.length * 100}%"></i></div>
    <div class="card"><p class="q">${esc(q.text)}</p>${done ? `<div aria-live="polite"><p class="typed ${ok ? 'yes' : 'no'}">${ok ? 'Right.' : 'Nope.'} ${c ? 'This one is real.' : 'We made this one up.'}</p>
      ${c ? `<p><a href="${kit.cutHref(c)}">${esc(c.title)}</a>, from <a href="${kit.epHref(c.ep)}">"${esc(c.ep.title)}"</a> (${kit.code(c.ep)}).</p>${film ? `<figure>${kit.tube(film)}</figure>` : kit.scene(c.ep, 'original_untouched') ? `<figure>${kit.scene(c.ep, 'original_untouched')}<figcaption>A scene from the same episode.</figcaption></figure>` : ''}` : ''}</div>` : ''}</div>
    <div class="row">${done ? `<button class="btn go" data-fake="next">${g.i + 1 < g.qs.length ? 'Next cutaway' : 'See results'}</button>` : '<button class="btn go" data-fake="real">Real</button><button class="btn" data-fake="made">Fake</button>'}<button class="lk" data-fake="quit">Quit</button></div>`;
  }
  el.onclick = e => {
    const b = e.target.closest('[data-fake]'), g = fakeGame; if (!b) return; const does = b.dataset.fake;
    if (does === 'begin') { begin(); focus('[data-fake="real"]'); }
    else if (does === 'quit') { fakeGame = null; drawFake(kit); focus('[data-fake]'); }
    else if (does === 'next') {
      g.i++; g.pick = null; if (g.i >= g.qs.length) { g.record = g.right > fakeRec.best; if (g.record) fakeRec.best = g.right; fakeSave(); if (g.right > 7) kit.party(); }
      drawFake(kit); focus(g.i >= g.qs.length ? 'h2' : '[data-fake]'); if (g.i >= g.qs.length && (matchMedia('(max-width:760px)').matches || el.getBoundingClientRect().top < 0)) el.scrollIntoView({ block: 'start' });
    } else if (g.pick === null) {
      const q = g.qs[g.i]; g.pick = does === 'real'; fakeRec.seen.push(q.id);
      if (g.pick === !!q.real) { g.right++; kit.win(2); fakeRec.streak++; fakeRec.top = Math.max(fakeRec.top, fakeRec.streak); g.top = Math.max(g.top, fakeRec.streak); } else fakeRec.streak = 0;
      fakeSave(); drawFake(kit); focus('[data-fake="next"]');
    }
  };
};
