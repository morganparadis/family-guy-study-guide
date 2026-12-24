// Houses, shops, and landmarks: one building on every lot, all original designs, merged into a few meshes per material.
// buildings-kit.js writes the geometry, buildings-parts.js holds roofs, windows, porches and so on,
// buildings-houses.js the ten house types, buildings-places.js the shops and landmarks,
// buildings-landmarks.js the landmark for each kind of named place (built only when the map has its lot),
// buildings-signs.js the shop colors, sign lettering, giant roof figures, and name tags for named places.
import { makeKit } from './buildings-kit.js';
import { makeParts } from './buildings-parts.js';
import { makeHouses } from './buildings-houses.js';
import { makePlaces, makeAtlas } from './buildings-places.js';
import { makeSheet, makeFigures, makeTags, AWNINGS, SHOPS } from './buildings-signs.js';
import { makeLandmarks, makeBoards, landmarkSize, landmarkSlugs } from './buildings-landmarks.js';
export { landmarkSize, landmarkSlugs }; // the lot size each named place needs

// wall, trim, shutters, accent
const SCHEMES = [['#f4f1e6', '#ffffff', '#23382b', '#8fa58a'], ['#ecd98f', '#fffaf0', '#3c4a2e', '#c9843a'], ['#7f9cb8', '#fbf8ee', '#1f2c44', '#d9c7a3'], ['#a2392d', '#f6efdc', '#1e1e1e', '#e3cf9d'],
  ['#93aa8c', '#fbf8ee', '#3d2a23', '#d6c58a'], ['#bdbab0', '#ffffff', '#7a2222', '#8d9aa6'], ['#d9c6a0', '#fff8e6', '#5a3a24', '#a3b18a'], ['#5e7f98', '#f2ede0', '#162433', '#c7b27a'],
  ['#d6a93f', '#fff7e0', '#4a2f1b', '#7f9cb8'], ['#56715c', '#efe6cd', '#2a1d16', '#c9a45c'], ['#8c6b50', '#f3e8d0', '#263328', '#b9c2a0'], ['#e6c3b5', '#ffffff', '#6b3a3a', '#9bb0c4'],
  ['#aec1d0', '#ffffff', '#2d3e55', '#e8d9a0'], ['#f0e4c2', '#8a3b2e', '#8a3b2e', '#93aa8c'], ['#6f7d8a', '#f4f1e6', '#1c1c1c', '#c98a5e'], ['#c98a5e', '#fbf3df', '#3a2a20', '#6f8f7a']];
const ROOFS = ['#4b4b50', '#5d4b40', '#6b7078', '#414c46', '#7c4638', '#57585e', '#464c59', '#6a5a4a'];
const DOORS = ['#a3261e', '#1d3557', '#215c3a', '#e0b23a', '#2b2b2b', '#f3efe2'];
const BRICKS = ['#ffffff', '#e8d4c8', '#f3e2cf', '#d9c9c9', '#ffe9d9'];
// The named homes are next-door neighbors, so each gets its own house type and paint that no neighbor shares. Original houses from the set.
const HOME = { griffin: ['gambrel', '#9c3327', '#f6efdc', '#1e1e1e', '#e3cf9d', '#46464b', 'siding'], swanson: ['foursquare', '#55789a', '#ffffff', '#162433', '#c7b27a', '#6a5a4a', 'siding'], brown: ['victorian', '#7fa07a', '#fbf8ee', '#3d2a23', '#d6c58a', '#7c4638', 'siding'],
  quagmire: ['bungalow', '#dba93a', '#fff7e0', '#4a2f1b', '#7f9cb8', '#414c46', 'siding'], herbert: ['saltbox', '#b9b6ac', '#ffffff', '#7a2222', '#8d9aa6', '#57585e', 'shingles'] };
const CHUNKED = new Set(['siding', 'shingles', 'trim', 'brick', 'stucco', 'concrete', 'planks']);

