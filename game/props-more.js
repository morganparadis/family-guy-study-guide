// More things to smash: picnic tables, fruit stands, beer crates, paddling pools, grills, lawn chairs, cafe umbrellas, sidewalk boards, cartons, and beach balls,
// plus the loose pieces that crashes throw about. props.js draws and moves all of it with everything else (one draw call); this file holds the numbers, the shapes, and where they go.

// the same columns as TYPES in props.js. roll: 1 = keeps rolling once it is on its side
export const MORE_TYPES = {
  picnic: { hx: .95, hz: .8, h: .85, cy: .4, r: .3, mode: 'burst', fx: 'picnic', coins: 3 },
  fruitStand: { hx: 1.2, hz: .7, h: 2.2, cy: .9, r: .4, mode: 'burst', fx: 'fruit', coins: 5 },
  beerCrates: { hx: .62, hz: .36, h: 1.25, cy: .6, r: .3, mode: 'burst', fx: 'beer', coins: 4 },
  kiddiePool: { hx: 1, hz: 1, h: .42, cy: .15, r: .2, mode: 'burst', fx: 'pool', coins: 3, water: .3 },
  grill: { hx: .42, hz: .3, h: 1.1, cy: .6, r: .28, mode: 'fly', k: .85, fx: 'grill', coins: 3 },
  lawnChair: { hx: .32, hz: .36, h: .95, cy: .4, r: .2, mode: 'fly', k: 1.15, fx: 'metal', coins: 1 },
  cafeTable: { hx: .7, hz: .7, h: 2.4, cy: 1.2, r: .55, mode: 'fly', k: .9, fx: 'cafe', coins: 3 },
  aBoard: { hx: .34, hz: .3, h: 1, cy: .45, r: .12, mode: 'fly', fx: 'wood', coins: 1 },
  cartons: { hx: .55, hz: .42, h: 1.2, cy: .5, r: .3, mode: 'burst', fx: 'cartons', coins: 2 },
  beachBall: { hx: .3, hz: .3, h: .62, cy: .31, r: .31, mode: 'fly', k: 1.25, roll: 1, fx: 'none', coins: 1 },
};
const PAPER = [0xffffff, 0xf2ead8, 0xdfe6ee], WOOD = [0xa8713f, 0x8f5d32, 0xb98a55], CARD = [0xc49a62, 0xb1854f, 0xd3ad78], GLASS = [0xbfe6f2, 0xe8f8ff, 0x9fd0e0], HOT = [0xffe27a, 0xfff6c8, 0xffb53a];
// [piece, how many, colors, size, seconds it lasts]
export const MORE_FX = {
  picnic: [['plank', 9, WOOD, 1.5], ['paper', 5, [0xd2161e, 0xffffff, 0xffffff]], ['ball', 3, [0xd9483b, 0x57b36a], .8, 3], ['puff', 3, [0xe8e0d0]]],
  fruit: [['plank', 6, WOOD, 1.2], ['ball', 22, [0xf28c1e, 0xf28c1e, 0xd9302b, 0x6fbf3a, 0xffd23a], 1, 4], ['paper', 4, [0xd2161e, 0xffffff], 1.8], ['puff', 3, [0xe8e0d0]]],
  beer: [['plank', 7, [0xb98a55, 0x9a7147]], ['bottle', 9, [0x7a4a1c, 0x8f5a22, 0x2f6b3a], 1, 3], ['shard', 7, [0x9a5f24, 0xc98a3a], .7], ['drop', 14, [0xffe9a8, 0xffffff, 0xf0b440], 1.2, 2], ['puff', 4, [0xfff6da, 0xffffff]]],
  pool: [['drop', 46, [0x8fd0ff, 0xffffff, 0xb5e2ff], 1.5, 2.5], ['shard', 7, [0x2f9be0, 0xff6fa8, 0xffd84a], 1.6], ['puff', 5, [0xe6f6ff]]],
  grill: [['shard', 12, HOT, .5], ['lid', 1, [0x33363c], .8, 3], ['puff', 5, [0x55575e, 0x77797f]], ['ball', 4, [0x26272b, 0xff8a3a], .5, 2]],
  cafe: [['shard', 6, GLASS, .8], ['paper', 4, PAPER], ['plank', 2, WOOD], ['puff', 2, [0xe8e0d0]]],
  cartons: [['paper', 14, CARD, 2.3], ['shard', 5, [0xf6f2e6, 0xe8d24a, 0x2e6fd0]], ['puff', 3, [0xe2d3b8]]],
  news: [['paper', 20, PAPER], ['shard', 3, HOT, .45], ['puff', 2, [0xe8e0d0]]],
  // cars: what comes off on a big hit
  bodywork: [['shard', 9, GLASS, .8, 1.6], ['shard', 6, [0x2a2d33, 0x9aa2ab], 1.1], ['puff', 3, [0xd8d4c8]]],
  hubcap: [['hub', 1, [0xffffff], 1, 5]],
  bumper: [['bumper', 1, [0xffffff], 1, 6]],
};
export const MORE_POOL = { ball: 60, bottle: 27, hub: 8, bumper: 5 };

