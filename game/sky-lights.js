// Night lights without a single real light. A small picture of the ground around the car is painted from above every frame: warm pools under
// the street lamps, cones ahead of every car, shop fronts, police flashes. Every material adds it to what it shows (sky-shade.js).
// The lamps themselves are soft glows, all in one draw call. In daylight nothing here is drawn or counted.
const SIZE = 512, SPAN = 300, POOLS = 420, GLOWS = 520, NEAR = 165;

export const makeLights = ctx => {
  const { THREE, scene } = ctx, U = ctx.look.air.U, renderer = ctx.look.renderer, heightAt = (x, z) => ctx.world.heightAt(x, z);
  const target = new THREE.WebGLRenderTarget(SIZE, SIZE, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: false }); U.skMap.value = target.texture;
  const quad = () => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = 0; return g; };
  const attr = (g, name, n, max) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(max * n), n); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(name, a); return a; };
  const add = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation };

  // ---- the picture from above. a: x, z, direction x, z. b: length, half width, kind (0 a round pool, 1 a cone from its narrow end). c: color ----
  const pg = quad(), pa = attr(pg, 'a', 4, POOLS), pb = attr(pg, 'b', 3, POOLS), pc = attr(pg, 'c', 3, POOLS), view = { value: new THREE.Vector3() };
  const pm = new THREE.Mesh(pg, new THREE.ShaderMaterial({ ...add, depthTest: false, side: THREE.DoubleSide, uniforms: { view },
    vertexShader: 'attribute vec4 a; attribute vec3 b, c; uniform vec3 view; varying vec3 vC; varying vec3 vQ; void main(){ vC = c; vQ = vec3(position.xy, b.z); float s = b.z > .5 ? (position.y + 1.) * .5 : position.y; vec2 p = a.xy + a.zw * s * b.x + vec2(a.w, -a.z) * position.x * b.y; gl_Position = vec4((p - view.xy) * view.z * 2., 0., 1.); }',
    fragmentShader: 'varying vec3 vC, vQ; void main(){ float i; if (vQ.z > .5) { float y = (vQ.y + 1.) * .5, w = mix(.16, 1., y); i = smoothstep(1., .1, abs(vQ.x) / w) * smoothstep(0., .1, y) * pow(1. - y, 1.15) * 1.25; } else { i = max(0., 1. - dot(vQ.xy, vQ.xy)); i *= i; } gl_FragColor = vec4(vC * i, 1.); }' }));
  pm.frustumCulled = false; const above = new THREE.Scene(), eye = new THREE.Camera(); above.add(pm);

  // ---- glows. p: place and size. q: color and kind (0 a ball of light, 1 a soft shaft hanging below a lamp) ----
  const gg = quad(), gp = attr(gg, 'p', 4, GLOWS), gq = attr(gg, 'q', 4, GLOWS), fog = { value: new THREE.Vector2(100, 600) };
  const glows = new THREE.Mesh(gg, new THREE.ShaderMaterial({ ...add, uniforms: { fog },
    vertexShader: `attribute vec4 p, q; uniform vec2 fog; varying vec3 vC; varying vec3 vQ; void main(){ vQ = vec3(position.xy, q.w); vec4 m = viewMatrix * vec4(p.xyz, 1.); float far = -m.z;
      if (q.w > .5) { vec3 r = normalize(vec3(viewMatrix[0][0], 0., viewMatrix[2][0])); m = viewMatrix * vec4(p.xyz + r * position.x * p.w * mix(.9, .16, position.y * .5 + .5) + vec3(0., (position.y - 1.) * 3.1, 0.), 1.); }
      else { m.xy += position.xy * p.w * (1. + far * .006); m.xyz *= 1. - min(.6 / max(far, 1.), .4); }
      vC = q.rgb * (1. - .9 * smoothstep(fog.x, fog.y, far)); gl_Position = projectionMatrix * m; }`,
    fragmentShader: 'varying vec3 vC, vQ; void main(){ float i; if (vQ.z > .5) { float y = vQ.y * .5 + .5; i = pow(max(0., 1. - vQ.x * vQ.x), 2.) * y * y * .16; } else { float r = length(vQ.xy); if (r > 1.) discard; i = pow(1. - r, 3.) * .75 + smoothstep(.24, .1, r) * .7; } gl_FragColor = vec4(vC * i, 1.);\n#include <colorspace_fragment>\n }' }));
  glows.frustumCulled = false; glows.renderOrder = 3; glows.name = 'sky-glows'; scene.add(glows);

  let np = 0, ng = 0;
  const pool = (x, z, dx, dz, len, wide, kind, r, g, b) => { if (np >= POOLS) return; const i = np++, A = pa.array, B = pb.array, C = pc.array; A[i * 4] = x; A[i * 4 + 1] = z; A[i * 4 + 2] = dx; A[i * 4 + 3] = dz; B[i * 3] = len; B[i * 3 + 1] = wide; B[i * 3 + 2] = kind; C[i * 3] = r; C[i * 3 + 1] = g; C[i * 3 + 2] = b; };
  const glow = (x, y, z, size, r, g, b, kind) => { if (ng >= GLOWS || size <= 0) return; const i = ng++ * 4, P = gp.array, Q = gq.array; P[i] = x; P[i + 1] = y; P[i + 2] = z; P[i + 3] = size; Q[i] = r; Q[i + 1] = g; Q[i + 2] = b; Q[i + 3] = kind; };

  // ---- things that stay put: lamps are read off the list of props as the town fills in, and looked up by squares of land ----
  const cells = new Map(), C = 96; let seen = 0, wait = 0, warm = true; const lamps = [], fronts = [];
  const all = ctx.props?.debug?.props || [], lots = ctx.world.lots || [];
  const gather = (x, z) => {
    for (; seen < all.length; seen++) { const p = all[seen]; if (p.type !== 'lamp') continue; const k = Math.floor(p.x / C) * 4096 + Math.floor(p.z / C); cells.has(k) ? cells.get(k).push(p) : cells.set(k, [p]); }
    lamps.length = fronts.length = 0;
    for (let i = Math.floor((x - NEAR) / C); i <= Math.floor((x + NEAR) / C); i++) for (let j = Math.floor((z - NEAR) / C); j <= Math.floor((z + NEAR) / C); j++) { const l = cells.get(i * 4096 + j); if (l) for (const p of l) if ((p.x - x) ** 2 + (p.z - z) ** 2 < NEAR * NEAR && lamps.length < 110) lamps.push(p); }
    for (const l of lots) if (Math.abs(l.x - x) < NEAR && Math.abs(l.z - z) < NEAR && fronts.length < 130) fronts.push(l); };

  const carLights = (x, y, z, h, front, half, k, cam, brake) => { const s = Math.sin(h), c = Math.cos(h), to = ((cam.x - x) * s + (cam.z - z) * c) / (Math.hypot(cam.x - x, cam.z - z) || 1); // whether the camera sees the front or the back
    for (const side of [-half, half]) { if (to > .05) glow(x + s * front + c * side, y + .55, z + c * front - s * side, .75 * Math.min(1, to * 2.2), 1.1 * k, .95 * k, .68 * k, 0); else if (to < -.05) glow(x - s * (front + .12) + c * side, y + .5, z - c * (front + .12) - s * side, (brake ? .75 : .45) * Math.min(1, -to * 2.2), .95 * k, .05 * k, .04 * k, 0); } };

  const update = (dt, car, dark, still) => {
    np = ng = 0; const U4 = U.skBox.value; if (warm) { warm = false; renderer.setRenderTarget(target); renderer.render(above, eye); renderer.setRenderTarget(null); if (dark < .02) return; } // the first picture gets every shader ready, so nothing has to stop for it while driving
    if (dark < .02) { U4.w = 0; glows.visible = false; return; }
    const cam = ctx.car.camera.position; if ((wait -= dt) <= 0) { wait = .3; gather(car.x, car.z); }
    for (const p of lamps) { if (p.state !== 0) continue; const s = Math.sin(p.rot), c = Math.cos(p.rot), x = p.x + s * 1.82, z = p.z + c * 1.82; pool(x + s * .8, z + c * .8, 0, 1, 12, 12, 0, 1.15, .62, .22); glow(x, p.y + 6.3, z, 1.6, 1.05 * dark, .5 * dark, .13 * dark, 0); glow(x, p.y + 6.25, z, 4.2, .9 * dark, .45 * dark, .14 * dark, 1); }
    for (const l of fronts) { const c = l.c ?? Math.cos(l.rot || 0), s = l.s2 ?? Math.sin(l.rot || 0), shop = l.kind === 'shop' || (l.slug && l.kind !== 'house'), v = l.d / 2 - (shop ? .5 : 5); pool(l.x + s * v, l.z + c * v, s, c, shop ? 7.5 : 5.5, Math.min(shop ? 13 : 8, l.w * .5), 0, shop ? .8 : .38, shop ? .56 : .25, shop ? .3 : .12); }
    for (const list of [ctx.traffic?.cars, ctx.traffic?.parked]) if (list) for (const o of list) { if (o.on === false || o.hidden) continue; const d = (o.x - car.x) ** 2 + (o.z - car.z) ** 2; if (d > 48400 || list === ctx.traffic.parked) continue; const s = Math.sin(o.heading), c = Math.cos(o.heading), f = o.hz || 2.1;
      pool(o.x + s * f * .9, o.z + c * f * .9, s, c, 15, 5, 1, .85, .76, .52); if (o.brake) pool(o.x - s * (f + .6), o.z - c * (f + .6), s, c, 2.6, 2.6, 0, .55, .03, .02); carLights(o.x, o.y || 0, o.z, o.heading, f, (o.hx || .9) * .7, dark, cam, o.brake); }
    const cops = ctx.cops; if (cops) for (const o of cops.cars) { if (!o.on) continue; const s = Math.sin(o.heading), c = Math.cos(o.heading), f = o.hz || 2.2, w = still ? .5 : .5 + .5 * Math.sin(U.skA.value.w * 5.03), lit = !o.leaving && cops.stars > 0; // the slow sweep of the roof lights, never a hard flash
      pool(o.x + s * f * .9, o.z + c * f * .9, s, c, 17, 5.5, 1, .9, .82, .6); carLights(o.x, o.y || 0, o.z, o.heading, f, .7, dark, cam, o.brake);
      if (lit) { pool(o.x + c * 1.5, o.z - s * 1.5, 0, 1, 9, 9, 0, .1, .2, 1.1 * w); pool(o.x - c * 1.5, o.z + s * 1.5, 0, 1, 9, 9, 0, 1.1 * (1 - w), .06, .05); glow(o.x + c * .4, (o.y || 0) + 1.75, o.z - s * .4, 1.3, .15 * w, .35 * w, 1.2 * w, 0); glow(o.x - c * .4, (o.y || 0) + 1.75, o.z + s * .4, 1.3, 1.2 * (1 - w), .08, .06, 0); } }
    { const s = Math.sin(car.heading), c = Math.cos(car.heading), L = (ctx.car.model?.length || 4.4) / 2; pool(car.x + s * L * .8, car.z + c * L * .8, s, c, 25, 7.5, 1, 1.25, 1.12, .78); pool(car.x + s * (L + 2.5), car.z + c * (L + 2.5), s, c, 5, 3, 0, .4, .36, .25);
      pool(car.x - s * (L + .5), car.z - c * (L + .5), s, c, car.braking ? 3.4 : 2, car.braking ? 3 : 1.8, 0, car.braking ? .6 : .2, .03, .02); if (car.reversing) pool(car.x - s * L, car.z - c * L, -s, -c, 8, 3, 1, .8, .8, .75); carLights(car.x, car.y, car.z, car.heading, L, .62, dark * .8, cam, car.braking); }
    pg.instanceCount = np; pa.needsUpdate = pb.needsUpdate = pc.needsUpdate = true; gg.instanceCount = ng; gp.needsUpdate = gq.needsUpdate = true; glows.visible = true; fog.value.set(scene.fog.near, scene.fog.far * 1.1);
    const px = SPAN / SIZE, cx = Math.round((car.x + Math.sin(car.heading) * 55) / px) * px, cz = Math.round((car.z + Math.cos(car.heading) * 55) / px) * px; view.value.set(cx, cz, 1 / SPAN); U4.set(cx, cz, 1 / SPAN, .95 * dark);
    const was = renderer.getRenderTarget(), sh = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false; renderer.setRenderTarget(target); renderer.render(above, eye); renderer.setRenderTarget(was); renderer.shadowMap.autoUpdate = sh;
  };
  return { update, target, glows, counts: () => ({ pools: np, glows: ng, lamps: lamps.length }), refresh: () => { wait = 0; } };
};
