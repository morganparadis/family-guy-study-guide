// The ground under the map of Quahog: coast, river, streets, and all the ordinary houses, plus driving distances.
// Spooner Street follows a street map from the show; downtown, the lake, and the shore sit where the 2012 browser game put them, mirrored so that the bay is on the east, like Rhode Island's. The rest is original. One mile is 560 units everywhere, so places really are as far apart as they look.
const makeCity = spots => {
  const W = 3200, H = 2100, MILE = 560, STEP = 8;
  const LAND = { bay: 'M3220 560C3060 640 2960 700 2880 800S2760 960 2730 1070S2660 1250 2560 1330S2430 1450 2440 1550S2560 1640 2660 1580S2860 1600 2890 1710S2790 1900 2620 1890S2300 1880 2180 1960S2080 2060 2070 2130L3230 2130Z',
    lake: 'M560 560C600 470 740 450 830 500S930 640 850 690S640 720 580 670S530 610 560 560Z', river: 'M860 640C960 700 1060 790 1200 810S1500 850 1700 820S2100 740 2300 780S2600 900 2790 900', brook: 'M330 -20C350 150 480 300 600 520' };
  // [path, width, name]. Ends that stop near another street are joined to it.
  const ROADS = [
    ['M-20 1960C500 1980 900 1960 1290 1690S1900 1330 2080 1210S2260 760 2370 560S2800 260 3220 170', 34, 'highway'],
    ['M-20 1190C300 1130 650 1180 1000 1225S1350 1150 1540 1120S1980 1030 2420 1010S2600 1000 2690 1020', 24], ['M650 -20C590 200 420 700 490 1000S640 1500 490 1700S300 1900 240 2120', 24],
    ['M1300 -20C1240 400 1200 700 1180 1000S1140 1400 1070 1600S900 1900 980 2120', 24], ['M1800 -20C1700 300 1660 600 1680 900S1640 1400 1760 1640S1700 1900 1760 2120', 24],
    ['M2420 1010C2500 1200 2400 1350 2300 1480S2260 1700 2420 1740S2640 1770 2760 1730', 20], ['M490 1700C800 1640 950 1660 1070 1600S1500 1560 1760 1640S2100 1600 2300 1480', 20], ['M1240 400C1500 480 1900 480 2200 430S2500 440 2800 450', 20], ['M1200 720C1400 740 1600 720 1680 720S2100 650 2330 640', 18],
    ['M575 1350C712 1332 912 1336 1152 1352', 16, 'Spooner Street'], ['M1024 1185C1014 1330 1034 1450 982 1640', 14, 'Westwood Tr.'], ['M658 1228C654 1250 670 1290 662 1342', 14, 'Hillside Dr.'], ['M607 1462C762 1450 892 1475 1012 1470', 14, 'McFar Lane'], ['M1088 1186C1083 1240 1091 1300 1087 1346', 13, 'Forker Lane'], ['M680 1342C640 1360 644 1410 646 1460', 13, 'Clover Leaf'], ['M612 1592C767 1577 867 1592 992 1587', 13], ['M895 1472C901 1510 891 1550 895 1584', 13],
    ['M2250 1606C2300 1612 2358 1612 2358 1556L2358 1392', 13, 'Harbor Road'],
    ...[ 'M-20 900C150 930 300 900 480 930', 'M130 1165C100 1080 160 1000 140 915', 'M300 1155C330 1080 290 1000 310 915', 'M-20 1450C200 1420 400 1470 590 1440', 'M200 1165C180 1300 220 1400 210 1445', 'M390 1160C410 1280 370 1380 390 1455', 'M-20 1640C150 1600 300 1640 520 1640', 'M120 1440C100 1500 130 1560 120 1620', 'M330 1455C350 1520 320 1580 330 1632',
      'M1180 1000C1350 960 1500 960 1680 930', 'M1160 1240C1300 1270 1450 1290 1660 1260', 'M1130 1420C1300 1400 1500 1420 1665 1400', 'M1310 1170C1330 1250 1290 1400 1310 1570', 'M1490 1130C1500 1250 1470 1400 1500 1575', 'M1400 968C1390 1040 1410 1090 1400 1140',
      'M1665 1260C1850 1240 2050 1290 2390 1330', 'M1700 1480C1900 1440 2100 1470 2310 1470', 'M1870 1260C1890 1350 1860 1500 1890 1625', 'M2230 1015C2250 1130 2210 1230 2230 1305', 'M2080 1280C2070 1350 2090 1420 2080 1460',
      'M960 1830C1200 1780 1400 1830 1720 1800', 'M1240 1590C1260 1700 1230 1850 1260 2120', 'M1490 1575C1510 1680 1480 1750 1500 1812', 'M1740 1790C1900 1800 2050 1760 2280 1660', 'M1950 1790C1940 1860 1960 1920 1900 2000S1800 1990 1730 1980', 'M650 1670C670 1800 620 1950 660 2120', 'M300 1880C500 1840 800 1880 930 1860', 'M1010 2000C1200 1980 1400 2010 1720 1960', 'M800 1660C810 1740 790 1800 800 1865',
      'M1190 880C1000 910 800 890 480 940', 'M690 910C700 1000 680 1090 700 1180', 'M930 900C940 1000 910 1120 930 1215', 'M590 330C800 300 1000 340 1260 320', 'M880 320C900 200 860 100 880 -20', 'M1090 325C1080 440 1110 540 1220 560', 'M1230 560C1400 560 1550 570 1665 560', 'M1450 460C1440 540 1460 640 1450 730', 'M1270 160C1400 140 1600 170 1745 150', 'M1480 155C1500 250 1470 380 1490 460', 'M1700 240C1900 220 2130 250 2200 430', 'M1910 230C1920 150 1900 50 1910 -20', 'M2000 460C1980 540 2010 600 2000 665', 'M2150 660C2130 580 2160 500 2150 445', 'M-20 480C100 450 300 500 480 480', 'M210 470C190 600 230 780 210 905',
      'M2470 1060C2560 1100 2600 1160 2600 1200', 'M2360 640C2480 660 2620 700 2760 720', 'M2560 445C2540 540 2580 620 2570 690'].map(d => [d, 13]),
    // downtown blocks, turned to face the river
    ...[0, 1, 3].map(i => [`M${1545 + i * 14} ${905 + i * 92}L${2120 + i * 14} ${868 + i * 92}`, 13]), ...[0, 1, 2, 3, 4].map(i => [`M${1575 + i * 125} ${895 - i * 7}L${1625 + i * 125} ${1190 - i * 7}`, 13]),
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
  const town = (x, y) => Math.hypot((x - 1850) / 340, (y - 1030) / 190) < 1, works = (x, y) => x > 2300 && y > 780 && y < 1210;
  for (const road of ROADS) if (road.w < 30) for (let i = 2; i < road.n.length - 2; i++) for (const side of [-1, 1]) {
    const a = road.n[i - 1], b = road.n[i + 1], q = road.n[i], l = Math.hypot(b.x - a.x, b.y - a.y), city = town(q.x, q.y), off = side * (road.w / 2 + (city ? 24 : 17)), x = q.x - (b.y - a.y) / l * off, y = q.y + (b.x - a.x) / l * off + 6;
    if (x < 8 || y < 24 || x > W - 8 || y > H - 8) continue;
    const works1 = works(x, y), gap = city ? 29 : works1 ? 34 : 21, far = Math.hypot(x - 1500, y - 1150) / 1500;
    if (rnd() < (city ? .1 : .12 + far * .8) || taken(x, y) || water(x, y, 36) || built.near(x, y, gap).length || net.near(x, y - 6, 34).some(o => Math.hypot(o.x - x, o.y - y + 6) < o.w / 2 + (city ? 14 : 12))) continue;
    built.add({ x, y }); const X = x.toFixed(0), Y = y.toFixed(0);
    if (city) { let h = 24 + Math.floor(rnd() * 46); while (h > 15 && net.near(x, y - h, 26).some(o => o.y < y - 12 && Math.hypot(o.x - x, o.y - y + h) < o.w / 2 + 11)) h -= 4; // never tall enough to hide the street behind
      tall.push([+X, +Y, 20 + Math.floor(rnd() * 9), h, pick(['#d7dde4', '#c98f6a', '#b5523b', '#e6d5b0', '#8fb4c9', '#aeb9c4', '#e0a890'])]); }
    else if (works1) { put(wall, pick(['#aeb9c4', '#c9bba4']), `M${X - 14} ${Y}v-13h28v13z`); put(roof, '#6d7480', `M${X - 14} ${Y - 13}l7 -7v7l7 -7v7l7 -7v7l7 -7v7z`); }
    else { put(wall, pick(['#fff', '#f6e7ad', '#cfe0ee', '#f0c9b4', '#d5e4c0', '#e8dcef']), `M${X - 7} ${Y}v-8h14v8z`); put(roof, pick(['#8f4a33', '#5b6b7d', '#6b4a3a', '#a8433a', '#4f6f5c']), `M${X - 9} ${Y - 8}l5 -7h8l5 7z`); }
  }
  const trees = { '#4fa53f': '', '#2f7d4f': '' }, trunks = [], wood = (x, y) => Math.hypot((x - 330) / 300, (y - 330) / 330) < 1 || Math.hypot((x - 980) / 170, (y - 470) / 130) < 1 || Math.hypot((x - 2380) / 260, (y - 170) / 150) < 1 || Math.hypot((x - 1330) / 95, (y - 1335) / 55) < 1 || Math.hypot((x - 2690) / 130, (y - 1800) / 80) < 1 || Math.hypot((x - 60) / 200, (y - 1980) / 160) < 1;
  for (let i = 0; i < 5200; i++) {
    const x = rnd() * W, y = 14 + rnd() * (H - 14), deep = wood(x, y); if (!deep && rnd() < .8) continue;
    if (taken(x, y, 4) || water(x, y, 30) || built.near(x, y, deep ? 17 : 24).length || net.near(x, y - 4, 36).some(o => Math.hypot(o.x - x, o.y - y + 4) < o.w / 2 + 11)) continue;
    built.add({ x, y }); const X = x.toFixed(0), Y = y.toFixed(0);
    if (rnd() < .5) trees['#2f7d4f'] += `M${X - 7} ${Y}l7 -20l7 20z`; else trees['#4fa53f'] += `M${X} ${Y}a8 8 0 1 1 .1 0z`;
  }
  const paths = (o, w) => Object.entries(o).map(([c, d]) => `<path d="${d}" fill="${c}" stroke-width="${w}"/>`).join('');
  const line = (road, w, c, more = '') => `<path d="${road.d}" fill="none" stroke="${c}" stroke-width="${w}" ${more}/>`, order = [...ROADS].sort((a, b) => a.w - b.w);
  const ground = `<rect x="-900" y="-900" width="${W + 1800}" height="${H + 1800}" fill="#a9dc74" stroke="none"/><g fill="#93cc62" stroke="none"><ellipse cx="330" cy="330" rx="320" ry="350"/><ellipse cx="980" cy="470" rx="180" ry="140"/><ellipse cx="2380" cy="170" rx="270" ry="160"/><ellipse cx="1330" cy="1335" rx="130" ry="72"/></g>
    <path d="${LAND.brook}" fill="none" stroke="#111" stroke-width="17"/><path d="${LAND.river}" fill="none" stroke="#111" stroke-width="51"/><path d="${LAND.bay}" fill="#55b4e6" stroke="#f5dfa0" stroke-width="44"/><path d="${LAND.bay}" fill="#55b4e6" stroke-width="4"/><path d="${LAND.lake}" fill="#55b4e6" stroke-width="5"/><path d="${LAND.river}" fill="none" stroke="#55b4e6" stroke-width="44"/><path d="${LAND.brook}" fill="none" stroke="#55b4e6" stroke-width="11"/><path d="${LAND.lake}" fill="#55b4e6" stroke="none"/><path d="M2760 910l80 -20 30 -60 -60 30z" fill="#55b4e6" stroke="#55b4e6" stroke-width="22"/>
    <path d="${[[2900, 1100], [3000, 1350], [2800, 1450], [3040, 1800], [2500, 2020], [2960, 960], [3090, 1560], [2780, 2030]].map(([x, y]) => `M${x} ${y}q12 -10 24 0t24 0t24 0`).join('')}" fill="none" stroke="#fff" stroke-width="4"/>
    ${order.map(x => line(x, x.w + 5, '#16161d')).join('')}${order.map(x => line(x, x.w, x.w > 30 ? '#f0b43c' : x.w > 17 ? '#fff3b8' : '#fff')).join('')}${line(ROADS[0], 2.5, '#16161d', 'stroke-dasharray="20 14"')}
    <g>${paths(trees, 1.4)}${paths(wall, 1.5)}${paths(roof, 1.5)}${tall.sort((a, b) => a[1] - b[1]).map(([x, y, w, h, c]) => `<path d="M${x - w / 2} ${y}v${-h}h${w}v${h}z" fill="${c}" stroke-width="1.8"/><path d="M${x - w / 4} ${y - 5}v${8 - h}M${x + w / 4} ${y - 5}v${8 - h}" stroke="#fff" stroke-width="4" stroke-dasharray="4 5" stroke-linecap="butt" fill="none"/>`).join('')}</g>`;
  return { W, H, MILE, door, ground, trip, roads: ROADS, nodes, water, houses: Object.values(roof).join('').split('M').length - 1 + tall.length };
};