export const moreShapes = (THREE, { B }) => {
  const H = Math.PI / 2, ST = '#9aa2ab', DK = '#26282d';
  return {
    picnic: () => { const b = new B(), w = '#a8713f';
      for (let i = 0; i < 5; i++) b.box(1.8, .045, .14, { at: [0, .75, -.31 + i * .155], color: w, tile: 'wood' });
      for (const s of [-1, 1]) { for (const k of [0, 1]) b.box(1.8, .045, .13, { at: [0, .45, s * (.6 + k * .145)], color: w, tile: 'wood' }); }
      for (const x of [-.62, .62]) { for (const s of [-1, 1]) b.rod([x, 0, s * .58], [x, .74, s * .16], .04, { color: '#8f5d32', tile: 'wood' }, 4); b.box(.07, .07, 1.5, { at: [x, .4, 0], color: '#8f5d32', tile: 'wood' }); }
      b.box(.7, .012, .74, { at: [0, .782, 0], color: '#d2161e', flat: true }); for (const x of [-.18, .18]) b.box(.12, .014, .74, { at: [x, .784, 0], color: '#ffffff', flat: true });
      b.cyl(.13, .1, .07, 9, { at: [.5, .81, .08], color: '#f4f1e6' }); b.sph(.07, { at: [.48, .87, .08], color: '#6fbf3a' }, 6, 5); b.cyl(.035, .035, .16, 7, { at: [-.5, .85, -.1], color: '#d9483b', tile: 'metal' });
      return b.done(); },
    fruitStand: () => { const b = new B(), w = '#b98a55', cols = ['#f28c1e', '#d9302b', '#6fbf3a', '#ffd23a'];
      b.box(2.3, .7, .95, { at: [0, .35, -.1], color: w, tile: 'wood' }); b.box(2.36, .06, 1.02, { at: [0, .72, -.1], color: '#8f5d32', tile: 'wood' });
      for (const x of [-1.1, 1.1]) for (const z of [-.55, .5]) b.box(.07, 2, .07, { at: [x, 1, z], color: '#f4f1e6', tile: 'wood' });
      for (let i = 0; i < 8; i++) b.box(.3, .035, 1.45, { at: [-1.05 + i * .3, 2.08, 0], rot: [.22, 0, 0], color: i % 2 ? '#ffffff' : '#d2161e', flat: true });
      for (let i = 0; i < 8; i++) b.box(.3, .16, .03, { at: [-1.05 + i * .3, 1.86, .7], color: i % 2 ? '#ffffff' : '#d2161e', flat: true });
      for (let k = 0; k < 4; k++) { const x = -.84 + k * .56; b.box(.52, .14, .84, { at: [x, .82, -.08], rot: [.16, 0, 0], color: '#8f5d32', tile: 'wood' }); for (let i = 0; i < 9; i++) b.sph(.085, { at: [x - .16 + (i % 3) * .16, .95 - (Math.floor(i / 3) - 1) * .04, -.34 + Math.floor(i / 3) * .26], color: cols[k] }, 6, 4); }
      return b.done(); },
    beerCrates: () => { const b = new B();
      for (const [x, y, t] of [[-.3, .2, .03], [.31, .2, -.05], [-.28, .6, -.06], [.3, .6, .04], [.02, 1, .1]]) {
        b.box(.56, .36, .5, { at: [x, y, 0], rot: [0, t, 0], color: '#c1914f', tile: 'wood' }); b.box(.58, .05, .52, { at: [x, y + .1, 0], rot: [0, t, 0], color: '#8a5f30', tile: 'wood' }); b.box(.58, .05, .52, { at: [x, y - .12, 0], rot: [0, t, 0], color: '#8a5f30', tile: 'wood' });
        b.box(.2, .13, .515, { at: [x, y - .01, 0], rot: [0, t, 0], color: '#d2161e', flat: true }); for (let i = 0; i < 6; i++) b.cyl(.028, .045, .16, 6, { at: [x - .17 + (i % 3) * .17, y + .23, (i < 3 ? -1 : 1) * .12], color: '#6b3f17', tile: 'metal' }); }
      return b.done(); },
    kiddiePool: () => { const b = new B();
      for (const [y, r, c] of [[.09, .94, '#2f9be0'], [.23, .96, '#ff6fa8'], [.36, .93, '#ffd84a']]) b.torus(r, .085, { at: [0, y, 0], rot: [H, 0, 0], color: c }, 6, 18);
      b.cyl(.92, .92, .03, 18, { at: [0, .29, 0], color: '#6fc6ff', flat: true }); b.sph(.12, { at: [.3, .38, -.2], scale: [1, .8, 1.3], color: '#ffd23a' }, 7, 5); b.sph(.075, { at: [.3, .5, -.08], color: '#ffd23a' }, 6, 5); b.cyl(0, .03, .07, 5, { at: [.3, .49, .01], rot: [H, 0, 0], color: '#f28c1e' }); // a toy duck
      return b.done(); },
    grill: () => { const b = new B();
      b.sph(.3, { at: [0, .76, 0], scale: [1, .7, 1], color: '#d2161e', tile: 'metal' }, 12, 8); b.torus(.3, .02, { at: [0, .78, 0], rot: [H, 0, 0], color: DK }, 4, 14); b.cyl(.03, .03, .05, 6, { at: [0, 1, 0], color: DK }); b.box(.16, .03, .04, { at: [0, 1.03, 0], color: DK });
      for (let i = 0; i < 3; i++) { const a = i * 2.094; b.rod([Math.cos(a) * .15, .6, Math.sin(a) * .15], [Math.cos(a) * .32, 0, Math.sin(a) * .32], .018, { color: ST }, 5); }
      for (const s of [-1, 1]) b.cyl(.07, .07, .04, 9, { at: [s * .24, .07, -.2], rot: [0, 0, H], color: '#141518' }); b.box(.32, .025, .26, { at: [.44, .72, 0], color: '#a8713f', tile: 'wood' });
      return b.done(); },
    lawnChair: () => { const b = new B();
      for (const s of [-1, 1]) { b.rod([s * .28, 0, .28], [s * .28, .6, -.1], .016, { color: '#dfe3e6' }, 5); b.rod([s * .28, 0, -.24], [s * .28, .58, .2], .016, { color: '#dfe3e6' }, 5); b.rod([s * .28, .4, -.18], [s * .28, .95, -.36], .016, { color: '#dfe3e6' }, 5); b.box(.05, .03, .42, { at: [s * .28, .6, .04], color: '#f4f4f4' }); }
      for (let i = 0; i < 5; i++) b.box(.54, .015, .075, { at: [0, .4, -.15 + i * .09], color: i % 2 ? '#ffffff' : '#2f9be0', flat: true }); for (let i = 0; i < 5; i++) b.box(.54, .075, .015, { at: [0, .5 + i * .095, -.21 - i * .032], rot: [-.32, 0, 0], color: i % 2 ? '#ffffff' : '#2f9be0', flat: true });
      return b.done(); },
    cafeTable: () => { const b = new B();
      b.cyl(.36, .36, .04, 14, { at: [0, .74, 0], color: '#f4f1e6', tile: 'metal' }); b.cyl(.24, .28, .05, 12, { at: [0, .025, 0], color: DK }); b.rod([0, 0, 0], [0, 2.3, 0], .028, { color: '#dfe3e6' }, 6);
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, c = a + Math.PI / 4, g = new THREE.BufferGeometry(), p = [0, .42, 0, Math.cos(c), 0, Math.sin(c), Math.cos(a), 0, Math.sin(a)], q = [...p.slice(0, 3), ...p.slice(6), ...p.slice(3, 6)], n = [Math.cos(a + .39) * .4, .9, Math.sin(a + .39) * .4]; // a red and white umbrella, seen from both sides
        g.setAttribute('position', new THREE.Float32BufferAttribute([...p, ...q], 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute([...n, ...n, ...n, ...n.map(x => -x), ...n.map(x => -x), ...n.map(x => -x)], 3)); b.add(g, { at: [0, 1.95, 0], color: i % 2 ? '#ffffff' : '#d2161e', flat: true }); }
      for (const s of [-1, 1]) { b.cyl(.17, .17, .04, 10, { at: [s * .55, .45, 0], color: '#d2161e' }); for (let i = 0; i < 3; i++) { const a = i * 2.094; b.rod([s * .55 + Math.cos(a) * .1, .44, Math.sin(a) * .1], [s * .55 + Math.cos(a) * .16, 0, Math.sin(a) * .16], .012, { color: DK }, 4); } b.cyl(.04, .03, .09, 7, { at: [s * .15, .8, .08], color: '#ffffff' }); }
      return b.done(); },
    aBoard: () => { const b = new B();
      for (const s of [-1, 1]) { b.box(.6, .95, .035, { at: [0, .47, s * .14], rot: [-s * .25, 0, 0], color: '#a8713f', tile: 'wood' }); b.box(.5, .74, .02, { at: [0, .5, s * .155], rot: [-s * .25, 0, 0], color: '#24312a', flat: true });
        for (const [y, w, c] of [[.72, .34, '#ffd60a'], [.58, .4, '#f4f1e6'], [.46, .3, '#f4f1e6'], [.32, .36, '#ff8aa8']]) b.box(w, .04, .012, { at: [0, y, s * (.172 - (y - .5) * .25)], rot: [-s * .25, 0, 0], color: c, flat: true }); }
      return b.done(); },
    cartons: () => { const b = new B(), c = '#c49a62', d = '#e6cfa0';
      for (const [x, y, z, w, h, t] of [[-.26, .25, 0, .5, .5, .1], [.28, .22, .04, .46, .44, -.14], [-.2, .72, .02, .44, .42, -.2], [.24, .62, -.02, .4, .36, .25], [-.02, 1.05, 0, .36, .28, .5]]) { b.box(w, h, w * 1.3, { at: [x, y, z], rot: [0, t, 0], color: c }); b.box(.07, h + .008, w * 1.31, { at: [x, y, z], rot: [0, t, 0], color: d, flat: true }); }
      return b.done(); },
    beachBall: () => { const b = new B(), cols = ['#d2161e', '#ffffff', '#ffd60a', '#ffffff', '#2f9be0', '#ffffff']; for (let i = 0; i < 6; i++) b.add(new THREE.SphereGeometry(.31, 3, 10, i * Math.PI / 3, Math.PI / 3), { at: [0, .31, 0], color: cols[i], flat: true }); return b.done(); },
    ball: () => new B().add(new THREE.IcosahedronGeometry(.1, 1), {}).done(),
    bottle: () => new B().cyl(.05, .05, .18, 7, { flat: true }).cyl(.018, .035, .11, 6, { at: [0, .145, 0], flat: true }).done(),
    hub: () => { const b = new B(); b.cyl(.21, .21, .035, 14, { color: '#cfd6dc', tile: 'metal' }); b.sph(.12, { at: [0, .015, 0], scale: [1, .35, 1], color: '#eef2f5' }, 8, 4); for (let i = 0; i < 5; i++) { const a = i * 1.257; b.cyl(.035, .035, .042, 6, { at: [Math.cos(a) * .15, 0, Math.sin(a) * .15], color: '#3a3d44' }); } return b.done(); },
    bumper: () => new B().box(1.55, .17, .13, { color: '#33373e', tile: 'metal' }).box(.18, .15, .2, { at: [-.72, 0, -.08], rot: [0, .5, 0], color: '#33373e' }).box(.18, .15, .2, { at: [.72, 0, -.08], rot: [0, -.5, 0], color: '#33373e' }).box(.34, .11, .012, { at: [0, 0, .07], color: '#f4f1e6', flat: true }).done(),
  };
};

