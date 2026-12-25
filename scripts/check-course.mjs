// Checks the course (course.js): every season builds lessons of three to five episodes with a picture on every card,
// five-question checks, and a full final exam, and no question turns up twice inside a season. Run: node scripts/check-course.mjs
import fs from 'node:fs';
import vm from 'node:vm';
const read = f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const files = ['episodes', 'summaries', 'references', 'notes', 'cutaways', 'lore', 'characters', 'clips', 'stills', 'videos', 'frames', 'refpics', 'facts', 'hard', 'quiz-episodes', 'quiz-cutaways', 'quiz-people'].map(f => read(`data/${f}.js`));
const D = vm.runInNewContext([...files, read('pics.js'), read('course.js')].join('\n;\n') + '\n;({ EPISODES, SUMMARIES_RAW, REFERENCES_RAW, NOTES_RAW, CUTAWAYS_RAW, LORE_RAW, CHARACTERS_RAW, CLIPS, STILLS, VIDEOS, FRAMES, REFPICS, FACTS: [FACTS_RAW, HARD_RAW, QUIZ_EPISODES_RAW, QUIZ_CUTAWAYS_RAW, QUIZ_PEOPLE_RAW], makePics, makeCourse, gradeOf })', { console });
let bad = 0; const fail = (...a) => { bad++; console.log('FAIL', ...a); };
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'\u2019]/g, ''), lines = s => s.trim().split('\n').filter(l => l.trim()).map(l => l.trim().split('|'));

// the same shapes app.js makes
const eps = D.EPISODES.map(([s, e, title]) => ({ s, e, title, code: e ? `S${s} E${e}` : `S${s} special` })), at = new Map();
for (const x of eps) { x.n = at.has(x.s + '|' + x.e) ? x.e + 'b' : String(x.e); at.set(x.s + '|' + x.n, x); }
const by = c => at.get(c.trim().replace('x', '|')); lines(D.SUMMARIES_RAW).forEach((l, i) => { eps[i].about = l[0]; });
const cuts = lines(D.CUTAWAYS_RAW).map(([s, e, title, who, text, ref]) => ({ ep: at.get(s + '|' + e), title, by: who ? who.split(', ') : [], text, ref }));
const refs = lines(D.REFERENCES_RAW).map(([s, e, type, , target, clue]) => ({ ep: at.get(s + '|' + e), type, target, clue })), lore = lines(D.LORE_RAW).map(([cat, title, text, codes]) => ({ cat, title, text, eps: codes ? codes.split(',').map(by) : [] }));
for (const [s, e, kind, type, name, text] of lines(D.NOTES_RAW)) { const ep = at.get(s + '|' + e); if (kind === 'R') refs.push({ ep, type, target: name, clue: text }); else lore.push({ cat: type, title: name, text, eps: [ep] }); }
const people = []; for (const l of D.CHARACTERS_RAW.trim().split('\n').map(l => l.trim())) { if (l[0] === '#') { const [slug, name] = l.slice(2).split('|'); people.push({ slug, name, facts: [] }); } else if (l[0] === '-') { const [text, codes] = l.slice(2).split('|'); people.at(-1).facts.push({ text, eps: codes ? codes.split(',').map(by) : [] }); } }
const facts = D.FACTS.flatMap(lines).map(([q, a, wrong, level, extra]) => ({ q, a: a.split('~')[0], wrong: wrong.split(';').map(x => x.trim()), level: +level, extra }));
const app = read('app.js'), pick = n => app.match(new RegExp(`^const ${n} = (\\{.*\\});\\r?$`, 'm'))[1], { FACE, PIC } = vm.runInNewContext(`({ FACE: ${pick('FACE')}, PIC: ${pick('PIC')} })`, { STILLS: D.STILLS });
const pics = D.makePics({ clips: D.CLIPS, videos: D.VIDEOS, frames: D.FRAMES, stills: D.STILLS, refPics: D.REFPICS, people, FACE, PIC });
const K = D.makeCourse({ eps, facts, cuts, refs, lore, pics, norm }), byQ = new Map(facts.map(x => [x.q, x]));

