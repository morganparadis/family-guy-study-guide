// The working parts behind feel.js: exhaust flames, speed streaks, and the sound of the boost.

// Two flames behind the car: one mesh, one draw call, and not drawn at all when the boost is off.
export const makeFlames = ({ THREE }, group) => {
  const pos = [], col = [], c = new THREE.Color();
  const cone = (x, r, len, colors) => { const g = new THREE.ConeGeometry(r, len, 9, 3, true).rotateX(-Math.PI / 2).translate(x, 0, -len / 2).toNonIndexed(), p = g.attributes.position; // the tip points back
    for (let i = 0; i < p.count; i++) { const t = -p.getZ(i) / len * (colors.length - 1), k = Math.min(colors.length - 2, Math.floor(t + 1e-4)); c.set(colors[k]).lerp(new THREE.Color(colors[k + 1]), t - k); const bulge = 1 + .55 * Math.sin(Math.min(1, t / (colors.length - 1) * 1.6) * Math.PI); pos.push(x + (p.getX(i) - x) * bulge, p.getY(i) * bulge, p.getZ(i)); col.push(c.r, c.g, c.b); } g.dispose(); };
  for (const x of [-.5, .5]) { cone(x, .12, 1.25, ['#2a5cff', '#ff8a1c', '#e0360c', '#000000']); cone(x, .07, .75, ['#ffffff', '#fff2a8', '#ffb02a', '#000000']); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false })); mesh.frustumCulled = false; mesh.renderOrder = 4; mesh.userData.noShadow = true; mesh.scale.setScalar(.001); group.add(mesh);
  let warm = 4, t = 0; // drawn too small to see for its first frames, so its shader is ready before the first boost
  return { mesh, update(push, dt, calm) { if (warm > 0) { warm--; return; } const on = push > .04; if (mesh.visible !== on) mesh.visible = on; if (!on) return; t += dt; const f = calm ? 1 : .8 + .28 * Math.sin(t * 71) + .22 * Math.random(), w = push * (calm ? 1 : .9 + .16 * Math.sin(t * 53));
    mesh.position.set(0, .34, -((group.userData.half || 2.42) + .06)); mesh.scale.set(1, w, push * f * 1.25); }, half(v) { group.userData.half = v; } };
};

// Thin streaks of air rushing back past the car while it boosts. One mesh that moves in its own shader; not drawn at all when the boost is off.
export const makeStreaks = ({ THREE }, group) => {
  const N = 46, pos = [], seed = [], idx = []; let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < N; i++) { const a = r() * 6.283, out = 2.6 + r() * 4.2, x = Math.cos(a) * out, y = .35 + Math.abs(Math.sin(a)) * out * .75, tx = -Math.sin(a) * .04, ty = Math.cos(a) * .04, len = 1.6 + r() * 2.6, at = r(), fast = .8 + r() * .7;
    for (const [side, end] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { pos.push(x + tx * side, y + ty * side, end * len); seed.push(at, fast, end); } idx.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('seed', new THREE.Float32BufferAttribute(seed, 3)); geo.setIndex(idx);
  const u = { t: { value: 0 }, k: { value: 0 } }, mesh = new THREE.Mesh(geo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: u,
    vertexShader: 'attribute vec3 seed; uniform float t; varying float a; void main(){ float f = fract(seed.x + t * seed.y); vec3 p = position; p.z += mix(20., -9., f); a = (1. - seed.z) * .25 + .75 * smoothstep(0., .25, f) * smoothstep(1., .8, f) * seed.z; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }',
    fragmentShader: 'uniform float k; varying float a; void main(){ gl_FragColor = vec4(1., 1., 1., a * k); }' }));
  mesh.frustumCulled = false; mesh.renderOrder = 4; mesh.userData.noShadow = true; group.add(mesh); let warm = 4; // drawn clear for its first frames, so its shader is ready
  return { mesh, update(push, dt, calm) { if (warm > 0) { warm--; return; } const on = push > .08 && !calm; if (mesh.visible !== on) mesh.visible = on; if (!on) return; u.t.value = (u.t.value + dt * 1.7) % 1000; u.k.value = push * .9; } };
};

// A rising rush of air over a low growl, made here and played through the car's own sound switch. Nothing runs while the boost is off.
export const makeSwell = car => {
  let noise = null, live = null, lastWhoosh = -9;
  const audio = () => { const a = car.audio; return a?.on && a.context && a.master ? a : null; };
  const buffer = ac => { if (noise) return noise; noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return noise; };
  const start = () => { try { const a = audio(); if (!a || live) return; const ac = a.context, t = ac.currentTime, out = ac.createGain(), src = ac.createBufferSource(), band = ac.createBiquadFilter(), air = ac.createGain(), growl = ac.createOscillator(), low = ac.createBiquadFilter(), g = ac.createGain();
      out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(1, t + .12); out.connect(a.master); src.buffer = buffer(ac); src.loop = true; band.type = 'bandpass'; band.Q.value = .8; band.frequency.setValueAtTime(260, t); band.frequency.exponentialRampToValueAtTime(1900, t + 1.1); air.gain.value = .22; src.connect(band).connect(air).connect(out);
      growl.type = 'sawtooth'; growl.frequency.setValueAtTime(58, t); growl.frequency.exponentialRampToValueAtTime(128, t + 1.3); low.type = 'lowpass'; low.frequency.value = 420; g.gain.value = .13; growl.connect(low).connect(g).connect(out);
      const thump = ac.createOscillator(), tg = ac.createGain(); thump.frequency.setValueAtTime(150, t); thump.frequency.exponentialRampToValueAtTime(42, t + .22); tg.gain.setValueAtTime(.34, t); tg.gain.exponentialRampToValueAtTime(.001, t + .3); thump.connect(tg).connect(a.master); thump.start(t); thump.stop(t + .32);
      src.start(t); growl.start(t); live = { ac, out, src, growl, band }; } catch { live = null; } };
  const stop = () => { const l = live; live = null; if (!l) return; try { const t = l.ac.currentTime; l.out.gain.cancelScheduledValues(t); l.out.gain.setTargetAtTime(0, t, .09); l.band.frequency.cancelScheduledValues(t); l.band.frequency.setTargetAtTime(240, t, .14); l.src.stop(t + .6); l.growl.stop(t + .6); setTimeout(() => l.out.disconnect(), 800); } catch { /* sound was closed */ } };
  // the air of a car going by
  const whoosh = () => { try { const a = audio(); if (!a) return; const ac = a.context, t = ac.currentTime; if (t - lastWhoosh < .3) return; lastWhoosh = t; const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buffer(ac); f.type = 'bandpass'; f.Q.value = 1.1; f.frequency.setValueAtTime(1500, t); f.frequency.exponentialRampToValueAtTime(320, t + .32); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.26, t + .06); g.gain.exponentialRampToValueAtTime(.001, t + .36); s.connect(f).connect(g).connect(a.master); s.start(t); s.stop(t + .4); } catch { /* no sound */ } };
  return { start, stop, whoosh, update() { if (live && !car.audio?.on) stop(); } };
};
