// The "On TV in Quahog" section: every made-up show, movie, ad, product, book, band, and paper from data/ontv.js, laid out like a TV guide.
// ONTV_KINDS, readOnTv, onTvShot, and onTvWho are also used by scripts/pages.mjs to write ontv/. The rest draws #ontv, and #ontv/<season, kind, or entry>.
// each kind: [name for a list of them, name for one of them, the address of its plain page]
const ONTV_KINDS = { show: ['TV shows', 'TV show', 'tv-shows'], film: ['Movies', 'Movie', 'movies'], ad: ['Commercials', 'Commercial', 'commercials'], product: ['Products', 'Product', 'products'], brand: ['Stores and companies', 'Store or company', 'stores-and-companies'], book: ['Books', 'Book', 'books'], stage: ['Plays and musicals', 'Play or musical', 'plays-and-musicals'], game: ['Video games', 'Video game', 'video-games'], act: ['Bands and albums', 'Band or album', 'bands-and-albums'], press: ['Papers and magazines', 'Paper or magazine', 'papers-and-magazines'], air: ['Radio, podcasts, and stations', 'On the air', 'radio-and-stations'] };
const onTvSlug = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'\u2019]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// epOf turns "2|1" into that episode. Entries come back in the order they first aired. cut is the cutaway that shows it, if there is one
const readOnTv = (eps, epOf) => {
  const at = new Map(eps.map((e, i) => [e, i]));
  return ONTV_RAW.trim().split(/\r?\n/).map(l => { const [name, k, text, who, codes, spoofs, cut, words] = l.split('|'), on = codes.split(',').map(c => epOf(c.replace('x', '|'))), ep = on[0]; return { name, title: name, id: onTvSlug(name), kind: k.replace('*', ''), real: k.endsWith('*'), text, who, eps: on, ep, spoofs, cut: cut ? ep.cuts.find(c => c.title === cut) : null, words }; }).sort((a, b) => at.get(a.ep) - at.get(b.ep));
};
// a clip of that very thing when there is one. If not, another scene from its episode, and the words on it say so
const onTvShot = (x, pics, used) => { const p = x.cut && pics.exact(x.ep, x.cut.title); if (p) { used?.add(p.src); return { ...p, tag: '' }; } const m = pics.moment(x.ep, used, x.name + ' ' + x.text); return m ? { ...m, exact: false, tag: 'Another scene from this episode' } : pics.any(x.name); };
// turns the full names of characters in a line into links. link(name) gives the link
const onTvWho = (text, people, esc, link) => { const l = people.map(p => p.name).filter(n => n.length > 5 && text.includes(n)).sort((a, b) => b.length - a.length); return l.length ? text.split(new RegExp(`\\b(${l.map(n => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?![\\w])`)).map((s, i) => i % 2 ? link(s) : esc(s)).join('') : esc(text); };

