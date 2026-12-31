// Storylines: the whole show as one piece of weaving, and a page for each strand.
// drawStory(id, h) fills #v-story. arcsFor(code) and threadStrip(code, h) are for the episode page.
const STORY = (() => {
  const KIND = { start: 'Starts here', turn: 'Twist', payoff: 'Payoff', callback: 'Callback', end: 'The end' };
  const YARN = ['#d2161e', '#2f7fc1', '#f2a516', '#3f9a4a', '#8d5bb5', '#ef7fa6', '#17a098', '#e8652b', '#6e4527', '#b9c93a', '#24457f', '#f4e9d2'];
  const at = new Map(), byId = new Map(); // episode code -> the beats in it
  ARCS.forEach((a, i) => { byId.set(a.id, a); a.beats.forEach((b, j) => { if (!at.has(b.ep)) at.set(b.ep, []); at.get(b.ep).push({ arc: a, i: j, n: i }); }); });

  // Strands that meet often hang next to each other. Same answer every time, so the weave never jumps around.
  // It takes a while to work out, so it waits for the first page that shows a strand.
  let lanes; const lane = () => lanes ||= (() => {
    const N = ARCS.length, w = ARCS.map(() => new Array(N).fill(0)), spot = ARCS.map((_, i) => i); let seed = 7;
    const rnd = n => (seed = (seed * 16807) % 2147483647) % n;
    for (const l of at.values()) for (const a of l) for (const b of l) if (a.n !== b.n) w[a.n][b.n]++;
    const mates = w.map(r => r.flatMap((n, j) => n ? [j] : [])), ties = w.map((r, i) => mates[i].map(j => r[j]));
    const pull = (i, y, skip) => { let c = 0; const l = mates[i], t = ties[i]; for (let k = 0; k < l.length; k++) if (l[k] !== skip) { const d = y - spot[l[k]]; c += t[k] * (d < 0 ? -d : d); } return c; };
    for (let k = 0; k < 40000; k++) {
      const a = rnd(N), b = rnd(N); if (a === b) continue;
      const d = pull(a, spot[b], b) + pull(b, spot[a], a) - pull(a, spot[a], b) - pull(b, spot[b], a);
      if (d < 0 || rnd(1000) < 1000 * Math.exp(-d / (12 * (1 - k / 40000) + .01))) [spot[a], spot[b]] = [spot[b], spot[a]];
    }
    return spot;
  })();
  const hue = a => YARN[lane()[ARCS.indexOf(a)] * 5 % YARN.length];
  const plots = ARCS.filter(a => !a.theme), themes = ARCS.filter(a => a.theme), word = a => a.theme ? 'theme' : 'storyline';
  return { KIND, at, byId, plots, themes, word, get lane() { return lane(); }, hue };
})();

const arcsFor = code => (STORY.at.get(code) || []).map(({ arc, i }) => ({ arc, i, prev: arc.beats[i - 1] || null, next: arc.beats[i + 1] || null }));

const storyKit = h => {
  const { esc } = h, clip = b => b.pic && CLIPS.find(c => c[1] === b.pic);
  const face = (slug, name = h.person.get(slug)?.name || '') => h.faceOf(slug) || `<span class="st-ini" aria-hidden="true">${esc(name.replace(/^(The|Dr\.) /, '').split(/[\s-]+/).filter(w => w !== 'and').map(w => w[0]).slice(0, 2).join(''))}</span>`;
  const film = b => VIDEOS.find(v => v[2] === b.ep && v[3]?.split(';').includes(b.name)); // a video of that moment
  const shot = (a, b, size) => !clip(b) && film(b) ? `<img src="https://i.ytimg.com/vi/${film(b)[0]}/hqdefault.jpg" alt="${esc(film(b)[1])}" loading="lazy">` : clip(b) ? h.still(clip(b), size) : h.showPic(h.pics.moment(h.byCode(b.ep), null, b.name + ' ' + b.say, h.pics.whoIn(b.say, h.byCode(b.ep)))) || (s => s ? h.showPic(h.pics.who(s, b.name)) : '')(h.pics.whoIn(b.say, h.byCode(b.ep))) || h.faceOf(a.who.find(s => h.faceOf(s)));
  return { clip, face, shot, href: a => '#story/' + a.id, label: b => { const e = h.byCode(b.ep); return `${h.code(e)}: ${e.title}`; } };
};
// one picture per storyline, and no two alike
const storyCover = (() => {
  const own = new Map();
  return a => {
    if (!own.size) { const used = new Set(); for (const x of ARCS) { const rank = b => (b.pic ? 0 : 2) + (b.kind === 'payoff' ? 0 : 1) + (STILLS[b.ep] || b.pic ? 0 : 9); const b = [...x.beats].sort((p, q) => rank(p) - rank(q)).find(b => !used.has(b.ep)) || x.beats[0]; used.add(b.ep); own.set(x, b); } }
    return own.get(a);
  };
})();

