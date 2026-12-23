// The map of Quahog. The town, its streets, and its buildings are original drawings, and the layout is ours.
// Hover over a place for a clip; open it for everything filmed or remembered there. Data is in data/places.js.
const drawTown = (() => {
  // slug: [x, y of the front step, short name for the sign]
  const SPOT = {
    mansion: [160, 205, 'Pewterschmidts'], museum: [425, 205, 'Museum'], library: [665, 190, 'Library'], cemetery: [905, 200, 'Cemetery'], zoo: [1140, 195, 'Zoo'], airport: [1420, 205, 'Airport'],
    church: [135, 420, 'Church'], school: [400, 425, 'High school'], preschool: [660, 410, 'Preschool'], cityhall: [905, 420, 'City Hall'], court: [1160, 415, 'Courthouse'], police: [1425, 420, 'Police'],
    herbert: [130, 645, 'Herbert'], brown: [370, 650, 'Cleveland'], griffin: [665, 660, 'The Griffins'], swanson: [955, 650, 'The Swansons'], quagmire: [1195, 645, 'Quagmire'], park: [1440, 645, 'Park'],
    market: [150, 865, 'Stop N Shop'], mall: [405, 870, 'Mall'], pharmacy: [660, 860, 'Goldman’s'], clam: [905, 870, 'Drunken Clam'], bowling: [1155, 865, 'Bowling'], theater: [1400, 865, 'Movies'],
    toy: [150, 1085, 'Toy factory'], brewery: [410, 1090, 'Brewery'], hospital: [670, 1085, 'Hospital'], news: [915, 1090, 'Quahog 5'], ballpark: [1165, 1085, 'Ballpark'], harbor: [1450, 1075, 'Waterfront'],
  };
  const W = 1600, H = 1180, BLUE = '#bfe6fa', DARK = '#3a2a22';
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
  const home = (wall, roof, dr, extra = '') => r(38, -118, 16, 34, '#b5523b') + box(140, 80, wall) + lines(140, 80, 4) + p('M-82 -78L-54 -120H54L82 -78z', roof) + win(-58, -62) + win(34, -62) + door(0, 26, 46, dr) + p('M-22 -46h44l-8 -13h-28z', roof, 'stroke-width="3"') + extra;
  const DRAW = {
    griffin: () => r(58, -168, 20, 44, '#b5523b') + box(200, 128, '#f6e7ad') + lines(200, 128, 8) + p('M-116 -126L-76 -176H76L116 -126z', '#8f4a33') + win(-80, -112, 32, 30) + win(-16, -112, 32, 30) + win(48, -112, 32, 30) + r(-86, -54, 52, 34, BLUE) + p('M-60 -54v34M-86 -37h52', 'none', 'stroke-width="2.5"') + door(6, 32, 56, '#d2161e') + c(15, -27, 2.5, '#ffd60a', 'stroke-width="2"') + p('M-22 -58h56l-11 -16h-34z', '#8f4a33') + r(44, -50, 48, 50, '#fff') + p('M44 -34h48M44 -18h48', 'none', 'stroke-width="2"'),
    quagmire: () => p('M-86 -84L70 -124V-104L-86 -66z', '#5d6b7a') + p('M-72 0V-70L60 -104V0z', '#f0a24a') + r(-60, -58, 46, 34, BLUE) + win(24, -80, 26, 30) + door(10, 26, 48, '#7a2c8f') + p('M78 0q-12 -54 2 -84', 'none', 'stroke-width="7"') + p('M80 -84q-30 -12 -38 10q18 -14 38 -10q30 -12 38 10q-18 -14 -38 -10q-4 -26 -26 -22q20 6 26 22q8 -24 26 -18q-18 4 -26 18z', '#3f8f3a', 'stroke-width="3"'),
    swanson: () => home('#cfe0ee', '#4a5f7a', '#2a5d9f', p('M-20 0L-84 0L-20 -13z', '#d9d9d9') + p('M-84 -18L-20 -31M-84 0v-18M-52 -7v-18', 'none', 'stroke-width="3"')),
    brown: () => home('#e9a08a', '#6b4a3a', '#2f7d4f'),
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
    harbor: () => r(-128, -26, 150, 14, '#b57a45') + p('M-112 -12v34M-72 -12v34M-32 -12v34M8 -12v34', 'none', 'stroke-width="7"') + p('M-92 -26v-66', 'none') + p('M-132 -84q40 -44 80 0z', '#d2161e') + p('M-106 -86q2 -18 14 -21q12 3 14 21z', '#fff', 'stroke-width="3"') + p('M34 -8h88l-16 32h-58z', '#fff') + p('M38 0h80', 'none', 'stroke="#d2161e" stroke-width="7"') + p('M76 -8v-104') + p('M82 -106q38 40 40 88h-40zM70 -92q-26 36 -30 74h30z', '#ffd60a'),
  };
  // streets run below each row, with cross streets between the columns
  const roads = ['M-20 262Q400 250 800 246T1620 262', 'M-20 482Q420 474 820 470T1620 484', 'M-20 712Q420 704 820 710T1620 708', 'M-20 930Q420 920 820 922T1620 930', 'M-20 1146Q420 1136 820 1140T1330 1146', 'M286 262V1140', 'M536 254V1138', 'M784 246V1140', 'M1038 250V1142', 'M1296 254V930'];
  const tree = (x, y, s = 1, pine) => `<g transform="translate(${x} ${y}) scale(${s})">${r(-5, -20, 10, 20, '#7a4a28', 'stroke-width="3"')}${pine ? p('M-24 -16L0 -72L24 -16z', '#2f7d4f', 'stroke-width="3.5"') : p('M-24 -22q-10 -24 12 -30q10 -20 28 -6q22 6 10 32q-22 16 -50 4z', '#4fa53f', 'stroke-width="3.5"')}</g>`;
  const ground = () => r(0, 0, W, H, '#a9dc74', 'stroke="none"')
    + p('M0 0H1600V74Q1300 40 1090 76T640 62T250 84T0 66z', '#8fcdf0', 'stroke="none"') + p('M0 78Q160 10 320 72Q470 20 640 66Q800 16 980 70Q1150 24 1320 66Q1470 30 1600 72V110H0z', '#86c258', 'stroke-width="3"') + r(0, 98, W, 40, '#a9dc74', 'stroke="none"')
    + p('M1600 960Q1540 990 1480 1010T1370 1060Q1310 1100 1330 1190H1600z', '#f5dfa0') + p('M1600 1000Q1540 1040 1470 1066T1392 1110Q1372 1140 1376 1190H1600z', '#55b4e6') + p('M1450 1150q14 -10 28 0t28 0M1530 1126q12 -9 24 0t24 0M1500 1172q12 -9 24 0t24 0', 'none', 'stroke="#fff" stroke-width="4"')
    + roads.map(d => p(d, 'none', 'stroke-width="36"')).join('') + roads.map(d => p(d, 'none', 'stroke="#7d838e" stroke-width="29"')).join('') + roads.map(d => p(d, 'none', 'stroke="#ffe066" stroke-width="3" stroke-dasharray="18 18"')).join('')
    + [[290, 150, .6, 1], [548, 150, .7, 1], [784, 178, .8], [1022, 140, .6, 1], [1262, 176, .8], [1580, 330, .9, 1], [252, 380, .7], [546, 372, .7, 1], [1040, 344, .6], [1290, 350, .6], [250, 606, .9], [490, 560, .7, 1], [826, 612, .9], [1082, 606, .8, 1], [1546, 560, .8], [1576, 616, .8, 1], [272, 790, .6, 1], [534, 822, .6], [782, 824, .7, 1], [1030, 812, .7], [1278, 800, .6, 1], [1550, 850, 1], [1510, 880, .7, 1], [276, 1040, .8], [536, 1036, .7, 1], [796, 1044, .7], [1038, 1040, .7, 1], [1318, 1010, .8]].map(a => tree(...a)).join('');

  let app, root, clips, places, tip, over = '';
  const words = s => s.split(' ').filter(Boolean);
  const read = () => {
    clips = new Map([...PLACE_CLIPS, ...CLIPS].map(c => [c[1], c]));
    places = new Map(PLACES.map(x => [x.slug, { ...x, rooms: x.rooms.map(m => ({ ...m, clips: words(m.clips).map(id => clips.get(id)), stills: words(m.stills).map(app.byCode), notes: m.notes.map(find).filter(Boolean) })) }]));
  };
  const find = line => { // a note names an episode and the title of one of its entries
    const cut = line.indexOf('|'), ep = app.byCode(line.slice(0, cut)), name = line.slice(cut + 1); if (!ep) return;
    const c = ep.cuts.find(x => x.title === name), l = ep.lore.find(x => x.title === name), r = ep.refs.find(x => x.target === name);
    return c ? { ep, name, text: c.text, kind: 'Cutaway', href: app.cutHref(c) } : l ? { ep, name, text: l.text, kind: 'Lore' } : r && { ep, name, text: r.clue, kind: 'Reference' };
  };
  const sum = (x, k) => x.rooms.reduce((n, m) => n + m[k].length, 0);
  const has = x => [sum(x, 'clips') && app.plural(sum(x, 'clips'), 'clip'), sum(x, 'stills') && app.plural(sum(x, 'stills'), 'picture'), sum(x, 'notes') && (sum(x, 'notes') === 1 ? '1 story' : sum(x, 'notes') + ' stories')].filter(Boolean).join(', ');

  const building = x => {
    const [px, py, name] = SPOT[x.slug], n = sum(x, 'clips'), w = name.length * 11.2 + 26, tag = n ? 26 + String(n).length * 12 : 0, left = -(w + tag) / 2;
    return `<a href="#town/${x.slug}" class="tm-b" data-slug="${x.slug}" aria-label="${app.esc(x.name)}: ${has(x)}" transform="translate(${px} ${py})"><g class="tm-in">${DRAW[x.slug]()}</g>
      <g class="tm-sign">${r(left, 8, w + tag, 34, '#fff')}<text x="${left + w / 2}" y="32">${app.esc(name)}</text>${n ? r(left + w, 8, tag, 34, '#d2161e') + p(`M${left + w + 8} 18v14l11 -7z`, '#fff', 'stroke="none"') + `<text x="${left + w + tag / 2 + 7}" y="32" class="tm-n">${n}</text>` : ''}</g></a>`;
  };
  const drawMap = () => {
    const list = [...places.values()].sort((a, b) => Math.round(SPOT[a.slug][1] / 215) - Math.round(SPOT[b.slug][1] / 215) || SPOT[a.slug][0] - SPOT[b.slug][0]); // row by row, left to right
    root.innerHTML = `<div class="top"><h1>The town of Quahog</h1><p>Open a place for its clips, pictures, and stories. With a mouse, point at one for a quick clip.</p></div>
      <div class="tm-scroll" tabindex="0" role="region" aria-label="Map of Quahog"><div class="tm-map"><svg viewBox="0 0 ${W} ${H}" role="group" aria-label="${places.size} places in Quahog"><g stroke="#16161d" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><g aria-hidden="true">${ground()}</g>${list.map(building).join('')}</g></svg><div class="tm-tip" hidden></div></div></div>
      <div class="body"><h2>All ${places.size} places</h2><ul class="tm-list">${[...places.values()].sort((a, b) => sum(b, 'clips') - sum(a, 'clips') || a.name.localeCompare(b.name)).map(x => `<li><a href="#town/${x.slug}">${app.esc(x.name)}</a><span>${has(x)}</span></li>`).join('')}</ul><p class="via sec">This map is our own drawing. The show moves things around too often for one true layout.</p></div>`;
    tip = root.querySelector('.tm-tip'); over = '';
    const scroll = root.querySelector('.tm-scroll'); scroll.scrollLeft = (scroll.scrollWidth * SPOT.griffin[0] / W) - scroll.clientWidth / 2; // start on Spooner Street
  };
  const hide = () => { over = ''; if (tip) { tip.hidden = true; tip.innerHTML = ''; } };
  const peek = a => {
    const slug = a.dataset.slug; if (slug === over) return; over = slug;
    const x = places.get(slug), all = x.rooms.flatMap(m => m.clips), c = all[Math.floor(Math.random() * all.length)], ep = x.rooms.flatMap(m => m.stills)[0], [px, py] = SPOT[slug];
    tip.innerHTML = `${c ? app.reel(c) : ep ? `<div class="clip">${app.scene(ep)}</div>` : ''}<div><b>${app.esc(x.name)}</b><p>${c ? app.esc(c[2]) + '.' : app.esc(x.say)}</p><p class="tm-has">${has(x)}</p></div>`;
    tip.hidden = false; if (c) app.run(tip.querySelector('.vid'));
    const k = tip.parentElement.clientWidth / W, gap = 128 * k, right = px < W / 2, h = tip.offsetHeight, room = tip.parentElement.clientHeight;
    tip.style.left = (right ? px * k + gap : px * k - gap - tip.offsetWidth) + 'px'; tip.style.top = Math.max(8, Math.min(room - h - 8, (py - 70) * k - h / 2)) + 'px';
  };

  const drawPlace = (slug, sub) => {
    const x = places.get(slug), i = PLACES.findIndex(q => q.slug === slug), id = m => m.name.toLowerCase().replace(/[^a-z]+/g, '-'), many = x.rooms.length > 1;
    const prev = PLACES[(i || PLACES.length) - 1], next = PLACES[(i + 1) % PLACES.length];
    let room = x.rooms.find(m => many && id(m) === sub) || x.rooms[0];
    root.innerHTML = `<div class="top"><p class="tm-back"><a href="#town">Back to the map</a></p><h1>${app.esc(x.name)}</h1><p>${app.esc(x.say)}</p></div>
      <div class="body">${many ? `<div class="tabs tm-rooms" role="group" aria-label="Rooms">${x.rooms.map(m => `<button data-room="${id(m)}">${app.esc(m.name)}</button>`).join('')}</div>` : ''}<div class="tm-room"></div>
      <div class="turn"><a href="#town/${prev.slug}">Previous: ${app.esc(prev.name)}</a><a href="#town/${next.slug}">Next: ${app.esc(next.name)}</a></div></div>`;
    const out = root.querySelector('.tm-room');
    const show = m => {
      room = m; root.querySelectorAll('[data-room]').forEach(b => b.setAttribute('aria-pressed', b.dataset.room === id(m)));
      out.innerHTML = `${m.clips.length ? `<div class="tm-watch"><div class="tm-main"><div class="tm-play"></div><p class="tm-cap" aria-live="polite"></p></div>${m.clips.length > 1 ? `<ul class="tm-thumbs">${m.clips.map((c, n) => `<li><button data-n="${n}" aria-label="Watch: ${app.esc(c[2])}">${app.still(c)}</button></li>`).join('')}</ul>` : ''}</div>` : ''}
        ${m.stills.length ? `<h2 class="${m.clips.length ? 'sec' : ''}">Episodes with a scene here</h2><ul class="shots">${m.stills.map(e => `<li><a class="tm-still" href="${app.epHref(e)}">${app.scene(e)}<b>${app.esc(app.code(e))}</b> ${app.esc(e.title)}</a></li>`).join('')}</ul>` : ''}
        ${m.notes.length ? `<h2 class="${m.clips.length || m.stills.length ? 'sec' : ''}">Stories and trivia from here</h2>${app.longList(m.notes.map(q => `<li><h3>${q.href ? `<a href="${q.href}">${app.esc(q.name)}</a>` : app.esc(q.name)}</h3><p>${app.esc(q.text)}</p><p class="meta"><span class="kind">${q.kind}</span>, <a href="${app.epHref(q.ep)}">${app.esc(app.code(q.ep))}: ${app.esc(q.ep.title)}</a></p></li>`))}` : ''}`;
      if (m.clips.length) watch(0);
    };
    const watch = n => {
      const c = room.clips[n], ep = c[3] && app.byCode(c[3]), box = out.querySelector('.tm-play'); box.innerHTML = app.reel(c);
      out.querySelector('.tm-cap').innerHTML = `${app.esc(c[2])}.${ep ? ` <a href="${app.epHref(ep)}">${app.esc(app.code(ep))}: ${app.esc(ep.title)}</a>` : ''}`;
      out.querySelectorAll('[data-n]').forEach(b => b.toggleAttribute('aria-current', +b.dataset.n === n)); app.run(box.querySelector('.vid'));
    };
    root.querySelector('.body').onclick = e => {
      const b = e.target.closest('[data-n]'), t = e.target.closest('[data-room]');
      if (b) { watch(+b.dataset.n); const v = out.querySelector('.tm-play'); if (v.getBoundingClientRect().top < 0) v.scrollIntoView({ block: 'start' }); }
      if (t) { show(x.rooms.find(m => id(m) === t.dataset.room)); history.replaceState(null, '', `#town/${slug}/${t.dataset.room}`); }
    };
    show(room);
  };

  const start = () => {
    read(); root = document.getElementById('v-town');
    root.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const a = e.target.closest('.tm-b'); if (a) peek(a); else if (over) hide(); });
    root.addEventListener('pointerleave', hide);
    root.addEventListener('focusin', e => { const a = e.target.closest('.tm-b'); if (a?.matches(':focus-visible')) peek(a); else if (over) hide(); });
    addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
  };
  return (slug, sub, tools) => { if (!app) { app = tools; start(); } tip = null; if (places.has(slug)) drawPlace(slug, sub); else drawMap(); };
})();
