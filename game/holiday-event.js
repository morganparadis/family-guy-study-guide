// The holiday that is on today, while driving: a line when the drive starts, questions that fit it, extra coins, and a prize to keep.
// main.js loads this file only on a holiday. The dates and everything particular to one holiday are in holidays.js, the things to look at in holiday-decor.js.
// buildHoliday(ctx) returns { event, ids, right, update }. Kept in play.save.holiday: { [event id]: right answers so far }.
import { event, fits } from './holidays.js';
import { makeDecor } from './holiday-decor.js';
import { modsOf, ownsMod } from './mods.js';

export const NEED = 5, BONUS = 10, SHARE = 1 / 3; // right answers for the prize, coins for each one, and how many of the road's questions are about the holiday

export const buildHoliday = ctx => {
  const { play, trivia } = ctx, save = play.save, gift = event.gift, prize = gift.kind === 'plate' ? `the ${gift.name} plate` : `${gift.name} paint`, say = (t, ms) => ctx.look.hud.message(t, ms), ids = new Set(), won = () => ownsMod(save, gift.kind, gift.id);
  if (!save.holiday || typeof save.holiday !== 'object' || Array.isArray(save.holiday)) save.holiday = {}; const rec = save.holiday; rec[event.id] = Math.max(0, rec[event.id] | 0);
  const decor = makeDecor(ctx, event);
  if (trivia) trivia.theme = () => ids.size && Math.random() < SHARE ? { only: ids, title: event.title } : null;

  let tell = null, tellT = 0, at = 0, greeted = false, gone = 0;
  play.on('answer', e => { if (!e?.right || e.skipped || !ids.has(e.id)) return; play.earn(BONUS, 'holiday');
    if (won()) { tell = `${event.title} bonus! +${BONUS} coins`; tellT = 2.6; return; }
    const n = ++rec[event.id]; if (n >= NEED) { modsOf(save).own.push(gift.kind + ':' + gift.id); tell = `You won ${prize}! Put it on in the garage`; } else tell = `${event.title} bonus! +${BONUS} coins. ${n} of ${NEED} for ${prize}`;
    tellT = 2.6; play.keep(); });

  const sort = () => { const all = trivia?.items; if (!all || at >= all.length) return; for (const end = Math.min(all.length, at + 250); at < end; at++) if (fits(all[at], event.ask)) ids.add(all[at].id); }; // a few at a time, once the questions are ready
  const update = (dt, car) => { sort(); decor.update(dt, car); if (!(dt > 0) || ctx.menu?.screen) return;
    if (!greeted && !play.busy && !ctx.first?.active && !trivia?.busy && car.speed > 3 && (gone += dt) > 2) { greeted = true; say(won() ? `${event.note} Holiday questions pay ${BONUS} extra coins` : `${event.note} Get ${NEED} holiday questions right to win ${prize}`, 5200); }
    if (tell && (tellT -= dt) <= 0) { say(tell, 3600); tell = null; } };
  return { event, ids, decor, update, get right() { return rec[event.id]; } };
};
