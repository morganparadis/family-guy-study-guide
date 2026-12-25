// Generated sound for the car: engine, tires, crashes, props breaking. No recordings: every sample is computed here.
// The engine is a sum of smooth tones, one for each multiple of the engine's turning speed, shaped by how a car body
// muffles sound. Loops for four engine speeds, on and off the gas, all hold the same number of turns, so they stay in
// step while they crossfade. Under steady driving the engine settles back and road noise takes over.
// car.audio = { context, master, engine } lets music share the same AudioContext. Everything is silent until setOn(true).

// One voice per car. cyl = cylinders, idle/red = rpm range, res = [Hz, Q, gain] exhaust resonances.
export const VOICES = {
  wagon:  { cyl: 6, idle: 640, red: 4200, gears: 5, res: [[84, 2, 1], [168, 2, 0.5], [340, 1.8, 0.16]], sub: 0.8, noise: 0.05, noiseHz: 480, jitter: 0.02, uneven: 0.06, burble: 0.1, level: 1 },
  hatch:  { cyl: 4, idle: 850, red: 6000, gears: 5, res: [[105, 3, 1], [215, 3.5, 0.7], [470, 3, 0.32]], sub: 0.5, noise: 0.1, noiseHz: 700, jitter: 0.05, uneven: 0.12, burble: 0.3, level: 1 },
  pickup: { cyl: 6, idle: 650, red: 4800, gears: 4, res: [[78, 3.5, 1], [160, 3, 0.75], [350, 2.5, 0.3]], sub: 0.8, noise: 0.14, noiseHz: 520, jitter: 0.07, uneven: 0.2, burble: 0.4, level: 1.05 },
  city:   { cyl: 2, idle: 1150, red: 7000, gears: 4, res: [[135, 4, 1], [290, 3.5, 0.6], [640, 3, 0.26]], sub: 0.25, noise: 0.07, noiseHz: 900, jitter: 0.06, uneven: 0.22, burble: 0.35, level: 0.9 },
  muscle: { cyl: 8, idle: 760, red: 6000, gears: 4, res: [[68, 3.5, 1], [142, 3.5, 0.85], [300, 3, 0.4]], sub: 1, noise: 0.12, noiseHz: 480, jitter: 0.05, uneven: 0.3, burble: 0.6, level: 1.1,
            pattern: [0, 0.105, 0.25, 0.395, 0.5, 0.58, 0.75, 0.9] },           // uneven firing gaps: the lumpy rumble
  van:    { cyl: 4, idle: 760, red: 3900, gears: 5, res: [[84, 4, 1], [172, 3.5, 0.7], [380, 3, 0.3]], sub: 0.7, noise: 0.1, noiseHz: 560, jitter: 0.03, uneven: 0.1, burble: 0.15, clatter: 0.22, level: 1.05 },
  couch:  { electric: true, idle: 1200, red: 9000, gears: 1, noise: 0.05, level: 0.7 },
  trike:    { cyl: 1, idle: 1500, red: 6800, gears: 2, res: [[150, 3, 1], [320, 3, 0.6], [700, 3, 0.3]], sub: 0.2, noise: 0.08, noiseHz: 950, jitter: 0.08, uneven: 0.1, burble: 0.4, level: 0.85 },       // a lawn mower engine
  redtoy:   { electric: true, idle: 1700, red: 7600, gears: 1, noise: 0.08, level: 0.7 },
  hybrid:   { electric: true, idle: 800, red: 6200, gears: 1, noise: 0.03, level: 0.6 },
  icecream: { cyl: 4, idle: 700, red: 4100, gears: 4, res: [[92, 3.5, 1], [188, 3, 0.65], [410, 3, 0.34]], sub: 0.6, noise: 0.1, noiseHz: 620, jitter: 0.04, uneven: 0.16, burble: 0.2, clatter: 0.12, level: 1 },
  pedalbus: { cyl: 2, idle: 900, red: 4600, gears: 3, res: [[110, 3, 1], [240, 3, 0.5], [520, 3, 0.22]], sub: 0.3, noise: 0.05, noiseHz: 760, jitter: 0.05, uneven: 0.28, burble: 0.3, clatter: 0.1, level: 0.85 },
  rv:       { cyl: 8, idle: 620, red: 3800, gears: 4, res: [[62, 3, 1], [128, 3, 0.7], [280, 2.5, 0.24]], sub: 1, noise: 0.12, noiseHz: 440, jitter: 0.03, uneven: 0.12, burble: 0.2, level: 1.05 },
  sidecar:  { cyl: 2, idle: 880, red: 6200, gears: 5, res: [[80, 4, 1], [170, 3.5, 0.9], [390, 3, 0.45]], sub: 0.8, noise: 0.1, noiseHz: 600, jitter: 0.08, uneven: 0.34, burble: 0.7, level: 1.05, pattern: [0, 0.38] },        // a V-twin gallop
  copter:   { cyl: 3, idle: 1000, red: 5600, gears: 1, res: [[96, 3, 1], [205, 3, 0.7], [450, 3, 0.3]], sub: 0.7, noise: 0.24, noiseHz: 420, jitter: 0.06, uneven: 0.3, burble: 0.3, level: 0.95 },                             // more air than engine
  heirloom: { cyl: 8, idle: 600, red: 5000, gears: 3, res: [[72, 3, 1], [150, 3, 0.6], [310, 2.5, 0.22]], sub: 0.9, noise: 0.06, noiseHz: 460, jitter: 0.02, uneven: 0.1, burble: 0.3, level: 1 },
  tank:     { cyl: 12, idle: 520, red: 2900, gears: 4, res: [[56, 3, 1], [116, 3, 0.85], [260, 2.5, 0.35]], sub: 1, noise: 0.2, noiseHz: 380, jitter: 0.04, uneven: 0.16, burble: 0.25, clatter: 0.34, level: 1.1 },
};
export const ENGINE_VOLUME = 0.4;
const BANDS = 4, TURNS = 40, LOOP_RATE = 22050; // engine loops hold nothing above 3 kHz, so a low rate is plenty and quick to make
export const bandRpm = (v, i) => v.idle * Math.pow(v.red / v.idle, i / (BANDS - 1));

