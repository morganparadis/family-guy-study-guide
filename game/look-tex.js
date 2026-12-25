// Canvas-painted pictures for look.js. Every tiling picture is seamless and covers 4 m by 4 m.
// Each painter gets (g, w, h, c, r, o): 2D context, size, base color, seeded random, options.
export const makePainters = (THREE, random) => {
  const hex = c => '#' + new THREE.Color(c ?? '#888888').getHexString();
  const rgb = c => { const n = parseInt(hex(c).slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
  const css = (r, g, b, a = 1) => `rgba(${Math.max(0, Math.min(255, r)) | 0},${Math.max(0, Math.min(255, g)) | 0},${Math.max(0, Math.min(255, b)) | 0},${a})`;
  // Lighter (k > 0) goes toward warm white, darker (k < 0) toward a cool shadow, like painted cels.
  const sh = (c, k, a = 1) => { const [r, g, b] = rgb(c); if (k >= 0) return css(r + (255 - r) * k, g + (250 - g) * k, b + (232 - b) * k, a); const m = 1 + k; return css(r * m * (1 + k * .08), g * m, b * Math.min(1, m * (1 - k * .22)), a); };
  const mix = (a, b, t, al = 1) => { const p = rgb(a), q = rgb(b); return css(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t, al); };
  const luma = c => { const [r, g, b] = rgb(c); return (r * .3 + g * .59 + b * .11) / 255; };
  const all9 = (g, w, h, fn) => { for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { g.save(); g.translate(i * w, j * h); fn(); g.restore(); } };
  // Draw something small at (x, y), repeated across the edges it touches so the picture tiles.
  const wrap = (g, w, h, x, y, rad, fn) => { for (const dx of x < rad ? [0, w] : x > w - rad ? [0, -w] : [0]) for (const dy of y < rad ? [0, h] : y > h - rad ? [0, -h] : [0]) { g.save(); g.translate(x + dx, y + dy); fn(); g.restore(); } };
  // One pass over the pixels: tiling cloudy tone changes (blots: [cells, strength, warmth]) and fine grain.
  const pass = (g, w, h, r, { grain = 0, blots = [] }) => {
    const im = g.getImageData(0, 0, w, h), d = im.data, L = blots.map(([n]) => Float32Array.from({ length: n * n }, r)), J = blots.length;
    // what depends only on the column is worked out one time, and what depends only on the row one time a row
    const X0 = blots.map(([n]) => Int32Array.from({ length: w }, (_, x) => x / w * n | 0)), SX = blots.map(([n], j) => Float64Array.from({ length: w }, (_, x) => { const t = x / w * n - X0[j][x]; return t * t * (3 - 2 * t); }));
    const N = blots.map(b => b[0]), A = blots.map(b => b[1]), W = blots.map(b => b[2] || 0), R0 = new Int32Array(J), R1 = new Int32Array(J), SY = new Float64Array(J);
    for (let y = 0, i = 0; y < h; y++) { for (let j = 0; j < J; j++) { const n = N[j], fy = y / h * n, y0 = fy | 0, ty = fy - y0; SY[j] = ty * ty * (3 - 2 * ty); R0[j] = y0 * n; R1[j] = (y0 + 1) % n * n; } for (let x = 0; x < w; x++, i += 4) {
      let k = 1 + (r() - .5) * grain, warm = 0;
      for (let j = 0; j < J; j++) {
        const l = L[j], x0 = X0[j][x], x1 = (x0 + 1) % N[j], sx = SX[j][x], sy = SY[j], a = R0[j], b = R1[j];
        const v = (l[a + x0] * (1 - sx) + l[a + x1] * sx) * (1 - sy) + (l[b + x0] * (1 - sx) + l[b + x1] * sx) * sy - .5;
        k += v * A[j]; warm += v * W[j];
      }
      d[i] = d[i] * k + warm * 40; d[i + 1] = d[i + 1] * k + warm * 16; d[i + 2] = d[i + 2] * k - warm * 34;
    } }
    g.putImageData(im, 0, 0);
  };
  const walk = (r, w, h, n, step = 12, turn = 1.3) => { let x = r() * w, y = r() * h, a = r() * 6.283; const p = [[x, y]]; for (let i = 0; i < n; i++) { a += (r() - .5) * turn; x += Math.cos(a) * step * (.6 + r()); y += Math.sin(a) * step * (.6 + r()); p.push([x, y]); } return p; };
  const line = (g, p, col, lw, ox = 0, oy = 0) => { g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy)); g.strokeStyle = col; g.lineWidth = lw; g.lineJoin = g.lineCap = 'round'; g.stroke(); };
  const rr = (g, x, y, w, h, q) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, q) : g.rect(x, y, w, h); };
  const box = (g, x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
  const grad = (g, x0, y0, x1, y1, stops) => { const q = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([t, c]) => q.addColorStop(t, c)); return q; };
  // A sunk (or raised) panel: beveled edges read as depth under any light.
  const panel = (g, x, y, w, h, c, depth = 4, raised = false) => {
    const lo = sh(c, -.34), hi = sh(c, .42);
    box(g, x, y, w, h, raised ? sh(c, .06) : sh(c, -.07));
    box(g, x, y, w, depth, raised ? hi : lo); box(g, x, y, depth, h, raised ? hi : lo);
    box(g, x, y + h - depth, w, depth, raised ? lo : hi); box(g, x + w - depth, y, depth, h, raised ? lo : hi);
  };

  const P = {};
  P.asphalt = { def: '#6c6b76', paint(g, w, h, c, r) {
    box(g, 0, 0, w, h, c); pass(g, w, h, r, { grain: .2, blots: [[3, .14, .12], [8, .12], [22, .1]] });
    for (let i = 0; i < 1500; i++) { const l = r() < .55; g.fillStyle = l ? sh(c, .3 + r() * .3, .5) : sh(c, -.4, .45); const s = .6 + r() * 1.5; g.fillRect(r() * w, r() * h, s, s); }
    for (let i = 0; i < 0; i++) { const x = r() * w, y = r() * h, pw = 50 + r() * 90, ph = 34 + r() * 70, a = (r() - .5) * .3, dark = i < 2; // (repair patches are added in world space by look.js)
      all9(g, w, h, () => { g.save(); g.translate(x, y); g.rotate(a); rr(g, -pw / 2, -ph / 2, pw, ph, 7); g.fillStyle = dark ? sh(c, -.26, .62) : sh(c, .16, .5); g.fill(); g.strokeStyle = sh(c, -.5, .55); g.lineWidth = 2.2; g.stroke(); g.restore(); }); }
    for (let i = 0; i < 2; i++) { const x = r() * w, y = r() * h, s = 26 + r() * 30; all9(g, w, h, () => { const q = g.createRadialGradient(x, y, 2, x, y, s); q.addColorStop(0, sh(c, -.6, .3)); q.addColorStop(1, sh(c, -.6, 0)); g.fillStyle = q; g.fillRect(x - s, y - s, s * 2, s * 2); }); } // oil spots
    for (let i = 0; i < 5; i++) { const p = walk(r, w, h, 6 + r() * 8 | 0, 12), lw = .8 + r() * 1; all9(g, w, h, () => { line(g, p, sh(c, .25, .2), lw + .6, 1, 1.2); line(g, p, sh(c, -.6, .62), lw); }); } // cracks
    
  } };
  P.sidewalk = { def: '#c3bba8', paint(g, w, h, c, r) {
    box(g, 0, 0, w, h, c); pass(g, w, h, r, { grain: .1, blots: [[3, .07, .25], [9, .08], [36, .07]] });
    for (let i = 0; i < 1100; i++) { g.fillStyle = r() < .5 ? sh(c, .35, .5) : sh(c, -.3, .4); const s = .6 + r() * 1.3; g.fillRect(r() * w, r() * h, s, s); }
    for (let i = 0; i < 3; i++) { const p = walk(r, w, h, 6 + r() * 6 | 0, 11); all9(g, w, h, () => line(g, p, sh(c, -.5, .55), .9)); }
    for (let i = 0; i < 7; i++) { const x = r() * w, y = r() * h, s = 2 + r() * 2.5; wrap(g, w, h, x, y, 6, () => { g.fillStyle = sh(c, -.45, .4); g.beginPath(); g.ellipse(0, 0, s, s * .8, r(), 0, 7); g.fill(); }); }
    const n = 3, s = w / n; for (let i = 0; i < n; i++) { // slab joints, with a lit lip beside each groove
      box(g, i * s - 2, 0, 4, h, sh(c, -.45, .85)); box(g, i * s + 2, 0, 1.5, h, sh(c, .5, .6)); box(g, i * s - 4, 0, 2, h, sh(c, -.2, .35));
      box(g, 0, i * s - 2, w, 4, sh(c, -.45, .85)); box(g, 0, i * s + 2, w, 1.5, sh(c, .5, .6)); box(g, 0, i * s - 4, w, 2, sh(c, -.2, .35)); }
  } };
  P.curb = { def: '#c4beb2', paint(g, w, h, c, r) {
    box(g, 0, 0, w, h, c); pass(g, w, h, r, { grain: .12, blots: [[4, .1], [14, .08]] });
    for (let i = 0; i < 14; i++) { const y = r() * h, x = r() * w, l = 20 + r() * 70; wrap(g, w, h, x, y, l, () => box(g, 0, 0, l, 1 + r() * 2.5, sh(c, -.6, .16 + r() * .2))); } // tire rubs
    for (let i = 0; i < 2; i++) { box(g, i * w / 2 - 1.5, 0, 3, h, sh(c, -.5, .8)); box(g, i * w / 2 + 1.5, 0, 1.5, h, sh(c, .5, .5)); }
  } };
  P.grass = { def: '#4f9f36', paint(g, w, h, c, r) {
    box(g, 0, 0, w, h, c); pass(g, w, h, r, { grain: .08, blots: [[3, .16, .5], [6, .14, .35], [15, .14], [44, .12]] });
    for (let i = 0; i < 70; i++) { const x = r() * w, y = r() * h, s = 14 + r() * 30, dark = r() < .55; wrap(g, w, h, x, y, s * 1.6, () => { const q = g.createRadialGradient(0, 0, 1, 0, 0, s); q.addColorStop(0, dark ? mix(c, '#1c6a34', .7, .5) : mix(c, '#c9e04e', .6, .42)); q.addColorStop(1, dark ? mix(c, '#1c6a34', .7, 0) : mix(c, '#c9e04e', .6, 0)); g.fillStyle = q; g.scale(1.5, .8); g.beginPath(); g.arc(0, 0, s, 0, 7); g.fill(); }); } // soft clumps
    const tones = [sh(c, -.3, .5), sh(c, -.18, .55), sh(c, .18, .5), mix(c, '#d9e84a', .45, .5), mix(c, '#1f7d3a', .5, .55)];
    for (let i = 0; i < 5200; i++) { const x = r() * w, y = r() * h, l = 4 + r() * 8, a = (r() - .5) * .9; g.strokeStyle = tones[r() * tones.length | 0]; g.lineWidth = .9 + r() * .8;
      wrap(g, w, h, x, y, 12, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(a * l * .3, -l * .6, a * l, -l); g.stroke(); }); }
    for (let i = 0; i < 46; i++) { const x = r() * w, y = r() * h, lit = r() < .5; g.strokeStyle = lit ? mix(c, '#e6f06a', .5, .7) : sh(c, -.36, .7); g.lineWidth = 1.3; // tufts
      wrap(g, w, h, x, y, 16, () => { for (let k = 0; k < 6; k++) { const a = (k - 2.5) * .22 + (r() - .5) * .2, l = 8 + r() * 6; g.beginPath(); g.moveTo(k - 3, 0); g.quadraticCurveTo(a * 4, -l * .6, a * l, -l); g.stroke(); } }); }
  } };
  P.dirt = { def: '#a97b4c', paint(g, w, h, c, r) {
    box(g, 0, 0, w, h, c); pass(g, w, h, r, { grain: .16, blots: [[3, .16, .3], [8, .14], [26, .12]] });
    for (let i = 0; i < 160; i++) { const x = r() * w, y = r() * h, s = 1.5 + r() * 4, col = r() < .5 ? sh(c, .3) : mix(c, '#8a8580', .6); wrap(g, w, h, x, y, 8, () => { g.fillStyle = sh(c, -.5, .5); g.beginPath(); g.ellipse(1, 1.4, s, s * .7, 0, 0, 7); g.fill(); g.fillStyle = col; g.beginPath(); g.ellipse(0, 0, s, s * .7, 0, 0, 7); g.fill(); }); }
    for (let i = 0; i < 4; i++) { const p = walk(r, w, h, 8, 12); all9(g, w, h, () => line(g, p, sh(c, -.45, .4), 1.2)); }
  } };
  P.siding = { tint: 1, def: '#f3ead2', paint(g, w, h, c, r) {
    const n = 16, b = h / n; box(g, 0, 0, w, h, c);
    for (let i = 0; i < n; i++) { const y = i * b, t = (r() - .5) * .05;
      g.fillStyle = grad(g, 0, y, 0, y + b, [[0, sh(c, -.07 + t)], [.3, sh(c, t - .01)], [1, sh(c, t)]]); g.fillRect(0, y, w, b);
      for (let k = 0; k < 5; k++) box(g, 0, y + 6 + r() * (b - 9), w, 1, sh(c, -.5, .03 + r() * .05)); // grain
      const sx = r() * w; box(g, sx, y, 1.5, b, sh(c, -.5, .5)); box(g, sx + 1.5, y, 1.5, b, sh(c, .5, .5)); // a board end
      g.fillStyle = grad(g, 0, y, 0, y + 9, [[0, sh(c, -.62, .6)], [.35, sh(c, -.5, .28)], [1, sh(c, -.5, 0)]]); g.fillRect(0, y, w, 9); // shadow under the board above
      box(g, 0, y, w, 2, sh(c, -.72, .8)); box(g, 0, y + b - 2, w, 2, sh(c, .6, .75)); }
    pass(g, w, h, r, { grain: .05, blots: [[4, .05], [11, .04]] });
  } };
  P.shingles = { tint: 1, def: '#8a5a48', paint(g, w, h, c, r) {
    const rows = 16, b = h / rows, n = 12, tw = w / n; box(g, 0, 0, w, h, sh(c, -.5));
    for (let i = 0; i < rows; i++) { const y = i * b, off = (i % 2 ? .5 : 0) * tw + (r() - .5) * 6;
      for (let k = -1; k <= n; k++) { const x = k * tw + off, t = (r() - .5) * .26, col = r() < .06 ? sh(c, -.3) : sh(c, t);
        for (const dx of [0, w, -w]) { if (x + dx > w || x + dx + tw < 0) continue;
          g.fillStyle = grad(g, 0, y, 0, y + b, [[0, sh(c, -.5)], [.3, col], [.85, col], [1, sh(c, t + .16)]]);
          rr(g, x + dx + 1, y, tw - 2, b - 2, [0, 0, 5, 5]); g.fill(); } }
      g.fillStyle = grad(g, 0, y, 0, y + 10, [[0, sh(c, -.75, .7)], [1, sh(c, -.7, 0)]]); g.fillRect(0, y, w, 10); }
    pass(g, w, h, r, { grain: .2, blots: [[3, .1, .15], [9, .08]] });
  } };
  P.brick = { def: '#b8553c', paint(g, w, h, c, r) {
    const rows = 32, b = h / rows, n = 12, bw = w / n, m = 3, mortar = '#ddd3c0'; box(g, 0, 0, w, h, mortar);
    for (let i = 0; i < rows; i++) for (let k = 0; k <= n; k++) { const x = (k - (i % 2 ? .5 : 0)) * bw, y = i * b, q = r();
      const col = q < .07 ? sh(c, -.34) : q < .16 ? mix(c, '#e09a5a', .5) : q < .24 ? mix(c, '#7a3a48', .45) : sh(c, (r() - .5) * .22);
      for (const dx of [0, w]) { const X = x + dx; if (X > w) continue; box(g, X + m / 2, y + m / 2, bw - m, b - m, col); box(g, X + m / 2, y + m / 2, bw - m, 1.5, sh(col, .3, .6)); box(g, X + m / 2, y + b - m / 2 - 2, bw - m, 2, sh(col, -.35, .6)); box(g, X + bw - m / 2, y + m / 2, 1.5, b - m, sh(mortar, -.4, .5)); } box(g, 0, y + b - m / 2, w, 1.2, sh(mortar, -.35, .45)); }
    pass(g, w, h, r, { grain: .13, blots: [[3, .1], [10, .08, .1]] });
  } };
  P.stucco = { tint: 1, def: '#f1dcb6', paint(g, w, h, c, r) {
    box(g, 0, 0, w, h, c); pass(g, w, h, r, { grain: .06, blots: [[3, .05], [12, .05], [56, .08]] });
    for (let i = 0; i < 2600; i++) { const x = r() * w, y = r() * h, s = .8 + r() * 1.6; wrap(g, w, h, x, y, 4, () => { g.fillStyle = sh(c, -.5, .2); g.beginPath(); g.arc(.8, .9, s, 0, 7); g.fill(); g.fillStyle = sh(c, .5, .5); g.beginPath(); g.arc(0, 0, s * .8, 0, 7); g.fill(); }); }
    for (let i = 0; i < 22; i++) { const x = r() * w, y = r() * h, s = 14 + r() * 26, a = r() * 6.28; wrap(g, w, h, x, y, 44, () => { g.strokeStyle = sh(c, -.5, .07); g.lineWidth = 1.5; g.beginPath(); g.arc(0, 0, s, a, a + 1.2); g.stroke(); }); } // trowel sweeps
  } };
  const grain = (g, w, h, c, r, y0, y1, n) => { for (let k = 0; k < n; k++) { const y = y0 + r() * (y1 - y0), f = 1 + (r() * 3 | 0), ph = r() * 6.28, am = 1 + r() * 2.5; g.strokeStyle = r() < .7 ? sh(c, -.5, .1 + r() * .16) : sh(c, .5, .2); g.lineWidth = .8 + r(); g.beginPath(); for (let x = 0; x <= w; x += 8) g.lineTo(x, Math.max(y0 + 1, Math.min(y1 - 1, y + Math.sin(x / w * 6.283 * f + ph) * am))); g.stroke(); } };
  const knot = (g, c, x, y, s) => { for (let k = 4; k > 0; k--) { g.strokeStyle = sh(c, -.55, .22); g.lineWidth = 1; g.beginPath(); g.ellipse(x, y, s * k * .55, s * k * .3, 0, 0, 7); g.stroke(); } g.fillStyle = sh(c, -.6, .6); g.beginPath(); g.ellipse(x, y, s * .5, s * .28, 0, 0, 7); g.fill(); };
  P.wood = { tint: 1, def: '#b07a45', paint(g, w, h, c, r) {
    box(g, 0, 0, w, h, c); pass(g, w, h, r, { grain: .05, blots: [[3, .08, .1], [1, .0]] }); grain(g, w, h, c, r, 0, h, 90);
    for (let i = 0; i < 4; i++) knot(g, c, 40 + r() * (w - 80), 30 + r() * (h - 60), 5 + r() * 5);
  } };
  P.planks = { tint: 1, def: '#c0915c', paint(g, w, h, c, r) {
    const n = 8, b = h / n; for (let i = 0; i < n; i++) { const y = i * b, col = sh(c, (r() - .5) * .16); box(g, 0, y, w, b, col); grain(g, w, h, col, r, y + 3, y + b - 3, 9);
      if (r() < .5) knot(g, col, 30 + r() * (w - 60), y + b / 2, 4 + r() * 3);
      const sx = 20 + r() * (w - 40); box(g, sx, y, 2.5, b, sh(c, -.7, .8)); box(g, sx + 2.5, y, 1.5, b, sh(c, .5, .4));
      for (const dx of [-9, 9]) for (const dy of [.25, .75]) { g.fillStyle = sh(c, -.7, .75); g.beginPath(); g.arc(sx + dx, y + b * dy, 2, 0, 7); g.fill(); g.fillStyle = sh(c, .6, .6); g.fillRect(sx + dx - 1, y + b * dy - 1.4, 1.2, 1.2); }
      box(g, 0, y, w, 3, sh(c, -.74, .85)); box(g, 0, y + 3, w, 3, sh(c, -.5, .3)); box(g, 0, y + b - 1.5, w, 1.5, sh(c, .55, .5)); }
    pass(g, w, h, r, { grain: .07, blots: [[4, .07]] });
  } };

  // Single objects: the whole picture is one window, door, and so on.
  const CURTAIN = ['#f7edd3', '#f3b9c2', '#bfe1f3', '#ccecc6', '#ffe58a', '#e3c9f0'];
  const windowPaint = lit => (g, w, h, c, r, o) => {
    const v = (o.variant ?? 0) | 0, cur = o.curtain || CURTAIN[Math.abs(v) % CURTAIN.length], style = Math.abs(v) % 3, ink = sh(c, -.78), f = w * .085, sill = h * .07;
    box(g, 0, 0, w, h, ink); box(g, 3, 3, w - 6, h - 6, c);
    box(g, 3, 3, w - 6, 3, sh(c, .6)); box(g, 3, 3, 3, h - 6, sh(c, .4)); box(g, w - 7, 3, 4, h - 6, sh(c, -.22)); // frame bevel
    const gx = f, gy = f, gw = w - f * 2, gh = h - f * 2 - sill;
    box(g, gx - 4, gy - 4, gw + 8, gh + 8, sh(c, -.3)); box(g, gx - 2, gy - 2, gw + 4, gh + 4, ink);
    g.save(); g.beginPath(); g.rect(gx, gy, gw, gh); g.clip();
    g.fillStyle = lit ? grad(g, 0, gy, 0, gy + gh, [[0, '#ffe98a'], [.55, '#ffcf5c'], [1, '#f79a3a']]) : grad(g, 0, gy, 0, gy + gh, [[0, '#1f4f8c'], [.45, '#3f86c4'], [.8, '#8cc7e8'], [1, '#c5e6f4']]); g.fillRect(gx, gy, gw, gh);
    if (lit) { const q = g.createRadialGradient(w * .5, gy + gh * .6, 4, w * .5, gy + gh * .6, gw * .6); q.addColorStop(0, 'rgba(255,255,235,.95)'); q.addColorStop(1, 'rgba(255,240,170,0)'); g.fillStyle = q; g.fillRect(gx, gy, gw, gh); }
    else { g.fillStyle = 'rgba(255,255,255,.5)'; for (const [x, y, s] of [[.3, .72, .2], [.44, .69, .26], [.6, .74, .2], [.74, .8, .14]]) { g.beginPath(); g.ellipse(gx + gw * x, gy + gh * y, gw * s, gw * s * .5, 0, 0, 7); g.fill(); } // a cloud in the glass
      box(g, gx, gy + gh * .9, gw, gh * .1, 'rgba(60,120,70,.4)'); }
    const drape = lit ? mix(cur, '#e8742a', .55) : cur, dk = lit ? '#b8501c' : sh(cur, -.34), top = gy, bot = gy + gh;
    if (style < 2) for (const s of [0, 1]) { g.save(); if (s) { g.translate(w, 0); g.scale(-1, 1); } // tied-back drapes
      g.beginPath(); g.moveTo(gx, top); g.lineTo(gx + gw * .47, top); g.bezierCurveTo(gx + gw * .44, top + gh * .34, gx + gw * .3, top + gh * .52, gx + gw * .13, top + gh * .62); g.bezierCurveTo(gx + gw * .2, top + gh * .78, gx + gw * .24, top + gh * .9, gx + gw * .25, bot); g.lineTo(gx, bot); g.closePath();
      g.fillStyle = grad(g, gx, 0, gx + gw * .47, 0, [[0, dk], [.25, drape], [.7, sh(drape, .2)], [1, drape]]); g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke();
      g.strokeStyle = dk; g.lineWidth = 1.6; for (const t of [.12, .22, .32, .4]) { g.beginPath(); g.moveTo(gx + gw * t, top); g.quadraticCurveTo(gx + gw * t * .9, top + gh * .4, gx + gw * .09, top + gh * .6); g.stroke(); }
      box(g, gx, top + gh * .59, gw * .15, gh * .045, dk); g.restore(); }
    else { const n = 9, bh = gh * .55 / n; for (let i = 0; i < n; i++) { g.fillStyle = grad(g, 0, top + i * bh, 0, top + (i + 1) * bh, [[0, sh(drape, .25)], [.8, drape], [1, dk]]); g.fillRect(gx, top + i * bh, gw, bh); } box(g, gx, top + n * bh, gw, 4, ink); } // blinds
    if (style === 1) { g.beginPath(); g.moveTo(gx, top); const n = 6; for (let i = 0; i < n; i++) g.quadraticCurveTo(gx + gw * (i + .5) / n, top + gh * .2, gx + gw * (i + 1) / n, top + gh * .1); g.lineTo(gx + gw, top); g.closePath(); g.fillStyle = sh(drape, .12); g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke(); } // valance
    if (!lit) { g.fillStyle = 'rgba(255,255,255,.26)'; for (const [a, b2] of [[.1, .26], [.34, .4]]) { g.beginPath(); g.moveTo(gx + gw * (a + .5), gy); g.lineTo(gx + gw * (b2 + .5), gy); g.lineTo(gx + gw * (b2 - .1), gy + gh); g.lineTo(gx + gw * (a - .1), gy + gh); g.fill(); } } // glare streaks
    g.fillStyle = grad(g, 0, gy, 0, gy + 16, [[0, 'rgba(10,20,50,.55)'], [1, 'rgba(10,20,50,0)']]); g.fillRect(gx, gy, gw, 16);
    g.fillStyle = grad(g, gx, 0, gx + 12, 0, [[0, 'rgba(10,20,50,.4)'], [1, 'rgba(10,20,50,0)']]); g.fillRect(gx, gy, 12, gh); g.restore();
    const bar = w * .035; // muntins: one upright, one meeting rail
    box(g, w / 2 - bar / 2 - 1.5, gy, bar + 3, gh, ink); box(g, w / 2 - bar / 2, gy, bar, gh, c); box(g, w / 2 - bar / 2, gy, 2, gh, sh(c, .6));
    box(g, gx, gy + gh * .5 - bar * .7 - 1.5, gw, bar * 1.4 + 3, ink); box(g, gx, gy + gh * .5 - bar * .7, gw, bar * 1.4, c); box(g, gx, gy + gh * .5 - bar * .7, gw, 2, sh(c, .6)); box(g, gx, gy + gh * .5 + bar * .7 - 3, gw, 3, sh(c, -.25));
    const sy = h - sill - 4; box(g, 0, sy - 2, w, sill + 6, ink); box(g, 2, sy, w - 4, sill, sh(c, .1)); box(g, 2, sy, w - 4, 4, sh(c, .7)); box(g, 2, sy + sill - 5, w - 4, 5, sh(c, -.3)); // sill
  };
  P.window = { single: 1, size: [256, 320], def: '#ffffff', paint: windowPaint(false) };
  P.windowLit = { single: 1, size: [256, 320], def: '#ffffff', paint: windowPaint(true) };
  P.door = { single: 1, size: [256, 512], def: '#b23a2c', paint(g, w, h, c, r, o) {
    const trim = o.trim || '#f6f1e6', ink = sh(c, -.8), f = w * .1;
    box(g, 0, 0, w, h, sh(trim, -.75)); box(g, 3, 3, w - 6, h - 3, trim); box(g, 3, 3, w - 6, 4, sh(trim, .6)); box(g, w - 8, 3, 5, h, sh(trim, -.2));
    const dx = f, dy = f, dw = w - f * 2, dh = h - f - 10;
    box(g, dx - 3, dy - 3, dw + 6, dh + 3, ink); g.fillStyle = grad(g, dx, 0, dx + dw, 0, [[0, sh(c, .1)], [.5, c], [1, sh(c, -.14)]]); g.fillRect(dx, dy, dw, dh);
    g.fillStyle = grad(g, 0, dy, 0, dy + 26, [[0, 'rgba(10,10,40,.5)'], [1, 'rgba(10,10,40,0)']]); g.fillRect(dx, dy, dw, 26); // shade from the frame
    const px = dw * .11, pw = (dw - px * 3) / 2, rowsY = [[.06, .2], [.31, .27], [.63, .3]];
    rowsY.forEach(([t, s], i) => [0, 1].forEach(k => { const x = dx + px + k * (pw + px), y = dy + dh * t, ph = dh * s;
      if (!i) { box(g, x - 2, y - 2, pw + 4, ph + 4, ink); g.fillStyle = grad(g, 0, y, 0, y + ph, [[0, '#2a5c98'], [1, '#9fd2ec']]); g.fillRect(x, y, pw, ph); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(x + pw * .5, y); g.lineTo(x + pw * .85, y); g.lineTo(x + pw * .4, y + ph); g.lineTo(x + pw * .05, y + ph); g.fill(); box(g, x, y, pw, 5, 'rgba(10,20,50,.45)'); }
      else { panel(g, x, y, pw, ph, c, 5); panel(g, x + 11, y + 11, pw - 22, ph - 22, c, 4, true); } }));
    const ky = dy + dh * .56, kx = dx + dw * .86; // brass knob and plate
    rr(g, kx - 9, ky - 24, 18, 48, 5); g.fillStyle = '#8a6412'; g.fill(); rr(g, kx - 7, ky - 22, 14, 44, 4); g.fillStyle = '#e2b53a'; g.fill();
    g.fillStyle = '#5a3f08'; g.beginPath(); g.arc(kx, ky - 4, 10, 0, 7); g.fill(); g.fillStyle = '#f5cf55'; g.beginPath(); g.arc(kx, ky - 5, 8.5, 0, 7); g.fill(); g.fillStyle = '#fff6c8'; g.beginPath(); g.arc(kx - 3, ky - 8, 3, 0, 7); g.fill(); box(g, kx - 1.5, ky + 10, 3, 7, '#5a3f08');
    const my = dy + dh * .595; rr(g, dx + dw * .32, my, dw * .36, 13, 3); g.fillStyle = '#5a3f08'; g.fill(); rr(g, dx + dw * .32 + 2, my + 2, dw * .36 - 4, 9, 2); g.fillStyle = '#e2b53a'; g.fill(); box(g, dx + dw * .36, my + 5, dw * .28, 2.5, '#5a3f08'); // mail slot
    box(g, dx, dy + dh - 30, dw, 30, 'rgba(60,40,20,.22)'); box(g, 0, h - 12, w, 12, '#57534f'); box(g, 0, h - 12, w, 3, '#8f8a84'); // scuffs, threshold
    pass(g, w, h, r, { grain: .04, blots: [[4, .05]] });
  } };
  P.garage = { single: 1, size: [512, 384], def: '#f4f0e6', paint(g, w, h, c, r, o) {
    const trim = o.trim || c, ink = sh(c, -.8), f = 16;
    box(g, 0, 0, w, h, ink); box(g, 3, 3, w - 6, h - 3, sh(trim, -.06)); box(g, 3, 3, w - 6, 4, sh(trim, .6));
    const dx = f, dy = f, dw = w - f * 2, dh = h - f, rows = 4, cols = 4, sh2 = dh / rows; box(g, dx - 3, dy - 3, dw + 6, dh + 3, ink); box(g, dx, dy, dw, dh, c);
    for (let i = 0; i < rows; i++) { const y = dy + i * sh2; g.fillStyle = grad(g, 0, y, 0, y + sh2, [[0, sh(c, .06)], [1, sh(c, -.08)]]); g.fillRect(dx, y, dw, sh2);
      for (let k = 0; k < cols; k++) { const pw = dw / cols, x = dx + k * pw + 12, pw2 = pw - 24, y2 = y + 13, ph = sh2 - 26;
        if (!i) { box(g, x - 3, y2 - 3, pw2 + 6, ph + 6, ink); g.fillStyle = grad(g, 0, y2, 0, y2 + ph, [[0, '#28588f'], [1, '#93cbe8']]); g.fillRect(x, y2, pw2, ph); g.fillStyle = 'rgba(255,255,255,.32)'; g.beginPath(); g.moveTo(x + pw2 * .45, y2); g.lineTo(x + pw2 * .7, y2); g.lineTo(x + pw2 * .4, y2 + ph); g.lineTo(x + pw2 * .15, y2 + ph); g.fill(); box(g, x, y2, pw2, 5, 'rgba(10,20,50,.45)'); box(g, x + pw2 / 2 - 2, y2, 4, ph, c); }
        else { panel(g, x, y2, pw2, ph, c, 4); panel(g, x + 9, y2 + 9, pw2 - 18, ph - 18, c, 3, true); } }
      box(g, dx, y, dw, 3, sh(c, -.6, .9)); box(g, dx, y + 3, dw, 2, sh(c, .6, .7)); }
    g.fillStyle = grad(g, 0, dy, 0, dy + 30, [[0, 'rgba(10,10,40,.5)'], [1, 'rgba(10,10,40,0)']]); g.fillRect(dx, dy, dw, 30);
    g.fillStyle = grad(g, 0, h - 60, 0, h, [[0, 'rgba(90,70,40,0)'], [1, 'rgba(90,70,40,.3)']]); g.fillRect(dx, h - 60, dw, 60); // road dirt
    rr(g, w / 2 - 26, h - 38, 52, 12, 5); g.fillStyle = '#33363c'; g.fill(); rr(g, w / 2 - 24, h - 37, 48, 6, 3); g.fillStyle = '#c9d0d6'; g.fill();
    pass(g, w, h, r, { grain: .04, blots: [[4, .04]] });
  } };
  // A picket fence with see-through gaps. Tiles sideways; top to bottom is the fence height.
  P.fence = { alpha: 1, size: [512, 256], def: '#ffffff', paint(g, w, h, c, r) {
    const n = 16, pw = w / n, ink = sh(c, -.8);
    for (const y of [h * .3, h * .72]) { box(g, 0, y - 2, w, 22, ink); box(g, 0, y, w, 18, sh(c, -.16)); box(g, 0, y, w, 4, sh(c, .3)); }
    for (let i = 0; i < n; i++) { const x = i * pw + 5, q = pw - 10, t = (r() - .5) * .06;
      g.beginPath(); g.moveTo(x, h); g.lineTo(x, 26); g.lineTo(x + q / 2, 3); g.lineTo(x + q, 26); g.lineTo(x + q, h); g.closePath();
      g.fillStyle = grad(g, x, 0, x + q, 0, [[0, sh(c, .3 + t)], [.3, sh(c, t)], [1, sh(c, -.2 + t)]]); g.fill(); g.strokeStyle = ink; g.lineWidth = 3; g.stroke();
      for (const y of [h * .3 + 9, h * .72 + 9]) { g.fillStyle = sh(c, -.6, .7); g.beginPath(); g.arc(x + q / 2, y, 2, 0, 7); g.fill(); }
      g.fillStyle = grad(g, 0, h - 26, 0, h, [[0, 'rgba(70,90,40,0)'], [1, 'rgba(70,90,40,.35)']]); g.fillRect(x + 1.5, h - 26, q - 3, 26); }
  } };
  P.leaves = { def: '#3f9c38', paint(g, w, h, c, r) {
    box(g, 0, 0, w, h, sh(c, -.3)); pass(g, w, h, r, { grain: .08, blots: [[3, .3, .3], [7, .2]] });
    const tones = [sh(c, -.42), sh(c, -.2), c, mix(c, '#9bd63c', .5), mix(c, '#d8ee5c', .6)];
    for (let layer = 0; layer < 5; layer++) for (let i = 0; i < (layer < 3 ? 620 : 300); i++) { const x = r() * w, y = r() * h, s = 5 + r() * 6, a = r() * 6.283; g.fillStyle = tones[layer];
      wrap(g, w, h, x, y, 14, () => { g.rotate(a); g.beginPath(); g.moveTo(-s, 0); g.quadraticCurveTo(0, -s * .7, s, 0); g.quadraticCurveTo(0, s * .7, -s, 0); g.fill(); if (layer > 1) { g.strokeStyle = sh(c, -.5, .35); g.lineWidth = .8; g.beginPath(); g.moveTo(-s, 0); g.lineTo(s, 0); g.stroke(); } }); }
  } };
  P.bark = { def: '#7d5537', size: [256, 256], paint(g, w, h, c, r) {
    box(g, 0, 0, w, h, c); pass(g, w, h, r, { grain: .12, blots: [[3, .16], [8, .12]] });
    for (let i = 0; i < 46; i++) { const x = r() * w, f = 1 + (r() * 2 | 0), ph = r() * 6.28, am = 2 + r() * 5, dark = r() < .65; g.strokeStyle = dark ? sh(c, -.55, .55) : sh(c, .35, .4); g.lineWidth = dark ? 1.5 + r() * 2.5 : 1 + r(); g.beginPath(); for (let y = 0; y <= h; y += 8) g.lineTo(x + Math.sin(y / h * 6.283 * f + ph) * am, y); g.stroke(); }
    for (let i = 0; i < 3; i++) { const x = 30 + r() * (w - 60), y = 30 + r() * (h - 60); g.save(); g.translate(x, y); g.rotate(1.57); knot(g, c, 0, 0, 5 + r() * 4); g.restore(); }
  } };
  P.metal = { tint: 1, def: '#b4bcc4', size: [256, 256], paint(g, w, h, c, r) {
    box(g, 0, 0, w, h, c); for (let i = 0; i < 260; i++) box(g, 0, r() * h, w, .6 + r() * 1.4, r() < .5 ? sh(c, -.5, .05 + r() * .06) : sh(c, .6, .12)); pass(g, w, h, r, { grain: .04, blots: [[3, .05]] });
  } };
  P.concrete = { def: '#bdb9b0', paint(g, w, h, c, r) {
    box(g, 0, 0, w, h, c); pass(g, w, h, r, { grain: .12, blots: [[3, .1, .15], [8, .1], [30, .08]] });
    for (let i = 0; i < 700; i++) { g.fillStyle = r() < .5 ? sh(c, .35, .45) : sh(c, -.4, .4); const s = .6 + r() * 1.6; g.fillRect(r() * w, r() * h, s, s); }
    for (let i = 0; i < 6; i++) { const x = r() * w, y = r() * h, l = 60 + r() * 120, ww = 8 + r() * 18; all9(g, w, h, () => { g.fillStyle = grad(g, 0, y, 0, y + l, [[0, sh(c, -.5, .16)], [1, sh(c, -.5, 0)]]); g.fillRect(x, y, ww, l); }); } // water stains
    for (let i = 0; i < 2; i++) { const p = walk(r, w, h, 9, 13); all9(g, w, h, () => line(g, p, sh(c, -.55, .6), 1)); }
    for (let i = 0; i < 2; i++) { box(g, i * w / 2 - 1.5, 0, 3, h, sh(c, -.42, .7)); box(g, i * w / 2 + 1.5, 0, 1.5, h, sh(c, .5, .5)); box(g, 0, i * h / 2 - 1.5, w, 3, sh(c, -.42, .7)); box(g, 0, i * h / 2 + 1.5, w, 1.5, sh(c, .5, .5));
      for (let k = 0; k < 2; k++) { g.fillStyle = sh(c, -.5, .6); g.beginPath(); g.arc(i * w / 2 + w / 4, k * h / 2 + h / 4, 4, 0, 7); g.fill(); } }
  } };
  P.awning = { def: '#d2161e', paint(g, w, h, c, r, o) {
    const n = 8, s = w / n, b = o.stripe || '#fff8e8'; for (let i = 0; i < n; i++) box(g, i * s, 0, s, h, i % 2 ? b : c);
    for (let i = 0; i < n * 2; i++) { g.fillStyle = grad(g, i * s / 2, 0, (i + 1) * s / 2, 0, [[0, 'rgba(255,255,255,.14)'], [.5, 'rgba(0,0,0,0)'], [1, 'rgba(20,10,50,.16)']]); g.fillRect(i * s / 2, 0, s / 2, h); } // soft folds
    for (let i = 0; i < n; i++) box(g, i * s - 1, 0, 2, h, 'rgba(20,10,40,.3)'); pass(g, w, h, r, { grain: .06, blots: [[4, .06]] });
  } };
  P.sign = { single: 1, sized: 1, def: '#111111', paint(g, w, h, c, r, o) {
    const bg = o.bg || '#ffd60a', text = String(o.text ?? ''), dark = luma(bg) < .5, ink = '#111', col = o.color ? hex(o.color) : dark ? '#ffffff' : ink, e = Math.min(w, h) * .07;
    box(g, 0, 0, w, h, ink); rr(g, 0, 0, w, h, e * 1.6); g.fillStyle = ink; g.fill();
    rr(g, e, e, w - e * 2, h - e * 2, e); g.fillStyle = grad(g, 0, 0, 0, h, [[0, sh(bg, .16)], [.6, bg], [1, sh(bg, -.14)]]); g.fill();
    rr(g, e * 1.7, e * 1.7, w - e * 3.4, h - e * 3.4, e * .6); g.strokeStyle = sh(bg, .5, .7); g.lineWidth = Math.max(1.5, e * .22); g.stroke();
    const lines = text.split('\n'), font = px => `${px}px "Lilita One","Arial Black",Impact,system-ui,sans-serif`; let px = (h - e * 4) / lines.length * .86; g.font = font(px);
    const wide = Math.max(1, ...lines.map(t => g.measureText(t).width)); if (wide > w - e * 6) px *= (w - e * 6) / wide; g.font = font(px); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    lines.forEach((t, i) => { const y = h / 2 + (i - (lines.length - 1) / 2) * px * 1.05 + px * .04; if (dark || o.color) { g.strokeStyle = ink; g.lineWidth = px * .16; g.strokeText(t, w / 2, y); } else { g.fillStyle = sh(bg, .6, .8); g.fillText(t, w / 2 + 1.5, y + 2); } g.fillStyle = col; g.fillText(t, w / 2, y); });
    for (const [x, y] of [[e * 2.2, e * 2.2], [w - e * 2.2, e * 2.2], [e * 2.2, h - e * 2.2], [w - e * 2.2, h - e * 2.2]]) { g.fillStyle = ink; g.beginPath(); g.arc(x, y, e * .42, 0, 7); g.fill(); g.fillStyle = '#d9dde2'; g.beginPath(); g.arc(x - .5, y - .5, e * .26, 0, 7); g.fill(); }
  } };
  P.rubber = { tint: 1, def: '#1e1e24', size: [128, 128], paint(g, w, h, c, r) { box(g, 0, 0, w, h, c); pass(g, w, h, r, { grain: .22, blots: [[4, .14]] }); } };

  const seedOf = s => { let n = 2166136261; for (let i = 0; i < s.length; i++) n = Math.imul(n ^ s.charCodeAt(i), 16777619); return n; };
  // Paints one picture. base is the color to paint with (a pale neutral when the material adds the color).
  const paint = (name, base, o = {}) => {
    const p = P[name]; if (!p) return null;
    let [w, h] = p.size || [512, 512];
    if (p.sized) { const ratio = Math.max(.25, Math.min(8, o.ratio || Math.max(1.6, Math.min(6, String(o.text ?? '').length * .42)))); w = ratio >= 1 ? 512 : Math.round(512 * ratio / 16) * 16; h = ratio >= 1 ? Math.max(64, Math.round(512 / ratio / 16) * 16) : 512; }
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const g = cv.getContext('2d', { willReadFrequently: true }); p.paint(g, w, h, hex(base), random(seedOf(name) + (o.variant | 0) * 977), o);
    return cv;
  };
  return { P, paint, hex, sh, mix };
};
