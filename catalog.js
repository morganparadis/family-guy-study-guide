// The running catalog: every pop culture reference we have, grouped by the thing the show was talking about.
// It is put together from data/references.js, data/notes.js, and what each cutaway spoofs, so it grows whenever they do.
// data/refkinds.js gives a kind to things that only a cutaway names.
const makeCatalog = (allRefs, cuts, norm) => {
  const by = new Map(), key = t => norm(t).replace(/^(the|a|an) /, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), kinds = Object.fromEntries(REFKINDS_RAW.trim().split(/\r?\n/).filter(Boolean).map(l => { const [n, k] = l.split('|'); return [key(n), k]; }));
  const put = (name, type, x) => { const k = key(name); if (!k) return; const t = by.get(k) || by.set(k, { slug: k, name, types: {}, at: [] }).get(k); if (type) t.types[type] = (t.types[type] || 0) + 1; t.at.push(x); };
  for (const r of allRefs) put(r.target, r.type, { ep: r.ep, text: r.clue });
  for (const c of cuts) for (const n of (c.ref || '').split(/;| \/ /)) if (n.trim()) put(n.trim(), '', { ep: c.ep, text: c.text, cut: c });
  for (const t of by.values()) {
    t.type = Object.entries(t.types).sort((a, b) => b[1] - a[1])[0]?.[0] || kinds[t.slug] || 'Not sorted yet';
    const seen = new Set(); t.at = t.at.filter(x => { const k = x.ep.code + x.text; return !seen.has(k) && seen.add(k); }).sort((a, b) => a.ep.s - b.ep.s || (a.ep.e || 99) - (b.ep.e || 99)); t.eps = new Set(t.at.map(x => x.ep)).size; t.sort = norm(t.name).replace(/^(the|a|an) /, ''); t.hay = norm(t.name + ' ' + t.type);
  }
  const all = [...by.values()], perEp = new Map(); for (const t of all) for (const x of t.at) perEp.set(x.ep, (perEp.get(x.ep) || 0) + 1);
  return { all, by, perEp, total: all.reduce((n, t) => n + t.at.length, 0), kinds: [...new Set(all.map(t => t.type))].sort() };
};
const drawCatalog = (slug, h) => {
  const { CAT, esc, num, plural, pics, showPic, epHref, cutHref, store, save, eps, play } = h, el = document.getElementById('v-catalog'), f = drawCatalog.f ||= { text: '', kind: '', how: 'most', left: '' };
  store.caught ||= {}; // always looked up fresh: an account or another tab can replace it
  const pic = t => { const p = pics.ref(t.name); return p ? showPic(p) : ''; };
  const caught = t => `<button class="btn catch" data-catch="${t.slug}" aria-pressed="${!!store.caught[t.slug]}">${store.caught[t.slug] ? 'Caught it' : 'I caught this one'}</button>`;
  const tally = () => `<b>${num(Object.keys(store.caught).filter(k => CAT.by.has(k)).length)}</b> of ${num(CAT.all.length)} caught`;
  const t = slug && CAT.by.get(slug);
  if (t) {
    const like = CAT.all.filter(x => x !== t && x.type === t.type).sort((a, b) => b.at.length - a.at.length).slice(0, 40).sort(() => Math.random() - .5).slice(0, 6);
    el.innerHTML = `<div class="top"><span class="code">${esc(t.type)}</span><h1>${esc(t.name)}</h1><p>${plural(t.at.length, 'reference')} in ${plural(t.eps, 'episode')}.</p></div><div class="body">${pic(t) ? `<div class="cat-pic">${pic(t)}</div>` : ''}<div class="row cat-row">${caught(t)}<a class="btn" href="#catalog">Whole catalog</a></div>
    <ol class="cat-at">${t.at.map(x => `<li><a class="cat-ep" href="${x.cut ? cutHref(x.cut) : epHref(x.ep)}">${pics.moment ? showPic(pics.moment(x.ep) || pics.any('')) : ''}<b>${esc(x.ep.title)}</b> <small>${x.ep.code}</small></a><p>${esc(x.text)}</p></li>`).join('')}</ol>${like.length ? `<h2 class="sec">More ${esc(t.type)}</h2><ul class="tm-chips">${like.map(x => `<li><a href="#catalog/${x.slug}">${esc(x.name)} (${x.at.length})</a></li>`).join('')}</ul>` : ''}</div>`;
    el.oninput = null; el.onclick = e => { const b = e.target.closest('[data-catch]'); if (b) { flip(b); } }; return;
  }
  function flip(b) { const k = b.dataset.catch; if (store.caught[k]) delete store.caught[k]; else store.caught[k] = 1; save(); const on = !!store.caught[k]; b.setAttribute('aria-pressed', on); b.textContent = on ? 'Caught it' : b.dataset.short ? 'Caught it?' : 'I caught this one'; const c = el.querySelector('[data-tally]'); if (c) c.innerHTML = tally(); }
  let shown = 60; const top = [...CAT.all].sort((a, b) => b.at.length - a.at.length), pictured = top.filter(x => pics.ref(x.name)).slice(0, 8), thin = eps.filter(e => e.e).sort((a, b) => (CAT.perEp.get(a) || 0) - (CAT.perEp.get(b) || 0)), most = Math.max(...CAT.perEp.values());
  const list = () => {
    const w = norm2(f.text), hit = CAT.all.filter(x => (!f.kind || x.type === f.kind) && (!f.left || !store.caught[x.slug]) && w.every(q => x.hay.includes(q))).sort(f.how === 'az' ? (a, b) => a.sort < b.sort ? -1 : 1 : (a, b) => b.at.length - a.at.length || (a.sort < b.sort ? -1 : 1));
    el.querySelector('.count').textContent = hit.length ? plural(hit.length, 'thing') + ' the show has referenced' : 'Nothing matches. Try a shorter word.';
    el.querySelector('.cat-list').innerHTML = hit.slice(0, shown).map(x => `<li><a href="#catalog/${x.slug}"><strong>${esc(x.name)}</strong><small>${esc(x.type)}</small></a><b title="${plural(x.at.length, 'reference')}">${x.at.length}<span class="sr"> ${x.at.length === 1 ? 'reference' : 'references'}</span></b><button data-catch="${x.slug}" data-short="1" aria-pressed="${!!store.caught[x.slug]}" aria-label="${esc(x.name)}: caught it">${store.caught[x.slug] ? 'Caught it' : 'Caught it?'}</button></li>`).join(''); el.querySelector('.more').hidden = hit.length <= shown;
  };
  const norm2 = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split(/\s+/).filter(Boolean), opt = (v, t, on) => `<option value="${v}"${v === on ? ' selected' : ''}>${t}</option>`;
  el.innerHTML = `<div class="top"><h1>Every reference, ever</h1><p>A running catalog of every movie, show, song, brand, and famous face Family Guy has joked about: ${num(CAT.total)} references to ${num(CAT.all.length)} things so far, cutaways included. <a href="#refs">Go through them by episode</a>.</p><p class="cat-tally" data-tally>${tally()}</p></div>
  <div class="body"><h2>Its favorite targets</h2><ul class="cat-top">${pictured.map((x, i) => `<li><a href="#catalog/${x.slug}">${pic(x)}<strong>${esc(x.name)}</strong><span>${x.at.length} times</span></a></li>`).join('')}</ul>
  <h2 class="sec">The whole list</h2><p>How many did you catch on your own? Mark them as you go.</p><div class="filters"><label class="wide">Search<input type="search" data-k="text" value="${esc(f.text)}" placeholder="Star Wars, Toto, Tom Brady" autocomplete="off"></label><label>Kind<select data-k="kind">${opt('', 'Everything', f.kind)}${CAT.kinds.map(k => opt(k, k, f.kind)).join('')}</select></label><label>Order<select data-k="how">${opt('most', 'Most referenced', f.how)}${opt('az', 'A to Z', f.how)}</select></label><label>Show<select data-k="left">${opt('', 'All of them', f.left)}${opt('1', 'Not caught yet', f.left)}</select></label></div><p class="count" role="status"></p><ul class="cat-list"></ul><button class="btn more">Show more</button>
  <h2 class="sec">Episodes to dig into next</h2><p>These have the fewest references logged, so they are the likeliest to be missing some. Spot one? <button class="lk" data-correct>Send it in</button></p><ul class="cat-eps">${thin.slice(0, 12).map(e => `<li><a href="${epHref(e)}">${esc(e.title)}</a><div class="bar"><i style="width:${(CAT.perEp.get(e) || 0) / most * 100}%"></i></div><small>${e.code}: ${CAT.perEp.get(e) || 0} logged</small></li>`).join('')}</ul></div>`;
  list();
  el.oninput = e => { const k = e.target.dataset.k; if (k) { f[k] = e.target.value; shown = 60; list(); } };
  el.onclick = e => { if (e.target.matches('.more')) { shown += 60; list(); return; } const b = e.target.closest('[data-catch]'); if (b) flip(b); };
};
