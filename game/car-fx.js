// Skid marks, tire smoke, grass dust, and impact sparks, all from fixed pools. Sound lives in car-audio.js.

export const makeFx = (ctx) => {
  const { THREE, scene } = ctx;
  const heightAt = (x, z) => ctx.world && ctx.world.heightAt ? ctx.world.heightAt(x, z) : 0;

  // ---- skid marks: a ring of flat strips, the oldest is reused ----
  const QUADS = 420, mp = new Float32Array(QUADS * 12), mc = new Float32Array(QUADS * 16);
  const markGeo = new THREE.BufferGeometry(), mIdx = [];
  for (let q = 0; q < QUADS; q++) mIdx.push(q * 4, q * 4 + 1, q * 4 + 2, q * 4 + 1, q * 4 + 3, q * 4 + 2);
  markGeo.setAttribute('position', new THREE.BufferAttribute(mp, 3).setUsage(THREE.DynamicDrawUsage));
  markGeo.setAttribute('color', new THREE.BufferAttribute(mc, 4).setUsage(THREE.DynamicDrawUsage));
  markGeo.setIndex(mIdx);
  const marks = new THREE.Mesh(markGeo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, side: THREE.DoubleSide }));
  marks.frustumCulled = false; marks.renderOrder = 2; scene.add(marks);
  let nextQuad = 0; const trail = [null, null, null, null];
  // Call once per wheel per frame. strength 0 ends that wheel's strip.
  const mark = (w, x, z, heading, strength, dirt) => {
    const t = trail[w];
    if (strength <= 0.02) { trail[w] = null; return; }
    const rx = -Math.cos(heading) * 0.105, rz = Math.sin(heading) * 0.105;
    const a = [x - rx, heightAt(x - rx, z - rz) + 0.035, z - rz, x + rx, heightAt(x + rx, z + rz) + 0.035, z + rz];
    if (!t) { trail[w] = { p: a, s: strength }; return; }
    const d = Math.hypot(x - (t.p[0] + t.p[3]) / 2, z - (t.p[2] + t.p[5]) / 2);
    if (d < 0.3) return;
    if (d < 4) {
      const q = nextQuad; nextQuad = (nextQuad + 1) % QUADS;
      mp.set(t.p, q * 12); mp.set(a, q * 12 + 6);
      const col = dirt ? [0.33, 0.23, 0.12] : [0.07, 0.07, 0.08], al = [t.s, t.s, strength, strength];
      for (let k = 0; k < 4; k++) mc.set([col[0], col[1], col[2], Math.min(0.62, al[k] * 0.62)], q * 16 + k * 4);
      markGeo.attributes.position.needsUpdate = true; markGeo.attributes.color.needsUpdate = true;
    }
    trail[w] = { p: a, s: strength };
  };

  // ---- puffs and sparks: one cloud of points ----
  const N = 150, pp = new Float32Array(N * 3), pc = new Float32Array(N * 4), ps = new Float32Array(N), parts = [];
  for (let i = 0; i < N; i++) { parts.push({ life: 0, max: 1, vx: 0, vy: 0, vz: 0, size: 1, grow: 0, grav: 0, r: 1, g: 1, b: 1, a: 1 }); pp[i * 3 + 1] = -999; }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pp, 3).setUsage(THREE.DynamicDrawUsage));
  pGeo.setAttribute('tint', new THREE.BufferAttribute(pc, 4).setUsage(THREE.DynamicDrawUsage));
  pGeo.setAttribute('size', new THREE.BufferAttribute(ps, 1).setUsage(THREE.DynamicDrawUsage));
  const pMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { scale: { value: 600 } },
    vertexShader: 'attribute vec4 tint; attribute float size; varying vec4 vTint; uniform float scale; void main(){ vTint = tint; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = size * scale / max(0.1, -mv.z); gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'varying vec4 vTint; void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d); if (r > 0.5) discard; float rim = smoothstep(0.5, 0.36, r); float lit = 0.82 + 0.18 * smoothstep(0.1, -0.35, d.y + d.x * 0.4); gl_FragColor = vec4(vTint.rgb * lit, vTint.a * rim); }',
  });
  const cloud = new THREE.Points(pGeo, pMat); cloud.frustumCulled = false; cloud.renderOrder = 3; scene.add(cloud);
  let nextPart = 0;
  const spawn = (x, y, z, o) => { const p = parts[nextPart], i = nextPart; nextPart = (nextPart + 1) % N; Object.assign(p, o); p.life = p.max; pp[i * 3] = x; pp[i * 3 + 1] = y; pp[i * 3 + 2] = z; };
  const rnd = () => Math.random() - 0.5;
  const smoke = (x, y, z, vx, vz, k = 1) => spawn(x + rnd() * 0.2, y + 0.12, z + rnd() * 0.2, { max: 0.7 + Math.random() * 0.5, vx: vx * 0.12 + rnd() * 0.8, vy: 0.7 + Math.random() * 0.7, vz: vz * 0.12 + rnd() * 0.8, size: 0.32 + Math.random() * 0.2, grow: 1.15, grav: 0, r: 0.96, g: 0.96, b: 0.97, a: 0.36 * k });
  const dust = (x, y, z, vx, vz, k = 1) => spawn(x + rnd() * 0.3, y + 0.1, z + rnd() * 0.3, { max: 0.6 + Math.random() * 0.5, vx: vx * 0.2 + rnd() * 1.2, vy: 0.9 + Math.random(), vz: vz * 0.2 + rnd() * 1.2, size: 0.3 + Math.random() * 0.22, grow: 1.1, grav: 1.2, r: 0.74, g: 0.6, b: 0.38, a: 0.42 * k });
  const sparks = (x, y, z, nx, nz, power) => {
    const n = Math.min(10, 3 + Math.round(power * 0.5));
    for (let i = 0; i < n; i++) spawn(x, y + 0.35 + Math.random() * 0.4, z, { max: 0.25 + Math.random() * 0.3, vx: nx * (2 + Math.random() * 4) + rnd() * 5, vy: 1.5 + Math.random() * 4, vz: nz * (2 + Math.random() * 4) + rnd() * 5, size: 0.11 + Math.random() * 0.07, grow: -0.1, grav: 12, r: 1, g: 0.82 + Math.random() * 0.18, b: 0.25, a: 1 });
  };
  const update = (dt, camera) => {
    const h = ctx.look && ctx.look.renderer ? ctx.look.renderer.domElement.height : (ctx.el ? ctx.el.clientHeight : 600) * (window.devicePixelRatio || 1);
    pMat.uniforms.scale.value = h / (2 * Math.tan((camera.fov * Math.PI / 180) / 2));
    for (let i = 0; i < N; i++) {
      const p = parts[i];
      if (p.life <= 0) { if (ps[i] !== 0) { ps[i] = 0; pc[i * 4 + 3] = 0; pp[i * 3 + 1] = -999; } continue; }
      p.life -= dt; p.vy -= p.grav * dt; p.vx *= 1 - 1.5 * dt; p.vz *= 1 - 1.5 * dt;
      pp[i * 3] += p.vx * dt; pp[i * 3 + 1] += p.vy * dt; pp[i * 3 + 2] += p.vz * dt;
      const f = Math.max(0, p.life / p.max);
      ps[i] = p.size + p.grow * (1 - f); pc[i * 4] = p.r; pc[i * 4 + 1] = p.g; pc[i * 4 + 2] = p.b; pc[i * 4 + 3] = p.a * Math.min(1, f * 1.6);
    }
    pGeo.attributes.position.needsUpdate = pGeo.attributes.tint.needsUpdate = pGeo.attributes.size.needsUpdate = true;
  };
  const clearTrails = () => { trail[0] = trail[1] = trail[2] = trail[3] = null; };

  return { mark, smoke, dust, sparks, update, clearTrails, marks, cloud };
};
