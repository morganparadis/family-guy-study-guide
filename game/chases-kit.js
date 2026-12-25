// The moving parts the big chases share: tracks along the streets, things that fall with a warning circle under them, slippery puddles,
// booms, a warning strip, a color wash over the picture, short looks of the camera, and the briefing card.
// Everything is made on the first chase and pooled. With no chase running, update() returns at once.
import { makeModels } from './chases-models.js';

export const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, wrap = a => { a %= TAU; return a > Math.PI ? a - TAU : a < -Math.PI ? a + TAU : a; };
const CSS = `.chase-tint{position:absolute;inset:0;pointer-events:none;z-index:1;opacity:0;transition:opacity .6s;mix-blend-mode:multiply}
.chase-fade{position:absolute;inset:0;pointer-events:none;z-index:4;background:#111;opacity:0;transition:opacity .25s}
.hud .chase-title{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);text-align:center;opacity:0;transition:opacity .25s;color:#fff;font-size:calc(var(--u)*2);line-height:1.1;width:min(90%,40rem)}
.hud .chase-title b{display:block;font-weight:400;font-size:calc(var(--u)*4.4);color:#ffd60a}.hud .chase-title.on{opacity:1}
@media (orientation:portrait) and (max-width:700px),(orientation:landscape) and (max-height:520px){.hud.touch .chase-title{font-size:16px}.hud.touch .chase-title b{font-size:28px}}
.mis-top .chase-brief .ep{font-weight:700}
@media (prefers-reduced-motion:reduce){.chase-tint,.chase-fade,.hud .chase-title{transition:none}}`;

