// The words and numbers behind the Quahog Cup (cup.js): four closed circuits, seven rivals, points, and difficulties.
// A circuit is a chain of legs. { road, from, to } follows a street between the points nearest to [x, z]; { path } is a track of its own across open land.
//   cut: the shortcut, as points from the course and back to it.   strips, rows, ramps, arches: [x, z, meters to the right of the middle], put on the course at the nearest point.
//   ask: [x, z] where the question arch would like to stand.   sky: the hour (0 to 1, see sky.js) and the weather.
export const CIRCUITS = [
  { id: 'harvest', title: 'Harvest Loop', theme: 'farm', when: 'Early morning', brief: 'Country roads, a dirt track over the hills, and a lot of hay.', sky: [.07, 'clear'],
    legs: [{ road: 4, from: [823, -1010], to: [858, -1246] }, { road: 55, from: [858, -1246], to: [724, -1244] },
      { path: [[724, -1244], [723, -1220], [718, -1196], [732, -1165], [748, -1128], [736, -1088], [692, -1062], [658, -1034], [650, -1000], [650, -957]], w: 6 },
      { road: 7, from: [650, -957], to: [812, -938] }, { road: 4, from: [812, -938], to: [823, -1010] }],
    cut: [[720, -1210], [706, -1180], [694, -1140], [682, -1100], [664, -1042]],
    strips: [[846, -1190, 3], [770, -1244, -2.5], [740, -941, 3]], rows: [[838, -1120], [668, -1030]], ramps: [[742, -1140, 0]], arches: [[842, -1150], [718, -1196], [650, -992]], ask: [720, -943] },
  { id: 'lights', title: 'Downtown Lights', theme: 'city', when: 'Night', brief: 'Six square corners around City Hall and the courthouse, under the street lamps.', sky: [.76, 'clear'],
    legs: [{ road: 1, from: [905, -340], to: [1092, -372] }, { road: 72, from: [1092, -372], to: [1080, -428] }, { road: 67, from: [1080, -428], to: [960, -419] }, { road: 71, from: [960, -419], to: [948, -508] },
      { road: 66, from: [948, -508], to: [822, -500] }, { road: 70, from: [822, -500], to: [852, -331] }, { road: 1, from: [852, -331], to: [905, -340] }],
    cut: [[1046, -342], [1063, -353], [1070, -374], [1070, -402], [1061, -427]],
    strips: [[1010, -357, 5], [885, -505, 0], [835, -430, -2]], rows: [[965, -347], [1020, -424]], ramps: [[826, -474, 2.4]], arches: [[1000, -355], [900, -506], [846, -370]], ask: [847, -364] },
  { id: 'harbor', title: 'Harbor Haul', theme: 'harbor', when: 'Sunset', brief: 'Down to the piers and back, with the water on one side the whole way.', sky: [.535, 'clear'],
    legs: [{ road: 33, from: [1300, -98], to: [1512, -74] }, { road: 5, from: [1512, -74], to: [1482, -8] }, { road: 17, from: [1476, 2], to: [1378, 208] }, { road: 5, from: [1368, 200], to: [1398, 92] }, { road: 34, from: [1392, 66], to: [1200, 58] }, { road: 37, from: [1200, 58], to: [1198, -112] }, { road: 33, from: [1198, -112], to: [1300, -98] }],
    cut: [[1462, 186], [1432, 184], [1410, 160], [1370, 156]],
    strips: [[1400, -86, 2.5], [1476, 70, -2.5], [1300, 62, 2.5]], rows: [[1450, -80], [1330, 63]], ramps: [[1476, 110, 2.6]], arches: [[1420, -84], [1476, 40], [1290, 61]], ask: [1290, 61] },
  { id: 'mansion', title: 'Mansion Grounds', theme: 'garden', when: 'A rainy afternoon', brief: 'Up the drive, around the big lawn by the sea, and back through the garden.', sky: [.44, 'rain'],
    legs: [{ road: 5, from: [1535, 333], to: [1878, 326] }, { path: [[1878, 326], [1915, 330], [1952, 322], [1968, 285], [1955, 240], [1922, 212], [1880, 206], [1835, 222], [1790, 246], [1735, 252], [1680, 262], [1625, 256], [1570, 246], [1515, 248], [1468, 250], [1438, 264], [1434, 286], [1462, 312]], w: 6.4 }, { road: 5, from: [1462, 312], to: [1535, 333] }],
    cut: [[1908, 329], [1926, 300], [1922, 262], [1896, 232], [1862, 214]],
    strips: [[1620, 350, -4], [1790, 246, 2], [1600, 252, -2]], rows: [[1830, 340], [1700, 260]], ramps: [[1650, 260, 0]], arches: [[1720, 357], [1922, 212], [1540, 247]], ask: [1760, 354] },
];
export const LAPS = 3, POINTS = [0, 12, 9, 7, 5, 4, 3, 2, 1], RIGHT = 1, PLACES = ['', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'], TROPHIES = ['No trophy', 'Bronze trophy', 'Silver trophy', 'Gold trophy'];
// pace: the rivals' cruising speed in m/s, corner: how hard they take a bend, band: how much they wait or hurry to stay near you, items: how often a box gives them something to use
export const LEVELS = [
  { id: 'easy', name: 'Easy', about: 'Rivals take it slow and carry nothing', pace: 20.5, corner: 7.5, items: 0, ask: 2, pay: 1 },
  { id: 'medium', name: 'Medium', about: 'Quicker rivals who sometimes use an item', pace: 24, corner: 9.5, items: .3, ask: 0, pay: 1.5 },
  { id: 'hard', name: 'Hard', about: 'Fast rivals, more items, and harder questions', pace: 27.5, corner: 11.5, items: .6, ask: 4, pay: 2.2 },
];
// The other drivers: a body style from traffic-models.js and a paint of their own.
export const ROSTER = [
  { name: 'Red coupe', kind: 'coupe', paint: '#e02a22', skill: 1, cut: 1.15, temper: .9 }, { name: 'Blue pickup', kind: 'pickup', paint: '#1f6fe0', skill: .985, cut: .7, temper: .3 }, { name: 'Orange compact', kind: 'compact', paint: '#ff8a1f', skill: .97, cut: 1.3, temper: 1 },
  { name: 'Purple van', kind: 'van', paint: '#7a3fd0', skill: .955, cut: .5, temper: .1 }, { name: 'Green sedan', kind: 'sedan', paint: '#1f9a4a', skill: .945, cut: 1, temper: .6 }, { name: 'White wagon', kind: 'wagon', paint: '#f2efe6', skill: .93, cut: .8, temper: .2 }, { name: 'Pink compact', kind: 'compact', paint: '#ff7ab8', skill: .915, cut: 1.2, temper: .7 },
];
