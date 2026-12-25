// Guest stars: who lent a voice (or turned up) in which episode, and who was only imitated.
// drawGuests(id, h) fills #v-guests: every guest, one guest (#guests/patrick-stewart), or the imitations (#guests/imitated).
// guestStars(ep, h) is the section on an episode page. The list itself is in data/guests.js, which loads late.
const guestData = h => guestData.now ||= readGuests({ byCode: h.byCode, people: h.people, clips: CLIPS });
const GUEST_MIC = '<svg class="gs-mic" viewBox="0 0 96 96" aria-hidden="true"><g fill="none" stroke="#111" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><rect x="34" y="12" width="28" height="44" rx="14" fill="#fff"/><path d="M35 28h26M35 38h26M24 42q0 26 24 26t24-26M48 68v16M32 84h32"/></g></svg>';
const guestSpot = (x, h) => `${x.self ? 'Themselves' : x.who ? `<a href="#who/${x.who.slug}">${h.esc(x.role)}</a>` : h.esc(x.role)}`;
const guestFace = (g, h) => { const p = g.who ? h.pics.who(g.who.slug) : g.clip ? h.pics.clip(g.clip) : null; return p ? h.showPic(p) : GUEST_MIC; };
const guestLink = (g, h) => `<a href="#guests/${g.slug}">${h.esc(g.name)}</a>`;
const guestStars = (ep, h) => {
  const { esc } = h, D = guestData(h), l = D.inEp.get(ep); if (!l) return '';
  const row = (pic, name, text) => `<li><span class="gs-pic">${pic}</span><div><h3>${name}</h3>${text}</div></li>`;
  return `<h2>Guest stars</h2>${l.real.length ? `<ul class="gs-list">${l.real.map(x => row(guestFace(x, h), guestLink(D.bySlug.get(D.all.find(g => g.name === x.name).slug), h), `<p>${guestSpot(x, h)}</p>${x.note ? `<p class="meta">${esc(x.note)}</p>` : ''}`)).join('')}</ul>` : ''}${l.not.length ? `<h3 class="toon sub">Not really them</h3><ul class="gs-not">${l.not.map(x => `<li><b>${esc(x.name)}</b>: ${x.old ? 'only old footage or recordings' : `an imitation by ${esc(x.voice)}`}.${x.note ? ` ${esc(x.note)}` : ''}</li>`).join('')}</ul>` : ''}`;
};
const drawGuests = (id, h) => {
  const { esc, plural, epHref, code } = h, D = guestData(h), el = document.getElementById('v-guests'), one = D.bySlug.get(id), fake = id === 'imitated';
  if (id && !one && !fake) { location.replace('#guests'); return; }
  const ep = x => `<a href="${epHref(x.ep)}">${code(x.ep)}, ${esc(x.ep.title)}</a>`, line = x => `<li><span>${guestSpot(x, h)}</span> <span class="meta">${ep(x)}</span>${x.note ? `<p>${esc(x.note)}</p>` : ''}</li>`;
  const mocked = n => D.not.filter(x => x.name === n), took = n => D.not.filter(x => x.voice === n);
  if (one) {
    const a = mocked(one.name), b = took(one.name);
    el.innerHTML = `<div class="top"><span class="code">Guest star</span><h1>${esc(one.name)}</h1><p>${plural(one.eps, 'episode')} in our list${one.eps > 1 ? `, from season ${one.all[0].s} to season ${one.all.at(-1).s}` : ''}.</p></div>
    <div class="body"><div class="gs-one"><span class="gs-pic">${guestFace(one, h)}</span><div><h2>${one.eps > 1 ? 'Every appearance' : 'The appearance'}</h2><ul class="gs-spots">${one.all.map(line).join('')}</ul></div></div>
    ${b.length ? `<h2 class="sec">Real people ${esc(one.name)} imitated</h2><ul class="gs-not">${b.map(x => `<li><b>${esc(x.name)}</b> <span class="meta">${ep(x)}</span></li>`).join('')}</ul>` : ''}${a.length ? `<h2 class="sec">Not really them</h2><ul class="gs-not">${a.map(x => `<li>${x.old ? 'Only old footage or recordings' : `An imitation by ${esc(x.voice)}`} <span class="meta">${ep(x)}</span></li>`).join('')}</ul>` : ''}<div class="turn"><a href="#guests">All guest stars</a></div></div>`;
    return;
  }
  const seasons = [...new Set((fake ? D.not : D.all.flatMap(g => g.all)).map(x => x.s))].sort((a, b) => a - b), top = D.all.reduce((a, g) => g.eps > a.eps ? g : a), chip = (to, name, n, on) => `<a href="#guests${to}"${on ? ' aria-current="page"' : ''}>${name} <span>${n}</span></a>`;
  el.innerHTML = `<div class="top"><h1>${fake ? 'Not really them' : 'Guest stars'}</h1><p>${fake ? 'Real people the show only imitated, or showed in old footage. None of them took part in the episodes here, however good the voice is.' : `${D.all.length} people from outside the regular cast who really took part, and who they played. ${esc(top.name)} leads our list, with ${top.eps} episodes.`}</p>
  <nav class="canon-nav" aria-label="Guest stars">${chip('', 'Really took part', D.all.length, !fake)}${chip('/imitated', 'Only imitated', D.not.length, fake)}</nav></div>
  <div class="body"><h2 class="sr">Find a guest</h2><div class="filters"><label class="wide">Search<input id="gs-q" type="search" placeholder="Name, character, or episode" autocomplete="off"></label><label>Season<select id="gs-s"><option value="">All seasons</option>${seasons.map(s => `<option value="${s}">Season ${s}</option>`).join('')}</select></label>${fake ? '<label>How<select id="gs-k"><option value="">Both kinds</option><option value="i">Imitated</option><option value="o">Old footage or recordings</option></select></label>' : '<label>Playing<select id="gs-k"><option value="">Anybody</option><option value="s">Themselves</option><option value="r">A character</option></select></label><label>Sort by<select id="gs-o"><option value="n">Most appearances</option><option value="f">First appearance</option><option value="a">Name</option></select></label>'}</div>
  <p class="count" id="gs-n" role="status"></p><h2 class="sr">The list</h2><ul class="${fake ? 'gs-list' : 'gs-cards'}" id="gs-l"></ul><button class="btn all" id="gs-all" hidden></button>
  ${fake ? '' : '<p class="after">The regular cast, its long-time extra voices, and the writers are left out unless they had a special part. Some smaller guests are missing, so read each count as "at least." <a href="#cast">Meet the regular cast</a></p>'}</div>`;
  const q = document.getElementById('gs-q'), s = document.getElementById('gs-s'), k = document.getElementById('gs-k'), o = document.getElementById('gs-o'), out = document.getElementById('gs-l'), more = document.getElementById('gs-all');
  let first = 48;
  const show = () => {
    const w = D.plain(q.value).split(/\s+/).filter(Boolean), has = x => w.every(t => x.hay.includes(t)); let l, n;
    if (fake) {
      l = D.not.filter(x => has(x) && (!s.value || x.s === +s.value) && (!k.value || x.old === (k.value === 'o'))); n = l.length === 1 ? '1 entry' : `${l.length} entries`;
      out.innerHTML = l.slice(0, first).map(x => `<li><div><h3>${esc(x.name)}</h3><p>${x.old ? 'Old footage or recordings' : `Imitated by ${esc(x.voice)}`}</p>${x.note ? `<p>${esc(x.note)}</p>` : ''}<p class="meta">${ep(x)}</p>${x.real ? `<p class="meta"><a href="#guests/${x.real.slug}">When they really took part</a></p>` : ''}</div></li>`).join('');
    } else {
      l = D.all.map(g => ({ g, on: g.all.filter(x => (!s.value || x.s === +s.value) && (!k.value || x.self === (k.value === 's'))) })).filter(x => x.on.length && has(x.g));
      const surname = g => D.plain(g.name); if (o.value === 'n') l.sort((a, b) => b.g.eps - a.g.eps || surname(a.g).localeCompare(surname(b.g))); if (o.value === 'a') l.sort((a, b) => surname(a.g).localeCompare(surname(b.g)));
      n = plural(l.length, 'guest');
      out.innerHTML = l.slice(0, first).map(({ g, on }) => `<li><span class="gs-pic">${guestFace(g, h)}</span><div><h3>${guestLink(g, h)}</h3><p class="gs-n">${plural(g.eps, 'episode')}</p><ul class="gs-spots">${on.slice(0, 3).map(line).join('')}</ul>${on.length > 3 ? `<p><a href="#guests/${g.slug}">${on.length - 3} more</a></p>` : ''}</div></li>`).join('');
    }
    document.getElementById('gs-n').textContent = l.length ? n : 'Nobody matches. Try fewer words or another season.';
    more.hidden = l.length <= first; more.textContent = `Show all ${l.length}`;
  };
  q.oninput = s.onchange = k.onchange = () => { first = 48; show(); }; if (o) o.onchange = show;
  more.onclick = () => { const at = first; first = 1e4; show(); const a = out.children[at]?.querySelector('a'); a?.focus({ preventScroll: true }); };
  show();
};