// Making sounds takes a while, so it is cut into pieces that run a few milliseconds at a time, with room for a picture in between.
// Nothing runs until the town is on screen. inTurn waits in line; inTurnNow goes to the front, for a sound the player is waiting for.
const queue = []; let open = false, turning = false;
const turn = () => { const t0 = performance.now(); while (queue.length && performance.now() - t0 < 5) try { queue.shift()(); } catch (e) { console.warn('a sound could not be made', e); } if (queue.length) setTimeout(turn, 24); else turning = false; };
const go = () => { if (open && !turning && queue.length) { turning = true; setTimeout(turn, 24); } };
export const inTurn = (...jobs) => { queue.push(...jobs); go(); }, inTurnNow = (...jobs) => { queue.unshift(...jobs); go(); };

const seeded = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// One second-order filter run twice round a loop, so the result is the steady repeating state and the seam is clean.
const biquad = (x, sr, type, f, q, gain = 1, out = null) => {
  const w = 2 * Math.PI * Math.min(f, sr * 0.45) / sr, al = Math.sin(w) / (2 * q), c = Math.cos(w), a0 = 1 + al;
  let b0, b1, b2; const a1 = -2 * c / a0, a2 = (1 - al) / a0;
  if (type === 'band') { b0 = al / a0; b1 = 0; b2 = -al / a0; } else if (type === 'low') { b0 = (1 - c) / 2 / a0; b1 = (1 - c) / a0; b2 = b0; } else { b0 = (1 + c) / 2 / a0; b1 = -(1 + c) / a0; b2 = b0; }
  const n = x.length, y = out || new Float32Array(n); let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i < n; i++) {
    const xi = x[i], yi = b0 * xi + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = xi; y2 = y1; y1 = yi;
    if (pass) y[i] = out ? y[i] + yi * gain : yi * gain;
  }
  return y;
};
const finish = (y, level) => {
  let mean = 0; for (let i = 0; i < y.length; i++) mean += y[i]; mean /= y.length;
  let sq = 0; for (let i = 0; i < y.length; i++) { y[i] -= mean; sq += y[i] * y[i]; }
  let k = 0.16 * level / (Math.sqrt(sq / y.length) || 1), peak = 0;
  for (let i = 0; i < y.length; i++) { y[i] *= k; const a = Math.abs(y[i]); if (a > peak) peak = a; }
  if (peak > 0.8) { k = 0.8 / peak; for (let i = 0; i < y.length; i++) y[i] *= k; }
  return y;
};

