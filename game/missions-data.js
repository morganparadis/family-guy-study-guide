// The story missions: three chapters of cramming for the ultimate fan exam.
// Every round is one question from trivia.js, answered by driving. No facts about the show are written here.
// A mission is a list of rounds. Round modes:
//   gates  - drive through the arch with the right answer (trivia.gates)
//   rings  - each answer glows on a different street; race to the right one
//   smash  - each answer is a yard sign; knock down only the right one
//   follow - each answer rides on a van; tail the right van until it parks
//   card   - stop in the ring and answer a card (trivia.card); with `crate`, a right answer loads a crate
//   haul   - carry the crates to the drop-off; hard knocks lose one
// Mission options: time (seconds on the clock; it only runs while a question is live or you are hauling),
//   need (right answers to pass), drone (a chase: right answers drain its battery), lives (wrong answers allowed),
//   minMph (below this the clock runs double), maxMph (above it the clock runs double), homer (a right sign hit this fast wins back time),
//   draw (a right arch within this many seconds wins back time), lies (knock down every sign but the true one), sweets (a name for the things along the way, a second each),
//   hide (seconds the drone is lost after a right answer), cool (seconds until a crate goes cold), jury (jurors won over by each right answer), place: true (each round is about a place in town, asked outside it).

const rounds = (mode, n, level, more) => Array.from({ length: n }, (_, i) => ({ mode, level: Array.isArray(level) ? level[Math.min(i, level.length - 1)] : level, ...more }));

export const CHAPTERS = [
  { id: 1, name: 'Orientation Week', blurb: 'Easy questions, wide streets, low stakes. Enjoy it. It does not last.', needs: 0 },
  { id: 2, name: 'Midterms', blurb: 'The questions get pickier and so does the clock.', needs: 3 },
  { id: 3, name: 'Finals Week', blurb: 'Deep cuts only. Sleep is for people who are not taking the exam.', needs: 4 },
];

export const TYPES = {
  gates: 'Gate chain', rings: 'Place race', smash: 'Sign smash', follow: 'Follow the van', carry: 'Crate run', chase: 'Chase', boss: 'Boss exam',
};

