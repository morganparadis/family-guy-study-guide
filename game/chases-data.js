// The words and numbers of the five big chases. Every fact about the show in here is backed by an entry in the project's own data
// (the entry is named beside it), and the rest is only about our own trucks, balloons, and tanks.
export const MEDAL = ['No medal', 'Bronze', 'Silver', 'Gold'];
export const COINS = [0, 60, 110, 180];
// ep is [season, episode]. at: the place whose street the start ring stands on. phases: [name, what to do].
export const CHASES = [
  { id: 'clam', title: 'Clam overboard', ep: [2, 5], epTitle: 'Love Thy Trophy', at: 'cityhall', color: '#ffd60a',
    // data/summaries.js 2x5; data/notes.js 2|5 "The golden clam's perch"
    brief: 'Spooner Street won a parade trophy, a golden clam, and could not agree on whose house should hold it. So it went up above the street. This is the parade balloon version. It has just come loose, and it is behind you.',
    phases: [['Outrun the clam', 'Stay ahead of it. Watch for the shadow when it jumps'], ['Herd it home', 'Bump the clam from behind to roll it to Spooner Street'], ['Grab the ropes', 'Drive through the three rope ends to pull it down']],
    win: 'The clam is back above the street, where nobody can argue about it.' },
  { id: 'blimp', title: 'Mind the airship', ep: [4, 5], epTitle: 'The Cleveland\u2013Loretta Quagmire', at: 'news', color: '#ff8a7a',
    // data/notes.js 4|5 "Hindenburg disaster"
    brief: 'Peter\'s private airship, the Hindenpeter, drifted out of view and blew up on top of Joe\'s house. A new airship is drifting the same way. Please do better.',
    phases: [['Stay in its shadow', 'Keep your car in its shadow until you catch the rope'], ['Keep it up', 'It is sinking. Smash the sandbags and miss the anvils'], ['Walk the airship', 'Lead it past Joe\'s house on a rope. Ease off when the rope turns red']],
    win: 'Joe\'s roof is fine. That is a first.' },
  { id: 'tank', title: 'One careful owner', ep: [5, 3], epTitle: 'Hell Comes to Quahog', at: 'brown', color: '#7fd06a',
    // data/summaries.js 5x3; data/notes.js 5|3 "The sensible car Meg did not get"
    brief: 'Peter spent Meg\'s car money on a tank and flattened the neighborhood. Then a giant superstore drained the town\'s power. Today a tank is loose again, nobody is driving it, and the lights look nervous.',
    phases: [['Chase the tank', 'Dodge the shells and ram it from behind'], ['Blackout', 'Drive into the four glowing power boxes'], ['Clearance sale', 'Wait by a sale balloon, then move. Let the tank pop it']],
    win: 'Tank for sale. One careful owner, a few small dents, most of them houses.' },
  { id: 'time', title: 'Batteries not included', ep: [10, 5], epTitle: 'Back to the Pilot', at: 'preschool', color: '#7ad7ff',
    // data/summaries.js 10x5; data/notes.js 10|5 "The return pad changes fuel again", "Banana costumes in the crowd", "The future is computer animated"
    brief: 'Stewie and Brian went back to January 31, 1999, the day of the first episode. Their return pad ran on ordinary D batteries, and history soon filled up with extra copies of them. Your batteries are rolling down the street.',
    phases: [['Catch the batteries', 'Drive into ten giant batteries'], ['1999, twice', 'Two laps. On lap two your old self comes back the other way'], ['The future', 'Beat the ripple home. Aim for the gaps in the fences']],
    win: 'You are home, in the right year, with only one of you.' },
  { id: 'feud', title: 'The big one', ep: [10, 23], epTitle: 'Internal Affairs', at: 'clam', color: '#ff8a1f',
    // data/notes.js 10|23 "How the fight starts", "A fight through history", "The chicken survives again"
    brief: 'Peter backed into the giant chicken\'s car outside the Drunken Clam. The fight went through history, into space, and onto an oil rig. You have just parked a little too close to a poultry truck outside the Drunken Clam.',
    phases: [['Parking lot rules', 'Dodge the charge, then ram the truck while it is dizzy'], ['Eggs on the road', 'Chase it to the harbor. Dodge the eggs and ram it'], ['The end of the pier', 'Stand your ground, dodge, and knock it into the sea']],
    win: 'Was that a cluck, out past the last boat? It was. It always is.' },
];
export const RULES = 'Everyone who finishes gets bronze. Silver: at least half right and no more than two falls. Gold: at most one wrong and no falls.';
export const medalFor = r => { const n = r.right + r.wrong; return r.falls === 0 && r.wrong <= 1 ? 3 : r.falls <= 2 && r.right * 2 >= n ? 2 : 1; };
