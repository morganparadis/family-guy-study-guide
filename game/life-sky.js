// A small plane towing a banner and a slow blimp, both circling wide around the car. Four draw calls, one picture.
import { NAMES, FONT } from './buildings-names.js';
import { BANNERS } from './life-data.js';

export const makeSky = (ctx, kit, paint) => {
  const { THREE, scene } = ctx, calm = () => !!ctx.look?.reducedMotion, ROWS = BANNERS.length, TAU = Math.PI * 2;
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 128 * ROWS; const g = cv.getContext('2d');
  const draw = () => BANNERS.forEach((slug, i) => { const y = i * 128; g.fillStyle = '#111'; g.fillRect(0, y, 1024, 128); g.fillStyle = i % 2 ? '#ffd60a' : '#fffdf2'; g.fillRect(8, y + 8, 1008, 112);
    let px = 92; g.font = `${px}px ${FONT}`; const w = g.measureText(NAMES[slug]).width; if (w > 960) { px *= 960 / w; g.font = `${px}px ${FONT}`; } g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#16161d'; g.fillText(NAMES[slug], 512, y + 68); });
  draw(); const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  document.fonts?.load(`40px ${FONT}`).then(() => { draw(); tex.needsUpdate = true; }).catch(() => {});
  const words = new THREE.MeshBasicMaterial({ map: tex, fog: false }); paint = new THREE.MeshLambertMaterial({ vertexColors: true, fog: false }); // the haze would swallow them

  const p = kit(), RED = '#d2161e', CREAM = '#fff6dc';
  p.orb(.75, .8, 3.4, RED, 0, 0, 0, 10); p.box(10.5, .14, 1.6, CREAM, 0, .75, .7); p.box(10.5, .15, .4, RED, 0, .75, 1.4); p.box(3.6, .1, .9, CREAM, 0, .15, -3); p.box(.1, 1.3, .9, RED, 0, .75, -3.1); p.box(.9, .45, 1.1, '#2a3a4a', 0, .55, .4); p.cyl(.35, .2, .5, '#ffd60a', 0, 0, 3.4, Math.PI / 2);
  for (const s of [-1, 1]) { p.box(.1, 1, .1, '#555b63', s * .7, -.8, 1); p.cyl(.35, .35, .2, '#17181b', s * .8, -1.25, 1, 0, 0, Math.PI / 2); }
  const plane = new THREE.Mesh(p.done(), paint), q = kit(); q.box(3.2, .2, .06, '#30343a', 0, 0, 0); q.box(.2, 3.2, .06, '#30343a', 0, 0, 0); const prop = new THREE.Mesh(q.done(), paint); prop.position.z = 3.7; plane.add(prop);
  // the banner bends along the circle it is flown on; both faces read the right way round
  const R = 165, LEN = 54, TALL = 6.8, N = 14, START = 9, pos = new Float32Array((N + 1) * 4 * 3), uv = new Float32Array((N + 1) * 4 * 2), idx = [];
  for (let i = 0; i < N; i++) { const a = i * 2, o = (N + 1) * 2; idx.push(a, a + 1, a + 2, a + 2, a + 1, a + 3, o + a, o + a + 2, o + a + 1, o + a + 2, o + a + 3, o + a + 1); }
  const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); bg.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); bg.setIndex(idx); bg.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, -START - LEN / 2), LEN);
  const wave = t => { const soft = calm() ? 0 : 1; for (let side = 0; side < 2; side++) for (let i = 0; i <= N; i++) { const s = START + LEN * i / N, x = s * s / (2 * R) + Math.sin(i * .9 - t * 5) * .5 * soft * i / N; for (let j = 0; j < 2; j++) { const k = (side * (N + 1) * 2 + i * 2 + j) * 3; pos[k] = x + (side ? .06 : -.06); pos[k + 1] = (j ? 1 : -1) * TALL / 2; pos[k + 2] = -s; } } bg.attributes.position.needsUpdate = true; };
  const rowOf = (arr, row, vert, u, v) => { arr[vert * 2] = u; arr[vert * 2 + 1] = 1 - (row + 1 - v) / ROWS; };
  const label = row => { for (let side = 0; side < 2; side++) for (let i = 0; i <= N; i++) for (let j = 0; j < 2; j++) rowOf(uv, row, side * (N + 1) * 2 + i * 2 + j, side ? i / N : 1 - i / N, j); bg.attributes.uv.needsUpdate = true; };
  const banner = new THREE.Mesh(bg, words); plane.add(banner); wave(0); label(0);

  const b = kit(); b.orb(5.4, 5.4, 15, '#ffd60a', 0, 0, 0, 16); b.orb(5.5, 5.5, 3, '#1f3a5f', 0, 0, -11.2, 12); b.orb(3.2, 3.2, 2.4, RED, 0, 0, 13.1, 12); for (const [w, h, x, y] of [[.4, 5, 0, 4.4], [.4, 5, 0, -4.4], [5, .4, 4.4, 0], [5, .4, -4.4, 0]]) b.box(w, h, 4.4, RED, x, y, -12.6); b.box(2, 1.6, 5.2, '#f4f4f0', 0, -6, 1); b.box(2.06, .6, 4, '#2a3a4a', 0, -5.8, 1.3); b.box(.5, .7, 22, '#1f3a5f', 5.35, 0, 0); b.box(.5, .7, 22, '#1f3a5f', -5.35, 0, 0);
  const blimp = new THREE.Mesh(b.done(), paint), panels = new THREE.BufferGeometry(), bw = 11, bh = 1.4, bx = 5.75, buv = new Float32Array(16);
  panels.setAttribute('position', new THREE.Float32BufferAttribute([bx, -bh, bw, bx, -bh, -bw, bx, bh, -bw, bx, bh, bw, -bx, -bh, -bw, -bx, -bh, bw, -bx, bh, bw, -bx, bh, -bw], 3)); panels.setAttribute('uv', new THREE.BufferAttribute(buv, 2)); panels.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]);
  const sign = row => { for (const o of [0, 4]) { rowOf(buv, row, o, 0, 0); rowOf(buv, row, o + 1, 1, 0); rowOf(buv, row, o + 2, 1, 1); rowOf(buv, row, o + 3, 0, 1); } panels.attributes.uv.needsUpdate = true; }; sign(3); blimp.add(new THREE.Mesh(panels, words));
  for (const m of [plane, blimp]) scene.add(m);

  let t = 0, a1 = 2.4, a2 = 5, cx = NaN, cz = 0, cy = 0, row1 = 0, row2 = 3, fresh1 = 0, fresh2 = 0;
  const behind = (m, s) => (m.position.x - s.x) * Math.sin(s.heading) + (m.position.z - s.z) * Math.cos(s.heading) < -40;
  const update = (dt, s) => {
    if (cx !== cx || Math.hypot(s.x - cx, s.z - cz) > 700) { cx = s.x; cz = s.z; cy = s.y || 0; } // the car has jumped somewhere new
    t += dt; const k = Math.min(1, dt * .12); cx += (s.x - cx) * k; cz += (s.z - cz) * k; cy += ((s.y || 0) - cy) * k;
    a1 = (a1 + dt * 21 / R) % TAU; plane.position.set(cx - Math.cos(a1) * R, cy + 52, cz + Math.sin(a1) * R); plane.rotation.set(0, a1, 0); if (!calm()) { plane.rotation.z = -.06; prop.rotation.z = t * 24; wave(t); }
    a2 = (a2 + dt * 5 / 270) % TAU; blimp.position.set(cx + Math.cos(a2) * 270, cy + 88, cz + Math.sin(a2) * 270); blimp.rotation.y = -a2;
    fresh1 += dt; fresh2 += dt; // the words change only while nobody is looking
    if (fresh1 > 40 && behind(plane, s)) { fresh1 = 0; row1 = (row1 + 1) % ROWS; label(row1); }
    if (fresh2 > 70 && behind(blimp, s)) { fresh2 = 0; row2 = (row2 + 3) % ROWS; sign(row2); }
  };
  return { update, plane, blimp };
};
