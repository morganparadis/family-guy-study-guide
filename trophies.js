// The trophies people win by driving, and how they are drawn. The site (playground.js) and the game (game/trophies.js) both read this list.
// [id, name, how to get it, saved game => [so far, needed], tier 1 to 3, secret]. A trophy once won is kept in the site's own save, under play.punch.
const TROPHY_PAY = [0, 25, 50, 75], TROPHY_TIER = ['', 'Bronze', 'Silver', 'Gold'];
const DRIVE_TROPHIES = (() => {
  const num = v => +v || 0, size = v => Array.isArray(v) ? v.length : Object.keys(v || {}).length, medals = (o, least = 1) => Object.values(o || {}).filter(m => num(m?.medal) >= least).length;
  const right = d => num(d.stats?.trivia?.right), races = (d, least) => medals(d.races?.best, least), cup = d => Math.max(0, ...Object.values(d.cup?.trophies || {}).map(num));
  return [
    ['d-ask1', 'Learner\'s permit', 'Get 25 questions right while driving', d => [right(d), 25], 1], ['d-ask2', 'Licensed driver', 'Get 250 questions right while driving', d => [right(d), 250], 2], ['d-ask3', 'Driving instructor', 'Get 1,000 questions right while driving', d => [right(d), 1000], 3],
    ['d-race1', 'Off the couch and running', 'Win a medal in any race', d => [races(d), 1], 1], ['d-race2', 'Gold in the glove box', 'Win a gold medal in any race', d => [races(d, 3), 1], 2], ['d-race3', 'King of the road', 'Win gold in all six races', d => [races(d, 3), 6], 3],
    ['d-cup1', 'Something for the mantel', 'Win any trophy in the Quahog Cup', d => [Math.min(1, cup(d)), 1], 2], ['d-cup2', 'Pride of Quahog', 'Win a gold trophy in the Quahog Cup', d => [cup(d) >= 3 ? 1 : 0, 1], 3],
    ['tapes', 'Tape collector', 'Unlock 10 tapes in the driving game', d => [size(d.tapes), 10], 1], ['d-tape2', 'Video store clerk', 'Unlock 20 tapes in the driving game', d => [size(d.tapes), 20], 2], ['d-tape3', 'Be kind, rewind', 'Unlock every tape in Quahog', d => [size(d.tapes), num(d.totals?.tapes) || 30], 3],
    ['d-feud1', 'Feathers everywhere', 'Beat the chicken truck', d => [num(d.extras?.feud?.won), 1], 1], ['d-feud2', 'It is never over', 'Beat the chicken truck 10 times', d => [num(d.extras?.feud?.won), 10], 3],
    ['d-job1', 'Odd jobs', 'Win a medal on 5 missions', d => [medals(d.missions), 5], 1], ['d-chase', 'Big finish', 'Win a medal in 3 big chases', d => [medals(d.chases), 3], 2],
    ['d-air', 'Both hands off the wheel', 'Win a medal in 5 stunts', d => [medals(d.races?.stunts), 5], 2], ['d-boat', 'Seaworthy', 'Win a gold medal in a boat', d => [Math.max(num(d.boats?.slalom?.medal), num(d.boats?.trivia?.medal)) >= 3 ? 1 : 0, 1], 2],
    ['d-see1', 'Local color', 'Find 10 sights around town', d => [size(d.sights?.found), 10], 1], ['d-see2', 'Knows every corner', 'Find every sight around town', d => [size(d.sights?.found), num(d.totals?.sights) || 42], 3],
    ['d-car1', 'Two-car garage', 'Own 2 cars', d => [size(d.cars), 2], 1], ['d-car2', 'No room to park', 'Own 10 cars', d => [size(d.cars), 10], 3],
    ['d-monkey', 'It was pointing at you', 'Bring home the Evil Monkey', d => [(d.cars || []).includes('hatch') ? 1 : 0, 1], 1, true], ['d-couch', 'Never got off the couch', 'Buy the sofa with an engine', d => [(d.cars || []).includes('couch') ? 1 : 0, 1], 2, true]
  ];
})();
// a round medal with a star on it, in the color of its tier. Tier 0 is a gray one that nobody has won yet.
const trophyArt = tier => { const [a, b] = [['#d9d5cc', '#bdb8ad'], ['#e0955a', '#b86a2f'], ['#dfe5ea', '#a9b4bd'], ['#ffd60a', '#e0a400']][tier]; return `<svg class="medal" viewBox="0 0 60 72" aria-hidden="true" stroke="#111" stroke-width="3.5" stroke-linejoin="round"><path d="M14 2h12l8 24-12 5zM46 2H34l-8 24 12 5z" fill="${tier ? '#d2161e' : '#bdb8ad'}"/><circle cx="30" cy="47" r="22" fill="${b}"/><circle cx="30" cy="47" r="16" fill="${a}" stroke-width="2.5"/><path d="M30 36l3.4 7 7.6 1-5.5 5.3 1.3 7.6-6.8-3.6-6.8 3.6 1.3-7.6-5.5-5.3 7.6-1z" fill="#fff" stroke-width="2"/></svg>`; };
window.fgTrophies = { all: DRIVE_TROPHIES, pay: TROPHY_PAY, tier: TROPHY_TIER, art: trophyArt };
