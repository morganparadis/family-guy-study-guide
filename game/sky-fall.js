// What falls from the sky: rain streaks and snowflakes in a box that travels with the camera, moved entirely by the graphics card,
// small rings where drops land, and the sound of rain and far thunder (made here, no recordings).
const N = 1500, BOX = [34, 20, 34], RINGS = 56;
export const makeFall = ctx => {
  const { THREE, scene } = ctx, rnd = ctx.random(515), quad = () => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = 0; return g; };
  const g = quad(), seed = new Float32Array(N * 4); for (let i = 0; i < seed.length; i++) seed[i] = rnd(); g.setAttribute('seed', new THREE.InstancedBufferAttribute(seed, 4));
  const u = { off: { value: new THREE.Vector3() }, vel: { value: new THREE.Vector3() }, box: { value: new THREE.Vector3(...BOX) }, snow: { value: 0 }, time: { value: 0 }, tint: { value: new THREE.Color('#dfeaff') }, fade: { value: 1 } };
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: u,
    vertexShader: `attribute vec4 seed; uniform vec3 off, vel, box; uniform float snow, time; varying vec2 vQ; varying float vA;
      void main(){ vQ = position.xy; vec3 p = mod(seed.xyz * box + off, box) - box * .5; if (snow > .5) p.xz += vec2(sin(time * (.7 + seed.w) + seed.x * 40.), cos(time * (.6 + seed.z) + seed.w * 40.)) * .35;
        float sp = length(vel); vec3 dir = vel / max(sp, .01), side = normalize(cross(dir, p) + 1e-4), end = snow > .5 ? cross(normalize(p), side) : dir;
        float wide = snow > .5 ? .028 + .034 * seed.w : .011 + .007 * seed.w, len = snow > .5 ? wide + min(sp, 30.) * .0022 : .16 + min(sp, 45.) * .012;
        p += side * position.x * wide + end * position.y * len; float l = length(p); vA = smoothstep(1.2, 3., l) * smoothstep(box.x * .5, box.x * .36, l); gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * p, 1.); }`,
    fragmentShader: 'uniform float snow, fade; uniform vec3 tint; varying vec2 vQ; varying float vA; void main(){ float r = length(vQ), a = snow > .5 ? smoothstep(1., .45, r) * .95 : (1. - vQ.x * vQ.x) * smoothstep(1., .2, abs(vQ.y)) * .42; gl_FragColor = vec4(tint, a * vA * fade);\n#include <colorspace_fragment>\n }' }));
  mesh.frustumCulled = false; mesh.renderOrder = 6; mesh.name = 'sky-fall'; scene.add(mesh);
  const rg = quad(), at = new THREE.InstancedBufferAttribute(new Float32Array(RINGS * 4), 4); at.setUsage(THREE.DynamicDrawUsage); rg.setAttribute('at', at); rg.instanceCount = RINGS;
  const rings = new THREE.Mesh(rg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { time: u.time, tint: u.tint, fade: u.fade }, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -6, side: THREE.DoubleSide,
    vertexShader: 'attribute vec4 at; uniform float time; varying vec2 vQ; varying float vT; void main(){ vQ = position.xy; vT = (time - at.w) / .42; float r = .06 + .26 * vT; vec4 m = viewMatrix * vec4(at.xyz + vec3(position.x * r, .04, position.y * r), 1.); gl_Position = vT < 1. && vT >= 0. ? projectionMatrix * m : vec4(2., 2., 2., 1.); }',
    fragmentShader: 'uniform vec3 tint; uniform float fade; varying vec2 vQ; varying float vT; void main(){ float r = length(vQ), a = smoothstep(.28, .06, abs(r - .74)) * (1. - vT); if (a < .01) discard; gl_FragColor = vec4(tint, a * .55 * fade);\n#include <colorspace_fragment>\n }' }));
  rings.frustumCulled = false; rings.renderOrder = 2; rings.name = 'sky-rings'; scene.add(rings);

  // ---- sound ----
  let rain = null, noise = null;
  const sound = () => { const a = ctx.car?.audio; if (!a?.on || !ctx.car.fx.soundOn || !a.context) return null; const ac = a.context;
    if (!noise) { noise = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; for (let i = 0; i < 4000; i++) d[i] = d[i] * i / 4000 + d[d.length - 4000 + i] * (1 - i / 4000); }
    return { ac, out: a.master }; };
  const volume = () => { const v = ctx.play.save.options?.engineVolume; return typeof v === 'number' ? v / .4 : 1; };
  const patter = k => { if (!rain && k < .02) return; const s = sound(); if (!rain) { if (!s) return; const src = s.ac.createBufferSource(), hi = s.ac.createBiquadFilter(), lo = s.ac.createBiquadFilter(), v = s.ac.createGain(); src.buffer = noise; src.loop = true; src.loopStart = .1; hi.type = 'highpass'; hi.frequency.value = 500; lo.type = 'lowpass'; lo.frequency.value = 3400; v.gain.value = 0; src.connect(hi); hi.connect(lo); lo.connect(v); v.connect(s.out); src.start(); rain = { ac: s.ac, v }; }
    const t = rain.ac.currentTime; rain.v.gain.cancelScheduledValues(t); rain.v.gain.setTargetAtTime(s ? k * .034 * Math.min(1.6, volume()) : 0, t, .4); rain.v.gain.setTargetAtTime(0, t + .8, .3); }; // it fades by itself when the game is paused
  const thunder = (late, k = 1) => { const s = sound(); if (!s) return; const t = s.ac.currentTime + late, src = s.ac.createBufferSource(), lo = s.ac.createBiquadFilter(), v = s.ac.createGain(); src.buffer = noise; src.loop = true; lo.type = 'lowpass'; lo.frequency.setValueAtTime(260, t); lo.frequency.exponentialRampToValueAtTime(55, t + 2.6);
    v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(.3 * k * Math.min(1.4, volume()), t + .18); v.gain.linearRampToValueAtTime(.12 * k, t + .7); v.gain.linearRampToValueAtTime(.2 * k, t + 1.1); v.gain.exponentialRampToValueAtTime(.0005, t + 3.4); src.connect(lo); lo.connect(v); v.connect(s.out); src.start(t); src.stop(t + 3.6); };

  const last = new THREE.Vector3(), mv = new THREE.Vector3(); let next = 0, acc = 0, talk = 0, first = true;
  // rainK and snowK are 0 to 1; only one falls at a time
  const update = (dt, rainK, snowK, light, car) => {
    const cam = ctx.car.camera.position, snow = snowK > rainK, k = Math.max(rainK, snowK), on = k > .02; u.time.value = (u.time.value + dt) % 3600;
    if ((talk -= dt) <= 0) { talk = .25; patter(rainK); }
    mesh.visible = on; if (first || !on) { last.copy(cam); first = false; } if (!on) { rings.visible = false; return; }
    mv.subVectors(cam, last).divideScalar(Math.max(dt, .001)); if (mv.lengthSq() > 8000) mv.set(0, 0, 0); last.copy(cam); u.snow.value = snow ? 1 : 0;
    const fx = snow ? .9 : 1.6, fy = snow ? -2.1 : -17; u.vel.value.lerp(mv.set(fx - mv.x, fy - mv.y, .5 - mv.z), Math.min(1, dt * 12));
    const o = u.off.value, t = u.time.value; o.x = ((fx * t - cam.x) % BOX[0] + BOX[0]) % BOX[0]; o.y = ((fy * t - cam.y) % BOX[1] + BOX[1]) % BOX[1]; o.z = ((.5 * t - cam.z) % BOX[2] + BOX[2]) % BOX[2];
    g.instanceCount = Math.round((snow ? 1300 : N) * Math.min(1, k)) * (ctx.look.quality.level > 3 ? .5 : 1) | 0; u.tint.value.setRGB(light[0], light[1], light[2]); u.fade.value = Math.min(1, k * 1.5);
    rings.visible = !snow; if (!snow) { acc += dt * 120 * k; while (acc > 1) { acc--; const a = Math.random() * 6.283, r = 3 + Math.random() * 15, x = cam.x + Math.sin(car.heading) * 11 + Math.cos(a) * r, z = cam.z + Math.cos(car.heading) * 11 + Math.sin(a) * r; if (ctx.world.surfaceAt(x, z) === 'grass') continue; next = (next + 1) % RINGS; at.setXYZW(next, x, ctx.world.heightAt(x, z), z, t); } at.needsUpdate = true; }
  };
  return { update, thunder, mesh, rings };
};
