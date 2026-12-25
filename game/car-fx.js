// Skid marks, tire smoke, grass dust, kicked-up leaves, and impact sparks, all from fixed pools. Sound lives in car-audio.js.

export const makeFx = (ctx) => {
  const { THREE, scene } = ctx;
  const heightAt = (x, z) => ctx.world && ctx.world.heightAt ? ctx.world.heightAt(x, z) : 0;
  const calm = () => !!ctx.look?.reducedMotion;

  // ---- skid marks: a ring of flat strips, the oldest is reused. Only the strips that changed are sent to the card. ----
  const QUADS = 900, mp = new Float32Array(QUADS * 12), mc = new Float32Array(QUADS * 16);
  const markGeo = new THREE.BufferGeometry(), mIdx = [];
  for (let q = 0; q < QUADS; q++) mIdx.push(q * 4, q * 4 + 1, q * 4 + 2, q * 4 + 1, q * 4 + 3, q * 4 + 2);
  const mpA = new THREE.BufferAttribute(mp, 3).setUsage(THREE.DynamicDrawUsage), mcA = new THREE.BufferAttribute(mc, 4).setUsage(THREE.DynamicDrawUsage);
  markGeo.setAttribute('position', mpA); markGeo.setAttribute('color', mcA); markGeo.setIndex(mIdx);
  const marks = new THREE.Mesh(markGeo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, side: THREE.DoubleSide }));
  marks.frustumCulled = false; marks.renderOrder = 2; scene.add(marks);
  let nextQuad = 0; const trail = Array.from({ length: 4 }, () => ({ on: false, s: 0, p: new Float32Array(6) })), edge = new Float32Array(6);
  // Call once per wheel per frame. strength 0 ends that wheel's strip.
  const mark = (w, x, z, heading, strength, dirt) => {
    const t = trail[w]; if (strength <= 0.02) { t.on = false; return; }
    if (t.on) { const mx = x - (t.p[0] + t.p[3]) / 2, mz = z - (t.p[2] + t.p[5]) / 2; if (mx * mx + mz * mz < 0.09) return; }
    const half = 0.09 + 0.035 * Math.min(1, strength), rx = -Math.cos(heading) * half, rz = Math.sin(heading) * half;
    edge[0] = x - rx; edge[1] = heightAt(x - rx, z - rz) + 0.035; edge[2] = z - rz; edge[3] = x + rx; edge[4] = heightAt(x + rx, z + rz) + 0.035; edge[5] = z + rz;
    if (t.on && Math.hypot(x - (t.p[0] + t.p[3]) / 2, z - (t.p[2] + t.p[5]) / 2) < 4) {
      const q = nextQuad, o = q * 16; nextQuad = (nextQuad + 1) % QUADS; mp.set(t.p, q * 12); mp.set(edge, q * 12 + 6);
      for (let k = 0; k < 4; k++) { const c = o + k * 4; if (dirt) { mc[c] = 0.33; mc[c + 1] = 0.23; mc[c + 2] = 0.12; } else { mc[c] = mc[c + 1] = 0.05; mc[c + 2] = 0.06; } mc[c + 3] = Math.min(0.66, (k < 2 ? t.s : strength) * 0.66); }
      mpA.addUpdateRange(q * 12, 12); mcA.addUpdateRange(o, 16); mpA.needsUpdate = mcA.needsUpdate = true;
    }
    t.p.set(edge); t.s = strength; t.on = true;
  };

  // ---- puffs, sparks, and leaves: one cloud of points, one draw call, not drawn at all when nothing is flying ----
  const PUFF = 0, SPARK = 1, LEAF = 2;
  const N = 260, pp = new Float32Array(N * 3), pc = new Float32Array(N * 4), ps = new Float32Array(N), pk = new Float32Array(N * 2), parts = [];
  for (let i = 0; i < N; i++) { parts.push({ life: 0, max: 1, vx: 0, vy: 0, vz: 0, size: 1, grow: 0, grav: 0, drag: 1.5, a: 1, turn: 0 }); pp[i * 3 + 1] = -999; }
  const pGeo = new THREE.BufferGeometry(), at = (name, arr, n) => { const a = new THREE.BufferAttribute(arr, n).setUsage(THREE.DynamicDrawUsage); pGeo.setAttribute(name, a); return a; };
  const aPos = at('position', pp, 3), aTint = at('tint', pc, 4), aSize = at('size', ps, 1), aKind = at('kind', pk, 2);
  const pMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { scale: { value: 600 } },
    vertexShader: 'attribute vec4 tint; attribute float size; attribute vec2 kind; varying vec4 vTint; varying vec2 vKind; uniform float scale; void main(){ vTint = tint; vKind = kind; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = min(420., size * scale / max(0.1, -mv.z)); gl_Position = projectionMatrix * mv; }',
    // a puff has a lumpy edge and a shaded belly; a spark is a hot dot; a leaf is a turning sliver
    fragmentShader: `varying vec4 vTint; varying vec2 vKind; void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d);
      if (vKind.x > 1.5) { float c = cos(vKind.y), s = sin(vKind.y); vec2 q = vec2(d.x * c - d.y * s, (d.x * s + d.y * c) * 2.6); if (length(q) > 0.46) discard; gl_FragColor = vec4(vTint.rgb * (abs(q.y) < 0.08 ? 0.78 : 1.0), vTint.a); return; }
      if (vKind.x > 0.5) { if (r > 0.5) discard; gl_FragColor = vec4(mix(vTint.rgb, vec3(1.0, 0.98, 0.85), smoothstep(0.3, 0.08, r)), vTint.a * smoothstep(0.5, 0.3, r)); return; }
      float a = atan(d.y, d.x), e = 0.455 - 0.022 * (sin(a * 5.0 + vKind.y) + sin(a * 3.0 - vKind.y * 1.7)); if (r > e) discard;
      float lit = 0.74 + 0.26 * smoothstep(0.3, -0.3, d.y + d.x * 0.35 + 0.05 * sin(a * 4.0 + vKind.y)); gl_FragColor = vec4(vTint.rgb * lit, vTint.a * smoothstep(e, e - 0.15, r)); }`,
  });
  const cloud = new THREE.Points(pGeo, pMat); cloud.frustumCulled = false; cloud.renderOrder = 3; scene.add(cloud);
  let nextPart = 0, live = 0, warm = 3;                                                  // drawn for its first frames whatever happens, so its shader is ready before the first skid
  const rnd = () => Math.random() - 0.5;
  const spawn = (kind, x, y, z, max, vx, vy, vz, size, grow, grav, drag, r, g, b, a) => {
    const i = nextPart, p = parts[i]; nextPart = (nextPart + 1) % N; if (p.life <= 0) live++;
    p.life = p.max = max; p.vx = vx; p.vy = vy; p.vz = vz; p.size = size; p.grow = grow; p.grav = grav; p.drag = drag; p.a = a; p.turn = kind === LEAF ? rnd() * 16 : rnd() * 1.6;
    pp[i * 3] = x; pp[i * 3 + 1] = y; pp[i * 3 + 2] = z; pc[i * 4] = r; pc[i * 4 + 1] = g; pc[i * 4 + 2] = b; pk[i * 2] = kind; pk[i * 2 + 1] = Math.random() * 6.28; aKind.needsUpdate = true;
  };
  // tire smoke billows out low and wide, then lifts
  const smoke = (x, y, z, vx, vz, k = 1) => { const c = 0.93 + Math.random() * 0.06; spawn(PUFF, x + rnd() * 0.25, y + 0.14, z + rnd() * 0.25, 0.85 + Math.random() * 0.75, vx * 0.16 + rnd() * 1.5, 0.5 + Math.random() * 0.9, vz * 0.16 + rnd() * 1.5, 0.34 + Math.random() * 0.22, 1.5, -0.35, 1.9, c, c, c + 0.01, 0.4 * k); };
  const dust = (x, y, z, vx, vz, k = 1) => { const c = 0.9 + Math.random() * 0.14; spawn(PUFF, x + rnd() * 0.3, y + 0.1, z + rnd() * 0.3, 0.7 + Math.random() * 0.6, vx * 0.22 + rnd() * 1.4, 0.9 + Math.random() * 1.1, vz * 0.22 + rnd() * 1.4, 0.32 + Math.random() * 0.24, 1.35, 1, 1.5, 0.74 * c, 0.6 * c, 0.38 * c, 0.42 * k); };
  const GREENS = [[0.36, 0.6, 0.2], [0.5, 0.72, 0.26], [0.28, 0.47, 0.18], [0.72, 0.62, 0.24], [0.48, 0.34, 0.18]];
  const leaf = (x, y, z, vx, vz) => { const c = GREENS[Math.floor(Math.random() * 5)]; spawn(LEAF, x + rnd() * 0.5, y + 0.08, z + rnd() * 0.5, 0.7 + Math.random() * 0.7, vx * 0.3 + rnd() * 3, 2 + Math.random() * 3, vz * 0.3 + rnd() * 3, 0.13 + Math.random() * 0.1, 0, 7, 1.3, c[0], c[1], c[2], 1); };
  const sparks = (x, y, z, nx, nz, power) => {
    const n = Math.min(calm() ? 6 : 22, 3 + Math.round(power * 0.9)), v = 1 + Math.min(1, power / 20);
    for (let i = 0; i < n; i++) spawn(SPARK, x, y + 0.3 + Math.random() * 0.5, z, 0.25 + Math.random() * 0.4, (nx * (2 + Math.random() * 4) + rnd() * 6) * v, (1.2 + Math.random() * 4) * v, (nz * (2 + Math.random() * 4) + rnd() * 6) * v, 0.1 + Math.random() * 0.09, -0.08, 13, 0.8, 1, 0.68 + Math.random() * 0.3, 0.2, 1);
  };
  // gray smoke from a knocked-about hood (dark 0..1), and a sparkle for a car that has just been put right
  const steam = (x, y, z, vx, vz, dark) => { const c = 0.82 - 0.5 * dark; spawn(PUFF, x + rnd() * 0.4, y, z + rnd() * 0.3, 0.8 + Math.random() * 0.6, vx * 0.45 + rnd() * 0.5, 1.4 + Math.random(), vz * 0.45 + rnd() * 0.5, 0.24 + Math.random() * 0.15, 1.1, -0.4, 1.1, c, c, c + 0.02, 0.38); };
  const twinkle = (x, y, z) => { for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; spawn(SPARK, x + Math.cos(a) * 1.3, y + 0.5 + Math.random() * 0.8, z + Math.sin(a) * 1.3, 0.5 + Math.random() * 0.3, Math.cos(a) * 1.2, 1.5 + Math.random() * 1.5, Math.sin(a) * 1.2, 0.17, -0.1, 0.5, 1, 1, 0.86, 0.25, 1); } };
  // one bright chip off a sliding wheel, and the star of light where something has just been smashed
  const spit = (x, y, z, vx, vz, c) => spawn(SPARK, x, y, z, 0.22 + Math.random() * 0.25, vx * 0.35 + rnd() * 4, 1.4 + Math.random() * 2.6, vz * 0.35 + rnd() * 4, 0.1 + Math.random() * 0.08, -0.06, 12, 0.8, c[0], c[1], c[2], 1);
  const pop = (x, y, z) => { const turn = Math.random() * 6.28, rx = Math.random() - 0.5; for (let i = 0; i < 9; i++) { const a = turn + i / 9 * 6.283; spawn(SPARK, x, y, z, 0.24 + Math.random() * 0.1, Math.cos(a) * 9, Math.sin(a) * 7 + 1.5, Math.sin(a + rx) * 5, 0.2, -0.12, 2, 4, 1, 0.92, 0.55, 1); } spawn(SPARK, x, y, z, 0.13, 0, 0, 0, 0.9, 0.8, 0, 1, 1, 0.98, 0.86, 0.85); };
  const ring = (x, y, z, n, k = 1) => { for (let i = 0; i < n; i++) { const a = i / n * 6.283; spawn(PUFF, x + Math.cos(a) * 0.9, y + 0.12, z + Math.sin(a) * 0.9, 0.5 + Math.random() * 0.35, Math.cos(a) * 5 * k, 0.5 + Math.random() * 0.5, Math.sin(a) * 5 * k, 0.4, 1.3, 0, 3.2, 0.86, 0.81, 0.7, 0.45); } };

  const update = (dt, camera) => {
    if (!live) { if (warm > 0) { warm--; return; } cloud.visible = false; return; }
    cloud.visible = true;
    const h = ctx.look && ctx.look.renderer ? ctx.look.renderer.domElement.height : (ctx.el ? ctx.el.clientHeight : 600) * (window.devicePixelRatio || 1);
    pMat.uniforms.scale.value = h / (2 * Math.tan((camera.fov * Math.PI / 180) / 2));
    for (let i = 0; i < N; i++) {
      const p = parts[i]; if (p.life <= 0) continue;
      p.life -= dt; if (p.life <= 0) { live--; ps[i] = 0; pc[i * 4 + 3] = 0; pp[i * 3 + 1] = -999; continue; }
      const slow = Math.max(0, 1 - p.drag * dt), f = p.life / p.max; p.vy -= p.grav * dt; p.vx *= slow; p.vz *= slow;
      pp[i * 3] += p.vx * dt; pp[i * 3 + 1] += p.vy * dt; pp[i * 3 + 2] += p.vz * dt; pk[i * 2 + 1] += p.turn * dt;
      ps[i] = Math.max(0, p.size + p.grow * (1 - f * f)); pc[i * 4 + 3] = p.a * Math.min(1, f * 1.7);
    }
    aPos.needsUpdate = aTint.needsUpdate = aSize.needsUpdate = aKind.needsUpdate = true;
  };
  const clearTrails = () => { for (const t of trail) t.on = false; };

  return { mark, smoke, dust, leaf, sparks, steam, twinkle, spit, pop, ring, update, clearTrails, marks, cloud, get live() { return live; } };
};
