// The band: every instrument is built from math in Web Audio. No recordings and no sample files.
// makeSynth(ac) works on a live AudioContext and on an OfflineAudioContext (used to test and to render WAV files).
// Drums and plucked strings are computed once into buffers; brass, organ, vibraphone, and whistle are oscillators with envelopes.

const TAU = Math.PI * 2;
const hz = m => 440 * 2 ** ((m - 69) / 12);
export const DRUMS = ['kick', 'snare', 'tap', 'swish', 'hat', 'chick', 'open', 'ride', 'bell', 'crash', 'tomH', 'tomM', 'tomL', 'rim', 'tamb', 'shake', 'bongoH', 'bongoL', 'clap'];
export const PARTS = ['bass', 'gtr', 'organ', 'brass', 'vibes', 'whistle', 'dC', 'dL', 'dR'];
const DRUM_BUS = { kick: 'dC', snare: 'dC', tap: 'dC', swish: 'dC', tomH: 'dL', tomM: 'dC', tomL: 'dR', rim: 'dC', clap: 'dC', hat: 'dL', chick: 'dL', open: 'dL', shake: 'dL', tamb: 'dL', ride: 'dR', bell: 'dR', crash: 'dR', bongoH: 'dR', bongoL: 'dR' };
const DRUM_GAIN = { kick: .85, snare: .62, tap: .36, swish: .26, hat: .42, chick: .4, open: .3, ride: .34, bell: .3, crash: .34, tomH: .6, tomM: .65, tomL: .7, rim: .55, tamb: .3, shake: .28, bongoH: .42, bongoL: .46, clap: .4 };

