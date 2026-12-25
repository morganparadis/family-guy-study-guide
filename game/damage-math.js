// The numbers behind the beat-up car: what a hit or a smash adds, the four steps it shows, and what a repair costs.
// Plain math, no page and no three.js, so scripts/check-damage.mjs can test it.
export const FULL = 100;                         // damage runs from 0 to this
export const STEPS = [12, 32, 55, 80];           // where each step starts: dents, scratches and dirt, loose parts, smoke
export const NAMES = ['No damage', 'Dented', 'Scratched up', 'Falling apart', 'Smoking'];
export const RATE = .6;                          // coins to fix one point, so the worst wreck costs 60
export const FREE = 15;                          // points a right answer fixes for nothing
export const SLOW = .94;                         // share of the engine's top speed left at the last step
export const BONUS = 3;                          // most coins one smashing streak bonus can pay
const LIGHT = 1.2, USUAL = 2.5;                  // points for smashing a small thing, and most things. The rest is by how solid they are
const SOLID = { fence: .7, hedge: .7, cone: .7, crate: LIGHT, bag: LIGHT, aBoard: LIGHT, lawnChair: LIGHT, beachBall: 0, flamingo: LIGHT, sprinkler: LIGHT, planterPot: LIGHT, drum: LIGHT, gnome: LIGHT, bench: 3.5, newsBox: 3.5, grill: 3.5, hoop: 3.5, picnic: 3.5, cafeTable: 3.5, mailboxBrick: 4, hydrant: 4, mailDrop: 4.5, beerCrates: 4.5, meter: 5, fruitStand: 5, lamp: 5, pole: 6 };
const num = (v, a, b) => (v = +v) === v ? Math.min(b, Math.max(a, v)) : a;

// a hit on something that does not give way. power is the speed into it, in meters a second: 3 is a scrape, 10 a crash, 20 a wreck
export const hitCost = power => { const p = num(power, 0, 60) - 3; return p <= 0 ? 0 : Math.min(16, .055 * p * p); };
export const smashCost = kind => Object.hasOwn(SOLID, kind) ? SOLID[kind] : USUAL;
export const add = (level, more) => num(num(level, 0, FULL) + num(more, 0, FULL), 0, FULL);
export const mend = level => { const left = num(level, 0, FULL) - FREE; return left < STEPS[0] / 2 ? 0 : left; }; // the last few scuffs come out with the rest
export const stepOf = level => STEPS.reduce((n, s) => n + (level >= s), 0);
export const priceOf = level => stepOf(level) ? Math.ceil(num(level, 0, FULL) * RATE) : 0;
// the streak bonus gives back part of what the smashing since the last one will cost to fix, so it can never pay for itself
export const bonusOf = owed => Math.min(BONUS, Math.floor(num(owed, 0, FULL) * RATE * .5));
// the engine's share of its top speed. free: just driving around, in a car of one's own
export const paceOf = (level, coins, free) => free && stepOf(level) === 4 && coins >= priceOf(level) ? SLOW : 1;
// one car's part of the saved game, whatever shape it is in: { d: damage, m: dents as [x, z, nx, nz, depth] }
export const tidy = rec => ({ d: num(rec?.d, 0, FULL), m: (Array.isArray(rec?.m) ? rec.m : []).filter(m => Array.isArray(m) && m.length === 5 && m.every(v => Number.isFinite(v) && Math.abs(v) < 6)).slice(-MARKS) });
export const MARKS = 7;                          // dents kept for one car
export const marksFor = level => level <= 0 ? 0 : Math.min(MARKS, Math.ceil(level / 13)); // how many of them show at a level