const drawStory = (() => {
  let stop = () => {};

  const overview = (root, h) => {
    const { esc } = h, kit = storyKit(h), { at, lane, hue, plots, themes } = STORY, NS = 24, abc = l => [...l].sort((a, b) => a.name.replace(/^The /, '').localeCompare(b.name.replace(/^The /, ''))).map(a => `<option value="${a.id}">${esc(a.name)}</option>`).join('');
    const wall = (l, head, about) => `<div class="st-wall st-gallery"><h2>${head}</h2><p>${about}</p><ul>${l.map(a => `<li style="--c:${hue(a)}"><a href="${kit.href(a)}"><span class="st-frame">${kit.shot(a, storyCover(a))}</span><b>${esc(a.name)}</b><span>${esc(a.hook)}</span></a></li>`).join('')}</ul></div>`;
    root.innerHTML = `<div class="st-wall st-head"><div><h1>Storylines and themes</h1><p>A <b>storyline</b> is a plot that moves: what happens in one episode changes the next. There are ${plots.length}. A <b>theme</b> is a pattern that keeps coming back, like Meg's luck with love. There are ${themes.length}. Each string below is one of them, and each knot is an episode.</p></div>
      <label>Pull a string<select class="st-pick"><option value="">Pick a storyline or theme</option><optgroup label="Storylines">${abc(plots)}</optgroup><optgroup label="Themes">${abc(themes)}</optgroup></select></label></div>
      <div class="st-loom"><div class="st-beam" aria-hidden="true"></div><div class="st-weave" tabindex="0" role="group" aria-label="The whole show, woven" aria-describedby="st-how"></div><div class="st-beam low" aria-hidden="true"></div><div class="st-card" hidden></div></div>
      <p class="st-how" id="st-how"><span class="st-mouse">Point at a knot to see the moment. Click a string to follow it.</span><span class="st-touch">Tap any knot to see the moment.</span><span class="st-keys"> With a keyboard, left and right move along a string, up and down change strings, and Enter opens the links.</span></p>
      <p class="st-live" aria-live="polite"></p>
      ${wall(plots, 'Storylines', 'Follow these in order. Each one goes somewhere.')}${wall(themes, 'Themes', 'These keep happening. Start anywhere.')}`;
    const $ = q => root.querySelector(q), weave = $('.st-weave'), card = $('.st-card'), loom = $('.st-loom');
    $('.st-pick').addEventListener('change', e => { if (e.target.value) location.hash = 'story/' + e.target.value; });
    const count = new Map(), order = new Map(); EPISODES.forEach(e => count.set(e[0], (count.get(e[0]) || 0) + 1));
    { const seen = new Map(), used = new Set(); EPISODES.forEach(([s, e]) => { let c = s + 'x' + e; if (used.has(c)) c += 'b'; used.add(c); const k = seen.get(s) || 0; seen.set(s, k + 1); order.set(c, s - 1 + (k + .5) / count.get(s)); }); }

    let knots = [], tall = false, cur = null, pinned = false, wide = 0;
    const lay = () => {
      const W = weave.clientWidth; if (!W || W === wide) return; wide = W; tall = W < 640;
      const touch = matchMedia('(pointer:coarse)').matches, N = ARCS.length, gutter = tall ? 46 : W > 1000 ? 292 : touch ? 280 : 246, step = tall ? (W - gutter - 26) / (N - 1) : W > 1000 ? 23 : touch ? 28 : 21, // fingers need taller rows than a mouse
        H = tall ? NS * 92 + 20 : (N - 1) * step + 76;
      const time = t => tall ? 10 + t * 92 : gutter + 14 + t / NS * (W - gutter - 34), across = l => tall ? gutter + 12 + l * step : 38 + l * step;
      const P = (t, l) => tall ? [across(l), time(t)] : [time(t), across(l)];
      const meet = new Map([...at].map(([c, l]) => [c, l.reduce((s, x) => s + lane[x.n], 0) / l.length]));
      const f = n => n.toFixed(1), r = tall ? 4.5 : 6;
      knots = []; let under = '', over = '', hit = '', dots = '', names = '';
      ARCS.forEach((a, n) => {
        const L = lane[n], pts = a.beats.map((b, i) => { const p = P(order.get(b.ep), meet.get(b.ep)); knots.push({ x: p[0], y: p[1], a, n, i, b }); return p; });
        const all = [P(0, L), ...pts, P(NS, L)]; if (!tall) all[0][0] = gutter;
        const seg = (p, q) => tall ? `C${f(p[0])} ${f((p[1] + q[1]) / 2)} ${f(q[0])} ${f((p[1] + q[1]) / 2)} ${f(q[0])} ${f(q[1])}` : `C${f((p[0] + q[0]) / 2)} ${f(p[1])} ${f((p[0] + q[0]) / 2)} ${f(q[1])} ${f(q[0])} ${f(q[1])}`;
        const M = p => `M${f(p[0])} ${f(p[1])}`, live = M(pts[0]) + pts.slice(1).map((p, i) => seg(pts[i], p)).join(''), rest = M(all[0]) + seg(all[0], all[1]) + M(all.at(-2)) + seg(all.at(-2), all.at(-1));
        over += `<g class="st-s" data-n="${n}" style="--c:${hue(a)}"><path class="st-rest" d="${rest}"/><path class="st-edge" d="${live}"/><path class="st-yarn" d="${live}"/></g>`;
        hit += `<path class="st-hit" data-n="${n}" d="${live}"/>`;
        if (!tall) names += `<a class="st-name" data-n="${n}" href="${kit.href(a)}" tabindex="-1" style="--c:${hue(a)};top:${f(across(L) - step / 2)}px;height:${step}px;width:${gutter}px">${esc(a.name)}</a>`;
      });
      for (const [c, l] of at) { const [x, y] = P(order.get(c), meet.get(c)); dots += `<circle class="st-k${l.length > 1 ? ' many' : ''}" data-ep="${c}" cx="${f(x)}" cy="${f(y)}" r="${r + Math.min(3, l.length - 1) * (tall ? 1 : 1.6)}" style="--c:${hue(l[0].arc)}"/>`; }
      // the busiest episodes get their picture right in the weave
      const size = tall ? 50 : W > 1000 ? 68 : 54, big = []; let pics = '';
      for (const [c] of [...at].filter(([c, l]) => l.length > 2 && STILLS[c]).sort((a, b) => b[1].length - a[1].length)) {
        const [x, y] = P(order.get(c), meet.get(c)); if (big.length >= (tall ? 16 : 20) || big.some(b => Math.hypot(b[0] - x, b[1] - y) < size * 1.35)) continue;
        big.push([x, y]); const X = Math.min(Math.max(x, size / 2 + gutter + 2), W - size / 2), Y = Math.min(Math.max(y, size / 2 + 2), H - size / 2 - 2);
        pics += `<span class="st-big" data-ep="${c}" style="left:${f(X)}px;top:${f(Y)}px;width:${size}px;height:${size}px">${h.scene(h.byCode(c))}</span>`;
        knots.filter(k => k.b.ep === c).forEach(k => { k.x = X; k.y = Y; k.big = size / 2; });
      }
      let bars = ''; for (let s = 0; s < NS; s++) { const t0 = time(s), d = time(s + 1) - t0; bars += tall ? `<rect class="st-bar${s % 2 ? ' odd' : ''}" x="0" y="${f(t0)}" width="${W}" height="${f(d)}"/><text x="21" y="${f(t0 + d / 2 + 7)}">${s + 1}</text>` : `<rect class="st-bar${s % 2 ? ' odd' : ''}" x="${f(t0)}" y="0" width="${f(d)}" height="${H}"/>`; }
      weave.style.height = H + 'px'; weave.classList.toggle('tall', tall);
      weave.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">${bars}${over}${hit}${dots}</svg>${names}${pics}`;
      root.querySelectorAll('.st-beam').forEach(b => { b.innerHTML = tall ? '<b>Season</b>' : `<b style="width:${gutter}px">Season</b>` + [...Array(NS)].map((_, s) => `<i style="left:${f(time(s + .5))}px">${s + 1}</i>`).join(''); });
      if (cur) { const k = knots.find(k => k.n === cur.n && k.i === cur.i); cur = null; show(k, pinned); }
    };

    const glow = ns => { weave.classList.toggle('dim', !!ns); weave.querySelectorAll('[data-n]').forEach(e => e.classList.toggle('on', !!ns?.includes(+e.dataset.n))); };
    const show = (k, pin = false) => {
      if (!k) { cur = null; pinned = false; card.hidden = true; glow(null); weave.querySelectorAll('.now').forEach(e => e.classList.remove('now')); return; }
      if (cur === k && pinned === pin) return; const fresh = cur !== k; cur = k; pinned = pin;
      const here = at.get(k.b.ep), rest = here.filter(x => x.arc !== k.a), ep = h.byCode(k.b.ep);
      if (fresh) {
        glow(here.map(x => x.n)); weave.querySelectorAll('.now').forEach(e => e.classList.remove('now')); weave.querySelectorAll(`[data-ep="${k.b.ep}"]`).forEach(e => e.classList.add('now'));
        card.innerHTML = `<div class="st-shot">${kit.shot(k.a, k.b)}</div><button class="st-x" aria-label="Close">&times;</button><div class="st-say"><a class="st-ep" href="${h.epHref(ep)}">${esc(kit.label(k.b))}</a><p>${esc(k.b.say)}</p>
          <ul>${[{ arc: k.a }, ...rest].map(x => `<li style="--c:${hue(x.arc)}"><a href="${kit.href(x.arc)}">${esc(x.arc.name)}</a></li>`).join('')}</ul></div>`;
      }
      card.hidden = false; card.classList.toggle('st-pin', pin);
      if (tall) { card.style.left = card.style.top = ''; return; }
      const top = weave.offsetTop, w = card.offsetWidth, ch = card.offsetHeight, gap = (k.big || 8) + 14, W = loom.clientWidth, x = weave.offsetLeft + k.x;
      card.style.left = (x + gap + w < W - 8 ? x + gap : x - gap - w) + 'px';
      card.style.top = Math.max(8, Math.min(loom.clientHeight - ch - 8, top + k.y - ch / 2)) + 'px';
    };
    const near = (e, far) => { const b = weave.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; let best = null, d = far; for (const k of knots) { const q = Math.max(0, Math.hypot(k.x - x, k.y - y) - (k.big || 0)); if (q < d || (q === d && best && cur === k)) { d = q; best = k; } } return best; };
    weave.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || pinned) return;
      const name = e.target.closest('.st-name'); if (name) { show(null); glow([+name.dataset.n]); return; }
      const k = near(e, 13); if (k) { if (k.b.ep !== cur?.b.ep) show(k); return; }
      show(null); if (e.target.dataset.n) glow([+e.target.dataset.n]);
    });
    loom.addEventListener('pointerleave', () => { if (!pinned) show(null); });
    let kind = 'mouse'; weave.addEventListener('pointerdown', e => { kind = e.pointerType; });
    weave.addEventListener('click', e => {
      if (e.target.closest('.st-name')) return;
      const k = near(e, kind === 'mouse' ? 13 : 30); if (k) { show(k, true); return; }
      if (kind === 'mouse' && e.target.dataset.n && !pinned) { location.hash = 'story/' + ARCS[+e.target.dataset.n].id; return; }
      show(null);
    });
    let left = null; const shut = () => { left = cur; show(null); weave.focus({ preventScroll: true }); }; // the arrow keys pick up again at the knot that was closed
    card.addEventListener('click', e => { if (e.target.closest('.st-x')) { shut(); } });
    const say = k => { $('.st-live').textContent = `${k.a.name}. ${kit.label(k.b)}. ${k.b.say}`; };
    loom.addEventListener('keydown', e => {
      if (e.key === 'Escape' && cur) { shut(); return; }
      if (e.target !== weave || e.ctrlKey || e.metaKey || e.altKey) return;
      const dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (dir) {
        e.preventDefault(); let [i, l] = dir, k; if (tall) [i, l] = [l, i];
        if (!cur) k = (left && knots.find(k => k.n === left.n && k.i === left.i)) || knots.find(k => lane[k.n] === 0);
        else if (i) k = knots.find(k => k.n === cur.n && k.i === cur.i + i) || cur;
        else { const to = (lane[cur.n] + l + ARCS.length) % ARCS.length, t = order.get(cur.b.ep); k = knots.filter(k => lane[k.n] === to).sort((a, b) => Math.abs(order.get(a.b.ep) - t) - Math.abs(order.get(b.b.ep) - t))[0]; }
        if (k === cur) { $('.st-live').textContent = ''; setTimeout(() => { $('.st-live').textContent = `${k.i ? 'End' : 'Start'} of this string: ${k.a.name}.`; }, 60); } else { show(k); say(k); }
        const b = weave.getBoundingClientRect(), y = b.top + k.y; if (y < 90 || y > innerHeight - (tall ? 330 : 90)) scrollBy({ top: y - innerHeight * .4, behavior: h.calm.matches ? 'auto' : 'smooth' });
      } else if (e.key === 'Enter' && cur) { e.preventDefault(); show(cur, true); card.querySelector('li a').focus({ preventScroll: true }); }
    });
    weave.addEventListener('blur', () => setTimeout(() => { if (!pinned && !loom.contains(document.activeElement)) show(null); }));
    const ro = new ResizeObserver(lay); ro.observe(weave); lay(); stop = () => ro.disconnect();
  };

  const page = (root, h, a) => {
    const { esc } = h, kit = storyKit(h), { KIND, at, byId, hue, plots, themes, word } = STORY, kin = a.theme ? themes : plots, i = kin.indexOf(a), N = kin.length, prev = kin[(i + N - 1) % N], next = kin[(i + 1) % N];
    const first = h.byCode(a.beats[0].ep), last = h.byCode(a.beats.at(-1).ep);
    const framed = (x, text, over = '') => `<a href="${kit.href(x)}" style="--c:${hue(x)}"><span class="st-frame">${kit.shot(x, storyCover(x))}</span><span class="st-txt">${over}<b>${esc(x.name)}</b>${text ? `<span>${esc(text)}</span>` : ''}</span></a>`;
    root.style.setProperty('--c', hue(a));
    root.innerHTML = `<div class="st-wall st-hero"><div class="st-title"><a class="st-back" href="#story">All storylines and themes</a><span class="st-kind">${a.theme ? 'Theme' : 'Storyline'}</span><h1>${esc(a.name)}</h1><p>${esc(a.hook)}</p><p class="st-span">${a.beats.length} episodes, season ${first.s}${last.s === first.s ? '' : ` to season ${last.s}`}</p></div>
      <ul class="st-who">${a.who.map(s => `<li><a href="#who/${s}">${kit.face(s)}<b>${esc(h.person.get(s).name)}</b></a></li>`).join('')}</ul></div>
      <div class="st-floor"><div class="st-path"><svg aria-hidden="true"><path class="st-edge"/><path class="st-slack"/><path class="st-yarn"/></svg><ol>${a.beats.map((b, j) => {
        const c = kit.clip(b), also = at.get(b.ep).filter(x => x.arc !== a);
        return `<li><div class="st-shot">${c ? h.play(c) : kit.shot(a, b)}<span class="st-mark is-${b.kind}">${KIND[b.kind]}</span></div><div class="st-txt"><h2>${esc(b.name)}</h2><p>${esc(b.say)}</p><a class="st-ep" href="${h.epHref(h.byCode(b.ep))}">${esc(kit.label(b))}</a>${also.length ? `<ul class="st-also" aria-label="Storylines and themes tied in here">${also.map(x => `<li style="--c:${hue(x.arc)}"><a href="${kit.href(x.arc)}">${esc(x.arc.name)}</a></li>`).join('')}</ul>` : ''}</div></li>`; }).join('')}</ol></div></div>
      <div class="st-wall st-cross"><h2>Crosses paths with</h2><ul>${a.threads.map(t => `<li>${framed(byId.get(t.id), t.why)}</li>`).join('')}</ul></div>
      <div class="st-places">${h.placeChips(a.beats.map(b => b.ep))}</div>
      <nav class="st-turn" aria-label="More ${word(a)}s">${framed(prev, '', `<small>Previous ${word(a)}</small>`)}${framed(next, '', `<small>Next ${word(a)}</small>`)}</nav>`;

    // A board-game trail: along the row, down, and back the other way, with the yarn running through every picture.
    const box = root.querySelector('.st-path'), list = box.querySelector('ol'), items = [...list.children], svg = box.querySelector('svg'), yarn = svg.querySelector('.st-yarn');
    let long = 0, marks = [], due = 0;
    const lay = () => {
      const W = list.clientWidth; if (!W) return; const cols = W > 1220 ? 4 : W > 640 ? 3 : 1;
      list.style.setProperty('--n', cols); box.classList.toggle('one', cols === 1);
      items.forEach((li, j) => { const r = Math.floor(j / cols), k = j % cols; li.style.gridRow = r + 1; li.style.gridColumn = (r % 2 ? cols - k : k + 1); });
      const o = box.getBoundingClientRect(), p = items.map(li => { const s = li.querySelector('.st-shot').getBoundingClientRect(), b = li.getBoundingClientRect(); return { x: s.left - o.left + s.width / 2, y: s.top - o.top + s.height / 2, l: s.left - o.left, r: s.right - o.left, t: s.top - o.top, end: b.bottom - o.top }; });
      let d = `M${p[0].x} ${p[0].y}`; const f = n => n.toFixed(1), rows = [];
      if (cols === 1) { d = `M14 ${p[0].t}`; p.slice(1).forEach((q, j) => { d += `C${j % 2 ? 2 : 26} ${f(p[j].t + (q.t - p[j].t) / 3)} ${j % 2 ? 26 : 2} ${f(p[j].t + (q.t - p[j].t) * 2 / 3)} 14 ${f(q.t)}`; rows.push([q.t, d]); }); }
      else p.slice(1).forEach((q, j) => { const a = p[j], row = Math.floor(j / cols), same = Math.floor((j + 1) / cols) === row, right = row % 2 === 0;
        if (same) { const x1 = right ? a.r : a.l, x2 = right ? q.l : q.r, m = (x1 + x2) / 2; d += `L${f(x1)} ${f(a.y)}C${f(m)} ${f(a.y + 34)} ${f(m)} ${f(q.y - 34)} ${f(x2)} ${f(q.y)}L${f(q.x)} ${f(q.y)}`; }
        else { const e = right ? a.r : a.l, out = right ? Math.min(e + 44, o.width - 6) : Math.max(e - 44, 6); d += `L${f(e)} ${f(a.y)}C${f(out)} ${f(a.y)} ${f(out)} ${f(a.y + 30)} ${f(out)} ${f(a.y + 60)}L${f(out)} ${f(q.y - 60)}C${f(out)} ${f(q.y - 30)} ${f(out)} ${f(q.y)} ${f(e)} ${f(q.y)}L${f(q.x)} ${f(q.y)}`; rows.push([q.y, d]); } });
      svg.setAttribute('viewBox', `0 0 ${o.width} ${o.height}`); svg.querySelectorAll('path').forEach(x => x.setAttribute('d', d));
      long = yarn.getTotalLength(); marks = [[cols === 1 ? p[0].t : p[0].y, 0]];
      for (const [y, part] of rows) { yarn.setAttribute('d', part); marks.push([y, yarn.getTotalLength()]); } yarn.setAttribute('d', d);
      const [y1, l1] = marks.at(-1), [y0, l0] = marks.at(-2) || [y1 - (p[0].end - p[0].t), l1 - long]; if (long > l1) marks.push([y1 + (y1 - y0) * Math.min(1, (long - l1) / (l1 - l0)), long]); pull();
    };
    // the yarn is pulled through as you scroll, at an even speed from the start of one row to the start of the next, so a stretch across a row fills little by little
    const pull = () => { due = 0; if (!long) return; if (h.calm.matches) { yarn.style.strokeDasharray = 'none'; return; }
      const y = innerHeight * .8 - box.getBoundingClientRect().top; let k = marks.length - 1; while (k > 0 && marks[k][0] > y) k--; const [ya, la] = marks[k], [yb, lb] = marks[k + 1] || [ya + 1, la], at = Math.max(0, la + (lb - la) * Math.min(1, (y - ya) / (yb - ya)));
      yarn.style.strokeDasharray = `${long} ${long}`; yarn.style.strokeDashoffset = long - at; };
    const roll = () => { if (!due && !root.hidden) due = requestAnimationFrame(pull); };
    const ro = new ResizeObserver(lay); ro.observe(list); lay(); addEventListener('scroll', roll, { passive: true });
    stop = () => { ro.disconnect(); removeEventListener('scroll', roll); };
  };

  return (id, h) => { stop(); stop = () => {}; const root = document.getElementById('v-story'), a = STORY.byId.get(id); root.style.removeProperty('--c'); a ? page(root, h, a) : overview(root, h); };
})();

