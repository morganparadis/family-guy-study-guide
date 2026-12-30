// The holiday calendar, and the only place in the game that knows dates. It runs itself every year from the player's own clock.
// To add a holiday, add one row: everything else (the lights on the houses, the yards, the questions, the prize in the garage) reads it from here.
//   from, to   '10/15' is a fixed date. { nth: 4, day: 4, month: 11, add: -3 } is three days before the 4th Thursday of November (day 0 is Sunday). A range may run past New Year.
//              When two are on at once, the shorter one wins.
//   note       the line shown when a drive starts          when     the dates in words, for the garage
//   ask        which of our own questions fit: words in them, episodes they name, whole seasons, and words to stay away from
//   lights     colors for the strings of lights on the houses (December has its own)       yard   the thing in the front yards (see SHAPES in holiday-decor.js)
//   field      a crop that takes over most of the fields     evening  the day starts near sunset     fireworks  in the night sky
//   gift       what five right answers win, for good: { kind: 'paint' or 'plate', ... } as in mods.js
// node scripts/check-holidays.mjs checks every row. On localhost, ?day=2027-10-31 in the address plays as if it were that day, and ?december as if it were December.
export const EVENTS = [
  { id: 'halloween', title: 'Halloween', from: '10/15', to: '10/31', when: 'from October 15 to 31', note: 'Happy Halloween!', ask: { words: "halloween|jack-o|trick.or.treat|pumpkin|haunted", eps: ['9x4'] },
    lights: ['#ff6a00', '#8a2be2', '#ff6a00', '#3ddc3d'], yard: 'pumpkins', field: 'pumpkin', gift: { kind: 'paint', id: 'pumpkin', name: 'Pumpkin Orange', color: '#f2600c', trim: '#23170f' } },
  { id: 'thanksgiving', title: 'Thanksgiving', from: { nth: 4, day: 4, month: 11, add: -3 }, to: { nth: 4, day: 4, month: 11, add: 2 }, when: 'in the week of Thanksgiving', note: 'Happy Thanksgiving!', ask: { words: 'thanksgiving|turkey|pilgrim', eps: ['10x6', '13x5'] },
    lights: ['#ffb040', '#ff7a1a', '#ffd890'], yard: 'harvest', field: 'pumpkin', gift: { kind: 'plate', id: 'gobble', name: 'GOBBLE', text: 'GOBBLE' } },
  { id: 'christmas', title: 'Christmas', from: '12/1', to: '12/26', when: 'from December 1 to 26', note: 'Merry Christmas!', ask: { words: 'christmas|santa claus|\\bxmas', eps: [] },
    yard: 'tree', gift: { kind: 'plate', id: 'jingle', name: 'JINGLE', text: 'JINGLE' } },
  { id: 'newyear', title: 'New Year', from: '12/31', to: '1/2', when: 'from December 31 to January 2', note: 'Happy New Year!', ask: { words: "new year's|y2k|time machine|time travel", eps: ['2x3', '10x5'] },
    lights: ['#ffd060', '#fff4dc', '#9cc8ff'], yard: 'balloons', evening: true, fireworks: ['#ffb01a', '#ff2f86', '#2f8dff', '#35e06a'], gift: { kind: 'paint', id: 'midnight', name: 'Midnight Countdown', color: '#1c1f63', trim: '#d8b24a' } },
  { id: 'birthday', title: "The show's birthday", from: '1/31', to: '1/31', when: 'on January 31', note: 'The show first aired on this day in 1999!', ask: { words: 'death has a shadow|in the pilot|very first (episode|scene|cutaway|pitch)|first cutaway', eps: ['1x1'], seasons: [1] },
    lights: ['#ffd60a', '#ff2a2a', '#3a7bff'], yard: 'cake', evening: true, fireworks: ['#ffc400', '#ff2a1a', '#2a7bff'], gift: { kind: 'plate', id: 'since99', name: 'SINCE99', text: 'SINCE99' } },
  { id: 'valentine', title: "Valentine's Day", from: '2/10', to: '2/14', when: 'from February 10 to 14', note: "Happy Valentine's Day!", ask: { words: 'valentine|\\bcupid\\b', eps: ['11x12'] },
    lights: ['#ff2a5a', '#ff8ab8', '#ffe0ea'], yard: 'hearts', gift: { kind: 'paint', id: 'sweetheart', name: 'Sweetheart Red', color: '#c4123f', trim: '#ffb3c9' } },
  { id: 'stpatrick', title: "St. Patrick's Day", from: '3/14', to: '3/17', when: 'from March 14 to 17', note: "Happy St. Patrick's Day!", ask: { words: "patrick's day|leprechaun|shamrock|\\birish\\b|\\bireland\\b", eps: ['13x17', '5x10'], not: 'kathy ireland|drink|drunk' },
    lights: ['#22d84a', '#f4fff0', '#7dff6a'], yard: 'clovers', gift: { kind: 'plate', id: 'lucky', name: 'LUCKY', text: 'LUCKY' } },
  { id: 'july4', title: 'Fourth of July', from: '7/1', to: '7/5', when: 'from July 1 to 5', note: 'Happy Fourth of July!', ask: { words: 'fourth of july|independence day|firework|firecracker|statue of liberty|founding father|george washington|petoria|uss constitution|abraham lincoln|uncle sam|civil war', eps: ['2x18'] },
    lights: ['#ff2a2a', '#ffffff', '#3a6bff'], yard: 'flags', evening: true, fireworks: ['#ff2018', '#ffffff', '#2a6bff', '#ffb01a'], gift: { kind: 'plate', id: 'july4', name: 'JULY 4', text: 'JULY 4' } },
];

