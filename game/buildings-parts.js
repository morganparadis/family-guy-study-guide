// House parts: walls, roofs, windows, doors, porches, chimneys. All sizes in meters, drawn in the frame the kit is in.
// S holds what the current building needs: P (its colors), fd (how far the foundation goes down), ground(x, z), sol(...), win (which window picture).
import { PX, NX, PY, NY, PZ, NZ, SIDES } from './buildings-kit.js';
export const ST = 2.9; // one story

export const makeParts = (k, atlas) => {
  const { poly, polyO, up, box, panel, beam, blob, at, tint } = k, S = { P: null, fd: 1, ground: () => 0, sol: () => {}, win: 0, r: Math.random, num: 0 };
  const H = Math.PI / 2;
  const front = (z, fn, x = 0, y = 0) => at(x, y, z, 0, fn), back = (z, fn, x = 0, y = 0) => { S.lite = true; try { return at(x, y, z, Math.PI, fn); } finally { S.lite = false; } }; // windows on back walls are built more simply
  const right = (x, fn, z = 0, y = 0) => at(x, y, z, H, fn), left = (x, fn, z = 0, y = 0) => at(x, y, z, -H, fn);

  // A roof plane with thickness: shingles on top, painted underneath, boards on the edges marked 1.
  const slab = (pts, t, edges, rc, under) => {
    const P = S.P, low = pts.map(p => [p[0], p[1] - t, p[2]]), n = pts.length;
    up('shingles', pts, rc || P.roof); polyO('trim', low, under || P.soffit, [low[0][0], low[0][1] + 1e3, low[0][2]]);
    const c = [0, 0, 0]; for (const p of pts) { c[0] += p[0] / n; c[1] += p[1] / n - t / 2; c[2] += p[2] / n; }
    for (let i = 0; i < n; i++) if (edges[i]) { const j = (i + 1) % n; polyO('trim', [low[i], low[j], pts[j], pts[i]], P.trim, c); }
  };
  // December and other holidays: a string of lights from a to b, hanging just under both, and in December a wreath (sky-xmas.js). S.xmas is 0 for none, or 1 to 4 for the kind.
  const strand = (a, b) => { if (!S.xmas) return; const L = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) * k.scale() / .42)), v = S.xmas - 1; poly('xmas', [[a[0], a[1] - .42, a[2]], [b[0], b[1] - .42, b[2]], b, a], null, [[0, v], [L, v], [L, v + .99], [0, v + .99]]); };
  const wreath = (x, y, z, r = .3) => { if (S.xmas && S.wreath) panel('xmas', x - r, y - r, x + r, y + r, z, null, [0, 5, 1, 5.99]); };
  const gutter = (x0, x1, z, y, dir) => { if (dir > 0) strand([x0, y, z + .2], [x1, y, z + .2]); box('trim', x0, y - .17, z, x1, y - .03, z + dir * .16, S.P.gutter, dir > 0 ? NZ : PZ); };
  const down = (x, zw, dir, yTop, ov) => {
    const c = S.P.gutter, zo = zw + dir * (ov + .08), zi = zw + dir * .08, gl = S.ground(x, zw + dir * .3), ye = yTop - Math.max(.25, ov * .7);
    beam('trim', [x, yTop, zo], [x, ye, zi], .1, c); box('trim', x - .05, gl + .14, zi - .05, x + .05, ye + .04, zi + .05, c, SIDES);
    beam('trim', [x, gl + .2, zi], [x, gl + .06, zi + dir * .34], .1, c, .1, true);
  };

  // Gable roof, ridge along x. y is the front eave height, yB the back one, zr where the ridge sits.
  const gable = o => {
    const P = S.P, { x0, x1, z0, z1, y, rise } = o, yB = o.yB ?? y, zr = o.zr ?? (z0 + z1) / 2, yr = y + rise, ov = o.ov ?? .5, r0 = o.rake0 ?? o.rake ?? .4, r1 = o.rake1 ?? o.rake ?? .4, t = o.t ?? .2;
    const sf = (yr - y) / (z1 - zr), sb = (yr - yB) / (zr - z0), yf = y - ov * sf, yb = yB - ov * sb, a = x0 - r0, b = x1 + r1, rc = o.col || P.roof;
    slab([[a, yf, z1 + ov], [b, yf, z1 + ov], [b, yr, zr], [a, yr, zr]], t, [1, o.end1 !== 0, 0, o.end0 !== 0], rc);
    slab([[b, yb, z0 - ov], [a, yb, z0 - ov], [a, yr, zr], [b, yr, zr]], t, [1, o.end0 !== 0, 0, o.end1 !== 0], rc);
    const m = o.gMat || P.gableMat || P.wallMat, c = o.gCol || P.gable || P.wall, lo = Math.min(y, yB), wm = o.wMat || P.wallMat, wc = o.wCol || P.wall;
    if (o.end1 !== 0 && o.end1 !== 2) poly(m, [[x1, lo, z1], [x1, lo, z0], [x1, yB, z0], [x1, yr, zr], [x1, y, z1]], c);
    if (o.end0 !== 0 && o.end0 !== 2) poly(m, [[x0, lo, z0], [x0, lo, z1], [x0, y, z1], [x0, yr, zr], [x0, yB, z0]], c);
    if (y > lo + .01) poly(wm, [[x0, lo, z1], [x1, lo, z1], [x1, y, z1], [x0, y, z1]], wc);
    if (yB > lo + .01) poly(wm, [[x1, lo, z0], [x0, lo, z0], [x0, yB, z0], [x1, yB, z0]], wc);
    if (o.cap !== false) box('shingles', a + .02, yr - .06, zr - .13, b - .02, yr + .06, zr + .13, tint(rc, .8), NY);
    if (o.end1 !== 0) { strand([b + .04, yf, z1 + ov], [b + .04, yr, zr]); strand([b + .04, yr, zr], [b + .04, yb, z0 - ov]); }
    if (o.gut !== false) { gutter(a + .04, b - .04, z1 + ov, yf, 1); if (!o.noBack) gutter(a + .04, b - .04, z0 - ov, yb, -1); }
    if (o.down !== false && o.gut !== false) { if (!o.noFrontDown) down(o.dx1 ?? x1 - .2, z1, 1, yf - .17, ov); if (!o.noBack) down(o.dx0 ?? x0 + .2, z0, -1, yb - .17, ov); }
    return { yr, yf, yb, sf, sb, zr };
  };
  // The same roof turned so its ridge runs front to back (z). ends: e0 is the back gable, e1 the front one.
  const gableZ = o => at(0, 0, 0, -H, () => gable({ ...o, x0: o.z0, x1: o.z1, z0: -o.x1, z1: -o.x0, rake0: o.rake0 ?? o.rake, rake1: o.rake1 ?? o.rake }));

  // Hip roof: four planes meeting on a short ridge along the longer side.
  const hip = o => {
    const P = S.P, { x0, x1, z0, z1, y, rise } = o, ov = o.ov ?? .6, t = o.t ?? .2, rc = o.col || P.roof;
    const turn = (x1 - x0) < (z1 - z0); if (turn) return at(0, 0, 0, -H, () => hip({ ...o, x0: z0, x1: z1, z0: -x1, z1: -x0, down: false }));
    const hd = (z1 - z0) / 2, sl = rise / hd, X0 = x0 - ov, X1 = x1 + ov, Z0 = z0 - ov, Z1 = z1 + ov, ye = y - ov * sl, zm = (z0 + z1) / 2, yr = y + rise, in0 = Math.min(hd + ov, (X1 - X0) / 2), ra = X0 + in0, rb = X1 - in0;
    slab([[X0, ye, Z1], [X1, ye, Z1], [rb, yr, zm], [ra, yr, zm]], t, [1, 0, 0, 0], rc); slab([[X1, ye, Z0], [X0, ye, Z0], [ra, yr, zm], [rb, yr, zm]], t, [1, 0, 0, 0], rc);
    slab([[X1, ye, Z1], [X1, ye, Z0], [rb, yr, zm]], t, [1, 0, 0], rc); slab([[X0, ye, Z0], [X0, ye, Z1], [ra, yr, zm]], t, [1, 0, 0], rc);
    if (rb - ra > .3 && o.cap !== false) box('shingles', ra, yr - .06, zm - .13, rb, yr + .06, zm + .13, tint(rc, .8), NY);
    if (o.gut !== false) { gutter(X0 + .04, X1 - .04, Z1, ye, 1); gutter(X0 + .04, X1 - .04, Z0, ye, -1); }
    if (o.down !== false && o.gut !== false) { down(x1 - .2, z1, 1, ye - .17, ov); down(x0 + .2, z0, -1, ye - .17, ov); }
    return { yr, ye };
  };
  // Gambrel (barn) roof, ridge along x: a steep lower slope and a shallow upper one.
  const gambrel = o => {
    const P = S.P, { x0, x1, z0, z1, y } = o, D = z1 - z0, kx = o.k ?? D * .17, h1 = o.h1 ?? D * .34, h2 = o.h2 ?? D * .15, ov = o.ov ?? .35, r = o.rake ?? .4, t = .2, rc = o.col || P.roof;
    const a = x0 - r, b = x1 + r, zm = (z0 + z1) / 2, sl = h1 / kx, ye = y - ov * sl * .5, y1 = y + h1, yr = y1 + h2;
    slab([[a, ye, z1 + ov * .5], [b, ye, z1 + ov * .5], [b, y1, z1 - kx], [a, y1, z1 - kx]], t, [1, 1, 0, 1], rc); slab([[a, y1, z1 - kx], [b, y1, z1 - kx], [b, yr, zm], [a, yr, zm]], t, [0, 1, 0, 1], rc);
    slab([[b, ye, z0 - ov * .5], [a, ye, z0 - ov * .5], [a, y1, z0 + kx], [b, y1, z0 + kx]], t, [1, 1, 0, 1], rc); slab([[b, y1, z0 + kx], [a, y1, z0 + kx], [a, yr, zm], [b, yr, zm]], t, [0, 1, 0, 1], rc);
    const m = o.gMat || P.gableMat || P.wallMat, c = o.gCol || P.gable || P.wall;
    poly(m, [[x1, y, z1], [x1, y, z0], [x1, y1, z0 + kx], [x1, yr, zm], [x1, y1, z1 - kx]], c); poly(m, [[x0, y, z0], [x0, y, z1], [x0, y1, z1 - kx], [x0, yr, zm], [x0, y1, z0 + kx]], c);
    box('shingles', a + .02, yr - .06, zm - .13, b - .02, yr + .06, zm + .13, tint(rc, .8), NY);
    gutter(a + .04, b - .04, z1 + ov * .5, ye, 1); gutter(a + .04, b - .04, z0 - ov * .5, ye, -1); down(x1 - .2, z1, 1, ye - .17, ov * .5); down(x0 + .2, z0, -1, ye - .17, ov * .5);
    return { y1, yr, kx };
  };
  // Four-sided pointed roof for towers and cupolas.
  const spire = (x0, x1, z0, z1, y, rise, ov, rc) => {
    const X0 = x0 - ov, X1 = x1 + ov, Z0 = z0 - ov, Z1 = z1 + ov, top = [(x0 + x1) / 2, y + rise, (z0 + z1) / 2], ye = y - .12;
    slab([[X0, ye, Z1], [X1, ye, Z1], top], .16, [1, 0, 0], rc); slab([[X1, ye, Z1], [X1, ye, Z0], top], .16, [1, 0, 0], rc); slab([[X1, ye, Z0], [X0, ye, Z0], top], .16, [1, 0, 0], rc); slab([[X0, ye, Z0], [X0, ye, Z1], top], .16, [1, 0, 0], rc);
  };

  // Walls of one block, with foundation, corner boards, and the board along the bottom.
  const ring = (x0, x1, z0, z1, ya, yb, e, c, m = 'trim') => box(m, x0 - e, ya, z0 - e, x1 + e, yb, z1 + e, c);
  const body = (x0, x1, z0, z1, h, o = {}) => {
    const P = S.P, m = o.mat || P.wallMat, c = o.col || P.wall, y0 = o.y0 ?? 0, boards = o.boards ?? (m === 'siding');
    box(m, x0, y0, z0, x1, h, z1, c, SIDES | (o.skip || 0));
    if (!o.noFound) box(P.foundMat, x0 + .05, y0 - (o.fd ?? S.fd), z0 + .05, x1 - .05, y0, z1 - .05, P.found, SIDES | (o.skip || 0));
    if (boards) { if (!o.noTable) ring(x0, x1, z0, z1, y0 - .03, y0 + .17, .04, P.trim);
      for (const [x, z] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) box('trim', x - .035 - (x === x0 ? 0 : .14), y0 + .17, z - .035 - (z === z0 ? 0 : .14), x + .035 + (x === x0 ? .14 : 0), h, z + .035 + (z === z0 ? .14 : 0), P.trim, SIDES); }
    if (o.frieze) ring(x0, x1, z0, z1, h - .28, h, .035, P.trim);
    if (o.solid !== false) S.sol(x0, x1, z0, z1, h);
  };

  // Window on the wall the frame faces: x is its center, y its sill.
  const win = (x, y, w = .95, h = 1.5, o = {}) => {
    const P = S.P, c = o.c ?? .13, zf = .1, n = o.n || 1, x0 = x - w / 2, x1 = x + w / 2, tc = o.trim || P.trim, pw = (w - (n - 1) * .1) / n, m = o.lit ? 'windowLit' : 'window' + S.win;
    if (S.lite && !o.shut) { box('trim', x0 - c, y, 0, x1 + c, y + h + c, .06, tc, NZ); for (let i = 0; i < n; i++) { const a = x0 + i * (pw + .1); panel(m, a, y, a + pw, y + h, .07); } box('trim', x0 - c - .05, y - .12, 0, x1 + c + .05, y, .16, tc, NZ); return; }
    for (let i = 0; i < n; i++) { const a = x0 + i * (pw + .1); panel(m, a, y, a + pw, y + h, .03); if (i) box('trim', a - .1, y, 0, a, y + h, .08, tc, NZ | SIDES); }
    box('trim', x0 - c - (o.head ? .06 : 0), y + h, 0, x1 + c + (o.head ? .06 : 0), y + h + c * (o.head ? 1.5 : 1), zf + (o.head ? .05 : 0), tc, NZ);
    box('trim', x0 - c, y, 0, x0, y + h, zf, tc, NZ | SIDES); box('trim', x1, y, 0, x1 + c, y + h, zf, tc, NZ | SIDES);
    box('trim', x0 - c - .05, y - .12, 0, x1 + c + .05, y, .18, tc, NZ);
    if (o.shut) { const sw = o.sw ?? Math.min(.36, w / 2), sc = o.shut === true ? P.shut : o.shut;
      box('trim', x0 - c - sw, y, 0, x0 - c, y + h, .055, sc, NZ | PX); box('trim', x1 + c, y, 0, x1 + c + sw, y + h, .055, sc, NZ | NX); }
    if (o.box) { box('wood', x0 - .05, y - .42, 0, x1 + .05, y - .12, .3, o.box, NZ | PY); for (let i = 0; i < 3; i++) blob('leaves', x0 + w * (i + .5) / 3, y - .12, .16, w / 5, .2, .15, ['#e84a6a', '#ffd23f', '#6fbf4a'][i % 3], 5, x + i); }
  };
  const wins = (xs, y, w, h, o) => xs.forEach(x => win(x, y, w, h, o));

  const lamp = (x, y) => { box('trim', x - .1, y + .22, 0, x + .1, y + .28, .25, '#2a2a2e', NZ); box('trim', x - .075, y, .06, x + .075, y + .22, .21, '#fff1b0', PY); };
  const number = (x, y, n) => { const d = String(n), w = .14, W = d.length * w + .1; box('trim', x - W / 2, y - .14, 0, x + W / 2, y + .14, .03, '#1d1d22', NZ);
    [...d].forEach((ch, i) => { const j = k.flipped() ? d.length - 1 - i : i; panel('decal', x - W / 2 + .05 + j * w, y - .1, x - W / 2 + .05 + (j + 1) * w, y + .1, .05, null, atlas.digit(+ch)); }); };

  // Door at floor level: x is its center.
  const door = (x, o = {}) => {
    const P = S.P, w = o.w || 1.05, h = o.h || 2.15, c = .16, zf = .11, tc = o.trim || P.trim, x0 = x - w / 2, x1 = x + w / 2, y0 = o.y || 0, y1 = y0 + h; let ht = y1, ex = 0;
    panel(o.m || 'door' + P.doorI, x0, y0, x1, y1, .03); if (!S.lite) wreath(x, y0 + h * .68, .13);
    if (o.side) { ex = .34 + c; for (const s of [-1, 1]) { const a = s < 0 ? x0 - c - .34 : x1 + c; panel('window' + S.win, a, y0 + .95, a + .34, y1, .03, null, [.1, .1, .4, .9]); box('trim', a, y0, 0, a + .34, y0 + .95, .07, tc, NZ | NY); } }
    if (o.transom) { panel('window' + S.win, x0, y1 + c * .6, x1, y1 + c * .6 + .36, .03, null, [.08, .56, .92, .9]); box('trim', x0 - c, y1, 0, x1 + c, y1 + c * .6, zf, tc, NZ | NY); ht = y1 + c * .6 + .36; }
    for (const a of ex ? [x0 - c - ex, x0 - c, x1, x1 + ex] : [x0 - c, x1]) box('trim', a, y0, 0, a + c, ht, zf, tc, NZ | SIDES);
    box('trim', x0 - c - ex - .05, ht, 0, x1 + c + ex + .05, ht + c * 1.2, zf + .04, tc, NZ);
    if (o.ped) { const a = x0 - c - ex - .16, b = x1 + c + ex + .16, yb = ht + c * 1.2, yt = yb + (b - a) * .24, zp = zf + .1, ref = [x, yb + .1, zp / 2];
      polyO('trim', [[a, yb, zp], [b, yb, zp], [x, yt, zp]], tc, ref); polyO('trim', [[a, yb, zp], [x, yt, zp], [x, yt, 0], [a, yb, 0]], tint(tc, .9), ref); polyO('trim', [[x, yt, zp], [b, yb, zp], [b, yb, 0], [x, yt, 0]], tint(tc, .9), ref); polyO('trim', [[a, yb, 0], [b, yb, 0], [b, yb, zp], [a, yb, zp]], tc, ref); }
    if (o.storm) { const sc = '#d9dde0'; for (const [a, b, e, f] of [[x0, y0, x0 + .09, y1], [x1 - .09, y0, x1, y1], [x0 + .09, y1 - .09, x1 - .09, y1], [x0 + .09, y0, x1 - .09, y0 + .5], [x0 + .09, y0 + 1.02, x1 - .09, y0 + 1.1]]) box('trim', a, b, .04, e, f, .075, sc, NZ);
      panel('glass', x0 + .09, y0 + .5, x1 - .09, y1 - .09, .06); }
    box('concrete', x0 - c - ex, y0 - .06, 0, x1 + c + ex, y0, .2, '#b9b4aa', NZ | NY);
    if (o.num) number(x1 + c + ex + .34, y0 + 1.62, o.num);
    if (o.lamp !== false) lamp(x0 - c - ex - .3, y0 + 1.72);
    return ht + c * 1.2;
  };
  const garageDoor = (x, y0, w = 2.6, h = 2.15, o = {}) => {
    const P = S.P, c = .15, x0 = x - w / 2, x1 = x + w / 2, tc = P.trim;
    panel('garage', x0, y0, x1, y0 + h, .04, P.garage);
    box('trim', x0 - c, y0, 0, x0, y0 + h, .1, tc, NZ | SIDES); box('trim', x1, y0, 0, x1 + c, y0 + h, .1, tc, NZ | SIDES); box('trim', x0 - c - .04, y0 + h, 0, x1 + c + .04, y0 + h + c * 1.2, .13, tc, NZ);
    if (o.lamp !== false) lamp(x, y0 + h + c * 1.2 + .12);
  };

  // Chimney: a brick stack from y0 to y1 with a cap and flue pots. wide and ys give it a broad shoulder below.
  const chimney = (x0, x1, z0, z1, y0, y1, o = {}) => {
    const P = S.P, c = P.brick;
    if (o.wide) { box('brick', x0 - o.wx, y0, z0 - o.wide, x1 + o.wx, o.ys, z1 + o.wide, c, NY); const ref = [(x0 + x1) / 2, o.ys, (z0 + z1) / 2], ys = o.ys, yt = ys + o.wide * 1.2;
      for (const [za, zb] of [[z0 - o.wide, z0], [z1 + o.wide, z1]]) { polyO('brick', [[x0 - o.wx, ys, za], [x1 + o.wx, ys, za], [x1, yt, zb], [x0, yt, zb]], tint(c, .9), [ref[0], ys - 1, ref[2]]); }
      box('brick', x0, ys, z0, x1, y1, z1, c, SIDES); if (o.solid !== false) S.sol(x0 - o.wx, x1 + o.wx, z0 - o.wide, z1 + o.wide, y1); }
    else box('brick', x0, y0, z0, x1, y1, z1, c, SIDES);
    box('brick', x0 - .07, y1 - .32, z0 - .07, x1 + .07, y1 - .2, z1 + .07, tint(c, .85)); box('concrete', x0 - .1, y1, z0 - .1, x1 + .1, y1 + .12, z1 + .1, '#c9c5bb');
    const n = (x1 - x0 > 1.1 || z1 - z0 > 1.1) ? 2 : 1, lx = x1 - x0 >= z1 - z0;
    for (let i = 0; i < n; i++) { const t = (i + .5) / n, cx = lx ? x0 + (x1 - x0) * t : (x0 + x1) / 2, cz = lx ? (z0 + z1) / 2 : z0 + (z1 - z0) * t; box('trim', cx - .17, y1 + .12, cz - .17, cx + .17, y1 + .42, cz + .17, i ? '#b5633f' : '#3a3632', NY); }
  };

  // Steps going down toward +z from (x, z) at height yTop until they meet the ground. Returns where they end.
  const steps = (x, z, w, yTop, o = {}) => {
    const run = o.run || .32, m = o.mat || 'concrete', c = o.col || '#c4c0b6'; let n = 1, gl = 0;
    for (let i = 0; i < 4; i++) { gl = S.ground(x, z + run * n); n = Math.max(1, Math.min(10, Math.ceil((yTop - gl) / .2 - .15))); }
    const rise = (yTop - gl) / n;
    for (let i = 1; i < n; i++) box(m, x - w / 2, gl - .3, z + (i - 1) * run, x + w / 2, yTop - i * rise, z + i * run + (m === 'concrete' ? 0 : .03), c, NZ | NY);
    const ze = z + (n - 1) * run;
    if (o.rails && n > 2) for (const s of [-1, 1]) { const rx = x + s * (w / 2 - .06); beam('trim', [rx, yTop + .9, z], [rx, gl + rise + .9, ze], .08, S.P.trim, .07); box('trim', rx - .05, gl, ze - .05, rx + .05, gl + rise + .95, ze + .05, S.P.trim, NY);
      for (let i = 1; i < n - 1; i += 1) { const zz = z + (i - .5) * run; box('trim', rx - .025, yTop - i * rise, zz - .025, rx + .025, yTop + .9 - (i - .5) * rise, zz + .025, S.P.trim, SIDES); } }
    return { x, z: ze, y: gl, n };
  };
  // A ground strip that follows the land: front walks and yard paths.
  const walk = (pts, w, m = 'path', c = '#cfc9bb', lift = .05) => {
    const P = []; for (let i = 0; i < pts.length - 1; i++) { const [ax, az] = pts[i], [bx, bz] = pts[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 1.6)); for (let j = i ? 1 : 0; j <= n; j++) P.push([ax + (bx - ax) * j / n, az + (bz - az) * j / n]); }
    for (let i = 0; i < P.length - 1; i++) { const [ax, az] = P[i], [bx, bz] = P[i + 1], l = Math.hypot(bx - ax, bz - az) || 1, nx = (bz - az) / l * w / 2, nz = -(bx - ax) / l * w / 2, q = (x, z) => [x, S.ground(x, z) + lift, z];
      up(m, [q(ax - nx, az - nz), q(ax + nx, az + nz), q(bx + nx, bz + nz), q(bx - nx, bz - nz)], c); }
  };
  // Porch railing from a to b with balusters painted on a see-through strip.
  const rail = (ax, az, bx, bz, y, o = {}) => {
    const P = S.P, c = o.col || P.trim, h = o.h || .92, l = Math.hypot(bx - ax, bz - az); if (l < .3) return;
    beam('trim', [ax, y + h, az], [bx, y + h, bz], .12, c, .08); beam('trim', [ax, y + .13, az], [bx, y + .13, bz], .08, c, .07);
    const u = Math.max(1, Math.round(l * 1.4)); poly('rail', [[ax, y + .13, az], [bx, y + .13, bz], [bx, y + h, bz], [ax, y + h, az]], c, [[0, .02], [u, .02], [u, .48], [0, .48]]);
  };
  const post = (x, z, y0, y1, o = {}) => {
    const P = S.P, c = o.col || P.trim, w = o.w || .22;
    if (o.pier) { box(o.pierMat || 'brick', x - .32, y0, z - .32, x + .32, y0 + o.pier, z + .32, o.pierCol || P.brick, NY); box('concrete', x - .35, y0 + o.pier, z - .35, x + .35, y0 + o.pier + .09, z + .35, '#cbc6bb'); y0 += o.pier + .09; }
    box('trim', x - w / 2, y0, z - w / 2, x + w / 2, y1, z + w / 2, c, SIDES);
    box('trim', x - w / 2 - .05, y0, z - w / 2 - .05, x + w / 2 + .05, y0 + .2, z + w / 2 + .05, c, NY); box('trim', x - w / 2 - .05, y1 - .14, z - w / 2 - .05, x + w / 2 + .05, y1, z + w / 2 + .05, c, PY);
    if (o.brackets) for (const s of [-1, 1]) beam('trim', [x + s * .1, y1 - .55, z], [x + s * .55, y1 - .12, z], .07, c, .07);
  };
  // Porch against the wall at z0, out to z1. roof: 'shed' | 'flat' | 'gable' | 'none'. xs: where the posts stand. gap [a, b]: the opening for the steps.
  const porch = o => {
    const P = S.P, { x0, x1, z0, z1 } = o, dy = o.deck ?? -.1, by = o.beam ?? 2.45, xs = o.xs || [x0 + .2, x1 - .2], gap = o.gap || [0, 0], dc = o.deckCol || P.deck, zp = z1 - .2;
    const gl = Math.min(S.ground(x0, z1), S.ground(x1, z1), S.ground((x0 + x1) / 2, z1));
    box('planks', x0, dy - .2, z0, x1, dy, z1, dc, NZ | NY); box('trim', x0 + .1, Math.min(gl - .3, dy - .5), z0, x1 - .1, dy - .2, z1 - .1, tint(P.trim, .62), NZ | SIDES);
    for (const x of [x0 + .2, x1 - .2]) box(o.pierMat || 'brick', x - .22, Math.min(gl - .3, dy - .5), zp - .2, x + .22, dy - .2, z1 + .02, P.brick, SIDES);
    if (o.roof !== 'none') {
      for (const x of xs) post(x, zp, dy, by, o.post);
      box('trim', x0, by, zp - .13, x1, by + .3, zp + .13, P.trim, 0); for (const x of [x0 + .13, x1 - .13]) if (!o.open?.includes(x < (x0 + x1) / 2 ? 'l' : 'r')) box('trim', x - .13, by, z0, x + .13, by + .3, zp - .13, P.trim, NZ | PZ);
      const yt = by + .3, ov = o.ov ?? .35;
      if (o.roof === 'flat') { slab([[x0 - ov, yt + .12, z1 + ov], [x1 + ov, yt + .12, z1 + ov], [x1 + ov, yt + .2, z0], [x0 - ov, yt + .2, z0]], .12, [1, 1, 0, 1], o.roofCol || '#8d9296'); box('trim', x0 - ov + .06, yt - .0, z0, x1 + ov - .06, yt + .09, z1 + ov - .06, P.trim, NZ | PY);
        if (o.deckRail) { rail(x0 - ov + .12, z1 + ov - .12, x1 + ov - .12, z1 + ov - .12, yt + .12, { h: .7 }); rail(x0 - ov + .12, z0, x0 - ov + .12, z1 + ov - .12, yt + .12, { h: .7 }); rail(x1 + ov - .12, z0, x1 + ov - .12, z1 + ov - .12, yt + .12, { h: .7 }); for (const x of [x0 - ov + .12, x1 + ov - .12]) box('trim', x - .09, yt + .12, z1 + ov - .21, x + .09, yt + .95, z1 + ov - .03, P.trim, NY); } }
      else if (o.roof === 'gable') { const g = gableZ({ x0: x0, x1: x1, z0: z0, z1: z1, y: yt, rise: o.rise ?? (x1 - x0) * .3, ov: .25, rake0: 0, rake1: .35, end0: 0, gut: false, col: o.roofCol, gMat: 'trim', gCol: P.trim, cap: false }); }
      else if (o.roof !== 'main') { const rise = o.rise ?? (z1 - z0) * .28, a = x0 - ov, b = x1 + ov, ze = z1 + ov, ye = yt - ov * .28 + .08;
        slab([[a, ye, ze], [b, ye, ze], [b, yt + rise, z0], [a, yt + rise, z0]], .16, [1, 1, 0, 1], o.roofCol);
        for (const [x, s] of [[x0, -1], [x1, 1]]) polyO(P.wallMat, [[x, yt, z0], [x, yt, z1 - .07], [x, yt + rise * .98 - .16, z0]], P.gable || P.wall, [x - s, yt, z0]);
        if (o.gut !== false) gutter(a + .04, b - .04, ze, ye, 1); }
    }
    if (o.rail !== false) { const y = dy, seg = [x0 + .2, ...xs.filter(x => x > x0 + .3 && x < x1 - .3), x1 - .2];
      if (o.wallRail) { for (let i = 0; i < seg.length - 1; i++) { const a = seg[i], b = seg[i + 1]; if (b <= gap[0] + .05 || a >= gap[1] - .05) box(P.wallMat, a, y, zp - .1, b, y + .8, zp + .1, P.wall, 0), box('trim', a - .02, y + .8, zp - .14, b + .02, y + .87, zp + .14, P.trim); }
        for (const x of [x0 + .1, x1 - .1]) { box(P.wallMat, x - .1, y, z0, x + .1, y + .8, zp - .1, P.wall, NZ); box('trim', x - .14, y + .8, z0, x + .14, y + .87, zp + .1, P.trim, NZ); } }
      else { for (let i = 0; i < seg.length - 1; i++) { const a = seg[i], b = seg[i + 1]; if (b <= gap[0] + .05 || a >= gap[1] - .05) rail(a, zp, b, zp, y); else { if (gap[0] - a > .5) { rail(a, zp, gap[0], zp, y); box('trim', gap[0] - .07, y, zp - .07, gap[0] + .07, y + 1, zp + .07, P.trim, NY); } if (b - gap[1] > .5) { rail(gap[1], zp, b, zp, y); box('trim', gap[1] - .07, y, zp - .07, gap[1] + .07, y + 1, zp + .07, P.trim, NY); } } }
        if (!o.open?.includes('l')) rail(x0 + .2, z0, x0 + .2, zp, y); if (!o.open?.includes('r')) rail(x1 - .2, z0, x1 - .2, zp, y); } }
    let end = null; if (gap[1] > gap[0]) end = steps((gap[0] + gap[1]) / 2, z1, gap[1] - gap[0] - .1, dy, { mat: o.stepMat || 'planks', col: o.stepMat ? undefined : dc, rails: o.stepRails });
    if (o.solid !== false) S.sol(x0, x1, z0, z1, by);
    return end;
  };
  // A small landing with steps, for doors with no porch.
  const stoop = (x, z, w, d, o = {}) => { box('concrete', x - w / 2, S.ground(x, z + d) - .3, z, x + w / 2, -.08, z + d, '#c4c0b6', NZ | NY); const e = steps(x, z + d, w - (o.inset ?? .0), -.08, o);
    if (o.rails) for (const s of [-1, 1]) { const rx = x + s * (w / 2 - .06); for (const zz of [z + .08, z + d - .06]) box('trim', rx - .03, -.08, zz - .03, rx + .03, .85, zz + .03, '#26262b', NY); beam('trim', [rx, .85, z], [rx, .85, z + d], .06, '#26262b', .05); }
    return e; };

  // Dormer with its own little gable, sitting on a front roof slope. zf is its face, yb the window sill, len how far it runs back.
  const dormer = (x, zf, yb, o = {}) => {
    const P = S.P, w = o.w || 1.5, hw = o.h || 1.25, len = o.len || 2, rise = o.rise ?? w * .38, x0 = x - w / 2, x1 = x + w / 2, yt = yb + hw + .25;
    box(P.wallMat, x0, yb - .5, zf - len, x1, yt, zf, P.wall, NZ | SIDES); box('trim', x0 - .03, yb - .5, zf - .12, x0 + .1, yt, zf + .03, P.trim, SIDES | NZ); box('trim', x1 - .1, yb - .5, zf - .12, x1 + .03, yt, zf + .03, P.trim, SIDES | NZ);
    front(zf, () => win(x, yb, w - .56, hw, o.win));
    if (o.shed) slab([[x0 - .2, yt - .05, zf + .3], [x1 + .2, yt - .05, zf + .3], [x1 + .2, yt + len * o.shed, zf - len], [x0 - .2, yt + len * o.shed, zf - len]], .14, [1, 1, 0, 1]);
    else if (o.hip) { at(0, 0, 0, 0, () => { const ov = .25, a = x0 - ov, b = x1 + ov, ze = zf + ov, ye = yt - .08, yr = yt + rise; slab([[a, ye, ze], [b, ye, ze], [x, yr, zf - w / 2]], .14, [1, 0, 0]); slab([[b, ye, ze], [b, ye, zf - len], [x, yr, zf - len], [x, yr, zf - w / 2]], .14, [1, 0, 0, 0]); slab([[a, ye, zf - len], [a, ye, ze], [x, yr, zf - w / 2], [x, yr, zf - len]], .14, [1, 0, 0, 0]); }); }
    else gableZ({ x0, x1, z0: zf - len, z1: zf, y: yt, rise, ov: .22, rake0: 0, rake1: .28, end0: 0, gut: false, t: .14, cap: false });
  };
  // Three-sided bay window on the wall the frame faces.
  const bay = (x, w, y0, h, o = {}) => {
    const P = S.P, d = o.d || .8, a = [x - w / 2, 0], b = [x - w / 2 + d, d], c = [x + w / 2 - d, d], e = [x + w / 2, 0], pts = [a, b, c, e], ref = [x, y0 + h / 2, 0], yb = y0 - (o.skirt ?? .55), yt = y0 + h + .3;
    for (let i = 0; i < 3; i++) { const p = pts[i], q = pts[i + 1], l = Math.hypot(q[0] - p[0], q[1] - p[1]), ang = Math.atan2(-(q[1] - p[1]), q[0] - p[0]);
      at((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, ang, () => { poly(P.wallMat, [[-l / 2, yb, 0], [l / 2, yb, 0], [l / 2, yt, 0], [-l / 2, yt, 0]], o.col || P.wall); win(0, y0, l - (i === 1 ? .6 : .42), h, { c: .1, n: i === 1 && l > 1.9 ? 2 : 1 });
        box('trim', -l / 2 - .02, yb, -.05, -l / 2 + .08, yt, .03, P.trim, SIDES | NZ); box('trim', l / 2 - .08, yb, -.05, l / 2 + .02, yt, .03, P.trim, SIDES | NZ); box('trim', -l / 2, yt - .2, 0, l / 2, yt, .035, P.trim, NZ | PX | NX); }); }
    polyO('trim', pts.map(p => [p[0], yb, p[1]]), P.soffit, [x, yb + 1, d / 2]);
    if (o.toGround) { for (let i = 0; i < 3; i++) { const p = pts[i], q = pts[i + 1]; polyO(P.foundMat, [[p[0], yb - S.fd, p[1]], [q[0], yb - S.fd, q[1]], [q[0], yb, q[1]], [p[0], yb, p[1]]], P.found, ref); } }
    else for (const s of [-1, 1]) beam('trim', [x + s * (w / 2 - d - .1), yb, d - .1], [x + s * (w / 2 - d - .1), yb - .45, 0], .1, P.trim, .1);
    const g = .18, rr = o.rise ?? .55, A = [a[0] - g, yt, 0], B = [b[0] - g * .5, yt, d + g], C = [c[0] + g * .5, yt, d + g], E = [e[0] + g, yt, 0], At = [a[0] + .1, yt + rr, 0], Bt = [b[0], yt + rr, .12], Ct = [c[0], yt + rr, .12], Et = [e[0] - .1, yt + rr, 0], rc = o.roofCol || P.roof, r2 = [x, yt - 1, d / 3];
    polyO('shingles', [A, B, Bt, At], rc, r2); polyO('shingles', [B, C, Ct, Bt], rc, r2); polyO('shingles', [C, E, Et, Ct], rc, r2); polyO('shingles', [At, Bt, Ct, Et], rc, r2); polyO('trim', [A, B, C, E], P.soffit, [x, yt + 1, d / 2]);
  };
  const vent = (x, y, w = .5, h = .7) => { box('trim', x - w / 2 - .07, y - .07, 0, x + w / 2 + .07, y + h + .07, .06, S.P.trim, NZ); panel('decal', x - w / 2, y, x + w / 2, y + h, .08, null, atlas.vent); };
  const antenna = (x, y, z) => { const c = '#9aa0a6'; beam('trim', [x, y, z], [x, y + 2.3, z], .06, c); for (let i = 0; i < 4; i++) beam('trim', [x - .55 + i * .09, y + 2.2 - i * .28, z], [x + .55 - i * .09, y + 2.2 - i * .28, z], .04, c); beam('trim', [x, y + 1.25, z - .4], [x, y + 2.25, z + .4], .04, c); };
  const stack = (x, y, z) => { box('trim', x - .06, y - .3, z - .06, x + .06, y + .45, z + .06, '#55585c', NY); };
  const roofVent = (x, y, z) => { box('trim', x - .22, y - .2, z - .22, x + .22, y + .16, z + .22, '#6a6d70', NY); box('trim', x - .28, y + .16, z - .28, x + .28, y + .22, z + .28, '#55585c'); };
  const acUnit = (x, z) => { const g = S.ground(x, z); box('concrete', x - .5, g, z - .5, x + .5, g + .08, z + .5, '#bdb9b0', NY); box('trim', x - .42, g + .08, z - .42, x + .42, g + .85, z + .42, '#aab0b3', NY); box('trim', x - .3, g + .85, z - .3, x + .3, g + .88, z + .3, '#3c3f42', NY); };
  const bush = (x, z, r = .6, c = '#ffffff', hgt = 1) => { const g = S.ground(x, z); k.ball('leaves', x, g + r * .45 * hgt, z, r, r * .9 * hgt, r, c, 5, x * 3.1 + z); };
  const bulkhead = (x, z, dir = 1) => { const g = S.ground(x, z); polyO('trim', [[x - .7, g + .9, z], [x + .7, g + .9, z], [x + .7, g + .25, z + dir * 1.5], [x - .7, g + .25, z + dir * 1.5]], '#5d6f62', [x, g - 2, z + dir * .7]); for (const s of [-1, 1]) polyO('concrete', [[x + s * .7, g - .2, z], [x + s * .7, g + .9, z], [x + s * .7, g + .25, z + dir * 1.5], [x + s * .7, g - .2, z + dir * 1.5]], '#bdb9b0', [x, g, z + dir * .7]);
    polyO('concrete', [[x - .7, g - .2, z + dir * 1.5], [x + .7, g - .2, z + dir * 1.5], [x + .7, g + .25, z + dir * 1.5], [x - .7, g + .25, z + dir * 1.5]], '#bdb9b0', [x, g, z]); };

  return { S, strand, wreath, front, back, right, left, slab, gutter, down, gable, gableZ, hip, gambrel, spire, ring, body, win, wins, lamp, number, door, garageDoor, chimney, steps, walk, rail, post, porch, stoop, dormer, bay, vent, antenna, stack, roofVent, acUnit, bush, bulkhead, H };
};