const startOnTv = ({ eps, epAt, seasons, norm, esc, code, num, epHref, cutHref, whoLink, pictured, people, pics, plural }) => {
  const all = readOnTv(eps, k => epAt.get(k)), byId = new Map(all.map(x => [x.id, x])), el = document.getElementById('v-ontv'), f = { kind: '', s: '', real: '', text: '' }; let shown = 24, top = null;
  const hay = x => x.hay ||= norm([x.name, x.text, x.who, x.spoofs, x.words, ONTV_KINDS[x.kind][1], ...x.eps.map(e => e.title)].join(' '));
  const row = (x, used) => { const p = onTvShot(x, pics, used), to = x.cut ? cutHref(x.cut) : epHref(x.ep); return `<li class="tg-row"><div class="tg-pic">${pictured(code(x.ep), to, p)}${p.tag ? `<span class="tg-tag">${esc(p.tag)}</span>` : ''}</div><div class="tg-say"><p class="tg-kind" data-kind="${x.kind}">${ONTV_KINDS[x.kind][1]}${x.real ? ' <b>A real one, changed</b>' : ''}</p><h2>${esc(x.name)}</h2><p>${esc(x.text)}</p>
  <dl>${x.who ? `<dt>Who</dt><dd>${onTvWho(x.who, people, esc, whoLink)}</dd>` : ''}${x.spoofs ? `<dt>Plays on</dt><dd>${esc(x.spoofs)}</dd>` : ''}<dt>Seen in</dt><dd>${x.eps.map(e => `<a href="${epHref(e)}">${esc(e.title)}</a> <span class="tg-code">${code(e)}</span>`).join(', ')}</dd>${x.cut ? `<dt>Cutaway</dt><dd><a href="${cutHref(x.cut)}">${esc(x.cut.title)}</a></dd>` : ''}</dl></div></li>`; };
  const fits = (x, skip) => (skip === 'kind' || !f.kind || x.kind === f.kind) && (!f.s || x.eps.some(e => e.s === +f.s)) && (!f.real || x.real === (f.real === 'real')) && norm(f.text).split(/\s+/).filter(Boolean).every(w => hay(x).includes(w));
  const list = () => {
    const hit = all.filter(x => x !== top && fits(x)), used = new Set(), first = top ? row(top, used) : '';
    el.querySelector('.count').textContent = hit.length ? plural(hit.length, top ? 'more listing' : 'listing') : 'Nothing is on. Clear a filter or try a shorter word.';
    el.querySelector('.tg-top').innerHTML = first; el.querySelector('.tg-list').innerHTML = hit.slice(0, shown).map(x => row(x, used)).join(''); el.querySelector('.more').hidden = hit.length <= shown;
    for (const b of el.querySelectorAll('[data-tg]')) { const n = all.filter(x => fits(x, 'kind') && (!b.dataset.tg || x.kind === b.dataset.tg)).length; b.setAttribute('aria-pressed', f.kind === b.dataset.tg); b.querySelector('span').textContent = n; }
  };
  const pick = (k, label, all1, opts) => `<label>${label}<select data-k="${k}"><option value="">${all1}</option>${opts.map(([v, t]) => `<option value="${v}"${f[k] === String(v) ? ' selected' : ''}>${t}</option>`).join('')}</select></label>`;
  return {
    all, find: id => byId.get(id),
    draw(at) {
      if (at !== undefined) { if (!byId.has(at) && !Object.hasOwn(ONTV_KINDS, at) && !seasons.includes(+at)) { location.replace('#ontv'); return; } Object.assign(f, { kind: Object.hasOwn(ONTV_KINDS, at) ? at : '', s: seasons.includes(+at) ? at : '', real: '', text: '' }); shown = 24; }
      top = byId.get(at) || null;
      el.innerHTML = `<div class="top tg-head"><div><h1>On TV in Quahog</h1><p>${num(all.length)} things from inside the show's own world: the shows and movies that the Griffins watch, the ads between them, and the products, books, bands, and papers around town.</p></div><p class="tg-bug" aria-hidden="true">Tonight<b>${num(all.length)}</b>listings</p><ul class="tg-top"></ul></div>
  <div class="body"><div class="tg-kinds" role="group" aria-label="Kind">${[['', 'Everything'], ...Object.entries(ONTV_KINDS).map(([k, v]) => [k, v[0]])].map(([k, n]) => `<button type="button" data-tg="${k}">${n} <span></span></button>`).join('')}</div>
  <div class="filters">${pick('s', 'Season', 'All seasons', seasons.filter(s => all.some(x => x.eps.some(e => e.s === s))).map(s => [s, 'Season ' + s]))}${pick('real', 'Made up or real', 'Both', [['made', 'Made up for the show'], ['real', 'A real one, changed']])}<label>Containing<input type="search" data-k="text" value="${esc(f.text)}" autocomplete="off"></label></div>
  <p class="count" role="status"></p><ul class="tg-list"></ul><button type="button" class="btn more">Show more</button><p class="after">A picture with no label shows the very thing. The others say that they are another scene. Got a detail wrong? <button type="button" class="lk" data-correct>Submit a correction</button></p></div>`;
      list();
      el.oninput = e => { const k = e.target.dataset.k; if (k) { f[k] = e.target.value; shown = 24; list(); } };
      el.onclick = e => {
        const b = e.target.closest('[data-tg]'); if (b) { f.kind = b.dataset.tg; shown = 24; list(); return; }
        if (e.target.matches('.more')) { const was = shown; shown += 24; list(); el.querySelectorAll('.tg-list>li')[was]?.querySelector('a')?.focus({ preventScroll: true }); } // the keyboard goes on from the first new one
      };
    },
  };
};
