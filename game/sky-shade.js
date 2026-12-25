// One small addition to every lit material in the game, made once, when a material is first compiled: snow on what faces up,
// wet shine, lights painted on the ground from above, glowing windows and signs, and haze that warms toward a low sun.
// Everything is steered by the shared values in U, so changing the hour or the weather never compiles anything.
// patchMaterials(THREE) returns U. A material can say how it behaves in userData.sky = [snow, wet, glow, kind]; the rest go by name.
//   snow 0..1: how much settles on it (over 1 is a roof, under .4 a street or a car). wet: 1 shines in the rain, 2 is water. glow: how strongly its own picture lights up at night.
//   kind: 1 a window (its emissive map is the lit picture), 3 plain town paint, where a large u in the texture position marks a lamp or a far window.
const TAKE = { asphalt: [.3, 1, 0, 0], marks: [.3, .8, .12, 0], sidewalk: [.62, .75, 0, 0], concrete: [.62, .7, 0, 0], curb: [.6, .7, 0, 0], 'town-concrete': [1.2, .5, 0, 0], grass: [1, .16, 0, 0], dirt: [.9, .5, 0, 0], leaves: [.95, .1, 0, 0], 'town-leaves': [.95, .1, 0, 0],
  treeline: [.45, 0, 0, 0], water: [0, 2, 0, 0], window: [0, 0, 0, 1], 'town-trim': [1, .12, 0, 3], 'town-shingles': [1.3, .3, 0, 0], 'town-signs': [0, 0, .85, 0], 'town-boards': [0, 0, .8, 0], 'town-decal': [0, 0, .6, 0], sign: [0, 0, .8, 0], awning: [.9, .2, .1, 0], traffic: [.3, 0, 0, 0] };
