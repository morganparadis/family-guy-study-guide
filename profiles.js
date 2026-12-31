// Profiles other people can look at, friends, and invites into the online games (leaderboard/people.sql).
// Nobody has a profile until they make one. A closed profile is for friends only. There is no chat.
// Pages: #play/profile/CODE and #play/friends. The card on "Your page" makes, opens, closes, and deletes a profile.
// kit: { el, esc, num, plural, faceOf, has, rankOf, mine(), back, scores, account }. mine() is { name, face, shown } as things stand now.
const startProfiles = ({ el, esc, num, plural, faceOf, has, rankOf, mine, scores, back }) => {
  const MARK = 'fg-profile', read = () => { try { return JSON.parse(localStorage.getItem(MARK)); } catch { return null; } }, write = v => { try { v ? localStorage.setItem(MARK, JSON.stringify(v)) : localStorage.removeItem(MARK); } catch { /* private window: asked again next time */ } };
  const SITE = 'https://familyguystudyguide.com/', link = code => `${SITE}#play/profile/${code}`, isCode = c => /^[a-z0-9]{8}$/.test(c), signedIn = () => !!window.fgAccount?.signedIn;
  const local = /^(localhost|127\.|\[::1)/.test(location.hostname) && !window.fgTest; // a test copy never writes to the real database
  const WHY = { name: 'Pick another name. Use up to 20 letters, numbers, and spaces, and keep it clean.', busy: 'That is a lot at once. Try again in an hour.', nobody: 'There is no profile with that code. Check it and try again.', self: 'That is your own code. Send it to a friend.', profile: 'Make your profile first.', blocked: 'You blocked this person. Unblock them first.', full: 'One of you has as many friends as this site can hold.', friends: 'You two are not friends here anymore.' }, LOST = 'That did not go through. Try again in a moment.';
  const rpc = (fn, args) => local && !/^(see_profile|my_friends)$/.test(fn) ? Promise.reject(new Error('test copy')) : scores.rpc(fn, args), me = () => scores.player();
  const picture = f => (f && has(f) && faceOf(f)) || '<span class="face blank-me">?</span>', on = p => new RegExp(`^#play/${p}`).test(location.hash);
  let list = null, timer = 0, asked = 0;

  // ---- keeping the profile up to date ----
  // signing in gives this browser its account's id: a profile made before that comes along, but one from another account does not
  const settle = async () => {
    const m = read(); if (!m || m.id === me()) return; if (m.own) { write(null); list = null; return; }
    await rpc('move_profile', { p_from: m.id, p_to: me() }); const l = await rpc('my_friends', { p_player: me() }); list = l; write(l ? { id: me(), code: l.me.code, open: l.me.open, own: signedIn() } : null);
  };
  const send = async (open, name) => {
    const z = mine(), m = read(), args = { p_name: scores.clean(name || z.name), p_face: z.face, p_open: open ?? m?.open ?? false, p_shown: z.shown }, r = await rpc('save_profile', { p_player: me(), ...args });
    if (r?.ok) { write({ id: me(), code: r.code, open: args.p_open, own: signedIn(), sent: JSON.stringify(args), at: Date.now() }); if (list?.me) Object.assign(list.me, { code: r.code, open: args.p_open, name: args.p_name }); } return r;
  };
  const refresh = async () => { const m = read(), z = mine(); if (!m || local || !z.name || Date.now() - (m.at || 0) < 6e4) return; if (JSON.stringify({ p_name: scores.clean(z.name), p_face: z.face, p_open: m.open, p_shown: z.shown }) !== m.sent) await send().catch(() => {}); };
  const load = async () => { await settle(); const l = await rpc('my_friends', { p_player: me() }), m = read(); list = l; if (!l) { if (m) write(null); } else if (!m || m.code !== l.me.code || m.open !== l.me.open) write({ ...m, id: me(), code: l.me.code, open: l.me.open, own: signedIn() }); tag(); return l; };

  // ---- a word at the bottom of the screen when a friend wants something ----
  const told = new Set(), box = document.createElement('div'); box.className = 'pf-note'; box.setAttribute('role', 'status'); box.hidden = true; document.body.append(box);
  const waiting = () => list ? list.asked.length + list.invites.length : 0;
  const tag = () => {
    for (const a of document.querySelectorAll('[data-friends-link]')) { const n = waiting(); a.textContent = n ? `Friends (${n} new)` : 'Friends'; }
    if (on('friends')) box.hidden = true; const i = list?.invites.find(i => !told.has(i.code + i.room)), a = !i && list?.asked.find(a => !told.has(a.code)); if (!i && !a) return; if (on('friends')) { box.hidden = true; list.invites.forEach(i => told.add(i.code + i.room)); list.asked.forEach(a => told.add(a.code)); return; }
    const k = i ? i.code + i.room : a.code; told.add(k); box.hidden = false;
    box.innerHTML = i ? `<p><b>${esc(i.name)}</b> wants you ${i.game === 'clam' ? 'at the Clam' : 'to come drive'}.</p><div class="row"><a class="btn go" href="${gameLink(i)}"${i.game === 'clam' ? ` data-table="${esc(i.room)}"` : ''}>Join</a><button type="button" class="btn" data-shut>Not now</button></div>` : `<p><b>${esc(a.name)}</b> wants to be your friend.</p><div class="row"><a class="btn go" href="#play/friends">See</a><button type="button" class="btn" data-shut>Not now</button></div>`;
  };
  addEventListener('hashchange', () => { if (on('friends')) box.hidden = true; });
  // coming from an invite, somebody goes straight to their seat
  addEventListener('click', e => { const a = e.target.closest?.('a[data-table]'); if (a) try { sessionStorage.setItem('fg-table', a.dataset.table); } catch { /* they press Sit down */ } }, true);
  box.onclick = e => { if (e.target.closest('a,[data-shut]')) box.hidden = true; };
  const gameLink = i => i.game === 'clam' ? `#play/clam/${esc(i.room)}` : `game/?drive=${esc(i.room)}`;
  const every = () => on('friends') ? 15e3 : list?.friends.length ? 6e4 : 9e4;
  const look = async force => { if (!read() || document.hidden || (!force && Date.now() - asked < every() - 1000)) return; asked = Date.now(); const was = JSON.stringify(list); try { await load(); } catch { return; } refresh(); if (on('friends') && JSON.stringify(list) !== was && !el().contains(document.activeElement?.closest?.('input'))) paint(); };
  const start = () => { if (!timer) timer = setInterval(look, 15e3); look(true); }; document.addEventListener('visibilitychange', () => look());

  // ---- one press, one answer ----
  const say = (t, root = el()) => { const p = root.querySelector('[data-say]'); if (p) { p.hidden = !t; p.textContent = t; } };
  const sure = b => { if (b.dataset.sure) return true; b.dataset.sure = 1; b.textContent = b.dataset.ask; return false; };
  const LETTERS = 'BCDFGHJKLMNPQRSTVWXZ', newRoom = () => [...crypto.getRandomValues(new Uint32Array(8))].map(n => LETTERS[n % LETTERS.length]).join('');
  const invite = async (code, game) => {
    let room = newRoom(); if (game === 'clam') { const t = await rpc('clam_open', { p_player: me(), p_name: list?.me?.name || mine().name, p_open: false }); if (!t?.ok) return t || {}; room = t.code; try { sessionStorage.setItem('fg-table', room); } catch { /* they type the code */ } }
    const r = await rpc('invite_friend', { p_player: me(), p_code: code, p_game: game, p_room: room }); if (r?.ok) location.href = gameLink({ game, room }); return r;
  };
  const DO = {
    ask: c => rpc('ask_friend', { p_player: me(), p_code: c }), yes: c => rpc('answer_friend', { p_player: me(), p_code: c, p_yes: true }), no: c => rpc('answer_friend', { p_player: me(), p_code: c, p_yes: false }), drop: c => rpc('drop_friend', { p_player: me(), p_code: c }),
    block: c => rpc('block_person', { p_player: me(), p_code: c, p_on: true }), unblock: c => rpc('block_person', { p_player: me(), p_code: c, p_on: false }), drive: c => invite(c, 'drive'), clam: c => invite(c, 'clam'), skip: async c => { list.invites = list.invites.filter(i => i.code !== c); }
  };
  const press = again => async e => {
    const b = e.target.closest('[data-pf]'); if (!b || b.disabled) return; if (b.dataset.ask && !sure(b)) return; b.disabled = true; say('One second.');
    let r; try { r = await DO[b.dataset.pf](b.dataset.code); } catch { r = null; } b.disabled = false;
    if (r === null) { say(LOST); return; } if (r && r.ok === false) { say(WHY[r.why] || LOST); return; } if (b.dataset.pf === 'skip') { paint(); return; } if (/^(drive|clam)$/.test(b.dataset.pf)) return; again();
  };
  const btn = (act, code, text, kind = '', ask = '') => `<button type="button" class="${kind || 'btn'}" data-pf="${act}" data-code="${esc(code)}"${ask ? ` data-ask="${ask}"` : ''}>${text}</button>`;
  const play = c => btn('drive', c, 'Drive together', 'btn go') + btn('clam', c, 'Meet at the Clam');

  // ---- somebody's profile ----
  const stats = s => `<ul class="my-stats">${[[s.right, `of ${num(s.of || 0)} questions right`], [s.own, s.own === 1 ? 'character owned' : 'characters owned'], [s.photos, s.photos === 1 ? 'yearbook photo' : 'yearbook photos'], [s.trophies, s.trophies === 1 ? 'trophy' : 'trophies'], [s.streak, 'days in a row, their best']].map(([n, t]) => `<li><b>${num(n || 0)}</b><span>${t}</span></li>`).join('')}</ul>`;
  const nobody = (h, p) => { el().innerHTML = `<h2>${h}</h2><p>${p}</p><div class="row"><a class="btn go" href="#play/friends">Your friends</a>${back}</div>`; };
  const profile = async code => {
    code = String(code || '').toLowerCase(); if (!isCode(code)) { nobody('That link is broken', 'A profile code has eight letters and numbers. Ask for a new link.'); return; }
    const here = () => location.hash.toLowerCase() === '#play/profile/' + code; el().innerHTML = '<p role="status">Looking them up.</p>'; let r; try { await settle(); r = await rpc('see_profile', { p_code: code, p_player: me() }); } catch { r = null; } if (!here()) return;
    if (!r) { el().innerHTML = `<h2>That profile did not load</h2><p>Check your connection and try again.</p><div class="row"><button type="button" class="btn go" data-again>Try again</button></div>`; el().onclick = e => { if (e.target.closest('[data-again]')) profile(code); }; return; }
    if (!r.ok) { r.why === 'busy' ? nobody('Slow down a little', 'You have looked at a lot of profiles. Try again in an hour.') : nobody('Nobody here', 'This profile does not exist, or it was taken down.'); return; }
    const w = r.who, s = w.shown, t = r.tie, up = s ? (s.points || 0) - (mine().shown.points || 0) : 0;
    const doing = t === 'me' ? '<a class="btn go" href="#play/account">Your page</a><a class="btn" href="#play/friends">Your friends</a>' : t === 'friends' ? play(code) : t === 'asked' ? btn('yes', code, 'Say yes to being friends', 'btn go') + btn('no', code, 'No, thanks') : t === 'sent' ? btn('drop', code, 'Take back your request') : t === 'blocked' ? btn('unblock', code, 'Unblock') : read() ? btn('ask', code, 'Add as a friend', 'btn go') : '<a class="btn go" href="#play/friends">Make a profile to add them</a>';
    el().innerHTML = `<div class="prize">${picture(w.face)}<div><h2>${esc(w.name)}</h2>${s ? `<p><b>${rankOf(s.points || 0)}</b>. ${plural(s.points || 0, 'point')} earned.</p>` : '<p>This profile is for friends only.</p>'}${t === 'sent' ? '<p>You asked to be friends. They have not answered yet.</p>' : t === 'friends' ? '<p>You are friends.</p>' : t === 'me' ? '<p>This is what other people see.</p>' : ''}<div class="row">${doing}</div><p data-say role="status" hidden></p></div></div>
    ${s ? stats(s) : ''}${s && t !== 'me' ? `<h2 class="sec">${up > 0 ? `You are ${plural(up, 'point')} behind` : up < 0 ? `You are ${plural(-up, 'point')} ahead` : 'You are tied'}</h2><div class="row"><a class="btn go" href="#trivia">Take a quiz</a>${back}</div>` : ''}
    ${t === 'me' || t === 'blocked' || !read() ? '' : `<div class="row pf-quiet">${t === 'friends' ? btn('drop', code, 'Remove friend', 'lk', 'Really remove them?') : ''}${btn('block', code, 'Block', 'lk', 'Really block them?')}</div>`}`;
    el().onclick = press(() => profile(code));
  };

  // ---- making one, and the settings for it ----
  const maker = (at, then) => {
    at.innerHTML = `<h2>Make your profile</h2><p>Your profile shows your nickname, picture, points, and trophies. With one, you can add friends and invite them into games. Friends can always see it.</p><form class="type"><label for="pf-name">Your nickname</label><div class="field"><input id="pf-name" type="text" maxlength="20" autocomplete="off" placeholder="Nickname" value="${esc(mine().name)}"><button class="btn go">Make my profile</button></div><small>Use a nickname, not your real name.</small><label class="ct-check"><input type="checkbox" id="pf-open"> Let anyone with the link see it</label><p data-say role="status" hidden></p></form>`;
    at.querySelector('form').onsubmit = async e => {
      e.preventDefault(); const n = scores.clean(at.querySelector('#pf-name').value), b = at.querySelector('button'); if (!n) { say('Type a nickname first.', at); at.querySelector('#pf-name').focus(); return; } if (b.disabled) return; b.disabled = true; say('One second.', at);
      let r; try { await settle(); r = await send(at.querySelector('#pf-open').checked, n); } catch { r = null; } b.disabled = false; if (!r?.ok) { say(r ? WHY[r.why] || LOST : LOST, at); return; } scores.named(n); await load().catch(() => {}); start(); then();
    };
  };
  const share = code => `<button type="button" class="btn go" data-share="this" data-url="${link(code)}" data-head="${esc(mine().name || 'My profile')}" data-say="See my points and trophies, and add me as a friend." data-text="Here is my Family Guy Study Guide profile. Add me.">Share my profile</button>`;
  // the card on "Your page"
  const card = async at => {
    const draw = () => {
      const m = read(); if (!m) { maker(at, draw); return; }
      at.innerHTML = `<h2>Your profile</h2><p>${m.open ? 'Anyone with the link can see your profile.' : 'Only your friends can see your profile. Anyone else with the link sees your nickname and picture.'} Your friend code is <b class="pf-code">${esc(m.code)}</b></p><div class="row">${share(m.code)}<a class="btn" href="#play/profile/${esc(m.code)}">See it</a><a class="btn" href="#play/friends">Friends${list ? ` (${list.friends.length})` : ''}</a></div><div class="row"><button type="button" class="lk" data-open>${m.open ? 'Show it to friends only' : 'Let anyone with the link see it'}</button><button type="button" class="lk" data-gone>Delete my profile</button></div><p data-say role="status" hidden></p>`;
    };
    draw(); if (signedIn() || read()) try { const was = JSON.stringify([read()?.code, read()?.open, list?.friends.length]); await load(); if (at.isConnected && !at.contains(document.activeElement) && JSON.stringify([read()?.code, read()?.open, list?.friends.length]) !== was) draw(); refresh(); } catch { /* the card still works from memory */ }
    at.onclick = async e => {
      const o = e.target.closest('[data-open]'), g = e.target.closest('[data-gone]'); if (!o && !g) return; const b = o || g; if (g && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Really delete it and your friends list?'; return; }
      b.disabled = true; try { if (o) { const r = await send(!read().open); if (!r?.ok) { b.disabled = false; say(WHY[r?.why] || LOST, at); return; } } else { await rpc('leave_profile', { p_player: me() }); write(null); list = null; } draw(); } catch { b.disabled = false; say(LOST, at); }
    };
  };

  // ---- the friends page ----
  const row = (x, more, line = '') => `<li>${picture(x.face)}<div><a class="pf-name" href="#play/profile/${esc(x.code)}">${esc(x.name)}</a>${line ? `<p>${line}</p>` : ''}<div class="row">${more}</div></div></li>`, part = (h, l) => l.length ? `<h2 class="sec">${h}</h2><ul class="pf-list">${l.join('')}</ul>` : '';
  const paint = () => {
    if (!on('friends')) return; const l = list; if (!l) return; const typed = el().querySelector('#pf-add')?.value || '';
    el().innerHTML = `<h2>Friends</h2><p>Send your code or link to a friend, or type theirs.</p><div class="pf-two"><div><p>Your friend code</p><b class="pf-code big">${esc(l.me.code)}</b><div class="row">${share(l.me.code)}</div></div><form class="type"><label for="pf-add">A friend's code</label><div class="field"><input id="pf-add" type="text" maxlength="60" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Friend code" value="${esc(typed)}"><button class="btn go">Add</button></div></form></div><p data-say role="status" hidden></p>
    ${part('You are invited', l.invites.map(i => row({ ...i, face: l.friends.find(f => f.code === i.code)?.face }, `<a class="btn go" href="${gameLink(i)}"${i.game === 'clam' ? ` data-table="${esc(i.room)}"` : ''}>Join</a>${btn('skip', i.code, 'Not now')}`, i.game === 'clam' ? 'Has a table at the Clam.' : 'Is out driving.')))}
    ${part('Want to be your friend', l.asked.map(a => row(a, btn('yes', a.code, 'Yes', 'btn go') + btn('no', a.code, 'No'))))}
    ${l.friends.length ? part('Your friends', l.friends.map(f => row(f, play(f.code), `${f.here ? '<b class="pf-here">Here now.</b> ' : ''}${rankOf(f.shown.points || 0)}, ${plural(f.shown.points || 0, 'point')}`))) : '<h2 class="sec">Your friends</h2><p>Nobody yet. Once somebody says yes, you can compare points and pull them into a game from here.</p>'}
    ${part('Waiting for an answer', l.sent.map(a => row(a, btn('drop', a.code, 'Take it back'))))}${part('Blocked', l.blocked.map(a => `<li class="pf-plain"><b>${esc(a.name)}</b>${btn('unblock', a.code, 'Unblock')}</li>`))}<div class="row"><a class="btn" href="#play/account">Your page</a>${back}</div>`;
    const f = el().querySelector('form'); f.onsubmit = async e => {
      e.preventDefault(); const i = f.querySelector('input'), c = (i.value.trim().toLowerCase().match(/([a-z0-9]{8})\/?$/) || [])[1]; if (!c) { say('A friend code has eight letters and numbers.'); i.focus(); return; } const b = f.querySelector('button'); if (b.disabled) return; b.disabled = true; say('One second.');
      let r; try { r = await DO.ask(c); if (r?.ok) await load(); } catch { r = null; } b.disabled = false; if (!r?.ok) { say(r ? WHY[r.why] || LOST : LOST); return; } i.value = ''; i.blur(); paint(); say(r.tie === 'friends' ? 'You are friends.' : 'Asked. They will show up here when they say yes.');
    };
    el().onclick = press(async () => { await load().catch(() => {}); paint(); });
  };
  const friends = async () => {
    el().onclick = null; if (list && read()) paint(); else el().innerHTML = '<p role="status">One moment.</p>'; if (!scores.on) { nobody('Friends are not open yet', 'Check back soon.'); return; }
    let l; try { l = read() || signedIn() ? await load() : null; } catch { if (on('friends') && !list) { el().innerHTML = '<h2>Your friends did not load</h2><p>Check your connection and try again.</p><div class="row"><button type="button" class="btn go" data-again>Try again</button></div>'; el().onclick = e => { if (e.target.closest('[data-again]')) friends(); }; } return; }
    if (!on('friends')) return; if (!l) { el().innerHTML = '<div class="card"></div>'; maker(el().firstElementChild, friends); return; } start(); paint(); tag(); refresh();
  };
  if (read()) start();
  return { card, profile, friends, look };
};
