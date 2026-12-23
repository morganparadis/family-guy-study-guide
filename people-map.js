// The character map: who knows whom, how, and which episodes they are in. Data is in data/ties.js.
const drawPeopleMap = (() => {
  const KIND = { family: 'Family', love: 'Romance', friends: 'Friends', work: 'Work', enemies: 'Rivals', knows: 'Knows' };
  // three columns of clusters, then one full-width row
  const COLUMNS = [
    [['Griffin relatives', 'francis thelma mickey-mcfinnigan karen-griffin nate-griffin bertram dylan-flannigan jasper ricardo'],
      ['Quahog 5 News', 'tom-tucker diane-simmons joyce-kinney tricia-takanawa ollie-williams jake-tucker'],
      ['School and playground', 'principal-shepherd neil-goldman connie-damico randy-fulcher doug penelope']],
    [['The Griffins', 'peter lois meg chris stewie brian'],
      ['Spooner Street families', 'quagmire ida-davis brenda-quagmire quagmires-kids cleveland loretta cleveland-jr joe bonnie kevin-swanson susie-swanson'],
      ['The Clam and the brewery', 'jerome horace angela opie fouad']],
    [['Pewterschmidts and Wests', 'carter barbara carol-west patrick-pewterschmidt mayor-west wild-west'],
      ['Around town', 'mort muriel-goldman herbert hartman bruce seamus carl consuela jillian pearl-burton greased-up-deaf-guy'],
      ['Stand-ins and stuffed bears', 'rupert vinny new-brian']],
  ];
  const LAST = 'Legends, guests, and one-offs';
  let app, ties, seen, now, root;
  const $$ = q => root.querySelector(q);

  const read = () => {
    ties = TIES_RAW.trim().split('\n').map(l => { const [a, b, kind, how, ep] = l.split('|'); return { a, b, kind, how, ep: ep && app.byCode(ep) }; })
      .filter(t => app.person.has(t.a) && app.person.has(t.b));
    seen = new Map(SEEN_RAW.trim().split('\n').map(l => { const [slug, list] = l.split('|'); return [slug, list === '*' ? '*' : list.split(',').filter(Boolean).map(app.byCode).filter(Boolean)]; }));
  };
  const tiesOf = slug => ties.filter(t => t.a === slug || t.b === slug).map(t => ({ ...t, to: app.person.get(t.a === slug ? t.b : t.a) }));
  const pic = p => app.faceOf?.(p.slug) || `<span class="pm-ini" aria-hidden="true">${app.esc(p.name.replace(/^(The|Dr\.) /, '').split(/[\s-]+/).filter(w => w !== 'and').map(w => w[0]).slice(0, 2).join(''))}</span>`;
  const swatch = k => `<svg class="pm-line ${k}" width="38" height="8" aria-hidden="true"><path d="M1 4H37"/></svg>`;
  const epLink = e => `<a href="${app.epHref(e)}">${app.esc(app.code(e))}: ${app.esc(e.title)}</a>`;
  const node = p => `<li><a class="pm-node" href="#map/${p.slug}" data-slug="${p.slug}">${pic(p)}<span><b>${app.esc(p.name).replace('Pewterschmidt', 'Pewter&shy;schmidt')}</b><small></small></span></a></li>`;
  const cluster = ([name, list]) => `<section class="pm-group"><h2>${name}</h2><ul>${list.map(p => node(p)).join('')}</ul></section>`;

  const build = () => {
    root = document.getElementById('v-map');
    const placed = new Set(), columns = COLUMNS.map(col => col.map(([name, list]) => [name, list.split(' ').map(s => { placed.add(s); return app.person.get(s); }).filter(Boolean)]));
    const rest = app.people.filter(p => !placed.has(p.slug));
    root.innerHTML = `<div class="pm-top"><h1>Who knows whom in Quahog</h1>
      <p>${app.people.length} characters and ${app.plural(ties.length, 'connection')}. Pick somebody to see who they know, how they met when the show says so, and where they turn up.</p>
      <label>Find a character<select id="pm-pick"><option value="">Everybody</option>${[...app.people].sort((a, b) => a.name.localeCompare(b.name)).map(p => `<option value="${p.slug}">${app.esc(p.name)}</option>`).join('')}</select></label>
      <ul class="pm-key" aria-label="What the lines mean">${Object.keys(KIND).map(k => `<li>${swatch(k)}${KIND[k]}</li>`).join('')}</ul>
      <p class="pm-say" role="status"></p></div>
      <div class="pm-body"><div class="pm-card"></div>
      <div class="pm-web"><svg class="pm-strings" aria-hidden="true"></svg>${columns.map(c => `<div class="pm-col">${c.map(cluster).join('')}</div>`).join('')}<div class="pm-wide">${cluster([LAST, rest])}</div></div></div>`;
    $$('#pm-pick').addEventListener('change', e => go(e.target.value));
    root.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#map"]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault(); go(a.hash.split('/')[1] || '', a);
    });
    new ResizeObserver(strings).observe($$('.pm-web'));
  };

  // Moves without a hashchange, so the page keeps its place. Back and forward still work through the router.
  const go = (slug, from) => {
    if (slug !== now) history.pushState(null, '', slug ? '#map/' + slug : '#map');
    show(slug);
    const card = $$('.pm-card'), stacked = getComputedStyle($$('.pm-body')).display !== 'grid';
    if (!from || (from.dataset.slug && !stacked)) return; // the menu and the wide map keep focus where it was
    if (stacked) card.scrollIntoView();
    card.querySelector('h2').focus({ preventScroll: true });
  };

  const strings = () => {
    const svg = $$('.pm-strings'), box = svg.getBoundingClientRect(); if (!box.width) return;
    const at = new Map([...root.querySelectorAll('.pm-node')].map(n => { const r = n.getBoundingClientRect(); return [n.dataset.slug, [r.left - box.left + r.width / 2, r.top - box.top + r.height / 2]]; }));
    const path = t => { const [x, y] = at.get(t.a), [u, v] = at.get(t.b), bend = Math.abs(x - u) < 8 ? 46 : 0; return `M${x.toFixed()} ${y.toFixed()}Q${((x + u) / 2 + bend).toFixed()} ${((y + v) / 2 + (bend ? 0 : 14)).toFixed()} ${u.toFixed()} ${v.toFixed()}`; };
    const mine = ties.filter(t => t.a === now || t.b === now);
    svg.innerHTML = now ? mine.map(t => `<path class="halo" d="${path(t)}"/>`).join('') + mine.map(t => `<path class="${t.kind} on" d="${path(t)}"/>`).join('') : ties.map(t => `<path class="${t.kind}" d="${path(t)}"/>`).join('');
  };

  const episodes = p => {
    const l = seen.get(p.slug) || [];
    if (l === '*') return `<h3>Episodes</h3><p>In nearly every episode. ${p.first ? `The first was ${epLink(p.first)}. ` : ''}<a href="#episodes">Browse them all</a></p>`;
    if (!l.length) return '<h3>Episodes</h3><p>No appearances are listed in our notes.</p>';
    if (l.length <= 12) return `<h3>${app.plural(l.length, 'episode')}</h3><ul class="pm-eps">${l.map(e => `<li>${epLink(e)}</li>`).join('')}</ul>`;
    return `<h3>${app.plural(l.length, 'episode')}</h3><details><summary>Show all ${l.length}</summary>${[...new Set(l.map(e => e.s))].map(s => `<h4>Season ${s}</h4><ul class="pm-eps">${l.filter(e => e.s === s).map(e => `<li>${epLink(e)}</li>`).join('')}</ul>`).join('')}</details>`;
  };

  const show = slug => {
    const p = app.person.get(slug), mine = p ? tiesOf(slug) : [], kindOf = new Map(mine.map(t => [t.to.slug, t.kind])); now = p ? slug : '';
    $$('#pm-pick').value = now;
    $$('.pm-web').classList.toggle('picked', !!p);
    for (const n of root.querySelectorAll('.pm-node')) {
      const k = kindOf.get(n.dataset.slug), me = n.dataset.slug === now;
      n.className = 'pm-node' + (me ? ' me' : k ? ' tied ' + k : ''); n.querySelector('small').textContent = k ? KIND[k] : '';
      me ? n.setAttribute('aria-current', 'true') : n.removeAttribute('aria-current');
    }
    if (p) {
      $$('.pm-card').innerHTML = `<div class="pm-who">${pic(p)}<div><h2 tabindex="-1">${app.esc(p.name)}</h2><p>${app.esc(p.role)}</p></div></div>
        <p class="pm-go"><a href="#who/${p.slug}">Open the full file</a><a href="#map">Show everybody</a></p>
        <h3>${mine.length ? `Knows ${mine.length} ${mine.length === 1 ? 'person' : 'people'} here` : 'Connections'}</h3>
        ${mine.length ? Object.keys(KIND).map(k => { const l = mine.filter(t => t.kind === k); return l.length ? `<h4 class="pm-kind">${swatch(k)}${KIND[k]}</h4><ul class="pm-ties">${l.map(t => `<li><a class="pm-name" href="#map/${t.to.slug}">${app.esc(t.to.name)}</a><p>${app.esc(t.how)}</p>${t.ep ? `<p class="pm-ep">${epLink(t.ep)}</p>` : ''}</li>`).join('')}</ul>` : ''; }).join('') : '<p>Our notes do not connect this character to anybody else on the map.</p>'}
        ${episodes(p)}`;
    } else {
      const top = app.people.map(q => [q, tiesOf(q.slug).length]).sort((a, b) => b[1] - a[1]).slice(0, 8);
      $$('.pm-card').innerHTML = `<h2 tabindex="-1">Best connected</h2><ol class="pm-best">${top.map(([q, n]) => `<li><a class="pm-name" href="#map/${q.slug}">${app.esc(q.name)}</a> <span>${app.plural(n, 'connection')}</span></li>`).join('')}</ol>
        <p>Compiled from fan-written notes, so some meetings and appearances are missing.</p>`;
    }
    $$('.pm-card').scrollTop = 0;
    $$('.pm-say').textContent = p ? `${p.name}: ${app.plural(mine.length, 'connection')}.` : 'Showing everybody.';
    strings();
  };

  return (slug, tools) => { app = tools; if (!root) { read(); build(); } show(slug || ''); };
})();
