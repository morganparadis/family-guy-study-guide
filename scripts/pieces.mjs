// Cuts the two biggest things in data/ into small files, so a slow phone waits only for the part it needs:
//   data/pieces/notes-9.js     the episode notes of season 9, for an episode page
//   data/pieces/quiz-0.js      one twelfth of all the trivia questions. They are dealt out like cards, so every file has its share of each level and season, and a quiz can start on any one of them
//   data/pieces/quiz-where.js  which file each question went to, so one somebody missed before can be found
//   data/pieces/dare-where.js  the same for the questions in a dare link, which are known by other signs (dare.js)
// Nobody edits these: the words stay in data/notes.js, data/facts.js, data/hard.js, and data/quiz-*.js.
// scripts/stamp.mjs runs this, so there is nothing extra to remember. By itself: node scripts/pieces.mjs   (add --check to only verify)
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url), dir = new URL('data/pieces/', root), FILES = 12, flat = s => s.replace(/\r\n/g, '\n');
const raw = (file, name) => vm.runInNewContext(flat(readFileSync(new URL(`data/${file}.js`, root), 'utf8')) + `\n;${name}`).split('\n').map(l => l.trim()).filter(Boolean);
const want = new Map(), put = (name, from, code) => want.set(name + '.js', `// Made by scripts/pieces.mjs from ${from}. Edit that instead.\n${code}\n`), text = l => 'String.raw`\n' + l.join('\n') + '\n`';

const seasons = new Map(); for (const l of raw('notes', 'NOTES_RAW')) { const s = l.split('|')[0]; if (!seasons.has(s)) seasons.set(s, []); seasons.get(s).push(l); }
for (const [s, l] of seasons) put('notes-' + s, 'data/notes.js', `(window.NOTES_IN ||= {})[${s}] = ${text(l)};`);

const all = [['facts', 'FACTS_RAW'], ['hard', 'HARD_RAW'], ['quiz-episodes', 'QUIZ_EPISODES_RAW'], ['quiz-cutaways', 'QUIZ_CUTAWAYS_RAW'], ['quiz-people', 'QUIZ_PEOPLE_RAW'], ['quiz-lore', 'QUIZ_LORE_RAW']].flatMap(x => raw(...x));
for (let k = 0; k < FILES; k++) put('quiz-' + k, 'the question files in data/', `(window.QUIZ_IN ||= [])[${k}] = ${text(all.filter((_, i) => i % FILES === k))};`);
// three signs for each question, in order: its level, and 16 bits made from its words (the same sum as keyOf in app.js)
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', sum = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h & 65535; };
put('quiz-where', 'the question files in data/', `const QUIZ_WHERE = '${all.map(l => { const [q, , , level] = l.split('|'), n = (level - 2) * 65536 + sum('f:' + q); return ABC[n >> 12] + ABC[n >> 6 & 63] + ABC[n & 63]; }).join('')}';`);

// three signs for each question, in order: the last three of the five that stand for it in a dare link, made by dare.js itself. Now and then two questions share them, and then both files are fetched
const dareSign = vm.runInNewContext(flat(readFileSync(new URL('dare.js', root), 'utf8')) + '\n;dareSign', { TextEncoder });
put('dare-where', 'the question files in data/', `const DARE_WHERE = '${all.map(l => { const [q, a, wrong] = l.split('|'); return dareSign(5, q, a.split('~')[0], ...wrong.split(';').map(x => x.trim()).sort()).slice(2); }).join('')}';`);

const page = readFileSync(new URL('index.html', root), 'utf8'), lost = [...want.keys()].filter(f => !page.includes(`src="data/pieces/${f}`)); if (lost.length) { console.error(`index.html has no line for data/pieces/${lost.join(', ')}. Add one beside the others`); process.exit(1); }
const had = existsSync(dir) ? readdirSync(dir) : [], extra = had.filter(f => !want.has(f)); if (extra.length) { console.error(`Nothing makes data/pieces/${extra.join(', ')}. Delete it, and its line in index.html`); process.exit(1); }
const old = [...want].filter(([f, s]) => !had.includes(f) || flat(readFileSync(new URL(f, dir), 'utf8')) !== s);
if (process.argv.includes('--check')) { if (old.length) { console.error(`Old pieces: ${old.map(x => x[0]).join(', ')}. Run: node scripts/pieces.mjs`); process.exit(1); } console.log(`${want.size} pieces, all current`); }
else { mkdirSync(dir, { recursive: true }); for (const [f, s] of old) writeFileSync(new URL(f, dir), s); console.log(`${want.size} pieces, ${old.length} changed`); }
