// Online tables at Last Call at the Clam: up to eight people, each on their own screen, answer the same questions at the same time.
// The table lives in the score database (leaderboard/clam.sql). Each browser asks how the table stands every couple of seconds.
// Only a nickname, picks, and ready-made reactions are ever sent; questions travel as a number that each browser looks up in its own list.
const startTables = h => {
  const { el, esc, plural, facts, sit, mugArt, bottleArt, barClip, LAUGH, CHEER, mark, win, party, done, home, seated, inView, scores } = h;
  const hash = (s, n = 2166136261) => { for (let i = 0; i < s.length; i++) n = Math.imul(n ^ s.charCodeAt(i), 16777619); return n >>> 0; };
  const pool = facts.filter(x => x.wrong.length === 3), numOf = x => hash(x.q) * 1048576 + (hash(x.q, 99991) & 1048575), byNum = new Map(pool.map(x => [String(numOf(x)), x])), used = new Set();
  const CHEERS = ['Cheers', 'Nice one', 'Ouch', 'So close', 'Lucky guess', 'Who knew that?', 'One more round', 'Good game'];
  const WHY = { name: 'Pick another name. Use up to 20 letters, numbers, and spaces, and keep it clean.', busy: 'The bar is packed right now. Try again in a little while.', gone: 'That table is not here. Check the code, or start your own.', full: 'That table is full.', out: 'You are not at that table anymore.' };
  const SEAT = 'fg-table', keep = (k, v) => { try { v == null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v); } catch { /* private window */ } }, kept = k => { try { return sessionStorage.getItem(k) || ''; } catch { return ''; } };
  let now = null, gone = Promise.resolve();   // the table on screen, and the last goodbye still on its way
  addEventListener('hashchange', () => { if (now && location.hash !== '#play/clam/' + now.code) now.leave(); });
  let ready = null; const open = () => ready ||= scores.rpc('clam_tables', {}).then(Array.isArray, () => false).then(ok => { if (!ok) ready = null; return ok; });
  // the same four answers in the same order on every screen, worked out from the question itself
  const deal = x => [x.a, ...x.wrong].map((t, i) => [hash(t + x.q), i, t]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(r => r[2]);

  // somebody who walked off while a seat was still being found must not hold it
  const drop = r => { if (r?.ok && location.hash !== '#play/clam/' + r.code) { keep(SEAT); gone = scores.rpc('clam_do', { p_code: r.code, p_player: scores.player(), p_act: 'leave' }).catch(() => {}); } };

  const atTop = box => { const t = box.querySelector('[data-in]') || box.querySelector('h1,h2,.q'); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } return !!t; }, lost = () => { const a = document.activeElement; return !a || a === document.body || a.id === 'main' || a.disabled; };

  // ---- finding a table ----
  const lobby = (code = '', say = '') => {
    const me = seated({}); let list = null, timer = 0;
    sit('', `<h1>${code ? `You are invited to table ${esc(code)}` : 'Online tables'}</h1><p>Everybody at the table gets the same question on their own screen. Miss it and take a sip. Two to eight people.</p>
      <form data-join><label for="ct-name">Your name at the table</label><input id="ct-name" maxlength="20" autocomplete="off" placeholder="Nickname" value="${esc(scores.nick())}"><small>Everyone at the table sees this name, so use a nickname.</small>
      <div class="ct-two"><section><h2>Have a code?</h2><div class="field"><input id="ct-code" aria-label="Table code" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Code" value="${esc(code)}"><button class="btn go">Sit down</button></div></section>
      ${code ? '' : '<section><h2>Start a table</h2><label class="ct-check"><input type="checkbox" id="ct-open"> Let anyone join</label><button type="button" class="btn go" data-new>Start a table</button></section>'}</div>
      <p role="status" data-say${say ? '' : ' hidden'}>${esc(say)}</p></form>${code ? '' : '<section><h2>Find people to play with</h2><p>Takes a free seat at an open table. If nobody is waiting, it starts one that anyone can join.</p><button type="button" class="btn go" data-find>Find me a table</button><h2>Open tables</h2><div data-list><p>Looking for tables.</p></div></section>'}<div class="row"><button class="btn" data-home>Play on one screen instead</button></div>`); if (lost()) atTop(el()); if (say) aloud(say);
    const tell = t => { const p = el().querySelector('[data-say]'); if (p) { p.hidden = false; p.textContent = t; } }, name = () => { const n = scores.clean(el().querySelector('#ct-name').value); if (!n) { tell('Type a nickname first.'); el().querySelector('#ct-name').focus(); } return n; };
    let busy = false; const go = async (fn, args) => { const n = name(); if (!n || busy) return; busy = true; tell('One second.'); await gone; let r; try { r = await scores.rpc(fn, { ...args, p_player: scores.player(), p_name: n }); } catch { r = null; } busy = false; if (!seated.is(me)) { drop(r); return; }
      if (code && (r?.why === 'gone' || r?.why === 'full')) { history.replaceState(null, '', '#play/clam'); lobby('', WHY[r.why]); el().querySelector('#ct-name').value = n; return; } // an old invitation leads on to the open tables
      if (!r?.ok) { tell(r ? WHY[r.why] || WHY.busy : 'That did not go through. Try again in a moment.'); return; } scores.named(n); clearInterval(timer); table(r); return true; };
    // the quick way in: the first open table with a seat, tables that have not started yet first, or a new one that anyone can join
    const find = async () => { if (!name() || busy) return; busy = true; tell('Looking for a table.'); let r; try { r = await scores.rpc('clam_tables', {}); } catch { r = null; } busy = false; if (!seated.is(me)) return; if (!Array.isArray(r)) { tell('That did not go through. Try again in a moment.'); return; }
      for (const t of r.slice(0, 4)) { if (await go('clam_join', { p_code: t.code }) || !seated.is(me)) return; } go('clam_open', { p_open: true }); };
    el().onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.matches('[data-home]')) { clearInterval(timer); history.replaceState(null, '', '#play/clam'); home(); } else if (b.matches('[data-new]')) go('clam_open', { p_open: el().querySelector('#ct-open').checked }); else if (b.dataset.sit) go('clam_join', { p_code: b.dataset.sit }); else if (b.matches('[data-find]')) find(); };
    el().querySelector('form').onsubmit = e => { e.preventDefault(); const c = el().querySelector('#ct-code').value.trim().toUpperCase(); if (c.length !== 4) { tell('A table code is four letters.'); el().querySelector('#ct-code').focus(); return; } go('clam_join', { p_code: c }); };
    const look = async () => { if (!seated.is(me)) { clearInterval(timer); return; } if (document.hidden) return; let r; try { r = await scores.rpc('clam_tables', {}); } catch { r = null; } const box = el().querySelector('[data-list]'); if (!seated.is(me) || !box) return; if (!Array.isArray(r)) { if (list === null) box.innerHTML = '<p>The open tables did not load. Trying again.</p>'; return; }
      const html = r.length ? `<ul class="ct-list">${r.map(t => `<li><strong>${esc(t.host || 'Somebody')}'s table</strong><span>${t.people} of 8 seats${t.playing ? ', playing now' : ''}</span><button class="btn go" data-sit="${esc(t.code)}">Sit down</button></li>`).join('')}</ul>` : '<p>Nobody is waiting right now. Start a table, let anyone join, and be the first one in.</p>'; if (html !== list) { const was = box.contains(document.activeElement) && document.activeElement.dataset.sit; box.innerHTML = list = html; if (was) (box.querySelector(`[data-sit="${was}"]`) || el().querySelector('[data-new]')).focus({ preventScroll: true }); } };
    if (!code) { look(); timer = setInterval(look, 6000); }
  };

  // ---- at a table ----
  const table = first => {
    const code = first.code, me = seated({ bar: 1 }), id = scores.player(); let s = first, shown = '', mugs = '', picked = null, sent = '', left = 0, at = 0, bad = 0, paid = first.phase === 'done' ? 'done' : '', judged = '', asks = 0, heard = 0; keep(SEAT, code); history.replaceState(null, '', '#play/clam/' + code);
    const you = x => x.seat === s.me, nameOf = n => { const x = s.seats.find(x => x.seat === n); return x ? you(x) ? 'you' : esc(x.name) : 'somebody'; }, cap = t => t[0].toUpperCase() + t.slice(1), link = `${location.origin}${location.pathname}#play/clam/${code}`, key = () => s.phase + s.round + '/' + s.q;
    const leave = () => { clearInterval(poll); clearInterval(tick); if (now !== here) return; now = null; keep(SEAT); gone = scores.rpc('clam_do', { p_code: code, p_player: id, p_act: 'leave' }).catch(() => {}); }, here = now = { code, leave };
    // answers can come back out of order; one that was asked for before the newest one on screen is dropped
    const call = async (fn, args, mine) => { const n = ++asks; let r; try { r = await scores.rpc(fn, { p_code: code, p_player: id, ...args }); } catch { r = null; } if (!seated.is(me)) return r; if (r?.ok) { if (n < heard) return r; heard = n; } take(r, mine); return r; };
    const act = async (what, n = 0, more = {}) => { const k = key(); if (await call('clam_do', { p_act: what, p_n: n, ...more }, true) || !seated.is(me) || what === 'cheer') return;
      shown = ''; if (what === 'answer' && n < 0) { sent = ''; return; } if (what === 'answer' && picked?.k === k) picked = null; paint(); }; // it did not go through, so the buttons come back
    const take = (r, mine) => {
      if (!r) { if (++bad === 3 || mine) note('Trouble reaching the table. Trying again.'); return; } if (bad || mine) note(''); bad = 0;
      if (!r.ok) { clearInterval(poll); clearInterval(tick); now = null; keep(SEAT); history.replaceState(null, '', '#play/clam'); lobby('', r.why === 'out' ? WHY.out : 'That table has closed.'); return; }
      s = r; left = +s.left || 0; at = performance.now(); paint();
    };
    const note = t => { const p = el().querySelector('[data-note]'); if (p) p.textContent = t; };
    // people who come and go while the table waits for a round
    let crowd = null; const greet = () => { const l = new Map(s.seats.map(x => [x.seat + x.name, x.name])), was = crowd; crowd = l; if (!was || !['lobby', 'done'].includes(s.phase)) return ''; return [...[...l].filter(([k]) => !was.has(k)).map(([, n]) => n + ' sat down.'), ...[...was].filter(([k]) => !l.has(k)).map(([, n]) => n + ' left.')].join(' '); };
    const tabRow = () => `<ul class="mugs-row" style="--n:${s.seats.length}">${s.seats.map(x => `<li class="${x.seat === s.turn && !['lobby', 'done'].includes(s.phase) ? 'up' : ''}${x.here ? '' : ' away'}">${x.cheer != null ? `<em class="ct-say">${CHEERS[x.cheer] || ''}</em>` : ''}${mugArt(Math.max(0, 1 - x.sips / 16))}<strong>${you(x) ? 'You' : esc(x.name)}</strong><small>${s.phase === 'ask' ? x.in ? 'Answered' : x.here ? 'Thinking' : 'Away' : x.here ? plural(x.sips, 'sip') : 'Away'}</small></li>`).join('')}</ul>`;
    const cheers = () => `<div class="ct-cheers" role="group" aria-label="Say something">${CHEERS.map((t, i) => `<button data-cheer="${i}">${t}</button>`).join('')}</div>`;
    const clock = '<span class="ct-clock" data-clock></span>';
    const away = '<a class="lk" href="#play/clam">Leave the table</a>';
    const sheet = () => {
      const host = s.me === s.host, mine = s.me === s.turn, x = byNum.get(String(s.q)), waiting = s.seats.filter(p => p.here && !p.in && !you(p)).map(p => esc(p.name));
      if (s.phase === 'lobby') return `<h1>Table <span class="ct-code">${esc(code)}</span></h1><p>Send friends the code or the link. ${s.open ? 'This table is also on the open list, so anyone can sit down.' : 'Only people with the code can sit down.'}</p><div class="row"><button class="btn" data-copy>Copy the link</button>${host ? `<button class="btn" data-openup="${s.open ? 0 : 1}">${s.open ? 'Take it off the open list' : 'Let anyone join'}</button>` : ''}</div>
        ${host ? `<button class="btn go" data-start${s.seats.length < 2 ? ' disabled' : ''}>${s.seats.length < 2 ? 'Waiting for one more person' : 'Start the round'}</button>${s.seats.length > 1 ? `<details><summary>Ask somebody to leave</summary><div class="row">${s.seats.filter(p => !you(p)).map(p => `<button class="btn" data-kick="${p.seat}">${esc(p.name)}</button>`).join('')}</div></details>` : ''}` : `<p><b>Waiting for ${nameOf(s.host)} to start.</b></p>`}${away}`;
      if (s.phase === 'order') return mine ? `<h2>Your round. What is everybody having? ${clock}</h2><div class="orders"><button data-pour="1">${mugArt(1)}<strong>House pour</strong><span>Miss it, one sip.</span></button><button data-pour="2">${bottleArt}<strong>Top shelf</strong><span>Harder. Miss it, two sips. Get it, and you hand out two.</span></button></div>` : `<h2>${cap(nameOf(s.turn))} is ordering ${clock}</h2><p>The question comes to the whole table, so get ready.</p>`;
      if (s.phase === 'ask') { const inYet = picked?.k === key(); if (!x) return `<h2>Sit this one out ${clock}</h2><p>That question is newer than this page. Reload after the round to get it.</p>`;
        return `<p class="meta">${s.pour > 1 ? 'Top shelf, two sips' : 'House pour, one sip'} ${clock}</p><p class="q">${esc(x.q)}</p><div class="ans">${deal(x).map((t, i) => `<button data-pick="${i}"${inYet ? ` disabled class="${picked.n === i ? 'mine' : ''}"` : ''}>${esc(t)}</button>`).join('')}</div>${inYet ? `<p data-in><b>Your answer is in.</b> ${waiting.length ? `Waiting for ${waiting.join(', ')}.` : ''}</p>` : ''}`; }
      if (s.phase === 'give' || s.phase === 'show') { const self = s.seats.find(you), opts = x ? deal(x) : [], played = s.seats.filter(p => p.pick != null && p.pick >= 0), took = s.seats.filter(p => p.pick !== -1 && !p.right && (p.pick != null || p.here));
        return `${self && !self.right && self.pick !== -1 ? barClip(...LAUGH) : ''}<h2>${self?.pick === -1 ? 'The answer' : self?.right ? 'Right' : self?.pick == null ? 'You froze' : 'Nope'}. ${x ? `${esc(x.a)}.` : ''}</h2>${x?.extra ? `<p>${esc(x.extra)}</p>` : ''}<ul class="ct-res">${played.map(p => `<li class="${p.right ? 'yes' : 'no'}"><strong>${cap(nameOf(p.seat))}</strong><span>${p.right ? 'Got it' : opts[p.pick] ? esc(opts[p.pick]) : 'Missed it'}</span></li>`).join('')}</ul>
        <p><b>${took.length ? `${cap(took.map(p => nameOf(p.seat)).join(', ').replace(/, ([^,]*)$/, ' and $1'))} ${took.length > 1 || you(took[0]) ? 'take' : 'takes'} ${plural(s.pour, 'sip')}.` : 'Nobody sips.'}${s.gave ? ` ${cap(nameOf(s.turn))} handed ${nameOf(s.gave)} two more.` : ''}</b></p>
        ${s.phase === 'give' ? mine ? `<p><b>Hand out two sips.</b> ${clock}</p><div class="row">${s.seats.filter(p => !you(p)).map(p => `<button class="btn go" data-give="${p.seat}">${esc(p.name)}</button>`).join('')}</div>` : `<p>${cap(nameOf(s.turn))} is picking who gets two more. ${clock}</p>` : mine || host ? `<button class="btn go" data-next>${s.round >= s.rounds ? 'Settle up' : 'Next round'}</button>` : `<p>Next round in ${clock}</p>`}`; }
      const low = Math.min(...s.seats.map(p => p.sips)), won = s.seats.filter(p => p.sips === low), ok = won.some(you);
      const again = host ? `<button class="btn go" data-start${s.seats.length < 2 ? ' disabled' : ''}>Another round</button>` : `<p>${cap(nameOf(s.host))} can start another round.</p>`, self = s.seats.find(you);
      return `${endBox({ head: `${cap(won.map(p => nameOf(p.seat)).join(' and '))} ${won.length > 1 || you(won[0]) ? 'win' : 'wins'}`, stamp: ok ? 'Cheers!' : '', say: `${plural(low, 'sip')}, the fewest at the table.`, pay: self ? self.rights + (ok ? 10 : 0) : null, row: again + away })}<ol class="ct-res">${[...s.seats].sort((a, b) => a.sips - b.sips || b.rights - a.rights).map(p => `<li><strong>${cap(nameOf(p.seat))}</strong><span>${plural(p.sips, 'sip')}, ${p.rights} right</span></li>`).join('')}</ol>${barClip(...(ok ? CHEER : LAUGH))}`;
    };
    let last = '', pressed = ''; const nameOn = b => [...b.attributes].find(a => /^data-(copy|openup|start|next)$/.test(a.name))?.name || (b.dataset.pick ? `data-pick="${b.dataset.pick}"` : '');
    const paint = () => {
      const x = byNum.get(String(s.q)), self = s.seats.find(you);
      if (s.phase === 'ask' && !x && self && !self.in && sent !== key()) { sent = key(); act('answer', -1); }
      if (s.phase === 'ask' && self?.in && picked?.k !== key()) picked = { k: key(), n: -9 };
      if ((s.phase === 'give' || s.phase === 'show') && x && self?.pick != null && self.pick >= 0 && judged !== s.round + '/' + s.q) { judged = s.round + '/' + s.q; mark(x.q, !!self.right); }
      if (s.phase === 'done' && self && paid !== 'done') { paid = 'done'; const low = Math.min(...s.seats.map(p => p.sips)), ok = self.sips === low; done(); win(self.rights + (ok ? 10 : 0), 'at the Clam'); if (ok) party(); } else if (s.phase !== 'done') paid = '';
      const html = sheet(), row = tabRow(), came = greet(), step = key(), fresh = step !== last; last = step;
      if (!el().querySelector('[data-table]')) { sit(`<div data-table>${row}</div>`, html, `${cheers()}<p class="fine"><span data-round></span> <span data-note role="status"></span></p>`); shown = html; mugs = row; if (lost()) atTop(el().querySelector('.placemat')); inView(el().querySelector('.placemat')); }
      else { if (row !== mugs) { el().querySelector('[data-table]').innerHTML = row; mugs = row; } if (html !== shown) { const mat = el().querySelector('.placemat'), on = document.activeElement, was = lost() || mat.contains(on), same = !fresh && was && (mat.contains(on) ? nameOn(on) : pressed); const film = !fresh && mat.querySelector('.bar-clip'); mat.innerHTML = html; shown = html; if (!fresh) { mat.querySelector('.end-stamp')?.style.setProperty('animation', 'none'); if (film) mat.querySelector('.bar-clip')?.replaceWith(film); } // somebody leaving must not set off the cheers again

        // a new step starts at its heading, so a key meant for the last step cannot pick an answer. In the same step the keyboard stays on its button.
        if (was) { const b = same && mat.querySelector(`[${same}]:not(:disabled)`); if (b) b.focus({ preventScroll: true }); else atTop(mat); }
        if (fresh) { inView(mat); aloud(wordsIn(mat)); } else if (came) aloud(came); else if (mat.querySelector('[data-in]')) { if (!was) aloud(wordsIn(mat.querySelector('[data-in]'))); } } else if (came) aloud(came); }
      el().querySelector('[data-round]').textContent = ['lobby', 'done'].includes(s.phase) ? `Table ${code}` : `Table ${code}. Round ${s.round} of ${s.rounds}.`; el().onclick = press; time();
    };
    const time = () => { const c = el().querySelector('[data-clock]'); if (c) c.textContent = Math.max(0, Math.ceil(left - (performance.now() - at) / 1000)) + ' s'; };
    const press = e => {
      const b = e.target.closest('button'); if (!b || b.disabled || b.getAttribute('aria-disabled') === 'true') return; pressed = nameOn(b); const d = b.dataset, off = () => { b.disabled = true; };
      if (d.cheer) { act('cheer', +d.cheer); aloud(`You said: ${CHEERS[d.cheer]}.`); b.setAttribute('aria-disabled', true); setTimeout(() => b.removeAttribute('aria-disabled'), 2500); }
      else if ('copy' in d) { const said = t => { b.textContent = t; setTimeout(() => { b.textContent = 'Copy the link'; }, 2000); }; (navigator.clipboard?.writeText(link) || Promise.reject()).then(() => said('Copied'), () => { window.prompt('Copy this link', link); }); }
      else if (d.openup) { off(); act('open', +d.openup); } else if (d.kick) { off(); act('kick', +d.kick); } else if ('start' in d) { off(); act('start'); } else if ('next' in d) { off(); act('next'); } else if (d.give) { off(); act('give', +d.give); }
      else if (d.pour) { const n = +d.pour, l = pool.filter(x => n > 1 ? x.level > 3 : x.level < 4), fresh = l.filter(x => !used.has(x)), x = (fresh.length ? fresh : l)[Math.floor(Math.random() * (fresh.length || l.length))]; used.add(x); el().querySelectorAll('[data-pour]').forEach(y => { y.disabled = true; }); act('pour', n, { p_q: numOf(x) }); }
      else if (d.pick) { const x = byNum.get(String(s.q)), n = +d.pick; used.add(x); picked = { k: key(), n }; act('answer', n, { p_ok: deal(x)[n] === x.a }); paint(); }
    };
    let asking = false, beat = 0; const poll = setInterval(async () => { if (!seated.is(me)) { leave(); return; } if (asking || ++beat % (document.hidden ? 5 : ['lobby', 'done'].includes(s.phase) ? 2 : 1)) return; asking = true; await call('clam_look', {}); asking = false; }, 2000), tick = setInterval(time, 250);
    el().innerHTML = ''; take(first);
  };
  // back to the same table after a reload
  const arrive = async code => { code = code.toUpperCase(); if (kept(SEAT) === code && scores.nick()) { const me = seated({}); sit('', '<p role="status">One second.</p>'); let r; try { r = await scores.rpc('clam_join', { p_code: code, p_player: scores.player(), p_name: scores.nick() }); } catch { r = null; } if (!seated.is(me)) { drop(r); return; } if (r?.ok) { table(r); return; } lobby(code, r ? WHY[r.why] || WHY.busy : 'We could not reach your table. Press Sit down to try again.'); return; } lobby(code); };
  return { open, lobby, arrive };
};
