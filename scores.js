// The shared leaderboard. It stays off until both values below are filled in; the steps are in leaderboard/README.md.
// The key is the publishable one, which is made to be public. The database only lets it call a few functions.
const SCORE_DB = { url: 'https://vyqwzoqwlqpibvowhvxu.supabase.co', key: 'sb_publishable_LWXSyp1cWtEpNjigCq7Dgg_zKnh7Uio', google: '958435767231-mf4mb8a9taf13i5v9h3sa4hj9p7s8e6r.apps.googleusercontent.com' };
const fgScores = (() => {
  const on = !!(SCORE_DB.url && SCORE_DB.key), ID = 'fg-player', NAME = 'fg-name', kept = {};
  const read = k => { try { return localStorage.getItem(k) || kept[k] || ''; } catch { return kept[k] || ''; } };
  const write = (k, v) => { kept[k] = v; try { localStorage.setItem(k, v); } catch { /* private window: remembered until the page closes */ } };
  const player = () => read(ID) || (write(ID, crypto.randomUUID()), read(ID));   // made up here, tied to nobody
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const clock = s => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')}`;
  const call = async (fn, args) => {
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), fn.startsWith('clam') ? 9000 : 20000); // a table is asked about every couple of seconds; scores can wait for a slow connection
    try {
      const r = await fetch(`${SCORE_DB.url}/rest/v1/rpc/${fn}`, { method: 'POST', signal: stop.signal, body: JSON.stringify(args),
        headers: { 'Content-Type': 'application/json', apikey: SCORE_DB.key, ...(SCORE_DB.key.startsWith('eyJ') ? { Authorization: 'Bearer ' + SCORE_DB.key } : {}) } });
      if (!r.ok) throw new Error('scores ' + r.status); return await r.json();
    } finally { clearTimeout(t); if (/^(post|save|leave|remove)_/.test(fn)) stale(); }
  };
  // a list that fails gets one more quiet try, unless the first one already took long
  // the busy lists are kept for a minute or two, so clicking around the site does not ask the database again each time. A score of your own clears them
  const KEEP = 'fg-lists', lists = () => { try { return JSON.parse(sessionStorage.getItem(KEEP)) || {}; } catch { return {}; } }, stale = () => { try { sessionStorage.removeItem(KEEP); } catch { /* nothing kept */ } };
  const recent = async (secs, get, fn, args) => { const k = fn + JSON.stringify(args), was = lists()[k], age = was && Date.now() - was.at; if (was && age >= 0 && age < secs * 1000) return was.l; const l = await get(fn, args); if (Array.isArray(l)) try { sessionStorage.setItem(KEEP, JSON.stringify({ ...lists(), [k]: { at: Date.now(), l } })); } catch { /* no room to keep it */ } return l; };
  const look = async (fn, args) => { const t = Date.now(); try { return await call(fn, args); } catch (e) { if (Date.now() - t > 5000) throw e; await new Promise(r => setTimeout(r, 1200)); return call(fn, args); } };
  // ---- the points board (leaderboard/points.sql). Until that file has been run, "on" turns false and the site shows the trivia boards instead. ----
  // Everyone with points is on it, under a made-up student name until they pick one, unless they took themselves off.
  // The page with the points sets "mine": { joined, join(), quit(), now(), placed() }, where now() is { total, week, points }. "joined" is false only for people who left.
  // the same browser always gets the same one. Only 2, 6, 8 and 9: the name check reads the other digits as letters
  const alias = id => 'Student ' + [...id.replace(/-/g, '').slice(0, 5)].map(c => '2689'[parseInt(c, 16) % 4]).join('');
  const MARK = 'fg-points', points = {
    on: null, mine: null, timer: 0, last: 0,
    async top(week) { try { const l = await recent(60, call, 'top_points', { p_week: week, p_player: read(ID) || null }); points.on = true; return l; } catch (e) { if (e.message === 'scores 404') points.on = false; throw e; } },
    // brings the board up to date, a few seconds after the points were won and at most twice a minute
    touch(ms = 4000) { if (!on || !points.mine?.joined || points.timer || (/^(localhost|127\.|\[::1)/.test(globalThis.location?.hostname) && !globalThis.fgTest)) return; /* a test copy never writes to the real board */ points.timer = setTimeout(() => { points.timer = 0; if (points.mine.joined) points.save().catch(() => {}); }, Math.max(ms, points.last + 30000 - Date.now())); },
    named: () => clean(read(NAME) || points.mine?.nick?.() || ''), get name() { return points.named() || alias(player()); },
    async save(strict) {
      const z = points.mine.now(); if (!z.total) return { ok: true }; const id = player(), name = points.name, saw = (() => { try { return JSON.parse(read(MARK)) || {}; } catch { return {}; } })(); if (saw.id === id && saw.name === name && saw.total === z.total && saw.week === z.week) return { ok: true };
      if (saw.id && saw.id !== id && !saw.own) await call('leave_points', { p_player: saw.id });       // signing in gave this browser another id: its old line goes
      points.last = Date.now(); const put = n => call('save_points', { p_player: id, p_name: n, p_total: z.total, p_week: z.week, p_points: z.points }); let r = await put(name); if (r?.why === 'name' && !strict) r = await put(alias(id)); // a nickname the board will not take
      if (r?.ok) { write(MARK, JSON.stringify({ id, name, total: r.more ? -1 : z.total, week: z.week, own: !!(globalThis.fgAccount ? globalThis.fgAccount.signedIn : read('fg-session')) /* the driving game has no account.js */ })); if (r.more) points.touch(60000); if (saw.id !== id || saw.name !== name) { points.mine.placed?.(); const p = document.getElementById('scores'); if (!strict && at === 'points' && p?.offsetParent && !p.contains(document.activeElement)) page(p); } } else if (r?.why === 'soon') points.touch(); return r;
    },
    async quit() { const n = await call('leave_points', { p_player: player() }).catch(e => { if (e.message === 'scores 404') return 0; throw e; }); write(MARK, ''); points.mine?.quit(); return n; }
  };
  const BOARDS = { 'trivia-2': 'Regular', 'trivia-3': 'Superfan', 'trivia-4': 'Obsessed', 'trivia-5': 'Freakin\' impossible', drive: 'Daily drive', fake: 'Real or Fake', sprint: 'Sixty Seconds' };
  const WHY = { name: 'Pick another name. Use up to 20 letters, numbers, and spaces, and keep it clean.', busy: 'That is a lot of scores at once. Try again in an hour.', score: 'That score could not be saved.' };
  const clean = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').trim().slice(0, 20);
  const line = (b, x) => b === 'fake' ? `${x.score} in a row` : b === 'sprint' ? `${x.score} right` : `${x.score} of ${x.total}${x.secs == null ? '' : ' in ' + clock(+x.secs)}`;
  const seasons = s => s ? 'Seasons ' + s.replace('-', ' to ') : '';
  const day = d => new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const pts = n => `${(+n).toLocaleString('en-US')} ${+n === 1 ? 'point' : 'points'}`;
  // fills el with one board
  const list = async (el, board, week = true) => {
    const want = el.dataset.want = board + week; el.innerHTML = '<p role="status">Loading scores.</p>'; let rows;
    try { rows = await (board === 'points' ? points.top(week).catch(e => { if (points.on === false) throw e; return points.top(week); }) : look('top_scores', { p_board: board, p_week: week, p_player: read(ID) || null })); } catch { rows = null; }
    if (el.dataset.want !== want) return;       // another board was picked while this one loaded
    if (board === 'points' && points.on === false) { at = 'trivia-2'; if (el.offsetParent) page(document.getElementById('scores')); return; }
    if (!Array.isArray(rows)) { el.innerHTML = '<p role="status">The scores did not load.</p><div class="row"><button type="button" class="btn">Try again</button></div>'; el.querySelector('button').onclick = e => { e.stopPropagation(); list(el, board, week); }; return; }
    el.innerHTML = rows.length ? `<ol>${rows.map(x => `<li value="${x.place}" style="--n:'${+x.place}'"${x.mine ? ' class="now"' : ''}><b>${esc(x.name)}${x.mine ? ' (you)' : ''}</b>${board === 'points' ? `<span>${pts(x.points)}</span>` : `<span>${line(board, x)}</span><small>${[seasons(x.seasons), day(x.day)].filter(Boolean).join(', ')}</small>`}</li>`).join('')}</ol>` : `<p><b>Nobody yet${week ? ' this week' : ''}.</b> The top spot is open.</p>`;
  };
  // The name box after a game. entry: { board, score, total, secs, seasons }. onName hears the name, onDone hears a saved score.
  const sign = (el, entry, { name = '', onName, onDone } = {}) => {
    el.innerHTML = `<form class="type sg"><label for="sg-name">Add your score to the leaderboard</label><div class="field"><input id="sg-name" type="text" maxlength="20" autocomplete="off" placeholder="Nickname" value="${esc(read(NAME) || name)}"><button class="btn go">Add</button></div><small>Everyone can see this name and score, so use a nickname.</small><p role="status" hidden></p></form>`;
    const form = el.firstChild, box = form.querySelector('input'), but = form.querySelector('button'), out = form.querySelector('[role=status]'), say = t => { out.hidden = false; out.textContent = t; };
    for (const t of ['keydown', 'keyup']) box.addEventListener(t, e => { if (e.key !== 'Escape') e.stopPropagation(); });   // letters typed here must not steer the car
    form.addEventListener('submit', async e => {
      e.preventDefault(); e.stopPropagation(); const nick = clean(box.value); if (!nick) { say('Type a nickname first.'); box.focus(); return; } if (but.disabled) return;
      but.disabled = true; say('Saving.'); let r;
      try { r = await call('post_score', { p_board: entry.board, p_player: player(), p_name: nick, p_score: entry.score, p_total: entry.total, p_secs: entry.secs ?? null, p_seasons: entry.seasons || '' }); } catch { r = null; }
      but.disabled = false;
      if (!r?.ok) { say(r ? WHY[r.why] || WHY.score : 'We could not tell if that was saved. Press Add again in a moment. It will not count twice.'); if (r?.why === 'name') box.focus(); return; }
      write(NAME, nick); onName?.(nick); el.innerHTML = '<p role="status"><b>You are on the board.</b></p>'; const ask = points.on && points.mine && !points.mine.joined; onDone?.();
      if (ask && el.isConnected) { el.insertAdjacentHTML('beforeend', '<p><button type="button" class="lk" data-join>Put my points on the points board too</button></p>'); el.querySelector('[data-join]').onclick = async e => { const b = e.currentTarget, p = b.parentNode; b.disabled = true; p.textContent = await join(nick) || 'Done. Your points are on the board and update as you play.'; }; }
    });
  };
  // puts somebody on the points board. Answers with what went wrong, or nothing.
  const join = async nick => {
    const was = read(NAME); write(NAME, nick); let r; try { r = await points.save(true); if (r?.why === 'soon') r = { ok: true }; else if (r?.ok && points.mine.now().total) { const me = (await points.top(false)).find(x => x.mine); if (me && me.name !== nick) r = { why: 'name' }; } } catch { r = null; }
    if (r?.why === 'name') write(NAME, was); if (!r?.ok) return r ? WHY[r.why] || WHY.score : 'We could not tell if that worked. Try again in a moment.'; points.mine.join(); return '';
  };
  const joinBox = el => {
    const m = points.mine; if (!m) { el.innerHTML = ''; return; } const z = m.now();
    el.innerHTML = `<form class="type sg"><label for="pt-name">${!m.joined ? 'Get back on the points board' : points.named() ? 'Your name on the board' : 'Pick your name for the board'}</label><div class="field"><input id="pt-name" type="text" maxlength="20" autocomplete="off" placeholder="Nickname" value="${esc(points.named())}"><button class="btn go">${m.joined ? 'Save name' : 'Join'}</button></div><small>You have ${pts(z.points)} this week and ${pts(z.total)} of all time. ${!m.joined ? 'You took yourself off the board.' : !z.total ? 'You go on the board with your first point.' : points.named() ? 'The board catches up a little after you play.' : `Until you pick a name, you are ${esc(points.name)}.`} Everyone can see the name and the points, so use a nickname.</small><p role="status" hidden></p></form>`;
    const box = el.querySelector('input'), but = el.querySelector('button'), out = el.querySelector('[role=status]'); box.addEventListener('keydown', e => { if (e.key !== 'Escape') e.stopPropagation(); });
    el.firstChild.onsubmit = async e => { e.preventDefault(); const n = clean(box.value); out.hidden = false; if (!n) { out.textContent = 'Type a nickname first.'; box.focus(); return; } if (but.disabled) return; but.disabled = true; out.textContent = 'Saving.'; const why = await join(n); but.disabled = false; if (why) { out.textContent = why; box.focus(); return; } const p = document.getElementById('scores'); page(p); p.querySelector('[data-said]').textContent = z.total ? `You are on the points board as ${n}.` : `Your name is ${n}. Win a point to get on the board.`; };
  };
  // the page with every board
  let at = 'points', week = true, more = false, asked = false;
  const top = (board, wk) => call('top_scores', { p_board: board, p_week: wk, p_player: read(ID) || null });
  // who owns each character: [{ who, name, score, secs, mine }]. Until setup.sql has been run again this fails, and the site keeps to scores on this device.
  const owners = async () => { const l = await recent(120, look, 'character_owners', { p_player: read(ID) || null }); more = Array.isArray(l); return l; };
  const page = el => {
    if (!more && !asked) { asked = true; owners().then(() => { if (el.offsetParent) page(el); }, () => { asked = false; }); }
    const tab = (k, v, on, t) => `<button data-${k}="${v}" aria-pressed="${on}">${t}</button>`;
    el.innerHTML = `<h2>Leaderboard</h2><section class="card board"><div class="tabs">${points.on === false ? '' : tab('b', 'points', at === 'points', 'Points')}${Object.entries(BOARDS).filter(([b]) => more || b !== 'sprint').map(([b, t]) => tab('b', b, b === at, t)).join('')}</div><div class="tabs">${tab('w', 1, week, 'This week')}${tab('w', '', !week, 'All time')}</div><p>${at === 'points' ? 'Points earned from the quizzes and games on this site. Every right answer in the driving game pays 2. Spending points never moves you down, and driving coins are separate.' : at === 'fake' ? 'The longest streak of right calls in Real or Fake Cutaway.' : at === 'sprint' ? 'Right answers in about a minute. Each wrong one costs three seconds.' : at === 'drive' ? 'Ten questions answered by car. Right answers count first, then time.' : 'Best trivia rounds at this level. Longer rounds win ties.'}${week ? ' A new week starts Monday.' : ''}</p><div data-list></div></section>${at === 'points' ? '<div data-joinbox></div>' : ''}
    <div class="row"><a class="btn go" href="${at === 'points' ? '#play' : at === 'fake' ? '#fake' : at === 'drive' ? 'game/' : at === 'sprint' ? '#play/sprint' : '#trivia'}">${at === 'points' ? 'Win some points' : 'Play this one'}</a>${read(ID) ? '<button class="lk" data-drop>Remove my scores</button>' : ''}</div><p role="status" data-said></p><p><small>Kept in our score database: the nickname you type, your score, your points, the date, and a random number for this browser. A scrambled internet address is held for about a day to stop spam.</small></p>`;
    list(el.querySelector('[data-list]'), at, week); const jb = el.querySelector('[data-joinbox]'); if (jb) joinBox(jb);
    el.onclick = async e => {
      const b = e.target.closest('button'); if (!b) return; const { b: board, w } = b.dataset;
      if (board) { at = board; page(el); el.querySelector(`[data-b="${board}"]`).focus({ preventScroll: true }); el.querySelector(`[data-b="${board}"]`).scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
      else if (w != null) { week = !!w; page(el); el.querySelector(`[data-w="${w}"]`).focus({ preventScroll: true }); }
      else if ('drop' in b.dataset) {
        if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Really remove them all?'; return; }
        const said = el.querySelector('[data-said]'); try { const n = await points.quit() + await call('remove_my_scores', { p_player: player() }); page(el); el.querySelector('[data-said]').textContent = n ? 'Your scores are gone from every board, and your points stay off it.' : 'You had no scores on the boards. Your points stay off them too.'; } catch { said.textContent = 'We could not tell if that worked. Try again in a moment.'; }
      }
    };
  };
  return { on, list, sign, page, owners, top, rpc: call, player, clean, points, nick: () => read(NAME), named: n => { write(NAME, n); points.touch(); } };
})();
if (typeof window !== 'undefined' && fgScores.on) window.fgScoresOn = fgScores; // the driving game's modules look for it here
