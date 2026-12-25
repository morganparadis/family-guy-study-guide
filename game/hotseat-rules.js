// The numbers behind the hot seat: ten rungs, what each one is worth, and what is left after a wrong answer.
// Plain math, no page and no three.js, so scripts/check-hotseat.mjs can test it.
export const RUNGS = [[2, 10], [2, 25], [3, 50], [3, 80], [3, 120], [4, 180], [4, 260], [4, 360], [5, 500], [5, 750]].map(([level, pot]) => ({ level, pot })); // how hard the question is (trivia-bank.js), and the pot after it
export const SAFE = [3, 6], TOP = RUNGS.length;   // once one of these rungs is reached, its coins cannot be lost
export const potAt = n => n > 0 ? RUNGS[Math.min(n, TOP) - 1].pot : 0;
export const keptAt = n => potAt(SAFE.filter(s => s <= n).pop() || 0);

// One climb. answer(right) moves it and says how it stands: 'up', 'top', or 'out'. skipTo is for a rematch won.
export const makeClimb = () => {
  let rung = 0, out = false;
  return {
    get rung() { return rung; }, get out() { return out; }, get pot() { return out ? keptAt(rung) : potAt(rung); }, get kept() { return keptAt(rung); },
    get next() { return RUNGS[Math.min(rung, TOP - 1)]; },
    answer(right) { if (out || rung >= TOP) return out ? 'out' : 'top'; if (!right) { out = true; return 'out'; } return ++rung >= TOP ? 'top' : 'up'; },
    skipTo(n) { if (!out && rung === 0) rung = Math.max(0, Math.min(TOP - 1, n | 0)); },
  };
};

// the saved part, whatever shape it is in: { best: highest rung, runs, tops, won: coins in all, day: the last day a climb paid, got: the question that ended the last one }
export const tidy = had => { const o = had && typeof had === 'object' && !Array.isArray(had) ? had : {}, n = (v, top = 1e9) => Number.isFinite(+v) ? Math.max(0, Math.min(top, Math.floor(+v))) : 0;
  return Object.assign(o, { best: n(o.best, TOP), runs: n(o.runs), tops: n(o.tops), won: n(o.won), day: typeof o.day === 'string' ? o.day : '', got: typeof o.got === 'string' ? o.got : '' }); };
