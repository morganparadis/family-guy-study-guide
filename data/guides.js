// Themed lists of episodes, for picking what to watch.
// "# address|Name|what the list is", then the episodes in the order they aired, as season x episode (0 is that season's special, 0b its second).
// The text under each episode is its summary from summaries.js, so only list an episode when that summary shows why it belongs.
const GUIDES_RAW = String.raw`
# christmas|Christmas episodes|Every holiday the Griffins have ruined, from the one where Lois finally snaps to the holiday movie spoof.
3x16,9x7,11x8,12x8,13x6,15x9,16x9,18x9,19x9,20x10,22x9,23x0b,24x0b
# halloween|Halloween episodes|Costumes, masked killers, and at least one jealous teddy bear.
9x4,21x6,23x0,24x0
# thanksgiving|Thanksgiving episodes|Four dinners, none of them peaceful.
10x6,13x5,14x6,18x8
# road-to|"Road to" episodes|The musical trips Brian and Stewie take together, a nod to the old Bob Hope and Bing Crosby movies.
2x13,3x20,5x9,7x3,8x1,9x7,14x20
# time-travel|Time travel episodes|Stewie's machine, Death's favors, and a town full of people who should have left the past alone.
1x4,4x30,5x18,7x3,9x16,10x5,11x4,12x6,12x8,12x21,18x15,22x3,23x18
# star-wars|The Star Wars trilogy|Quahog retells all three original movies, with Peter as Han Solo.
6x1,8x20,9x18
# three-stories|Three-in-one episodes|Half-hours that tell several short stories instead of one long one.
3x21,7x15,10x22,11x12,12x10,15x7,16x5,18x7,18x19,19x20,20x14,21x1,21x11,22x12,24x6,24x15
# full-spoofs|Full spoofs|Episodes that take one movie or genre and commit to it from start to finish.
6x1,8x20,9x18,20x9,21x1,23x1,23x13,24x10
# jail-and-court|Jail and courtroom episodes|The Griffins and their neighbors, under arrest or under oath.
4x9,8x11,10x8,11x16,18x8,20x13,23x3
# weddings|Wedding episodes|Vows, second thoughts, and one groom who is a baby.
4x21,5x7,11x11,18x6,19x6,24x13
# sports|Sports episodes|Peter tries out for nearly everything and is good at almost none of it.
2x21,4x20,7x9,11x22,15x11,15x17,17x7,21x14,23x7,24x4
# school|School episodes|Meg, Chris, and Stewie in class, plus the adults who should not be allowed in the building.
4x2,5x16,9x17,15x18,17x6,17x20,18x20,22x11,23x2
`;
