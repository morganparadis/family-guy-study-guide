// Dare a friend: a link to #trivia/... that holds one finished quiz, so somebody else gets the same questions and a score to beat.
// Everything is in the link itself. Nobody checks the score in it, so it never goes on a leaderboard. scripts/check-dare.mjs tests this file.
//   1        which kind of link this is
//   1 sign   level, seasons, and whether every answer is typed
//   1 sign   how many questions, then 1 for the score and 3 for the seconds (0 when the time is not known)
//   each     5 signs made from the words of the question, then 1 for how it was asked (see FORMS), and for questions the site puts together, 4 more for each wrong choice
//   the rest the nickname, then 4 signs that show whether the link arrived whole
const DARE_ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const DARE_MOST = { qs: 40, secs: 300 * 40, name: 20, link: 900 };
const dareNum = (n, len) => { let s = ''; for (let i = 0; i < len; i++) { s = DARE_ABC[n % 64] + s; n = Math.floor(n / 64); } return s; };
const dareInt = s => [...s].reduce((n, c) => n * 64 + DARE_ABC.indexOf(c), 0);
const dareHash = (...parts) => { let h = 2166136261; for (const c of new TextEncoder().encode(parts.join('\n'))) h = Math.imul(h ^ c, 16777619); h = Math.imul(h ^ h >>> 16, 0x85ebca6b); h = Math.imul(h ^ h >>> 13, 0xc2b2ae35); return (h ^ h >>> 16) >>> 0; };
const dareSign = (len, ...parts) => dareNum(dareHash(...parts) % 64 ** len, len);
const dareSum = s => (dareHash('dare', s) % 36 ** 4).toString(36).padStart(4, '0');
// a nickname from anywhere: one line, no invisible or direction-changing signs, no towers of accents, 20 characters at most. It is still escaped when shown.
const dareName = s => [...String(s ?? '').normalize('NFC').replace(/\s+/g, ' ').replace(/[\p{C}\p{Zl}\p{Zp}]/gu, '').replace(/(\p{M}{2})\p{M}+/gu, '$1').trim()].slice(0, DARE_MOST.name).join('').trim();
// FORMS: 0 to 23 is one of our own questions with its four choices in that order, 24 is typed, 25 is typed with the choices on request.
// 26 to 49 and 50 are the same for a question the site puts together, whose three wrong choices are in the link too.
const DARE_ORDERS = (() => { const out = [], go = (had, left) => left.length ? left.forEach((x, i) => go([...had, x], left.filter((_, j) => j !== i))) : out.push(had); go([], [0, 1, 2, 3]); return out; })();

