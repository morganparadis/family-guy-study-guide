// Checks the damage and price math of the driving game's beat-up car (game/damage-math.js), without a browser.
// Run: node scripts/check-damage.mjs
import { readFileSync } from 'node:fs';
const read = f => readFileSync(new URL('../game/' + f, import.meta.url), 'utf8'), D = await import('data:text/javascript,' + encodeURIComponent(read('damage-math.js')));
let bad = 0, n = 0; const ok = (what, v) => { n++; if (!v) { bad++; console.error('FAILED: ' + what); } };

ok('a light tap costs almost nothing', D.hitCost(2) === 0 && D.hitCost(5) < .5); ok('a crash costs more than a scrape', D.hitCost(12) > 3 * D.hitCost(6) && D.hitCost(50) <= 16);
for (const v of [undefined, null, NaN, -5, Infinity, 'x']) ok('odd numbers do no harm: ' + v, D.hitCost(v) >= 0 && D.priceOf(v) >= 0 && D.add(v, v) >= 0 && D.add(v, v) <= D.FULL && D.mend(v) >= 0);
ok('damage stops at the top', D.add(95, 50) === D.FULL); ok('four steps', [0, 11.9, 12, 32, 55, 80, 100].map(D.stepOf).join() === '0,0,1,2,3,4,4' && D.NAMES.length === 5);
let last = 0; for (let d = 0; d <= 100; d++) { const p = D.priceOf(d); ok('the price never falls as damage grows', p >= last && Number.isInteger(p)); last = p; } ok('no charge for scuffs nobody can see', D.priceOf(11) === 0); ok(`the worst wreck is cheap: ${last} coins`, last <= 80);
ok('a right answer always helps', [5, 12, 40, 100].every(d => D.mend(d) < d)); { let d = 100, k = 0; while (d && k < 99) { d = D.mend(d); k++; } ok(`right answers alone fix a wreck: ${k}`, k <= 8); }

// nobody gets stuck
ok('slower only at the last step, and only a little', D.paceOf(79, 999, true) === 1 && D.paceOf(100, 999, true) >= .9 && D.paceOf(100, 999, true) < 1); ok('no loss without the coins to fix it', D.paceOf(100, 0, true) === 1 && D.paceOf(100, D.priceOf(100) - 1, true) === 1); ok('no loss in races, missions, or borrowed cars', D.paceOf(100, 999, false) === 1);

// a smashing spree is not a coin farm: the bonus is never more than half of what the same smashing costs to fix
for (const kind of ['fence', 'trashCan', 'pole']) { let level = 0, owed = 0, paid = 0, bill = 0; for (let i = 1; i <= 600; i++) { if (i % 5 === 0) { paid += D.bonusOf(owed); owed = 0; } const c = D.smashCost(kind), was = level; level = D.add(level, c); owed += level - was; if (D.stepOf(level) === 4) { bill += D.priceOf(level); level = 0; } } ok(`600 of ${kind}: ${paid} coins of bonus, ${bill} coins of repairs`, paid <= bill * .55 + 3); }
{ let level = 100, owed = 0; for (let i = 0; i < 50; i++) { const was = level; level = D.add(level, 5); owed += level - was; } ok('no bonus once the car cannot get any worse', D.bonusOf(owed) === 0); }
{ const kinds = new Set([...(read('props.js') + read('props-more.js')).matchAll(/^  (\w+): \{ hx:/gm)].map(m => m[1])), named = [...read('damage-math.js').match(/SOLID = \{(.*?)\}/s)[1].matchAll(/(\w+):/g)].map(m => m[1]); ok('found the things to smash', kinds.size > 20); for (const k of named) ok('there is something called ' + k, kinds.has(k)); ok('a kind with a built-in name', D.smashCost('constructor') === D.smashCost('trashCan')); }

// old and broken saves
ok('an empty or broken save is a clean car', [undefined, null, 5, 'x', [], {}, { d: 'x', m: 'y' }].every(r => { const t = D.tidy(r); return t.d === 0 && t.m.length === 0; }));
{ const t = D.tidy({ d: 500, m: [[1, 2, 0, 1, .5], [1, 2], [NaN, 0, 0, 0, 0], [99, 0, 0, 0, 0], ...Array(20).fill([0, 0, 0, 0, 0])] }); ok('a wild save is cut back', t.d === D.FULL && t.m.length === D.MARKS); }
console.log(bad ? `${bad} of ${n} failed` : `damage: ${n} checks passed`); process.exit(bad ? 1 : 0);
