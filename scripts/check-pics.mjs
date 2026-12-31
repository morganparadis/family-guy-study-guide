// Tests how pics.js chooses pictures, with tricky names. Run: node scripts/check-pics.mjs
import fs from 'node:fs'; import vm from 'node:vm';
const makePics = vm.runInNewContext(fs.readFileSync(new URL('../pics.js', import.meta.url), 'utf8') + ';makePics');
const ep = { s: 3, e: 4, n: '4', title: 'A Test' }, far = { s: 9, e: 9, n: '9', title: 'Another Test' };
const people = [['peter', 'Peter Griffin'], ['lois', 'Lois Griffin'], ['cleveland', 'Cleveland Brown'], ['cleveland-jr', 'Cleveland Brown Jr.'], ['joe', 'Joe Swanson'], ['carter', 'Carter Pewterschmidt'], ['mayor-west', 'Adam West'], ['chris', 'Chris Griffin'], ['mort', 'Mort Goldman'], ['jasper', 'Jasper', ep]].map(([slug, name, e]) => ({ slug, name, facts: e ? [{ eps: [e] }] : [] }));
const PIC = Object.fromEntries(people.map((p, i) => [p.slug, [i + 1]])), photo = ['a/aa/X.jpg', 330];
const clips = [['peter', 'P-FAR', 'Peter in a kayak', '9x9', 'Kayak'], ['peter', 'P1', 'Peter waving'], ['peter', 'P2', 'Peter eating'], ['peter', 'P3', 'Peter asleep'], ['lois', 'L-HERE', 'Lois at the piano', '3x4'], ['peter', 'P-HERE', 'Peter with a rowboat', '3x4', 'The rowboat;Boats']];
const refPics = Object.fromEntries(['The Prince', 'Road to', 'Criminal', 'Revenge', 'King Arthur', 'Frank Sinatra', 'Tom Hanks', 'Starbucks', 'Kool-Aid', 'Star Trek', 'Peter Pan', 'American Airlines'].map(n => [n, photo]));
const pics = makePics({ clips, videos: [['VIDEO000001', 'Mort sings', '3x4', 'One;Two']], frames: { VIDEO000001: '1' }, stills: { '3x4': 1, '9x9': 2 }, refPics, people, FACE: {}, PIC });
let bad = 0, n = 0; const is = (what, got, want) => { n++; if (got !== want) { bad++; console.log('FAIL', what, '| got', got, '| want', want); } };
// people
for (const [text, want] of [['Peter buys a boat', 'peter'], ['Peter Pan flies by'], ['A script by Alex Carter'], ['Carter hides his money', 'carter'], ['A G.I. Joe toy'], ['Joe Biden drops in'], ['Joe drops in', 'joe'], ['The Cleveland Show starts'], ['Moving to Cleveland, Ohio'], ['Cleveland sings', 'cleveland'],
  ['Adam West High opens'], ['Adam West opens a school', 'mayor-west'], ['Chris Rock tells a joke'], ['Smooth Peter'], ['Mr. and Mrs. Peter'], ['The story of "Long John Peter"'], ['Jimmy Carter waves'], ['Jasper dances', 'jasper']]) is('person in ' + text, pics.whoIn(text, ep), want);
is('a guest is only looked for in his own episode', pics.whoIn('Jasper dances', far), undefined);
// photos of real things
const photoIn = title => { const p = pics.lore({ title, text: '', eps: [ep] }); return p?.credit ? p.tag : ''; };
for (const [text, want] of [['Scenes from The Prince of Tides', ''], ['Scenes from The Prince', 'The Prince'], ['A sequel to Road to Rupert', ''], ['Almost a Road to episode', ''], ['It quotes "Smooth Criminal" twice', ''], ['The film "Joe\'s Revenge" returns', ''], ['He ruled as King Arthur Griffin', ''], ['He ruled as King Arthur.', 'King Arthur'], ['Return of Frank Sinatra Jr.', ''], ['The voice of Frank Sinatra', 'Frank Sinatra'],
  ['A role for Tom Hanks', 'Tom Hanks'], ["Then Tom Hanks's film", 'Tom Hanks'], ['Writers in Starbucks', 'Starbucks'], ['Return of the Kool-Aid Man', 'Kool-Aid'], ['On American Airlines Flight 11', 'American Airlines'], ["A trip with Star Trek's captain", 'Star Trek']]) is('photo for ' + text, photoIn(text), want);
// clips and videos
is('a clip of the moment', pics.exact(ep, 'Boats')?.clip?.[1], 'P-HERE'); is('both names on a video', pics.exact(ep, 'One')?.film?.[0] + pics.exact(ep, 'Two')?.film?.[0], 'VIDEO000001VIDEO000001');
{ const used = new Set(), two = ['One', 'Two', 'One'].map(target => pics.refer(ep, target, '', used)?.src.slice(-7)); is('one video, two entries, two frames, then the usual picture', two.map(x => x || '-').join(), 'ult.jpg,hq1.jpg,0/1.jpg'); }
is('part of a name is not a match', pics.exact(ep, 'Boat'), null); is('the right name in the wrong episode', pics.exact(far, 'Boats'), null);
const cut = (title, used = new Set(), e = ep) => pics.cut({ ep: e, title, text: '', by: [], ref: '' }, used);
is('Lois in this episode', cut('Lois plays the piano').clip?.[1], 'L-HERE'); is('Peter in this episode', cut('Peter rows a rowboat').clip?.[1], 'P-HERE');
is('no clip of the same person doing something else', cut('Lois plays golf').clip, undefined); is('nor of Peter', cut('Peter naps').clip, undefined);
is('no borrowed joke from another episode', cut('Peter naps in a kayak').clip, undefined);
is('no picture of somebody else first', cut('Mort sings a song').clip, undefined);
const twice = new Set(); is('not the same clip twice', cut('Lois plays the piano', twice)?.clip?.[1] === cut('Lois plays the piano', twice)?.clip?.[1], false);
{ const used = new Set(['https://static.tvmaze.com/uploads/images/medium_landscape/0/2.jpg', 'P-FAR']), got = Array.from({ length: 9 }, (_, i) => cut('Peter thinks ' + i, used, far)?.clip?.[1]); is('a clip of some other moment is not lent out', got.includes('P-FAR') || got.includes('P-HERE'), false); }
console.log(n, 'picture tests,', bad, 'failures'); process.exitCode = bad ? 1 : 0;
