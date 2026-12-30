// Checks the storylines: node scripts/check-arcs.mjs
import fs from 'node:fs';
import vm from 'node:vm';
const load = (f, v) => vm.runInNewContext(fs.readFileSync(new URL('../data/' + f, import.meta.url), 'utf8') + ';' + v);
const order = new Map();
for (const [s, e] of load('episodes.js', 'EPISODES')) { const c = `${s}x${e}`; order.set(order.has(c) ? c + 'b' : c, order.size); }
const slugs = new Set(load('characters.js', 'CHARACTERS_RAW').split('\n').filter(l => l.startsWith('# ')).map(l => l.slice(2).split('|')[0]));
const clips = new Map(load('clips.js', 'CLIPS').map(c => [c[1], c[3]]));
const ARCS = load('arcs.js', 'ARCS'), KINDS = ['start', 'turn', 'payoff', 'callback', 'end'];
let bad = 0; const fail = (...a) => { bad++; console.log('FAIL', ...a); };
const ids = new Set(), used = new Set(); let beats = 0, pics = 0;
for (const a of ARCS) { if (ids.has(a.id)) fail('repeated id', a.id); ids.add(a.id); }
for (const a of ARCS) {
  if (!/^[a-z0-9-]+$/.test(a.id) || !a.name || !a.hook) fail('id, name, or hook', a.id);
  if ('theme' in a && a.theme !== true) fail('theme is true or left out', a.id);
  if (!a.who.length) fail('nobody in it', a.id);
  if (new Set(a.who).size !== a.who.length) fail('character twice', a.id);
  for (const s of a.who) if (!slugs.has(s)) fail('unknown character', a.id, s);
  if (!a.threads.length || new Set(a.threads.map(t => t.id)).size !== a.threads.length) fail('threads missing or repeated', a.id);
  for (const t of a.threads) if (!ids.has(t.id) || t.id === a.id || !t.why) fail('thread', a.id, t.id);
  if (a.beats.length < 6 || a.beats.length > 20) fail('needs 6 to 20 beats', a.id, a.beats.length);
  let last = -1;
  for (const b of a.beats) {
    const at = order.get(b.ep); beats++; used.add(b.ep);
    if (at === undefined) { fail('unknown episode', a.id, b.ep); continue; }
    if (at === last) fail('same episode twice', a.id, b.ep);
    if (at < last) fail('out of air order', a.id, b.ep);
    last = at;
    if (!KINDS.includes(b.kind)) fail('kind', a.id, b.ep, b.kind);
    if (!b.name || !b.say) fail('no words', a.id, b.ep);
    if (b.pic) { pics++; if (!clips.has(b.pic)) fail('unknown clip', a.id, b.ep, b.pic); else if (clips.get(b.pic) !== b.ep) fail('clip is from', clips.get(b.pic) || 'no known episode', 'not', b.ep, a.id, b.pic); }
  }
}
console.log(`${ARCS.filter(a => !a.theme).length} storylines, ${ARCS.filter(a => a.theme).length} themes, ${beats} beats in ${used.size} episodes, ${pics} with their own clip, ${bad} failures`);
process.exit(bad ? 1 : 0);
