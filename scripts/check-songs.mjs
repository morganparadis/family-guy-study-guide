// Checks data/songs.js: real episodes, every field filled in, valid kinds, no duplicates, no long quoted lines that could be lyrics.
import fs from 'node:fs'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const { EPISODES, SONGS_RAW, SONG_SHOTS, SONG_FRAMES, CLIPS, VIDEOS } = vm.runInNewContext(['episodes', 'songs', 'clips', 'videos'].map(f => fs.readFileSync(`${root}data/${f}.js`, 'utf8')).join('\n;') + ';({ EPISODES, SONGS_RAW, SONG_SHOTS, SONG_FRAMES, CLIPS, VIDEOS })');
const lines = raw => raw.trim().split(/\r?\n/).filter(l => l.trim());
const eps = new Set(), KINDS = ['original', 'parody', 'cover', 'played'], seen = new Set(), count = {}; let bad = 0, lastS = 0;
const fail = (...a) => { bad++; console.log('FAIL', ...a); };
for (const [s, n] of EPISODES) { let k = s + '|' + n; if (eps.has(k) && !n) k = s + '|0b'; eps.add(k); }
const slug = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['\u2019]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
for (const l of lines(SONGS_RAW)) {
  const f = l.split('|'), [s, e, title, kind, who, what, from, words] = f, at = `${s}x${e} ${title}`;
  if (f.length !== 8) { fail('needs 8 fields, has', f.length, at); continue; }
  if (!eps.has(s + '|' + e)) fail('no such episode', at);
  if (!KINDS.includes(kind)) fail('unknown kind', kind, at);
  for (const [name, x] of Object.entries({ title, who, what, words })) if (!x.trim()) fail('missing', name, at);
  if (kind === 'parody' && !from.trim()) fail('a parody needs what it is based on', at);
  if (f.some(x => x !== x.trim() || /  /.test(x))) fail('stray spaces', at);
  if (/[\u2013\u2014`]/.test(l)) fail('dash or backtick', at);
  if (what.length < 20 || what.length > 420) fail('length of what happens', what.length, at);
  if (!/[.!?]"?$/.test(what)) fail('no end punctuation', at);
  for (const q of what.match(/"[^"]+"/g) || []) if (q.split(' ').length > 12) fail('long quote, could be lyrics', at, q);
  const k = `${s}|${e}|${slug(title)}`; if (!slug(title) || seen.has(k)) fail('duplicate', at); seen.add(k);
  if (+s < lastS) fail('out of season order', at); lastS = +s; count[kind] = (count[kind] || 0) + 1;
}
for (const [k, id] of Object.entries(SONG_SHOTS)) { // a picked clip has to exist, and come from the same episode
  const [at, title] = k.split(/\|(.*)/), from = VIDEOS.find(v => v[0] === id)?.[2] || CLIPS.find(c => c[1] === id)?.[3];
  if (!seen.has(`${at.replace('x', '|')}|${slug(title)}`)) fail('a clip for a song that is not listed', k); if (from !== at) fail('the clip is from', from, k);
}
for (const [id, n] of Object.entries(SONG_FRAMES)) if (!Object.values(SONG_SHOTS).includes(id) || ![1, 2, 3].includes(n)) fail('a frame for a video no song uses', id);
console.log(seen.size, 'songs', JSON.stringify(count) + ',', bad, 'failures');
process.exit(bad ? 1 : 0);
