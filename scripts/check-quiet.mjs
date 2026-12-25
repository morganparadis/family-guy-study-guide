// Checks that a failure never costs progress or tells a visitor something untrue: storage that is full or damaged, answers that get lost,
// two tabs at once, and score lists that do not load. Nothing here touches the network. Run: node scripts/check-quiet.mjs
import fs from 'node:fs';
import vm from 'node:vm';
const read = f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');
let bad = 0, n = 0; const ok = (what, v) => { n++; if (!v) { bad++; console.log('FAIL', what); } };
const makeBox = (had = {}) => { const m = new Map(Object.entries(had)); return { full: null, getItem: k => m.get(k) ?? null, removeItem: k => m.delete(k), setItem(k, v) { if (this.full?.(k)) throw new Error('QuotaExceededError'); m.set(k, String(v)); }, get: k => JSON.parse(m.get(k) ?? 'null') }; };
const settle = async () => { for (let i = 0; i < 60; i++) await Promise.resolve(); };

// ---- accounts: a pretend database with one saved game
const makeAccount = vm.runInNewContext(read('account.js') + '\n;makeAccount', { console, URLSearchParams, TextEncoder, clearTimeout() {} });
const world = (all, base = all) => {
  const db = { rev: 1, data: { s: { play: { all: base, now: base } } }, drop: 0, refresh: null, down: false }, say = (j, status = 200) => ({ ok: status < 300, status, json: async () => { if (j === undefined) throw new Error('not JSON'); return j; } });
  const net = async (url, o) => {
    if (db.down) throw new Error('offline'); const a = o.body ? JSON.parse(o.body) : {};
    if (url.includes('refresh_token')) return db.refresh; if (url.includes('settings')) return say({ external: { google: true } });
    if (url.endsWith('open_account')) return say({ player: 'p', rev: db.rev, data: db.data });
    if (url.endsWith('write_save')) { if (a.p_rev !== db.rev) return say({ ok: false, rev: db.rev, data: db.data }); db.rev++; db.data = a.p_data; if (db.drop) { db.drop--; throw new Error('the answer got lost'); } return say({ ok: true, rev: db.rev }); }
    throw new Error(url);
  };
  const box = makeBox({ 'fg-session': JSON.stringify({ a: 'a', r: 'r', uid: 'u', until: Date.now() + 1e7 }), 'fg-study-v1': JSON.stringify({ play: { all, now: all } }), 'fg-sync': JSON.stringify({ uid: 'u', rev: 1, base: { s: { play: { all: base, now: base } } } }) });
  const acct = makeAccount({ db: { url: 'https://x.invalid', key: 'k' }, box, temp: makeBox(), net, crypt: {}, wait: f => { f(); return 0; } });
  return { db, box, acct, points: () => box.get('fg-study-v1').play.all, earn(k) { const g = box.get('fg-study-v1'); g.play.all += k; g.play.now += k; box.setItem('fg-study-v1', JSON.stringify(g)); } };
};
{ const w = world(110, 100); ok('a plain save goes through', await w.acct.sync() && w.db.data.s.play.all === 110); }
{ const w = world(110, 100); w.db.drop = 1; await w.acct.sync(); w.earn(5); await w.acct.sync(); ok(`a lost answer does not count points twice (${w.points()}, not 115)`, w.points() === 115 && w.db.data.s.play.all === 115); }
{ const w = world(100); w.db.data = { s: { play: { all: 500, now: 500 } } }; w.db.rev = 2; w.box.full = k => k === 'fg-study-v1'; const saved = await w.acct.sync(); ok('a full browser says the save did not go through', !saved && w.acct.state === 'late'); await w.acct.sync(); ok(`a full browser does not wipe the account (${w.db.data.s.play.all}, not 500)`, w.db.data.s.play.all === 500); }
{ const w = world(110, 100); w.box.full = k => k === 'fg-sync'; w.db.data = { s: { play: { all: 300, now: 300 } } }; w.db.rev = 2; await w.acct.sync(); w.earn(5); await w.acct.sync(); ok(`points add up once when only the notes on the last save do not fit (${w.points()}, not 315)`, w.points() === 315); }
for (const [what, j, out] of [['a network\'s own error page does not sign anybody out', undefined, false], ['a sign-in that has ended does', { error_code: 'refresh_token_not_found' }, true]]) {
  const w = world(100); w.box.setItem('fg-session', JSON.stringify({ a: 'a', r: 'r', uid: 'u', until: 0 })); w.db.refresh = { ok: false, status: 403, json: async () => { if (!j) throw new Error('not JSON'); return j; } }; await w.acct.sync(); ok(what, w.acct.signedIn !== out); }
{ const w = world(100); w.db.down = true; await w.acct.ready(); ok('sign-in buttons that do not load are not called closed', w.acct.ways === 'lost'); w.db.down = false; ok('and they come back', (await w.acct.ready()).length === 1 && w.acct.ways === ''); }

