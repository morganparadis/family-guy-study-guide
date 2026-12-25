// Houses, shops, and landmarks: one building on every lot, all original designs, merged into a few meshes per material and block of land.
// The first neighborhood is built at the start; the rest of the town is built a lot at a time ahead of the car and let go far behind it.
// buildings-kit.js writes the geometry, buildings-parts.js holds roofs, windows, porches and so on,
// buildings-houses.js the ten house types, buildings-places.js the shops and landmarks,
// buildings-landmarks.js the landmark for each kind of named place (built only when the map has its lot),
// buildings-signs.js the shop colors, sign lettering, giant roof figures, and name tags for named places.
import { makeKit } from './buildings-kit.js';
import { makeParts } from './buildings-parts.js';
import { makeHouses } from './buildings-houses.js';
import { makePlaces, makeAtlas } from './buildings-places.js';
import { makeSheet, makeFigures, makeTags, AWNINGS, YARD, yardCell } from './buildings-signs.js';
import { NAMES } from './buildings-names.js';
import { december, xmasMaterial } from './sky-xmas.js';
import { makeLandmarks, makeBoards, landmarkSize, landmarkSlugs } from './buildings-landmarks.js';
export { landmarkSize, landmarkSlugs }; // the lot size each named place needs

// wall, trim, shutters, accent
const SCHEMES = [['#f4f1e6', '#ffffff', '#23382b', '#8fa58a'], ['#ecd98f', '#fffaf0', '#3c4a2e', '#c9843a'], ['#7f9cb8', '#fbf8ee', '#1f2c44', '#d9c7a3'], ['#a2392d', '#f6efdc', '#1e1e1e', '#e3cf9d'],
  ['#93aa8c', '#fbf8ee', '#3d2a23', '#d6c58a'], ['#bdbab0', '#ffffff', '#7a2222', '#8d9aa6'], ['#d9c6a0', '#fff8e6', '#5a3a24', '#a3b18a'], ['#5e7f98', '#f2ede0', '#162433', '#c7b27a'],
  ['#d6a93f', '#fff7e0', '#4a2f1b', '#7f9cb8'], ['#56715c', '#efe6cd', '#2a1d16', '#c9a45c'], ['#8c6b50', '#f3e8d0', '#263328', '#b9c2a0'], ['#e6c3b5', '#ffffff', '#6b3a3a', '#9bb0c4'],
  ['#aec1d0', '#ffffff', '#2d3e55', '#e8d9a0'], ['#f0e4c2', '#8a3b2e', '#8a3b2e', '#93aa8c'], ['#6f7d8a', '#f4f1e6', '#1c1c1c', '#c98a5e'], ['#c98a5e', '#fbf3df', '#3a2a20', '#6f8f7a']];
const ROOFS = ['#4b4b50', '#5d4b40', '#6b7078', '#414c46', '#7c4638', '#57585e', '#464c59', '#6a5a4a'];
const DOORS = ['#a3261e', '#1d3557', '#215c3a', '#e0b23a', '#2b2b2b', '#f3efe2', '#7a4a2c', '#8f938f', '#e8b51e'], ANY = 6; // the last ones are only for the named homes
const BRICKS = ['#ffffff', '#e8d4c8', '#f3e2cf', '#d9c9c9', '#ffe9d9'];
// The named homes on Spooner Street, in the colors viewers know: walls, window frames, shutters, accent, roof, wall boards, garage door.
const GREEN = '#2a5a55', HOME = { griffin: ['griffin', '#f4e08a', '#c98526', '#c98f2c', '#f4e08a', GREEN, 'siding', '#cfcdc4'], swanson: ['swanson', '#a3978c', '#7a6350', '#6b5646', '#a3978c', GREEN, 'siding', '#b98a62'],
  brown: ['brown', '#e3b4d4', '#f3e9ee', '#7a6358', '#e3b4d4', GREEN, 'siding', '#8c7263'], quagmire: ['quagmire', '#a9c3d2', '#eef3f5', '#5d7687', '#a9c3d2', GREEN, 'siding', '#a98263'], herbert: ['herbert', '#bdb3d3', '#f0ecf4', '#6f6384', '#bdb3d3', GREEN, 'siding'] };
