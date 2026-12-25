// The sky itself: a gradient, painted clouds, the sun, a big cartoon moon, stars, and now and then a rainbow. sky.js moves the values.
export const skyShader = (THREE, SKY, sunDir, cloudTex) => { const c = v => ({ value: new THREE.Color(v) });
  return new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    uniforms: { top: c(SKY.top), mid: c(SKY.mid), low: c(SKY.horizon), cloudC: c('#ffffff'), glowC: c('#fff2cf'), sunC: c('#fff2bf'), sunDir: { value: sunDir }, moonDir: { value: new THREE.Vector3(0, -1, 0) }, clouds: { value: cloudTex }, drift: { value: new THREE.Vector2() },
      s: { value: new THREE.Vector4(.12, 0, 0, 0) }, bow: { value: new THREE.Vector4(0, 0, 1, 0) }, time: { value: 0 } }, // s: glow at the horizon, night, cover, lightning
    vertexShader: 'varying vec3 vDir; void main(){ vDir = position; gl_Position = (projectionMatrix * vec4(mat3(viewMatrix) * position, 1.)).xyww; }',
    fragmentShader: `uniform vec3 top, mid, low, cloudC, glowC, sunC, sunDir, moonDir; uniform sampler2D clouds; uniform vec2 drift; uniform vec4 s, bow; uniform float time; varying vec3 vDir;
      vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }
      vec3 h33(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
      float stars(vec3 d, float n, float keep, float big){ vec3 p = d * n, c = floor(p), h = h33(c); if (h.x > keep) return 0.; vec3 at = c + .25 + .5 * h33(c + 7.); float r = length(p - at), z = big * (.5 + .5 * h.y); return smoothstep(z, z * .35, r) * (.75 + .25 * sin(time * (1. + 2. * h.z) + h.y * 40.)); }
      void main(){ vec3 d = normalize(vDir); float h = max(d.y, 0.), night = s.y, cover = s.z;
        vec3 c = mix(low, mid, smoothstep(0., .2, h)); c = mix(c, top, smoothstep(.12, .85, h));
        float a = max(dot(d, sunDir), 0.), az = max(dot(normalize(d.xz + 1e-5), normalize(sunDir.xz + 1e-5)), 0.), open = 1. - cover;
        c = mix(c, glowC, s.x * pow(az, 3.) * exp(-h * 4.5));
        c += sunC * pow(a, 10.) * .16 * open * (1. - night);
        if (night > .02 && d.y > 0.) { float st = stars(d, 30., .16, .1) + stars(d, 64., .22, .13) * .6; c += vec3(1., .97, .86) * st * night * open * smoothstep(.02, .25, d.y); }
        float md = dot(d, moonDir); if (md > .9 && moonDir.y > -.05) { vec3 r = normalize(cross(vec3(0., 1., 0.), moonDir)), u = cross(moonDir, r); vec2 m = vec2(dot(d, r), dot(d, u)) / .058; float l = length(m), k = night * (1. - .85 * cover);
          c += vec3(.55, .68, 1.) * (exp(-l * .55) * .5) * k; float face = smoothstep(1., .95, l); vec3 mc = vec3(1., .95, .78) * (1. - .1 * smoothstep(.3, 1., length(m - vec2(-.25, .25))));
          mc *= 1. - .13 * smoothstep(.27, .24, length(m - vec2(.3, .28))) - .11 * smoothstep(.2, .17, length(m - vec2(-.38, -.1))) - .12 * smoothstep(.16, .13, length(m - vec2(.12, -.45))) - .09 * smoothstep(.12, .09, length(m - vec2(-.2, .52)));
          c = mix(c, mc, face * smoothstep(.1, .7, night) * (1. - .85 * cover)); }
        c += sunC * (smoothstep(.9982, .9988, a) + pow(a, 400.) * .7) * open * smoothstep(-.06, .02, d.y);
        if (bow.w > .001) { float ang = degrees(acos(clamp(dot(d, bow.xyz), -1., 1.))), t = (ang - 33.) / 7.; if (t > 0. && t < 1.) { vec3 q = clamp(abs(fract(vec3(.8 - t * .8) + vec3(0., 2. / 3., 1. / 3.)) * 6. - 3.) - 1., 0., 1.); c = mix(c, q * q * .9 + .1, bow.w * .62 * smoothstep(0., .14, t) * smoothstep(1., .86, t) * smoothstep(-.02, .1, d.y)); } }
        vec2 uv = d.xz / (h * .55 + .2); // a gently domed layer: smaller overhead, fuller toward the horizon
        vec4 far = texture2D(clouds, uv.yx * .47 + drift * .6 + .37), near = texture2D(clouds, uv * .3 + drift);
        float fade = smoothstep(.015, .16, d.y); vec3 cc = cloudC + glowC * s.x * pow(az, 4.) * .35;
        c = mix(c, mix(lin(far.rgb / max(far.a, .004)) * cc, low, .3), far.a * fade * .8 * smoothstep(.6, .15, h));
        c = mix(c, lin(near.rgb / max(near.a, .004)) * cc, near.a * fade * mix(1., .85, smoothstep(.45, .95, h)));
        if (cover > .01) { float b = texture2D(clouds, uv * .16 + drift * 1.4 + .2).a * .5 + texture2D(clouds, uv.yx * .23 - drift).a * .5; c = mix(c, mix(mid, low, .35) * (.86 + .26 * b), cover * .82 * smoothstep(-.02, .22, d.y)); }
        c += vec3(.7, .75, 1.) * s.w * (.35 + .65 * pow(max(dot(d, normalize(vec3(bow.x, .35, bow.z))), 0.), 4.));
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }); };
