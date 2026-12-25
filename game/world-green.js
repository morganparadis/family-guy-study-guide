// Everything that grows, and the edge of the map: trees, bushes, flower beds, the hedge and road-closed
// barriers that keep the car in, the woods behind them, and the far hills.
// Where every tree and hedge stands (and what the car can hit) is settled at the start; the meshes are made a block of land at a time.
import { CURB, WALK, EDGE } from './world-net.js';
import { streetTrees } from './scenery.js';

// makeGreen(ctx, net, CH, OUT) returns { group, build(ci, cj), tris, trees, bushes }. build is a generator that ends by returning { meshes, tris }.
export const makeGreen = (ctx, net, CH = 192, OUT = 176) => {
  const { THREE, look, solids } = ctx, { town: B, dist, outside, heightAt, base, wet, nearWater, land, home } = net, rnd = ctx.random(5150);
  const group = new THREE.Group(); group.name = 'green'; let tris = 0;
  const own = name => { const m = look.mat(name).clone(); m.vertexColors = true; return m; }; // our own copy with shading painted into the corners

  // ---- small geometry kit: lists of parts become one geometry with position, normal, uv, color ----
  const kit = () => ({ pos: [], nor: [], uv: [], col: [] });
  const ICO = new THREE.IcosahedronGeometry(1, 1).attributes.position.array;
  // a lumpy leaf ball: darker underneath, lighter on top
  const blob = (k, cx, cy, cz, rx, ry, rz, seed, tone = 1) => { for (let i = 0; i < ICO.length; i += 3) { const x = ICO[i], y = ICO[i + 1], z = ICO[i + 2];
    const r = 1 + .17 * Math.sin(x * 3.1 + seed) * Math.sin(y * 2.7 + seed * 1.7) + .1 * Math.sin(z * 5.3 + seed * .6) + .06 * Math.sin(x * 7 + z * 6 + seed);
    const px = cx + x * r * rx, py = cy + y * r * ry, pz = cz + z * r * rz, l = Math.hypot(x / rx, y / ry, z / rz), s = (.58 + .42 * Math.min(1, Math.max(0, y * .7 + .55))) * tone;
    k.pos.push(px, py, pz); k.nor.push(x / rx / l, y / ry / l, z / rz / l); k.uv.push(px / 5 + pz / 8, py / 5 + pz / 8); k.col.push(s, s, s * .96); } };
  const from = (k, g, tone = 1, lo = 0, hi = 1) => { g = g.index ? g.toNonIndexed() : g; const p = g.attributes.position.array, n = g.attributes.normal.array, u = g.attributes.uv.array; g.computeBoundingBox(); const y0 = g.boundingBox.min.y, y1 = g.boundingBox.max.y;
    for (let i = 0; i < p.length; i += 3) { k.pos.push(p[i], p[i + 1], p[i + 2]); k.nor.push(n[i], n[i + 1], n[i + 2]); const s = tone * (lo + (hi - lo) * (p[i + 1] - y0) / (y1 - y0 || 1)); k.col.push(s, s, s); } for (let i = 0; i < u.length; i++) k.uv.push(u[i]); };
  const geo = k => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(k.pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(k.nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(k.uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(k.col, 3)); return g; };

  // ---- tree shapes (all our own): [canopy geometry, trunk height, trunk radius] ----
  const shape = (trunkH, trunkR, build) => { const k = kit(); build(k); return { g: geo(k), trunkH, trunkR, list: [] }; };
  const cone = (k, r, h, y, tone) => from(k, new THREE.ConeGeometry(r, h, 9, 1, true).translate(0, y + h / 2, 0), tone, .55, 1.05);
  const SHAPES = [
    shape(3.4, .3, k => { blob(k, 0, 5.3, 0, 2.7, 2.1, 2.7, 1); blob(k, 1.7, 4.3, .6, 1.8, 1.5, 1.8, 2, .93); blob(k, -1.4, 4.4, -.9, 1.9, 1.6, 1.9, 3, .96); }),   // broad oak
    shape(2.8, .24, k => { blob(k, 0, 5.6, 0, 1.55, 3.3, 1.55, 4); blob(k, .5, 3.7, .3, 1.25, 1.3, 1.25, 5, .92); }),                                         // tall column
    shape(1.5, .22, k => { cone(k, 2.3, 3, 1.2, .8); cone(k, 1.8, 2.8, 3, .9); cone(k, 1.2, 2.6, 4.7, 1); }),                                                // tiered fir
    shape(3, .32, k => { blob(k, 0, 4.7, 0, 3, 2.4, 3, 6); blob(k, .5, 6.3, -.3, 1.8, 1.4, 1.8, 7, 1.05); }),                                                // round shade tree
    shape(3.6, .17, k => { blob(k, .2, 4.4, 0, 1.5, 1.2, 1.5, 8); blob(k, -.7, 5.5, .5, 1.3, 1.1, 1.3, 9, 1.04); blob(k, .6, 6.3, -.3, 1.1, 1.2, 1.1, 10, 1.08); }), // slim three-puff tree
    shape(3, .3, k => { blob(k, 0, 5, 0, 2.9, 2.9, 2.9, 11, .9); }),                                                                                         // one-ball tree for the woods outside
  ];
  const BUSH = shape(0, 0, k => { blob(k, 0, .62, 0, 1.05, .78, 1.05, 12); });
  const TRUNK = (() => { const k = kit(); from(k, new THREE.CylinderGeometry(.72, 1, 1, 6, 1, true).translate(0, .5, 0), 1, .7, 1); return geo(k); })();

  // ---- where things go ----
  const inLot = (x, z, grow) => { const list = net.lotsAt(x, z); if (list) for (const l of list) { const px = x - l.x, pz = z - l.z; if (Math.abs(px * l.c - pz * l.s2) < l.w / 2 + grow && Math.abs(px * l.s2 + pz * l.c) < l.d / 2 + grow) return true; } return false; };
  const homely = (x, z) => x > home.x0 - EDGE && x < home.x1 + EDGE && z > home.z0 - EDGE && z < home.z1 + EDGE; // the first neighborhood keeps its thick planting; the open land beyond is sparser
  const grove = (x, z) => .5 + .5 * Math.sin(x * .031 + Math.sin(z * .027) * 2) * Math.sin(z * .036 + Math.sin(x * .022) * 2);
  const blocks = new Map(), block = (x, z) => { const k = Math.floor(x / CH) * 4096 + Math.floor(z / CH); let p = blocks.get(k); if (!p) blocks.set(k, p = { trees: [], bushes: [], hedge: [], beds: [] }); return p; };
  let trees = 0, bushes = 0;
  // ---- knocking them over: at a crawl a tree stops the car, any faster and it goes down ----
  const FELL = 4, REGROW = 150000, falling = [];
  const stand = o => { o.sol ||= { x: o.x, z: o.z, hx: .34 * o.s, hz: .34 * o.s, rot: 0, h: 3, onHit: (speed, vx, vz) => fell(o, speed, vx, vz) }; solids.add(o.sol); };
  const one = o => { const leaf = kit(), wood = kit(), g = new THREE.Group(); bake(leaf, SHAPES[o.kind].g, 0, 0, 0, o.rot, o.s, o.sy, o.s, ...tone(o)); bake(wood, TRUNK, 0, 0, 0, 0, o.r, o.h, o.r, 1, 1, 1); // a tree of its own
    for (const [k, mat] of [[leaf, leaves], [wood, bark]]) { const m = new THREE.Mesh(geo(k), mat); m.castShadow = true; g.add(m); } g.position.set(o.x, heightAt(o.x, o.z) - .12, o.z); return g; };
  const fell = (o, speed, vx, vz) => {
    if (o.down) return true; if (!(speed > FELL) || !(o.own || o.at)) return false;
    const l = Math.hypot(vx, vz) || 1; o.down = performance.now(); solids.remove(o.sol);
    if (o.at) for (const [mesh, a, b] of o.at) { const at = mesh?.geometry.attributes.position; if (!at) continue; for (let i = a; i < b; i += 3) { at.array[i] = at.array[a]; at.array[i + 1] = at.array[a + 1]; at.array[i + 2] = at.array[a + 2]; } at.addUpdateRange(a, b - a); at.needsUpdate = true; } // fold it away inside its block
    const g = o.own || one(o); if (!o.own) group.add(g); falling.push({ o, g, t: 0, ang: .05, vel: .7 + speed * .06, axis: new THREE.Vector3(vz / l, 0, -vx / l), dx: vx / l, dz: vz / l, hit: 0 });
    const p = ctx.props; p?.burst?.('box', o.x, g.position.y + 1.4, o.z, vx * .5, vz * .5, 1.6); ctx.play?.emit?.('smash', { x: o.x, z: o.z, kind: 'tree', coins: 0 }); return true; };
  const update = dt => { for (let i = falling.length - 1; i >= 0; i--) { const f = falling[i]; f.t += dt;
      if (f.hit < 2) { f.vel += 3.2 * Math.sin(f.ang) * dt; f.ang += f.vel * dt; if (f.ang > 1.42) { f.ang = 1.42; if (!f.hit) for (const q of [2.5, 4.5]) ctx.props?.burst?.('box', f.o.x + f.dx * q * f.o.s, f.g.position.y + .3, f.o.z + f.dz * q * f.o.s, 0, 0, .6); f.hit++; f.vel = f.hit < 2 ? -f.vel * .16 : 0; f.t = 0; } f.g.quaternion.setFromAxisAngle(f.axis, f.ang); }
      else if (f.t > 5) { f.g.position.y -= dt * 1.6; if (f.t > 7.5) { group.remove(f.g); for (const m of f.g.children) m.geometry.dispose(); falling.splice(i, 1); } } } };
  // a tree that belongs to a building's grounds (a park, a schoolyard): planted once, however often the building is made again
  const grown = new Set(), grow = (x, z, s) => { const id = Math.round(x * 4) + ',' + Math.round(z * 4); if (grown.has(id)) return; grown.add(id); const kind = [0, 3, 1][grown.size % 3], t = SHAPES[kind], size = Math.min(1.3, .82 * s);
    const o = { x, z, kind, s: size, sy: size, rot: x + z, tone: .9 + (Math.abs(x * 7) % 1) * .2, warm: Math.abs(z * 3) % 1, r: t.trunkR * size, h: t.trunkH * size + .6 * size }; o.own = one(o); group.add(o.own); stand(o); };
  // near water a tree or bush is only penciled in (shore: true); whether it stands on dry land is settled when its block is made
  const plant = (x, z, kind, size, solid, shore) => { const t = SHAPES[kind], sy = size * (.9 + rnd() * .25); trees++;
    const o = { x, z, kind, s: size, sy, rot: rnd() * 6.283, tone: .82 + rnd() * .3, warm: rnd(), r: t.trunkR * size, h: t.trunkH * sy + .6 * size, shore, solid: solid && shore }; block(x, z).trees.push(o);
    if (solid && !shore) stand(o); };
  const bush = (x, z, s, shore) => { bushes++; block(x, z).bushes.push({ x, z, s, w: rnd(), tone: .8 + rnd() * .3, shore }); };
  for (let x = B.x0 - EDGE - 64; x < B.x1 + EDGE + 64; x += 13) for (let z = B.z0 - EDGE - 64; z < B.z1 + EDGE + 64; z += 13) {
    const px = x + rnd() * 11, pz = z + rnd() * 11, o = outside(px, pz), pick = rnd(), size = .85 + rnd() * .5, r2 = rnd(), r3 = rnd();
    if (dist(px, pz) < WALK + 2.2) continue; const shore = nearWater(px, pz);
    if (o > EDGE + 3) { if (pick < (o < EDGE + 18 ? .7 : .22)) plant(px, pz, r2 < .55 ? 5 : r2 < .8 ? 2 : 3, size * 1.15, false, shore); continue; } // the woods outside
    if (o > EDGE - 3 || inLot(px, pz, 2.5)) continue;
    const thick = homely(px, pz), g = grove(px, pz);
    if (pick < (thick ? .07 + .5 * g : .025 + .26 * g * g)) plant(px, pz, Math.floor(r2 * 5), size, true, shore);
    else if (pick > (thick ? .93 : .97) && !inLot(px, pz, .5)) bush(px, pz, .6 + r3 * .6, shore);
    if (r3 < (thick ? .08 : .03)) { const bx = px + 2.5 + r2 * 2, bz = pz - 2 + r3 * 9; if (dist(bx, bz) > WALK + 1 && !inLot(bx, bz, 1) && outside(bx, bz) < EDGE - 3) bush(bx, bz, .55 + r2 * .55, shore); }
  }
  // Open land beside the streets between one lot and the next gets thickets: a few bushes of different sizes. They are not solid, so nothing about the driving changes.
  { const r = ctx.random(5150); for (let x = B.x0; x < B.x1; x += 19) for (let z = B.z0; z < B.z1; z += 19) { const px = x + r() * 17, pz = z + r() * 17, go = r(), n = 3 + (r() * 3 | 0), d = dist(px, pz);
    if (go > .62 || homely(px, pz) || d < WALK + 4 || d > WALK + 42 || inLot(px, pz, 3) || outside(px, pz) > EDGE - 8 || nearWater(px, pz)) continue;
    for (let i = 0; i < n; i++) { const a = r() * 6.283, o = i ? 1.3 + r() * 1.6 : 0, bx = px + Math.cos(a) * o, bz = pz + Math.sin(a) * o; if (!inLot(bx, bz, 1.5) && dist(bx, bz) > WALK + 1.5) { bushes++; block(bx, bz).bushes.push({ x: bx, z: bz, s: i ? .6 + r() * .6 : 1.2 + r() * .7, w: r(), tone: .78 + r() * .3 }); } } } }
  // the trees along the streets (scenery.js says where and which). They become solid when standRow is called, after the ramps have found their places.
  const row = []; for (const q of streetTrees(ctx, net)) { plant(q.x, q.z, q.kind, q.size, false, false); const o = block(q.x, q.z).trees.at(-1); o.tint = q.tint; o.sol = { x: o.x, z: o.z, hx: .3 * o.s, hz: .3 * o.s, rot: 0, h: 3, onHit: (speed, vx, vz) => fell(o, speed, vx, vz) }; row.push(o); }
  const standRow = () => { for (const o of row) solids.add(o.sol); row.length = 0; };
  // Trees are baked into one leaf mesh and one trunk mesh per block of land, so blocks out of view cost nothing.
  const leaves = own('leaves'), bark = own('bark'), tint = new THREE.Color(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), P = new THREE.Vector3(), S = new THREE.Vector3();
  const bake = (k, g, x, y, z, rot, sx, sy, sz, r, gr, b) => { const p = g.attributes.position.array, n = g.attributes.normal.array, u = g.attributes.uv.array, c = g.attributes.color.array, co = Math.cos(rot), si = Math.sin(rot);
    for (let i = 0, j = 0; i < p.length; i += 3, j += 2) { const px = p[i] * sx, pz = p[i + 2] * sz, nx = n[i] / sx, ny = n[i + 1] / sy, nz = n[i + 2] / sz, l = 1 / Math.hypot(nx, ny, nz);
      k.pos.push(x + px * co + pz * si, y + p[i + 1] * sy, z - px * si + pz * co); k.nor.push((nx * co + nz * si) * l, ny * l, (-nx * si + nz * co) * l); k.uv.push(u[j], u[j + 1]); k.col.push(c[i] * r, c[i + 1] * gr, c[i + 2] * b); } };
  const tone = o => { const t = o.tint; return [o.tone * (.92 + .22 * o.warm) * (t ? t[0] : 1), o.tone * (1.02 - .06 * o.warm) * (t ? t[1] : 1), o.tone * (.86 - .3 * o.warm) * (t ? t[2] : 1)]; };

  // ---- flower beds in the front yards: laid out with their block; the earth goes in with the trunks, the blooms get a plain mesh of their own ----
  const COLORS = [[1, .25, .25], [1, .82, .15], [1, 1, 1], [1, .5, .75], [.62, .4, .95], [1, .55, .15]], bloom = new THREE.MeshLambertMaterial({ vertexColors: true }), OCT = new THREE.OctahedronGeometry(1, 0).attributes.position.array;
  for (const l of net.lots) if (l.kind === 'house') block(l.x, l.z).beds.push(l);
  const bed = (wood, flowers, l) => { const r = ctx.random(9001 + l.id * 31); if (r() < (l.fill ? .55 : .3)) return;
    const c = l.c, s = l.s2, u = -l.drive.side * (l.w / 2 - 4.6 - r() * 2), v = l.d / 2 - 1.9, x = l.x + u * c + v * s, z = l.z - u * s + v * c, a = 1.5 + r() * .8, b = .62, hue = COLORS[Math.floor(r() * 6)], hue2 = COLORS[Math.floor(r() * 6)];
    const rim = []; for (let i = 0; i < 10; i++) { const t = i / 10 * 6.2832, du = Math.cos(t) * a, dv = Math.sin(t) * b, wx = x + du * c + dv * s, wz = z - du * s + dv * c; rim.push([wx, heightAt(wx, wz) + .035, wz]); }
    const top = [x, heightAt(x, z) + .11, z];
    for (let i = 0; i < 10; i++) { const p = rim[i], q = rim[(i + 9) % 10]; for (const w of [top, p, q]) { wood.pos.push(w[0], w[1], w[2]); wood.nor.push(0, 1, 0); wood.uv.push(w[0] / 2, w[2] / 2); const k = w === top ? .62 : .5; wood.col.push(k, k * .8, k * .62); } }
    for (let i = 0; i < 11; i++) { const t = r() * 6.2832, rad = Math.sqrt(r()) * .85, du = Math.cos(t) * a * rad, dv = Math.sin(t) * b * rad, wx = x + du * c + dv * s, wz = z - du * s + dv * c, leaf = i % 4 === 3;
      const y = heightAt(wx, wz) + (leaf ? .16 : .3 + r() * .14), sz = leaf ? .17 : .1 + r() * .04, col = leaf ? [.25, .62, .2] : r() < .7 ? hue : hue2, sy = sz * (leaf ? 1.4 : .8), co = Math.cos(wx * 7), si = Math.sin(wx * 7);
      for (let q = 0; q < OCT.length; q += 3) { const ox = OCT[q], oy = OCT[q + 1], oz = OCT[q + 2], k = .78 + .22 * oy; flowers.pos.push(wx + (ox * co + oz * si) * sz, y + oy * sy, wz + (-ox * si + oz * co) * sz); flowers.nor.push(ox * co + oz * si, oy, -ox * si + oz * co); flowers.uv.push(0, 0); flowers.col.push(col[0] * k, col[1] * k, col[2] * k); } } };

  // ---- the edge: a hedge all the way round, with striped barriers wherever a street crosses it and a gap where it meets the water ----
  const STEP = 3.2, line = [], ROAD = 1, GAP = 2;
  { const x0 = B.x0 - EDGE, x1 = B.x1 + EDGE, z0 = B.z0 - EDGE, z1 = B.z1 + EDGE;
    const side = (ax, az, bx, bz) => { const L = Math.hypot(bx - ax, bz - az), n = Math.round(L / STEP); for (let i = 0; i < n; i++) line.push([ax + (bx - ax) * i / n, az + (bz - az) * i / n, ax + (bx - ax) * (i + 1) / n, az + (bz - az) * (i + 1) / n, 0]); };
    side(x0, z0, x1, z0); side(x1, z0, x1, z1); side(x1, z1, x0, z1); side(x0, z1, x0, z0);
    line.forEach((q, i) => { const [ax, az, bx, bz] = q, cx = (ax + bx) / 2, cz = (az + bz) / 2, L = Math.hypot(bx - ax, bz - az), rot = Math.atan2(-(bz - az) / L, (bx - ax) / L);
      q[4] = Math.min(dist(ax, az), dist(bx, bz), dist(cx, cz)) < WALK + .4 ? ROAD : wet(cx, cz) > .85 ? GAP : 0; q[5] = i;
      if (q[4] === ROAD) solids.add({ x: cx, z: cz, hx: L / 2, hz: .3, rot, h: 1.5 }); else if (!q[4]) solids.add({ x: cx, z: cz, hx: L / 2 + .05, hz: .8, rot, h: 1.9 });
      if (q[4] !== GAP) block(cx, cz).hedge.push(q); }); }
  const lump = (x, z) => .14 * Math.sin(x * .9 + z * 1.3) + .1 * Math.sin(x * 2.3 - z * 1.7);
  const profile = [[-.8, 0, .62], [-.85, 1.15, .8], [-.5, 1.85, 1], [.5, 1.85, 1.04], [.85, 1.15, .86], [.8, 0, .66]]; // across the hedge: offset, height, shade
  const ring = (x, z, nx, nz) => { const y = heightAt(x, z) - .05, tall = 1 + .12 * Math.sin(x * .21 + z * .17); return profile.map(([o, h, s]) => { const k = lump(x + o * 3, z + h * 2); return [x + nx * (o + k * (h > 0 ? 1 : 0)), y + h * tall + (h > 1.5 ? k : 0), z + nz * (o + k * (h > 0 ? 1 : 0)), s]; }); };
  const face = (k, a, b, c, d, nx, ny, nz) => { for (const w of [a, b, c, a, c, d]) { k.pos.push(w[0], w[1], w[2]); k.nor.push(nx, ny, nz); k.uv.push((w[0] + w[2]) / 3, w[1] / 3); k.col.push(w[3], w[3], w[3] * .95); } };
  const fence = (hedge, rail, [ax, az, bx, bz, what, i]) => {
    const L = Math.hypot(bx - ax, bz - az), tx = (bx - ax) / L, tz = (bz - az) / L, nx = -tz, nz = tx, cx = (ax + bx) / 2, cz = (az + bz) / 2, rot = Math.atan2(-tz, tx);
    if (what === ROAD) { // a road-closed barrier: two posts, three striped boards
      const y = heightAt(cx, cz), bar = (du, y0, w, h, t, u0, u1, v0, v1) => { const g = new THREE.BoxGeometry(w, h, t), uv = g.attributes.uv; for (let q = 0; q < uv.count; q++) uv.setXY(q, u0 + uv.getX(q) * (u1 - u0), v0 + uv.getY(q) * (v1 - v0)); g.rotateY(rot).translate(cx + tx * du, y + y0 + h / 2, cz + tz * du); from(rail, g, 1, 1, 1); };
      for (const k of [0, 1, 2]) bar(0, .42 + k * .4, L - .25, .26, .05, 0, (L - .25) / 1.2, .5, 1);
      bar(-L / 2 + .45, 0, .1, 1.55, .1, .1, .2, .1, .2); bar(L / 2 - .45, 0, .1, 1.55, .1, .1, .2, .1, .2); bar(-L / 2 + .45, 0, .12, .1, 1.1, .1, .2, .1, .2); bar(L / 2 - .45, 0, .12, .1, 1.1, .1, .2, .1, .2);
      return; }
    const A = ring(ax, az, nx, nz), Z = ring(bx, bz, nx, nz);
    for (let q = 0; q < 5; q++) { const o = (profile[q][0] + profile[q + 1][0]) / 2, up = q === 2 ? 1 : q === 1 || q === 3 ? .6 : .1, s = Math.sign(o) * Math.sqrt(1 - up * up); face(hedge, A[q], Z[q], Z[q + 1], A[q + 1], nx * s, up, nz * s); }
    if (line[(i + line.length - 1) % line.length][4]) { face(hedge, A[0], A[1], A[4], A[5], -tx, 0, -tz); face(hedge, A[1], A[2], A[3], A[4], -tx, 0, -tz); }
    if (line[(i + 1) % line.length][4]) { face(hedge, Z[5], Z[4], Z[1], Z[0], tx, 0, tz); face(hedge, Z[4], Z[3], Z[2], Z[1], tx, 0, tz); }
  };
  const railMat = (() => { const cv = document.createElement('canvas'); cv.width = 128; cv.height = 64; const g = cv.getContext('2d'); g.fillStyle = '#f4f1e8'; g.fillRect(0, 0, 128, 64); g.fillStyle = '#ee6a12';
    for (let i = -1; i < 5; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32 + 16, 0); g.lineTo(i * 32 + 48, 32); g.lineTo(i * 32 + 32, 32); g.fill(); }
    const tex = new THREE.CanvasTexture(cv); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; return new THREE.MeshLambertMaterial({ map: tex }); })();

  // ---- one block's trees, bushes, and stretch of hedge ----
  const build = function* (ci, cj) {
    const p = blocks.get(ci * 4096 + cj), meshes = []; let n = 0; if (!p) return { meshes, tris: 0 };
    const leaf = kit(), wood = kit(), hedge = kit(), rail = kit(), flowers = kit(), made = []; let shade = false, count = 0;
    for (const o of p.trees) { if (o.shore) { if (wet(o.x, o.z) > 0) continue; if (o.solid) { o.solid = false; stand(o); } }
      o.at = null; if (o.down) { if (performance.now() - o.down < REGROW) continue; o.down = 0; stand(o); }
      const y = heightAt(o.x, o.z) - .12, l0 = leaf.pos.length, w0 = wood.pos.length; bake(leaf, SHAPES[o.kind].g, o.x, y, o.z, o.rot, o.s, o.sy, o.s, ...tone(o)); bake(wood, TRUNK, o.x, y, o.z, 0, o.r, o.h, o.r, 1, 1, 1); if (o.sol) made.push([o, l0, leaf.pos.length, w0, wood.pos.length]); if (o.kind < 5) shade = true; if (++count % 12 === 0) yield; }
    for (const o of p.bushes) { if (o.shore && wet(o.x, o.z) > 0) continue; bake(leaf, BUSH.g, o.x, heightAt(o.x, o.z) - .06, o.z, o.x, o.s, o.s * (.8 + o.w * .4), o.s, ...tone({ tone: o.tone, warm: o.w })); shade = true; }
    for (const q of p.hedge) { fence(hedge, rail, q); if (++count % 12 === 0) yield; }
    for (const l of p.beds) { bed(wood, flowers, l); if (++count % 6 === 0) yield; }
    for (const [k, mat, shadow, name] of [[leaf, leaves, shade, 'leaves'], [wood, bark, false, 'trunks'], [hedge, leaves, true, 'hedge'], [rail, railMat, true, 'barriers'], [flowers, bloom, false, 'flowers']]) { if (!k.pos.length) continue;
      const m = new THREE.Mesh(geo(k), mat); m.name = name; m.castShadow = shadow; m.receiveShadow = name === 'hedge'; m.matrixAutoUpdate = false; m.geometry.computeBoundingSphere(); meshes.push(m); n += k.pos.length / 9; }
    { const L = meshes.find(m => m.name === 'leaves'), T = meshes.find(m => m.name === 'trunks'); for (const [o, a, b, c, d] of made) o.at = [[L, a, b], [T, c, d]]; }
    return { meshes, tris: n };
  };

  // ---- far away: a painted line of tree tops, then rolling hills ----
  { const cv = document.createElement('canvas'); cv.width = 512; cv.height = 128; const g = cv.getContext('2d'), r = ctx.random(88);
    for (let pass = 0; pass < 2; pass++) for (let i = 0; i < 26; i++) { const x = r() * 512, rad = 22 + r() * 26, y = 128 - rad * (.5 + r() * .9) - pass * 8; g.fillStyle = pass ? `hsl(${108 + r() * 22},${40 + r() * 14}%,${24 + r() * 10}%)` : `hsl(${112 + r() * 18},38%,${17 + r() * 6}%)`;
      for (const dx of [-512, 0, 512]) { g.beginPath(); g.ellipse(x + dx, y, rad, rad * (.8 + r() * .3), 0, 0, 7); g.fill(); g.fillRect(x + dx - rad, y, rad * 2, 128); } }
    const tex = new THREE.CanvasTexture(cv); tex.wrapS = THREE.RepeatWrapping; tex.colorSpace = THREE.SRGBColorSpace;
    const k = kit(), wall = (grow, h, tone) => { const x0 = B.x0 - grow, x1 = B.x1 + grow, z0 = B.z0 - grow, z1 = B.z1 + grow, per = [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]; let run = 0;
      for (const [ax, az, bx, bz] of per) { const L = Math.hypot(bx - ax, bz - az), n = Math.round(L / 12); for (let i = 0; i < n; i++) { if (wet(ax + (bx - ax) * (i + .5) / n, az + (bz - az) * (i + .5) / n) > .5) continue; const p = [i / n, (i + 1) / n].map(t => { const x = ax + (bx - ax) * t, z = az + (bz - az) * t; return [x, base(x, z) - 1, z, (run + L * t) / 46]; });
        for (const [w, top] of [[p[0], 0], [p[1], 0], [p[1], 1], [p[0], 0], [p[1], 1], [p[0], 1]]) { k.pos.push(w[0], w[1] + top * h, w[2]); k.nor.push(0, 1, 0); k.uv.push(w[3], top * .98 + .01); k.col.push(tone, tone, tone); } } run += L; } };
    wall(EDGE + 66, 15, 1); wall(EDGE + 104, 24, .8);
    const m = new THREE.Mesh(geo(k), new THREE.MeshLambertMaterial({ map: tex, alphaTest: .5, vertexColors: true })); m.name = m.material.name = 'treeline'; group.add(m); tris += k.pos.length / 9;
    // hills: three rings climbing away from the last ground square
    const hk = kit(), N = Math.max(120, Math.round((B.x1 - B.x0 + B.z1 - B.z0) / 22)), R = [[OUT - 14, 0, 0], [OUT + 80, 26, .5], [OUT + 230, 62, 1], [OUT + 420, 20, 1]], cx = (B.x0 + B.x1) / 2, cz = (B.z0 + B.z1) / 2, hx = (B.x1 - B.x0) / 2, hz = (B.z1 - B.z0) / 2;
    const at = (i, j) => { const t = i / N * 6.2832, c = Math.cos(t), s = Math.sin(t), [grow, h, vary] = R[j], e = 4, rad = Math.pow(Math.pow(Math.abs(c) / (hx + grow), e) + Math.pow(Math.abs(s) / (hz + grow), e), -1 / e); // a rounded box
      const x = cx + c * rad, z = cz + s * rad, n = .55 + .45 * Math.sin(t * 5 + 1) * Math.sin(t * 3 + j) + .25 * Math.sin(t * 11 + j * 2); return [x, j ? h * (1 - vary + vary * Math.max(.25, n)) + (j === 1 ? base(x, z) * .3 : 0) : land(x, z) - .6, z, j]; };
    for (let i = 0; i < N; i++) for (let j = 0; j < 3; j++) { const a = at(i, j), b = at(i + 1, j), c = at(i + 1, j + 1), d = at(i, j + 1); if (wet((a[0] + c[0]) / 2, (a[2] + c[2]) / 2) > .5) continue; // no hills in the open sea
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2]; let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) * (ny < 0 ? -1 : 1) || 1; nx /= l; ny /= l; nz /= l;
      for (const w of ny * l > 0 ? [a, b, c, a, c, d] : [a, c, b, a, d, c]) { hk.pos.push(w[0], w[1], w[2]); hk.nor.push(nx * .5, ny * .5 + .5, nz * .5); hk.uv.push(w[0] / 16, w[2] / 16); const s = [.95, .8, .68, .6][w[3]]; hk.col.push(s * .9, s, s * 1.02); } }
    const hills = new THREE.Mesh(geo(hk), own('grass')); hills.name = 'hills'; group.add(hills); tris += hk.pos.length / 9; }

  return { group, build, update, grow, standRow, tris, trees, bushes };
};