export const makeKit = ctx => {
  const { THREE, scene, solids } = ctx, world = ctx.world, net = world.net, car = ctx.car.state, hud = ctx.look.hud, traffic = ctx.traffic, graph = traffic.graph;
  const heightAt = (x, z) => { const h = world.heightAt(x, z); return h === h ? h : 0; }, calm = () => !!ctx.look.reducedMotion, body = () => ctx.car.physics.s;
  const M = makeModels(THREE), group = new THREE.Group(); group.name = 'chases'; group.visible = false; scene.add(group);
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const burst = (kind, x, y, z, n = 1) => { try { for (let i = 0; i < (calm() ? 1 : n); i++) ctx.props?.burst?.(kind, x, y, z, 0, 0, 1.4); } catch { /* only decoration */ } };
  const tone = (from, to, len, at = 0, type = 'square', vol = .03) => { try { if (!ctx.car?.fx?.soundOn) return; const A = traffic.audio?.(); if (!A) return; const o = A.createOscillator(), g = A.createGain(), t = A.currentTime + at; o.type = type; o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(A.destination); o.start(t); o.stop(t + len + .05); } catch { /* no sound */ } };
  const sound = { boom: () => tone(120, 32, .5, 0, 'sawtooth', .09), bonk: () => { tone(180, 420, .12, 0, 'sine', .1); tone(420, 150, .2, .1, 'sine', .08); }, ding: () => { tone(660, 990, .1); tone(990, 1320, .14, .1); }, warn: () => tone(880, 700, .12, 0, 'square', .025), clang: () => tone(900, 300, .18, 0, 'triangle', .08), zap: () => tone(1500, 90, .3, 0, 'sawtooth', .05), cluck: () => { tone(520, 300, .07); tone(560, 310, .07, .13); tone(500, 900, .22, .27); }, fall: () => tone(700, 120, 1.1, 0, 'sine', .05), splash: () => { for (let i = 0; i < 5; i++) tone(500 - i * 60, 90, .3, i * .05, 'sawtooth', .03); } };

  // ---- a track: the streets from place to place, as a list of points with the distance to each ----
  const spotOf = slug => { const l = net.named[slug], r = l && net.roads.find(r => r.id === l.road); return r ? net.at(r, l.s) : null; };
  const P1 = {}, P2 = {};
  const rail = (stops, { center = false } = {}) => {
    let raw = [], last = null; const P = stops.map(s => typeof s === 'string' ? spotOf(s) : s).filter(Boolean);
    for (let i = 1; i < P.length; i++) { const a = last || P[i - 1], r = graph.route(a.x, a.z, P[i].x, P[i].z, last ? { heading: last.heading } : {}); if (!r || r.length < 2) continue; for (const q of r) raw.push(q); const u = r[r.length - 2], v = r[r.length - 1]; last = { x: v[0], z: v[1], heading: Math.atan2(v[0] - u[0], v[1] - u[1]) }; }
    if (raw.length < 2) throw new Error('no way along the streets');
    let pts = [[...raw[0]]]; for (const q of raw) { let a = pts[pts.length - 1], d = Math.hypot(q[0] - a[0], q[1] - a[1]); while (d >= 3) { a = [a[0] + (q[0] - a[0]) * 3 / d, a[1] + (q[1] - a[1]) * 3 / d]; pts.push(a); d -= 3; } } // evenly spaced
    if (center) { pts = pts.map(([x, z]) => { const h = net.nearest(x, z); if (!h || h.d > 1) return [x, z]; const c = net.at(h.road, h.s); return Math.hypot(c.x - x, c.z - z) < 7 ? [c.x, c.z] : [x, z]; }); }
    for (let k = center ? 6 : 2; k--;) pts = pts.map((q, i) => i && i < pts.length - 1 ? [(pts[i - 1][0] + q[0] * 2 + pts[i + 1][0]) / 4, (pts[i - 1][1] + q[1] * 2 + pts[i + 1][1]) / 4] : q);
    const s = [0]; for (let i = 1; i < pts.length; i++) s.push(s[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const len = s[s.length - 1], n = pts.length;
    const index = v => { let lo = 0, hi = n - 1; while (hi - lo > 1) { const m = lo + hi >> 1; s[m] <= v ? lo = m : hi = m; } return lo; };
    // the spot v meters along, moved `side` meters to the right
    const at = (v, o = P1, side = 0) => { v = clamp(v, 0, len); const i = index(v), a = pts[i], b = pts[i + 1], L = s[i + 1] - s[i] || 1, t = (v - s[i]) / L, ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L; o.x = a[0] + (b[0] - a[0]) * t - uz * side; o.z = a[1] + (b[1] - a[1]) * t + ux * side; o.h = Math.atan2(ux, uz); return o; };
    // how far along a spot is, looking only near where it was last time
    const track = { s: 0, d: 0, side: 0 };
    const follow = (x, z, t = track, back = 60, on = 130) => { let best = 1e9, bs = t.s, side = 0; for (let i = index(Math.max(0, t.s - back)), e = Math.min(n - 1, index(Math.min(len, t.s + on)) + 1); i < e; i++) { const a = pts[i], b = pts[i + 1], ux = b[0] - a[0], uz = b[1] - a[1], q = clamp(((x - a[0]) * ux + (z - a[1]) * uz) / (ux * ux + uz * uz || 1), 0, 1), ex = x - a[0] - ux * q, ez = z - a[1] - uz * q, d = ex * ex + ez * ez; if (d < best) { best = d; bs = s[i] + (s[i + 1] - s[i]) * q; side = ez * ux - ex * uz; } } t.s = bs; t.d = Math.sqrt(best); t.side = Math.sign(side) * t.d; return t; };
    // the part of the track from s on, for the yellow line on the map
    const line = (from, to = len) => { const o = []; for (let i = index(clamp(from, 0, len)); i < n && s[i] <= to; i += 3) o.push(pts[i]); const e = at(to, P2); o.push([e.x, e.z]); return o; };
    return { pts, len, at, follow, line };
  };
  // the nearest spot to s on the track where answer arches fit
  const archSpot = (R, s0) => { for (const off of [0, 14, -14, 28, -28, 42, -42, 58, 76, -58, 96, 120]) { const s = s0 + off; if (s < 40 || s > R.len - 15) continue; const p = R.at(s, P2), h = net.nearest(p.x, p.z); if (!h || h.d > 0 || h.s < 50 || h.s > h.road.len - 24) continue;
      const a = net.at(h.road, h.s), b = net.at(h.road, clamp(h.s - Math.sign(a.tx * Math.sin(p.h) + a.tz * Math.cos(p.h)) * 40, 0, h.road.len)); if (a.tx * b.tx + a.tz * b.tz < .97) continue;
      const o = net.nearest(a.x, a.z, h.road); if (o && o.d < 11) continue; return { x: a.x, z: a.z, s }; }   // trivia.js looks for the exact spot itself, once; that search is too slow to run here
    const p = R.at(s0, P2); return { x: p.x, z: p.z, s: s0 }; };

  // ---- instanced pools ----
  const D = new THREE.Object3D(), inst = (geo, mat, n, order = 0) => { const m = new THREE.InstancedMesh(geo, mat, n); m.frustumCulled = false; m.count = 0; m.visible = false; m.renderOrder = order; group.add(m); return m; };
  const flush = (m, n) => { if (!n && !m.count) return; m.count = n; m.visible = n > 0; if (n) m.instanceMatrix.needsUpdate = true; };
  const glass = (color, opacity) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  let P = null; const DROPS = 14, PUD = 14, BOOM = 6, FEN = 72;
  const pools = () => P ||= { rim: inst(new THREE.CylinderGeometry(1, 1, 1, 30, 1, true).translate(0, .5, 0), glass('#ff2a1a', .5), DROPS, 3), disk: inst(new THREE.CircleGeometry(1, 30).rotateX(-Math.PI / 2), glass('#ff2a1a', .42), DROPS, 2), shell: inst(M.geo('shell'), M.paint, DROPS), sack: inst(M.geo('sack'), M.paint, DROPS), egg: inst(M.geo('egg'), M.paint, DROPS), crate: inst(M.geo('crate'), M.paint, DROPS),
    yolk: inst(new THREE.CircleGeometry(1, 18).rotateX(-Math.PI / 2), glass('#ffc21a', .92), PUD, 2), white: inst(new THREE.CircleGeometry(1, 18).rotateX(-Math.PI / 2), glass('#fffdf2', .85), PUD, 1), boom: inst(new THREE.IcosahedronGeometry(1, 1), glass('#ffb13d', .8), BOOM, 4), post: inst(M.geo('post'), M.paint, FEN) };
  const drops = Array.from({ length: DROPS }, () => ({ on: false, t: 0, wait: 0, x: 0, y: 0, z: 0, r: 0, fx: 0, fy: 0, fz: 0, arc: 0, kind: 'shell', land: null })), puds = Array.from({ length: PUD }, () => ({ t: 0, x: 0, y: 0, z: 0, r: 0 })), booms = Array.from({ length: BOOM }, () => ({ t: 0, x: 0, y: 0, z: 0, r: 0 })); let bi = 0, pi = 0, slip = 0;
  // something lands at x, z after `wait` seconds. A red circle fills up under it first. land(hit) says whether the car was in the circle.
  const drop = (x, z, { r = 4.5, wait = 1.5, from, arc = 9, kind = 'shell', land }) => { const d = drops.find(d => !d.on); if (!d) return false; pools(); d.on = true; d.t = 0; d.wait = wait; d.x = x; d.z = z; d.y = heightAt(x, z); d.r = r; d.kind = kind; d.fx = from ? from.x : x; d.fz = from ? from.z : z; d.fy = from ? from.y : d.y + 26; d.arc = from ? arc : 0; d.land = land; return true; };
  // where the car will be in t seconds, a little to the side so sitting still or driving straight is never the only bad idea
  const ahead = (t, spread = 0) => { P2.x = car.x + Math.sin(car.heading) * (car.forward || 0) * t + (Math.random() - .5) * spread; P2.z = car.z + Math.cos(car.heading) * (car.forward || 0) * t + (Math.random() - .5) * spread; return P2; };
  const boom = (x, y, z, r = 4) => { const b = booms[bi = (bi + 1) % BOOM]; pools(); b.t = .4; b.x = x; b.y = y; b.z = z; b.r = calm() ? r * .5 : r; };
  const puddle = (x, z, r = 2.6) => { const p = puds[pi = (pi + 1) % PUD]; pools(); p.t = 14; p.x = x; p.z = z; p.r = r; p.y = heightAt(x, z) + .06; };
  // push the car away from a spot
  const knock = (x, z, v, up = 2.5) => { const b = body(), dx = car.x - x, dz = car.z - z, d = Math.hypot(dx, dz) || 1; b.vx += dx / d * v; b.vz += dz / d * v; b.vy += up; b.yawRate += (Math.random() < .5 ? -1 : 1) * 1.2; };
  const boost = v => { const b = body(), s = Math.sin(car.heading), c = Math.cos(car.heading); b.vx += s * v; b.vz += c * v; };
  const slow = k => { const b = body(); b.vx *= k; b.vz *= k; };
  // a set piece rolls over whatever stands in its way: cars are shoved, small props break
  const plow = (x, z, r, vx, vz) => { for (const o of traffic.cars) { if (o.on === false || o.hidden) continue; const dx = o.x - x, dz = o.z - z, d = Math.hypot(dx, dz) || .1; if (d < r + 1.6) traffic.shove(o, vx * .7 + dx / d * 5, vz * .7 + dz / d * 5, 2); }
    if (vx * vx + vz * vz > 9) for (const b of solids.near(x, z, r)) if (b.onHit && !b.car && !b.mission && Math.max(b.hx, b.hz) < 1.2 && Math.hypot(b.x - x, b.z - z) < r + .4) { try { b.onHit(Math.hypot(vx, vz) + 6, vx, vz); } catch { /* it stays */ } } };

  // ---- a strip on the road that says "it is about to come this way" ----
  let strip = null; const lane = (x, z, h, long, wide, k) => { if (!strip) { const g = new THREE.PlaneGeometry(1, 1, 1, 12).rotateX(-Math.PI / 2).translate(0, 0, .5); strip = new THREE.Mesh(g, glass('#ff2a1a', .45)); strip.frustumCulled = false; strip.renderOrder = 2; group.add(strip); } if (!(k > 0)) { strip.visible = false; return; }
    strip.visible = true; strip.material.opacity = .2 + .4 * k; const A = strip.geometry.attributes.position, s = Math.sin(h), c = Math.cos(h); for (let i = 0; i <= 12; i++) for (const e of [0, 1]) { const f = i / 12 * long, u = (e ? .5 : -.5) * wide, px = x + s * f + c * u, pz = z + c * f - s * u; A.setXYZ(i * 2 + e, px, heightAt(px, pz) + .09, pz); } A.needsUpdate = true; };
  // a rope between two points
  let cord = null; const rope = (a, b, tight = 0) => { if (!cord) { cord = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, 1, 6).rotateX(Math.PI / 2).translate(0, 0, .5), new THREE.MeshBasicMaterial({ color: '#ffd60a' })); cord.frustumCulled = false; group.add(cord); } cord.visible = !!a; if (!a) return; cord.position.set(a.x, a.y, a.z); cord.lookAt(b.x, b.y, b.z); const w = 1 + tight; cord.scale.set(w, w, Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z)); cord.material.color.setRGB(1, .84 * (1 - tight), .04); };
  // fence posts: call fence.add for each, once a frame
  const fence = { n: 0, add(x, z, h) { const p = pools().post; if (fence.n >= FEN) return; D.position.set(x, heightAt(x, z), z); D.rotation.set(0, h, 0); D.scale.set(1, 1, 1); D.updateMatrix(); p.setMatrixAt(fence.n++, D.matrix); } };

  // ---- the color wash, the fade, the phase title ----
  const host = ctx.el, el = (cls, to) => { const e = document.createElement('div'); e.className = cls; to.append(e); return e; };
  let tintEl = null, fadeEl = null, titleEl = null, titleT = 0;
  const dom = () => { if (tintEl) return; const s = document.createElement('style'); s.textContent = CSS; document.head.append(s); tintEl = el('chase-tint', host); fadeEl = el('chase-fade', host); titleEl = el('chase-title ink', hud.el); titleEl.setAttribute('aria-hidden', 'true'); };
  const tint = (color, k = 1) => { dom(); if (color) tintEl.style.background = color; tintEl.style.opacity = color ? k : 0; };
  const fade = on => { dom(); fadeEl.style.opacity = on ? 1 : 0; };
  const title = (small, big, secs = 2) => { dom(); titleEl.innerHTML = `${esc(small)}<b>${esc(big)}</b>`; titleEl.classList.add('on'); titleT = secs; };

  // ---- looks of the camera. The wheel stays live: the car can be driven the whole time, and none lasts over 1.8 seconds while driving ----
  const L = { t: 0, len: 1, target: null, pos: null, hold: false }, q0 = new THREE.Quaternion(), v0 = new THREE.Vector3(), v1 = new THREE.Vector3();
  // something behind the car is seen from in front of the car, and something overhead from farther back
  const glance = (target, secs = 1.4) => { if (calm()) return; const s = Math.sin(car.heading), c = Math.cos(car.heading); if ((target.x - car.x) * s + (target.z - car.z) * c < 4) return shot({ x: car.x + s * 9 + c * 2.5, y: car.y + 3.4, z: car.z + c * 9 - s * 2.5 }, { x: target.x, y: target.y, z: target.z }, secs); const far = Math.hypot(target.x - car.x, target.z - car.z); if (target.y - car.y > far * .7) return shot({ x: car.x - s * 24 + c * 4, y: car.y + 5, z: car.z - c * 24 - s * 4 }, { x: (target.x + car.x) / 2, y: (target.y + car.y) / 2 + 2, z: (target.z + car.z) / 2 }, secs); L.target = target; L.pos = null; L.hold = false; L.t = L.len = Math.min(1.8, secs); };
  const shot = (pos, target, secs = 1.8, hold = false) => { L.target = target; L.pos = pos; L.hold = hold; L.t = L.len = hold ? 1 : Math.min(1.9, secs); };
  const lookOff = () => { L.t = 0; L.hold = false; L.pos = null; };
  const moveCamera = dt => { if (!L.hold && L.t <= 0) return; if (!L.hold) L.t -= dt; const cam = ctx.car.camera, a = L.target; v1.set(a.x, a.y, a.z); if (L.pos) { cam.position.set(L.pos.x, Math.max(L.pos.y, heightAt(L.pos.x, L.pos.z) + 1), L.pos.z); cam.lookAt(v1); return; }
    const done = 1 - L.t / L.len, w = clamp(Math.min(done / .22, (1 - done) / .28), 0, 1), e = w * w * (3 - 2 * w); q0.copy(cam.quaternion); v0.copy(cam.position); cam.position.y += 1.6 * e; cam.lookAt(v1); cam.quaternion.slerp(q0, 1 - e * .8); };

  // ---- the briefing card. missions.js clears its own card every frame, so this one is separate ----
  let card = null, go = null, off = null, padWas = true;
  const brief = o => { if (!o) { if (card) card.hidden = true; go = null; return; } dom(); const top = ctx.missions.fx.hud.top; if (!card) { card = el('mis-card chase-brief', top); card.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; e.stopPropagation(); if (b.dataset.do === 'go') press(); else off?.(); }); }
    top.classList.toggle('touch', hud.el.classList.contains('touch')); card.hidden = false; go = o.go; off = o.off; padWas = true;
    card.innerHTML = `<small class="ep">${esc(o.tag)}</small><h3>${esc(o.title)}</h3><p>${esc(o.text)}</p>${o.steps ? `<ol>${o.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}${o.best ? `<p><b>${esc(o.best)}</b></p>` : ''}${o.go ? `<div class="mis-btns"><button type="button" data-do="go">Start the chase <span aria-hidden="true">(Enter)</span></button>${o.off ? '<button type="button" class="alt" data-do="off">Not now</button>' : ''}</div>` : ''}`; };
  const press = () => { const f = go; if (!f) return false; go = null; if (card) card.hidden = true; f(); return true; };
  addEventListener('keydown', e => { if (!go || e.repeat || (e.code !== 'Enter' && e.code !== 'NumpadEnter') || hud.paused) return; e.preventDefault(); e.stopImmediatePropagation(); press(); }, true);
  const padStart = () => { if (!go) return; let down = false; const l = navigator.getGamepads ? navigator.getGamepads() : []; for (const p of l) if (p?.connected && p.buttons[0]?.pressed) down = true; if (down && !padWas) press(); padWas = down; };

  // ---- every frame of a chase. held: an answer is being read, so nothing falls on the car ----
  const clear = () => { titleT = 0; titleEl?.classList.remove('on'); for (const d of drops) d.on = false; for (const p of puds) p.t = 0; for (const b of booms) b.t = 0; if (P) for (const k in P) flush(P[k], 0); fence.n = 0; lane(0, 0, 0, 0, 0, 0); rope(null); slip = 0; };
  const update = (dt, held) => {
    if (titleT > 0 && (titleT -= dt) <= 0) titleEl.classList.remove('on');
    if (P) {
      let n = 0, a = 0, b = 0, c = 0, e = 0;
      for (const d of drops) { if (!d.on) continue; if (!held) d.t += dt; const k = Math.min(1, d.t / d.wait);
        if (k >= 1) { d.on = false; const hit = Math.hypot(car.x - d.x, car.z - d.z) < d.r + .5 && Math.abs(car.y - d.y) < 4; boom(d.x, d.y + .6, d.z, d.r * (d.kind === 'shell' ? .9 : .5)); burst(d.kind === 'shell' ? 'litter' : d.kind === 'crate' ? 'wood' : d.kind === 'egg' ? 'fence' : 'box', d.x, d.y + .2, d.z, 2); if (d.kind === 'shell') sound.boom(); if (d.kind === 'egg') puddle(d.x, d.z); if (hit) knock(d.x, d.z, 7); d.land?.(hit, d.x, d.z); continue; }
        D.rotation.set(0, 0, 0); D.position.set(d.x, d.y + .05, d.z); D.scale.set(d.r, 1.1, d.r); D.updateMatrix(); P.rim.setMatrixAt(n, D.matrix); D.position.y += .06; D.scale.set(d.r * k, 1, d.r * k); D.updateMatrix(); P.disk.setMatrixAt(n, D.matrix); n++;
        D.position.set(d.fx + (d.x - d.fx) * k, d.arc ? d.fy + (d.y - d.fy) * k + 4 * d.arc * k * (1 - k) : d.fy + (d.y - d.fy) * k * k, d.fz + (d.z - d.fz) * k); D.rotation.set(d.t * 5, d.t * 3, 0); D.scale.setScalar(d.kind === 'egg' ? 1.3 : 1.2); D.updateMatrix(); if (d.kind === 'shell') P.shell.setMatrixAt(a++, D.matrix); else if (d.kind === 'sack') P.sack.setMatrixAt(b++, D.matrix); else if (d.kind === 'egg') P.egg.setMatrixAt(c++, D.matrix); else if (d.kind === 'crate') P.crate.setMatrixAt(e++, D.matrix); }
      flush(P.rim, n); flush(P.disk, n); flush(P.shell, a); flush(P.sack, b); flush(P.egg, c); flush(P.crate, e);
      n = 0; slip = Math.max(0, slip - dt); D.rotation.set(0, 0, 0);
      for (const p of puds) { if (p.t <= 0) continue; p.t -= dt; const r = p.r * Math.min(1, p.t); D.position.set(p.x, p.y, p.z); D.scale.set(r, 1, r * .86); D.updateMatrix(); P.white.setMatrixAt(n, D.matrix); D.position.y += .03; D.scale.set(r * .45, 1, r * .45); D.updateMatrix(); P.yolk.setMatrixAt(n++, D.matrix); if (!held && slip <= 0 && !car.airborne && Math.hypot(car.x - p.x, car.z - p.z) < r) { slip = 1.1; p.t = Math.min(p.t, .8); body().yawRate += Math.random() < .5 ? -2.6 : 2.6; tone(300, 900, .25, 0, 'sine', .05); } }
      flush(P.white, n); flush(P.yolk, n);
      n = 0; for (const o of booms) { if (o.t <= 0) continue; o.t -= dt; const k = 1 - Math.max(0, o.t) / .4, r = o.r * (.35 + .65 * Math.sqrt(k)) * (k > .7 ? (1 - k) / .3 : 1); D.position.set(o.x, o.y, o.z); D.rotation.set(k, k * 2, 0); D.scale.setScalar(Math.max(.01, r)); D.updateMatrix(); P.boom.setMatrixAt(n++, D.matrix); } flush(P.boom, n);
      flush(P.post, fence.n); fence.n = 0;
    }
    padStart(); moveCamera(dt);
  };
  return { drops, puds, surface: (x, z) => world.surfaceAt(x, z), M, group, heightAt, calm, body, burst, sound, rail, archSpot, spotOf, drop, ahead, boom, puddle, knock, boost, slow, plow, lane, rope, fence, tint, fade, title, glance, shot, lookOff, brief, press, padStart, clear, update, esc, get slipping() { return slip > 0; }, get titled() { return titleT > 0; }, get briefing() { return !!go; } };
};
