// Shops and landmarks, plus the one painted sheet they share: sign boards, house numbers, vents, shop-window displays, toy-block letters.
// The designs are original; the names on the signs come from the show.
import { PX, NX, PY, NY, PZ, NZ, SIDES } from './buildings-kit.js';
import { ST } from './buildings-parts.js';
import { makeBlocks } from './buildings-blocks.js';

import { WORDS, THEMES } from './buildings-signs.js';
const pad = (a, e) => [a[0] + e, a[1] + e, a[2] - e, a[3] - e];

export const makeAtlas = THREE => {
  const N = 1024, cv = document.createElement('canvas'); cv.width = cv.height = N; const g = cv.getContext('2d');
  const rect = (x, y, w, h, e = 1.5) => [(x + e) / N, 1 - (y + h - e) / N, (x + w - e) / N, 1 - (y + e) / N];
  const paint = () => {
    g.fillStyle = '#888'; g.fillRect(0, 0, N, N); g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let v = 0; v < 6; v++) { const x = (v % 2) * 512, y = (v >> 1) * 256, r = n => { const q = Math.sin(n * 91.7 + v * 13.1) * 43758.5; return q - Math.floor(q); }; // six shop-window displays, by what the shop sells
      const q = g.createLinearGradient(0, y, 0, y + 256); q.addColorStop(0, ['#3b2f2a', '#24364a', '#2f3a2c', '#3a2a3a', '#243a2c', '#2a2a33'][v]); q.addColorStop(1, ['#7a5c46', '#46678a', '#5d7350', '#6c5470', '#4f7a5a', '#55556a'][v]); g.fillStyle = q; g.fillRect(x, y, 512, 256);
      g.fillStyle = 'rgba(255,240,190,.5)'; g.beginPath(); g.ellipse(x + 256, y + 10, 300, 64, 0, 0, 7); g.fill();
      const COL = ['#e8b04a', '#d9534f', '#5bc0de', '#f0ead6', '#7cb342', '#b57edc', '#ff8a65'], WARM = ['#e0a85a', '#c98a45', '#f3d9a0', '#f48fb1', '#d99a4e', '#fff3d6', '#c23b2a'];
      for (let sh = 0; sh < 3; sh++) { const sy = y + 86 + sh * 70; g.fillStyle = v === 3 ? '#9aa3ab' : '#d9c7a0'; g.fillRect(x + 20, v === 3 ? sy - 56 : sy, 472, v === 3 ? 6 : 10); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x + 20, v === 3 ? sy - 50 : sy + 10, 472, 5);
        for (let i = 0, px = x + 30; px < x + 440; i++) { const w = 26 + r(sh * 31 + i) * 26, h = 26 + r(sh * 17 + i + 5) * 26, c = (v === 0 ? WARM : COL)[Math.floor(r(sh * 7 + i * 3) * 7)]; g.fillStyle = c;
          if (v === 0) { g.beginPath(); g.ellipse(px + w / 2, sy - h * .38, w / 2, h * .4, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.ellipse(px + w * .4, sy - h * .5, w * .2, h * .12, 0, 0, 7); g.fill(); }
          else if (v === 1) { g.fillRect(px, sy - h, w * .8, h); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(px + 3, sy - h + 4, w * .8 - 6, 6); }
          else if (v === 2) { g.fillRect(px + w * .1, sy - h * .75, w * .5, h * .75); g.fillRect(px + w * .25, sy - h, w * .2, h * .3); g.fillStyle = '#f6f1e2'; g.fillRect(px + w * .1, sy - h * .5, w * .5, h * .22); }
          else if (v === 3) { g.fillStyle = '#55585c'; g.fillRect(px + w / 2 - 1.5, sy - 52, 3, 8); g.fillStyle = c; g.beginPath(); g.moveTo(px + w * .3, sy - 44); g.lineTo(px + w * .7, sy - 44); g.lineTo(px + w, sy - 30); g.lineTo(px + w * .85, sy - 24); g.lineTo(px + w * .82, sy); g.lineTo(px + w * .18, sy); g.lineTo(px + w * .15, sy - 24); g.lineTo(px, sy - 30); g.closePath(); g.fill(); }
          else if (v === 4) { g.fillStyle = '#b5633f'; g.fillRect(px + w * .2, sy - h * .35, w * .6, h * .35); g.fillStyle = '#3aa046'; g.beginPath(); g.ellipse(px + w / 2, sy - h * .6, w * .45, h * .35, 0, 0, 7); g.fill(); g.fillStyle = c; for (let d = 0; d < 3; d++) { g.beginPath(); g.arc(px + w * (.3 + d * .2), sy - h * (.62 + (d % 2) * .18), 4.5, 0, 7); g.fill(); } }
          else { g.fillStyle = '#17171c'; g.beginPath(); g.arc(px + w / 2, sy - w / 2, w / 2, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(px + w / 2, sy - w / 2, w * .18, 0, 7); g.fill(); }
          px += w + 10; } }
      g.fillStyle = 'rgba(255,255,255,.15)'; g.beginPath(); g.moveTo(x + 120, y); g.lineTo(x + 220, y); g.lineTo(x + 80, y + 256); g.lineTo(x, y + 256); g.lineTo(x, y + 200); g.fill(); }
    for (let d = 0; d < 10; d++) { const x = d * 64, y = 768; g.fillStyle = '#1d1d22'; g.fillRect(x, y, 64, 96); g.font = '900 86px "Arial Black", Arial, sans-serif'; g.fillStyle = '#7a5a12'; g.fillText(String(d), x + 34, y + 54); g.fillStyle = '#f0c75a'; g.fillText(String(d), x + 32, y + 51); }
    ['A', 'B', 'C'].forEach((t, i) => { const x = 640 + i * 128, y = 768, c = ['#e53935', '#1e88e5', '#43a047'][i]; g.fillStyle = c; g.fillRect(x, y, 128, 128); g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(x + 12, y + 12, 104, 104); g.fillStyle = 'rgba(0,0,0,.1)'; g.fillRect(x + 12, y + 100, 104, 16);
      g.font = '900 92px "Arial Black", Arial, sans-serif'; g.fillStyle = c; g.fillText(t, x + 64, y + 68); });
    { const x = 0, y = 896; g.fillStyle = '#2c2c30'; g.fillRect(x, y, 128, 128); for (let i = 0; i < 8; i++) { g.fillStyle = '#e9e5da'; g.fillRect(x + 4, y + 4 + i * 15.5, 120, 9); g.fillStyle = '#b9b5aa'; g.fillRect(x + 4, y + 11 + i * 15.5, 120, 3); } }
    for (let k = 0; k < 3; k++) { const x = 128 + k * 256, y = 896, r = n => { const v = Math.sin(n * 91.7 + k * 13.1) * 43758.5; return v - Math.floor(v); }; // a shop window seen from the street
      const q = g.createLinearGradient(0, y, 0, y + 128); q.addColorStop(0, ['#3b2f2a', '#24364a', '#2f3a2c'][k]); q.addColorStop(1, ['#6a5246', '#3f5f80', '#55694a'][k]); g.fillStyle = q; g.fillRect(x, y, 256, 128);
      g.fillStyle = 'rgba(255,240,190,.5)'; g.beginPath(); g.ellipse(x + 128, y + 6, 150, 34, 0, 0, 7); g.fill();
      for (let s = 0; s < 3; s++) { const sy = y + 42 + s * 34; g.fillStyle = '#d9c7a0'; g.fillRect(x + 10, sy, 236, 5); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x + 10, sy + 5, 236, 3);
        for (let i = 0, px = x + 14; px < x + 232; i++) { const w = 10 + r(s * 31 + i) * 16, h = 10 + r(s * 17 + i + 5) * 16; g.fillStyle = ['#e8b04a', '#d9534f', '#5bc0de', '#f0ead6', '#7cb342', '#b57edc', '#ff8a65'][Math.floor(r(s * 7 + i * 3) * 7)];
          if (k === 0) { g.beginPath(); g.ellipse(px + w / 2, sy - h * .4, w / 2, h * .42, 0, 0, 7); g.fill(); } else g.fillRect(px, sy - h, w, h); px += w + 4; } }
      g.fillStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.moveTo(x + 60, y); g.lineTo(x + 110, y); g.lineTo(x + 40, y + 128); g.lineTo(x, y + 128); g.lineTo(x, y + 100); g.fill(); }
    { const x = 896, y = 896; g.fillStyle = '#fff'; g.fillRect(x, y, 128, 64); g.strokeStyle = '#c62828'; g.lineWidth = 6; g.strokeRect(x + 5, y + 5, 118, 54); g.font = '900 40px "Arial Black", Arial, sans-serif'; g.fillStyle = '#c62828'; g.fillText('OPEN', x + 64, y + 35); }
  };
  paint(); const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  document.fonts?.load('40px "Lilita One"').then(() => { paint(); tex.needsUpdate = true; }).catch(() => {});
  // balusters (lower half) for porch rails: see-through, tiles sideways
  const rc = document.createElement('canvas'); rc.width = 128; rc.height = 128; const h = rc.getContext('2d'); h.clearRect(0, 0, 128, 128);
  for (let i = 0; i < 4; i++) { const x = i * 32 + 9; h.fillStyle = '#6c6c6c'; h.fillRect(x - 2, 64, 18, 64); const q = h.createLinearGradient(x, 0, x + 14, 0); q.addColorStop(0, '#ffffff'); q.addColorStop(.6, '#f1f1f1'); q.addColorStop(1, '#bdbdbd'); h.fillStyle = q; h.fillRect(x, 64, 14, 64); }
  const railTex = new THREE.CanvasTexture(rc); railTex.colorSpace = THREE.SRGBColorSpace; railTex.wrapS = THREE.RepeatWrapping; railTex.anisotropy = 4;
  return { tex, railTex, digit: d => rect(d * 64 + 6, 768, 52, 96), vent: rect(0, 896, 128, 128), inside: v => rect((v % 2) * 512, (v % 6 >> 1) * 256, 512, 256), block: i => rect(640 + (i % 3) * 128, 768, 128, 128), open: rect(896, 896, 128, 64) };
};