let lessons = 0, cards = 0, exact = 0, asked = 0;
if (K.seasons.length !== new Set(eps.filter(e => e.e).map(e => e.s)).size) fail('a season is missing');
for (const s of K.seasons) {
  const u = K.plan(s), inUnit = new Set(), all = [];
  if (u.lessons.flatMap(l => [...l.eps]).map(e => e.title).join('|') !== eps.filter(e => e.s === s).map(e => e.title).join('|')) fail(`season ${s}: episodes missing or out of order`);
  const quiz = (name, set, size, ok) => {
    if (set.length !== size) fail(`${name}: ${set.length} questions, not ${size}`); if (new Set(set.map(x => norm(x.a))).size !== set.length) fail(`${name}: two questions share an answer`);
    for (const x of set) { all.push(x); if (byQ.get(x.q)?.a !== x.a) fail(`${name}: not one of our questions`, x.q); if (inUnit.has(norm(x.q))) fail(`${name}: asked twice in season ${s}`, x.q); inUnit.add(norm(x.q)); if (new Set([x.a, ...x.wrong]).size !== 4) fail(`${name}: needs four different choices`, x.q); if (!ok(K.home.get(x.q))) fail(`${name}: about another episode`, x.q); }
  };
  for (const l of u.lessons) {
    lessons++; if (l.eps.length < 3 || l.eps.length > 5) fail(`lesson ${l.id}: ${l.eps.length} episodes`); if (!l.checks.length) fail(`lesson ${l.id}: no check`);
    l.checks.forEach((c, i) => quiz(`lesson ${l.id}, check ${i + 1}`, c, K.CHECK, e => l.eps.includes(e)));
    const seen = new Set(); for (const { ep, pic, cards: list } of K.cardsFor(l)) {
      if (!ep.about) fail(`lesson ${l.id}: no story for`, ep.title); if (list.length < 2) fail(`lesson ${l.id}: only ${list.length} cards for`, ep.title);
      for (const c of [{ title: ep.title, text: ep.about, pic }, ...list]) { cards++; if (c.pic?.exact) exact++; if (!/^https:\/\//.test(c.pic?.src || '')) fail(`lesson ${l.id}: no picture for`, c.title); else if (seen.has(c.pic.src)) fail(`lesson ${l.id}: the same picture twice`, c.title); seen.add(c.pic?.src); if (!c.title || !c.text) fail(`lesson ${l.id}: empty card in`, ep.title); }
    }
  }
  if (!u.finals.length) fail(`season ${s}: no final`); u.finals.forEach((f, i) => quiz(`season ${s}, final ${i + 1}`, f, K.FINAL, e => e?.s === s)); asked += all.length;
  if (process.argv.includes('--list')) console.log(`Season ${s}: ${u.eps.length} episodes, ${u.lessons.length} lessons, checks ${u.lessons.map(l => l.checks.length).join(' ')}, finals ${u.finals.length}`);
}
// a lesson with nothing right is not done, and a season needs every lesson and a passed final
{ const s = K.seasons[0], u = K.plan(s), full = n => Object.fromEntries(u.lessons.map(l => [l.id, n])), was = (l, x) => K.finished({ l, x: x == null ? {} : { [s]: x } }, s);
  if (!was(full(1), K.PASS)) fail('a finished season does not count'); if (was({ ...full(5), [u.lessons[0].id]: 0 }, 20)) fail('a lesson with nothing right counts as done'); if (was(full(5), K.PASS - 1)) fail('a failed final counts'); if (was(full(5))) fail('a season without its final counts'); if (was({}, 20)) fail('a season without lessons counts'); if (D.gradeOf(K.PASS / K.FINAL * 100) !== 'D') fail('passing is not a D'); }
for (const [n, g] of [[100, 'A+'], [95, 'A'], [80, 'B'], [75, 'C'], [60, 'D'], [55, 'F']]) if (D.gradeOf(n) !== g) fail('grade for', n);
console.log(bad ? `${bad} problems` : `${K.seasons.length} seasons, ${lessons} lessons, ${cards} picture cards (${exact} of the exact moment), ${asked} questions, none repeated inside a season`); process.exit(bad ? 1 : 0);
