// The water: one material for the bay, the river, the brook, and the lake, and everything that happens on its surface.
// Where the land is comes from one small picture of depths, made once at the start (it also draws the water on the round map).
// The open sea is a flat sheet; round the player a patch of finer mesh rides real waves, and height(x, z) gives the same waves to anything that floats.
import { WATER } from './world-net.js';

export { WATER };
// islands that are not on the map: [x, z, half length, half width, turn, top above the water]
export const ISLES = { light: [2010, -30, 30, 24, .4, 2.5], wreck: [2270, 130, 62, 34, -.35, 1.7], south: [1720, 700, 52, 26, .2, 1.5], north: [2110, -520, 24, 17, 1, 1.3] };
const BED = WATER - 1.4, SX0 = -1040, SZ0 = -1560, S = 5, NX = 816, NZ = 568, TAU = Math.PI * 2; // the picture of depths: S meters a dot
const WAVES = [[.8, .6, 42, .42], [-.3, .954, 24, .27], [.954, -.3, 13, .1]].map(([x, z, len, a]) => { const k = TAU / len; return [x * k, z * k, Math.sqrt(9.8 * k), a]; });
const HALF = 120, CELL = 3;                                             // the wavy patch: how far it reaches, and the size of its squares
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, ss = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, f = v => v.toFixed(5);
export const isleAt = (x, z) => { let y = -1e9; for (const k in ISLES) { const [ix, iz, a, b, t, h] = ISLES[k], dx = x - ix, dz = z - iz; if (Math.abs(dx) > 90 || Math.abs(dz) > 90) continue; const c = Math.cos(t), s = Math.sin(t), u = (dx * c - dz * s) / a, v = (dx * s + dz * c) / b, an = Math.atan2(v, u), d = Math.hypot(u, v) * (1 + .13 * Math.sin(an * 3 + ix) + .08 * Math.sin(an * 5 + iz)); const q = 1 - ss(.15, 1.15, d); if (q > 0) y = Math.max(y, BED + (h + 1.4) * q); } return y; };

const GLSL = `uniform sampler2D uDepth; uniform vec2 uEye; uniform float uTime, uAmp, uHalf;
float seaDepth(vec2 p){ return texture2D(uDepth, (p - vec2(${f(SX0 - S / 2)}, ${f(SZ0 - S / 2)})) * vec2(${(1 / (NX * S)).toFixed(9)}, ${(1 / (NZ * S)).toFixed(9)})).r; }
float seaEnv(vec2 p, float dep){ float open = clamp(max((p.x - 1590.) / 420., (p.y - 480.) / 220.), 0., 1.); return smoothstep(.55, 1., dep) * mix(.3, 1., open); }
vec3 seaWave(vec2 p){ vec3 o = vec3(0.); float a; ${WAVES.map(([kx, kz, w, a]) => `a = p.x * ${f(kx)} + p.y * ${f(kz)} - uTime * ${f(w)}; o += vec3(sin(a), cos(a) * ${f(kx)}, cos(a) * ${f(kz)}) * ${f(a)};`).join(' ')} return o; }
float seaLift(vec2 p){ if (uHalf < 1.) return 0.; float r = length(p - uEye); return seaWave(p).x * seaEnv(p, seaDepth(p)) * uAmp * (1. - smoothstep(76., 114., r)); }
`;

