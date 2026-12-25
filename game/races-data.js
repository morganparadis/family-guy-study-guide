// The words and numbers behind races.js: the courses, the stunt goals, and the extra ramps.
// A course is a chain of streets (road ids from world-net.js). It starts on the first one, turns onto the next where they meet, and so on.
//   start: [x, z] on the first street, end: [x, z] on the last one (or path: loose points after the last street), closed: laps of a loop
//   pace: the rivals' cruising speed in m/s, corner: how hard they take a bend (m/s2), rivals: how many, ask: where the questions stand (0..1 of the whole race)
export const COURSES = [
  { id: 'spooner', title: 'Spooner Street lap', level: 'Easy', brief: 'Two quick laps around the block at home.', roads: [9, 10, 12, 14], start: [-62, -50], closed: true, laps: 2, pace: 19.5, corner: 8.5, rivals: 3, ask: [.3, .78], pay: 40 },
  { id: 'cityhall', title: 'City Hall circuit', level: 'Easy', brief: 'Two laps of the downtown blocks, with four square corners each time.', roads: [68, 73, 66, 71], start: [1060, -242], closed: true, laps: 2, pace: 20, corner: 8.5, rivals: 3, ask: [.3, .8], pay: 50 },
  { id: 'brewery', title: 'The brewery run', level: 'Medium', brief: 'Across town, past the Clam, and flat out to the brewery gates.', roads: [6, 3, 28, 33], start: [-150, 250], end: [1405, -84], pace: 24, corner: 9.5, rivals: 4, ask: [.33, .74], pay: 70 },
  { id: 'lake', title: 'Lap of the lake', level: 'Medium', brief: 'One big lap around the lake on wide, fast roads.', roads: [47, 2, 50, 3], start: [40, -494], closed: true, laps: 1, pace: 26, corner: 10, rivals: 4, ask: [.3, .72], pay: 80 },
  { id: 'highway', title: 'Shore Highway sprint', level: 'Hard', brief: 'Two miles of highway from one side of Quahog to the other. Lift for nothing.', roads: [0], start: [-600, 560], end: [1750, -1045], pace: 30.5, corner: 13, rivals: 4, ask: [.28, .55, .8], pay: 100 },
  { id: 'pier', title: 'Harbor pier dash', level: 'Hard', brief: 'Out of downtown, down the shore road, and onto the pier. Mind the end of it.', roads: [67, 73, 1, 5, 17], start: [770, -409], pier: true, pace: 26, corner: 11, rivals: 4, ask: [.3, .62], pay: 110 },
];
export const MEDALS = ['No medal yet', 'Bronze', 'Silver', 'Gold'];
export const ORDINAL = ['', '1st', '2nd', '3rd', '4th', '5th', '6th'];

// The other drivers: a body style from traffic-models.js and a paint of their own.
//   skill: share of the course's pace, cut: how much of a bend they cut, temper: how hard they answer when they are passed (0 to 1)
export const RIVALS = [
  { name: 'Red coupe', kind: 'coupe', paint: '#e02a22', skill: 1, cut: 1.15, temper: .9 },
  { name: 'Blue pickup', kind: 'pickup', paint: '#1f6fe0', skill: .97, cut: .7, temper: .3 },
  { name: 'Orange compact', kind: 'compact', paint: '#ff8a1f', skill: .945, cut: 1.3, temper: 1 },
  { name: 'Purple van', kind: 'van', paint: '#7a3fd0', skill: .92, cut: .5, temper: .1 },
];
// How the field races at each level, in the street races and in the cup.
//   up, down: the most a rival hurries when it is behind the player, and waits when it is ahead     reach: meters of gap for all of that
//   lead: where the quickest rival likes to be, in meters ahead of the player, apart: how much farther back each of the others settles     bend: the hardest they ever take one (m/s2; the wagon holds 17)     slip: seconds between small mistakes
export const FIELD = {
  Easy: { up: .5, down: .24, reach: 120, lead: 18, apart: 12, bend: 13, slip: 17 },
  Medium: { up: .5, down: .32, reach: 40, lead: 72, apart: 12, bend: 14, slip: 24 },
  Hard: { up: .45, down: .2, reach: 100, lead: 72, apart: 11, bend: 15, slip: 34 },
};

// Ramps made for stunts, on top of the ones props.js scatters. h: the way they throw you. The harbor one is worked out from the pier.
export const RAMPS = [
  { id: 'harbor', name: 'Harbor pier ramp', pier: true },
  { id: 'river', name: 'River ramp', x: 292.1, z: -587.3, h: 13 / 12 * Math.PI },
  { id: 'shore', name: 'Shore Highway ramp', x: 1380, z: -617, h: Math.PI },
];

// Each goal has a number to reach for bronze, silver, and gold. The medal is kept with your best number.
export const STUNTS = [
  { id: 'ring', ramp: 'harbor', title: 'Thread the ring', text: ['Jump off the harbor pier through the floating ring', 'Do it with a half spin or a flip', 'Do it with a flip and a half spin'], goal: [1, 2, 3], unit: '' },
  { id: 'river', ramp: 'river', title: 'River hop', text: ['Clear the river from the ramp by the lake road', 'Land it clean', 'Land it clean with a flip'], goal: [1, 2, 3], unit: '' },
  { id: 'shore', ramp: 'shore', title: 'Highway hop', text: ['Clear the river from the ramp by the Shore Highway', 'Land it clean', 'Land it clean with a flip'], goal: [1, 2, 3], unit: '' },
  { id: 'far', title: 'Long jump', text: 'Fly as far as you can off any ramp and land on dry ground', goal: [80, 115, 145], unit: ' feet' },
  { id: 'air', title: 'Hang time', text: 'Stay in the air', goal: [1.2, 1.5, 2], unit: ' seconds' },
  { id: 'spin', title: 'Spin doctor', text: 'Steer in the air and land clean', goal: [90, 180, 360], unit: ' degrees' },
  { id: 'flip', title: 'Flip out', text: 'Tap the brake in the air to flip', goal: [1, 2, 3], steps: ['Flip once', 'Land a flip clean', 'Land two flips clean in one jump'], unit: '' },
  { id: 'score', title: 'Showtime', text: 'Points for one jump: air, distance, spins, flips, and a clean landing', goal: [400, 900, 1500], unit: ' points' },
];
export const STUNT_PAY = [0, 15, 30, 60];
