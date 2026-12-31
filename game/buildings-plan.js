// Which look every ordinary building has: settled once for the whole town at the start, so no two that can be seen together come out alike.
// Plain data and math: each lot gets l.look, always the same for the same map. buildings-homes.js, buildings-blocks.js, and buildings.js draw from it.

// house paint: [wall, trim, shutters, accent, what the walls are made of (boards unless it says otherwise)]
export const PAINT = [['#f4f1e6', '#ffffff', '#23382b', '#8fa58a'], ['#ecd98f', '#fffaf0', '#3c4a2e', '#c9843a'], ['#7f9cb8', '#fbf8ee', '#1f2c44', '#d9c7a3'], ['#a2392d', '#f6efdc', '#1e1e1e', '#e3cf9d'], ['#93aa8c', '#fbf8ee', '#3d2a23', '#d6c58a'], ['#bdbab0', '#ffffff', '#7a2222', '#8d9aa6'],
  ['#d9c6a0', '#fff8e6', '#5a3a24', '#a3b18a'], ['#5e7f98', '#f2ede0', '#162433', '#c7b27a'], ['#d6a93f', '#fff7e0', '#4a2f1b', '#7f9cb8'], ['#56715c', '#efe6cd', '#2a1d16', '#c9a45c'], ['#8c6b50', '#f3e8d0', '#263328', '#b9c2a0'], ['#e6c3b5', '#ffffff', '#6b3a3a', '#9bb0c4'],
  ['#aec1d0', '#ffffff', '#2d3e55', '#e8d9a0'], ['#f0e4c2', '#8a3b2e', '#8a3b2e', '#93aa8c'], ['#6f7d8a', '#f4f1e6', '#1c1c1c', '#c98a5e'], ['#c98a5e', '#fbf3df', '#3a2a20', '#6f8f7a'], ['#2f4563', '#ffffff', '#c9a24a', '#8fa3b8'], ['#a9d3c4', '#ffffff', '#2f5d57', '#f0dfb0'],
  ['#7a2e33', '#efe3cb', '#22262b', '#c9b48a'], ['#c5b4d6', '#ffffff', '#4b3d66', '#e9dfb8'], ['#46504f', '#f3efe4', '#b5872e', '#9aa79f'], ['#d77f63', '#fff5e6', '#3b3a4a', '#e8cf9a'], ['#c8d49a', '#fffdf0', '#4b5a2c', '#d9a05a'], ['#5f9a9b', '#fbf6e6', '#22393d', '#e0c48a'],
  ['#e3dccb', '#4a5b4d', '#4a5b4d', '#b9a27c'], ['#8f8577', '#f7f1e2', '#33413a', '#c6b592'], ['#a39c8e', '#ffffff', '#2c3e50', '#c4beb0', 'shingles'], ['#8a5f3c', '#f3e9d2', '#24382f', '#b98f62', 'shingles'], ['#6e7a80', '#ffffff', '#8a2b2b', '#a8b0b2', 'shingles'], ['#c7b591', '#ffffff', '#27506b', '#a08a63', 'shingles'], ['#5a4a3e', '#e9dcc0', '#7d2f28', '#8a7560', 'shingles'],
  ['#ffffff', '#f3ecdc', '#23382b', '#d9c9a8', 'brick'], ['#d2b3a4', '#ffffff', '#1f1f24', '#cbb79a', 'brick'], ['#ffe2b8', '#fffaf0', '#2b3f5c', '#a9b39a', 'brick']];
export const TILES = ['#4b4b50', '#5d4b40', '#6b7078', '#414c46', '#7c4638', '#57585e', '#464c59', '#6a5a4a', '#3a3d42', '#87705a', '#4f6472', '#6f3b34'];
// the fronts of apartment houses and offices: [walls, stone trim, awning and door frame, made of]
export const FRONTS = [['#ffffff', '#d8d2c4', '#2e5a48', 'brick'], ['#d9b8a4', '#efe6d2', '#1f3f6a', 'brick'], ['#ffd9a8', '#cfc6b4', '#7a2222', 'brick'], ['#b98f86', '#e6dcc6', '#23382b', 'brick'], ['#c9c1b0', '#efe9da', '#3f4a57', 'stucco'], ['#a9b4b8', '#e6e8e4', '#2b3f5c', 'stucco'], ['#d3b48a', '#f5ead0', '#5a3a24', 'stucco'], ['#8f9a8c', '#e4e2d2', '#7a2222', 'stucco'], ['#d9d3c8', '#a89f8c', '#1d1d22', 'stucco'], ['#b56f55', '#f0dcc0', '#2e5a48', 'stucco'], ['#7d8794', '#dfe3e6', '#c9a24a', 'stucco'], ['#e6d6a8', '#8a6a44', '#2e6b3a', 'stucco']];

