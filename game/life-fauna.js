// Gulls, pigeons, squirrels, and raccoons. They always hear the car coming: the faster it is, the sooner they go, and nothing here can be hit.
// Birds are two instanced meshes (bodies and wings), the others one each, and only the ones near the car exist.
const REST = 0, FLY = 1, HOME = 2, GONE = 3, TAU = Math.PI * 2;

export const makeFauna = (ctx, kit, paint, tools) => {
  const { THREE, scene } = ctx, world = ctx.world, net = world.net, calm = () => !!ctx.look?.reducedMotion, rnd = ctx.random(5150), D = new THREE.Object3D();
  const ground = (x, z) => { const h = world.heightAt(x, z); return h === h ? h : 0; };
  // ---- where flocks gather ----
  const flocks = [], flock = (x, z, kind, n, r) => flocks.push({ x, z, kind, n, r, spots: null, on: false, up: 0, birds: [] });
  const lot = net.named, front = (l, u, v) => [l.x + u * l.c + v * l.s2, l.z - u * l.s2 + v * l.c];
  if (lot.harbor) { const l = lot.harbor; for (const [a, b, c, d] of net.decks) { const L = Math.max(b - a, d - c); for (let i = 0; i < Math.max(1, Math.round(L / 34)); i++) { const t = (i + .5) / Math.max(1, Math.round(L / 34)); const [x, z] = b - a > d - c ? front(l, a + (b - a) * t, (c + d) / 2) : front(l, (a + b) / 2, c + (d - c) * t); flock(x, z, 'gull', 9, 4); } } }
  for (const slug of ['cityhall', 'court', 'library', 'park', 'theater', 'coffee', 'mall', 'market', 'church', 'records']) if (lot[slug]) { const l = lot[slug], [x, z] = front(l, -l.w * .22, l.d / 2 + 1.8); flock(x, z, 'pigeon', 10, 3.6); }
  net.roads.forEach((r, i) => { for (let s = 60 + rnd() * 80; s < r.len - 40; s += 230 + rnd() * 160) { const p = net.at(r, s), side = rnd() < .5 ? -1 : 1, off = side * (r.hw + 1.2), x = p.x + p.nx * off, z = p.z + p.nz * off, h = lot.harbor; if (!tools.inside(x, z, 20)) continue; const near = h && Math.hypot(x - h.x, z - h.z) < 420; flock(x, z, near || rnd() < .3 ? 'gull' : 'pigeon', 5 + Math.floor(rnd() * 4), 2.6); } });

  // ---- shapes ----
  const b = kit(); b.orb(.12, .13, .27, '#ffffff', 0, .22, 0, 7); b.orb(.09, .09, .1, '#ffffff', 0, .38, .22, 6); b.cyl(.035, .005, .13, '#f0a020', 0, .37, .35, Math.PI / 2, 0, 0, 5); b.box(.14, .03, .2, '#8d949c', 0, .22, -.32); for (const s of [-1, 1]) { b.box(.02, .14, .02, '#e08a20', s * .05, .06, 0); b.orb(.014, .018, .018, '#111', s * .075, .4, .26, 5); }
  const w = kit(); w.box(.34, .025, .2, '#b9c0c8', .17, 0, 0); w.box(.24, .02, .13, '#6d747c', .44, 0, -.02);
  const MAX = 36, body = new THREE.InstancedMesh(b.done(), paint, MAX), wing = new THREE.InstancedMesh(w.done(), new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), MAX * 2);
  const WHITE = new THREE.Color('#ffffff'), GRAY = new THREE.Color('#8b93a6'); for (let i = 0; i < MAX; i++) { body.setColorAt(i, WHITE); wing.setColorAt(i * 2, WHITE); wing.setColorAt(i * 2 + 1, WHITE); }
  const s1 = kit(); s1.orb(.1, .12, .2, '#9a5a2c', 0, .16, 0, 7); s1.orb(.075, .075, .09, '#a8652f', 0, .3, .17, 6); s1.orb(.07, .2, .09, '#b9773c', 0, .32, -.22, 7); s1.orb(.06, .08, .08, '#f0dcc0', 0, .15, .1, 5); for (const s of [-1, 1]) { s1.cyl(.025, .005, .07, '#8a4e24', s * .045, .39, .15, 0, 0, 0, 5); s1.orb(.014, .016, .014, '#111', s * .06, .32, .22, 5); s1.box(.04, .08, .07, '#8a4e24', s * .07, .04, .06); s1.box(.05, .08, .1, '#8a4e24', s * .08, .04, -.08); }
  const s2 = kit(); s2.orb(.19, .19, .33, '#7d828a', 0, .28, 0, 8); s2.orb(.15, .13, .15, '#9aa0a8', 0, .42, .34, 7); s2.box(.27, .07, .06, '#24262b', 0, .43, .44); s2.orb(.06, .05, .08, '#e8e8e6', 0, .37, .48, 6); s2.orb(.025, .02, .02, '#111', 0, .39, .56, 5);
  for (let i = 0; i < 5; i++) s2.orb(.085, .085, .075, i % 2 ? '#24262b' : '#9aa0a8', 0, .3 + i * .03, -.34 - i * .1, 6); for (const s of [-1, 1]) { s2.orb(.045, .055, .025, '#5b6068', s * .1, .55, .3, 5); s2.orb(.018, .02, .015, '#fff', s * .06, .44, .475, 5); for (const z of [-.16, .18]) s2.box(.08, .16, .09, '#33363c', s * .11, .08, z); }
  const CM = 6, squirrel = new THREE.InstancedMesh(s1.done(), paint, CM), raccoon = new THREE.InstancedMesh(s2.done(), paint, CM), all = [body, wing, squirrel, raccoon];
  for (const m of all) { m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.count = 0; m.visible = false; scene.add(m); }

  // ---- birds ----
  const wake = f => { f.on = true; f.up = 0; if (!f.spots) { f.spots = []; for (let i = 0; i < f.n * 3 && f.spots.length < f.n; i++) { const a = rnd() * TAU, r = Math.sqrt(rnd()) * f.r, x = f.x + Math.cos(a) * r, z = f.z + Math.sin(a) * r; if (world.surfaceAt(x, z) === 'water' || f.spots.some(q => Math.hypot(q[0] - x, q[1] - z) < .55) || tools.blocked(x, z, .3)) continue; f.spots.push([x, z]); } }
    f.birds.length = 0; for (const [x, z] of f.spots) f.birds.push({ mode: REST, hx: x, hz: z, x, y: ground(x, z), z, vx: 0, vy: 0, vz: 0, a: rnd() * TAU, t: rnd() * 6, k: rnd(), wait: 0 }); };
  const scatter = (f, o, s) => { const dx = o.x - s.x, dz = o.z - s.z, a = Math.atan2(dx, dz) + (o.k - .5) * 1.9, v = 5 + o.k * 4 + Math.abs(s.speed || 0) * .25; o.mode = FLY; o.wait = 0; o.vx = Math.sin(a) * v; o.vz = Math.cos(a) * v; o.vy = 6.5 + o.k * 2.5; o.a = a; o.t = o.k * 3; };
  const shown = []; let pickT = 0, nB = 0;
  const pick = s => { for (const f of shown) if ((f.x - s.x) ** 2 + (f.z - s.z) ** 2 > 130 * 130) { f.on = false; f.birds.length = 0; }
    for (let i = shown.length - 1; i >= 0; i--) if (!shown[i].on) shown.splice(i, 1);
    for (const f of flocks) { if (f.on || shown.length >= 3) continue; const d2 = (f.x - s.x) ** 2 + (f.z - s.z) ** 2; if (d2 < 105 * 105 && d2 > 24 * 24) { wake(f); if (f.birds.length) shown.push(f); else f.on = false; } } };
  const birds = (dt, s) => { nB = 0; const v = Math.abs(s.speed || 0), reach = 8 + v * 1.25, still = calm();
    for (const f of shown) { const far = Math.hypot(f.x - s.x, f.z - s.z), alarm = far < reach + f.r; f.up += far > 42 ? dt : -f.up;
      for (const o of f.birds) { o.t += dt; let flap = .15, pitch = 0, span = .3, y = o.y;
        if (o.mode === REST) { if (alarm && (v > .8 || far < 5)) { o.wait += dt; if (o.wait > o.k * .22 || far < 12) scatter(f, o, s); } else { const c = (o.t * .5 + o.k * 7) % 3; if (c < .5) pitch = Math.sin(c * TAU) * .8; else if (c > 2.9 && !still) o.a += (o.k - .5) * dt * 14; } }
        else if (o.mode === FLY) { const top = ground(f.x, f.z) + 11 + o.k * 9; if (o.t < 2.2) { o.vy += (3 - o.vy) * dt * .6; } else { const cx = f.x - o.x, cz = f.z - o.z, d = Math.hypot(cx, cz) || 1, want = 16 + o.k * 14, turn = o.k < .5 ? 1 : -1, pull = (d - want) / want; const tx = (cx * pull - cz * turn) / d, tz = (cz * pull + cx * turn) / d, l = Math.hypot(tx, tz) || 1, u = Math.min(1, dt * 1.6); o.vx += (tx / l * 7 - o.vx) * u; o.vz += (tz / l * 7 - o.vz) * u; }
          if (o.y > top) o.vy += (-o.vy + (top - o.y) * .4) * Math.min(1, dt * 2); o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; const low = ground(o.x, o.z) + 2; if (o.t > 1 && o.y < low) o.y = low; y = o.y; o.a = Math.atan2(o.vx, o.vz); span = 1; flap = Math.sin(o.t * (o.t < 2.5 ? 26 : 13) + o.k * 9) * (o.t < 2.5 ? .9 : .45); pitch = -Math.min(.5, o.vy * .06); if (f.up > 5 + o.k * 5) o.mode = HOME; }
        else if (o.mode === HOME) { if (alarm) scatter(f, o, s); else { const gy = ground(o.hx, o.hz), dx = o.hx - o.x, dy = gy - o.y, dz = o.hz - o.z, d = Math.hypot(dx, dz), go = Math.min(1, dt * Math.max(4, Math.min(8, d)) / (Math.hypot(d, dy) || 1)); o.x += dx * go; o.y += dy * go; o.z += dz * go; y = o.y; if (d > .3) o.a = Math.atan2(dx, dz); span = 1; flap = Math.sin(o.t * 15) * .6; if (d < .08 && Math.abs(dy) < .1) { o.mode = REST; o.x = o.hx; o.z = o.hz; o.y = gy; o.wait = 0; } } }
        if (nB >= MAX) break; const size = f.kind === 'gull' ? 1.25 : .95, c = f.kind === 'gull' ? WHITE : GRAY; D.position.set(o.x, y, o.z); D.rotation.set(pitch, o.a, 0, 'YXZ'); D.scale.setScalar(size); D.updateMatrix(); body.setMatrixAt(nB, D.matrix); body.setColorAt(nB, c);
        const sx = Math.cos(o.a) * .1 * size, sz = -Math.sin(o.a) * .1 * size; for (const e of [1, -1]) { D.position.set(o.x + sx * e, y + .28 * size, o.z + sz * e); D.rotation.set(0, o.a, span < 1 ? -e * 1.35 : e * flap, 'YXZ'); D.scale.set(e * size * (span < 1 ? .55 : 1.25), size, size * 1.2); D.updateMatrix(); const i = nB * 2 + (e < 0 ? 1 : 0); wing.setMatrixAt(i, D.matrix); wing.setColorAt(i, c); } nB++; } }
    show(body, nB); show(wing, nB * 2); };
  const show = (m, n) => { m.count = n; m.visible = n > 0; if (n) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; } };

  // ---- squirrels on lawns, raccoons at the trash ----
  const dens = []; let every = 0;
  for (const l of world.lots) if (l.kind === 'house' && every++ % 4 === 0) { const [x, z] = front(l, (rnd() - .5) * l.w * .7, l.d / 2 - .8 - rnd() * 1.5); dens.push({ x, z, kind: 0, back: 0, ok: null }); }
  every = 0; for (const p of ctx.props?.debug?.props || []) if ((p.kind === 'trashCan' || p.kind === 'wheelBin' || p.type === 'trashCan' || p.type === 'wheelBin') && every++ % 3 === 0) dens.push({ x: p.x + Math.cos(p.rot || 0) * .75, z: p.z - Math.sin(p.rot || 0) * .75, kind: 1, back: 0, ok: null });
  const live = []; let clock = 0;
  const pickDens = s => { for (let i = live.length - 1; i >= 0; i--) { const c = live[i]; if (c.mode === GONE || Math.hypot(c.x - s.x, c.z - s.z) > 95) { c.den.back = clock + (c.mode === GONE ? 45 : 0); c.den.on = false; live.splice(i, 1); } }
    const n = [0, 0]; for (const c of live) n[c.den.kind]++;
    for (const d of dens) { if (d.on || d.ok === false || d.back > clock || n[d.kind] >= CM) continue; const d2 = (d.x - s.x) ** 2 + (d.z - s.z) ** 2; if (d2 > 80 * 80 || d2 < 30 * 30) continue; d.ok ??= world.surfaceAt(d.x, d.z) !== 'water' && world.surfaceAt(d.x, d.z) !== 'road' && !tools.blocked(d.x, d.z, .25); if (!d.ok) continue; d.on = true; n[d.kind]++; live.push({ den: d, mode: REST, x: d.x, z: d.z, a: rnd() * TAU, t: rnd() * 5, k: rnd(), v: 0, gone: 0 }); } };
  // pick the way out once: away from the car, off the street, and around anything solid
  const bolt = (c, s) => { let best = -1e9; const away = Math.atan2(c.x - s.x, c.z - s.z); for (let i = 0; i < 12; i++) { const a = away + i / 12 * TAU, sx = Math.sin(a), sz = Math.cos(a); let score = Math.cos(a - away) * 2 + Math.min(8, net.dist(c.x + sx * 7, c.z + sz * 7)) * .5; for (const r of [2, 4.5, 7]) { if (tools.blocked(c.x + sx * r, c.z + sz * r, .4)) score -= 5; if (net.dist(c.x + sx * r, c.z + sz * r) < 0) score -= 8; } if (score > best) { best = score; c.a = a; } } c.mode = FLY; c.t = 0; c.v = Math.max(7, Math.abs(s.speed || 0) * .55); };
  const critters = (dt, s) => { let a = 0, b = 0; const v = Math.abs(s.speed || 0), reach = 7 + v * 1.1;
    for (const c of live) { if (c.mode === GONE) continue; c.t += dt; let hop = 0, pitch = 0, size = 1; const d = Math.hypot(c.x - s.x, c.z - s.z);
      if (c.mode === REST) { if (d < reach && (v > .8 || d < 4)) bolt(c, s); else { const q = (c.t + c.k * 5) % 4; pitch = q < 1.2 ? .25 + Math.sin(q * 14) * .06 : -.25; if (q > 3.8) c.a += dt * (c.k - .5) * 12; } }
      if (c.mode === FLY) { c.x += Math.sin(c.a) * c.v * dt; c.z += Math.cos(c.a) * c.v * dt; hop = Math.abs(Math.sin(c.t * 13)) * .22; pitch = Math.cos(c.t * 13) * .25; c.gone += c.v * dt; size = Math.min(1, Math.max(0, (13 - c.gone) / 3)); if (size <= 0) { c.mode = GONE; continue; } }
      D.position.set(c.x, ground(c.x, c.z) + hop, c.z); D.rotation.set(-pitch, c.a, 0, 'YXZ'); D.scale.setScalar(size * (c.den.kind ? 1.15 : 1.35)); D.updateMatrix(); c.den.kind ? raccoon.setMatrixAt(b++, D.matrix) : squirrel.setMatrixAt(a++, D.matrix); }
    show(squirrel, a); show(raccoon, b); };
  const update = (dt, s) => { clock += dt; if ((pickT -= dt) <= 0) { pickT = .4; pick(s); pickDens(s); } if (shown.length || body.visible) birds(dt, s); if (live.length || squirrel.visible || raccoon.visible) critters(dt, s); };
  return { update, flocks, dens, shown, live, meshes: all };
};
