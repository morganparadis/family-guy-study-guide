// The search behind the big box on the first page: finds things for how a fan really types.
// It forgives spelling, knows words that mean the same, adds up everything we know about an episode, and answers plain questions
// with words taken from the data files. Nothing is sent anywhere. The index is built the first time somebody uses the box.
// app.js hands over the data and draws the results. scripts/check-search.mjs measures how often the right thing comes first.
const makeSearch = (get, { norm, esc, day, extra = {} }) => {
  // ---- words ----
  const onTvWord = { show: 'tv show program television series', film: 'movie film trailer', ad: 'commercial ad advertisement', product: 'product brand', brand: 'store shop company business', book: 'book novel author', stage: 'play musical theater stage', game: 'video game arcade', act: 'band album singer music group', press: 'newspaper magazine paper', air: 'radio podcast station channel' };
  const STOP = new Set(('a an the and or of to in on at is are was were be been it its that thats this there theres with for from by as he hes she shes they theyre them his her their him i im me my you your we us when where who whos whose what whats which one ones do does did has have had about like get gets got getting go goes going gone went into out up down then so some part episode episodes ep scene scenes cutaway family guy show joke gag thing remember called name named how why can will would his hers himself herself really just but if not no all any ' +
    'clip video bit time only also s t').split(' '));
  // words whose other forms do not follow the rules
  const ODD = Object.fromEntries('won:win lost:lose sold:sell met:meet bought:buy stole:steal stolen:steal fought:fight forgot:forget forgotten:forget found:find caught:catch drove:drive driven:drive wrote:write written:write sang:sing sung:sing ran:run shot:shoot left:leave fell:fall gave:give made:make ate:eat eaten:eat drank:drink drunk:drink broke:break broken:break came:come became:become took:take taken:take said:say told:tell taught:teach kept:keep held:hold hid:hide hidden:hide blew:blow threw:throw flew:fly wore:wear women:woman men:man children:child feet:foot teeth:tooth wives:wife mice:mouse died:die dying:die dead:die death:die dies:die knives:knife married:marry marries:marry marriage:marry marrying:marry pregnancy:pregnant thieves:thief choking:choke choked:choke bitten:bite rode:ride swam:swim stuck:stick beaten:beat dug:dig froze:freeze frozen:freeze'.split(' ').map(x => x.split(':')));
  const root = w => {
    w = ODD[w] || w; const n = w.length;
    if (n > 4 && /ie[sd]$/.test(w)) w = w.slice(0, -3) + 'y'; else if (n > 4 && w.endsWith('ie')) w = w.slice(0, -2) + 'y'; else if (n > 5 && w.endsWith('ing')) w = w.slice(0, -3).replace(/([bdgmnprt])\1$/, '$1'); else if (n > 4 && w.endsWith('ed')) w = w.slice(0, -2).replace(/([bdgmnprt])\1$/, '$1'); else if (n > 3 && w.endsWith('s') && !/[su]s$|^(lois|chris|james|jesus)$/.test(w)) w = w.slice(0, -1);
    return w.length > 3 && w.endsWith('e') ? w.slice(0, -1) : w;
  };
  const bare = q => String(q || '').replace(/(\w\w)['\u2019]s\b/gi, '$1'); // "Williams's" and "Snelling's" are about Williams and Snelling
  const split = s => norm(String(s || '')).split(/[^a-z0-9]+/).filter(Boolean);
  // words that mean nearly the same thing. A match on one of these counts for less than the word itself
  const SAME = `movie film cinema|song music sing tune musical number|kid child boy baby toddler|doctor hospital surgeon medical|car drive vehicle|fight brawl battle punch box beat|drunk beer drink alcohol booze|dog puppy canine|police cop officer|arrest jail prison convict inmate|president politician government|church religion heaven pope preacher|die kill murder|job work office employ career|school teacher class student|fat overweight obese|commercial ad advertisement|robot machine android|space alien ufo astronaut|gun shoot rifle|cry tears sad|old elderly senior aging|money rich cash wealthy|plane airplane flight pilot fly|chicken rooster|dad father daddy|mom mother mommy|wife marry husband wedding bride|dance ballet|food eat restaurant|cartoon animated animation|bathroom toilet|fcc censorship censor|universe multiverse dimension|hurt injure injury pain|internet computer online web|steal theft shoplift kleptomania thief robbery|sex romance affair cheat|pregnant birth vasectomy
    dumb stupid idiot genius retarded intelligence|sick ill cancer disease|signal transmitter outage cable satellite broadcast|tv television station network|weed marijuana pot cannabis|cocaine drugs|legal legalize legalization|teddy bear rupert|country nation secede|hurricane storm|island stranded castaway desert|vault bank|backward reverse|forget memory amnesia|sue lawsuit harassment court trial|makeover popular|boxer boxing|mayor election|walk leg transplant|wheelchair paralyze disabled|steroid muscle|heir inheritance fortune|fire job unemployed quit|lottery ticket jackpot|sexy handsome attractive|gay lesbian homosexual|trans transition transgender woman|swap switch trade|small tiny shrink|therapist psychologist therapy counselor|kidnap abduct hostage captive|blind sightless|twin double clone|future grown adult|redneck southern hillbilly|mansion estate|dolphin whale|santa christmas|jew jewish hebrew|nazi hitler german germany|address street house live|boss manager|sister sibling brother|owner own|paralympics decathlon|psychic medium|store shop market supermarket grocery|pharmacy drugstore|candy piece trail|quote catchphrase|novel book write author|maid cleaning housekeeper|girlfriend boyfriend date`.split(/\|\s*|\n\s*/).map(g => [...new Set(g.trim().split(' ').map(root))]);
  const syn = new Map(); for (const g of SAME) for (const w of g) syn.set(w, [...new Set([...(syn.get(w) || []), ...g.filter(x => x !== w)])]);
  // what a word sounds like, so "coolaid" and "kool aid" agree
  const sound = w => w.replace(/(ie|ey|y)$/, 'i').replace(/^kn/, 'n').replace(/^wr/, 'r').replace(/s?ch(?=[mnlrw])/g, 'sh').replace(/dt/g, 't').replace(/ph/g, 'f').replace(/ck|c(?![eiyh])|q/g, 'k').replace(/y/g, 'i').replace(/z/g, 's').replace(/ew|ue/g, 'u').replace(/(.)\1/g, '$1');
  // how many slips apart two words are, where two letters the wrong way round is one slip. Gives up past the limit
  let r0 = new Uint8Array(64), r1 = new Uint8Array(64), r2 = new Uint8Array(64);
  const slips = (a, b, max) => {
    const n = a.length, m = b.length; if (Math.abs(n - m) > max || n > 60 || m > 60) return 9; for (let j = 0; j <= m; j++) r1[j] = j;
    for (let i = 1; i <= n; i++) {
      const x = a.charCodeAt(i - 1), px = i > 1 ? a.charCodeAt(i - 2) : 0; let low = r2[0] = i;
      for (let j = 1; j <= m; j++) { const y = b.charCodeAt(j - 1); let v = r1[j - 1] + (x === y ? 0 : 1); if (r1[j] + 1 < v) v = r1[j] + 1; if (r2[j - 1] + 1 < v) v = r2[j - 1] + 1; if (j > 1 && x === b.charCodeAt(j - 2) && px === y && r0[j - 2] + 1 < v) v = r0[j - 2] + 1; r2[j] = v; if (v < low) low = v; }
      if (low > max) return 9; const t = r0; r0 = r1; r1 = r2; r2 = t;
    }
    return r1[m];
  };
  const letters = w => { let m = 0; for (let i = 0; i < w.length; i++) { const c = w.charCodeAt(i); m |= 1 << (c > 96 ? c - 97 : 26 + c % 5); } return m; }, bits = x => { x -= x >>> 1 & 0x55555555; x = (x & 0x33333333) + (x >>> 2 & 0x33333333); return Math.imul(x + (x >>> 4) & 0x0f0f0f0f, 0x01010101) >>> 24; };

  // plain words people use for an episode that its own summary does not say. Each one fits what the summary describes
  const NICK = Object.fromEntries(`1x2 lose lost signal reception no tv|1x4 basement bar arrest|1x7 dog show|2x3 end of the world nuclear apocalypse mutant octopus|2x6 grim reaper|1x6 casino native american reservation scouts vision quest|2x7 king and i musical play theater|2x18 own country nation|2x20 golden ticket brewery tour|3x1 cocaine drug addict rehab police dog k9|3x7 karate|3x11 shrink inside body submarine|3x15 special olympics|3x21 no bones superpowers|3x22 jewish accountant|4x3 eats nickels blind|3x20 kiss concert gene simmons high school|4x4 family band popular|4x6 dumb stupid mentally challenged iq test|4x9 shoplifting shoplifter steal stealing addicted kleptomaniac jail|4x11 candy trail crate|4x12 island remarried|4x14 fcc song censorship own tv channel|4x19 sinatra|4x20 football shipoopi|4x22 vasectomy|4x23 taxi mayor|4x24 erotica|4x26 haunted house poltergeist ghost skull|4x28 untold story movie dvd|4x29 san francisco look alike untold story movie dvd|4x30 future older self untold story movie dvd|5x4 army|5x7 married wedding|5x8 prom|5x14 own restaurant diner|5x11 tan sunburn|5x12 redneck pilot fired|5x15 possessed texas pageant|5x18 time travel 1984 never gonna give you up|6x1 star wars a new hope|6x3 leg transplant walk again|6x4 cruise murder|6x5 president showdown murder|6x7 coma pregnant|6x8 stroke hamburger|6x12 pirate parrot|7x2 bird is the word record|7x5 replacement dog|7x6 elementary school|7x8 gay gene racehorse horse race racetrack|7x12 weed marijuana legal|7x13 steroids muscles|8x1 disney universe parallel|8x10 amnesia|8x11 prison meg|8x14 sexual harassment lawsuit boss|8x0 banned refused never aired abortion surrogate|8x17 bank vault stuck suicide|8x20 empire strikes back star wars|9x1 murder mystery whodunit|9x5 boxer boxing|9x7 santa sick|9x8 kidney transplant|9x10 alcoholics anonymous aa|9x16 big bang leonardo da vinci|9x18 star wars return of the jedi|10x1 win lottery|10x2 hurricane mushrooms|10x5 first episode time travel|10x17 empty town|10x20 taken kidnapped|11x4 backwards reverse|11x16 jury|11x21 teleporter|12x2 tiny twin neck|12x3 trapped prisoner crazy girl|12x6 brian dies hit by car vinny|12x8 brian comes back saved|13x1 simpsons crossover homer|13x12 pregnant|14x3 robot friend|15x10 plane|16x12 therapist therapy office session|16x17 swap bodies freaky friday|18x7 heart attack`.split('|').map(l => [l.slice(0, l.indexOf(' ')), l.slice(l.indexOf(' ') + 1)]));
  // how people describe somebody or somewhere whose name has slipped their mind: the slug, then plain words for looks, job, and habits
  const LOOKS = Object.fromEntries('herbert old man elderly neighbor walker robe likes chris whistle voice lisp popsicle popsicles freezer basement paperboy|ollie-williams black weatherman weather yells shouts mustache rain gon|neil-goldman weird nerd nerdy kid boy glasses braces likes loves meg|mort pharmacist jewish neighbor glasses nervous nasal|consuela hispanic latina spanish cleaning lady woman maid gloves housekeeper lemon pledge|thelma peter mother mom fat old red hair smokes smoking cigarette|francis peter father dad old catholic religious strict skinny factory|seamus irish sailor fisherman wood wooden arms legs peg pirate captain dock|tricia-takanawa asian japanese reporter lady woman news field|joe cop policeman police officer wheelchair chin deep voice muscles strong neighbor|bonnie joe wife pregnant raspy neighbor|diane-simmons blonde female woman news anchor newscaster lady killed murdered|tom-tucker mustache news anchor newscaster man|jake-tucker upside down face son boy kid|bertram big forehead head baby boy red hair half brother lab evil genius|bruce lisp southern deep voice mustache man calm polite medium|death grim reaper skeleton hood scythe|connie-damico popular mean blonde girl cheerleader school bully|jillian dumb blonde girlfriend pretty dim|giant-chicken big huge yellow chicken rooster fights fighting bandages|horace bartender bar owner clam bald mustache shy died|angela boss lady woman brewery mean red hair glasses|opie coworker mumbles gibberish brewery|stella deaf lady woman coworker brewery works sign language|olivia-fuller stewie girlfriend daycare blonde girl actress|pearl-burton really old lady woman opera singer jingle hundred|jonathan-weed boss toy factory choked choking died|patrick-pewterschmidt lois brother fat killer strangler mental hospital|carter rich millionaire billionaire father law mean old man hates peter|barbara lois mother mom rich old lady grandma|vern-and-johnny vaudeville piano straw hat singer duo old timey|greased-up-deaf-guy naked oily slippery man runs running away|evil-monkey closet pointing points monkey chris|mayor-west mayor crazy weird ocean cats water|hartman bad doctor terrible incompetent hospital|james-woods actor villain|kool-aid-man red pitcher jug wall oh yeah|stewie baby football head british accent evil genius toddler vile woman matricide|brian white talking dog martini writer liberal|quagmire pervert pilot neighbor giggity big chin sex|cleveland black neighbor mustache bathtub slow voice|principal-shepherd school principal bald|buzz-killington english british top hat monocle boring party|al-harrington salesman commercial inflatable tube man warehouse|joyce-kinney news anchor brunette new|muriel-goldman mort wife nasal|jasper gay dog cousin dance|susie-swanson joe daughter|ida-davis quagmire dad transgender doctor|pawtucket-pat brewery owner wonka hat|sheldon-turtle evil pet turtle'.split('|').map(l => [l.split(' ')[0], l.slice(l.indexOf(' ') + 1)]));
  const PLACE = Object.fromEntries('clam bar pub tavern guys drink hang out beer|brewery beer factory peter works job|news channel five 5 tv station studio newsroom|school chris meg high class|pharmacy mort drug store drugstore|mansion lois parents rich big house home|church priest pastor mass sunday|cityhall statue mayor office town square|mall shopping shops stores|zoo animals|preschool stewie daycare'.split('|').map(l => [l.split(' ')[0], l.slice(l.indexOf(' ') + 1)]));
  const plain = (kind, x) => (kind === 'who' ? LOOKS : kind === 'spot' ? PLACE : {})[x.slug] || '';
  // ---- the index ----
  let D, docs, index, list, heard, sorted, epDoc, job, known;
  const LABEL = { who: x => x.name, gag: x => x.name, arc: x => x.name, spot: x => x.name, ref: x => x.target, cast: x => x.name, list: x => x.name, writer: x => x.name, guest: x => x.name };
  const add = (n, k, w) => { let p = index.get(k); if (!p) index.set(k, p = { d: [], w: [] }); const i = p.d.length - 1; if (p.d[i] === n) { if (p.w[i] < w) p.w[i] = w; } else { p.d.push(n); p.w.push(w); } };
  const put = (kind, x, eps, fields) => {
    const label = split((LABEL[kind] || (y => y.title))(x)), n = docs.push({ kind, x, eps, also: kind === 'who' ? new Set(split(x.full + ' ' + x.slug + ' ' + x.role).map(root)) : kind === 'top' ? new Set(split(x.words).map(root)) : null, plain: plain(kind, x) && new Set(split(plain(kind, x) + ' ' + x.name).map(root)), label: norm(label.join(' ')), named: /^(who|gag|arc|spot|cast|guest|song|writer|list|game)$/.test(kind) && label.length > 1 && label.join('').length > 6 && label.some(w => !STOP.has(w)), toks: [...new Set(label.filter(w => !STOP.has(w)).map(root))] }) - 1;
    for (const [t, w] of fields) if (t) for (const r of split(t)) if (!STOP.has(r)) add(n, root(r), w);
    for (const r of label) if (STOP.has(r)) add(n, root(r), 1); // "The Who" is still a band
    // names and titles are also found when two of their words are typed as one
    if (kind !== 'clip' && kind !== 'tie' && kind !== 'cut' && kind !== 'lore' && kind !== 'canon') for (let i = 1; i < label.length; i++) if (!STOP.has(label[i - 1]) && !STOP.has(label[i])) add(n, root(label[i - 1] + label[i]), 2);
    return n;
  };
  // hands the work out in small pieces, so it can be done while the page is idle
  const steps = function* () {
    D = get(); docs = []; index = new Map(); epDoc = new Map(); known = new Map(); let i = 0;
    for (const e of D.eps) { epDoc.set(e, put('ep', e, [e], [[e.title, 2.6], [e.about, 1.35], [NICK[e.s + 'x' + e.n], 2.2], [e.words, 1.2], [(D.stories.get(e.s + 'x' + e.n) || []).map(b => b.text).join(' '), .7], [e.writer, 1], [e.code, 3]])); if (++i % 40 === 0) yield; }
    for (const p of D.people) { put('who', p, [], [[plain('who', p), 2], [p.name + ' ' + p.full, 3], [p.role, 1.2], [p.about, 1], [p.voice, 1.2], [p.facts.map(f => f.text).join(' '), .45]]); if (++i % 20 === 0) yield; }
    for (const g of D.gags) { put('gag', g, [], [[g.name, 2.6], [g.about, 1.5], [g.at.map(x => x.note).join(' '), .5]]); if (++i % 20 === 0) yield; }
    for (const a of D.arcs) put('arc', a, [], [[a.name, 2.6], [a.hook, 1.3], [a.beats.map(b => b.name).join(' '), 1.1], [a.beats.map(b => b.say).join(' '), .6]]); yield;
    for (const x of D.spots) put('spot', x, [], [[plain('spot', x), 2], [x.name, 2.6], [x.say, 1.1], [(x.where || '') + ' ' + (x.kind || ''), .6], [(x.facts || []).map(f => f.text).join(' '), .7]]); yield;
    for (const c of D.CANON.clashes) put('canon', c, [c.first.ep, c.later.ep], [[c.title + ' canon conflict contradiction', 2.2], [[c.first, c.later, ...c.more].map(s => s.text).join(' '), 1.2], [c.now, .6]]); yield;
    for (const s of D.CANON.sections) for (const x of s.items) put('canon', x, x.eps.slice(0, 1), [[x.title, 2.2], [x.text, 1.25], ['canon ' + s.name, .6]]); yield;
    for (const c of D.cuts) { put('cut', c, [c.ep], [[c.title, 2], [c.ref, 2], [c.text, 1.3], [c.by.join(' '), .7], [c.words, 1], [c.ep.title, .7], [c.ep.code, 1.5]]); if (++i % 80 === 0) yield; }
    for (const r of D.allRefs) { put('ref', r, [r.ep], [[r.target + ' ' + (extra[r.target] || ''), 2.2], [r.clue, 1.3], [r.ep.title, .7], [r.type, .6], [r.ep.code, 1.5]]); if (++i % 80 === 0) yield; }
    for (const x of D.lore) { put('lore', x, x.eps.slice(0, 2), [[x.title, 2], [x.text, 1.2], [x.eps.map(e => e.title).join(' '), .7]]); if (++i % 80 === 0) yield; }
    scan(); for (const [name, l] of voices) { const c = D.cast.find(c => c.name === name), roles = [...new Set([...l.map(p => p.name), ...(c ? c.roles.filter(r => !l.some(p => p.name.includes(r))) : [])])]; put('cast', { name, roles, photo: c, who: l[0]?.slug, note: c?.note || '' }, [], [[name, 2.8], ['voice actor cast', .8], [roles.join(' '), .6]]); } yield;
    const wrote = new Map(); for (const e of D.eps) for (const n of D.names(e.writer || '')) wrote.set(n, [...(wrote.get(n) || []), e]); for (const [name, l] of wrote) put('writer', { name, eps: l }, [], [[name, 2.7], ['writer wrote written', 1]]); yield;
    let li; for (const l of D.lists.trim().split('\n')) if (l[0] === '#') { const [id, name, say] = l.slice(2).trim().split('|'); li = { id, name, say }; } else if (li) { li.eps = l.trim().split(',').map(D.byCode).filter(Boolean); put('list', li, [], [[li.name + ' ' + li.id.replace(/-/g, ' '), 2.6], ['watch list what to watch best', 1], [li.say, 1.1]]); } yield;
    const per = new Map(D.people.map(p => [p.slug, p])); for (const t of D.ties) { const a = per.get(t.a), b = per.get(t.b); if (a && b) put('tie', { ...t, title: a.name + ' and ' + b.name, from: a, to: b }, [], [[a.name + ' ' + b.name, 1.5], [t.how, 1.2], ['relationship ' + t.kind, .6]]); if (++i % 80 === 0) yield; }
    for (const x of D.songs) { put('song', x, [x.ep], [[x.title, 2.4], [x.from, 1.5], [x.by, 1.3], [x.text, 1.2], [x.words, 1], ['song music sing singing sang', .8], [x.ep.title, .7], [x.ep.code, 1.2]]); if (++i % 80 === 0) yield; }
    for (const x of D.ontv) { put('tv', x, [x.ep], [[x.name, 2.5], [x.text, 1.1], [x.spoofs, 1.1], [x.who, .6], [x.words, 1], ['made up fake fictional parody ' + onTvWord[x.kind], .7], [x.ep.title, .5], [x.ep.code, 1]]); if (++i % 80 === 0) yield; }
    for (const l of D.tops || []) put('top', l, [], [[l.title, 2.6], [l.words, 2.4], ['list every all', 1], [l.intro, .8], [l.rows.map(r => r.name).join(' '), .7]]); yield;
    for (const g of D.guests) { put('guest', g, [], [[g.name, 2.6], [g.all.map(x => x.self ? 'themselves' : x.role).join(' '), 1.1], ['guest star voice appearance', .9], [g.all.map(x => x.note).join(' '), .5], [g.all.map(x => x.ep.title).join(' '), .45]]); if (++i % 80 === 0) yield; }
    for (const g of D.games || []) put('game', g, [], [[g.title, 2.6], [g.words, 1], [g.say, .7]]); yield;
    for (const v of D.videos) { const e = v[2] && D.byCode(v[2]); put('clip', { title: v[1], video: v, ep: e }, e ? [e] : [], [[v[1], 1.9], [v[3], 1.4], ['video scene youtube', .6], [e?.title, .6]]); if (++i % 80 === 0) yield; }
    for (const c of D.clips) { const e = c[3] && D.byCode(c[3]); put('clip', { title: c[2], clip: c, ep: e }, e ? [e] : [], [[c[2], 1.6], [c[4], 1.3], ['clip gif', .8], [e?.title, .5]]); if (++i % 80 === 0) yield; }
    sorted = [...index.keys()].sort(); yield;
    list = []; heard = new Map(); for (const k of sorted) { if (k.length < 3 || k.length > 22) continue; const s = sound(k), v = { k, m: letters(k), s, z: letters(s), n: index.get(k).d.length, name: 0 }; (list[k.length] ||= []).push(v); if (heard.has(s)) heard.get(s).push(v); else heard.set(s, [v]); } yield;
    // the words in names, which count for more when guessing at a misspelling
    const names = new Set(); for (const o of docs) if (o.kind === 'who' || o.kind === 'gag' || o.kind === 'spot') o.toks.forEach(t => names.add(t)); const main = new Set(D.people.slice(0, 12).flatMap(p => split(p.name)).map(root)); for (const l of list) for (const v of l || []) v.name = main.has(v.k) ? 2 : names.has(v.k) ? 1 : 0; yield;
    quiz(); yield; job = null;
  };
  // an idle browser builds a little at a time; a search finishes whatever is left
  const warm = () => { if (job || list) return; job = steps(); const idle = window.requestIdleCallback || (f => setTimeout(() => f({ timeRemaining: () => 8 }), 1)); const go = left => { while (job && left.timeRemaining() > 4) if (job.next().done) return; if (job) idle(go); }; idle(go); };
  const ready = () => { if (!job && !list) job = steps(); while (job && !job.next().done); };

  // ---- one typed word, as every word it could mean: [word in the index, how sure] ----
  const starts = (t, most) => { let lo = 0, hi = sorted.length; while (lo < hi) { const m = lo + hi >> 1; if (sorted[m] < t) lo = m + 1; else hi = m; } const out = []; for (; lo < sorted.length && sorted[lo].startsWith(t) && out.length < 80; lo++) if (sorted[lo] !== t && !STOP.has(sorted[lo]) && sorted[lo].length - t.length <= most) out.push(sorted[lo]); return out; };
  const guesses = (t, sure) => { const k = (sure ? '!' : '?') + t; let g = known.get(k); if (!g) known.set(k, g = guess(t, sure)); return g; };
  const guess = (t, sure) => {
    const n = t.length, max = n > 5 ? 2 : 1, m = letters(t), s = sound(t), z = letters(s), out = []; if (n < 3) return out;
    const keep = (v, d) => { if (v.k === t || (sure && (!v.name || d > 1))) return; if (v.k[0] !== t[0] && v.s[0] !== s[0]) d += .7; if (d <= max + (v.name && n > 9 ? .7 : .2)) out.push([v.k, d - .3 * v.name - Math.min(.2, v.n / 500)]); }; // a real word is only doubted when a name is one slip away
    for (const v of heard.get(s) || []) keep(v, .3);
    for (let len = Math.max(3, n - max); len <= n + max + (n > 9); len++) for (const v of list[len] || []) {
      if (v.s === s || (sure && !v.name)) continue; let d = bits(v.m ^ m) <= max * 2 ? slips(t, v.k, n < 4 ? 1 : max) : 9; if (d > 1 && n > 4 && bits(v.z ^ z) <= 2) d = Math.min(d, slips(s, v.s, n > 8 ? 2 : 1) + .5);
      if (d < 9) keep(v, d);
    }
    out.sort((a, b) => a[1] - b[1]); const best = out[0]?.[1]; return out.filter(x => x[1] < best + .45).slice(0, 6).map(([k, d]) => [k, Math.max(.45, .92 - .2 * Math.max(0, d))]);
  };
  const means = (t, last, typed) => {
    const key = t + (last ? '*' : ''); if (known.has(key)) return known.get(key);
    const out = new Map(), set = (k, v) => { if (index.has(k) && (out.get(k) || 0) < v) out.set(k, v); }, here = index.get(t)?.d.length || 0;
    set(t, 1); for (const k of syn.get(t) || []) set(k, .5);
    if (t.length > (last ? 1 : 3)) for (const k of starts(t, last ? 6 : 4)) set(k, last ? .72 : .5);
    if (!here || (here < 4 && t.length > 3)) for (const [k, v] of typed && typed !== t ? [...guesses(t, false), ...guesses(typed, false)] : guesses(t, false)) { set(k, here ? v * .9 : v); for (const x of syn.get(k) || []) set(x, .35); }
    else if (t.length > 3 && here < 400) for (const [k, v] of guesses(t, true)) set(k, v * .55);
    if (known.size > 4000) known.clear(); known.set(key, out); return out;
  };

  // ---- the search ----
  const KIND = { who: 1.15, ep: 1.1, gag: 1.12, arc: 1, spot: 1.05, canon: .95, cut: 1, ref: .95, lore: .85, cast: 1, writer: 1.05, list: 1, tie: .8, clip: .8, song: 1, tv: 1, top: 1.1, guest: 1.05, game: .9 };
  const clean = q => norm(bare(q)).replace(/\bs(\d{1,2}) ?e(\d{1,2})\b/g, 's$1 e$2').replace(/\b(\d{1,2})x(\d{1,2})\b/g, 's$1 e$2').replace(/\bseason (\d{1,2})\b/g, 's$1').replace(/\b(?:episode|ep) (\d{1,2})\b/g, 'e$1').replace(/^(the )?(very )?(first|1st) (ever )?episode( ever)?$|^(the )?pilot( episode)?$/, 's1 e1 pilot');
  // nothing fits: the names and titles that look the most like what was typed, so the page is never empty
  const pairs = t => { const w = sound(t).replace(/ /g, ''), o = new Set(); for (let i = 0; i < w.length - 1; i++) o.add(w.slice(i, i + 2)); return o; };
  let shapes;
  const closest = q => {
    const want = split(q).filter(w => w.length > 1).slice(0, 8).map(pairs), out = []; if (!split(q).length) return Object.assign(docs.filter(o => o.kind === 'who').slice(0, 12), { near: true });
    shapes ||= docs.filter(o => /^(who|ep|gag|arc|spot|cast|list|top|song|tv|guest)$/.test(o.kind)).map(o => [o, [...new Set(split(o.label))].filter(w => w.length > 2 && !STOP.has(w)).map(pairs)]);
    for (const [o, l] of shapes) { let s = 0; for (const a of want) { let b = 0; for (const x of l) { let n = 0; for (const g of a) if (x.has(g)) n++; const v = 2 * n / (a.size + x.size || 1); if (v > b) b = v; } s += b * b; } out.push({ kind: o.kind, x: o.x, s: s / Math.sqrt(l.length || 1) * (KIND[o.kind] || 1), name: o.label }); }
    out.sort((a, b) => b.s - a.s); return Object.assign(out.slice(0, 12), { near: true });
  };
  // two words typed as one, such as "timemachine"
  const parts = w => { if (w.length < 8 || index.has(root(w))) return [w]; for (let i = w.length - 3; i > 2; i--) { const a = w.slice(0, i), b = w.slice(i); if ((STOP.has(a) || index.get(root(a))?.d.length > 9) && index.get(root(b))?.d.length > 9) return [a, b]; } return [w]; };
  const lookup = q => {
    ready(); const raw = split(clean(q)); let keep = raw.flatMap(parts).filter(w => !STOP.has(w)); if (!keep.length) keep = raw; if (!keep.length) return closest(q);
    const open = !/\s$/.test(q), ts = [...new Set(keep.map(root))].slice(0, 12), N = docs.length, alts = ts.map((t, i) => means(t, open && i === ts.length - 1, keep.find(w => root(w) === t)));
    // two typed words that are one word in the data
    for (let i = 1; i < keep.length; i++) { const k = root(keep[i - 1] + keep[i]), a = ts.indexOf(root(keep[i - 1])), b = ts.indexOf(root(keep[i])); if (index.has(k) && a >= 0 && b >= 0) { alts[a] = new Map(alts[a]).set(k, 1); alts[b] = new Map(alts[b]).set(k, 1); } }
    const score = new Float32Array(N), mask = new Uint16Array(N), best = new Float32Array(N), hit = [], heavy = [];
    alts.forEach((m, i) => {
      let top = 0; const got = [];
      for (const [k, sure] of m) { const p = index.get(k), idf = Math.log(1 + N / p.d.length) * sure; if (idf > top) top = idf; for (let j = 0; j < p.d.length; j++) { const s = p.w[j] * idf, d = p.d[j]; if (!best[d]) got.push(d); if (s > best[d]) best[d] = s; } }
      heavy.push(top || Math.log(1 + N) * .6); for (const d of got) { if (!mask[d]) hit.push(d); score[d] += best[d]; best[d] = 0; mask[d] |= 1 << i; }
    });
    const whole = heavy.reduce((a, b) => a + b, 0), share = m => { let s = 0, n = 0; for (let i = 0; i < ts.length; i++) if (m >> i & 1) { s += heavy[i]; n++; } return .65 * s / whole + .35 * n / ts.length; };
    // what we know about an episode speaks for the episode itself
    const wantEp = /\b(the|that) (one|time|episode|ep) (where|when|with|that|in)\b|\b(episode|ep)s?\b|^one (where|with)\b/.test(norm(q)), scene = ts.length > 1, votes = new Map();
    if (scene) for (const d of hit) { const o = docs[d]; if (o.kind === 'ep' || !o.eps.length) continue; const s = score[d] * share(mask[d]); for (const e of o.eps) { const n = epDoc.get(e); let v = votes.get(n); if (!v) votes.set(n, v = { a: 0, b: 0, c: 0, m: 0 }); if (s > v.a) { v.c = v.b; v.b = v.a; v.a = s; v.m = mask[d]; } else if (s > v.b) { v.c = v.b; v.b = s; } else if (s > v.c) v.c = s; } }
    for (const [n, v] of votes) { if (!mask[n]) hit.push(n); const own = score[n] * share(mask[n]); v.s = Math.max(own, v.a * .8) + .22 * (Math.min(own, v.a) + v.b + v.c); v.m |= mask[n]; }
    const pair = ts.length === 2 && /\w (and|&|vs?|versus) \w/.test(norm(q)), said = norm(q).trim(), phrase = ' ' + split(q).join(' ') + ' ', out = [], least = ts.length > 4 ? .36 : ts.length > 1 ? .45 : 1;
    let first = 1e9; for (const d of hit) if (docs[d].kind === 'who' && d < first && alts.every(m => [...m].some(([k, v]) => v > .44 && docs[d].toks.includes(k)))) first = d;
    const any = new Map(); alts.forEach((m, i) => { for (const [k, v] of m) if (v > .4 && v > (any.get(k)?.[0] || 0)) any.set(k, [v, i]); });
    let peak = 0; const pass = low => { for (const d of hit) {
      const o = docs[d], v = votes.get(d), m = v ? v.m : mask[d], part = share(m); if (part < low) continue;
      let s = (v ? v.s : score[d] * part) * part, near = 0, use = 0; const base = s; if (base > peak) peak = base;
      for (const t of o.toks) { const b = any.get(t); if (b) { near += b[0]; use |= 1 << b[1]; } }
      if (o.also) alts.forEach((m, i) => { if (!(use >> i & 1)) for (const [k, v] of m) if (v > .6 && o.also.has(k)) { use |= 1 << i; break; } });
      const f = near && near / o.toks.length, g = use && bits(use) / ts.length;
      s *= (1 + .9 * f * g) * KIND[o.kind]; if (f > .9 && g === 1) s *= 1.45; else if (o.kind === 'who' && (g === 1 || f > .9)) s *= 1.35; if (o.kind === 'tie' && g === 1 && pair) s *= 2.4; if (o.kind === 'top' && g === 1 && ts.length > 1) s *= 3.6; if (d === first) s *= 1.9; if (o.label === said) s *= 1.6; else if (ts.length === 1 && said.includes(' ') && (' ' + o.label + ' ').includes(' ' + said + ' ')) s *= 3.4; // the whole phrase is in the title
      else if (o.named && !wantEp && phrase.includes(' ' + o.label + ' ')) s *= 1.9; // the whole name is in what was typed, with more around it
      if (o.plain && scene && !wantEp && !pair) { let n = 0; for (const a of alts) for (const [k, v] of a) if (v > .6 && o.plain.has(k)) { n++; break; } n /= ts.length; if (n >= .6) s *= 1 + 1.6 * n; } // described instead of named
      if (o.kind === 'ep') s *= wantEp ? 1.9 : scene && ts.length > 2 ? 1.35 : 1; else if (wantEp) s *= o.kind === 'guest' || o.kind === 'song' || o.kind === 'tv' ? .6 : .92; else if (o.kind === 'song' && /\b(songs?|sings?|singing|sang|sung|music)\b/.test(said)) s *= 1.35;
      out.push({ kind: o.kind, x: o.x, s, base, name: o.label });
    } };
    pass(least); if (!out.length) pass(.3); if (!out.length) return closest(q); out.sort((a, b) => b.s - a.s); const seen = new Set();
    // the same thing referenced in ten episodes should not fill the first page
    for (const o of out) if (o.kind === 'ref') { if (seen.has(o.name)) o.s *= .7; else seen.add(o.name); }
    return out.filter(o => o.base > peak * .16).sort((a, b) => b.s - a.s);
  };

  // ---- plain questions: { label, title, text, who, eps, href }, every word of it from the data ----
  const REL = { wife: 'wife|ex-wife', husband: 'husband', dad: 'father|dad|stepfather', father: 'father|dad|stepfather', mom: 'mother|mom', mother: 'mother|mom', sister: 'sister', brother: 'brother', son: 'son|stepson', daughter: 'daughter|stepdaughter|baby', kid: 'son|daughter|baby|kids', child: 'son|daughter|baby|kids', baby: 'baby|son|daughter', boss: 'boss', cousin: 'cousin', girlfriend: 'girlfriend|ex|soulmate|relationship', boyfriend: 'boyfriend', twin: 'twin', cat: 'cat', teacher: 'teacher', bully: 'bully' };
  let alias, trivia, voices;
  const scan = () => { // who each name belongs to; the main characters come first in the data, so they win
    alias = new Map(); const COMMON = /^(griffin|swanson|brown|goldman|dr|mr|mrs|miss|aunt|the|and|old|big|fat|guy|evil|new|giant|man|kids|monkey|deaf|west|principal|judge|salesman|death|god|quahog|pimple|chicken)$/;
    for (const p of D.people) for (const w of split(p.name)) if (!COMMON.test(w) && !STOP.has(w) && !alias.has(w) && !alias.has(w.replace(/s$/, ''))) alias.set(w, p);
    voices = new Map(); for (const p of D.people) for (const v of p.voice.split(/;| and |,/)) { const n = v.replace(/\(.*?\)/g, '').trim(); if (/^[A-Z][^ ]+ [^ ]/.test(n) && !/^(Archive|No speaking)/.test(n)) voices.set(n, [...(voices.get(n) || []), p]); }
    for (const c of D.cast) if (!voices.has(c.name)) voices.set(c.name, []);
  };
  const whoIn = ws => { // the person a question is about, longest name first
    let best, at = 0; const bare = ws.map(w => w.length > 3 && /s$/.test(w) ? [w, w.slice(0, -1)] : [w]), says = w => bare.some(b => b.includes(w));
    for (const p of D.people) for (const n of [split(p.name), p.slug.split('-')]) if (n.length > at && n.every(says)) { best = p; at = n.length; } if (best && at > 1) return best;
    for (const b of bare) for (const w of b) if (alias.has(w)) return alias.get(w); if (best) return best;
    for (const w of ws) if (w.length > 4 && !STOP.has(w) && !index.has(root(w))) for (const [k, sure] of guesses(root(w), false)) { if (sure > .6) for (const [n, p] of alias) if (root(n) === k) return p; }
  };
  const about = (label, p, title, text) => ({ label, title, text, who: p.slug, eps: p.first ? [p.first] : [], href: '#who/' + p.slug });
  const own = n => n.name.split(' ')[0] === 'Glenn' ? 'Quagmire' : n.name.split(' ')[0];
  const link = o => o.kind === 'canon' ? '#canon/' + (o.x.first ? 'conflicts' : o.x.sec.id) : o.eps?.[0] ? `#ep/${o.eps[0].s}x${o.eps[0].n}` : '#lore';
  const relation = (p, word) => {
    const re = REL[word], me = own(p), role = new RegExp(`(?:^|, )(${me}|${me} and \\w+|\\w+ and ${me})'s\\b[^,]*\\b(${re})\\b`, 'i'), tie = o => D.ties.find(t => (t.a === p.slug && t.b === o.slug) || (t.b === p.slug && t.a === o.slug));
    let l = D.people.filter(o => o !== p && role.test(o.role)); if (word === 'wife') l.sort((a, b) => /ex-|first/.test(a.role) - /ex-|first/.test(b.role));
    if (!l.length) {
      const mine = D.ties.filter(t => t.a === p.slug || t.b === p.slug).map(t => [t, D.people.find(o => o.slug === (t.a === p.slug ? t.b : t.a))]).filter(x => x[1]), parent = /\b(father|mother|dad|mom)\b/i;
      if (word === 'wife' || word === 'husband') l = mine.filter(([t]) => t.kind === 'love' && /husband and wife|\bmarried\b|\bmarry\b/i.test(t.how) && !/affair|for 20 years|pretend|after they split|She married/i.test(t.how)).slice(0, 1);
      else if (/father|dad|mother|mom/.test(word)) l = parent.test(p.role) ? [] : mine.filter(([t, o]) => new RegExp('^(' + re + ') and', 'i').test(t.how) && !/'s (son|daughter|baby)/.test(o.role));
      else if (/son|daughter|kid|child/.test(word)) l = mine.filter(([t, o]) => t.kind === 'family' && new RegExp(`^(father|mother) and (${re})`, 'i').test(t.how) && !parent.test(o.role));
      else if (/sister|brother/.test(word)) l = mine.filter(([t]) => t.kind === 'family' && new RegExp(`\\b${word}s?\\b`, 'i').test(t.how) && !/in-law/.test(t.how));
      l = l.map(x => x[1]);
    }
    if (!l.length) return null; if (/^(wife|husband|dad|father|mom|mother|boss)$/.test(word)) l = l.slice(0, 1);
    const how = l.slice(0, 2).map(o => tie(o)?.how || o.role + '.').filter((x, i, a) => a.indexOf(x) === i).join(' ');
    return { ...about(`${me}'s ${l.length < 2 ? word : /^(kid|child)$/.test(word) ? 'kids' : word + 's'}`, l[0], l.map(o => o.name).join(', '), how), eps: [] };
  };
  // our own trivia questions already hold thousands of short answers
  const quiz = () => { if (trivia) return trivia; trivia = { at: new Map(), all: D.facts.map(x => ({ x, t: null })) }; trivia.all.forEach((o, i) => { for (const k of new Set(split(o.x.q).filter(w => !STOP.has(w)).map(root))) { let l = trivia.at.get(k); if (!l) trivia.at.set(k, l = []); l.push(i); } }); return trivia; };
  const asked = (ts, q) => {
    const T = quiz(), n = new Map(); ts.forEach((t, i) => { const seen = new Set(); for (const k of [t, ...(syn.get(t) || [])]) for (const d of T.at.get(k) || []) if (!seen.has(d)) { seen.add(d); n.set(d, (n.get(d) || 0) + 1); } });
    let best, top = 0; for (const [d, c] of n) { if (c < ts.length) continue; const o = T.all[d], len = (o.t ||= [...new Set(split(o.x.q).filter(w => !STOP.has(w)).map(root))]).length, s = c / len; if (s > top && !/\b(which|what) (of these|excuse)|\.\.\.$|fake/i.test(o.x.q)) { top = s; best = o.x; } }
    if (!best || top < .6 || ts.length < 2) return null; if (/^who\b/.test(q) && !/^(The |A )?[A-Z]/.test(best.a)) return null;
    const p = D.people.find(p => p.name === best.a) || whoIn(split(best.q)); return { label: best.q, title: best.a, text: best.extra, who: p?.slug, eps: [], href: p ? '#who/' + p.slug : '#trivia' };
  };
  const ASKS = /^(who|whos|what|whats|when|where|wheres|why|how|which|is|are|was|did|does|do|can|has|have)\b|\?\s*$/;
  const answer = (q, found) => {
    ready(); const s = norm(q).replace(/\?/g, ' ').trim(), ws = split(s); if (ws.length < 2 || ws.length > 14 || /\b(which|what) (episode|season|ep)\b|\bthe one\b/.test(s)) return null;
    const ask = ASKS.test(norm(q)), rel = ws.map(w => ({ dads: 'dad', moms: 'mom', mum: 'mom', wifes: 'wife', husbands: 'husband', kids: 'kid', children: 'child', sons: 'son', daughters: 'daughter', sisters: 'sister', brothers: 'brother', sis: 'sister', bro: 'brother' }[w] || w)).find(w => Object.hasOwn(REL, w)); if (!ask && !rel && !/\b(voices?|voiced|plays?|played|actor|actress|wrote|writer|aired?|name|best friend)\b/.test(s)) return null;
    const p = whoIn(ws), top = found || lookup(q);
    // voices, both ways round
    if (p?.voice.includes(';') && /\b(voices?|voiced|plays?|played)\b/.test(s) && /\b(before|used to|original|originally|first|old)\b/.test(s)) return about(`The voices of ${p.name}`, p, p.voice, p.role + '.');
    if (/\b(voices?|voiced|voicing|plays?|played|actor|actress)\b/.test(s)) {
      const v = [...voices].find(([n]) => split(n).every(w => ws.includes(w) || ws.includes(w + 's'))); if (v) { const c = D.cast.find(c => c.name === v[0]), l = [...new Set([...v[1].map(x => x.name), ...(c ? c.roles : [])])], one = v[1][0] || D.people.find(x => c?.roles.some(r => x.name.includes(r))); if (one) return about(`${v[0]} is the voice of`, one, l.filter(n => !l.some(m => m !== n && m.split(' ').includes(n))).slice(0, 8).join(', '), c?.note || one.role + '.'); }
      if (p?.voice && !/^\s*$/.test(p.voice) && (/voice|actor|actress/.test(s) || /^who (plays?|played)\b/.test(s)) && !/\b(sing|singing|first|old|original)\b/.test(s)) return about(`The voice of ${p.name}`, p, p.voice, p.role + '.');
    }
    // who wrote an episode, and when it aired
    if (/\b(wrote|written|writer|write|air|aired|airs|come out|came out|premiere|premiered|air date)\b/.test(s)) {
      const all = ' ' + ws.join(' ') + ' ', e = /\b(first|pilot|1st)\b.*\b(episode|air|season)|\b(show|family guy)\b.*\b(start|premiere|first|come out|came out|air)|first episode|pilot/.test(s) ? D.eps[0] : D.eps.filter(e => all.includes(' ' + split(e.title).join(' ') + ' ')).sort((a, b) => b.title.length - a.title.length)[0];
      if (e) { const when = !/\b(wrote|written|writer|write)\b/.test(s); if (when || e.writer) return { label: when ? `${e.title} first aired` : `${e.title} was written by`, title: when ? day(e.date) : e.writer, text: e.about, eps: [e], href: `#ep/${e.s}x${e.n}` }; }
    }
    if (!ask && !(rel && p && ws.length < 6)) return null;
    const half = /\b(half|step|real|biological|best|second|first|ex|killed|died)\b/.test(s), fact = t => D.CANON.sections.flatMap(x => x.items).find(x => t.test(x.title)), show = x => ({ label: 'Canon', title: x.title, text: x.text, who: x.who[0], eps: x.eps.slice(0, 1), href: '#canon/' + x.sec.id });
    if (p && /\bmaiden name\b/.test(s)) return relation(p, 'dad');
    if (p && rel === 'boss') { const b = fact(new RegExp(`^${own(p)}'s bosses`)); if (b) return show(b); }
    if (p && /^(wife|husband|sister|brother|son|daughter)$/.test(rel) && !half) { const r = relation(p, rel); if (r) return r; }
    // a few questions everybody asks, and the canon entry that settles each
    const usual = [[/\bgriffins?\b.*\b(address|live)\b|\b(address|live)\b.*\bgriffins\b/, /^The Griffins live at/], [/\bwhere\b.*\b(family guy|show|quahog)\b.*\b(set|place|located|supposed)\b|^where(s| is) quahog\b/, /^The full address is/], [/\bwhere\b.*\bpeter\b.*\bwork|\bpeters? (job|do for a living)\b/, /^The brewery job began/]].find(([t]) => t.test(s)), u = usual && fact(usual[1]); if (u) return show(u);
    const past = /\b(cancel+ed|cancel+ation|cancel)\b|\b(come|came|brought|bring) back\b/.test(s) && /\b(family guy|the show|the series)\b/.test(s) && !p && D.lore.find(x => x.title === 'How reruns and DVDs saved the show'); if (past) return { label: past.cat, title: past.title, text: past.text, eps: past.eps.slice(0, 1), href: link({ kind: 'lore', x: past, eps: past.eps }) };
    // the canon pages ask and settle questions outright
    const ts = [...new Set(ws.filter(w => !STOP.has(w)).map(root))]; if (!ts.length) return null;
    const how = /^(how old|when)\b/.test(s) ? /^(how old|when)/ : null, like = (t, w) => t === w || (syn.get(t) || []).includes(w);
    const settled = D.CANON.clashes.map(c => { const l = c.toks ||= [...new Set(split(c.title).filter(w => !STOP.has(w)).map(root))], a = ts.filter(t => l.some(w => like(t, w))).length / ts.length, b = l.filter(w => ts.some(t => like(t, w))).length / l.length; return [c, a * b * (norm(c.title).split(' ')[0] === ws[0] ? 1.15 : 1)]; }).sort((a, b) => b[1] - a[1])[0];
    const age = how && p && D.CANON.clashes.find(c => new RegExp(`^(How old is ${own(p)}\\?|When (did|does) ${own(p)} turn)`).test(c.title));
    if (age || (settled && settled[1] >= .8)) { const c = age || settled[0]; return { label: c.title, title: '', text: c.now, more: `First: ${c.first.text} Later: ${c.later.text}`, who: c.who[0], eps: [c.later.ep], href: '#canon/conflicts' }; }
    if (p && rel && !(rel === 'baby' && !/s baby/.test(s))) { const r = !half && !/\bhow many\b/.test(s) && relation(p, rel); if (r) return r; }
    if (p && /\b(first|full|real|whole|middle|last) name\b/.test(s)) return about('Full name', p, p.full, p.role + '.');
    if (/\bhow many\b/.test(s)) return asked(ts, s);
    if (p && /\bbest friend/.test(s)) { const t = D.ties.find(t => (t.a === p.slug || t.b === p.slug) && /\bbest friends?\b/i.test(t.how)), o = t && D.people.find(o => o.slug === (t.a === p.slug ? t.b : t.a)); return o ? about(`${own(p)}'s best friend`, o, o.name, t.how) : null; }
    // somebody whose own description says it: "Drug dealer who shot Joe," "Stewie's teddy bear"
    if (/^(who|whos|what|whats)\b/.test(s) && ts.length > 1) { const l = D.people.filter(o => { const r = o.said ||= new Set(split(o.role).map(root)); return o !== p && ts.every(t => r.has(t) || (t === 'real' && r.has('biological'))) && !/ of \w+'s/.test(o.role); }).slice(0, 2); if (l.length) return about(l.map(o => o.role).join('. '), l[0], l.map(o => o.name).join(', '), l[0].about); }
    // an entry whose own title says it
    const said = o => { const l = o.x.toks ||= [...new Set(split(o.x.title).filter(w => !STOP.has(w)).map(root))]; return ts.every(t => l.some(w => (o.kind ? t === w : like(t, w)) || slips(t, w, 1) < (t.length > 4 ? 2 : 1))) ? ts.length / l.length : 0; };
    if (ts.length < 2) return p && /^(who|whos)\b/.test(s) ? about(p.role, p, p.name, p.about) : null; const items = []; for (const sec of D.CANON.sections) for (const x of sec.items) { const v = said({ x }); if (v) items.push([{ kind: 'canon', x, eps: x.eps }, v + .4]); } for (const o of top.slice(0, 40)) if (o.kind === 'lore') { const v = said(o); if (v) items.push([{ kind: 'lore', x: o.x, eps: o.x.eps }, v]); }
    items.sort((a, b) => b[1] - a[1]); const it = items[0], tr = asked(ts, s);
    if (it && it[1] >= (it[0].kind === 'canon' && p ? .66 : .74) && !how && !/^(is|are|was|did|does|do|can|has|have)\b/.test(s)) return { label: it[0].kind === 'canon' ? 'Canon' : it[0].x.cat, title: it[0].x.title, text: it[0].x.text, who: it[0].x.who?.[0], eps: it[0].eps.slice(0, 1), href: link(it[0]) };
    if (tr) return tr;
    // a line in the file of the person asked about
    if (p) { const rest = ts.filter(t => !split(p.name).map(root).includes(t)); if (rest.length) { const f = p.facts.find(f => { const l = new Set(split(f.text).map(root)); return rest.every(t => l.has(t)); }); if (f && rest.length > 1) return { ...about(p.name, p, '', f.text), eps: f.eps }; } else if (/^(who|whos)\b/.test(s)) return about(p.role, p, p.name, p.about); }
    return null;
  };
  const card = (a, { showPic, play, pics, credit, epHref }) => {
    const e = a.eps[0], shot = e && !a.who ? pics.scene(e) || pics.any(e.title) : (a.who && pics.who(a.who)) || (e && pics.scene(e)) || pics.any(a.label);
    return `<section class="found" aria-label="Answer"><a class="found-pic" href="${a.href}" tabindex="-1" aria-hidden="true">${showPic(shot)}</a><div><p class="found-q">${esc(a.label)}</p>${a.title ? `<h3><a href="${a.href}">${esc(a.title)}</a></h3>` : ''}<p${a.title ? '' : ' class="found-a"'}>${esc(a.text)}</p>${a.more ? `<p>${esc(a.more)}</p>` : ''}<p class="meta">${e ? `<a href="${epHref(e)}">${esc(e.code)}, ${esc(e.title)}</a>` : `<a href="${a.href}">See more</a>`}${credit(shot)}</p></div></section>`;
  };
  const row = ({ pictured, showPic, pics, epHref, play, tube, songPic, songKinds, onTvPic, onTvKinds }) => {
    const li = (pic, href, title, text, meta) => `<li>${pic}<div><h3><a href="${href}">${esc(title)}</a></h3>${text ? `<p>${esc(text)}</p>` : ''}${meta ? `<p class="meta">${meta}</p>` : ''}</div></li>`;
    const slug = t => norm(t).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), first = l => l.map(e => pics.scene(e)).find(Boolean) || pics.any('');
    return {
      cast: x => x.photo ? li(pictured('Cast', '#cast', { src: x.photo.img, alt: x.name }), '#cast', x.name, `The voice of ${x.roles.join(', ').replace(/\.$/, '')}. ${x.note}`, `<a href="${x.photo.page}">Photo</a>: ${esc(x.photo.by)}, ${x.photo.licUrl ? `<a href="${x.photo.licUrl}">${x.photo.lic}</a>` : x.photo.lic}`) : li(pictured('Cast', '#who/' + x.who, pics.who(x.who) || pics.any(x.name)), '#who/' + x.who, x.name, `The voice of ${x.roles.join(', ')}.`, 'Voice cast'),
      writer: x => { const to = x.eps.length > 2 ? `writers/${slug(x.name)}/` : epHref(x.eps[0]); return li(pictured('Writer', to, first(x.eps)), to, x.name, `Wrote ${x.eps.slice(0, 4).map(e => e.title).join(', ')}${x.eps.length > 4 ? `, and ${x.eps.length - 4} more` : ''}.`, 'Writer'); },
      list: x => li(pictured('List', `watch/${x.id}/`, first(x.eps)), `watch/${x.id}/`, x.name, x.say, `Watch list, ${x.eps.length} episodes`),
      song: (x, used) => { const p = songPic(x), to = `#song/${x.ep.s}x${x.ep.n}/${x.id}`, shot = p || pics.moment(x.ep, used, x.title + ' ' + x.text) || pics.any(x.title); return li(pictured('Song', to, shot), to, x.title, x.text, `${songKinds[x.kind]}, ${x.kind === 'played' ? 'by' : 'performed by'} ${esc(x.by)}. <a href="${epHref(x.ep)}">${esc(x.ep.code)}, ${esc(x.ep.title)}</a>`); },
      tv: (x, used) => { const to = '#ontv/' + x.id; return li(pictured('On TV', to, onTvPic(x, used)), to, x.name, x.text, `${onTvKinds[x.kind][1]}${x.real ? ', a real one that the show changed' : ''}. <a href="${epHref(x.ep)}">${esc(x.ep.code)}, ${esc(x.ep.title)}</a>`); },
      top: x => { const to = '#lists/' + x.id; return li(pictured('List', to, listCover(x, pics, new Set())), to, x.title, x.intro, `The Lists, ${x.rows.length} so far`); },
      guest: x => { const to = '#guests/' + x.slug, a = x.all[0], roles = [...new Set(x.all.map(q => q.self ? 'themselves' : q.role))]; return li(pictured('Guest', to, (x.who && pics.who(x.who.slug)) || (x.clip && pics.clip(x.clip)) || first(x.all.map(q => q.ep))), to, x.name, `Guest star, as ${roles.slice(0, 4).join(', ')}${roles.length > 4 ? ', and more' : ''}.`, x.eps > 1 ? `${x.eps} episodes` : `<a href="${epHref(a.ep)}">${esc(a.ep.code)}, ${esc(a.ep.title)}</a>`); },
      game: x => li(`<a class="found-pic" href="#play/${x.id}" tabindex="-1" aria-hidden="true">${x.art}</a>`, '#play/' + x.id, x.title, x.say, 'A game on the Play page'),
      tie: x => { const p = pics.who(x.from.slug) ? x.from : x.to; return li(pictured('Who', '#who/' + x.a, pics.who(p.slug) || pics.any(x.title)), '#who/' + x.a, x.title, x.how, 'How they know each other'); },
      clip: x => li(x.video ? tube(x.video) : play(x.clip), x.ep ? epHref(x.ep) : x.video ? 'videos/' : x.clip[0] ? '#who/' + x.clip[0] : '#cutaways', x.title, '', `${x.video ? 'Video' : 'Clip'}${x.ep ? ` from ${esc(x.ep.title)}, ${esc(x.ep.code)}` : ''}`)
    };
  };
  return { lookup, answer, card, row, warm, docs: () => { ready(); return docs; } };
};