// [name of the shape, roof, floors]: the roof forms of an old New England shore town. A half floor is rooms up under the roof.
const SHAPES = []; for (const [roof, floors] of [['gable', [1, 1.5, 2, 2.5]], ['front', [1, 1.5, 2, 2.5]], ['hip', [1, 2]], ['barn', [1, 2]], ['mansard', [1, 2]], ['flat', [2, 3]], ['shed', [1, 2]], ['cross', [1.5, 2]], ['twin', [1, 2]]]) for (const n of floors) SHAPES.push([roof + n, roof, n]);
const OLD = ['cape', 'colonial', 'garrison', 'saltbox', 'ranch', 'split', 'gambrel', 'bungalow', 'victorian', 'foursquare']; // the ten hand-made designs in buildings-houses.js
const GRAND = new Set(['colonial', 'victorian', 'foursquare', 'hip2', 'mansard2', 'cross2', 'gable2.5']); // what stands near the mansion
export const WORKS = ['mill', 'warehouse', 'boatshed', 'loft', 'hut', 'garage', 'tanks', 'boiler', 'icehouse'];
// the signs on working buildings (numbers in WORDS, buildings-signs.js), each on the sort of building it belongs to and near the place it serves
const WORK_SIGNS = { boatshed: [[24, 'harbor'], [49, 'harbor'], [53, 'harbor']], loft: [[28, 'harbor'], [29, 'harbor'], [42, 'harbor']], icehouse: [[26, 'harbor'], [30, 'brewery'], [27, 'harbor']], mill: [[33, 'harbor'], [25, 'toy'], [41, 'toy']], warehouse: [[36, 'brewery'], [31, 'harbor'], [40, 'brewery'], [34, 'toy']], garage: [[32, 'harbor'], [38, 'brewery'], [56, 'toy']], hut: [[39, 'harbor'], [43, 'toy'], [57, 'toy']], tanks: [[37, 'brewery']], boiler: [[47, 'brewery']] };
const PORCH = ['stoop', 'hood', 'portico', 'full', 'half', 'closed'], YARDS = ['shed', 'boat', 'garden', 'line', 'pool', 'glass', 'table', 'dog', 'wood', 'none'], FRONT = ['lamp', 'pole', 'bath', 'arbor', 'none', 'none'];