export const buildTown = ctx => {
  const t0 = performance.now(), { THREE, world, look, solids } = ctx, group = new THREE.Group(); group.name = 'town';
  const k = makeKit(THREE, CHUNKED), atlas = makeAtlas(THREE), p = makeParts(k, atlas), { S } = p, houses = makeHouses(k, p), sheet = makeSheet(THREE), figure = makeFigures(k), places = makePlaces(k, p, atlas, sheet, figure);
  const heightAt = world?.heightAt || (() => 0), lots = world?.lots || [], random = ctx.random || (s => () => (s = (s * 16807 + 11) % 2147483647) / 2147483647);
  S.ground = (x, z) => { const q = k.toWorld(x, 0, z); return k.localY(heightAt(q[0], q[2])); };
  S.sol = (x0, x1, z0, z1, h) => { const q = k.toWorld((x0 + x1) / 2, 0, (z0 + z1) / 2), s = k.scale(); solids?.add({ x: q[0], z: q[2], hx: Math.abs(x1 - x0) / 2 * s, hz: Math.abs(z1 - z0) / 2 * s, rot: k.heading(), h: (h + S.fd) * s, kind: 'building' }); };

  // ---- materials: the shared looks, copied so each face can carry its own paint color ----
  const own = (name, opts, patch) => { const m = look.mat(name, opts).clone(); m.vertexColors = true; m.name = 'town-' + name; return Object.assign(m, patch); };
  const white = { color: '#ffffff' }, plain = own('trim', white);
  const mats = { trim: plain, siding: own('siding', white), shingles: own('shingles', white), stucco: own('stucco', white), planks: own('planks', white), wood: own('wood', white), brick: own('brick'), concrete: own('concrete', white), leaves: own('leaves'),
    garage: own('garage', white), path: own('concrete', white, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), glass: look.mat('glass'), windowLit: look.mat('windowLit'), fence: own('fence', white) };
  for (let i = 0; i < 4; i++) mats['window' + i] = look.mat('window', { variant: i });
  AWNINGS.forEach((c, i) => { mats['awning' + i] = look.mat('awning', { color: c }); });
  DOORS.forEach((c, i) => { mats['door' + i] = look.mat('door', { color: c }); });
  mats.decal = plain.clone(); mats.decal.vertexColors = false; mats.decal.map = atlas.tex; mats.decal.name = 'town-decal';
  mats.signs = plain.clone(); mats.signs.vertexColors = false; mats.signs.map = sheet.tex; mats.signs.name = 'town-signs';
  mats.rail = plain.clone(); Object.assign(mats.rail, { map: atlas.railTex, alphaTest: .5, side: THREE.DoubleSide, shadowSide: THREE.DoubleSide, name: 'town-rail' });

  // landmarks and their sign sheet are only set up when the map has a lot for one
  const OLD = { preschool: 1, church: 1 }, wantsLand = l => l.slug && !HOME[l.slug] && l.kind !== 'house' && !OLD[l.slug] && landmarkSlugs.includes(l.slug);
  const boards = lots.some(wantsLand) ? makeBoards(THREE) : null, land = boards && makeLandmarks(k, p, boards, figure);
  if (boards) { mats.boards = plain.clone(); mats.boards.vertexColors = false; mats.boards.map = boards.tex; mats.boards.name = 'town-boards'; }
  const OWNWALK = { park: 1, zoo: 1, funland: 1, cemetery: 1, ballpark: 1, mansion: 1 };

  // ---- which design and which colors: never the same as a near neighbor ----
  const names = Object.keys(houses.T), done = [], used = {};
  const hash = l => (Math.round(l.x * 7.3) * 73856093) ^ (Math.round(l.z * 5.1) * 19349663);
  const fresh = (l, key, options, r, reach = 75) => { let best = options[0], low = 1e9;
    for (const o of options) { let v = r() * .6 + (used[key + o] || 0) * .12; for (const q of done) { const e = Math.hypot(q.x - l.x, q.z - l.z); if (e < reach && q[key] === o) v += 3 * (1 - e / reach) + .5; } if (v < low) { low = v; best = o; } }
    used[key + best] = (used[key + best] || 0) + 1; return best; };
  const palette = (l, r, home) => { if (home) { const [, wall, trim, shut, accent, roof, wallMat] = home; return { si: -1, wallMat, wall, trim, soffit: k.tint(trim, .8), shut, accent, alt: k.tint(accent, 1.05), roof, doorI: Object.keys(HOME).indexOf(l.slug) % DOORS.length, gutter: trim, foundMat: 'concrete', found: '#aeaaa0', brick: BRICKS[0], deck: '#a79d8a', garage: '#ffffff' }; }
    const si = fresh(l, 'scheme', SCHEMES.map((_, i) => i), r), [wall, trim, shut, accent] = SCHEMES[si], q = r(), wallMat = q < .1 ? 'shingles' : q < .19 ? 'brick' : 'siding', brick = BRICKS[r() * BRICKS.length | 0], bf = r() < .25;
    return { si, wallMat, wall: wallMat === 'brick' ? brick : wallMat === 'shingles' ? k.tint(wall, .85) : wall, trim, soffit: k.tint(trim, .8), shut, accent, alt: k.tint(accent, 1.05), roof: fresh(l, 'roof', ROOFS, r, 40), doorI: r() * DOORS.length | 0,
      gutter: r() < .7 ? trim : '#e6e6e0', foundMat: bf ? 'brick' : 'concrete', found: bf ? k.tint(brick, .8) : '#aeaaa0', brick, deck: ['#8e9aa3', '#a79d8a', '#7d8a80', '#b9b2a3'][r() * 4 | 0], garage: r() < .6 ? '#ffffff' : k.tint(trim, 1) }; };
  // the height to build at and how deep the foundation must go, from the land under a footprint given in the current frame
  const seat = (x0, x1, z0, z1, lift) => { let hi = -1e9, lo = 1e9; for (const x of [x0, (x0 + x1) / 2, x1]) for (const z of [z0, (z0 + z1) / 2, z1]) { const q = k.toWorld(x, 0, z), y = heightAt(q[0], q[2]); if (y > hi) hi = y; if (y < lo) lo = y; } return { y: hi + lift, fd: hi - lo + lift + .5 }; };
  const xs = lots.map(l => l.x).sort((a, b) => a - b), zs = lots.map(l => l.z).sort((a, b) => a - b), midX = xs[xs.length >> 1] || 0, midZ = zs[zs.length >> 1] || 0;
  const words = [...Array(SHOPS).keys()], word = (l, r) => { const w = fresh(l, 'word', words, r, 260); done.push({ x: l.x, z: l.z, word: w }); return w; }; // no shop type twice on the same stretch

  const house = (l, r, side, i) => {
    const drive = l.drive || { u: side * (l.w / 2 - 3.4), w: 3.4, len: Math.min(l.d * .58, 15) }, du = Math.abs(drive.u), lo = -l.w / 2 + 1.3, hi = du - drive.w / 2 - .45;
    const home = HOME[l.slug]; if (home && !l.type) l.type = home[0];
    const fits = n => { const t = houses.T[n](random(1), 99); return t.att ? l.w - 4.4 >= (t.gx - t.b[0]) * .86 && l.d - drive.len - 1 >= (t.gz - t.b[2]) * .86 : hi - lo >= (t.b[1] - t.b[0]) * .86; };
    const type = l.type && houses.T[l.type] ? l.type : fresh(l, 'type', names.filter(fits).length ? names.filter(fits) : ['bungalow'], r), P = palette(l, r, HOME[l.slug]), plan = houses.T[type](r, hi - lo), b = plan.b;
    done.push({ x: l.x, z: l.z, type, scheme: P.si, roof: P.roof }); l.design = type;
    let s, OU, OV;
    if (plan.att) { s = Math.min(1, (l.w - 4.4) / (plan.gx - b[0]), (l.d - drive.len - 1) / (plan.gz - b[2])); OU = du - plan.gx * s; OV = l.d / 2 - drive.len - .1 - plan.gz * s; }
    else { s = Math.min(1, (hi - lo) / (b[1] - b[0]), (l.d - 3.4) / (b[3] - b[2])); OU = (lo + hi) / 2 - (b[0] + b[1]) / 2 * s; OV = l.d / 2 - Math.min(2 + r() * 1.6, l.d - 1.2 - (b[3] - b[2]) * s) - b[3] * s; }
    S.P = P; S.r = r; S.win = i % 4; S.num = l.num || 1 + 2 * Math.floor((l.s ?? i * 9) / 9 % 90) + (l.side > 0 ? 1 : 0);
    k.at(0, 0, 0, 0, () => {
      const st = seat(OU + b[0] * s, OU + b[1] * s, OV + b[2] * s, OV + (b[3] - 2) * s, .38);
      k.at(OU, st.y, OV, 0, () => { S.fd = st.fd / s; const end = plan.build();
        if (end) { const fz = (l.d / 2 + .75 - OV) / s, dx = (hi + .5 - OU) / s; // front walk: straight to the sidewalk, or across to the driveway
          if (plan.att || (r() < .45 && dx - end.x < 9)) p.walk([[end.x, end.z + .05], [end.x, end.z + 1.3], [dx, end.z + 1.3]], 1.15); else if (fz - end.z > .4) p.walk([[end.x, end.z + .05], [end.x, fz]], 1.2); } }, false, s);
      if (!plan.att && l.d - drive.len > 7.4 && r() < .72) { const gz = l.d / 2 - drive.len - .15, g = houses.garage(r), sg = seat(du - 2.5, du + 2.5, gz - 6.3, gz, .1); S.fd = sg.fd; k.at(du, sg.y, gz, 0, () => g.build()); }
    }, side < 0);
  };
  const shop = (l, r, side, i) => {
    const drive = l.drive || { u: side * (l.w / 2 - 4.2), w: 5 }, du = Math.abs(drive.u), lo = -l.w / 2 + .8, hi = du - drive.w / 2 - .7, W = Math.min(hi - lo, 22), U = (lo + hi) / 2 * side;
    const P = palette(l, r), style = fresh(l, 'style', [0, 1, 2], r, 90), D = Math.min(11.5, l.d - 6); done.push({ x: l.x, z: l.z, style, scheme: P.si, roof: P.roof }); l.design = 'shop' + style;
    S.P = { ...P, wallMat: 'siding', wall: SCHEMES[P.si][0], foundMat: 'concrete', found: '#aeaaa0' }; S.r = r; S.win = i % 4;
    const st = seat(U - W / 2, U + W / 2, l.d / 2 - 1 - D, l.d / 2 - 1, .14); S.fd = st.fd;
    k.at(U, st.y, l.d / 2 - 1, 0, () => { places.shop(W, D, { style, i: i + (r() * 8 | 0), words: [word(l, r), word(l, r)] }); p.walk([[0, .05], [0, 1.75]], W - .3, 'path', '#d2ccbd'); });
  };
  const landmark = (l, r, side, i) => {
    const P = palette(l, r); S.P = { ...P, wallMat: 'siding' }; S.r = r; S.win = i % 4; l.design = l.slug;
    if (l.slug === 'preschool') { const W = Math.min(16, l.w - 16), U = l.w / 2 - 6.4 - W / 2, fv = l.d / 2 - Math.min(9, l.d - 12.5);
      k.at(0, 0, 0, 0, () => { const st = seat(U - W / 2, U + W / 2, fv - 10, fv, .3); S.fd = st.fd;
        k.at(U, st.y, fv, 0, () => { const end = places.preschool(W); if (end) p.walk([[end.x, end.z + .05], [end.x, l.d / 2 + .75 - fv]], 2.2, 'path', '#e6d9b8'); p.walk([[-W / 2 - 1, -4.9], [-W / 2 - 1.7, -4.9]], 1.4, 'path', '#e6d9b8'); });
        S.fd = .5; places.playYard(-l.w / 2 + 1.2, U - W / 2 - 1.7, Math.max(-l.d / 2 + 1.2, fv - 15), Math.min(l.d / 2 - 1.5, fv + 3), fv - 4.9); }, side < 0);
    } else if (l.slug === 'church') { const uc = -side * Math.min(2, Math.max(0, l.w / 2 - 12)), fv = l.d / 2 - Math.max(6, Math.min(10, l.d - 23)), st = seat(uc - 5, uc + 5, fv - 16, fv + 2, .5); S.fd = st.fd;
      k.at(uc, st.y, fv, 0, () => { const end = places.church(); if (end) p.walk([[end.x, end.z + .05], [end.x, l.d / 2 + .75 - fv]], 2.4, 'path', '#d2ccbd'); });
    } else if (land && wantsLand(l) && land.has(l.slug)) { const L = land.spec(l.slug), s = Math.min(1, l.w / L.w, l.d / L.d), fv = l.d / 2 - L.sb * s, st = seat(-L.W / 2 * s, L.W / 2 * s, fv - L.D * s, fv, .3); S.fd = st.fd / s;
      k.at(0, st.y, fv, 0, () => { land.build(l.slug); if (!OWNWALK[l.slug]) p.walk([[0, .05], [0, L.sb + .75 / s]], 2.6, 'path', '#d2ccbd', .06); }, false, s);
    } else { const W = Math.min(15, l.w - 9), fv = l.d / 2 - 6.5, st = seat(-W / 2, W / 2, fv - 11, fv, .45); S.fd = st.fd; k.at(0, st.y, fv, 0, () => { const end = places.hall(W); if (end) p.walk([[end.x, end.z + .05], [end.x, 7.2]], 2.4, 'path', '#d2ccbd'); }); }
  };

  lots.forEach((l, i) => {
    const r = random(hash(l) + 17), side = l.drive?.side ?? (r() < .5 ? -1 : 1);
    k.setChunk((l.x > midX ? 1 : 0) + (l.z > midZ ? 2 : 0));
    const before = k.tris();
    try { k.at(l.x, 0, l.z, l.rot || 0, () => { if (l.slug && !HOME[l.slug] && l.kind !== 'house') landmark(l, r, side, i); else if (l.kind === 'shop') shop(l, r, side, i); else house(l, r, side, i); }); }
    catch (e) { console.warn('buildings: lot', i, l.slug || l.kind, e); }
    l.tris = k.tris() - before;
  });

  const meshes = k.meshes(mats, group); ctx.scene?.add(group);
  const stats = group.userData.stats = { lots: lots.length, triangles: k.tris(), drawCalls: meshes.length, ms: Math.round(performance.now() - t0) };
  console.info('town built', stats);

  // ---- named places: a floating name tag, a dot on the map, and the name on screen the first time the car comes near on each visit ----
  const spots = typeof SPOTS === 'object' && SPOTS ? SPOTS : {}, tags = makeTags(ctx, group), near = new Map(), pins = ctx.play?.pins;
  const title = t => t.charAt(0).toUpperCase() + t.slice(1);
  lots.forEach(l => { if (!l.slug || near.has(l.slug)) return; const name = l.label || spots[l.slug]?.[2] || title(l.slug), c = Math.cos(l.rot || 0), s = Math.sin(l.rot || 0), v = l.d / 2 - 2.5, x = l.x + s * v, z = l.z + c * v;
    tags.add(l.slug, name, x, heightAt(x, z) + (HOME[l.slug] ? 9 : 7), z); near.set(l.slug, { slug: l.slug, name, x, z, inside: false });
    if (pins && !pins.has('place:' + l.slug)) pins.set('place:' + l.slug, { x: l.x, z: l.z, color: '#fffdf2', shape: 'dot', place: l.slug, label: name }); });
  const busy = () => { const t = ctx.trivia; return !!(t && (t.cardOpen || t.open || t.asking)); };
  let cool = 0; // one name at a time: the nearest place first, the next a moment later if the car is still near it
  const update = (dt, car) => { if (!car || !isFinite(car.x)) return; tags.update(car); cool -= dt; let best = null, low = 30;
    for (const n of near.values()) { const d = Math.hypot(n.x - car.x, n.z - car.z); if (n.inside) { if (d > 48) n.inside = false; } else if (d < low) { low = d; best = n; } }
    if (best && cool <= 0 && !busy()) { best.inside = true; cool = 2.6; ctx.look?.hud?.message?.(best.name, 2200); ctx.play?.emit?.('place', { slug: best.slug, name: best.name, x: best.x, z: best.z }); } };
  stats.drawCalls += tags.tags.length;
  return { group, stats, types: names, places: [...near.values()], update };
};