// d: { level: 2 to 5, range: 0 to 3, type, right, secs, name, qs: [{ id, form, wrong: [] }] }
const packDare = d => {
  const body = '1' + dareNum((d.level - 2) * 8 + d.range * 2 + (d.type ? 1 : 0), 1) + dareNum(d.qs.length, 1) + dareNum(d.right, 1) + dareNum(Math.min(DARE_MOST.secs, d.secs), 3) + d.qs.map(q => q.id + dareNum(q.form, 1) + (q.form > 25 ? q.wrong.join('') : '')).join('');
  const name = btoa(String.fromCharCode(...new TextEncoder().encode(dareName(d.name)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return body + name + dareSum(body + name);
};
// The other way round. Anything that is not exactly right gives null.
const unpackDare = text => {
  if (typeof text !== 'string' || text.length > DARE_MOST.link + 200) return null;
  const s = text.match(/^[\w-]*/)[0].replace(/[-_]+$/, ''), all = s.slice(0, -4); if (s.length > DARE_MOST.link || s[0] !== '1' || dareSum(all) !== s.slice(-4)) return null; // what an app sticks on the end, such as a period, is dropped
  let at = 1; const take = n => { const x = all.slice(at, at + n); at += n; if (x.length !== n) throw new Error('short'); return x; };
  try {
    const set = dareInt(take(1)), n = dareInt(take(1)), right = dareInt(take(1)), secs = dareInt(take(3)), qs = [];
    if (set > 31 || n < 1 || n > DARE_MOST.qs || right > n || secs > DARE_MOST.secs) return null;
    for (let i = 0; i < n; i++) { const id = take(5), form = dareInt(take(1)); if (form > 50) return null; qs.push({ id, form, wrong: form > 25 ? [take(4), take(4), take(4)] : [] }); }
    if (new Set(qs.map(q => q.id)).size !== n) return null;
    const name = new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(atob(all.slice(at).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));
    return { level: (set >> 3) + 2, range: set >> 1 & 3, type: !!(set & 1), right, secs, name: dareName(name), qs };
  } catch { return null; }
};
// who won: 1 is you, -1 is them, 0 is nobody. The same score goes to the faster one, when both times are known.
const dareWho = (me, them) => Math.sign(me.right - them.right) || (me.secs && them.secs ? Math.sign(them.secs - me.secs) : 0);

// Finds the questions again. hand: the questions that are here so far, which can grow, and facts: all of them, once they are. made: [[things, ask, choices]] for the questions the site puts together from its lists.
const dareDeck = ({ facts, hand = facts, made, factQ, typed, openEnded, keyOf }) => {
  const own = new Map(), ours = new Map(), ownId = x => dareSign(5, x.q, x.a, ...[...x.wrong].sort());
  let had = 0; const learn = () => { for (; had < hand.length; had++) own.set(ownId(hand[had]), hand[had]); }; learn();
  for (const [things, ask, choices] of made) { const by = new Map(); for (const c of choices) by.set(dareSign(4, c), c); for (const x of things) { const q = ask(x); ours.set(dareSign(5, 'made', q.q, q.a), { x, q, by }); } }
  const sorted = q => [q.a, ...q.wrong].sort();
  const orderOf = (opts, base) => { const left = [...base], at = opts.map(o => { const i = left.indexOf(o); left[i] = null; return i; }); return DARE_ORDERS.findIndex(o => o.every((x, i) => x === at[i])); };
  const wrongOf = q => { if (q.typed || q.swap) return q.wrong || []; const l = [...q.opts]; l.splice(l.indexOf(q.a), 1); return l; };
  // a question from a quiz, the way the link holds it
  const note = q => {
    const wrong = wrongOf(q), id = dareSign(5, 'made', q.q, q.a), is = !own.has(ownId({ ...q, wrong })) && ours.has(id), type = q.typed || q.swap;
    return { id: is ? id : ownId({ ...q, wrong }), form: (is ? 26 : 0) + (type ? q.swap && !is ? 25 : 24 : Math.max(0, orderOf(q.opts, sorted({ a: q.a, wrong })))), wrong: is ? [0, 1, 2].map(i => dareSign(4, wrong[i] ?? '')) : [] };
  };
  // and back into a question, or null when it has been changed or taken out since
  const find = ({ id, form, wrong }) => {
    const is = form > 25, how = is ? form - 26 : form;
    if (!is) { const x = own.get(id); if (!x) return null; if (how > 23) return { ...typed({ ...x, k: keyOf(x) }, x.also), swap: how === 25 }; if (x.wrong.length !== 3) return null; const base = sorted(x); return { ...factQ(x), opts: DARE_ORDERS[how].map(i => base[i]) }; }
    const hit = ours.get(id); if (!hit) return null; const w = wrong.map(c => hit.by.get(c)), k = keyOf(hit.x);
    if (how > 23) return { ...typed({ ...hit.q, k, wrong: w.filter(Boolean) }, []) };
    if (w.some(c => !c || c === hit.q.a)) return null; const base = sorted({ a: hit.q.a, wrong: w }); return { ...hit.q, k, opts: DARE_ORDERS[how].map(i => base[i]) };
  };
  // Every question of a link in its order. One that is gone gets a stand-in from the same level and seasons, the same one for everybody who opens the link on the same day.
  const deal = (d, inRange = () => true) => {
    const qs = d.qs.map(find), swaps = qs.filter(q => !q).length, used = new Set(qs.filter(Boolean).flatMap(q => [q.q, q.a]));
    qs.forEach((q, i) => {
      if (q) return; const form = d.qs[i].form % 26, type = form > 23, fits = x => !used.has(x.q) && !used.has(x.a) && (type ? d.level === 5 || openEnded(x) : x.wrong.length === 3);
      const from = [x => x.level === d.level && inRange(x), x => x.level === d.level, () => true].map(t => facts.filter(x => fits(x) && t(x))).find(l => l.length) || [], x = from.map(x => [dareHash(d.qs[i].id, x.q), x]).sort((a, b) => a[0] - b[0])[0]?.[1]; if (!x) return;
      qs[i] = find({ id: ownId(x), form, wrong: [] }); used.add(x.q).add(x.a);
    });
    return { qs: qs.filter(Boolean), swaps };
  };
  // the signs of a finished quiz's questions that have to be looked for before a link can be written: note has to know if one is ours or put together by the site
  const unsure = qs => qs.map(q => ownId({ ...q, wrong: wrongOf(q) })).filter((id, i) => !own.has(id) && ours.has(dareSign(5, 'made', qs[i].q, qs[i].a)));
  return { note, find, deal, own, ours, learn, unsure };
};

// ---- what people see ----
// h: what app.js knows and this file needs (see dares there)
const startDares = h => {
  const { esc, plural, store, save, LEVELS, RANGES, RANGE, inRange } = h, $ = id => document.getElementById(id), ranges = Object.keys(RANGES);
  let kept, spots; const deck = () => { kept ||= dareDeck(h.deck()); kept.learn(); return kept; };
  // which of the question files hold these signs: a list of numbers, or null when one is in none of them, or when the list of signs (data/pieces/dare-where.js) is not here
  const filesOf = ids => {
    const where = typeof DARE_WHERE !== 'undefined' ? DARE_WHERE : ''; if (!where) return null; if (!spots) { spots = new Map(); for (let i = 0; i < where.length; i += 3) { const s = where.slice(i, i + 3); spots.set(s, [...spots.get(s) || [], i / 3 % h.files]); } }
    const at = ids.filter(id => !deck().own.has(id)).map(id => spots.get(id.slice(2))); return at.every(Boolean) ? [...new Set(at.flat())] : null;
  };
  // the files a link needs, and none for a damaged one. Null means a question is gone, and choosing its stand-in takes all of them.
  const files = code => { const d = unpackDare(code); return !d ? [] : d.qs.every(q => q.form < 26 || deck().find(q)) ? filesOf(d.qs.filter(q => q.form < 26).map(q => q.id)) : null; };
  const filesFor = z => [...new Set(deck().unsure(z.qs).flatMap(id => filesOf([id]) || []))]; // the same for writing a link. One in none of the files is not ours, and that settles it
  const clock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, on = name => name ? `<bdi>${esc(name)}</bdi>` : '';
  const mine = z => ({ right: z.right - (z.waved || 0), secs: z.secs ? Math.max(1, Math.round(z.secs)) : 0 }); // answers waved through as right do not count against somebody else
  const got = (x, n) => `${x.right} out of ${n}${x.secs ? ` in ${clock(x.secs)}` : ''}`;
  // Points: a question pays once in a dare, whatever link it comes in, and not at all in a dare you made yourself.
  const paid = () => { const F = store.play; return F.dared && typeof F.dared === 'object' && !Array.isArray(F.dared) ? F.dared : F.dared = {}; }, key = q => dareSign(5, q.q, q.a);
  const spend = qs => { const p = paid(); for (const q of qs) p[key(q)] = 1; };
  const pay = z => { const p = paid(), n = [...new Set((z.good || []).map(i => key(z.qs[i])))].filter(k => !p[k]).length; spend(z.qs); z.paid = n; return n; };
  const swapNote = n => n ? `<p>${n === 1 ? 'One question has' : `${n} questions have`} been changed or taken out since this was sent, so ${n === 1 ? 'a different one is' : 'different ones are'} standing in. Blame us, not your friend.</p>` : '';

  // short: some of its questions are still on their way. What it says until then comes from the link.
  const open = code => { const d = unpackDare(code); if (!d) return { bad: true, code }; const range = ranges[d.range]; if (!h.all() && !d.qs.every(q => deck().find(q))) return { ...d, code, range, swaps: 0, short: true }; return { ...d, code, range, ...deck().deal(d, x => inRange(x, range)) }; };
  const intro = d => {
    if (d.bad) return '<h2>This dare got scrambled</h2><div class="card"><p>Part of the link is missing or was changed on the way here. Ask your friend to send it again, and copy all of it this time.</p><div class="row"><a class="btn go" href="#trivia">Play regular trivia</a></div></div>';
    const n = d.qs.length, p = paid(), old = !d.short && d.qs.every(q => p[key(q)]), z = store.quiz, busy = z && z.i < z.qs.length;
    return `<h2 class="dn">${on(d.name) || 'A friend'} dares you</h2><div class="card"><p class="q">Beat ${got(d, n)}.</p><p>${plural(n, 'question')}, ${LEVELS[d.level]} level${d.range ? `, ${RANGE(d.range).replace('S', 's')}` : ''}. ${d.swaps === n ? 'You get the same number of questions' : `You get ${d.swaps ? 'nearly' : 'exactly'} the same questions in the same order`}${(k => !k ? '' : k === n ? ', and you type every answer' : d.type || d.level === 5 ? `, and you type ${k > n / 2 ? 'most' : 'some'} of the answers` : '')(d.qs.filter(q => q.typed ? !q.swap : q.form % 26 === 24).length)}.${d.secs ? ' If you tie, the faster one wins, and the clock starts when you do.' : ''}</p>${swapNote(d.swaps)}${old ? '<p>You have had these questions in a dare before, so there are no points in it this time. Only glory.</p>' : ''}${busy ? `<p>You are in the middle of another quiz, on question ${z.i + 1} of ${z.qs.length}. Starting this one ends it.</p>` : ''}<div class="row"><button class="btn go" id="dare-go">Start</button>${busy ? '<a class="btn" href="#trivia">Go on with the old one</a>' : ''}</div></div><p><small>We did not check this score. It came in the link, so it is as honest as whoever sent it.</small></p>`;
  };
  const begin = d => {
    h.remember(d.qs); store.quiz = { qs: d.qs, i: 0, pick: null, right: 0, miss: [], secs: 0, at: Date.now(), key: [d.level, d.qs.length, d.range, ...(d.type ? ['type'] : [])].join('/'), dare: { name: d.name, right: d.right, secs: d.secs, swaps: d.swaps } };
    history.replaceState(null, '', '#trivia'); save(); h.draw(); scrollTo(0, 0); ($('t-guess') || document.querySelector('#trivia .ans button'))?.focus({ preventScroll: true });
  };

  // the button, and the small form it turns into
  const offer = z => `<div class="share" id="dare-box"><h3>Think your friends can beat that?</h3><p>They get these same ${plural(z.qs.length, 'question')} and your score to beat.</p><div class="row"><button class="btn go" id="dare">Dare a friend</button></div></div>`;
  const form = z => `<h3>${z.dare ? 'Send it back' : 'Dare a friend'}</h3><form class="type" id="dare-form"><label for="dare-name">Your name, if you want it on the dare</label><input id="dare-name" type="text" maxlength="20" autocomplete="off" value="${esc(z.from ?? h.nick())}"><p>The link says you got ${got(mine(z), z.qs.length)}.${z.waved ? ' Answers you counted as right yourself are left out.' : ''}</p><div class="row">${navigator.share ? '<button class="btn go">Send</button><button class="btn" type="button" id="dare-copy">Copy link</button>' : '<button class="btn go">Copy link</button>'}</div></form><p id="dare-said" role="status"></p>`;
  const link = z => { const [level, , range, how] = z.key.split('/'); z.from = dareName($('dare-name').value); spend(z.qs); save(); return h.site + '#trivia/' + packDare({ level: +level, range: Math.max(0, ranges.indexOf(range)), type: how === 'type', ...mine(z), name: z.from, qs: z.qs.map(q => deck().note(q)) }); };
  const words = z => `I got ${mine(z).right} out of ${z.qs.length} on Family Guy trivia. Same questions, your turn. Beat that:`;
  const copy = () => { const z = store.quiz, url = link(z), said = $('dare-said'); navigator.clipboard.writeText(words(z) + ' ' + url).then(() => { said.textContent = 'Copied. Paste it in a message to your friend.'; }, () => { said.textContent = 'Copy this: ' + url; }); };
  const send = () => { const z = store.quiz; if (!navigator.share) { copy(); return; } navigator.share({ text: words(z), url: link(z) }).catch(() => {}); };
  const press = (id, facing) => { if (id === 'dare-go') begin(facing); else if (id === 'dare-copy') copy(); else { $('dare-box').innerHTML = form(store.quiz); $('dare-name').focus(); } };

  // the end of a dare
  const ending = z => {
    const n = z.qs.length, me = mine(z), them = z.dare, who = dareWho(me, them), name = on(them.name) || 'Your friend', close = me.right === them.right, extra = (z.good || []).length - (z.paid || 0);
    const head = who > 0 ? 'You win!' : who < 0 ? `${name} wins` : 'It is a tie';
    const line = who > 0 ? (close ? 'Same score, but you were faster. That counts, and you should mention it often.' : 'Send it back before they think of an excuse.') : who < 0 ? (close ? 'Same score, but they were faster. You were just being thorough.' : 'You could always say the cat was on the keyboard.') : 'Nobody gets to brag. It is almost worse than losing.';
    const side = (t, x, won) => `<div${won ? ' class="won"' : ''}><h3>${t}</h3><p><b>${x.right}</b> of ${n}</p><p>${x.secs ? `Time ${clock(x.secs)}` : 'No time kept'}</p>${won ? '<p class="wn">Winner</p>' : ''}</div>`;
    return `${endBox({ id: 'dare-end', head: `<span class="dn">${head}</span>`, stamp: who > 0 ? 'Winner!' : '', say: line, more: `<div class="duel">${side('You', me, who > 0)}${side(name, them, who < 0)}</div>`, pay: z.paid || null, row: '<button class="btn go" id="dare">Send it back</button><button class="btn" id="setup">Play regular trivia</button>' })}<div class="share" id="dare-box"><p>Send it back and they get these same ${plural(n, 'question')} and your score to beat.</p></div>${z.waved ? '<p>Answers you counted as right yourself are left out here.</p>' : ''}${swapNote(them.swaps)}${extra > 0 ? `<p>${z.paid ? 'Some' : 'All'} of your right answers were on questions you have had in a dare before, so ${z.paid ? 'those' : 'they'} earned no points this time.</p>` : ''}
    ${z.miss.length ? `<div class="card"><h3 style="margin:0">Worth another look</h3><ul class="miss">${z.miss.map(m => `<li>${esc(m.q)}<br><b>${esc(m.a)}</b></li>`).join('')}</ul></div>` : ''}<p><small>Dares stay off the leaderboard, because nobody checks the score in a link.</small></p>`;
  };
  return { open, files, filesFor, intro, offer, ending, press, send, pay, won: z => dareWho(mine(z), z.dare) > 0 };
};
