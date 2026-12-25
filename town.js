// Every place the site knows, on or off the town map, and how each one ties to episodes and characters.
// PLACES (data/places.js) are the big ones. SPOTS_RAW (data/spots.js) holds the rest: MORE puts those in Quahog on the map, and AWAY hangs the others on a road sign at its edge.
const TOWN = (() => {
  // slug: [x, y of the front step, name on the sign, size, street, building, wall, trim, picture on the sign board]. Every spot is our guess.
  const MORE = {
    'post-office': [1489, 938, 'Post office', .36, '', 'shop', '#cfe0ee', '#2a5d9f', 'mail'], 'community-center': [1088, 1170, 'Community center', .36, '', 'hall', '#f6e7ad', '#8f4a33', 'star'], motel: [475, 1932, 'Quahog Motel', .36, '', 'motel', '#f0c9b4', '#17a098', 'bed'],
    cianci: [1401, 1550, 'Junior high', .36, '', 'block', '#d98b6a', '#8f2440', 'book'], 'martin-mull': [1178, 1645, 'Elementary school', .36, '', 'block', '#f6d98a', '#d2161e', 'apple'], 'civic-center': [1913, 1249, 'Civic Center', .36, '', 'hall', '#d7dde4', '#4a5f7a', 'star'],
    'convention-center': [2291, 1093, 'Convention center', .36, '', 'motel', '#e8dcef', '#5a2a6b', 'star'], proiettos: [1745, 1325, 'Proietto’s', .36, '', 'diner', '#fff', '#2f7d4f', 'fork'], 'clevelands-deli': [1787, 1537, 'Cleveland’s Deli', .36, '', 'shop', '#f6e7ad', '#c98a1a', 'sandwich'],
    'funeral-home': [1451, 792, 'Funeral home', .36, '', 'hall', '#e9e4d8', '#3b3b47', 'flower'], vet: [330, 1238, 'Vet', .36, '', 'shop', '#d5e4c0', '#2f7d4f', 'paw'], 'big-petes': [636, 1573, 'Big Pete’s', .36, '', 'diner', '#f0a24a', '#d2161e', 'fork'],
    'wifes-cookies': [1118, 959, 'Wife’s Cookies', .36, '', 'shop', '#f7d9e4', '#8a5a34', 'cookie'], 'founding-father': [1932, 1529, 'Founding Father', .36, '', 'diner', '#e6d5b0', '#24457f', 'hat'], franks: [2064, 855, 'Frank’s', .36, '', 'diner', '#8f2440', '#16161d', 'note'],
    'barista-cats': [1560, 548, 'Barista-Cats', .36, '', 'shop', '#e8dcef', '#7a2c8f', 'cat'], 'sunny-side': [1111, 873, 'Sunny Side Cup', .36, '', 'shop', '#fff', '#f39a1e', 'cup'], 'house-of-brews': [1755, 538, 'House of Brews', .36, '', 'shop', '#a06b43', '#5e2f16', 'cup'],
    'chuckle-bucket': [2187, 724, 'Chuckle Bucket', .36, '', 'block', '#8d5bb5', '#ffd60a', 'mic'], playhouse: [2067, 647, 'Playhouse', .36, '', 'hall', '#f0c9b4', '#8f2440', 'mask'], 'flea-market': [273, 1698, 'Flea market', .36, '', 'tents', '#d2161e', '#fff', 'tag'],
    'renaissance-faire': [154, 898, 'Renaissance Faire', .36, '', 'tents', '#24457f', '#ffd60a', 'sword'], asylum: [2439, 725, 'Asylum', .36, '', 'block', '#aeb9c4', '#4a5f7a', 'moon'], 'pewterschmidt-industries': [2579, 1078, 'Pewterschmidt Ind.', .36, '', 'tower', '#8fb4c9', '#24457f', 'coin'],
    'mega-hardware': [120, 1424, 'Mega Hardware', .36, '', 'motel', '#f39a1e', '#d2161e', 'hammer'], 'medieval-castle': [706, 1848, 'Medieval Castle', .36, '', 'castle', '#c9c2b4', '#d2161e', 'sword'], 'ye-old-pube': [2045, 1531, 'Ye Old Pube', .36, '', 'diner', '#f4ead0', '#5e2f16', 'mug'],
    'millennial-village': [1448, 1880, 'Millennial Village', .36, '', 'tower', '#f7d9e4', '#17a098', 'phone'], 'cabana-club': [2246, 1453, 'Cabana Club', .36, '', 'pool', '#fff', '#f39a1e', 'sun'], queso: [1923, 313, 'QuESO', .36, '', 'tower', '#d7dde4', '#d2161e', 'rocket'],
    'church-of-the-fonz': [1007, 967, 'Church of the Fonz', .36, '', 'chapel', '#fff', '#16161d', 'comb'], 'foxy-boxing': [2202, 631, 'Foxy Boxing', .36, '', 'shop', '#ff9fc8', '#8f2440', 'glove'], 'adult-correctional': [2616, 508, 'Prison', .36, '', 'prison', '#aeb9c4', '#4a5f7a', 'bars'],
    'carrot-top-manor': [2258, 401, 'Carrot Top Manor', .36, '', 'hall', '#fbe3c0', '#f0781e', 'carrot'], 'puppet-store': [743, 1735, 'Puppet store', .36, '', 'shop', '#cfe0ee', '#8f4a33', 'mask'], lackluster: [594, 1155, 'Lackluster Video', .36, '', 'shop', '#ffd60a', '#24457f', 'film'],
    'flappy-jacks': [1151, 1878, 'Flappy Jack’s', .36, '', 'diner', '#fbe3c0', '#c98a1a', 'pancakes'], 'sperm-bank': [1989, 1730, 'Sperm bank', .36, '', 'shop', '#fff', '#2a5d9f', 'drop'], 'performing-arts': [1867, 536, 'Performing arts', .36, '', 'block', '#e0a890', '#5a2a6b', 'note'],
    'ocean-park': [1878, 1738, 'Ocean Park', .36, '', 'pool', '#cfe0ee', '#2a5d9f', 'fish'], 'house-of-chung': [1624, 1790, 'House of Chung', .36, '', 'diner', '#d2161e', '#c98a1a', 'fork'], 'nifty-fifties': [1319, 1878, 'Nifty Fifties', .36, '', 'diner', '#d9f2ee', '#ef5f8f', 'record'],
    'boxing-gym': [1640, 1876, 'Boxing gym', .36, '', 'block', '#c98f6a', '#16161d', 'glove'], 'racquet-club': [1116, 309, 'Racquet club', .36, '', 'motel', '#fff', '#2f7d4f', 'racket'],
    petoria: [882, 1236, 'Petoria', .26, 'Spooner Street', 'flag'], 'quagmires-cabin': [925, 470, 'Quagmire’s cabin', .36, '', 'cabin', '#a06b43', '#5e2f16', 'fish'], 'ship-of-the-dead': [2990, 1330, 'Ship of the Dead', .5, '', 'ship'],
  };
  const AWAY = [ // address, words on the road sign, x, y, page title, page text, places
    ['away-rhode-island', 'Providence ▴', 1310, 60, 'Up the road to Providence', 'College, rehab, and prison, all within an easy drive.', 'brown-university rehab state-prison farmton rocky-point paddy-mcguires'],
    ['away-newport', 'Newport ▾', 2960, 2030, 'Down the coast in Newport', 'Where the old money keeps its boats, its mansions, and its gorillas.', 'newport-shores newport-zoo cherrywood yacht-club'],
    ['away-new-england', '◂ New England', 118, 1112, 'Around New England', 'Colonial villages, ski slopes, and one doomed attempt to move the whole town.', 'new-quahog sturbridge rupert-factory smugglers-notch prestons-cabin'],
    ['away-far', '◂ Everywhere else', 138, 1912, 'Everywhere else', 'Camps, resorts, a farm that is really a TV studio, and a warehouse nobody will talk about.', 'camp-fresh-start sunrise-woods morningwood green-mountain super-splash-city vista-del-vista park-barrington geronimos grey-sands bumblescum dungarees space-center jolly-farm mcswiggan government-warehouse'],
  ].map(([slug, sign, x, y, name, say, list]) => ({ slug, sign, x, y, name, say, list: list.split(' ') }));
  const spots = []; for (const l of SPOTS_RAW.trim().split(/\r?\n/)) {
    const t = l.slice(2), x = spots.at(-1); if (l[0] === '#') { const [slug, name, kind, where, first] = t.split('|'); spots.push({ slug, name, kind, where, first, facts: [], rooms: [{ name: '', clips: '', stills: '', notes: [] }] }); }
    else if (l[0] === '>') x.say = t; else if (l[0] === '*') x.rooms[0].clips = t; else if (l[0] === '+') (x.videos ||= []).push(t.split('|')); else if (l[0] === '=') x.rooms[0].notes.push(t); else if (l[0] === '-') { const [text, eps] = t.split('|'); x.facts.push({ text, eps: eps.split(',').map(c => c.trim()).filter(Boolean) }); }
  }
  const all = [...PLACES, ...spots], by = new Map(all.map(x => [x.slug, x])), clip = new Map([...PLACE_CLIPS, ...CLIPS].map(c => [c[1], c]));
  const end = s => /[.!?]"?$/.test(s) ? s : s + '.';
  // every line about a place, with the episode it belongs to, best kind first
  const said = x => x.lines ||= [...(x.eps || []).map(l => l.split('|')), ...(x.facts || []).map(f => [f.eps[0] || '', f.text]), ...(x.videos || []).map(v => [v[2] || '', v[1]]), ...x.rooms.flatMap(m => m.clips.split(' ').filter(Boolean).map(id => clip.get(id)).filter(Boolean).map(c => [c[3] || '', c[2]])), ...x.rooms.flatMap(m => m.notes.map(n => { const i = n.indexOf('|'); return [n.slice(0, i), n.slice(i + 1), true]; }))];
  const eps = new Map(); for (const x of all) if (x.slug !== 'griffin') for (const [k, say, title] of said(x)) if (k) { const l = eps.get(k) || eps.set(k, []).get(k), old = l.find(o => o.x === x); if (!old) l.push({ x, say: end(say), title }); }
  for (const l of eps.values()) l.sort((a, b) => !!a.title - !!b.title);
  const MAIN = { Peter: 'peter', Lois: 'lois', Stewie: 'stewie', Brian: 'brian', Chris: 'chris', Meg: 'meg', Quagmire: 'quagmire', Cleveland: 'cleveland', Joe: 'joe', Bonnie: 'bonnie', Carter: 'carter', Mort: 'mort', Neil: 'neil-goldman', Hartman: 'hartman', Woods: 'james-woods', 'Mayor West': 'mayor-west', Rupert: 'rupert' };
  const names = new Map(), pattern = p => { // a one-word name only counts by itself, so "Bruce" is not found in "Bruce Willis"
    if (names.has(p.slug)) return names.get(p.slug); const safe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), n = p.name.replace(/^The /, ''), l = Object.keys(MAIN).filter(k => MAIN[k] === p.slug).map(k => `${safe(k)}(?! (?:Brown J|Jr|Swanson'?s? (?:baby|dad)))`);
    if (n.includes(' ') || !l.length) l.push(safe(n)); const re = new RegExp(n.includes(' ') || l.length > 1 || MAIN[n] ? `(?<![A-Za-z])(?:${l.join('|')})(?![a-z])` : `(?<![A-Z][a-z]+ )(?<![A-Za-z])(?:${l[0]})(?! [A-Z])(?![a-z])`); names.set(p.slug, re); return re;
  };
  const where = p => all.map(x => ({ x, l: said(x).filter(s => !s[2] && pattern(p).test(s[1])) })).filter(o => o.l.length).sort((a, b) => b.l.length - a.l.length).map(({ x, l }) => ({ x, say: end(l[0][1]), k: l[0][0], n: l.length }));
  const who = (x, people) => people.map(p => [p, said(x).filter(s => !s[2] && pattern(p).test(s[1])).length]).filter(o => o[1]).sort((a, b) => b[1] - a[1]);
  const codes = x => [...new Set(said(x).map(s => s[0]).filter(Boolean))];
  return { MORE, AWAY, spots, all, by, inEp: k => eps.get(k) || [], where, who, codes, awayOf: slug => AWAY.find(a => a.list.includes(slug)) };
})();
