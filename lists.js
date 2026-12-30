// The Lists: every job, every girlfriend, every trip through time. One list to a page, in the order things aired.
// drawLists(id, h) fills #v-lists: the front page of the section, or one list (#lists/peter-jobs).
// The rows are in data/lists.js, which loads late. scripts/pages.mjs uses readTopLists and the words here for the plain pages.
const readTopLists = byCode => {
  const all = [];
  for (const l of LISTS_RAW.trim().split(/\r?\n/)) {
    const f = l.replace(/^# /, '').split('|');
    if (l.startsWith('# ')) all.push({ id: f[0], title: f[1], intro: f[2], words: f[3], also: (f[4] || '').split(',').filter(Boolean).map(a => { const [kind, id] = a.split(':'); return { kind, id }; }), rows: [], fields: f.length });
    else if (l) { const key = f[0] + 'x' + f[1]; all.at(-1).rows.push({ key, ep: byCode(key), name: f[2], text: f[3], fields: f.length }); }
  }
  return all;
};
const LISTS_NOTE = 'We only list what we can prove. Each row comes from an episode that shows it, and there may be more that we have not found.';
const LISTS_CANON = { jobs: 'Jobs, by the canon', marriages: 'Marriages, divorces, and children', pewterschmidts: 'Lois and the Pewterschmidts', neighbors: 'Neighbors and friends', quahog: 'Quahog itself', 'deaths-stuck': 'Deaths that stuck', 'deaths-undone': 'Deaths that did not stick', 'time-travel': 'The rules of time travel', bodies: 'Bodies and birthdays' };
// the picture is always from the row's own episode. When there is none, it is a portrait with the name on it
const listPic = (r, pics, used) => { const s = pics.whoIn(r.name + ' ' + r.text, r.ep); return pics.moment(r.ep, used, r.name + ' ' + r.text, s) || pics.who(s || 'peter', r.name); };
const listCover = (l, pics, used) => { const r = l.rows.find(r => pics.scene(r.ep) && !used.has(r.ep)) || l.rows[0], p = pics.scene(r.ep) || listPic(r, pics); used.add(r.ep); return p.alt.startsWith('Scene from') ? { ...p, tag: `From ${r.ep.title}` } : p; };
const listSpan = l => { const a = l.rows[0].ep.s, b = l.rows.at(-1).ep.s; return a === b ? `season ${a}` : `seasons ${a} to ${b}`; };
const topLists = h => topLists.now ||= readTopLists(h.byCode);
const drawLists = (id, h) => {
  const { esc, pics, showPic, epHref, code } = h, all = topLists(h), at = all.findIndex(l => l.id === id), one = all[at], el = document.getElementById('v-lists');
  if (id && !one) { location.replace('#lists'); return; }
  const shot = p => `<span class="tl-pic">${showPic(p)}${p.tag ? `<span class="tag">${esc(p.tag)}</span>` : ''}</span>`;
  if (one) {
    const slug = t => t.toLowerCase().replace(/['\u2019]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), used = new Set(), next = all[(at + 1) % all.length];
    const also = one.also.map(({ kind, id }) => {
      if (kind === 'list') return ['#lists/' + id, all.find(l => l.id === id)?.title];
      if (kind === 'gag') { const g = h.gags.find(g => slug(g.name) === id); return ['#gags/' + g?.i, g && g.name + ', a running gag']; }
      if (kind === 'arc') return ['#story/' + id, (n => n && n + ', the ' + (h.arcs.find(a => a.id === id).theme ? 'theme' : 'storyline'))(h.arcs.find(a => a.id === id)?.name)];
      return kind === 'canon' ? ['#canon/' + id, LISTS_CANON[id]] : ['#' + id, 'Every song'];
    }).filter(a => a[1]);
    el.innerHTML = `<div class="top"><span class="code">The Lists</span><h1>${esc(one.title)}</h1><p>${esc(one.intro)}</p><p class="tl-note">${one.rows.length} so far, from ${listSpan(one)}. ${LISTS_NOTE}</p></div>
    <div class="body"><h2 class="sr">The list</h2><ol class="tl-rows">${one.rows.map(r => `<li>${shot(listPic(r, pics, used))}<div><h3>${esc(r.name)}</h3><p>${esc(r.text)}</p><p class="meta"><a href="${epHref(r.ep)}">${code(r.ep)}, ${esc(r.ep.title)}</a></p></div></li>`).join('')}</ol>
    <h2 class="sec">Keep looking</h2><ul class="tl-also">${also.map(([to, name]) => `<li><a href="${to}">${esc(name)}</a></li>`).join('')}</ul>
    <div class="turn"><a href="#lists">All the lists</a><a href="#lists/${next.id}">Next: ${esc(next.title)}</a></div></div>`;
    return;
  }
  const used = new Set(), covers = new Map(all.map(l => [l, listCover(l, pics, used)])), plain = t => t.toLowerCase().replace(/['\u2019]/g, '');
  el.innerHTML = `<div class="top"><h1>The Lists</h1><p>Every job, every girlfriend, every trip through time. ${all.length} lists of the things fans look up, in the order they aired.</p><p class="tl-note">${LISTS_NOTE}</p></div>
  <div class="body"><h2 class="sr">Pick a list</h2><div class="filters"><label class="wide">Find a list or a row<input id="tl-q" type="search" placeholder="Jobs, Rupert, lottery" autocomplete="off"></label></div><p class="count" id="tl-n" role="status"></p><ul class="tl-cards" id="tl-l"></ul></div>`;
  const q = document.getElementById('tl-q'), hay = new Map(all.map(l => [l, plain([l.title, l.intro, l.words, ...l.rows.map(r => r.name)].join(' '))]));
  const show = () => {
    const w = plain(q.value).split(/\s+/).filter(Boolean), l = all.filter(x => w.every(t => hay.get(x).includes(t)));
    document.getElementById('tl-n').textContent = l.length ? h.plural(l.length, 'list') : 'Nothing matches. Try one shorter word.';
    document.getElementById('tl-l').innerHTML = l.map(x => `<li>${shot(covers.get(x))}<div><h3><a href="#lists/${x.id}">${esc(x.title)}</a></h3><p>${esc(x.intro)}</p><p class="meta">${x.rows.length} so far, ${listSpan(x)}</p></div></li>`).join('');
  };
  q.oninput = show; show();
};