// Where they go. Each lot has its own run of random numbers, and every spot is tested by put() like the rest, so nothing already in town moves.
const BOTH = ['walk', 'grass'], GRASS = ['grass'], WALK = ['walk'];
export const moreLot = (l, { put, surf, random }) => {
  const rnd = random(88000 + Math.round(l.x * 7 + l.z * 131)), R = (a, b) => a + rnd() * (b - a), one = a => a[Math.floor(rnd() * a.length)];
  const w = l.w || 20, d = l.d || 24, rot = l.rot || 0, c = Math.cos(rot), s = Math.sin(rot), at = (u, v) => [l.x + u * c + v * s, l.z - u * s + v * c], slug = l.slug || '';
  const set = (type, u, v, turn, on, more) => { const [x, z] = at(u, v); return put(type, type, x, z, turn, on, more); };
  // n of a kind inside a stretch of the lot, a few tries each
  const spread = (type, n, u0, u1, v0, v1, turn, on = GRASS, more) => { let made = 0; for (let k = 0; k < n * 7 && made < n; k++) if (set(type, R(u0, u1), R(v0, v1), turn ?? R(0, 6.28), on, more)) made++; return made; };
  const U = w / 2 - 1.8, V = d / 2;
  if (l.kind === 'shop') {
    if (/brewery/.test(slug)) { spread('beerCrates', 16, -U - 1, U + 1, -V, V + 3, undefined, BOTH); spread('cartons', 4, -U, U, -V, V, undefined, BOTH); }
    else if (/clam|bowling|cheesie|burger/.test(slug)) { spread('beerCrates', 4, -U, U, -V + 1, V + 2, undefined, BOTH); spread('cafeTable', 2, -U, U, V * .3, V + 2, undefined, BOTH); }
    if (/market|minimart|superstore|harbor|mall/.test(slug)) { spread('fruitStand', 3, -U, U, V * .4, V + 2.4, rot, BOTH); spread('cartons', 4, -U, U, -V, V + 2, undefined, BOTH); }
    if (/^(park|school|preschool|golf|zoo|church|retire|ballpark|funland)$/.test(slug)) { spread('picnic', 7, -U, U, -V + 2, V - 1, undefined); spread('beachBall', 3, -U, U, -V + 2, V - 1); }
    let v0 = V; while (v0 < V + 3 && surf(...at(0, v0)) !== 'walk') v0 += .2; let v1 = v0; while (v1 < v0 + 6 && surf(...at(0, v1)) === 'walk') v1 += .2;
    if (v1 - v0 > 1.6 && v1 - v0 < 5) { if (rnd() < .4) spread('aBoard', 1, -U, U, v0 + .4, v1 - .5, rot, WALK); if (rnd() < .3) spread('cafeTable', 1 + Math.floor(rnd() * 2), -U, U, v0 + .75, v1 - .75, undefined, WALK); if (rnd() < .16) spread('fruitStand', 1, -U, U, v0 + .75, v1 - .75, rot, WALK); }
    if (rnd() < .4) spread('cartons', 1 + Math.floor(rnd() * 2), -U, U, -V + 1, V, undefined, BOTH);
    return;
  }
  const front = [1, V - 1.6], back = [-V + 2, -1];
  if (rnd() < .3) spread('picnic', 1, -U, U, ...(rnd() < .4 ? front : back), rot + R(-.4, .4));
  if (rnd() < .26) spread('kiddiePool', 1, -U + .4, U - .4, ...(rnd() < .6 ? front : back), R(0, 6.28));
  if (rnd() < .26) spread('grill', 1, -U, U, ...(rnd() < .4 ? front : back));
  if (rnd() < .34) spread('lawnChair', 1 + Math.floor(rnd() * 2), -U, U, ...(rnd() < .6 ? front : back), rot + R(-.7, .7));
  if (rnd() < .22) spread('beachBall', 1, -U, U, ...front);
  if (rnd() < .07) { const u = R(-U + 1, U - 4), v = R(2.5, V - 2); for (let i = 0; i < 6; i++) { const [x, z] = at(u + (i % 3) * .75, v + (i > 2 ? .8 : 0)); put('flamingo', 'flamingo', x, z, rot + one([-.2, 0, .2]), GRASS); } } // somebody went a bit far with the flamingos
};
