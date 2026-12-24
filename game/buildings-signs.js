// What makes a building obvious from a moving car: each shop type's color, its big sign lettering, the giant figure on its roof,
// and the floating name tags over named places. All original, generic shapes; shops are made-up kinds, never brands.
import { PX, NX, PY, NY, PZ, NZ, SIDES } from './buildings-kit.js';

export const WORDS = ['BAKERY', 'HARDWARE', 'BOOKS', 'DINER', 'PHARMACY', 'LAUNDRY', 'FLORIST', 'PIZZA', 'BARBER', 'TOYS', 'CAFE', 'MARKET', 'SHOES', 'PET SHOP', 'ICE CREAM', 'VIDEO', 'DELI', 'RECORDS', 'BIKES', 'TAILOR', 'DONUTS', 'ANTIQUES', 'CHURCH', 'PRESCHOOL'];
export const SHOPS = 22; // the first 22 words are shops
export const AWNINGS = ['#c62828', '#1b6e4a', '#1e4f9c', '#e0a21b', '#7b2d8b', '#d2571e'];
// per word: main color, awning (index above), window display (0 round food, 1 boxes, 2 bottles, 3 clothes, 4 plants, 5 discs), pale wall tint
export const THEMES = [['#c9742b', 5, 0, '#f6dfb8'], ['#c62828', 0, 1, '#e9dccb'], ['#1e4f9c', 2, 1, '#d7e1ee'], ['#b3261e', 0, 0, '#f0e6d6'], ['#1b8a4a', 1, 2, '#e4f1e2'], ['#2a8fc4', 2, 3, '#dcebf3'],
  ['#c2338b', 4, 4, '#f6dfe9'], ['#d2571e', 5, 0, '#f7e2c0'], ['#c62828', 0, 2, '#e6ecf2'], ['#e0a21b', 3, 1, '#fbf0c4'], ['#6b4423', 3, 0, '#eadbc6'], ['#2e7d32', 1, 2, '#e2efd5'],
  ['#7b2d8b', 4, 3, '#eadff0'], ['#1a7f86', 1, 4, '#d8eeee'], ['#e0569a', 4, 0, '#fbe3ee'], ['#3a3a8c', 2, 1, '#dedff0'], ['#d99a1b', 3, 2, '#f8edc8'], ['#2b2b33', 0, 5, '#dcdce0'],
  ['#d2571e', 5, 5, '#f4e3d2'], ['#7a2e5d', 4, 3, '#efdde6'], ['#e0569a', 3, 0, '#fdeccf'], ['#6a5a2a', 1, 5, '#ebe4cc'], ['#ffffff', 0, 0, '#ffffff'], ['#ffe066', 0, 0, '#ffffff']];
const FONT = '"Lilita One", "Arial Black", Impact, sans-serif';
const luma = h => { const n = parseInt(h.slice(1), 16); return ((n >> 16) * .3 + ((n >> 8) & 255) * .55 + (n & 255) * .15) / 255; };

// One sheet of sign boards, each 512 x 128 (4 to 1): shop words in their colors.
export const makeSheet = THREE => {
  const W = 1024, H = 2048, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
  const paint = () => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    WORDS.forEach((t, i) => { const x = (i % 2) * 512, y = (i >> 1) * 128, bg = THEMES[i][0], dark = luma(bg) < .62;
      g.fillStyle = '#111'; g.fillRect(x, y, 512, 128); g.fillStyle = bg; g.fillRect(x + 9, y + 9, 494, 110); g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(x + 9, y + 9, 494, 26); g.fillStyle = 'rgba(0,0,0,.13)'; g.fillRect(x + 9, y + 96, 494, 23);
      let px = 96; g.font = `${px}px ${FONT}`; const wd = g.measureText(t).width; if (wd > 440) { px = px * 440 / wd; g.font = `${px}px ${FONT}`; }
      g.save(); g.translate(x + 256, y + 68); if (wd < 330) g.scale(Math.min(1.35, 400 / wd), 1);
      if (dark) { g.strokeStyle = '#111'; g.lineWidth = px * .16; g.strokeText(t, 0, 0); g.fillStyle = i === 3 || i === 7 ? '#ffe066' : '#ffffff'; } else g.fillStyle = i === 23 ? '#d3302f' : '#16161d';
      g.fillText(t, 0, 0); g.restore(); }); };
  paint(); const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  document.fonts?.load(`40px ${FONT}`).then(() => { paint(); tex.needsUpdate = true; }).catch(() => {});
  return { tex, cell: i => [((i % 2) * 512 + 2) / W, 1 - ((i >> 1) * 128 + 126) / H, ((i % 2) * 512 + 510) / W, 1 - ((i >> 1) * 128 + 2) / H] };
};