const CH = 256;      // buildings are grouped by squares of land this wide; a square is built, shown, and let go as one
const SHOW = 540;    // every lot this near the car has at least the far form of its building: walls and roof only (in the fog beyond, nothing shows)
const NEAR = 160;    // inside this the full building is made; it is shown until the car is FAR away again
const FAR = 205, LOSE = 380; // past LOSE the full form is thrown away and the far form stands in
const AHEAD = 3;     // lots are built for where the car will be in this many seconds
const KEEP = 860;    // squares farther than this are thrown away altogether
const MUST = 130;    // a square this near the car is built at once, so what the car can reach is always solid
const SLICE = 2;     // milliseconds a frame spent building

export const buildTown = ctx => {
  const t0 = performance.now(), { THREE, world, look, solids } = ctx, group = new THREE.Group(); group.name = 'town';
  const k = makeKit(THREE, new Set(['trim'])), atlas = makeAtlas(THREE), p = makeParts(k, atlas), { S } = p, houses = makeHouses(k, p), sheet = makeSheet(THREE), figure = makeFigures(k), places = makePlaces(k, p, atlas, sheet, figure);
  const heightAt = world?.heightAt || (() => 0), lots = world?.lots || [], random = ctx.random || (s => () => (s = (s * 16807 + 11) % 2147483647) / 2147483647);
  S.ground = (x, z) => { const q = k.toWorld(x, 0, z); return k.localY(heightAt(q[0], q[2])); };
  let walls = null; // where the solid boxes of the square being built are kept (null once the square has them)
  S.grow = world?.parts?.green?.grow; // yard trees come from the same place as all the others, so they can be knocked down
  S.sol = (x0, x1, z0, z1, h) => { const q = k.toWorld((x0 + x1) / 2, 0, (z0 + z1) / 2), s = k.scale(), b = { x: q[0], z: q[2], hx: Math.abs(x1 - x0) / 2 * s, hz: Math.abs(z1 - z0) / 2 * s, rot: k.heading(), h: (h + S.fd) * s, kind: 'building' }; if (walls) { solids?.add(b); walls.push(b); } };

  // ---- materials: the shared looks, copied so each face can carry its own paint color ----
  const own = (name, opts, patch) => { const m = look.mat(name, opts).clone(); m.vertexColors = true; m.name = 'town-' + name; return Object.assign(m, patch); };
  const white = { color: '#ffffff' }, plain = own('trim', white);
  const mats = { trim: plain, siding: own('siding', white), shingles: own('shingles', white), stucco: own('stucco', white), planks: own('planks', white), wood: own('wood', white), brick: own('brick'), concrete: own('concrete', white), leaves: own('leaves'),
    garage: own('garage', white), path: own('concrete', white, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), glass: look.mat('glass'), windowLit: look.mat('windowLit'), fence: own('fence', white) };
  for (let i = 0; i < 4; i++) mats['window' + i] = look.mat('window', { variant: i });
  // the far form of a building is one plain mesh: each material is stood in for by its own average color
  mats.far = plain; const tints = new Map(), SKIP = /^(path|glass|xmas|decal|signs|awning\d|rail|boards)$/;
  const farTint = m => { let t = tints.get(m); if (t !== undefined) return t; t = null;
    if (!SKIP.test(m)) { const mat = mats[m] || plain, c = mat.color || { r: 1, g: 1, b: 1 }; t = [c.r, c.g, c.b]; const img = mat.map?.image;
      if (img && img.width) try { const cv = document.createElement('canvas'); cv.width = cv.height = 8; const g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0, 8, 8); const d = g.getImageData(0, 0, 8, 8).data, lin = v => Math.pow(v / 255, 2.2); let r = 0, gr = 0, b = 0; for (let i = 0; i < d.length; i += 4) { r += lin(d[i]); gr += lin(d[i + 1]); b += lin(d[i + 2]); } t = [t[0] * r / 64, t[1] * gr / 64, t[2] * b / 64]; } catch (e) { /* keep the plain color */ } }
    tints.set(m, t); return t; };
  AWNINGS.forEach((c, i) => { mats['awning' + i] = look.mat('awning', { color: c }); });
  DOORS.forEach((c, i) => { mats['door' + i] = look.mat('door', { color: c }); });
  mats.decal = plain.clone(); mats.decal.vertexColors = false; mats.decal.map = atlas.tex; mats.decal.name = 'town-decal';
  mats.signs = plain.clone(); mats.signs.vertexColors = false; mats.signs.map = sheet.tex; mats.signs.name = 'town-signs';
  for (const m of [mats.decal, mats.signs]) { m.polygonOffset = true; m.polygonOffsetFactor = -1; m.polygonOffsetUnits = -6; } // pictures laid on a wall always win against the wall
  if (december) mats.xmas = xmasMaterial(THREE, look.air.U);
  mats.rail = plain.clone(); Object.assign(mats.rail, { map: atlas.railTex, alphaTest: .5, side: THREE.DoubleSide, shadowSide: THREE.DoubleSide, name: 'town-rail' });

  // landmarks and their sign sheet are only set up when the map has a lot for one
  const OLD = { preschool: 1, church: 1 }, wantsLand = l => l.slug && !HOME[l.slug] && l.kind !== 'house' && !OLD[l.slug] && landmarkSlugs.includes(l.slug);
  const boards = lots.some(wantsLand) ? makeBoards(THREE) : null, land = boards && makeLandmarks(k, p, boards, figure);
  if (boards) { mats.boards = plain.clone(); mats.boards.vertexColors = false; mats.boards.map = boards.tex; mats.boards.name = 'town-boards'; mats.boards.polygonOffset = true; mats.boards.polygonOffsetFactor = -1; mats.boards.polygonOffsetUnits = -6; }
  const OWNWALK = { park: 1, zoo: 1, funland: 1, cemetery: 1, ballpark: 1, mansion: 1, harbor: 1 };

  // ---- which design and which colors: never the same as a near neighbor ----
  const names = Object.keys(houses.T).filter(n => !HOME[n]), done = [], used = {};
  const hash = l => (Math.round(l.x * 7.3) * 73856093) ^ (Math.round(l.z * 5.1) * 19349663);
  // The first neighborhood picks by what its neighbors already have, in the order it is built, and remembers each pick so a rebuild comes out the same.
  // Everywhere else a lot picks from its own place on the map, stepping on by one if the lot before it on the street picked the same.
  let again = false, turn = 0;
  const own1 = (l, key, n) => { let h = hash(l) ^ (key.charCodeAt(0) * 2654435761 + key.length * 40503); h ^= h >>> 15; h = Math.imul(h, 2246822519); h ^= h >>> 13; return (h >>> 0) % n; };
  const fresh = (l, key, options, r, reach = 75) => {
    if (l.town || l.fill) { const n = options.length, a = own1(l, key + turn++, n), q = lots[l.id - 1]; return options[q && q.fill && q.road === l.road && own1(q, key + (turn - 1), n) === a ? (a + 1) % n : a]; }
    if (again) { for (let i = 0; i < options.length; i++) r(); return l.picks[turn++]; }
    let best = options[0], low = 1e9;
    for (const o of options) { let v = r() * .6 + (used[key + o] || 0) * .12; for (const q of done) { const e = Math.hypot(q.x - l.x, q.z - l.z); if (e < reach && q[key] === o) v += 3 * (1 - e / reach) + .5; } if (v < low) { low = v; best = o; } }
    used[key + best] = (used[key + best] || 0) + 1; (l.picks ||= []).push(best); return best; };
  const note = q => { if (!again && !(q.fill)) done.push(q); };
  const palette = (l, r, home) => { if (home) { const [, wall, frame, shut, accent, roof, wallMat, garage] = home, trim = k.tint(roof, .8); return { si: -1, wallMat, wall, trim, soffit: k.tint(trim, .8), shut, accent, alt: k.tint(accent, 1.05), roof, frame, doorI: 0, gutter: trim, foundMat: 'concrete', found: '#aeaaa0', brick: BRICKS[0], deck: '#a79d8a', garage: garage || '#ffffff' }; }
    const si = fresh(l, 'scheme', SCHEMES.map((_, i) => i), r), [wall, trim, shut, accent] = SCHEMES[si], q = r(), wallMat = q < .1 ? 'shingles' : q < .19 ? 'brick' : 'siding', brick = BRICKS[r() * BRICKS.length | 0], bf = r() < .25;
    return { si, wallMat, wall: wallMat === 'brick' ? brick : wallMat === 'shingles' ? k.tint(wall, .85) : wall, trim, soffit: k.tint(trim, .8), shut, accent, alt: k.tint(accent, 1.05), roof: fresh(l, 'roof', ROOFS, r, 40), doorI: r() * ANY | 0,
      gutter: r() < .7 ? trim : '#e6e6e0', foundMat: bf ? 'brick' : 'concrete', found: bf ? k.tint(brick, .8) : '#aeaaa0', brick, deck: ['#8e9aa3', '#a79d8a', '#7d8a80', '#b9b2a3'][r() * 4 | 0], garage: r() < .6 ? '#ffffff' : k.tint(trim, 1) }; };
  // the height to build at and how deep the foundation must go, from the land under a footprint given in the current frame
  const seat = (x0, x1, z0, z1, lift) => { let hi = -1e9, lo = 1e9; for (const x of [x0, (x0 + x1) / 2, x1]) for (const z of [z0, (z0 + z1) / 2, z1]) { const q = k.toWorld(x, 0, z), y = heightAt(q[0], q[2]); if (y > hi) hi = y; if (y < lo) lo = y; } return { y: hi + lift, fd: hi - lo + lift + .5 }; };

  const house = (l, r, side, i) => {
    const drive = l.drive || { u: side * (l.w / 2 - 3.4), w: 3.4, len: Math.min(l.d * .58, 15) }, du = Math.abs(drive.u), lo = -l.w / 2 + 1.3, hi = du - drive.w / 2 - .45;
    const home = HOME[l.slug]; if (home && !l.type) l.type = home[0];
    const fits = n => { const t = houses.T[n](random(1), 99); return t.att ? l.w - 4.4 >= (t.gx - t.b[0]) * .86 && l.d - drive.len - 1 >= (t.gz - t.b[2]) * .86 : hi - lo >= (t.b[1] - t.b[0]) * .86; };
    const type = l.type && houses.T[l.type] ? l.type : fresh(l, 'type', names.filter(fits).length ? names.filter(fits) : ['bungalow'], r), P = palette(l, r, HOME[l.slug]), plan = houses.T[type](r, hi - lo), b = plan.b;
    note({ x: l.x, z: l.z, type, scheme: P.si, roof: P.roof, fill: l.fill || l.town }); l.design = type;
    let s, OU, OV;
    if (plan.att) { s = Math.min(1, (l.w - 4.4) / (plan.gx - b[0]), (l.d - drive.len - 1) / (plan.gz - b[2])); OU = du - plan.gx * s; OV = l.d / 2 - drive.len - .1 - plan.gz * s; }
    else { s = Math.min(1, (hi - lo) / (b[1] - b[0]), (l.d - 3.4) / (b[3] - b[2])); OU = (lo + hi) / 2 - (b[0] + b[1]) / 2 * s; OV = l.d / 2 - Math.min(2 + r() * 1.6, l.d - 1.2 - (b[3] - b[2]) * s) - b[3] * s; }
    S.P = P; S.r = r; S.win = i % 4; S.num = l.num || 1 + 2 * Math.floor((l.s ?? i * 9) / 9 % 90) + (l.side > 0 ? 1 : 0);
    k.at(0, 0, 0, 0, () => {
      const st = seat(OU + b[0] * s, OU + b[1] * s, OV + b[2] * s, OV + (b[3] - 2) * s, .38);
      k.at(OU, st.y, OV, 0, () => { S.fd = st.fd / s; const end = plan.build();
        if (end) { const fz = (l.d / 2 + .75 - OV) / s, dx = (hi + .5 - OU) / s; // front walk: straight to the sidewalk, or across to the driveway
          if (home ? l.slug === 'swanson' : plan.att || (r() < .45 && dx - end.x < 9)) p.walk([[end.x, end.z + .05], [end.x, end.z + 1.3], [dx, end.z + 1.3]], 1.15); else if (fz - end.z > .4) p.walk([[end.x, end.z + .05], [end.x, fz]], 1.2); } }, false, s);
      if (!plan.att && l.d - drive.len > 7.4 && r() < .72) { const gz = l.d / 2 - drive.len - .15, g = houses.garage(r), sg = seat(du - 2.5, du + 2.5, gz - 6.3, gz, .1); S.fd = sg.fd; k.at(du, sg.y, gz, 0, () => g.build()); }
    }, side < 0);
    if (YARD[l.slug]) { const u = -side * (l.w / 2 - 3.2), v = l.d / 2 - 1.5, st = seat(u - 1.6, u + 1.6, v - .1, v + .1, 0), cell = sheet.cell(yardCell(l.slug)); // whose house it is, readable from both directions
      k.at(u, st.y, v, 0, () => { for (const x of [-1.55, 1.55]) k.box('trim', x - .08, -.4, -.08, x + .08, 1.75, .08, '#4a3626'); k.box('trim', -1.5, .7, -.05, 1.5, 1.5, .05, '#16161d'); for (const a of [0, Math.PI]) k.at(0, 0, 0, a, () => k.panel('signs', -1.46, .74, 1.46, 1.46, .055, null, cell)); }); }
  };
  const shop = (l, r, side, i) => {
    const drive = l.drive || { u: side * (l.w / 2 - 4.2), w: 5 }, du = Math.abs(drive.u), lo = -l.w / 2 + .8, hi = du - drive.w / 2 - .7, W = Math.min(hi - lo, 22), U = (lo + hi) / 2 * side;
    const P = palette(l, r), style = fresh(l, 'style', [0, 1, 2], r, 90), D = Math.min(11.5, l.d - 6); note({ x: l.x, z: l.z, style, scheme: P.si, roof: P.roof, fill: l.fill || l.town }); l.design = 'shop' + style;
    S.P = { ...P, wallMat: 'siding', wall: SCHEMES[P.si][0], foundMat: 'concrete', found: '#aeaaa0' }; S.r = r; S.win = i % 4;
    const st = seat(U - W / 2, U + W / 2, l.d / 2 - 1 - D, l.d / 2 - 1, .14); S.fd = st.fd;
    k.at(U, st.y, l.d / 2 - 1, 0, () => { places.shop(W, D, { style, i: i + (r() * 8 | 0), words: [l.word ?? 0], flats: l.flats }); p.walk([[0, .05], [0, 1.75]], W - .3, 'path', '#d2ccbd'); });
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

  // ---- squares: the lots are grouped by the square of land their middle is in. Each square can have two forms, far (0) and full (1). ----
  const blocks = new Map(), bkey = (i, j) => i * 4096 + j, stats = group.userData.stats = { lots: lots.length, triangles: 0, drawCalls: 0, built: [0, 0], ms: 0 };
  const form = () => ({ next: 0, group: null, tris: 0, done: false });
  lots.forEach((l, i) => { const bi = Math.floor(l.x / CH), bj = Math.floor(l.z / CH), key = bkey(bi, bj); let b = blocks.get(key); if (!b) blocks.set(key, b = { i: bi, j: bj, key, lots: [], walls: [], solid: false, lv: [form(), form()] }); b.lots.push(i); l.block = b; });
  const groupOf = name => { const full = name.endsWith('n') ? 1 : 0, L = blocks.get(+name.slice(0, -1)).lv[full]; if (!L.group) { L.group = new THREE.Group(); L.group.matrixAutoUpdate = false; group.add(L.group); } return L.group; };
  let lift = null; // moves a named place's tag above its roof and sign once the place is built
  const one = (i, full) => { // the building on lot i, in its far or full form
    const l = lots[i], r = random(hash(l) + 17), side = l.drive?.side ?? (r() < .5 ? -1 : 1), b = l.block, L = b.lv[full], before = k.tris();
    k.setChunk(b.key + (full ? 'n' : 'f'), full ? (l.x - b.i * CH > CH / 2 ? 1 : 0) + (l.z - b.j * CH > CH / 2 ? 2 : 0) : 0); // the full form's biggest mesh is cut in four, so less of it is drawn when only part is in view
    k.setFar(!full, farTint); k.peak(true); walls = b.solid ? null : b.walls; again = !!l.built; turn = 0; S.xmas = december && full ? [1, 2, 3, 4, 1, 2, 0][own1(l, 'xmas', 7)] : 0;
    try { k.at(l.x, 0, l.z, l.rot || 0, () => { if (l.slug && !HOME[l.slug] && l.kind !== 'house') landmark(l, r, side, i); else if (l.kind === 'shop') shop(l, r, side, i); else house(l, r, side, i); }); }
    catch (e) { console.warn('buildings: lot', i, l.slug || l.kind, e); }
    const n = k.tris() - before; if (full) { l.tris = n; l.top = k.peak(); if (l.slug) lift?.(l); } l.built = true; L.tris += n; stats.triangles += n; stats.built[full]++; walls = null;
  };
  const away = (b, x, z) => Math.hypot(Math.max(b.i * CH - x, x - (b.i + 1) * CH, 0), Math.max(b.j * CH - z, z - (b.j + 1) * CH, 0));
  const flush = () => { stats.drawCalls += k.meshes(mats, groupOf).length; for (const b of blocks.values()) for (const L of b.lv) if (!L.done && L.next >= b.lots.length) { L.done = true; b.solid = true; } }; // what has been built so far becomes meshes
  const lose = (b, full) => { const L = b.lv[full]; if (L.group) { for (const m of L.group.children) m.geometry.dispose(); stats.drawCalls -= L.group.children.length; group.remove(L.group); } stats.triangles -= L.tris; stats.built[full] -= L.next; b.lv[full] = form(); };
  const drop = b => { lose(b, 0); lose(b, 1); for (const w of b.walls) solids?.remove(w); b.walls.length = 0; b.solid = false; };
  // which form shows: the full one from NEAR until the car is FAR away, the far one otherwise, and whatever there is while the other is still being made
  const see = (b, d) => { const far = b.lv[0], full = b.lv[1], on = !!full.group && (full.done ? d < FAR || !far.done : !far.group); if (full.group) full.group.visible = on; if (far.group) far.group.visible = !on; };
  // the first neighborhood, in the order of its lots as it has always been built: full near the start, far beyond
  const start = world?.spawn || { x: 0, z: 0 };
  lots.forEach((l, i) => { if (!l.town && !l.fill) one(i, away(l.block, start.x, start.z) < NEAR ? 1 : 0); });
  for (const b of blocks.values()) { let n = 0; while (n < b.lots.length && lots[b.lots[n]].built) n++; b.lv[away(b, start.x, start.z) < NEAR ? 1 : 0].next = n; } // its lots come first in every square
  flush(); for (const b of blocks.values()) see(b, away(b, start.x, start.z)); ctx.scene?.add(group);
  stats.ms = Math.round(performance.now() - t0);
  console.info('town built', JSON.stringify(stats));
  // the rest: the unfinished square nearest to where the car is heading, a lot at a time
  let cur = null, curFull = 0, px = start.x, pz = start.z, vx = 0, vz = 0, idleX = 1e9, idleZ = 1e9, tick = 0;
  const pick = (x, z, lx, lz) => { let low = 1e9; cur = null;
    for (const b of blocks.values()) { if (b.lv[0].done && b.lv[1].done) continue; const d = Math.min(away(b, x, z), away(b, lx, lz) + 40);
      if (d < NEAR ? !b.lv[1].done : d < SHOW && !b.lv[0].done) { if (d < low) { low = d; cur = b; curFull = d < NEAR ? 1 : 0; } } }
    return cur; };
  const step = () => { const L = cur.lv[curFull]; if (L.next < cur.lots.length) one(cur.lots[L.next++], curFull); if (L.next >= cur.lots.length) { flush(); see(cur, away(cur, px, pz)); cur = null; } };
  const work = (x, z, lx, lz, time) => { const t = performance.now(); do { if (!cur && !pick(x, z, lx, lz)) return false; step(); } while (performance.now() - t < time); return true; };
  const fill = () => { if (work(px, pz, px + vx * AHEAD, pz + vz * AHEAD, 10)) setTimeout(fill, 0); }; setTimeout(fill, 0); // what the first view shows of the rest, built while the game is still getting ready
  const stream = (dt, x, z) => {
    if (dt > 0) { const jx = (x - px) / dt, jz = (z - pz) / dt; if (Math.hypot(jx, jz) < 90) { vx += (jx - vx) * .15; vz += (jz - vz) * .15; } else vx = vz = 0; }
    px = x; pz = z;
    if (++tick >= 4) { tick = 0;
      for (const b of blocks.values()) { const d = away(b, x, z);
        if (!b.solid && d < MUST && b.lots.length) { while (cur) step(); if (!b.lv[1].done) { cur = b; curFull = 1; while (cur) step(); } idleX = 1e9; } // the car is almost on it: build it now
        if (b === cur) continue;
        if (d > KEEP) { if (b.lv[0].next || b.lv[1].next) drop(b); continue; }
        if (d > LOSE && b.lv[1].next && b.lv[0].done) lose(b, 1);
        see(b, d); } }
    if (cur || Math.abs(x - idleX) + Math.abs(z - idleZ) > 6) { if (!work(x, z, x + vx * AHEAD, z + vz * AHEAD, SLICE)) { idleX = x; idleZ = z; } }
  };

  // ---- named places: a floating name tag, a dot on the map, and a 'place' event the first time the car comes near on each visit ----
  const spots = typeof SPOTS === 'object' && SPOTS ? SPOTS : {}, tags = makeTags(ctx, group), near = new Map(), pins = ctx.play?.pins;
  const tagY = l => { const y = heightAt(l.x, l.z); return Math.max(y + 7, Math.min(y + 17, (l.top ?? y + 9) + .7)); };
  lift = l => tags.lift(l.slug, tagY(l));
  const title = t => t.charAt(0).toUpperCase() + t.slice(1);
  lots.forEach(l => { if (!l.slug || near.has(l.slug)) return; const name = NAMES[l.slug] || l.label || spots[l.slug]?.[2] || title(l.slug), c = Math.cos(l.rot || 0), s = Math.sin(l.rot || 0), v = l.d / 2 - 2.5, x = l.x + s * v, z = l.z + c * v;
    tags.add(l.slug, name, x, tagY(l), z); near.set(l.slug, { slug: l.slug, name, x, z, inside: false });
    if (pins && !pins.has('place:' + l.slug)) pins.set('place:' + l.slug, { x: l.x, z: l.z, color: '#fffdf2', shape: 'dot', place: l.slug, label: name }); });
  const busy = () => { const t = ctx.trivia; return !!(t && (t.cardOpen || t.open || t.asking)); };
  let from = null; // where the car waits at the start: no names on the screen until it has driven off
  let cool = 0; // one place at a time: the nearest place first, the next a moment later if the car is still near it
  const update = (dt, car) => { if (!car || !isFinite(car.x)) return; stream(dt, car.x, car.z);
    if (from !== true) { if (!from) { from = { x: car.x, z: car.z }; for (const n of near.values()) if (Math.hypot(n.x - car.x, n.z - car.z) < 48) n.inside = true; } if (Math.hypot(car.x - from.x, car.z - from.z) < 14) { tags.hide(); return; } from = true; }
    tags.update(car); cool -= dt; let best = null, low = 30;
    for (const n of near.values()) { const d = Math.hypot(n.x - car.x, n.z - car.z); if (n.inside) { if (d > 48) n.inside = false; } else if (d < low) { low = d; best = n; } }
    if (best && cool <= 0 && !busy()) { best.inside = true; cool = 2.6; ctx.play?.emit?.('place', { slug: best.slug, name: best.name, x: best.x, z: best.z }); } };
  return { group, stats, types: names, places: [...near.values()], update, blocks };
};