export const planTown = (lots, net) => {
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), WALL = PAINT.map(p => rgb(p[0])), CLOSE = WALL.map((a, i) => WALL.map((b, j) => (PAINT[i][4] || '') === (PAINT[j][4] || '') ? Math.max(0, 1 - Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) / 70) : 0));
  const cells = new Map(), C = 150, key = (x, z) => Math.floor(x / C) * 4096 + Math.floor(z / C), rich = net?.named?.mansion;
  const around = l => { const out = []; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const q of cells.get(key(l.x + i * C, l.z + j * C)) || []) { const d = Math.hypot(q.x - l.x, q.z - l.z); if (d < 158) out.push([q.look, 1 - d / 210]); } return out; };
  for (const l of lots) { if (l.slug || (l.kind === 'shop' && !l.flats)) { if (l.kind === 'shop' && !l.slug) l.look = { sort: 'shop', paint: l.word % PAINT.length, roof: l.word % TILES.length }; continue; }
    let h = Math.imul(Math.round(l.x * 7.3), 73856093) ^ Math.imul(Math.round(l.z * 5.1), 19349663); const r = () => { h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const by = around(l), any = a => a[r() * a.length | 0];
    // the choice least like what already stands nearby; `cost` says how much a choice repeats a neighbor
    const best = (list, cost, plus) => { let low = 1e9, pick = list[0]; for (const o of list) { let v = r() * .5 + (plus ? plus(o) : 0); for (const [q, near] of by) v += cost(o, q) * near; if (v < low) { low = v; pick = o; } } return pick; };
    let k;
    if (l.flats) { const work = l.flats >= 5, sort = work ? 'work' : l.flats === 1 ? 'decker' : l.flats === 3 ? 'office' : 'flats';
      if (work) { k = { sort, type: l.garage ? 'garage' : best(WORKS, (o, q) => q.type === o ? 9 : 0), size: r(), n: 1 }; k.name = k.type; }
      else { const F = sort === 'decker' ? [3] : sort === 'office' ? [3, 4, 5, 6] : l.flats === 2 ? [3, 4] : [4, 5, 6], tops = sort === 'decker' ? ['cornice', 'hip', 'gable'] : sort === 'office' ? ['flat', 'step', 'crown', 'pent'] : ['cornice', 'mansard', 'step', 'tank', 'crown'], wins = sort === 'decker' ? ['full', 'left', 'right', 'bays'] : sort === 'office' ? ['band', 'tall', 'grid'] : ['one', 'pair', 'bays', 'iron'];
        const all = []; for (const n of F) for (const top of tops) for (const w of wins) all.push([n, top, w]); const [n, top, w] = best(all, (o, q) => q.sort === sort ? (q.n === o[0] ? .8 : 0) + (q.top === o[1] ? 1.2 : 0) + (q.w === o[2] ? 1 : 0) + (q.n === o[0] && q.top === o[1] ? 6 : 0) : 0); k = { sort, n, top, w, name: sort + n + top + w }; }
      k.front = best(FRONTS.map((_, i) => i), (o, q) => q.front === o ? 4 : 0);
    } else { const big = rich && Math.hypot(l.x - rich.x, l.z - rich.z) < 380, room = l.w - 6.85, tight = room < 13.6;
      const all = [...OLD.map(n => [n, '', 0]), ...SHAPES].filter(o => !big || GRAND.has(o[0])), [name, roof, n] = best(all, (o, q) => q.name === o[0] ? 30 : q.roof && q.roof === o[1] ? 1.1 : 0);
      k = { sort: 'home', name, roof, n }; if (roof) { const narrow = roof === 'front' || roof === 'barn' || roof === 'flat', full = Math.min(narrow ? 9.4 : 12, room - 1.4); k.ell = !tight && r() < (narrow ? .6 : .28) ? 3.2 + r() * 1 : 0; k.w = Math.min(full, room - 1.4 - k.ell, (narrow ? 7.2 : roof === 'hip' && n === 2 ? 9.6 : 8.4) + r() * 2.6); k.d = 7.2 + r() * 1.8; }
      k.porch = best(PORCH, (o, q) => q.porch === o ? .6 : 0); k.door = any([0, -1, 1]); k.bay = r() < .4; k.dorm = 1 + (r() * 3 | 0); k.dormer = any(['gable', 'hip', 'shed']); k.shut = r() < .6; k.top = r() < .35; k.cap = r() < .4; k.stack = any(['end', 'mid', 'none']);
      k.yard = best(YARDS, (o, q) => q.yard === o ? .7 : 0); k.front2 = best(FRONT, (o, q) => q.front2 === o && o !== 'none' ? .5 : 0); }
    k.seed = r(); const shore = net?.nearWater?.(l.x, l.z); // by the water more houses wear plain weathered shingles
    k.paint = best(PAINT.map((_, i) => i), (o, q) => q.paint === undefined ? 0 : q.paint === o ? 9 : CLOSE[o][q.paint] * 5, o => shore && PAINT[o][4] === 'shingles' ? -.6 : 0); k.roofing = best(TILES.map((_, i) => i), (o, q) => q.roofing === o ? .9 : 0);
    l.look = k; const c = key(l.x, l.z); cells.has(c) ? cells.get(c).push(l) : cells.set(c, [l]); }
  for (const type in WORK_SIGNS) for (const [word, slug] of WORK_SIGNS[type]) { const at = net?.named?.[slug]; let low = 1e9, pick = null; if (at) for (const l of lots) if (l.flats === 5 && l.look.type === type && l.word === undefined) { const d = Math.hypot(l.x - at.x, l.z - at.z); if (d < low) { low = d; pick = l; } } if (pick) pick.word = word; }
};