// The giant roof figures, one per shop word. Each is drawn about its own center at ground level, roughly 3 m tall, facing +z.
export const makeFigures = k => {
  const { box, beam, poly, polyO, orb, tube, torus, at, tint } = k, M = 'trim';
  const disc = (x, y, z, r, c, d = .08, seg = 12) => tube(M, [x, y, z - d / 2], [x, y, z + d / 2], r, r, c, seg, 3); // a flat round plate facing the street
  const F = [
    /* BAKERY: a loaf */ () => { orb(M, 0, 1, 0, 1.75, .95, .95, '#b9722f', 10, 5); orb(M, 0, 1.3, 0, 1.55, .82, .82, '#e0a85a', 10, 5); for (const x of [-.85, 0, .85]) beam(M, [x - .28, 2.06 - Math.abs(x) * .12, -.5], [x + .28, 2.06 - Math.abs(x) * .12, .5], .16, '#f6dfa8', .1, true); },
    /* HARDWARE: a hammer */ () => { tube(M, [-1, .1, 0], [.45, 2.55, 0], .15, .13, '#c08a4a', 8); const c = [.5, 2.62, 0], px = -.86, py = .51; tube(M, [c[0] - px * .55, c[1] - py * .55, 0], [c[0] + px * .95, c[1] + py * .95, 0], .36, .36, '#7d858c', 8, 3, '#aab2b8'); tube(M, [c[0] - px * .55, c[1] - py * .55, 0], [c[0] - px * 1.0, c[1] - py * 1.0 - .1, 0], .3, .1, '#5f666c', 8, 2); },
    /* BOOKS: a stack */ () => { [['#c62828', 0, .1], ['#1e4f9c', .55, -.25], ['#2e7d32', 1.1, .2]].forEach(([c, y, a]) => at(0, y + .1, 0, a, () => { box(M, -1.3, 0, -.9, 1.3, .08, .9, c); box(M, -1.3, .42, -.9, 1.3, .5, .9, c); box(M, -1.3, .08, -.9, -1.18, .42, .9, c, SIDES); box(M, -1.18, .08, -.84, 1.24, .42, .84, '#f6f1e2', SIDES | NX); })); },
    /* DINER: a burger */ () => { tube(M, [0, .15, 0], [0, .6, 0], 1.25, 1.4, '#d99a4e', 12); tube(M, [0, .6, 0], [0, .78, 0], 1.55, 1.55, '#5fae3c', 12); tube(M, [0, .78, 0], [0, 1.15, 0], 1.45, 1.45, '#6b3a22', 12); at(0, 0, 0, .78, () => box(M, -1.3, 1.15, -1.3, 1.3, 1.24, 1.3, '#f6c443')); tube(M, [0, 1.24, 0], [0, 1.4, 0], 1.4, 1.4, '#c23b2a', 12); orb(M, 0, 1.4, 0, 1.42, 1.0, 1.42, '#d99a4e', 12, 6); },
    /* PHARMACY: a cross */ () => { box(M, -1.3, 1.1, -.38, 1.3, 2.0, .38, '#1b8a4a'); box(M, -.45, .25, -.38, .45, 2.85, .38, '#1b8a4a'); box(M, -1.42, .98, -.3, 1.42, 2.12, .3, '#ffffff'); box(M, -.57, .13, -.3, .57, 2.97, .3, '#ffffff'); },
    /* LAUNDRY: a washing machine */ () => { box(M, -1.05, .1, -.85, 1.05, 2.5, .85, '#f4f4f0', NY); box(M, -1.05, 2.1, .85, 1.05, 2.5, .9, '#3f4a57', NZ); disc(0, 1.1, .88, .72, '#9aa3ab', .1); disc(0, 1.1, .93, .54, '#3f9bd9', .1); for (const x of [-.7, -.35]) disc(x, 2.3, .93, .11, '#f0c75a', .08, 8); for (const [x, y, r] of [[.7, 3.0, .32], [.15, 3.35, .24], [-.5, 3.05, .2]]) orb(M, x, y, 0, r, r, r, '#bfe3f7', 6, 4); },
    /* FLORIST: a flower */ () => { tube(M, [0, 0, 0], [0, 2.1, 0], .1, .08, '#2e8b3a', 6, 0); orb(M, -.5, .9, 0, .5, .16, .25, '#3aa046', 6, 4); orb(M, .5, 1.25, 0, .5, .16, .25, '#3aa046', 6, 4); for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; orb(M, Math.cos(a) * .78, 2.45 + Math.sin(a) * .78, 0, .46, .46, .34, i % 2 ? '#f06aa8' : '#e0489a', 6, 4); } orb(M, 0, 2.45, 0, .5, .5, .45, '#ffd23f', 8, 4); },
    /* PIZZA: a slice */ () => { const A = [0, .15], B = [-1.35, 2.6], C = [1.35, 2.6], d = .16, c = '#f2c14e', ref = [0, 1.8, 0]; for (const z of [d, -d]) polyO(M, [[A[0], A[1], z], [B[0], B[1], z], [C[0], C[1], z]], c, ref); polyO(M, [[A[0], A[1], -d], [A[0], A[1], d], [B[0], B[1], d], [B[0], B[1], -d]], '#e0a93a', ref); polyO(M, [[A[0], A[1], -d], [A[0], A[1], d], [C[0], C[1], d], [C[0], C[1], -d]], '#e0a93a', ref);
      tube(M, [-1.5, 2.65, 0], [1.5, 2.65, 0], .3, .3, '#c98a45', 8); for (const [x, y] of [[-.45, 2.1], [.5, 1.95], [0, 1.25]]) disc(x, y, 0, .3, '#c23b2a', d * 2 + .1, 8); },
    /* BARBER: a striped pole */ () => { tube(M, [0, 0, 0], [0, .4, 0], .55, .5, '#aab2b8', 10); tube(M, [0, .4, 0], [0, 2.9, 0], .38, .38, '#ffffff', 10, 0); tube(M, [0, 2.9, 0], [0, 3.2, 0], .5, .5, '#aab2b8', 10); orb(M, 0, 3.45, 0, .36, .36, .36, '#d9dde0', 8, 4);
      for (const [c, o] of [['#d2161e', 0], ['#1e4f9c', Math.PI]]) for (let i = 0; i < 10; i++) { const p = j => { const t = j / 10; return [Math.cos(t * 7 + o) * .385, .45 + t * 2.4, Math.sin(t * 7 + o) * .385]; }; beam(M, p(i), p(i + 1), .1, c, .26); } },
    /* TOYS: blocks and a ball */ () => { at(-.55, 0, 0, .2, () => box(M, -.5, .05, -.5, .5, 1.05, .5, '#e53935', NY)); at(.6, 0, .1, -.3, () => box(M, -.5, .05, -.5, .5, 1.05, .5, '#1e88e5', NY)); at(0, 0, 0, .6, () => box(M, -.5, 1.05, -.5, .5, 2.05, .5, '#fdd835', NY)); orb(M, 0, 2.6, 0, .55, .55, .55, '#43a047', 8, 5); tube(M, [0, 2.52, 0], [0, 2.68, 0], .57, .57, '#ffffff', 8, 0); },
    /* CAFE: a cup */ () => { tube(M, [0, .08, 0], [0, .24, 0], 1.45, 1.6, '#f4f4f0', 12); tube(M, [0, .24, 0], [0, 1.95, 0], .78, 1.08, '#f4f4f0', 12, 0); tube(M, [0, 1.86, 0], [0, 1.9, 0], 1.0, 1.0, '#5b3a22', 12, 2); torus(M, [1.3, 1.15, 0], 'z', .45, .13, '#f4f4f0', 8, 5); tube(M, [0, 1.05, 0], [0, 1.3, 0], .97, 1.0, '#c62828', 12, 0); for (const [x, y, r] of [[-.25, 2.5, .26], [.15, 2.95, .32], [-.1, 3.45, .22]]) orb(M, x, y, 0, r, r * 1.2, r, '#e9edf0', 6, 4); },
    /* MARKET: an apple on a crate */ () => { box(M, -1.15, .05, -.8, 1.15, .6, .8, '#b98a52', NY); for (const y of [.2, .42]) box(M, -1.18, y, -.83, 1.18, y + .05, .83, '#7a5a34', SIDES); orb(M, 0, 1.65, 0, 1.12, 1.05, 1.12, '#d2261e', 10, 6); beam(M, [0, 2.6, 0], [.12, 3.0, 0], .09, '#5b3a22'); orb(M, .45, 2.9, 0, .4, .12, .22, '#3aa046', 6, 4); },
    /* SHOES: a boot */ () => { box(M, -1.4, .05, -.5, 1.35, .3, .5, '#2b2b33'); box(M, -1.4, .05, -.5, -.75, .55, .5, '#2b2b33', NY); orb(M, .6, .72, 0, .82, .52, .5, '#8a3b2e', 8, 5); tube(M, [-.55, .3, 0], [-.6, 2.35, 0], .58, .52, '#8a3b2e', 10, 0); torus(M, [-.6, 2.35, 0], 'y', .5, .12, '#e3cf9d', 10, 5); for (let i = 0; i < 3; i++) beam(M, [-.1, 1.0 + i * .4, -.3], [-.1, 1.0 + i * .4, .3], .07, '#f4f4f0'); },
    /* PET SHOP: a bone */ () => { tube(M, [0, 0, 0], [0, .9, 0], .12, .1, '#55585c', 6, 0); const a = [-1.05, 1.0, 0], b = [1.05, 2.0, 0]; tube(M, a, b, .28, .28, '#f6f1e2', 8, 0); for (const [p, s] of [[a, -1], [b, 1]]) { orb(M, p[0] + s * .05 - .2, p[1] + s * .05 + .3, 0, .42, .42, .4, '#f6f1e2', 8, 5); orb(M, p[0] + s * .05 + .2, p[1] + s * .05 - .3, 0, .42, .42, .4, '#f6f1e2', 8, 5); } },
    /* ICE CREAM: a cone */ () => { tube(M, [0, .05, 0], [0, 1.75, 0], .06, .82, '#d9a45a', 10, 0); torus(M, [0, 1.75, 0], 'y', .8, .1, '#c98a45', 10, 5); orb(M, 0, 2.2, 0, .88, .8, .88, '#f48fb1', 10, 5); orb(M, 0, 3.1, 0, .72, .68, .72, '#bfe8c8', 10, 5); orb(M, 0, 3.85, 0, .2, .2, .2, '#d2161e', 6, 4); },
    /* VIDEO: a movie camera */ () => { for (const [x, z] of [[-.7, .5], [.7, .5], [0, -.7]]) beam(M, [0, 1.0, 0], [x, 0, z], .09, '#55585c'); box(M, -.95, 1.0, -.4, .95, 2.0, .4, '#2b2b33'); for (const x of [-.55, .6]) { tube(M, [x, 2.55, -.2], [x, 2.55, .2], .58, .58, '#3f4a57', 12, 3, '#55606e'); disc(x, 2.55, 0, .16, '#d9dde0', .46, 8); } tube(M, [.95, 1.5, 0], [1.75, 1.5, 0], .3, .5, '#55606e', 10, 2, '#3f9bd9'); },
    /* DELI: a cheese wedge */ () => { const P = [[-1.6, .1], [1.6, .1], [1.6, 2.0]], d = .85, ref = [.5, .8, 0]; for (const z of [d, -d]) polyO(M, P.map(p => [p[0], p[1], z]), '#f2c14e', ref); for (let i = 0; i < 3; i++) { const a = P[i], b = P[(i + 1) % 3]; polyO(M, [[a[0], a[1], -d], [b[0], b[1], -d], [b[0], b[1], d], [a[0], a[1], d]], i === 2 ? '#f8d877' : '#e0a93a', ref); }
      for (const [x, y, r] of [[.9, .7, .28], [.1, .45, .2], [1.2, 1.35, .18]]) disc(x, y, 0, r, '#c98a1b', d * 2 + .06, 8); },
    /* RECORDS: a record */ () => { box(M, -.5, 0, -.3, .5, .25, .3, '#55585c', NY); disc(0, 1.75, 0, 1.55, '#17171c', .1, 16); disc(0, 1.75, 0, 1.1, '#2b2b33', .13, 16); disc(0, 1.75, 0, .52, '#d2161e', .16, 12); disc(0, 1.75, 0, .09, '#f4f4f0', .19, 6); },
    /* BIKES: a bicycle */ () => { const c = '#d2261e', y = 1.0, w = .09; box(M, -.2, 0, -.2, .2, .2, .2, '#55585c', NY); for (const x of [-1.15, 1.15]) { torus(M, [x, y, 0], 'z', .82, .09, '#17171c', 12, 5); disc(x, y, 0, .1, '#aab2b8', .2, 6); }
      for (const [a, b] of [[[-1.15, y], [-.3, y + .9]], [[-.3, y + .9], [.75, y + .9]], [[.75, y + .9], [1.15, y]], [[-.3, y + .9], [.1, y]], [[.1, y], [-1.15, y]], [[.75, y + .9], [.1, y]]]) beam(M, [a[0], a[1], 0], [b[0], b[1], 0], w, c); box(M, -.55, y + .9, -.12, -.1, y + 1.02, .12, '#2b2b33'); beam(M, [.75, y + .9, 0], [.85, y + 1.25, 0], w, '#aab2b8'); beam(M, [.85, y + 1.25, -.35], [.85, y + 1.25, .35], w, '#2b2b33'); },
    /* TAILOR: a spool and needle */ () => { tube(M, [0, .1, 0], [0, .38, 0], 1.05, 1.05, '#c08a4a', 12); tube(M, [0, .38, 0], [0, 2.1, 0], .78, .78, '#7a2e5d', 12, 0); for (let i = 0; i < 5; i++) torus(M, [0, .55 + i * .35, 0], 'y', .78, .04, '#5a1f44', 10, 4); tube(M, [0, 2.1, 0], [0, 2.38, 0], 1.05, 1.05, '#c08a4a', 12); tube(M, [-1.3, .4, .9], [1.35, 3.3, .9], .07, .02, '#d9dde0', 6, 1); },
    /* DONUTS: a donut */ () => { box(M, -.3, 0, -.3, .3, .3, .3, '#55585c', NY); torus(M, [0, 1.85, 0], 'z', 1.02, .56, '#d99a4e', 14, 8, t => (t < .32 || t > .93) ? '#f48fb1' : null); for (let i = 0; i < 9; i++) { const a = i * .7, r = .8 + (i % 3) * .2; beam(M, [Math.cos(a) * r, 1.85 + Math.sin(a) * r, .5], [Math.cos(a + .18) * r, 1.85 + Math.sin(a + .18) * r, .53], .07, ['#ffffff', '#ffd23f', '#3f9bd9'][i % 3], .07, true); } },
    /* ANTIQUES: a tall clock */ () => { box(M, -.62, .05, -.42, .62, 2.7, .42, '#6b4423', NY); box(M, -.75, 2.7, -.5, .75, 2.95, .5, '#4d2f17'); box(M, -.72, .05, -.48, .72, .35, .48, '#4d2f17', NY); polyO(M, [[-.75, 2.95, .5], [.75, 2.95, .5], [0, 3.45, .5]], '#4d2f17', [0, 2.9, 0]); polyO(M, [[-.75, 2.95, -.5], [.75, 2.95, -.5], [0, 3.45, -.5]], '#4d2f17', [0, 2.9, 0]); polyO(M, [[-.75, 2.95, -.5], [-.75, 2.95, .5], [0, 3.45, .5], [0, 3.45, -.5]], '#5a3a1e', [0, 2.9, 0]); polyO(M, [[.75, 2.95, -.5], [.75, 2.95, .5], [0, 3.45, .5], [0, 3.45, -.5]], '#5a3a1e', [0, 2.9, 0]);
      disc(0, 2.15, .42, .44, '#f6f1e2', .06); beam(M, [0, 2.15, .47], [0, 2.47, .47], .05, '#17171c'); beam(M, [0, 2.15, .47], [.22, 2.05, .47], .05, '#17171c'); box(M, -.36, .55, .42, .36, 1.55, .44, '#2b1a0c', NZ); beam(M, [0, 1.5, .46], [.12, .95, .46], .04, '#d7b23c'); disc(.12, .9, .46, .15, '#d7b23c', .05, 8); },
  ];
  // Draw word i's figure on a short stand at (x, y, z), turned a little so flat ones read from the road.
  return (i, x, y, z, s = 1, turn = .5) => at(x, y, z, 0, () => { box(M, -.5, 0, -.4, .5, .3, .4, '#3a3a3e', NY); at(0, .3, 0, turn, F[i % SHOPS], false, s); });
};

