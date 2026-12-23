// Checks the gag map data. Optional: pass a folder holding gagx.json (raw source notes)
// to confirm each gag and episode pair is listed there.
import fs from 'node:fs';
import vm from 'node:vm';
const load = (f, v) => vm.runInNewContext(fs.readFileSync(new URL('../data/' + f, import.meta.url), 'utf8') + ';' + v);
const EP = load('episodes.js', 'EPISODES'), src = process.argv[2] && JSON.parse(fs.readFileSync(process.argv[2] + '/gagx.json'));
const FROM = { 'Giant chicken fights': 'Ernie the Giant Chicken', "Cleveland's bathtub": "Cleveland's Bathtub Gag", '"Whaaa?"': 'Whaaa?', '"Big fat phony!"': 'Holden Caulfield', 'Wacky inflatable tube man': 'Wacky Waving Inflatable Arm-Flailing Tubeman', 'Phineas and Barnaby': 'Phineas & Barnaby', 'Live studio ostrich': 'Eddie the Live Studio Ostrich', '"Road to" trips': '"Road to" mini-series', 'Brian the writer': "Brian's Writing Career", 'Brian the dad': 'Dylan Flannigan' };
let bad = 0, n = 0, gag, seen, count = 0; const fail = (...a) => { bad++; console.log('FAIL', ...a); };
for (const line of load('gags.js', 'GAGS_RAW').trim().split('\n')) {
  const p = line.split('|');
  if (line[0] === '#') { gag = p[0].slice(2); seen = new Set(); count++; if (p.length !== 3 || !['gag', 'who', 'theme', 'spoof'].includes(p[1])) fail('heading', line); continue; }
  const [s, e] = p[0].split('x'), hit = EP.filter(x => x[0] == s && x[1] == e); n++;
  if (p.length !== 2 || !p[1]) fail('columns', gag, line);
  if (hit.length !== 1) fail('episode', gag, p[0], hit.length);
  if (seen.has(p[0])) fail('duplicate', gag, p[0]); seen.add(p[0]);
  if (src && hit.length) {
    const k = Object.keys(src).find(k => k.toLowerCase() === (FROM[gag] || gag).toLowerCase());
    if (!k) fail('no source', gag); else if (!src[k].some(x => x[2] === hit[0][2])) console.log('NOT IN NOTES', gag, p[0], hit[0][2]);
  }
}
console.log(count, 'gags,', n, 'connections,', bad, 'failures');
process.exit(bad ? 1 : 0);
