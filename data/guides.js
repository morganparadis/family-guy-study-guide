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
# music|Music episodes|Bands, folk duos, a string quartet, and at least one unwanted saxophone.
2x20,3x17,4x4,4x19,4x23,5x4,12x7,15x1,15x12,15x13,18x1,19x19,20x2,24x14
# brian-in-love|Brian falls in love|He falls fast, talks too much, and almost never makes it to the second month.
2x4,3x13,4x7,5x5,7x1,7x14,8x4,10x11,10x14,14x20,16x10,17x1,18x2,22x15
# meg|Meg's best episodes|The ones where Meg gets the story, and sometimes even wins.
2x12,3x8,4x4,5x8,6x7,8x11,10x2,10x7,10x20,12x4,18x18,19x6,19x18,21x14,22x1,22x13,23x15
# chris|Chris's best episodes|Art, bears, space camp, and a surprising number of girlfriends.
1x6,2x11,3x12,4x2,4x13,5x16,8x5,11x9,11x13,12x14,12x18,13x11,15x5,15x19,20x18,23x12
# vacations|Vacation episodes|The Griffins pack their bags, and somebody pays for it.
4x1,7x4,11x1,12x5,13x18,20x18,21x2,22x4,22x7,22x10,23x13
# peter-jobs|Peter gets a job|Fisherman, principal, press secretary, Supreme Court justice: he has been unqualified for all of it.
3x3,3x10,4x13,8x9,15x5,15x9,15x16,15x18,17x10,17x11,21x18,22x2,22x14,23x3
# famous-visitors|Celebrities come to Quahog|Famous people wander into the Griffins' lives and usually regret it.
4x11,4x20,5x13,7x9,7x14,8x3,8x5,9x14,10x4,13x17,15x5,15x11,16x7,22x3,22x9,24x4
# sandbox|Stewie at preschool and playtime|First loves, playground enemies, and one dirty race for snack captain.
2x15,4x22,5x7,10x14,10x19,13x17,14x17,17x3,20x6,20x8,21x10
# sick-days|Hospital and sick day episodes|Strokes, scoliosis, cooties, and a colonoscopy with a surprise inside.
5x1,6x8,9x8,10x12,12x16,13x8,15x6,15x14,17x1,18x17,19x10,20x1,20x6,20x16,24x7,24x12
# quagmire|Quagmire episodes|What goes on across the street, from true love to a very bad boat trip.
4x5,4x21,5x12,8x6,8x18,10x3,11x11,12x3,13x10,14x10,15x3,15x14,16x19,17x15,18x5,20x3,23x9
# joe|Joe episodes|He gets new legs, an old enemy, and an alter ego who is much more fun.
1x5,3x15,6x3,7x7,10x23,11x5,13x2,13x14,14x2,14x8,14x16,21x3,23x2,24x14
# crime|The Griffins break the law|Shoplifting, arson, fake autographs, and one coffee shop robbery.
4x9,10x15,11x20,14x9,19x5,19x12,19x15,20x15,24x2
# politics|Politics episodes|Campaigns, protests, and a few people who should never hold office.
2x10,2x18,3x3,4x25,5x17,6x6,9x2,10x21,17x11,17x20,19x7,23x3,23x17
# windfalls|Sudden money episodes|A pile of cash lands on the Griffins, and it is gone by the end.
1x1,2x1,5x14,10x1,12x1,16x4,18x16,22x7,24x12
# religion|Religion episodes|Popes, prayers, a church for the Fonz, and a few direct meetings with management.
2x2,2x9,3x22,4x18,7x2,7x11,8x2,10x12,12x12,12x13,13x6,16x20,18x19,22x15
# show-business|Show business episodes|Everybody in this family has been on TV, and it always goes to their heads.
2x12,3x2,3x18,4x14,4x28,7x10,8x13,8x15,10x13,10x18,14x11,14x18,22x8,22x14,23x4
`;
