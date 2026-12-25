// The look of the game: renderer, sky, sun and shadows, haze, painted textures, materials, HUD, automatic quality.
// An original sunny cartoon style. Nothing here is copied from a show or another game.
//
// Shadow cost. Every shadow caster is drawn a second time, so three things keep that pass small:
//  1. The shadow box is tight around the road ahead (60 m at best quality).
//  2. look.shadowNear(object, meters = 40) makes an object and its meshes cast only while the car is within that distance.
//     Use it for anything that moves or is added later (traffic, arches, pickups). It returns a function that stops the watch.
//     Or set mesh.userData.shadowNear = meters before the first frame and look finds it by itself (it rescans every 2 seconds).
//  3. mesh.userData.noShadow = true, or a mesh named in SMALL below, never casts. Thin trim adds half the shadow triangles
//     and its shadows are a pixel or two wide, so it is switched off here.
import { makePainters } from './look-tex.js';
import { makeHud } from './look-hud.js';
import { patchMaterials } from './sky-shade.js';
import { skyShader } from './sky-dome.js';

const SKY = { top: '#1f6fe0', mid: '#55a8f2', horizon: '#cfeafb', haze: '#c4e3f6' };
// Quality steps, best first. Slow frames move down a step; a long smooth spell tries one step back up.
const STEPS = [
  { ratio: 2, shadow: 2048, view: 620, reach: 60 },
  { ratio: 1.5, shadow: 2048, view: 520, reach: 56 },
  { ratio: 1, shadow: 1024, view: 400, reach: 48 },
  { ratio: .75, shadow: 1024, view: 310, reach: 42 },
  { ratio: .6, shadow: 512, view: 260, reach: 36 },
  { ratio: .5, shadow: 0, view: 210, reach: 30 }, // no shadows from here down
  { ratio: .4, shadow: 0, view: 165, reach: 30 },
];
// Material recipe for each name. Anything not listed is a plain matte surface with its painted picture.
const KIND = {
  glass: { std: 1, color: '#a9d8f0', roughness: .06, metalness: .1, transparent: true, opacity: .5, env: 1.3 },
  chrome: { std: 1, color: '#f4f7fa', roughness: .07, metalness: 1, env: 1.25 },
  metal: { std: 1, roughness: .42, metalness: .75, env: 1 },
  paint: { phys: 1, color: '#d2161e', roughness: .38, metalness: .25, clearcoat: .45, clearcoatRoughness: .08, env: .8 } /* any shinier and the roof, seen low from behind, washes out to pink */,
  plastic: { std: 1, color: '#ececec', roughness: .55, metalness: 0, env: .5 },
  rubber: { color: '#1e1e24' },
  windowLit: { glow: .85 },
  sign: { glow: .22 },
  fence: { alphaTest: .45, side: 2 },
};
const SMALL = /^town-trim$/; // meshes by name whose shadows are too thin to see
const GROUND = { grass: [.26, .2], asphalt: [.12, .06, 1], dirt: [.16, .12], sidewalk: [.08, .04], concrete: [.08, .04] }; // [slow drift, meter-scale mottling, repair patches] // how strongly tone drifts across the world

