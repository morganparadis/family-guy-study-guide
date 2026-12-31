// The full map of Quahog: every named place, where you are, where the missions are, and a route to anywhere you pick.
// makeMap returns the menu screen that menu.js shows, and an update to call while driving.
import { NAMES, FONT } from './buildings-names.js';

export const makeMap = (ctx, esc) => {
  const { play, city, ORIGIN: O } = ctx, W = city.W, H = city.H, doc = document;
  const site = typeof PLACES === 'object' && Array.isArray(PLACES) ? new Map(PLACES.map(p => [p.slug, p])) : new Map();
  const spots = typeof SPOTS === 'object' ? SPOTS : {}, HOMES = new Set(['griffin', 'brown', 'swanson', 'quagmire', 'herbert']), HOUSE = { griffin: 'The Griffins', brown: "Cleveland's House", swanson: 'The Swansons', quagmire: "Quagmire's House", herbert: "Herbert's House" };
  // a place's door is its driveway, so a route ends on the street and not in the lobby
  const places = ctx.world.lots.filter(l => l.slug).map(l => ({ slug: l.slug, name: HOUSE[l.slug] || NAMES[l.slug] || spots[l.slug]?.[2] || l.slug, say: site.get(l.slug)?.say || '', home: HOMES.has(l.slug), x: l.x + O.x, y: l.z + O.z, gx: l.drive?.x ?? l.x, gz: l.drive?.z ?? l.z }))
    .sort((a, b) => a.name.replace(/^The /, '').localeCompare(b.name.replace(/^The /, '')));
  if (ctx.damage?.at) { const a = ctx.damage.at; places.unshift({ slug: 'garage', shop: true, name: 'The Garage', say: 'Spend your coins here: cars, paint, plates, horns, and repairs. It is just around the corner from Spooner Street. Stop in the green ring beside it to go in.', home: false, x: a.x + O.x, y: a.z + O.z, gx: a.x, gz: a.z }); }
  const find = slug => places.find(p => p.slug === slug), me = () => ({ x: (ctx.car.state.x || 0) + O.x, y: (ctx.car.state.z || 0) + O.z });
  const away = p => { const m = me(), d = Math.hypot(p.x - m.x, p.y - m.y); return d < 160 ? Math.round(d * 3.281 / 50) * 50 + ' ft' : (d / 1609.3).toFixed(1) + ' mi'; };
  const routeTo = (x, z) => { const s = ctx.car.state; let r = null; try { r = ctx.traffic?.graph?.route(s.x, s.z, x, z, { heading: s.heading }); } catch { r = null; } return r && r.length > 1 ? r : [[s.x, s.z], [x, z]]; };

  // ---- the paper: land, water, streets, and every building, painted once ----
  let paper = null, making = null;
  const make = () => making ||= new Promise(done => {
    const cv = doc.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d'); g.fillStyle = '#a9dc74'; g.fillRect(0, 0, W, H);
    const cut = city.ground.lastIndexOf('<g>'), land = cut > 0 ? city.ground.slice(0, cut) : city.ground, img = new Image(), url = URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><g stroke="#16161d" stroke-linejoin="round" stroke-linecap="round">${land}</g></svg>`], { type: 'image/svg+xml' }));
    const finish = ok => { if (ok) g.drawImage(img, 0, 0, W, H); URL.revokeObjectURL(url); g.lineWidth = 1.6; g.strokeStyle = '#16161d';
      for (const l of ctx.world.lots) { const w = (l.slug ? .62 : .5) * l.w, d = (l.slug ? .5 : .42) * l.d; g.save(); g.translate(l.x + O.x, l.z + O.z); g.rotate(-(l.rot || 0)); g.fillStyle = l.slug ? '#d2161e' : l.kind === 'shop' && !l.flats ? '#e8a13a' : ['#c98f6e', '#b9b1a4', '#8fa9bd', '#d8b98c'][l.id % 4]; g.beginPath(); g.rect(-w / 2, -d / 2, w, d); g.fill(); g.stroke(); g.restore(); }
      for (const h of ctx.world.lots) if (h.slug === 'harbor') { g.save(); g.translate(h.x + O.x, h.z + O.z); g.rotate(-(h.rot || 0)); g.fillStyle = '#a98a63'; for (const [a, b, c, d, over] of ctx.world.net.decks) if (over) { g.beginPath(); g.rect(a, c, b - a, d - c); g.fill(); g.stroke(); } g.restore(); }
      paper = cv; done(); };
    img.onload = () => finish(true); img.onerror = () => finish(false); img.src = url;
  });

  // ---- the view ----
  const view = { x: W / 2, y: H / 2, k: .3 }; let cv = null, g = null, sel = null, raf = 0, watch = null, hits = [], cw = 0, ch = 0, dpr = 1, first = true;
  const least = () => Math.min(cw / W, ch / H), clampView = () => { view.k = Math.max(least(), Math.min(2.4, view.k)); const hw = cw / view.k / 2, hh = ch / view.k / 2; view.x = hw * 2 > W ? W / 2 : Math.max(hw, Math.min(W - hw, view.x)); view.y = hh * 2 > H ? H / 2 : Math.max(hh, Math.min(H - hh, view.y)); };
  const soon = () => { raf ||= requestAnimationFrame(paint); }, at = (x, y) => [(x - view.x) * view.k + cw / 2, (y - view.y) * view.k + ch / 2];
  const star = (x, y, r, c) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .48 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.lineJoin = 'round'; g.lineWidth = 4; g.strokeStyle = '#111'; g.stroke(); g.fillStyle = c; g.fill(); };
  const paint = () => { raf = 0; if (!cv || !cw) return; clampView(); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#a9dc74'; g.fillRect(0, 0, cw, ch);
    if (paper) { const [px, py] = at(0, 0); g.imageSmoothingQuality = 'high'; g.drawImage(paper, px, py, W * view.k, H * view.k); }
    const goal = play.goal, target = sel && find(sel), line = play.busy ? play.route : target ? preview : goal ? play.route : null;
    if (line?.length > 1) { g.beginPath(); for (const q of line) g.lineTo(...at(q[0] + O.x, q[1] + O.z)); g.lineJoin = g.lineCap = 'round'; g.strokeStyle = '#111'; g.lineWidth = 9; g.stroke(); g.strokeStyle = '#ffd60a'; g.lineWidth = 5; g.stroke(); }
    hits = []; const taken = [], free = b => taken.every(t => b[0] > t[2] || b[2] < t[0] || b[1] > t[3] || b[3] < t[1]), small = view.k < .45;
    const m = me(), [mx, my] = at(m.x, m.y); taken.push([mx - 15, my - 15, mx + 15, my + 15]);
    if (!play.busy) for (const s of ctx.missions?.spots || []) { const [x, y] = at(s.x + O.x, s.z + O.z); star(x, y, small ? 7 : 10, '#ffd60a'); }
    if (!play.busy) for (const [list, color] of [[ctx.races?.spots, '#ff8a1f'], [ctx.races?.ramps, '#1d9bf0']]) for (const s of list || []) { const [x, y] = at(s.x + O.x, s.z + O.z); star(x, y, small ? 6 : 9, color); }
    if (!play.busy) for (const s of ctx.chases?.spots || []) if (s.show) { const [x, y] = at(s.x + O.x, s.z + O.z); star(x, y, small ? 8 : 12, '#a24bff'); }
    const order = [...places].sort((a, b) => (b.slug === sel) - (a.slug === sel) || (b.slug === goal?.slug) - (a.slug === goal?.slug) || !!b.shop - !!a.shop || (b.slug === 'griffin') - (a.slug === 'griffin') || a.home - b.home);
    for (const p of order) { const [x, y] = at(p.x, p.y); if (x < -80 || y < -30 || x > cw + 80 || y > ch + 30) continue; const on = p.slug === sel; p.sx = x; p.sy = y; hits.push(p);
      if (p.shop) continue; g.beginPath(); g.arc(x, y, on ? 9 : small ? 5 : 6.5, 0, 6.2832); g.lineWidth = 4; g.strokeStyle = '#111'; g.stroke(); g.fillStyle = on ? '#ffd60a' : p.home ? '#ffffff' : '#d2161e'; g.fill(); taken.push([x - 7, y - 7, x + 7, y + 7]); }
    for (const p of hits) if (p.shop) { const x = p.sx, y = p.sy, r = p.slug === sel ? 15 : 12; g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.lineWidth = 5; g.strokeStyle = '#111'; g.stroke(); g.fillStyle = '#35c46a'; g.fill(); g.font = `${r * 1.5}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#111'; g.fillText('$', x, y + 1); taken.push([x - r - 2, y - r - 2, x + r + 2, y + r + 2]); } // where coins are spent, on top of everything near it
    for (const p of order) { if (!hits.includes(p)) continue; const on = p.slug === sel, size = on || p.shop ? 18 : small ? 13 : 15; g.font = `${size}px ${FONT}`; const w = g.measureText(p.name).width, x = p.sx, y = p.sy;
      const spot = [[x - w / 2, y + 11], [x - w / 2, y - 12 - size], [x + 12, y - size / 2], [x - 12 - w, y - size / 2]].map(q => [q[0] - 2, q[1], q[0] + w + 2, q[1] + size]).find(b => b[0] > 2 && b[2] < cw - 2 && b[1] > 2 && b[3] < ch - 2 && free(b)) || (on || p.shop ? [x - w / 2, y + 14, x + w / 2, y + 14 + size] : null); if (!spot) continue; taken.push(spot);
      g.textAlign = 'left'; g.textBaseline = 'top'; g.lineJoin = 'round'; g.lineWidth = 5; g.strokeStyle = on ? '#111' : p.shop ? '#b9f5cd' : '#fff'; if (p.shop) g.lineWidth = 8; g.strokeText(p.name, spot[0] + 2, spot[1] + 1); g.fillStyle = on ? '#ffd60a' : '#111'; g.fillText(p.name, spot[0] + 2, spot[1] + 1); }
    for (const f of ctx.friends?.dots?.() || []) { const [x, y] = at(f.x + O.x, f.z + O.z); g.beginPath(); g.arc(x, y, 8, 0, 6.2832); g.lineWidth = 5; g.strokeStyle = '#111'; g.stroke(); g.fillStyle = f.color; g.fill(); g.font = `15px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'top'; g.lineJoin = 'round'; g.strokeText(f.name, x, y + 12); g.fillText(f.name, x, y + 12); }
    // you: the same red arrow as on the round map
    g.save(); g.translate(mx, my); g.rotate(Math.PI - (ctx.car.state.heading || 0)); g.beginPath(); g.moveTo(0, -16); g.lineTo(11, 11); g.lineTo(0, 5); g.lineTo(-11, 11); g.closePath(); g.lineJoin = 'round'; g.lineWidth = 7; g.strokeStyle = '#111'; g.stroke(); g.lineWidth = 3; g.strokeStyle = '#fff'; g.stroke(); g.fillStyle = '#d2161e'; g.fill(); g.restore();
  };
  let preview = null, card = null, list = null;
  const pick = (slug, fly) => { sel = slug; const p = find(slug); preview = p && !play.busy ? routeTo(p.gx, p.gz) : null;
    if (p && fly) { view.x = p.x; view.y = p.y; view.k = Math.max(view.k, .55); }
    if (card) { card.hidden = !p; card.innerHTML = p ? `<h2>${esc(p.name)}</h2>${p.say ? `<p>${esc(p.say)}</p>` : ''}<p class="meta">${away(p)} from you</p><div class="row">${play.busy ? '<p class="meta">Finish the mission to get directions.</p>' : play.goal?.slug === slug ? '<button class="btn" data-map="stop" data-k="map-go">Stop directions</button>' : '<button class="btn go" data-map="go" data-k="map-go">Drive there</button>'}<button class="btn" data-map="clear" data-k="map-clear">Close</button></div>` : ''; }
    list?.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.place === slug)); soon(); };
  const zoom = (f, x = cw / 2, y = ch / 2) => { const wx = (x - cw / 2) / view.k + view.x, wy = (y - ch / 2) / view.k + view.y; view.k *= f; view.k = Math.max(least(), Math.min(2.4, view.k)); view.x = wx - (x - cw / 2) / view.k; view.y = wy - (y - ch / 2) / view.k; soon(); };
  const mine = () => { const m = me(); view.x = m.x; view.y = m.y; view.k = Math.max(view.k, .8); soon(); };

  const stop = () => { if (!play.goal) return; play.goal = null; if (!play.busy) play.route = null; play.pins.delete('map-goal'); };
  const go = slug => { const p = find(slug); if (!p || play.busy) return false; play.goal = { slug, name: p.name, x: p.gx, z: p.gz }; play.route = routeTo(p.gx, p.gz); play.pins.set('map-goal', { x: p.gx, z: p.gz, color: '#3fa9f5', shape: 'ring', edge: true }); ctx.look.hud.message('Follow the yellow line to ' + p.name, 3200); return true; };

  const screen = close => () => ({ title: 'Map of Quahog',
    html: `<div class="dxm-view"><canvas role="img" aria-label="Map of Quahog. Every place on it is also in the list of places."></canvas><div class="dxm-zoom"><button class="btn" data-map="in" data-k="map-in" aria-label="Zoom in">+</button><button class="btn" data-map="out" data-k="map-out" aria-label="Zoom out">\u2212</button><button class="btn" data-map="me" data-k="map-me">Me</button></div><div class="dxm-card" role="status" hidden></div></div>
<div class="dxm-list"><p class="dxm-key"><span><i class="you"></i>You</span><span><i class="shop">$</i>Garage</span><span><i></i>Place</span><span><i class="home"></i>House</span><span><i class="star">\u2605</i>Mission</span>${ctx.races ? '<span><i class="star" style="color:#ff8a1f">\u2605</i>Race</span><span><i class="star" style="color:#1d9bf0">\u2605</i>Stunt ramp</span>' : ''}</p><ul>${places.map((p, i) => `<li><button class="btn" data-place="${p.slug}" data-k="place:${p.slug}" aria-pressed="false"${i ? '' : ' data-first'}>${esc(p.name)}<small>${away(p)}</small></button></li>`).join('')}</ul></div>`,
    bind: body => {
      cv = body.querySelector('canvas'); g = cv.getContext('2d'); card = body.querySelector('.dxm-card'); list = body.querySelector('.dxm-list'); sel = null; preview = null; first = true;
      const fit = () => { const b = cv.parentElement.getBoundingClientRect(); if (!b.width) return; cw = b.width; ch = b.height; dpr = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr); if (first) { first = false; view.x = W / 2; view.y = H / 2; view.k = least(); } soon(); }; // it always opens on the whole town
      watch = new ResizeObserver(fit); watch.observe(cv.parentElement); make().then(soon); document.fonts?.load(`15px ${FONT}`).then(soon).catch(() => {});
      body.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.place) pick(b.dataset.place, true); const d = b.dataset.map;
        if (d === 'in') zoom(1.5); if (d === 'out') zoom(1 / 1.5); if (d === 'me') mine(); if (d === 'clear') { const was = sel; pick(null); list.querySelector(`[data-place="${was}"]`)?.focus({ preventScroll: true }); } if (d === 'stop') { stop(); pick(sel); } if (d === 'go' && go(sel)) close(); });
      const down = new Map(); let moved = 0, gap = 0; const spot = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
      cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); down.set(e.pointerId, spot(e)); if (down.size === 1) moved = 0; gap = 0; });
      cv.addEventListener('pointermove', e => { const was = down.get(e.pointerId), now = spot(e); if (!was) { cv.style.cursor = hits.some(p => Math.hypot(p.sx - now[0], p.sy - now[1]) < 16) ? 'pointer' : 'grab'; return; } down.set(e.pointerId, now); const dx = now[0] - was[0], dy = now[1] - was[1]; moved += Math.abs(dx) + Math.abs(dy); const share = 1 / down.size; view.x -= dx * share / view.k; view.y -= dy * share / view.k;
        if (down.size === 2) { const [a, b] = [...down.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (gap) zoom(d / gap, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); gap = d; } soon(); });
      const lift = e => { const was = down.get(e.pointerId); down.delete(e.pointerId); gap = 0; if (e.type !== 'pointerup' || !was || moved > 8 || down.size) return; let best = null, low = 26; for (const p of hits) { const d = Math.hypot(p.sx - was[0], p.sy - was[1]); if (d < low) { low = d; best = p; } } if (best) pick(best.slug); };
      cv.addEventListener('pointerup', lift); cv.addEventListener('pointercancel', lift); cv.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(-e.deltaY * .0015), ...spot(e)); }, { passive: false });
    },
    leave: () => { watch?.disconnect(); cancelAnimationFrame(raf); raf = 0; cv = g = card = list = null; } });

  let clock = 0;
  const update = dt => { const goal = play.goal; if (!goal) return; if (play.busy) { play.goal = null; play.pins.delete('map-goal'); return; } // a mission takes over the yellow line
    const s = ctx.car.state; if (Math.hypot(s.x - goal.x, s.z - goal.z) < 24) { ctx.look.hud.message('You made it: ' + goal.name, 3000); stop(); return; }
    if ((clock -= dt) <= 0) { clock = 1.5; play.route = routeTo(goal.x, goal.z); } };
  return { screen, update, go, stop, places, repaint: soon };
};
