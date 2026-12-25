// The house designs: ten original New England types, the five best-known homes on Spooner Street, and a detached garage. Each returns its footprint b = [x0, x1, z0, z1]
// and a build() that draws it around its own origin with the front toward +z. The driveway side is always +x; the town mirrors houses as needed.
// 'att' designs have a garage built in: gx, gz say where its door is so it can meet the end of the driveway.
import { PX, NX, PY, NY, PZ, NZ, SIDES } from './buildings-kit.js';
import { ST } from './buildings-parts.js';

export const makeHouses = (k, p) => {
  const { S, front, back, right, left, body, gable, gableZ, hip, gambrel, spire, ring, win, wins, door, garageDoor, porch, stoop, chimney, dormer, bay, vent, antenna, stack, roofVent, acUnit, bush, bulkhead, post, rail, slab, steps, lamp } = p;
  const { box, beam, poly, polyO, at, tint, blob } = k;
  const GREENS = ['#ffffff', '#d9f0c0', '#b8dca0', '#f0f0c8'];
  const bushes = (xs, z, r = .62) => xs.forEach((x, i) => bush(x, z, r * (.85 + .3 * S.r()), GREENS[(i + (S.num | 0)) % 4], .8 + S.r() * .5));
  const roofBits = (x, y, z) => { const r = S.r(); if (r < .3) antenna(x, y, z); else if (r < .65) roofVent(x + .5, y - .5, z - .7); stack(x - 1.6, y - .45, z - .6); };
  const backDoor = (x, z, o = {}) => back(z, () => { door(x, { m: 'door' + ((S.P.doorI + 2) % 6), ...o }); stoop(x, 0, 1.7, .9, { rails: S.r() < .5 }); });
  const cornerBoards = (x0, x1, z, ya, yb) => { for (const x of [x0, x1]) box('trim', x - (x === x0 ? .035 : .175), ya, z - .175, x + (x === x0 ? .175 : .035), yb, z + .035, S.P.trim, SIDES); };

  const T = {};
  // Cape: a story and a half under one steep roof, with dormers.
  T.cape = r => { const w = 10.8, d = 7.8, hw = w / 2, hd = d / 2, rise = 3.75, por = r() < .45, endCh = r() < .55, three = r() < .3, storm = r() < .5;
    return { b: [-hw - .6, hw + .5, -hd - 1.5, hd + 2.6], build() {
      body(-hw, hw, -hd, hd, ST, { frieze: true }); const g = gable({ x0: -hw, x1: hw, z0: -hd, z1: hd, y: ST, rise }); let end;
      front(hd, () => { wins([-4.1, -2.15, 2.15, 4.1], .85, .9, 1.45, { shut: true }); door(0, { ped: !por, num: S.num, storm }); });
      if (por) end = porch({ x0: -1.35, x1: 1.35, z0: hd, z1: hd + 1.5, xs: [-1.12, 1.12], gap: [-.95, .95], roof: 'gable', rail: false, beam: 2.55, rise: .75 });
      else end = stoop(0, hd, 2.1, 1.1, { rails: true });
      for (const x of three ? [-3.2, 0, 3.2] : [-2.6, 2.6]) dormer(x, hd - .75, ST + .82, { len: 2.5 });
      right(hw, () => { wins([-1.9, 1.9], .85, .9, 1.45); win(0, ST + .8, .9, 1.3); vent(0, ST + 2.6, .4, .5); });
      left(-hw, () => { if (endCh) { wins([-2.3, 2.3], .85, .9, 1.45); wins([-1.6, 1.6], ST + .8, .75, 1.1); } else { wins([-1.9, 1.9], .85, .9, 1.45); win(0, ST + .8, .9, 1.3); vent(0, ST + 2.6, .4, .5); } });
      if (endCh) chimney(-hw - .5, -hw, -.55, .55, -S.fd, g.yr + 1, { wide: .35, wx: 0, ys: ST + .5 }); else chimney(.6, 1.6, -.45, .45, g.yr - 1.2, g.yr + .95);
      back(-hd, () => { wins([-3.6, 3.6], .85, .9, 1.45); win(-.6, 1.25, .8, 1.05); }); backDoor(1.5, -hd);
      bushes([-4.1, -2.2, 2.2, 4.1], hd + .75); roofBits(-2.5, g.yr, 0); if (r() < .6) bulkhead(-3, -hd, -1);
      return end; } }; };

  // Colonial: two full stories, five windows across, the door dead center.
  T.colonial = (r, W = 99) => { const w = 11.8, d = 8.2, hw = w / 2, hd = d / 2, h = ST * 2, por = r() < .6, two = r() < .55, sun = r() < .5 && W >= 15.4, rail2 = r() < .5;
    return { b: [-hw - (sun ? 3.5 : .6), hw + .6, -hd - 1.5, hd + 2.9], build() {
      body(-hw, hw, -hd, hd, h, { frieze: true }); const g = gable({ x0: -hw, x1: hw, z0: -hd, z1: hd, y: h, rise: 2.7 }); let end;
      front(hd, () => { wins([-4.3, -2.3, 2.3, 4.3], .8, .95, 1.6, { shut: true, head: true }); wins([-4.3, -2.3, 0, 2.3, 4.3], ST + .75, .95, 1.45, { shut: true }); door(0, { side: true, ped: !por, num: S.num }); });
      if (por) end = porch({ x0: -1.75, x1: 1.75, z0: hd, z1: hd + 1.6, xs: [-1.5, 1.5], gap: [-1.2, 1.2], roof: 'flat', deckRail: rail2, rail: false, beam: 2.75, post: { w: .3 }, stepMat: 'concrete', deckCol: '#c9c5bb' });
      else end = stoop(0, hd, 2.6, 1.2, { rails: true });
      for (const f of [right, left]) f(f === right ? hw : -hw, () => { const xs = two || f === left && sun ? [-2.2, 2.2] : [-2, 2]; if (!(f === left && sun)) wins(xs, .8, .95, 1.6); wins(xs, ST + .75, .95, 1.45); if (two) wins([-1.5, 1.5], h + .5, .6, .8); else { win(0, h + .55, .8, 1.05); } });
      if (two) for (const s of [-1, 1]) chimney(s * hw - (s < 0 ? .5 : 0), s * hw + (s > 0 ? .5 : 0), -.6, .6, -S.fd, g.yr + 1.1, { wide: .3, wx: 0, ys: h - .4, solid: !(s < 0 && sun) });
      else chimney(-.9, .9, -.55, .55, g.yr - 1.2, g.yr + 1.1);
      if (sun) { const x0 = -hw - 3.2, x1 = -hw, z0 = -2.3, z1 = 2.3, hh = 2.7; body(x0, x1, z0, z1, hh, { skip: PX }); ring(x0, x1 - .1, z0, z1, hh, hh + .3, .25, S.P.trim); box('trim', x0 - .2, hh + .3, z0 - .2, x1, hh + .34, z1 + .2, '#8d9296', NY);
        front(z1, () => wins([x0 + 1.0, x0 + 2.25], .55, .95, 1.75, { c: .1 })); left(x0, () => wins([-1.35, 0, 1.35], .55, .95, 1.75, { c: .1 })); back(z0, () => wins([-x0 - 1.0, -x0 - 2.25], .55, .95, 1.75, { c: .1 })); bushes([x0 + .6, x0 + 2.4], z1 + .7); }
      back(-hd, () => { wins([-4.2, -1.6, 4.2], .8, .95, 1.6); wins([-4.2, -1.4, 1.4, 4.2], ST + .75, .95, 1.45); }); backDoor(-1.6, -hd);
      bushes([-4.3, -2.6, 2.6, 4.3], hd + .8, .7); roofBits(2.5, g.yr, 0); if (r() < .5) acUnit(3, -hd - 1);
      return end; } }; };

  // Garrison: the upper story juts out over a brick ground floor.
  T.garrison = r => { const w = 11.4, d = 8, hw = w / 2, hd = d / 2, h = 5.75, j = .45, brick = r() < .6;
    return { b: [-hw - .6, hw + 1.1, -hd - 1.5, hd + 2.6], build() { const P = S.P;
      body(-hw, hw, -hd, hd, ST, brick ? { mat: 'brick', col: P.brick } : { mat: 'stucco', col: P.alt });
      body(-hw, hw, -hd, hd + j, h, { y0: ST, noFound: true, noTable: true, solid: false, frieze: true });
      polyO('trim', [[-hw, ST, hd], [hw, ST, hd], [hw, ST, hd + j], [-hw, ST, hd + j]], P.soffit, [0, ST + 1, hd]); ring(-hw, hw, -hd, hd + j, ST - .05, ST + .17, .04, P.trim);
      for (const x of [-hw + .12, -1.9, 1.9, hw - .12]) { box('trim', x - .1, ST - .32, hd + j - .24, x + .1, ST, hd + j - .04, P.trim, PY); box('trim', x - .06, ST - .42, hd + j - .2, x + .06, ST - .32, hd + j - .08, P.trim, PY); }
      const g = gable({ x0: -hw, x1: hw, z0: -hd, z1: hd + j, y: h, rise: 2.55 });
      front(hd, () => { win(-4.1, .95, .9, 1.35); win(2.6, .8, 2.9, 1.55, { n: 3 }); door(-1.8, { num: S.num, storm: true, trim: P.trim }); });
      front(hd + j, () => wins([-4.1, -1.6, 1.6, 4.1], ST + .8, .95, 1.4, { shut: true }));
      const end = stoop(-1.8, hd, 2.2, 1.2, { rails: true });
      right(hw, () => { wins([-2.3, 2.3], .85, .9, 1.45); wins([-2.3, 2.3], ST + .8, .9, 1.4); }); left(-hw, () => { wins([-2, 2], .85, .9, 1.45); wins([-2, 2], ST + .8, .9, 1.4); win(0, h + .5, .7, .9); });
      chimney(hw, hw + .55, -.65, .65, -S.fd, g.yr + 1, { wide: .35, wx: 0, ys: ST + .3 });
      back(-hd, () => { wins([-4, 4], .85, .9, 1.45); wins([-4, -1.3, 1.3, 4], ST + .8, .9, 1.4); win(1.4, 1.2, 1.5, 1.1, { n: 2 }); }); backDoor(-1.4, -hd);
      bushes([-4.2, 1.4, 2.7, 4], hd + .8); roofBits(-2, g.yr, 0); acUnit(-3.6, -hd - 1);
      return end; } }; };

  // Saltbox: two stories in front, the back roof sweeping down to one.
  T.saltbox = r => { const w = 10.8, d = 9.4, hw = w / 2, hd = d / 2, hf = 5.5, hb = 2.6, zr = hd - 3;
    return { b: [-hw - .6, hw + .6, -hd - 1.5, hd + 2.2], build() { const P = S.P;
      body(-hw, hw, -hd, hd, hb); const g = gable({ x0: -hw, x1: hw, z0: -hd, z1: hd, y: hf, yB: hb, zr, rise: 2.45, ov: .3, rake: .3 }); cornerBoards(-hw, hw, hd, hb, hf);
      front(hd, () => { wins([-4.1, -2.1, 2.1, 4.1], .8, .9, 1.5, { head: true }); wins([-4.1, -2.1, 0, 2.1, 4.1], ST + .7, .9, 1.25); door(0, { transom: true, num: S.num, w: 1.1 }); });
      const zs = hd + .0; box('concrete', -1.2, S.ground(0, zs + 1) - .3, zs, 1.2, -.08, zs + 1, '#a9a69e', NZ | NY); const end = steps(0, zs + 1, 2.4, -.08, { col: '#a9a69e' });
      chimney(-.85, .85, zr - .65, zr + .65, g.yr - 1.3, g.yr + 1.15);
      right(hw, () => { wins([-(hd - 1.7)], .8, .9, 1.5); wins([-(hd - 1.7)], ST + .7, .9, 1.25); win(-zr, hf + .35, .7, .9); win(2.6, .9, .9, 1.3); });
      left(-hw, () => { wins([hd - 1.7], .8, .9, 1.5); wins([hd - 1.7], ST + .7, .9, 1.25); win(zr, hf + .35, .7, .9); win(-2.6, .9, .9, 1.3); });
      back(-hd, () => { wins([-3.8, 3.8], 1, .9, 1.1); win(-1.2, 1.2, .8, .9); }); backDoor(1.4, -hd, { h: 2.05 });
      bushes([-4.1, -2.1, 2.1, 4.1], hd + .7, .55); if (r() < .7) bulkhead(-3, -hd, -1);
      return end; } }; };

  // Ranch: long and low under a hip roof, with a brick front wing and the garage built in.
  T.ranch = r => { const xl = -7.2, xg = 5.2, xr = 9.9, zb = -3.8, zf = 3.8, h = 2.8, wz = 5.6, wx = -2.5;
    return { att: 1, gx: (xg + xr) / 2, gz: zf - .6, b: [xl - .8, xr + .8, zb - 2.6, wz + .8], build() { const P = S.P;
      body(xl, xg, zb, zf, h); body(xg, xr, zb, zf - .6, h, { skip: NX, noTable: true });
      body(xl, wx, zf, wz, h, { mat: 'brick', col: P.brick, skip: NZ });
      const g = hip({ x0: xl, x1: xr, z0: zb, z1: zf, y: h, rise: 1.75, ov: .9 });
      gableZ({ x0: xl, x1: wx, z0: zf - 3.2, z1: wz, y: h, rise: 1.4, ov: .5, rake0: 0, rake1: .45, end0: 0, gut: false });
      front(wz, () => { win((xl + wx) / 2, .8, 2, 1.5, { n: 2, shut: true, box: P.shut }); vent((xl + wx) / 2, h + .35, .5, .5); });
      front(zf, () => { door(-.9, { num: S.num, storm: r() < .5 }); win(2.6, .75, 2.9, 1.55, { n: 3, shut: true }); });
      const gy = Math.min(0, S.ground((xg + xr) / 2, zf)) + .02; front(zf - .6, () => garageDoor((xg + xr) / 2, gy, 2.8, 2.15));
      box('concrete', wx, S.ground(0, zf + 1.4) - .3, zf, 1.1, -.08, zf + 1.4, '#c4c0b6', NZ | NY); const end = steps(-.7, zf + 1.4, 2.4, -.08);
      for (const x of [.95, .7]) beam('trim', [x, -.08, zf + .8], [x, h - .62, zf + .8], .05, '#26262b'); for (let i = 0; i < 5; i++) beam('trim', [.7, .25 + i * .42, zf + .8], [.95, .42 + i * .42, zf + .8], .035, '#26262b');
      chimney(.6, 2.4, -.6, .5, g.yr - 1.1, g.yr + .75);
      left(xl, () => wins([-1.8, 1.6], .95, .9, 1.3)); right(xr, () => win(.3, 1.1, .9, 1.1));
      back(zb, () => { wins([6, 3.6], .95, .9, 1.3); win(-.2, .05, 2.2, 2.1, { n: 2, c: .1 }); win(-4, 1.2, 1.4, 1, { n: 2 }); door(-7.4, { m: 'door' + ((P.doorI + 3) % 6) }); });
      const gp = S.ground(0, zb - 1.5); box('concrete', -2.2, gp - .2, zb - 2.6, 2.6, gp + .1, zb, '#c9c5bb', PZ | NY); acUnit(5.2, zb - 1);
      bushes([xl + .8, xl + 2.3, xl + 3.9], wz + .75); bushes([1.6, 2.7, 3.8], zf + .7, .55); roofBits(-3, g.yr, 0);
      return end; } }; };

  // Split-level: a low wing on one side, two short stories on the other, garage underneath.
  T.split = r => { const xl = -7.4, xm = -.2, xr = 6.6, hl = 2.75, hu = 4.9, ym = 2.0, j = .4, brick = r() < .6;
    return { att: 1, gx: 4.0, gz: 4.0, b: [xl - .8, xr + .7, -4.6, 6.4], build() { const P = S.P;
      body(xl, xm, -3.6, 3.6, hl, { skip: PX });
      body(xm, xr, -4, 4, ym, brick ? { mat: 'brick', col: P.brick } : { mat: 'stucco', col: P.alt });
      body(xm, xr, -4, 4 + j, hu, { y0: ym, noFound: true, noTable: true, solid: false });
      polyO('trim', [[xm, ym, 4], [xr, ym, 4], [xr, ym, 4 + j], [xm, ym, 4 + j]], P.soffit, [0, ym + 1, 4]); ring(xm, xr, -4, 4 + j, ym - .05, ym + .17, .04, P.trim);
      gable({ x0: xl, x1: xm, z0: -3.6, z1: 3.6, y: hl, rise: 1.7, rake1: 0, end1: 0, dx1: xl + .25, dx0: xm - .5 });
      const g = gable({ x0: xm, x1: xr, z0: -4, z1: 4 + j, y: hu, rise: 1.75, ov: .55 });
      const gy = Math.min(0, S.ground(4, 4.3)) + .02; front(4, () => { garageDoor(4, gy, 2.8, Math.min(2.15, ym - gy - .24), { lamp: false }); lamp(2.05, .35); win(1.0, .45, .8, .9, { c: .1 }); });
      front(4 + j, () => wins([1.05, 3.2, 5.35], ym + .8, .95, 1.35, { shut: true }));
      front(3.6, () => { door(-1.3, { num: S.num, storm: r() < .5 }); win(-4.7, .75, 2.8, 1.55, { n: 3, shut: true }); });
      const end = stoop(-1.3, 3.6, 2.2, 1.2, { rails: true });
      chimney(xl - .55, xl, -.7, .7, -S.fd, hl + 2.9, { wide: .35, wx: 0, ys: hl - .4 });
      left(xl, () => wins([-2.4, 2.4], .9, .9, 1.35)); right(xr, () => { wins([-2, 2], ym + .8, .9, 1.35); win(-1, .5, .8, .8, { c: .1 }); });

      back(-3.6, () => { win(4.8, .9, 1.5, 1.3, { n: 2 }); win(2, .05, 2.1, 2.1, { n: 2, c: .1 }); }); back(-4, () => { wins([-1.2, -3.2, -5.4], ym + .8, .9, 1.35); wins([-2, -4.6], .5, .8, .8, { c: .1 }); });
      const gp = S.ground(-3, -5); box('concrete', -5, gp - .2, -5.8, -.6, gp + .1, -3.6, '#c9c5bb', PZ | NY);
      bushes([-6.5, -5.2, -3.9, -2.9], 4.35); bushes([.6, 1.5], 4.75, .5); roofBits(3.5, g.yr, 0); acUnit(5, -5);
      return end; } }; };

  // Gambrel: a barn roof holding the whole second floor, with one long dormer and a sun room on the end.
  T.gambrel = (r, W = 99) => { const w = 10.4, d = 8.4, hw = w / 2, hd = d / 2, sun = r() < .65 && W >= 14, sx = 3.2;
    return { b: [-hw - (sun ? sx + .4 : .6), hw + 1, -hd - 1.5, hd + 2.5], build() { const P = S.P;
      body(-hw, hw, -hd, hd, ST); const g = gambrel({ x0: -hw, x1: hw, z0: -hd, z1: hd, y: ST, k: 1.3, h1: 2.6, h2: 1.35 });
      const dx = 4.2, zf = hd - .45, ya = ST + 2.62, zb = .5, yb = g.yr - .12;
      for (const [za, zc] of [[zf, zb], [-zf, -zb]]) { const s = za > 0 ? 1 : -1;
        box(P.wallMat, -dx, ST + .3, Math.min(za, zc), dx, ya, Math.max(za, zc), P.wall, SIDES | (s > 0 ? NZ : PZ));
        for (const x of [-dx, dx]) { polyO(P.wallMat, [[x, ya, za], [x, ya, zc], [x, yb - .14, zc]], P.wall, [0, ya, za]); box('trim', x - (x < 0 ? .035 : .14), ST + .9, za - (s > 0 ? .14 : -.14), x + (x < 0 ? .14 : .035), ya, za + s * .035, P.trim, SIDES); }
        slab([[-dx - .3, ya - .02, za + s * .35], [dx + .3, ya - .02, za + s * .35], [dx + .3, yb, zc], [-dx - .3, yb, zc]], .16, [1, 1, 0, 1]);
        (s > 0 ? front : back)(za, () => wins(s > 0 ? [-2.8, 0, 2.8] : [-2.6, 2.6], ST + 1.08, s > 0 ? 1.0 : .9, 1.3, { shut: s > 0 })); }
      front(hd, () => { win(-3.2, .8, 1.9, 1.55, { n: 2, shut: true }); win(3.2, .8, 1.9, 1.55, { n: 2, shut: true }); door(0, { ped: true, num: S.num, side: r() < .5 }); });
      const end = stoop(0, hd, 2.4, 1.2, { rails: true });
      chimney(hw, hw + .55, -.6, .6, -S.fd, g.yr + 1, { wide: .3, wx: 0, ys: ST + .2 });
      right(hw, () => { wins([-2.3, 2.3], .85, .9, 1.45); wins([-1.7, 1.7], ST + .85, .8, 1.25); });
      left(-hw, () => { if (!sun) wins([-2.2, 2.2], .85, .9, 1.45); wins([-1.3, 1.3], ST + .85, .85, 1.3); vent(0, ST + 3.0, .45, .45); });
      if (sun) { const x0 = -hw - sx, x1 = -hw, z0 = -2.2, z1 = 2.2, hh = 2.65; body(x0, x1, z0, z1, hh, { skip: PX }); ring(x0, x1 - .1, z0, z1, hh, hh + .28, .22, P.trim); box('trim', x0 - .18, hh + .28, z0 - .18, x1, hh + .32, z1 + .18, '#8d9296', NY);
        rail(x0 - .05, z1 + .05, x1, z1 + .05, hh + .3, { h: .7 }); rail(x0 - .05, z0 - .05, x0 - .05, z1 + .05, hh + .3, { h: .7 }); rail(x0 - .05, z0 - .05, x1, z0 - .05, hh + .3, { h: .7 }); for (const z of [z0 - .05, z1 + .05]) box('trim', x0 - .14, hh + .3, z - .09, x0 + .04, hh + 1.12, z + .09, P.trim, NY);
        front(z1, () => wins([x0 + .95, x0 + 2.2], .55, .95, 1.7, { c: .1 })); left(x0, () => wins([-1.3, 0, 1.3], .55, .95, 1.7, { c: .1 })); back(z0, () => wins([-x0 - .95, -x0 - 2.2], .55, .95, 1.7, { c: .1 })); bushes([x0 + .5, x0 + 2.3], z1 + .7); }
      back(-hd, () => { wins([-3.6, 3.6], .85, .9, 1.45); win(-.8, 1.2, .8, 1.05); }); backDoor(1.4, -hd);
      bushes([-4.3, -2.2, 2.2, 4.3], hd + .8, .65); roofBits(-2, g.yr, 0);
      return end; } }; };

  // Bungalow: gable to the street, with a deep porch tucked under the main roof.
  T.bungalow = r => { const hw = 4.4, zb = -5.6, zw = 2.6, zp = 5, h = 2.85, rise = 3, side = r() < .5, dx = side ? 1.9 : 0;
    return { b: [-hw - 1.1, hw + .8, zb - 1.5, zp + 2.4], build() { const P = S.P;
      body(-hw, hw, zb, zw, h); S.sol(-hw, hw, zw, zp, h);
      const g = gableZ({ x0: -hw, x1: hw, z0: zb, z1: zp, y: h, rise, ov: .6, rake: .5 });
      const end = porch({ x0: -hw, x1: hw, z0: zw, z1: zp, xs: side ? [-hw + .3, .6, hw - .3] : [-hw + .3, -1.5, 1.5, hw - .3], gap: side ? [.95, 2.85] : [-1.1, 1.1], roof: 'main', beam: h - .3, post: { pier: .85, w: .34 }, wallRail: true, solid: false, stepMat: 'concrete' });
      front(zw, () => { door(dx, { num: S.num, storm: r() < .4 }); if (side) win(-2, .75, 2.4, 1.55, { n: 2 }); else { win(-2.75, .8, 1.5, 1.5, { n: 2 }); win(2.75, .8, 1.5, 1.5, { n: 2 }); } });
      front(zp, () => { win(0, h + .7, 1.7, 1.05, { n: 2 }); vent(0, h + 2.05, .4, .4); box('trim', -hw, h - .02, 0, hw, h + .2, .05, P.trim, NZ); });
      for (const [x, y] of [[0, h + rise], [-3.1, h + rise * (1 - 3.1 / hw)], [3.1, h + rise * (1 - 3.1 / hw)]]) beam('trim', [x, y - 1.0, zp + .02], [x, y - .32, zp + .5], .13, P.trim, .13, true);
      chimney(-hw - .55, -hw, -1.8, -.6, -S.fd, h + 2.5, { wide: .3, wx: 0, ys: 1.9 });
      left(-hw, () => { wins([-4.3, .9], .9, .9, 1.4); wins([-1.95, -.45], 1.5, .55, .8, { c: .09 }); }); right(hw, () => { wins([4, 1.4], .9, .9, 1.4); win(-1.2, .9, 1.6, 1.4, { n: 2 }); });
      { const xf = hw - 1, za = -2.9, zc = -.3, ya = h + 1.6, yb = h + 2.36; box(P.wallMat, xf - 2.2, h + .3, za, xf, ya, zc, P.wall, SIDES | NX);
        slab([[xf + .3, ya - .04, zc + .25], [xf + .3, ya - .04, za - .25], [xf - 2.6, yb, za - .25], [xf - 2.6, yb, zc + .25]], .14, [1, 1, 0, 1]);
        for (const z of [za, zc]) polyO(P.wallMat, [[xf, ya, z], [xf - 2.2, ya, z], [xf - 2.2, ya + .58, z]], P.wall, [xf, ya, (za + zc) / 2]);
        right(xf, () => win(-(za + zc) / 2, h + .68, 1.6, .8, { n: 2, c: .1 })); }
      back(zb, () => { wins([-2.6, 2.6], .9, .9, 1.4); win(0, h + .7, .9, 1.1); }); backDoor(0, zb);
      bushes([-3.6, -2.4, side ? -.2 : 2.4, 3.6], zp + .7, .6); stack(-1.5, h + rise * .6, -2);
      return end; } }; };

  // Small Victorian: tall gable, corner tower, wrapping porch, three paint colors.
  T.victorian = r => { const h = ST * 2, x0 = -4.2, x1 = 1.6, zb = -4.8, zf = 4.2, wx = 5, wz0 = -3, wz1 = 2.4, tx0 = -5, tx1 = -2.6, tz0 = 2.4, tz1 = 4.8, th = 8;
    return { b: [tx0 - .6, wx + .8, zb - 1.5, 6.2 + 2.6], build() { const Q = S.P, P = S.P = { ...Q, gableMat: 'shingles', gable: Q.accent };
      body(x0, x1, zb, zf, h, { frieze: true }); body(x1, wx, wz0, wz1, h, { skip: NX, frieze: true }); body(tx0, tx1, tz0, tz1, th, { frieze: true });
      const g = gableZ({ x0, x1, z0: zb, z1: zf, y: h, rise: 3.3, ov: .45, rake: .45 });
      const g2 = gable({ x0: -1.2, x1: wx, z0: wz0, z1: wz1, y: h, rise: 2.55, ov: .45, rake0: 0, end0: 0, rake1: .45, dx0: x1 + .25, noFrontDown: true });
      spire(tx0, tx1, tz0, tz1, th, 3.1, .35, P.roof); beam('trim', [(tx0 + tx1) / 2, th + 2.9, (tz0 + tz1) / 2], [(tx0 + tx1) / 2, th + 3.9, (tz0 + tz1) / 2], .09, '#3a3632'); blob('trim', (tx0 + tx1) / 2, th + 3.95, (tz0 + tz1) / 2, .16, .16, .16, '#d7b23c', 5, 3);
      ring(tx0, tx1, tz0, tz1, ST - .1, ST + .1, .04, P.trim); ring(tx0, tx1, tz0, tz1, h - .1, h + .1, .04, P.trim);
      const tm = (tx0 + tx1) / 2, tzm = (tz0 + tz1) / 2;
      front(tz1, () => { win(tm, .85, .85, 1.6, { head: true }); win(tm, ST + .8, .85, 1.5, { head: true }); win(tm, h + .7, .75, 1.0); }); left(tx0, () => { win(tzm, .85, .85, 1.6, { head: true }); win(tzm, ST + .8, .85, 1.5, { head: true }); win(tzm, h + .7, .75, 1.0); });
      front(zf, () => { door(.3, { num: S.num, transom: true, lamp: false }); win(-1.55, .8, .85, 1.65, { head: true }); win(-.5, ST + .8, 1.9, 1.5, { n: 2, head: true }); win(-1.3, h + .75, .8, 1.15, { head: true }); });
      for (const [a, b] of [[[-2.3, g.yr - 1.25], [-.3, g.yr - 1.25]], [[-1.3, g.yr - 1.25], [-1.3, g.yr - .2]]]) beam('trim', [a[0], a[1], zf + .4], [b[0], b[1], zf + .4], .11, P.trim, .11, true);
      const end = porch({ x0: tx1, x1: wx, z0: zf, z1: 6.2, xs: [tx1 + .2, -.55, 1.15, 3, wx - .2], gap: [-.35, .95], roof: 'shed', rise: .5, beam: 2.5, post: { brackets: true, w: .2 }, stepRails: true });
      box('planks', x1, -.3, wz1, wx, -.1, zf, P.deck, NZ | NY | PZ | NX); box('trim', wx - .1, S.ground(wx, 3) - .3, wz1, wx - .0, -.3, zf, tint(P.trim, .62), SIDES); rail(wx - .2, wz1, wx - .2, zf, -.1); box('trim', wx - .26, 2.5, wz1, wx, 2.8, zf, P.trim, NZ | PZ);
      slab([[x1, 3.3, zf], [wx + .35, 3.3, zf], [wx + .35, 3.3, wz1], [x1, 3.3, wz1]], .16, [0, 1, 0, 0]); S.sol(x1, wx, wz1, zf, 2.5);
      front(wz1, () => { win(3.3, .8, .95, 1.65, { head: true }); win(3.3, ST + .8, 1.9, 1.5, { n: 2, head: true }); });
      right(wx, () => { wins([.3], .8, .95, 1.65, { head: true }); wins([.3], ST + .8, .95, 1.5, { head: true }); win(.3, h + .55, .7, .95); });
      left(x0, () => { bay(-2.2, 2.7, .75, 1.65, { toGround: true, d: .75 }); wins([-3.4, -1.0], ST + .8, .85, 1.5, { head: true }); win(1.0, .8, .85, 1.65); });
      right(x1, () => { win(3.9, .8, .85, 1.65); win(3.9, ST + .8, .85, 1.5); }, 0);
      chimney(2.7, 3.4, -.7, 0, h + 1.5, g2.yr + 1.3);
      back(zb, () => { wins([-2.8, .2], .8, .85, 1.65); wins([-2.8, .2], ST + .8, .85, 1.5); win(1.3, h + .75, .8, 1.15); }); backDoor(1.3 - .0, zb); back(wz0, () => { win(-3.3, .8, .85, 1.65); win(-3.3, ST + .8, .85, 1.5); });
      bushes([tx1 + .6, -1.2, 1.9, 3.2, 4.4], 6.9, .55); bushes([tx0 - .4], tz1 + .5, .6);
      S.P = Q; return end; } }; };

  // Foursquare: a two-story cube under a hip roof, with a full porch.
  T.foursquare = r => { const hw = 4.5, h = ST * 2 + .1, two = r() < .6, dl = r() < .5;
    return { b: [-hw - .9, hw + 1.2, -hw - 1.5, 6.7 + 2.4], build() { const P = S.P;
      body(-hw, hw, -hw, hw, two ? ST : h); if (two) { body(-hw, hw, -hw, hw, h, { y0: ST, mat: 'shingles', col: P.accent, noFound: true, noTable: true, solid: false, boards: true }); ring(-hw, hw, -hw, hw, ST - .12, ST + .12, .05, P.trim); }
      ring(-hw, hw, -hw, hw, h - .3, h, .035, P.trim);
      const g = hip({ x0: -hw, x1: hw, z0: -hw, z1: hw, y: h, rise: 2.5, ov: .8 });
      dormer(0, hw - 1.15, h + .72, { hip: true, w: 2, h: .85, len: 2.6, rise: .5, win: { n: 2, c: .1 } });
      const end = porch({ x0: -hw, x1: hw, z0: hw, z1: 6.7, xs: [-hw + .28, -1.5, 1.5, hw - .28], gap: dl ? [-3.9, -1.8] : [-1.15, 1.15], roof: 'shed', rise: .65, beam: 2.55, post: { pier: .8, w: .3 }, stepMat: 'concrete' });
      front(hw, () => { if (dl) { door(-2.85, { num: S.num, side: false, storm: r() < .5 }); win(1.6, .8, 2.3, 1.6, { n: 2 }); } else { door(0, { num: S.num, side: true }); win(-3.05, .8, 1.3, 1.6); win(3.05, .8, 1.3, 1.6); }
        wins([-2.3, 2.3], ST + .85, 1.8, 1.5, { n: 2, shut: !two }); });
      chimney(hw, hw + .55, -1.4, -.2, -S.fd, h + 2.6, { wide: .3, wx: 0, ys: h - .6 });
      right(hw, () => { wins([-2.6, 2.9], .85, .9, 1.5); wins([-2.6, 2.9], ST + .85, .9, 1.45); }); left(-hw, () => { wins([-2.5, 2.5], .85, .9, 1.5); win(0, 1.4, .7, .9); wins([-2.5, 2.5], ST + .85, .9, 1.45); bay(0, 2.4, ST + .85, 1.45, { d: .6, skirt: .4, rise: .4 }); });
      back(-hw, () => { wins([-2.6, 2.6], .85, .9, 1.5); wins([-2.6, 0, 2.6], ST + .85, .9, 1.45); }); backDoor(0, -hw);
      bushes([-3.7, dl ? .2 : -2.3, 2.3, 3.7], 7.35, .6); stack(-1.5, h + 1.9, -1);
      return end; } }; };

  // ---- the five homes on Spooner Street that everybody knows, each built here from plain shapes to read as the one on the show ----
  // Trim on the roof edges and gutters is the roof's own color (P.trim); the windows and doors take P.frame.
  const lowGarage = (x0, x1, z0, z1, h, rise, w, gy, o = {}) => { const P = S.P; // a garage beside the house: ridge along the street, its gable end toward the neighbor
    body(x0, x1, z0, z1, h, { boards: false, skip: o.skip ?? NX }); gable({ x0, x1, z0, z1, y: h, rise, ov: .4, rake0: 0, end0: 0, rake1: .35, down: false });
    front(z1, () => { const c = P.trim; P.trim = P.frame2 || P.frame; garageDoor((x0 + x1) / 2, gy, w, 2.15, { lamp: false }); P.trim = c; if (o.lamp) lamp(x0 + .28, gy + 1.7); });
    if (o.side === 'door') right(x1, () => door(-(z0 + z1) / 2, { m: 'door6', y: gy, trim: P.frame, lamp: false, h: 2.05 })); else right(x1, () => win(-(z0 + z1) / 2, 1.1, o.side || 1, .8, { trim: P.frame, n: (o.side || 1) > 2 ? 4 : 1 })); };
  const framed = P => ({ trim: P.frame }), shutters = P => ({ trim: P.frame, shut: true, sw: .42 });

  // The Griffins': yellow boards under a steep dark green roof, two pointed dormers, a red door under a little gable, a screened porch on one end and a small garage on the other.
  T.griffin = () => { const hw = 5.9, hd = 4.2, rise = 4.7, H = 3.2, xg = hw + 5, zg = .4, px = -hw - 3.7;
    return { att: 1, gx: (hw + xg) / 2 + .15, gz: zg, b: [px - .4, xg + .4, -hd - 2, hd + 2.4], build() { const P = S.P, f = framed(P), sh = shutters(P);
      body(-hw, hw, -hd, hd, H, { boards: false }); const g = gable({ x0: -hw, x1: hw, z0: -hd, z1: hd, y: H, rise, ov: .28, rake: .4 });
      front(hd, () => { win(-3.5, .85, 1.5, 1.45, { n: 2, ...sh }); win(3.5, .85, 1.5, 1.45, { n: 2, ...sh }); door(.2, { ped: true, trim: P.frame, lamp: false, w: 1.15 }); });
      for (const x of [-3.1, 3.1]) { dormer(x, hd - .95, H + 1.15, { len: 2.6, w: 1.75, h: 1.2, rise: .95, win: f }); }
      right(hw, () => { wins([-1.2, 1.2], H + 1.0, 1.0, 1.15, { n: 2, ...f }); door(-2.9, { m: 'door6', trim: P.frame, lamp: false }); win(-1.0, 1, .95, 1.2, f); });
      left(-hw, () => { wins([-1.2, 1.2], H + 1.15, 1.0, 1.1, { n: 2, ...f }); win(3.2, .95, .95, 1.3, f); });
      chimney(-3.7, -2.75, -.55, .4, g.yr - 1.2, g.yr + .75);
      lowGarage(hw, xg, zg - 6, zg, 2.5, 1.75, 2.9, Math.min(0, S.ground(8, zg + .3)) + .02, { side: 'door' });
      { const z0 = -2.5, z1 = 1.9, h = 2.55, sc = '#a9b0ac', bar = '#d8d3bd'; // the porch: low boards, gray screens between thin posts, and its own little roof
        S.sol(px, -hw, z0, z1, h); box(P.foundMat, px + .05, -S.fd, z0 + .05, -hw, 0, z1 - .05, P.found, SIDES | PX); box(P.wallMat, px, 0, z0, -hw, .75, z1, P.wall, SIDES | PX); box('trim', px + .06, .75, z0 + .06, -hw, h - .3, z1 - .06, sc, SIDES | PX); box(P.wallMat, px, h - .3, z0, -hw, h, z1, P.wall, SIDES | PX);
        for (const z of [z0, z0 + 1.45, z0 + 2.95, z1]) box('trim', px - .02, .75, z - .06, px + .1, h - .3, z + .06, bar, SIDES); for (const z of [z0, z1]) for (const x of [px + .05, px + 1.15, px + 2.35, -hw - .1]) box('trim', x - .06, .75, z - .06, x + .06, h - .3, z + .06, bar, SIDES);
        gable({ x0: px, x1: -hw, z0, z1, y: h, rise: 1.75, ov: .4, rake0: .4, rake1: 0, end1: 0, down: false }); front(z1, () => door(px + 1.75, { m: 'door7', trim: P.frame, lamp: false, w: .95, h: 2.1 })); stoop(px + 1.75, z1, 1.4, .8); }
      back(-hd, () => { wins([-3.6, 3.6], .85, 1.2, 1.4, f); win(.9, 1.2, 1, 1.05, f); }); backDoor(-1.2, -hd, { trim: P.frame, m: 'door6' });
      const end = stoop(.2, hd, 2.3, 1.2); bushes([-4.9, -3.8, -2.6, -1.7, 2.1, 3.2, 4.4, 5.3], hd + .8, .72); bushes([px + .3, px + 3.1], 2.75, .6);
      return end; } }; };

  // The Swansons': a wide taupe house with a big brown double garage facing the street, and a ramp up to the front door.
  T.swanson = () => { const x0 = -10.8, x1 = -.6, hd = 4, xg = 5.8, zg = 1.6;
    return { att: 1, gx: (x1 + xg) / 2, gz: zg, b: [x0 - .6, xg + .4, -hd - 2, hd + 2.6], build() { const P = S.P, f = framed(P), sh = shutters(P), zf = 2.6;
      body(x0, x1, -hd, zf, ST, { boards: false }); const g = gable({ x0, x1, z0: -hd, z1: zf, y: ST, rise: 3.3, ov: .55, rake: .4 });
      front(zf, () => { win(-8.2, .8, 2.7, 1.55, { n: 3, ...sh }); door(-4.4, { ped: true, trim: P.frame, m: 'door6', side: false }); win(-2.2, .95, 1.1, 1.35, sh); });
      left(x0, () => { wins([-1.8, 1.8], .9, 1, 1.35, f); win(-.6, ST + .8, 1.2, 1.1, { n: 2, ...f }); }); right(x1, () => win(.7, ST + 1.1, 1, .95, f));
      lowGarage(x1, xg, zg - 6.6, zg, 2.6, 1.9, 5, Math.min(0, S.ground(3, zg + .3)) + .02, { side: 2.8, lamp: true });
      back(-hd, () => { wins([2.4, 5, 8.8], .9, 1.1, 1.35, f); }); backDoor(7, -hd, { trim: P.frame, m: 'door6' }); chimney(-7.6, -6.6, -1.4, -.5, g.yr - 1, g.yr + .85);
      // the ramp: a landing at the door, then a long slope beside the front of the house
      const zp = zf + 1.5, gl = S.ground(-9.4, zp - .7); box('concrete', -5.5, S.ground(-4.4, zp) - .3, zf, -3.3, -.08, zp, '#c4c0b6', NZ | NY); S.sol(-9.6, -5.5, zf + .2, zp, .4);
      polyO('concrete', [[-5.5, -.08, zf + .25], [-5.5, -.08, zp], [-9.6, gl + .04, zp], [-9.6, gl + .04, zf + .25]], '#cfcbc0', [-7, -5, zf]); for (const z of [zf + .25, zp]) polyO('concrete', [[-5.5, -.08, z], [-9.6, gl + .04, z], [-9.6, gl - .3, z], [-5.5, gl - .3, z]], '#b3afa5', [-7, gl, (zf + zp) / 2 + .2]);
      for (const z of [zf + .3, zp - .05]) { beam('trim', [-5.5, .82, z], [-9.6, gl + .94, z], .07, '#8d949a', .07); for (const x of [-5.5, -6.9, -8.2, -9.55]) { const y = -.08 + (gl + .12) * (-5.5 - x) / 4.1; box('trim', x - .035, y, z - .035, x + .035, y + .92, z + .035, '#8d949a', NY); } }
      const end = steps(-4.4, zp, 2.1, -.08); bushes([-2.6, -1.4], zf + .8, .7); bushes([-10.3], zf + .7, .6);
      return end; } }; };

  // Quagmire's: a long, low blue-gray house with a gold door, gold lamps, and a tidy garage at one end.
  T.quagmire = () => { const x0 = -8.6, x1 = 2.6, hd = 3.9, xg = 7.2, zg = 1.4;
    return { att: 1, gx: (x1 + xg) / 2, gz: zg, b: [x0 - .6, xg + .4, -hd - 2, hd + 2.4], build() { const P = S.P, f = framed(P);
      body(x0, x1, -hd, hd, ST, { boards: false }); const g = gable({ x0, x1, z0: -hd, z1: hd, y: ST, rise: 2.9, ov: .6, rake: .45 });
      front(hd, () => { win(-5.4, .75, 3, 1.6, { n: 3, ...f }); door(-1.6, { m: 'door8', trim: '#c79a26', w: 1.3, h: 2.3, lamp: false }); for (const x of [-2.75, -.45]) { box('trim', x - .13, 1.55, .03, x + .13, 1.62, .3, '#c79a26', 0); box('trim', x - .1, 1.62, .06, x + .1, 1.98, .27, '#fff1b0', 0); box('trim', x - .16, 1.98, 0, x + .16, 2.08, .33, '#c79a26', 0); } win(1.2, .95, 1.2, 1.35, { n: 2, ...f }); });
      lowGarage(x1, xg, zg - 6, zg, 2.5, 1.7, 2.9, Math.min(0, S.ground(5, zg + .3)) + .02, { side: 1.4 });
      left(x0, () => { wins([-1.7, 1.7], .9, 1, 1.35, f); win(0, ST + .7, 1.2, 1, { n: 2, ...f }); }); right(x1, () => win(-2.7, .95, 1, 1.3, f));
      back(-hd, () => { wins([-.6, 3.2, 7], .9, 1.2, 1.35, f); }); backDoor(5, -hd, { trim: P.frame }); chimney(-4.6, -3.4, -1.2, -.3, g.yr - 1, g.yr + .7);
      const end = stoop(-1.6, hd, 2.6, 1.3); bushes([-7.4, -6.3, -5.1, -3.9, .5, 1.6], hd + .8, .7);
      return end; } }; };

  // Cleveland's: pink boards, brown door and shutters, and one long low dormer with a row of small windows across the steep front roof.
  T.brown = () => { const x0 = -7.8, x1 = 3, hd = 4.1, rise = 4.4, xg = 7.8, zg = .8;
    return { att: 1, gx: (x1 + xg) / 2, gz: zg, b: [x0 - .6, xg + .4, -hd - 2, hd + 2.4], build() { const P = S.P, f = { trim: '#f3e9ee' }, sh = { ...f, shut: true, sw: .45 };
      body(x0, x1, -hd, hd, ST, { boards: false }); const g = gable({ x0, x1, z0: -hd, z1: hd, y: ST, rise, ov: .5, rake: .45 }), xm = (x0 + x1) / 2;
      dormer(xm, hd - 1.35, ST + 1.62, { shed: .36, len: 2.5, w: 6.4, h: .72 }); front(hd - 1.35, () => { for (const x of [-2.1, 0, 2.1]) { box(P.wallMat, xm + x - 1.05, ST + 1.35, .2, xm + x + 1.05, ST + 2.6, .22, P.wall, NZ); at(xm + x, 0, .22, 0, () => win(0, ST + 1.68, 1.5, .6, { n: 2, ...f })); } });
      front(hd, () => { win(-5.4, .85, 1.7, 1.45, { n: 2, ...sh }); win(-1.9, .85, 1.7, 1.45, { n: 2, ...sh }); door(1.35, { m: 'door6', trim: P.shut, w: 1.15 }); });
      lowGarage(x1, xg, zg - 6, zg, 2.5, 1.7, 3, Math.min(0, S.ground(5, zg + .3)) + .02, { side: 1.2 });
      left(x0, () => { wins([-1.8, 1.8], .9, 1, 1.4, sh); wins([-1.1, 1.1], ST + .9, .95, 1.2, f); }); right(x1, () => win(0, ST + 1.35, 1.1, 1.2, { n: 2, ...f }));
      back(-hd, () => { wins([-1.4, 2.4, 6.2], .9, 1.1, 1.4, f); }); backDoor(4.4, -hd, { trim: P.shut, m: 'door6' }); chimney(-5.2, -4.3, -1.1, -.2, g.yr - 1, g.yr + .8);
      const end = stoop(1.35, hd, 2.2, 1.2); bushes([-6.9, -5.8, -4.6, -3.3, -2.2, -1], hd + .8, .72);
      return end; } }; };

  // Herbert's: a small, plain, pale purple house with a deep front porch and a screen door.
  T.herbert = () => { const x0 = -6.4, x1 = 3.2, hd = 3.9;
    return { b: [x0 - .6, x1 + .6, -hd - 1.8, hd + 4], build() { const P = S.P, f = { trim: P.frame }, sh = { ...f, shut: true };
      body(x0, x1, -hd, hd, ST, { boards: false }); const g = gable({ x0, x1, z0: -hd, z1: hd, y: ST, rise: 3.2, ov: .5, rake: .4 });
      const end = porch({ x0: -5, x1: 1.8, z0: hd, z1: hd + 2.1, xs: [-4.75, -2.6, -.6, 1.55], gap: [-2.4, -.8], roof: 'shed', rise: .55, beam: 2.4, post: { col: P.frame, w: .18 }, stepMat: 'concrete' });
      front(hd, () => { door(-1.6, { m: 'door6', trim: P.frame, storm: true }); wins([-3.9, .7], .85, 1.2, 1.4, { n: 2, ...sh }); });
      left(x0, () => { wins([-1.8, 1.8], .9, .95, 1.35, f); win(0, ST + .8, 1, 1.05, f); }); right(x1, () => { wins([-1.8, 1.8], .9, .95, 1.35, f); win(0, ST + .8, 1, 1.05, f); });
      back(-hd, () => { wins([-1.6, 4.6], .9, 1.1, 1.35, f); }); backDoor(2.2, -hd, { trim: P.frame, m: 'door6' }); chimney(1, 1.9, -1, -.1, g.yr - 1, g.yr + .8); bushes([-5.8, 2.6], hd + .8, .7);
      return end; } }; };

  // Detached garage at the end of the driveway: front wall at z = 0, door centered.
  const garage = r => { const hw = 2.45, d = 6.3, h = 2.55, fg = r() < .6, hipped = !fg && r() < .4;
    return { build() { const P = S.P;
      body(-hw, hw, -d, 0, h, { noTable: true });
      const g = fg ? gableZ({ x0: -hw, x1: hw, z0: -d, z1: 0, y: h, rise: 1.6, ov: .35, rake: .35, down: false }) : hipped ? hip({ x0: -hw, x1: hw, z0: -d, z1: 0, y: h, rise: 1.3, ov: .4, down: false }) : gable({ x0: -hw, x1: hw, z0: -d, z1: 0, y: h, rise: 1.5, ov: .4, rake: .35, down: false });
      const gy = Math.min(0, S.ground(0, .4)) + .02; front(0, () => { garageDoor(0, gy, 2.9, 2.15); if (fg) vent(0, h + .4, .5, .5); });
      left(-hw, () => { win(-d / 2 - .8, 1, .85, 1.1); door(-d / 2 + 1.4, { m: 'door' + ((P.doorI + 1) % 6), y: gy, h: 2.05, lamp: false }); }); right(hw, () => win(d / 2, 1, .85, 1.1)); back(-d, () => win(0, 1, .85, 1.1));
    } }; };

  return { T, garage, bushes };
};
