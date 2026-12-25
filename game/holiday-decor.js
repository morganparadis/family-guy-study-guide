// Things to look at on a holiday: something in the front yards near the car, and fireworks at night. Three draw calls in all.
// SHAPES[name](writer, colors) returns [plain, bright]: the second part glows after dark. Frame: +z toward the street, y = 0 at the ground.
import { makeWriter } from './scenery-models.js';

const N = 16, SEE = 95, BURSTS = 6, SPARKS = 72;

// a flat heart, tip at (x, y) and pointing the way `turn` says (0: standing on its tip), seen from both sides
const heart = (w, x, y, z, s, c, turn = 0) => { const P = [[0, 0]], C = Math.cos(turn), S = Math.sin(turn); for (let i = 1; i < 24; i++) { const t = Math.PI - i / 24 * 6.2832; P.push([-.95 * Math.sin(t) ** 3, 1 + (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 17]); } w.face(P.map(([a, b]) => [x + (a * C - b * S) * s, y + (a * S + b * C) * s, z]), c, 1.05, true); };

export const SHAPES = {
  pumpkins: w => { const one = (x, z, s, c) => { w.lump(x, s * .78, z, s, s * .8, s, c, 8, 1); w.box(x - .04, s * 1.5, z - .04, x + .04, s * 1.5 + .14, z + .04, '#5d7a2f'); };
    const grin = (x, z, s) => { const y = s * .78, f = z + s * .97, t = (P, up = 1) => w.face(P.map(([a, b]) => [x + a * s, y + b * s * up, f]), '#ffc52e', 1, true); t([[-.42, .12], [-.12, .12], [-.27, .42]]); t([[.12, .12], [.42, .12], [.27, .42]]); t([[-.48, -.08], [-.3, -.36], [.3, -.36], [.48, -.08], [.16, -.18], [-.16, -.18]]); };
    return [() => { one(0, 0, .5, '#ef7f1a'); one(.85, .15, .34, '#f39a2e'); one(-.72, .22, .28, '#e06c12'); w.box(-.5, 0, -.95, .75, .5, -.5, '#d9b44a'); }, () => { grin(0, 0, .5); grin(.85, .15, .34); grin(-.72, .22, .28); }]; },
  harvest: w => [() => { w.box(-.75, 0, -.4, .55, .62, .3, '#dcb650'); for (const x of [-.45, .2]) w.box(x, -.01, -.42, x + .06, .64, .32, '#9c7a35'); w.tube(1, -.2, 0, 1.15, .42, .13, '#cfae5a', 8); w.tube(1, -.2, 1.05, 1.75, .13, .4, '#dcc27a', 8); w.tube(1, -.2, .98, 1.12, .19, .19, '#a8432a', 8);
    for (const [x, y, z, s, c] of [[-.4, .62, 0, .26, '#ef7f1a'], [.2, .62, 0, .18, '#e8c14a'], [.1, 0, .62, .32, '#e06c12'], [-.6, 0, .6, .22, '#f39a2e']]) { w.lump(x, y + s * .78, z, s, s * .8, s, c, 8, 1); w.box(x - .03, y + s * 1.5, z - .03, x + .03, y + s * 1.5 + .1, z + .03, '#5d7a2f'); } }, () => {}],
  tree: w => [() => { w.tube(0, 0, 0, .4, .12, .12, '#6b4a32', 6); for (const [y, r, h] of [[.35, .85, .95], [.95, .65, .85], [1.5, .44, .8]]) w.tube(0, 0, y, y + h, r, 0, '#1f6b35', 9); for (const [x, z, s, c, k] of [[.85, .45, .24, '#c8102e', '#ffd23f'], [-.8, .5, .2, '#2b62b8', '#ffffff'], [.4, .85, .16, '#ffffff', '#c8102e']]) { w.box(x - s, 0, z - s, x + s, s * 1.6, z + s, c); w.box(x - .03, 0, z - s - .01, x + .03, s * 1.6 + .01, z + s + .01, k); } },
    () => { for (let i = 0; i < 22; i++) { const a = i * 2.4, k = i / 22, r = .8 * (1 - k) + .1; w.lump(Math.cos(a) * r, .5 + k * 1.6, Math.sin(a) * r, .06, .06, .06, ['#ff3a2a', '#ffd23f', '#3f8bff', '#4be05a'][i % 4], 4); } w.lump(0, 2.38, 0, .14, .16, .14, '#ffe27a', 5); }],
  balloons: (w, colors) => [() => { w.box(-.16, 0, -.16, .16, .24, .16, '#3a3f48'); for (let i = 0; i < 6; i++) { const a = i * 1.05, r = i ? .42 : 0, y = i ? 1.75 + (i % 3) * .24 : 2.35, x = Math.cos(a) * r, z = Math.sin(a) * r; w.bar([0, .24, 0], [x, y - .28, z], .018, '#dddddd'); w.lump(x, y, z, .24, .3, .24, colors[i % colors.length], 8); } }, () => {}],
  cake: w => [() => { w.tube(0, 0, 0, .1, .95, .95, '#c9ced6', 14); w.tube(0, 0, .1, .62, .82, .82, '#fff6dc', 14); w.tube(0, 0, .52, .66, .85, .85, '#e23a4e', 14); w.tube(0, 0, .66, 1.08, .52, .52, '#ffd60a', 12); w.tube(0, 0, 1, 1.12, .55, .55, '#fffdf6', 12); for (let i = 0; i < 6; i++) { const a = i * 1.047; w.tube(Math.cos(a) * .36, Math.sin(a) * .36, 1.12, 1.42, .035, .035, i % 2 ? '#2b62b8' : '#e23a4e', 5); } },
    () => { for (let i = 0; i < 6; i++) { const a = i * 1.047; w.lump(Math.cos(a) * .36, 1.5, Math.sin(a) * .36, .045, .09, .045, '#ffb52e', 5); } }],
  hearts: w => { const one = (x, y, z, s, c) => { w.bar([x, 0, z - .03], [x, y + s, z - .03], .05, '#f4f0ea'); heart(w, x, y, z, s, c); }; return [() => { one(0, .85, 0, .5, '#e0204e'); one(-.8, .6, .25, .34, '#ff7aa8'); one(.8, .58, .3, .32, '#ffd0de'); }, () => {}]; },
  clovers: w => { const one = (x, y, z, s, c) => { w.bar([x, 0, z - .03], [x, y, z - .03], .05 * s + .02, '#2c7a35'); for (const a of [0, 2.094, 4.189]) heart(w, x, y, z, .3 * s, c, a); }; return [() => { one(0, 1.25, 0, 1.1, '#2fa84a'); one(-.85, .8, .25, .75, '#49c25f'); one(.85, .85, .3, .7, '#1f8a3c'); }, () => {}]; },
  flags: w => { const one = (x, z, h, s) => { w.bar([x, 0, z], [x, h, z], .05, '#e9e4d6'); w.lump(x, h + .05, z, .06, .06, .06, '#ffd23f', 5); const W = 1.05 * s, H = .62 * s; for (let i = 0; i < 7; i++) w.box(x + .03, h - H * (i + 1) / 7, z - .012, x + .03 + W, h - H * i / 7, z + .012, i % 2 ? '#ffffff' : '#c8202f'); w.box(x + .03, h - H * 4 / 7, z - .02, x + .03 + W * .42, h, z + .02, '#1f3a7a'); };
    return [() => { one(-.2, 0, 2.1, 1); one(-1, .3, 1.15, .55); one(1, .3, 1.15, .55); }, () => {}]; },
};

export const makeDecor = (ctx, event) => {
  const { THREE, scene, world } = ctx, w = makeWriter(THREE), dark = () => ctx.sky?.now?.dark ?? 0, calm = () => !!ctx.look?.reducedMotion, D = new THREE.Object3D(), parts = [];
  // ---- the yards ----
  const geo = draw => { const o = { pos: [], nor: [], col: [] }; w.at(o, 0, 0, 0, 0); draw(); if (!o.pos.length) return null; const g = new THREE.BufferGeometry(); for (const [k, n] of [['position', 'pos'], ['normal', 'nor'], ['color', 'col']]) g.setAttribute(k, new THREE.Float32BufferAttribute(o[n], 3)); return g; };
  const [plain, bright] = SHAPES[event.yard](w, event.lights || []).map(geo), glow = new THREE.MeshBasicMaterial({ vertexColors: true });
  const meshes = [[plain, new THREE.MeshLambertMaterial({ vertexColors: true })], [bright, glow]].filter(m => m[0]).map(([g, m]) => { const mesh = new THREE.InstancedMesh(g, m, N); mesh.name = 'holiday'; mesh.frustumCulled = false; mesh.count = 0; mesh.visible = false; scene.add(mesh); return mesh; });
  const rnd = ctx.random(1225), yards = [], close = []; let i = 0, yardT = 0;
  for (const l of world.lots) if (l.kind === 'house' && !l.slug && i++ % 3 !== 1) { const u = -(l.drive?.side || 1) * l.w * (.24 + rnd() * .08), v = l.d / 2 - 1.7 - rnd() * .8; yards.push({ x: l.x + u * l.c + v * l.s2, z: l.z - u * l.s2 + v * l.c, rot: l.rot + rnd() * .5 - .25, size: .95 + rnd() * .25, ok: null, y: 0 }); }
  const place = s => { close.length = 0; for (const y of yards) { if (y.ok === false || (y.x - s.x) ** 2 + (y.z - s.z) ** 2 > SEE * SEE) continue; if (y.ok === null) { y.ok = world.surfaceAt(y.x, y.z) === 'grass' && !ctx.life?.tools?.blocked(y.x, y.z, .85, true); if (!y.ok) continue; y.y = world.heightAt(y.x, y.z) - .03; } close.push(y); }
    if (close.length > N) { for (const y of close) y.d = (y.x - s.x) ** 2 + (y.z - s.z) ** 2; close.sort((a, b) => a.d - b.d); close.length = N; }
    close.forEach((y, n) => { D.position.set(y.x, y.y, y.z); D.rotation.set(0, y.rot, 0); D.scale.setScalar(y.size); D.updateMatrix(); for (const m of meshes) m.setMatrixAt(n, D.matrix); }); for (const m of meshes) { m.count = close.length; m.visible = close.length > 0; m.instanceMatrix.needsUpdate = true; } glow.color.setScalar(.6 + .7 * dark()); };
  parts.push((dt, s) => { if ((yardT -= dt) <= 0) { yardT = .5; place(s); }
    for (const y of close) if (Math.abs(y.x - s.x) < 1.5 && Math.abs(y.z - s.z) < 1.5 && Math.abs((s.y || 0) - y.y) < 1.5) { y.ok = false; yardT = 0; ctx.props?.burst?.('hedge', y.x, y.y + .1, y.z, (s.vx || 0) * .5, (s.vz || 0) * .5, 1); } }); // driven through: gone until the next visit

  // ---- fireworks: one cloud of points, all of its movement worked out on the graphics card ----
  if (event.fireworks) { const pos = [], who = []; for (let b = 0; b < BURSTS; b++) for (let k = 0; k < SPARKS; k++) { const y = rnd() * 2 - 1, a = rnd() * 6.2832, r = Math.sqrt(1 - y * y), v = .82 + rnd() * .18; pos.push(Math.cos(a) * r * v, y * v, Math.sin(a) * r * v); who.push(b); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('who', new THREE.Float32BufferAttribute(who, 1));
    const at = Array.from({ length: BURSTS }, () => new THREE.Vector4(0, 0, 0, 9)), tint = Array.from({ length: BURSTS }, () => new THREE.Vector4(1, 1, 1, 20)), size = { value: 1 }, colors = event.fireworks.map(c => new THREE.Color(c));
    const m = new THREE.ShaderMaterial({ name: 'fireworks', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { at: { value: at }, tint: { value: tint }, size },
      vertexShader: `uniform vec4 at[${BURSTS}]; uniform vec4 tint[${BURSTS}]; uniform float size; attribute float who; varying vec4 vC;
        void main(){ int i = int(who + .5); float t = at[i].w, k = 1. - exp(-2.6 * t); vec3 p = at[i].xyz + position * tint[i].w * k; p.y -= 2.2 * t * t; vC = vec4(tint[i].rgb, clamp(1.6 - t * .62, 0., 1.) * step(t, 2.6)); vec4 v = viewMatrix * vec4(p, 1.); gl_Position = vC.a > 0. ? projectionMatrix * v : vec4(2., 2., 2., 1.); gl_PointSize = clamp(size * 1700. / -v.z, 3., 24.) * min(1., .3 + t * 2.); }`,
      fragmentShader: `varying vec4 vC; void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = smoothstep(1., .1, d) * vC.a; if (a < .01) discard; gl_FragColor = vec4(vC.rgb * 1.2 + smoothstep(.4, 0., d) * .25, a);
        #include <colorspace_fragment>
        }` });
    const sky = new THREE.Points(g, m); sky.name = 'fireworks'; sky.frustumCulled = false; sky.visible = false; scene.add(sky); let next = 1, n = 0;
    parts.push((dt, s) => { let live = false; for (const p of at) if (p.w < 2.6) { p.w += dt; live = true; }
      if ((next -= dt) <= 0) { next = .7 + rnd() * 1.3; if (dark() > .6 && !calm()) { const a = (s.heading || 0) + (rnd() - .5) * 2, r = 110 + rnd() * 90, p = at[n]; p.set(s.x + Math.sin(a) * r, (s.y || 0) + 48 + rnd() * 34, s.z + Math.cos(a) * r, 0); const c = colors[rnd() * colors.length | 0]; tint[n].set(c.r, c.g, c.b, 17 + rnd() * 12); n = (n + 1) % BURSTS; live = true; } }
      size.value = ctx.look?.renderer?.getPixelRatio?.() || 1; sky.visible = live; }); }
  return { yards, close, meshes, update: (dt, s) => { for (const p of parts) p(dt, s); } };
};
