// The garage: seventeen original vehicles, ten of them after ones from the show. Each has garage stats (1 to 10), handling numbers that override
// SPEC in car-physics.js, and a shape recipe read by car-model.js. 'wagon' is the starter and uses the default handling.
// Shapes: len = half length, wide = half width, belt = height of the window sill, cab = the glass house. odd and extra name a builder in car-odd.js.
// ep and from: the episode that a vehicle comes from. What each one costs is in menu.js.

export const CARS = [
  {
    id: 'wagon', name: 'Spooner Wagon', about: 'The family wagon you start with: boxy, roomy, a little dated, and it drives exactly the way a first car should.',
    stats: { speed: 6, grip: 7, weight: 6, toughness: 6 },
    spec: { circles: [1.5, 0.5, -0.5, -1.5] },                  // the handling is the default set, untouched; only the bumpers reach further
    design: {
      len: 2.42, wide: 0.9, low: 0.22, mid: 0.52, belt: 0.93, hood: 0.09, hoodZ: [1.22, 1.5], endPow: [11, 0.55], planPow: [11, 0.36],
      paint: '#c8151d', roof: '#c8151d', trim: '#7d0f14', seat: '#c9a878', hub: '#d9dde3', bumperChrome: true, lampBox: true, rails: [-2.05, 0.45], sideTrim: true, axle: 1.45, plate: 'SPOONER', rack: [], tailgate: true, edge: 0.07,
      cab: { z0: -2.405, z1: 1.3, roof: 0.5, front: 0.5, rear: 0.2, lean: 0.09, inset: 0.085, pow: 3, round: 0.07, side: [[-2.12, -1.3], [-1.2, -0.25], [-0.15, 0.85]], shield: [0.86, 1.25], back: [-2.32, -2.24] },
      seats: { z: 0.3, rear: -0.6 }, seams: [0.9, -0.2, -1.25], cam: 1.12,
    },
  },
  {
    id: 'hatch', name: 'Evil Monkey', about: 'A little hatchback you swear was pointing at you from the closet. Darts into corners quicker than the wagon and lets go a touch sooner.',
    stats: { speed: 6, grip: 6, weight: 4, toughness: 5 },
    spec: { yawResp: 11.5, steerMax: 0.64, grip: 16.2, slideGrip: 0.37 },
    design: { plate: 'MONKEY' },
  },
  {
    id: 'pickup', name: 'Roadhouse', about: 'A tall orange pickup that settles every argument with one kick. Shrugs off grass and curbs, but the empty bed likes to step out.',
    stats: { speed: 5, grip: 5, weight: 8, toughness: 9 },
    spec: { wheelbase: 2.95, track: 1.58, wheelR: 0.4, accel: 9.4, topSpeed: 41, grip: 15, brake: 19, yawResp: 7.5, slideGrip: 0.33, powerGrip: 0.6, offroad: 0.3, roll: 1.3, pitchK: 1.3, spring: 0.8, tough: 0.985, bounce: 0.7, radius: 0.92, circles: [1.45, 0.48, -0.48, -1.45] },
    design: {
      len: 2.42, wide: 0.9, low: 0.31, mid: 0.66, belt: 1.1, hood: 0.1, hoodZ: [0.95, 1.45], paint: '#f0861a', roof: '#f0861a', trim: '#2b2e34', seat: '#d9c9a3',
      cab: { z0: -0.42, z1: 1.25, roof: 0.52, front: 0.6, rear: 0.24, side: [[-0.24, 0.82]], shield: [0.66, 1.2], back: [-0.37, -0.2] },
      plate: 'RDHOUSE', seats: { z: 0.3, rear: null }, bed: [-2.2, -0.5], rack: [], seams: [0.86, -0.3], rollBar: -0.62, cam: 1.15,
    },
  },
  {
    id: 'city', name: 'Surfin\' Bird', about: 'A tiny pink city car, and once you hear about it you will never hear the end of it. Turns on a coin and fits anywhere, but runs out of breath early.',
    stats: { speed: 4, grip: 9, weight: 2, toughness: 3 },
    spec: { wheelbase: 1.8, track: 1.3, wheelR: 0.28, accel: 11.8, topSpeed: 35, grip: 19.5, brake: 23, steerMax: 0.7, yawResp: 13, slideGrip: 0.45, powerGrip: 0.8, spring: 1.25, tough: 0.9, bounce: 1.5, radius: 0.76, circles: [0.68, -0.68] },
    design: {
      len: 1.4, wide: 0.76, belt: 0.95, hood: 0.07, hoodZ: [0.7, 1.05], mid: 0.52, paint: '#ff6fa8', roof: '#ffffff', trim: '#8f2a5c', seat: '#5b6bd6', hub: '#ffffff',
      cab: { z0: -1.3, z1: 1.0, roof: 0.62, front: 0.5, rear: 0.36, side: [[-0.86, 0.56]], shield: [0.52, 0.95], back: [-1.24, -0.98] },
      plate: 'BIRD', seats: { z: 0.0, rear: null }, seams: [0.58, -0.4], lamp: 0.12, cam: 0.86,
    },
  },
  {
    id: 'muscle', name: 'Giggity GT', about: 'A wide purple coupe with far too much engine. Fastest thing in town and happiest sideways.',
    stats: { speed: 10, grip: 4, weight: 6, toughness: 6 },
    spec: { wheelbase: 2.85, track: 1.62, wheelR: 0.35, accel: 14, topSpeed: 52, grip: 15.5, brake: 20, yawResp: 8, slideGrip: 0.32, powerGrip: 0.55, roll: 0.7, spring: 1.2, tough: 0.96, radius: 0.93, circles: [1.42, 0.47, -0.47, -1.42] },
    design: {
      len: 2.42, wide: 0.94, low: 0.17, mid: 0.48, belt: 0.84, hood: 0.06, hoodZ: [0.5, 1.2], paint: '#6a35c9', roof: '#6a35c9', trim: '#1d1d24', seat: '#f2f2f2', stripe: '#f6ecd4', hub: '#d9dde3',
      cab: { z0: -1.6, z1: 0.6, roof: 0.4, front: 0.68, rear: 0.95, lean: 0.26, side: [[-0.78, 0.2]], shield: [0.02, 0.55], back: [-1.5, -0.78] },
      plate: 'GIGGITY', seats: { z: -0.28, rear: null }, seams: [0.3, -0.72], rack: [], scoop: 1.0, spoiler: -2.05, cam: 1.08,
    },
  },
  {
    id: 'van', name: 'Hwhip Wagon', about: 'A tall delivery van full of dessert topping, pronounced with an extra H. Slow and it leans like a ship, but nothing in its way stays standing.',
    stats: { speed: 3, grip: 4, weight: 10, toughness: 10 },
    spec: { wheelbase: 3.1, track: 1.62, wheelR: 0.36, accel: 7.4, topSpeed: 39, grip: 14.5, brake: 17, yawResp: 5.5, slideGrip: 0.5, powerGrip: 0.85, roll: 1.7, pitchK: 1.4, spring: 0.85, tough: 0.995, bounce: 0.55, radius: 0.98, circles: [1.55, 0.52, -0.52, -1.55] },
    design: {
      len: 2.55, wide: 0.96, low: 0.28, mid: 0.68, belt: 1.08, hood: 0.14, hoodZ: [1.95, 2.35], endPow: [9, 0.5], planPow: [10, 0.32], paint: '#2f86dd', roof: '#f7f4ea', trim: '#1e3f6b', seat: '#8a8f99',
      cab: { z0: -2.538, z1: 2.2, roof: 0.98, front: 0.46, rear: 0.16, pow: 3, lean: 0.07, inset: 0.07, side: [[1.02, 1.72]], shield: [1.82, 2.15], back: null },
      plate: 'HWHIP', tailgate: 'doors', seats: { z: 1.2, rear: null }, seams: [0.9, 1.78, -2.3], sign: [-1.95, 0.7], rack: [], cam: 1.25,
    },
  },
  {
    id: 'couch', name: 'Freakin\' Sweet Seat', about: 'A sofa with an engine. Bouncy, slippery, and it has a reading lamp. Not a serious vehicle.',
    stats: { speed: 3, grip: 2, weight: 3, toughness: 2 },
    spec: { wheelbase: 1.75, track: 1.62, wheelR: 0.26, accel: 12.5, topSpeed: 31, grip: 12.5, brake: 15, steerMax: 0.66, yawResp: 10, slideGrip: 0.28, powerGrip: 0.5, roll: 1.9, pitchK: 1.8, spring: 0.62, tough: 0.86, bounce: 1.7, radius: 0.84, circles: [0.6, -0.6] },
    design: {
      len: 1.3, wide: 0.56, low: 0.2, mid: 0.33, belt: 0.5, hood: 0, endPow: [8, 0.5], planPow: [8, 0.35], paint: '#3c4048', roof: '#3c4048', trim: '#1d1d24', seat: '#3f9c6b', hub: '#ffd60a',
      plate: 'SWEET', cab: null, arches: false, couch: true, cam: 0.92,
    },
  },
  // ---- after vehicles in the show ----
  {
    id: 'trike', name: 'Missing Trike', ep: '3x8', from: 'The Kiss Seen Around the World', about: 'Stewie locked a suspect in the basement over his missing tricycle, and it had only been left on the street. This one is grown-up size and turns before you finish the thought.',
    stats: { speed: 4, grip: 7, weight: 1, toughness: 1 },
    spec: { wheelbase: 1.3, track: 1.0, wheelR: 0.36, accel: 13, topSpeed: 34, grip: 17, brake: 20, steerMax: 0.7, yawResp: 14, slideGrip: 0.36, powerGrip: 0.62, roll: 0.4, pitchK: 0.4, spring: 1.15, tough: 0.84, bounce: 1.7, radius: 0.58, circles: [0.5, -0.4] },
    design: { odd: 'trike', cab: null, arches: false, len: 1.0, wide: 0.6, belt: 0.6, tall: 1.3, cam: 0.8, paint: '#e0322a', roof: '#ffffff', trim: '#7d0f14', seat: '#23272d', hub: '#ffffff', tire: 0.17, wheels: [[0, 0.62, 0.44], null, [0.5, -0.62, 0.33], [-0.5, -0.62, 0.33]], turner: [0, 0, 0.62], plates: [null, [0, 0.42, -0.9]], plate: 'TRIKE' },
  },
  {
    id: 'redtoy', name: 'Spaghetti Engine', ep: '21x9', from: 'Carny Knowledge', about: 'Stewie answers a smoke alarm in his toy fire truck, finds it handled, and leaves for a spaghetti dinner. Small, sure-footed, and no help at all in a fire.',
    stats: { speed: 4, grip: 8, weight: 2, toughness: 2 },
    spec: { wheelbase: 1.52, track: 1.16, wheelR: 0.29, accel: 12, topSpeed: 35, grip: 18.4, brake: 21, steerMax: 0.68, yawResp: 12, slideGrip: 0.42, powerGrip: 0.75, roll: 0.8, pitchK: 0.55, spring: 1.2, tough: 0.88, bounce: 1.6, radius: 0.66, circles: [0.64, -0.64] },
    design: { odd: 'redtoy', cab: null, arches: false, len: 1.3, wide: 0.62, belt: 0.6, tall: 1.35, cam: 0.88, paint: '#d8201c', roof: '#ffffff', trim: '#7d0f14', seat: '#2b2e34', hub: '#ffd60a', tire: 0.24, plates: [[0, 0.42, 1.31], [0, 0.6, -1.25]], plate: 'WEEWOO' },
  },
  {
    id: 'hybrid', name: 'Not That Quiet', ep: '6x5', from: 'Lois Kills Stewie', about: 'Stewie makes Brian drive him to the CIA in a hybrid, and you can hear an engine turn over in a car that should start in silence. Ours hums. Great brakes, calm manners.',
    stats: { speed: 6, grip: 8, weight: 5, toughness: 5 },
    spec: { wheelbase: 2.6, track: 1.52, wheelR: 0.32, accel: 9.8, topSpeed: 42, grip: 17.8, brake: 25, yawResp: 8.6, slideGrip: 0.5, powerGrip: 0.86, roll: 0.9, tough: 0.94, radius: 0.89, circles: [1.26, 0.42, -0.42, -1.26] },
    design: {
      len: 2.14, wide: 0.87, low: 0.19, mid: 0.52, belt: 0.95, hood: 0.15, hoodZ: [0.85, 1.6], paint: '#9cc4d4', roof: '#9cc4d4', trim: '#3f6675', seat: '#6d737c', hub: '#dfe5ea',
      cab: { z0: -2.02, z1: 1.42, roof: 0.56, front: 1.15, rear: 1.3, lean: 0.2, side: [[-1.15, -0.36], [-0.27, 0.62]], shield: [0.38, 1.34], back: [-1.92, -0.95] },
      seats: { z: 0.12, rear: -0.78 }, seams: [0.66, -0.32], rack: [], plate: 'HUMMM', cam: 1.03,
    },
  },
  {
    id: 'icecream', name: 'Dinner Party Cone', ep: '9x1', from: 'And Then There Were Fewer', about: 'Herbert drives an ice cream truck to a murder mystery at a mansion, and Carl climbs into it to get away. Top-heavy, soft on its springs, and very hard to sneak up in.',
    stats: { speed: 4, grip: 5, weight: 8, toughness: 8 },
    spec: { wheelbase: 2.7, track: 1.56, wheelR: 0.34, accel: 8.4, topSpeed: 38, grip: 15.2, brake: 18, yawResp: 6.6, slideGrip: 0.46, powerGrip: 0.8, roll: 1.6, pitchK: 1.4, spring: 0.68, tough: 0.98, bounce: 0.85, radius: 0.94, circles: [1.36, 0.45, -0.45, -1.36] },
    design: {
      len: 2.3, wide: 0.92, low: 0.27, mid: 0.64, belt: 1.05, hood: 0.12, hoodZ: [1.72, 2.12], endPow: [9, 0.5], planPow: [10, 0.32], paint: '#fff6ea', roof: '#ff9ac6', trim: '#c23a7c', seat: '#3fa9f5', bumperChrome: true, hub: '#ff9ac6',
      cab: { z0: -2.288, z1: 1.95, roof: 0.92, front: 0.5, rear: 0.16, pow: 3, lean: 0.07, inset: 0.07, side: [[0.72, 1.46]], shield: [1.56, 1.9], back: null },
      extra: 'treats', tailgate: 'doors', seats: { z: 0.95, rear: null }, seams: [0.62, 1.52, -2.05], rack: [], plate: 'SCOOPS', cam: 1.2,
    },
  },
  {
    id: 'pedalbus', name: 'Principal\'s Office', ep: '21x12', from: 'Old West', about: 'Principal Shepherd gives tours on his pedal bus, takes tips on it, and has been living in it. This one has a small motor, because nobody was going to pedal. Grips like glue, never in a hurry.',
    stats: { speed: 3, grip: 8, weight: 7, toughness: 6 },
    spec: { wheelbase: 2.7, track: 1.6, wheelR: 0.34, accel: 9.4, topSpeed: 33, grip: 18.8, brake: 21, steerMax: 0.76, yawResp: 7.4, slideGrip: 0.55, powerGrip: 0.9, roll: 1.2, spring: 0.95, tough: 0.95, bounce: 0.9, radius: 0.98, circles: [1.28, 0.43, -0.43, -1.28] },
    design: { odd: 'pedalbus', cab: null, arches: false, len: 2.25, wide: 0.97, belt: 0.62, tall: 2.2, cam: 1.22, paint: '#2f8f5b', roof: '#f6ecd4', trim: '#17502f', seat: '#c8372d', hub: '#f6ecd4', plates: [[0, 0.72, 2.225], [0, 0.72, -2.235]], plate: 'TIPJAR' },
  },
  {
    id: 'rv', name: 'Fifty-State RV', ep: '4x29', from: 'Bango Was His Name, Oh!', about: 'Quagmire plans a romance in every state and gets as far as a motel in New Jersey. Stewie and Brian leave in his RV without him. It takes a while to get going, and longer to stop.',
    stats: { speed: 5, grip: 3, weight: 10, toughness: 9 },
    spec: { wheelbase: 3.6, track: 1.68, wheelR: 0.38, accel: 7, topSpeed: 42, grip: 14, brake: 16, steerMax: 0.68, yawResp: 5, slideGrip: 0.48, powerGrip: 0.88, roll: 1.75, pitchK: 1.4, spring: 0.7, tough: 0.996, bounce: 0.5, radius: 1.0, circles: [1.94, 0.65, -0.65, -1.94] },
    design: {
      len: 2.94, wide: 0.99, low: 0.3, mid: 0.7, belt: 1.12, hood: 0.1, hoodZ: [2.45, 2.8], endPow: [10, 0.5], planPow: [12, 0.3], paint: '#efe6d0', roof: '#fbf8ef', trim: '#8a4a24', seat: '#d98a3a', bumperChrome: true,
      cab: { z0: -2.925, z1: 2.66, roof: 1.0, front: 0.52, rear: 0.16, pow: 3, lean: 0.05, inset: 0.06, side: [[-2.6, -1.75], [-1.45, -0.55], [1.2, 2.1]], shield: [2.24, 2.6], back: [-2.84, -2.76] },
      extra: 'camper', tailgate: true, seats: { z: 1.55, rear: null }, seams: [1.15, 2.2], rack: [], plate: 'STATE 2', cam: 1.36,
    },
  },
  {
    id: 'sidecar', name: 'Falcon Heist', ep: '11x14', from: 'Call Girl', about: 'Peter uses his falcon to steal a motorcycle and sidecar. The owner sues and wins everything he has, including the bird. Quick off the line and twitchy, with an empty perch.',
    stats: { speed: 8, grip: 4, weight: 2, toughness: 2 },
    spec: { wheelbase: 1.5, track: 1.24, wheelR: 0.34, accel: 14.2, topSpeed: 47, grip: 15, brake: 20, steerMax: 0.6, yawResp: 12, slideGrip: 0.35, powerGrip: 0.6, roll: 0.6, pitchK: 0.45, spring: 1.1, tough: 0.87, bounce: 1.4, radius: 0.84, circles: [0.32, -0.3] },
    design: { odd: 'sidecar', cab: null, arches: false, len: 1.15, wide: 0.86, belt: 0.6, tall: 1.35, cam: 0.88, paint: '#23416e', roof: '#23416e', trim: '#d9b24a', seat: '#6b3d22', hub: '#dfe5ea', tire: 0.15, wheels: [[0.44, 0.78], null, [0.44, -0.74], [-0.84, -0.34]], turner: [0.44, 0, 0.78], plates: [null, [0.44, 0.52, -1.13]], plate: 'FALCON' },
  },
  {
    id: 'copter', name: 'Petercopter', ep: '4x5', from: 'The Cleveland\u2013Loretta Quagmire', about: 'Peter leaves a scene in his homemade helicopter, and years later he says that it only worked once. The show disagrees. This one stays on the ground, mostly. Light, floaty, and held together with tape.',
    stats: { speed: 5, grip: 3, weight: 3, toughness: 1 },
    spec: { wheelbase: 1.6, track: 1.24, wheelR: 0.27, accel: 11.8, topSpeed: 39, grip: 13.6, brake: 16, steerMax: 0.64, yawResp: 10, slideGrip: 0.34, powerGrip: 0.56, roll: 0.9, pitchK: 0.8, spring: 0.6, tough: 0.85, bounce: 1.6, radius: 0.74, circles: [0.92, 0.25, -0.45, -1.15] },
    design: { odd: 'copter', cab: null, arches: false, len: 1.9, wide: 0.7, belt: 0.9, tall: 2.0, cam: 1.08, paint: '#f28c1e', roof: '#f28c1e', trim: '#8a4a08', seat: '#3f9c6b', hub: '#d9dde3', tire: 0.18, wheels: [[0.62, 0.85], [-0.62, 0.85], [0.62, -0.75], [-0.62, -0.75]], spinner: [0, 1.97, -0.02], plates: [[0, 0.44, 1.52], [0, 0.42, -0.99]], plate: 'FLEW 1X' },
  },
  {
    id: 'heirloom', name: 'Never Drive This', ep: '19x11', from: 'Boy\'s Best Friend', about: 'Joe\'s late uncle leaves him a classic on one condition: nobody ever drives it. The guys drive it, and Peter crashes it. Long, fast, and it floats through corners. The key was in the ashtray.',
    stats: { speed: 9, grip: 4, weight: 7, toughness: 3 },
    spec: { wheelbase: 3.0, track: 1.6, wheelR: 0.36, accel: 11.6, topSpeed: 49.5, grip: 14.4, brake: 17, yawResp: 6.8, slideGrip: 0.36, powerGrip: 0.64, roll: 1.45, pitchK: 1.3, spring: 0.66, tough: 0.9, bounce: 1.1, radius: 0.93, circles: [1.56, 0.52, -0.52, -1.56] },
    design: {
      len: 2.5, wide: 0.93, low: 0.2, mid: 0.52, belt: 0.93, hood: 0.07, hoodZ: [0.9, 1.7], paint: '#f3ecd8', roof: '#b3202a', trim: '#9aa1a8', seat: '#b3202a', hub: '#dfe5ea', bumperChrome: true, whitewall: true, lamp: 0.13,
      cab: { z0: -1.5, z1: 0.72, roof: 0.46, front: 0.6, rear: 0.72, lean: 0.2, side: [[-0.82, 0.3]], shield: [0.18, 0.67], back: [-1.42, -0.84] },
      extra: 'classic', seats: { z: -0.2, rear: null }, seams: [0.4, -0.74], rack: [], plate: 'ASHTRAY', cam: 1.12,
    },
  },
  {
    id: 'tank', name: 'Meg\'s Car Money', ep: '5x3', from: 'Hell Comes to Quahog', about: 'The dealer suggests a sensible used sedan for Meg. Peter spends her car money on a tank. Grass, curbs, and street signs are no longer your problem. Corners still are.',
    stats: { speed: 3, grip: 7, weight: 10, toughness: 10 },
    spec: { wheelbase: 2.2, track: 1.72, wheelR: 0.33, accel: 8, topSpeed: 35, grip: 17, brake: 20, steerMax: 0.74, yawResp: 6, slideGrip: 0.5, powerGrip: 0.85, offroad: 0.08, roll: 0.6, pitchK: 1.2, spring: 1.05, tough: 1, bounce: 0.3, radius: 1.06, circles: [1.24, 0.42, -0.42, -1.24] },
    design: { odd: 'tank', cab: null, arches: false, len: 2.3, wide: 1.08, belt: 0.95, tall: 1.62, cam: 1.18, paint: '#77824a', roof: '#77824a', trim: '#4a5230', seat: '#4a5230', hub: '#4a5230', tire: 0.45, fixed: true, wheels: [[0.86, 1.13], [-0.86, 1.13], [0.86, -1.13], [-0.86, -1.13]], plates: [[0, 0.56, 2.17], [0, 0.6, -2.26]], plate: 'MEGSCAR' },
  },
];
export const carById = id => CARS.find(c => c.id === id) || CARS[0];