// A seamless loop of one engine at one speed. load 1 = on the gas, 0 = coasting (quieter, darker, with pops).
export const renderEngineLoop = (v, rpm, load, sr) => {
  const rnd = seeded(Math.round(rpm) * 7 + (load ? 3 : 1) + (v.cyl || 0) * 101);
  if (v.electric) {                                                   // motor whir: a few steady partials and a breath of noise
    const f0 = rpm / 60 * 3, periods = Math.max(8, Math.round(f0 * 0.9)), L = Math.round(sr * periods / f0), y = new Float32Array(L), nz = new Float32Array(L);
    const wob = 2 * Math.PI * Math.max(1, Math.round(periods / 40)) / L;
    for (let i = 0; i < L; i++) {
      const ph = 2 * Math.PI * periods * i / L, trem = 1 + 0.06 * Math.sin(wob * i);
      y[i] = (Math.sin(ph) + 0.5 * Math.sin(2 * ph + 0.7) + (load ? 0.3 : 0.12) * Math.sin(3 * ph + 1.9) + (load ? 0.16 : 0.05) * Math.sin(6 * ph + 0.3)) * trem;
      nz[i] = rnd() * 2 - 1;
    }
    biquad(nz, sr, 'band', Math.min(1400, f0 * 4), 1.2, v.noise * 6 * (0.5 + 0.5 * load), y);
    return finish(y, v.level * (load ? 1 : 0.7));
  }
  const cycleHz = rpm / 120, L = Math.round(sr * TURNS / cycleHz), y = new Float32Array(L), air = new Float32Array(L);
  const fixed = seeded(v.cyl * 31 + 5), pat = v.pattern || Array.from({ length: v.cyl }, (_, k) => k / v.cyl), power = pat.map(() => 1 + v.uneven * (fixed() * 2 - 1));
  const bright = (load ? 2.3 : 1.2) * (v.clatter ? 1.4 : 1), body = f => { let g = 0.3; for (const [hz, , a] of v.res) { const o = Math.log2(f / hz) / 0.75; g += a * Math.exp(-o * o); } return g / (1 + Math.pow(f / 900, 2)); };
  for (let k = 1; k <= v.cyl * 9; k++) {
    const f = k * cycleHz, phase = 2 * Math.PI * fixed(), turnA = 1 + Math.floor(fixed() * 3), turnB = 4 + Math.floor(fixed() * 5), pa = 6.28 * fixed(), pb = 6.28 * fixed(); if (f > 2400) break;
    let re = 0, im = 0; for (let c = 0; c < pat.length; c++) { re += power[c] * Math.cos(2 * Math.PI * k * pat[c]); im += power[c] * Math.sin(2 * Math.PI * k * pat[c]); }
    const amp = Math.hypot(re, im) / v.cyl * Math.exp(-k / v.cyl / bright) * body(f); if (amp < 0.0015) continue;
    // each tone swells and fades slowly at its own pace, which is what keeps it from sounding like an organ
    const w = 2 * Math.PI * k * TURNS / L, cw = Math.cos(w), sw = Math.sin(w), step = 2 * Math.PI / L; let c = Math.cos(phase), q = Math.sin(phase), g = 0;
    for (let n = 0; n < L; n++) { if (!(n & 63)) g = amp * (1 + 0.22 * Math.sin(turnA * step * n + pa) + 0.16 * Math.sin(turnB * step * n + pb)); y[n] += q * g; const t = c * cw - q * sw; q = c * sw + q * cw; c = t; }
  }
  let sq = 0; for (let n = 0; n < L; n++) sq += y[n] * y[n]; const loud = Math.sqrt(sq / L), beat = 2 * Math.PI * v.cyl * TURNS / L;
  for (let n = 0; n < L; n++) air[n] = (rnd() * 2 - 1) * (0.7 + 0.3 * Math.sin(beat * n)) * loud;                                  // breath of the intake
  biquad(air, sr, 'band', v.noiseHz, 0.7, v.noise * (0.6 + load) * 5, y);
  if (v.clatter) { const tick = new Float32Array(L); for (let n = 0; n < L; n++) tick[n] = (rnd() * 2 - 1) * Math.pow(0.5 + 0.5 * Math.sin(beat * n), 6) * loud; biquad(tick, sr, 'band', 1300, 1, v.clatter * 2.4, y); }
  return finish(y, v.level * (load ? 1 : 0.8));
};