export const MISSIONS = [
  // ---- Chapter 1 ----
  { id: 'syllabus', chapter: 1, type: 'gates', title: 'Syllabus Week',
    brief: 'You signed up for the ultimate fan exam without reading the syllabus. Classic. Warm up with four easy questions before anybody notices.',
    steps: ['Read the question at the top', 'Drive through the arch with the right answer', '3 of 4 passes. The clock stops while you read an answer'],
    rounds: rounds('gates', 4, [2, 2, 2, 2]), time: 115, gold: 40, silver: 50, need: 3, reward: 60 },
  { id: 'scout', chapter: 1, type: 'rings', title: 'Location Scout',
    brief: 'A real fan knows the answer and where to park next to it. Each answer is glowing on a different street. Pick one and commit.',
    steps: ['Each colored ring is one answer', 'Check the minimap for the matching pins', 'Drive into the right ring. 2 of 3 passes'],
    rounds: rounds('rings', 3, [2, 2, 2]), time: 135, gold: 40, silver: 60, need: 2, reward: 70 },
  { id: 'popquiz', chapter: 1, type: 'smash', title: 'Pop Quiz Demolition',
    brief: 'Somebody planted yard signs with answers on them, and most are wrong. You cannot grade them with a red pen, so use the bumper.',
    steps: ['Find the sign with the right answer', 'Knock it down. Leave the wrong ones standing', '2 of 3 passes'],
    rounds: rounds('smash', 3, [2, 2, 3]), time: 95, gold: 30, silver: 40, need: 2, reward: 70 },
  { id: 'courier', chapter: 1, type: 'carry', title: 'Flash Card Courier',
    brief: 'The study group needs flash cards, and you are the only one with a car. Every right answer loads a crate on the roof. Then drive like the crates can hear you.',
    steps: ['Stop in the ring and answer three cards', 'Each right answer loads a crate', 'Deliver at least 2 crates. Hard knocks lose one'],
    rounds: [...rounds('card', 3, [2, 2, 3], { crate: true }), { mode: 'haul', level: 2 }], time: 150, gold: 55, silver: 65, need: 2, reward: 90, unlock: 'Roof Rack Regular' },

  // ---- Chapter 2 ----
  { id: 'tailgate', chapter: 2, type: 'follow', title: 'Tailgating for Credit',
    brief: 'Every delivery van has an answer on its roof, and only one of them is right. Stay on the bumper of the van you believe in. The others are driving somewhere to be wrong.',
    steps: ['Read the answer on each van roof', 'Tail the right van until the meter fills', '2 of 3 passes'],
    rounds: rounds('follow', 3, [2, 3, 3]), time: 145, gold: 60, silver: 70, need: 2, reward: 110 },
  { id: 'spoiler', chapter: 2, type: 'chase', title: 'Spoiler Alert',
    brief: 'A drone with a loudspeaker wants to read you the ending of everything you have not watched yet. Right answers drain its battery. Wrong answers charge it. Drive.',
    steps: ['Keep moving so the drone cannot hover over you', 'Every right arch drains its battery', 'Drain all 3 cells to get away'],
    rounds: rounds('gates', 6, [2, 3, 3, 3, 3, 3]), time: 90, gold: 30, silver: 40, need: 3, drone: { speed: 9, cells: 3 }, reward: 120 },
  { id: 'speedread', chapter: 2, type: 'gates', title: 'Speed Reading',
    brief: 'You have six questions left and the library is about to close. Keep it over 25 miles an hour. Under that, the clock runs double.',
    steps: ['Six arches in a row', 'Stay above 25 MPH or the clock runs double', '4 of 6 passes'],
    rounds: rounds('gates', 6, [2, 3, 3, 3, 3, 4]), time: 160, gold: 60, silver: 70, need: 4, minMph: 25, reward: 120 },
  { id: 'housecall', chapter: 2, type: 'rings', title: 'House Calls',
    brief: 'Field trip. Each question describes something that happened at a place in town. Find the place and pull into its driveway. The neighbors will assume you are lost.',
    steps: ['Each ring is in the driveway of a place in town', 'Pull into the driveway of the place the question is about', '3 of 4 passes'],
    rounds: rounds('rings', 4, [2, 3, 3, 3]), place: true, time: 420, gold: 90, silver: 210, need: 3, reward: 130 },
  { id: 'factcheck', chapter: 2, type: 'smash', title: 'Fact Check Wrecking Crew',
    brief: 'More yard signs, and this time whoever planted them was confident. One answer a round survives the fact check, by not surviving you.',
    steps: ['Every round has one true sign', 'Knock down the right one only', '3 of 4 passes'],
    rounds: rounds('smash', 4, [3, 3, 3, 4]), time: 105, gold: 35, silver: 45, need: 3, reward: 130, unlock: 'Licensed Fact Checker' },

  // ---- Chapter 3 ----
  { id: 'overdue', chapter: 3, type: 'carry', title: 'Overdue Reference Books',
    brief: 'You borrowed the reference books for the exam and they were due back last spring. Load up, cross town, and do not drop them. They are heavy and so is the fine.',
    steps: ['Stop in the ring and answer four hard cards', 'Each right answer loads a crate', 'Deliver at least 3. One more arch on the way can win a crate back'],
    rounds: [...rounds('card', 4, [4, 4, 4, 5], { crate: true }), { mode: 'haul', level: 4, far: true }], time: 170, gold: 65, silver: 75, need: 3, fragile: true, reward: 170 },
  { id: 'convoy', chapter: 3, type: 'follow', title: 'Citation Needed',
    brief: 'A convoy of sources, and all but one of them made it up. They drive faster now, because being wrong is always in a hurry.',
    steps: ['The vans are faster now', 'Tail the right one until the meter fills', '3 of 4 passes'],
    rounds: rounds('follow', 4, [4, 4, 4, 5]), time: 325, gold: 105, silver: 160, need: 3, vanSpeed: 15, reward: 180 },
  { id: 'allnighter', chapter: 3, type: 'chase', title: 'The All-Nighter',
    brief: 'The drone is back with a bigger battery and the plot of every finale. Five right answers and it goes home. You have had four coffees. So has it.',
    steps: ['The drone is quicker this time', 'Every right arch drains a cell, every wrong one charges it', 'Drain all 5 cells'],
    rounds: rounds('gates', 9, [4, 4, 4, 5, 4, 5, 4, 5, 5]), time: 185, gold: 55, silver: 85, need: 5, drone: { speed: 11.5, cells: 5 }, reward: 200, unlock: 'Spoiler Proof' },
  { id: 'final', chapter: 3, type: 'boss', title: 'The Ultimate Fan Exam',
    brief: 'This is it. Eight questions at the hardest level, every kind of answer you have practiced, and three strikes. Nobody has ever needed a pencil less.',
    steps: ['Arches, rings, signs, vans, then one last card', 'Every question is level 5', 'Three wrong answers and the exam is over'],
    rounds: [{ mode: 'gates', level: 5 }, { mode: 'gates', level: 5 }, { mode: 'smash', level: 5 }, { mode: 'rings', level: 5 }, { mode: 'follow', level: 5 }, { mode: 'smash', level: 5 }, { mode: 'gates', level: 5 }, { mode: 'card', level: 5, final: true }],
    time: 240, gold: 100, silver: 125, need: 6, lives: 3, boss: true, reward: 400, unlock: 'Ultimate Fan' },
];

// Lines for the HUD and the results screen. Plain words, nothing from the show.
export const TEXT = {
  locked: n => `Locked. Earn ${n} more ${n === 1 ? 'medal' : 'medals'} in the chapter before this one.`,
  bossLocked: n => `Locked. The exam board wants a medal in every other mission first. ${n} to go.`,
  start: 'Start', later: 'Not now', retry: 'Try again', over: 'Start over', leave: 'Back to the street', next: 'Keep going',
  right: ['Right!', 'Correct!', 'Nailed it!', 'Full marks!'], wrong: ['Not quite', 'Wrong one', 'Nope'],
  timeUp: 'Out of time', caught: 'The drone caught up and spoiled everything', strikes: 'Three strikes. The exam is over',
  short: 'Not enough right answers to pass', noQuestions: 'The questions did not load. Try again in a moment', dropped: 'Not enough crates made it', lost: 'All the vans got away',
  win: ['Passed!', 'Study session over!', 'You may put your pencil down!'],
  medal: ['No medal', 'Bronze', 'Silver', 'Gold'],
  goldHint: 'Gold needs every answer right and a quick time.',
  slow: 'Too slow! The clock is running double',
  crateLost: 'A crate fell off!', crateWon: 'Crate loaded', crateBack: 'Won a crate back!',
  drained: 'Battery cell drained!', charged: 'Wrong! The drone charged up', away: 'The drone gave up',
  tailing: 'Tailing', pickVan: 'Get behind a van', toDrop: 'Carry the crates to the drop-off', toPickup: 'Stop in the ring',
  toPlace: name => `Drive to ${name}`, pickRing: 'Drive into the right ring', pickSign: 'Knock down the right sign', pickGate: 'Drive through the right arch',
  missed: 'Worth another look', perfect: 'Nothing missed. Go brag to somebody.', study: 'Read about it',
  checkpoint: 'Checkpoint',
};
