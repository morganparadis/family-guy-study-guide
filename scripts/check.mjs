// Checks the data files. Optional: pass a folder holding eps.json and arts.json
// (raw source notes) to confirm each target is mentioned in its episode's notes.
import fs from 'node:fs';
import vm from 'node:vm';
const load = (f, v) => vm.runInNewContext(fs.readFileSync(new URL('../data/' + f, import.meta.url), 'utf8') + ';' + v);
const EP = load('episodes.js', 'EPISODES'), TYPES = ['Movies', 'TV', 'Music', 'Books & stage', 'History & news', 'Brands & games'];
const lines = s => s.trim().split('\n').map(l => l.split('|'));
const refs = lines(load('references.js', 'REFERENCES_RAW')), facts = [...lines(load('facts.js', 'FACTS_RAW')), ...lines(load('hard.js', 'HARD_RAW'))];
let bad = 0; const fail = (...a) => { bad++; console.log('FAIL', ...a); };
const norm = s => s.toLowerCase().replace(/[’']/g, '').replace(/&(nbsp;)?/g, 'and').replace(/[^a-z0-9]+/g, ' ').trim();
const seen = new Set();
for (const r of refs) {
  const [s, e, type, how, target, clue] = r, id = [s, e, target].join('|');
  if (r.length !== 6) fail('columns', r.join('|'));
  if (!TYPES.includes(type)) fail('type', id);
  if (!['title', 'plot', 'scene'].includes(how)) fail('how', id);
  if (!EP.some(x => x[0] == s && x[1] == e)) fail('episode', id);
  if (seen.has(id)) fail('duplicate', id); seen.add(id);
  if (clue && norm(clue).includes(norm(target))) fail('clue gives away the answer', id);
}
for (const f of facts) if (f.length !== 5 || f[2].split(';').length !== 3 || f[2].split(';').some(w => f[1].split('~').includes(w.trim()))) fail('fact', f[0]);
if (new Set(facts.map(f => f[0])).size !== facts.length) fail('duplicate fact question');
const dir = process.argv[2];
if (dir) {
  const eps = JSON.parse(fs.readFileSync(dir + '/eps.json')), arts = JSON.parse(fs.readFileSync(dir + '/arts.json'));
  const fan = fs.existsSync(dir + '/fandom.json') ? JSON.parse(fs.readFileSync(dir + '/fandom.json')) : [];
  for (const [s, e, , how, target] of refs) {
    const x = eps.find(x => x.s == s && x.e == e); if (!x) continue;
    const a = x.l && arts.find(a => a.t === x.l || (a.from && a.from === x.l));
    if (!norm(x.sum + ' ' + (a ? a.w : '') + ' ' + (fan.find(f => norm(f.t) === norm(x.t))?.w || '')).includes(norm(target))) console.log('NOT IN NOTES', how, s + 'x' + e, target);
  }
}
console.log(refs.length, 'references,', facts.length, 'facts,', EP.length, 'episodes,', bad, 'failures');
process.exit(bad ? 1 : 0);
