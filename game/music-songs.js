// The tunes. Every one is an original written for this game as note data: nothing here quotes or copies a show theme, a game, or a known song.
// A line is bars split by |. A note is name+octave, then :length in eighth notes (default 1), then ! for an accent or . for short.
// - is a rest and _ holds the note before it across a bar line. Every bar adds up to 8.
// Melodies, riffs, and horn lines are written out. Bass, drums, and chord parts are worked out from the chord chart by the rules below, the same way every time.

const STEP = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
export const pitch = s => { const m = /^([a-g])([#b]?)(\d)$/.exec(s); return m ? 12 * (+m[3] + 1) + STEP[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) : null; };
const KINDS = { '': [0, 4, 7], 6: [0, 4, 7, 9], 7: [0, 4, 7, 10], maj7: [0, 4, 7, 11], m: [0, 3, 7], m7: [0, 3, 7, 10], m6: [0, 3, 7, 9], dim: [0, 3, 6, 9] };
const chord = s => { const m = /^([A-G])([#b]?)(.*)$/.exec(s) || [], steps = KINDS[m[3]]; if (!steps) throw new Error('unknown chord ' + s); const root = (STEP[m[1].toLowerCase()] + (m[2] === '#' ? 1 : m[2] === 'b' ? 11 : 0)) % 12; return { name: s, root, steps, pcs: steps.map(x => (root + x) % 12) }; };
const mod = n => ((n % 12) + 12) % 12;
const near = (pc, ref) => { const n = ref + mod(pc - ref); return n - ref > 6 ? n - 12 : n; };
const rng = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hash = s => { let h = 7; for (const c of s) h = Math.imul(h, 31) + c.charCodeAt(0) | 0; return h; };

const parseLine = (text, problems, label, whole = true) => {
  let prev = null;
  return text.split('|').map((bar, bi) => { let pos = 0; const out = [];
    for (const tok of bar.trim().split(/\s+/)) { if (!tok) continue;
      const m = /^(_|-|[a-g][#b]?\d)(?::(\d*\.?\d+))?([!.]*)$/.exec(tok); if (!m) { problems.push(label + ': cannot read "' + tok + '"'); continue; }
      const len = m[2] ? +m[2] : 1;
      if (m[1] === '_') { if (prev) prev.len += len; else problems.push(label + ': a hold with nothing to hold'); }
      else if (m[1] === '-') prev = null;
      else out.push(prev = { pos, len, n: pitch(m[1]), acc: m[3].includes('!'), stac: m[3].includes('.') });
      pos += len; }
    if (whole && Math.abs(pos - 8) > 1e-6) problems.push(label + ' bar ' + (bi + 1) + ' adds up to ' + pos + ', not 8');
    return out; });
};

// how loose each player is: [spread, lag] in seconds
const LOOSE = { bass: [.006, .004], gtr: [.006, .001], organ: [.005, .002], brass: [.007, .003], vibes: [.006, .004], whistle: [.008, .008] };
const FILLS = {
  swing: [[[4, 'snare', .6], [5, 'snare', .45], [6, 'tomH', .65], [7, 'tomL', .75]], [[4, 'tomH', .6], [5, 'tomH', .5], [6, 'tomM', .65], [7, 'tomL', .75]], [[4, 'kick', .6], [5, 'snare', .5], [6, 'snare', .65], [7, 'snare', .85]]],
  shuffle: [[[4, 'tomM', .6], [5, 'tomM', .5], [6, 'snare', .75], [7, 'snare', .85]], [[4, 'snare', .6], [5, 'tomH', .6], [6, 'tomM', .7], [7, 'tomL', .8]]],
  surf: [[[4, 'snare', .6], [4.5, 'snare', .5], [5, 'tomH', .65], [5.5, 'tomH', .55], [6, 'tomM', .7], [6.5, 'tomM', .6], [7, 'tomL', .8], [7.5, 'tomL', .7]], [[4, 'snare', .5], [5, 'snare', .6], [6, 'snare', .7], [6.5, 'snare', .6], [7, 'snare', .85], [7.5, 'snare', .9]]],
  brush: [[[6, 'tap', .5], [7, 'tap', .6]]], bossa: [[[6, 'rim', .4], [7, 'rim', .5]]],
};
FILLS.chase = FILLS.surf;

export const buildSong = def => {
  const problems = [], rnd = rng(hash(def.name)), swing = def.swing ?? .5, secs = {};
  const sw = p => { const b = Math.floor(p / 2), f = p / 2 - b; return b + (f < .5 ? f * 2 * swing : swing + (f - .5) * 2 * (1 - swing)); };
  for (const [name, s] of Object.entries(def.sections)) {
    const chords = s.chords.split('|').map(b => b.trim().split(/\s+/).map(chord)), lines = [];
    const take = (notes, o) => { const bars = parseLine(notes, problems, def.name + '/' + name + '/' + o.by); if (bars.length !== chords.length) problems.push(`${def.name}/${name}/${o.by} has ${bars.length} bars, the chart has ${chords.length}`); lines.push({ ...o, bars }); };
    if (s.lead) take(s.lead, { by: s.by || def.lead || 'vibes', lead: true, vel: .8 });
    if (s.brass) take(s.brass, { by: 'brass', harm: true, vel: .78, lo: s.brassLo || 1 });
    for (const m of s.more || []) take(m.notes, { vel: .75, ...m });
    secs[name] = { chords, lines, feel: { ...def.feel, ...s.feel } };
  }
  const bars = []; let loopBar = 0;
  def.form.forEach((f, fi) => { const o = typeof f === 'string' ? { s: f } : f, sec = secs[o.s]; if (!sec) throw new Error('no section ' + o.s);
    if (fi === (def.loop || 0)) loopBar = bars.length;
    sec.chords.forEach((ch, i) => bars.push({ sec, o, i, name: o.s, part: fi, chords: ch.map((c, k) => ({ pos: k * 8 / ch.length, c })), first: i === 0, last: i === sec.chords.length - 1, events: [] })); });
  const N = bars.length, after = b => b + 1 < N ? b + 1 : loopBar;
  const chordAt = (b, pos) => { while (pos >= 8) { pos -= 8; b = after(b); } let c = bars[b].chords[0].c; for (const x of bars[b].chords) if (x.pos <= pos + 1e-6) c = x.c; return c; };
  const jit = part => { const [s, lag] = LOOSE[part] || [.003, 0]; return (rnd() + rnd() - 1) * s + lag; };
  // add one sound. pos and len are in eighths; o: { lo, hi (levels it plays at), stac, gate, late (seconds) }
  const add = (b, part, pos, len, n, v, o = {}) => bars[b].events.push({ t: sw(pos), d: o.stac ? Math.min(.3, sw(pos + len) - sw(pos)) : sw(pos + len * (o.gate || .93)) - sw(pos), i: part, n, v: Math.min(1, v * (.93 + rnd() * .14)), lo: o.lo || 1, hi: o.hi || 9, o: jit(part) + (o.late || 0), need: !!o.need });
  const hit = (b, name, pos, v, o) => add(b, name, pos, 1, 0, v, o);
  const voicing = (c, center, order) => order.map(k => near(c.root + (c.steps[k] ?? c.steps[0]), center)).sort((a, z) => a - z);
  const chordHit = (b, part, pos, len, c, center, v, o) => voicing(c, center, part === 'gtr' ? [1, 3, 2] : [1, 2, 3]).forEach((n, k) => add(b, part, pos, len, n, v, { ...o, late: (o?.late || 0) + (part === 'gtr' ? k * .009 : 0) }));
  const under = (top, c) => { const out = [top]; for (let n = top - 3, last = top; out.length < 3 && n > top - 14; n--) if (c.pcs.includes(mod(n)) && last - n >= 3) { out.push(n); last = n; } return out; };

  let low = 45;                                                 // the bass player's last note
  const inRange = n => { while (n < 38) n += 12; while (n > 55) n -= 12; return n; }; // kept up where it bounces and does not growl
  for (let b = 0; b < N; b++) {
    const bar = bars[b], F = bar.sec.feel, o = bar.o, lv = (k, d) => ({ lo: (F[k] || d)[0], hi: (F[k] || d)[1] });
    // ---- bass ----
    if (F.bass === 'walk') for (let beat = 0; beat < 4; beat++) {
      const pos = beat * 2, c = chordAt(b, pos), nx = chordAt(b, pos + 2), starts = beat === 0 || chordAt(b, pos - 2) !== c; let n;
      if (starts) n = near(c.root, 45);
      else if (nx !== c) { const to = near(nx.root, 45), r = rnd(); n = r < .15 ? to - 1 : r < .4 ? to + 2 : near(nx.root + 7, low); if (n === low) n = to + (n < to ? 1 : -1); }
      else { const up = low < 47 + (rnd() - .5) * 6, opts = c.steps.map(s => near(c.root + s, low + (up ? 4 : -4))).filter(x => x !== low && Math.abs(x - low) < 8); n = opts.length ? opts[Math.floor(rnd() * opts.length)] : near(c.root + 7, low); }
      n = inRange(n); add(b, 'bass', pos, 2, n, beat % 2 ? .82 : .74, { gate: .62 });
      if (rnd() < (def.swing > .64 ? .3 : .16) && beat % 2) add(b, 'bass', pos + 1, 1, rnd() < .5 ? n : inRange(near(c.root + 7, n)), .42, { stac: true });
      low = n;
    }
    else if (F.bass === 'two') { for (const half of [0, 4]) { const c = chordAt(b, half), root = inRange(near(c.root, 40)); add(b, 'bass', half, 3, half && chordAt(b, 0) === c ? inRange(near(c.root + 7, 43)) : root, .8, { gate: .55 }); } if (rnd() < .5) add(b, 'bass', 7, 1, inRange(near(chordAt(b, 8).root, 40) + (rnd() < .5 ? -1 : 2)), .5); }
    else if (F.bass === 'bounce') for (const p of [0, 2, 4, 6]) { const c = chordAt(b, p), root = inRange(near(c.root, 45)); add(b, 'bass', p, 1, p % 4 ? inRange(near(c.root + 7, 45)) : root, p % 4 ? .62 : .8, { gate: .7, ...lv('bassLv', [1, 9]) }); if (p === 6 && rnd() < .4) add(b, 'bass', 7, 1, inRange(near(c.root + 9, 45)), .5, { gate: .6 }); } // oom-pah
    else if (F.bass === 'surf') for (let p = 0; p < 8; p++) {
      const c = chordAt(b, p), nx = chordAt(b, 8), root = inRange(near(c.root, 40)), to = inRange(near(nx.root, 40)); let n = root;
      if (p === 4 && bar.i % 2) n = inRange(near(c.root + 7, 38)); if (p === 3 && bar.i % 4 === 1 && root < 44) n = root + 12;
      if (nx !== c && p === 6) n = to + (to > root ? -2 : 2); if (nx !== c && p === 7) n = to + (to > root ? -1 : 1);
      add(b, 'bass', p, 1, n, p % 2 ? .62 : p % 4 ? .72 : .84, { gate: .8, ...lv('bassLv', [1, 9]) });
    }
    else if (F.bass === 'bossa') { for (const half of [0, 4]) { const c = chordAt(b, half), root = inRange(near(c.root, 41)), fifth = inRange(near(c.root + 7, 41)); add(b, 'bass', half, 3, root, .7, { gate: .85 }); add(b, 'bass', half + 3, 1, half ? root : fifth, .5); } }

    // ---- drums ----
    const D = F.drums, fill = bar.last && FILLS[D] ? FILLS[D][Math.floor(rnd() * FILLS[D].length)] : null, cut = fill ? Math.min(...fill.map(x => x[0])) : 9;
    const dr = (name, pos, v, opt) => { if (pos < cut || name === 'chick') hit(b, name, pos, v, opt); };
    if (bar.first && b > 0 && (D === 'swing' || D === 'shuffle' || D === 'surf')) { hit(b, 'crash', 0, .55); hit(b, 'kick', 0, .7); }
    if (D === 'swing') {
      for (const [p, v] of [[0, .5], [2, .68], [3, .38], [4, .5], [6, .68], [7, .38]]) dr('ride', p, v);
      for (const p of [2, 6]) dr('chick', p, .5); for (const p of [0, 2, 4, 6]) dr('kick', p, .2);
      if (rnd() < .22) dr('kick', rnd() < .5 ? 5 : 7, .5); if (rnd() < .34) dr('snare', rnd() < .5 ? 3 : 7, .24); if (rnd() < .16) dr('snare', 5, .3);
      for (const p of [2, 6]) dr('tamb', p, .5, { lo: 2 }); for (let p = 0; p < 8; p++) dr('shake', p, p % 2 ? .5 : .3, { lo: 2 });
      for (const [p, n] of [[1, 'bongoH'], [3, 'bongoH'], [4, 'bongoL'], [7, 'bongoL']]) dr(n, p, .5, { lo: 2 });
    } else if (D === 'brush') {
      for (const p of [0, 2, 4, 6]) dr('swish', p, .5); for (const p of [2, 6]) { dr('tap', p, .5); dr('chick', p, .3); } if (rnd() < .5) dr('tap', rnd() < .5 ? 3 : 7, .3); for (const p of [0, 4]) dr('kick', p, .2);
    } else if (D === 'shuffle') {
      for (let p = 0; p < 8; p++) dr('hat', p, p % 2 ? .3 : .5); for (const p of [2, 6]) dr('snare', p, .8, { late: .004 }); dr('kick', 0, .8); dr('kick', 4, .7); if (rnd() < .45) dr('kick', rnd() < .5 ? 3 : 7, .5); if (rnd() < .2) dr('snare', 5, .22);
      for (const p of [2, 6]) { dr('tamb', p, .55, { lo: 2 }); dr('clap', p, .5, { lo: 2 }); } for (const [p, n] of [[1, 'bongoH'], [3, 'bongoL'], [5, 'bongoH'], [7, 'bongoH']]) dr(n, p, .45, { lo: 2 });
    } else if (D === 'surf') {
      for (let p = 0; p < 8; p++) dr('ride', p, p % 2 ? .3 : .46); dr('kick', 0, .85); dr('kick', 4, .8); if (bar.i % 2) dr('kick', 5, .5); dr('snare', 2, .8); dr('snare', 3, .45); dr('snare', 6, .82);
      for (let p = 0; p < 8; p++) dr('tamb', p, p % 2 ? .5 : .3, { lo: 2 }); for (const p of [2, 6]) dr('clap', p, .45, { lo: 2 });
    } else if (D === 'bossa') {
      for (const p of bar.i % 2 ? [2, 5] : [0, 3, 6]) dr('rim', p, .4); for (let p = 0; p < 8; p++) dr('shake', p, p % 2 ? .3 : .42); for (const [p, v] of [[0, .28], [3, .16], [4, .26], [7, .16]]) dr('kick', p, v); for (const p of [2, 6]) dr('chick', p, .22);
    } else if (D === 'chase') {
      for (let p = 0; p < 8; p++) { dr('hat', p, p % 2 ? .3 : .5, { hi: 3 }); dr('ride', p, p % 2 ? .32 : .5, { lo: 4 }); dr('tamb', p, p % 2 ? .5 : .3, { lo: 5 }); }
      dr('kick', 0, .7, { hi: 1 }); dr('kick', 4, .6, { hi: 1 });
      dr('kick', 0, .9, { lo: 2 }); dr('kick', 3, .5, { lo: 2 }); dr('kick', 4, .85, { lo: 2 }); dr('snare', 2, .8, { lo: 2 }); dr('snare', 6, .84, { lo: 2 }); dr('snare', 3, .4, { lo: 3 }); dr('snare', 7, .4, { lo: 4 });
      for (const p of [2, 6]) dr('kick', p, .6, { lo: 5 }); for (const p of [0, 4]) dr('bell', p, .5, { lo: 5 });
      if (bar.first) hit(b, 'crash', 0, .55, { lo: 2 }); else if (bar.i % 4 === 0) hit(b, 'crash', 0, .45, { lo: 4 });
      if (bar.i % 4 === 3 && !fill) for (const [p, n] of [[6, 'tomM'], [6.5, 'tomM'], [7, 'tomL'], [7.5, 'tomL']]) hit(b, n, p, .6, { lo: 4 });
    }
    if (fill) for (const [p, n, v] of fill) hit(b, n, p, v, { lo: D === 'chase' ? 2 : 1 });

    // ---- chords: guitar ----
    const cl = lv('compLv', [1, 9]);
    if (F.comp === 'chop') for (const p of [2, 6]) chordHit(b, 'gtr', p, 1, chordAt(b, p), 57, .5, { stac: true, ...cl });
    else if (F.comp === 'charleston') for (const [p, len] of [[[0, 1.5], [3, 1]], [[3, 1], [6, 1]], [[2, 1], [5, 1]], [[0, 1], [3, 1], [7, 1]]][Math.floor(rnd() * 4)]) chordHit(b, 'gtr', p, len, chordAt(b, p === 7 ? 8 : p), 57, p === 7 ? .5 : .44, { stac: len === 1, ...cl });
    else if (F.comp === 'strum') for (const [p, v] of [[0, .5], [2, .46], [3, .3], [4, .5], [6, .46], [7, .3]]) chordHit(b, 'gtr', p, 1, chordAt(b, p), 59, v, { gate: .7, ...cl });
    else if (F.comp === 'mute') for (let p = 0; p < 8; p++) { const c = chordAt(b, p), r = near(c.root, 45); add(b, 'gtr', p, 1, r, p % 4 ? .4 : .55, { stac: true, gate: .25, ...cl }); if (p % 2 === 0) add(b, 'gtr', p, 1, r + 7, .36, { stac: true, ...cl }); }
    // ---- chords: organ ----
    const ol = lv('organLv', [1, 9]), og = F.organ;
    if (og === 'pad') bar.chords.forEach((x, k) => chordHit(b, 'organ', x.pos, (bar.chords[k + 1]?.pos ?? 8) - x.pos, x.c, 62, .26, { gate: .97, ...ol }));
    if (og === 'chops' || (og === 'pad' && def.mission)) for (const p of [3, 7]) chordHit(b, 'organ', p, 1, chordAt(b, p === 7 ? 8 : p), 65, .46, { stac: true, ...(og === 'pad' ? { lo: 2 } : ol) });
    if (og === 'skank') for (const p of [1, 3, 5, 7]) chordHit(b, 'organ', p, 1, chordAt(b, p), 64, .46, { stac: true, ...ol });

    // ---- written lines ----
    let hornsBusy = false;
    for (const L of bar.sec.lines) {
      const by = L.lead && o.lead ? o.lead : L.by, shift = (L.lead && o.oct || 0) + (L.oct || 0), tags = { lo: L.lo, hi: L.hi };
      for (const x of L.bars[bar.i] || []) {
        const v = L.vel * (x.acc ? 1.2 : 1) * (x.pos % 2 ? .92 : 1), opt = { ...tags, stac: x.stac, need: !!L.lead };
        if (L.harm) { hornsBusy ||= x.pos >= 5; under(x.n + shift, chordAt(b, x.pos)).forEach((n, k) => add(b, 'brass', x.pos, x.len, n, v * (k ? .8 : 1), opt)); }
        else add(b, by, x.pos, x.len, x.n + shift, v, opt);
        if (L.lead && o.dbl) add(b, o.dbl, x.pos, x.len, x.n + shift + (o.dblOct || 0), v * .7, opt);
      }
    }
    // ---- mission layer: horn punches that push into the next bar ----
    if (def.mission && !hornsBusy && bar.i % 2 === 1 && F.drums !== 'none') { const c = chordAt(b, 8); under(near(c.root + c.steps[rnd() < .5 ? 1 : 2], 76), c).forEach((n, k) => add(b, 'brass', 7, 1, n, k ? .56 : .7, { stac: true, lo: 2 })); }
    bar.events.sort((a, z) => a.t - z.t);
  }
  return { id: def.id, name: def.name, bpm: def.bpm, swing, key: def.key, gain: def.gain ?? 1, bars: bars.map(b => ({ name: b.name, part: b.part, i: b.i, first: b.first, chords: b.chords.map(x => x.c.name), pcs: b.chords.map(x => ({ pos: x.pos, pcs: x.c.pcs })), events: b.events })), loopBar, problems };
};

const SONGS = {
  // 1. medium swing in B flat. Vibraphone tune, horns answer, twangy guitar takes the bridge, whistle solo.
  strut: { name: 'Cul-de-Sac Strut', bpm: 132, swing: .64, key: 10, mission: true, feel: { bass: 'walk', drums: 'swing', comp: 'charleston', organ: 'pad' }, lead: 'vibes',
    sections: {
      intro: { chords: 'Bb6 | Bb6 | Cm7 | F7', feel: { bass: 'two', comp: 'chop' }, brass: 'bb4. -:2 bb4. -:4 | -:8 | c5. -:2 c5. -:4 | -:2 f5. - a5. - c6:2!' },
      A: { chords: 'Bb6 | G7 | Cm7 | F7 | Bb6 | Bb7 | Eb6 Ebm6 | Bb6 F7',
        lead: '- d5 bb4. g5:2 f5 d5:2 | b4:2 - d5 f5 e5:3 | - eb5 c5. bb5:2 g5 eb5:2 | c5:2 - eb5 g5 f5:3 | - d5 bb4. g5:2 bb5 d6:2 | c6:2 - bb5 ab5 f5:3 | g5 bb5 c6 eb6:2 c6 gb5:2 | f5:3 -:5',
        brass: '-:8 | -:2 d5. -:5 | -:8 | -:2 c5. -:5 | -:8 | -:2 d5. -:5 | -:8 | -:3 f5. - a5. c6:2!' },
      A2: { chords: 'Bb6 | G7 | Cm7 | F7 | Bb6 | Bb7 | Eb6 Edim | Bb6',
        lead: '- d5 bb4. g5:2 f5 d5:2 | b4:2 - d5 f5 e5:3 | - eb5 c5. bb5:2 g5 eb5:2 | c5:2 - eb5 g5 f5:3 | - d5 bb4. g5:2 bb5 d6:2 | c6:2 - bb5 ab5 f5:3 | g5 bb5 c6 eb6:2 db6 bb5:2 | bb5:3 - f5. bb5. -:2',
        brass: '-:8 | -:2 d5. -:5 | -:8 | -:2 c5. -:5 | -:8 | -:2 d5. -:5 | -:8 | bb5:3! - f5. bb5. -:2' },
      B: { chords: 'Eb6 | Eb6 | Bb6 | Bb6 | C7 | C7 | F7 | F7', by: 'gtr', feel: { comp: 'chop' },
        lead: 'eb4:2 g4 bb4 c5:2 bb4 g4 | c5:3 bb4:2 -:3 | d4:2 f4 g4 bb4:2 g4 f4 | g4:3 f4:2 -:3 | e4:2 g4 bb4 c5:2 d5 e5 | g5:3 e5:2 -:3 | f5. - eb5. - c5. - a4. - | f4:2 a4 c5 eb5:2 f5. -',
        brass: '-:8 | -:5 g5. bb5. - | -:8 | -:5 f5. d5. - | -:8 | -:5 bb5. g5. - | - a5. - g5. - eb5. - c5. | -:8' },
      solo: { chords: 'Bb6 | G7 | Cm7 | F7 | Bb6 | Bb7 | Eb6 Ebm6 | Bb6 F7', by: 'whistle',
        lead: 'bb5:2 - g5 f5 d5 f5 g5 | ab5 g5 f5 d5 b4:2 - d5 | eb5:2 - g5 bb5 g5 eb5 d5 | c5 eb5 f5 a5 c6:3 - | d6 - d6 bb5 g5:2 f5 d5 | f5 ab5 bb5 d6 c6:2 ab5 f5 | g5:2 bb5 g5 gb5:2 bb5 gb5 | f5:4 - c5 d5 eb5' },
      turn: { chords: 'Bb6 G7 | Cm7 F7 | Dm7 G7 | Cm7 F7',
        lead: 'd5. - d5 f5:2 - b4 d5 | eb5. - eb5 g5:2 - a4 c5 | f5. - f5 a5:2 - b4 d5 | eb5:2 c5 eb5 f5:2! -:2',
        brass: 'd5. - d5 f5:2 - b4 d5 | eb5. - eb5 g5:2 - a4 c5 | f5. - f5 a5:2 - b4 d5 | eb5:2 c5 eb5 f5:2! -:2' },
    },
    form: ['intro', 'A', 'A2', 'B', { s: 'A', dbl: 'whistle' }, 'solo', { s: 'B', lead: 'organ', oct: 12 }, { s: 'A2', dbl: 'gtr', dblOct: -12 }, 'turn'], loop: 1 },

  // 2. shuffle in G on a twelve-bar frame. Low twangy guitar tune, whistle bridge, organ solo.
  sprinkler: { name: 'Sprinkler Shuffle', bpm: 118, swing: .66, key: 7, mission: true, feel: { bass: 'walk', drums: 'shuffle', comp: 'chop', organ: 'pad' }, lead: 'gtr',
    sections: {
      intro: { chords: 'G6 | G6 | Am7 | D7', feel: { bass: 'two', organ: 'none' },
        lead: 'g3. - d4. - e4. - d4. - | g3. - d4. - e4 g4 e4 d4 | a3. - e4. - g4. - e4. - | d4:2 f#4 a4 c5:2 d5. -', brass: '-:8 | -:8 | -:8 | -:6 d5:2!' },
      A: { chords: 'G6 | C7 | G6 | G7 | C7 | C#dim | G6 | E7 | Am7 | D7 | G6 E7 | Am7 D7',
        lead: '-:2 b3 d4 e4:3 d4 | e4:2 - c4 e4 g4:2 e4 | d4:3 b3 g3:2 -:2 | -:2 b3 d4 f4:3 d4 | e4:2 - g4 bb4 g4:2 e4 | g4:2 e4 c#4 e4:3 - | d4:2 - b3 d4 g4:2 b4 | g#4:3 e4 d4:2 b3:2 | c4:2 - e4 g4 a4:2 g4 | f#4:3 d4 c4:2 a3:2 | g3 b3 d4 e4:2 g#4 b4:2 | a4:2 e4 c4 d4:2. -:2',
        brass: '-:8 | -:5 e5. g5. - | -:8 | -:5 d5. f5. - | -:8 | -:5 e5. g5. - | -:8 | -:5 d5. e5. - | -:8 | -:5 c5. d5. - | -:8 | -:4 d5. - f#5:2!' },
      B: { chords: 'C6 | Cm6 | G6 | E7 | A7 | A7 | Am7 | D7', by: 'whistle', feel: { comp: 'charleston' },
        lead: 'e5:4 g5:2 a5:2 | g5:3 eb5 c5:4 | d5:4 e5:2 g5:2 | g#5:3 e5 b4:4 | c#5:2 e5:2 g5:2 a5:2 | b5:3 a5 e5:4 | c5:2 e5 g5 a5:2 c6:2 | a5:3 f#5 d5:2 -:2' },
      solo: { chords: 'G6 | C7 | G6 | G7 | C7 | C#dim | G6 | E7 | Am7 | D7 | G6 E7 | Am7 D7', by: 'organ', feel: { organ: 'none' },
        lead: 'd5 e5 g5 e5 d5 b4 g4:2 | bb4:2 - g4 bb4 c5 e5 g5 | e5:2 d5 b4 d5:3 - | f5 d5 b4 g4 f4:2 - g4 | e4 g4 bb4 c5 e5:2 c5 bb4 | g4 bb4 c#5 e5 g5:3 - | g5. - g5 e5 d5 b4 d5 e5 | g#5:2 b5 g#5 e5 d5 b4:2 | c5 e5 g5 a5 c6:2 a5 g5 | f#5 a5 c6 a5 f#5 d5 c5:2 | b4 d5 g5 b5:2 g#5 e5:2 | c5 e5 a5:2 f#5:2 d5. -',
        brass: '-:8 | -:8 | -:8 | -:5 d5. f5. - | -:8 | -:8 | -:8 | -:5 d5. e5. - | -:8 | -:8 | -:8 | -:4 d5. - f#5:2!' },
      tag: { chords: 'G6 E7 | Am7 D7 | G6 C7 | G6 D7',
        lead: 'b3 d4 g4:2 g#4 b4 e4:2 | c4 e4 a4:2 f#4 a4 d4:2 | b3 d4 g4:2 bb4 g4 e4:2 | d4:3 - d4. - d4:2!',
        brass: 'b4 d5 g5:2 g#5 b5 e5:2 | c5 e5 a5:2 f#5 a5 d5:2 | b4 d5 g5:2 bb5 g5 e5:2 | d5:3 - d5. - d5:2!' },
    },
    form: ['intro', 'A', { s: 'A', dbl: 'vibes', dblOct: 12 }, 'B', 'A', 'solo', { s: 'B', lead: 'vibes' }, { s: 'A', dbl: 'organ', dblOct: 12 }, 'tag'], loop: 1 },

  // 3. straight-eighth surf in A. Bright guitar tune, vibraphone bridge, low-string guitar break.
  sunday: { name: 'Sunday Driver', bpm: 150, swing: .5, key: 9, mission: true, feel: { bass: 'surf', drums: 'surf', comp: 'strum', organ: 'pad' }, lead: 'gtr',
    sections: {
      intro: { chords: 'A | A | D | E', feel: { comp: 'mute' }, lead: 'a4:2 - a4 c#5:2 e5:2 | a5:4 -:4 | d5:2 - d5 f#5:2 a5:2 | b5:4 g#5:2 e5. -', brass: '-:8 | -:5 a5. a5. - | -:8 | -:5 e5. g#5. b5!' },
      A: { chords: 'A | A | F#m | F#m | D | E | A | E',
        lead: 'e5:3 c#5 - a4 c#5 e5 | b5:2 a5 e5:3 -:2 | c#5:3 a4 - f#4 a4 c#5 | g#5:2 f#5 c#5:3 -:2 | f#5:3 d5 - a4 d5 f#5 | g#5:2 a5 g#5:2 e5 b4:2 | a5:3 e5 - c#5 e5 a5 | g#5:2 e5 b4:2 -:3',
        brass: '-:8 | -:6 c#5. e5. | -:8 | -:6 a4. c#5. | -:8 | -:8 | -:8 | -:5 e5. g#5. b5.' },
      B: { chords: 'F#m | C#m | D | A | F#m | C#m | D | E', by: 'vibes', feel: { comp: 'mute' },
        lead: 'a5:2 f#5:2 c#5:2 f#5:2 | g#5:3 e5 c#5:4 | f#5:2 d5:2 a4:2 d5:2 | e5:3 c#5 a4:4 | a5:2 f#5 a5 c#6:2 a5 f#5 | g#5:2 e5 g#5 b5:2 g#5 e5 | f#5 a5 d6:2 c#6 a5 f#5:2 | e5:2 g#5:2 b5:2 e6. -' },
      solo: { chords: 'A | A | F#m | F#m | D | E | A | E', feel: { comp: 'none', organ: 'skank' },
        lead: 'a2 a2 c#3 e3 f#3 e3 c#3 e3 | a3:2 g3 e3 c#3 e3 a2:2 | f#2 f#2 a2 c#3 e3 c#3 a2 c#3 | f#3:2 e3 c#3 a2 c#3 f#2:2 | d3 d3 f#3 a3 b3 a3 f#3 a3 | e3 e3 g#3 b3 d4 b3 g#3 b3 | a3 c#4 e4 a4:2 e4 c#4 a3 | e3:2 g#3 b3 e4:2! -:2',
        brass: '-:8 | -:6 e5. a5. | -:8 | -:6 c#5. f#5. | -:8 | -:8 | -:8 | -:4 e5. - g#5:2!' },
      turn: { chords: 'D | E | A F#m | D E',
        lead: 'f#5 d5 a4 d5 f#5 d5 a5:2 | g#5 e5 b4 e5 g#5 e5 b5:2 | a5:2 e5 c#5 a5:2 f#5 c#5 | d5 f#5 a5 d6 e6:2! -:2',
        brass: '-:6 a5:2 | -:6 b5:2 | a5:2 -:2 a5:2 -:2 | d5 f#5 a5 d6 e6:2! -:2' },
    },
    form: ['intro', 'A', { s: 'A', dbl: 'organ' }, 'B', 'A', 'solo', { s: 'B', lead: 'whistle' }, { s: 'A', dbl: 'vibes' }, 'turn'], loop: 1 },

  // The chase, a silly caper in D major. One star is bass, hat, and a ticking guitar. Each star adds a layer: riff and full drums, organ, horns, then a high wail and bells.
  chase: { name: 'Blue Lights', bpm: 164, swing: .5, key: 2, feel: { bass: 'bounce', drums: 'chase', comp: 'mute', compLv: [1, 1], organ: 'skank', organLv: [3, 9] },
    sections: {
      C1: { chords: 'D6 | D6 | Bm7 | A7 | D6 | D6 | G6 | A7', brassLo: 4,
        brass: '-:8 | -:5 f#5. a5:2! | -:8 | -:5 e5. g5:2! | -:8 | -:5 a5. d6:2! | -:8 | a5. - a5. - a5:2! -:2',
        more: [{ by: 'gtr', lo: 2, vel: .85, notes: 'd3:2 a3 d4 - c#4 a3 f#3 | g3 a3 - f#3 d3:2 - a2 | b2:2 f#3 b3 - a3 f#3 d3 | e3 g3 - e3 c#3:2 - a2 | d3:2 a3 d4 - c#4 a3 f#3 | g3 a3 - c#4 d4:2 - d3 | g2:2 d3 g3 - f#3 d3 b2 | a2 c#3 e3 g3 a3:2! -:2' },
          { by: 'organ', lo: 5, vel: .7, notes: 'a5:8 | _:4 f#5:2 g5:2 | f#5:6 d5:2 | e5:6 -:2 | a5:6 c#6:2 | d6:4 c#6:2 a5:2 | b5:6 g5:2 | a5:4 -:4' },
          { by: 'vibes', lo: 5, vel: .7, notes: 'a5:8 | _:4 f#5:2 g5:2 | f#5:6 d5:2 | e5:6 -:2 | a5:6 c#6:2 | d6:4 c#6:2 a5:2 | b5:6 g5:2 | a5:4 -:4' }] },
      C2: { chords: 'G6 | G6 | D6 | D6 | Bm7 | Bm7 | A7 | A7', brassLo: 4,
        brass: '-:8 | -:5 d5. g5:2! | -:8 | -:5 f#5. a5:2! | -:8 | -:5 f#5. b5:2! | e5:4 g5:4 | a5:2 c#6:2! -:4',
        more: [{ by: 'gtr', lo: 2, vel: .85, notes: 'g2:2 d3 g3 - f#3 d3 b2 | c#3 d3 - b2 g2:2 - d3 | d3:2 a3 d4 - c#4 a3 f#3 | g3 a3 - f#3 d3:2 - a2 | b2:2 f#3 b3 - a3 f#3 d3 | d3 f#3 - d3 b2:2 - b2 | a2:2 e3 a3 - g3 e3 c#3 | a2 c#3 e3 g3 a3:2! -:2' },
          { by: 'organ', lo: 5, vel: .7, notes: 'd6:6 b5:2 | g5:6 -:2 | f#5:4 a5:4 | d6:6 -:2 | f#6:4 d6:2 b5:2 | d6:6 -:2 | c#6:4 e6:4 | a5:4 -:4' },
          { by: 'vibes', lo: 5, vel: .7, notes: 'd6:6 b5:2 | g5:6 -:2 | f#5:4 a5:4 | d6:6 -:2 | f#6:4 d6:2 b5:2 | d6:6 -:2 | c#6:4 e6:4 | a5:4 -:4' }] },
    },
    form: ['C1', 'C2'], loop: 0 },

  // Title screen: bright swing in E flat. Vibraphone and guitar in octaves, horns answer, whistle bridge.
  title: { name: 'Welcome to the Block', bpm: 144, swing: .63, key: 3, feel: { bass: 'walk', drums: 'swing', comp: 'charleston', organ: 'pad' }, lead: 'vibes',
    sections: {
      intro: { chords: 'Eb6 | Eb6 | Fm7 | Bb7', feel: { bass: 'two', comp: 'chop' }, brass: 'eb5. -:2 eb5. -:2 eb5. - | -:8 | f5. -:2 f5. -:2 f5. - | -:2 f5. - ab5. - bb5:2!' },
      A: { chords: 'Eb6 | Cm7 | Fm7 | Bb7 | Gm7 | C7 | Fm7 Bb7 | Eb6 Bb7',
        lead: 'eb5. - g5:2 f5. - bb5:2 | c6:3 g5:3 -:2 | f5. - ab5:2 g5. - c6:2 | d6:3 bb5:3 -:2 | g5. - bb5:2 a5. - d6:2 | e6:3 c6:3 -:2 | ab5 c6 eb6:2 d6 bb5 ab5:2 | g5:3 -:5',
        brass: '-:8 | -:6 eb5. g5. | -:8 | -:6 d5. f5. | -:8 | -:6 e5. g5. | -:8 | -:3 bb4. d5. f5. ab5:2!' },
      A2: { chords: 'Eb6 | Cm7 | Fm7 | Bb7 | Gm7 | C7 | Fm7 Bb7 | Eb6',
        lead: 'eb5. - g5:2 f5. - bb5:2 | c6:3 g5:3 -:2 | f5. - ab5:2 g5. - c6:2 | d6:3 bb5:3 -:2 | g5. - bb5:2 a5. - d6:2 | e6:3 c6:3 -:2 | ab5 c6 eb6:2 f6 d6 bb5:2 | eb6:3 - bb5. eb6. -:2',
        brass: '-:8 | -:6 eb5. g5. | -:8 | -:6 d5. f5. | -:8 | -:6 e5. g5. | -:8 | eb5:3! - bb4. eb5. -:2' },
      B: { chords: 'Ab6 | Adim | Eb6 | C7 | Fm7 | Fm7 | Bb7 | Bb7', by: 'whistle', feel: { comp: 'chop' },
        lead: 'c6:4 ab5:2 f5:2 | eb5:3 gb5 a5:4 | bb5:4 g5:2 eb5:2 | e5:3 g5 bb5:4 | ab5:2 c6:2 eb6:2 c6:2 | ab5:3 f5 c5:4 | d5 f5 ab5 bb5 d6:2 c6 bb5 | ab5:2 f5:2 d5:2. -:2',
        brass: '-:8 | -:8 | -:8 | -:8 | -:8 | -:5 ab4. c5. - | -:8 | -:6 bb4. d5.' },
    },
    form: ['intro', { s: 'A', dbl: 'gtr', dblOct: -12 }, { s: 'A2', dbl: 'gtr', dblOct: -12 }, 'B', { s: 'A2', dbl: 'gtr', dblOct: -12 }], loop: 1 },

  // The race: fast, straight eighths in E minor. Twangy guitar up front, organ in the middle, a low-string break. The last lap adds claps and horn punches.
  race: { name: 'Checkered Past', bpm: 178, swing: .5, key: 4, mission: true, feel: { bass: 'surf', drums: 'surf', comp: 'mute', organ: 'pad' }, lead: 'gtr',
    sections: {
      intro: { chords: 'Em | Em | C | B7', lead: 'e3 e3 g3 e3 a3 e3 g3 b3 | e3 e3 g3 e3 bb3 a3 g3 d3 | c3 c3 e3 c3 g3 e3 g3 c4 | b2 b2 d#3 f#3 a3 f#3 b3:2!', brass: '-:8 | -:6 e5. g5. | -:8 | -:4 b4. d#5. f#5:2!' },
      A: { chords: 'Em | Em | G | D | Em | C | Am | B7',
        lead: 'e5:2 e5. g5 - e5 b5:2 | a5 g5 e5:2 - d5 e5:2 | g5:2 g5. b5 - g5 d6:2 | a5:2 f#5 d5 a4:2 d5 f#5 | e5:2 e5. g5 - e5 b5:2 | c6:2 b5 g5 e5:2 g5 c6 | a5 c6 e6:2 c6 a5 e5:2 | f#5:2 a5 b5 d#6:2! b5. -',
        brass: '-:8 | -:6 b4. e5. | -:8 | -:6 a4. d5. | -:8 | -:6 g4. c5. | -:8 | -:5 f#5. a5. b5!' },
      B: { chords: 'C | D | Em | Em | Am | C | D | B7', by: 'organ', feel: { comp: 'strum', organ: 'none' },
        lead: 'g5:3 e5:3 c5:2 | a5:3 f#5:3 d5:2 | b5:4 a5:2 g5:2 | e5:6 -:2 | c6:3 a5:3 e5:2 | g5:3 c6:3 e6:2 | d6:3 a5:3 f#5:2 | b5:4 d#6:2 f#6. -',
        brass: '-:8 | -:5 d5. f#5. - | -:8 | -:4 e5. - g5. b5. | -:8 | -:5 e5. g5. - | -:8 | b4. - d#5. - f#5. - a5:2!' },
      low: { chords: 'Em | Em | G | G | C | C | B7 | B7', feel: { comp: 'none', organ: 'skank' },
        lead: 'e3 e3 g3 e3 a3 g3 e3 d3 | e3:2 b3 a3 g3 e3 d3 b2 | g2 g3 b3 g3 d4 b3 g3 d3 | g3:2 d4 b3 a3 g3 d3 b2 | c3 e3 g3 c4 e4 c4 g3 e3 | c3:2 g3 a3 c4:2 g3 e3 | b2 d#3 f#3 b3 a3 f#3 d#3 f#3 | b3 c#4 d#4 f#4 b4:2! -:2',
        brass: '-:8 | -:6 e5. b5. | -:8 | -:6 d5. g5. | -:8 | -:6 e5. g5. | -:8 | -:4 f#5. - b5:2!' },
    },
    form: ['intro', 'A', { s: 'A', dbl: 'vibes' }, 'B', 'A', 'low', { s: 'B', lead: 'whistle' }, { s: 'A', dbl: 'organ' }], loop: 1 },

  // Under a question card: a soft, slow vamp in F that leaves room to think.
  think: { name: 'Mull It Over', bpm: 92, swing: .5, key: 5, feel: { bass: 'bossa', drums: 'bossa', comp: 'none', organ: 'pad' }, lead: 'vibes',
    sections: {
      V: { chords: 'Fmaj7 | Dm7 | Gm7 | C7 | Fmaj7 | Dm7 | Gm7 C7 | Fmaj7', lead: 'a4:3 c5:3 e5:2 | -:2 f5:2 d5:4 | bb4:3 d5:3 f5:2 | -:2 e5:2 c5:4 | a4:3 c5:3 g5:2 | -:2 f5:2 a5:4 | g5:2 d5:2 e5:2 bb4:2 | a4:6 -:2' },
      U: { chords: 'Bbmaj7 | Am7 | Gm7 | C7 | Bbmaj7 | Am7 D7 | Gm7 C7 | F6', lead: 'd5:3 f5:3 a5:2 | -:2 g5:2 e5:4 | d5:3 f5:3 bb5:2 | -:2 g5:2 e5:4 | d5:3 f5:3 a5:2 | g5:2 e5:2 f#5:2 d5:2 | f5:2 d5:2 e5:2 c5:2 | c5:6 -:2' },
    },
    form: ['V', 'U'], loop: 0 },
};
export const ROAM = ['strut', 'sprinkler', 'sunday'];
export const IDS = Object.keys(SONGS);
const built = new Map();
export const song = id => { if (!built.has(id)) built.set(id, buildSong({ id, ...SONGS[id] })); return built.get(id); };

// Short stings, written in C and moved to the key of the song that is playing. Times are eighths at the sting's own speed.
const STINGS = {
  right: { bpm: 176, chord: 'C6', vibes: 'e6:.5 a6:.5 g6:.5 c7:2.5', brass: '-:1.5 g5:2!', drums: [[1.5, 'bell', .6]] },
  wrong: { bpm: 150, gtr: 'gb3 c3:3', horn: 'gb3 c3:2', drums: [[0, 'tomL', .7], [1, 'kick', .8]] },
  won: { bpm: 160, chord: 'C6', brass: 'c5:.5 d5:.5 e5 g5:.5 a5:.5 d6 c6:3!', vibes: '-:4 e6:.5 g6:.5 c7:2', bass: 'c2 g2 c2 g2 c3:3', drums: [[0, 'snare', .5], [.5, 'snare', .5], [1, 'snare', .55], [1.5, 'snare', .6], [2, 'snare', .6], [2.5, 'snare', .7], [3, 'snare', .75], [3.5, 'snare', .85], [4, 'crash', .7], [4, 'kick', .9]] },
  failed: { bpm: 132, horn: 'g4:1.5 eb4:1.5 c4:1.5 f#3:4', vibes: 'g4:1.5 eb4:1.5 c4:1.5 f#3:4', drums: [[0, 'tomH', .6], [1.5, 'tomM', .6], [3, 'tomL', .7], [4.5, 'kick', .8]] },
  tape: { bpm: 176, vibes: 'e6:.5 g6:.5 a6:.5 c7:.5 e7:3', whistle: '-:2 e6:2.5', drums: [[2, 'bell', .5], [0, 'shake', .5], [.5, 'shake', .5], [1, 'shake', .5], [1.5, 'shake', .5]] },
  car: { bpm: 168, chord: 'C6', gtr: 'e3:.5 g3:.5 a3:.5 c4:.5 d4:.5 e4:3', brass: '-:2.5 e5:2!', drums: [[2.5, 'crash', .6], [2.5, 'kick', .9]] },
  busted: { bpm: 150, horn: 'c4. c4. gb3:3', drums: [[0, 'snare', .8], [1, 'snare', .8], [2, 'kick', .9], [2, 'tomL', .8]] },
  start: { bpm: 168, chord: 'C6', brass: '-:2 g5. - c6:2!', drums: [[0, 'snare', .6], [.5, 'snare', .7], [1, 'tomH', .7], [1.5, 'tomM', .75], [2, 'crash', .6], [2, 'kick', .9]] },
};
export const STING_IDS = Object.keys(STINGS);
const stung = new Map();
// sting(id) returns { secs, events: [{ t, d (seconds), i, n, v }] }
export const sting = id => {
  if (stung.has(id)) return stung.get(id);
  const S = STINGS[id], e8 = 30 / S.bpm, events = [], c = S.chord ? chord(S.chord) : null; let secs = 0;
  for (const part of ['vibes', 'brass', 'horn', 'gtr', 'bass', 'whistle']) for (const x of S[part] ? parseLine(S[part], [], id, false)[0] : []) {
    const tops = part === 'brass' && c ? [x.n, ...c.pcs.map(p => near(p, x.n - 6)).filter(n => n < x.n - 2).sort((a, z) => z - a).slice(0, 2)] : [x.n];
    tops.forEach((n, k) => events.push({ t: x.pos * e8 + k * .004, d: (x.stac ? Math.min(.6, x.len) : x.len) * e8, i: part === 'horn' ? 'brass' : part, n, v: (x.acc ? .95 : .8) * (k ? .8 : 1) }));
    secs = Math.max(secs, (x.pos + x.len) * e8); }
  for (const [p, n, v] of S.drums || []) events.push({ t: p * e8, d: .2, i: n, n: 0, v });
  events.sort((a, z) => a.t - z.t);
  const out = { secs, events }; stung.set(id, out); return out;
};