export const makeWater = (ctx, net) => {
  const { THREE, look } = ctx, bed = (x, z) => Math.max(net.land(x, z), isleAt(x, z));
  // ---- depths: .5 is the shoreline, 1 is as deep as it gets ----
  const deep = new Uint8Array(NX * NZ); for (let j = 0, n = 0; j < NZ; j++) for (let i = 0; i < NX; i++, n++) { const x = SX0 + i * S, z = SZ0 + j * S; if (net.nearWater(x, z)) deep[n] = Math.round(clamp(.5 + (WATER - bed(x, z)) / 2.8, 0, 1) * 255); }
  const depthTex = new THREE.DataTexture(deep, NX, NZ, THREE.RedFormat); depthTex.unpackAlignment = 1; depthTex.minFilter = depthTex.magFilter = THREE.LinearFilter; depthTex.needsUpdate = true;
  const depth = (x, z) => { const u = clamp((x - SX0) / S, 0, NX - 1.001), v = clamp((z - SZ0) / S, 0, NZ - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * NX + i; return ((deep[k] * (1 - a) + deep[k + 1] * a) * (1 - b) + (deep[k + NX] * (1 - a) + deep[k + NX + 1] * a) * b) / 255; };
  // the round map's water, one dot a picture dot: { canvas, x, z, w, h } in world meters
  const canvas = document.createElement('canvas'); canvas.width = NX; canvas.height = NZ; { const g = canvas.getContext('2d'), im = g.createImageData(NX, NZ); for (let i = 0; i < deep.length; i++) if (deep[i] > 127) { im.data[i * 4] = 86; im.data[i * 4 + 1] = 182; im.data[i * 4 + 2] = 232; im.data[i * 4 + 3] = 255; } g.putImageData(im, 0, 0); }
  // ---- one tile of pattern: ripple slopes in red and green, the foam web in blue, soft blotches in alpha ----
  const T = 256, tile = new Uint8Array(T * T * 4); {
    const rnd = ctx.random(612), C = 9, px = new Float32Array(C * C), pz = new Float32Array(C * C); for (let i = 0; i < C * C; i++) { px[i] = rnd(); pz[i] = rnd(); }
    const waves = Array.from({ length: 9 }, () => { const kx = Math.round((rnd() - .5) * 14), kz = Math.round((rnd() - .5) * 14) || 3; return [kx * TAU, kz * TAU, rnd() * TAU, 1 / Math.hypot(kx, kz)]; });
    for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { const u = x / T, v = y / T, cx = u * C | 0, cz = v * C | 0; let a = 9, b = 9; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const k = (cz + j + C) % C * C + (cx + i + C) % C, d = Math.hypot(cx + i + px[k] - u * C, cz + j + pz[k] - v * C); if (d < a) { b = a; a = d; } else if (d < b) b = d; }
      let sx = 0, sz = 0, h = 0; for (const [kx, kz, p, m] of waves) { const c = Math.cos(kx * u + kz * v + p) * m; sx += c * kx / TAU; sz += c * kz / TAU; h += Math.sin(kx * u + kz * v + p) * m; } const o = (y * T + x) * 4;
      tile[o] = clamp(128 + sx * 30, 0, 255); tile[o + 1] = clamp(128 + sz * 30, 0, 255); tile[o + 2] = 255 * (1 - ss(.02, .3, b - a)); tile[o + 3] = clamp(128 + h * 74, 0, 255); } }
  const tex = new THREE.DataTexture(tile, T, T, THREE.RGBAFormat); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.generateMipmaps = true; tex.anisotropy = 4; tex.needsUpdate = true;
  const U = { uDepth: { value: depthTex }, uTex: { value: tex }, uEye: { value: new THREE.Vector2() }, uTime: { value: 0 }, uAmp: { value: 1 }, uHalf: { value: 0 }, uSun: { value: new THREE.Vector3(.5, .78, .38) }, uLit: { value: 1 },
    cShallow: { value: new THREE.Color('#59d3d6') }, cDeep: { value: new THREE.Color('#1f7fc4') }, cLight: { value: new THREE.Color('#7fd0ee') }, cSky: { value: new THREE.Color('#b9e2f8') } };

  // ---- the surface ----
  const material = new THREE.MeshLambertMaterial({ color: '#ffffff', transparent: true }); material.name = 'water';
  material.onBeforeCompile = s => { Object.assign(s.uniforms, U);
    s.vertexShader = GLSL + 'varying vec3 vSea; varying float vPatch;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vPatch = step(2., uv.x); vec4 seaP = modelMatrix * vec4(position, 1.); if (vPatch > .5) { float l = seaLift(seaP.xz); transformed.y += l; seaP.y += l; } vSea = seaP.xyz;');
    s.fragmentShader = GLSL + `uniform sampler2D uTex; uniform vec3 uSun, cShallow, cDeep, cLight, cSky; uniform float uLit; varying vec3 vSea; varying float vPatch; vec3 seaN; float seaFoam, seaGlint;\n` + s.fragmentShader
      .replace('#include <map_fragment>', `
      { vec2 p = vSea.xz; if (vPatch < .5 && max(abs(p.x - uEye.x), abs(p.y - uEye.y)) < uHalf - .02) discard;
        float dep = seaDepth(p), s = clamp(dep * 2. - 1., 0., 1.), env = seaEnv(p, dep); vec3 w = seaWave(p) * env * uAmp;
        vec4 a = texture2D(uTex, p * .047 + vec2(.021, .013) * uTime), b = texture2D(uTex, p.yx * .029 - vec2(.012, .017) * uTime), big = texture2D(uTex, p * .0053 + uTime * .0016);
        vec3 V = cameraPosition - vSea; float far = length(V); V /= far; float near = 1. - smoothstep(60., 260., far);
        vec2 rip = (a.rg + b.gr - 1.) * (.34 + .5 * s) * (.25 + .75 * near); seaN = normalize(vec3(-w.y * 1.6 - rip.x, 1., -w.z * 1.6 - rip.y));
        vec3 col = mix(cShallow, cDeep, smoothstep(.05, .85, s)); col = mix(col, cDeep * .82, s * smoothstep(.45, .75, big.a) * .55);                 // big slow patches
        float hi = smoothstep(.02, .5, w.x / max(uAmp, .01) + (b.a - .5) * .35) * env; col = mix(col, cLight, hi * .42);                                 // the lit backs of the waves
        float web = smoothstep(.62, .95, a.b * .62 + b.b * .62); col = mix(col, cLight, web * (.5 - .22 * s) * (.3 + .7 * near));                       // the bright net of lines
        col = mix(col, cSky, pow(1. - max(dot(normalize(vec3(-w.y - rip.x * .4, 1., -w.z - rip.y * .4)), V), 0.), 5.) * .75);
        float crest = smoothstep(.3, .62, w.x + (big.a - .5) * .5 + (a.b - .5) * .3) * smoothstep(.35, .8, a.b + b.b * .5) * step(.55, s);           // white caps
        float lap = sin(s * 21. + uTime * 1.25 + (b.a - .5) * 5.), rim = 1. - smoothstep(.05, .13 + .1 * b.a, s + (a.a - .5) * .06);                      // foam where it meets the land
        float bands = smoothstep(.72, .93, lap) * (1. - smoothstep(.2, .5, s)) * smoothstep(.2, .5, a.b + b.a * .5);
        seaFoam = clamp(max(max(rim, bands * .75), crest * .8), 0., 1.) * step(.47, dep); 
        vec3 H = normalize(uSun + V); float g = max(dot(normalize(vec3(-w.y * 1.5 - rip.x * 1.9, 1., -w.z * 1.5 - rip.y * 1.9)), H), 0.); seaGlint = (smoothstep(.985, .996, g) * .95 + pow(g, 26.) * .16) * (1. - seaFoam);
        diffuseColor.rgb = mix(col, vec3(.93, .98, 1.), seaFoam); diffuseColor.a = max(mix(.62, .985, smoothstep(.0, .6, s)), seaFoam * .95); }`)
      .replace('#include <normal_fragment_maps>', 'normal = normalize((viewMatrix * vec4(seaN * faceDirection, 0.)).xyz);')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += vec3(1., .96, .82) * seaGlint * uLit;'); };
  material.customProgramCacheKey = () => 'sea2';
  const group = new THREE.Group(); group.name = 'sea'; const fixed = m => { m.updateMatrix(); m.matrixAutoUpdate = false; group.add(m); return m; };
  // past the edge of the map the sea goes on: two more flat sheets, out to where the haze hides everything
  { const X1 = Math.ceil((net.town.x1 + 176) / 16) * 16, Z1 = Math.ceil((net.town.z1 + 176) / 16) * 16, pos = [], nor = [], uv = []; for (const [a, b, c, d] of [[X1, -862, X1 + 1100, Z1 + 1000], [1140, Z1, X1, Z1 + 1000]]) for (const [x, z] of [[a, b], [a, d], [c, d], [a, b], [c, d], [c, b]]) { pos.push(x, WATER, z); nor.push(0, 1, 0); uv.push(0, 0); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); const m = fixed(new THREE.Mesh(g, material)); m.name = 'open sea'; m.receiveShadow = true; }
  const patch = new THREE.Mesh((() => { const g = new THREE.PlaneGeometry(HALF * 2, HALF * 2, HALF * 2 / CELL, HALF * 2 / CELL).rotateX(-Math.PI / 2), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, 5, 5); return g; })(), material); patch.name = 'waves'; patch.frustumCulled = false; patch.receiveShadow = true; patch.visible = false; patch.position.y = WATER; group.add(patch);
  // The same waves as the picture, for things that float.
  const still = (x, z) => { let h = 0; const t = U.uTime.value; for (let i = 0; i < 3; i++) { const w = WAVES[i]; h += Math.sin(x * w[0] + z * w[1] - t * w[2]) * w[3]; } return h; };
  const height = (x, z) => { if (!U.uHalf.value) return WATER; const r = Math.hypot(x - U.uEye.value.x, z - U.uEye.value.y); if (r > 114) return WATER; const e = ss(.55, 1, depth(x, z)); if (!e) return WATER; const open = clamp(Math.max((x - 1590) / 420, (z - 480) / 220), 0, 1); return WATER + still(x, z) * e * (.3 + .7 * open) * U.uAmp.value * (1 - ss(76, 114, r)); };

  // ---- foam, wake, and spray: flat white shapes with ragged edges, cut from the same pattern ----
  const LIT = { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), ...U };
  const FOAM = `uniform sampler2D uTex; uniform float uLit; varying vec2 vP; varying float vA;`, OUTC = 'gl_FragColor = vec4(vec3(.95, .985, 1.) * mix(.35, 1.05, uLit), a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n#include <fog_fragment>\n';
  const foamMat = (vert, frag, side) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: true, side, uniforms: LIT, vertexShader: GLSL + '#include <fog_pars_vertex>\n' + vert, fragmentShader: '#include <common>\n#include <fog_pars_fragment>\n' + FOAM + frag });
  const ROWS = 76, ACROSS = [-1, -.84, -.5, -.18, .18, .5, .84, 1], C = ACROSS.length, wp = new Float32Array(ROWS * C * 3), wa = new Float32Array(ROWS * C), wg = new THREE.BufferGeometry(), wi = [];
  for (let i = 0; i < ROWS - 1; i++) for (let k = 0; k < C - 1; k++) { const a = i * C + k; wi.push(a, a + C, a + 1, a + 1, a + C, a + C + 1); } wg.setIndex(wi); wg.setAttribute('position', new THREE.BufferAttribute(wp, 3).setUsage(THREE.DynamicDrawUsage)); wg.setAttribute('foam', new THREE.BufferAttribute(wa, 1).setUsage(THREE.DynamicDrawUsage));
  const wake = new THREE.Mesh(wg, foamMat('attribute float foam; varying vec2 vP; varying float vA; void main(){ vec3 q = position; q.y += seaLift(q.xz) + .07; vP = q.xz; vA = foam; vec4 mvPosition = viewMatrix * vec4(q, 1.); gl_Position = projectionMatrix * mvPosition;\n#include <fog_vertex>\n}',
    'void main(){ float t = texture2D(uTex, vP * .13).b * .55 + texture2D(uTex, vP.yx * .071 + .3).b * .45; float a = smoothstep(.42, .6, vA * 1.15 + t * .55 - .22) * min(1., vA * 2.4) * .92; if (a < .02) discard; ' + OUTC + '}', THREE.DoubleSide)); wake.frustumCulled = false; wake.renderOrder = 1; wake.visible = false; wake.matrixAutoUpdate = false; group.add(wake);
  const rows = Array.from({ length: ROWS }, () => ({ x: 0, z: 0, nx: 0, nz: 0, age: 99, k: 0, turn: 0, cut: true })); let head = 0, live = false;
  // Leave a wake behind (x, z), moving along heading. k: how strong, 0..1. turn: which side throws more water, -1..1.
  const trail = (x, z, heading, k, turn) => { const last = rows[head], gap = Math.hypot(x - last.x, z - last.z); if (k <= 0) { last.cut = true; return; } if (gap < 1.5 && last.age < 5) return; const r = rows[head = (head + 1) % ROWS]; r.cut = last.cut && last.k === 0 ? false : gap > 14 || last.age > 5; r.x = x; r.z = z; r.nx = -Math.cos(heading); r.nz = Math.sin(heading); r.age = 0; r.k = k; r.turn = turn; live = true; };
  const drawWake = dt => { if (!live) return; let any = false; for (let i = 0; i < ROWS; i++) { const r = rows[(head - i + ROWS) % ROWS], next = rows[(head - i + 1 + ROWS) % ROWS]; r.age += dt; const life = 1 - r.age / 5.4, on = life > 0 && r.k > 0; if (on) any = true; const w = .85 + r.age * (1.1 + 2 * r.k), brk = i > 0 && next.cut ? 0 : 1;
      for (let k = 0; k < C; k++) { const q = i * C + k, u = ACROSS[k], e = Math.abs(u); wp[q * 3] = r.x + r.nx * u * w; wp[q * 3 + 1] = WATER; wp[q * 3 + 2] = r.z + r.nz * u * w; wa[q] = !on ? 0 : brk * r.k * (e > .95 ? 0 : e > .7 ? life * (1.05 + .35 * u * r.turn) : e > .3 ? Math.max(0, life * .52 - r.age * .1) : Math.max(0, .82 - r.age * .3)); } }
    live = any; wake.visible = any; wg.attributes.position.needsUpdate = wg.attributes.foam.needsUpdate = true; };
  // rings of foam: still ones round piles and rocks, and a few that spread from a splash
  const RN = 260, LOOSE = 8, ringMesh = new THREE.InstancedMesh(new THREE.RingGeometry(.55, 1.5, 18, 2).rotateX(-Math.PI / 2), foamMat('attribute float life; varying vec2 vP; varying float vA; varying float vR; void main(){ vec4 q = instanceMatrix * vec4(position, 1.); q.y += seaLift(q.xz) + .06; vP = q.xz; vR = length(position.xz); vA = life; vec4 mvPosition = viewMatrix * q; gl_Position = projectionMatrix * mvPosition;\n#include <fog_vertex>\n}',
    'uniform float uTime; varying float vR; void main(){ float t = texture2D(uTex, vP * .19 + uTime * .02).b, r = vR; float k = vA < 0. ? smoothstep(1.02 + .3 * sin(uTime * 1.3 + vP.x), .72, r) + .5 * smoothstep(.09, .02, abs(r - 1.1 - .25 * sin(uTime * .9 + vP.y * .3))) : smoothstep(1.5, 1.2, r) * smoothstep(.6, 1.15, r) * vA * 1.4; float a = smoothstep(.4, .58, k * .9 + t * .4 - .14) * min(1., k * 2.) * .85; if (a < .02) discard; ' + OUTC + '}', THREE.DoubleSide), RN);
  const ringLife = new THREE.InstancedBufferAttribute(new Float32Array(RN), 1); ringMesh.geometry.setAttribute('life', ringLife); ringMesh.count = LOOSE; ringMesh.frustumCulled = false; ringMesh.renderOrder = 1; group.add(ringMesh);
  const M = new THREE.Matrix4(), setRing = (i, x, z, r) => ringMesh.setMatrixAt(i, M.makeScale(r, 1, r).setPosition(x, WATER, z)), loose = Array.from({ length: LOOSE }, () => ({ x: 0, z: 0, t: 9, size: 1 })); let nextLoose = 0; for (let i = 0; i < LOOSE; i++) setRing(i, 0, 0, 0);
  const ring = (x, z, r) => { if (ringMesh.count >= RN) return; const i = ringMesh.count++; setRing(i, x, z, r); ringLife.setX(i, -1); ringLife.needsUpdate = ringMesh.instanceMatrix.needsUpdate = true; };
  const spread = (x, z, size) => { const l = loose[nextLoose = (nextLoose + 1) % LOOSE]; l.x = x; l.z = z; l.t = 0; l.size = size; };
  const drawRings = dt => { let any = false; for (let i = 0; i < LOOSE; i++) { const l = loose[i]; if (l.t > 1.8) continue; l.t += dt; any = true; const k = l.t / 1.8; setRing(i, l.x, l.z, k >= 1 ? 0 : l.size * (.35 + 1.5 * Math.sqrt(k))); ringLife.setX(i, Math.max(.001, 1 - k)); } if (any) ringMesh.instanceMatrix.needsUpdate = ringLife.needsUpdate = true; };
  // spray: one cloud of round drops from a fixed pool
  const N = 340, pp = new Float32Array(N * 3), ps = new Float32Array(N * 2), drops = Array.from({ length: N }, () => ({ t: 0, max: 1, vx: 0, vy: 0, vz: 0, size: 1, grow: 0 })), pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3).setUsage(THREE.DynamicDrawUsage)); pg.setAttribute('look', new THREE.BufferAttribute(ps, 2).setUsage(THREE.DynamicDrawUsage)); let nextDrop = 0, flying = false;
  const spray = new THREE.Points(pg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { scale: { value: 600 }, uLit: U.uLit }, vertexShader: 'attribute vec2 look; uniform float scale; varying float vA; void main(){ vA = look.y; vec4 mv = viewMatrix * vec4(position, 1.); gl_PointSize = min(look.x * scale / max(.1, -mv.z), scale * .07); gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform float uLit; varying float vA; void main(){ vec2 d = gl_PointCoord - .5; float r = length(d); if (r > .5 || vA < .01) discard; float shade = smoothstep(.1, -.4, d.y); vec3 c = mix(vec3(.66, .87, .97), vec3(1.), .45 + .55 * shade) * mix(.35, 1., uLit); gl_FragColor = vec4(c, vA * smoothstep(.5, .4, r));\n#include <colorspace_fragment>\n}' })); spray.frustumCulled = false; spray.renderOrder = 4; spray.visible = false; group.add(spray);
  const drop = (x, y, z, vx, vy, vz, size, life = .8, grow = .5) => { const i = nextDrop = (nextDrop + 1) % N, d = drops[i]; d.t = d.max = life; d.vx = vx; d.vy = vy; d.vz = vz; d.size = size; d.grow = grow; pp[i * 3] = x; pp[i * 3 + 1] = y; pp[i * 3 + 2] = z; flying = true; };
  const drawSpray = (dt, camera) => { if (!flying) return; let any = false; for (let i = 0; i < N; i++) { const d = drops[i]; if (d.t <= 0) { ps[i * 2] = ps[i * 2 + 1] = 0; continue; } d.t -= dt; any = true; d.vy -= 13 * dt; const k = 1 - 1.1 * dt; d.vx *= k; d.vz *= k; pp[i * 3] += d.vx * dt; pp[i * 3 + 1] += d.vy * dt; pp[i * 3 + 2] += d.vz * dt; if (pp[i * 3 + 1] < WATER - .5) d.t = 0; const q = Math.max(0, d.t / d.max); ps[i * 2] = (d.size + d.grow * (1 - q)) * .62; ps[i * 2 + 1] = Math.min(.92, q * 2.2); }
    flying = spray.visible = any; pg.attributes.position.needsUpdate = pg.attributes.look.needsUpdate = true; if (camera) spray.material.uniforms.scale.value = look.renderer.domElement.height / (2 * Math.tan(camera.fov * Math.PI / 360)); };
  const R = () => Math.random() - .5;
  // A splash. power 1 is a hop, 3 is a car off the end of the pier.
  const splash = (x, z, power = 1, vx = 0, vz = 0) => { const calm = look.reducedMotion, n = Math.round((calm ? 8 : 20) * Math.min(3, power)), y = height(x, z); for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = (1.2 + Math.random() * 3.2) * (.6 + power * .35); drop(x + Math.sin(a) * .8, y + .1, z + Math.cos(a) * .8, Math.sin(a) * v + vx * .3, (2.4 + Math.random() * 4.6) * (.55 + power * .32), Math.cos(a) * v + vz * .3, .22 + Math.random() * .3 * Math.min(2, power), .7 + Math.random() * .6, .7); } spread(x, z, 1.6 + power * 1.5); };

  // ---- every frame ----
  let awake = false, look2 = 0; const sunV = new THREE.Vector3();
  const update = (dt, x, z, need) => { const calm = look.reducedMotion; U.uTime.value += dt * (calm ? .45 : 1); U.uAmp.value = calm ? .45 : 1;
    if ((look2 -= dt) <= 0) { look2 = .4; awake = net.nearWater(x, z) || x > 2300 || z > 700; sunV.copy(look.sun.position).sub(look.sun.target.position).normalize(); U.uSun.value.copy(sunV); U.uLit.value = clamp(look.sun.intensity / 2.25, .12, 1); }
    const on = need || (awake && look.quality.level < 4); patch.visible = on; U.uHalf.value = on ? HALF : 0; if (on) { const ex = Math.round(x / CELL) * CELL, ez = Math.round(z / CELL) * CELL; U.uEye.value.set(ex, ez); patch.position.x = ex; patch.position.z = ez; }
    drawWake(dt); drawRings(dt); drawSpray(dt, ctx.car?.camera); };
  const wipe = () => { for (const r of rows) { r.age = 99; r.k = 0; r.cut = true; } live = wake.visible = false; };
  return { group, material, bed, depth, height, update, splash, spread, drop, ring, trail, wipe, map: { canvas, x: SX0 - S / 2, z: SZ0 - S / 2, w: NX * S, h: NZ * S }, uniforms: U, patch, R };
};
