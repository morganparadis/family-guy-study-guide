// The garage: seven original cars. Each has garage stats (1 to 10), handling numbers that override
// SPEC in car-physics.js, and a shape recipe read by car-model.js. 'wagon' is the starter and uses the default handling.
// Shapes: len = half length, wide = half width, belt = height of the window sill, cab = the glass house.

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
];
export const carById = id => CARS.find(c => c.id === id) || CARS[0];