export const makePlaces = (k, p, atlas, sheet, figure) => {
  const { S, front, back, right, left, body, gable, gableZ, hip, spire, ring, win, wins, door, porch, stoop, chimney, vent, acUnit, bush, post, rail, slab, steps, lamp, walk, roofVent, stack } = p;
  const { box, beam, poly, polyO, up, panel, at, tint, blob } = k;
  const H2 = Math.PI / 2;
  // A sign board that sticks out from the wall over the sidewalk, lettered on both faces so it reads from either direction of travel.
  const blade = (x, y, word, L = 3, hgt = .75) => { const z0 = .25;
    box('trim', x - .06, y - .06, z0, x + .06, y + hgt + .06, z0 + L, '#16161d'); beam('trim', [x, y + hgt + .22, 0], [x, y + hgt + .22, z0 + L + .1], .08, '#16161d'); for (const z of [z0 + .3, z0 + L - .3]) beam('trim', [x, y + hgt + .06, z], [x, y + hgt + .22, z], .05, '#16161d'); beam('trim', [x, y + hgt + 1.1, 0], [x, y + hgt + .22, z0 + L * .7], .05, '#16161d');
    for (const a of [H2, -H2]) at(x, y, z0 + L / 2, a, () => panel('signs', -L / 2 + .04, 0, L / 2 - .04, hgt, .065, null, sheet.cell(word))); };
  // One storefront on the wall the frame faces, from xa to xb: display windows, door, awning or canopy, and a big sign in the shop's own color.
  const shopFront = (xa, xb, o) => {
    const w = xb - xa, xm = (xa + xb) / 2, dw = 1.15, tc = o.trim || '#f4efe3', hy = 2.75, th = THEMES[o.word], ac = th[0], am = 'awning' + th[1], dx = o.doorX ?? xm;
    for (const [a, b] of dx < xa ? [[xa + .35, xb - .35]] : [[xa + .35, dx - dw / 2 - .28], [dx + dw / 2 + .28, xb - .35]]) { if (b - a < .7) continue;
      box('trim', a, 0, 0, b, .55, .1, tint(ac, .75), NZ); box('trim', a - .06, .55, 0, b + .06, .64, .16, tc, NZ);
      const uv = atlas.inside(th[2]), f = Math.min(1, (b - a) / 4.2), um = (uv[0] + uv[2]) / 2, hu = (uv[2] - uv[0]) / 2 * f; panel('decal', a, .64, b, hy, .03, null, [um - hu, uv[1], um + hu, uv[3]]); panel('glass', a, .64, b, hy, .07);
      for (const x of [a - .1, b]) box('trim', x, .64, 0, x + .1, hy, .11, tc, NZ | SIDES); const n = Math.round((b - a) / 1.6); for (let i = 1; i < n; i++) { const x = a + (b - a) * i / n; box('trim', x - .035, .64, .06, x + .035, hy, .1, tc, NZ | SIDES); } }
    if (dx > xa) { panel('door' + (o.i % 6), dx - dw / 2, 0, dx + dw / 2, 2.2, .03); p.wreath(dx, 1.85, .13, .24); for (const x of [dx - dw / 2 - .12, dx + dw / 2]) box('trim', x, 0, 0, x + .12, hy, .12, tc, NZ | SIDES);
      panel('glass', dx - dw / 2, 2.28, dx + dw / 2, hy, .05); box('trim', dx - dw / 2, 2.2, 0, dx + dw / 2, 2.28, .1, tc, NZ); panel('decal', dx - .22, 1.35, dx + .22, 1.57, .045, null, atlas.open);
      box('concrete', dx - dw / 2 - .15, -.3, 0, dx + dw / 2 + .15, 0, .35, '#b9b4aa', NZ | NY); }
    box('trim', xa + .2, hy, 0, xb - .2, hy + .16, .14, tc, NZ);
    const sw = Math.min(w - .8, o.signW || 4.4), sh = sw / 4, sy = o.signY ?? hy + .95;
    if (o.canopy) { const y = hy + .3, d = 1.5; box('trim', xa + .15, y, 0, xb - .15, y + .16, d, '#d9dde0', NZ); box('trim', xa + .15, y + .16, 0, xb - .15, y + .2, d + .04, ac, NZ); for (const x of [xa + .8, xb - .8]) beam('trim', [x, y + .16, d - .15], [x, y + 1.15, .02], .05, '#3a3a3e');
      at(0, 0, 1.4, 0, () => { box('trim', xm - sw / 2 - .08, y + .2, -.06, xm + sw / 2 + .08, y + .36 + sh, .06, '#16161d'); panel('signs', xm - sw / 2, y + .28, xm + sw / 2, y + .28 + sh, .065, null, sheet.cell(o.word)); for (const s of [-1, 1]) beam('trim', [xm + s * sw * .4, y + sh, -.06], [xm + s * sw * .4, y + .2, -.9], .05, '#3a3a3e'); }); return; }
    const board = () => { box('trim', xm - sw / 2 - .1, sy - .1, 0, xm + sw / 2 + .1, sy + sh + .1, .12, '#16161d', NZ); panel('signs', xm - sw / 2, sy, xm + sw / 2, sy + sh, .125, null, sheet.cell(o.word)); };
    if (o.awn === 'round') { const n = 5, A = xa + .15, B = xb - .15, q = Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI / 2 * i / n; return [hy - .4 + Math.sin(t) * .62, .02 + Math.cos(t) * 1.25]; }); for (let i = 0; i < n; i++) for (const s of [1, -1]) polyO(am, [[A, q[i][0], q[i][1]], [B, q[i][0], q[i][1]], [B, q[i + 1][0], q[i + 1][1]], [A, q[i + 1][0], q[i + 1][1]]], s > 0 ? ac : tint(ac, .6), [xm, hy - .4 + (s < 0 ? 3 : 0), s < 0 ? 3 : 0]); for (const x of [A, B]) polyO(am, [[x, hy - .4, .02], ...q.map(v => [x, v[0], v[1]])], tint(ac, .85), [xm, hy, .4]); board(); return; } // a rounded awning
    if (o.awn === 'split') { const n = Math.max(2, Math.round(w / 3.4)), W2 = (w - .3) / n; for (let i = 0; i < n; i++) { const A = xa + .3 + i * W2, B = A + W2 - .3, m = (A + B) / 2; for (const s of [1, -1]) { polyO(am, [[A, hy - .5, 1.15], [B, hy - .5, 1.15], [B - .25, hy + .25, .02], [A + .25, hy + .25, .02]], s > 0 ? ac : tint(ac, .6), [m, hy - s * 3, 0]); polyO(am, [[A, hy - .72, 1.15], [B, hy - .72, 1.15], [B, hy - .5, 1.15], [A, hy - .5, 1.15]], tint(ac, s > 0 ? 1 : .6), [m, hy, 1.15 - s]); } for (const [x, x2] of [[A, A + .25], [B, B - .25]]) polyO(am, [[x, hy - .5, 1.15], [x2, hy + .25, .02], [x, hy - .5, .02]], tint(ac, .85), [m, hy, .3]); } board(); return; } // one small awning over each window
    const y = hy + .22, d = 1.35, yo = y - .55, a = xa + .15, b = xb - .15, ref = [xm, yo - 1, d / 3];
    polyO(am, [[a, yo, d], [b, yo, d], [b, y, .02], [a, y, .02]], ac, ref); polyO(am, [[a, yo - .28, d], [b, yo - .28, d], [b, yo, d], [a, yo, d]], ac, [xm, yo, 0]);
    polyO(am, [[a, yo - .28, d], [b, yo - .28, d], [b, yo, d], [a, yo, d]], tint(ac, .6), [xm, yo, d + 1]); polyO(am, [[a, yo, d], [b, yo, d], [b, y, .02], [a, y, .02]], tint(ac, .55), [xm, y + 2, d]);
    for (const x of [a, b]) { polyO(am, [[x, yo, d], [x, y, .02], [x, yo, .02]], tint(ac, .85), [xm, yo, d / 2]); polyO(am, [[x, yo, d], [x, y, .02], [x, yo, .02]], tint(ac, .6), [x + (x < xm ? -1 : 1), yo, d / 2]); beam('trim', [x, yo, .02], [x, yo, d], .04, '#55585c'); }
    board();
  };
  const flatRoof = (x0, x1, z0, z1, y, par, c) => { // a tar roof behind a low wall
    polyO('concrete', [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], '#5c5a60', [0, y - 1, 0]);
    for (const [a, b, e, f] of [[x0, z0, x1, z0 + .3], [x0, z1 - .3, x1, z1], [x0, z0 + .3, x0 + .3, z1 - .3], [x1 - .3, z0 + .3, x1, z1 - .3]]) box('concrete', a, y, b, e, y + par + .1, f, c, NY | (b === z0 && f !== z1 ? NZ : 0) | (f === z1 && b !== z0 ? PZ : 0) | (a === x0 && e !== x1 ? NX : 0) | (e === x1 && a !== x0 ? PX : 0));
    box('trim', x0 + 1.6, y, z0 + 1.5, x0 + 3.2, y + .9, z0 + 2.9, '#aab0b3', NY); stack(x1 - 2, y + .4, z0 + 2);
  };

  // Shop buildings: front wall at z = 0, W wide. o: { style, words: [a, b], i }. Each shop takes its colors from what it sells and carries a giant figure on the roof.
  const flats = makeBlocks(k, p, sheet, flatRoof); // apartment houses, offices, and working buildings
  const shop = (W, D, o) => { if (o.flats) return flats(W, D, o); o.awn = ['slope', 'round', 'split'][o.words[0] % 3]; const hw = W / 2, Q = S.P, t0 = THEMES[o.words[0]], P = S.P = { ...Q, wall: t0[3], alt: t0[3], shut: t0[0] }, two = W >= 15.5 && o.words.length > 1, r = S.r, units = two ? [[-hw, 0, 0], [0, hw, 1]] : [[-hw, hw, 0]], turn = j => (j ? -.5 : .5);
    if (o.style === 0) { // brick block, two floors, bracketed cornice
      const h = 7.3; body(-hw, hw, -D, 0, h + .7, { mat: 'brick', col: P.brick, fd: S.fd }); flatRoof(-hw + .01, hw - .01, -D + .01, -.01, h, .7, '#c9c5bb');
      box('trim', -hw - .25, h - .15, -.3, hw + .25, h + .25, .3, P.trim, 0); box('trim', -hw - .12, h - .5, -.1, hw + .12, h - .15, .14, P.trim, PY); for (let x = -hw + .3; x < hw; x += .9) box('trim', x - .1, h - .45, .14, x + .1, h - .15, .28, P.trim, PY | NZ);
      box('concrete', -hw - .04, 3.25, 0, hw + .04, 3.5, .08, '#d8d2c4', NZ);
      front(0, () => { units.forEach(([a, b, j]) => { shopFront(a + .2, b - .2, { i: o.i + j, word: o.words[j], signY: 3.58, signW: 4.2, trim: P.trim, awn: o.awn }); const n = Math.max(2, Math.round((b - a) / 2.6)); for (let i = 0; i < n; i++) win(a + (b - a) * (i + .5) / n, 5.0, 1.05, 1.6, { head: true, trim: '#e3ddd0' });
          blade(two ? (j ? hw - .22 : -hw + .22) : -hw + .22, 4.85, o.words[j]); figure(o.words[j], (a + b) / 2, h + .8, -.9, 1.25, turn(j)); });
        for (const x of two ? [-hw + .22, 0, hw - .22] : [-hw + .22, hw - .22]) box('brick', x - .22, 0, 0, x + .22, h - .5, .12, tint(P.brick, .85), NZ | PY); });
      right(hw, () => { wins([D * .3, D * .7], 4.75, .95, 1.6, { trim: '#e3ddd0' }); door(D - 1.6, { m: 'door' + ((o.i + 3) % 6), trim: '#e3ddd0' }); }); left(-hw, () => wins([-D * .3, -D * .7], 4.75, .95, 1.6, { trim: '#e3ddd0' }));
      back(-D, () => { wins([-hw * .5, hw * .5], 4.75, .95, 1.6, { trim: '#e3ddd0' }); door(0, { m: 'door' + ((o.i + 4) % 6), trim: '#e3ddd0' }); });
    } else if (o.style === 1) { // clapboard store with its gable to the street
      const h = 4.1, w2 = Math.min(hw, 6.2), rise = w2 * .62; body(-w2, w2, -D, 0, h, { frieze: true });
      gableZ({ x0: -w2, x1: w2, z0: -D, z1: 0, y: h, rise, ov: .45, rake: .5 });
      front(0, () => { shopFront(-w2 + .25, w2 - .25, { i: o.i, word: o.words[0], canopy: o.words[0] % 4 === 1, awn: o.awn, signY: 3.2, trim: P.trim }); win(0, h + 1.0, 1.7, 1.1, { n: 2, shut: true }); blade(-w2 + .3, 3.9, o.words[0]); });
      figure(o.words[0], 0, h + rise - .15, -1.1, 1.2, .5); box('trim', -.6, h + rise - .6, -1.6, .6, h + rise - .1, -.6, P.trim, NY);
      right(w2, () => wins([D * .3, D * .7], 1.2, 1, 1.6)); left(-w2, () => { wins([-D * .25], 1.2, 1, 1.6); door(-D + 1.8, { m: 'door' + ((o.i + 2) % 6) }); }); back(-D, () => wins([-2, 2], 1.2, 1, 1.5));
      chimney(w2 - 1.6, w2 - .9, -D + 1.5, -D + 2.2, h + 1, h + rise + .4);
      if (two && hw - w2 > 2.2) { const x0 = w2, x1 = Math.min(hw, w2 + 5.5), hh = 3.6, t1 = THEMES[o.words[1]]; S.P = { ...P, wall: t1[3], shut: t1[0] }; body(x0, x1, -D + 2, -.8, hh, { skip: NX, mat: 'siding' }); gable({ x0: x0 - 1, x1, z0: -D + 2, z1: -.8, y: hh, rise: 1.7, rake0: 0, end0: 0, ov: .4 });
        front(-.8, () => { shopFront(x0 + .2, x1 - .2, { i: o.i + 1, word: o.words[1], signY: 2.95, canopy: true, trim: P.trim }); blade(x1 - .3, 3.4, o.words[1], 2.6, .65); }); right(x1, () => wins([D * .5], 1.2, 1, 1.5));
        figure(o.words[1], (x0 + x1) / 2, hh + 1.55, (-D + 1.2) / 2 + 1.2, 1.1, -.5); box('trim', (x0 + x1) / 2 - .6, hh + .9, (-D + 1.2) / 2 + .7, (x0 + x1) / 2 + .6, hh + 1.6, (-D + 1.2) / 2 + 1.7, P.trim, NY); S.P = P; }
    } else if (o.style === 3) { // brick below, shops' rooms above under a steep mansard roof with dormers
      const h = 4.2, w0 = o.words[0]; body(-hw, hw, -D, 0, h, { mat: 'brick', col: P.brick }); const c = .9, yr = h + 2.7, X = hw + .3; box('trim', -hw - .4, h - .3, -D - .2, hw + .4, h, .4, P.trim, 0);
      slab([[-X, h, .3], [X, h, .3], [hw - c, yr, -c], [-hw + c, yr, -c]], .15, [1, 0, 0, 0]); slab([[X, h, -D - .3], [-X, h, -D - .3], [-hw + c, yr, -D + c], [hw - c, yr, -D + c]], .15, [1, 0, 0, 0]); for (const s of [-1, 1]) slab([[s * X, h, .3], [s * X, h, -D - .3], [s * (hw - c), yr, -D + c], [s * (hw - c), yr, -c]], .15, [1, 0, 0, 0]); box('concrete', -hw + c - .1, yr - .05, -D + c - .1, hw - c + .1, yr + .15, -c + .1, '#5c5a60', NY);
      for (let i = 0, n = Math.max(2, Math.round(W / 4)); i < n; i++) p.dormer(-hw + W * (i + .5) / n, -.05, h + .6, { len: 1.1, w: 1.6, h: 1.2, rise: .55, win: { n: 2 } }); front(0, () => { shopFront(-hw + .25, hw - .25, { i: o.i, word: w0, awn: o.awn, signY: 3.02, signW: 3.4, trim: P.trim, doorX: -hw * .5 }); blade(hw - .3, 3.1, w0); }); figure(w0, 0, yr + .1, -2.2, 1.2, .5); right(hw, () => wins([D * .3, D * .7], 1.2, 1, 1.6)); left(-hw, () => wins([-D * .3, -D * .7], 1.2, 1, 1.6)); back(-D, () => door(0));
    } else if (o.style === 4) { // an old wooden store: a tall round-topped front wall hiding a low gable
      const h = 3.7, w0 = o.words[0], ht = 5.6, arc = Array.from({ length: 9 }, (_, i) => { const t = Math.PI * i / 8; return [Math.cos(t) * hw * .55, ht + Math.sin(t) * 1.1]; }); body(-hw, hw, -D, 0, h, { mat: 'shingles' }); gableZ({ x0: -hw, x1: hw, z0: -D, z1: -.5, y: h, rise: 1.7, ov: .3, rake: .3, rake1: 0, gMat: 'shingles', gCol: P.wall });
      box('siding', -hw - .1, h, -.45, hw + .1, ht, .03, P.wall, NY); for (const [z, m] of [[.03, 1], [-.45, -9]]) polyO('siding', arc.map(q => [q[0], q[1], z]), P.wall, [0, ht, z - m]); for (let i = 0; i < 8; i++) polyO('trim', [[arc[i][0], arc[i][1], -.5], [arc[i][0], arc[i][1], .12], [arc[i + 1][0], arc[i + 1][1], .12], [arc[i + 1][0], arc[i + 1][1], -.5]], t0[0], [0, ht, 0]); for (const s of [-1, 1]) { box('trim', Math.min(s * hw * .55, s * (hw + .15)), ht, -.5, Math.max(s * hw * .55, s * (hw + .15)), ht + .15, .12, t0[0]); box('trim', s * hw - .15, 0, 0, s * hw + .15, ht, .12, P.trim, NZ | SIDES); }
      front(0, () => { shopFront(-hw + .35, hw - .35, { i: o.i, word: w0, awn: o.awn, signY: 4.05, signW: 5, trim: P.trim, doorX: hw * .45 }); blade(-hw + .3, 4.0, w0); }); figure(w0, 0, ht + 1.05, -.25, 1.15, .5); box('trim', -.6, ht, -.8, .6, ht + 1.1, -.1, P.trim, NY); right(hw, () => wins([D * .5], 1.2, 1.5, 1.4, { n: 2 })); left(-hw, () => wins([-D * .5], 1.2, 1.5, 1.4, { n: 2 })); back(-D, () => door(0)); chimney(-hw + 1.4, -hw + 2.1, -D + 1.2, -D + 1.9, h, h + 2.2);
    } else if (o.style === 5) { // a hip-roofed corner store with a pointed tower over the door
      const h = 4.3, w0 = o.words[0], tx = hw - 1.9, tw = 1.7; body(-hw, hw, -D, 0, h, { frieze: true }); hip({ x0: -hw, x1: hw, z0: -D, z1: 0, y: h, rise: 2.3, ov: .5 }); body(tx - tw, tx + tw, -2.6, .7, 6.6, { frieze: true, skip: 0 }); p.spire(tx - tw, tx + tw, -2.6, .7, 6.6, 3, .4, P.roof); front(.7, () => { door(tx, { trim: P.trim, m: 'door' + (o.i % 6), side: true }); win(tx, 4.4, 1.7, 1.3, { n: 2 }); }); right(tx + tw, () => win(.95, 4.4, 1.2, 1.3)); left(tx - tw, () => win(-.95, 4.9, 1, .9)); stoop(tx, .7, 2, .5);
      front(0, () => { shopFront(-hw + .25, tx - tw - .1, { i: o.i, word: w0, awn: o.awn, signY: 3.15, signW: 4, trim: P.trim, doorX: -99 /* its door is in the tower */ }); blade(-hw + .3, 4.1, w0); }); const fx = -hw * .35; box('trim', fx - .8, h + 1, -2.6, fx + .8, h + 1.75, -1.2, P.trim, NY); figure(w0, fx, h + 1.7, -1.9, 1.2, .5); right(hw, () => wins([D * .4, D * .75], 1.2, 1, 1.6)); left(-hw, () => wins([-D * .3, -D * .7], 1.2, 1, 1.6)); back(-D, () => door(0));
    } else { // stucco block with a stepped front wall and a flat canopy
      const h = 4.5; body(-hw, hw, -D, 0, h + .5, { mat: 'stucco', col: P.alt, fd: S.fd }); flatRoof(-hw + .01, hw - .01, -D + .01, -.01, h, .5, '#d8d2c4');
      box('stucco', -hw * .62, h + .5, -.5, hw * .62, h + 1.15, .02, P.alt, NY); box('stucco', -hw * .3, h + 1.15, -.5, hw * .3, h + 1.6, .02, P.alt, NY);
      p.strand([-hw, h + .5, .13], [hw, h + .5, .13]); const top = x => Math.abs(x) < hw * .3 ? h + 1.7 : Math.abs(x) < hw * .62 ? h + 1.25 : h + .6;
      for (const [a, b, y] of [[-hw, hw, h + .5], [-hw * .62, hw * .62, h + 1.15], [-hw * .3, hw * .3, h + 1.6]]) box('trim', a - .06, y - .02, -.56, b + .06, y + .1, .08, t0[0], NY);
      front(0, () => units.forEach(([a, b, j]) => { const c = THEMES[o.words[j]][0]; box('trim', a - .02, 3.4, 0, b + .02, 3.56, .05, c, NZ); box('trim', a - .02, 0, 0, b + .02, .5, .05, tint(c, .7), NZ); if (j) box('stucco', a, .5, 0, b, 3.4, .03, THEMES[o.words[j]][3], NZ | SIDES);
        shopFront(a + .25, b - .25, { i: o.i + j, word: o.words[j], canopy: o.words[0] % 2 === 1, awn: o.awn, signY: 3.72, signW: two ? 4.2 : 4.8, trim: '#f4efe3' }); blade(two ? (j ? hw - .25 : -hw + .25) : -hw + .25, 3.75, o.words[j]); figure(o.words[j], (a + b) / 2, top((a + b) / 2), -.3, 1.2, turn(j)); }));
      right(hw, () => { wins([D * .35], 1.3, 1.4, 1.3, { n: 2 }); door(D - 1.5, { m: 'door' + ((o.i + 3) % 6) }); }); left(-hw, () => wins([-D * .5], 1.3, 1.4, 1.3, { n: 2 })); back(-D, () => door(1, { m: 'door' + ((o.i + 4) % 6) }));
    }
    S.P = Q; return { z: .4, x: 0 };
  };

  // Preschool: mustard-yellow walls under blue-green shingles, red window frames, a square tower with a red flag, a front gable painted with flowers and butterflies,
  // and a white sign with toy blocks. Front wall at z = 0; the play yard is drawn by the town beside it.
  const TOY = ['#e53935', '#1e88e5', '#43a047', '#fdd835', '#fb8c00', '#8e24aa'];
  const preschool = W => { const hw = W / 2, D = 10, h = 3.1, Q = S.P, YEL = '#e6b93c', TEAL = '#4c8a90', RED = '#b3262b', P = S.P = { ...Q, wallMat: 'siding', wall: YEL, alt: YEL, trim: '#f3ead0', soffit: '#d9cfae', roof: TEAL, gutter: '#f3ead0', foundMat: 'concrete', found: '#aeaaa0', gable: null, gableMat: null }, rw = { trim: RED, c: .15 };
    body(-hw, hw, -D, 0, h, { boards: false }); gable({ x0: -hw, x1: hw, z0: -D, z1: 0, y: h, rise: 2.7, ov: .7, rake: .5 });
    const a0 = 1.9, a1 = hw - .3, am = (a0 + a1) / 2, zf = 2, ar = 2.3; body(a0, a1, 0, zf, h, { boards: false, skip: NZ }); gableZ({ x0: a0, x1: a1, z0: -3.4, z1: zf, y: h, rise: ar, ov: .5, rake0: 0, rake1: .45, end0: 0, down: false });
    const petals = (x, y, r, c, c2) => { for (let i = 0; i < 5; i++) { const t = i * 1.257 + .3, p = x + Math.cos(t) * r * .62, q = y + Math.sin(t) * r * .62, e = r * .5; polyO('trim', Array.from({ length: 6 }, (_, j) => [p + Math.cos(j * 1.047) * e, q + Math.sin(j * 1.047) * e, .05 + i * .004]), c, [p, q, -9]); } polyO('trim', Array.from({ length: 6 }, (_, j) => [x + Math.cos(j * 1.047) * r * .34, y + Math.sin(j * 1.047) * r * .34, .1]), c2, [x, y, -9]); };
    const fly = (x, y, r, c, c2) => { for (const s of [-1, 1]) { polyO('trim', [[x, y, .05], [x + s * r, y + r * .85, .05], [x + s * r * 1.15, y + r * .3, .05], [x + s * r * .5, y - .02, .05]], c, [x, y, -9]); polyO('trim', [[x, y, .05], [x + s * r * .5, y - .02, .05], [x + s * r * .8, y - r * .55, .05], [x + s * r * .25, y - r * .6, .05]], c2, [x, y, -9]); } box('trim', x - .035, y - r * .5, .05, x + .035, y + r * .5, .1, '#3a2a3a', NZ); };
    front(zf, () => { win(am, 1, 2.6, 1.5, { n: 3, ...rw }); for (const [x, y, c] of [[a0 + .5, 1.9, '#b57edc'], [a0 + .5, 1, '#f27fb2'], [a1 - .5, 1.9, '#f27fb2'], [a1 - .5, 1, '#b57edc']]) petals(x, y, .3, c, '#fdd835');
      petals(am, h + .55, .42, '#d6336c', '#fdd835'); fly(am - 1.25, h + .55, .42, '#8e4fc0', '#5b7fe0'); fly(am + 1.25, h + .55, .42, '#e0569a', '#8e4fc0'); fly(am, h + 1.35, .36, '#5b7fe0', '#e0569a'); });
    // the tower over the front door
    const tw = 1.55, th = 6.7, tz = .7; body(-tw, tw, -2.6, tz, th, { boards: false }); gable({ x0: -tw, x1: tw, z0: -2.6, z1: tz, y: th, rise: 1, ov: .35, rake: .35, down: false, gut: false }); beam('trim', [tw - .4, th + .9, -.95], [tw - .4, th + 2.7, -.95], .07, '#5a5550');
    for (const s of [-9, 9]) polyO('trim', [[tw - .4, th + 2.7, -.95], [tw - .4, th + 1.95, -.95], [tw + .4, th + 2.05, -.95], [tw + 1, th + 2.35, -.95]], '#e2472f', [tw, th, -.95 - s]);
    front(tz, () => { for (const s of [-.6, .6]) panel('door' + (s < 0 ? 0 : 3), s - .6, 0, s + .6, 2.2, .03); for (const x of [-1.38, -.06, 1.2]) box('trim', x, 0, 0, x + .18, 2.38, .12, RED, NZ | SIDES); box('trim', -1.42, 2.2, 0, 1.42, 2.42, .14, RED, NZ);
      box('trim', -1.5, 2.62, 0, 1.5, 3.4, .1, '#2f63c0', NZ); panel('signs', -1.42, 2.67, 1.42, 3.35, .13, null, sheet.cell(23)); win(0, 4.4, 1.5, 1.4, { n: 2, ...rw }); });
    right(tw, () => win(1, 4.7, 1, 1, { n: 1, ...rw })); left(-tw, () => win(-1, 4.7, 1, 1, { n: 1, ...rw }));
    front(0, () => wins([-hw + 1.6, -hw + 4.4], 1.05, 1.7, 1.45, { n: 2, ...rw }));
    // the lawn sign: a white board in a blue frame, with toy blocks under the name
    { const x = -hw + 2.4, z = 4.6, y = S.ground(x, z), w = 1.75; for (const s of [-1, 1]) box('trim', x + s * (w - .2) - .1, y - .2, z - .1, x + s * (w - .2) + .1, y + .5, z + .1, '#8a5a34', NY); box('trim', x - w, y + .4, z - .12, x + w, y + 2.55, z + .12, '#2f63c0'); for (const r of [0, Math.PI]) at(x, y, z, r, () => { box('trim', -w + .12, .52, .12, w - .12, 2.43, .15, '#fbf9f2', NZ); panel('signs', -1.5, 1.6, 1.5, 2.35, .18, null, sheet.cell(23)); [-.85, 0, .85].forEach((q, i) => panel('decal', q - .33, .72, q + .33, 1.38, .18, null, atlas.block(k.flipped() ? 2 - i : i))); }); S.sol(x - w, x + w, z - .15, z + .15, 2.5); }
    right(hw, () => { wins([2.4, 5, 7.6], 1.05, 1.5, 1.45, { n: 2, ...rw }); }); left(-hw, () => { wins([-2.2, -7.6], 1.05, 1.5, 1.45, { n: 2, ...rw }); door(-4.9, { m: 'door1', trim: RED }); stoop(-4.9, 0, 1.8, 1, {}); });
    back(-D, () => { wins([-5, -1.7, 1.7, 5], 1.05, 1.6, 1.45, { n: 2, ...rw }); });
    [-hw + .8, -hw + 3, -hw + 5.2].forEach((x, i) => bush(x, .8, .55, ['#ffffff', '#d9f0c0'][i % 2], .9)); [a0 + .9, am, a1 - .9].forEach((x, i) => bush(x, zf + .7, .5, ['#d9f0c0', '#ffffff'][i % 2], .9)); acUnit(hw - 2, -D - 1);
    const end = stoop(0, tz, 3, 1.3, {}); S.P = Q; return end;
  };
  // The play yard: picket fence, sandbox, swings, slide, and a playhouse. Corners in the frame it is called in.
  const playYard = (x0, x1, z0, z1, gateZ) => {
    const pick = (ax, az, bx, bz) => { const l = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(l / 2.4));
      for (let i = 0; i < n; i++) { const pa = [ax + (bx - ax) * i / n, az + (bz - az) * i / n], pb = [ax + (bx - ax) * (i + 1) / n, az + (bz - az) * (i + 1) / n], ya = S.ground(pa[0], pa[1]), yb = S.ground(pb[0], pb[1]), u = l / n / 2.4;
        poly('fence', [[pa[0], ya, pa[1]], [pb[0], yb, pb[1]], [pb[0], yb + 1.1, pb[1]], [pa[0], ya + 1.1, pa[1]]], '#ffffff', [[0, 0], [u, 0], [u, 1], [0, 1]]);
        box('trim', pa[0] - .07, ya - .2, pa[1] - .07, pa[0] + .07, ya + 1.2, pa[1] + .07, TOY[Math.abs(Math.round(pa[0] * 3 + pa[1] * 5)) % 6], NY); }
      S.sol(Math.min(ax, bx) - .06, Math.max(ax, bx) + .06, Math.min(az, bz) - .06, Math.max(az, bz) + .06, 1.1); };
    pick(x0, z0, x1, z0); pick(x0, z0, x0, z1); pick(x0, z1, x1, z1); pick(x1, z0, x1, gateZ - .8); pick(x1, gateZ + .8, x1, z1);
    for (const z of [gateZ - .8, gateZ + .8]) { const y = S.ground(x1, z); box('trim', x1 - .1, y, z - .1, x1 + .1, y + 1.5, z + .1, '#ffffff', NY); blob('trim', x1, y + 1.6, z, .16, .16, .16, TOY[3], 5, z); }
    const xm = (x0 + x1) / 2, zm = (z0 + z1) / 2;
    { const x = x0 + 3, z = z1 - 3.2, y = S.ground(x, z); box('planks', x - 1.8, y - .1, z - 1.8, x + 1.8, y + .32, z + 1.8, '#e0a84a', NY); box('stucco', x - 1.6, y + .2, z - 1.6, x + 1.6, y + .34, z + 1.6, '#f3e2a8', NY | SIDES); // sandbox
      blob('trim', x + .7, y + .42, z - .5, .3, .22, .3, TOY[0], 5, 9); box('trim', x - .9, y + .34, z + .4, x - .5, y + .62, z + .8, TOY[1], NY); }
    { const x = x1 - 3.6, z = z1 - 2.8, y = S.ground(x, z), c = TOY[1], top = 2.5, sp = 2.2; // swing set
      for (const s of [-1, 1]) { beam('trim', [x + s * sp, y + top, z], [x + s * sp, y - .1, z - 1.2], .11, c); beam('trim', [x + s * sp, y + top, z], [x + s * sp, y - .1, z + 1.2], .11, c); }
      beam('trim', [x - sp - .15, y + top, z], [x + sp + .15, y + top, z], .12, TOY[0], .12, true);
      for (const [sx, c2] of [[-1, TOY[3]], [1, TOY[2]]]) { for (const e of [-.25, .25]) beam('trim', [x + sx + e, y + top, z], [x + sx + e, y + .55, z + sx * .25], .03, '#55585c'); box('trim', x + sx - .3, y + .5, z + sx * .25 - .12, x + sx + .3, y + .56, z + sx * .25 + .12, c2); } }
    { const x = xm - .5, z = z0 + 3.4, y = S.ground(x, z), ph = 1.5; // slide
      for (const [a, b] of [[-.55, -.55], [.55, -.55], [-.55, .55], [.55, .55]]) box('trim', x + a - .06, y - .1, z + b - .06, x + a + .06, y + ph + .9, z + b + .06, TOY[4], NY);
      box('planks', x - .62, y + ph - .08, z - .62, x + .62, y + ph, z + .62, '#e0a84a'); for (const s of [-1, 1]) beam('trim', [x + s * .55, y + ph + .85, z - .55], [x + s * .55, y + ph + .85, z + .55], .07, TOY[4]);
      polyO('trim', [[x + .62, y + ph, z - .4], [x + .62, y + ph, z + .4], [x + 3.3, y + .15, z + .4], [x + 3.3, y + .15, z - .4]], TOY[3], [x + 2, y - 3, z]); polyO('trim', [[x + .62, y + ph, z - .4], [x + .62, y + ph, z + .4], [x + 3.3, y + .15, z + .4], [x + 3.3, y + .15, z - .4]], tint(TOY[3], .6), [x + 2, y + 5, z]);
      for (const s of [-1, 1]) beam('trim', [x + .62, y + ph + .12, z + s * .42], [x + 3.3, y + .27, z + s * .42], .06, TOY[0], .22);
      for (let i = 1; i < 6; i++) beam('trim', [x - .62 - (6 - i) * .12, y + i * .25, z - .35], [x - .62 - (6 - i) * .12, y + i * .25, z + .35], .06, TOY[2], .05); for (const s of [-1, 1]) beam('trim', [x - 1.4, y - .05, z + s * .38], [x - .62, y + ph, z + s * .38], .06, TOY[2]);
      S.sol(x - .65, x + .65, z - .65, z + .65, 2.4); }
    { const x = x0 + 2.6, z = z0 + 2.8, y = S.ground(x, z), a = 1.05, hh = 1.6; // playhouse
      at(x, y, z, .3, () => { box('siding', -a, -.1, -a, a, hh, a, TOY[3], NY | PY); slab([[-a - .25, hh - .15, a + .2], [a + .25, hh - .15, a + .2], [a + .25, hh + .85, 0], [-a - .25, hh + .85, 0]], .1, [1, 1, 0, 1], TOY[0], '#ffffff'); slab([[a + .25, hh - .15, -a - .2], [-a - .25, hh - .15, -a - .2], [-a - .25, hh + .85, 0], [a + .25, hh + .85, 0]], .1, [1, 1, 0, 1], TOY[0], '#ffffff');
        for (const s of [-1, 1]) polyO('siding', [[s * a, hh, -a], [s * a, hh, a], [s * a, hh + .8, 0]], TOY[3], [0, hh, 0]); front(a, () => box('trim', -.35, 0, 0, .35, 1.2, .02, TOY[1], NZ)); right(a, () => win(0, .6, .6, .6, { c: .08, trim: '#ffffff' })); S.sol(-a, a, -a, a, 2); }); }
    for (const [dx, dz, c] of [[2.2, .8, 0], [3.1, 1.5, 2], [2.4, 2.1, 5]]) { const x = xm + dx, z = zm + dz - 1, y = S.ground(x, z); box('trim', x - .3, y, z - .3, x + .3, y + .6, z + .3, TOY[c], NY); }
  };

  // A plain brick hall with columns and a cupola, for any landmark with no design of its own.
  const hall = W => { const hw = Math.min(W / 2, 7.5), D = 11, h = 5.6, P = S.P;
    body(-hw, hw, -D, 0, h, { mat: 'brick', col: P.brick }); ring(-hw, hw, -D, 0, h - .4, h, .06, '#f4efe3');
    const g = gableZ({ x0: -hw, x1: hw, z0: -D, z1: 2.6, y: h, rise: hw * .45, ov: .4, rake: .4, gMat: 'trim', gCol: '#f4efe3' });
    const end = porch({ x0: -hw, x1: hw, z0: 0, z1: 2.6, xs: [-hw + .4, -hw / 3, hw / 3, hw - .4], gap: [-hw / 3 + .3, hw / 3 - .3], roof: 'main', beam: h - .3, post: { w: .5, col: '#f4efe3' }, rail: false, solid: true, stepMat: 'concrete', deckCol: '#c9c5bb', pierMat: 'concrete' });
    front(0, () => { door(0, { side: true, ped: true, trim: '#f4efe3', w: 1.3, h: 2.4 }); wins([-hw + 1.9, hw - 1.9], .9, 1.1, 2.3, { head: true, trim: '#f4efe3' }); win(0, 3.6, 1.2, 1.3, { trim: '#f4efe3' }); });
    for (const f of [right, left]) f(f === right ? hw : -hw, () => wins([-8.5, -5.5, -2.5].map(x => f === right ? -x : x), .9, 1.1, 2.3, { head: true, trim: '#f4efe3' })); back(-D, () => door(0, { trim: '#f4efe3' }));
    const cz = -D / 2, cy = g.yr - .2; box('trim', -.9, cy - .6, cz - .9, .9, cy + .9, cz + .9, '#f4efe3', NY); front(cz + .9, () => vent(0, cy + .1, .6, .6)); spire(-.9, .9, cz - .9, cz + .9, cy + 1, 1.5, .25, '#5d8a78');
    [-hw + .8, -hw + 2.4, hw - 2.4, hw - .8].forEach(x => bush(x, 3.3, .6));
    return end;
  };
  // Pointed church window in amber, green, and orange glass with a pale stone surround. x is its center, y its sill, h the height up to where the curve starts.
  const lancet = (x, y, w, h, STN = '#d8ccb2', dark) => { const r = w / 2, shape = (e, z) => { const R = r + e, arc = Array.from({ length: 5 }, (_, i) => { const t = i / 4 * Math.PI / 3; return [R - 2 * R * (1 - Math.cos(t)), 2 * R * Math.sin(t)]; }); return [[x - R, y - e, z], [x + R, y - e, z], ...arc.map(q => [x + q[0], y + h + q[1], z]), ...arc.slice(0, 4).reverse().map(q => [x - q[0], y + h + q[1], z])]; }, ref = [x, y + h / 2, -9];
    poly('trim', shape(.2, .06), STN); poly('trim', shape(0, .1), dark || '#e9bf4c'); box('concrete', x - r - .3, y - .34, 0, x + r + .3, y - .14, .24, STN, NZ); if (dark) { for (let i = 0; i < 5; i++) box('trim', x - r, y + .15 + i * h / 5, .1, x + r, y + .25 + i * h / 5, .18, '#8d8474', NZ); return; }
    const n = Math.max(2, Math.round(h / .62)), C = ['#7fb08a', '#e08a3a', '#f3dc8a', '#5fa39a', '#d9a23a']; for (let i = 0; i < n; i++) { const cy = y + h * (i + .5) / n, b = h / n / 2; for (const s of [-1, 1]) polyO('trim', [[x + s * r * .96, cy - b * .9, .13], [x + s * r * .96, cy + b * .9, .13], [x + s * .06, cy, .13]], C[(i * 2 + (s > 0 ? 1 : 0)) % 5], ref); }
    polyO('trim', [[x - r * .5, y + h + .05, .13], [x + r * .5, y + h + .05, .13], [x, y + h + r * 1.4, .13]], C[1], ref); box('trim', x - .03, y, .1, x + .03, y + h + r * 1.6, .17, '#5a4630', NZ | NY); box('trim', x - r, y + h - .03, .1, x + r, y + h + .03, .17, '#5a4630', NZ); };
  // Church: tan stone with a steep dark roof, pointed amber windows between buttresses, and a square bell tower with a spire and a cross. Nave front at z = 0.
  const church = () => { const Q = S.P, ST0 = '#c9ba98', LT = '#ddd1b6', DK = '#ab9b7a', P = S.P = { ...Q, wallMat: 'stucco', wall: ST0, trim: LT, soffit: '#8d8068', roof: '#4a4048', gutter: '#6b5a48', foundMat: 'concrete', found: '#a39a86', gable: null, gableMat: null };
    const hw = 5, D = 16, h = 4.9, tw = 1.9, tz = 2, tb = -1.8, th = 10.8, zc = (tz + tb) / 2;
    const stones = (x0, x1, y0, y1, n, s) => { for (let i = 0; i < n; i++) { const u = Math.abs(Math.sin((i + 1) * 12.99 * s) * 43758.5) % 1, v = Math.abs(Math.sin((i + 1) * 78.23 * s) * 12543.1) % 1, w = .45 + u * .4, x = x0 + u * (x1 - x0 - w), y = y0 + v * (y1 - y0 - .3); box('trim', x, y, 0, x + w, y + .3, .03, i % 2 ? DK : LT, NZ | SIDES | PX | NX); } };
    body(-hw, hw, -D, 0, h); ring(-hw, hw, -D, 0, -.02, .7, .1, DK); gableZ({ x0: -hw, x1: hw, z0: -D, z1: 0, y: h, rise: 6, ov: .4, rake: .35 });
    body(-tw, tw, tb, tz, th); ring(-tw, tw, tb, tz, -.02, .7, .1, DK); ring(-tw, tw, tb, tz, 6.5, 6.75, .1, LT); ring(-tw, tw, tb, tz, th - .1, th + .25, .2, LT);
    for (const sx of [-1, 1]) for (const [z, y] of [[tz, 9.4], [tb, 9.4]]) { const x = sx * tw, dz = z === tz ? 1 : -1; if (dz > 0) { box('stucco', x - .3, -.4, z - .3, x + .3, y, z + .3, DK, NY); box('trim', x - .36, y, z - .36, x + .36, y + .16, z + .36, LT); } spire(x - .22, x + .22, z - .22, z + .22, th + 1, 1.1, .06, P.roof); box('stucco', x - .22, th + .25, z - .22, x + .22, th + 1, z + .22, ST0, SIDES); }
    spire(-tw + .15, tw - .15, tb + .15, tz - .15, th + .4, 6.6, .02, P.roof); { const y = th + 6.9, z = zc; beam('trim', [0, y - .2, z], [0, y + 1.5, z], .13, '#d7b23c', .13); box('trim', -.45, y + .85, z - .065, .45, y + 1, z + .065, '#d7b23c'); }
    front(tz, () => { lancet(0, 7.4, 1.3, 1.6, LT, '#3a332c'); lancet(0, 4.2, 1.1, 1.1, LT); stones(-1.4, 1.4, 1, 10.4, 12, 1);
      const w = 1.1, y = 2.3, arc = (R, z) => { const a = Array.from({ length: 5 }, (_, i) => { const t = i / 4 * Math.PI / 3; return [R - 2 * R * (1 - Math.cos(t)), 1.5 * R * Math.sin(t)]; }); return [[-R, 0, z], [R, 0, z], ...a.map(q => [q[0], y + q[1], z]), ...a.slice(0, 4).reverse().map(q => [-q[0], y + q[1], z])]; }; poly('trim', arc(w + .32, .06), LT); poly('wood', arc(w, .1), '#7a4a2c'); box('trim', -.03, 0, .1, .03, y + w * 1.25, .15, '#3a2416', NZ | NY); for (const s of [-1, 1]) { for (const q of [.6, 1.9]) box('trim', Math.min(s * .15, s * 1.02), q, .1, Math.max(s * .15, s * 1.02), q + .1, .14, '#2b2b2f', NZ); box('trim', s * .17 - .05, 1.1, .1, s * .17 + .05, 1.35, .2, '#d7b23c', NZ); } lamp(-1.62, 1.75); lamp(1.62, 1.75); });
    for (const f of [right, left]) f(f === right ? tw : -tw, () => { lancet(0, 7.4, 1.3, 1.6, LT, '#3a332c'); }, zc); back(tb, () => lancet(0, 8.6, 1.1, .9, LT, '#3a332c'), 0);
    front(0, () => { for (const s of [-1, 1]) lancet(s * 3.45, 1.3, 1.1, 2.2, LT); stones(-4.7, -2.3, .9, 4.6, 5, 2); stones(2.4, 4.7, .9, 4.6, 5, 3); });
    const zs = [2.2, 5.6, 9, 12.4], bz = [.3, 3.9, 7.3, 10.7, 14.1, 15.7]; for (const s of [-1, 1]) { (s > 0 ? right : left)(s * hw, () => { zs.forEach(z => lancet(s * z, 1.3, 1.2, 1.9, LT)); stones(s > 0 ? .5 : -15.5, s > 0 ? 15.5 : -.5, .9, 4.4, 14, 4 + s); });
      for (const z of bz) { const a = Math.min(s * hw, s * (hw + .6)), b = Math.max(s * hw, s * (hw + .6)); box('stucco', a, -.5, -z - .25, b, 2.9, -z + .25, DK, NY | PY); polyO('trim', [[s * hw, 3.7, -z - .25], [s * hw, 3.7, -z + .25], [s * (hw + .6), 2.9, -z + .25], [s * (hw + .6), 2.9, -z - .25]], LT, [0, 0, -z]); for (const q of [-.25, .25]) polyO('trim', [[s * hw, 2.9, -z + q], [s * hw, 3.7, -z + q], [s * (hw + .6), 2.9, -z + q]], DK, [s * hw, 3, -z]); } S.sol(Math.min(s * hw, s * (hw + .6)), Math.max(s * hw, s * (hw + .6)), -D, 0, 2.9); }
    back(-D, () => { door(2.6, { trim: LT }); stoop(2.6, 0, 1.8, 1, {}); lancet(-1, 2, 1.9, 2.8, LT); });
    const end = stoop(0, tz, 3.4, 1.4, { rails: true });
    [-4.4, -2.9, 2.9, 4.4].forEach((x, i) => bush(x, .85, .55, ['#ffffff', '#d9f0c0'][i % 2]));
    { const x = -7.4, z = 7, y = S.ground(x, z); for (const s of [-1, 1]) { box('stucco', x + s * 1.5 - .2, y - .2, z - .2, x + s * 1.5 + .2, y + 1.95, z + .2, ST0, NY); box('trim', x + s * 1.5 - .26, y + 1.95, z - .26, x + s * 1.5 + .26, y + 2.1, z + .26, LT); }
      box('trim', x - 1.3, y + .95, z - .05, x + 1.3, y + 1.75, z + .05, '#22252b'); at(x, y, z, 0, () => panel('signs', -1.2, 1.05, 1.2, 1.65, .055, null, sheet.cell(22))); at(x, y, z, Math.PI, () => panel('signs', -1.2, 1.05, 1.2, 1.65, .055, null, sheet.cell(22))); S.sol(x - 1.7, x + 1.7, z - .2, z + .2, 2); }
    S.P = Q; return end; };
  return { shop, preschool, playYard, hall, church };
};
