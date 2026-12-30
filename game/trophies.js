// Trophies won by driving. The list is in ../trophies.js, which the site's trophy case reads too.
// Looked at every few seconds and after anything that could win one. Each pays leaderboard points once, and a card says so at the top of the screen.
import { SITE, readSite } from './points.js';

const CSS = `.won-t{position:fixed;left:50%;top:max(10px,env(safe-area-inset-top));z-index:32;display:grid;grid-template-columns:auto minmax(0,1fr);gap:2px 12px;align-items:center;width:max-content;max-width:min(400px,calc(100vw - 24px));box-sizing:border-box;padding:8px 18px 8px 12px;background:#fff;color:#111;border:4px solid #111;font:700 15px/1.25 "Libre Franklin",system-ui,sans-serif;translate:-50% -170%;visibility:hidden;transition:translate .35s cubic-bezier(.2,1.3,.4,1),visibility 0s .35s;pointer-events:none}
.won-t.on{translate:-50% 0;visibility:visible;transition-delay:0s}.won-t .medal{width:44px;grid-row:1/3}.won-t b{font:400 21px/1.1 "Lilita One","Arial Black",sans-serif}
@media(prefers-reduced-motion:reduce){.won-t{transition:none}}@media(max-height:480px){.won-t{padding:5px 12px 5px 8px;font-size:13px}.won-t .medal{width:32px}.won-t b{font-size:17px}}`;

export const buildTrophies = ctx => {
  const list = window.fgTrophies; if (!list || !ctx.points) return { update() {} };
  const { play } = ctx, save = play.save, style = document.createElement('style'), box = document.createElement('div'); style.textContent = CSS; box.className = 'won-t'; box.setAttribute('role', 'status'); document.head.append(style); document.body.append(box);
  const line = []; let up = 0, next = 0;
  const show = () => { if (up || !line.length || document.hidden || ctx.trivia?.active) return; const [tier, head, say] = line.shift(); box.innerHTML = `${list.art(tier)}<b></b><span></span>`; box.querySelector('b').textContent = head; box.querySelector('span').textContent = say; box.classList.add('on'); up = setTimeout(() => { box.classList.remove('on'); up = setTimeout(() => { up = 0; show(); }, 500); }, 5200); };
  const look = () => {
    const totals = { tapes: ctx.collect?.tapes?.length || save.totals?.tapes || 0, sights: ctx.life?.sights?.list?.length || save.totals?.sights || 0 };
    if (JSON.stringify(totals) !== JSON.stringify(save.totals)) { save.totals = totals; play.keep(); }
    const s = readSite(), had = s.play?.punch || {}, won = list.all.filter(([id, , , at]) => { if (had[id]) return false; const [n, of] = at(save); return n >= of; }); if (!won.length) return;
    const p = s.play = s.play && typeof s.play === 'object' ? s.play : {}; p.punch = { ...had }; for (const [id] of won) p.punch[id] = play.day();
    try { localStorage.setItem(SITE, JSON.stringify(s)); } catch { return; }
    const pay = won.reduce((n, t) => n + list.pay[t[4]], 0); ctx.points.add(pay);
    if (won.length > 2) line.push([Math.max(...won.map(t => t[4])), `${won.length} trophies!`, `+${pay} points for what you have already done. They are all on your page.`]);
    else for (const [, name, say, , tier] of won) line.push([tier, name, `${list.tier[tier]} trophy, +${list.pay[tier]} points. ${say}.`]);
    show();
  };
  for (const e of ['race', 'stunt', 'cup', 'chase', 'tape', 'mission-end', 'garage', 'car', 'answer']) play.on(e, () => setTimeout(look, 900));
  return { look, update: dt => { next -= dt; if (next <= 0) { next = 6; look(); show(); } } };
};