// ---- dates: days are counted from year, month, and day alone, so clocks changing and time zones do not matter ----
const dayNo = (y, m, d) => Date.UTC(y, m - 1, d) / 864e5;
const ruleDay = (r, y) => { if (typeof r === 'string') { const [m, d] = r.split('/').map(Number); return dayNo(y, m, d); }
  const first = new Date(Date.UTC(y, r.month - 1, 1)).getUTCDay(); return dayNo(y, r.month, 1 + (r.day - first + 7) % 7 + (r.nth - 1) * 7) + (r.add || 0); };
// the first and last day of an event that starts in year y, as day numbers
export const spanOf = (e, y) => { const a = ruleDay(e.from, y), b = ruleDay(e.to, y); return [a, b < a ? ruleDay(e.to, y + 1) : b]; };
export const eventOn = (y, m, d) => { const n = dayNo(y, m, d); let best = null, low = 1e9; for (const e of EVENTS) for (const k of [y - 1, y]) { const [a, b] = spanOf(e, k); if (n >= a && n <= b && b - a < low) { low = b - a; best = e; } } return best; };
// { y, m, d } for a day in the address or, without a real one there, for the clock
export const readDay = (search, now) => { const q = new URLSearchParams(search), t = /^(\d{4})-(\d\d)-(\d\d)$/.exec(q.get('day') || ''), y = +t?.[1], m = +t?.[2], d = +t?.[3], D = new Date(Date.UTC(y || 0, m - 1, d));
  if (t && D.getUTCMonth() === m - 1 && D.getUTCDate() === d) return { y, m, d }; return q.has('december') && now.getMonth() !== 11 ? { y: now.getFullYear(), m: 12, d: 15 } : { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() }; };

export const today = readDay(typeof location !== 'undefined' && /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? location.search : '', new Date()); // a made-up day is for testing only, so prizes cannot be won early
export const event = eventOn(today.y, today.m, today.d);   // the holiday that is on, or null
export const december = today.m === 12 && today.d <= 26, snowy = today.m === 12 || today.m === 1, winter = snowy || today.m === 2; // the wreaths and lights come down after Christmas, and the snow stays

// does one of our questions (an entry of trivia-bank.js) fit a holiday?
export const fits = (it, ask) => { const text = it.q + ' ' + it.a + ' ' + it.extra; ask.re ||= new RegExp(ask.words, 'i'); ask.no ||= ask.not ? new RegExp(ask.not, 'i') : { test: () => false };
  return (ask.re.test(text) || it.named.some(k => ask.eps.includes(k)) || !!ask.seasons && it.seasons.some(s => ask.seasons.includes(s))) && !ask.no.test(text); };