// Everything that is worked out once and kept: drum hits, plucked strings, the room. It needs no sound device, so the game makes it
// ahead of time, piece by piece, and hands it to makeSynth.
export const makeStock = sr => {
  let seed = 20261223;
  const rnd = () => (seed = seed * 1664525 + 1013904223 >>> 0) / 4294967296, noise = () => rnd() * 2 - 1;
  const pole = fc => 1 - Math.exp(-TAU * fc / sr);
  // fill(seconds, (t, i) => sample) makes a one-channel buffer and levels its peak
  const fill = (secs, fn, peak = .9) => {
    const n = Math.ceil(secs * sr), b = new AudioBuffer({ length: n, sampleRate: sr }), d = b.getChannelData(0); let top = 0;
    for (let i = 0; i < n; i++) { d[i] = fn(i / sr, i); if (Math.abs(d[i]) > top) top = Math.abs(d[i]); }
    const fade = Math.min(n, Math.floor(sr * .01));
    for (let i = 0; i < fade; i++) d[n - 1 - i] *= i / fade;         // never end on a step
    if (top > 0) for (let i = 0; i < n; i++) d[i] *= peak / top;
    return b;
  };
  // filtered noise makers keep their own state
  const lowN = fc => { const a = pole(fc); let y = 0; return () => (y += a * (noise() - y)); };
  const highN = fc => { const a = pole(fc); let y = 0; return () => { const x = noise(); y += a * (x - y); return x - y; }; };
  const bandN = (lo, hi) => { const a = pole(lo), b = pole(hi); let y = 0, z = 0; return () => { const x = noise(); y += a * (x - y); z += b * (x - y - z); return z; }; };
  const ex = (t, tc) => Math.exp(-t / tc);
  const metal = (freqs, tilt) => { const ph = freqs.map(() => rnd() * TAU); return (t, tc) => { let s = 0; for (let k = 0; k < freqs.length; k++) s += Math.sin(TAU * freqs[k] * t + ph[k]) * Math.exp(-t * (1 + k * tilt) / tc) / (1 + k * .35); return s; }; };

  // ---- drum kit, made on first use ----
  const kit = {};
  const DRUM = {
    kick: () => { const click = lowN(3000); let ph = 0; return fill(.5, t => { ph += TAU * (62 + 105 * ex(t, .03)) / sr; return Math.sin(ph) * ex(t, .12) + click() * ex(t, .004) * .5; }); },
    snare: () => { const n = highN(1700), b = bandN(900, 5200); return fill(.4, t => (Math.sin(TAU * 188 * t) * .55 + Math.sin(TAU * 331 * t) * .32) * ex(t, .055) + n() * ex(t, .1) * .55 + b() * ex(t, .16) * .5); },
    tap: () => { const b = bandN(1500, 7000); return fill(.22, t => b() * ex(t, .04) + Math.sin(TAU * 210 * t) * ex(t, .03) * .12); },
    swish: () => { const b = bandN(2200, 6500); return fill(.5, t => b() * (t < .1 ? (t / .1) ** 1.5 : ex(t - .1, .11))); },
    hat: () => { const n = highN(7500), m = metal([3110, 4520, 5430, 6790, 8120, 9340], .2); return fill(.14, t => (n() + m(t, .03) * .5) * ex(t, .026)); },
    chick: () => { const b = bandN(3200, 9000), m = metal([3420, 4810, 6130, 7790], .2); return fill(.2, t => (b() + m(t, .05) * .4) * Math.min(1, t / .003) * ex(t, .045)); },
    open: () => { const n = highN(6500), m = metal([3110, 4520, 5430, 6790, 8120, 9340], .1); return fill(.6, t => (n() + m(t, .3) * .6) * ex(t, .2)); },
    ride: () => { const m = metal([418, 737, 1049, 1571, 2213, 3137, 4271, 5333, 6823, 8117], .22), ping = highN(6000), wash = highN(7800); return fill(1.5, t => m(t, 1.1) * .7 + ping() * ex(t, .025) * .5 + wash() * ex(t, .45) * .1); },
    bell: () => { const m = metal([737, 1049, 1571, 2213, 418, 3137, 4271], .15), ping = highN(5000); return fill(1.3, t => m(t, .8) + ping() * ex(t, .015) * .25); },
    crash: () => { const n = highN(2600), m = metal([1330, 2147, 2870, 3559, 4423, 5371, 6529, 7411, 8623, 9871], .05); return fill(2, t => (n() * .8 + m(t, 1.2) * .5) * Math.min(1, t / .003) * ex(t, .65)); },
    tomH: () => DRUM.tom(196), tomM: () => DRUM.tom(147), tomL: () => DRUM.tom(104),
    tom: f => { const click = lowN(2500); let ph = 0; return fill(.5, t => { ph += TAU * f * (1 + .5 * ex(t, .045)) / sr; return Math.sin(ph) * ex(t, .19) + click() * ex(t, .006) * .4; }); },
    rim: () => { const c = bandN(1200, 5000); return fill(.12, t => Math.sin(TAU * 1710 * t) * ex(t, .012) * .5 + Math.sin(TAU * 823 * t) * ex(t, .02) * .6 + c() * ex(t, .004)); },
    tamb: () => { const n = highN(6200), m = metal([5210, 6830, 7950, 9120, 10400], .1); return fill(.3, t => (n() + m(t, .1) * .6) * (1 + .5 * Math.sin(TAU * 58 * t)) * Math.min(1, t / .002) * ex(t, .065)); },
    shake: () => { const b = bandN(4200, 9500); return fill(.16, t => b() * (t < .018 ? t / .018 : ex(t - .018, .035))); },
    bongoH: () => DRUM.bongo(392), bongoL: () => DRUM.bongo(277),
    bongo: f => { const click = bandN(900, 4000); let ph = 0; return fill(.3, t => { ph += TAU * f * (1 + .12 * ex(t, .02)) / sr; return Math.sin(ph) * ex(t, .075) + click() * ex(t, .005) * .5; }); },
    clap: () => { const b = bandN(900, 2600); return fill(.3, t => b() * (ex(t, .008) + (t > .011 ? ex(t - .011, .008) : 0) + (t > .023 ? ex(t - .023, .09) : 0))); },
  };
  const drumBuf = name => kit[name] ||= DRUM[name]();

  // ---- plucked string (Karplus-Strong): a burst of noise goes round a delay the length of one wave, losing a little each lap ----
  const strings = new Map();
  const STRING = { gtr: { secs: 1.8, bright: .75, pick: .13, t60: [2.6, 1.3], sub: 0 }, bass: { secs: 1.1, bright: .38, pick: .22, t60: [1, .7], sub: .12 } };
  const pluck = (kind, m) => {
    const key = kind + m; let got = strings.get(key); if (got) return got;
    const S = STRING[kind], f = hz(m), k = Math.min(1, Math.max(0, (m - 40) / 48)), s = .5 - .3 * k;   // high strings lose less brightness per lap
    const N = Math.max(2, Math.round(sr / f - s)), real = sr / (N + s), rho = Math.exp(-6.91 / ((S.t60[0] + (S.t60[1] - S.t60[0]) * k) * real));
    const n = Math.ceil(S.secs * sr), b = new AudioBuffer({ length: n, sampleRate: sr }), d = b.getChannelData(0), a = S.bright, hit = new Float32Array(N), at = Math.max(1, Math.round(N * S.pick));
    let y = 0, mean = 0;
    for (let i = 0; i < N; i++) { y += a * (noise() - y); hit[i] = y; }
    for (let i = 0; i < N; i++) { d[i] = hit[i] - .9 * hit[(i - at + N) % N]; mean += d[i]; }       // where the pick lands shapes the tone
    mean /= N; for (let i = 0; i < N; i++) d[i] -= mean;
    d[N] = rho * d[0]; for (let i = N + 1; i < n; i++) d[i] = rho * ((1 - s) * d[i - N] + s * d[i - N - 1]);
    let top = 0; for (let i = 0; i < n; i++) { if (S.sub) d[i] += S.sub * .5 * Math.sin(TAU * real * i / sr) * Math.exp(-i / sr / .3) * Math.min(1, i / (sr * .004)); if (Math.abs(d[i]) > top) top = Math.abs(d[i]); }
    const fade = Math.floor(sr * .03); for (let i = 0; i < n; i++) d[i] *= .9 / top * (i > n - fade ? (n - i) / fade : 1);
    got = { b, rate: f / real }; strings.set(key, got); return got;
  };

  // ---- the echo of a small room, and the breath of the whistle ----
  let echo = null, breath = null;
  const room = () => { if (echo) return echo;
    const n = Math.floor(sr * .95), b = new AudioBuffer({ numberOfChannels: 2, length: n, sampleRate: sr });
    for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch), a = pole(5200); let y = 0, e = 0;
      for (let i = Math.floor(sr * .012); i < n; i++) { const t = i / sr; y += a * (noise() - y); d[i] = y * Math.exp(-t / .21) * Math.min(1, t / .03); }
      for (const [ms, g] of [[7, .5], [13, -.4], [19, .34], [29, -.28], [37, .22], [43, .16]]) d[Math.floor(sr * (ms + ch * 2.3) / 1000)] += g * .12;
      for (let i = 0; i < n; i++) e += d[i] * d[i]; e = Math.sqrt(e); for (let i = 0; i < n; i++) d[i] *= .7 / e; }
    return echo = b; };
  const hiss = () => breath ||= fill(1.5, () => noise(), .9);

  return { sr, rnd, room, hiss, drum: drumBuf, pluck,
    has: (part, m) => part in DRUM ? part in kit : !(part in STRING) || strings.has(part + m),
    make(part, m) { if (part in DRUM) drumBuf(part); else if (part in STRING) pluck(part, m); } };
};

