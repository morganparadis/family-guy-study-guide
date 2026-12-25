// Two games for the Play page, made from lists the site already has. "Casting call": match guest stars to the parts they played (data/guests.js).
// "Whose number is it?": name the song, or who sings it, from what happens in the scene (data/songs.js).
// castingDeck and tunesDeck pick what is fair to ask and deal the rounds. scripts/check-whogame.mjs runs both and makes sure no round has two right answers.
const wgSeen = new Map(), wgWords = s => { let l = wgSeen.get(s); if (!l) wgSeen.set(s, l = s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'\u2019]/g, '').split(/[^a-z0-9]+/).filter(w => w.length > 2 && !/^(the|and|with|from|for|one|others?|peters?)$/.test(w))); return l; }; // asked for the same names thousands of times
const wgShare = (a, b) => { const l = wgWords(b); return wgWords(a).some(w => l.includes(w)); };

// Parts worth asking about, by round. A part that is not here is never asked: "Woman" or "Guest voice" could be anybody.
const CASTING_PARTS = [
  'Francis Griffin|Death|Bertram|Angela|Thelma Griffin|Jillian|Kevin Swanson|Donna|Esther|Susie Swanson|Carol|Stella|Vinny|Patty|Bert|Sheila|Wild West',
  'Ponch|Fred Jones|Tom Bradford|Murphy Brown|Rocky the flying squirrel|Jean-Luc Picard|William Riker|Worf|Howard Cunningham|Hal|Scrat|Mrs. King|Lion-O|Cheetara|He-Man|Barney Stinson|Ted Mosby|Clark Griswold|Ellen Griswold|Megatron|Elyse Keaton|Steven Keaton|Dwight Schrute|Carol Brady|Leroy Jethro Gibbs|Mike Biggs|Edward Scissorhands|Hank Hill|Francine Smith|Steve Smith|Lorraine McFly|Homer Simpson|Marge Simpson|Lisa Simpson|Bob Belcher|Abduwali Muse|Zack Morris|Beavis and Butt-Head|Superintendent Chalmers|Remy|Luke Skywalker|Norm Peterson|Prince Vultan|Dr. Gregory House|Sheldon Cooper|Leonard Hofstadter|Claire Dunphy|Bobby Ewing|Pamela Ewing|Cindy Brady|Corky Sherwood|Donna Martin|Kelly Taylor|Brandon Walsh|Flint',
  'Leonard Cornfeathers|Connie D\'Amico|Gloria Ironbachs|Randall Fargus|Big Fat Paulie|Pawtucket Pat|The Bill|The Black Knight|Death\'s mother|Dave Campbell|Dotty Campbell|Mother Maggie|Pengrove Pig|Max Weinstein|Rabbi Goldberg|Mrs. Lockhart|Shauna Parks|Patrick Pewterschmidt|Justin Hackeysack|Jerry Kirkwood|Stanford Cordray|Duke Dillon|Bob Grossbeard|Avery Bullock|Tracy Flannigan|Mr. Cow|Naomi Robinson|Dick Pump|Billy Finn|Pam Fishman|Bobby Briggs|Aunt Helen|Reginald Barrington|Handy Manny|Crystal Quagmire|Bud Swanson|Karen Griffin|Rosario Vargas|Coach Doyle|Stryker Foxx|Dr. Cecil Pritchfield|Parker Stanton|Clint Beltran|Brick Baker|Old West|Rupert|The Devil|Jess|Brooke|Janet|Commander Bensinger|Professor O\'Callaghan',
  'The cult leader|Train conductor|Pub customer|Ship\'s computer|A horse|The stork|Video store clerk|One of the Silly Nannies|Fozzie Bear|New Bedford|First Step|Super Friends announcer|"Teen People" editor|Western Union man|Gus the bartender|The cat|The rancor|Santa Claus|German pilot|The warden|Flower seller|Statue of Peter\'s ancestor|Portrait of Peter\'s ancestor|Helen Keller\'s teacher|Lobster|Centipede|Volcano|Massage chair guy|Speed dater|Edison\'s assistant|Airport security worker|The Little Drummer Boy|Queen Elizabeth II|Fantasy baseball coach|Bonnie\'s prank call voice|Russian Meg|Maggie Smith\'s left eye|Maggie Smith\'s right eye|Vernon the water bear|Dog whistle|Slinky|Luna Bar lover|Car mechanic|Wombat|Pouncy|Nugget|Sauron|Blockbuster employee|Auctioneer|Leader of the retirees|Hijacker|Co-worker in cowboy boots|Oscar Wilde|Charles Dickens'
].map(l => l.split('|'));
// Left out of "Really there, or only imitated?": people behind the scenes, and a few who do not suit a game for everybody
const CASTING_SKIP = /^(Jenna Jameson|Ron Jeremy|Asa Akira|Hugh Hefner|Louis C\.K\.|Peter Chernin|Gary Newman|Dana Walden|Mark Burnett|Dick Wolf|Harvey Levin)$/;

// titleOf turns "8x0b" into the title of that episode
const castingDeck = titleOf => {
  const rows = s => s.trim().split(/\r?\n/).map(l => l.split('|')), did = new Map(), byRole = new Map(), vague = r => /^Guest voice|\b(others|two others)\b/.test(r);
  for (const [s, e, name, role, kind, note = ''] of rows(GUESTS_RAW)) {
    const ep = s + 'x' + e; if (!did.has(name)) did.set(name, []); did.get(name).push({ ep, role, self: kind === 'self' });
    if (kind !== 'role') continue; const k = name + '|' + role; if (!byRole.has(k)) byRole.set(k, { name, role, eps: [], note: '', noteEp: '' }); const p = byRole.get(k); p.eps.push(ep); if (note && !p.note) { p.note = note; p.noteEp = ep; }
  }
  const not = rows(NOT_GUESTS_RAW).map(([s, e, name, kind, voice, note]) => ({ ep: s + 'x' + e, name, old: kind !== 'imitated', voice, note })), copied = new Set(not.map(x => x.name));
  // a name in the part, or in the title printed beside it, would answer the question
  const where = p => p.eps.length < 3 ? p.eps.map(titleOf).join(' ') : '', tells = p => wgShare(p.name, p.role + ' ' + where(p));
  const levels = CASTING_PARTS.map(l => [...byRole.values()].filter(p => l.includes(p.role) && !tells(p) && !copied.has(p.role)));
  // could this person be the right answer for that part too? Anything they did that shares a word with it counts, and so does an unnamed voice in the same episode
  const could = (name, part) => did.get(name).some(x => (!x.self && (x.role === part.role || wgShare(x.role, part.role))) || (vague(x.role) && part.eps.includes(x.ep)));
  const clash = (a, b) => a.name === b.name || a.role === b.role || wgShare(a.role, b.role) || could(a.name, b) || could(b.name, a);
  const deal = (level, shuffle, used = []) => { for (let t = 0; t < 200; t++) { const out = []; for (const p of shuffle([...levels[level]])) { if (!used.includes(p.name) && out.every(q => !clash(p, q))) out.push(p); if (out.length === 4) return out; } } return []; };
  // the bonus round: nobody who was ever both, and nobody whose old footage was used
  const real = [], fake = []; for (const [name, l] of did) if (!copied.has(name) && !CASTING_SKIP.test(name)) for (const x of l) if (x.self && !wgShare(name, titleOf(x.ep))) real.push({ name, ep: x.ep, real: true });
  for (const x of not) if (!x.old && !did.has(x.name) && !not.some(y => y.old && y.name === x.name) && !wgShare(x.name, titleOf(x.ep))) fake.push({ name: x.name, ep: x.ep, real: false, voice: x.voice, note: x.note });
  const bonus = shuffle => { const n = 1 + shuffle([0, 1, 2])[0], out = []; for (const x of [...shuffle([...real]).slice(0, 12)]) if (out.length < n && !out.some(y => y.name === x.name)) out.push(x); for (const x of shuffle([...fake])) if (out.length < 4 && !out.some(y => y.name === x.name)) out.push(x); return shuffle(out); };
  return { levels, deal, bonus, real, fake, could, clash, did };
};

// ---- songs ----
const TUNE_MEN = ['Peter Griffin', 'Stewie Griffin', 'Brian Griffin', 'Chris Griffin', 'Glenn Quagmire', 'Joe Swanson', 'Cleveland Brown', 'Carter Pewterschmidt', 'Mort Goldman'], TUNE_WOMEN = ['Lois Griffin', 'Meg Griffin', 'Bonnie Swanson', 'Barbara Pewterschmidt'];
const tuneNick = n => n === 'Glenn Quagmire' ? 'Quagmire' : n.split(' ')[0];
const tunesDeck = titleOf => {
  const all = SONGS_RAW.trim().split(/\r?\n/).map(l => { const [s, e, title, kind, by, text, from] = l.split('|'); return { s: +s, ep: s + 'x' + e, title, kind, by, text, from, base: title.replace(/,? (returns|as a ballad|for the judge|instead|in German)$/i, '').replace(/, (?=[a-z]).*$|, sung by .*$/, '') }; });
  const cast = [...TUNE_MEN, ...TUNE_WOMEN].map(tuneNick), named = (s, n) => new RegExp(`\\b${n}\\b`).test(s);
  // the first sentence is the clue, and the rest waits for the answer
  const first = t => { const m = t.match(/^.*?(?<!\b(?:Dr|Mr|Mrs|Jr|St|O\.J|vs|M\.C|[A-Z]))[.!?]"?(?= |$)/); return m ? m[0] : t; };
  // a word of the title inside the clue gives it away, even with another ending
  const stem = w => w.length > 4 ? w.slice(0, 5) : w, hints = (title, s) => { const l = wgWords(s).map(stem); return wgWords(title).filter(w => w.length > 3).some(w => l.includes(stem(w))); };
  const rude = /\bAIDS\b|racy|adult|strip club|Herbert|Down's Syndrome|I Need a Jew|lick(ing)? toads|\bsexy?\b|drugs/i, made = /\b(song|songs|theme|music|number|jingle|score|rap|medley|musical|version|anthem|solo|story|dance|speech|phase|act|singing|greeting|video|opera|Debussy)\b/i;
  const fair = all.filter(x => !rude.test(x.text + ' ' + x.title)).map(x => ({ ...x, clue: first(x.text) })).filter(x => x.clue.length > 38 && !/^(In the same|The song is used|It is the music for the dance|The recording plays|It goes with|The song comes back|It ends the)/.test(x.clue)); // too little to go on
  // a real title that names nobody on the show and does not name its own singer, with a clue that does not say it
  const titled = all.filter(x => x.title === x.base && !/, [a-z]/.test(x.title) && !rude.test(x.text + ' ' + x.title) && !made.test(x.title) && !cast.some(n => named(x.title, n)) && !wgShare(x.title, x.by));
  const known = new Set(titled.map(y => y.ep + '|' + y.title)), songs = fair.filter(x => known.has(x.ep + '|' + x.title) && !hints(x.title, x.clue + ' ' + titleOf(x.ep)) && !(TUNE_MEN.includes(x.by) || TUNE_WOMEN.includes(x.by) ? false : wgShare(x.by, x.clue)));
  // who sings it: one person, and no clue left once the name is covered
  const single = x => TUNE_MEN.includes(x.by) || TUNE_WOMEN.includes(x.by);
  const singers = fair.filter(x => x.kind !== 'played' && single(x) && named(x.clue, tuneNick(x.by)) && !cast.some(n => named(x.title, n)) && !/catchphrase|out-of-breath/i.test(x.clue) && !wgShare(x.by.replace(/Griffin|Brown/, ''), titleOf(x.ep)) && !/\bthe (doctor|anchor)\b/i.test(x.clue)).map(x => ({ ...x, clue: x.clue.replace(new RegExp(`\\b(?:Young |Teenage )?${tuneNick(x.by)}\\b`, 'g'), '___') }));
  const byEp = new Map(); for (const x of all) byEp.set(x.ep, [...(byEp.get(x.ep) || []), x]); const inEp = (ep, f) => byEp.get(ep).some(f);
  // wrong answers never come from the same episode, so only one can be right. Anybody the clue names is not the singer, so they are no use as a choice
  const wrongSinger = x => (TUNE_MEN.includes(x.by) ? TUNE_MEN : TUNE_WOMEN).filter(n => n !== x.by && !named(x.clue, tuneNick(n)) && !inEp(x.ep, y => y.base === x.base && y.by.includes(n)));
  const wrongSong = (x, hard) => titled.filter(y => y.base !== x.base && y.title !== x.title && y.ep !== x.ep && !inEp(x.ep, z => z.base === y.base) && (x.kind !== 'played' || !wgShare(y.by, x.clue)) && (hard ? x.kind === 'played' ? y.kind === 'played' && Math.abs(y.s - x.s) < 3 : y.by === x.by : (y.kind === 'played') === (x.kind === 'played')));
  const four = (l, get, shuffle) => { const out = []; for (const y of shuffle([...l])) { const v = get(y); if (!out.includes(v)) out.push(v); if (out.length === 3) break; } return out; };
  const askWho = (x, shuffle) => ({ x, ask: 'who', a: x.by, opts: shuffle([x.by, ...four(wrongSinger(x), y => y, shuffle)]) });
  const askSong = (x, hard, shuffle) => ({ x, ask: 'song', hard, a: x.title, opts: shuffle([x.title, ...four(wrongSong(x, hard), y => y.title, shuffle)]) });
  const whoOk = singers.filter(x => wrongSinger(x).length >= 3), songOk = songs.filter(x => new Set(wrongSong(x).map(y => y.title)).size >= 3), hardOk = songs.filter(x => new Set(wrongSong(x, true).map(y => y.title)).size >= 3);
  // ten questions: singers and songs in turn, then songs where the wrong choices are from the same singer or the same years. New ones come before ones you have had
  const deal = (shuffle, had = {}) => {
    const eps = new Set(), out = [], key = x => x.ep + '|' + x.title, took = {}; let last = '';
    const take = l => { const s = shuffle([...l]).sort((a, b) => (had[key(a)] || 0) - (had[key(b)] || 0)), x = s.find(x => !eps.has(x.ep) && x.by !== last && (took[x.by] || 0) < 2) || s.find(x => !eps.has(x.ep)); eps.add(x.ep); took[x.by] = (took[x.by] || 0) + 1; last = x.by; return x; };
    for (let i = 0; i < 10; i++) out.push(i > 6 ? askSong(take(hardOk), true, shuffle) : i % 2 ? askSong(take(songOk), false, shuffle) : askWho(take(whoOk), shuffle)); return out;
  };
  return { all, whoOk, songOk, hardOk, wrongSinger, wrongSong, askWho, askSong, deal, key: x => x.ep + '|' + x.title };
};

// drawings of our own for the tiles and the search page
const WG_ART = {
  casting: '<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A movie clapperboard" style="width:100%;height:100%;display:block"><path fill="#ffd60a" d="M0 0h320v200H0z"/><g transform="translate(48 33) scale(.7)" stroke="#111" stroke-width="6" stroke-linejoin="round"><path fill="#fff" d="M82 84h156v92H82z"/><path fill="#111" d="M82 62h156v24H82z"/><path fill="#fff" d="M100 62h24l-14 24H86zM148 62h24l-14 24h-24zM196 62h24l-14 24h-24z"/><g transform="rotate(-14 82 60)"><path fill="#111" d="M82 36h156v24H82z"/><path fill="#fff" d="M92 36h24l14 24h-24zM140 36h24l14 24h-24zM188 36h24l14 24h-24z"/></g><path fill="#d2161e" d="M160 100l8 18 20 2-15 13 5 20-18-11-18 11 5-20-15-13 20-2z"/></g></svg>',
  tunes: '<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A record with music notes" style="width:100%;height:100%;display:block"><path fill="#d2161e" d="M0 0h320v200H0z"/><g transform="translate(48 33) scale(.7)" stroke="#111" stroke-width="6" stroke-linejoin="round"><circle cx="138" cy="104" r="76" fill="#222"/><circle cx="138" cy="104" r="56" fill="none" stroke="#555" stroke-width="3"/><circle cx="138" cy="104" r="42" fill="none" stroke="#555" stroke-width="3"/><circle cx="138" cy="104" r="26" fill="#ffd60a"/><circle cx="138" cy="104" r="5" fill="#111"/><path fill="#ffd60a" d="M226 44l58-14v88h-12V60l-34 8v72h-12z"/><ellipse cx="222" cy="142" rx="17" ry="12" fill="#ffd60a"/><ellipse cx="268" cy="120" rx="17" ry="12" fill="#ffd60a"/></g></svg>'
};
const WG_GAMES = [
  { id: 'casting', title: 'Casting call', say: 'Match four guest stars to the parts they played. Then tell who was really there from who was only imitated.', words: 'game play guest stars actors voices match matching casting roles' },
  { id: 'tunes', title: 'Whose number is it?', say: 'Here is the scene. Name the song, or who sings it.', words: 'game play songs music sing singer guess the song name that tune' }
];

const startWhoGame = h => {
  const { el, esc, plural, shuffle, faceOf, people, byCode, epHref, F, save, win, party, back } = h;
  const titleOf = c => byCode(c)?.title || '', at = q => el().querySelector(q), link = (c, dot = '') => { const e = byCode(c); return e ? `<a href="${epHref(e)}">"${esc(e.title)}${dot}"</a>` : ''; }, quoted = (t, dot = '') => `"${esc(t.replace(/"/g, "'"))}${dot}"`;
  const top = () => { el().scrollIntoView({ block: 'start' }); at('h2')?.focus({ preventScroll: true }); };
  const lately = [[], [], [], []]; // who came up in each round of the last few games, so Play again brings new people
  let deck = null, stars = null, tunes = null;
  const casting0 = () => { if (!deck) { deck = castingDeck(titleOf); const g = guestData({ byCode, people }); stars = new Map(g.all.map(x => [x.name, x])); } return deck; };
  const partFace = p => { const x = stars.get(p.name)?.all.find(x => x.role === p.role && x.who); return x ? faceOf(x.who.slug) : ''; };
  const starLink = n => { const g = stars.get(n); return g ? `<a href="#guests/${g.slug}">${esc(n)}</a>` : esc(n); };
  const seasonOf = c => { const e = byCode(c); return e ? e.e === 0 || e.n === 0 || /^0/.test(String(e.n)) ? 'a special' : `season ${e.s}` : ''; };

  // a game left halfway, until the page is closed: { say, go }. An answer has links to read more, and following one should not end the game
  let castHalf = null, tuneHalf = null;
  const rejoin = half => half ? `<button class="btn go" data-resume>${half.say}</button>` : '';

  // ---- Casting call ----
  const ROUNDS = [['The regulars', 'These people keep coming back to Quahog.'], ['On loan from another show', 'Most of these characters live somewhere else and dropped in.'], ['One of the neighbors', 'Parts made for this show, big and small.'], ['Blink and you miss it', 'Tiny parts, famous voices.']], FULL = 20;
  const casting = () => {
    casting0(); const used = []; let round = 0, score = 0, paid = 0; const marks = [];
    const intro = () => {
      el().innerHTML = `<h2 class="wg-h" tabindex="-1">Casting call</h2><div class="card wg-intro"><div class="wg-art">${WG_ART.casting}</div><div><p>Four guest stars, four parts. Put each star with the part they played, then check your casting. There are four rounds, and each is harder than the last.</p><p>Then a bonus round: were they really there, or did somebody imitate them?</p><p>Each one you get right pays a point, and a perfect round pays two more. <b>${F.best.casting ? `Your best is ${F.best.casting} of ${FULL}.` : 'No score yet.'}</b></p></div></div><div class="row">${rejoin(castHalf)}<button class="btn${castHalf ? '' : ' go'}" data-go>${castHalf ? 'Start over' : 'Start casting'}</button>${back}</div>`;
      el().onclick = e => { if (e.target.closest('[data-resume]')) castHalf.go(); else if (e.target.closest('[data-go]')) { play(); top(); } };
    };
    const head = (name, say, n) => `<div class="row spread"><b>Round ${n} of 5</b><b>${score} right</b></div><div class="bar"><i style="width:${(n - 1) * 20}%"></i></div><h2 class="wg-h" tabindex="-1">${name}</h2><p>${say}</p>`;
    const play = () => {
      castHalf = round ? { say: `Pick up at round ${round + 1}`, go: () => { play(); top(); } } : null;
      const rested = deck.deal(round, shuffle, [...used, ...lately[round]]), want = rested.length ? rested : deck.deal(round, shuffle, used), names = shuffle(want.map(p => p.name)), put = [null, null, null, null]; let held = null; used.push(...names); lately[round] = [...lately[round], ...names].slice(round ? -24 : -8);
      const whereAt = p => p.eps.length > 2 ? `In ${p.eps.length} episodes` : p.eps.map((c, k) => quoted(titleOf(c), k === p.eps.length - 1 ? ',' : '')).join(' and ') + ` ${seasonOf(p.eps[0])}`;
      el().innerHTML = `${head(...ROUNDS[round], round + 1)}<div class="wg-board"><div class="wg-stars" role="group" aria-label="Guest stars"></div><div class="wg-parts" role="group" aria-label="Parts"></div></div><p class="so-say" role="status" data-say>Pick a star, then pick a part.${matchMedia('(hover:hover)').matches ? ' Keys 1 to 4 and A to D work too.' : ''}</p><div class="row"><button class="btn go" data-check aria-disabled="true">Check the casting</button><a class="lk" href="#play">Leave the game</a></div>`;
      const say = t => { at('[data-say]').textContent = t; };
      at('.wg-stars').innerHTML = names.map((n, i) => `<button data-star="${i}" aria-pressed="false"><b aria-hidden="true">${i + 1}</b><span>${esc(n)}</span></button>`).join('');
      at('.wg-parts').innerHTML = want.map((p, i) => `<button data-part="${i}">${partFace(p)}<span class="wg-role"><b>${esc(p.role)}</b><small>${whereAt(p)}</small></span><em></em></button>`).join('');
      const paint = () => {
        el().querySelectorAll('[data-star]').forEach((b, i) => { b.setAttribute('aria-pressed', held === i); b.classList.toggle('used', put.includes(i)); b.setAttribute('aria-label', names[i] + (put.includes(i) ? `, cast as ${want[put.indexOf(i)].role}` : '')); });
        el().querySelectorAll('[data-part]').forEach((b, i) => { b.lastChild.innerHTML = put[i] == null ? `<i aria-hidden="true">${'ABCD'[i]}</i> Nobody yet` : esc(names[put[i]]); b.classList.toggle('full', put[i] != null); });
        at('[data-check]').setAttribute('aria-disabled', put.includes(null));
      };
      const star = i => { held = held === i ? null : i; paint(); say(held == null ? 'Pick a star.' : `Which part did ${names[i]} play?`); };
      const part = i => {
        if (held == null) { if (put[i] == null) { say('Pick a star first.'); return; } held = put[i]; put[i] = null; paint(); say(`${names[held]} is free again. Pick another part.`); return; }
        const was = put.indexOf(held); if (was >= 0) put[was] = put[i]; put[i] = held; say(`${names[held]} is cast as ${want[i].role}.${put.includes(null) ? '' : ' Every part is filled. Check it, or switch people around.'}`); held = null; paint();
      };
      const check = () => {
        if (put.includes(null)) { say('Fill every part first.'); return; }
        const ok = want.map((p, i) => names[put[i]] === p.name), n = ok.filter(Boolean).length; score += n; marks.push(n); if (n) { paid += n + (n === 4 ? 2 : 0); win(n + (n === 4 ? 2 : 0)); }
        const did = (p, i) => { const g = names[put[i]], q = want.find(q => q.name === g); return `You cast ${esc(g)}, who really played ${esc(q.role)}.`; };
        el().innerHTML = `${head(...ROUNDS[round], round + 1)}<p class="so-say" data-told>${n === 4 ? 'Perfect casting. Two extra points for the set.' : n ? `${n} of 4 right.` : 'None of those. Here is who really played whom.'}</p><ul class="wg-told">${want.map((p, i) => `<li class="${ok[i] ? 'yes' : 'no'}">${partFace(p)}<div><p><b>${starLink(p.name)}</b> played <b>${esc(p.role)}</b>${p.eps.length > 2 ? ` in ${p.eps.length} episodes, starting with ${link(p.eps[0], '.')}` : ` in ${p.eps.map((c, k) => link(c, k === p.eps.length - 1 ? '.' : '')).join(' and ')}`}</p>${ok[i] ? '' : `<p>${did(p, i)}</p>`}${p.note ? `<p class="meta">${p.eps.length > 1 ? `From ${link(p.noteEp)}: ` : ''}${esc(p.note)}</p>` : ''}</div><strong>${ok[i] ? 'Right' : 'Not quite'}</strong></li>`).join('')}</ul><div class="row"><button class="btn go" data-next>${round < 3 ? 'Next round' : 'Bonus round'}</button><a class="lk" href="#play">Leave the game</a></div>`;
        const on = () => { round++; if (round < 4) play(); else extra(); top(); }; castHalf = { say: round < 3 ? `Pick up at round ${round + 2}` : 'Pick up at the bonus round', go: on };
        el().onclick = e => { if (e.target.closest('[data-next]')) on(); }; el().scrollIntoView({ block: 'start' }); at('[data-next]').focus({ preventScroll: true });
      };
      el().onclick = e => { const s = e.target.closest('[data-star]'), p = e.target.closest('[data-part]'); if (s) star(+s.dataset.star); else if (p) part(+p.dataset.part); else if (e.target.closest('[data-check]')) check(); };
      keys(e => { const n = '1234'.indexOf(e.key), k = 'abcd'.indexOf(e.key.toLowerCase()); if (n >= 0) { star(n); return true; } if (k >= 0) { part(k); return true; } }); paint();
    };
    const extra = () => {
      castHalf = { say: 'Pick up at the bonus round', go: () => { extra(); top(); } }; const l = deck.bonus(shuffle), said = [null, null, null, null];
      el().innerHTML = `${head('Bonus: really there, or only imitated?', 'Some of these famous people really took part in the episode. For the others, somebody else did an impression.', 5)}<ul class="wg-real">${l.map((x, i) => `<li><div id="wg-r${i}"><b>${esc(x.name)}</b><small>${quoted(titleOf(x.ep), ',')} ${seasonOf(x.ep)}</small></div><div class="wg-two" role="group" aria-labelledby="wg-r${i}"><button data-r="${i}" data-v="1" aria-pressed="false">Really there</button><button data-r="${i}" data-v="0" aria-pressed="false">Imitated</button></div></li>`).join('')}</ul><p class="so-say" role="status" data-say></p><div class="row"><button class="btn go" data-check aria-disabled="true">Check all four</button><a class="lk" href="#play">Leave the game</a></div>`;
      el().onclick = e => {
        const b = e.target.closest('[data-r]'); if (b) { said[+b.dataset.r] = b.dataset.v === '1'; b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); at('[data-check]').setAttribute('aria-disabled', said.includes(null)); at('[data-say]').textContent = ''; return; }
        if (!e.target.closest('[data-check]')) return; if (said.includes(null)) { at('[data-say]').textContent = 'Answer all four first.'; return; }
        const n = l.filter((x, i) => x.real === said[i]).length; score += n; marks.push(n); paid += n; if (n) win(n); over(l, said, n);
      };
    };
    const over = (l, said, n) => {
      castHalf = null; const was = F.best.casting || 0; F.best.casting = Math.max(was, score); save(); if (score >= 16) party();
      el().innerHTML = `${endBox({ head: `You got ${score} of ${FULL}`, pay: paid, stamp: score === FULL ? 'Perfect!' : was && score > was ? 'New best!' : score >= 16 ? 'Nice!' : '', say: `${score === FULL ? 'You should be running the casting department.' : score > 14 ? 'You read the credits, and it shows.' : score > 8 ? 'You know a voice when you hear one.' : 'Listen closely the next time a stranger walks into the Clam.'} ${score > was ? was ? `That beats your old best of ${was}.` : 'That is your first score to beat.' : `Your best is ${F.best.casting}.`}`,
        row: '<button class="btn go" data-again>Play again</button><a class="btn" href="#play/tunes">Name that song</a><a class="lk" href="#guests">Every guest star</a><a class="lk" href="#play">More games</a>' })}<p class="marks">${marks.map((m, i) => `<i class="${m === 4 ? 'y' : 'n'}">${i < 4 ? `Round ${i + 1}` : 'Bonus'}: ${m} of 4</i>`).join('')}</p><h3 class="so-why">Really there, or only imitated? ${n} of 4</h3><ul class="wg-told">${l.map((x, i) => `<li class="${x.real === said[i] ? 'yes' : 'no'}"><div><p><b>${x.real ? starLink(x.name) : esc(x.name)}</b> ${x.real ? 'was really there' : `was imitated by ${esc(x.voice)}`} in ${link(x.ep, '.')}</p>${x.note ? `<p class="meta">${esc(x.note)}</p>` : ''}</div><strong>${x.real === said[i] ? 'Right' : 'Not quite'}</strong></li>`).join('')}</ul>`;
      el().onclick = e => { if (e.target.closest('[data-again]')) { casting(); at('[data-go]').click(); } }; top();
    };
    intro();
  };
  // letters and numbers work while the board is up. The listener leaves with the board
  const keys = f => { const box = el().querySelector('.wg-board'), on = e => { if (!box.isConnected || !box.offsetParent) { removeEventListener('keydown', on); return; } if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return; if (f(e)) e.preventDefault(); }; addEventListener('keydown', on); };

  // ---- Whose number is it? ----
  const KIND = { original: 'Written for the show', parody: 'A parody', cover: 'A song they cover', played: 'Music that plays in the scene' }, TOTAL = 10;
  const blank = s => esc(s).replace(/___/g, '<u aria-label="blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>');
  const shot = x => {
    const id = SONG_SHOTS[x.ep + '|' + x.title], v = id && VIDEOS.some(v => v[0] === id); if (id) return `<figure class="wg-shot"><img src="${v ? `https://i.ytimg.com/vi/${id}/${SONG_FRAMES[id] ? 'hq' + SONG_FRAMES[id] : 'hqdefault'}.jpg` : `https://media.giphy.com/media/${id}/480w_s.jpg`}" alt="${esc(x.title)} on the show"><figcaption>The moment itself</figcaption></figure>`;
    const e = byCode(x.ep), n = e && STILLS[e.s + 'x' + e.n]; return n ? `<figure class="wg-shot"><img src="https://static.tvmaze.com/uploads/images/medium_landscape/${Math.floor(n / 2500)}/${n}.jpg" alt="Scene from ${esc(e.title)}"><figcaption>Another scene from this episode</figcaption></figure>` : '';
  };
  const tune = () => {
    tunes ||= tunesDeck(titleOf); let qs, i = 0, right = 0, paid = 0; const miss = [];
    const intro = () => {
      el().innerHTML = `<h2 class="wg-h" tabindex="-1">Whose number is it?</h2><div class="card wg-intro"><div class="wg-art">${WG_ART.tunes}</div><div><p>We tell you what happens in the scene. You name the song, or who sings it. Ten questions, and the last three are mean: every choice is by the same singer, or from the same years of the show. A right answer pays 2 points, and 3 for the mean ones.</p><p><b>${F.best.tunes ? `Your best is ${F.best.tunes} of ${TOTAL}.` : 'No score yet.'}</b></p></div></div><div class="row">${rejoin(tuneHalf)}<button class="btn${tuneHalf ? '' : ' go'}" data-go>${tuneHalf ? 'Start over' : 'Start the music'}</button>${back}</div>`;
      el().onclick = e => { if (e.target.closest('[data-resume]')) tuneHalf.go(); else if (e.target.closest('[data-go]')) begin(); };
    };
    const begin = () => { qs = tunes.deal(shuffle, F.tuned || {}); i = 0; right = 0; paid = 0; miss.length = 0; ask(); top(); };
    const ask = pick => {
      const { x, ask: kind, a, opts, hard } = qs[i], done = pick != null, ok = done && opts[pick] === a, pay = hard ? 3 : 2;
      if (done) { if (ok) { right++; paid += pay; win(pay); } else miss.push(qs[i]); const had = F.tuned ||= {}; had[tunes.key(x)] = (had[tunes.key(x)] || 0) + 1; save(); }
      el().innerHTML = `<div class="row spread"><b>Number ${i + 1} of ${TOTAL}</b><b>${right} right</b></div><div class="bar"><i style="width:${(i + done) / TOTAL * 100}%"></i></div><h2 class="wg-h" tabindex="-1">${kind === 'who' ? 'Who performs it?' : 'Which song is it?'}</h2>
      <div class="card wg-board"><p class="meta">"${esc(titleOf(x.ep).replace(/"/g, "'"))}," ${seasonOf(x.ep)}. ${KIND[x.kind]}${kind === 'who' ? `: <b>${quoted(x.title)}</b>` : ''}</p><p class="q" id="wg-q">${blank(x.clue)}</p><div class="ans" role="group" aria-labelledby="wg-q">${opts.map((o, k) => `<button data-pick="${k}"${done ? ' disabled' : ''} class="${done ? o === a ? 'yes' : k === pick ? 'no' : '' : ''}">${k + 1}. ${esc(o)}${done && o === a ? ' (correct)' : done && k === pick ? ' (your answer)' : ''}</button>`).join('')}</div>
      ${done ? `<div class="wg-after">${shot(x)}<div data-told><p><b>${ok ? 'Right.' : 'Not quite.'}</b> ${esc(x.text)}</p><p class="meta"><b>${quoted(x.title)}</b><br>${x.kind === 'played' ? 'By' : 'Performed by'}: ${esc(x.by)}${x.from ? `<br>${x.kind === 'cover' ? 'Where it comes from' : 'Based on'}: ${esc(x.from)}` : ''}</p><p>${link(x.ep)}</p></div></div>` : ''}</div>
      <div class="row">${done ? `<button class="btn go" data-next>${i + 1 < TOTAL ? 'Next number' : 'See how you did'}</button>` : ''}<a class="lk" href="#play">Leave the game</a></div>`;
      const on = () => { if (done) i++; if (i < TOTAL) { ask(); top(); } else over(); }; tuneHalf = done || i ? { say: done && i + 1 === TOTAL ? 'See how you did' : `Pick up at number ${i + 1 + done}`, go: on } : null;
      const choose = k => { ask(k); at('[data-next]').focus({ preventScroll: true }); at('.wg-after').scrollIntoView({ block: 'nearest' }); };
      if (!done) keys(e => { const k = '1234'.indexOf(e.key); if (k >= 0 && k < opts.length) { choose(k); return true; } });
      el().onclick = e => { const p = e.target.closest('[data-pick]'); if (p && !done) choose(+p.dataset.pick); else if (e.target.closest('[data-next]')) on(); };
    };
    const over = () => {
      tuneHalf = null; const was = F.best.tunes || 0; F.best.tunes = Math.max(was, right); save(); if (right >= 8) party();
      el().innerHTML = `${endBox({ head: `You got ${right} of ${TOTAL}`, pay: paid, stamp: right === TOTAL ? 'Perfect!' : was && right > was ? 'New best!' : right >= 8 ? 'Nice!' : '', say: `${right === TOTAL ? 'Take a bow. The band is still clapping.' : right > 6 ? 'You could sit in with the orchestra.' : right > 3 ? 'You can carry a tune.' : 'Time to turn up the volume and start again.'} ${right > was ? was ? `That beats your old best of ${was}.` : 'That is your first score to beat.' : `Your best is ${F.best.tunes || 0}.`}`,
        row: '<button class="btn go" data-again>Play again</button><a class="btn" href="#play/casting">Play Casting call</a><a class="lk" href="#songs">Every song on the show</a><a class="lk" href="#play">More games</a>' })}${miss.length ? `<div class="card"><h3 style="margin:0">Worth another listen</h3><ul class="miss">${miss.map(({ x, a, ask }) => `<li>${esc(x.text)}<br><b>${ask === 'who' ? `${esc(a)}</b>, ${quoted(x.title)}` : `${quoted(a)}</b>`} in ${link(x.ep)}</li>`).join('')}</ul></div>` : ''}`;
      el().onclick = e => { if (e.target.closest('[data-again]')) begin(); }; top();
    };
    intro();
  };
  return { casting, tunes: tune };
};
