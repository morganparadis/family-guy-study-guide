// Checks the driving game's story missions (game/missions-story-data.js) without a browser:
// every place exists and can be driven to, every time limit is fair for the road distance, every episode, picture, and question exists,
// and nothing said before or during a mission gives away the answer to one of its questions.
//   node scripts/check-missions.mjs            check
//   node scripts/check-missions.mjs --times    also work out time, gold, and silver again and write them into the data file
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath, pathToFileURL } from 'node:url';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), read = f => fs.readFileSync(path.join(ROOT, f), 'utf8'), DATA = 'game/missions-story-data.js';
// the game's files are browser modules, so they are read from a temporary copy that Node treats as modules, with an empty stand-in for three.js
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'missions-')), use = f => import(pathToFileURL(path.join(tmp, f)).href);
process.on('exit', () => fs.rmSync(tmp, { recursive: true, force: true }));
fs.mkdirSync(path.join(tmp, 'node_modules/three'), { recursive: true });
fs.writeFileSync(path.join(tmp, 'package.json'), '{"type":"module"}'); fs.writeFileSync(path.join(tmp, 'node_modules/three/package.json'), '{"name":"three","type":"module","main":"i.js"}'); fs.writeFileSync(path.join(tmp, 'node_modules/three/i.js'), '');
for (const f of fs.readdirSync(path.join(ROOT, 'game'))) if (f.endsWith('.js')) fs.writeFileSync(path.join(tmp, f), read('game/' + f).replace(/(from\s+['"]\.\/[\w-]+\.js)\?v=\w+/g, '$1'));

// just enough of an SVG path for city.js: M, L, C, S, Q, H, V, Z, absolute or relative
const trace=d=>{const tk=d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g),P=[];let i=0,c='',x=0,y=0,sx=0,sy=0,cx=0,cy=0;const n=()=>+tk[i++];
 while(i<tk.length){if(/[a-zA-Z]/.test(tk[i]))c=tk[i++];const r=c===c.toLowerCase(),C=c.toUpperCase(),ox=r?x:0,oy=r?y:0;
  if(C==='M'){x=ox+n();y=oy+n();sx=x;sy=y;P.push([x,y]);c=r?'l':'L';}else if(C==='L'){x=ox+n();y=oy+n();P.push([x,y]);}else if(C==='H'){x=ox+n();P.push([x,y]);}else if(C==='V'){y=oy+n();P.push([x,y]);}
  else if(C==='C'||C==='S'){let a,b;if(C==='C'){a=ox+n();b=oy+n();}else{a=2*x-cx;b=2*y-cy;}const e=ox+n(),f=oy+n(),g=ox+n(),h=oy+n();for(let k=1;k<=60;k++){const t=k/60,u=1-t;P.push([u*u*u*x+3*u*u*t*a+3*u*t*t*e+t*t*t*g,u*u*u*y+3*u*u*t*b+3*u*t*t*f+t*t*t*h]);}cx=e;cy=f;x=g;y=h;continue;}
  else if(C==='Z'){x=sx;y=sy;P.push([x,y]);}else throw Error('path '+c);cx=x;cy=y;}return P;};
const document = {createElementNS:()=>{let P,L;const go=()=>{};return{setAttribute(k,d){P=trace(d);L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));},getTotalLength:()=>L[L.length-1],getPointAtLength:s=>{s=Math.max(0,Math.min(L[L.length-1],s));let a=0,b=L.length-1;while(b-a>1){const m=a+b>>1;L[m]<=s?a=m:b=m;}const t=(s-L[a])/((L[b]-L[a])||1);return{x:P[a][0]+(P[b][0]-P[a][0])*t,y:P[a][1]+(P[b][1]-P[a][1])*t};}};}};
const box = vm.createContext({ document, Math });
const FILES = ['episodes', 'facts', 'hard', 'cast', 'gags', 'summaries', 'characters', 'notes', 'lore', 'cutaways', 'places', 'quiz-episodes', 'quiz-cutaways', 'quiz-people', 'stills'];
vm.runInContext(FILES.map(f => read(`data/${f}.js`)).join('\n') + '\n' + read('city.js') + '\n' + read('game/index.html').match(/const SPOTS = \{.*?\};/)[0]
  + '\nthis.D = { EPISODES, FACTS_RAW, HARD_RAW, CAST, GAGS_RAW, SUMMARIES_RAW, CHARACTERS_RAW, NOTES_RAW, LORE_RAW, CUTAWAYS_RAW, PLACES, STILLS, MORE_RAW: [QUIZ_EPISODES_RAW, QUIZ_CUTAWAYS_RAW, QUIZ_PEOPLE_RAW].join("\\n") }; this.city = makeCity(SPOTS);', box);
const { D, city } = box, core = await use('core.js'), { makeNet } = await use('world-net.js'), { makeGraph } = await use('traffic-graph.js'), { makeBank } = await use('trivia-bank.js');
const { STORY, STORY_CHAPTERS } = await use('missions-story-data.js'), exam = await use('missions-data.js');
const ctx = { city, ...core, world: {} }, net = ctx.world.net = makeNet(ctx), graph = makeGraph(ctx), bank = makeBank(D), bad = [], no = (m, t) => bad.push(`${m.id}: ${t}`);
const street = slug => { const l = net.named[slug], p = net.at(net.roads.find(r => r.id === l.road), l.s); return [p.x, p.z]; };
const flat = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
// meters of a round with no place of its own, and seconds each kind takes on top of the driving
const LOOSE = { gates: 170, rings: 130, smash: 110, follow: 60, card: 0, haul: 270 }, EXTRA = { gates: 9, rings: 12, smash: 9, follow: 50, card: 15, haul: 14, careful: 20, race: 12, shadow: 22 }, SHORT = new Set(['gates', 'rings', 'smash', 'follow', 'haul', 'careful', 'race']);
const ids = new Set(exam.MISSIONS.map(m => m.id)), rows = []; let text = read(DATA);
for (const m of STORY) {
  if (ids.has(m.id)) no(m, 'the id is used twice'); ids.add(m.id);
  if (!STORY_CHAPTERS.some(c => c.id === m.chapter)) no(m, 'no such chapter');
  const [s, e] = m.ep.split('x').map(Number), ep = D.EPISODES.find(x => x[0] === s && x[1] === e); if (!ep) no(m, 'no such episode ' + m.ep);
  if (D.STILLS[m.ep] !== m.still) no(m, `the picture should be ${D.STILLS[m.ep]}`);
  const qs = bank.about(m.ep).filter(q => !(m.skip || []).includes(q.a)), brief = qs.filter(q => q.short).length, needShort = m.rounds.filter(r => SHORT.has(r.mode)).length;
  if (qs.length < m.rounds.length) no(m, `${m.rounds.length} rounds but only ${qs.length} questions about ${m.ep}`); if (brief < needShort) no(m, `${needShort} rounds need short questions, ${m.ep} has ${brief}`);
  if (m.need > m.rounds.length) no(m, 'needs more right answers than it asks');
  // the drive
  let at = street(m.start), way = 0, fast = 0, slow = 0, last = m.start; if (!net.named[m.start]) no(m, 'no such place ' + m.start);
  for (const r of m.rounds) {
    const slug = r.at || r.to; let d = LOOSE[r.mode] || 0;
    if (slug) { if (!net.named[slug]) { no(m, 'no such place ' + slug); continue; } if (slug === last && r.mode !== 'smash' && !(r.mode === 'card' && !r.clue)) no(m, `goes to ${slug} twice in a row`);
      const to = street(slug), p = graph.route(at[0], at[1], to[0], to[1]); d = graph.length(p); if (p.direct || p.length < 2 && slug !== last) no(m, `no way by road to ${slug}`); const end = p[p.length - 1]; if (end && Math.hypot(end[0] - to[0], end[1] - to[1]) > 25) no(m, `the road stops short of ${slug}`); at = to; last = slug; }
    else if (r.mode === 'card' && !r.crate) no(m, 'a card needs a place');
    way += d; const truck = r.mode === 'shadow'; slow += d / (truck ? 8 : r.mode === 'careful' ? 7 : 8.5) + EXTRA[r.mode] + (r.clue ? 25 : 0); fast += d / (truck ? 10 : r.mode === 'careful' ? 12 : 15) + EXTRA[r.mode] * .7 + (r.clue ? 6 : 0);
  }
  if (m.minMph) slow *= 1.1;
  const five = x => Math.round(x / 5) * 5, time = five(slow + 25), gold = five(fast + 5), silver = five((time + gold) / 2);
  if (process.argv.includes('--times')) { const i = text.indexOf(`id: '${m.id}'`), k = text.indexOf('reward:', i); const head = text.slice(i, k).replace(/ time: \d+, gold: \d+, silver: \d+,/, ''); text = text.slice(0, i) + head + `time: ${time}, gold: ${gold}, silver: ${silver}, ` + text.slice(k); }
  else { if (!(m.time >= slow)) no(m, `${m.time} seconds is not enough for ${Math.round(way)} m, it should be about ${time}`); if (!(m.gold >= fast * .95 && m.gold < m.silver && m.silver < m.time)) no(m, 'gold and silver times are out of order or too tight'); }
  // no spoilers
  const told = ' ' + flat([m.title, m.brief, ...m.steps, ...m.rounds.flatMap(r => [r.clue, r.say, r.thing, r.truck])].filter(Boolean).join(' . ')) + ' ', gives = qs.filter(q => flat(q.a).length > 3 && told.includes(' ' + flat(q.a).replace(/^(a|an|the) /, '') + ' ')); for (const q of gives) no(m, `gives away "${q.a}" (${q.q})`);
  const words = [m.title, m.brief, ...m.steps, m.truth].join(' '); if (/\u2014|!/.test(words)) no(m, 'a dash or an exclamation point');
  rows.push([m.id.padEnd(13), m.type.padEnd(8), m.ep.padEnd(6), `${m.rounds.length} rounds`, `${qs.length}/${brief} questions`, `${Math.round(way)} m`, `${time}s gold ${gold}`].join('  '));
}
if (process.argv.includes('--times')) fs.writeFileSync(path.join(ROOT, DATA), text);
console.log(rows.join('\n')); console.log(bad.length ? '\nProblems:\n' + bad.join('\n') : `\n${STORY.length} story missions, no problems.`); process.exitCode = bad.length ? 1 : 0;