export const patchMaterials = THREE => {
  const v3 = () => ({ value: new THREE.Vector3() }), v4 = () => ({ value: new THREE.Vector4() });
  const blank = new THREE.DataTexture(new Uint8Array(4), 1, 1); blank.needsUpdate = true;
  // skA: night, wet, snow, time. skBox: middle of the light picture (x, z), 1 / its width, strength. skAz: which way the low sun is (x, z), how strongly the haze glows there.
  const U = { skA: v4(), skBox: v4(), skAz: v4(), skEnv: { value: new THREE.Vector3(1, 1, 1) }, skLow: v3(), skMid: v3(), skGlow: v3(), skFogGlow: v3(), skSun: v3(), skSunC: v3(), skMap: { value: blank } };
  const patch = function (s) {
    if (!s.fragmentShader.includes('#include <emissivemap_fragment>')) return;
    const std = !!this.isMeshStandardMaterial, k = this.userData.sky || TAKE[this.name] || (std ? [0, 0, 0, 0] : [1, .12, 0, 0]);
    Object.assign(s.uniforms, U); s.uniforms.skK = { value: new THREE.Vector4(...k) };
    s.vertexShader = 'varying vec4 vSk;\n' + s.vertexShader.replace('#include <fog_vertex>', `#include <fog_vertex>
      { vec4 q = vec4(transformed, 1.);
        #ifdef USE_BATCHING
        q = batchingMatrix * q;
        #endif
        #ifdef USE_INSTANCING
        q = instanceMatrix * q;
        #endif
        vSk = vec4((modelMatrix * q).xyz, uv.x); }`);
    s.fragmentShader = `uniform vec4 skK, skA, skBox, skAz; uniform vec3 skEnv, skLow, skMid, skGlow, skFogGlow, skSun, skSunC; uniform sampler2D skMap; varying vec4 vSk;
      vec3 skLight(vec2 p){ vec2 q = (p - skBox.xy) * skBox.z + .5, e = min(q, 1. - q); return texture2D(skMap, q).rgb * smoothstep(0., .08, min(e.x, e.y)) * skBox.w; }
      ` + s.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      { float up = dot(normal, viewMatrix[1].xyz), night = skA.x;
        float bump = sin(vSk.x * .9 + sin(vSk.z * .7) * 1.4) * sin(vSk.z * 1.1 + sin(vSk.x * .5) * 1.3);
        if (skK.w > 2.5) { if (vSk.w > 60.) { // a lamp, a wall of glass, or a window on a far building
            float id = vSk.w - 64., on = smoothstep(.08 + id * .03, .24 + id * .03, night) * step(id, 10.5);
            if (vSk.w < 120.) diffuseColor.rgb *= 1. - .75 * (vSk.w > 90. ? night : on);
            totalEmissiveRadiance += vSk.w > 120. ? diffuseColor.rgb * 1.5 * night : vSk.w > 90. ? vec3(1., .64, .26) * .68 * night : vec3(1., .62, .25) * .75 * on; } }
        else if (skK.w > .5) { float id = floor(vSk.w), on = smoothstep(.08 + id * .03, .24 + id * .03, night) * step(id, 10.5); // each window has its own hour, and some stay dark
          vec3 e = totalEmissiveRadiance; if (abs(id - 7.) < .5) e = dot(e, vec3(.33)) * vec3(.42, .7, 1.25) * (.86 + .1 * sin(skA.w * 5.1 + vSk.x) + .08 * sin(skA.w * 13.7)); // somebody is watching TV
          diffuseColor.rgb *= 1. - .6 * on; totalEmissiveRadiance = e * on * .95; }
        if (skA.z > .003 && skK.x > 0. && up > .28) { float a = skA.z, small = sin(vSk.x * 3.1 + bump * 2.2) * sin(vSk.z * 3.7 - bump * 1.9); // walls and steep sides never hold any, so they skip all of this
          if (skK.x < .4) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.84, .9, 1.), smoothstep(0., .6, a) * smoothstep(.4, .9, up) * skK.x * (.62 + .1 * small)); // a thin, even dusting on streets and cars
          else { // a drift with a clean edge, a little darker where it thins out. Roofs keep theirs longer than the ground, and steep sides stay bare
            float roof = step(1.05, skK.x), m = 1.2 - .72 * mix(a, min(1., a * 2.), roof), v = up + (bump * .1 + small * .05) * mix(1., .35, roof);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.84, .9, 1.) * (.88 + .12 * smoothstep(m + .02, m + .16, v)), smoothstep(m - .04, m + .04, v) * min(skK.x, 1.)); } }
        totalEmissiveRadiance += diffuseColor.rgb * skK.z * night;
        if (skBox.w > .01) totalEmissiveRadiance += (diffuseColor.rgb * (1.9 - 1.35 * dot(diffuseColor.rgb, vec3(.33))) + .045) * skLight(vSk.xz) * (.55 + .45 * up);
        float wet = skK.y > 1.5 ? 1. : skA.y * skK.y;
        if (wet > .01 && up > .3) { vec3 d = normalize(vSk.xyz - cameraPosition); d.y = max(-d.y, .02);
          float pud = skK.y > 1.5 ? .9 : smoothstep(-.1, .55, sin(vSk.x * .31 + sin(vSk.z * .23) * 2.) * sin(vSk.z * .37 + sin(vSk.x * .19) * 2.) + bump * .25), k = wet * (.1 + .8 * pow(1. - d.y, 4.)) * (.35 + .65 * pud);
          if (skK.y > 1.5) { d.xz += vec2(sin(vSk.x * .8 + skA.w * 1.1 + sin(vSk.z * .5)), sin(vSk.z * .9 + skA.w * .9 + sin(vSk.x * .6))) * .06; d = normalize(d); }
          vec3 sky = mix(skLow, skMid, smoothstep(0., .4, d.y)); sky = mix(sky, skGlow, skAz.z * pow(max(dot(normalize(d.xz), skAz.xy), 0.), 3.) * exp(-d.y * 5.));
          sky += skSunC * pow(max(dot(d, skSun), 0.), 90.);
          diffuseColor.rgb *= (skK.y > 1.5 ? 1. : 1. - .34 * wet) * (1. - .7 * k); totalEmissiveRadiance += sky * k;
          if (skBox.w > .01) totalEmissiveRadiance += skLight(vSk.xz + d.xz * min(5. / d.y, 38.)) * k * .55; } // lamps and shop fronts mirrored in the wet
      }`)
      .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
      #if defined( RE_IndirectDiffuse )
      iblIrradiance *= skEnv;
      #endif
      #if defined( RE_IndirectSpecular )
      radiance *= skEnv; clearcoatRadiance *= skEnv;
      #endif`)
      .replace('#include <fog_fragment>', `#ifdef USE_FOG
      { float f = smoothstep(fogNear, fogFar, vFogDepth); vec2 a = normalize(vSk.xz - cameraPosition.xz + 1e-4);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, mix(fogColor, skFogGlow, skAz.z * pow(max(dot(a, skAz.xy), 0.), 3.)), f); }
      #endif`);
  };
  THREE.Material.prototype.onBeforeCompile = patch; // materials with their own changes call U.patch after them
  U.patch = patch; Object.defineProperty(U, 'patch', { enumerable: false });
  return U;
};
