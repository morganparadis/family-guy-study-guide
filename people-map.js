// The character map. Everybody hangs on a corkboard; picking someone clears the board down to the people
// they know, with a string to each. Data is in data/ties.js.
const drawPeopleMap = (() => {
  const KIND = { family: 'Family', love: 'Romance', friends: 'Friends', work: 'Work', enemies: 'Rivals', knows: 'Knows' };
  const LEFT = [['Griffin relatives', 'francis thelma mickey-mcfinnigan karen-griffin nate-griffin chip-griffin bertram dylan-flannigan jasper ricardo'],
    ['Spooner Street', 'quagmire ida-davis brenda-quagmire quagmires-kids cleveland loretta cleveland-jr donna-tubbs-brown rallo-tubbs roberta-tubbs principessa joe bonnie kevin-swanson susie-swanson'],
    ['Quahog 5 News', 'tom-tucker diane-simmons joyce-kinney tricia-takanawa ollie-williams jake-tucker stacy-tucker'],
    ['The Clam and the brewery', 'jerome horace angela opie fouad stella bert-and-sheila preston-lloyd nigel-pinchley santos-and-pasquel'], ['Stand-ins and stuffed bears', 'rupert vinny new-brian']];
  const RIGHT = [['Pewterschmidts and Wests', 'carter barbara carol-west patrick-pewterschmidt marguerite-pewterschmidt mayor-west wild-west'],
    ['Around town', 'mort muriel-goldman herbert hartman bruce seamus carl consuela jillian pearl-burton greased-up-deaf-guy derek-wilcox jess-schlotz jeff-fecalman judge-blackman jonathan-weed paddy-tanniger al-harrington jim-kaplan mr-washee-washee'],
    ['School and playground', 'principal-shepherd neil-goldman connie-damico randy-fulcher doug penelope olivia-fuller miss-tammy ruth-cochamer patty gina lana-lockhart'], ['Legends and guests', '']];
  let app, ties, seen, core, now = null, root, hot = '', due = 0;
  const $$ = q => root.querySelector(q);

  const read = () => {
    ties = TIES_RAW.trim().split('\n').map(l => { const [a, b, kind, how, ep] = l.split('|'); return { a, b, kind, how, ep: ep && app.byCode(ep) }; })
      .filter(t => app.person.has(t.a) && app.person.has(t.b));
    seen = new Map(SEEN_RAW.trim().split('\n').map(l => { const [slug, list] = l.split('|'); return [slug, list === '*' ? '*' : list.split(',').filter(Boolean).map(app.byCode).filter(Boolean)]; }));
    core = app.people.map(p => [p, tiesOf(p.slug).length]).sort((a, b) => b[1] - a[1]).slice(0, 12).map(x => x[0]); // the best connected go in the middle
  };
  const tiesOf = slug => ties.filter(t => t.a === slug || t.b === slug).map(t => ({ ...t, to: app.person.get(t.a === slug ? t.b : t.a) }));
  const pic = p => app.faceOf(p.slug) || `<span class="pm-ini" aria-hidden="true">${app.esc(p.name.replace(/^(The|Dr\.) /, '').split(/[\s-]+/).filter(w => w !== 'and').map(w => w[0]).slice(0, 2).join(''))}</span>`;
  const swatch = k => `<svg class="pm-line ${k}" width="38" height="8" aria-hidden="true"><path d="M1 4H37"/></svg>`;
  const epLink = e => `<a href="${app.epHref(e)}">${app.esc(app.code(e))}: ${app.esc(e.title)}</a>`;
  const node = p => `<a class="pm-node" href="#map/${p.slug}" data-slug="${p.slug}">${pic(p)}<b>${app.esc(p.name).replace('Pewterschmidt', 'Pewter&shy;schmidt')}</b></a>`;

  const build = () => {
    root = document.getElementById('v-map');
    root.innerHTML = `<div class="pm-cork"><div class="pm-top"><h1>Who knows whom in Quahog</h1><p class="pm-say" aria-live="polite"></p>
      <div class="pm-tools"><label>Find a character<select id="pm-pick"><option value="">Everybody</option>${[...app.people].sort((a, b) => a.name.localeCompare(b.name)).map(p => `<option value="${p.slug}">${app.esc(p.name)}</option>`).join('')}</select></label>
      <ul class="pm-key" aria-label="What the strings mean">${Object.keys(KIND).map(k => `<li>${swatch(k)}${KIND[k]}</li>`).join('')}</ul></div></div>
      <div class="pm-web"></div></div><div class="body pm-more"></div>`;
    $$('#pm-pick').addEventListener('change', e => go(e.target.value));
    root.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#map"]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault(); go(a.hash.split('/')[1] || '', true);
    });
    const point = e => { const slug = e.target.closest?.('.pm-node')?.dataset.slug || ''; if (slug !== hot) { hot = slug; strings(); } };
    for (const t of ['pointerover', 'focusin']) $$('.pm-web').addEventListener(t, point);
    $$('.pm-web').addEventListener('pointerleave', () => { hot = ''; strings(); });
    new ResizeObserver(strings).observe($$('.pm-web'));
    addEventListener('scroll', () => { if (!root.hidden && !due) due = requestAnimationFrame(() => { due = 0; strings(); }); }, { passive: true }); // the middle stays put while the sides scroll
  };

  // Changes the address without a hashchange, so the page keeps its place. Back and forward still go through the router.
  const go = (slug, focus) => {
    if (slug !== now) history.pushState(null, '', slug ? '#map/' + slug : '#map');
    show(slug);
    if ($$('.pm-cork').getBoundingClientRect().top < 0) $$('.pm-cork').scrollIntoView();
    if (focus) $$('.pm-hub h2').focus({ preventScroll: true });
  };

  const strings = () => {
    const svg = $$('.pm-strings'), box = $$('.pm-web').getBoundingClientRect(); if (!svg || !box.width) return;
    const spot = el => { const r = el.getBoundingClientRect(); return { l: r.left - box.left, r: r.right - box.left, t: r.top - box.top, b: r.bottom - box.top, y: r.top - box.top + r.height / 2 }; };
    const at = new Map([...root.querySelectorAll('.pm-node')].map(n => [n.dataset.slug, n])), wide = getComputedStyle($$('.pm-web')).display === 'grid', out = [];
    const path = (d, kind, cls = '') => out.push(`<path class="${kind} ${cls}" d="${d}"/>`);
    const curve = (x1, y1, x2, y2, bend = (x2 - x1) / 2) => `M${x1.toFixed()} ${y1.toFixed()}C${(x1 + bend).toFixed()} ${y1.toFixed()} ${(x1 + x2 - x1 - bend).toFixed()} ${y2.toFixed()} ${x2.toFixed()} ${y2.toFixed()}`;
    if (now) {
      const hub = spot($$('.pm-hub'));
      for (const side of ['.pm-l', '.pm-r']) {
        const pins = [...root.querySelectorAll(side + ' .pm-node')];
        pins.forEach((el, i) => {
          const b = spot(el), kind = el.dataset.kind, cls = 'on' + (hot ? el.dataset.slug === hot ? ' hot' : ' cool' : '');
          if (wide) { const left = side === '.pm-l', y = hub.t + (hub.b - hub.t) * (i + 1) / (pins.length + 1); path(curve(left ? hub.l : hub.r, y, left ? b.r : b.l, b.y), kind, cls); }
          else path(`M9 ${(b.y - 14).toFixed()}Q9 ${b.y.toFixed()} ${b.l.toFixed()} ${b.y.toFixed()}`, kind, cls);
        });
      }
      if (!wide && at.size) path(`M9 ${hub.b.toFixed()}V${(spot([...at.values()].at(-1)).y - 14).toFixed()}`, 'trunk'); // one line down the edge on a phone
    } else if (wide) {
      const mid = box.width / 2;
      for (const t of hot ? tiesOf(hot) : []) { // no strings until somebody is pointed at, or they cover the whole board
        const a = spot(at.get(t.a)), b = spot(at.get(t.b)), ax = (a.l + a.r) / 2, bx = (b.l + b.r) / 2, cls = 'on';
        const zone = x => x < box.width * .25 ? 0 : x > box.width * .75 ? 2 : 1, za = zone(ax), zb = zone(bx);
        if (za === zb && za !== 1) { const x1 = za ? a.l : a.r, x2 = za ? b.l : b.r, c = za ? -70 : 70; path(`M${x1.toFixed()} ${a.y.toFixed()}C${(x1 + c).toFixed()} ${a.y.toFixed()} ${(x2 + c).toFixed()} ${b.y.toFixed()} ${x2.toFixed()} ${b.y.toFixed()}`, t.kind, cls); }
        else if (za === zb) { path(`M${ax.toFixed()} ${a.y.toFixed()}L${bx.toFixed()} ${b.y.toFixed()}`, t.kind, cls); }
        else { const right = ax < bx; path(curve(right ? a.r : a.l, a.y, right ? b.l : b.r, b.y), t.kind, cls); }
      }
    }
    svg.innerHTML = out.sort((x, y) => x.includes(' on') - y.includes(' on') || x.includes('hot') - y.includes('hot')).join('');
    const near = new Map(!now && hot ? tiesOf(hot).map(t => [t.to.slug, t.kind]) : []);
    if (!now) for (const [slug, n] of at) {
      const kind = near.get(slug);
      n.classList.toggle('dim', !!hot && !kind && slug !== hot);
      if (kind) { n.dataset.tie = KIND[kind]; n.style.setProperty('--tie', `var(--${kind})`); } else { delete n.dataset.tie; n.style.removeProperty('--tie'); }
    }
  };

  const episodes = p => {
    const l = seen.get(p.slug) || [];
    if (l === '*') return `<h2 class="sec">Episodes with ${app.esc(p.name)}</h2><p>In nearly every episode. ${p.first ? `The first was ${epLink(p.first)}. ` : ''}<a href="#episodes">Browse them all</a></p>`;
    if (!l.length) return `<h2 class="sec">Episodes with ${app.esc(p.name)}</h2><p>No appearances are listed in our notes.</p>`;
    const list = [...new Set(l.map(e => e.s))].map(s => `<div><h3>Season ${s}</h3><ul class="pm-eps">${l.filter(e => e.s === s).map(e => `<li>${epLink(e)}</li>`).join('')}</ul></div>`).join('');
    return `<h2 class="sec">${app.plural(l.length, 'episode')} with ${app.esc(p.name)}</h2>${l.length > 24 ? `<details><summary>Show all ${l.length}</summary><div class="pm-seasons">${list}</div></details>` : `<div class="pm-seasons">${list}</div>`}`;
  };

  const everybody = () => {
    const inCore = new Set(core.map(p => p.slug)), placed = new Set([...LEFT, ...RIGHT].flatMap(g => g[1].split(' ')));
    const group = ([name, list]) => { const l = (list ? list.split(' ').map(s => app.person.get(s)).filter(Boolean) : app.people.filter(p => !placed.has(p.slug))).filter(p => !inCore.has(p.slug)); return l.length ? `<h3 role="heading" aria-level="2">${name}</h3>${l.map(node).join('')}` : ''; };
    $$('.pm-web').innerHTML = `<svg class="pm-strings" aria-hidden="true"></svg><div class="pm-side pm-l">${LEFT.map(group).join('')}</div>
      <div class="pm-hub pm-core"><h2 tabindex="-1">Best connected</h2><div>${core.map(node).join('')}</div></div><div class="pm-side pm-r">${RIGHT.map(group).join('')}</div>`;
    $$('.pm-say').innerHTML = `${app.people.length} characters and ${app.plural(ties.length, 'connection')}. Pick someone to see only the people they know<span class="pm-hint">, or point at them to see their strings</span>.`;
    $$('.pm-more').innerHTML = '<p>Compiled from fan-written notes, so some meetings and appearances are missing.</p>';
  };
  const one = p => {
    const mine = tiesOf(p.slug), kinds = Object.keys(KIND).map(k => [k, mine.filter(t => t.kind === k)]).filter(g => g[1].length);
    // whole groups go to whichever side is shorter, biggest first
    const sides = [[], []], size = [0, 0];
    for (const g of [...kinds].sort((a, b) => b[1].length - a[1].length)) { const i = size[1] < size[0] ? 1 : 0; sides[i].push(g); size[i] += g[1].length + 1; }
    for (const s of sides) s.sort((a, b) => kinds.indexOf(a) - kinds.indexOf(b));
    const how = t => `<p>${app.esc(t.how)}${t.ep ? ` <span>${epLink(t.ep)}</span>` : ''}</p>`;
    const side = l => l.map(([k, ts]) => `<h3 class="pm-tag ${k}" role="heading" aria-level="2">${KIND[k]}</h3>${ts.map(t => `<div class="pm-tie">${node(t.to).replace('class="pm-node"', `class="pm-node ${k}" data-kind="${k}"`)}<div class="pm-how">${how(t)}</div></div>`).join('')}`).join('');
    $$('.pm-web').innerHTML = `<svg class="pm-strings" aria-hidden="true"></svg><div class="pm-side pm-l">${side(sides[0])}</div>
      <div class="pm-hub${Math.max(...size) > 13 ? ' tall' : ''}">${pic(p)}<h2 tabindex="-1">${app.esc(p.name)}</h2><p>${app.esc(p.role)}</p><p class="pm-go"><a href="#who/${p.slug}">Open the full file</a><a href="#map">Show everybody</a></p></div>
      <div class="pm-side pm-r">${side(sides[1])}</div>`;
    $$('.pm-say').innerHTML = mine.length ? `${app.esc(p.name)} has ${app.plural(mine.length, 'connection')}.<span class="pm-hint"> Point at someone to see how they know each other, or pick them to follow their strings.</span>` : `Our notes do not connect ${app.esc(p.name)} to anybody else on the map.`;
    $$('.pm-more').innerHTML = `${mine.length ? `<div class="pm-list"><h2>How they know each other</h2><ul class="facts">${kinds.flatMap(g => g[1]).map(t => `<li><h3><a href="#map/${t.to.slug}">${app.esc(t.to.name)}</a></h3>${how(t)}<p class="meta">${KIND[t.kind]}</p></li>`).join('')}</ul></div>` : ''}${episodes(p)}`;
  };

  const show = slug => {
    const p = app.person.get(slug); now = p ? slug : ''; hot = '';
    $$('#pm-pick').value = now; $$('.pm-web').classList.toggle('picked', !!p);
    p ? one(p) : everybody(); strings();
    document.title = (p ? p.name + ' on the character map' : 'Character map') + ' - Family Guy Study Guide';
  };
  return (slug, tools) => { app = tools; if (!root) { read(); build(); } show(slug || ''); };
})();
