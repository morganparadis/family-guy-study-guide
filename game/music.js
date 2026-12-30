// The soundtrack: original tunes played live by a synthesized band (music-synth.js) from note data (music-songs.js).
// Free roam rotates three songs. A mission plays the same song faster with more players. A race has its own tune from the countdown on, and its last lap adds players. Police stars bring the chase tune, one layer per star.
// A question card gets a quiet vamp, the title screen has its own theme, and answers, missions, tapes, and new cars get short stings.
// Songs change on a beat with a cross-fade. Notes are scheduled a third of a second ahead by a timer, so a slow frame never makes the band stumble.
// Options: ctx.play.save.options.music (on unless false) and .musicVolume (0 to 1, default MUSIC_VOLUME). The sound switch (V) silences it too. N turns the music on and off, Shift+N skips to the next song.
import { makeSynth, makeStock } from './music-synth.js';
import { inTurn, inTurnNow } from './car-audio.js';
import { song, sting, ROAM, IDS, STING_IDS } from './music-songs.js';

export const MUSIC_VOLUME = .25;
const RACES = new Set(['race', 'cup', 'friends-race']), AHEAD = .32, EVERY = 45;
const LEVEL = { title: 1, think: .6, chase: 1, roam: .9, mission: 1, race: 1 };

// one song playing into one deck. t0 is when its current bar starts.
const makePlayer = (s, deck, t0, bar = 0, level = 1, mul = 1) => ({ s, deck, t0, bar, i: 0, level, mul, wantLevel: level, wantMul: mul, beat: 60 / (s.bpm * mul), stop: Infinity, onBar: null });
// schedule everything that starts before `until`. Returns true when the song reached its end and onEnd asked to stop there.
const run = (synth, p, now, until, onEnd) => {
  for (;;) {
    const ev = p.s.bars[p.bar].events;
    while (p.i < ev.length) { const e = ev[p.i], t = p.t0 + e.t * p.beat + e.o; if (t >= until) return false; p.i++; if (t < p.stop && e.lo <= p.level && e.hi >= p.level) synth.play(e.i, t > now ? t : now, e.n, e.d * p.beat, e.v, p.deck, e.need); }
    const end = p.t0 + 4 * p.beat; if (end >= until || end >= p.stop) return false;
    p.t0 = end; p.i = 0; p.bar++; let done = false;
    if (p.bar >= p.s.bars.length) { p.bar = p.s.loopBar; done = !!onEnd; }
    if (p.onBar) p.onBar(p, end);
    p.level = p.wantLevel; p.mul = p.wantMul; p.beat = 60 / (p.s.bpm * p.mul);
    if (done) return true;
  }
};
const fold = key => key > 6 ? key - 12 : key;
const playSting = (synth, id, t, key, deck) => { const s = sting(id); for (const e of s.events) synth.play(e.i, t + e.t, e.n ? e.n + key : 0, e.d, e.v, deck, true); return s.secs; };

