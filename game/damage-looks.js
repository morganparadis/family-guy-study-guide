// What damage looks like on a car: dents, a coat of scratches and dirt, a sagging bumper, a dragging tailpipe, and a cracked lamp.
// makeWear(THREE) returns the shared pictures, and dress(body, length) one car's: { show(level, marks), press(mark), swing(t), drop() }.
// Everything is put on the car's own shape or laid over it, and the first shape is kept, so putting it right is exact.
import { stepOf } from './damage-math.js';

const REACH = .95, DEEP = .24;
export const makeWear = THREE => {
  let seed = 11; const r = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const paint = (w, h, draw) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d')); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; return t; };
  // the bottom of the picture is the bottom of the car
  const grime = paint(512, 256, g => {
    const mud = g.createLinearGradient(0, 256, 0, 90); mud.addColorStop(0, 'rgba(84,66,44,.85)'); mud.addColorStop(.45, 'rgba(92,74,52,.4)'); mud.addColorStop(1, 'rgba(92,74,52,.08)'); g.fillStyle = mud; g.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 90; i++) { const x = r() * 512, y = 256 - r() * r() * 230, s = 6 + r() * 26, a = .1 + r() * .22; for (const o of [-512, 0, 512]) { const b = g.createRadialGradient(x + o, y, 0, x + o, y, s); b.addColorStop(0, `rgba(70,54,36,${a})`); b.addColorStop(1, 'rgba(70,54,36,0)'); g.fillStyle = b; g.fillRect(x + o - s, y - s, s * 2, s * 2); } }
    g.lineCap = 'round'; for (let i = 0; i < 46; i++) { const x = 20 + r() * 400, y = 90 + r() * 130, l = 14 + r() * 74, t = (r() - .5) * 14, deep = r() < .4; for (const [c, w, o] of [['rgba(40,34,30,.75)', deep ? 3 : 1.6, .8], [deep ? 'rgba(196,200,204,.95)' : 'rgba(236,236,230,.8)', deep ? 1.8 : 1, 0]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x, y + o); g.quadraticCurveTo(x + l * .5, y + t * .2 + o, x + l, y + t + o); g.stroke(); } } });
  const broken = paint(64, 64, g => { g.fillStyle = 'rgba(46,48,54,.88)'; g.fillRect(0, 0, 64, 64); g.strokeStyle = '#eef2f5'; g.lineWidth = 1.6; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + r() * .4; g.beginPath(); g.moveTo(26, 36); g.lineTo(26 + Math.cos(a) * 16 + r() * 5, 36 + Math.sin(a) * 16 + r() * 5); g.lineTo(26 + Math.cos(a + .2) * 50, 36 + Math.sin(a + .2) * 50); g.stroke(); } });
  const coatMat = new THREE.MeshStandardMaterial({ map: grime, transparent: true, opacity: 0, roughness: .95, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  const lampMat = new THREE.MeshStandardMaterial({ map: broken, transparent: true, roughness: .5, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  const pipeMat = new THREE.MeshStandardMaterial({ color: '#7d7f86', roughness: .6, metalness: .2 }), disc = new THREE.CircleGeometry(1, 18), pipeGeo = new THREE.CylinderGeometry(.034, .034, .62, 8).translate(0, -.31, 0);
  // drawn once, tiny and far below, while the game loads, so nothing has to be made ready in the middle of a drive
  const warm = () => { const g = new THREE.Group(); for (const [a, m] of [[disc, coatMat], [disc, lampMat], [pipeGeo, pipeMat]]) { const o = new THREE.Mesh(a, m); o.frustumCulled = false; o.scale.setScalar(.001); g.add(o); } return g; };

  const dress = (body, length) => {
    const kept = new Map(), extra = [], coats = []; let lamp = null, pipe = null, turns = 0, mat = null;
    const parts = () => body.children.filter(m => !m.userData.wear && m.geometry?.attributes.position && m.geometry.attributes.normal && !m.geometry.attributes.position.isInterleavedBufferAttribute);
    const keep = m => { let q = kept.get(m); if (!q) { const A = m.geometry.attributes; kept.set(m, q = { p: A.position.array.slice(), n: A.normal.array.slice() }); } return q; };
    const sent = m => { m.geometry.attributes.position.needsUpdate = m.geometry.attributes.normal.needsUpdate = true; };
    // a dent: the points near it are pushed in and creased
    const press = ([hx, hz, nx, nz, k]) => { const deep = .06 + .16 * k, s = ++turns * 1.7;
      for (const mesh of parts()) { const p = mesh.geometry.attributes.position.array, n = mesh.geometry.attributes.normal.array; let q = null;
        for (let i = 0; i < p.length; i += 3) { const x = p[i], y = p[i + 1], z = p[i + 2], ax = x - hx, az = z - hz, ay = (y - .62) * .55, d2 = ax * ax + az * az + ay * ay; if (d2 > REACH * REACH) continue;
          q ||= keep(mesh).p; const f = 1 - Math.sqrt(d2) / REACH, w = f * f * (3 - 2 * f), a = Math.sin(x * 9 + y * 13 + s), b = Math.sin(z * 11 - y * 9 + s * 2), go = deep * w * (1 + .35 * a);
          p[i] = q[i] + Math.max(-DEEP, Math.min(DEEP, x + nx * go + b * w * .03 - q[i])); p[i + 1] = q[i + 1] + Math.max(-DEEP, Math.min(DEEP, y - w * deep * .3 + a * w * .025 - q[i + 1])); p[i + 2] = q[i + 2] + Math.max(-DEEP, Math.min(DEEP, z + nz * go + a * w * .03 - q[i + 2]));
          const mx = n[i] + b * w * .7, my = n[i + 1] + a * w * .7, mz = n[i + 2] + a * b * w * .7, l = Math.hypot(mx, my, mz) || 1; n[i] = mx / l; n[i + 1] = my / l; n[i + 2] = mz / l; }
        if (q) sent(mesh); } };
    const heal = () => { turns = 0; for (const [m, q] of kept) { m.geometry.attributes.position.array.set(q.p); m.geometry.attributes.normal.array.set(q.n); sent(m); } kept.clear(); };
    const put = (geo, m) => { const o = new THREE.Mesh(geo, m); o.userData.wear = true; o.receiveShadow = true; body.add(o); extra.push(o); return o; };
    // the coat lies on the painted panels and shares their points, so it follows every dent. An odd vehicle has it on its biggest parts
    const coat = () => { mat = coatMat.clone(); const all = parts(), cars = all.filter(m => Array.isArray(m.material) || m.name === 'paint' || m.name === 'roof'), some = all.some(m => Array.isArray(m.material)) ? cars : all.filter(m => /^(paint|roof|bits|seat|trim)$/.test(m.name));
      for (const m of some.sort((a, b) => b.geometry.attributes.position.count - a.geometry.attributes.position.count).slice(0, 4)) { const G = m.geometry, p = G.attributes.position.array, uv = new Float32Array(p.length / 3 * 2), g = new THREE.BufferGeometry(); for (let i = 0, j = 0; i < p.length; i += 3) { uv[j++] = p[i + 2] * .42 + p[i] * .3; uv[j++] = Math.min(.99, Math.max(.01, (p[i + 1] - .12) / 1.7)); }
        g.setAttribute('position', G.attributes.position); g.setAttribute('normal', G.attributes.normal); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.boundingSphere = G.boundingSphere;
        const part = Array.isArray(m.material) && G.index ? G.groups[0] : null; if (G.index) g.setIndex(G.index); if (part) g.setDrawRange(part.start, part.count); // the first group is the paint: no dirt on the glass
        coats.push(put(g, mat)); } };
    // one end of the front bumper lets go, and the plate goes with it
    const sag = () => { for (const m of parts()) { if (m.name !== 'bumper' && (m.name || Array.isArray(m.material))) continue; const p = m.geometry.attributes.position.array; let wide = .01; for (let i = 0; i < p.length; i += 3) if (p[i + 2] > length * .25) wide = Math.max(wide, Math.abs(p[i])); wide = m.name ? wide : length * .2;
        let q = null; for (let i = 0; i < p.length; i += 3) { if (p[i + 2] < length * .25) continue; q ||= keep(m); const t = Math.min(1, Math.max(0, (p[i] + wide) / (2 * wide))); p[i + 1] -= .15 * t; p[i + 2] += .08 * t; } if (q) sent(m); } };
    // dark, cracked glass over one front lamp
    const crack = () => { const m = parts().find(m => m.name === 'head' && m.material.side !== THREE.DoubleSide); if (!m) return; const p = m.geometry.attributes.position.array; let z1 = -9; for (let i = 0; i < p.length; i += 3) if (p[i] > -.02) z1 = Math.max(z1, p[i + 2]); if (z1 < length * .2) return;
      let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (let i = 0; i < p.length; i += 3) if (p[i] > -.02 && p[i + 2] > z1 - .1) { x0 = Math.min(x0, p[i]); x1 = Math.max(x1, p[i]); y0 = Math.min(y0, p[i + 1]); y1 = Math.max(y1, p[i + 1]); } if (x1 - x0 > .6 || y1 - y0 > .5) return;
      lamp = put(disc, lampMat); lamp.position.set((x0 + x1) / 2, (y0 + y1) / 2, z1 + .012); lamp.scale.set((x1 - x0) / 2 * 1.04, (y1 - y0) / 2 * 1.04, 1); };
    const drag = () => { pipe = put(pipeGeo, pipeMat); pipe.position.set(-.26, .3, -length / 2 + .3); pipe.rotation.set(1.18, 0, 0); };
    const show = (level, marks) => { heal(); const step = stepOf(level); for (const m of marks) press(m);
      if (step >= 2 && !coats.length) coat(); for (const c of coats) c.visible = step >= 2; if (mat) mat.opacity = Math.min(1, .45 + (level - 32) / 68 * .55);
      if (lamp) { lamp.removeFromParent(); extra.splice(extra.indexOf(lamp), 1); lamp = null; } if (step >= 3) { sag(); crack(); if (!pipe) drag(); } if (pipe) pipe.visible = step >= 3; };
    // call only when the car's own model is gone too: the coat shares its points
    const drop = () => { for (const o of extra) { o.removeFromParent(); if (o.geometry !== disc && o.geometry !== pipeGeo) o.geometry.dispose(); } mat?.dispose(); extra.length = coats.length = 0; kept.clear(); };
    return { body, show, press, drop, swing: t => { if (pipe?.visible) { pipe.rotation.x = 1.18 + Math.sin(t * 13) * .05; pipe.rotation.z = Math.sin(t * 7) * .1; } } };
  };
  return { dress, warm };
};
