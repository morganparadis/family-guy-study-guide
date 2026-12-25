// The other cars' shapes: six everyday body styles and a patrol car, all original designs built from code.
// Every style is one geometry and all styles share one material, so each style is a single draw call however many cars use it.
// Local space matches the player's car: +z is the front, y is up from the road, the right side is -x.
// Each vertex carries `part`: 0 fixed color, 1 body paint (per car), 2 brake lamp, 3 left signal or left roof light, 4 right signal or right roof light, 5 headlamp, 6 glass (dull, so it stays dark and does not mirror the sky), 7 front bumper, 8 rear bumper, 9 hubcap (these three can be knocked off).
// aDent, per car: where it was hit (x, z in its own space), how deep (0 to 1), and what came off (1 front bumper + 2 rear bumper + 4 hubcaps).
// buildTrafficModels(ctx) returns { kinds: { name: { geo, hx, hz, h, tris } }, material, paints, mesh(kind, max) }.

const R = .33;                         // wheel radius
const DARK = '#1d2026', TIRE = '#141518', GLASS = '#22303c', HUB = '#b9bec6', CHROME = '#d6dbe0', WHITE = '#f1efe8', AMBER = '#ff9a1f', RED = '#b3101a', LAMP = '#fff3cf';

// Body styles. deck: [z, height] pairs for the hood, belt, and trunk line. cab: [z, height 0..1] stations for the glass house; sides: what each stretch between stations shows.
const STYLES = {
  sedan:   { L: 2.2, W: .88, low: .22, deck: [[-2.2, .93], [-1.3, .97], [.9, .97], [1.5, .9], [2.2, .8]], roof: 1.42, cab: [[-1.55, 0], [-.95, 1], [-.3, 1], [-.22, 1], [.38, 1], [1.05, 0]], sides: 'ggpgg', axle: 1.32 },
  wagon:   { L: 2.3, W: .88, low: .22, deck: [[-2.3, .95], [-1.3, .98], [.95, .98], [1.55, .9], [2.3, .8]], roof: 1.46, cab: [[-2.22, 0], [-1.95, 1], [-1.2, 1], [-1.12, 1], [-.3, 1], [-.22, 1], [.42, 1], [1.08, 0]], sides: 'ggpgpgg', axle: 1.38, rails: true },
  compact: { L: 1.85, W: .84, low: .23, deck: [[-1.85, .92], [-1.2, .96], [.75, .96], [1.25, .9], [1.85, .8]], roof: 1.47, cab: [[-1.74, 0], [-1.38, 1], [-.42, 1], [-.34, 1], [.28, 1], [.9, 0]], sides: 'ggpgg', axle: 1.12 },
  coupe:   { L: 2.15, W: .9, low: .19, deck: [[-2.15, .84], [-1.2, .88], [.7, .88], [1.4, .82], [2.15, .7]], roof: 1.25, cab: [[-1.5, 0], [-.55, 1], [.12, 1], [.92, 0]], sides: 'ggg', axle: 1.3, fin: true },
  pickup:  { L: 2.6, W: .93, low: .34, deck: [[-2.6, 1.04], [-.4, 1.04], [1.15, 1.06], [1.8, 1.02], [2.6, .92]], roof: 1.66, cab: [[-.42, 0], [-.3, 1], [.5, 1], [1.2, 0]], sides: 'ggg', axle: 1.6, bed: [-2.42, -.52], wheel: .37, clad: true },
  van:     { L: 2.35, W: .94, low: .26, deck: [[-2.35, 1.02], [1.3, 1.02], [1.85, .98], [2.35, .86]], roof: 1.95, cab: [[-2.33, 0], [-2.22, 1], [.05, 1], [.13, 1], [.95, 1], [1.8, 0]], sides: 'gppgg', axle: 1.42, panel: true },
  far:     { L: 2.2, W: .88, roof: 1.42, far: true },   // a few boxes, drawn in place of any style a long way off and stretched to its size
  patrol:  { L: 2.25, W: .9, low: .22, deck: [[-2.25, .93], [-1.3, .97], [.9, .97], [1.5, .9], [2.25, .8]], roof: 1.42, cab: [[-1.55, 0], [-.95, 1], [-.3, 1], [-.22, 1], [.38, 1], [1.05, 0]], sides: 'ggpgg', axle: 1.35, patrol: true },
};
// Body paints for everyday cars. The player's teal and the patrol car's navy are left out.
export const PAINTS = ['#c8372d', '#e8e2d2', '#2f4f8f', '#3c3f46', '#d8a31e', '#7a8b99', '#8c2f39', '#4f7d4a', '#e07b2c', '#5b3f8c', '#b9c4c9', '#274e45', '#d9c9a3', '#6fa8d6'];
export const PATROL_PAINT = '#1b2a5e';

