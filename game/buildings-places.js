// Shops and landmarks, plus the one painted sheet they share: sign boards, house numbers, vents, shop-window displays, toy-block letters.
// All original and generic: signs carry plain words for what a shop sells.
import { PX, NX, PY, NY, PZ, NZ, SIDES } from './buildings-kit.js';
import { ST } from './buildings-parts.js';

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
    for (const [a, b] of [[xa + .35, dx - dw / 2 - .28], [dx + dw / 2 + .28, xb - .35]]) { if (b - a < .7) continue;
      box('trim', a, 0, 0, b, .55, .1, tint(ac, .75), NZ); box('trim', a - .06, .55, 0, b + .06, .64, .16, tc, NZ);
      const uv = atlas.inside(th[2]), f = Math.min(1, (b - a) / 4.2), um = (uv[0] + uv[2]) / 2, hu = (uv[2] - uv[0]) / 2 * f; panel('decal', a, .64, b, hy, .03, null, [um - hu, uv[1], um + hu, uv[3]]); panel('glass', a, .64, b, hy, .07);
      for (const x of [a - .1, b]) box('trim', x, .64, 0, x + .1, hy, .11, tc, NZ | SIDES); const n = Math.round((b - a) / 1.6); for (let i = 1; i < n; i++) { const x = a + (b - a) * i / n; box('trim', x - .035, .64, .06, x + .035, hy, .1, tc, NZ | SIDES); } }
    panel('door' + (o.i % 6), dx - dw / 2, 0, dx + dw / 2, 2.2, .03); for (const x of [dx - dw / 2 - .12, dx + dw / 2]) box('trim', x, 0, 0, x + .12, hy, .12, tc, NZ | SIDES);
    panel('glass', dx - dw / 2, 2.28, dx + dw / 2, hy, .05); box('trim', dx - dw / 2, 2.2, 0, dx + dw / 2, 2.28, .1, tc, NZ); panel('decal', dx - .22, 1.35, dx + .22, 1.57, .045, null, atlas.open);
    box('trim', xa + .2, hy, 0, xb - .2, hy + .16, .14, tc, NZ); box('concrete', dx - dw / 2 - .15, -.3, 0, dx + dw / 2 + .15, 0, .35, '#b9b4aa', NZ | NY);
    const sw = Math.min(w - .8, o.signW || 4.4), sh = sw / 4, sy = o.signY ?? hy + .95;
    if (o.canopy) { const y = hy + .3, d = 1.5; box('trim', xa + .15, y, 0, xb - .15, y + .16, d, '#d9dde0', NZ); box('trim', xa + .15, y + .16, 0, xb - .15, y + .2, d + .04, ac, NZ); for (const x of [xa + .8, xb - .8]) beam('trim', [x, y + .16, d - .15], [x, y + 1.15, .02], .05, '#3a3a3e');
      at(0, 0, 1.4, 0, () => { box('trim', xm - sw / 2 - .08, y + .2, -.06, xm + sw / 2 + .08, y + .36 + sh, .06, '#16161d'); panel('signs', xm - sw / 2, y + .28, xm + sw / 2, y + .28 + sh, .065, null, sheet.cell(o.word)); for (const s of [-1, 1]) beam('trim', [xm + s * sw * .4, y + sh, -.06], [xm + s * sw * .4, y + .2, -.9], .05, '#3a3a3e'); }); return; }
    const y = hy + .22, d = 1.35, yo = y - .55, a = xa + .15, b = xb - .15, ref = [xm, yo - 1, d / 3];
    polyO(am, [[a, yo, d], [b, yo, d], [b, y, .02], [a, y, .02]], ac, ref); polyO(am, [[a, yo - .28, d], [b, yo - .28, d], [b, yo, d], [a, yo, d]], ac, [xm, yo, 0]);
    polyO(am, [[a, yo - .28, d], [b, yo - .28, d], [b, yo, d], [a, yo, d]], tint(ac, .6), [xm, yo, d + 1]); polyO(am, [[a, yo, d], [b, yo, d], [b, y, .02], [a, y, .02]], tint(ac, .55), [xm, y + 2, d]);
    for (const x of [a, b]) { polyO(am, [[x, yo, d], [x, y, .02], [x, yo, .02]], tint(ac, .85), [xm, yo, d / 2]); polyO(am, [[x, yo, d], [x, y, .02], [x, yo, .02]], tint(ac, .6), [x + (x < xm ? -1 : 1), yo, d / 2]); beam('trim', [x, yo, .02], [x, yo, d], .04, '#55585c'); }
    box('trim', xm - sw / 2 - .1, sy - .1, 0, xm + sw / 2 + .1, sy + sh + .1, .12, '#16161d', NZ); panel('signs', xm - sw / 2, sy, xm + sw / 2, sy + sh, .125, null, sheet.cell(o.word));
  };
  const flatRoof = (x0, x1, z0, z1, y, par, c) => { // a tar roof behind a low wall
    polyO('concrete', [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], '#5c5a60', [0, y - 1, 0]);
    for (const [a, b, e, f] of [[x0, z0, x1, z0 + .3], [x0, z1 - .3, x1, z1], [x0, z0 + .3, x0 + .3, z1 - .3], [x1 - .3, z0 + .3, x1, z1 - .3]]) box('concrete', a, y, b, e, y + par + .1, f, c, NY | (b === z0 && f !== z1 ? NZ : 0) | (f === z1 && b !== z0 ? PZ : 0) | (a === x0 && e !== x1 ? NX : 0) | (e === x1 && a !== x0 ? PX : 0));
    box('trim', x0 + 1.6, y, z0 + 1.5, x0 + 3.2, y + .9, z0 + 2.9, '#aab0b3', NY); stack(x1 - 2, y + .4, z0 + 2);
  };

  // Shop buildings: front wall at z = 0, W wide. o: { style, words: [a, b], i }. Each shop takes its colors from what it sells and carries a giant figure on the roof.
  const shop = (W, D, o) => { const hw = W / 2, Q = S.P, t0 = THEMES[o.words[0]], P = S.P = { ...Q, wall: t0[3], alt: t0[3], shut: t0[0] }, two = W >= 15.5, r = S.r, units = two ? [[-hw, 0, 0], [0, hw, 1]] : [[-hw, hw, 0]], turn = j => (j ? -.5 : .5);
    if (o.style === 0) { // brick block, two floors, bracketed cornice
      const h = 7.3; body(-hw, hw, -D, 0, h + .7, { mat: 'brick', col: P.brick, fd: S.fd }); flatRoof(-hw + .01, hw - .01, -D + .01, -.01, h, .7, '#c9c5bb');
      box('trim', -hw - .25, h - .15, -.3, hw + .25, h + .25, .3, P.trim, 0); box('trim', -hw - .12, h - .5, -.1, hw + .12, h - .15, .14, P.trim, PY); for (let x = -hw + .3; x < hw; x += .9) box('trim', x - .1, h - .45, .14, x + .1, h - .15, .28, P.trim, PY | NZ);
      box('concrete', -hw - .04, 3.25, 0, hw + .04, 3.5, .08, '#d8d2c4', NZ);
      front(0, () => { units.forEach(([a, b, j]) => { shopFront(a + .2, b - .2, { i: o.i + j, word: o.words[j], signY: 3.58, signW: 4.2, trim: P.trim }); const n = Math.max(2, Math.round((b - a) / 2.6)); for (let i = 0; i < n; i++) win(a + (b - a) * (i + .5) / n, 5.0, 1.05, 1.6, { head: true, trim: '#e3ddd0' });
          blade(two ? (j ? hw - .22 : -hw + .22) : -hw + .22, 4.85, o.words[j]); figure(o.words[j], (a + b) / 2, h + .8, -.9, 1.25, turn(j)); });
        for (const x of two ? [-hw + .22, 0, hw - .22] : [-hw + .22, hw - .22]) box('brick', x - .22, 0, 0, x + .22, h - .5, .12, tint(P.brick, .85), NZ | PY); });
      right(hw, () => { wins([D * .3, D * .7], 4.75, .95, 1.6, { trim: '#e3ddd0' }); door(D - 1.6, { m: 'door' + ((o.i + 3) % 6), trim: '#e3ddd0' }); }); left(-hw, () => wins([-D * .3, -D * .7], 4.75, .95, 1.6, { trim: '#e3ddd0' }));
      back(-D, () => { wins([-hw * .5, hw * .5], 4.75, .95, 1.6, { trim: '#e3ddd0' }); door(0, { m: 'door' + ((o.i + 4) % 6), trim: '#e3ddd0' }); });
    } else if (o.style === 1) { // clapboard store with its gable to the street
      const h = 4.1, w2 = Math.min(hw, 6.2), rise = w2 * .62; body(-w2, w2, -D, 0, h, { frieze: true });
      gableZ({ x0: -w2, x1: w2, z0: -D, z1: 0, y: h, rise, ov: .45, rake: .5 });
      front(0, () => { shopFront(-w2 + .25, w2 - .25, { i: o.i, word: o.words[0], canopy: r() < .5, signY: 3.2, trim: P.trim }); win(0, h + 1.0, 1.7, 1.1, { n: 2, shut: true }); blade(-w2 + .3, 3.9, o.words[0]); });
      figure(o.words[0], 0, h + rise - .15, -1.1, 1.2, .5); box('trim', -.6, h + rise - .6, -1.6, .6, h + rise - .1, -.6, P.trim, NY);
      right(w2, () => wins([D * .3, D * .7], 1.2, 1, 1.6)); left(-w2, () => { wins([-D * .25], 1.2, 1, 1.6); door(-D + 1.8, { m: 'door' + ((o.i + 2) % 6) }); }); back(-D, () => wins([-2, 2], 1.2, 1, 1.5));
      chimney(w2 - 1.6, w2 - .9, -D + 1.5, -D + 2.2, h + 1, h + rise + .4);
      if (two && hw - w2 > 2.2) { const x0 = w2, x1 = Math.min(hw, w2 + 5.5), hh = 3.6, t1 = THEMES[o.words[1]]; S.P = { ...P, wall: t1[3], shut: t1[0] }; body(x0, x1, -D + 2, -.8, hh, { skip: NX, mat: 'siding' }); gable({ x0: x0 - 1, x1, z0: -D + 2, z1: -.8, y: hh, rise: 1.7, rake0: 0, end0: 0, ov: .4 });
        front(-.8, () => { shopFront(x0 + .2, x1 - .2, { i: o.i + 1, word: o.words[1], signY: 2.95, canopy: true, trim: P.trim }); blade(x1 - .3, 3.4, o.words[1], 2.6, .65); }); right(x1, () => wins([D * .5], 1.2, 1, 1.5));
        figure(o.words[1], (x0 + x1) / 2, hh + 1.55, (-D + 1.2) / 2 + 1.2, 1.1, -.5); box('trim', (x0 + x1) / 2 - .6, hh + .9, (-D + 1.2) / 2 + .7, (x0 + x1) / 2 + .6, hh + 1.6, (-D + 1.2) / 2 + 1.7, P.trim, NY); S.P = P; }
    } else { // stucco block with a stepped front wall and a flat canopy
      const h = 4.5; body(-hw, hw, -D, 0, h + .5, { mat: 'stucco', col: P.alt, fd: S.fd }); flatRoof(-hw + .01, hw - .01, -D + .01, -.01, h, .5, '#d8d2c4');
      box('stucco', -hw * .62, h + .5, -.5, hw * .62, h + 1.15, .02, P.alt, NY); box('stucco', -hw * .3, h + 1.15, -.5, hw * .3, h + 1.6, .02, P.alt, NY);
      const top = x => Math.abs(x) < hw * .3 ? h + 1.7 : Math.abs(x) < hw * .62 ? h + 1.25 : h + .6;
      for (const [a, b, y] of [[-hw, hw, h + .5], [-hw * .62, hw * .62, h + 1.15], [-hw * .3, hw * .3, h + 1.6]]) box('trim', a - .06, y - .02, -.56, b + .06, y + .1, .08, t0[0], NY);
      front(0, () => units.forEach(([a, b, j]) => { const c = THEMES[o.words[j]][0]; box('trim', a - .02, 3.4, 0, b + .02, 3.56, .05, c, NZ); box('trim', a - .02, 0, 0, b + .02, .5, .05, tint(c, .7), NZ); if (j) box('stucco', a, .5, 0, b, 3.4, .03, THEMES[o.words[j]][3], NZ | SIDES);
        shopFront(a + .25, b - .25, { i: o.i + j, word: o.words[j], canopy: j === 0 ? r() < .6 : r() < .3, signY: 3.72, signW: two ? 4.2 : 4.8, trim: '#f4efe3' }); blade(two ? (j ? hw - .25 : -hw + .25) : -hw + .25, 3.75, o.words[j]); figure(o.words[j], (a + b) / 2, top((a + b) / 2), -.3, 1.2, turn(j)); }));
      right(hw, () => { wins([D * .35], 1.3, 1.4, 1.3, { n: 2 }); door(D - 1.5, { m: 'door' + ((o.i + 3) % 6) }); }); left(-hw, () => wins([-D * .5], 1.3, 1.4, 1.3, { n: 2 })); back(-D, () => door(1, { m: 'door' + ((o.i + 4) % 6) }));
    }
    S.P = Q; return { z: .4, x: 0 };
  };

  // Preschool: low, bright, wide eaves, colored posts, a bell cupola. Front wall at z = 0; the play yard is drawn by the town beside it.
  const TOY = ['#e53935', '#1e88e5', '#43a047', '#fdd835', '#fb8c00', '#8e24aa'];
  const preschool = W => { const hw = W / 2, D = 10, h = 3.1, P = S.P;
    body(-hw, hw, -D, 0, h, { mat: 'stucco', col: '#ffd95e', boards: false }); box('stucco', -hw - .05, -.02, -D - .05, hw + .05, .95, .05, '#4aa3df', NY); ring(-hw, hw, -D, 0, .95, 1.05, .08, '#ffffff');
    const g = hip({ x0: -hw, x1: hw, z0: -D, z1: 0, y: h, rise: 1.9, ov: 1, col: '#d6453d' });
    front(0, () => { [-hw + 1.6, -hw + 3.9, 2.6 + 1.3, hw - 1.6].forEach((x, i) => win(x, 1.05, 1.7, 1.45, { n: 2, trim: TOY[i % 6], c: .15 }));
      for (const s of [-.6, .6]) panel('door' + (s < 0 ? 0 : 3), s - .6, 0, s + .6, 2.2, .03); for (const x of [-1.38, -.06, 1.2]) box('trim', x, 0, 0, x + .18, 2.38, .12, '#ffffff', NZ | SIDES); box('trim', -1.42, 2.2, 0, 1.42, 2.42, .14, '#ffffff', NZ);
      panel('signs', -1.5, 2.48, 1.5, 3.23, 2.63, null, sheet.cell(23)); });
    const end = porch({ x0: -2.6, x1: 2.6, z0: 0, z1: 2.5, xs: [-2.35, 2.35], gap: [-1.6, 1.6], roof: 'gable', rise: 1.15, beam: 2.5, rail: false, post: { w: .34, col: TOY[0] }, roofCol: '#d6453d', stepMat: 'concrete', deckCol: '#d9d2c2', pierMat: 'concrete' });
    box('trim', -2.35 - .17, -.1, 2.3 - .17, -2.35 + .17, 2.5, 2.3 + .17, TOY[1], SIDES); box('trim', -1.58, 2.4, 2.4, 1.58, 3.31, 2.62, '#16161d', NZ);
    [[-4.4, .45, 0], [-3.6, .45, 1], [-4.0, 1.25, 2]].forEach(([x, y, i]) => { const gy = S.ground(x, 1.5) - .1, a = .4; for (let f = 0; f < 4; f++) at(x, gy + y - .45, 1.5, f * Math.PI / 2 + i * .35, () => { panel('decal', -a, 0, a, a * 2, a, null, atlas.block(i)); }); polyO('trim', [[x - a, gy + y - .45 + a * 2, 1.5 - a], [x + a, gy + y - .45 + a * 2, 1.5 - a], [x + a, gy + y - .45 + a * 2, 1.5 + a], [x - a, gy + y - .45 + a * 2, 1.5 + a]], TOY[i], [x, 0, 1.5]); });
    const cx = 0, cz = -D / 2, cy = g.yr - .1; box('stucco', cx - .7, cy - .3, cz - .7, cx + .7, cy + .5, cz + .7, '#ffffff', NY); for (const [a, b] of [[-.62, -.62], [.62, -.62], [-.62, .62], [.62, .62]]) box('trim', cx + a - .08, cy + .5, cz + b - .08, cx + a + .08, cy + 1.3, cz + b + .08, '#ffffff', SIDES);
    spire(cx - .7, cx + .7, cz - .7, cz + .7, cy + 1.42, 1.1, .25, '#4aa3df'); blob('trim', cx, cy + .95, cz, .28, .3, .28, '#e0b23a', 6, 2); beam('trim', [cx, cy + 2.4, cz], [cx, cy + 3.1, cz], .05, '#3a3632');
    right(hw, () => { wins([2.4, 5, 7.6], 1.05, 1.5, 1.45, { n: 2, trim: TOY[3], c: .15 }); }); left(-hw, () => { wins([-2.2, -7.6], 1.05, 1.5, 1.45, { n: 2, trim: TOY[2], c: .15 }); door(-4.9, { m: 'door1', trim: '#ffffff' }); stoop(-4.9, 0, 1.8, 1, {}); });
    back(-D, () => { wins([-5, -1.7, 1.7, 5], 1.05, 1.6, 1.45, { n: 2, trim: TOY[4], c: .15 }); });
    [-hw + .8, -hw + 2.8, -hw + 5, 3.4, 5.2, hw - .8].forEach((x, i) => bush(x, .8, .55, ['#ffffff', '#d9f0c0'][i % 2], .9)); acUnit(hw - 2, -D - 1);
    return end;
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
  // Window with a half-round top, for the church. x is its center, y its sill.
  const archTop = (x, yt, r, tc, c = .13) => { const N = 7, arc = (rad, z) => Array.from({ length: N + 1 }, (_, i) => { const a = Math.PI * i / N; return [x + Math.cos(a) * rad, yt + Math.sin(a) * rad, z]; }), O = arc(r + c, .1), W0 = arc(r + c, 0);
    poly('trim', O, tc); poly('trim', arc(r, .105), '#4f86bd'); box('trim', x - .03, yt, .1, x + .03, yt + r, .12, tc, NZ | NY); box('trim', x - r, yt - .03, .1, x + r, yt + .04, .125, tc, NZ);
    for (let i = 0; i < N; i++) polyO('trim', [W0[i], W0[i + 1], O[i + 1], O[i]], tc, [x, yt, .05]); };
  const arched = (x, y, w, h, tc = '#ffffff') => { const c = .13, x0 = x - w / 2, x1 = x + w / 2, yt = y + h;
    panel('window' + S.win, x0, y, x1, yt, .03); box('trim', x0 - c, y, 0, x0, yt, .1, tc, NZ | SIDES); box('trim', x1, y, 0, x1 + c, yt, .1, tc, NZ | SIDES); box('trim', x0 - c - .05, y - .12, 0, x1 + c + .05, y, .18, tc, NZ); archTop(x, yt, w / 2, tc); };
  // Church: an original white clapboard meeting house with a square tower, louvered belfry, and a plain spire. Nave front at z = 0.
  const church = () => { const Q = S.P, P = S.P = { ...Q, wallMat: 'siding', wall: '#f7f5ee', trim: '#ffffff', soffit: '#d9d9d4', roof: '#4b4b50', gutter: '#ffffff', foundMat: 'concrete', found: '#aeaaa0', gable: null, gableMat: null };
    const hw = 5, D = 16, h = 5.2, tw = 1.7, tz = 2, tb = -1.4, th = 10.6, bw = 1.35, zc = (tz + tb) / 2, by = th + .25, bh = 2.5;
    body(-hw, hw, -D, 0, h, { frieze: true }); const g = gableZ({ x0: -hw, x1: hw, z0: -D, z1: 0, y: h, rise: 4.3, ov: .45, rake: .45 });
    body(-tw, tw, tb, tz, th, { frieze: true }); ring(-tw, tw, tb, tz, 5.9, 6.1, .05, P.trim); ring(-tw, tw, tb, tz, th, by, .22, P.trim);
    box('siding', -bw, by, zc - bw, bw, by + bh, zc + bw, P.wall, SIDES); ring(-bw, bw, zc - bw, zc + bw, by + bh - .2, by + bh + .1, .18, P.trim);
    for (const [x, z] of [[-bw, zc - bw], [bw, zc - bw], [-bw, zc + bw], [bw, zc + bw]]) box('trim', x - .1, by, z - .1, x + .1, by + bh - .2, z + .1, P.trim, SIDES);
    const louver = () => { box('trim', -.62, by + .4, 0, .62, by + 2.05, .05, P.trim, NZ); panel('decal', -.5, by + .52, .5, by + 1.93, .055, null, atlas.vent); };
    front(zc + bw, louver); back(zc - bw, louver); right(bw, louver, zc); left(-bw, louver, zc);
    spire(-bw, bw, zc - bw, zc + bw, by + bh + .1, 6.2, .2, P.roof); beam('trim', [0, by + bh + 6.1, zc], [0, by + bh + 7, zc], .07, '#3a3632'); blob('trim', 0, by + bh + 7.05, zc, .16, .16, .16, '#d7b23c', 5, 4);
    front(tz, () => { for (const s of [-1, 1]) panel('door' + (s < 0 ? 0 : 0), s < 0 ? -.82 : 0, 0, s < 0 ? 0 : .82, 2.4, .03); for (const x of [-.98, .82]) box('trim', x, 0, 0, x + .16, 2.4, .11, P.trim, NZ | SIDES); box('trim', -.03, 0, .03, .03, 2.4, .06, P.trim, NZ);
      archTop(0, 2.4, .82, P.trim, .16); lamp(-1.3, 1.75); lamp(1.3, 1.75); box('concrete', -1, -.06, 0, 1, 0, .2, '#b9b4aa', NZ | NY);
      const disc = (r, z) => Array.from({ length: 10 }, (_, i) => [Math.cos(i * Math.PI / 5) * r, 7.6 + Math.sin(i * Math.PI / 5) * r, z]); poly('trim', disc(.72, .05), P.trim); poly('trim', disc(.54, .055), '#4f86bd'); box('trim', -.03, 7.06, .055, .03, 8.14, .07, P.trim, NZ); box('trim', -.54, 7.57, .055, .54, 7.63, .07, P.trim, NZ);
      const d2 = disc(.72, 0), d1 = disc(.72, .05); for (let i = 0; i < 10; i++) polyO('trim', [d2[i], d2[(i + 1) % 10], d1[(i + 1) % 10], d1[i]], P.trim, [0, 7.6, .02]); arched(0, 3.9, .8, 1.5); });
    right(tw, () => arched(0, 3.9, .7, 1.5), zc + .5); left(-tw, () => arched(0, 3.9, .7, 1.5), zc + .5);
    front(0, () => { arched(-3.4, 1.3, .95, 2.4); arched(3.4, 1.3, .95, 2.4); });
    right(hw, () => [2.3, 5.7, 9.1, 12.5].forEach(x => arched(x, 1.3, 1, 2.6))); left(-hw, () => [-2.3, -5.7, -9.1, -12.5].forEach(x => arched(x, 1.3, 1, 2.6)));
    back(-D, () => { door(2.6, { trim: P.trim }); stoop(2.6, 0, 1.8, 1, {}); vent(0, h + 2.2, .6, .7); });
    const end = stoop(0, tz, 3.4, 1.4, { rails: true });
    chimney(hw - 1.6, hw - .9, -D + 1.2, -D + 1.9, h + 1, h + 3.4);
    [-4.4, -2.6, 2.6, 4.4].forEach((x, i) => bush(x, .75, .6, ['#ffffff', '#d9f0c0'][i % 2])); [-3, -6.4, -9.8, -13.2].forEach(z => { bush(hw + .7, z - .9, .55); bush(-hw - .7, z - .9, .55); });
    { const x = -7.4, z = 7, y = S.ground(x, z); for (const s of [-1, 1]) { box('trim', x + s * 1.35 - .09, y - .2, z - .09, x + s * 1.35 + .09, y + 1.95, z + .09, P.trim, NY); blob('trim', x + s * 1.35, y + 2.02, z, .13, .13, .13, P.trim, 5, s + 2); }
      box('trim', x - 1.3, y + .95, z - .05, x + 1.3, y + 1.75, z + .05, '#22252b'); at(x, y, z, 0, () => panel('signs', -1.2, 1.05, 1.2, 1.65, .055, null, sheet.cell(22))); at(x, y, z, Math.PI, () => panel('signs', -1.2, 1.05, 1.2, 1.65, .055, null, sheet.cell(22))); S.sol(x - 1.45, x + 1.45, z - .1, z + .1, 2); }
    S.P = Q; return end; };
  return { shop, preschool, playYard, hall, church };
};