export const makeSynth = (ac, stock = makeStock(ac.sampleRate)) => {
  const { rnd, pluck, drum: drumBuf } = stock;
  // ---- mixer: a strip per part, a small room, bus compressor, limiter, soft clip ----
  const node = (make, set) => { const n = make.call(ac); if (set) set(n); return n; };
  const gain = v => node(ac.createGain, g => { g.gain.value = v; });
  const filter = (type, f, q = .7, db = 0) => node(ac.createBiquadFilter, b => { b.type = type; b.frequency.value = f; b.Q.value = q; b.gain.value = db; });
  const lfo = (rate, depth, to) => { const o = node(ac.createOscillator, x => { x.frequency.value = rate; }), g = gain(depth); o.connect(g); g.connect(to); o.start(); return g; };
  const mix = gain(1), wet = gain(1);
  const room = node(ac.createConvolver, c => { c.normalize = false; c.buffer = stock.room(); });
  wet.connect(room); room.connect(mix);
  const strips = {};
  const strip = (name, level, pan, send, chain = []) => {
    const input = gain(1), out = gain(level), p = node(ac.createStereoPanner, x => { x.pan.value = pan; }); let at = input;
    for (const n of chain) { at.connect(n); at = n; }
    at.connect(out); out.connect(p); p.connect(mix);
    if (send) { const s = gain(send); out.connect(s); s.connect(wet); }
    return strips[name] = { input, out };
  };
  strip('bass', .44, 0, .03, [filter('highpass', 85), filter('peaking', 420, .8, 2), filter('lowpass', 2600)]);
  const trem = gain(1); lfo(5.3, .1, trem.gain);
  const slap = node(ac.createDelay, d => { d.delayTime.value = .105; }), slapG = gain(.16);
  strip('gtr', .5, -.28, .26, [filter('highpass', 130), filter('peaking', 2300, 1.1, 6), filter('lowpass', 6500), trem]);
  strips.gtr.out.connect(slap); slap.connect(slapG); slapG.connect(wet); slapG.connect(mix);       // slapback: the twang echo
  const drive = node(ac.createWaveShaper, w => { const c = new Float32Array(1025); for (let i = 0; i < 1025; i++) { const x = i / 512 - 1; c[i] = Math.tanh(x * 1.6) / Math.tanh(1.6); } w.curve = c; });
  const spin = gain(1); lfo(6.3, .13, spin.gain);
  const wobble = node(ac.createDelay, d => { d.delayTime.value = .005; }); lfo(6.3, .0006, wobble.delayTime);      // a turning speaker: pitch and loudness sway together
  strip('organ', .4, .3, .2, [drive, filter('lowpass', 4200), wobble, spin]);
  strip('brass', .5, .16, .24, [filter('peaking', 1250, 1, 4), filter('highshelf', 6000, .7, -6)]);
  const vibTrem = gain(1); lfo(4.6, .22, vibTrem.gain);
  strip('vibes', .62, -.12, .34, [vibTrem]);
  strip('whistle', .4, .08, .38, [filter('lowpass', 7000)]);
  strip('dC', .8, 0, .1); strip('dL', .8, -.32, .16); strip('dR', .8, .32, .2);
  const organWave = ac.createPeriodicWave(new Float32Array([0, 0, 0, 0, 0, 0, 0, 0, 0]), new Float32Array([0, 1, .75, .55, .28, 0, .2, 0, .14]));
  const brassVib = gain(1); lfo(5.4, 5, brassVib);              // cents, shared by the section
  const whistleVib = gain(1); lfo(5.7, 14, whistleVib);
  const hiss = stock.hiss();

  const out = gain(1);
  const squeeze = node(ac.createDynamicsCompressor, c => { c.threshold.value = -20; c.knee.value = 12; c.ratio.value = 3; c.attack.value = .012; c.release.value = .2; });
  const limit = node(ac.createDynamicsCompressor, c => { c.threshold.value = -5; c.knee.value = 0; c.ratio.value = 20; c.attack.value = .001; c.release.value = .07; });
  const clip = node(ac.createWaveShaper, w => { const c = new Float32Array(4097); for (let i = 0; i < 4097; i++) { const x = i / 2048 - 1, a = Math.abs(x); c[i] = Math.sign(x) * (a < .7 ? a : .7 + .25 * Math.tanh((a - .7) / .25)); } w.curve = c; });
  const trim = gain(.62);                                        // the compressors add make-up gain; this brings the band back to a sane level
  mix.connect(filter('highpass', 40)).connect(squeeze).connect(trim).connect(limit).connect(clip).connect(out);

  // a deck is one song's way into the mixer, so two songs can cross-fade
  const makeDeck = () => {
    const g = {}; for (const p of PARTS) { g[p] = gain(1); g[p].connect(strips[p].input); }
    return { g, level: 1,
      set(v, t) { this.level = v; for (const p of PARTS) { g[p].gain.cancelScheduledValues(t); g[p].gain.setValueAtTime(v, t); } },
      fade(v, t, secs) { for (const p of PARTS) { const a = g[p].gain; a.cancelScheduledValues(t); a.setValueAtTime(this.level, t); a.linearRampToValueAtTime(v, t + secs); } this.level = v; } };
  };

  // ---- voices ----
  const CAP = 44, ends = new Float64Array(64); let slot = 0, dropped = 0, played = 0;
  const room4 = (t, until, need) => { let n = 0; for (let i = 0; i < 64; i++) if (ends[i] > t) n++; if (n >= (need ? CAP : CAP - 10)) { dropped++; return false; } ends[slot] = until; slot = slot + 1 & 63; played++; return true; };
  const VOICE = {
    bass(t, m, dur, v, to) { const s = pluck('bass', m), src = ac.createBufferSource(), g = ac.createGain(); src.buffer = s.b; src.playbackRate.value = s.rate;
      g.gain.setValueAtTime(v, t); g.gain.setTargetAtTime(0, t + dur, .05); src.connect(g); g.connect(to); src.start(t); src.stop(t + dur + .4); },
    gtr(t, m, dur, v, to) { const s = pluck('gtr', m), src = ac.createBufferSource(), g = ac.createGain(); src.buffer = s.b; src.playbackRate.value = s.rate;
      g.gain.setValueAtTime(v, t); g.gain.setTargetAtTime(0, t + dur, dur < .12 ? .018 : .07); src.connect(g); g.connect(to); src.start(t); src.stop(t + dur + .5); },
    brass(t, m, dur, v, to) { const f = hz(m), lp = ac.createBiquadFilter(), g = ac.createGain(), end = t + dur + .22; lp.type = 'lowpass'; lp.Q.value = 1.6;
      lp.frequency.setValueAtTime(f * 1.1, t); lp.frequency.linearRampToValueAtTime(Math.min(9000, f * (2.6 + 5 * v)), t + .035); lp.frequency.setTargetAtTime(f * (1.7 + 2.6 * v), t + .035, .09);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * .3, t + .016); g.gain.setTargetAtTime(v * .24, t + .016, .1); g.gain.setTargetAtTime(0, t + dur, .03);
      for (const cents of [-6, 7]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.setValueAtTime(cents - 45, t); o.detune.linearRampToValueAtTime(cents, t + .05); if (dur > .3) brassVib.connect(o.detune); o.connect(lp); o.start(t); o.stop(end); }
      lp.connect(g); g.connect(to); },
    organ(t, m, dur, v, to) { const o = ac.createOscillator(), g = ac.createGain(); o.setPeriodicWave(organWave); o.frequency.value = hz(m);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * .2, t + .006); g.gain.setTargetAtTime(0, t + dur, .022); o.connect(g); g.connect(to); o.start(t); o.stop(t + dur + .16); },
    vibes(t, m, dur, v, to) { const f = hz(m), o = ac.createOscillator(), o4 = ac.createOscillator(), g4 = ac.createGain(), g = ac.createGain(), ring = Math.max(dur, .32), end = t + ring + .9; o.frequency.value = f; o4.frequency.value = f * 4;
      g4.gain.setValueAtTime(.3 * v + .08, t); g4.gain.setTargetAtTime(0, t, .11);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * .42, t + .003); g.gain.setTargetAtTime(0, t + .003, m > 76 ? .55 : .8); g.gain.setTargetAtTime(0, t + ring, .16);
      o.connect(g); o4.connect(g4); g4.connect(g); g.connect(to); o.start(t); o4.start(t); o.stop(end); o4.stop(end); },
    whistle(t, m, dur, v, to) { const f = hz(m), o = ac.createOscillator(), g = ac.createGain(), air = ac.createBufferSource(), bp = ac.createBiquadFilter(), ag = ac.createGain(), end = t + dur + .3; o.frequency.value = f;
      o.detune.setValueAtTime(-70, t); o.detune.linearRampToValueAtTime(0, t + .06); whistleVib.connect(o.detune);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * .3, t + .035); g.gain.setTargetAtTime(0, t + dur, .05);
      air.buffer = hiss; air.loop = true; bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = 9; ag.gain.value = .5;
      o.connect(g); air.connect(bp); bp.connect(ag); ag.connect(g); g.connect(to); o.start(t); o.stop(end); air.start(t, rnd()); air.stop(end); },
  };
  const LASTS = { bass: .3, gtr: .35, brass: .12, organ: .08, vibes: .5, whistle: .15 };

  return {
    out, makeDeck, strips, hz,
    get dropped() { return dropped; }, get played() { return played; },
    // play one note or drum hit. part: an instrument or drum name, t: context time, m: MIDI note, dur: seconds, v: 0..1, need: keep it even when voices run short
    play(part, t, m, dur, v, deck, need) {
      if (VOICE[part]) { if (room4(t, t + dur + LASTS[part], need)) VOICE[part](t, m, dur, v, deck.g[part]); return; }
      const b = drumBuf(part); if (!b || !room4(t, t + Math.min(.35, b.duration), need)) return;
      const src = ac.createBufferSource(), g = ac.createGain(); src.buffer = b; if (m) src.playbackRate.value = m; g.gain.value = v * DRUM_GAIN[part]; src.connect(g); g.connect(deck.g[DRUM_BUS[part]]); src.start(t);
    },
    warm(parts) { for (const p of parts) if (DRUMS.includes(p)) drumBuf(p); },   // build buffers before they are needed
    warmNote(kind, m) { pluck(kind, m); },
  };
};
