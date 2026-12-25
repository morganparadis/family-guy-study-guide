// Gets the graphics card ready for things that only turn up later, while the loading screen is still up.
// A shader is not finished until something is drawn with it, and finishing one mid-drive stops the picture for up to a second.
// So one of everything is drawn once, far below the town, a few in each frame: every kind of thing already in the scene,
// shown or not, and one sample of each kind that is only made when it is needed (KINDS).
// makeWarm(ctx) returns step(): call it once a frame until it says true.
const GLASS = { transparent: true, opacity: .5, depthWrite: false };

export const makeWarm = ctx => {
  const { THREE, scene, look } = ctx, { renderer } = look, D = THREE.DoubleSide, stage = new THREE.Scene(), made = [], held = new Set();
  const keep = o => { made.push(o); return o; }, dot = new THREE.DataTexture(new Uint8Array(4), 1, 1); dot.colorSpace = THREE.SRGBColorSpace; dot.needsUpdate = true;
  const shape = colors => { const g = new THREE.PlaneGeometry(1, 1); if (colors) g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(4 * colors).fill(1), colors)); return g; }, flat = [shape(0), null, null, shape(3), shape(4)];
  // the kinds that are made on the spot: rings, beams, and boards (missions-fx.js), gates and ghosts (races.js, cup.js), chase and boat parts
  const KINDS = () => [
    ['Basic', { ...GLASS, side: D }], ['Basic', { ...GLASS, side: D, vertexColors: true }, 4], ['Basic', { ...GLASS, side: D, fog: false }], ['Basic', { ...GLASS, side: D, toneMapped: false }], ['Basic', { ...GLASS, side: D, toneMapped: false, fog: false }],
    ['Basic', GLASS], ['Basic', {}], ['Basic', { map: dot }], ['Basic', { map: dot, transparent: true }], ['Lambert', {}], ['Lambert', { vertexColors: true }, 3], ['Lambert', { vertexColors: true, side: D }, 3], ['Sprite', { map: dot, depthWrite: false }],
  ].map(([type, options, colors = 0]) => { const m = new THREE[type === 'Sprite' ? 'SpriteMaterial' : `Mesh${type}Material`](options); /* never disposed: its shader would go with it */ return type === 'Sprite' ? new THREE.Sprite(m) : new THREE.Mesh(flat[colors], m); });

  // a stand-in for a thing in the scene: the same shape and material, drawn once
  const copy = o => { const g = o.geometry, empty = !g.attributes.position?.count || (g.index && !g.index.count), geo = empty ? flat[g.attributes.color?.itemSize || 0] || flat[0] : g; let c;
    if (o.isInstancedMesh) { c = keep(new THREE.InstancedMesh(geo, o.material, 1)); c.setMatrixAt(0, new THREE.Matrix4()); if (o.instanceColor) c.setColorAt(0, new THREE.Color()); } else if (o.isPoints) c = new THREE.Points(geo, o.material); else if (o.isLine) c = new THREE.Line(geo, o.material); else if (o.isSprite) c = new THREE.Sprite(o.material); else c = new THREE.Mesh(geo, o.material);
    c.receiveShadow = o.receiveShadow; c.castShadow = o.castShadow; if (o.customDepthMaterial) c.customDepthMaterial = o.customDepthMaterial; return c; };
  let todo = null; const pixel = new Uint8Array(4);
  const plan = () => { const list = KINDS();
    scene.traverse(o => { if (!o.material || !o.geometry || !(o.isMesh || o.isPoints || o.isLine || o.isSprite)) return; const a = o.geometry.attributes, key = [].concat(o.material).map(m => m.uuid) + [o.type, !!o.isInstancedMesh, !!o.instanceColor, o.receiveShadow, o.castShadow, a.color?.itemSize || 0].join(); if (held.has(key)) return; held.add(key); list.push(copy(o)); });
    // the same lights and haze as the town, so the shaders are the same ones
    const sun = look.sun.clone(); sun.shadow.mapSize.set(16, 16); sun.position.set(0, 1, 0); stage.add(sun, sun.target, look.fill.clone()); stage.fog = scene.fog; stage.environment = scene.environment; made.push(sun);
    return list; };
  return camera => {
    todo ||= plan(); const end = performance.now() + 60, gl = renderer.getContext(), auto = renderer.autoClear; renderer.autoClear = false;
    while (todo.length && performance.now() < end) { const batch = todo.splice(-6); for (const o of batch) { o.position.set(0, -4000, 0); o.frustumCulled = false; stage.add(o); }
      try { renderer.render(stage, camera); } catch (e) { console.warn('warm:', e.message); } stage.remove(...batch);
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel); } // wait for the card, so nothing is left over for the first seconds of driving
    renderer.autoClear = auto;
    if (todo.length) return false; for (const o of made) o.dispose?.(); return true; };
};