export const makeLook = ctx => {
  const { THREE, scene } = ctx, U = patchMaterials(THREE), host = ctx.el || document.body, random = ctx.random || (s => () => (s = (s * 16807 + 11) % 2147483647) / 2147483647);
  const motion = matchMedia('(prefers-reduced-motion: reduce)'), reduced = () => motion.matches, coarse = matchMedia('(pointer: coarse)').matches;

  // ---- renderer ----
  const software = !!ctx.software, FLOOR = STEPS.length - 1;
  const renderer = new THREE.WebGLRenderer({ antialias: !software, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.1; // leaves saturated colors alone, only tames the very brightest
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;touch-action:none';
  host.prepend(renderer.domElement);
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  // ---- quality ----
  const quality = { level: -1, pixelRatio: 1, shadowSize: 2048, viewDistance: 620, shadowReach: 75, haze: .3, thin: 0, fps: 60, locked: false, capped: false, software, choice: 'auto',
    get reducedMotion() { return reduced(); },
    set(level) { level = Math.max(0, Math.min(STEPS.length - 1, level | 0)); if (level === quality.level) return; const s = STEPS[level]; quality.level = level;
      quality.pixelRatio = Math.min(devicePixelRatio || 1, s.ratio); quality.viewDistance = s.view; quality.shadowReach = s.reach;
      // Shadows go off by leaving the map alone and putting every point outside it. Taking them from the light itself would give
      // every material another shader, and making those stops the game for half a second, twice (three seconds the first time).
      if (software) sun.castShadow = s.shadow > 0; else if (!(sun.shadow.autoUpdate = s.shadow > 0)) sun.shadow.matrix.set(0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, 1);
      if (s.shadow && (quality.shadowSize !== s.shadow || !sun.shadow.map)) { quality.shadowSize = s.shadow; sun.shadow.mapSize.set(s.shadow, s.shadow); sun.shadow.map?.dispose(); sun.shadow.map = null; }
      const c = sun.shadow.camera; c.left = c.bottom = -s.reach; c.right = c.top = s.reach; c.updateProjectionMatrix();
      quality.thin = Math.max(0, Math.min(1, (520 - s.view) / 320)); quality.haze = .3 + .3 * quality.thin; // a short view starts its haze later and lets bad weather take less of it
      scene.fog.near = s.view * quality.haze; scene.fog.far = s.view * .97; size.w = 0; },
    choose(v) { quality.choice = v === 'low' || v === 'high' ? v : 'auto'; slow = good = drops = acc = frames = 0; warm = 1; quality.capped = quality.locked = tried = done = false; quality.set(v === 'low' ? FLOOR - 1 : v === 'high' ? 0 : START); } };

  // ---- light ----
  const sunDir = new THREE.Vector3(.5, .78, .38).normalize();
  const sun = new THREE.DirectionalLight('#fff0cf', 2.25); sun.castShadow = true; sun.shadow.bias = -.0005; sun.shadow.normalBias = .045; sun.shadow.camera.near = 1; sun.shadow.camera.far = 420;
  const fill = new THREE.HemisphereLight('#dbeaff', '#d6cfa4', 2.45); // blue from the sky, warm green bounce from the ground
  scene.add(sun, sun.target, fill);
  scene.fog = new THREE.Fog(SKY.haze, 180, 600);
  scene.background = new THREE.Color(SKY.horizon);

  // ---- sky: gradient dome with a layer of painted clouds drifting overhead ----
  const cloudCanvas = () => {
    const S = 1024, cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d'), r = random(41);
    // Clouds are seen from below and from every side. Each is a small cluster of soft white puffs with a shaded belly
    // in the middle, so the lit, puffy rim reads as volume from any direction. No outline, so no halo.
    const soft = (px, py, pr, col, clear, core) => { const q = g.createRadialGradient(px, py, pr * core, px, py, pr); q.addColorStop(0, col); q.addColorStop(1, clear); g.fillStyle = q; g.beginPath(); g.arc(px, py, pr, 0, 7); g.fill(); };
    for (let i = 0; i < 9; i++) { const x = (i % 3 + .2 + r() * .6) * S / 3, y = ((i / 3 | 0) + .2 + r() * .6) * S / 3, big = 34 + r() * 34, n = 8 + (r() * 6 | 0), turn = r() * 3.14, puffs = Array.from({ length: n }, () => { const a = r() * 6.283, d = Math.sqrt(r()), px = Math.cos(a) * d * big * 1.7, py = Math.sin(a) * d * big * .7; return [px * Math.cos(turn) - py * Math.sin(turn), px * Math.sin(turn) + py * Math.cos(turn), big * (.8 - .42 * d + r() * .2)]; });
      for (let dx = -1; dx < 2; dx++) for (let dy = -1; dy < 2; dy++) { g.save(); g.translate(x + dx * S, y + dy * S);
        for (const [px, py, pr] of puffs) soft(px, py, pr, 'rgba(255,255,255,1)', 'rgba(255,255,255,0)', .62);
        g.globalCompositeOperation = 'source-atop'; // shade only where there is already cloud
        for (const [px, py, pr] of puffs) soft(px + pr * .2, py + pr * .24, pr * .8, 'rgba(176,196,234,.3)', 'rgba(176,196,234,0)', .2);
        soft(0, 0, big * 1.5, 'rgba(160,182,228,.2)', 'rgba(160,182,228,0)', .05);
        for (const [px, py, pr] of puffs) soft(px - pr * .22, py - pr * .24, pr * .5, 'rgba(255,255,255,.85)', 'rgba(255,255,255,0)', .1); // bright puff tops
        g.restore(); } }
    return cv;
  };
  const cloudTex = new THREE.CanvasTexture(cloudCanvas()); cloudTex.wrapS = cloudTex.wrapT = THREE.RepeatWrapping; cloudTex.anisotropy = maxAniso; cloudTex.premultiplyAlpha = true;
  const skyMat = skyShader(THREE, SKY, sunDir.clone(), cloudTex);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), skyMat); sky.frustumCulled = false; sky.renderOrder = -1e4; sky.name = 'sky'; sky.matrixAutoUpdate = false; scene.add(sky);

  // ---- a small painted surrounding for shiny paint, chrome, and glass to mirror ----
  const envCanvas = () => {
    const w = 512, h = 256, cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'), r = random(5);
    let q = g.createLinearGradient(0, 0, 0, h / 2); q.addColorStop(0, SKY.top); q.addColorStop(.6, SKY.mid); q.addColorStop(1, '#eaf6ff'); g.fillStyle = q; g.fillRect(0, 0, w, h / 2);
    q = g.createLinearGradient(0, h / 2, 0, h); q.addColorStop(0, '#6f9a4c'); q.addColorStop(.25, '#7d7f78'); q.addColorStop(1, '#4e4e58'); g.fillStyle = q; g.fillRect(0, h / 2, w, h / 2);
    g.fillStyle = 'rgba(255,255,255,.95)'; for (let i = 0; i < 14; i++) { const x = r() * w, y = 34 + r() * 66, s = 14 + r() * 22; for (const dx of [0, w, -w]) { g.beginPath(); g.ellipse(x + dx, y, s * 1.9, s * .5, 0, 0, 7); g.ellipse(x + dx + s * .4, y - s * .3, s, s * .5, 0, 0, 7); g.fill(); } }
    for (let x = 0; x < w;) { const bw = 8 + r() * 22, bh = 5 + r() * 16, tree = r() < .45; g.fillStyle = tree ? ['#2f8a3a', '#3fa544', '#27753a'][r() * 3 | 0] : ['#f3e3b0', '#e9a48c', '#cfe0ee', '#ffffff', '#c7574a'][r() * 5 | 0];
      if (tree) { g.beginPath(); g.ellipse(x + bw / 2, h / 2 - bh * .6, bw * .6, bh * .8, 0, 0, 7); g.fill(); } else { g.fillRect(x, h / 2 - bh, bw, bh + 1); g.fillStyle = '#6b4a3a'; g.beginPath(); g.moveTo(x - 2, h / 2 - bh); g.lineTo(x + bw / 2, h / 2 - bh - 6); g.lineTo(x + bw + 2, h / 2 - bh); g.fill(); } x += bw + r() * 8; }
    const u = (Math.atan2(sunDir.z, sunDir.x) / (2 * Math.PI) + .5) * w, v = Math.acos(sunDir.y) / Math.PI * h; // where three.js looks up the sun in a flat sky map
    for (const dx of [0, w, -w]) { q = g.createRadialGradient(u + dx, v, 2, u + dx, v, 46); q.addColorStop(0, '#ffffff'); q.addColorStop(.25, 'rgba(255,250,225,.95)'); q.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = q; g.fillRect(u + dx - 46, v - 46, 92, 92); }
    return cv;
  };
  const envFlat = new THREE.CanvasTexture(envCanvas()); envFlat.mapping = THREE.EquirectangularReflectionMapping; envFlat.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer), env = pmrem.fromEquirectangular(envFlat).texture; pmrem.dispose(); envFlat.dispose();
  scene.environment = env; scene.environmentIntensity = .55; // so shiny materials made by other files also get a sky to mirror

  // ---- textures ----
  const painters = makePainters(THREE, random), { P } = painters, texCache = new Map(), matCache = new Map(), signs = [];
  const finish = (cv, p) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAniso; t.wrapS = THREE.RepeatWrapping; t.wrapT = p.single || p.alpha ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping; if (p.single) t.wrapS = THREE.ClampToEdgeWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; };
  const flat = color => { const cv = document.createElement('canvas'); cv.width = cv.height = 4; const g = cv.getContext('2d'); g.fillStyle = painters.hex(color); g.fillRect(0, 0, 4, 4); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const keyOf = (name, o, base) => [name, base, o.text ?? '', o.bg ?? '', o.variant ?? '', o.curtain ?? '', o.trim ?? '', o.stripe ?? '', o.ratio ?? ''].join('|');
  const baseTex = (name, o, base) => { // one painted picture per look; repeats share it
    const key = keyOf(name, o, base); let t = texCache.get(key); if (t) return t;
    const p = P[name]; let cv = null; try { cv = p && painters.paint(name, base, o); } catch (e) { console.warn('look: could not paint', name, e); }
    t = cv ? finish(cv, p) : flat(o.color ?? base ?? '#999999'); if (cv && name === 'sign') signs.push([t, name, base, o]);
    texCache.set(key, t); return t;
  };
  const withRepeat = (t, o) => { const rp = o.repeat; if (!rp || (rp[0] === 1 && rp[1] === 1)) return t; const key = t.uuid + '|' + rp[0] + ',' + rp[1]; let c = texCache.get(key); if (!c) { c = t.clone(); c.repeat.set(rp[0], rp[1]); c.wrapS = THREE.RepeatWrapping; if (rp[1] !== 1) c.wrapT = THREE.RepeatWrapping; c.needsUpdate = true; texCache.set(key, c); } return c; };
  const NEUTRAL = '#ffffff';
  const tex = (name, opts) => { try { const o = opts || {}, p = P[name]; if (!p) return baseTex(name, o, o.color ?? '#999999'); return withRepeat(baseTex(name, o, name === 'sign' ? (o.color ?? p.def) : o.color ?? p.def), o); } catch (e) { console.warn('look.tex', name, e); return flat('#999999'); } };

  // Ground materials drift in tone across the world and mix in a larger copy of themselves, so no tile pattern shows.
  const drift = (m, [amt, fine, patches]) => { m.onBeforeCompile = s => {
    s.fragmentShader = `#define vWxz vSk.xz
      float h21(vec2 p){ p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
      ` + s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
      { float n = vn(vWxz * .035) * .6 + vn(vWxz * .11 + 7.) * .3 + vn(vWxz * .37 + 3.) * .1;
        #ifdef USE_MAP
        vec3 wide = texture2D(map, vWxz * .0431 + .31).rgb; float lw = dot(wide, vec3(.3, .55, .15)), lm = dot(texture2D(map, vWxz * .0431 + .31, 9.).rgb, vec3(.3, .55, .15));
        diffuseColor.rgb *= mix(1., min(lw / max(lm, .02), 1.6), .3);
        #endif
        diffuseColor.rgb *= 1. + (n - .5) * ${(amt * 2).toFixed(3)}; diffuseColor.rgb += vec3(.05, .02, -.04) * (n - .5) * ${(amt * 2).toFixed(3)};
        diffuseColor.rgb *= 1. + (vn(vWxz * .55 + 19.) * .65 + vn(vWxz * 1.7) * .35 - .5) * ${(fine * 2).toFixed(3)};
        ${patches ? `vec2 pc = vWxz / vec2(3.1, 2.3), ci = floor(pc), cf = fract(pc); float ph = h21(ci + 5.), pw = .18 + .3 * h21(ci + 9.), pd = .2 + .28 * h21(ci + 2.);
        vec2 pe = smoothstep(vec2(pw, pd), vec2(pw, pd) - .012, abs(cf - .5)); float pin = pe.x * pe.y * step(.8, ph);
        vec2 pe2 = smoothstep(vec2(pw, pd) - .03, vec2(pw, pd) - .045, abs(cf - .5)); float rim = pin * (1. - pe2.x * pe2.y);
        diffuseColor.rgb *= 1. - pin * (ph > .93 ? -.1 : .17) - rim * .2;` : ''} }`); U.patch.call(m, s); }; // the snow, wet, and night part comes last, and brings vSk, the place in the world
    m.customProgramCacheKey = () => 'drift' + amt + '|' + fine + '|' + patches;
    const plain = m.clone; m.clone = function () { const c = plain.call(this); drift(c, [amt, fine, patches]); return c; }; }; // copies keep the effect

  const mat = (name, opts) => { try {
    const o = opts || {}, p = P[name], k = KIND[name] || {}, key = name + '|' + JSON.stringify(o); let m = matCache.get(key); if (m) return m;
    const wanted = o.color ?? k.color ?? p?.def ?? '#b0b0b0', tinted = !p || p.tint, map = p ? withRepeat(baseTex(name, o, name === 'sign' ? (o.color ?? p.def) : tinted ? NEUTRAL : wanted), o) : null;
    const base = { color: new THREE.Color(tinted ? wanted : '#ffffff'), map };
    if (k.phys) m = new THREE.MeshPhysicalMaterial({ ...base, roughness: k.roughness, metalness: k.metalness, clearcoat: k.clearcoat, clearcoatRoughness: k.clearcoatRoughness, envMap: env, envMapIntensity: k.env });
    else if (k.std) m = new THREE.MeshStandardMaterial({ ...base, roughness: k.roughness, metalness: k.metalness, envMap: env, envMapIntensity: k.env, transparent: !!k.transparent, opacity: k.opacity ?? 1 });
    else m = new THREE.MeshLambertMaterial(base);
    if (k.glow) { m.emissive = new THREE.Color('#ffffff'); m.emissiveMap = map; m.emissiveIntensity = k.glow; }
    if (name === 'window') { m.emissive = new THREE.Color('#ffffff'); m.emissiveMap = baseTex('windowLit', o, wanted); map.wrapS = m.emissiveMap.wrapS = THREE.RepeatWrapping; } // shown only at night (sky-shade.js)
    if (k.alphaTest) { m.alphaTest = k.alphaTest; m.side = THREE.DoubleSide; m.shadowSide = THREE.DoubleSide; }
    if (o.side === 'double' || o.side === THREE.DoubleSide) m.side = THREE.DoubleSide;
    if (GROUND[name]) drift(m, GROUND[name]);
    m.name = name; matCache.set(key, m); return m;
  } catch (e) { console.warn('look.mat', name, e); return new THREE.MeshLambertMaterial({ color: '#b0b0b0' }); } };

  // Signs are lettered again once the display face arrives.
  document.fonts?.load('40px "Lilita One"').then(() => { for (const [t, name, base, o] of signs) { try { const cv = painters.paint(name, base, o); if (cv) { t.image = cv; t.needsUpdate = true; } } catch { /* keep the fallback lettering */ } } }).catch(() => {});

  // ---- HUD ----
  const hud = makeHud(ctx, { reduced });

  // ---- frame loop pieces ----
  const size = { w: 0, h: 0, ratio: 0 }, car = { x: 0, y: 0, z: 0, heading: 0, speed: 0 }, tmp = new THREE.Vector3(), right = new THREE.Vector3(), up = new THREE.Vector3();
  const UP = new THREE.Vector3(0, 1, 0), aim = d => { sunDir.copy(d).normalize(); right.crossVectors(UP, sunDir).normalize(); up.crossVectors(sunDir, right).normalize(); }; aim(sunDir);
  let clock = 0, autoShadows = 0, scanT = 0, nearT = 0;
  // Things that cast a shadow only when the car is close. Each entry: [object, meters, meshes that cast].
  const nearList = [], seen = new WeakSet(), wp = new THREE.Vector3();
  const watch = (obj, meters) => { const meshes = []; obj.traverse(o => { if (o.isMesh && (o.castShadow || o.userData.shadowNear)) meshes.push(o); }); const e = [obj, meters, meshes, true]; nearList.push(e); seen.add(obj); return e; };
  const shadowNear = (obj, meters = 40) => { if (!obj?.isObject3D) return () => {}; const e = watch(obj, meters); return () => { const i = nearList.indexOf(e); if (i >= 0) nearList.splice(i, 1); for (const m of e[2]) m.castShadow = true; }; };
  const scan = () => scene.traverse(o => { if (!o.isMesh || o === sky) return; if (o.userData.noShadow || SMALL.test(o.name)) o.castShadow = false; else if (o.userData.shadowNear > 0 && !seen.has(o)) watch(o, o.userData.shadowNear); });
  const nearPass = () => { for (let i = 0; i < nearList.length; i++) { const e = nearList[i], o = e[0]; o.getWorldPosition(wp); const far = e[1] + (e[3] ? 3 : -3), on = (wp.x - car.x) ** 2 + (wp.z - car.z) ** 2 < far * far; if (on !== e[3]) { e[3] = on; for (let k = 0; k < e[2].length; k++) e[2][k].castShadow = on; } } };
  const update = (dt, state) => {
    if (state) Object.assign(car, { x: state.x || 0, y: state.y || 0, z: state.z || 0, heading: state.heading || 0, speed: state.speed || 0 });
    clock += dt; skyMat.uniforms.drift.value.set(clock * (reduced() ? .0006 : .0022), clock * .0008);
    // The shadow box sits a little ahead of the car and moves in whole shadow pixels, so edges never crawl.
    const ahead = quality.shadowReach * .45, cx = car.x + Math.sin(car.heading) * ahead, cz = car.z + Math.cos(car.heading) * ahead, px = quality.shadowReach * 2 / quality.shadowSize;
    tmp.set(cx, car.y, cz); const a = Math.round(tmp.dot(right) / px) * px, b = Math.round(tmp.dot(up) / px) * px, c = tmp.dot(sunDir);
    tmp.copy(right).multiplyScalar(a).addScaledVector(up, b).addScaledVector(sunDir, c);
    sun.target.position.copy(tmp); sun.position.copy(tmp).addScaledVector(sunDir, 200); sun.target.updateMatrixWorld();
    if ((scanT -= dt) <= 0) { scanT = 2; scan(); }
    if ((nearT -= dt) <= 0) { nearT = .2; nearPass(); }
    hud.update(dt, car);
  };

  // Frame times decide the quality step. Hidden tabs and loading hitches are ignored.
  // Very slow frames count too: they are the ones that matter most. A bad spell skips steps instead of taking them one at a time.
  // If two steps down make no difference on a mildly slow screen (a 30 Hz screen, battery saver), the picture goes back to where it started.
  let lastT = 0, acc = 0, frames = 0, slow = 0, good = 0, warm = 2.5, tried = false, sinceUp = 99, baseAvg = 0, baseLevel = 0, drops = 0, done = false;
  const limit = coarse ? 40 : 21.5;
  const measure = now => {
    const ms = Math.min(1000, now - lastT), gap = now - lastT; lastT = now; if (!(ms > 0) || gap > 2500 || document.hidden) return;
    if (warm > 0) { warm -= ms / 1000; return; }
    acc += ms; frames++; if (acc < 1500 || frames < 4) return;
    const avg = acc / frames; acc = frames = 0; quality.fps = Math.round(1000 / avg); sinceUp += 1.5; if (done || quality.choice !== 'auto') return;
    if (avg > limit) { good = 0; const bad = avg > 45; if (++slow < (bad ? 1 : 2)) return; slow = 0;
      if (drops >= 2 && avg > baseAvg * .9 && avg < 42) { done = quality.locked = quality.capped = true; quality.set(baseLevel); return; }
      if (quality.level >= FLOOR) return;
      if (!drops) { baseAvg = avg; baseLevel = quality.level; } drops++; if (sinceUp < 12) quality.locked = true; quality.set(quality.level + (avg > 90 ? 3 : bad ? 2 : 1)); warm = .7; }
    else { slow = drops = 0; if (avg < limit * .82 && quality.level > 0 && !quality.locked && !tried && (good += 1.5) > 20) { tried = true; good = 0; sinceUp = 0; quality.set(quality.level - 1); warm = 1; } }
  };

  // On a phone the question covers the top of the picture, where the signs on the arches are. The picture slides down to show them, and back again after.
  let slide = 0, slideT = 0, slideTo = 0, slid = null, slideAt = 0, ban = null;
  const slideDown = (camera, w, h) => {
    const now = performance.now(), dt = Math.max(0, Math.min(.1, (now - slideAt) / 1000)); slideAt = now;
    if ((slideT -= dt) <= 0) { slideT = .25; ban ||= hud.el.querySelector('.tq-banner'); const tall = innerHeight > innerWidth, small = hud.el.classList.contains('touch') && (tall ? innerWidth <= 700 : innerHeight <= 520);
      slideTo = small && ban && !ban.hidden && !ban.classList.contains('done') ? Math.max(0, Math.min(.24, (ban.getBoundingClientRect().bottom + 6) / h - (tall ? .3 : .21))) : 0; }
    slide = reduced() || Math.abs(slideTo - slide) < .001 ? slideTo : slide + (slideTo - slide) * (1 - Math.exp(-dt * 5));
    if (slide) { camera.setViewOffset(w, h, 0, -slide * h, w, h); slid = camera; } else if (slid) { slid.clearViewOffset(); slid = null; }
  };

  const render = camera => {
    const w = host.clientWidth || innerWidth, h = host.clientHeight || innerHeight;
    if (w !== size.w || h !== size.h || quality.pixelRatio !== size.ratio) { size.w = w; size.h = h; size.ratio = quality.pixelRatio; renderer.setPixelRatio(quality.pixelRatio); renderer.setSize(w, h, false); }
    if (camera.isPerspectiveCamera) slideDown(camera, w, h);
    if (camera.isPerspectiveCamera) { const asp = w / h; if (Math.abs(camera.aspect - asp) > 1e-4 || camera.far !== quality.viewDistance) { camera.aspect = asp; camera.far = quality.viewDistance; camera.updateProjectionMatrix(); } }
    if (autoShadows < 3 && clock > .2 * (autoShadows + 1)) { autoShadows++; let any = false; scene.traverse(o => { if (o.isMesh && o !== sky && (o.castShadow || o.receiveShadow)) any = true; }); // if nobody asked for shadows, give them to everything
      if (!any) { scene.traverse(o => { if (o.isMesh && o !== sky) { o.receiveShadow = true; o.castShadow = !o.material?.transparent; } }); } }
    renderer.render(scene, camera); measure(performance.now());
  };

  const START = software ? FLOOR : coarse ? (Math.min(innerWidth, innerHeight) < 600 ? 2 : 1) : (devicePixelRatio || 1) > 1.5 ? 1 : 0;
  quality.set(START);
  update(0, null);
  return { renderer, sun, fill, sky, air: { U, dome: skyMat.uniforms, sunDir, aim }, env, tex, mat, update, render, hud, quality, shadowNear, get reducedMotion() { return reduced(); }, names: Object.keys(P).concat(Object.keys(KIND).filter(n => !P[n])) };
};
