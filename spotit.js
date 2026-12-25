// Two games for the Play page. "Five clues": name it from clues that get easier. "Two truths and a lie": find the fact that belongs to somebody else.
// The sets are in data/clues.js. What you have played is kept with the rest of your points (F.clues, F.clueNow, F.clueGot, F.lies, F.lieGot).
const startSpotIt = h => {
  const { el, esc, plural, shuffle, faceOf, person, people, byCode, epHref, F, save, day, hash, win, party, back } = h;
  const blocks = s => s.trim().split(/\r?\n(?=# )/).map(b => b.split(/\r?\n/)), SITE = 'https://familyguystudyguide.com/#play/', TOTAL = 5;
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'\u2019"]/g, ''), plain = s => norm(s).replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim().replace(/^(the|a|an) /, '');
  const dayNo = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }, today = d => new Date(d + 'T12:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
  const where = (ep, dot = '') => { const e = ep && byCode(ep); return e ? `<a href="${epHref(e)}">"${esc(e.title)}${dot}"</a>` : ''; };
  const still = ep => { const e = byCode(ep), n = e && STILLS[e.s + 'x' + e.n]; return n ? `<img src="https://static.tvmaze.com/uploads/images/medium_landscape/${Math.floor(n / 2500)}/${n}.jpg" alt="Scene from ${esc(e.title)}">` : ''; };
  const here = (game, sub) => { const at = '#play/' + game; return sub ? location.hash === at + '/' + sub : location.hash === at; };
  // the same share row for both: the phone's own share sheet if there is one, and copying
  const shareRow = () => `<p>Everybody gets the same ones today, so see how your friends did.</p><div class="row">${navigator.share ? '<button class="btn" data-send>Share my result</button>' : ''}<button class="btn" data-copy>Copy my result</button></div><p role="status" data-said></p>`;
  const share = (e, text, game) => {
    const said = t => { const p = el().querySelector('[data-said]'); if (p) p.textContent = t; };
    if (e.target.closest('[data-send]')) navigator.share({ text, url: SITE + game }).catch(() => {});
    else if (e.target.closest('[data-copy]')) (navigator.clipboard?.writeText(text + ' ' + SITE + game) || Promise.reject()).then(() => said('Copied. Paste it anywhere.'), () => said(text));
  };

  // ---- Five clues ----
  const KIND = { who: ['a character', 'Who is it?'], town: ['a place in Quahog', 'Where is it?'], gag: ['a running gag', 'Which gag is it?'], ep: ['an episode', 'Which episode is it?'] }, PAY = [10, 8, 6, 4, 2];
  const SETS = blocks(CLUES_RAW).map(([head, ...l]) => { const [kind, id, a, also = ''] = head.slice(2).split('|'); return { key: kind + ':' + id, kind, id, a, also: also.split(';').filter(Boolean), clues: l.map(x => { const [say, ep] = x.split('|'); return { say, ep }; }) }; });
  const byKey = new Map(SETS.map(s => [s.key, s])), order = [...SETS].sort((a, b) => hash('five' + a.key) - hash('five' + b.key)), setToday = () => order[dayNo() % order.length];
  // everything somebody could type, by kind: { id, name, names }
  const lists = {}, listOf = kind => lists[kind] ||= (() => {
    const l = kind === 'who' ? people.map(p => ({ id: p.slug, name: p.name, names: [p.name, (p.full || '').replace(/ \(.*/, ''), MAIN_WHO[p.slug] || ''] })) : kind === 'town' ? PLACES.map(p => ({ id: p.slug, name: p.name, names: [p.name] })) : kind === 'gag' ? blocks(GAGS_RAW).map(b => b[0].slice(2).split('|')).filter(x => !/^(who|theme|spoof)$/.test(x[1].trim()) || byKey.has('gag:' + x[0])).map(([n]) => ({ id: n, name: n, names: [n] })) : EPISODES.filter(e => e[1]).map(e => ({ id: e[0] + 'x' + e[1], name: e[2], names: [e[2]] }));
    for (const x of l) { const s = byKey.get(kind + ':' + x.id); x.names = [...new Set([...x.names, ...(s ? [s.a, ...s.also] : [])].map(plain).filter(Boolean))]; } return l;
  })();
  const suggest = (kind, text) => { const t = plain(text); if (t.length < 2) return []; const at = x => Math.min(...x.names.map(n => n.startsWith(t) ? 0 : n.includes(' ' + t) ? 1 : n.includes(t) ? 2 : 9)); return listOf(kind).map(x => [at(x), x]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0] || a[1].name.localeCompare(b[1].name)).slice(0, 6).map(x => x[1]); };
  const off = (a, b) => { let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p[b.length]; };
  // which entry somebody means. Small typos are fine, and so is part of a name when it can only be one of them
  const meant = (kind, text) => {
    const t = plain(text), l = listOf(kind); if (!t) return []; let hit = l.filter(x => x.names.includes(t)); if (hit.length) return hit;
    const w = t.split(' '); hit = l.filter(x => x.names.some(n => { const p = n.split(' '); return w.every(a => p.includes(a)); })); if (hit.length) return hit;
    const near = l.map(x => [Math.min(...x.names.map(n => off(n, t))), x]).filter(([n]) => n <= (t.length > 9 ? 3 : t.length > 7 ? 2 : t.length > 4 ? 1 : 0)), low = Math.min(...near.map(x => x[0])); return near.filter(x => x[0] === low).map(x => x[1]);
  };
  const picture = s => {
    if (s.kind === 'who') return faceOf(s.id) || still(s.clues.find(c => c.ep)?.ep); if (s.kind === 'ep') return still(s.id);
    if (s.kind === 'town') { const p = PLACES.find(p => p.slug === s.id), id = [p, ...(p.rooms || [])].map(r => (r.clips || '').trim().split(/\s+/)[0]).find(Boolean), c = id && [...PLACE_CLIPS, ...CLIPS].find(c => c[1] === id); if (c) return `<img src="https://media.giphy.com/media/${id}/480w_s.jpg" alt="${esc(c[2])}">`; }
    return s.clues.map(c => c.ep).filter(Boolean).reverse().map(still).find(Boolean) || '';
  };
  const linkOf = s => s.kind === 'who' ? ['#who/' + s.id, 'Read the character file'] : s.kind === 'town' ? ['#town/' + s.id, 'See it on the map'] : s.kind === 'ep' ? [epHref(byCode(s.id)), 'Open the episode'] : [`gags/${norm(s.id).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}/`, 'Every time they did it'];
  const squares = g => PAY.map((_, i) => i + 1 < g.at ? '\u{1F7E5}' : i + 1 > g.at ? '\u2B1C' : g.won ? '\u{1F7E9}' : '\u{1F7E5}').join('');

  const clues = sub => {
    const more = sub === 'more'; let g;
    if (!more) { if (F.clues?.day !== day() || !byKey.has(F.clues.key)) { F.clues = { day: day(), key: setToday().key, at: 1, no: [] }; save(); } g = F.clues; }
    else { // one that is half done stays half done, so nobody can peek at the clues and start over
      if (!byKey.has(F.clueNow?.key) || F.clueNow.over) { const got = F.clueGot ||= {}, rest = SETS.filter(s => s !== setToday()), left = rest.filter(s => !got[s.key]); F.clueNow = { key: shuffle(left.length ? left : rest)[0].key, at: 1, no: [] }; save(); } g = F.clueNow;
    }
    const s = byKey.get(g.key), paid = () => more && (F.clueGot ||= {})[g.key]; if (g.over) { clueEnd(g, s, more); return; }
    const row = (c, i) => `<li><b>${i + 1}</b><span>${esc(c.say)}</span></li>`, shut = i => `<li class="shut"><b>${i + 1}</b><span>${i === TOTAL - 1 ? 'The easy one' : 'Not open yet'}</span></li>`;
    const worth = () => paid() ? 'You have had this one before, so it is just for fun' : `Worth ${plural(more ? PAY[g.at - 1] / 2 : PAY[g.at - 1], 'point')} now`;
    el().innerHTML = `<h2>${more ? 'Five clues' : 'Today\'s Five clues'}</h2><p>This one is <b>${KIND[s.kind][0]}</b>. The clues start hard and get easier, and a wrong guess opens the next one.</p><p class="worth"><span data-worth>${worth()}</span></p><ol class="five" aria-label="Clues"></ol><p class="sr-live" role="status" data-new></p>
    <form class="guess type" autocomplete="off"><label for="five-in">${KIND[s.kind][1]}</label><div class="hold"><input id="five-in" type="text" role="combobox" aria-expanded="false" aria-controls="five-list" aria-autocomplete="list" autocapitalize="off" spellcheck="false"><ul id="five-list" role="listbox" aria-label="Suggestions" hidden></ul><button class="btn go">Guess</button></div><p class="tries" role="status" data-tries></p><div class="row"><button class="btn" type="button" data-next></button></div></form><div class="row"><a class="lk" href="#play">Leave the game</a></div>`;
    const $ = q => el().querySelector(q), input = $('input'), box = $('#five-list'); let opts = [], on = -1;
    const paint = () => { $('.five').innerHTML = s.clues.map((c, i) => i < g.at ? row(c, i) : shut(i)).join(''); $('[data-worth]').textContent = worth(); $('[data-next]').textContent = g.at < TOTAL ? 'Next clue' : 'I give up'; };
    const tries = (say = '') => { $('[data-tries]').innerHTML = `${esc(say)}${g.no.length ? ` Not it: ${g.no.map(n => `<s>${esc(n)}</s>`).join(' ')}` : ''}`; };
    const close = () => { box.hidden = true; on = -1; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); };
    const list = () => { opts = suggest(s.kind, input.value); on = -1; input.removeAttribute('aria-activedescendant'); box.innerHTML = opts.map((o, i) => `<li role="option" id="five-o${i}" data-o="${i}" aria-selected="false">${esc(o.name)}</li>`).join(''); box.hidden = !opts.length; input.setAttribute('aria-expanded', String(!!opts.length)); };
    const light = n => { on = (n + opts.length) % opts.length; [...box.children].forEach((x, i) => x.setAttribute('aria-selected', String(i === on))); input.setAttribute('aria-activedescendant', 'five-o' + on); box.children[on].scrollIntoView({ block: 'nearest' }); };
    const take = i => { input.value = opts[i].name; close(); input.focus({ preventScroll: true }); };
    const end = won => {
      const n = won && !paid() ? more ? PAY[g.at - 1] / 2 : PAY[g.at - 1] : 0; g.over = 1; g.won = won ? 1 : 0; g.paid = n; (F.clueGot ||= {})[g.key] = 1; save(); if (n) win(n); if (won && g.at === 1) party();
      clueEnd(g, s, more); el().querySelector('h2').focus({ preventScroll: true }); el().scrollIntoView({ block: 'start' });
    };
    const step = say => { if (g.at >= TOTAL) { end(false); return; } g.at++; save(); paint(); tries(say); $('[data-new]').textContent = `Clue ${g.at}: ${s.clues[g.at - 1].say}`; input.focus({ preventScroll: true }); };
    paint(); tries();
    input.oninput = list; input.onblur = () => setTimeout(close, 150); box.onpointerdown = e => { const o = e.target.closest('[data-o]'); e.preventDefault(); if (o) take(+o.dataset.o); };
    input.onkeydown = e => { if (e.key === 'Escape' && !box.hidden) { e.preventDefault(); close(); } else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && opts.length) { e.preventDefault(); if (box.hidden) { box.hidden = false; input.setAttribute('aria-expanded', 'true'); } light(on < 0 ? (e.key === 'ArrowDown' ? 0 : opts.length - 1) : on + (e.key === 'ArrowDown' ? 1 : -1)); } else if (e.key === 'Enter' && on >= 0 && !box.hidden) { e.preventDefault(); take(on); } };
    $('form').onsubmit = e => {
      e.preventDefault(); close(); const text = input.value.trim(); if (!text) { tries('Type a guess first.'); return; }
      const hit = meant(s.kind, text); if (!hit.length) { tries('That is not on the list. Check the spelling, or pick a suggestion. It did not cost you a clue.'); return; }
      if (hit.some(x => x.id === s.id) && (hit.length === 1 || hit.every(x => x.names.includes(plain(text))))) { end(true); return; }
      if (hit.length > 1 && !hit.every(x => x.names.includes(plain(text)))) { tries('That could be more than one. Pick one from the suggestions.'); return; }
      const name = hit[0].name; if (g.no.includes(name)) { tries('You already tried that one.'); return; } g.no.push(name); input.value = ''; step(g.at < TOTAL ? 'Nope. Here is another clue.' : '');
    };
    el().onclick = e => { if (e.target.closest('[data-next]')) step(''); };
  };
  const clueEnd = (g, s, more) => {
    const [href, go] = linkOf(s), text = `Family Guy Five clues${more ? '' : ', ' + today(g.day)}: ${squares(g)} ${g.won ? `Got it on clue ${g.at}.` : 'It beat me.'}`;
    el().innerHTML = `${endBox({ pic: picture(s), head: g.won ? `Right, it is ${esc(s.a)}` : `It was ${esc(s.a)}`, pay: g.paid || null, stamp: g.won ? g.at === 1 ? 'First clue!' : 'Got it!' : '', say: `${g.won ? `You got it on clue ${g.at} of ${TOTAL}.` : 'That one got away.'}${more ? '' : ' A new one comes at midnight.'}`,
      row: `<button class="btn go" data-more>${more ? 'Another one' : 'Keep playing'}</button><a class="btn" href="${href}">${go}</a><a class="lk" href="#play">More games</a>` })}${more ? '' : shareRow()}
    <h3>All five clues</h3><ol class="five">${s.clues.map((c, i) => `<li><b>${i + 1}</b><span>${esc(c.say)}${s.kind !== 'ep' && c.ep && byCode(c.ep) ? ` <small>${where(c.ep)}</small>` : ''}</span></li>`).join('')}</ol>`;
    el().onclick = e => { if (e.target.closest('[data-more]')) { if (here('clues', 'more')) { clues('more'); el().querySelector('input')?.focus({ preventScroll: true }); el().scrollIntoView({ block: 'start' }); } else location.hash = 'play/clues/more'; } else share(e, text, 'clues'); };
  };

  // ---- Two truths and a lie ----
  const SAID = new Map(blocks(TRUTHS_RAW).map(([head, ...l]) => { const [kind, id] = head.slice(2).split('|'); return [id, { kind, id, list: l.map(x => { const [say, ep] = x.split('|'); return { say, ep: kind === 'ep' ? id : ep }; }) }]; }));
  const TRIOS = LIES_RAW.trim().split(/\r?\n/).map(l => { const [, id, a, b, from, n] = l.match(/^(\S+) (\d) (\d) \| (\S+) (\d)$/), t = SAID.get(id); return { key: l, kind: t.kind, id, from, all: [{ ...t.list[a - 1] }, { ...t.list[b - 1] }, { ...SAID.get(from).list[n - 1], lie: true }] }; });
  const trioOf = new Map(TRIOS.map(t => [t.key, t])), mixed = [...TRIOS].sort((a, b) => hash('lie' + a.key) - hash('lie' + b.key));
  const five = l => { const out = [], used = new Set(); for (const t of l) if (out.length < 5 && !used.has(t.id)) { used.add(t.id); out.push(t.key); } return out; };
  const lieToday = () => { const n = dayNo() * 5 % mixed.length; return five([...mixed.slice(n), ...mixed.slice(0, n)]); };
  const nameOf = t => t.kind === 'who' ? person.get(t.id).name : `"${byCode(t.id).title}"`;
  let extra = null;   // a round after today's. It is not kept, because each set pays only once
  const lie = sub => {
    const more = sub === 'more'; let g;
    if (!more) { if (F.lies?.day !== day() || !F.lies.qs.every(k => trioOf.has(k))) { F.lies = { day: day(), qs: lieToday(), marks: '' }; save(); } g = F.lies; }
    else { if (!extra || extra.marks.length >= extra.qs.length) { const got = F.lieGot ||= {}, now = new Set(lieToday()), left = shuffle(TRIOS.filter(t => !got[t.key] && !now.has(t.key))); extra = { qs: five([...left, ...shuffle(TRIOS)]), marks: '' }; } g = extra; }
    if (g.marks.length >= g.qs.length) lieEnd(g, more); else ask(g, more);
  };
  const ask = (g, more) => {
    const i = g.marks.length, t = trioOf.get(g.qs[i]), all = [...t.all].sort((a, b) => hash(day() + t.key + a.say) - hash(day() + t.key + b.say)), pic = t.kind === 'who' ? faceOf(t.id) : still(t.id), top = done => `<div class="row spread"><b>Two truths and a lie: ${i + 1} of ${g.qs.length}</b><b>${[...g.marks].filter(m => m === '1').length} right</b></div><div class="bar"><i style="width:${(i + done) / g.qs.length * 100}%"></i></div>`;
    el().innerHTML = `${top(0)}<div class="about">${pic}<h2 tabindex="-1">${t.kind === 'who' ? `Two of these are true about ${esc(nameOf(t))}` : `Two of these happen in ${esc(nameOf(t))}`}</h2></div><p>Which one is the lie?</p><div class="ans">${all.map((x, n) => `<button data-pick="${n}">${esc(x.say)}</button>`).join('')}</div><div class="row"><a class="lk" href="#play">Leave the game</a></div>`;
    el().onclick = e => {
      const b = e.target.closest('[data-pick]'); if (!b) return; const pick = all[+b.dataset.pick], ok = !!pick.lie, got = F.lieGot ||= {}, pay = ok && (!more || !got[t.key]); g.marks += ok ? '1' : '0'; got[t.key] = 1; if (pay) g.paid = (g.paid || 0) + (more ? 2 : 3); save(); if (pay) win(more ? 2 : 3);
      const from = { kind: t.kind, id: t.from }, whose = `<div class="whose">${t.kind === 'who' ? faceOf(t.from) : ''}<span>${t.kind === 'who' ? `That one is true of <a href="#who/${t.from}">${esc(nameOf(from))}</a>${byCode(all.find(x => x.lie).ep || '') ? `, in ${where(all.find(x => x.lie).ep, '.')}` : '.'}` : `That one happens in ${where(t.from, '.')}`}</span></div>`;
      el().innerHTML = `${top(1)}<h2 tabindex="-1" data-told>${ok ? 'You caught it' : `That one is true<span class="sr">. The lie: ${esc(all.find(x => x.lie).say)}</span>`}</h2><ul class="facts3">${all.map(x => `<li class="${x.lie ? 'lie' : ''}"><strong>${x.lie ? 'The lie' : 'True'}${x === pick ? ' (your pick)' : ''}</strong>${esc(x.say)}${x.lie ? whose : t.kind === 'who' && x.ep && byCode(x.ep) ? ` <small>${where(x.ep)}</small>` : ''}</li>`).join('')}</ul><div class="row"><button class="btn go" data-on>${g.marks.length < g.qs.length ? 'Next one' : 'See how you did'}</button><a class="lk" href="${t.kind === 'who' ? '#who/' + t.id : epHref(byCode(t.id))}">Read about ${esc(nameOf(t))}</a></div>`;
      el().querySelector('[data-on]').focus({ preventScroll: true }); if (el().getBoundingClientRect().top < 0) el().scrollIntoView({ block: 'start' });
      el().onclick = e => { if (!e.target.closest('[data-on]')) return; if (g.marks.length >= g.qs.length) { lieEnd(g, more); if (!g.marks.slice(1).includes('0') || g.marks.split('0').length < 3) party(); } else ask(g, more); el().querySelector('h2').focus({ preventScroll: true }); el().scrollIntoView({ block: 'start' }); };
    };
  };
  const lieEnd = (g, more) => {
    const fooled = g.qs.map(k => trioOf.get(k)).filter((t, i) => g.marks[i] !== '1'), right = [...g.marks].filter(m => m === '1').length, text = `Family Guy Two truths and a lie${more ? '' : ', ' + today(g.day)}: ${[...g.marks].map(m => m === '1' ? '\u{1F7E9}' : '\u{1F7E5}').join('')} ${right} of ${g.qs.length} lies caught.`;
    el().innerHTML = `${endBox({ head: `You caught ${right} of ${plural(g.qs.length, 'lie')}`, pay: g.paid || (more ? 'No points: each set pays once' : 0), stamp: right === g.qs.length ? 'Perfect!' : right > 3 ? 'Nice!' : '', more: `<p class="marks">${[...g.marks].map(m => `<i class="${m === '1' ? 'y' : 'n'}">${m === '1' ? 'Caught' : 'Fooled'}</i>`).join('')}</p>`,
      say: `${right === g.qs.length ? 'Nothing gets past you.' : right > 2 ? 'You have a good nose for this.' : right ? 'They saw you coming.' : 'You would make a very generous poker player.'}${more ? '' : ' Five new ones come at midnight.'}`, row: `<button class="btn go" data-more>${more ? 'Five more' : 'Keep playing'}</button><a class="btn" href="#fake">Play Real or Fake</a><a class="lk" href="#play">More games</a>` })}${more ? '' : shareRow()}${fooled.length ? `<div class="card"><h3 style="margin:0">${fooled.length === 1 ? 'The lie that fooled you' : 'The lies that fooled you'}</h3><ul class="miss">${fooled.map(t => `<li>About ${esc(nameOf(t))}: ${esc(t.all.find(x => x.lie).say)}<br><b>That is ${t.kind === 'who' ? 'true of' : 'from'} ${esc(nameOf({ kind: t.kind, id: t.from }))}</b></li>`).join('')}</ul></div>` : ''}`;
    el().onclick = e => { if (e.target.closest('[data-more]')) { if (here('lie', 'more')) { lie('more'); el().querySelector('h2').focus({ preventScroll: true }); } else location.hash = 'play/lie/more'; } else share(e, text, 'lie'); };
  };
  return { clues, lie };
};