export const buildTrafficModels = ctx => {
  const { THREE } = ctx, lin = hex => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; }, C = {};
  for (const [k, v] of Object.entries({ DARK, TIRE, GLASS, HUB, CHROME, WHITE, AMBER, RED, LAMP, GOLD: '#f2c230', BLUE: '#2b6cff', BAR_RED: '#ff3b30', GRILLE: '#0f1114', BED: '#2a2d33' })) C[k] = lin(v);

  const make = (S, name) => {
    const pos = [], nor = [], col = [], part = [];
    // one triangle; it is wound to face the way its normals point
    const tri = (a, b, c, na, nb, nc, color, p) => {
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
      if ((uy * vz - uz * vy) * (na[0] + nb[0] + nc[0]) + (uz * vx - ux * vz) * (na[1] + nb[1] + nc[1]) + (ux * vy - uy * vx) * (na[2] + nb[2] + nc[2]) < 0) { let t = b; b = c; c = t; t = nb; nb = nc; nc = t; }
      pos.push(...a, ...b, ...c); nor.push(...na, ...nb, ...nc); for (let i = 0; i < 3; i++) { col.push(...color); part.push(p); } };
    const flat = (a, b, c) => { const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2], n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx], l = Math.hypot(...n) || 1; return [n[0] / l, n[1] / l, n[2] / l]; };
    const quad = (a, b, c, d, color, p = 0, want) => { let n = flat(a, b, c); if (want && n[0] * want[0] + n[1] * want[1] + n[2] * want[2] < 0) n = [-n[0], -n[1], -n[2]]; tri(a, b, c, n, n, n, color, p); tri(a, c, d, n, n, n, color, p); };
    const box = (x0, x1, y0, y1, z0, z1, color, p = 0) => { const v = (x, y, z) => [x, y, z];
      quad(v(x0, y0, z1), v(x1, y0, z1), v(x1, y1, z1), v(x0, y1, z1), color, p); quad(v(x1, y0, z0), v(x0, y0, z0), v(x0, y1, z0), v(x1, y1, z0), color, p);
      quad(v(x1, y0, z1), v(x1, y0, z0), v(x1, y1, z0), v(x1, y1, z1), color, p); quad(v(x0, y0, z0), v(x0, y0, z1), v(x0, y1, z1), v(x0, y1, z0), color, p);
      quad(v(x0, y1, z1), v(x1, y1, z1), v(x1, y1, z0), v(x0, y1, z0), color, p); };
    // Skin over rings. ring(z) is the +x half from bottom center to top center. paint(seg, q) gives [color, part] or null to leave a face out.
    const loft = (zs, ring, paint, caps) => {
      const rings = zs.map(ring), H = rings[0].length, N = 2 * H - 2, P = [], Nn = [];
      rings.forEach((half, i) => { for (let j = 0; j < N; j++) { const p = j < H ? half[j] : half[N - j]; P.push([j < H ? p[0] : -p[0], p[1], zs[i]]); Nn.push([0, 0, 0]); } });
      const faces = [];
      for (let i = 0; i < zs.length - 1; i++) for (let j = 0; j < N; j++) { const a = i * N + j, b = i * N + (j + 1) % N, c = a + N, d = b + N, q = j < H - 1 ? j : N - 1 - j; faces.push([a, c, b, i, q], [b, c, d, i, q]); }
      const mids = zs.map((z, i) => { let y = 0; for (const p of rings[i]) y += p[1]; return y / H; }); // the middle of each ring, to tell outside from inside
      for (const f of faces) { const n = flat(P[f[0]], P[f[1]], P[f[2]]), i = f[3], cx = (P[f[0]][0] + P[f[1]][0] + P[f[2]][0]) / 3, cy = (P[f[0]][1] + P[f[1]][1] + P[f[2]][1]) / 3 - (mids[i] + mids[i + 1]) / 2, cz = (P[f[0]][2] + P[f[1]][2] + P[f[2]][2]) / 3 - (zs[i] + zs[i + 1]) / 2;
        if (n[0] * cx + n[1] * cy + n[2] * cz < 0) { n[0] = -n[0]; n[1] = -n[1]; n[2] = -n[2]; } f[5] = n; // outward, whatever the winding
        const ux = P[f[1]][0] - P[f[0]][0], uy = P[f[1]][1] - P[f[0]][1], uz = P[f[1]][2] - P[f[0]][2], vx = P[f[2]][0] - P[f[0]][0], vy = P[f[2]][1] - P[f[0]][1], vz = P[f[2]][2] - P[f[0]][2];
        const area = Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx); for (let k = 0; k < 3; k++) { Nn[f[k]][0] += n[0] * area; Nn[f[k]][1] += n[1] * area; Nn[f[k]][2] += n[2] * area; } }
      for (const n of Nn) { const l = Math.hypot(...n) || 1; n[0] /= l; n[1] /= l; n[2] /= l; }
      for (const f of faces) { const c = paint(f[3], f[4]); if (!c) continue; if (c[2]) { const n = f[5]; tri(P[f[0]], P[f[1]], P[f[2]], n, n, n, c[0], c[1]); } else tri(P[f[0]], P[f[1]], P[f[2]], Nn[f[0]], Nn[f[1]], Nn[f[2]], c[0], c[1]); } // c[2]: a flat pane
      if (caps) for (const end of [0, zs.length - 1]) { const o = end * N, cy = (rings[end][0][1] + rings[end][H - 1][1]) / 2, mid = [0, cy, zs[end]], n = [0, 0, end ? 1 : -1];
        for (let j = 0; j < N; j++) { const a = P[o + j], b = P[o + (j + 1) % N]; end ? tri(mid, a, b, n, n, n, caps[0], caps[1]) : tri(mid, b, a, n, n, n, caps[0], caps[1]); } }
    };
    const out = roofY => { const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
      geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.setAttribute('part', new THREE.Float32BufferAttribute(part, 1));
      geo.computeBoundingSphere(); return { name, geo, hx: S.W, hz: S.L, h: roofY, tris: pos.length / 9, axle: S.axle }; };
    if (S.far) { const w = S.W, l = S.L; box(-w, w, .3, .95, -l, l, [1, 1, 1], 1); box(-w + .1, w - .1, .95, 1.36, -1.3, .55, C.GLASS, 6); box(-w + .08, w - .08, 1.36, S.roof, -1.34, .6, [1, 1, 1], 1);
      box(-w - .02, w + .02, .02, .5, 1.0, 1.64, C.TIRE); box(-w - .02, w + .02, .02, .5, -1.64, -1.0, C.TIRE);
      box(-w * .9, w * .9, .62, .78, -l - .02, -l + .02, C.RED, 2); box(-w * .9, w * .9, .6, .76, l - .02, l + .02, C.LAMP, 5); return out(S.roof); }
    const { L, W, low } = S, PAINT = [[1, 1, 1], 1], lerp = (pts, z) => { if (z <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (z <= pts[i][0]) { const a = pts[i - 1], b = pts[i]; return a[1] + (b[1] - a[1]) * (z - a[0]) / (b[0] - a[0]); } return pts[pts.length - 1][1]; };
    const wide = z => W * (1 - .1 * Math.pow(Math.abs(z) / L, 4)), deck = z => lerp(S.deck, z), wr = S.wheel || R;

    // ---- lower body ----
    const tuck = z => Math.max(0, (Math.abs(z) - (L - .16)) / .16); // the last few centimeters round in
    const bodyRing = z => { const t = tuck(z), w = wide(z) * (1 - .07 * t), y0 = low + .1 * t + .05 * Math.pow(Math.abs(z) / L, 6), y1 = deck(z) - .05 * t, ym = y0 + (y1 - y0) * .46;
      return [[0, y0], [w * .74, y0], [w, y0 + .13], [w, ym], [w, y1 - .1], [w - .1, y1], [0, y1 + .025]]; };
    const zs = []; for (let i = 0; i <= 16; i++) zs.push(-L + 2 * L * i / 16); zs.splice(1, 0, -L + .16); zs.splice(zs.length - 1, 0, L - .16); for (const d of S.deck) zs.push(d[0]);
    const bz = [...new Set(zs.map(z => +z.toFixed(3)))].sort((a, b) => a - b);
    const sideLow = S.clad ? [C.DARK, 0] : PAINT, upper = S.patrol ? [C.WHITE, 0] : PAINT;
    loft(bz, bodyRing, (i, q) => q < 2 ? [C.DARK, 0] : q === 2 ? sideLow : q === 3 ? PAINT : upper, S.patrol ? [C.WHITE, 0] : PAINT);
    if (S.patrol) { // a gold band along each side, between the navy and the white
      for (const s of [-1, 1]) for (let i = 2; i < bz.length - 2; i++) { const a = bz[i], b = bz[i + 1], ya = bodyRing(a)[4][1], yb = bodyRing(b)[4][1], xa = s * (wide(a) + .006), xb = s * (wide(b) + .006);
        const p = [[xa, ya - .05, a], [xb, yb - .05, b], [xb, yb + .03, b], [xa, ya + .03, a]]; quad(p[0], p[1], p[2], p[3], C.GOLD, 0, [s, 0, 0]); } }

    // ---- glass house ----
    const c0 = S.cab[0][0], c1 = S.cab[S.cab.length - 1][0], tall = z => lerp(S.cab, z);
    const cabRing = z => { const h = Math.max(.012, tall(z)), yb = deck(z) - .03, yt = yb + (S.roof - yb) * h, wb = wide(z) - .075, wt = wb - (S.panel ? .1 : .19) * h;
      return [[0, yb], [wb, yb], [wt + .03, yb + (yt - yb) * .9], [wt - .09, yt], [0, yt + .02 * h]]; };
    const PANE = [C.GLASS, 6, true], cz = S.cab.map(s => s[0]), roofPaint = S.patrol ? [C.WHITE, 0] : PAINT;
    loft(cz, cabRing, (i, q) => { if (q === 0) return null; const slope = S.cab[i][1] !== S.cab[i + 1][1], steep = slope && Math.abs(S.cab[i + 1][0] - S.cab[i][0]) < .2;
      if (steep) return q === 1 ? roofPaint : PANE;                                 // a near-upright tail: glass in a painted frame
      if (slope) return q === 2 ? roofPaint : PANE;                                 // windshield and rear window: flat panes between slim painted pillars
      return q === 1 ? (S.sides[i] === 'g' ? PANE : roofPaint) : roofPaint; }, null);
    const roofY = S.roof;

    // ---- wheels and the dark arches behind them ----
    for (const az of [S.axle, -S.axle]) for (const s of [-1, 1]) {
      const xo = s * (wide(az) + .025), xi = s * (wide(az) - .24), n = 12, ring = k => { const a = k / n * Math.PI * 2; return [Math.cos(a) * wr, Math.sin(a) * wr]; };
      for (let k = 0; k < n; k++) { const [c, d] = ring(k), [e, f] = ring(k + 1), na = [0, c / wr, d / wr], nb = [0, e / wr, f / wr];
        const A = [xi, wr + c, az + d], Bq = [xo, wr + c, az + d], Cq = [xo, wr + e, az + f], D = [xi, wr + e, az + f];
        if (s > 0) { tri(A, Cq, Bq, na, nb, na, C.TIRE, 0); tri(A, D, Cq, na, nb, nb, C.TIRE, 0); } else { tri(A, Bq, Cq, na, na, nb, C.TIRE, 0); tri(A, Cq, D, na, nb, nb, C.TIRE, 0); }
        const nx = [s, 0, 0], m = [xo, wr, az], hub = .58, xh = xo + s * .006, h1 = [xh, wr + c * hub, az + d * hub], h2 = [xh, wr + e * hub, az + f * hub], mh = [xh, wr, az];
        s > 0 ? tri(m, Bq, Cq, nx, nx, nx, C.TIRE, 0) : tri(m, Cq, Bq, nx, nx, nx, C.TIRE, 0);
        s > 0 ? tri(mh, h1, h2, nx, nx, nx, C.HUB, 9) : tri(mh, h2, h1, nx, nx, nx, C.HUB, 9); }
      // arch: a dark half disc on the body side
      const xa = s * (wide(az) + .008), ar = wr + .09, m = 8, nx = [s, 0, 0], y0 = bodyRing(az)[2][1];
      for (let k = 0; k < m; k++) { const a = k / m * Math.PI, b = (k + 1) / m * Math.PI, p = [xa, Math.max(y0, wr + Math.sin(a) * ar), az + Math.cos(a) * ar], q = [xa, Math.max(y0, wr + Math.sin(b) * ar), az + Math.cos(b) * ar], c = [xa, Math.max(y0, wr), az];
        s > 0 ? tri(c, q, p, nx, nx, nx, C.GRILLE, 0) : tri(c, p, q, nx, nx, nx, C.GRILLE, 0); }
      if (y0 < wr) { const p = [[xa, y0, az - ar], [xa, y0, az + ar], [xa, wr, az + ar], [xa, wr, az - ar]]; quad(p[0], p[1], p[2], p[3], C.GRILLE, 0, [s, 0, 0]); }
    }

    // ---- lamps, bumpers, and trim ----
    const fy = deck(L) - .2, ry = deck(-L) - .2, fw = wide(L) * .93, rw = wide(-L) * .93;
    box(-fw - .02, fw + .02, low + .1, low + .28, L - .1, L + .06, C.DARK, 7); box(-rw - .02, rw + .02, low + .1, low + .28, -L - .06, -L + .1, C.DARK, 8);       // bumpers
    box(-fw * .5, fw * .5, fy - .13, fy + .03, L - .05, L + .012, C.GRILLE);                                                                                    // grille
    for (const s of [-1, 1]) {
      box(s > 0 ? fw * .54 : -fw * .88, s > 0 ? fw * .88 : -fw * .54, fy - .1, fy + .03, L - .06, L + .02, C.LAMP, 5);                                          // headlamps
      box(s > 0 ? fw * .9 : -fw * .99, s > 0 ? fw * .99 : -fw * .9, fy - .1, fy + .03, L - .1, L + .012, C.AMBER, S.patrol ? 0 : s > 0 ? 3 : 4);                // front signals
      box(s > 0 ? rw * .5 : -rw * .86, s > 0 ? rw * .86 : -rw * .5, ry - .08, ry + .05, -L - .02, -L + .06, C.RED, 2);                                          // tail and brake lamps
      box(s > 0 ? rw * .88 : -rw * .99, s > 0 ? rw * .99 : -rw * .88, ry - .08, ry + .05, -L - .012, -L + .1, C.AMBER, S.patrol ? 0 : s > 0 ? 3 : 4);           // rear signals
      const mz = c1 - (c1 - S.cab[S.cab.length - 2][0]) * .82, mx = wide(mz); box(s > 0 ? mx - .02 : -mx - .16, s > 0 ? mx + .16 : -mx + .02, deck(mz) + .02, deck(mz) + .13, mz - .05, mz + .05, C.DARK); // mirrors
    }
    box(-.26, .26, ry - .24, ry - .11, -L - .066, -L - .02, C.WHITE); box(-.26, .26, low + .13, low + .25, L + .02, L + .066, C.WHITE);                          // blank plates
    if (S.bed) { const w = wide(-1.4) - .13, y = deck(-1.4); box(-w, w, y - .02, y + .012, S.bed[0], S.bed[1], C.BED); for (const s of [-1, 1]) box(s > 0 ? w : -w - .1, s > 0 ? w + .1 : -w, y, y + .07, S.bed[0] - .1, S.bed[1], [1, 1, 1], 1); box(-w - .1, w + .1, y, y + .07, S.bed[0] - .1, S.bed[0], [1, 1, 1], 1); }
    if (S.rails) for (const s of [-1, 1]) box(s * .56 - .025, s * .56 + .025, roofY + .01, roofY + .06, -1.85, .2, C.DARK);                                      // roof rails
    if (S.fin) box(-.7, .7, deck(-L) + .1, deck(-L) + .14, -L + .05, -L + .3, [1, 1, 1], 1), box(-.62, -.56, deck(-L), deck(-L) + .1, -L + .1, -L + .22, C.DARK), box(.56, .62, deck(-L), deck(-L) + .1, -L + .1, -L + .22, C.DARK);
    if (S.patrol) { // roof lights: a dark base, a red half, a blue half, a clear middle. No lettering, no badges.
      const y = roofY + .015, z = -.28; box(-.56, .56, y, y + .05, z - .13, z + .13, C.DARK);
      box(.1, .54, y + .05, y + .17, z - .1, z + .1, C.BAR_RED, 3); box(-.54, -.1, y + .05, y + .17, z - .1, z + .1, C.BLUE, 4); box(-.1, .1, y + .05, y + .15, z - .09, z + .09, C.CHROME);
      box(-fw * .7, fw * .7, low + .08, low + .5, L + .06, L + .12, C.DARK);                                                                                     // push bar
    }

    return out(roofY);
  };
  const kinds = {}; for (const [name, S] of Object.entries(STYLES)) kinds[name] = make(S, name);

  // One shared material. The shader swaps in each car's own paint and lights its lamps.
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .36, metalness: .22, envMap: ctx.look?.env || null, envMapIntensity: .9 });
  material.name = 'traffic'; material.onBeforeCompile = sh => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float part;\nattribute vec3 aPaint;\nattribute vec3 aLamp;\nattribute vec4 aDent;\nvarying float vGlow;\nvarying float vGlass;')
      .replace('#include <color_vertex>', 'vColor = part > .5 && part < 1.5 ? color * aPaint : color;\nvGlow = part < 1.5 ? 0. : part < 2.5 ? .22 + aLamp.x * 1.7 : part < 3.5 ? aLamp.y * 2.2 : part < 4.5 ? aLamp.z * 2.2 : part < 5.5 ? .55 : 0.;\nvGlass = part > 5.5 && part < 6.5 ? 1. : 0.;\nif (aDent.z > 0.) { float dk = aDent.z * smoothstep(1.5, .2, distance(position.xz, aDent.xy)); vColor *= 1. - .5 * dk * (.7 + .3 * sin(position.y * 23. + position.z * 31.)); if (part > 8.5 && aDent.w > 3.5) vColor = vec3(.02); }')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nif (aDent.z > 0.) { float dk = aDent.z * smoothstep(1.5, 0., distance(position.xz, aDent.xy)); transformed.xz -= normalize(aDent.xy + .001) * dk * .4; transformed += dk * .08 * vec3(sin(position.y * 19. + position.z * 11.), sin(position.x * 17. + position.z * 13.), sin(position.x * 15. + position.y * 21.)); float gone = mod(aDent.w, 4.); if ((part > 6.5 && part < 7.5 && mod(gone, 2.) > .5) || (part > 7.5 && part < 8.5 && gone > 1.5)) transformed = vec3(0., .5, 0.); }');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vGlow;\nvarying float vGlass;').replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .8, vGlass);').replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor *= 1. - vGlass;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vColor * vGlow;');
    ctx.look?.air?.U.patch.call(material, sh);
  };
  material.customProgramCacheKey = () => 'traffic-cars-3';

  // An instanced mesh for one style. Each style needs its own copy of the geometry because the per-car attributes live on it.
  const mesh = (kind, max) => {
    const k = kinds[kind], geo = k.geo.clone();
    const paint = new THREE.InstancedBufferAttribute(new Float32Array(max * 3).fill(1), 3), lamp = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3);
    paint.setUsage(THREE.DynamicDrawUsage); lamp.setUsage(THREE.DynamicDrawUsage); geo.setAttribute('aPaint', paint); geo.setAttribute('aLamp', lamp); const dent = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4); dent.setUsage(THREE.DynamicDrawUsage); geo.setAttribute('aDent', dent);
    const m = new THREE.InstancedMesh(geo, material, max); m.count = 0; m.frustumCulled = false; m.castShadow = true; m.receiveShadow = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.name = 'traffic-' + kind;
    return { mesh: m, paint, lamp, dent, kind: k, max };
  };
  const paints = PAINTS.map(lin);
  return { kinds, material, paints, patrolPaint: lin(PATROL_PAINT), mesh, wheelR: R };
};