// ---- damaged saved games
const mend = vm.runInNewContext(read('playground.js') + '\n;mend', {}), fresh = () => ({ all: 0, now: null, book: {}, list: [] });
{ const m = mend(fresh(), { all: 'x', now: 7, book: null, list: {}, extra: 1 }); ok('damaged parts start over and the rest is kept', m.all === 0 && m.now === 7 && Object.keys(m.book).length === 0 && Array.isArray(m.list) && m.extra === 1); }
for (const v of [null, 'text', 5, []]) ok('a saved game that is ' + JSON.stringify(v), mend(fresh(), v).all === 0);

// ---- the driving game's saved game
const source = read('game/play.js').replace(/export const/g, 'const') + '\n;makePlay';
const drive = async (had, full) => {
  const box = makeBox(had == null ? {} : { 'fg-drive-v1': typeof had === 'string' ? had : JSON.stringify(had) }), heard = {}, timers = [], said = [], shown = []; if (full) box.full = () => true;
  const makePlay = vm.runInNewContext(source, { localStorage: box, structuredClone, console, setTimeout: f => timers.push(f), clearTimeout() {}, location: { reload() {} }, addEventListener: (k, f) => { heard[k] = f; }, document: { createElement: () => ({ style: {} }), body: { append: x => shown.push(x) } } });
  const play = makePlay({ look: { hud: { coins() {}, message: t => said.push(t) } } }); return { box, heard, play, said, shown, flush: () => timers.splice(0).forEach(f => f()) };
};
{ const g = await drive({ v: 1, coins: 40, cars: null, missions: 'x', best: [], stats: null, found: ['a'] }); ok('a damaged driving save still opens, with its coins', g.play.save.coins === 40 && g.play.save.cars.includes('wagon') && g.play.save.found.length === 1); g.play.earn(5); g.flush(); ok('and saves', g.box.get('fg-drive-v1').coins === 45); }
ok('half a driving save starts fresh', (await drive('{"v":1,"coi')).play.save.coins === 0);
{ const g = await drive({ v: 1, coins: 10 }, true); g.play.earn(5); g.flush(); g.play.earn(5); g.flush(); ok('the driver is told once that nothing is being saved', g.said.length === 1 && g.play.save.coins === 20); }
{ const g = await drive({ v: 1, coins: 10 }), newer = JSON.stringify({ v: 1, coins: 900 }); g.box.setItem('fg-drive-v1', newer); g.heard.storage?.({ key: 'fg-drive-v1', newValue: newer }); g.play.earn(5); g.flush(); g.heard.pagehide(); ok('an older tab does not write over a newer one', g.box.get('fg-drive-v1').coins === 900 && g.shown.length === 1); }

// ---- score lists
const scores = async answer => {
  const el = { dataset: {}, innerHTML: '', querySelector: () => ({}) }, S = vm.runInNewContext(read('scores.js') + '\n;fgScores', { fetch: answer, AbortController, localStorage: makeBox(), crypto: globalThis.crypto, setTimeout: (f, ms) => { if (ms < 5000) f(); return 0; }, clearTimeout() {} });
  await S.list(el, 'trivia-2'); await settle(); return el.innerHTML;
};
const good = l => ({ ok: true, json: async () => l }), row = { place: 1, name: 'Zoe', score: 9, total: 10, day: '2026-12-01' };
ok('an empty list says nobody yet', /Nobody yet/.test(await scores(async () => good([]))));
for (const [what, f] of [['no connection', async () => { throw new Error('offline'); }], ['a server error', async () => ({ ok: false, status: 500 })], ['an odd answer', async () => good({ message: 'x' })]]) { const h = await scores(f); ok(`${what} does not say nobody yet`, /did not load/.test(h) && !/Nobody yet/.test(h)); }
{ let k = 0; ok('one failure is tried again quietly', /Zoe/.test(await scores(async () => { if (!k++) throw new Error('offline'); return good([row]); }))); }

console.log(bad ? `${bad} of ${n} failed` : `quiet failures: ${n} checks passed`); process.exit(bad ? 1 : 0);
