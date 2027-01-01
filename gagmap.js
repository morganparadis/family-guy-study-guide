// The running gag map: a cork board of photos beside a grid of every episode. No string shows until a gag is pointed at or picked.
// #gags is the board, #gags/12 is one gag, and #gags/5x3 is one episode. app.js reads the gags and hands them over.
const makeGagMap = app => {
  const { $, eps, epAt, seasons, byCode, epHref, code, esc, num, plural, norm, day, calm, gags, gagsIn, pics, showPic, card, cardGrid, play, tube, reel, run, placeChips } = app;
  const KIND = { gag: ['Gags', 'Running gag'], who: ['Characters', 'Recurring character'], spoof: ['Spoofs', 'Favorite spoof'], theme: ['Themes', 'Recurring theme'] };
  // what goes on the board first
  const FAVES = ['Giant chicken fights', 'Surfin\' Bird', 'Peter hurts his knee', 'Evil Monkey', 'Cleveland\'s bathtub', 'Consuela', 'Star Wars', 'Kool-Aid Man', 'Time machine', 'Cool Whip', 'Wacky inflatable tube man', 'Live studio ostrich'];
  // a picture chosen by hand because it really shows the gag: a clip from clips.js by its id, or a photo from refpics.js by its name
  const OWN = { 'Giant chicken fights': '3o6Ztk40j40PSgCyf6', 'Evil Monkey': 'l0HluVRlGyuCOYQhi', '"Giggity"': 'Dz62ImmWRzAkw', 'Road House': 'Patrick Swayze', '"Road to" trips': 'Road to Morocco', 'Jillian': 'SYv4Pr3U6izOHJ6yPh', 'Connie D\'Amico': 'LnEh8hh0vnuhKysn1m', 'Muppets and Sesame Street': 'The Muppets', 'Robots': '2aSqQG4tQnERyjNu0u', 'Presidents': 'xUOxf24LX36thI3eZW', 'The Godfather and The Sopranos': 'L7VC4c8iCfo2eLKecf', 'Rerun favorites': 'I Love Lucy', 'Shakespeare': 'William Shakespeare', 'The Civil War': 'American Civil War', 'Horses': 'l2RnB2jptSfwZOvXW', 'Birds': 'llOKypqzQt1shjCj4S', 'Bible stories': 'kgCf3wLPIhGw2bfdjl', 'Red Sox and Fenway Park': 'Fenway Park', 'Ollie Williams': 'l0HlPwMAzh13pcZ20', 'Clowns': 'l2QEfHzkB01r9wOfC', 'Pigs': 'l0HlNan4mSrmr7ltK', 'Frogs and toads': 'GmmGf6GkfCkcvQwld8', 'Museum trips': 'SqrH2g5nHHV1AXeYjp', 'The Olympics': 'Olympic Games', 'Tennis': 'l46C4xCduX4iqywMg', 'Boxing': 'xUOxflHpUS3AqnN4s0', 'Tattoos': 'cIDS1NaUE4kDb758sO', 'Pirates': 'sjx4x80mDbyxI5nrbe', 'Magicians': 'TATCP3a1diYKm1LPH1', 'The piano at home': '3oEjHHzN3gYNhUwGQw', 'Gambling': 'Las Vegas', 'Guitars': '26ufnyAYNTH72JJde', 'Wigs and toupees': 'NdYrsZ261wR2PCfgHB', 'Video games': 'X3YLvzq7MWiBgVQrs3', 'Talk shows': 'i3DgtOLjuNdBatRBmV', 'Birthdays': 'uBaELdH4Nnbooh2jRk', 'The Kennedys': 'John F. Kennedy', 'Crime shows': 'CSI: Crime Scene Investigation', 'Family sitcoms': 'Full House', 'Streaming services': 'UowJc4Vqy1G9Yx3Dwn' };
  const SHOW = 12, SHAPE = matchMedia('(max-width:760px)'); // on a narrow screen the grid goes under the board, and squares light up without strings
  const named = new Map(gags.map(g => [g.name, g])), big = [...gags].sort((a, b) => b.at.length - a.at.length), own = new Map(Object.entries(OWN));
  const faves = [...new Set([...FAVES.map(f => named.get(f)).filter(Boolean), ...big])].slice(0, SHOW);
  const order = new Map(eps.map((e, i) => [e, i])), inOrder = g => [...g.at].sort((a, b) => order.get(a.ep) - order.get(b.ep));
  const key = ep => ep.s + 'x' + ep.n, count = ep => (gagsIn.get(ep) || []).length;
  let kind = '', q = '', shown = SHOW, pick = null, peek = null, built = false, back = null, moved = false, keyed = false, step = null, touch = false, tipFor = null;
  const open = () => !$('v-gags').hidden, isGag = p => !!p?.at;

  // ---- pictures: the gag itself, else the person or thing it is named for, else a scene from one of its episodes, and the tag says which ----
  const picFor = (g, used = new Set(), ep) => {
    const here = ep && pics.exact(ep, g.name); if (here && !used.has(here.src)) { used.add(here.src); return here; }
    for (const x of g.at) { const p = pics.exact(x.ep, g.name); if (p && !used.has(p.src)) { used.add(p.src); return p; } }
    const id = own.get(g.name), c = id && app.clips.find(c => c[1] === id);
    if (c) return { ...pics.clip(c), exact: true };
    const once = p => { if (!p || used.has(p.src)) return null; used.add(p.src); return p; };
    const slug = g.star || pics.whoIn(g.name), thing = once(pics.ref(id || g.name)); if (thing) return thing;
    const face = slug && once(g.kind === 'who' ? pics.who(slug) : pics.who(slug, g.name, null, used)); if (face) return face;
    return pics.gag(g.name, g.at[0].note, g.at[0].ep);
  };
  const shot = (p, live) => !p || !(p.src || p.plate) ? '' : `<span class="shot">${live && p.film ? tube(p.film) : live && p.clip && p.exact ? play(p.clip) : showPic(p)}${p.tag && !p.exact ? `<span class="tag">${esc(p.tag)}</span>` : ''}</span>`;
  const pinned = (g, used, under, ep) => `<li><a class="gm-card" href="#gags/${g.i}" data-g="${g.i}"><i class="gm-pin"></i>${shot(picFor(g, used, ep))}<b>${esc(g.name)}</b><small>${under || plural(g.at.length, 'moment')}</small></a></li>`;

  // ---- the board ----
  const hay = new Map(), words = g => { if (!hay.has(g)) hay.set(g, [norm(g.name), norm(g.about), norm(g.at.map(x => x.note + ' ' + x.ep.title).join(' '))]); return hay.get(g); };
  const found = () => {
    if (!q) return kind ? big.filter(g => g.kind === kind) : faves;
    const w = norm(q).split(/[^a-z0-9]+/).filter(Boolean); if (!w.length) return [];
    return big.map(g => { const [n, a, l] = words(g); let k = n.startsWith(w[0]) ? 2 : 0; for (const x of w) { if (n.includes(x)) k += 9; else if (a.includes(x)) k += 3; else if (l.includes(x)) k += 1; else return [g, 0]; } return [g, k]; }).filter(x => x[1]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
  };
  const drawBoard = () => {
    const l = found(), used = new Set(), tabs = [['', 'Favorites'], ...Object.entries(KIND).map(([k, v]) => [k, v[0], gags.filter(g => g.kind === k).length])];
    $('gm-left').innerHTML = `<div class="gm-tabs" role="group" aria-label="What to show on the board">${tabs.map(([k, name, n]) => `<button data-kind="${k}" aria-pressed="${!q && kind === k}">${name}${n ? ` <span>${n}</span>` : ''}</button>`).join('')}</div>`
      + (l.length ? `<ul class="gm-board">${l.slice(0, shown).map(g => pinned(g, used)).join('')}</ul>` : `<p class="gm-none">Nothing on the board matches that. Try a name, a show, or a thing, like “monkey” or “pizza.”</p>`)
      + (l.length > shown ? `<div class="gm-row"><button class="btn" data-more>Show ${Math.min(SHOW, l.length - shown)} more</button><span>${shown} of ${l.length}</span></div>` : '');
    $('gm-found').textContent = q ? `${num(l.length)} ${l.length === 1 ? 'match' : 'matches'} for “${q}.”` : '';
    $('gm-more').hidden = true; $('gm-more').innerHTML = '';
  };

  // ---- one gag, or one episode ----
  const epLink = ep => `<a href="${epHref(ep)}">${esc(ep.title)}</a>`;
  const drawGag = g => {
    const l = inOrder(g), first = l[0].ep, last = l.at(-1).ep, used = new Set(), near = new Map(), off = l.filter(x => !cellEl(x.ep)).length;
    for (const x of l) for (const o of gagsIn.get(x.ep)) if (o.g !== g) near.set(o.g, (near.get(o.g) || 0) + 1);
    const kin = [...near].filter(x => x[1] > 1).sort((a, b) => b[1] - a[1]).slice(0, 6), kinPics = new Set(), p = picFor(g);
    $('gm-left').innerHTML = `<div class="gm-row gm-back"><a class="btn" href="#gags" data-clear>Back to the board</a></div>
      <article class="gm-big"><i class="gm-pin"></i>${shot(p, true)}<div><p class="gm-kind">${KIND[g.kind][1]}</p><h2 id="gm-name" tabindex="-1">${esc(g.name)}</h2><p>${esc(g.about)}</p>
      <dl><div class="gm-n"><dt>Moments listed</dt><dd>${l.length}</dd></div><div><dt>First listed</dt><dd>${epLink(first)} <span>${code(first)}, ${day(first.date)}</span></dd></div>${last === first ? '' : `<div><dt>Latest listed</dt><dd>${epLink(last)} <span>${code(last)}, ${day(last.date)}</span></dd></div>`}</dl>
      ${off ? `<p class="gm-note">${off === 1 ? 'One is a special, which has' : `${off} are specials, which have`} no square on the grid.</p>` : ''}${p?.credit ? `<p class="gm-note"><a href="${p.credit}">Photo: Wikimedia Commons</a></p>` : ''}</div></article>`;
    $('gm-more').innerHTML = `<h2>The moments we have listed</h2><p>These are picks, not a full count. There may be more.</p>${cardGrid(l.map(x => card(pics.gag(g.name, x.note, x.ep, used), epLink(x.ep), esc(x.note) + '.', `<p class="meta">${code(x.ep)}</p>`)))}`
      + (kin.length ? `<h2 class="sec">Often in the same episodes</h2><ul class="gm-board gm-kin">${kin.map(([o, n]) => pinned(o, kinPics, `${n} episodes in common`)).join('')}</ul>` : '') + placeChips(l.map(x => key(x.ep)));
    $('gm-more').hidden = false;
  };
  const drawEp = ep => {
    const l = gagsIn.get(ep) || [], used = new Set(), p = pics.scene(ep) || pics.moment(ep, used); if (p) used.add(p.src);
    const some = l.slice(0, SHOW);
    $('gm-left').innerHTML = `<div class="gm-row gm-back"><a class="btn" href="#gags" data-clear>Back to the board</a></div>
      <article class="gm-big gm-ep">${p ? shot({ ...p, tag: '' }) : ''}<div><p class="gm-kind">${code(ep)}, ${day(ep.date)}</p><h2 id="gm-name" tabindex="-1">${esc(ep.title)}</h2><p>${l.length ? `${plural(l.length, 'thing')} from the board ${l.length === 1 ? 'turns' : 'turn'} up in this one.` : 'Nothing from the board is listed for this one.'}</p><p><a href="${epHref(ep)}">Open the episode guide</a></p></div></article>`
      + (l.length ? `<ul class="gm-board gm-in">${some.map(x => pinned(x.g, used, esc(x.note) + '.', ep)).join('')}</ul>` : '');
    $('gm-more').innerHTML = l.length > SHOW ? `<h2>Also in this episode</h2><ul class="gm-board gm-kin">${l.slice(SHOW).map(x => pinned(x.g, used, esc(x.note) + '.', ep)).join('')}</ul>` : '';
    $('gm-more').hidden = l.length <= SHOW;
  };

  // ---- the grid ----
  const cellEl = ep => $('gm-grid').querySelector(`[data-e="${key(ep)}"]`);
  const build = () => {
    built = true; const wide = Math.max(...eps.map(e => e.e)), all = eps.filter(e => e.e).map(count).filter(Boolean).sort((a, b) => a - b);
    // three shades that each cover about a third of the episodes, however many gags there are
    const lo = all[Math.floor(all.length / 3)] || 1, hi = Math.max(lo + 1, all[Math.floor(all.length * 2 / 3)] || 2), span = (a, b) => a === b ? a : `${a} to ${b}`;
    $('gm-grid').style.setProperty('--n', wide);
    $('gm-grid').innerHTML = seasons.filter(s => eps.some(e => e.s === s && e.e)).map(s => `<b>${s}</b>` + Array.from({ length: wide }, (_, i) => { const ep = epAt.get(s + '|' + (i + 1)), n = ep ? count(ep) : 0; return ep ? `<i data-e="${key(ep)}" class="${n > hi ? 'n3' : n > lo ? 'n2' : n ? 'n1' : ''}"></i>` : '<s></s>'; }).join('')).join('');
    $('gm-key').innerHTML = `<span><i class="n1"></i>${span(1, lo)} ${lo === 1 ? 'gag' : 'gags'}</span><span><i class="n2"></i>${span(lo + 1, hi)}</span><span><i class="n3"></i>${hi + 1} or more</span>`;
    $('gm-ep').innerHTML = '<option value="">Choose an episode</option>' + eps.filter(count).map(e => `<option value="${key(e)}">${esc(code(e) + ': ' + e.title)} (${count(e)})</option>`).join('');
  };
  const light = fresh => {
    const now = peek || pick, lit = isGag(now) ? now.at.map(x => x.ep) : now ? [now] : [];
    $('gm-grid').classList.toggle('picked', !!now);
    $('gm-grid').querySelectorAll('.lit').forEach(c => c.classList.remove('lit')); for (const ep of lit) cellEl(ep)?.classList.add('lit');
    $('gm-title').textContent = isGag(now) ? now.name : now ? now.title : 'Every episode';
    $('gm-hint').textContent = isGag(now) ? `${plural(now.at.length, 'moment')} listed, lit up below` : now ? code(now) : 'One square each, one row a season';
    strings(fresh);
  };
  // a string runs from the pushpin to each square, behind the photos, so only the pin and the open cork show it
  const strings = fresh => {
    const svg = $('gm-strings'), now = peek || pick, box = $('gm-web').getBoundingClientRect(); if (!now || SHAPE.matches || !box.width) { svg.innerHTML = ''; return; }
    const mid = el => { const r = el.getBoundingClientRect(); return [r.x + r.width / 2 - box.x, r.y + r.height / 2 - box.y]; }, line = (pin, cell) => { if (!pin || !cell) return ''; const [x1, y1] = mid(pin), [x2, y2] = mid(cell), sag = Math.min(26, Math.hypot(x2 - x1, y2 - y1) * .05); return `<path pathLength="1" d="M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + sag} ${x2} ${y2}"/>`; };
    const pin = g => $('gm-left').querySelector(`[data-g="${g.i}"] .gm-pin`);
    const out = isGag(now) ? (p => now.at.map(x => line(p, cellEl(x.ep))))(now === pick ? $('gm-left').querySelector('.gm-big .gm-pin') : pin(now)) : (gagsIn.get(now) || []).map(x => pin(x.g)).filter(p => p && p.getBoundingClientRect().y < innerHeight - 40).map(p => line(p, cellEl(now))); // only to the photos on the screen
    svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`); svg.classList.toggle('many', out.length > 24); svg.innerHTML = out.join('');
    svg.classList.remove('go'); if (fresh && !calm.matches) { svg.getBoundingClientRect(); svg.classList.add('go'); }
  };
  const look = g => { if (g === peek) return; peek = g; light(true); };

  // ---- the label on a square, with its picture ----
  const hideTip = () => { tipFor?.classList.remove('hot'); tipFor = null; $('gm-tip').hidden = true; $('gm-tip').innerHTML = ''; };
  const showTip = cell => {
    if (cell === tipFor) return; hideTip(); tipFor = cell; cell.classList.add('hot');
    const ep = byCode(cell.dataset.e), here = gagsIn.get(ep) || [], mine = isGag(pick) && here.find(x => x.g === pick), tip = $('gm-tip');
    const hit = mine ? pics.exact(ep, pick.name) : here.map(x => pics.exact(ep, x.g.name)).find(Boolean), p = mine ? hit || pics.scene(ep) || pics.moment(ep) : pics.scene(ep) || hit || pics.moment(ep);
    tip.innerHTML = `${p ? `<div class="shot">${mine && p.clip && p.exact ? reel(p.clip) : showPic(p)}</div>` : ''}<b>${esc(ep.title)}</b><span class="gm-code">${code(ep)}</span><span>${mine ? esc(mine.note) + '.' : here.length ? here.slice(0, 3).map(x => esc(x.g.name)).join(', ') + (here.length > 3 ? `, and ${here.length - 3} more` : '') : 'No gag listed'}</span>${touch ? '<span><u>Tap the square again to open it</u></span>' : ''}`;
    tip.hidden = false; run(tip.querySelector('.vid'));
    const w = $('gm-web').getBoundingClientRect(), r = cell.getBoundingClientRect(), t = tip.getBoundingClientRect(), up = r.y - t.height - 10 > 0;
    tip.style.left = Math.max(0, Math.min(w.width - t.width, r.x + r.width / 2 - w.x - t.width / 2)) + 'px';
    tip.style.top = (up ? r.y - w.y - t.height - 10 : r.bottom - w.y + 10) + 'px';
  };
  const cellAt = (e, far) => {
    let best; for (const c of $('gm-grid').querySelectorAll(pick && isGag(pick) ? '.lit' : '[data-e]')) { const r = c.getBoundingClientRect(), d = Math.hypot(Math.max(r.x - e.clientX, 0, e.clientX - r.right), Math.max(r.y - e.clientY, 0, e.clientY - r.bottom)); if (d < far) { far = d; best = c; } }
    return best || e.target.closest('[data-e]');
  };

  // ---- drawing and moving around ----
  const draw = to => {
    if (!built) build();
    const had = pick; hideTip(); peek = null; pick = !to ? null : /^\d+$/.test(to) ? gags[to] || null : byCode(to) || null;
    isGag(pick) ? drawGag(pick) : pick ? drawEp(pick) : drawBoard();
    $('v-gags').classList.toggle('gm-on', !!pick); $('gm-ep').value = pick && !isGag(pick) && count(pick) ? key(pick) : '';
    light(true);
    if (!moved) { back = null; return; }
    // the router goes to the top of the page first; this then puts the reader where they were looking
    moved = false; const was = back, stay = step; step = null; if (!pick) back = null;
    requestAnimationFrame(() => {
      if (stay) { scrollTo(0, stay.y); $('gm-ep').focus({ preventScroll: true }); }
      else if (pick) { const top = $('gm-web').getBoundingClientRect().top + scrollY - 14; scrollTo(0, top); $('gm-name').focus({ preventScroll: true }); }
      else { if (was) scrollTo(0, was.y); (isGag(had) && $('gm-left').querySelector(`[data-g="${had.i}"]`) || $('gm-q')).focus({ preventScroll: !!was }); }
      strings();
    });
  };
  const go = to => { const hash = to ? '#gags/' + to : '#gags'; if (location.hash === hash) return; moved = true; location.hash = hash; };
  const clear = () => go('');

  $('v-gags').addEventListener('pointerdown', e => { touch = e.pointerType === 'touch'; }, true);
  $('v-gags').addEventListener('click', e => {
    const t = e.target, b = t.closest('button'), a = t.closest('a');
    if (a?.matches('.gm-card,[data-clear]') && !e.ctrlKey && !e.metaKey && !e.shiftKey) { if (!pick) back = { y: scrollY }; moved = true; }
    else if (b?.dataset.kind != null) { kind = b.dataset.kind; q = $('gm-q').value = ''; shown = SHOW; peek = null; drawBoard(); light(); $('gm-left').querySelector(`[data-kind="${kind}"]`).focus({ preventScroll: true }); }
    else if (b && 'more' in b.dataset) { const from = shown; shown += SHOW; drawBoard(); strings(); $('gm-left').querySelectorAll('.gm-card')[from]?.focus({ preventScroll: true }); }
    else if (b?.id === 'gm-any') { const l = gags.filter(g => g !== pick); if (!pick) back = { y: scrollY }; go(String(l[Math.floor(Math.random() * l.length)].i)); }
    else if (t.closest('#gm-grid')) {
      const cell = cellAt(e, 24); if (!cell) return;
      // a tap shows the label first, and a second tap opens the episode
      if (touch && tipFor !== cell) showTip(cell); else { if (!pick) back = { y: scrollY }; go(cell.dataset.e); }
    } else if (touch) hideTip();
  });
  $('gm-q').addEventListener('input', e => { q = e.target.value.trim(); shown = SHOW; peek = null; if (pick) { pick = null; $('v-gags').classList.remove('gm-on'); $('gm-ep').value = ''; history.replaceState(history.state, '', '#gags'); } hideTip(); drawBoard(); light(); });
  // the arrow keys pick an episode at every press, so the menu keeps the focus and the page stays where it is
  $('gm-ep').addEventListener('pointerdown', () => { keyed = false; });
  $('gm-ep').addEventListener('keydown', e => { keyed = e.key !== 'Enter' && e.key !== ' '; });
  $('gm-ep').addEventListener('change', e => { if (!pick) back = { y: scrollY }; step = keyed ? { y: scrollY } : null; go(e.target.value); });
  // pointing at a photo, or moving to it with the keyboard, tries its strings on
  const cardOf = el => el.closest?.('#gm-left .gm-card'), gagOf = el => gags[cardOf(el).dataset.g];
  $('gm-left').addEventListener('pointerover', e => { if (e.pointerType !== 'touch' && !SHAPE.matches) look(cardOf(e.target) ? gagOf(e.target) : null); });
  $('gm-left').addEventListener('pointerleave', () => look(null));
  $('gm-left').addEventListener('focusin', e => { if (cardOf(e.target)?.matches(':focus-visible')) look(gagOf(e.target)); });
  $('gm-left').addEventListener('focusout', () => look(null));
  $('gm-grid').addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; touch = false; const c = cellAt(e, 3); c ? showTip(c) : hideTip(); });
  $('gm-grid').addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') hideTip(); });
  addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !open() || document.querySelector('.menu [aria-expanded=true]')) return;
    if (tipFor) hideTip(); if (pick) clear(); else if (q) { q = $('gm-q').value = ''; drawBoard(); light(); } else look(null);
  });
  // the grid stays put while the board scrolls, so the strings have to follow
  let due; const follow = () => { if (open() && !due) due = requestAnimationFrame(() => { due = 0; strings(); }); };
  addEventListener('scroll', () => { if (tipFor && open()) hideTip(); follow(); }, { passive: true });
  new ResizeObserver(follow).observe($('gm-web'));
  $('gm-count').textContent = `${num(gags.length)} gags, characters, spoofs, and themes that keep coming back.`;
  return { draw };
};