// The loops of one car, made once: two for each engine speed, on and off the gas. They are plain numbers and need no sound device.
const loops = new Map(), loopOf = (v, n) => { let set = loops.get(v); if (!set) loops.set(v, set = []); return set[n] ||= renderEngineLoop(v, bandRpm(v, n >> 1), n & 1 ? 0 : 1, LOOP_RATE); };
let grit = null; const noiseOf = sr => { if (grit?.length === sr * 2) return grit; const d = grit = new Float32Array(sr * 2), r = seeded(9); for (let i = 0; i < d.length; i++) d[i] = r() * 2 - 1; return d; }; // two seconds of noise for tires, wind, and crashes
const missing = v => { const set = loops.get(v) || []; return Array.from({ length: BANDS * 2 }, (_, n) => n).filter(n => !set[n]); };

// Gearbox and rev counter: turns speed and throttle into rpm and load. Pure numbers, so it can be tested without sound.
export const makeRevs = () => {
  const r = { rpm: 800, load: 0, gear: 0, shift: 0 };
  r.step = (dt, v, vmax, s) => {
    const speed = Math.abs(s.forward || 0), thr = s.throttle || 0, span = v.red - v.idle;
    let want, load = thr;
    if (v.gears <= 1) want = v.idle * 0.5 + (v.red - v.idle * 0.5) * Math.min(1.05, speed / vmax);
    else {
      const top = g => vmax * (0.34 + 1.3 * Math.pow((g + 1) / v.gears, 1.35));
      if (s.reversing) r.gear = 0;
      const frac = speed / top(r.gear);
      want = v.idle + span * Math.min(1.04, frac);
      if (thr > 0.1 && r.gear === 0) want = Math.max(want, v.idle + span * 0.22 * thr);            // clutch slip pulling away
      if (r.shift <= 0) {
        if (r.gear < v.gears - 1 && frac > 0.54 + 0.22 * thr) { r.gear++; r.shift = 0.3; }
        else if (r.gear > 0 && speed < top(r.gear - 1) * (0.34 + 0.2 * thr)) { r.gear--; r.shift = 0.14; }
      }
      if (r.shift > 0) { r.shift -= dt; load *= 0.45; }                                       // ease off for the change, not cut out
    }
    if ((s.airborne || s.wheelspin > 0.25) && thr > 0.2) want = Math.max(want, v.idle + span * (0.55 + 0.4 * thr));
    const up = span * (1.2 + 0.9 * thr), down = span * 1.3;
    r.rpm += Math.max(-down * dt, Math.min(up * dt, want - r.rpm));
    r.rpm = Math.max(v.idle * (v.gears <= 1 ? 0.5 : 0.96), Math.min(v.red * 1.04, r.rpm));
    r.load += (load - r.load) * Math.min(1, dt * 7);
    return r;
  };
  return r;
};

