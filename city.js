// The ground under the map of Quahog: coast, river, streets, and all the ordinary houses, plus driving distances.
// Spooner Street follows a street map from the show; downtown, the lake, and the shore sit where the 2012 browser game put them. The rest is original. One mile is 560 units everywhere, so places really are as far apart as they look.
const makeCity = spots => {
  const W = 3200, H = 2100, MILE = 560, STEP = 8;
  const LAND = { bay: 'M-20 560C140 640 240 700 320 800S440 960 470 1070S540 1250 640 1330S770 1450 760 1550S640 1640 540 1580S340 1600 310 1710S410 1900 580 1890S900 1880 1020 1960S1120 2060 1130 2130L-30 2130Z',
    lake: 'M2640 560C2600 470 2460 450 2370 500S2270 640 2350 690S2560 720 2620 670S2670 610 2640 560Z', river: 'M2340 640C2240 700 2140 790 2000 810S1700 850 1500 820S1100 740 900 780S600 900 410 900', brook: 'M2870 -20C2850 150 2720 300 2600 520' };
  // [path, width, name]. Ends that stop near another street are joined to it.
  const ROADS = [
    ['M3220 1960C2700 1980 2300 1960 1910 1690S1300 1330 1120 1210S940 760 830 560S400 260 -20 170', 34, 'highway'],
    ['M3220 1190C2900 1130 2550 1180 2200 1225S1850 1150 1660 1120S1220 1030 780 1010S600 1000 510 1020', 24], ['M2550 -20C2610 200 2780 700 2710 1000S2560 1500 2710 1700S2900 1900 2960 2120', 24],
    ['M1900 -20C1960 400 2000 700 2020 1000S2060 1400 2130 1600S2300 1900 2220 2120', 24], ['M1400 -20C1500 300 1540 600 1520 900S1560 1400 1440 1640S1500 1900 1440 2120', 24],
    ['M780 1010C700 1200 800 1350 900 1480S940 1700 780 1740S560 1770 440 1730', 20], ['M2710 1700C2400 1640 2250 1660 2130 1600S1700 1560 1440 1640S1100 1600 900 1480', 20], ['M1960 400C1700 480 1300 480 1000 430S700 440 400 450', 20], ['M2000 720C1800 740 1600 720 1520 720S1100 650 870 640', 18],
    ['M2048 1350C2185 1332 2385 1336 2625 1352', 16, 'Spooner Street'], ['M2497 1185C2487 1330 2507 1450 2455 1640', 14, 'Westwood Tr.'], ['M2131 1228C2127 1250 2143 1290 2135 1342', 14, 'Hillside Dr.'], ['M2080 1462C2235 1450 2365 1475 2485 1470', 14, 'McFar Lane'], ['M2561 1186C2556 1240 2564 1300 2560 1346', 13, 'Forker Lane'], ['M2153 1342C2113 1360 2117 1410 2119 1460', 13, 'Clover Leaf'], ['M2085 1592C2240 1577 2340 1592 2465 1587', 13], ['M2368 1472C2374 1510 2364 1550 2368 1584', 13],
    ...[ 'M3220 900C3050 930 2900 900 2720 930', 'M3070 1165C3100 1080 3040 1000 3060 915', 'M2900 1155C2870 1080 2910 1000 2890 915', 'M3220 1450C3000 1420 2800 1470 2610 1440', 'M3000 1165C3020 1300 2980 1400 2990 1445', 'M2810 1160C2790 1280 2830 1380 2810 1455', 'M3220 1640C3050 1600 2900 1640 2680 1640', 'M3080 1440C3100 1500 3070 1560 3080 1620', 'M2870 1455C2850 1520 2880 1580 2870 1632',
      'M2020 1000C1850 960 1700 960 1520 930', 'M2040 1240C1900 1270 1750 1290 1540 1260', 'M2070 1420C1900 1400 1700 1420 1535 1400', 'M1890 1170C1870 1250 1910 1400 1890 1570', 'M1710 1130C1700 1250 1730 1400 1700 1575', 'M1800 968C1810 1040 1790 1090 1800 1140',
      'M1535 1260C1350 1240 1150 1290 810 1330', 'M1500 1480C1300 1440 1100 1470 890 1470', 'M1330 1260C1310 1350 1340 1500 1310 1625', 'M970 1015C950 1130 990 1230 970 1305', 'M1120 1280C1130 1350 1110 1420 1120 1460',
      'M2240 1830C2000 1780 1800 1830 1480 1800', 'M1960 1590C1940 1700 1970 1850 1940 2120', 'M1710 1575C1690 1680 1720 1750 1700 1812', 'M1460 1790C1300 1800 1150 1760 920 1660', 'M1250 1790C1260 1860 1240 1920 1300 2000S1400 1990 1470 1980', 'M2550 1670C2530 1800 2580 1950 2540 2120', 'M2900 1880C2700 1840 2400 1880 2270 1860', 'M2190 2000C2000 1980 1800 2010 1480 1960', 'M2400 1660C2390 1740 2410 1800 2400 1865',
      'M2010 880C2200 910 2400 890 2720 940', 'M2510 910C2500 1000 2520 1090 2500 1180', 'M2270 900C2260 1000 2290 1120 2270 1215', 'M2610 330C2400 300 2200 340 1940 320', 'M2320 320C2300 200 2340 100 2320 -20', 'M2110 325C2120 440 2090 540 1980 560', 'M1970 560C1800 560 1650 570 1535 560', 'M1750 460C1760 540 1740 640 1750 730', 'M1930 160C1800 140 1600 170 1455 150', 'M1720 155C1700 250 1730 380 1710 460', 'M1500 240C1300 220 1070 250 1000 430', 'M1290 230C1280 150 1300 50 1290 -20', 'M1200 460C1220 540 1190 600 1200 665', 'M1050 660C1070 580 1040 500 1050 445', 'M3220 480C3100 450 2900 500 2720 480', 'M2990 470C3010 600 2970 780 2990 905',
      'M730 1060C640 1100 600 1160 600 1200', 'M840 640C720 660 580 700 440 720', 'M640 445C660 540 620 620 630 690'].map(d => [d, 13]),
    // downtown blocks, turned to face the river
    ...[0, 1, 3].map(i => [`M${1655 - i * 14} ${905 + i * 92}L${1080 - i * 14} ${868 + i * 92}`, 13]), ...[0, 1, 2, 3, 4].map(i => [`M${1625 - i * 125} ${895 - i * 7}L${1575 - i * 125} ${1190 - i * 7}`, 13]),
  ].map(([d, w, name]) => ({ d, w, name }));

  let seed = 31; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647; // the same town on every visit
  const ns = 'http://www.w3.org/2000/svg', trace = (d, step) => { const e = document.createElementNS(ns, 'path'); e.setAttribute('d', d); const n = e.getTotalLength(), k = Math.max(1, Math.round(n / step)); return Array.from({ length: k + 1 }, (_, i) => { const q = e.getPointAtLength(n * i / k); return [q.x, q.y]; }); };
  const grid = () => { const m = new Map(), key = (x, y) => Math.floor(x / 40) + ',' + Math.floor(y / 40); return { add: q => { const k = key(q.x, q.y); m.has(k) ? m.get(k).push(q) : m.set(k, [q]); }, near: (x, y, r) => { const out = [], n = Math.ceil(r / 40); for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) for (const q of m.get(key(x + i * 40, y + j * 40)) || []) if (Math.hypot(q.x - x, q.y - y) <= r) out.push(q); return out; } }; };
  const inside = (poly, x, y) => { let on = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [c, d] = poly[j]; if (b > y !== d > y && x < (c - a) * (y - b) / (d - b) + a) on = !on; } return on; };
  const bay = trace(LAND.bay, 20), lake = trace(LAND.lake, 20), wet = grid(); [...trace(LAND.river, 12), ...trace(LAND.brook, 12), ...bay, ...lake].forEach(([x, y]) => wet.add({ x, y }));
  const water = (x, y, r = 34) => inside(bay, x, y) || inside(lake, x, y) || wet.near(x, y, r).length > 0;

  // ---- the street network ----
  const nodes = [], net = grid(), link = (a, b) => { const len = Math.hypot(a.x - b.x, a.y - b.y), t = len / MILE * 60 / (Math.min(a.w, b.w) > 30 ? 50 : Math.min(a.w, b.w) > 17 ? 30 : 22); a.to.push([b, len, t]); b.to.push([a, len, t]); };
  ROADS.forEach((road, r) => { road.n = trace(road.d, STEP).map(([x, y]) => { const q = { x, y, r, w: road.w, to: [], id: nodes.length }; nodes.push(q); return q; }); road.n.forEach((q, i) => i && link(road.n[i - 1], q)); });
  nodes.forEach(q => net.add(q));
  nodes.forEach(q => net.near(q.x, q.y, 9).forEach(o => { if (o.id > q.id && o.r !== q.r) link(q, o); }));
  ROADS.forEach((road, r) => [road.n[0], road.n.at(-1)].forEach((q, end) => {
    if (q.x < 0 || q.y < 0 || q.x > W || q.y > H) return;
    const o = net.near(q.x, q.y, 70).filter(o => o.r !== r).sort((a, b) => Math.hypot(a.x - q.x, a.y - q.y) - Math.hypot(b.x - q.x, b.y - q.y))[0]; if (!o) return;
    const ends = end ? [...road.n].reverse() : road.n, over = ends.slice(0, 9).findIndex(e => net.near(e.x, e.y, 6).some(o => o.r !== r)); // already crossed: trim the stub
    if (over >= 0) road[end ? 'last' : 'first'] = over; else { link(q, o); road[end ? 'tail' : 'head'] = o; }
  }));
  ROADS.forEach(x => { const line = x.n.slice(x.first || 0, x.n.length - (x.last || 0)); x.d = 'M' + [x.head, ...line, x.tail].filter(Boolean).map(q => q.x.toFixed(1) + ' ' + q.y.toFixed(1)).join('L'); });
  const door = {}; for (const s in spots) { const [x, y, , , street] = spots[s]; door[s] = nodes.filter(q => street ? ROADS[q.r].name === street : q.w < 30).reduce((a, q) => { const d = Math.hypot(q.x - x, q.y - y); return d < a[1] ? [q, d] : a; }, [null, 1e9]); }

  // quickest drive from one place to everywhere, along the streets
  const drives = new Map();
  const from = slug => {
    if (drives.has(slug)) return drives.get(slug);
    const best = new Array(nodes.length).fill(1e9), back = [], heap = [[0, door[slug][0]]]; best[door[slug][0].id] = 0;
    const push = x => { let i = heap.push(x) - 1; while (i) { const p = i - 1 >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
    const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { let k = i, a = 2 * i + 1; if (heap[a]?.[0] < heap[k][0]) k = a; if (heap[a + 1]?.[0] < heap[k][0]) k = a + 1; if (k === i) break; [heap[k], heap[i]] = [heap[i], heap[k]]; i = k; } } return top; };
    while (heap.length) { const [t, q] = pop(); if (t > best[q.id]) continue; for (const [o, len, dt] of q.to) if (t + dt < best[o.id]) { best[o.id] = t + dt; back[o.id] = [q, len]; push([t + dt, o]); } }
    drives.set(slug, { best, back }); return drives.get(slug);
  };
  const trip = (a, b) => { // miles, minutes, and the line to draw
    const { best, back } = from(a); let q = door[b][0], len = 0; const pts = [[...spots[b].slice(0, 2)], [q.x, q.y]];
    while (back[q.id]) { const [p, l] = back[q.id]; len += l; q = p; pts.push([q.x, q.y]); } pts.push([...spots[a].slice(0, 2)]);
    return { miles: len / MILE, minutes: best[door[b][0].id] + 1, line: 'M' + pts.map(([x, y]) => x.toFixed(0) + ' ' + y.toFixed(0)).join('L') };
  };

  // ---- houses, shops, and trees ----
  const boxes = Object.values(spots).map(([x, y, , k = .55]) => [x - 118 * k - 10, y - 165 * k, x + 118 * k + 10, y + 16]);
  const taken = (x, y, r = 12) => boxes.some(b => x > b[0] - r && x < b[2] + r && y > b[1] - r + 6 && y < b[3] + r + 8);
  const built = grid(), wall = {}, roof = {}, tall = [], sheds = [], pick = a => a[Math.floor(rnd() * a.length)], put = (o, c, d) => o[c] = (o[c] || '') + d;
  const town = (x, y) => Math.hypot((x - 1350) / 340, (y - 1030) / 190) < 1, works = (x, y) => x < 900 && y > 780 && y < 1210;
  for (const road of ROADS) if (road.w < 30) for (let i = 2; i < road.n.length - 2; i++) for (const side of [-1, 1]) {
    const a = road.n[i - 1], b = road.n[i + 1], q = road.n[i], l = Math.hypot(b.x - a.x, b.y - a.y), city = town(q.x, q.y), off = side * (road.w / 2 + (city ? 24 : 17)), x = q.x - (b.y - a.y) / l * off, y = q.y + (b.x - a.x) / l * off + 6;
    if (x < 8 || y < 24 || x > W - 8 || y > H - 8) continue;
    const works1 = works(x, y), gap = city ? 29 : works1 ? 34 : 21, far = Math.hypot(x - 1700, y - 1150) / 1500;
    if (rnd() < (city ? .1 : .12 + far * .8) || taken(x, y) || water(x, y, 36) || built.near(x, y, gap).length || net.near(x, y - 6, 34).some(o => Math.hypot(o.x - x, o.y - y + 6) < o.w / 2 + (city ? 14 : 12))) continue;
    built.add({ x, y }); const X = x.toFixed(0), Y = y.toFixed(0);
    if (city) { let h = 24 + Math.floor(rnd() * 46); while (h > 15 && net.near(x, y - h, 26).some(o => o.y < y - 12 && Math.hypot(o.x - x, o.y - y + h) < o.w / 2 + 11)) h -= 4; // never tall enough to hide the street behind
      tall.push([+X, +Y, 20 + Math.floor(rnd() * 9), h, pick(['#d7dde4', '#c98f6a', '#b5523b', '#e6d5b0', '#8fb4c9', '#aeb9c4', '#e0a890'])]); }
    else if (works1) { put(wall, pick(['#aeb9c4', '#c9bba4']), `M${X - 14} ${Y}v-13h28v13z`); put(roof, '#6d7480', `M${X - 14} ${Y - 13}l7 -7v7l7 -7v7l7 -7v7l7 -7v7z`); }
    else { put(wall, pick(['#fff', '#f6e7ad', '#cfe0ee', '#f0c9b4', '#d5e4c0', '#e8dcef']), `M${X - 7} ${Y}v-8h14v8z`); put(roof, pick(['#8f4a33', '#5b6b7d', '#6b4a3a', '#a8433a', '#4f6f5c']), `M${X - 9} ${Y - 8}l5 -7h8l5 7z`); }
  }
  const trees = { '#4fa53f': '', '#2f7d4f': '' }, trunks = [], wood = (x, y) => Math.hypot((x - 2870) / 300, (y - 330) / 330) < 1 || Math.hypot((x - 2220) / 170, (y - 470) / 130) < 1 || Math.hypot((x - 820) / 260, (y - 170) / 150) < 1 || Math.hypot((x - 1870) / 95, (y - 1335) / 55) < 1 || Math.hypot((x - 510) / 130, (y - 1800) / 80) < 1 || Math.hypot((x - 3140) / 200, (y - 1980) / 160) < 1;
  for (let i = 0; i < 5200; i++) {
    const x = rnd() * W, y = 14 + rnd() * (H - 14), deep = wood(x, y); if (!deep && rnd() < .8) continue;
    if (taken(x, y, 4) || water(x, y, 30) || built.near(x, y, deep ? 17 : 24).length || net.near(x, y - 4, 36).some(o => Math.hypot(o.x - x, o.y - y + 4) < o.w / 2 + 11)) continue;
    built.add({ x, y }); const X = x.toFixed(0), Y = y.toFixed(0);
    if (rnd() < .5) trees['#2f7d4f'] += `M${X - 7} ${Y}l7 -20l7 20z`; else trees['#4fa53f'] += `M${X} ${Y}a8 8 0 1 1 .1 0z`;
  }
  const paths = (o, w) => Object.entries(o).map(([c, d]) => `<path d="${d}" fill="${c}" stroke-width="${w}"/>`).join('');
  const line = (road, w, c, more = '') => `<path d="${road.d}" fill="none" stroke="${c}" stroke-width="${w}" ${more}/>`, order = [...ROADS].sort((a, b) => a.w - b.w);
  const ground = `<rect x="-900" y="-900" width="${W + 1800}" height="${H + 1800}" fill="#a9dc74" stroke="none"/><g fill="#93cc62" stroke="none"><ellipse cx="2870" cy="330" rx="320" ry="350"/><ellipse cx="2220" cy="470" rx="180" ry="140"/><ellipse cx="820" cy="170" rx="270" ry="160"/><ellipse cx="1870" cy="1335" rx="130" ry="72"/></g>
    <path d="${LAND.brook}" fill="none" stroke="#111" stroke-width="17"/><path d="${LAND.river}" fill="none" stroke="#111" stroke-width="51"/><path d="${LAND.bay}" fill="#55b4e6" stroke="#f5dfa0" stroke-width="44"/><path d="${LAND.bay}" fill="#55b4e6" stroke-width="4"/><path d="${LAND.lake}" fill="#55b4e6" stroke-width="5"/><path d="${LAND.river}" fill="none" stroke="#55b4e6" stroke-width="44"/><path d="${LAND.brook}" fill="none" stroke="#55b4e6" stroke-width="11"/><path d="${LAND.lake}" fill="#55b4e6" stroke="none"/><path d="M440 910l-80 -20 -30 -60 60 30z" fill="#55b4e6" stroke="#55b4e6" stroke-width="22"/>
    <path d="${[[228, 1100], [128, 1350], [328, 1450], [88, 1800], [628, 2020], [168, 960], [38, 1560], [348, 2030]].map(([x, y]) => `M${x} ${y}q12 -10 24 0t24 0t24 0`).join('')}" fill="none" stroke="#fff" stroke-width="4"/>
    ${order.map(x => line(x, x.w + 5, '#16161d')).join('')}${order.map(x => line(x, x.w, x.w > 30 ? '#f0b43c' : x.w > 17 ? '#fff3b8' : '#fff')).join('')}${line(ROADS[0], 2.5, '#16161d', 'stroke-dasharray="20 14"')}
    <g>${paths(trees, 1.4)}${paths(wall, 1.5)}${paths(roof, 1.5)}${tall.sort((a, b) => a[1] - b[1]).map(([x, y, w, h, c]) => `<path d="M${x - w / 2} ${y}v${-h}h${w}v${h}z" fill="${c}" stroke-width="1.8"/><path d="M${x - w / 4} ${y - 5}v${8 - h}M${x + w / 4} ${y - 5}v${8 - h}" stroke="#fff" stroke-width="4" stroke-dasharray="4 5" stroke-linecap="butt" fill="none"/>`).join('')}</g>`;
  return { W, H, MILE, door, ground, trip, roads: ROADS, nodes, water, houses: Object.values(roof).join('').split('M').length - 1 + tall.length };
};
