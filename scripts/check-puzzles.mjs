// Checks the "Sort it out" puzzles: 4 groups of 4, no repeats, one solution, a trap in each, and a line in our own data behind every card.
// Run: node scripts/check-puzzles.mjs            (add --show to print the line behind each card, --pictures to list every picture, and --close to list cards that may fit another group too)
import fs from 'node:fs';
import vm from 'node:vm';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
// four copies share the work: --part=0 to 3 each prove every fourth puzzle
const part = process.argv.find(x => x.startsWith('--part='))?.slice(7);
if (part == null) {
  const ends = await Promise.all([0, 1, 2, 3].map(n => new Promise(ok => { const p = spawn(process.execPath, [fileURLToPath(import.meta.url), ...process.argv.slice(2), '--part=' + n]); let t = ''; p.stdout.on('data', d => t += d); p.stderr.on('data', d => t += d); p.on('close', c => ok([c, t])); })));
  const out = [...new Set(ends.map(e => e[1]).join('').split('\n').filter(l => l.trim() && !/one solution each$/.test(l)))]; if (out.length) console.log(out.join('\n')); if (ends.every(e => e[0] === 0)) console.log(ends[0][1].trim().split('\n').pop());
  process.exit(ends.some(e => e[0] !== 0) ? 1 : 0);
}
const draft = process.argv.find(x => x.startsWith('--draft='))?.slice(8); // a file of new puzzles that are not on the site yet, held to the same rules
const load = (f, v) => vm.runInNewContext(fs.readFileSync(new URL('../data/' + f + '.js', import.meta.url), 'utf8') + ';' + v);
const text = fs.readFileSync(new URL('../data/puzzles.js', import.meta.url), 'utf8');
const { readPuzzles, puzzleFacts, puzzleProof, puzzlePic } = vm.runInNewContext((draft ? text.replace(/String\.raw`[\s\S]*?`;/, () => 'String.raw`\n' + fs.readFileSync(draft, 'utf8').trim() + '\n`;') : text) + ';({ readPuzzles, puzzleFacts, puzzleProof, puzzlePic })');
const show = process.argv.includes('--show'), close = process.argv.includes('--close');
let bad = 0; const fail = (...a) => { bad++; console.log('FAIL', ...a); };
const facts = puzzleFacts({ characters: load('characters', 'CHARACTERS_RAW'), spots: load('spots', 'SPOTS_RAW'), gags: load('gags', 'GAGS_RAW'), cutaways: load('cutaways', 'CUTAWAYS_RAW'), notes: load('notes', 'NOTES_RAW'), lore: load('lore', 'LORE_RAW'), episodes: load('episodes', 'EPISODES'), summaries: load('summaries', 'SUMMARIES_RAW'), references: load('references', 'REFERENCES_RAW'), guides: load('guides', 'GUIDES_RAW'), canon: load('canon', 'CANON_RAW') });
const slugs = new Set(load('characters', 'CHARACTERS_RAW').split(/\r?\n/).filter(l => l.startsWith('# ')).map(l => l.slice(2).split('|')[0]));
const puzzles = readPuzzles(), sets = new Map(), STRICT = /Voiced by|title plays on|episodes$|gets a job$|not Brian$|set up by/;
// every way to put 16 cards in 4 groups of 4, counting only groups a card truly fits
const solutions = cards => { const room = [4, 4, 4, 4], order = [...cards].sort((a, b) => a.also.length - b.also.length); let n = 0; const go = i => { if (n > 1) return; if (i === order.length) { n++; return; } for (const g of new Set([order[i].g, ...order[i].also])) if (room[g]) { room[g]--; go(i + 1); room[g]++; } }; go(0); return n; };
// ---- the rules for a fair puzzle, for every one after the 204 retired ones ----
const RETIRED = draft ? 0 : 304, MOST_PEOPLE = 2;
// the characters a regular viewer knows by name. Nobody else may be on a card
const KNOWN = new Set('peter lois chris meg stewie brian quagmire cleveland joe bonnie mort carter barbara herbert tom-tucker diane-simmons joyce-kinney tricia-takanawa ollie-williams hartman seamus bruce loretta jerome francis thelma neil-goldman muriel-goldman connie-damico kevin-swanson susie-swanson jillian rupert principal-shepherd angela opie horace jake-tucker jasper bertram vinny buzz-killington mayor-west wild-west evil-monkey consuela death giant-chicken james-woods jesus god greased-up-deaf-guy ida-davis cleveland-jr kool-aid-man conway-twitty jonathan-weed donna-tubbs-brown rallo-tubbs al-harrington olivia-fuller pawtucket-pat patrick-pewterschmidt carol-west santa-claus frank-sinatra-jr the-devil barbershop-quartet'.split(' '));
const people = []; for (const l of load('characters', 'CHARACTERS_RAW').split(/\r?\n/)) if (l.startsWith('# ')) { const [slug, name, full] = l.slice(2).split('|'); people.push({ slug, name, full, facts: [] }); } else if (l.startsWith('- ')) people.at(-1).facts.push({ text: '', eps: [] });
const appJs = fs.readFileSync(new URL('../app.js', import.meta.url), 'utf8'), stills = load('stills', 'STILLS'), pick = n => vm.runInNewContext('(' + appJs.match(new RegExp(`^const ${n} = (\\{.*\\});\\r?$`, 'm'))[1] + ')', { STILLS: stills });
const CLIPS = load('clips', 'CLIPS'), VIDEOS = load('videos', 'VIDEOS'), placeClips = load('places', 'PLACE_CLIPS'), refPics = load('refpics', 'REFPICS'), clipIds = new Set([...CLIPS, ...placeClips].map(c => c[1]));
const pics = vm.runInNewContext(fs.readFileSync(new URL('../pics.js', import.meta.url), 'utf8') + ';makePics')({ clips: CLIPS, videos: VIDEOS, frames: load('frames', 'FRAMES'), stills, refPics, people, FACE: pick('FACE'), PIC: pick('PIC') });
const byName = new Map(people.flatMap(p => [[p.full, p.slug], [p.name, p.slug]]).concat([['Quagmire', 'quagmire'], ['Cleveland', 'cleveland'], ['Jake', 'jake-tucker'], ['Adam West', 'mayor-west'], ['Meg', 'meg'], ['Barbara', 'barbara']])), who = n => { const l = people.filter(p => p.name.startsWith(n + ' ')); return byName.get(n) || (l.length === 1 ? l[0].slug : ''); };
const spots = new Map(load('spots', 'SPOTS_RAW').trim().split(/\r?\n(?=# )/).map(b => [b.slice(2).split('|')[0], { name: b.split('|')[1], pic: (b.match(/^! (.*?)\r?$/m) || [])[1] }])), codes = new Map(load('episodes', 'EPISODES').map(e => [e[0] + 'x' + e[1], { s: e[0], e: e[1], n: String(e[1]), title: e[2] }]));
const fair = (p, id) => {
  const real = new Map(), seen = new Map(), isWho = c => /^(photo|place|ep|clip|yt):/.test(c.pic || '') ? '' : c.pic || who(c.name);
  for (const c of p.flatMap(g => g.cards)) {
    const got = puzzlePic(c, { pics, byCode: k => codes.get(k), who, spot: s => spots.get(s) }), s = isWho(c), src = got?.src + (got?.x ?? '');
    if (process.argv.includes('--pictures')) console.log(['picture', c.name, got?.src, got?.fit ? 'fit' : '', got?.x ?? '', got?.y ?? '', got?.z ?? '', id].join(' | '));
    if (got?.credit) real.set(c.g, (real.get(c.g) || 0) + 1);
    if (!got?.src) fail(id, 'no picture for', c.name); else if (seen.has(src)) fail(id, 'the same picture on', c.name, 'and', seen.get(src)); else seen.set(src, c.name);
    if (c.pic?.startsWith('clip:') && !clipIds.has(c.pic.slice(5))) fail(id, 'not one of our clips', c.name); if (c.pic?.startsWith('yt:') && !VIDEOS.some(v => v[0] === c.pic.slice(3).split('/')[0])) fail(id, 'not one of our videos', c.name);
    if (s && !KNOWN.has(s)) fail(id, 'hardly anybody knows', c.name);
  }
  // a group of real things and people belongs in any trivia game. One in a puzzle is plenty, and its label has to say what it has to do with the show
  const off = [...real].filter(([, n]) => n > 2).map(([g]) => p[g].label); if (off.length > 1) fail(id, 'off topic, too many groups from outside the show:', off.join('; '));
  const cast = p.filter(g => g.cards.filter(isWho).length > 1); if (cast.length > MOST_PEOPLE) fail(id, 'too many groups of characters:', cast.map(g => g.label).join('; '));
};
if (!draft && puzzles.length < 60) fail('fewer than 60 puzzles', puzzles.length);
puzzles.forEach((p, i) => {
  const id = `puzzle ${i + 1}`, cards = p.flatMap(g => g.cards), names = cards.map(c => c.name.toLowerCase());
  if (p.length !== 4 || p.some(g => g.cards.length !== 4 || !g.label)) return fail(id, 'needs four groups of four');
  if (new Set(names).size !== 16) fail(id, 'the same card twice', names.filter((n, k) => names.indexOf(n) !== k)); if (new Set(p.map(g => g.label)).size !== 4) fail(id, 'the same group twice');
  const key = [...names].sort().join(); if (sets.has(key)) fail(id, 'same cards as', sets.get(key)); sets.set(key, id);
  if (!cards.some(c => c.also.length || c.trap >= 0)) fail(id, 'has no trap'); for (const c of cards) { if (c.also.includes(c.g) || c.trap === c.g || c.also.some(g => !p[g])) fail(id, 'odd trap mark', c.name); if (c.pic && c.pic !== '-' && !/^(photo|place|ep|clip|yt):/.test(c.pic) && !slugs.has(c.pic)) fail(id, 'no such picture', c.name, c.pic); if (c.name.length > 40) fail(id, 'too long for a card', c.name); }
  if (i >= RETIRED) fair(p, id);
  const n = solutions(cards); if (n !== 1) fail(id, n ? 'more than one solution' : 'no solution');
  if (i % 4 !== +part) return; // another copy proves this one
  for (const c of cards) {
    const f = puzzleProof(facts, c); if (!f) fail(id, `nothing in the data says that "${c.name}" fits "${p[c.g].label}"`); else if (show) console.log(`${i + 1} | ${p[c.g].label} | ${c.name} | ${f.hay.slice(0, 170)}`);
    p.forEach((g, k) => { if (k === c.g || c.also.includes(k)) return; const o = g.cards[0], gap = o.full && c.name.includes('___') && facts.find(x => x.name === c.name.replace('___', g.label.match(/^"([^"]+)"/)[1])), hit = o.full ? gap : o.key.source !== '.' && puzzleProof(facts, { ...c, why: null, full: null, is: c.full ? c.is : c.is }, o.key); if (!hit) return; if (o.full || (STRICT.test(o.key.source) && c.is.test(hit.name))) fail(id, `"${c.name}" also fits "${g.label}": ${hit.hay.slice(0, 120)}`); else if (close) console.log(`close ${i + 1} | ${c.name} | also ${g.label}? | ${hit.hay.slice(0, 150)}`); });
  }
});
console.log(bad ? `${bad} problems` : `${puzzles.length} puzzles, ${puzzles.length * 16} cards, one solution each`); process.exit(bad ? 1 : 0);
