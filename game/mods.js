// Paint, plates, and horns: what coins buy between cars. Right answers unlock each one, then coins pay for it.
// A few are prizes for holiday questions instead: they come from the rows of holidays.js, cost nothing, and have `event` in place of a price.
// One has `prize` instead: what to do for it, in words (the hot seat gives it, see hotseat-run.js).
// Everything here is ours: the names are nods for fans, and every horn is a sound made up in code.
import { EVENTS } from './holidays.js';
const gifts = kind => EVENTS.filter(e => e.gift.kind === kind).map(e => ({ ...e.gift, event: e }));
export const PAINTS = [
  { id: 'stock', name: 'Factory paint' },
  { id: 'clam', name: 'Clam Green', color: '#1f8a4c', trim: '#0f4a28', level: 2, right: 5, price: 80 },
  { id: 'brewery', name: 'Brewery Amber', color: '#e08a12', trim: '#7a4708', level: 2, right: 10, price: 100 },
  { id: 'harbor', name: 'Harbor Blue', color: '#1565c0', trim: '#0b3566', level: 2, right: 15, price: 120 },
  { id: 'whip', name: 'Whip White', color: '#f7f4ea', trim: '#8a8f99', level: 3, right: 10, price: 160 },
  { id: 'bird', name: 'Bird Yellow', color: '#ffd60a', trim: '#8f7500', level: 3, right: 20, price: 200 },
  { id: 'petoria', name: 'Petoria Purple', color: '#6a35c9', trim: '#371a6b', level: 3, right: 30, price: 240 },
  { id: 'giggity', name: 'Giggity Pink', color: '#ff4f9a', trim: '#8f2a5c', level: 4, right: 15, price: 320 },
  { id: 'conway', name: 'Conway Black', color: '#17181c', trim: '#3c4048', level: 4, right: 25, price: 400 },
  { id: 'gold', name: 'Season Finale Gold', color: '#d4a017', trim: '#6e5208', level: 5, right: 15, price: 700 },
  ...gifts('paint'),
];
export const PLATES = [
  { id: 'stock', name: 'Factory plate' },
  { id: 'quahog', name: 'QUAHOG', text: 'QUAHOG', level: 2, right: 5, price: 40 },
  { id: 'road', name: 'ROADTO', text: 'ROADTO', level: 2, right: 10, price: 60 },
  { id: 'cutaway', name: 'CUTAWAY', text: 'CUTAWAY', level: 3, right: 10, price: 80 },
  { id: 'petoria', name: 'PETORIA', text: 'PETORIA', level: 3, right: 20, price: 100 },
  { id: 'custom', name: 'Write your own', text: '', level: 3, right: 30, price: 250 },
  { id: 'hotseat', name: 'HOTSEAT', text: 'HOTSEAT', prize: 'Get all ten questions right in the hot seat' },
  ...gifts('plate'),
];
// Horn notes: [start, length, from Hz, to Hz, wave, loudness]
export const HORNS = [
  { id: 'stock', name: 'Plain beep', notes: [[0, .32, 392, 392, 'square', .5], [0, .32, 494, 494, 'square', .5]] },
  { id: 'truck', name: 'Beer truck', level: 2, right: 8, price: 90, notes: [[0, .7, 147, 145, 'sawtooth', .7], [0, .7, 185, 183, 'sawtooth', .6], [0, .7, 220, 218, 'sawtooth', .5]] },
  { id: 'duck', name: 'Rubber duck', level: 2, right: 16, price: 120, notes: [[0, .13, 620, 980, 'triangle', 1], [.14, .16, 940, 520, 'triangle', .9]] },
  { id: 'trombone', name: 'Bad news', level: 3, right: 15, price: 180, notes: [[0, .26, 294, 290, 'sawtooth', .6], [.3, .26, 277, 273, 'sawtooth', .6], [.6, .26, 262, 258, 'sawtooth', .6], [.9, .75, 247, 214, 'sawtooth', .7]] },
  { id: 'ferry', name: 'Harbor ferry', level: 3, right: 25, price: 220, notes: [[0, 1.3, 87, 86, 'sawtooth', 1], [0, 1.3, 131, 130, 'sawtooth', .6], [0, 1.3, 174, 173, 'square', .25]] },
  { id: 'slide', name: 'Slide whistle', level: 4, right: 12, price: 300, notes: [[0, .5, 480, 1700, 'sine', .8], [.5, .6, 1700, 380, 'sine', .8]] },
  { id: 'fanfare', name: 'Gold medal', level: 5, right: 10, price: 500, notes: [[0, .11, 392, 392, 'square', .5], [.13, .11, 392, 392, 'square', .5], [.26, .11, 523, 523, 'square', .5], [.39, .2, 659, 659, 'square', .5], [.62, .55, 784, 784, 'square', .55], [.62, .55, 523, 523, 'square', .4]] },
];
export const KINDS = { paint: { title: 'Paint', list: PAINTS }, plate: { title: 'Plate', list: PLATES }, horn: { title: 'Horn', list: HORNS } };
export const cleanPlate = s => String(s ?? '').toUpperCase().replace(/[^A-Z0-9 ]/g, '').replace(/\s+/g, ' ').trimStart().slice(0, 7);