export const buildMusic = ctx => {
  const play = ctx.play, opts = play.save.options ||= {}, hud = ctx.look?.hud;
  let ac = null, synth = null, own = false, outG = null, duckG = null, tone = null, decks = [], deckN = 0, stingDeck = null;
  let cur = null, old = null, timer = 0, touched = false, lock = 0, roam = Math.floor(Math.random() * ROAM.length), starsEv = 0, duck = 1, duckSet = 1, outSet = -1, toneSet = 0, lastSting = '', lastStingAt = -9, mode = 'roam';
  let on = opts.music !== false, volume = typeof opts.musicVolume === 'number' ? Math.min(1, Math.max(0, opts.musicVolume)) : MUSIC_VOLUME;
  const saved = new Map(), want = { id: '', level: 1, mul: 1 };
  const starGetter = () => { const c = ctx.cops; return c && Object.getOwnPropertyDescriptor(c, 'stars')?.get ? c.stars | 0 : starsEv; };
  const choose = () => {
    const scr = ctx.menu?.screen, tr = ctx.trivia, stars = Math.min(5, starGetter());
    want.level = 1; want.mul = 1;
    if (scr === 'title') { want.id = mode = 'title'; return; }
    if (tr?.cardOpen || scr === 'question') { want.id = mode = 'think'; return; }
    if (stars > 0) { want.id = mode = 'chase'; want.level = stars; want.mul = 1 + .02 * (stars - 1); return; }
    if (RACES.has(play.busy)) { want.id = mode = 'race'; const r = play.busy === 'race' ? ctx.races?.run : null; if (r && r.prog > r.c.goal - Math.max(r.c.laps > 1 ? r.c.lap : 0, r.c.goal * .25)) { want.level = 2; want.mul = 1.05; } return; }
    const busy = !!(play.busy || ctx.missions?.active);
    want.id = ROAM[roam]; mode = busy ? 'mission' : 'roam'; if (busy) { want.level = 2; want.mul = 1.1; }
  };
  // start song `id` at time `at` on a fresh deck and let the one playing fade out from there
  const change = (id, at, slow, fromTop) => {
    const s = song(id), deck = decks[deckN = (deckN + 1) % decks.length], now = ac.currentTime;
    if (cur) { saved.set(cur.s.id, cur.bar); cur.stop = at; cur.deck.fade(0, Math.max(at, now), slow ? 1.2 : .35); old = cur; }
    deck.set(s.gain, now);
    cur = makePlayer(s, deck, at, !fromTop && ROAM.includes(id) && saved.has(id) ? saved.get(id) : 0, want.level, want.mul);
    lock = at + 1.3;
  };
  const soundOn = () => own || ctx.car?.audio?.on !== false;
  const tick = () => {
    if (!synth || !on || document.hidden || !soundOn()) return;
    if (ac.state !== 'running') { ac.resume?.().catch?.(() => {}); return; }
    const now = ac.currentTime; choose();
    if (cur && cur.t0 + 4 * cur.beat < now - .2) { cur.t0 = now + .1; cur.i = 0; old = null; }       // fell far behind (tab was asleep): pick the bar up again
    if (!cur) change(want.id, now + .1, false, true);
    else if (want.id !== cur.s.id) {
      if (now > lock) { const k = Math.max(0, Math.ceil((now + .07 - cur.t0) / cur.beat)); change(want.id, cur.t0 + k * cur.beat, false, false); }   // on the next beat
    } else { cur.wantLevel = want.level; cur.wantMul = want.mul; }
    if (old) { run(synth, old, now, now + AHEAD); if (now > old.stop + 1.5) old = null; }
    if (run(synth, cur, now, now + AHEAD, ROAM.includes(cur.s.id) ? () => true : null)) {             // a roam song ended: bring on the next one at the bar line
      roam = (roam + 1) % ROAM.length; choose(); const at = cur.t0; cur.bar = 0; change(want.id, at, true, true);
      run(synth, cur, now, now + AHEAD);
    }
    const soft = !!hud?.paused && mode !== 'title' && mode !== 'think', g = volume ** 1.5 * LEVEL[mode] * (soft ? .5 : 1), f = soft ? 1300 : 20000;
    if (g !== outSet) outG.gain.setTargetAtTime(outSet = g, now, .12);
    if (f !== toneSet) tone.frequency.setTargetAtTime(toneSet = f, now, .15);
    const d = soft ? 1 : duck; if (Math.abs(d - duckSet) > .015) duckG.gain.setTargetAtTime(duckSet = d, now, .25);
  };
  // The drums, strings, and room are made ahead of time, a piece at a time, starting while the title is up. What the first songs need comes first.
  let stock = null, starting = false;
  const ready = (sr, then) => {
    if (stock?.sr !== sr) stock = makeStock(sr); const k = stock, had = new Set(), line = then ? inTurnNow : inTurn;
    const parts = id => song(id).bars.flatMap(b => b.events).filter(e => !k.has(e.i, e.n) && !had.has(e.i + e.n) && had.add(e.i + e.n)).map(e => () => k.make(e.i, e.n));
    const first = ['title', ROAM[roam]], rest = ['think', 'chase', 'race', ...ROAM.filter(id => id !== ROAM[roam])];
    line(() => k.room(), () => k.hiss(), ...first.map(id => () => song(id)), () => { line(...first.flatMap(parts), ...(then ? [then] : [])); inTurn(...rest.map(id => () => song(id)), () => inTurn(...rest.flatMap(parts), ...STING_IDS.flatMap(id => sting(id).events).filter(e => !k.has(e.i, e.n)).map(e => () => k.make(e.i, e.n)))); });
  };
  if (on && opts.sound !== false) ready(48000); // nearly every sound device runs at this rate, and start() checks
  const start = () => {
    if (synth || starting || !on || !touched) return; starting = true;
    const shared = ctx.car?.audio?.context; ready(shared?.sampleRate || stock?.sr || 48000, () => setTimeout(() => { starting = false; begin(); }, 120)); // the press itself may start a drive, so the band sets up a moment after it
  };
  const begin = () => {
    if (synth || !on) return;
    try {
      const shared = ctx.car?.audio?.context || ctx.car?.fx?.context;
      own = !(shared && typeof shared.createGain === 'function'); ac = own ? new (window.AudioContext || window.webkitAudioContext)() : shared;
      synth = makeSynth(ac, stock?.sr === ac.sampleRate ? stock : undefined); tone = ac.createBiquadFilter(); tone.type = 'lowpass'; tone.frequency.value = toneSet = 20000; outG = ac.createGain(); outG.gain.value = 0; duckG = ac.createGain();
      synth.out.connect(tone); tone.connect(outG); outG.connect(duckG); duckG.connect((!own && ctx.car?.audio?.master) || ac.destination); // under the sound switch
      decks = [synth.makeDeck(), synth.makeDeck(), synth.makeDeck()]; stingDeck = synth.makeDeck();
      timer = setInterval(tick, EVERY); tick();
    } catch (e) { console.warn('music is not running:', e.message); synth = null; on = false; }
  };
  const quiet = () => { if (!synth) return; outSet = -1; outG.gain.setTargetAtTime(0, ac.currentTime, .04); if (own) setTimeout(() => { if ((!on || document.hidden) && ac.state === 'running') ac.suspend(); }, 250); };
  const stingNow = id => {
    if (!synth || !on || document.hidden || !soundOn() || ac.state !== 'running') return;
    const now = ac.currentTime; if (id === lastSting && now - lastStingAt < .25) return;
    lastSting = id; lastStingAt = now; playSting(synth, id, now + .02, fold(cur ? cur.s.key : 0), stingDeck);
  };
  const api = {
    // engine loudness is the only thing read every frame; everything else runs on the timer, which keeps going while the game is paused
    update(dt, state) { const p = ctx.car?.physics?.s; duck = (ctx.car?.audio?.on ?? ctx.car?.fx?.soundOn) ? 1 - .2 * Math.min(1, (p?.throttle || 0) * .6 + Math.abs(state?.speed || 0) / 45 * .5) : 1; },
    get on() { return on; }, get volume() { return volume; }, get song() { return cur ? cur.s.name : ''; }, get mode() { return mode; }, get playing() { return !!synth && on && ac.state === 'running'; },
    get stats() { return synth ? { played: synth.played, dropped: synth.dropped, bar: cur?.bar, level: cur?.level, shared: !own, time: ac.currentTime } : null; },
    setOn(v) { on = !!v; opts.music = on; play.keep(); if (on) { synth ? tick() : start(); } else quiet(); return on; },
    setVolume(v) { volume = Math.min(1, Math.max(0, +v || 0)); opts.musicVolume = volume; play.keep(); return volume; },
    next() { roam = (roam + 1) % ROAM.length; saved.delete(ROAM[roam]); return song(ROAM[roam]).name; },
    sting: stingNow, songs: IDS, stings: STING_IDS,
  };
  const wake = () => { if (touched) return; touched = true; start(); };
  for (const type of ['pointerdown', 'keydown', 'touchend']) addEventListener(type, wake, { capture: true, passive: true });
  addEventListener('keydown', e => {
    if (e.code !== 'KeyN' || e.repeat || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName) || e.target?.isContentEditable) return;
    if (e.shiftKey && on) { hud?.message?.('Next song: ' + api.next()); return; }
    if (touched && !soundOn()) { opts.sound = true; ctx.car?.setSound?.(true); api.setOn(true); } else api.setOn(!on); hud?.message?.(on ? 'Music on' : 'Music off');
  });
  document.addEventListener('visibilitychange', () => { if (!synth) return; if (document.hidden) quiet(); else if (on) { if (own) ac.resume(); tick(); } });
  play.on('answer', d => stingNow(d.right ? 'right' : 'wrong'));
  play.on('mission-start', () => stingNow('start'));
  play.on('mission-end', d => stingNow(d.won ? 'won' : 'failed'));
  play.on('daily-end', () => stingNow('won'));
  play.on('tape', () => stingNow('tape'));
  play.on('car', () => stingNow('car'));
  play.on('stars', d => { starsEv = d?.n | 0; });
  play.on('busted', () => { starsEv = 0; stingNow('busted'); });
  play.on('options', o => { if (typeof o?.musicVolume === 'number' && o.musicVolume !== volume) api.setVolume(o.musicVolume); if (typeof o?.music === 'boolean' && o.music !== on) api.setOn(o.music); });
  return api;
};

