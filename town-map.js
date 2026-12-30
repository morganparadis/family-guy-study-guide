// The map of Quahog. The buildings are original drawings. The ground, streets, and distances come from city.js.
// Hover over a place for a clip; open it for everything filmed or remembered there. Data is in data/places.js.
const drawTown = (() => {
  // slug: [x, y of the front step, name on the sign, size, street]. Spooner Street follows a street map seen in the show: the Griffins at 31 on
  // the north side, Joe at 33, Herbert at 35, Quagmire at 29, and Cleveland across the street. The wider layout is the 2012 browser game's, mirrored so the bay is on the east; the rest are guesses.
  const SPOT = {
    brown: [884, 1412, 'Cleveland', .42, 'Spooner Street'], griffin: [882, 1310, 'The Griffins', .44, 'Spooner Street'], swanson: [792, 1310, 'The Swansons', .42, 'Spooner Street'], herbert: [720, 1310, 'Herbert', .34, 'Spooner Street'], quagmire: [968, 1312, 'Quagmire', .42, 'Spooner Street'],
    preschool: [1222, 1330, 'Preschool', .5], park: [1374, 1354, 'Park'], school: [1215, 1535, 'High school'], church: [817, 1562, 'Church', .5], pharmacy: [1570, 1391, 'Goldman’s'], clam: [1580, 1235, 'Drunken Clam'],
    market: [430, 1575, 'Stop N Shop'], mall: [522, 1846, 'Mall'], bowling: [880, 1790, 'Bowling'], theater: [1929, 1146, 'Movies', .45], library: [1480, 1062, 'Library', .45], cityhall: [1777, 971, 'City Hall', .45],
    court: [1913, 1041, 'Courthouse', .45], museum: [1902, 963, 'Museum', .45], news: [1811, 1154, 'Quahog 5', .45], police: [2027, 956, 'Police', .45], ballpark: [2400, 960, 'Ballpark'], hospital: [1980, 1410, 'Hospital'],
    brewery: [2350, 1230, 'Brewery'], toy: [2595, 985, 'Toy factory'], harbor: [2400, 1500, 'Waterfront'], mansion: [2700, 1705, 'Pewterschmidts'], airport: [2795, 432, 'Airport', .6], zoo: [1340, 660, 'Zoo'], cemetery: [1570, 670, 'Cemetery'],
    burger: [1295, 1120, 'McBurgertown'], pets: [400, 1150, 'Quahog Pets', .5], superstore: [210, 1612, 'Superstore USA'], rink: [350, 895, 'Skating rink', .5], records: [1798, 1050, 'Records', .38], coffee: [1635, 1060, 'Coffee', .4], therapy: [1338, 1024, 'Therapist', .42],
    fuzzy: [2080, 1165, 'Fuzzy Clam', .45], fire: [2160, 1290, 'Fire station', .5], minimart: [270, 1428, 'Mini-Mart', .5], cheesie: [1400, 1792, 'Cheesie Charlie’s', .5], golf: [950, 300, 'Country club'], retire: [1600, 455, 'Retirement home', .5], funland: [2120, 425, 'Bob’s Funland'],
  };
  const BLUE = '#bfe6fa', DARK = '#3a2a22';
  const r = (x, y, w, h, f, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${more}/>`;
  const p = (d, f = 'none', more = '') => `<path d="${d}" fill="${f}" ${more}/>`;
  const c = (x, y, s, f, more = '') => `<circle cx="${x}" cy="${y}" r="${s}" fill="${f}" ${more}/>`;
  const box = (w, h, f, x = 0, y = 0) => r(x - w / 2, y - h, w, h, f);
  const win = (x, y, w = 24, h = 26) => r(x, y, w, h, BLUE) + p(`M${x + w / 2} ${y}v${h}`, 'none', 'stroke-width="2.5"');
  const wins = (n, x, y, gap, w, h) => Array.from({ length: n }, (_, i) => win(x + i * gap, y, w, h)).join('');
  const door = (x, w, h, f) => r(x - w / 2, -h, w, h, f);
  const lines = (w, h, n) => p(Array.from({ length: n }, (_, i) => `M${-w / 2} ${-h * (i + 1) / (n + 1)}h${w}`).join(''), 'none', 'stroke-width="1.5" opacity=".28"');
  const awning = (x, y, w, a, b) => { const n = Math.round(w / 18), s = w / n; return Array.from({ length: n }, (_, i) => p(`M${x + i * s} ${y}h${s}v20q${-s / 2} 12 ${-s} 0z`, i % 2 ? b : a, 'stroke-width="3"')).join(''); };
  const columns = (n, x, gap, h) => Array.from({ length: n }, (_, i) => r(x + i * gap, -h, 12, h, '#fff', 'stroke-width="3"')).join('');
  const temple = (w, h, n, f, roof) => box(w, h, f) + columns(n, -w / 2 + 12, (w - 36) / (n - 1), h) + door(0, 26, 48, DARK) + p(`M${-w / 2 - 14} ${-h}L0 ${-h - 44}L${w / 2 + 14} ${-h}z`, roof) + r(-w / 2 - 14, -8, w + 28, 10, '#e9e4d8');
  const flag = (x, y, f) => p(`M${x} ${y}v-46`) + p(`M${x} ${y - 46}h30l-8 9 8 9h-30z`, f, 'stroke-width="3"');
  const cottage = (wall, roof, dr, extra = '') => r(38, -118, 16, 34, '#b5523b') + box(140, 80, wall) + lines(140, 80, 4) + p('M-82 -78L-54 -120H54L82 -78z', roof) + win(-58, -62) + win(34, -62) + door(0, 26, 46, dr) + p('M-22 -46h44l-8 -13h-28z', roof, 'stroke-width="3"') + extra;
  const DRAW = {
    griffin: () => r(58, -168, 20, 44, '#b5523b') + box(200, 128, '#f6e7ad') + lines(200, 128, 8) + p('M-116 -126L-76 -176H76L116 -126z', '#8f4a33') + win(-80, -112, 32, 30) + win(-16, -112, 32, 30) + win(48, -112, 32, 30) + r(-86, -54, 52, 34, BLUE) + p('M-60 -54v34M-86 -37h52', 'none', 'stroke-width="2.5"') + door(6, 32, 56, '#d2161e') + c(15, -27, 2.5, '#ffd60a', 'stroke-width="2"') + p('M-22 -58h56l-11 -16h-34z', '#8f4a33') + r(44, -50, 48, 50, '#fff') + p('M44 -34h48M44 -18h48', 'none', 'stroke-width="2"'),
    quagmire: () => p('M-86 -84L70 -124V-104L-86 -66z', '#5d6b7a') + p('M-72 0V-70L60 -104V0z', '#f0a24a') + r(-60, -58, 46, 34, BLUE) + win(24, -80, 26, 30) + door(10, 26, 48, '#7a2c8f') + p('M78 0q-12 -54 2 -84', 'none', 'stroke-width="7"') + p('M80 -84q-30 -12 -38 10q18 -14 38 -10q30 -12 38 10q-18 -14 -38 -10q-4 -26 -26 -22q20 6 26 22q8 -24 26 -18q-18 4 -26 18z', '#3f8f3a', 'stroke-width="3"'),
    swanson: () => cottage('#cfe0ee', '#4a5f7a', '#2a5d9f', p('M-20 0L-84 0L-20 -13z', '#d9d9d9') + p('M-84 -18L-20 -31M-84 0v-18M-52 -7v-18', 'none', 'stroke-width="3"')),
    brown: () => cottage('#e9a08a', '#6b4a3a', '#2f7d4f'),
    herbert: () => box(112, 66, '#d5d9b4') + lines(112, 66, 3) + p('M-68 -64L0 -112L68 -64z', '#6d5c78') + c(0, -80, 9, BLUE, 'stroke-width="3"') + win(-44, -52, 22, 24) + win(24, -52, 22, 24) + door(0, 24, 42, '#8a5a34') + p('M-78 0v-22m14 22v-22m14 22v-22M-82 -14h40M78 0v-22m-14 22v-22m-14 22v-22M82 -14h-40', 'none', 'stroke="#fff" stroke-width="9"') + p('M-78 0v-22m14 22v-22m14 22v-22M-82 -14h40M78 0v-22m-14 22v-22m-14 22v-22M82 -14h-40', 'none', 'stroke-width="2"'),
    clam: () => box(168, 86, '#9c4a34') + p('M-84 -58h168M-84 -30h168', 'none', 'stroke-width="1.5" opacity=".3"') + r(-92, -100, 184, 18, '#5e2f16') + r(-70, -62, 44, 34, '#ffd98a') + r(28, -62, 44, 34, '#ffd98a') + p('M-48 -62v34M50 -62v34', 'none', 'stroke-width="2.5"') + door(0, 32, 54, '#2f6a3f') + r(-34, -146, 68, 46, '#ffd60a') + r(-14, -136, 22, 28, '#f39a1e', 'stroke-width="3"') + p('M8 -130q13 0 13 9t-13 9', 'none', 'stroke-width="4"') + p('M-18 -134q0 -9 9 -8q6 -6 12 0q10 -2 9 8z', '#fff', 'stroke-width="3"'),
    brewery: () => r(40, -150, 22, 66, '#8a3d2a') + r(36, -156, 30, 12, '#6d2f20') + box(120, 92, '#b5523b', -34) + lines(120, 92, 0) + [0, 1].map(i => r(30 + i * 34, -104, 32, 104, '#c9d2d8') + p(`M${30 + i * 34} -104q16 -22 32 0z`, '#e8eef1')).join('') + p('M-100 -92h132v-12h-132z', '#6d2f20') + wins(3, -84, -76, 36, 24, 24) + r(-84, -40, 42, 40, DARK) + p('M-84 -27h42M-84 -14h42', 'none', 'stroke="#8b7a70" stroke-width="2"') + c(-8, -20, 13, '#c98a3c') + p('M-21 -20h26', 'none', 'stroke-width="2.5"') + c(14, -12, 12, '#c98a3c'),
    toy: () => p('M-88 0V-74L-44 -108V-74L0 -108V-74L44 -108V0z', '#f2c84b') + r(44, -150, 24, 150, '#d2161e') + p('M44 -120h24M44 -90h24', 'none', 'stroke="#fff" stroke-width="9"') + wins(3, -76, -58, 40, 26, 24) + door(56, 0, 0, '#111') + r(-20, -28, 28, 28, '#2a5d9f') + r(74, -26, 26, 26, '#2f7d4f') + r(80, -50, 24, 24, '#ffd60a') + c(87, -13, 5, '#fff', 'stroke-width="2"'),
    news: () => p('M44 -112L58 -152L72 -112M50 -130h16', 'none', 'stroke-width="4"') + c(58, -154, 6, '#d2161e') + box(170, 112, '#d7dde4') + r(-85, -112, 170, 22, '#2a5d9f') + wins(4, -72, -78, 38, 28, 24) + r(-72, -40, 48, 40, BLUE) + door(6, 34, 42, DARK) + r(38, -40, 34, 24, BLUE) + p('M-66 -146q8 34 44 28z', '#fff') + p('M-46 -122l-6 12M-52 -128l18 -18', 'none', 'stroke-width="4"'),
    school: () => box(210, 78, '#c9694a') + lines(210, 78, 0) + r(-110, -88, 220, 12, '#e9e4d8') + box(64, 108, '#c9694a') + p('M-40 -106L0 -136L40 -106z', '#6b4a3a') + c(0, -88, 13, '#fff') + p('M0 -96v8h6', 'none', 'stroke-width="3"') + wins(2, -96, -62, 34) + wins(2, 40, -62, 34) + door(0, 36, 48, '#2a5d9f') + p('M0 -48v48', 'none', 'stroke-width="3"') + flag(92, -88, '#d2161e'),
    preschool: () => box(150, 70, '#ffd98a') + p('M-86 -68L-60 -104H60L86 -68z', '#2f9a8a') + c(-44, -38, 15, BLUE) + r(28, -53, 30, 30, BLUE) + p('M-11 0v-32a11 14 0 0 1 22 0v32z', '#d2161e') + r(-22, -128, 22, 24, '#d2161e') + r(0, -128, 22, 24, '#2a5d9f') + p('M-15 -152L0 -128H-22z', '#ffd60a', 'transform="translate(11 0)"'),
    hospital: () => box(120, 138, '#fff') + box(200, 74, '#eef3f6') + r(-26, -132, 52, 46, '#2a5d9f') + p('M-10 -122v26M10 -122v26M-10 -109h20', 'none', 'stroke="#fff" stroke-width="7"') + wins(2, -92, -58, 34, 24, 22) + wins(2, 36, -58, 34, 24, 22) + r(-24, -46, 48, 46, BLUE) + p('M0 -46v46', 'none', 'stroke-width="3"') + r(-36, -56, 72, 12, '#d2161e'),
    pharmacy: () => box(140, 92, '#efe3c8') + r(-76, -104, 152, 16, '#2f7d4f') + r(-58, -54, 58, 40, BLUE) + door(34, 30, 54, '#2f7d4f') + awning(-68, -84, 136, '#2f9a5a', '#fff') + `<g transform="translate(0 -122) rotate(-24)">${r(-32, -13, 64, 26, '#fff', 'rx="13"')}${p('M0 -13h19a13 13 0 0 1 0 26H0z', '#d2161e')}</g>`,
    market: () => box(196, 78, '#f4f0e4') + r(-104, -104, 208, 30, '#d2161e') + p('M-70 -89h140', 'none', 'stroke="#fff" stroke-width="8" stroke-dasharray="26 12"') + awning(-98, -74, 196, '#d2161e', '#fff') + r(-84, -40, 58, 34, BLUE) + r(26, -40, 58, 34, BLUE) + r(-20, -46, 40, 46, BLUE) + p('M0 -46v46', 'none', 'stroke-width="3"') + p('M66 -20h30l-6 14h-20zM60 -26h6', '#c9d2d8', 'stroke-width="3"') + c(74, 0, 3, '#111') + c(88, 0, 3, '#111'),
    mall: () => box(220, 72, '#e6c9a8') + r(-114, -82, 228, 14, '#8a5a34') + p('M-40 0V-104q40 -34 80 0V0z', BLUE) + p('M-14 0v-118M14 0v-118M-40 -78h80M-40 -44h80', 'none', 'stroke-width="2.5"') + r(-98, -50, 44, 34, '#ffd98a') + r(54, -50, 44, 34, '#ffd98a') + awning(-102, -60, 52, '#7a2c8f', '#fff') + awning(50, -60, 52, '#2a5d9f', '#fff') + r(-16, -34, 32, 34, '#fff') + p('M0 -34v34', 'none', 'stroke-width="3"'),
    church: () => p('M-10 -158h20M0 -168v20', 'none', 'stroke-width="5"') + p('M-26 -108L0 -154L26 -108z', '#5b6b7d') + r(-22, -110, 44, 110, '#fff') + p('M-84 0V-58L-22 -84V0zM84 0V-58L22 -84V0z', '#fff') + p('M-92 -54L-22 -86V-100L-92 -68zM92 -54L22 -86V-100L92 -68z', '#5b6b7d') + c(0, -84, 11, '#d2161e') + p('M0 -95v22M-11 -84h22', 'none', 'stroke-width="2.5"') + p('M-12 0v-38a12 14 0 0 1 24 0v38z', '#8a5a34') + p('M-60 -12v-24a9 11 0 0 1 18 0v24zM42 -12v-24a9 11 0 0 1 18 0v24z', '#f39a1e'),
    bowling: () => box(180, 66, '#3f8fa8') + r(-96, -78, 192, 16, '#ffd60a') + r(-74, -46, 50, 30, BLUE) + r(34, -46, 42, 30, BLUE) + door(4, 34, 46, '#d2161e') + p('M50 -80q-14 -22 -4 -42q6 -12 0 -22q-3 -16 12 -16t12 16q-6 10 0 22q10 20 -4 42z', '#fff') + p('M46 -128h24M47 -136h22', 'none', 'stroke="#d2161e" stroke-width="4"') + c(-50, -92, 14, '#111') + c(-54, -97, 2, '#fff', 'stroke="none"') + c(-47, -99, 2, '#fff', 'stroke="none"'),
    theater: () => box(150, 104, '#8f2440') + p('M-20 -104V-150q20 -20 40 0V-104z', '#ffd60a') + p('M0 -144l5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1z', '#d2161e', 'stroke-width="2.5"') + r(-88, -88, 176, 34, '#fff') + p('M-70 -76h110M-70 -65h80', 'none', 'stroke-width="5"') + Array.from({ length: 10 }, (_, i) => c(-79 + i * 17.5, -51, 5, '#ffd60a', 'stroke-width="2"')).join('') + r(-64, -40, 26, 32, '#ffd98a') + r(38, -40, 26, 32, '#ffd98a') + r(-22, -44, 44, 44, BLUE) + p('M0 -44v44', 'none', 'stroke-width="3"'),
    ballpark: () => p('M-96 -84V-150M96 -84V-150') + r(-116, -166, 40, 22, '#fff') + r(76, -166, 40, 22, '#fff') + `<ellipse cx="0" cy="-56" rx="112" ry="52" fill="#2f7d4f"/>` + p('M-112 -56a112 52 0 0 0 224 0v22a112 40 0 0 1 -224 0z', '#4d9e63') + p('M0 -20L-54 -56L0 -92L54 -56z', '#c98a3c', 'stroke-width="3"') + p('M0 -34L-30 -56L0 -78L30 -56z', '#7ac75a', 'stroke-width="2.5"') + [[0, -24], [48, -56], [0, -88], [-48, -56]].map(([x, y]) => r(x - 4, y - 4, 8, 8, '#fff', 'stroke-width="2"')).join(''),
    police: () => box(170, 92, '#aeb9c4') + r(-92, -104, 184, 16, '#2a4a7f') + p('M0 -146l24 8q0 32 -24 44q-24 -12 -24 -44z', '#ffd60a') + r(-70, -70, 34, 28, DARK) + r(38, -70, 34, 28, DARK) + p('M-61 -70v28M-53 -70v28M-45 -70v28M47 -70v28M55 -70v28M63 -70v28', 'none', 'stroke="#c9d2d8" stroke-width="3"') + door(0, 40, 54, '#2a4a7f') + p('M0 -54v54', 'none', 'stroke-width="3"') + r(-28, -64, 56, 10, '#fff'),
    court: () => temple(180, 78, 6, '#d9cdb4', '#efe6d2') + p('M0 -112v22M-16 -106h32M-22 -94q6 8 12 0zM10 -94q6 8 12 0z', 'none', 'stroke-width="3"'),
    cityhall: () => box(190, 66, '#f0e8d6') + r(-100, -76, 200, 12, '#fff') + box(76, 98, '#f0e8d6') + p('M-38 -98a38 40 0 0 1 76 0z', '#4aa08a') + p('M0 -138v-16') + c(0, -158, 5, '#ffd60a', 'stroke-width="3"') + c(0, -80, 12, '#fff') + p('M0 -87v7h5', 'none', 'stroke-width="3"') + wins(2, -86, -54, 26, 16, 34) + wins(2, 44, -54, 26, 16, 34) + door(0, 30, 48, '#8a5a34') + r(-42, -7, 84, 8, '#d9d9d9'),
    library: () => box(170, 80, '#c98f6a') + r(-92, -92, 184, 16, '#efe6d2') + [-60, 60].map(x => p(`M${x - 15} -16v-32a15 16 0 0 1 30 0v32z`, BLUE)).join('') + p('M-16 0v-40a16 16 0 0 1 32 0v40z', '#5e2f16') + p('M0 -98q-20 -14 -42 -6v-28q22 -8 42 6q20 -14 42 -6v28q-22 -8 -42 6zM0 -98v-28', '#fff'),
    museum: () => temple(200, 72, 5, '#cdb9d8', '#e8dcef') + r(-62, -60, 18, 40, '#d2161e', 'stroke-width="3"') + r(46, -60, 18, 40, '#d2161e', 'stroke-width="3"'),
    mansion: () => box(210, 92, '#e4d7be') + p('M-104 -90L-84 -128H84L104 -90z', '#5b6b7d') + [-92, 92].map(x => box(44, 118, '#efe6d2', x) + p(`M${x - 28} -116L${x} -160L${x + 28} -116z`, '#5b6b7d') + win(x - 10, -100, 20, 28)).join('') + wins(4, -60, -78, 32, 22, 26) + r(-34, -46, 68, 8, '#fff') + r(-32, -38, 8, 38, '#fff', 'stroke-width="3"') + r(24, -38, 8, 38, '#fff', 'stroke-width="3"') + door(0, 24, 36, '#5e2f16') + [-54, 54].map(x => c(x, -8, 13, '#3f8f3a')).join(''),
    zoo: () => p('M-86 0V-88h34V0zM86 0V-88h-34V0z', '#c98a3c') + p('M-86 -88v-22q86 -46 172 0v22q-86 -40 -172 0z', '#2f7d4f') + c(0, -106, 11, '#ffd60a', 'stroke-width="3"') + [[-14, -120], [-5, -127], [5, -127], [14, -120]].map(([x, y]) => c(x, y, 5, '#ffd60a', 'stroke-width="2.5"')).join('') + p('M-44 0v-48M-30 0v-56M-15 0v-60M0 0v-62M15 0v-60M30 0v-56M44 0v-48', 'none', 'stroke-width="4"') + [-104, 104].map(x => c(x, -14, 14, '#3f8f3a')).join(''),
    park: () => p('M-92 0L-74 -84L-56 0M4 0L-14 -84L-32 0M-74 -84h60', 'none', 'stroke-width="6"') + p('M-58 -82v56M-34 -82v56', 'none', 'stroke-width="2.5"') + r(-64, -28, 36, 7, '#d2161e', 'stroke-width="3"') + p('M36 0V-78M60 0V-78M36 -18h24M36 -36h24M36 -54h24', 'none', 'stroke-width="5"') + p('M30 -80h36q8 56 52 68v12q-58 -8 -64 -66h-24z', '#ffd60a'),
    airport: () => p('M-104 0V-56q90 -40 180 -10V0z', '#dfe7ec') + r(-92, -44, 140, 24, BLUE) + p('M-64 -44v24M-36 -44v24M-8 -44v24M20 -44v24', 'none', 'stroke-width="2.5"') + r(82, -112, 22, 112, '#eef3f6') + p('M70 -140h46l-8 30h-30z', BLUE) + r(66, -150, 54, 12, '#d2161e') + `<g transform="translate(-20 -124) rotate(-8)">${p('M-66 -4q0 -12 20 -12h78q24 2 32 14q-10 10 -32 10h-78q-20 0 -20 -12z', '#fff')}${p('M-60 -14l-16 -26h16l20 26z', '#d2161e')}${p('M-10 2l-24 30h16l34 -30z', '#c9d2d8')}${p('M-28 -6h50', 'none', 'stroke-width="4" stroke-dasharray="3 8"')}</g>`,
    cemetery: () => [[-66, 44, 40], [-14, 54, 44], [40, 42, 38]].map(([x, h, w]) => p(`M${x} 0v${-h + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V0z`, '#b9bfc6') + p(`M${x + 9} ${-h + 20}h${w - 18}M${x + 9} ${-h + 29}h${w - 18}`, 'none', 'stroke-width="2.5"')).join('') + p('M-92 0q4 -60 -8 -104M-98 -62l-22 -22M-96 -44l26 -24M-100 -104l-12 -20M-100 -100l14 -22', 'none', 'stroke="#5e4a3a" stroke-width="7"') + p('M-116 0h232', 'none', 'stroke="#3f8f3a" stroke-width="8"'),
    burger: () => box(180, 66, '#fff3b8') + r(-98, -80, 196, 18, '#d2161e') + awning(-90, -62, 180, '#ffd60a', '#fff') + r(-78, -36, 56, 24, BLUE) + r(26, -36, 50, 24, BLUE) + door(2, 28, 38, '#d2161e') + p('M0 -80v-16') + p('M-38 -118q0 -34 38 -34t38 34z', '#e0a04a') + r(-42, -118, 84, 8, '#5fae3c', 'stroke-width="3"') + r(-40, -110, 80, 9, '#6b3a1e', 'stroke-width="3"') + p('M-38 -101h76q0 14 -14 14h-48q-14 0 -14 -14z', '#e0a04a') + p('M-16 -136l5 -3M2 -142l5 3M18 -132l5 -3', 'none', 'stroke-width="3"'),
    pets: () => box(150, 74, '#c9b0e0') + awning(-80, -56, 160, '#2f7d4f', '#fff') + r(-62, -34, 46, 24, BLUE) + r(20, -34, 42, 24, BLUE) + door(2, 24, 34, '#2f7d4f') + c(0, -98, 13, '#8a5a34') + [[-19, -114], [-7, -123], [7, -123], [19, -114]].map(([x, y]) => c(x, y, 6, '#8a5a34', 'stroke-width="3"')).join(''),
    superstore: () => box(236, 92, '#5b7fae') + r(-124, -106, 248, 18, '#d2161e') + r(-70, -84, 140, 26, '#fff') + p('M-56 -71h112', 'none', 'stroke="#d2161e" stroke-width="8" stroke-dasharray="22 8"') + r(-34, -46, 68, 46, BLUE) + p('M0 -46v46M-34 -24h68', 'none', 'stroke-width="3"') + r(-106, -44, 54, 28, BLUE) + r(52, -44, 54, 28, BLUE),
    rink: () => box(190, 60, '#cfe0ee') + p('M-102 -58Q0 -150 102 -58z', '#2a5d9f') + r(-20, -48, 40, 48, BLUE) + p('M0 -48v48', 'none', 'stroke-width="3"') + wins(2, -82, -42, 28, 20, 22) + wins(2, 32, -42, 28, 20, 22) + p('M-22 -104v22h30l10 8h-40zM-20 -66h42', '#fff', 'stroke-width="3.5"'),
    records: () => box(130, 96, '#8f2440') + r(-70, -108, 140, 14, '#16161d') + awning(-66, -52, 132, '#16161d', '#ffd60a') + r(-54, -30, 42, 20, BLUE) + door(24, 26, 30, '#ffd60a') + c(0, -76, 17, '#16161d') + c(0, -76, 6, '#ffd60a', 'stroke-width="2"'),
    coffee: () => box(130, 90, '#a06b43') + r(-70, -102, 140, 14, '#5e2f16') + awning(-66, -52, 132, '#5e2f16', '#fff') + r(-54, -30, 42, 20, BLUE) + door(24, 26, 30, '#2f7d4f') + p('M-16 -84h28v16q0 8 -8 8h-12q-8 0 -8 -8zM12 -80q12 0 10 8t-12 6', '#fff', 'stroke-width="3"'),
    therapy: () => box(120, 118, '#b9c9b0') + r(-66, -130, 132, 14, '#6f8a64') + wins(3, -46, -104, 34, 22, 28) + wins(2, -46, -58, 68, 22, 28) + door(0, 28, 46, '#5e2f16') + r(-30, -66, 60, 12, '#fff', 'stroke-width="3"'),
    fuzzy: () => box(150, 78, '#5a2a6b') + r(-84, -92, 168, 16, '#16161d') + r(-46, -70, 92, 24, '#ff6fae') + p('M-32 -58h64', 'none', 'stroke="#fff" stroke-width="6" stroke-dasharray="14 7"') + door(0, 30, 40, '#16161d') + r(-62, -34, 28, 22, '#ff9fc8') + r(34, -34, 28, 22, '#ff9fc8') + p('M-26 -108q26 -36 52 0q-26 14 -52 0zM-14 -110l-4 -14M0 -112v-18M14 -110l4 -14', '#ff9fc8', 'stroke-width="3"'),
    fire: () => box(160, 86, '#c43a2e') + r(-88, -98, 176, 14, '#fff') + r(-68, -56, 58, 56, '#fff') + p('M-68 -42h58M-68 -28h58M-68 -14h58', 'none', 'stroke-width="2.5"') + r(6, -56, 58, 56, '#fff') + p('M6 -42h58M6 -28h58M6 -14h58', 'none', 'stroke-width="2.5"') + box(34, 132, '#a82f25', -2) + win(-12, -122, 20, 24) + c(-2, -80, 9, '#ffd60a', 'stroke-width="3"'),
    minimart: () => box(170, 66, '#f4f0e4') + r(-92, -82, 184, 20, '#2f7d4f') + p('M-60 -72h120', 'none', 'stroke="#fff" stroke-width="7" stroke-dasharray="18 9"') + r(-76, -48, 86, 32, BLUE) + p('M-47 -48v32M-18 -48v32', 'none', 'stroke-width="2.5"') + r(24, -50, 46, 50, BLUE) + p('M47 -50v50', 'none', 'stroke-width="3"') + r(-96, -20, 18, 20, '#d2161e', 'stroke-width="3"'),
    cheesie: () => box(180, 78, '#f39a1e') + p('M-98 -76L0 -124L98 -76z', '#7a2c8f') + p('M-30 -84l36 -20 24 20z', '#ffd60a') + c(-6, -90, 2.5, '#16161d', 'stroke="none"') + c(10, -88, 3, '#16161d', 'stroke="none"') + awning(-88, -60, 176, '#d2161e', '#fff') + r(-70, -36, 48, 24, BLUE) + r(26, -36, 48, 24, BLUE) + door(2, 28, 36, '#7a2c8f') + p('M-86 -78v-28M86 -78v-28') + c(-86, -114, 9, '#d2161e') + c(86, -114, 9, '#2a5d9f'),
    golf: () => `<ellipse cx="60" cy="-10" rx="78" ry="20" fill="#5fbf4a"/>` + box(150, 70, '#fff', -36) + p('M-120 -68L-90 -108H18L48 -68z', '#2f7d4f') + columns(5, -104, 31, 50) + r(-114, -56, 156, 8, '#fff') + door(-36, 26, 44, '#8a5a34') + p('M96 -8v-84') + p('M96 -92l-36 13l36 13z', '#d2161e') + c(76, -8, 5, '#fff', 'stroke-width="2.5"'),
    retire: () => box(190, 76, '#e8d3c0') + p('M-104 -74L-82 -108H82L104 -74z', '#6b8f8a') + wins(3, -86, -58, 26, 18, 26) + wins(3, 16, -58, 26, 18, 26) + door(0, 26, 42, '#6b8f8a') + p('M-26 -44h52l-10 -14h-32z', '#fff') + p('M-92 -4h52M-88 -4v-14h44v14', 'none', 'stroke="#8a5a34" stroke-width="5"'),
    funland: () => p('M34 0L62 -74L90 0', 'none', 'stroke-width="6"') + c(62, -78, 50, 'none', 'stroke="#16161d" stroke-width="9"') + c(62, -78, 50, 'none', 'stroke="#d2161e" stroke-width="5"') + p('M12 -78h100M62 -128v100M27 -113l70 70M97 -113l-70 70', 'none', 'stroke-width="2.5"') + [[62, -128], [97, -113], [112, -78], [97, -43], [62, -28], [27, -43], [12, -78], [27, -113]].map(([x, y], i) => c(x, y, 9, ['#ffd60a', '#55b4e6', '#5fae3c'][i % 3], 'stroke-width="3"')).join('') + p('M-104 0v-56h78v56z', '#fff') + p('M-91 0v-56M-65 0v-56M-39 0v-56', 'none', 'stroke="#d2161e" stroke-width="13"') + p('M-104 -56h78V0h-78z') + p('M-114 -54L-65 -100L-16 -54z', '#ffd60a') + p('M-65 -100v-18l18 7l-18 7', '#d2161e', 'stroke-width="3"') + p('M-76 0v-26a11 12 0 0 1 22 0v26z', '#16161d'),
    harbor: () => r(-128, -26, 150, 14, '#b57a45') + p('M-112 -12v34M-72 -12v34M-32 -12v34M8 -12v34', 'none', 'stroke-width="7"') + p('M-92 -26v-66', 'none') + p('M-132 -84q40 -44 80 0z', '#d2161e') + p('M-106 -86q2 -18 14 -21q12 3 14 21z', '#fff', 'stroke-width="3"') + p('M34 -8h88l-16 32h-58z', '#fff') + p('M38 0h80', 'none', 'stroke="#d2161e" stroke-width="7"') + p('M76 -8v-104') + p('M82 -106q38 40 40 88h-40zM70 -92q-26 36 -30 74h30z', '#ffd60a'),
  };
  // smaller places: a plain building of its kind with a picture on the roof board
  const ICON = {
    mail: () => r(-15, -10, 30, 20, '#fff') + p('M-15 -10L0 3L15 -10'), star: () => p('M0 -13l4 8.500 9.500 1.300-7 6.500 1.800 9.200L0 8l-8.300 4.500 1.800-9.200-7-6.500 9.500-1.300z', '#ffd60a'), bed: () => p('M-16 10v-20M-16 4h32v6') + r(-12, -4, 10, 8, '#fff') + r(-2, -3, 18, 7, '#d2161e'), book: () => p('M0 9q-8 -6 -16 -3v-16q8 -3 16 3q8 -6 16 -3v16q-8 -3 -16 3zM0 9v-16', '#fff'),
    apple: () => p('M0 -5q-13 -7 -13 5q2 13 13 11q11 2 13 -11q0 -12 -13 -5zM0 -5q0 -6 5 -8', '#d2161e'), fork: () => p('M-8 12v-24M-13 -12v7q5 5 10 0v-7M8 12v-24q7 4 5 13h-5'), sandwich: () => p('M-15 9L0 -12L15 9z', '#f0c9a0') + p('M-11 3h22', 'none', 'stroke="#3f8f3a" stroke-width="4"'), flower: () => p('M0 13v-14') + c(0, -5, 8, '#fff') + c(0, -5, 3, '#ffd60a'),
    paw: () => c(0, 5, 7, '#8a5a34') + c(-10, -3, 3.500, '#8a5a34') + c(-4, -9, 3.500, '#8a5a34') + c(4, -9, 3.500, '#8a5a34') + c(10, -3, 3.500, '#8a5a34'), cookie: () => c(0, 0, 13, '#d9a05b') + c(-5, -4, 2, DARK) + c(5, -2, 2, DARK) + c(-1, 6, 2, DARK), hat: () => p('M-17 7Q-8 -14 0 -10Q8 -14 17 7Q0 1 -17 7z', '#24457f'), note: () => p('M-5 9v-19l14 -3v18') + c(-9, 9, 4, DARK) + c(5, 5, 4, DARK),
    cat: () => p('M-12 11v-22l7 6h10l7 -6v22z', '#f0a24a') + c(-5, 1, 1.500, DARK) + c(5, 1, 1.500, DARK), cup: () => p('M-12 -7h20v11q0 6 -6 6h-8q-6 0 -6 -6zM8 -4q9 0 7 6q-1 4 -7 4', '#fff'), mic: () => p('M0 3v10M-7 13h14') + p('M-6 -8a6 6 0 0 1 12 0v6a6 6 0 0 1 -12 0z', '#aeb9c4'), mask: () => p('M-13 -10q13 5 26 0q2 19 -13 22q-15 -3 -13 -22z', '#fff') + p('M-7 -2h4M3 -2h4M-6 4q6 6 12 0'),
    tag: () => p('M-15 0L-6 -10H15V10H-6z', '#ffd60a') + c(-7, 0, 2, '#fff'), sword: () => p('M-11 11L10 -12') + p('M-12 3l9 8M11 11L-10 -12M12 3l-9 8'), moon: () => p('M5 -12a13 13 0 1 0 7 18a11 11 0 0 1 -7 -18z', '#ffd60a'), coin: () => c(0, 0, 13, '#ffd60a') + p('M5 -6q-10 -4 -10 1t10 5t-10 5M0 -10v20'),
    hammer: () => p('M0 13V-4') + r(-13, -12, 24, 9, '#aeb9c4'), mug: () => r(-11, -7, 17, 18, '#ffd60a') + p('M6 -3h7v10h-7') + p('M-12 -7q3 -7 9 -4q8 -3 10 4z', '#fff'), phone: () => r(-8, -13, 16, 26, '#16161d') + r(-5, -9, 10, 16, BLUE, 'stroke-width="1.5"'), sun: () => c(0, 0, 7, '#ffd60a') + p('M0 -14v3M0 14v-3M-14 0h3M14 0h-3M-10 -10l2 2M10 10l-2 -2M10 -10l-2 2M-10 10l2 -2'),
    rocket: () => p('M-6 8V-3Q0 -17 6 -3V8z', '#fff') + p('M-6 2l-6 9h24l-6 -9', 'none') + p('M-3 9l3 6l3 -6z', '#f0781e'), comb: () => p('M-14 -6h28v5h-28zM-12 -1v9M-7 -1v9M-2 -1v9M3 -1v9M8 -1v9M13 -1v9', '#8a5a34'), glove: () => p('M-8 12V3Q-14 -12 0 -12T12 -1T6 5V12z', '#d2161e') + p('M-8 7h14'), bars: () => p('M-11 -12v24M-4 -12v24M4 -12v24M11 -12v24M-14 -12h28M-14 12h28'),
    carrot: () => p('M-6 -5Q0 -9 6 -5L0 14z', '#f0781e') + p('M0 -6l-6 -7M0 -6v-9M0 -6l6 -7', 'none', 'stroke="#2f7d4f"'), film: () => r(-15, -10, 30, 20, '#16161d') + p('M-5 -5l10 5l-10 5z', '#fff', 'stroke="none"'), pancakes: () => p('M-15 10h30') + r(-12, 4, 24, 5, '#d9a05b') + r(-12, -1, 24, 5, '#d9a05b') + r(-12, -6, 24, 5, '#d9a05b') + r(-4, -11, 8, 5, '#ffd60a'), drop: () => p('M0 -13Q11 2 8 7A9 9 0 0 1 -8 7Q-11 2 0 -13z', BLUE),
    fish: () => p('M-14 0Q-2 -13 9 0L16 -7V7L9 0Q-2 13 -14 0z', '#f0a24a') + c(-7, -1, 1.500, DARK), record: () => c(0, 0, 13, '#16161d') + c(0, 0, 4, '#ef5f8f'), racket: () => p('M4 4l9 9') + c(-3, -3, 9, '#fff') + p('M-11 -3h16M-3 -11v16', 'none', 'stroke-width="1.5"'),
  };
  const board = (y, icon) => r(-25, y - 40, 50, 38, '#fff') + `<g transform="translate(0 ${y - 21})" stroke-width="2.6">${ICON[icon]()}</g>`;
  const KIND = {
    shop: (a, b) => box(150, 76, a) + r(-82, -90, 164, 16, b) + awning(-76, -50, 152, b, '#fff') + r(-62, -30, 60, 20, BLUE) + door(34, 28, 32, b) + '|-90', diner: (a, b) => box(172, 60, a) + r(-94, -74, 188, 16, b) + wins(3, -78, -46, 38, 28, 24) + door(56, 28, 40, b) + '|-74', hall: (a, b) => temple(166, 66, 6, a, b) + '|-108',
    block: (a, b) => box(136, 116, a) + r(-74, -128, 148, 14, b) + wins(3, -52, -104, 39, 26, 26) + wins(3, -52, -66, 39, 26, 26) + door(0, 28, 34, b) + '|-128', motel: (a, b) => box(204, 62, a) + r(-110, -76, 220, 16, b) + wins(2, -92, -46, 36, 26, 24) + wins(2, 30, -46, 36, 26, 24) + door(0, 34, 42, b) + '|-76', tower: (a, b) => box(96, 134, a) + r(-54, -146, 108, 14, b) + [0, 1, 2].map(i => wins(3, -38, -122 + i * 30, 27, 20, 20)).join('') + door(0, 28, 30, b) + '|-146',
    tents: (a, b) => [-52, 52].map(x => box(84, 44, '#fff', x) + p(`M${x - 50} -42L${x} -84L${x + 50} -42z`, a) + p(`M${x} -84L${x - 14} -42h28z`, b) + p(`M${x - 10} 0v-24h20v24z`, DARK)).join('') + '|-66', castle: (a, b) => box(130, 74, a) + [-74, 74].map(x => box(44, 104, a, x) + p(`M${x - 26} -102v-16h12v8h8v-8h12v8h8v-8h12v16z`, a) + r(x - 5, -80, 10, 22, DARK)).join('') + p('M-18 0v-30a18 18 0 0 1 36 0v30z', b) + '|-74',
    pool: (a, b) => box(110, 48, a, -46) + r(-108, -60, 124, 14, b) + wins(2, -92, -36, 34, 24, 20) + p('M24 0Q18 -26 60 -26T112 0Q70 14 24 0z', '#55b4e6') + p('M44 -10q6 -5 12 0t12 0', 'none', 'stroke="#fff"') + '|-60', chapel: (a, b) => box(140, 74, a) + p('M-82 -72L0 -112L82 -72z', b) + door(0, 30, 46, b) + win(-56, -54) + win(32, -54) + '|-100', prison: (a, b) => box(170, 80, a) + [-92, 92].map(x => box(34, 112, a, x) + r(x - 22, -124, 44, 14, b)).join('') + p('M-60 -62v26M-46 -62v26M-32 -62v26M32 -62v26M46 -62v26M60 -62v26') + door(0, 34, 46, b) + '|-80',
    cabin: (a, b) => box(130, 64, a) + lines(130, 64, 5) + p('M-80 -62L0 -106L80 -62z', b) + win(-50, -48) + win(26, -48) + door(0, 26, 40, DARK) + '|-94', flag: () => p('M0 0v-150', 'none', 'stroke-width="8"') + p('M4 -148h104l-14 34l14 34H4z', '#fff') + p('M4 -126h97M4 -102h97', 'none', 'stroke="#2f7fc1" stroke-width="9"') + '|',
    ship: () => p('M-118 -34H112L88 6H-92z', '#fff') + p('M-108 -18h210', 'none', 'stroke="#d2161e" stroke-width="7"') + r(-78, -62, 146, 28, '#fff') + wins(5, -68, -56, 28, 14, 14) + r(-50, -84, 92, 22, '#fff') + r(-26, -112, 20, 28, '#d2161e') + r(12, -112, 20, 28, '#d2161e') + p('M-134 10q12 -10 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0', 'none', 'stroke="#fff" stroke-width="5"') + c(4, -140, 13, 'none', 'stroke="#ffd60a" stroke-width="5"') + '|',
  };
  for (const [slug, s] of Object.entries(TOWN.MORE)) { SPOT[slug] = s; DRAW[slug] = () => { const [house, top] = KIND[s[5]](s[6], s[7]).split('|'); return house + (top ? board(+top, s[8]) : ''); }; }
  const art = slug => DRAW[slug] ? `<svg class="tm-art" viewBox="-135 -185 270 205" aria-hidden="true"><g stroke="#16161d" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${DRAW[slug]()}</g></svg>` : '';
  let app, root, clips, places, tip, over = '', city, home = 'griffin', cam;
  const words = s => s.split(' ').filter(Boolean);
  const read = () => {
    clips = new Map([...PLACE_CLIPS, ...CLIPS].map(c => [c[1], c]));
    places = new Map(TOWN.all.map(x => [x.slug, { ...x, eps: (x.eps || []).map(l => { const [c, say] = l.split('|'); return [app.byCode(c), say]; }), rooms: x.rooms.map(m => ({ ...m, clips: words(m.clips).map(id => clips.get(id)), stills: words(m.stills).map(app.byCode), notes: m.notes.map(find).filter(Boolean) })) }]));
  };
  const find = line => { // a note names an episode and the title of one of its entries
    const cut = line.indexOf('|'), ep = app.byCode(line.slice(0, cut)), name = line.slice(cut + 1); if (!ep) return;
    const c = ep.cuts.find(x => x.title === name), l = ep.lore.find(x => x.title === name), r = ep.refs.find(x => x.target === name);
    return c ? { ep, name, text: c.text, kind: 'Cutaway', href: app.cutHref(c) } : l ? { ep, name, text: l.text, kind: 'Lore' } : r && { ep, name, text: r.clue, kind: 'Reference' };
  };
  const sum = (x, k) => x.rooms.reduce((n, m) => n + m[k].length, 0);
  const vids = x => x.videos?.length || 0, watchable = x => sum(x, 'clips') + vids(x);
  const has = x => x.facts ? (n => n === 1 ? '1 story' : n + ' stories')(x.facts.length + sum(x, 'notes')) : [watchable(x) && app.plural(watchable(x), 'clip'), sum(x, 'stills') && app.plural(sum(x, 'stills'), 'picture'), sum(x, 'notes') && (sum(x, 'notes') === 1 ? '1 story' : sum(x, 'notes') + ' stories')].filter(Boolean).join(', ');

  const FIRST = 'griffin clam brewery school hospital airport mansion zoo harbor mall ballpark church market cityhall cemetery bowling toy preschool park pharmacy news police theater museum library court quagmire brown swanson herbert burger superstore golf funland cheesie minimart fire rink retire pets therapy coffee records fuzzy'.split(' '); // whose sign wins when two would overlap
  FIRST.push(...Object.keys(TOWN.MORE));
  const JUMP = { town: ['Whole town'], spooner: ['Spooner Street', 857, 1350, 620], downtown: ['Downtown', 1780, 1030, 900], shore: ['Waterfront', 2520, 1500, 1150] };
  const signs = new Map(), size = slug => SPOT[slug][3] || .55;
  const building = x => {
    const [px, py, name] = SPOT[x.slug], n = watchable(x), w = name.length * 11.2 + 26, tag = n ? 26 + String(n).length * 12 : 0, left = -(w + tag) / 2; signs.set(x.slug, w + tag);
    return `<a href="#town/${x.slug}" class="tm-b" data-slug="${x.slug}" aria-label="${app.esc(x.name)}: ${has(x)}" transform="translate(${px} ${py})"><g transform="scale(${size(x.slug)})"><g class="tm-in">${DRAW[x.slug]()}</g></g>
      <g class="tm-sign">${r(left, 6, w + tag, 34, '#fff')}<text x="${left + w / 2}" y="30">${app.esc(name)}</text>${n ? r(left + w, 6, tag, 34, '#d2161e') + p(`M${left + w + 8} 16v14l11 -7z`, '#fff', 'stroke="none"') + `<text x="${left + w + tag / 2 + 7}" y="30" class="tm-n">${n}</text>` : ''}</g></a>`;
  };
  const far = n => n < .1 ? 'under a tenth of a mile' : n.toFixed(1) + (n.toFixed(1) === '1.0' ? ' mile' : ' miles');
  const near = slug => { // how far a place is from the chosen starting point
    if (!SPOT[slug]) return places.get(slug).where; if (slug === 'ship-of-the-dead') return 'Only in Peter’s coma, so you cannot drive there'; if (slug === 'petoria') return 'The Griffins’ own yard, for one episode';
    if (slug === home) return 'You are measuring from here';
    if (SPOT[slug][4] && SPOT[slug][4] === SPOT[home][4]) return `Also on ${SPOT[slug][4]}, a short walk from ${named(home)}`;
    const t = city.trip(home, slug), m = Math.round(t.minutes); return `${far(t.miles)[0].toUpperCase() + far(t.miles).slice(1)} from ${named(home)}, about ${m} minute${m === 1 ? '' : 's'} by car`;
  };
  const named = slug => { const n = places.get(slug).name; return /^The /.test(n) ? 't' + n.slice(1) : n; };

  const drawList = () => {
    const rows = [...places.values()].filter(x => SPOT[x.slug]).map(x => [x, x.slug === home ? 0 : city.trip(home, x.slug).miles]).sort((a, b) => a[1] - b[1]);
    root.querySelector('.tm-list:not(.tm-out-list)').innerHTML = rows.map(([x]) => `<li><a href="#town/${x.slug}">${app.esc(x.name)}</a><span>${app.esc(near(x.slug))}</span><span>${has(x)}</span></li>`).join('');
    root.querySelector('.tm-out-list').innerHTML = TOWN.AWAY.flatMap(a => a.list.map(s => places.get(s))).map(x => `<li><a href="#town/${x.slug}">${app.esc(x.name)}</a><span>${app.esc(x.where)}</span><span>${has(x)}</span></li>`).join('');
    root.querySelector('.tm-far').textContent = `Nearest to ${named(home)} first`;
  };
  const drawMap = () => {
    city ||= makeCity(SPOT);
    const list = [...places.values()].filter(x => SPOT[x.slug]).sort((a, b) => SPOT[a.slug][1] - SPOT[b.slug][1]), road = n => city.roads.find(x => x.name === n).d;
    const street = (name, id, at) => `<path id="${id}" d="${road(name)}" fill="none" stroke="none"/><text class="tm-street" dy="4"><textPath href="#${id}" startOffset="${at}">${name}</textPath></text>`;
    root.innerHTML = `<div class="top"><h1>The town of Quahog</h1><p>Pick a building to see what happened there. The red tag counts its clips.</p><div class="tm-tools"><label>Measure distances from<select id="tm-home">${[...places.values()].filter(x => SPOT[x.slug] && x.slug !== 'ship-of-the-dead').sort((a, b) => a.name.localeCompare(b.name)).map(x => `<option value="${x.slug}"${x.slug === home ? ' selected' : ''}>${app.esc(x.name)}</option>`).join('')}</select></label><div class="tm-jump" role="group" aria-label="Go to an area">${Object.entries(JUMP).map(([k, [n]]) => `<button class="btn" data-jump="${k}">${n}</button>`).join('')}<button class="btn" data-list>List of places</button></div></div></div>
      <div class="tm-city" tabindex="0" role="region" aria-label="Map of Quahog. Drag to move, or use the arrow keys. The mouse wheel, plus, and minus zoom."><svg role="group" aria-label="${list.length} places in Quahog, and road signs to ${places.size - list.length} more"><g stroke="#16161d" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><g aria-hidden="true">${city.ground}
        ${street('Spooner Street', 'tm-spooner', '6%')}${street('McFar Lane', 'tm-macfar', '30%')}${street('Hillside Dr.', 'tm-hillside', '14%')}${street('Westwood Tr.', 'tm-westwood', '60%')}${street('Forker Lane', 'tm-forker', '12%')}<g class="tm-area"><text x="2960" y="1240">The bay</text><text x="705" y="600">Lake Quahog</text></g><path class="tm-route" fill="none"/></g>${list.map(building).join('')}${TOWN.AWAY.map(a => { const w = a.sign.length * 11.5 + 78; return `<a href="#town/${a.slug}" class="tm-exit" aria-label="${app.esc(a.name)}: ${app.plural(a.list.length, 'place')} not on the map" transform="translate(${a.x} ${a.y})"><g>${r(-w / 2, -24, w, 44, '#17632c')}<text x="-17" y="6">${a.sign}</text>${r(w / 2 - 38, -24, 38, 44, '#fff')}<text x="${w / 2 - 19}" y="6" class="tm-k">${a.list.length}</text></g></a>`; }).join('')}</g></svg>
        <div class="tm-zoom"><button data-zoom="1.5" aria-label="Zoom in">+</button><button data-zoom="0.667" aria-label="Zoom out">−</button></div><div class="tm-scale" aria-hidden="true"><b></b><i></i></div><div class="tm-north" aria-hidden="true"><i></i>N</div><div class="tm-tip" hidden></div></div>
      <div class="body"><h2 id="tm-all" tabindex="-1">All ${list.length} places in town</h2><p class="tm-far"></p><nav class="canon-nav tm-skip" aria-label="Jump down the list">${TOWN.AWAY.map(a => `<button type="button" class="btn" data-skip="${a.list.find(s => places.has(s))}">${app.esc(a.name)}</button>`).join('')}</nav><ul class="tm-list"></ul><h2 class="sec">${places.size - list.length} more places</h2><p class="tm-note">These are out of town, or the show never says where in Quahog they are. The green road signs at the edges of the map lead to them.</p><ul class="tm-list tm-out-list"></ul>
      <details class="tm-how"><summary>How we placed things</summary><ul class="facts"><li><p>The wider town follows the map in Family Guy Online, the browser game from 2012. It puts downtown close to Spooner Street, Lake Quahog to the north, the stadium past downtown, and the ocean past that. The game had the ocean on the west. We flipped the town so the bay is on the east, because the Providence buildings behind the Griffin house suggest that Quahog sits west of the city, across from Narragansett Bay. Its Spooner Street map also shows the church, preschool, and high school. The road to Providence leaves from the north.</p></li><li><p>Spooner Street follows a street map seen in the show. The Griffins are at 31, on the north side between lots 33 and 29, with McFar Lane behind the houses across the street and Hillside Drive and Westwood at either end. Herbert is at 35, so we put Joe at 33 and Quagmire at 29. Cleveland lives across the street. Forker Lane is a cross street that this map leaves out, so we guessed at its spot.</p></li><li><p>The show has never kept to one layout, so everything else, including spots like McBurgertown and all the smaller shops, is our own best guess, including every distance. The map uses one scale throughout, but the buildings are drawn larger than life so you can see them.</p></li></ul></details></div>`;
    tip = root.querySelector('.tm-tip'); over = ''; drawList(); watchMap(root.querySelector('.tm-city'));
    root.querySelector('.tm-skip').onclick = e => { const b = e.target.closest('[data-skip]'), a = b && root.querySelector(`.tm-out-list a[href="#town/${b.dataset.skip}"]`); if (a) { a.focus({ preventScroll: true }); a.closest('li').scrollIntoView({ block: 'start' }); } };
  };

  // ---- moving around ----
  let pane, svg, move = 0, due = 0;
  const limits = () => { const a = pane.clientWidth / pane.clientHeight; return { a, max: Math.min(city.W, city.H * a), min: 330 * Math.min(1, pane.clientWidth / 700) }; };
  const look = c => {
    if (!pane?.clientWidth) return; // left the map while it was still moving
    const { a, max, min } = limits(), w = Math.max(min, Math.min(max, c.w)), h = w / a, mx = Math.min(300, w * .12), my = mx / a, x = Math.max(-mx, Math.min(city.W - w + mx, c.cx - w / 2)), y = Math.max(-my, Math.min(city.H - h + my, c.cy - h / 2)); // a little room past the edge, so even the whole town can be pulled around
    cam = { cx: x + w / 2, cy: y + h / 2, w }; const k = pane.clientWidth / w, s = (pane.clientWidth < 700 ? 16 : 15) / 21 / k;
    svg.setAttribute('viewBox', `${x} ${y} ${w} ${h}`); svg.style.setProperty('--s', s); svg.style.setProperty('--px', 1 / k); pane.classList.toggle('close', k > .85);
    const kept = []; for (const slug of FIRST) { // hide signs that would sit on top of a more important one
      const [px, py] = SPOT[slug], W2 = signs.get(slug) * s / 2 + 3 / k, q = [px - W2, py + 4 * s, px + W2, py + 42 * s], hit = slug !== 'griffin' && (kept.some(o => q[0] < o[2] && q[2] > o[0] && q[1] < o[3] && q[3] > o[1]) || FIRST.some(o => { const [x, y] = SPOT[o], z = size(o); return o !== slug && q[0] < x + 72 * z && q[2] > x - 72 * z && q[1] < y - 4 && q[3] > y - 120 * z; }));
      if (!hit) kept.push(q); svg.querySelector(`[data-slug="${slug}"]`).classList.toggle('quiet', hit);
    }
    const mile = [2, 1, .5, .25, .1].find(m => m * city.MILE * k < 190) || .1; pane.querySelector('.tm-scale b').textContent = { 2: '2 miles', 1: '1 mile', .5: 'Half a mile', .25: 'Quarter mile', .1: '500 feet' }[mile];
    pane.querySelector('.tm-scale i').style.width = (mile === .1 ? 500 / 5280 : mile) * city.MILE * k + 'px';
  };
  const soon = c => { cam = c; due ||= requestAnimationFrame(() => { due = 0; if (pane?.isConnected) look(cam); }); }; // one redraw a frame, however fast the pointer moves
  const fly = c => {
    hide(); cancelAnimationFrame(move); if (app.calm.matches) return look(c);
    const { max, min } = limits(), a = cam, b = { ...c, w: Math.max(min, Math.min(max, c.w)) }, t0 = performance.now();
    const step = t => { const n = Math.min(1, (t - t0) / 420), e = 1 - (1 - n) ** 3; look({ cx: a.cx + (b.cx - a.cx) * e, cy: a.cy + (b.cy - a.cy) * e, w: a.w * (b.w / a.w) ** e }); if (n < 1) move = requestAnimationFrame(step); }; move = requestAnimationFrame(step);
  };
  const zoom = (by, px = pane.clientWidth / 2, py = pane.clientHeight / 2, now) => { // keeps the spot under the pointer in place
    const { max, min } = limits(), w = Math.max(min, Math.min(max, cam.w / by)), k = cam.w / pane.clientWidth, dx = (px - pane.clientWidth / 2) * k, dy = (py - pane.clientHeight / 2) * k, f = 1 - w / cam.w;
    if (now) { hide(); cancelAnimationFrame(move); }
    (now ? soon : fly)({ cx: cam.cx + dx * f, cy: cam.cy + dy * f, w });
  };
  const at = e => { const b = pane.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  let rolled = -1e9; addEventListener('scroll', () => { rolled = performance.now(); }, { passive: true });
  const watchMap = el => {
    pane = el; svg = el.querySelector('svg'); const down = new Map(); let gone = 0, gap = 0;
    look(cam || (pane.clientWidth < 700 ? { cx: 2300, cy: 1300, w: 900 } : { cx: 1500, cy: 1130, w: 2300 }));
    new ResizeObserver(() => { if (el.isConnected && el.clientWidth) { hide(); look(cam); } }).observe(el);
    svg.addEventListener('pointerdown', e => { if (e.button) return; if (!down.size) gone = 0; down.set(e.pointerId, at(e)); gap = 0; });
    svg.addEventListener('pointermove', e => {
      const was = down.get(e.pointerId); if (!was) return; const now = at(e), k = cam.w / pane.clientWidth;
      if (down.size === 1) { gone += Math.hypot(now[0] - was[0], now[1] - was[1]); if (gone > 6 && !svg.hasPointerCapture(e.pointerId)) { svg.setPointerCapture(e.pointerId); el.classList.add('held'); hide(); } if (gone > 6) { cancelAnimationFrame(move); soon({ ...cam, cx: cam.cx - (now[0] - was[0]) * k, cy: cam.cy - (now[1] - was[1]) * k }); } down.set(e.pointerId, now); }
      else { down.set(e.pointerId, now); const [a, b] = [...down.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (gap) zoom(d / gap, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, true); gap = d; gone = 99; }
    });
    const up = e => { down.delete(e.pointerId); gap = 0; if (!down.size) el.classList.remove('held'); };
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => svg.addEventListener(n, up));
    svg.addEventListener('click', e => { if (gone > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
    svg.addEventListener('dragstart', e => e.preventDefault());
    svg.addEventListener('dblclick', e => { if (!e.target.closest('.tm-b')) zoom(1.8, ...at(e)); });
    // The wheel zooms. Once the whole town shows, scrolling down moves the page again, and a page already on the move is not caught by the map.
    el.addEventListener('wheel', e => {
      const pinch = e.ctrlKey || e.metaKey, d = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1); if (!pinch && (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.timeStamp - rolled < 200 || (d > 0 && cam.w >= limits().max - 1))) return;
      e.preventDefault(); zoom(Math.exp(-Math.max(-120, Math.min(120, d)) / (pinch && Math.abs(d) < 40 ? 90 : 420)), ...at(e), true);
    }, { passive: false });
    el.addEventListener('keydown', e => {
      const n = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (n) { e.preventDefault(); fly({ ...cam, cx: cam.cx + n[0] * cam.w / 5, cy: cam.cy + n[1] * cam.w / 7 }); } else if (e.key === '+' || e.key === '=') zoom(1.5); else if (e.key === '-') zoom(.667);
    });
    el.querySelector('.tm-zoom').onclick = e => { const b = e.target.closest('button'); if (b) zoom(+b.dataset.zoom); };
    root.querySelector('.tm-jump').onclick = e => { if (e.target.closest('[data-list]')) { const t = root.querySelector('#tm-all'); t.focus({ preventScroll: true }); t.scrollIntoView({ block: 'start' }); return; } const j = JUMP[e.target.closest('button')?.dataset.jump]; if (j) fly(j[1] ? { cx: j[1], cy: j[2], w: j[3] * Math.min(1, Math.max(.6, pane.clientWidth / 1100)) } : { cx: 1600, cy: 1080, w: 9999 }); };
    root.querySelector('#tm-home').onchange = e => { home = e.target.value; hide(); drawList(); aloud(root.querySelector('.tm-far').textContent); };
  };

  const hide = () => { over = ''; root?.querySelector('.tm-route')?.removeAttribute('d'); if (tip) { tip.hidden = true; tip.innerHTML = ''; } };
  const peek = a => {
    const slug = a.dataset.slug; if (slug === over || pane.classList.contains('held')) return; over = slug;
    const x = places.get(slug), all = x.rooms.flatMap(m => m.clips), c = all[Math.floor(Math.random() * all.length)], ep = x.rooms.flatMap(m => m.stills)[0] || (x.facts && x.facts.flatMap(f => f.eps).map(app.byCode).find(e => e && app.scene(e))), [px, py] = SPOT[slug];
    if (slug === home || slug === 'ship-of-the-dead') root.querySelector('.tm-route').removeAttribute('d'); else root.querySelector('.tm-route').setAttribute('d', city.trip(home, slug).line);
    if (!a.matches(':focus')) a.parentNode.append(a); // in front of its neighbors
    if (pane.clientWidth < 700) return;
    tip.innerHTML = `${c ? app.reel(c) : ep ? `<div class="clip">${app.scene(ep)}</div>` : ''}<div><b>${app.esc(x.name)}</b><p class="tm-has">${app.esc(near(slug))}</p><p>${c ? app.esc(c[2]) + '.' : app.esc(x.say)}</p><p>${has(x)}</p></div>`;
    tip.hidden = false; if (c) app.run(tip.querySelector('.vid'));
    const k = pane.clientWidth / cam.w, h = pane.clientHeight, sx = (px - cam.cx) * k + pane.clientWidth / 2, sy = (py - cam.cy) * k + h / 2, gap = Math.max(118 * size(slug) * k, signs.get(slug) * .36) + 16, away = SPOT[home][0] < px, right = away ? sx + gap + tip.offsetWidth < pane.clientWidth - 8 : sx - gap - tip.offsetWidth < 8; // beside the route, not over it
    tip.style.left = Math.max(8, Math.min(pane.clientWidth - tip.offsetWidth - 8, right ? sx + gap : sx - gap - tip.offsetWidth)) + 'px'; tip.style.top = Math.max(8, Math.min(h - tip.offsetHeight - 8, sy - 40 * k - tip.offsetHeight / 2)) + 'px';
  };
  const reach = a => { // brings a place picked by keyboard into view
    const [x, y] = SPOT[a.dataset.slug] || (o => [o.x, o.y])(TOWN.AWAY.find(o => a.getAttribute('href') === '#town/' + o.slug)), w = cam.w / 2 * .85, h = w * pane.clientHeight / pane.clientWidth; pane.scrollTo(0, 0); cancelAnimationFrame(move);
    if (Math.abs(x - cam.cx) > w || Math.abs(y - cam.cy) > h) look({ ...cam, cx: x, cy: y });
  };

  // longer scenes stay a picture until somebody presses play, so nothing loads from YouTube's player before that
  const longer = (x, below) => vids(x) ? `<h2 class="${below ? 'sec' : ''}">Longer scenes</h2><ul class="tm-long">${x.videos.map(([id, say, code], n) => { const ep = code && app.byCode(code); return `<li><button data-video="${n}" aria-label="Play: ${app.esc(say)}"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy"></button><p>${app.esc(say)}.${ep ? ` <a href="${app.epHref(ep)}">${app.esc(app.code(ep))}: ${app.esc(ep.title)}</a>` : ''}</p></li>`; }).join('')}</ul><p class="via">Longer scenes play from the show's official YouTube channels, <a href="https://www.youtube.com/@FamilyGuyFOX">Family Guy</a> and <a href="https://www.youtube.com/@AniDom">AniDom</a>.</p>` : '';
  // the smaller places: what happened there, one picture for each episode
  const told = x => { if (!x.facts) return ''; const by = new Map(); for (const f of x.facts) { const k = f.eps[0] || ''; by.has(k) ? by.get(k).push(f.text) : by.set(k, [f.text]); }
    return `<h2>What happens there</h2><p class="via">These photos are from the episodes, not always from this place.</p><ul class="shots wide tm-told">${[...by].map(([k, l]) => { const e = app.byCode(k); return `<li>${e ? `<a class="tm-still" href="${app.epHref(e)}">${app.scene(e) || art(x.slug)}<b>${app.esc(app.code(e))}</b> ${app.esc(e.title)}</a>` : art(x.slug)}<ul class="tm-facts">${l.map(s => `<li>${app.esc(s)}</li>`).join('')}</ul></li>`; }).join('')}</ul>`; };
  // how a place ties into the rest of the site: characters, storylines, and running gags
  const ties = x => {
    const who = TOWN.who(x, app.people).slice(0, 12), codes = new Set(TOWN.codes(x)), arcs = ARCS.map(a => [a, new Set(a.beats.filter(b => codes.has(b.ep)).map(b => b.ep)).size]).filter(o => o[1]).sort((a, b) => b[1] - a[1]).slice(0, 8);
    const n = new Map(); for (const k of codes) for (const o of app.gagsIn.get(app.byCode(k)) || []) n.set(o.g, (n.get(o.g) || 0) + 1); const gags = [...n].sort((a, b) => b[1] - a[1]).slice(0, 10);
    const chips = (l, href, name) => `<ul class="tm-chips">${l.map(([o, k]) => `<li><a href="${href(o)}">${app.esc(name(o))}${k > 1 ? ` <span>${k}</span>` : ''}</a></li>`).join('')}</ul>`;
    return (who.length ? `<h2 class="sec">Who turns up here</h2><ul class="tm-who">${who.map(([p]) => `<li><a href="#who/${p.slug}"><span>${app.faceOf(p.slug) || app.esc(p.name.replace(/^(The|Dr\.) /, '').split(/[\s-]+/).map(w => w[0]).slice(0, 2).join(''))}</span>${app.esc(p.name)}</a></li>`).join('')}</ul>` : '')
      + (arcs.length ? `<h2 class="sec">Storylines and themes in these episodes</h2>${chips(arcs, a => '#story/' + a.id, a => a.name)}` : '') + (gags.length ? `<h2 class="sec">Running gags in these episodes</h2>${chips(gags, g => '#gags/' + g.i, g => g.name)}` : '');
  };
  const drawAway = a => {
    root.innerHTML = `<div class="top"><p class="tm-back"><a href="#town">Back to the map</a></p><h1>${app.esc(a.name)}</h1><p>${app.esc(a.say)}</p></div><div class="body"><ul class="shots">${(used => a.list.map(s => places.get(s)).map(x => { const l = x.facts.flatMap(f => f.eps).map(app.byCode).filter(e => e && app.scene(e)), e = l.find(e => !used.has(e)) || l[0]; used.add(e); return `<li><a class="tm-still" href="#town/${x.slug}">${e ? app.scene(e) : ''}${app.esc(x.name)}</a><p>${app.esc(x.say)}</p><p class="meta">${app.esc(x.where)}</p></li>`; }).join(''))(new Set())}</ul><div class="turn">${TOWN.AWAY.filter(o => o !== a).map(o => `<a href="#town/${o.slug}">${app.esc(o.name)}</a>`).join('')}</div></div>`;
  };
  const drawPlace = (slug, sub) => {
    const x = places.get(slug), ORDER = TOWN.all, i = ORDER.findIndex(q => q.slug === slug), out0 = TOWN.awayOf(slug), id = m => m.name.toLowerCase().replace(/[^a-z]+/g, '-'), many = x.rooms.length > 1;
    const prev = ORDER[(i || ORDER.length) - 1], next = ORDER[(i + 1) % ORDER.length];
    let room = x.rooms.find(m => many && id(m) === sub) || x.rooms[0];
    root.innerHTML = `<div class="top"><p class="tm-back"><a href="#town">Back to the map</a></p><h1>${app.esc(x.name)}</h1><p>${app.esc(x.say)}</p>${out0 ? `<p class="meta">${app.esc(x.where)}. <a href="#town/${out0.slug}">${app.esc(out0.name)}</a></p>` : ''}</div>
      <div class="body">${many ? `<div class="tabs tm-rooms" role="group" aria-label="Rooms">${x.rooms.map(m => `<button data-room="${id(m)}">${app.esc(m.name)}</button>`).join('')}</div>` : ''}<div class="tm-room"></div>${ties(TOWN.by.get(slug))}
      <div class="turn"><a href="#town/${prev.slug}">Previous: ${app.esc(prev.name)}</a><a href="#town/${next.slug}">Next: ${app.esc(next.name)}</a></div></div>`;
    const out = root.querySelector('.tm-room');
    const show = m => {
      room = m; root.querySelectorAll('[data-room]').forEach(b => b.setAttribute('aria-pressed', b.dataset.room === id(m)));
      out.innerHTML = `${m.clips.length ? `<div class="tm-watch"><div class="tm-main"><div class="tm-play"></div><p class="tm-cap" aria-live="polite"></p></div>${m.clips.length > 1 ? `<ul class="tm-thumbs">${m.clips.map((c, n) => `<li><button data-n="${n}" aria-label="Watch: ${app.esc(c[2])}">${app.still(c)}</button></li>`).join('')}</ul>` : ''}</div><p class="via">Clips from the verified GIPHY accounts of <a href="https://giphy.com/family-guy">Family Guy</a>, <a href="https://giphy.com/foxtv">FOX TV</a>, and <a href="https://giphy.com/anidom">AniDom</a></p>` : ''}
        ${told(x)}${longer(x, m.clips.length)}${m.stills.length ? `<h2 class="${m.clips.length || vids(x) ? 'sec' : ''}">Episodes with a scene here</h2><ul class="shots">${m.stills.map(e => `<li><a class="tm-still" href="${app.epHref(e)}">${app.scene(e)}<b>${app.esc(app.code(e))}</b> ${app.esc(e.title)}</a></li>`).join('')}</ul>` : ''}
        ${x.eps.length ? `<h2 class="${m.clips.length || vids(x) || m.stills.length ? 'sec' : ''}">Episodes that come here</h2><p class="via">These photos are from the episodes, but not from this place.${watchable(x) ? '' : ` We haven't found an official clip from here yet.`}</p><ul class="shots">${x.eps.map(([e, say]) => `<li><a class="tm-still" href="${app.epHref(e)}">${app.scene(e)}<b>${app.esc(app.code(e))}</b> ${app.esc(e.title)}</a><p>${app.esc(say)}.</p></li>`).join('')}</ul>` : ''}
        ${m.notes.length ? `<h2 class="${m.clips.length || vids(x) || m.stills.length || x.eps.length || x.facts ? 'sec' : ''}">Stories and trivia from here</h2>${app.longList(m.notes.map(q => `<li><h3>${q.href ? `<a href="${q.href}">${app.esc(q.name)}</a>` : app.esc(q.name)}</h3><p>${app.esc(q.text)}</p><p class="meta"><span class="kind">${q.kind}</span>, <a href="${app.epHref(q.ep)}">${app.esc(app.code(q.ep))}: ${app.esc(q.ep.title)}</a></p></li>`))}` : ''}`;
      if (m.clips.length) watch(0);
    };
    const watch = n => {
      const c = room.clips[n], ep = c[3] && app.byCode(c[3]), pane = out.querySelector('.tm-play'); pane.innerHTML = app.reel(c);
      out.querySelector('.tm-cap').innerHTML = `${app.esc(c[2])}.${ep ? ` <a href="${app.epHref(ep)}">${app.esc(app.code(ep))}: ${app.esc(ep.title)}</a>` : ''}`;
      out.querySelectorAll('[data-n]').forEach(b => b.toggleAttribute('aria-current', +b.dataset.n === n)); app.run(pane.querySelector('.vid'));
    };
    root.querySelector('.body').onclick = e => {
      const b = e.target.closest('.tm-thumbs [data-n]'), t = e.target.closest('[data-room]'), v = e.target.closest('[data-video]');
      if (v) { const [id, say, , at = 0] = x.videos[v.dataset.video], li = v.parentNode; out.querySelector('.tm-play video')?.pause(); v.outerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&start=${at}" title="${app.esc(say)}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`; li.querySelector('iframe').focus({ preventScroll: true }); }
      if (b) { watch(+b.dataset.n); const v = out.querySelector('.tm-play'); if (v.getBoundingClientRect().top < 0) v.scrollIntoView({ block: 'start' }); }
      if (t) { show(x.rooms.find(m => id(m) === t.dataset.room)); history.replaceState(null, '', `#town/${slug}/${t.dataset.room}`); }
    };
    show(room);
  };

  const start = () => {
    read(); root = document.getElementById('v-town');
    root.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const a = e.target.closest('.tm-b'); if (a) peek(a); else if (over) hide(); });
    root.addEventListener('pointerleave', hide);
    root.addEventListener('focusin', e => { const out = e.target.closest('.tm-exit'); if (out?.matches(':focus-visible')) reach(out); const a = e.target.closest('.tm-b'); if (a?.matches(':focus-visible')) { if (over !== a.dataset.slug) { reach(a); peek(a); } } else if (over) hide(); });
    addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
  };
  const draw = (slug, sub, tools) => { if (!app) { app = tools; start(); } tip = pane = null; const away = TOWN.AWAY.find(a => a.slug === slug); if (away) drawAway(away); else if (places.has(slug)) drawPlace(slug, sub); else drawMap(); };
  draw.art = art; return draw;
})();
