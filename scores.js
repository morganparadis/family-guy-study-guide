// The shared leaderboard. It stays off until both values below are filled in; the steps are in leaderboard/README.md.
// The key is the publishable one, which is made to be public. The database only lets it call four functions.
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
    } finally { clearTimeout(t); }
  };
  // a list that fails gets one more quiet try, unless the first one already took long
  const look = async (fn, args) => { const t = Date.now(); try { return await call(fn, args); } catch (e) { if (Date.now() - t > 5000) throw e; await new Promise(r => setTimeout(r, 1200)); return call(fn, args); } };
  const BOARDS = { 'trivia-2': 'Regular', 'trivia-3': 'Superfan', 'trivia-4': 'Obsessed', 'trivia-5': 'Freakin\' impossible', drive: 'Daily drive', fake: 'Real or Fake', sprint: 'Sixty Seconds' };
  const WHY = { name: 'Pick another name. Use up to 20 letters, numbers, and spaces, and keep it clean.', busy: 'That is a lot of scores at once. Try again in an hour.', score: 'That score could not be saved.' };
  const clean = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').trim().slice(0, 20);
  const line = (b, x) => b === 'fake' ? `${x.score} in a row` : b === 'sprint' ? `${x.score} right` : `${x.score} of ${x.total}${x.secs == null ? '' : ' in ' + clock(+x.secs)}`;
  const seasons = s => s ? 'Seasons ' + s.replace('-', ' to ') : '';
  const day = d => new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  // fills el with one board
  const list = async (el, board, week = true) => {
    const want = el.dataset.want = board + week; el.innerHTML = '<p role="status">Loading scores.</p>'; let rows;
    try { rows = await look('top_scores', { p_board: board, p_week: week, p_player: read(ID) || null }); } catch { rows = null; }
    if (el.dataset.want !== want) return;       // another board was picked while this one loaded
    if (!Array.isArray(rows)) { el.innerHTML = '<p role="status">The scores did not load.</p><div class="row"><button type="button" class="btn">Try again</button></div>'; el.querySelector('button').onclick = e => { e.stopPropagation(); list(el, board, week); }; return; }
    el.innerHTML = rows.length ? `<ol>${rows.map(x => `<li value="${x.place}" style="--n:'${+x.place}'"${x.mine ? ' class="now"' : ''}><b>${esc(x.name)}${x.mine ? ' (you)' : ''}</b><span>${line(board, x)}</span><small>${[seasons(x.seasons), day(x.day)].filter(Boolean).join(', ')}</small></li>`).join('')}</ol>` : `<p><b>Nobody yet${week ? ' this week' : ''}.</b> The top spot is open.</p>`;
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
      write(NAME, nick); onName?.(nick); el.innerHTML = '<p role="status"><b>You are on the board.</b></p>'; onDone?.();
    });
  };
  // the page with every board
  let at = 'trivia-2', week = true, more = false, asked = false;
  const top = (board, wk) => call('top_scores', { p_board: board, p_week: wk, p_player: read(ID) || null });
  // who owns each character: [{ who, name, score, secs, mine }]. Until setup.sql has been run again this fails, and the site keeps to scores on this device.
  const owners = async () => { const l = await look('character_owners', { p_player: read(ID) || null }); more = Array.isArray(l); return l; };
  const page = el => {
    if (!more && !asked) { asked = true; owners().then(() => { if (el.offsetParent) page(el); }, () => { asked = false; }); }
    const tab = (k, v, on, t) => `<button data-${k}="${v}" aria-pressed="${on}">${t}</button>`;
    el.innerHTML = `<h2>Leaderboard</h2><section class="card board"><div class="tabs">${Object.entries(BOARDS).filter(([b]) => more || b !== 'sprint').map(([b, t]) => tab('b', b, b === at, t)).join('')}</div><div class="tabs">${tab('w', 1, week, 'This week')}${tab('w', '', !week, 'All time')}</div><p>${at === 'fake' ? 'The longest streak of right calls in Real or Fake Cutaway.' : at === 'sprint' ? 'Right answers minus wrong ones, in about a minute.' : at === 'drive' ? 'Ten questions answered by car. Right answers count first, then time.' : 'Best trivia rounds at this level. Longer rounds win ties.'}${week ? ' A new week starts Monday.' : ''}</p><div data-list></div></section>
    <div class="row"><a class="btn go" href="${at === 'fake' ? '#fake' : at === 'drive' ? 'game/' : at === 'sprint' ? '#play/sprint' : '#trivia'}">Play this one</a>${read(ID) ? '<button class="lk" data-drop>Remove my scores</button>' : ''}</div><p role="status" data-said></p><p><small>Kept in our score database: the nickname you type, your score, the date, and a random number for this browser. A scrambled internet address is held for about a day to stop spam.</small></p>`;
    list(el.querySelector('[data-list]'), at, week);
    el.onclick = async e => {
      const b = e.target.closest('button'); if (!b) return; const { b: board, w } = b.dataset;
      if (board) { at = board; page(el); el.querySelector(`[data-b="${board}"]`).focus({ preventScroll: true }); el.querySelector(`[data-b="${board}"]`).scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
      else if (w != null) { week = !!w; page(el); el.querySelector(`[data-w="${w}"]`).focus({ preventScroll: true }); }
      else if ('drop' in b.dataset) {
        if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Really remove them all?'; return; }
        const said = el.querySelector('[data-said]'); try { const n = await call('remove_my_scores', { p_player: player() }); page(el); el.querySelector('[data-said]').textContent = n ? 'Your scores are gone from every board.' : 'You had no scores on the boards.'; } catch { said.textContent = 'We could not tell if that worked. Try again in a moment.'; }
      }
    };
  };
  return { on, list, sign, page, owners, top, rpc: call, player, clean, nick: () => read(NAME), named: n => write(NAME, n) };
})();
if (typeof window !== 'undefined' && fgScores.on) window.fgScoresOn = fgScores; // the driving game's modules look for it here
