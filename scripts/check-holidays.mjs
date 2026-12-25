// Checks the driving game's holidays (game/holidays.js) without a browser: the dates for every year from 2026 to 2040, that no event hides another,
// that each has enough questions that fit on the arches, and that every prize, yard decoration, and field crop it names is really there.
// Run: node scripts/check-holidays.mjs   (add --list to print the questions)
import { copyFileSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';

const root = fileURLToPath(new URL('../', import.meta.url)), read = f => readFileSync(join(root, f), 'utf8'), tmp = mkdtempSync(join(tmpdir(), 'holidays-')); // a copy marked as modules, so any version of node can read it
process.on('exit', () => rmSync(tmp, { recursive: true, force: true }));
for (const f of readdirSync(join(root, 'game'))) if (f.endsWith('.js')) copyFileSync(join(root, 'game', f), join(tmp, f)); writeFileSync(join(tmp, 'package.json'), '{"type":"module"}');
const load = f => import(pathToFileURL(join(tmp, f)).href);
const { EVENTS, spanOf, eventOn, readDay, fits } = await load('holidays.js'), mods = await load('mods.js'), { SHAPES } = await load('holiday-decor.js'), { makeWriter, makeTypes } = await load('scenery-models.js'), { NEED } = await load('holiday-event.js'), { makeBank } = await load('trivia-bank.js');
let bad = 0, n = 0; const ok = (what, v) => { n++; if (!v) { bad++; console.error('FAILED: ' + what); } }, on = (y, m, d) => eventOn(y, m, d)?.id || '';
const parts = no => { const d = new Date(no * 864e5); return [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()]; };

// ---- dates ----
const FIXED = { halloween: [[10, 15], [10, 31]], christmas: [[12, 1], [12, 30]], newyear: [[12, 31], [1, 2]], birthday: [[1, 31], [1, 31]], valentine: [[2, 10], [2, 14]], stpatrick: [[3, 14], [3, 17]], july4: [[7, 1], [7, 5]] };
const THURSDAY = { 2026: 26, 2027: 25, 2028: 23, 2029: 22, 2030: 28, 2031: 27, 2032: 25, 2033: 24, 2034: 23, 2035: 22, 2036: 27, 2037: 26, 2038: 25, 2039: 24, 2040: 22 }; // Thanksgiving, written out so the rule is checked against something
for (let y = 2026; y <= 2040; y++) {
  for (const [id, [a, b]] of Object.entries(FIXED)) { ok(`${id} ${y}: first day`, on(y, ...a) === id); ok(`${id} ${y}: last day`, on(b[0] < a[0] ? y + 1 : y, ...b) === id); }
  ok(`Thanksgiving ${y}`, new Date(Date.UTC(y, 10, THURSDAY[y])).getUTCDay() === 4 && on(y, 11, THURSDAY[y]) === 'thanksgiving' && on(y, 11, THURSDAY[y] - 3) === 'thanksgiving' && on(y, 11, THURSDAY[y] - 4) === '');
  for (const [m, d] of [[1, 3], [1, 30], [2, 1], [2, 9], [2, 15], [3, 13], [3, 18], [6, 30], [7, 6], [10, 14], [11, 1], [11, 15]]) ok(`${m}/${d}/${y} is an ordinary day`, on(y, m, d) === '');
  for (const e of EVENTS) { const [a, b] = spanOf(e, y); ok(`${e.id} ${y}: the range runs forward and is short`, b >= a && b - a < 40); let seen = 0; for (let k = a; k <= b; k++) if (on(...parts(k)) === e.id) seen++;
    ok(`${e.id} ${y}: hidden by another event on ${b - a + 1 - seen} of ${b - a + 1} days`, seen >= (b - a + 1) * .8); } // Christmas gives its last day to New Year
}
const noon = new Date(2027, 5, 9, 12), same = (a, y, m, d) => a.y === y && a.m === m && a.d === d;
ok('?day is read', same(readDay('?day=2027-10-31', noon), 2027, 10, 31)); for (const q of ['', '?day=', '?day=2027-02-30', '?day=2027-13-01', '?day=soon']) ok(`"${q}" means today`, same(readDay(q, noon), 2027, 6, 9)); ok('?december still works', readDay('?december', noon).m === 12);
{ const own = readdirSync(join(root, 'game')).filter(f => f.endsWith('.js') && f !== 'holidays.js' && /getMonth\(\)\s*[=<>!]|\.includes\(new Date/.test(read('game/' + f))); ok('only holidays.js knows dates, but so does ' + own.join(), !own.length); }

// ---- questions, prizes, and things to look at ----
const D = vm.runInNewContext(['episodes', 'facts', 'hard', 'characters', 'places', 'quiz-episodes', 'quiz-cutaways', 'quiz-people', 'quiz-lore'].map(f => read(`data/${f}.js`)).join('\n;') + ';({ EPISODES, FACTS_RAW, HARD_RAW, CHARACTERS_RAW, PLACES, MORE_RAW: [QUIZ_EPISODES_RAW, QUIZ_CUTAWAYS_RAW, QUIZ_PEOPLE_RAW, QUIZ_LORE_RAW].join("\\n") })'), bank = makeBank(D), eps = new Set(bank.eps.map(e => e.key)), count = [];
const w = makeWriter({ Color: class { set(h) { ok('a real color: ' + h, /^#[0-9a-f]{6}$/i.test(h)); this.r = this.g = this.b = .5; } } }), crops = makeTypes(w);
ok('ids are all different', new Set(EVENTS.map(e => e.id)).size === EVENTS.length);
for (const e of EVENTS) {
  const all = bank.items.filter(it => fits(it, e.ask)), short = all.filter(it => it.short); count.push(`${e.id} ${short.length}`); if (process.argv.includes('--list')) for (const it of short) console.log(e.id, '|', it.q, '|', it.a);
  ok(`${e.id}: only ${short.length} questions fit on the arches`, short.length >= NEED * 2); for (const k of e.ask.eps) ok(`${e.id}: episode ${k}`, eps.has(k)); ok(`${e.id}: words for the driver`, e.title && e.when && e.note && e.note.length <= 60);
  const g = e.gift, x = mods.KINDS[g.kind]?.list.filter(x => x.id === g.id) || []; ok(`${e.id}: one prize in the garage, for nothing else`, x.length === 1 && x[0].event === e && !x[0].price);
  if (g.kind === 'paint') ok(`${e.id}: paint colors`, [g.color, g.trim].every(c => /^#[0-9a-f]{6}$/.test(c))); else ok(`${e.id}: the plate fits`, !!g.text && mods.cleanPlate(g.text) === g.text);
  const save = {}, plain = { paint: '#111111', trim: '#111111' }; mods.modsOf(save).own.push(g.kind + ':' + g.id); mods.modsOf(save)[g.kind].wagon = g.id; const car = mods.dress(save, 'wagon', plain); ok(`${e.id}: the prize goes on the car`, mods.fitted(save, g.kind, 'wagon') === g.id && (g.kind === 'paint' ? car.paint === g.color : car.plate === g.text));
  for (const c of [...e.lights || [], ...e.fireworks || []]) ok(`${e.id}: color ${c}`, /^#[0-9a-f]{6}$/.test(c)); ok(`${e.id}: field`, !e.field || !!crops[e.field]);
  ok(`${e.id}: yard`, !!SHAPES[e.yard]); if (SHAPES[e.yard]) { const o = { pos: [], nor: [], col: [] }; w.at(o, 0, 0, 0, 0); for (const draw of SHAPES[e.yard](w, e.lights || [])) draw(); const t = o.pos.length / 9; ok(`${e.id}: the yard shape is ${t} triangles`, t > 10 && t < 1500 && o.pos.every(Number.isFinite)); count[count.length - 1] += ` (${t} triangles)`; }
}
if (bad) { console.error(`${bad} of ${n} checks failed`); process.exit(1); }
console.log(`Holidays: ${n} checks passed for 2026 to 2040. Questions: ${count.join(', ')}.`);