// Floating name tags for named places: a white box with a thick black edge and the HUD's lettering. They face the camera and fade away up close.
export const makeTags = (ctx, group) => {
  const { THREE } = ctx, tags = [];
  const draw = (cv, text) => { const g = cv.getContext('2d'), W = cv.width, H = cv.height, r = 34, bw = W - 16, bh = H - 62; g.clearRect(0, 0, W, H); g.lineJoin = 'round';
    g.beginPath(); g.moveTo(8 + r, 8); g.arcTo(8 + bw, 8, 8 + bw, 8 + bh, r); g.arcTo(8 + bw, 8 + bh, 8, 8 + bh, r); g.lineTo(W / 2 + 34, 8 + bh); g.lineTo(W / 2, H - 8); g.lineTo(W / 2 - 34, 8 + bh); g.arcTo(8, 8 + bh, 8, 8, r); g.arcTo(8, 8, 8 + bw, 8, r); g.closePath();
    g.fillStyle = '#fffdf2'; g.fill(); g.strokeStyle = '#111'; g.lineWidth = 14; g.stroke();
    let px = 112; g.font = `${px}px ${FONT}`; const wd = g.measureText(text).width; if (wd > W - 90) { px *= (W - 90) / wd; g.font = `${px}px ${FONT}`; } g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#16161d'; g.fillText(text, W / 2, 8 + bh / 2 + px * .05); };
  const add = (slug, text, x, y, z) => { const cv = document.createElement('canvas'); cv.width = 64 * Math.max(6, Math.min(12, Math.ceil(text.length * .9 + 2))); cv.height = 224; draw(cv, text);
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, fog: false }), sp = new THREE.Sprite(mat), h = 3.3;
    sp.scale.set(h * cv.width / cv.height, h, 1); sp.center.set(.5, 0); sp.position.set(x, y, z); sp.renderOrder = 5; sp.name = 'tag-' + slug; group.add(sp); tags.push({ slug, text, x, z, sp, cv, tex, h, w: h * cv.width / cv.height });
    document.fonts?.load(`40px ${FONT}`).then(() => { draw(cv, text); tex.needsUpdate = true; }).catch(() => {}); };
  // far away the tag grows a little so it stays readable; inside 34 m it fades, inside 16 m it is gone
  const update = s => { for (const t of tags) { const d = Math.hypot(t.x - s.x, t.z - s.z), a = Math.max(0, Math.min(1, (d - 16) / 18)), far = d > 190, k = 1 + Math.max(0, Math.min(1.5, (d - 40) / 40));
    t.sp.visible = a > .02 && !far; if (t.sp.visible) { t.sp.material.opacity = a; t.sp.scale.set(t.w * k, t.h * k, 1); } } };
  return { add, update, tags };
};
