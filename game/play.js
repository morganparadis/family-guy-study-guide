// What the game systems share: events, the wallet, and the saved game.
// ctx.play.on('smash', fn) returns a function that stops listening. ctx.play.emit('smash', { x, z, kind }).
export const KEY = 'fg-drive-v1';
const FRESH = { v: 1, coins: 0, found: [], missions: {}, cars: ['wagon'], car: 'wagon', best: {}, daily: {}, stats: {}, options: {} };
// a damaged part of a saved game starts over, and the rest is kept
const kind = v => v === null ? 'none' : Array.isArray(v) ? 'list' : typeof v, mend = (fresh, had) => { const out = { ...fresh, ...had }; for (const k in fresh) if (kind(out[k]) !== kind(fresh[k])) out[k] = fresh[k]; return out; };
const read = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); return s?.v === 1 ? mend(structuredClone(FRESH), s) : structuredClone(FRESH); } catch { return structuredClone(FRESH); } };

export const makePlay = ctx => {
  const heard = new Map(), data = read();
  if (!data.cars.includes('wagon')) { data.cars.unshift('wagon'); data.car = 'wagon'; } // saves from before the wagon was the starter
  let timer = 0, part = 0, told = false, stale = false;
  const write = () => { timer = 0; if (stale) return; try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { if (!told) { told = true; ctx.look?.hud?.message('This browser is not saving the game. Your progress lasts until you close this page.', 9000); } } };
  // the game is open in another tab, and that one saved last: this one must not write its older copy over it
  addEventListener('storage', e => { if (e.key !== KEY || !e.newValue || stale) return; stale = true; const b = document.createElement('button'); b.textContent = 'The game is open in another tab, so this one has stopped saving. Press here to pick up from the last save.'; b.style.cssText = 'position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:90;width:min(460px,calc(100% - 24px));padding:12px 16px;background:#fff;color:#111;border:4px solid #111;font:700 16px/1.4 "Libre Franklin",system-ui,sans-serif;cursor:pointer'; b.onclick = () => location.reload(); document.body.append(b); });
  const play = {
    save: data,                 // plain data; call play.keep() after changing it
    keep() { timer ||= setTimeout(write, 400); },
    on(name, fn) { heard.has(name) ? heard.get(name).add(fn) : heard.set(name, new Set([fn])); return () => heard.get(name).delete(fn); },
    emit(name, detail = {}) { for (const fn of heard.get(name) || []) { try { fn(detail); } catch (e) { console.error('listener for ' + name + ' failed', e); } } },
    earn(n, why = '') { part += n; n = Math.trunc(part + Math.sign(part) * 1e-9); part -= n; if (!n) return; // fractions carry over to the next coin
      data.coins = Math.max(0, data.coins + n); play.keep(); ctx.look.hud.coins(data.coins); play.emit('coins', { n, why, total: data.coins }); },
    spend(n) { if (data.coins < n) return false; play.earn(-n, 'spend'); return true; },
    pins: new Map(),            // id -> { x, z, color, shape, edge }: what the minimap marks
    route: null,                // list of [x, z] the minimap draws as a yellow line, or null
    busy: null,                 // name of the mission running now, or null in free roam
    day: () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); },
  };
  addEventListener('pagehide', () => { if (timer) { clearTimeout(timer); write(); } });
  return play;
};
