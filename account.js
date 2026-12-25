// "Save my progress": an optional sign-in with Google or Discord, so points, photos, and trophies follow somebody from one device to another.
// Nothing here runs, and no button shows, until one of the two is switched on in Supabase (see leaderboard/README.md).
// The database keeps one saved game per person, which only that person can open. Names on leaderboards are still the nickname they type.
const makeAccount = ({ db, box, temp, net, crypt, now = () => Date.now(), wait = setTimeout, lock = (n, f) => f() }) => {
  const GAME = 'fg-study-v1', FAKE = 'fg-real-or-fake', EGGS = 'fg-secrets', PLAYER = 'fg-player', SESSION = 'fg-session', SYNC = 'fg-sync', PKCE = 'fg-pkce';
  const PARTS = ['box', 'best', 'seen', 'caught', 'asked', 'askedN', 'board', 'nick', 'play'];      // the rest of the store is settings for this device
  const read = (k, s = box) => { try { return JSON.parse(s.getItem(k)); } catch { return null; } }, write = (k, v, s = box) => { try { s.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
  const flat = v => v && typeof v === 'object' ? Array.isArray(v) ? '[' + v.map(flat).join() + ']' : '{' + Object.keys(v).filter(k => v[k] !== undefined).sort().map(k => JSON.stringify(k) + ':' + flat(v[k])).join() + '}' : JSON.stringify(v) ?? 'null', eq = (a, b) => flat(a) === flat(b);
  const plain = v => v && typeof v === 'object' && !Array.isArray(v), copy = v => v === undefined ? undefined : JSON.parse(JSON.stringify(v));
  // Three-way merge: base is what both sides last agreed on, so points earned on two devices add up and nothing taken off a list comes back.
  const merge = (base, mine, theirs, key = '') => {
    if (eq(mine, theirs) || eq(theirs, base)) return mine; if (eq(mine, base)) return theirs;
    if (mine == null) return theirs; if (theirs == null) return mine;
    if (key === 'daily') return (theirs.day || '') > (mine.day || '') ? theirs : mine;             // one day's quiz, never half of each
    if (plain(mine) && plain(theirs)) { const out = {}; for (const k of new Set([...Object.keys(theirs), ...Object.keys(mine)])) { const v = merge(plain(base) ? base[k] : undefined, mine[k], theirs[k], k); if (v !== undefined) out[k] = v; } return out; }
    if (Array.isArray(mine) && Array.isArray(theirs)) { const had = new Set(); return [...theirs, ...mine].filter(x => { const k = flat(x); return !had.has(k) && had.add(k); }); }
    if (typeof mine === 'number' && typeof theirs === 'number') return key === 'all' || key === 'now' ? Math.max(0, theirs + mine - (base || 0)) : key === 'match' ? Math.min(mine, theirs) : Math.max(mine, theirs);
    if (/^\d{4}-\d\d-\d\d$/.test(mine) && /^\d{4}-\d\d-\d\d$/.test(theirs)) return mine > theirs ? mine : theirs;
    return mine;
  };
  const local = () => { const g = read(GAME) || {}, s = {}; for (const k of PARTS) if (g[k] !== undefined) s[k] = g[k]; const d = { s }; const f = read(FAKE), e = read(EGGS); if (f) d.fake = f; if (e) d.eggs = e; return d; };
  const put = d => { const g = read(GAME) || {}; for (const k of PARTS) if (d.s?.[k] !== undefined) g[k] = d.s[k]; else delete g[k]; write(GAME, g); if (d.fake) write(FAKE, d.fake); else box.removeItem(FAKE); if (d.eggs) write(EGGS, d.eggs); else box.removeItem(EGGS); api.adopt?.(d); };

  const ask = async (path, body, token, method = 'POST') => { const r = await net(db.url + path, { method, headers: { 'Content-Type': 'application/json', apikey: db.key, ...(token ? { Authorization: 'Bearer ' + token } : {}) }, body: body && JSON.stringify(body) }); let j = null; try { j = await r.json(); } catch { /* an empty answer */ } return { ok: r.ok, status: r.status, j }; };
  const keep = j => write(SESSION, { a: j.access_token, r: j.refresh_token, uid: j.user.id, until: now() + (j.expires_in || 3600) * 1000 });
  const token = () => lock('fg-session', async () => {
    const s = read(SESSION); if (!s) return null; if (s.until - 60000 > now()) return s;
    let r; try { r = await ask('/auth/v1/token?grant_type=refresh_token', { refresh_token: s.r }); } catch { return null; }
    if (r.ok) { keep(r.j); return read(SESSION); } if (r.status >= 400 && r.status < 500 && r.status !== 429) { box.removeItem(SESSION); api.changed?.(); } return null;
  });
  const rpc = async (fn, args) => { const s = await token(); if (!s) throw new Error('signed out'); const r = await ask('/rest/v1/rpc/' + fn, args, s.a); if (!r.ok) throw new Error(fn + ' ' + r.status); return { j: r.j, uid: s.uid }; };

  let busy = null, again = false, timer = 0, opened = false;
  const run = async () => {
    const s = read(SESSION); if (!s) return false; let sync = read(SYNC), other = !!sync && sync.uid !== s.uid, got = null;
    if (!opened || !sync || other) {
      const { j, uid } = await rpc('open_account', { p_player: other ? null : box.getItem(PLAYER) || null, p_rev: sync && !other ? sync.rev : null }); if (uid !== s.uid) return false;
      box.setItem(PLAYER, j.player); got = j; opened = true;
    }
    for (let i = 0; i < 4; i++) {
      const mine = local(), theirs = got && got.data !== null ? got.data : null; let next = mine;
      if (theirs) next = other ? theirs : eq(theirs, {}) ? mine : merge(sync?.base, mine, theirs);
      if (!eq(next, mine)) put(copy(next));
      if (got) { sync = { uid: s.uid, rev: got.rev, base: theirs || sync?.base || {} }; other = false; write(SYNC, sync); }
      if (eq(next, sync.base)) return true;
      const sent = copy(next), { j } = await rpc('write_save', { p_rev: sync.rev, p_data: sent }); if (j.ok) { sync = { uid: s.uid, rev: j.rev, base: sent }; write(SYNC, sync); return true; } if (j.why) throw new Error(j.why);
      got = j;                                                                                        // another device saved first: merge with that and try once more
    }
    return false;
  };
  const sync = () => { clearTimeout(timer); timer = 0; if (busy) { again = true; return busy; } if (!read(SESSION)) return Promise.resolve(false); api.state = 'saving'; api.changed?.(); return busy = run().then(ok => { api.state = ok ? 'saved' : 'late'; return ok; }, () => { api.state = 'late'; return false; }).then(ok => { busy = null; api.changed?.(); if (again) { again = false; touch(); } return ok; }); };
  const touch = () => { if (!timer && read(SESSION)) timer = wait(() => { timer = 0; sync(); }, 5000); };
  const wipe = () => { for (const k of [GAME, FAKE, EGGS, PLAYER, SESSION, SYNC, 'fg-name']) box.removeItem(k); };

  const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const api = {
    state: '', get signedIn() { return !!read(SESSION); }, sync, refresh() { opened = false; return sync(); }, touch, merge, local,
    async ready() { const had = read('fg-ways', temp); if (!db.url || !db.key) return []; if (had?.length) return had; try { const r = await ask('/auth/v1/settings', null, null, 'GET'); const l = r.ok ? ['google', 'discord'].filter(w => r.j?.external?.[w]) : []; if (l.length) write('fg-ways', l, temp); return l; } catch { return []; } },
    async signIn(way, home, hash) { const v = b64(crypt.getRandomValues(new Uint8Array(48))), c = b64(await crypt.subtle.digest('SHA-256', new TextEncoder().encode(v))); write(PKCE, { v, hash }, temp); return `${db.url}/auth/v1/authorize?${new URLSearchParams({ provider: way, redirect_to: home, code_challenge: c, code_challenge_method: 's256', ...(way === 'google' ? { prompt: 'select_account' } : {}) })}`; },
    // back from Google or Discord. Returns the page to go back to; the caller has already taken the code out of the address.
    async finish(code) { const p = read(PKCE, temp); temp.removeItem(PKCE); if (!p) return false; try { const r = await ask('/auth/v1/token?grant_type=pkce', { auth_code: code, code_verifier: p.v }); if (!r.ok || !r.j?.access_token) return false; keep(r.j); opened = false; await sync(); return true; } catch { return false; } },
    pending: () => read(PKCE, temp)?.hash,
    async signOut(force) { if (!force && !await sync()) return false; const s = read(SESSION); if (s) try { await ask('/auth/v1/logout?scope=local', {}, s.a); } catch { /* signed out here either way */ } wipe(); return true; },
    async erase() { try { const { j } = await rpc('erase_account', {}); if (j !== true) return false; } catch { return false; } wipe(); return true; }
  };
  return api;
};
if (typeof window !== 'undefined' && window.localStorage) (() => {
  const acct = window.fgAccount = makeAccount({ db: SCORE_DB, box: localStorage, temp: sessionStorage, net: (...a) => fetch(...a), crypt: crypto, lock: navigator.locks ? (n, f) => navigator.locks.request(n, f) : undefined });
  const q = new URLSearchParams(location.search), code = q.get('code'), failed = q.get('error'); let note = '';
  if (code || failed) { history.replaceState(null, '', location.pathname + '#' + (acct.pending() || 'play/account')); if (failed) note = 'You were not signed in. Nothing changed, and you can try again.'; }   // the code must not reach analytics or the back button
  const mark = on => { document.documentElement.dataset.account = acct.signedIn ? 'in' : on ? 'out' : ''; document.querySelectorAll('[data-account-link]').forEach(a => { a.textContent = acct.signedIn ? a.dataset.in || 'Your account' : a.dataset.out || 'Save my progress'; }); const el = document.querySelector('[data-acct]'); if (el && el.offsetParent && !el.querySelector('[data-sure]')) panel(el); };
  let on = [], shown = ''; const WAYS = { google: 'Google', discord: 'Discord' }, either = () => on.map(w => WAYS[w]).join(' or '); const panel = (el, force) => {
    const saved = { saving: 'Saving.', saved: 'Everything is saved.', late: 'The last save did not go through. It will try again as you play.' }[acct.state] || '', html = acct.signedIn ? `<h2>Your account</h2><p>You are signed in. Your points, class rank, yearbook, trophies, and characters are the same on every device where you sign in.</p><p role="status">${saved}</p><div class="row"><button class="btn go" data-do="sync">Save now</button><button class="btn" data-do="out">Sign out</button></div><p><small>Signing out also clears your progress from this browser. It stays in your account. The driving game keeps its own progress on each device.</small></p><div class="row"><button class="lk" data-do="erase">Delete my account</button><a class="lk" href="privacy/">Privacy</a></div>`
      : on.length ? `<h2>Save my progress</h2><p>Sign in with ${either()} and your points, class rank, yearbook, trophies, and characters follow you to your phone, your computer, or anywhere else. You do not need an account to play.</p>${note ? `<p role="status"><b>${note}</b></p>` : ''}<div class="row">${on.map(w => `<button class="btn go" data-do="in" data-way="${w}">Sign in with ${WAYS[w]}</button>`).join('')}</div><p><small>We keep your email address and basic profile so we know it is you.${on.length > 1 ? ' Use the same one each time.' : ''} Other people see only the nickname you type. <a href="privacy/">What we keep, and how to delete it</a></small></p>`
      : '<h2>Save my progress</h2><p>Accounts are not open yet. Your progress is saved in this browser.</p>';
    if (html === shown && el.innerHTML && !force) return; shown = html; el.innerHTML = html;
    el.onclick = async e => {
      const b = e.target.closest('[data-do]'); if (!b) return; const say = t => { const p = el.querySelector('[role=status]') || el.appendChild(document.createElement('p')); p.setAttribute('role', 'status'); p.textContent = t; };
      if (b.dataset.do === 'in') { b.disabled = true; location.href = await acct.signIn(b.dataset.way, location.origin + location.pathname, 'play/account'); }
      else if (b.dataset.do === 'sync') acct.sync();
      else if (b.dataset.do === 'out') { b.disabled = true; if (await acct.signOut(!!b.dataset.sure)) location.reload(); else { b.disabled = false; b.dataset.sure = 1; b.textContent = 'Sign out anyway'; say('Your latest progress could not be saved. If you sign out now, it is lost.'); } }
      else if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Really delete it all? This cannot be undone'; }
      else { b.disabled = true; say('Deleting.'); if (await acct.erase()) { alert('Your account, saved progress, and leaderboard scores are deleted.'); location.reload(); } else { b.disabled = false; say('That did not go through. Nothing was deleted. Try again in a moment.'); } }
    };
  };
  acct.panel = el => { el.dataset.acct = ''; panel(el, true); }; acct.changed = () => mark(on.length);
  acct.start = async adopt => {
    acct.adopt = adopt; if (code) { if (!await acct.finish(code)) note = 'That sign-in did not go through. Try again.'; } else if (acct.signedIn) acct.sync();
    on = await acct.ready(); mark(on.length); let left = 0; document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { left = Date.now(); acct.sync(); } else if (Date.now() - left > 60000) acct.refresh(); });
  };
})();
