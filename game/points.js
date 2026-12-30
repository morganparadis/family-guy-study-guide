// Right answers on the road pay points on the site's own leaderboard, straight away and in the same place the quizzes keep theirs (playground.js).
// Coins stay in the game. The site's tabs hear about it through the "storage" event, and account.js carries it to other devices.
export const SITE = 'fg-study-v1', PAY = 2, plain = v => v && typeof v === 'object' && !Array.isArray(v);
export const readSite = () => { try { const s = JSON.parse(localStorage.getItem(SITE)); return plain(s) ? s : {}; } catch { return {}; } }, read = readSite;
const monday = () => new Date((Math.floor((Date.now() / 864e5 + 3) / 7) * 7 - 3) * 864e5).toISOString().slice(0, 10);   // the week starts on Monday, UTC, as it does on the board
const off = p => (+p?.offBoard || 0) % 2 === 1;   // took themselves off the board

export const makePoints = ctx => {
  const save = ctx.play.save, now = () => { const p = read().play, week = monday(), total = Math.max(0, Math.floor(+p?.all || 0)); return { total, week, points: Math.min(total, Math.floor(+p?.weeks?.[week]?.all || 0)) }; };
  const add = n => {
    const s = read(), p = s.play = plain(s.play) ? s.play : {}, k = monday(); p.weeks = plain(p.weeks) ? p.weeks : {}; const w = p.weeks[k] = plain(p.weeks[k]) ? p.weeks[k] : { all: 0 };
    const had = +p.all || 0; p.now = (typeof p.now === 'number' ? p.now : had) + n; p.all = had + n; w.all = (+w.all || 0) + n;
    try { localStorage.setItem(SITE, JSON.stringify(s)); } catch { return 0; }
    board()?.touch(); return n;
  };
  // scores.js is loaded on its own time, so it is looked up when it is needed
  const board = () => { const b = window.fgScoresOn?.points; if (b && !b.mine) b.mine = { get joined() { return !off(read().play); }, join() {}, quit() {}, nick: () => read().nick || '', now }; return b; };
  // answers from before the game paid points are paid for once
  if (!save.pointsPaid) { const owed = (+save.stats?.trivia?.right || 0) * PAY; save.pointsPaid = 1; ctx.play.keep(); if (owed && add(owed)) setTimeout(() => ctx.look?.hud?.message(`Driving now pays leaderboard points. You get ${owed.toLocaleString('en-US')} for the questions you already got right!`, 8000), 6000); }
  return { right: () => add(PAY), add, now };
};