// Builds the whole sound graph on any audio context (a live one, or an offline one for tests).
export const buildGraph = (ac, opts = {}) => {
  const sr = ac.sampleRate, now = () => ac.currentTime;
  const master = opts.master || ac.createGain(); if (!opts.master) { master.gain.value = opts.silent ? 0 : 1; master.connect(ac.destination); }
  const squash = ac.createDynamicsCompressor(); squash.threshold.value = -14; squash.knee.value = 10; squash.ratio.value = 6; squash.attack.value = 0.004; squash.release.value = 0.2; squash.connect(master);
  const engine = ac.createGain(); engine.gain.value = 0.6; engine.connect(squash);                 // the engine bus: sits under the music
  const fxBus = ac.createGain(); fxBus.gain.value = 0.8; fxBus.connect(squash);
  const tone = ac.createBiquadFilter(); tone.type = 'lowpass'; tone.frequency.value = 900; tone.Q.value = 0.5; tone.connect(engine);
  const body = ac.createGain(); body.gain.value = 0; body.connect(tone);

  let voice = null, wanted = null, vmax = 36, bank = null; const revs = makeRevs(), cache = new Map();
  const buffer = (data) => { const b = ac.createBuffer(1, data.length, LOOP_RATE); b.getChannelData(0).set(data); return b; };
  const setVoice = (id, top) => {
    const v = VOICES[id] || VOICES.hatch; vmax = top || vmax; wanted = v;
    if (v === voice) return;
    // the live game makes the loops one by one, and the car before this one is heard until they are ready
    const todo = opts.live ? missing(v) : []; if (todo.length) return inTurnNow(...todo.map(n => () => { if (wanted === v) loopOf(v, n); }), () => { if (wanted === v) setVoice(id, top); });
    voice = v;
    if (bank) { const old = bank, t = now(); old.out.gain.setTargetAtTime(0, t, 0.05); setTimeout(() => { for (const b of old.list) { try { b.src.stop(); } catch (e) { /* already stopped */ } } old.out.disconnect(); }, 500); }
    if (!cache.has(id)) { const set = []; for (let i = 0; i < BANDS; i++) for (const load of [1, 0]) set.push({ i, load, buf: buffer(loopOf(v, i * 2 + 1 - load)) }); cache.set(id, set); }
    const out = ac.createGain(); out.gain.value = 0; out.connect(body); out.gain.setTargetAtTime(1, now(), 0.08);
    const begin = now() + 0.03, first = v.idle * (v.gears <= 1 ? 0.5 : 0.96);
    bank = { out, list: cache.get(id).map(e => { const src = ac.createBufferSource(), g = ac.createGain(); src.buffer = e.buf; src.loop = true; g.gain.value = 0; src.connect(g); g.connect(out); src.playbackRate.value = first / bandRpm(v, e.i); src.start(begin); return { ...e, src, g }; }) };
    revs.rpm = first; revs.gear = 0;
  };

  // tires: a soft squeal made of two narrow bands of noise, and a low rumble for grass
  const nb = ac.createBuffer(1, sr * 2, sr); nb.getChannelData(0).set(noiseOf(sr));
  const noise = ac.createBufferSource(); noise.buffer = nb; noise.loop = true; noise.start();
  const band = (f, q, to = fxBus) => { const b = ac.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; const g = ac.createGain(); g.gain.value = 0; noise.connect(b); b.connect(g); g.connect(to); return { b, g }; };
  const sq1 = band(780, 9), sq2 = band(1180, 12), hiss = band(420, 0.8), rumble = band(150, 0.9), road = band(170, 0.5, engine), wind = band(520, 0.4, engine);
  let wob = 0, was = 0, push = 0, drift = 0;

  const env = (g, t, peak, attack, decay) => { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + attack); g.gain.setTargetAtTime(0, t + attack, decay / 4); };
  const burst = (t, f0, f1, q, peak, decay, type = 'lowpass') => {
    const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); src.buffer = nb; f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + decay);
    env(g, t, peak, 0.004, decay); src.connect(f); f.connect(g); g.connect(fxBus); src.start(t, Math.random() * 1.2, decay * 2 + 0.1);
  };
  const ping = (t, f0, f1, peak, decay, type = 'sine') => {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + decay);
    env(g, t, peak, 0.004, decay); o.connect(g); g.connect(fxBus); o.start(t); o.stop(t + decay * 2 + 0.1);
  };
  let lastCrash = -1, lastSmash = -1;
  // power is the speed into the wall, m/s
  const thump = (power) => {
    const t = now(); if (t - lastCrash < 0.07) return; lastCrash = t;
    const k = Math.min(1, power / 16);
    ping(t, 110 + 40 * k, 42, 0.3 + 0.5 * k, 0.22);                                // the body taking the hit
    burst(t, 700 + 1300 * k, 140, 0.7, 0.16 + 0.34 * k, 0.2);                      // crunch
    if (k > 0.3) for (const f of [310, 523, 870]) ping(t + 0.005, f * (0.94 + Math.random() * 0.12), f * 0.97, 0.05 * k, 0.16, 'triangle');   // a little panel rattle
  };
  // something on the street breaking
  const smash = (size = 1) => {
    const t = now(); if (t - lastSmash < 0.05) return; lastSmash = t;
    burst(t, 1500, 420, 0.9, 0.2 * size, 0.11, 'bandpass');
    for (let i = 0; i < 3; i++) { const f = 240 + Math.random() * 420; ping(t + 0.012 + i * 0.03 * Math.random() + i * 0.022, f, f * 0.72, 0.1 * size / (1 + i * 0.5), 0.07, 'triangle'); }
  };

  // Call every frame. s = physics state, slide 0..1, quiet = paused, volume = the player's engine volume 0..1.
  const update = (dt, s, slide, quiet, volume = ENGINE_VOLUME) => {
    const t = now(), v = voice; if (!v || !bank) return;
    revs.step(dt, v, vmax, s);
    const pace = Math.abs(s.forward || 0), gain = dt > 0 ? (pace - was) / dt : 0; was = pace;
    push += (Math.max(0, Math.min(1, gain / 4)) - push) * Math.min(1, dt * 2.5);                       // 1 = really speeding up, 0 = holding steady
    drift += (Math.random() - 0.5) * dt * 0.5 - drift * dt * 1.5; const turning = revs.rpm * (1 + drift);
    const x = Math.max(0, Math.min(BANDS - 1, (BANDS - 1) * Math.log(Math.max(revs.rpm, v.idle) / v.idle) / Math.log(v.red / v.idle))), lo = Math.min(BANDS - 2, Math.floor(x)), f = Math.max(0, Math.min(1, (x - lo - 0.3) / 0.4)), load = revs.load;
    for (const b of bank.list) {
      const wBand = b.i === lo ? Math.cos(f * Math.PI / 2) : b.i === lo + 1 ? Math.sin(f * Math.PI / 2) : 0, wLoad = b.load ? Math.sqrt(load) : Math.sqrt(1 - load);
      b.g.gain.setTargetAtTime(wBand * wLoad, t, 0.03);
      b.src.playbackRate.setTargetAtTime(turning / bandRpm(v, b.i), t, 0.03);
    }
    const rev = (revs.rpm - v.idle) / (v.red - v.idle);
    tone.frequency.setTargetAtTime(420 + 600 * rev + 700 * load * push, t, 0.15);
    let lvl = 0.26 + 0.08 * rev + load * (0.05 + 0.19 * push); if (v.electric) lvl *= Math.min(1, 0.12 + Math.abs(s.forward || 0) / 6 + load * 0.5);
    body.gain.setTargetAtTime(quiet ? 0 : lvl, t, 0.07);
    const air = quiet || s.airborne ? 0 : Math.min(1, pace / 36);
    road.g.gain.setTargetAtTime(air * 0.17, t, 0.2); wind.g.gain.setTargetAtTime(air * air * 0.07, t, 0.25);
    engine.gain.setTargetAtTime(Math.max(0, Math.min(1, volume)), t, 0.1);
    // tires
    const soft = s.surface === 'grass' || s.surface === 'dirt', sp = s.speed || 0, sk = quiet || s.airborne || soft ? 0 : Math.min(1, slide);
    wob += dt; const bend = 1 + 0.05 * Math.sin(wob * 5.1) + 0.03 * Math.sin(wob * 13.7) + Math.min(0.25, sp * 0.007);
    sq1.b.frequency.setTargetAtTime(780 * bend, t, 0.06); sq2.b.frequency.setTargetAtTime(1180 * bend, t, 0.06);
    sq1.g.gain.setTargetAtTime(sk * 0.32, t, 0.1); sq2.g.gain.setTargetAtTime(sk * sk * 0.16, t, 0.1); hiss.g.gain.setTargetAtTime(sk * 0.12, t, 0.07);
    rumble.g.gain.setTargetAtTime(quiet || s.airborne || !soft ? 0 : Math.min(0.5, sp * 0.03), t, 0.1);
  };
  return { ac, master, engine, fxBus, setVoice, update, thump, smash, revs };
};