// ---- testing: render a song or a sting to a buffer without playing it ----
// plan: [[bar count, level, speed]] is played in order; with no plan the whole song plays once and runs `extra` bars past its loop point.
export const renderSong = async (id, { plan, extra = 6, level = 1, mul = 1, sr = 44100, tail = 2 } = {}) => {
  const s = song(id), steps = plan || [[s.bars.length + extra, level, mul]], bars = []; let t = .1, total = 0;
  for (const [n, lv, m] of steps) { for (let k = 0; k < n; k++) { bars.push({ t, level: lv, mul: m }); t += 240 / (s.bpm * m); } total += n; }
  const oc = new OfflineAudioContext(2, Math.ceil((t + tail) * sr), sr), synth = makeSynth(oc), deck = synth.makeDeck(); deck.set(s.gain, 0); synth.out.connect(oc.destination);
  const p = makePlayer(s, deck, .1, 0, steps[0][1], steps[0][2]); let n = 0; const marks = [{ t: .1, bar: 0, name: s.bars[0].name }];
  p.stop = t; p.onBar = (q, at) => { n++; marks.push({ t: at, bar: q.bar, name: s.bars[q.bar].name }); if (bars[n]) { q.wantLevel = bars[n].level; q.wantMul = bars[n].mul; } };
  if (bars[1]) { p.wantLevel = bars[1].level; p.wantMul = bars[1].mul; }
  const hop = 1; run(synth, p, 0, AHEAD + hop);                              // schedule a little at a time, the way the live game does
  for (let x = hop; x < t; x += hop) oc.suspend(x).then(() => { run(synth, p, x, x + AHEAD + hop); oc.resume(); });
  const buffer = await oc.startRendering();
  return { buffer, marks, end: t, played: synth.played, dropped: synth.dropped, song: s };
};
export const renderSting = async (id, sr = 44100) => {
  const s = sting(id), oc = new OfflineAudioContext(2, Math.ceil((s.secs + 2.2) * sr), sr), synth = makeSynth(oc), deck = synth.makeDeck(); synth.out.connect(oc.destination);
  playSting(synth, id, .05, 0, deck);
  return { buffer: await oc.startRendering(), secs: s.secs };
};
