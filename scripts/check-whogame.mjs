// Checks the two games in whogame.js. Casting call: no round where a star fits two parts, no part that names its star, and nobody from the imitated list
// passed off as a guest. Whose number is it?: one right answer to a question, and no clue or title that gives it away. Deals thousands of rounds.
import fs from 'node:fs'; import vm from 'node:vm';
const root = new URL('../', import.meta.url), box = vm.createContext({});
for (const f of ['data/episodes.js', 'data/characters.js', 'data/guests.js', 'data/songs.js', 'data/clips.js', 'data/videos.js', 'whogame.js']) vm.runInContext(fs.readFileSync(new URL(f, root), 'utf8'), box, { filename: f });
const titles = new Map(); for (const [s, e, t] of vm.runInContext('EPISODES', box)) { let k = s + 'x' + e; if (titles.has(k)) k += 'b'; titles.set(k, t); }
box.titleOf = c => { if (!titles.has(c)) throw new Error('no episode ' + c); return titles.get(c); };
const { D, U, PARTS, SHARE, WORDS, GUESTS, NOT, CHARS, MEN, WOMEN } = vm.runInContext('({ D: castingDeck(titleOf), U: tunesDeck(titleOf), PARTS: CASTING_PARTS, SHARE: wgShare, WORDS: wgWords, GUESTS: GUESTS_RAW, NOT: NOT_GUESTS_RAW, CHARS: CHARACTERS_RAW, MEN: TUNE_MEN, WOMEN: TUNE_WOMEN })', box);
let bad = 0; const fail = (...a) => { if (++bad < 40) console.log('FAIL', ...a); };
let seed = 7; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648, shuffle = l => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
const rows = s => s.trim().split(/\r?\n/).map(l => l.split('|')), guests = rows(GUESTS), not = rows(NOT), ROUNDS = 500;

// ---- Casting call. The right answers are worked out here from the lists again, not taken from the game ----
const flat = PARTS.flat(); if (new Set(flat).size !== flat.length) fail('a part is in two rounds'); for (const r of flat) if (!guests.some(g => g[3] === r && g[4] === 'role')) fail('no such part in data/guests.js', r);
const everDid = new Map(); for (const [s, e, name, role, kind] of guests) if (kind === 'role') everDid.set(name, [...(everDid.get(name) || []), { role, ep: s + 'x' + e }]);
// what the character files say about who has voiced whom
const voiced = CHARS.trim().split(/\r?\n/).filter(l => l.startsWith('# ')).map(l => l.slice(2).split('|')).map(f => ({ name: f[1], line: f.join('|') }));
const fits = (star, part) => everDid.get(star).some(x => SHARE(x.role, part.role)) || voiced.some(c => c.line.includes(star) && !/\(/.test(c.name) && SHARE(c.name, part.role) && WORDS(c.name).every(w => WORDS(part.role).includes(w)));
D.levels.forEach((l, i) => { if (new Set(l.map(p => p.name)).size < 12) fail('too few stars in round', i + 1, l.length); for (const p of l) { if (SHARE(p.name, p.role)) fail('the part names its star', p.name, p.role); if (!guests.some(g => g[2] === p.name && g[3] === p.role && g[4] === 'role')) fail('not in the list', p.name, p.role); } });
const seen = new Set();
for (let n = 0; n < ROUNDS; n++) {
  const used = []; for (let i = 0; i < 4; i++) {
    const l = D.deal(i, shuffle, used); if (l.length !== 4) { fail('could not deal round', i + 1); continue; } used.push(...l.map(p => p.name));
    for (const a of l) { seen.add(a.name + '|' + a.role); for (const b of l) if (a !== b && fits(a.name, b)) fail('two right matches', a.name, 'also fits', b.role); }
  }
  if (new Set(used).size !== 16) fail('a star came up twice in one game');
  const b = D.bonus(shuffle), kinds = new Set(b.map(x => x.real)); if (b.length !== 4 || new Set(b.map(x => x.name)).size !== 4 || kinds.size !== 2) fail('bonus round', b.map(x => x.name).join());
  for (const x of b) { const [s, e] = x.ep.split('x'), g = guests.some(r => r[0] === s && r[1] === e && r[2] === x.name && r[4] === 'self'), c = not.filter(r => r[2] === x.name); if (x.real ? !g || c.length : g || !c.some(r => r[0] === s && r[1] === e && r[3] === 'imitated') || guests.some(r => r[2] === x.name)) fail('really there or imitated?', x.name, x.ep); }
}

// ---- Whose number is it? ----
const base = t => t.replace(/, [a-z].*$/, '').toLowerCase();
const asked = new Set(), one = q => {
  const { x, a, opts, ask } = q, at = `${x.ep} ${x.title}`; asked.add(ask + at);
  if (opts.length !== 4 || new Set(opts).size !== 4 || opts.filter(o => o === a).length !== 1) fail('needs four different choices', at, opts.join(' / '));
  const here = U.all.filter(y => y.ep === x.ep);
  if (ask === 'song') { for (const o of opts) if (o !== a && here.some(y => base(y.title) === base(o))) fail('two right songs', at, o); if (new Set(opts.map(base)).size !== 4) fail('one song twice', at); }
  else {
    const nick = n => n === 'Glenn Quagmire' ? 'Quagmire' : n.split(' ')[0]; if (!x.clue.includes('___')) fail('nothing is blank', at);
    for (const o of opts) { if (o !== a && here.some(y => base(y.title) === base(x.title) && y.by.includes(o))) fail('two right singers', at, o); if (new RegExp(`\\b${nick(o)}\\b`).test(x.clue + ' ' + x.title)) fail('the clue names a choice', at, o); }
    if (!opts.every(o => MEN.includes(o)) && !opts.every(o => WOMEN.includes(o))) fail('"he" or "she" gives it away', at);
  }
  if (ask === 'song' && WORDS(x.title).some(w => w.length > 3 && WORDS(x.clue).includes(w))) fail('the clue says the title', at, x.clue); if (SHARE(x.title, x.by)) fail('the title names its singer', at);
  if (!/[.!?]"?$/.test(x.clue)) fail('the clue is cut off', at, x.clue);
};
for (const x of U.whoOk) for (let i = 0; i < 20; i++) one(U.askWho(x, shuffle)); for (const x of U.songOk) for (let i = 0; i < 20; i++) one(U.askSong(x, false, shuffle)); for (const x of U.hardOk) for (let i = 0; i < 20; i++) one(U.askSong(x, true, shuffle));
for (let n = 0; n < ROUNDS / 10; n++) { const l = U.deal(shuffle); if (l.length !== 10 || new Set(l.map(q => q.x.ep)).size !== 10) fail('a game needs ten numbers from ten episodes'); l.forEach(one); }
console.log(`Casting call: ${D.levels.map(l => l.length).join(', ')} parts by round, ${seen.size} dealt, ${D.real.length} real and ${D.fake.length} imitated. Whose number is it?: ${U.whoOk.length} singers, ${U.songOk.length} songs, ${U.hardOk.length} hard ones. ${ROUNDS} games, ${bad} problems`);
process.exit(bad ? 1 : 0);
