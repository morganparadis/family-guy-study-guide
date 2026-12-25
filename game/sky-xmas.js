// December only: strings of lights along the eaves and a wreath on the door. Flat strips merged with the rest of each building; the bulbs are drawn by the shader.
// The second texture number says what a strip is: its whole part is the kind (0 to 3 a string, 5 a wreath), the rest is the place across the strip.
// On other holidays the same strings go up in that holiday's colors, without the wreaths. The dates are in holidays.js.
export const SPACING = .42; // meters between bulbs
export const xmasMaterial = (THREE, U, colors = null) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: true, name: 'town-xmas',
  uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), skA: U.skA },
  vertexShader: `varying vec2 vU; varying vec3 vW;
    #include <fog_pars_vertex>
    void main(){ vU = uv; vW = (modelMatrix * vec4(position, 1.)).xyz; vec4 mvPosition = viewMatrix * vec4(vW, 1.); gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
    }`,
  fragmentShader: `uniform vec4 skA; varying vec2 vU; varying vec3 vW;
    #include <fog_pars_fragment>
    vec3 paint(float kind, float id){ ${colors ? `int i = int(mod(id + kind, ${colors.length}.)); ` + colors.map((c, i) => { const v = new THREE.Color(c); return `if (i == ${i}) return vec3(${[v.r, v.g, v.b].map(x => x.toFixed(3)).join()});`; }).join(' ') : ''} float n = mod(id, 5.); if (kind < .5) return n < .5 ? vec3(1., .1, .08) : n < 1.5 ? vec3(1., .72, .1) : n < 2.5 ? vec3(.12, .9, .25) : n < 3.5 ? vec3(.15, .4, 1.) : vec3(1., .3, .75);
      if (kind < 1.5) return vec3(1., .78, .4); if (kind < 2.5) return mod(id, 2.) < .5 ? vec3(.35, .65, 1.) : vec3(.85, .93, 1.); return mod(id, 2.) < .5 ? vec3(1., .1, .08) : vec3(.15, .9, .25); }
    void main(){ float kind = floor(vU.y), v = fract(vU.y), night = skA.x; vec4 o;
      if (kind > 4.5) { vec2 p = vec2(vU.x - .5, v - .5) * 2.04; float r = length(p), a = atan(p.y, p.x), ring = smoothstep(.3, .24, abs(r - .62) - .05 * sin(a * 13.)); vec3 c = mix(vec3(.02, .16, .05), vec3(.06, .36, .1), .5 + .5 * sin(a * 21. + r * 30.));
        float berry = smoothstep(.09, .06, length(vec2(mod(a * .62, .65) - .32, r - .62))); c = mix(c, vec3(1., .75, .2) * (.7 + .9 * night), berry);
        vec2 b = vec2(abs(p.x), p.y + .62); float bow = max(smoothstep(.04, 0., max(abs(b.y - b.x * .35) - b.x * .75 - .02, b.x - .36)), smoothstep(.12, .09, length(b))); c = mix(c, vec3(.72, .02, .03), bow); o = vec4(c * (1. - .35 * night), max(ring, bow)); }
      else { float id = floor(vU.x), sag = .12 * cos(vU.x * 6.2832); vec2 p = vec2(fract(vU.x) - .5, v - .46) * .42; float px = fwidth(vU.x) * .42;
        float wire = smoothstep(.012 + px, .004, abs(v - .72 - sag * .5) * .42), cap = smoothstep(.03 + px, .02, max(abs(p.x), abs(p.y - .062))); float d = length(p / vec2(.05, .07));
        float core = smoothstep(1. + px * 20., 1. - px * 20., d), tw = .78 + .22 * sin(skA.w * (1.4 + mod(id * .37, 1.)) + id * 2.4 + vW.x), halo = exp(-d * .85) * (1. - smoothstep(2.4, 4.2, d)) * night * tw; vec3 c = paint(kind, id);
        vec3 lit = c * (.55 + .85 * night * tw) + vec3(1., .95, .85) * smoothstep(.75, 0., d) * (.18 + .6 * night * tw); o = vec4(mix(c * 1.3, vec3(.03, .12, .05), max(wire, cap)), max(max(wire, cap) * .85, halo * .9)); o = vec4(mix(o.rgb, lit, core), max(o.a, core)); }
      if (o.a < .01) discard; gl_FragColor = o;
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
    }` });