// The strip for an episode page: each storyline it belongs to, with what came before and what comes after.
const threadStrip = (code, h) => {
  const l = arcsFor(code); if (!l.length) return ''; const kit = storyKit(h), { esc } = h;
  const side = (x, b, word) => b ? `<a class="th-side ${word === 'Before' ? 'was' : 'then'}" href="${h.epHref(h.byCode(b.ep))}"><span class="th-pic">${kit.shot(x.arc, b, '200_s.gif')}</span><span><small>${word}</small><b>${esc(b.name)}</b><i>${esc(kit.label(b))}</i></span></a>` : '';
  return `<section class="threads" aria-label="Storylines and themes in this episode"><h2>${(n => l.length === 1 ? (n ? 'Part of a longer story' : 'Part of a running theme') : [n && `${n} storyline${n > 1 ? 's' : ''}`, l.length - n && `${l.length - n} theme${l.length - n > 1 ? 's' : ''}`].filter(Boolean).join(' and ') + ' run through this one')(l.filter(x => !x.arc.theme).length)}</h2><ul>${l.map(x => { const b = x.arc.beats[x.i];
    return `<li style="--c:${STORY.hue(x.arc)}" class="${x.prev ? '' : 'first '}${x.next ? '' : 'last'}">${side(x, x.prev, 'Before')}<a class="th-now" href="${kit.href(x.arc)}"><small class="st-kind">${x.arc.theme ? 'Theme' : 'Storyline'}</small><b>${esc(x.arc.name)}</b><span>${esc(b.say)}</span></a>${side(x, x.next, 'After')}</li>`; }).join('')}</ul></section>`;
};