// The live sound for the game. Nothing is created until something asks for it.
export const makeAudio = (ctx) => {
  let graph = null, on = false, id = 'wagon', top = 36, failed = false;
  const wantsOn = () => ctx.play?.save?.options?.sound !== false;
  const ensure = () => {
    if (graph || failed) return graph;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) { failed = true; return null; }
    try { graph = buildGraph(new AC({ latencyHint: 'interactive' }), { silent: true, live: true }); graph.setVoice(id, top); } catch (e) { console.warn('car sound could not start', e); failed = true; graph = null; }
    return graph;
  };
  const setOn = (want) => {
    if (want && !ensure()) return false;
    on = !!want && !!graph;
    if (graph) { const ac = graph.ac; if (on && ac.state === 'suspended') ac.resume(); graph.master.gain.setTargetAtTime(on ? 1 : 0, ac.currentTime, 0.06); }
    try { ctx.play && ctx.play.emit && ctx.play.emit('sound', { on }); } catch (e) { /* nobody listening */ }
    return on;
  };
  const volume = () => { const o = ctx.play && ctx.play.save && ctx.play.save.options, v = o ? o.engineVolume : undefined; return typeof v === 'number' && v === v ? Math.max(0, Math.min(1, v)) : ENGINE_VOLUME; };
  if (ctx.play && ctx.play.on) ctx.play.on('smash', e => { if (graph && on) graph.smash(e && e.coins > 20 ? 1.3 : 1); });
  return {
    setOn, get on() { return on; },
    setVoice: (car, vmax) => { id = car; top = vmax; if (graph) graph.setVoice(id, top); },
    update: (dt, s, slide, quiet) => { if (!open) { open = true; const v = VOICES[id] || VOICES.hatch; if (wantsOn()) inTurnNow(...missing(v).map(n => () => loopOf(v, n)), () => noiseOf(48000)); go(); } /* the town is on screen: get the engine ready behind the title */
      if (graph && on) graph.update(dt, s, slide, quiet, volume()); },
    thump: (p) => { if (graph && on) graph.thump(p); },
    smash: (k) => { if (graph && on) graph.smash(k); },
    // what music.js shares: one context, one master (the sound on/off switch), and the engine bus under it
    shared: { get context() { const g = ensure(); return g ? g.ac : null; }, get master() { const g = ensure(); return g ? g.master : null; }, get engine() { const g = ensure(); return g ? g.engine : null; }, get on() { return on; }, setOn },
  };
};