// The saved part: { own: ['paint:clam'], paint: { wagon: 'clam' }, plate: { wagon: 'custom' }, text: 'MYPLATE', horn: 'duck' }. Paint and plates belong to one car, the horn to the driver.
export const modsOf = save => {
  const m = save.mods && typeof save.mods === 'object' ? save.mods : save.mods = {};
  if (!Array.isArray(m.own)) m.own = []; for (const k of ['paint', 'plate']) if (!m[k] || typeof m[k] !== 'object') m[k] = {};
  m.text = cleanPlate(m.text); m.horn ||= 'stock'; return m;
};
export const ownsMod = (save, kind, id) => id === 'stock' || modsOf(save).own.includes(kind + ':' + id);
export const fitted = (save, kind, car) => { const m = modsOf(save), id = (kind === 'horn' ? m.horn : m[kind][car]) || 'stock'; return KINDS[kind].list.some(x => x.id === id) && ownsMod(save, kind, id) ? id : 'stock'; };

// A car's shape recipe with the owner's paint and plate on it. `trying` shows one that is not bought yet.
export const dress = (save, car, design, trying = null) => {
  if (!save) return design;
  const pick = kind => KINDS[kind].list.find(x => x.id === (trying?.kind === kind ? trying.id : fitted(save, kind, car)));
  const paint = pick('paint'), plate = pick('plate'), D = { ...design };
  if (paint?.color) {
    const all = !design.roof || design.roof === design.paint;                       // two-tone cars keep their own roof
    D.paint = paint.color; D.trim = paint.trim; if (all) D.roof = paint.color; if (design.couch) D.seat = paint.color;
  }
  const text = plate?.id === 'custom' ? modsOf(save).text.trim() || 'YOUR AD' : plate?.text; if (text) D.plate = text;
  return D;
};

// One honk through the car's own sound switch. Returns false when sound is off or a honk is still going.
let quietAt = 0;
export const honk = (audio, id) => {
  const horn = HORNS.find(h => h.id === id) || HORNS[0], ac = audio?.on ? audio.context : null; if (!ac || !audio.master || ac.currentTime < quietAt) return false;
  const t = ac.currentTime + .01, out = ac.createGain(), soft = ac.createBiquadFilter(); soft.type = 'lowpass'; soft.frequency.value = 2200; out.gain.value = .13; soft.connect(out); out.connect(audio.master);
  let end = 0;
  for (const [at, len, from, to, wave, loud] of horn.notes) {
    const o = ac.createOscillator(), g = ac.createGain(), a = t + at, z = a + len; o.type = wave; o.frequency.setValueAtTime(from, a); if (to !== from) o.frequency.exponentialRampToValueAtTime(to, z);
    g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(loud, a + .015); g.gain.setValueAtTime(loud, Math.max(a + .015, z - .06)); g.gain.linearRampToValueAtTime(0, z);
    o.connect(g); g.connect(soft); o.start(a); o.stop(z + .02); end = Math.max(end, at + len);
  }
  quietAt = t + end; setTimeout(() => out.disconnect(), (end + .3) * 1000); return true;
};
