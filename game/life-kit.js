// Small helpers for the things in life*.js: colored shapes merged into one geometry, so each thing is one draw call.
export const makeKit = THREE => {
  const C = new THREE.Color();
  const kit = () => {
    const pos = [], nor = [], col = [];
    const put = (g0, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
      if (rx) g0.rotateX(rx); if (rz) g0.rotateZ(rz); if (ry) g0.rotateY(ry); g0.translate(x, y, z);
      const g = g0.index ? g0.toNonIndexed() : g0; C.set(color);
      for (const v of g.attributes.position.array) pos.push(v); for (const v of g.attributes.normal.array) nor.push(v);
      for (let i = 0; i < g.attributes.position.count; i++) col.push(C.r, C.g, C.b);
      if (g !== g0) g.dispose(); g0.dispose();
    };
    const k = {
      put,
      box: (w, h, d, color, x, y, z, rx, ry, rz) => put(new THREE.BoxGeometry(w, h, d), color, x, y, z, rx, ry, rz),
      cyl: (r0, r1, h, color, x, y, z, rx, ry, rz, n = 10) => put(new THREE.CylinderGeometry(r1, r0, h, n), color, x, y, z, rx, ry, rz), // r0 at the bottom, r1 at the top
      orb: (rx, ry, rz, color, x, y, z, n = 8) => put(new THREE.SphereGeometry(1, n, Math.max(4, n - 2)).scale(rx, ry, rz), color, x, y, z),
      ring: (r, t, color, x, y, z, rx, ry, rz) => put(new THREE.TorusGeometry(r, t, 5, 14), color, x, y, z, rx, ry, rz),
      wheels: (hx, r, zs) => { for (const z of zs) for (const s of [-1, 1]) { k.cyl(r, r, .3, '#17181b', s * hx, r, z, 0, 0, Math.PI / 2, 12); k.cyl(r * .5, r * .5, .33, '#c3cad1', s * hx, r, z, 0, 0, Math.PI / 2, 8); } },
      done: () => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeBoundingSphere(); return g; },
    };
    return k;
  };
  return kit;
};
