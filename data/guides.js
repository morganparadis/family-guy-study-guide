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
# inventions|Stewie's inventions|Remotes, clones, shrink rays, and one robot too many, with no time travel required.
1x2,3x11,8x1,8x6,11x21,14x3,14x15,16x17,17x4,17x12,18x15
# doubles|Doubles and copies|Clones, evil twins, holograms, and strangers with a very familiar head.
4x29,8x6,9x12,11x21,12x2,17x12,19x13,21x6,22x6
# lost-relatives|Long-lost relatives|Somebody rings the bell, and the family tree gets another branch.
4x17,5x10,6x11,8x18,10x3,12x11,14x2,14x6,15x20,17x15,19x16,21x12,22x6
# whodunits|Murder mysteries|Bodies in mansions, suspicious neighbors, and one very foggy London.
9x1,10x16,11x16,16x8,16x13,18x10,20x9,23x13
# food|Food episodes|The Griffins open kitchens, enter contests, and eat things they should not.
5x14,6x8,10x16,13x3,14x1,15x2,15x16,22x8,23x6,24x2
# critters|Animals that are not Brian|A parrot, a dolphin, an evil turtle, and a swarm of angry bees.
3x17,6x12,10x14,11x6,15x11,18x5,19x3,19x19,21x16,24x12
# dogs-life|Brian is still a dog|He reads and drinks, but there are still dog shows, obedience school, and a shock collar.
1x7,3x1,3x13,7x5,8x8,13x15,15x13,16x10,18x11,19x16,20x3,23x12
# makeovers|Makeover episodes|New hair, new teeth, new bodies, and personalities to match.
2x17,4x4,4x10,6x8,7x13,11x3,13x4,16x18,17x10,18x11,19x12,20x11,24x11
# disasters|Storms and disasters|Hurricanes, shipwrecks, blackouts, and the end of the world, twice.
2x3,4x12,6x1,8x16,10x2,11x1,11x17,18x1,18x19,24x3
# trapped|Stuck together|Locked in, glued up, buried, or held at gunpoint, with only each other to talk to.
3x19,4x27,8x17,12x3,14x18,15x10,18x12,20x16,21x6,22x7
# online|Trouble on the internet|Apps, trolls, scams, and posts that should have stayed in drafts.
14x12,14x13,15x14,16x6,17x19,18x16,20x1,21x8,21x14,21x19,24x3,24x11,24x13
# pretending|Living a lie|Fake names, fake husbands, fake veterans, and a fake death or two.
2x6,2x14,8x13,14x2,14x18,16x14,18x18,19x17,20x3,20x12,21x13,22x11
# moving-out|Somebody moves out|Bags get packed, and the house is never quiet for long.
3x1,6x2,7x5,8x10,10x4,11x13,11x20,15x17,16x6,18x3,19x17,20x7
# bad-habits|Bad habits|Cocaine, cough syrup, energy drinks, and a latte worth stealing for.
3x1,9x8,9x10,12x15,13x3,14x1,17x2,20x16,23x13,23x17,24x1,24x2
# stewie-in-love|Stewie in love|A daycare crush, a playhouse wedding, a mail-order bride, and one very patient bear.
2x15,4x8,5x7,8x13,12x3,14x17,19x14,23x15,24x13
# open-for-business|The Griffins open a business|Bars, bakeries, a hotel, and a TV station, and most of them are closed by the end.
1x4,4x14,5x14,13x3,13x11,15x2,15x16,15x18,20x7,21x18,22x8,23x6
# hostages|Kidnapped and held hostage|Somebody gets tied up, locked up, or carried off, and it is often a Griffin doing the carrying.
1x5,2x2,4x10,4x25,5x8,6x5,9x11,10x20,12x3,19x15,21x6,22x7
# contests|Contests and competitions|Trophies, tiaras, a prize pumpkin, and a race up the tallest mountain in the world.
2x5,2x20,3x15,5x9,5x15,7x16,10x16,11x1,14x13,16x10,23x0
# phases|Peter goes through a phase|He becomes a feminist, a pirate, a redneck, and a millennial, and he commits to every one.
2x8,5x11,5x12,6x12,8x12,11x17,12x17,13x10,16x18
# on-the-run|Griffins on the run|They hide in the South, in Texas, in Springfield, and once in a library.
3x12,4x9,5x15,10x4,12x18,13x1,15x7,24x2
# marriage-trouble|Peter and Lois in trouble|Separations, jealousy, bad counseling, and one memory loss that came with benefits.
3x6,3x19,6x10,7x8,8x10,13x18,16x3,17x16,22x5,23x13,24x5
# peter-and-chris|Peter and Chris|Hunting trips, fat camp, phony memorabilia, and other ways for a father and son to bond.
2x11,2x21,3x5,10x16,14x5,19x12,20x18,21x9
# carter|The Carter list|The richest man in Rhode Island, usually at his worst. Lois would like an apology for most of these.
3x13,3x14,4x10,7x7,7x12,8x9,9x3,10x9,11x3,11x22,12x8,12x14,14x12,15x8,15x13,16x4,17x5,18x3,20x7,21x15
# mayor-west|The best of Mayor West|The strangest man ever to run a town, plus the cowboy cousin who took over his job.
2x19,4x23,4x25,5x17,8x3,9x15,11x16,14x14,17x20,19x7,20x10,20x19,21x10,21x12,22x3
# brian-versus-stewie|Brian versus Stewie|Beatings, revenge, and one snub at a wedding. They always make up by the next trip.
4x20,11x10,14x3,14x4,16x11,17x4,19x13,21x4,21x16,22x7,24x13
# lois|When Lois has had enough|She takes a job, a black belt, a hostage, or somebody else's shampoo.
2x7,2x15,3x7,4x9,4x10,5x6,5x17,7x10,9x5,9x9,11x6,19x15,20x1,20x16,21x17,22x11,23x4,23x14
# newsroom|Live from Channel 5|The news team is worth watching, as long as you do not need the news.
3x8,4x28,9x9,10x13,14x18,17x10
# cleveland|Cleveland gets a turn|A cheating wife, a goodbye, a comeback, and the end of a career at the post office.
4x5,7x1,12x20,13x13,14x9,14x19,21x5
# peter-tells-a-story|Peter tells it his way|The power goes out, a storm blows in, or a door is locked, and Peter has a story that is not quite how it went.
4x27,6x1,7x15,8x20,9x18,11x8,18x19
# abroad|Out of the country|London, Italy, Russia, India, and one unlucky stop in North Korea. Pack light.
3x20,4x13,5x4,5x10,7x3,10x20,12x5,14x10,14x12,14x20,17x7,19x5,21x7,21x19,21x20,23x11
# lawsuits|See you in court|Somebody sues, somebody is sued, and Peter is under oath, which has never helped.
2x19,5x1,11x14,20x13,24x12
# fights|Put up your dukes|Boxing, wrestling, martial arts, and grown men who should be at home.
3x7,4x5,9x5,9x11,10x23,13x1,14x6,16x4
# fame|Famous for a week|A Griffin gets a taste of stardom and is unbearable by the second act.
3x18,4x4,9x6,12x7,17x9,17x19,20x1,22x8
# rupert|The Rupert list|Love, loss, and stuffing. He has never said a word about any of it.
5x1,5x9,11x18,12x3,16x11,19x2,23x11,23x15,24x13
# babies|New arrivals|Babies who were planned, babies who were not, and one litter of puppies.
3x11,4x22,7x7,8x6,13x12,22x1
# friends-fall-out|Friends fall out|The guys at the Clam stop speaking, or somebody new gets a seat in the booth.
6x3,8x7,12x7,12x11,13x16,14x7,14x19,16x2,21x5,23x17
# guys-trips|The guys hit the road|Four friends leave town with a plan. The plan does not come back with them.
10x8,11x5,12x13,13x14,14x4,14x10,15x10,16x14,16x19,21x10,24x3
# jealous-peter|Peter gets jealous|Of a hero next door, a cowboy, a ping-pong table, or his own good friend at work.
1x5,3x19,4x3,8x7,15x15,15x17,19x7,20x16,21x5
# brian-the-writer|Brian the writer|How is that novel coming along? Badly, for about 20 years.
4x15,6x10,7x12,8x15,9x6,11x10,14x1,21x16,22x2,23x18,24x0
# brewery|A day at the brewery|The work, the bosses, and all of the ways that Peter has lost this job.
2x20,4x13,4x16,5x5,7x6,8x14,9x13,15x8,16x5,17x9,19x8,20x8,20x20,21x5,21x18,22x2,23x3
# drunken-clam|A round at the Drunken Clam|Owners, fires, and the best booth in Quahog.
3x4,4x3,4x28,11x19,12x16,13x12,16x15,18x12,22x12
# meg-in-love|Meg in love episodes|A convict, a chicken, and a gay best friend. She keeps trying.
3x8,3x18,5x8,6x7,8x11,9x12,10x7,10x10,11x7,18x9,19x6,20x15,21x20,23x5,24x4
# chris-in-love|Chris in love episodes|A teacher, a chief's daughter, and at least one mannequin.
4x2,4x13,6x12,8x12,10x13,11x22,12x18,13x11,15x5,15x19,19x5,20x18
# meg-jobs|Meg gets a job|She has worked harder than anyone in that house, and nobody has noticed.
2x5,3x8,5x3,6x2,10x18,11x19,13x9,13x13,22x13,24x4
# lois-jobs|Lois gets a job|Boxer, mayor, model, and very briefly a teacher.
2x15,4x10,5x5,5x6,5x17,7x10,9x5,11x14,12x9,14x17,18x10,23x4
# brian-jobs|Brian gets a job|Proof that he can earn money. It never lasts.
3x1,3x2,4x2,4x15,4x23,5x2,12x11,13x4,15x3,15x13,16x7,23x13
# behind-the-wheel|Trouble behind the wheel|Hand over the keys. All of you, including the baby.
1x2,4x19,4x28,5x3,8x8,10x4,10x9,17x19,19x11,20x10,21x3
# in-the-air|Up in the air|Planes, blimps, parachutes, and one accidental rocket launch.
1x1,2x15,5x12,11x9,11x15,11x17,15x10,16x2,23x1,23x6
# at-sea|Lost at sea|Fishing trips, cruises, and boats that should have stayed at the dock.
3x10,4x12,6x4,13x7,16x19,18x1,18x17,20x13,22x5,23x16,24x3
# peter-and-meg|Peter and Meg|He can be a good dad to her. You just have to know where to look.
4x8,6x7,12x19,15x18,16x8,17x11,17x15,17x19,21x14,23x5,23x7
# stewie-and-chris|Stewie and Chris|The two brothers nobody thinks of as a team.
12x15,13x7,15x15,17x2,19x2,19x3,20x20,23x6
# ghosts|Ghosts and Death|The Grim Reaper, a few famous spirits, and one very haunted backyard.
2x6,3x6,4x26,5x18,8x2,9x10,16x9,17x20,20x4
# not-real|None of it was real|Dreams, jokes, hoaxes, and endings that take it all back.
2x3,8x16,18x10,18x13,18x17,20x15,22x10
# knows-its-a-show|The show knows it is a show|The Griffins look right at the camera and talk business.
15x4,16x1,16x16,17x16,18x1,18x4,19x4
# under-the-knife|Under the knife|Transplants, nips, tucks, and a baby with a scalpel.
2x17,6x3,9x8,15x3,17x13,19x12,20x1,21x5,21x8
# brian-causes|Brian has a cause|He means well. He also wants you to know that he means well.
4x11,4x25,7x11,7x12,8x8,18x5,19x8,23x16,23x17
# ida|The Ida list|Quagmire's parent, from the first visit on.
8x18,12x3,14x7,16x19,17x13,18x2
# big-and-small|Bigger and smaller|Shrunk, stretched, bulked up, or ballooned.
2x17,3x11,3x21,4x22,7x13,15x16,17x2,17x4,19x3,20x11,24x11
# goldmans|The Goldmans|Mort, Muriel, Neil, and a pharmacy with a fire problem.
3x8,4x8,7x3,8x14,10x15,13x15,16x19,19x14
# fathers-and-sons|Fathers and sons|Stern ones, missing ones, and one who works for the Pope.
2x2,4x16,5x10,6x11,12x11,14x2,14x5,15x20,21x12,23x1
# giant-chicken|Peter versus the chicken|It all started with a coupon, and it is not over.
10x23,16x4,18x17,19x10,23x5
# peter-gets-fired|Peter gets fired|He always finds another job. That is the worrying part.
4x28,8x14,9x13,12x9,16x5,20x8
`;
