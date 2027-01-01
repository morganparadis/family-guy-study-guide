// Running gags, recurring characters, and themes, tied to the episodes they appear in.
// "# name | kind (gag, who, theme, spoof) | what it is", then one line per episode: "season x episode | what happens".
// Episode 0 means that season's special. Not every appearance is listed.
const GAGS_RAW = String.raw`
# Giant chicken fights|gag|Peter and Ernie the Giant Chicken drop everything for a long, destructive brawl. There are four big ones, plus a short one, one in reverse, and one with real people.
2x3|The first fight, over an expired coupon
4x3|The rematch runs through a train, a cruise ship, and an airport
5x16|They make up over dinner, then fight about the check
8x10|A quick one. Ernie's beating brings Peter's memory back
10x23|A dented car sets off the biggest one yet
11x4|An old fight plays in reverse
16x1|Ty Burrell stars in a version with real people
# Cleveland's bathtub|gag|Something wrecks the front of Cleveland's house while he is in the tub, and he slides out with it.
5x3|The first time it happens
5x8|A giraffe that Peter stole breaks the wall
7x6|Peter inflates a giant balloon inside the house
7x8|Peter backs his car out of the driveway
8x3|Dan Aykroyd sets off a missile
8x4|Peter throws Brian out a window
8x20|Cleveland does it as R2-D2
11x4|The gag runs backward, with Peter as a human cannonball
12x20|Cleveland moves home and Peter hits the house with the moving truck
13x1|Cleveland's plane crashes instead
18x19|Peter borrows from the house and the tub falls out
24x9|Brian wrecks the house as payback
# Peter hurts his knee|gag|Someone falls, grabs a knee, and hisses in pain for much too long.
2x20|Peter trips on the way home with his winning scroll
4x15|Peter does it in a spoof of the A-Team opening
7x10|Lois takes the fall
8x20|A giant walking tank does it
10x22|Peter's British double does it
18x18|The original fall is revisited
19x17|A villager trips in front of his hut
# Cool Whip|gag|Stewie leans on the "h" in words like "whip," and it drives Brian up the wall.
5x8|Stewie asks for some with his pie
7x1|This time the word is "ruined"
7x5|Stewie tries it on New Brian
7x11|Stewie annoys Patrick Stewart with "wheat"
10x22|British Stewie points out how he says it
12x10|It slips into a Little Red Riding Hood story
12x16|Stewie praises a real whip
15x7|A classic book gets the treatment
16x10|This time the word is "whims"
17x7|The family's hot chocolate gets whipped cream
17x17|Stewie tries "whirlpool" and Brian ignores it
19x3|Chris calls Stewie out over "wheat"
19x13|Stewie says "Uber" with a hard U
19x16|Stewie tries the routine on Chris
21x3|It returns with Stewie's new car
# Surfin' Bird|gag|Peter's favorite song is by the Trashmen, and everybody has heard about it.
7x2|Peter finds the record and will not stop playing it
8x10|With no memory, Peter thinks the song is new
8x16|Peter sings it to get out of jury duty
9x3|Peter turns it into a ballad
10x17|Peter forgets who he is and finds the song annoying
15x4|Peter sings it at the bar and gets hit with a bag of nickels
17x18|The glued-back-together record turns up
18x13|An old Peter asks for a slow version on his deathbed
18x19|Adam and Eve get to it while naming things
19x11|A hello from Joe sets Peter off
19x13|The Peter robot mixes it with "Bad to the Bone"
20x2|The Trashmen version plays
20x5|Quagmire plays it for his passengers over the speakers
20x13|Brick puts on a whole musical based on it
# Conway Twitty|gag|When a scene needs a distraction, the show cuts to a real Conway Twitty performance.
5x13|The first two performances
6x7|He fills in when Meg is left at the altar
7x9|Peter uses him to distract an angry Lois
8x2|Quagmire says he won't miss this gag
9x18|He sings in a Darth Vader helmet
11x6|He sings in a Justin Bieber wig
12x13|God passes along a request to stop
14x5|Young Peter starts a song and adult Peter cuts it off
18x13|Peter sees him in the afterlife
18x18|An earlier performance is revisited
# Road House|gag|After watching the Patrick Swayze movie, Peter kicks things and says its title.
8x4|Peter buys the DVD and starts kicking
8x9|Peter is still at it
9x13|Another kick
10x22|Peter's British double says "Row House"
11x14|Peter declares "Brown House"
12x21|It becomes "Toast House"
13x1|Homer kicks Peter and steals the line
16x9|Peter runs through several variations
16x17|Brian tries the phrase in Peter's body
19x16|A kick to the head through a window
22x9|It becomes "Road Couch"
# Kool-Aid Man|gag|People say "Oh no!" and a giant pitcher bursts through the wall.
1x1|He crashes Peter's trial
4x24|A car comes through his own wall
5x6|He lines up to calm Stewie down
6x4|He crashes another trial
9x12|Evil Stewie lures him in and shatters him
10x5|Brian and Stewie make him miss his cue
11x12|His parents meet his girlfriend
13x1|He turns up in the wrong town
15x4|He attends the cast party
16x17|He swaps bodies with Bruce
18x17|Peter imagines him
18x18|Meg remembers his first crash
19x6|He interrupts a wedding, then backs out
19x15|He stands by, silent
# "Whaaa?"|gag|A character, usually Chris, gets bad news and says "Whaaa?" These are the best ones.
2x11|Chris learns he may never see his father again
4x13|Chris learns he has to get married
5x13|Peter walks in on Lois and Bill Clinton
8x11|Meg learns she is going to prison
8x20|Chris says it as Luke Skywalker
15x2|It comes up during Spanish homework
18x1|An umpire calls the joke old
19x3|Stewie repeats it in couples therapy
23x4|Peter learns that Lois's stand-up act is about him
23x10|Chris says it as a murder suspect
23x12|Chris is accused of texting
24x8|Chris works it into Hamlet
# Wilhelm scream|gag|The famous stock scream from old movies, dropped into the show's big action scenes.
4x1|Heard in the car chase
4x12|Heard when a time-traveling car hits a wall
5x16|Heard in the chicken fight
6x1|A stormtrooper screams when a wall blows
6x12|Heard in a pirate duel
8x11|Heard when a news helicopter hits a water-skier
8x20|Heard in the snow battle
9x18|Heard at the monster pit
10x7|Heard in a roller coaster crash
10x23|Heard in the chicken fight
13x1|Heard in the fight with Homer
# Barbershop quartet|gag|Four singers in striped vests deliver bad news in cheerful harmony.
1x7|Meg wants Brian to win a dog show by imitating a whole one
4x5|They sing a patient's diagnosis
4x22|They explain a vasectomy to Peter
8x1|They are singing bees in a Disney-style world
11x4|They walk backward
19x4|The diagnosis song plays in the next room
# "Big fat phony!"|gag|A kid based on Holden Caulfield shows up to call someone a phony.
3x8|His first target fakes playing a keyboard
8x20|He says it as an Imperial officer
16x4|He heckles the title card
18x9|He exposes a mall Santa
19x8|He joins a crowd of protesters
# Wacky inflatable tube man|gag|Al Harrington has far too many wacky waving inflatable arm-flailing tube men to sell.
4x29|The original commercial
6x1|A droid version appears
16x4|One turns up on the dollar's trip
16x8|Brian watches a whole family of them
# Evil Monkey|who|The monkey in Chris's closet, who points and shakes and is not so evil after all.
2x15|His first appearance
2x21|Another early scare
3x11|He is back in the closet
3x15|He catches his wife cheating, which explains a lot
4x1|He is there when the show returns
4x10|He relaxes while the family is away
5x1|Peter meets him and thinks he is Meg
5x4|Chris sings a metal song about him
5x6|He lines up to calm Stewie down
5x17|He joins the Jehovah's Witnesses
6x11|Brian's son beats him up
7x3|Stewie copies his pose
7x12|He pops up in a musical number
8x5|Chris catches him and learns his story
8x20|He is a creature in the asteroid cave
19x2|He helps Stewie with a photo collage
19x7|He joins an animal sing-along
# Greased-Up Deaf Guy|who|A slippery man whom hardly anybody can catch.
3x1|He is a contest at the company picnic
4x1|He is back when the show returns
4x2|He runs through a school movie parody
4x10|He runs through the pharmacy
4x29|He distracts Brian for Stewie
9x8|He is a contestant on The Price Is Right
11x4|His origin story, told in reverse
15x4|He attends the cast party
19x9|He is back once more
# Buzz Killington|who|A gentleman from the 1800s who ruins every party.
5x5|He brings etchings to a drinking party
6x3|He tries out to replace Joe in the group
7x5|Stewie compares New Brian to him
23x4|He ranks third on the comedy leaderboard
# Consuela|who|A maid who will not leave and always needs more Lemon Pledge.
6x3|Her first appearance, running the maids' union
6x5|She answers Superman's door
7x7|She is on a game show
8x8|The Griffins hire her and regret it
8x11|She visits her son in prison
8x19|She passes along the dirty joke
8x20|She is Darth Vader's maid
9x1|She works at James Woods's mansion
9x7|She asks Santa for Lemon Pledge
9x9|She can't repeat a phone number
9x18|She runs palace security
10x4|She takes Stewie home and wants to keep him
10x9|She is caught up in Carter's car crash
10x19|She cleans a weapons room
11x9|She moves the Griffins' house
11x10|Quagmire takes her to the theater
11x12|She meets her husband at the border
11x17|She helps win a curling match
13x1|She sits by Bumblebee Man in court
14x15|She is dressed as Dr. Hartman
14x20|She is married to Jeb Bush in a cutaway
15x19|She turns out to be Isabella's aunt
16x1|She is shocked to learn who voices her
16x15|Brian hits her car and needs money
19x13|She has a robot version
23x15|She is let down that the space program has nothing to do with cheese
24x12|She takes one look at the wrecked cabin and throws it away
# Vern and Johnny|who|An old-time vaudeville singer and the pianist who plays along.
2x2|Vern makes his first appearance
4x3|They perform
4x12|They perform again
4x18|They are back again
4x23|They play the talent show
5x4|Stewie shoots them and says they are done
6x9|They return as ghosts
14x15|They are among the sidelined characters
18x17|They are on a cruise ship of the dead
# Phineas and Barnaby|who|Two strongmen from the 1800s who love old-fashioned exercise.
2x17|They see Stewie roll into a trash can
3x15|They ride high-wheel bikes
5x13|They return when Peter gets in shape
14x15|They are among the sidelined characters
16x5|They work at the brewery
# Live studio ostrich|who|The only member of the studio audience, and he laughs at everything.
7x7|He watches a sitcom alone
9x18|He is aboard Jabba's barge
15x4|He is in the audience
15x20|He laughs along with Peter's many kids
16x1|He laughs along with a sitcom spoof
16x4|He chuckles at Jesus's joke
16x17|He swaps bodies with Fouad
19x7|He joins an animal sing-along
19x13|He has a robot version
23x2|Peter tells him a joke and he does not laugh
# Death|who|The Grim Reaper: works hard, lives with his mother, bad at dating.
2x6|He sprains an ankle and Peter covers for him
2x20|He collects fraternity brothers and has a few beers
3x6|Peter helps him get a date
3x9|He brings his dog to collect Brian
3x21|Young Peter laughs in his face
4x6|He sings backup in a song about Peter that was cut
4x12|He warns the guys about a giant wave
4x21|He comes to Quagmire's fake funeral
5x18|He sends Peter back to 1984
9x10|He shows Peter life without alcohol
10x9|Carter hits him with a car, and Superdeath comes for him
12x13|He tells Cleveland that his show is canceled
# James Woods|who|The actor, playing himself as Quahog's favorite villain.
4x11|He befriends Peter and becomes a pest
4x17|A wooded area is named after him
6x9|He returns and steals Peter's identity
8x15|He takes over Brian's TV pilot
8x20|He plays an Imperial general
9x1|He hosts a deadly dinner party
10x13|Peter and Tom Tucker run into him in Hollywood
13x1|He meets his Springfield counterpart
15x4|He hosts a tour of the show
17x20|The school named after him gets a new name
# Star Wars|theme|The show's favorite source: quick jokes for years, then three full-length parodies.
1x3|A man is frozen like Han Solo
2x2|The family leaves in a familiar escape pod
2x15|Stewie uses Luke's binoculars
2x17|A very large Griffin copies Jabba
3x5|A stormtrooper shoots at a cardboard Luke
3x11|Stewie's air battle copies two dogfights
3x16|Peter quotes Obi-Wan about presents
3x17|A bird wears Boba Fett's helmet
4x3|The award scene copies the first movie's ending
4x5|The Emperor tries to make Cleveland angry
4x9|TIE fighters join a sewer chase
4x14|Stewie duels Osama bin Laden like Yoda
4x16|Obi-Wan warns Peter about the raiders
4x22|Bertram senses Stewie's presence with a Darth Vader line
4x28|Peter tells the news that he cannot find the droids he wants
5x2|Darth Vader works as a meter maid
5x7|Luke gets called out for a boast
6x1|The first movie, retold in full
7x15|Peter keeps the toys in his prison cell
8x5|A chase scene uses the Ewoks' log trap
8x15|Peter's face becomes the Death Star
8x20|The second movie, retold in full
9x18|The third movie, retold in full
10x5|Joe's future body copies a droid
11x2|Peter's meddling turns a drama into space opera
11x15|Peter admits they did too much of it
16x4|Peter has a tantrum like Kylo Ren
16x15|Brian quotes Darth Vader
17x11|Trump and Pence act out Jabba's court
18x9|Meg visits malls with pun names
19x4|Joe doodles TIE fighters
19x8|Brian admits he never saw the originals
22x2|Peter thinks he is using the Force on some automatic doors
22x6|Peter owns a stained Emperor Palpatine robe
22x12|A secret agent borrows a lightsaber
23x9|Bill Burr visits as his usual self
23x14|Chewbacca's actor dies and ruins a vacation
# The Simpsons|theme|Family Guy's long rivalry with Fox's other animated family, from quick jokes to a full crossover.
4x8|A nod to the snowplow episode
4x14|Stewie runs over Homer in the garage
5x2|A spoof of the Butterfinger ads
6x2|Quagmire visits Marge
7x9|Homer shows up at the wrong Simpson party
8x10|Peter borrows "D'oh!" as his catchphrase
10x8|The family sits on a jury
11x2|Peter beats Homer to the punch
13x1|The Griffins visit Springfield
14x3|Peter admits to stealing from the show
15x15|A crime montage crashes their couch
16x1|It comes up in the hunt for an Emmy
16x7|Peter asks Putin about the show
16x16|Peter plays down its history
17x1|Moe's Tavern is on a bucket list
17x9|Mr. Burns watches Peter work
17x16|Its theme is the hold music
18x8|Superintendent Chalmers has a twin
18x14|Homer turns down a job
19x10|Peter compares his chicken feud to Bart and Sideshow Bob
20x3|Lois dresses as Marge
20x8|Stewie finds Bart in detention
20x13|Peter turns into Homer in the hedge
21x6|A hologram turns into Homer
21x15|Homer eats at Bob's Burgers
# Time machine|theme|Stewie builds it to skip teething, and it keeps making things worse.
1x4|Stewie builds the first one
4x12|Peter offers his own DeLorean as proof that he is smart
4x30|Stewie meets his adult self
7x3|Mort mistakes it for a restroom
9x16|Bertram goes back to kill Stewie's ancestor
10x5|Brian and Stewie revisit the first episode
10x22|Stewie goes back to 1994
10x23|A chicken fight spills onto the time pad
11x4|Brian breaks it and time runs backward
12x6|Stewie destroys it, then can't save Brian
12x8|Stewie finds a way to save Brian
12x21|Stewie tries to change his own birth
13x7|Stewie, Brian, and Chris travel together
17x18|Lois finds it while decluttering
18x15|Brian uses it to undo a change to Stewie
19x19|Meg complains about the noise it makes through the wall
21x15|Brian and Stewie visit the Titanic
22x15|Brian tries to stop Christianity
23x8|Brian and Chris use it without asking
23x18|Brian meets famous writers
24x15|Stewie worries that a night with Rupert voided the warranty
# "Road to" trips|theme|Brian and Stewie travel, sing, and bicker, in the style of the old Bing Crosby and Bob Hope movies.
2x13|Rhode Island
3x20|Europe
5x9|Colorado, to get Rupert back
7x3|Germany, by time machine
8x1|The multiverse
9x7|The North Pole
11x21|Las Vegas
14x20|India
# Brian the writer|theme|Brian is always working on a novel, and nobody lets him forget it.
4x7|Stewie grills him about the novel
4x15|Stewie keeps teasing him about it
6x2|The novel gets its title
7x4|Stewie mocks the manuscript
7x12|Carter prints two million copies
8x7|Quagmire uses the novel against him
8x8|The novel wins a dubious award
8x15|His TV pilot gets rewritten
9x6|A quick self-help book makes him famous
10x4|He starts another weak novel
11x10|His play is a hit until Stewie writes a better one
12x11|He writes for his son's TV show
13x8|Meg flatters the novel to get a favor
15x18|He tries to write a sequel to Hemingway
17x18|Lois mocks the novel
18x11|He starts his own holy book
18x20|He is recognized for a book, but it is Stewie's
21x15|A wolf claims to have read the novel
23x18|He puts his name on Twain's work
# Brian the dad|theme|Brian has a son named Dylan and is not much of a father.
6x11|Brian meets Dylan
8x7|Quagmire brings it up in a famous rant
12x11|Dylan is a TV star, so Brian takes an interest
13x12|Stewie offers a second chance at fatherhood
14x11|Peter brings up Brian's actor son
17x1|Dylan comes to the wedding
18x2|Ida asks how the son is doing
19x11|Brian tries to do better with another kid
20x3|Quagmire throws Dylan in Brian's face
22x7|Stewie asks about Dylan
# "Giggity"|gag|Quagmire's all-purpose catchphrase, a happy little noise. He says it far too often to count, so these are the times it was part of the story.
2x12|Quagmire uses the catchphrase for the first time
4x3|The word drifts through a ladies' room before Quagmire is spotted on the ceiling
5x18|In another timeline, Quagmire's kids inherit the catchphrase
10x19|Peter gets a band in honor of the word
14x10|Cleveland asks himself whether anybody else may say it
17x15|A date says it back, and a paternity test proves she is his daughter
20x13|Quagmire corrects a court stenographer's spelling and insists there is no D
20x15|Quagmire mistakes a stuttered giggity for a case of the hiccups
23x9|A new relationship costs Quagmire the right to say it
24x6|A lost 1960s variety show gives the word its own musical number
# Vomiting|gag|Somebody's stomach gives out, usually at the worst moment and for much longer than anyone needs.
2x14|Peter's classroom stink bomb of a fart makes a girl throw up
3x13|Linda Blair spins her head and loses her lunch at Brian's trial
4x8|Peter, Brian, Chris, and Stewie drink ipecac to see who can hold out longest
4x19|Brian's retching reuses the sounds from the ipecac contest
5x8|Brian gets sick after kissing Meg and blames the booze
5x14|Stewie feeds a rat a bottle of sauce, and it comes back up on a steak
5x15|Too much Communion wine makes Stewie sick, and the town suspects Satan
8x17|Stewie loses it while he and Brian are locked in a bank vault
11x4|The ipecac contest runs in reverse as time flows backward
11x11|Peter cannot keep his lunch down while reading Betty Friedan
11x12|Stewie finds out the girl he kissed in the past was Lois
12x6|Vinny notices the carpet still smells like the ipecac contest
17x20|A look back shows Mayor West bringing up a game of Stratego
21x3|A drunken Brian ruins the inside of Stewie's fancy new car
23x16|Seasick pregnant passengers hang over the side of Brian's boat
# "Shut up, Meg"|gag|Meg opens her mouth, and her family, led by Peter, closes the subject with an insult. It happens constantly, so these are the ones that stand out.
5x9|Meg flattens a driver who insults her, and Peter is impressed for once
8x3|A Russian phone call includes the line, with a number replacing Meg's name
8x20|Meg asks why she has so few Star Wars lines and gets her answer
9x11|Trapped behind a tiny window, Peter and Chris waste a rescue chance insulting her
10x2|Bored during a hurricane, the family passes the time picking on Meg
14x6|Peter's cruelty to Meg is traced to the sister who bullied him
21x14|Peter says it from the bleachers while Meg plays basketball
# Peter gets a new job|theme|Peter lands a career he is not qualified for, enjoys it too much, and wrecks it by the end.
1x4|Stuck under house arrest, Peter runs a bar in his basement
2x14|Peter goes undercover as a high school student to fight a drug craze
3x3|A tobacco company makes him president of the toy company to distract him
3x9|Out of work, Peter chases his dream of jousting at a Renaissance fair
4x13|Peter starts at the brewery and is quickly disillusioned
4x20|Tom Brady gets him a spot on the New England Patriots
4x24|Peter writes steamy books that sell all over Quahog
5x3|He protests a superstore until its air conditioning wins him over
5x14|His new restaurant becomes a hangout for Joe's friends in wheelchairs
8x9|Peter takes a turn as a corporate mogul
8x14|Peter stalks local celebrities as a paparazzo until Ollie Williams breaks his glasses
10x13|Peter goes to Hollywood as Tom Tucker's agent
11x20|Peter buys a farm and ends up running a drug lab
15x5|Peter drives for Uber until angry cabbies burn the car
15x9|Peter learns a mall Santa can get away with anything
15x12|A failed podcast turns Peter into a club DJ
15x18|Peter fills in as principal, and Meg wants her bullies punished
17x10|White hair gets Peter a news desk, where he reads fake stories
22x2|Peter works at the grocery store that Lois uses as her escape
22x14|Peter coaches Brad Pitt on being fat, then takes over the role
# Peter's bad vehicles|gag|Peter should never be trusted with an aircraft, but the Petercopter and the Hindenpeter happened anyway.
1x1|Peter dumps his welfare money out of a blimp over the Super Bowl
4x5|Peter leaves in the Petercopter and wrecks the Hindenpeter
8x8|Lois questions the Petercopter, just as Joe once did
11x22|Peter fakes being royalty with a helicopter carrying a yacht carrying a limo
15x4|SEAL Team 6 borrows the Petercopter to hunt Osama bin Laden
18x17|The Petercopter turns up as Peter looks back from a coma
20x16|Peter tries to toss the Petercopter while cleaning out the garage
21x2|The Hindenpeter crash is remembered as the reason Peter went on pills
# Joe gets his legs back|theme|Joe finds some way to stand up again, and it never lasts long enough to matter.
3x5|A sled crash fixes his legs until his son Kevin runs into him
4x12|He gets an executed prisoner's legs, but the donor was paralyzed too
6x3|A leg transplant has Joe walking again
7x15|Three Stephen King stories each find a new way to ruin his legs
7x16|A palm reader says he was once an octopus with shark-bitten legs
9x17|Joe walks to win Bonnie back, with Quagmire secretly strapped to him
14x8|Running with the bulls leaves Joe unable to move below the neck
22x4|Joe plots to harvest a friend's legs and settles for Cleveland's
22x15|Advanced medicine lets Joe walk in an alternate present
24x14|A pill gets him sleepwalking as a laid-back party guy, Joey Goodtimes
# Stewie vs. Lois|theme|Stewie swears he will destroy his mother, though the plan keeps losing ground to actual affection.
3x7|He hides a time bomb inside her, set for her 50th birthday
5x1|Stewie finally adores Lois, then gets sick of her and turns evil again
5x11|Stewie writes his final wishes and leaves killing Lois off the list
6x4|Lois returns alive at Peter's murder trial and names Stewie as the shooter
6x5|Lois arms herself from Stewie's own stash and storms the Oval Office
9x1|Stewie shoots Diane Simmons because only he gets to kill Lois
10x19|Stewie falls for Penelope when he learns she finished off her own mother
16x12|A therapy session looks at how Stewie has changed since his matricidal days
17x3|A boy named Hudson interrupts Stewie's drone attack on Lois
19x1|Stewie says "Mommy," then tells Brian it was only a trick
19x13|A killer robot that looks like Peter comes after Stewie
24x1|Stewie confesses his murder plans to Lois over a meal at IHOP
# Brian's habits|theme|Brian reaches for a martini, a joint, or something worse, and usually calls it sophistication.
3x1|A job sniffing out drugs at the airport leaves Brian hooked on cocaine
3x2|Fresh out of rehab, Brian heads to Los Angeles to start over
3x17|Brian drives drunk and winds up in front of a judge
4x7|Free martinis persuade Brian to join a dating show
4x19|Brian admits drinking is why he quit singing on stage
4x28|Brian tries curing Stewie's drinking with five martinis, and the Clam gets hit
6x11|Brian and his son Dylan finally bond over smoking pot
7x5|New Brian borrows the martini line and asks for hugs
7x12|A failed drug test leads Brian to campaign for legal marijuana
10x2|Brian takes mushrooms during a hurricane and cuts off his own ear
14x13|The booze at the racquet club convinces Brian to play tennis
20x10|Brian drunkenly rants against Christmas and ends up arrested
21x3|Stewie picks up a drunken Brian and regrets it immediately
23x13|Brian falls off the wagon with a bottle of shoplifted rum
# Christmas|theme|The Griffins try for one nice holiday and usually get theft, wreckage, or a visit from Jesus.
1x5|Joe says he was paralyzed fighting the Grinch over an orphanage's presents
3x16|The family's first full holiday episode brings in KISS as guests
4x12|Peter wants fishing money to pay for his own holiday album
9x7|Brian and Stewie head for the North Pole and hear how overworked Santa is
11x8|Peter tells his own version of the Nativity
12x6|Stewie time travels ahead to get the new toys early
12x8|Carter cancels the mall carnival, so Peter tries to fix his holiday spirit
13x6|Peter and Lois bump into Jesus at the Quahog Mall
15x9|The real Santa takes on Peter, a drunken mall version of himself
16x9|Patrick Swayze's ghost gives Peter the Dickens treatment
18x9|Meg loses her faith in Santa until she meets the real one
19x3|A photo card with a squirrel reduces Stewie to tears
19x9|Lois quits the holiday, then sneaks home like the Grinch
20x10|Brian drunkenly drives into Mayor West's nativity scene and hides the evidence
20x15|Meg compares her mistake to Bill Belichick's holiday album
22x9|Lois sells the television to pay for presents
23x15|Meg asks Santa for a bathroom stall named after her
# Halloween|theme|Costumes, candy theft, and cruel pranks take over whenever October reaches Spooner Street.
6x11|Stewie offers Brian the cape Peter wore as Count Crotchula
9x4|Peter and Joe prank Quagmire while Brian teaches Stewie to trick-or-treat
10x13|Peter finds out Tom Tucker once played Michael Myers
12x3|Digging through storage turns up Oscar, Stewie's first teddy bear
12x16|Stewie reminds Brian about a costume that was a bad choice
15x16|Peter says his food truck makes him happier than a holiday squash
18x13|An old man costume sends Stewie into a fantasy about aging
19x12|Peter sells Quagmire a costume cap as Sully Sullenberger's own
20x3|Stewie hunts the thief who took half his candy
21x6|Peter wanders into a hall of holograms at the carnival
22x6|Peter's Emperor Palpatine robe has a stain no dry cleaner can beat
# Bruce|who|A soft-spoken local who works nearly every job in Quahog and builds a home life with Jeffrey.
1x3|He makes his debut as a performance artist
4x5|He teaches a CPR class and hands out Oreos afterward
5x10|He hypnotizes Peter, and the truth about Francis comes out
5x16|The show finally gives the performance artist a name
6x1|He plays Greedo, a bounty hunter who loses to Peter's Han Solo
6x4|He is Peter's lawyer in the trial over Lois
8x12|He rescues Chris and Stewie when the boys go missing
8x19|His bowling alley job makes him a stop on the dirty joke trail
8x20|He joins the Empire's officers as Piett
9x10|He goes to the same AA meetings as much of the town
10x12|He leads a children's sing-along at the library
11x8|He plays the angel in the Griffins' Nativity story
11x16|He serves on the murder trial jury and asks for a break
12x1|He and Jeffrey sail off to Block Island on a sailboard
14x14|He is 52, but he told Jeffrey that he was 39
17x1|He is the judge who marries Brian and Jess
17x17|Waste management joins his very long resume
18x18|He hands Meg's license to the wrong person at the bowling alley
19x2|He overhears Chris talking about sleeping under a bear
19x3|He counsels Chris and Stewie and calls Stewie "Stewart"
19x6|Family pressure pushes him to propose to Meg, and she accepts
21x14|He advises letting Stewie's split personalities sort themselves out
21x15|He volunteers at the orphanage
21x16|He claims a gerbil that is in poor shape
21x17|He is the only neighbor interested in the homemade taffy
22x1|Meg carries a baby for him and Jeffrey
22x3|His rival sales booth loses to Stewie and Brian by pure luck
23x13|He and Jeffrey spend time with Stewie and a new friend named Dennis
24x2|An angry mob convinces him to leave
# Herbert|who|The whistling old neighbor with a walker, an elderly dog, and a surprisingly eventful war record.
3x12|He fills the Griffins' answering machine while their paper boy is away
4x16|Chris breaks his window and works off the debt with chores
4x26|He battles an evil tree to save Chris
5x6|Stewie uses his dentures as bait for the Tooth Fairy
5x11|He replaces Chris with a new paper boy, Kyle
6x1|He is Obi-Wan and rescues Luke from a Tusken Raider
6x3|He sings some of "Y.M.C.A." at a club stand
6x6|He sings at the Veterans Day event, and his Army past comes out
6x10|He babysits, and Chris finally gets suspicious of him
8x3|Stewie asks why the neighbors put up with him
8x20|He returns as Obi-Wan in a vision on an ice planet
9x1|He drives an ice cream truck to the mansion
9x11|He recognizes Chris's new friend Franz as a Nazi camp commander
10x4|He wins the concert tickets that Stewie wanted
11x12|He coaches Chris on asking out his grandniece
11x13|He takes in runaway Chris, then throws him out for being a slob
11x16|He is among the jurors who come around to a possible innocent verdict
14x3|He finds a pile of dumped robots and suspects a trap
16x16|He insists in every decade that he is not a man named Roy Mitchell
23x4|He is part of the local stand-up scene
23x6|Stewie sneaks into his house, where the bookshelf is full of trap levers
24x5|He plays Chris an old Andrews Sisters tune
24x6|He is the Gandalf of a fantasy adventuring party
# Dr. Hartman|who|Quahog's only doctor for everything, with shaky skills, awful bedside manner, and no sense of timing.
2x6|He makes his first appearance as the family's doctor
3x11|He sticks himself with needles and faints, so Peter delivers the baby
5x1|Peter sues him over a routine exam
6x3|Peter points out that he sounds just like Carter
7x7|He delivers Joe and Bonnie's daughter, Susie
8x2|His medical records reveal that Lois has Jewish family
9x1|He blames James Woods for mixing up his office skeleton
9x8|He turns out to be a kidney match for Peter
10x12|He diagnoses Stewie's friend Scotty with Hodgkin's disease
10x18|He mentors Meg and leaves her in charge
11x2|He is the lowest-rated doctor at his own hospital
12x15|He pays Lois in Vicodin to go away
13x3|His mother makes him finish his surgeries before he can have a cookie
14x1|He writes Stewie a prescription for ADHD
14x2|He misreads Stewie's chart and says that he will be short
14x8|He leaves his cell phone inside Joe's back
16x4|He is caught running a drug den and gets into a gunfight
16x19|He tries writing the script and finds Mort hard to write for
17x5|He suggests playing Mario Kart against Carter, who is in a coma
17x10|He says that he is getting married and becoming Dr. Ramirez
17x19|He gives Meg a foot transplant
18x1|He prescribes yacht rock to help Peter relax
18x17|He tells Lois that Peter is brain-dead
19x2|He hopes to give Chris's heart to somebody else
19x3|His treatment stretches Peter to a towering height
19x6|He regrows Peter's arms, but slowly
19x10|He shames Peter into visiting a dying Ernie
19x12|He fixes Stewie's face surprisingly well
20x1|His LASIK surgery, with help from his cat, leaves Lois blind
20x7|The town librarian picks him over Principal Shepherd for his money
20x11|He plays a film about exercise bike injuries
20x15|He cannot cure Quagmire's hiccups
21x8|He gives Peter lap band surgery and cannot tie a tie
21x11|He blames Joe for a botched surgery
21x14|He warns Peter not to strain his voice
21x19|He diagnoses Lois with Severe Nerd Damage
22x1|He uses an old circus cannon for Meg's procedure
22x3|His old Mr. Potato Head wins Peter's heart
22x9|He blames Kevin James's evaporating body on fading fame
22x14|He brings a woman in a coma to a movie premiere
23x9|He nearly runs over Stewie in a parking lot
24x7|He calls Meg on the road to say that she is healthy
24x12|He finds a G.I. Joe figure stuck inside Peter
# Seamus|who|A salty old sailor with wooden arms and legs, who turns out to have screenwriting dreams.
3x10|He warns Peter about Daggermouth and says that his father was a tree
4x12|He sends Peter to a fishing spot in the path of a hurricane
5x1|He shows Peter a set of posters stored in his wooden arm
5x15|He tries out for church organist
7x7|Peter learns that his whole body is wood and wonders how he lives
7x15|He plays the brutal guard captain in the prison story
9x1|He blames James Woods for the loss of his arms and legs
11x2|He complains that Peter's meddling makes Anderson Cooper spin too much
11x12|His last name turns out to be Levine
12x10|He is the knight in charge of the glass slipper
16x4|He writes his number on a dollar and gets a date with Meg
18x1|He takes over the mayor's spot in the opening titles
18x3|He finishes second in the pie contest
18x6|He courts young Lois with ordinary arms and legs
18x9|He has a son named Woody, who has wooden limbs too
20x3|He brings Brian an enormous script for a movie called "Ocean's 1"
20x9|He knocks out the villain in the detective story
20x13|He joins Brian and Stewie in making water puns
21x9|The whole episode turns out to be his award-winning screenplay
21x16|He shows off shelves built into his arm
22x5|He lends Peter a boat for a last-minute anniversary
23x4|He flops at stand-up, and his parents are disappointed trees
23x15|His wooden limbs cost him a trip to Mars
24x15|He loses his limbs over two battles at Bull Run
# Jesus|who|He lives quietly around Quahog, between family trouble with his dad and the odd party trick.
2x2|He is found out on the golf course
3x16|Stewie plays him as a baby in the town Christmas pageant
4x1|Peter pictures himself in the role for a movie sequel
4x18|Peter mixes up his story with "Quantum Leap"
5x15|Stewie daydreams about meeting him
7x2|Peter finds him working in a record store and makes him famous
8x2|He tells the Griffins that every religion is nonsense
8x16|He has a talk with Mort on the supposed last day on Earth
12x13|He is Carrie Underwood's jealous boyfriend
13x6|Peter and the guys try to help him find love before Christmas
17x16|He loses his temper in church while everybody stares at their phones
18x19|He tells Mary Magdalene about supper plans with the guys
20x11|He answers Peter's prayer but refuses to help him win an Emmy
22x15|He would rather do stand-up comedy than be worshipped
23x11|A customer has a problem with a table he built
# God|who|The Almighty is a distracted bachelor whose flirting, bad habits, and mistakes cause trouble on Earth.
1x1|He is embarrassed when a priest tells the story of Job
2x7|He invents Shrinky-Dinks and gets jumped by Albert Einstein
2x9|He sends plagues after Peter poses as a faith healer
2x12|Meg begs him to strike her down, and he nearly does
4x3|His lightning trick kills his date and sets the Clam on fire
4x27|He starts the universe by lighting his own gas
6x4|Peter compares his murder arrest to one of God's mistakes
7x2|He quits smoking and becomes hard to live with
11x8|An angel lets him pick from Mary and Joseph's list of names
12x13|The guys search the world to ask him to stop fixing football games
12x15|Stewie claims to be a better coach than him
16x20|He shares a slow elevator with a comatose Peter
18x19|He throws Adam and Eve out of paradise and into Jacksonville
22x15|He ends up as a mailman after Brian erases religion
24x6|He gets a prayer from Peter, and an angel named Jerry clears the snow
# Mayor West|who|Quahog's gloriously strange mayor fights zombies, water thieves, and common sense; his cousin Wild West later takes over.
2x12|He makes his first appearance on the show
2x18|He tells Peter that the Griffin house is not part of the United States
2x19|Meg reports on his costly hunt for water thieves
3x21|He rolls in toxic waste to get superpowers and gets sick instead
4x5|Quagmire hides at his mansion and cannot stand it
4x21|He wants Quagmire's coffin sealed in concrete to stop zombies
4x23|He hires Meg as an intern
4x25|He bans gay marriage to distract voters from an expensive statue
5x6|He chases a pizza man with a crossbow that fires cats
5x8|He sends the whole police force to Colombia over a movie
5x17|Lois runs against him after he allows toxic dumping
6x2|He dates Jillian and moves into her apartment
7x12|He makes marijuana legal after Brian's big musical number
8x3|A code phrase wakes him as a sleeper agent who launches a missile
9x15|He marries Lois's sister, Carol
10x21|He happily closes the city government but keeps his column
11x2|He shoots the ratings boxes over a change to his favorite show
11x7|He trades jobs with a bird
11x12|He fights another mayor to win back Carol
11x16|He stands trial for the murder of an aide
12x10|He is Cinderella's fairy godmother
13x13|He leaves therapy with ducks on his feet
13x14|He gives Peter the key to the city for an accidental rescue
14x14|He raises the drinking age to 50 after Peter's rampage
15x4|He turns up dressed as Batman
15x14|He outbids the guys for a castle
17x20|Brian campaigns to name the high school after him
18x5|Peter catches his ghost with a proton pack
19x7|Peter recruits his cousin Wild West to run for the job
20x19|Wild West invites the guys to his dude ranch and poses as a bear
24x12|Wild West explains that his cat was only playing dead
# Opie|who|Peter's hard-to-understand brewery coworker, who somehow keeps doing better at the job than Peter does.
4x13|Peter is demoted and ends up working under him
4x16|He keeps beating Peter for Employee of the Month
6x1|He plays the Tusken Raider who attacks Luke
10x11|The brewery fires him, and Stella takes his place
10x22|He is out in town as Stewie rides by under Brian's car
16x5|He talks jive in one segment, and Peter saves him in another
17x9|He is back on the job at the brewery
20x8|He stands with Peter as Peter clears out his desk
# Rupert|who|Stewie's teddy bear never says a word, yet he is the great love of Stewie's life.
1x7|Stewie's favorite bear makes his first appearance
5x1|A dog at the park tears him up, and Lois wrestles him back
5x7|He officiates at Stewie and Olivia's wedding
5x9|Brian sells him at a yard sale, and Stewie tracks him to Colorado
7x5|New Brian mistreats him, with fatal results for New Brian
7x11|Wil Wheaton pulls him out of a crane game
10x16|Stewie shoots him to spare him from a scary album cover robot
11x6|His head comes in a box from Sheldon the turtle
11x18|A safety recall sends him back to the factory
12x3|Stewie strays with another toy, Oscar, and Rupert has to choose
13x6|He buys a heart necklace, and it is not for Stewie
16x11|A drunken Brian chews him to pieces
16x15|He helps Stewie rescue Brian from being eaten
19x2|Stewie learns that Rupert used to belong to Chris
20x5|A stuffed monkey comes between him and Stewie
20x8|Stewie threatens him for never visiting
20x13|He falls overboard, and Stewie dives into a deep crevice after him
20x18|Stewie leaves him behind for Jamie's twin
20x19|Stewie decides that the two of them are expecting
21x3|He is nearly lost in Stewie's Big Wheel crash
21x8|A bomb on Stewie's big wheel blows him up, and Brian repairs him
21x10|Stewie praises him for staying sober
21x14|He proves that the floor is not lava
22x6|He blames a biased test for keeping him out of Harvard
23x11|Stewie digs up his Chinese roots and goes to meet his family
23x15|He grows too close to a unicorn doll, and Stewie gets jealous
24x13|He and Stewie get engaged
# Jillian|who|Brian's sweet, cheerful, and spectacularly dim girlfriend, who moves on much better than he does.
5x5|Brian hides her from Stewie because she is not very bright
5x6|Stewie and Brian wonder what became of her missing tooth
5x7|She and Brian sit through a tense double date with Stewie and Olivia
6x2|She and Brian get an apartment that he cannot afford
7x14|Brian finds out that she is getting married without inviting him
9x1|Her husband, Derek, goes looking for a phone signal at the mansion
9x14|Quagmire dates her just to annoy Brian
16x4|She is a barista now
# Connie D'Amico|who|The queen bee of Meg's high school, whose cruelty has a way of coming back around.
2x14|She steals Meg's date to the Winter Snow Ball
3x5|She and her friends trick Meg at her birthday party
5x8|She mocks Meg at the prom, and a drunken Brian tells her off
6x7|Peter stands up to her on Meg's behalf
7x13|She dates Chris to shake things up, and popularity ruins him
8x11|Meg comes home from prison and knocks out her whole clique
9x4|She throws a Halloween party, and Meg goes in disguise
18x10|Lois gets her expelled while teaching at the school
23x2|She is back with the class for a trip to Washington
# Ida Davis|who|Quagmire's parent, a decorated Navy veteran and trans woman who often has more sense than her son.
8x18|She visits Quahog, comes out to her son, and has surgery
10x6|She tells Kevin that a soldier still cannot desert
11x16|Paper from her hotel night with Brian helps clear Mayor West
12x3|She raises the alarm when Quagmire vanishes and joins the search
14x7|She listens as Quagmire confesses his crush on Lois
16x14|She urges Quagmire to join the guys in the Coast Guard
16x19|She offers Quagmire the part that her surgery removed
17x13|She talks Peter through the hard parts of being transgender
18x2|She starts a relationship with Brian, to Quagmire's horror
19x20|Her war service shifts to World War II for a sports story
22x12|Quagmire keeps an old photo of her on his dresser
24x8|She walks out of the theater during the play
# Star Trek|spoof|The Enterprise crew keeps beaming in for cutaways, usually with worse manners than Starfleet allows.
1x2|Captain Kirk briefs a landing party that one of them probably won't survive
2x1|Stewie makes two servants fight like Kirk and Spock
3x8|Neil and his teacher argue over whether Kirk or Picard outranks the other
3x11|Stewie's ship has the same computer voice as the Star Trek shows
4x11|Picard and Riker crack jokes about Worf's forehead
4x30|Stewie jumps onto Stu and yells "Surprise!" as in the fourth movie
5x12|Quagmire remembers serving on the Enterprise
8x1|Stewie's universe-hopping remote is a toy tricorder held upside down
8x10|Picard's flute turns up as an answer on Family Feud
8x12|Spock wins the lottery, curses out the crew, and leaves
9x14|Mr. Washee Washee renames the series after Mr. Sulu
13x2|Brian feels for Scotty, who is always giving it all she's got
21x6|Peter accepts the Holo-Maker 9000 because Star Trek had the same technology
# Back to the Future|spoof|Time machines need flux capacitors, and the McFly family never gets a moment's peace.
1x4|Stewie's time machine runs on a flux capacitor
4x16|A cutaway turns Doc Brown into a racist
4x26|The theme plays on the way to Carrot Top's mansion
5x18|A photo of the kids copies the movie but gets the order wrong
7x3|Stewie flees on a homemade skateboard, and the Nazis hit manure
7x4|Peter's stressful morning copies the start of the movie
8x20|A bit from the second movie interrupts the ending of the Star Wars story
10x5|Stewie's time machine now runs on ordinary D batteries instead of plutonium
10x23|Peter and the chicken fight past a DeLorean tied to a train
12x1|George and Lorraine wonder why Marty looks just like Calvin Klein
13x14|Lorraine McFly turns up, with her original voice
14x6|Peter expects his sister's visit to go like the movie's alternate ending
20x8|Peter borrows Marty's amp for a secret office party and gets caught
# Indiana Jones|spoof|Peter loves these movies, and the show borrows their temples, traps, and theme music.
3x22|Peter pictures a Jewish temple as one of Indy's booby-trapped ruins
6x9|James Woods gets boxed up in another Raiders of the Lost Ark ending
7x3|The heroes leave a crashing plane on a raft
8x2|Stewie slips an Indiana Jones chant into the Passover candle blessing
9x4|Stewie aims a rocket launcher at candy thieves and says hello
10x2|Peter hums the Last Crusade theme until Meg's soda can interrupts him
11x16|Peter wants jury duty over so he can finish his Raiders director's cut
15x8|Peter helps a very elderly Indy on his next adventure
17x4|Toenail clippings get Brian the way the spikes got the guide
# Muppets and Sesame Street|spoof|Beloved puppets get dragged into crime dramas, bad jobs, and other grown-up trouble.
1x4|Peter's TV overload blends Sesame Street with a gritty homicide drama
2x12|A ventriloquist's dummy act brings up Kermit's song about rainbows
4x13|Peter remembers a worse job as Dr. Bunsen Honeydew's lab assistant
4x23|Brian and Stewie drive a taxi to meet Kermit in a DVD scene
4x26|Peter builds a balcony so Statler and Waldorf can heckle TV shows
5x1|A flashback to The Muppet Movie shows Kermit being a racist
5x2|Kermit joins a round table of guests with equally thick voices
7x11|Adam West and Rob Lowe share a bedroom like Bert and Ernie
8x20|Cookie Monster is the snow beast that grabs Luke
9x17|Lois and Bonnie turn into Muppets while sightseeing
11x4|Statler and Waldorf have seats at Ford's Theater the night Lincoln is shot
11x10|Stewie recalls handling human resources for the Muppets, Beaker included
11x12|In the 1960s, Stewie tells Lois that Sesame Street is a few years off
12x21|Stewie remembers the challenge of riding a bike in The Muppet Movie
17x16|A song once performed by Kermit's nephew Robin gets used
19x11|Peter crashes into some trash cans and kills Oscar the Grouch
19x14|The guys sing the Muppet Show theme on the way to New Orleans
20x11|The word "Kermit" is enough to get Peter on a bicycle
21x14|Kermit is one of Stewie's new personalities
21x16|Peter names his rescued parrot Gonzo
# The Flintstones|spoof|Bedrock's first family drops by with marriage trouble, legal trouble, and vitamins.
2x11|New York turns into Bedrock around Peter and Meg
2x20|The Great Gazoo makes a surprise visit
3x18|A grown-up Bamm-Bamm now drives a taxi
4x11|Barney Rubble's toilet is used in a comparison
5x9|Peter's head goes through the car roof at the drive-in
6x3|Barney Rubble appears, with whites in his eyes
6x7|Fred and Wilma see a marriage counselor about him getting locked out
7x13|Gina insults Chris by saying he smells like Fred
8x1|Brian and Stewie make a quick stop in a Bedrock universe
8x6|Fred gets pulled over for drunk driving on a police chase show
13x1|Judge Fred rules that Pawtucket Patriot and Duff both copied his beer
20x6|Stewie counts his pills in Barneys and Wilmas
20x19|Stewie mixes Flintstones vitamins into a morning-after cocktail
21x6|A beaten hologram flickers into Fred for a moment
22x1|Peter can't bowl without copying Fred's tiptoe style and a legally safe yell
# Superman|spoof|The Man of Steel is mighty, but cutaways keep finding his less heroic side.
2x2|Superman plays cards in Hell with some of history's worst villains
3x9|Peter remembers a bad dinner with Margot Kidder
4x3|Peter spends an awkward week with the heroes at the Fortress of Solitude
4x5|Peter asks Cleveland to explain the S on Superman's chest
4x21|Mayor West gets rid of Alex Trebek with the backward name trick
4x30|Stewie feels as invincible as Superman, which cues a Wonder Woman gag
6x5|The police search the Fortress of Solitude and find Consuela cleaning
11x2|Peter regrets never seeing Clark Kent and Lois Lane get together
11x16|Carl spots that a land-grab scheme is lifted from the 1978 movie
14x6|Quagmire compares Karen's strength to Superman on a date
17x5|Shaquille O'Neal is furious that his pancakes have no Superman S
20x4|Chris points out that even Superman was filmed in Boston once
# Batman|spoof|Gotham's hero and his circle turn up often, helped by a mayor named Adam West.
3x11|Peter watches the 1960s Batman show while Lois gets ready for romance
3x22|The Penguin jumps for joy at a crowd of nuns boarding a bus
4x2|Peter complains that Lois forgot his Batman drinking glass
4x3|Peter interrupts Batman and friends as they plot against Lex Luthor
4x21|Peter asks for the Batman symbol on Wheel of Fortune
4x29|Peter does Spider-Man to the wrong hero's theme song
5x1|Robin arrives to help four girls whose car is teetering over a ravine
7x10|Commissioner Gordon signals Batman with some bathroom news
13x12|Joe works the 1989 Batman into his run of impressions
15x4|Mayor West finally suits up as Batman
17x20|The end credits add a bit of Batman music to honor Adam West
19x7|Peter thinks that the next mayor should be another old Batman
# The Wizard of Oz|spoof|The yellow brick road keeps leading back to Quahog, with ruder wizards and stranger wishes.
2x2|Peter gives farewell pep talks to the Scarecrow and the Tin Man
2x19|Peter tells Luke Perry that a Pink Floyd album syncs with the movie
4x2|Lois mixes up the Emerald City with the prison drama Oz
4x4|Peter compares his band to the Tin Man
4x14|Stewie's tricycle rolls through it in the opening
4x23|The Scarecrow becomes a secret agent and gets pulled apart by drug dealers
5x4|Stewie recalls how poor the Wizard was at granting wishes
6x11|Brian compares an awkward meeting to a gassy version of Dorothy's goodbye
8x6|Peter finds the Wicked Witch's broom and skywrites a message about Cher
10x6|A clip gives the Cowardly Lion a job in medicine
11x17|Quagmire praises Canadian strip clubs in a parody of an Oz number
12x16|Dorothy shows up in the movie's ruby slippers
13x9|Stewie feels like the Tin Man getting his heart
22x13|Meg feels like she has landed in Dorothy's fairy tale
24x8|Joe brings up the old Munchkin urban legend
# Disney|spoof|The Mouse was an easy target for years, and then he bought the place.
2x11|Peter cites Walt and Minnie Mouse to explain doing unpleasant things for success
4x16|Stewie is captured at Disney World and forced into a tiny-world ride
4x21|Quagmire and Joan waltz as Beauty and the Beast
4x28|Disneyland is one stop in a montage of Peter's part-time jobs
4x30|Stewie asks his future self whether Walt was ever unfrozen
5x17|Brian doubts Lois can connect with people, cueing a gag about Disney cows
6x2|Peter takes Brian's ticket and goes to Disney on Ice with Jillian
6x5|Stewie bans cheap sequels, including one where Jafar needs glasses
6x12|Peter remembers Michael J. Fox being miscast as Zorro
8x1|One universe turns everyone into classic Disney-style animation
8x5|Brian and Stewie decide Disney built Miley Cyrus as an android
8x11|Satan sends Goofy to the fire, and he hollers all the way
9x7|A cutaway pokes fun at Disney's Winnie-the-Pooh
12x10|Cinderella and her prince leave in the carriage from the 1950 film
15x12|Peter would rather be stuck on a Disney cruise than be deaf
16x17|Brian remembers Stewie acting like a jerk at Disneyland
18x4|Disney runs focus groups on how to reboot the Griffins
18x7|Paris learns that Disney won't lend out its Hercules characters
18x14|Cartoon birds get crushed in an escalator, and Disney won't be pleased
19x11|Meg signs off with a good night from the Disney Corporation
20x8|Bart Simpson writes corporate praise on a blackboard, and Stewie's voice turns into Mickey's
21x13|Timothy from "Dumbo" gets mixed up in a dinner disaster
# Looney Tunes|spoof|The classic cartoon chases continue, except here somebody actually gets hurt.
1x2|Peter gives Wile E. Coyote a ride and they flatten the Road Runner
2x18|Peter's grandfather pitches a different name for Bugs Bunny
3x20|The opening credits are styled like a 1950s Looney Tunes short
4x14|Wile E. Coyote waits to return a giant slingshot to Peter's mail-order business
4x28|Elmer Fudd's hunt for Bugs ends in a grisly way that disturbs Brian
8x0|Peter's mail-order trap works about as well as the coyote's
10x12|A Methodist reacts like a cartoon and leaves like Daffy Duck
10x17|Joe imagines that he was the voice of a certain canary
16x1|Meg bounces through a spy thriller like Daffy Duck
17x2|Brian sings and dances like the frog in the box
17x14|A horse kicks Brian's nose around like Daffy's bill
18x17|Peter runs into a tunnel painted by the Road Runner
# Rocky|spoof|Training montages, Russian rivals, and slabs of meat keep Peter's favorite boxer in the ring.
4x5|Mickey admires Cleveland's pull-ups
4x15|Brian prepares for his final exam with a Rocky IV training montage
4x26|The guys watch a sequel where Rocky fights a Martian on Mars
5x16|Chris fires Rocky from the meat plant for punching the product
6x2|Stewie tries to cheer up Brian with the robot from Rocky IV
8x20|Real pieces of the fourth movie are cut into the show
9x5|Lois's toughest opponent is a lot like Clubber Lang
16x7|A bootleg where Rocky loses leads Peter to box Vladimir Putin
17x18|Chasing Lois reminds Peter of Rocky and Cliffhanger
19x3|Chris wonders why death looks so much easier in the Rocky movies
19x20|Peter casts himself as an Italian boxer who drowns in cream cheese
21x1|Rocky takes a spot on Peter's wheel of Oscar movies
# Willy Wonka|spoof|Candy, beer, and factory tours all remind Peter of one very strange chocolate maker.
1x2|Peter tries to quit candy and suffers Violet Beauregarde's fate
2x20|Pawtucket Pat's brewery tour plays out like a visit to Wonka's factory
4x13|Peter takes a shipping job at the brewery from the Wonka spoof
12x19|Meg knows Peter loves Augustus Gloop and can't stand Mike Teavee
15x1|Lois walks in on a much scarier cut of the movie
24x5|Timothée Chalamet's Wonka movie becomes a topic of conversation
# Hitler|theme|The show has mocked history's worst dictator since its very first cutaway.
1x1|A scrawny Hitler glares at a muscular Jewish man in the gym
2x2|Peter imagines Hell and finds Hitler at the card table
2x6|Hitler has his own TV show, complete with a phone number to call
4x8|Stewie pictures dying beside LaDawn like Hitler and Eva Braun
5x14|Peter dresses a scarecrow as Hitler, and Lois is furious
5x17|Lois tells voters that he is in the lake, plotting
6x3|Peter compares undoing Joe's surgery to taking out Hitler
7x3|Stewie poses as Hitler to get uranium, then meets the real one
7x12|Peter's ad blames marijuana for him
8x15|Stewie asks if Brian feels the way Hitler did after finishing his book
10x4|Ryan Reynolds is in town to star in a movie called Hotler
13x7|Stewie hands money to a young Hitler during a history trip
19x4|The Griffins revisit the first cutaway, and Meg finishes Hitler off
19x7|A librarian named Elle Hitler runs for mayor with Lois's support
20x9|On the radio, Roosevelt suggests keeping an eye on Hitler
21x16|Peter's adopted parrot turns out to be Hitler's old pet
23x5|Nugget says the chicken world's version of Hitler is Kenny Rogers
24x15|Stewie plays Hitler, who is busy arguing about the Von Trapps
# Robots|theme|Stewie builds them, Peter fights them, and nearly all of them turn on their makers.
1x2|The one from Lost in Space joins Peter's TV nightmare
2x7|Peter's stage show adds a robot ninja who fights with kung fu
2x10|Peter puts in a robot hall monitor, and it opens fire
2x21|Peter looks back on defeating his robot twin
3x10|The terrible fish Daggermouth turns out to be one
4x21|A robot made of pots and pans attacks Quagmire in a fake video
4x29|Robot doubles stand in for Stewie and Brian at home
5x6|Starscream helps guard Stewie from the Tooth Fairy
5x14|Joe's friends join together into a giant one
6x1|C-3PO shares a tender goodbye with an old dot matrix printer
6x2|Stewie brings in robots from 1980s movies to cheer up Brian
8x5|Stewie tries to reprogram the android Miley Cyrus, and she runs wild
9x7|Stewie leaves a robot family behind to cover for his trip
10x16|Stewie is terrified of the robot on a Queen album cover
14x3|Stewie builds a friend named Lyle, who soon outsmarts him
16x5|Giant robots attack in the Michael Bay story
16x13|Sherlock Holmes wears a steam-powered robot suit
17x12|Brian gets a robot copy of himself and finds himself annoying
19x13|A Terminator that looks like Peter comes after Stewie
21x8|Peter has a robot dad play catch with Chris for him
21x16|A failed crosswalk test reveals that Chris is a robot
22x9|UPS hires Kevin James as its last human worker
24x15|Brian is rumored to have attacked a grocery robot
# The Emmys|theme|Peter wants the big trophy badly, and the show never stops complaining about it.
3x17|The song "You've Got a Lot to See" wins the show a real Emmy
4x14|A wardrobe mishap on the live awards show brings down the FCC
9x7|The North Pole trip wins a real Emmy for sound mixing
12x13|Peter scolds viewers because Modern Family would have been praised for the same joke
13x1|Homer uses his Emmys as weapons in the fight with Peter
16x1|Peter remakes the show in the style of award winners to get a trophy
17x16|Lois recognizes Alex Borstein from her award-winning role on another show
19x2|Stewie chases a Mrs. Maisel role so he can attend the ceremony
20x11|Jesus says he can't help Peter win and won't ask his dad
20x14|Chris tallies 114 wins for three HBO shows and none for theirs
21x15|Having no Emmys means settling for black coffee and toast
23x10|Peter only learns about other Hulu shows when their stars accept awards
# American Dad! and The Cleveland Show|theme|Seth MacFarlane's other shows drop in for crossovers, cameos, and plenty of insults.
4x10|A newspaper headline borrows American Dad!'s opening gag
5x18|Peter fixes the past, but Roger now lives with the Griffins
6x1|Roger chats with the regulars in the Star Wars cantina
7x16|Cleveland makes his last full showing before his own series begins
8x19|The guys find Cleveland in Virginia and meet his new family
9x2|Stan Smith makes a quick cameo during Brian's political switch
10x2|A hurricane hits all three shows on the same night
10x8|Cleveland and Donna visit, and the guys take a road trip
11x2|Stewie suggests watching the other version of their show, meaning Cleveland's
11x17|The Smiths open the episode in what turns out to be a dream
12x10|Cleveland's orchestra plays his own theme at the royal ball
12x20|Cleveland moves back to Quahog and gets teased about his canceled show
13x1|Roger gets sucked out of Kang and Kodos's ship and says thanks
17x5|Peter tries to hand off to Stan and learns his show left Fox
17x15|Both spinoff casts join the party bus crowd
18x14|Meg is traded to American Dad! and told to shut up
20x9|Peter's detective groans about the workload after American Dad! gets renewed
21x10|The guys pass Stoolbend and decide not to wake Cleveland
22x7|Cleveland uses the closing commentary to say his show was better
24x6|A fan asks why Quagmire never got a spinoff like Cleveland did
# New England Patriots|theme|Quahog's favorite football team brings Peter glory, heartbreak, and a serious Tom Brady crush.
4x20|Tom Brady sees Peter bowl people over and gets him on the team
12x13|Peter asks God to stop making the Patriots lose
14x20|Peter's happy place is a magazine picture of Tom Brady
15x11|Rob Gronkowski and his rowdy family bring the party to Quahog
16x7|Tom Brady's suspension helps push Peter into a fight with Putin
16x15|The episode claims it was written by Patriots fans
17x15|A trip to a Patriots game gets the guys hooked on party buses
18x13|Quahog's marina is named after team owner Robert Kraft
19x4|Peter and Lois wish themselves into Tom Brady's locker room
20x17|Peter's TV broadcast has Mac Jones at quarterback
21x6|Tom Brady is one of the holograms from the Holo-Maker
21x11|A lost package holds three deflated footballs addressed to Tom Brady
22x7|A cutaway follows Tom Brady on his move to Tampa Bay
24x4|A losing streak sends the guys after Brady, and Meg befriends him
24x6|A speaker declares New England will stink until Tom Brady exists
24x8|Cleveland wears a Patriots jersey on stage because the costumes ran out
24x11|Lois gets Peter to church by promising a Patriots game
# James Bond|spoof|Agent 007 turns up in fights, escapes, and daydreams, and he rarely comes out looking classy.
5x16|The chicken fight borrows an electric carving knife from a Bond movie
7x8|Peter brags that he can talk people into things better than Bond can
10x19|Penelope fights Stewie with a Bond-style blade in her shoe
15x14|A villain wears one Bond enemy's eye patch and keeps another's cat
17x7|Meg and Peter dodge a firing squad as if they were inside GoldenEye 007
21x19|A Bond title covers a trip to Russia
22x12|Peter is Agent 555, Lap Band, against Stewie's Blofella
# Titanic|spoof|The ship, the movie, and that sunset scene keep floating back up.
2x6|With Death off the job, Jack bobs in the icy water and refuses to die
6x4|Lois feels like Kate Winslet, and Peter insists it was a different actor
9x2|Brian turns up his nose at the movie but has a soft spot for Cocktail
10x11|Brian's blind girlfriend Kate raves about the sound of it
13x7|Stewie, Brian, and Chris get stuck aboard the real ship in 1912
21x15|Stewie would sooner visit the sinking than listen to Lois describe a dream
# Jaws|spoof|Two notes of music are all it takes, and nobody should be in the water.
4x18|Peter watches a fifth movie that does not exist, set on Fire Island
6x10|Quint joins the dancers behind Peter in the final number
8x10|Quagmire stalks Lois through a market, humming "giggity" to the shark music
8x15|Peter pitches a movie that puts the shark and the hunters on one team
10x22|Stewie plays out the first attack with his bath toys
16x19|The shark that bites Quagmire strikes just like the one in the movie
20x20|Peter read the book by mistake, hoping for the movie
# E.T.|spoof|The little alien with the glowing finger pops up in the worst places, starting with a doctor's exam.
2x3|Chris takes Peter for a government agent and warns the alien to hide
4x11|A trail of Reese's Pieces lures James Woods into a trap
5x1|After his exam, Peter cannot bear to look at that long finger
6x12|Stewie pictures the alien starring in Philadelphia with Tom Hanks
9x9|Lois blames buying the tape for how her adult movie got made
9x18|Luke asks for the movie's music and gets the Entertainment Tonight theme
15x6|Peter rides in a bike basket, wrapped in a blanket, on the news
# Scooby-Doo|spoof|Masked villains, hallway chases, and a van full of meddling kids, with a few much darker cases.
1x2|The gang drives The Murder Machine and works a far uglier crime
4x23|Stewie hums their sneaking music until they leave, in a DVD scene
6x8|A hallway chase sends everybody in one door and out another
7x12|A hungry, shaggy fellow joins the big marijuana number
8x9|Lois unmasks the swamp monster in classic style
9x2|John McCain and Rush Limbaugh solve a mummy mystery
9x18|R2-D2 meets a ghost and panics like Shaggy
12x19|Brian loses a nephew modeled on Scrappy-Doo
16x11|Rupert's nickname for Brian is "Scooby-Don't," according to Stewie
20x12|Lois cannot forgive Peter for liking Scrappy better
20x19|Wild West's bear suit has Peter and Joe thinking about cartoon villains
# Ghostbusters|spoof|If there is something strange in Quahog, Peter probably has the gear for it.
2x19|Peter vacuums up the ghost from a different movie
5x2|Harold Ramis sits on a panel of men with clogged-up voices
5x9|Lois finds Peter in the fridge, claiming to be Zuul
8x3|Dan Aykroyd hunts through Russia with a gadget from the movie
14x10|A giant marshmallow man appears in the guys' music video
18x5|Peter traps the dead mayor's spirit and wants to keep him for now
18x10|Peter prefers that crossed-out circle with a ghost in it
20x19|Lois compares the men's and women's ranch stays, and Wild West thinks of this movie
# Harry Potter|spoof|The boy wizard gets borrowed, renamed, and blamed for a surprising number of things.
4x24|One of Peter's steamy novels mangles a Half-Blood Prince title
10x5|Brian tries to go back and write the series first, two years too late
10x12|Peter puts on the wizard's outfit
13x18|An owl drops off a letter, and Peter is thrilled
14x8|Peter remembers being a bad fit at Hogwarts
18x19|Lois compares the Bible to the books, and not as a compliment
20x8|Peter calls himself the J.K. Rowling of birthdays
20x11|Lois rides her exercise bike as "LoisGryffindor"
23x11|Brian swaps in dog words and gets a school called "Dogwarts"
24x9|Peter wears a Ravenclaw blazer, minus the badge, on a date
# The Shining|spoof|Creepy twins, a broken door, and a frozen stare: the Overlook Hotel is never far from Quahog.
2x1|Two eerie twins in the new mansion want Stewie as a playmate forever
2x5|Stewie spells out a backward warning in alphabet blocks
4x14|Stewie's ride in the opening passes through the haunted hotel
7x15|Peter pretends to begin this story, then picks a prison one
9x1|The long drive to the mansion copies the movie's first scene
16x17|Lois breaks through a bathroom door like Jack Nicholson
17x1|Jess promises "forever and ever," and it does not sound sweet
17x19|Joe and Chris learn that they can talk without talking
22x5|Stewie ends the story frozen stiff, like Jack Torrance
# Peanuts|spoof|Charlie Brown's gang has grown up badly, and everyone tells Brian he looks like Snoopy.
2x4|Brian tries to send the dream guards after Snoopy instead
3x7|Lucy moves the football, and Lois kicks her
3x15|Stewie loses the money clip and wails like Charlie Brown
3x16|Peter asks for the lights the way Linus does
3x19|Peter drops in on a grown Peppermint Patty and Marcie
3x20|Brian and Stewie accuse each other of looking like the comic strip
5x2|A class reunion finds Charlie Brown dealing drugs
5x14|Violet and Pig-Pen appear in one of Stewie's business stories
6x10|A street artist draws Brian as Snoopy
7x1|Brian and Stewie both dress as the beagle for one party
8x4|Peter gets even with Lucy for Charlie Brown
9x6|Arianna Huffington calls Brian "Snoopy" on TV
13x5|Snoopy's first try at the Happy Dance needs work
17x1|Brian draws stares at The Peanuts Movie
20x10|Drunk Brian rants about the man who wrote the holiday music
24x8|A mockingbird tells Brian who he looks like
24x13|Brian reads that Snoopy, now 75, is still in great shape
# Tom Cruise|spoof|He runs, he jumps on couches, and a very tiny version of him will not go home.
2x19|Peter gives Luke Perry the credit for his part in Rain Man
4x23|Stewie's cousin, Stewie Cruise, jumps on a talk show couch
5x18|Peter brings up a theory about why he sprints in every movie
10x19|A Maverick and Goose gag pokes at Scientology
14x2|Stewie makes friends with a miniature version, then mails him away
17x4|The tiny one has his own church and comes to Stewie and Brian's rescue
23x1|Peter's Maverick spends 35 years acting out his other movies
# McDonald's|spoof|Ronald, Grimace, and the Hamburglar have all had rough days in Quahog.
2x12|Meg decides that Ronald would be a better dad than Peter
4x11|Ronald Reagan keeps punching a wall at one
4x16|Peter and Stewie leave Lois in a lake and hitch a ride there
4x26|Chris wakes to Ronald as a scary clown by his bed
5x6|Lois tries to set the mood dressed as Grimace
6x8|Peter fights a look-alike chain called McBurgertown
7x11|Michael Dorn wants a McDLT, which has been gone for years
8x1|In one universe, Mayor McCheese was shot instead of Kennedy
10x8|Peter suggests eating at "McDaniels"
12x6|Joe tells about a ride-along with Grimace
13x14|The McRib reminds Peter that good ads always work
16x5|Peter seeks revenge in a Ronald McDonald outfit
21x18|Mayor McCheese is the one politician Peter will talk about
23x3|Peter is the lookout while the Hamburglar breaks in
# Spider-Man|spoof|Your friendly neighborhood hero catches falling neighbors, but everybody gets just one.
2x14|His web saves Peter from a bad climb out the window
3x10|He is part of the name of Peter's very long-named boat
3x21|Lois gives the family a talk about power and responsibility
4x29|Peter copies his moves but sings the wrong hero's tune
5x2|A shabby one gives away a Sears gift card
6x3|He nets Cleveland off a cliff, his one free save
6x9|Stewie jokes about how fast his dates are over
14x5|Brian claims that he wrote The Bell Jar
19x3|Joe's praise for the movie starts a fight over pronunciation
19x9|Stewie settles for anything in the store with him on it
21x5|His movies are the only ones Peter goes to see
21x6|The FBI gets Peter's drawing of him in the mail
21x8|Brian credits his famous line to Nelson Mandela
# The Hulk|spoof|Somebody gets angry, something turns green, and Peter always brings up the TV show.
1x3|Peter finishes a tall tale by turning into him
2x17|Chris reads a comic about She-Hulk
3x10|He gets a mention on the back of Peter's boat
3x11|Peter uses the hero's TV name, David Banner
4x11|An elderly Ronald Reagan smashes things in his style
9x9|The titles are swapped for the old TV show's, with Peter as the monster
10x8|Peter's prison number is three off from Dr. Banner's
15x2|Peter wants to annoy Chris until he changes, in a DVD scene
20x15|Peter's video game cycles through three movie versions
21x6|Agents mistake Peter's drawing of him for Shrek
# Transformers|spoof|Optimus Prime and friends are toys, church guests, and occasionally coworkers.
1x5|Peter invents robots that turn into the cast of a sitcom
3x22|Optimus Prime attends services at the synagogue
4x5|A scene change spins like the cartoon's, with Peter and Quagmire as the logos
4x16|Soundwave is hired to replace Opie
5x6|Starscream stands guard against the Tooth Fairy
8x1|Optimus Prime shows up in the stop-motion universe
9x4|Chris trick-or-treats as Optimus Prime
9x14|Peter says that gloomy Brian belongs with Negatron
10x12|Optimus Prime and Starscream make a surprise visit
12x4|Peter secretly put "Megatron" on Meg's paperwork
16x5|Robots brawl in the Michael Bay version of a firing
# Jurassic Park|spoof|Peter hums the music, dodges the T. rex, and once met John Hammond on a bathroom break.
4x1|Peter tells Lois to stand still because the woman in the room only sees motion
4x21|A toy dinosaur chews on Quagmire while Peter does the soundtrack
5x3|The superstore boss hides in a bathroom, and it goes as well as it did for the lawyer
7x6|The executive bathroom comes with an island and a helicopter
9x11|Peter stutters his way through the line about life finding a way
10x13|Chris gets mad and spits at Lois like one of the dinosaurs
17x3|Tony Robbins peers into the car with one enormous eye
20x8|Joe says that criminals, like life in the movie, find a way
# Seinfeld|spoof|A show about nothing keeps turning up in a show about anything, and Joe insists he was on it.
1x1|Peter's welfare money buys a jester with a familiar stand-up act
2x9|NBC's sign begs people to remember what it used to air
2x18|Two dictators discuss the one with the Junior Mint
2x21|Quagmire's license plate comes from a Kramer mix-up
3x15|Stewie complains that he only had the soup
3x20|The comedian sits near Brian and Stewie and will not stop doing bits
3x22|Lois and Brian watch Jerry and George repeat each other
4x13|Peter pays villagers to perform "The Contest"
5x15|A fake ad makes fun of the cast's supposed curse
11x10|Brian's play has a line swiped from the show
16x2|Joe has not forgotten the night Peter chose Jerry over the guys
17x15|Peter ends things with stand-up about pillows
17x17|Peter hides behind groceries, the old trick for a pregnant actor
18x2|Quagmire gets both the name and the catchphrase wrong
18x11|Stewie imagines the show moved to Chicago
18x12|Joe says that he used to be on it
19x13|A robot's scanner labels Joe "Puddy"
21x1|Somebody very stoned asks if Kramer is real
24x8|Chris bursts into the wrong play as Kramer
# Patrick Swayze|spoof|Beyond Road House there is Ghost, there is Dirty Dancing, and there is that hair.
2x19|Peter barges into the pottery scene and sucks up the ghost
6x1|Obi-Wan sings a Dirty Dancing song as his goodbye
6x6|Peter imagines how that dance would really have ended
7x4|A tiny Swayze and Demi Moore work on Peter's back like clay
8x4|The episode is dedicated to him, kicks and all
16x9|His ghost shows Peter around Quahog at Christmas
19x16|A jury of nothing but Swayzes lets Peter go free
21x11|Joe is the dance teacher at a very well-behaved camp
# Michael Jackson|spoof|The moves, the videos, and the headlines all get a turn.
5x1|Stewie remembers taking the stand against him
5x6|Lois uses him as a warning about growing up confused
5x18|The 1984 dance has "Beat It" gang members and red jackets
7x6|Stewie tells Brian to copy his boldest dance move
9x12|The laugh from "Thriller" plays over evil Stewie's yellow eyes
16x8|Lois quotes "Smooth Criminal" to a coma patient named Annie
21x4|A drive home is set to the "Weird Al" version of "Beat It"
# The Beatles|spoof|The band the show can joke about all day, as long as it does not have to pay for the songs.
3x15|Stewie's dark threat turns out to be introducing John to Yoko
6x4|Brian thinks that cruise tickets are as wasteful as Ringo writing songs
7x7|Two of their tunes make Brian's list of songs about women
8x20|Han steers around a strawberry field with all four of them in it
10x15|Peter's alibi puts the guys in the crowd at a concert
11x12|In one woman's dreams, Prince Charming is Ringo
14x20|Stewie says India is where the band went wrong
16x7|Brian feels sure his job prospects beat Ringo's
16x16|Meg wears a Sgt. Pepper outfit in the 1960s
17x9|Beagle-mad Brian has a record called The Bite Album
17x18|An empty living room makes Peter think of the "Imagine" video
17x19|Paul McCartney goes for a drive and sings everything but the hits
19x16|Lois tells shaggy Peter that he looks like "Bongo"
20x8|Peter promises them for his birthday, but the video is blocked
# Saturday Night Live|spoof|Old sketches, forgotten cast members, and one very rough night as the musical guests.
4x4|The Griffins play the show, and Peter hits Jimmy Fallon for giggling
4x5|Quagmire and Cleveland swing in as the Festrunk brothers
4x26|A DVD gag salutes the cast that nobody remembers
5x8|Garrett Morris shouts the news for the hard of hearing again
5x17|Peter meant to bring back John Belushi and got somebody else
6x5|Tom Tucker signs off like Dennis Miller
9x14|Quagmire rates women as if they were sketches
12x11|Jim Breuer does his Joe Pesci
16x9|Peter dances the Chippendales audition with a ghost
16x20|God knows the name of every cast member there ever was
17x3|A surprise celebrity gets Meg so excited that the couch burns
18x5|Quagmire will not go on because he is not Silverchair
20x3|Peter looks just like Matt Foley, but it is his work outfit
22x5|Peter says sorry to Lois by getting her into the titles
# Breakfast cereal|gag|The breakfast aisle is full of grudges, contract killings, and one very famous handshake.
1x1|Peter tries to replace the Cocoa Puffs bird and ruins the slogan
1x2|The Raisin Bran sun dumps two giant scoops on the town
2x3|Peter beats the Trix rabbit to the bowl
2x20|Cap'n Crunch and Count Chocula settle things through the mob
3x1|Brian auditions beside Toucan Sam
4x3|Elves in a tree plan the end of three rivals
4x7|Franken Berry competes for Brooke and complains about it
4x25|Mayor West spends a fortune on a gold frog from a cereal box
5x11|Terry the Tiger can only promise that it is food
6x11|The Cocoa Puffs bird fails a test at NASA
8x9|Peter's company launches Jeremy Irons Cereal
11x22|Peter says that Dig 'Em never made it
16x11|Peter meets Boo Berry and stops washing his hand
17x9|Peter tries to comfort Tony the Tiger, a new widower
18x16|Cap'n Crunch still hurts the roof of your mouth
19x14|Peter's Alpha-Bits spell out an order to murder his family
21x14|Britney Spears asks for cereal, and there is none left
22x10|A high-fiber kind leads Lois to ruin the main toilet
23x2|Peter chews too loudly to hear Lois panic
23x4|A spoonful meant for Stewie hits him in the cheek
# Game shows|theme|The Griffins love a big wheel, a buzzer, and a prize they will not be able to handle.
1x5|Wheel of Fortune puzzles look filthy until the letters are filled in
1x7|Peter's Jeopardy! answer comes from the bathroom
2x3|Survivors play Family Feud after the end of the world
2x20|Peter teams up with Tony Randall on Password
3x13|Peter gets lost on Survivor and lands on The Price Is Right
4x12|Peter cannot tell Björk from a bobcat
4x17|Lois sees a contestant lose by a dollar and lose her temper
4x21|Peter wins a maid, and Mayor West makes Alex Trebek vanish
4x28|Peter remembers when Family Feud was his show
5x17|The whole family tumbles off the Cliff Hangers mountain
7x6|Prince makes a perfect bid
8x10|The Griffins play Family Feud on its original set
9x8|Peter spins the big wheel right off its stand
10x4|A contestant wins a trip to her parents' house in Delaware
14x20|Brian loses on a quiz in India, which helps Padma decide
16x4|Seamus gets robbed by a Whammy
17x11|The family is back from Washington to watch Peter play Jeopardy! on TV
20x18|Peter says that his Canadian girlfriend hosts one
23x16|Brian looks down on the whole thing until they call his name
# Presidents|theme|Commanders in chief drink, dance, hide in treehouses, and ruin marriages.
1x1|Peter pictures a tipsy Bill Clinton on the job
1x4|A cheerful Mentos ad takes place during the Lincoln assassination
2x2|Abraham Lincoln is mistaken for the Abraham in the Bible
4x4|Gene Simmons licks George W. Bush during the SNL goodbyes
4x11|Ronald Reagan becomes a wall-punching brute
4x17|Brian sniffs out George W. Bush, who is hiding with a children's book
5x13|Bill Clinton parties with Peter, then with Lois
7x2|Jesus tells George W. Bush that he has it wrong
7x5|Abraham Lincoln has a tense chat with a neighbor over his lawn
8x3|Reagan is the one who made two comedians into spies
8x6|Peter thinks that Reagan's ghost is on his ham radio
9x2|Five of them appear in a single episode, or six in the uncut one
9x8|Barack Obama's school visit becomes a rock and roll number
17x11|Peter works for Donald Trump until a line is crossed with Meg
24x13|Stewie pictures the Clintons as a chilly old couple
24x15|Lincoln insists that his perfectly sensible wife is the problem
# KISS|theme|Peter worships the band, Lois barely knows the songs, and she still has the better backstage story.
3x16|The band rescues Christmas in a TV special
3x20|At KISS-Stock, Lois turns out to have dated Gene Simmons
4x4|Gene Simmons gives Peter a pep talk before the big show
4x10|Lois's old bedroom has a poster of a band she claims not to like
10x2|Meg throws the Gene Simmons fling in Lois's face
11x2|Ace Frehley plays the Star Wars theme on Peter's version of Mad Men
17x19|"Lick It Up" is the only thing the Hummer's radio will play
# The opening goes wrong|gag|The theme song is supposed to start as usual, and then something else happens.
3x20|The title cards look like old Looney Tunes
5x5|Peter falls and flattens a dancer, and Stewie kills the camera
8x1|Brian and Stewie zip through a whole set of worlds, Pac-Man's included
9x7|Winter fun takes over, and Meg gets coal in her stocking
9x9|A 1970s superhero show takes over the titles
10x1|The big number gets cut off partway
10x12|The Griffins open like Little House on the Prairie
11x12|A Black Eyed Peas party song fills in for the usual tune
11x18|The neighbors pose in the style of Modern Family
12x7|Vinny stands where Brian used to
# Breaking the fourth wall|gag|Now and then somebody notices that this is a cartoon and says so.
2x12|Chris tells Meg off for talking to the audience
4x3|Peter complains that Bonnie has been pregnant for six years
5x5|Stewie orders the camera to stop after Peter's fall
7x2|Peter turns to the viewers after Jesus settles an argument
8x9|Everybody stands frozen until Peter sees that they are on
9x9|Peter points out how lazily the churchgoers were drawn
9x13|Dr. Hartman asks what happens when the picture goes dark
10x8|Peter and Joe debate whether the Simpsons can be on their jury
15x2|Peter works bits of the theme song into a chat with Lois
16x15|Quagmire calls his own plot the "B story"
17x16|The Griffins learn that they are cartoons
19x12|Joe reminds everyone that their outfits never change
20x13|Nothing can start until Peter talks, so the guys wait
# The Clam in disguise|gag|The guys' favorite bar changes its name, its era, and its decor, and they go right on drinking.
3x4|New British owner, new name: the Clam's Head Pub
5x18|In the 1984 that Peter changed, it is St. Elmo's Clam
11x19|Peter describes the old-timey bar where the guys' ancestors drank
16x16|The 1970s version is a disco with an awful lot of floor space
18x7|Shakespeare's crowd drinks at Ye Soused Mackerel
20x9|A noir mystery calls it the Sunken Clam, and it is against the law
# Griffins through history|theme|Peter has an ancestor for every occasion, and most of them were idiots too.
2x8|Huck Griffin rides a raft down the river
2x10|Tiny Juarez Griffin was a terror in a fight
2x17|Jabba the Griffin is on the heavy side of the family
2x18|Ulysses S. Griffin ends the Civil War with a drinking contest
3x14|Peter finds Nate Griffin, enslaved by the Pewterschmidts
4x3|Conjoined twins fight for both sides of the Civil War
4x12|Ponce de León Griffin goes exploring
4x27|A silent movie star, a caveman, and Nate again help pass the time in the panic room
5x11|One Griffin will wrestle anybody, kangaroos included
7x16|Griffin Peterson starts a town and wins it with rock and roll
11x9|Great-grandpa invents something for the bedroom
12x15|A Griffin once ruled Denmark
18x14|Meet John Wilkes "Photo Booth" Griffin
24x6|The clan sets out on the Oregon Trail and goes the wrong way
# Quagmire's cats|theme|He cannot stand Brian, but he will do nearly anything for a cat.
7x12|Peter shaves James the cat, and it ends as badly as it could
10x3|Quagmire says that he has a new cat
11x5|His Persian has a fancy foreign name that means "Princess"
11x18|Principessa is in his arms in a special opening
11x21|Brian arranges a hit on Principessa
14x10|His old cat Buttercup had kittens in South Korea
18x5|His new cat cafe closes after Brian protests
19x7|Principessa joins the Western singalong
19x19|He gives himself to a cat army in Meg's place
20x15|Principessa's scratch cures his hiccups
23x12|He explains how old cat food ads won him over
# Principal Shepherd|who|The head of Meg and Chris's school: badly paid, often divorced, and sometimes living in his vehicle.
2x14|He lets Peter go undercover as a student
5x16|He fixes the school's scores by expelling Chris
11x9|He shows Peter and Lois an embarrassing drawing by Chris
13x7|He warns that Chris may have to repeat ninth grade
14x16|He makes the students do community service and picks their jobs
15x18|He falls apart over a divorce, and his job opens up
16x8|Brian suspects him of murder, but he mostly has dolls
17x6|He keeps score of his own jokes and sends Chris to trade school
18x20|He gets fired and turns the Griffins' house into a school
19x4|He is the only guest at Meg's party
19x6|He gives the fall dance a climate change theme
19x7|He says that his family were pioneers in Quahog
20x7|He loses the librarian to Dr. Hartman
20x12|He uses the hotel's business center because he has no printer
20x16|He hopes that Peter is throwing out a mattress
20x20|Stewie tricks him with fake dates, twice
21x3|He lands in jail over a TV remote dispute at Applebee's
21x12|He gives tours on a pedal bus that is also his home
21x14|He coaches girls' basketball to impress a divorce judge
21x18|Peter catches him trying to get in after the bars close
21x20|He makes adult videos because the school pays so little
22x11|He fills an empty trophy case with whatever he can find
22x13|He exposes Brian's cheap coffee
23x2|He looks for a lost love in Washington and shows off his legs
23x5|He is stuck on a dating show because viewers adore him
23x12|Lois asks him to find Chris a sport
23x14|He has a hush-hush job at an adult store
23x16|He has to quiet a class that laughs at nude paintings
24x9|Peter and Lois spend a dull evening with him and his girlfriend
# Mort Goldman|who|The town pharmacist: allergic, nervous, and always one bad idea from the police.
3x8|He makes his first appearance, with Muriel and Neil
3x9|He goes to the Renaissance fair to get over a fear of swords
3x15|He sings Jim Croce while Peter robs the pharmacy
3x19|His niece is Jennifer Love Hewitt
4x3|He bowls a perfect game by letting the ball creep down the lane
4x8|He takes Meg as payment for Peter's tab
5x14|Peter's scarecrow is meant to stop him from borrowing things
7x3|He looks for a restroom and finds 1939
7x8|Peter throws a dead horse into his pharmacy, and he throws it back
8x14|Peter pays him to stand in with Angela
8x20|He is an unlikely Lando Calrissian
9x1|His wife, Muriel, is killed at a dinner party
10x15|He has his own store burned down for the insurance
11x2|He flies away from a mob on a menorah
11x8|He keeps the inn at Bethlehem
11x19|He brings in Jerome to help his softball team
12x7|He manages Peter and Quagmire's folk act, on the strength of an old record label
15x14|He tells Quagmire about Tinder
16x19|He hides in Florida and outsmarts the mob
19x9|He dashes up to the house with a cartoon bird's sound
19x14|He gets married again, to Rachel, in New Orleans
21x5|Peter poses with him to impress his coworkers
22x7|He uses a smoke bomb to send Lois to the returns department
22x9|He wears Lois's diaphragm to temple by mistake
22x15|In a changed world, he is calm and has a deep voice
24x2|He decides that it is time to leave town
# Tom Tucker|who|Quahog's anchorman has great hair, a complicated mustache, and trouble keeping his job.
1x7|He scolds Diane on the air for using a hurtful word
2x3|He and Diane eat Tricia after Y2K
2x6|He takes a chainsaw to Diane, since nobody can die
3x8|Meg takes an internship to be close to him
3x15|He reads out the names of his junior high bullies
4x1|He will not believe that his son did anything wrong
4x6|Peter hits him with the car, and he forgives him
4x20|He says a made-up dirty word that worried the network
4x28|Peter takes his job, and the station takes his mustache
5x2|He dates Thelma and becomes a dad to Peter
6x8|He guards the door of a secret mustache club
9x1|Diane frames him for a houseful of murders
10x13|Peter manages his return to Hollywood
11x2|He explains the awful birthmark under his mustache
14x18|A younger man takes over the desk
17x10|He puts Peter on the news because of his white hair
17x11|He turns out to have a twin in Washington
18x6|He is engaged to Lois, thanks to her father
18x14|His father comes back to the news after half a century
19x7|He reports that nobody really cared about the election
19x15|He gives a crime a clumsy nickname
20x7|He celebrates the anniversary of his divorce at the hotel
20x15|He explains virtual reality on the news
21x8|His real hair color gets out
21x15|He suspects a witness of eating the other witness
22x8|Joe babysits his mustache, which is alive
22x14|He reports that a movie will be filmed in Quahog
23x3|His news team's on-air mistakes make up a blooper reel
23x6|A live microphone picks up something awful
23x7|He apologizes for what ran during a cooking segment
# Tricia Takanawa|who|The field reporter who will stand in front of anything, from a burned pub to a dolphin.
2x3|Her fellow newscasters eat her after Y2K
3x4|She uses a burned picture of the queen for a pun
4x4|She gives Meg a makeover at the mall
4x28|Meeting David Bowie is too much for her
5x17|She interviews Jason Voorhees at the lake
10x14|She comes to the house after Billy the dolphin
11x16|Her mother watches her report and hates it
12x1|Peter tries her out as the new Lois
15x8|She dates Carter to catch him poisoning the beer
16x5|Peter fights off a whole crowd of her
16x17|She does the weather in Ollie Williams's body
17x18|The book she plugs makes Lois throw everything out
18x4|She gets a spinoff with Chris and Joe that nobody wanted
# Judge Blackman|who|Quahog's judge has seen Peter far too many times, and his full name took years to come out.
1x1|He finds Peter guilty until Stewie gets to his mind
3x13|He sets a painful price for Brian to see his puppies
3x17|He gives drunk driver Brian some community service
4x6|He takes the Griffin kids away from Peter
6x8|He turns out to share a magazine with Cleveland
8x16|He loses his temper when Peter tries to duck jury duty
11x16|He is on the bench for Mayor West's murder trial
16x14|He sends three fake veterans to the Coast Guard
# The Brady Bunch|spoof|America's sunniest blended family keeps getting a darker rewrite.
1x1|The first show the family is ever seen watching: Jan rats out Greg
2x13|Stewie needs one particular Bobby episode taped
3x11|Stewie dreads his own Cousin Oliver
4x3|Stewie gets launched into a tree, Brady style
4x14|The ending copies the sitcom's own sign-off
6x3|"Sunshine Day" scores a plot against Jesus
8x3|Alice blackmails Mike over his first wife
9x2|Mike and Carol chat in bed on the Griffins' TV
10x12|Several Bradys and Alice stop by
11x20|The real Marcia turns up at the farm
16x16|Mike Brady joins the fake 60-year history
# Super Friends|spoof|The Hall of Justice crowd, their talking-to-fish member, and the villains who live in a swamp.
1x5|Superheroes play strip poker
4x2|Peter fills in as a Wonder Twin and picks a terrible shape
4x3|Peter is the houseguest nobody at the fortress wanted
4x12|Meg once dated the show's booming announcer
4x14|Apache Chief grows huge to fix a satellite dish
4x18|Aquaman makes sea life run his errands
5x14|A Mexican edition of the team mooches
5x17|Lois campaigns on a Legion of Doom scare, and it is true
7x4|Aquaman sets the bar for being no help
8x2|The Griffins become the team, without Meg
8x5|Chris reels in Aquaman and eats him
8x18|Peter reveres Aquaman, and Arthur Curry too
8x20|The Legion's headquarters surfaces on Dagobah
# Caddyshack|spoof|Peter's favorite golf comedy supplies the lines, the gopher, and a lot of Kenny Loggins.
2x9|Cousin Rufus starred in "Caddyblack"
4x1|Brian reads aloud from Peter's novelization
5x18|Young Lois arrives at the pool in style
7x11|Two Star Trek actors reenact a scene at the drive-thru
9x18|Ted Knight loses patience at the Sarlacc pit
10x12|Peter celebrates with a Rodney Dangerfield line
17x10|The guys settle in to watch it
18x1|Joe is sure the gopher sang the theme
18x4|Executives place bets on Meg and a sandwich
20x4|Peter kills the gopher, and the 1980s are never the same
# Game of Thrones|spoof|Dragons, shame bells, and a coffee cup that did not belong.
12x17|The books behind it sit on the new shelves
13x15|Neil casts Chris as the dragon queen and himself as her follower
14x7|Quagmire takes a naked walk of shame
15x6|Stewie suggests viewers switch over to it
15x10|A mother scolds Peter for watching on the plane
15x18|Brian recalls a chilly shift on the Night's Watch
16x1|Peter's prestige drama ends with an undead dragon
16x9|A man named Holden has a door problem
19x15|Lois brings the Mountain to deal with a line-cutter
19x18|Peter honors the stray coffee cup
19x19|A house hunter from Westeros goes shopping
20x14|Stewie is the heir until Peter wants the crown
# The Facts of Life|spoof|You take Tootie, you take Blair, and you take one housemother doll.
1x5|Peter wants Transformers based on the girls
3x14|Peter's big speech borrows the show's plots
3x21|Super Peter orders a statue of Blair confessing
4x27|Nate Griffin comes from the Tootie-and-Blair tribe
5x6|Stewie studies Geri's battle with comedy
9x3|Carter sits through a very special two-parter
11x17|Peter gets attached to a Mrs. Garrett doll
18x7|The theme song becomes dance music
23x2|Lois tests a joke on kids born decades too late
# The Sound of Music|spoof|The hills are alive, and the Von Trapps are tough competition.
1x1|The Von Trapps beat Peter, who swears about it
3x9|The kids sing farewell to charm Peter's boss
4x14|Stewie pedals his tricycle through it
4x28|Stewie marches along as Maria
5x10|Lois serenades Meg on an earlier birthday
5x11|Joe is strung up as a singing puppet
7x8|Peter reads his book to one of its songs
9x10|Peter identifies Rolf as Ian Ziering
21x16|Meg's class stages it
# The Jetsons|spoof|The family of the future has not aged well.
2x4|Playing on the Griffins' TV after the titles
3x14|Ireland was a space-age wonder until the drinking began
3x18|Grown-up Elroy gets thrown out of a bar
5x18|Jane tries to leave with the whole wallet
6x10|Lois sits for a portrait and comes out as Jane
8x20|Elroy is launched along with the probe droids
14x1|Mr. Spacely shows up to fire Peter
16x1|A flying car can be heard in the doctor's office
# Three's Company|spoof|Everybody overhears half of something, and Mr. Furley always walks in.
2x12|Bonnie thinks Joe is a bit of a Larry
4x2|A knock on the head turns Peter into Larry
4x14|Chrissy's perfectly decent bikini gets censored
5x11|Mr. Furley sees the wrong moment and flees
6x10|Peter once laughed until he needed new pants
8x7|Mr. Furley is there for a kitchen misunderstanding
8x14|Peter's trouble with his boss follows one of Jack's
20x14|Norman Fell gets his own fantasy kingdom
21x1|Mr. Furley sizes up two men in the wrong movie
# The Lord of the Rings|spoof|Chris has questions about the eagles, and everybody turns into Gollum eventually.
4x21|Quagmire whispers Elvish to Joan
4x22|The giant eye of Sauron drops a contact lens
4x26|Herbert falls through the air fighting a tree
7x4|Chris asks why nobody flew to Mordor
8x1|Stewie is Gollum to Brian's Frodo
10x15|Peter's cave family has a Gollum of its own
13x4|Peter shrivels up over a rope toy
15x14|Too much Tinder turns Quagmire into a cave creature
17x7|A figure skater's name sounds like one of Gandalf's spells
24x6|Chris has an earring to throw into a volcano
# The Shawshank Redemption|spoof|Whenever somebody gets locked up, Peter starts digging.
3x4|Peter carves his way through a cell wall
6x8|The Monopoly man does hard time
7x15|Peter is Andy, and Cleveland is Red
9x14|Peter takes the old librarian's sad exit
10x8|The movie's own warden runs the jail
14x10|Peter remembers getting wrapped up in prison life
18x12|The escape plan borrows a sad goodbye
# Top Gun|spoof|Highway to the danger zone, usually in a pickup.
4x15|Kelly McGillis stars in a harassment training film
5x12|Peter's truck keeps up with fighter jets
9x4|Quagmire flies his Zero to a familiar theme
10x19|Meeting Penelope is like Maverick meeting Goose
12x18|Even Maverick had a first time
16x3|A cheap version uses only free folk songs
16x14|Peter's sunglasses come with a soundtrack
23x1|A whole episode of Peter as Maverick
# Bob's Burgers|spoof|The other Fox family runs a restaurant, and Peter thinks he is carrying them.
11x9|Chris "invents" a very familiar cook
12x20|Cleveland says his ratings were just as good
13x1|Peter has to haul Bob through the sky
14x3|Carl does a suspiciously perfect Bob
17x13|The Belchers visit, and only Bob gets a line
20x15|Quagmire picks it for his next virtual visit
21x15|Peter sneaks out for a burger with Bob
22x10|The two shows share a commercial
# The Silence of the Lambs|spoof|Chris got his voice from the killer, and Stewie got the mask.
1x1|Seth Green tries out for Chris with the killer's voice
7x13|Chris does the killer's dance
9x11|Lois meets Franz at the door like an FBI trainee
14x3|Meg spends some time as a captive
14x18|Peter once heard a lamb stop talking
21x1|Stewie is Lecter, and Lois has questions
# Home Alone|spoof|A kid, a big house, and burglars of varying skill.
1x3|A swinging paint can finds Peter's head
7x4|The family drives off without Stewie
9x7|The movie gets a spot in the holiday credits
12x8|The burglars are finally good at this
16x8|Party shadows in a window might be a trick
16x9|Opie sees an old man get his family back
# The Karate Kid|spoof|Wax on, wax off, kick somebody.
3x7|Peter calls the instructor Ralph Macchio
7x5|Bully Peter dresses like the teenage villains
9x2|Rush Limbaugh saves Brian like Mr. Miyagi
12x5|Chris is holding out for a fifth movie
20x7|A priest turns a eulogy into a title fight
20x11|Jesus trains Peter for the crane kick
# Footloose|spoof|When words fail, somebody dances it out.
5x1|Peter passes his exam and runs for joy
5x15|A man and a mule debate the cast
10x22|Stewie gets a bedtime story about a town with no dancing
12x18|Peter dances out his rage beside a Volkswagen
18x1|Joe tells Kenny Loggins he never cared for it
19x10|Dr. Hartman works through a bad shift on his feet
# Toy-shelf cartoons|spoof|He-Man, G.I. Joe, and the ThunderCats are never far from the toy box.
4x1|Flint has a safety tip about drinking
4x7|Prince Adam makes a cameo in his original voice
4x14|Cobra Commander has been running the FCC
4x29|Stewie pictures the ThunderCats as roommates
5x6|A He-Man toy guards Stewie from the Tooth Fairy
7x5|Mumm-Ra is keeping an eye on Brian
7x13|Stewie lifts a barbell and has the power
7x15|Two He-Man villains join a gang
8x1|A toy universe is packed with 1980s figures
8x10|Stewie and Brian claim to share pain like Tomax and Xamot
9x11|Peter rewrites the ThunderCats theme for Meg
10x2|"G.I. José" has a lesson for you
10x7|Stewie sums up what G.I. Joe is about
12x18|Quagmire sees Joe as Cheetara
16x5|Peter grabs the Sword of Omens
24x12|Dr. Hartman recovers a missing action figure
# The Godfather and The Sopranos|spoof|Mob stories insist upon themselves, and so does Peter.
2x16|Lois knows what a mob boss owes on a wedding day
4x22|Christopher Moltisanti helps Stewie dig
4x27|Peter admits that he never liked "The Godfather"
6x5|The screen goes black, and Stewie complains
12x6|A Sopranos actor voices the family's new dog
13x7|Stewie tells the wrong joke near Tony Sirico
15x2|Frank Sinatra Jr. tries out his Don Corleone
16x1|Peter's drama stops in the middle of a sentence
16x16|Peter mentions a sequel that is not out yet
17x6|Chris waits for Shepherd during a street festival
18x17|Peter stands by his old review
19x5|Asked to be a godfather, Peter hears "the Godfather"
23x6|"Caillou" goes out like a mob drama
# Pac-Man and Donkey Kong|spoof|Classic arcade games turn out to be full of marriage trouble and ladders.
3x19|Pac-Man takes his divorce hard
4x28|Brian and Stewie argue over the fruit
5x18|Peter put in long hours on an unusual Ms. Pac-Man
8x1|The Griffins are the ghosts in the titles
11x5|Peter adds a sound effect to a shooting
13x11|Peter finds a very strange secret level
14x10|Quagmire and Sujin make a cute arcade couple
16x6|"Pac-Man Fever" plays as Brian packs up
16x16|Peter's war story is about a big ape
19x5|One of the dons is Don Key Kong
21x3|Ms. Pac-Man knows how Lois feels
21x13|Peter builds barrel ramps on the house
# Rerun favorites|spoof|"The Honeymooners," "I Love Lucy," and Mayberry, a bit less wholesome than anyone remembers.
3x3|Stewie takes a boy's bat and calls him Opie
3x9|Lois ends an episode with a Honeymooners comparison
4x1|A second honeymoon looks like "The Honeymooners"
4x14|Ralph Kramden's threats get censored
4x17|A bus driver's uniform sets off Patrick
10x15|The pill line speeds up on Peter and Quagmire
10x19|Peter names the twin beds Lucy and Ricky
11x20|Opie throws a rock at the wrong people
16x16|Lois finds holes in Peter's moon threat
18x16|Barney Fife squeezes into Peter's courtroom
22x9|Kevin James is the Ethel in his friendship
# Shakespeare|spoof|To be, or not to be, or to do the locker room speech from a hockey movie.
2x7|Monkeys at typewriters are working on a play
3x5|Stewie quotes a king in a snowball fight
4x2|Brian raps his way into "Romeo and Juliet"
5x6|The Bard's bust gets pulled into sex education
8x2|Peter's "Macbeth" is mostly spaceships
10x11|Kate cried at the symphony version
11x18|Lois owes Peter for one evening in the park
14x5|Chris picks a sitcom in the park instead
14x20|Even the playwright had fans he could do without
17x17|Peter imagines Hamlet as a creep
18x7|Peter and Lois are the star-crossed lovers
20x20|Stewie directs the school play and ends up as Juliet
24x8|Chris forgets the soliloquy and gives a pep talk
24x10|Brian and Stewie put on "Richard III" for the locals
# Abraham Lincoln|theme|The 16th president cannot sit through one play in peace.
1x4|John Wilkes Booth sells candy on the big night
2x2|The wrong Abraham takes aim at the wrong Isaac
4x14|Congress kicks around ideas for his memorial
5x5|The cast checks the reviews the next morning
7x5|Lincoln has a difficult neighbor named Dale
7x6|His cell phone rings in the theater
11x4|Two Muppet hecklers have seats that night
13x8|One adviser in the cabinet forgot to grow a beard
18x14|A Griffin ancestor mixes an assassin and a photo booth
21x6|He is projected at the carnival
24x15|Lincoln will not stop calling his wife unwell
# Terminators and Arnold|spoof|He said he would be back, and he keeps his word.
7x11|A liquor bottle quotes one of his movies at Brian
8x5|Under Miley's skin is a metal skeleton
11x18|A recalled bear gets an Arnold title
12x19|Without Brian, home feels like Arnold with no accent
15x15|A TV show finds him a new housekeeper
17x4|Peter mishears "exterminator"
19x13|A killer Peter arrives from the future
21x6|He is part of the hologram show
# Robin Williams|theme|One comedian, many voices, and once a whole house full of him.
6x8|Someone hands him a topic and stands back
7x4|His funny doctor cannot get a laugh from a sick boy
8x10|His agent avoids a difficult conversation
10x22|Everyone Peter touches turns into him
13x12|Joe attempts one of his movie voices
13x16|Peter begs for a roast, having watched his
# Billy Joel|theme|The piano man covers cavemen, cowboys, and heart attacks.
4x17|Cavemen invent harmony with one of his songs
8x9|Carter narrates his own heart attack in lyrics
8x11|Peter remembers his cowboy days to an outlaw ballad
11x11|Charmese shops to "Uptown Girl"
16x10|He sings the closing number himself
17x11|Peter falls to pieces at his concert
18x20|One of his titles covers Shepherd's stay
# Social media|theme|The Griffins post, scroll, overshare, and get hacked.
9x1|James Woods beats the mayor to his own username
9x9|Viewers get a look at Lois's profile
10x5|Cookie Monster runs a social network
10x10|Meg has crops to look after online
12x12|Peter posts vague and worrying updates
13x5|Peter documents every time Brian passes out
14x19|Peter's tweets are far too personal
15x6|Peter polices other people's photos
16x11|Stewie ends a friendship one app at a time
18x20|An old crush sends Peter a message
19x13|A nasty comment dooms the future
21x4|Lois orders one meal to eat and one to photograph
21x8|Stewie angers a pop star's fans
21x19|Brian wants a check mark and gets hacked
22x5|Brian replies to every Dua Lipa picture
24x4|Cleveland studies Stewie's party photo
# Streaming services|theme|Everybody has a password, and it is never their own.
17x5|Peter wants to know who approved that comedy special
18x4|Peter pitches a version of the show for Netflix
19x9|Chris is offered a year of a dead service
19x14|Mort borrows a late relative's login
20x12|Quagmire is offered Crackle and winces
20x14|An uncle's account outlives him
20x16|The TV checks whether Lois is alive
21x16|Chris blames the end of Quibi for a famous couple's trouble
22x9|Quagmire's recommendations look a lot like Brian's
23x10|Peter finds out Hulu has other shows
23x18|Tom Tucker can now interrupt a streamer
# Fake commercials|gag|The show stops to sell gum, blood thinners, and a spray for ailing cats.
3x3|Peter speaks for every cigarette at once
4x6|Stewie becomes a dancing silhouette to sell iPods
4x10|Lois models for a cassette tape
4x15|There is a body spray for cats that feel awful
5x2|Thelma launches a bladder control spot
5x14|M. Night Shyamalan directs an ad with a twist
7x3|Chris and Peter pause for a nutrition drink
8x20|Han Solo has gum to sell
13x2|Al Harrington advertises himself
15x4|Peter reads for the role of a caring cereal dad
16x15|Brian and Stewie get misty about investing
17x10|Peter endorses a made-up blood thinner
18x5|A fiber spot needs nicer words
21x19|A sad animal charity picks the wrong song
22x11|Peter has fabulous colored hair
23x9|Quagmire frolics in slow motion for a drug
# Fast food|gag|Burger kings, roast beef, and one colonel who is no longer with us.
2x15|Peter flies to Kentucky to meet a colonel
4x23|Peter sings about the fries
6x9|Foghorn Leghorn has a problem with the colonel
10x8|The jailbreakers want to stop at "Burger Queen"
12x21|Rupert brings sandwiches to the past
14x18|Stewie will not name the roast beef place
15x17|An ad team suddenly needs a new sandwich spokesman
16x8|One Taco Bell bag exposes Meg's night out
17x12|"RB" makes Stewie think of Arby's
18x4|Arby's executives study Meg through a mirror
20x14|The guys have deep questions about the menu
21x9|Amber does her bathing in a restaurant restroom
22x1|A Subway bag is ruled out for delivering a baby
22x2|Joe wears a paper crown at the worst time
23x2|Shepherd once dreamed of owning a Taco Bell
# World War II|theme|Stewie flies out of 1939, and Peter gets to Normandy late.
3x20|A guide says Germany took those years off
7x3|Stewie and Brian sneak through Berlin to get home
9x11|Herbert knows Chris's new friend from the war
13x7|A landing on the beach gets a bawdy rewrite
14x10|A German movie producer has bad timing
16x8|Meg and Peter outrun Nazis with an old box
16x12|Dr. Pritchfield tells of a childhood in the Blitz
16x16|Peter storms the beach well after it is over
20x9|Mac and Heddy pick an unlucky wedding date
24x15|It is the last of Brian's three lessons
# The Civil War|theme|Brother against brother, and in one case, attached to him.
2x18|Peter tells of Ulysses S. Griffin
3x12|A Southern town reenacts the war its own way
4x3|Joined twins enlist on opposite sides
10x5|A second one breaks out in a ruined present
10x18|Stewie's Lee Logs are not selling
15x10|Peter's surrender is quicker than Appomattox
22x14|A Confederate soldier settles for silver
24x15|Seamus loses every limb over two battles
# Dinosaurs and cavemen|gag|Prehistoric life was a lot like Quahog, with bigger pets.
2x20|Peter learns how the dinosaurs died and feels responsible
4x13|Stone Age spouses already have the same fight
4x17|Two cavemen grunt their way to a hit
4x21|Peter pretends a dinosaur has eaten Quagmire
4x22|A frantic ancient squirrel wants Peter's nuts
4x27|Brian encourages a caveman Griffin
8x1|One universe is set in the Stone Age
14x8|A dinosaur knows every synonym
17x3|A giant eye fills the car window
17x9|Peter walks dinosaurs for a living
# Horses|gag|Peter has a lot to say about them, and a racehorse that did not work out.
2x1|Quahog really is a one-horse town
4x29|Horses turn out to be bad parents
5x4|Peter does some whispering
5x11|The horses of "Brokeback Mountain" tell their side
5x16|Carter promises Chris a horse's health
6x8|A mustache is not the worst thing to grow in the house
7x8|Peter's racehorse needs to be gotten rid of
7x13|Peter is hungry enough to try it
11x15|Joe remembers his whispering days
11x20|The family takes on Troy in a wooden one
14x2|Peter scares off the one that was supposed to hide Joe's wheelchair
14x10|Peter has always wanted to be a centaur
16x15|Stewie owns every coin-operated one in town
18x13|Peter makes Meg the back half of a horse costume
19x17|Peter insults Richard Marx's clay sculpture
24x5|Peter borrows a tale about Catherine the Great
# Bears|gag|Yogi, Fozzie, and several with no manners at all.
3x5|Chris saves Peter on a hunting trip
4x2|Mrs. Lockhart finds a bear to do the job
4x13|Peter's brain goes up against one in a study
4x19|Meg's stuffed bear picks a grim way out
5x3|Peter once did a ranger a favor with Yogi
7x4|Fozzie has a rough time in Saudi Arabia
14x13|Peter books a room on Bearbnb
17x4|Stewie and Brian live among water bears
18x13|A polar bear is president
19x2|Chris has spent a night underneath one
19x8|Watergate reporters team up with the Berenstains
20x19|The guys meet one at the dude ranch
# Birds|gag|Parrots, pigeons, and an ostrich's worth of trouble with feathers.
2x11|Meg's hidden talent is bird calls
3x17|Rare birds move into Peter's beard
6x9|Peter gets even with a pigeon
6x11|The Cocoa Puffs bird washes out of NASA
6x12|A parrot turns Peter into a pirate
8x7|Joe has not forgotten what happened to his parrot
8x12|A duck helped found the country
9x7|A trucker hauls birds too tired to migrate
9x15|A pigeon will not budge at the ad agency
11x5|The founding fathers were pecked at
11x7|Mayor West trades jobs with one
11x14|Peter's falcon steals a motorcycle and brings home dinner
11x22|Some birds have the nerve to bend their knees backward
12x15|Abbott's partner is an owl
14x14|Peter uses Brian's catch as pointers
18x10|One has been teaching music at Chris's school
19x1|A shorebird leads the Pilgrims to Boston
21x5|A thieving bird enjoys Cleveland's laptop
21x16|Peter adopts a macaw with a terrible past
# Santa Claus|theme|He sees you when you are sleeping, and he is having a harder year than you are.
3x16|Stewie is terrified of him
4x22|Lois catches Chris's lies like the man in red
7x13|Santa is pulled over on the big night
9x7|Stewie heads north for revenge and finds him ill
12x8|He quits gluten and stops being fun
13x10|Peter gets to his mail first
15x9|Peter puts on the suit and behaves terribly
18x9|Meg has a crush on the one at the mall
23x15|Meg asks him for a bathroom stall
# Airplanes|theme|Peter opens the door, Joe rides below, and somebody else has to land it.
2x2|Peter once opened the door in midair
2x15|Lois becomes a flight attendant
5x12|The guys knock out a crew so Quagmire can save the day
6x6|Peter fails to act like an American at the airport
7x11|Dr. Hartman takes the shampoo rule seriously
9x17|Joe travels with the dogs
11x14|The in-flight magazine prints Peter's story
11x17|A crash turns Peter wild
12x13|Peter crossed the Atlantic alone in the 1920s
13x13|Meg is a beauty at the airport
13x18|Peter saves money with old crash footage
15x10|Quagmire flies the guys into a hijacking
22x4|Lois takes pills to fly and sleeps through a confession
23x6|Brian lands the plane for Quagmire
# Boats and ships|theme|Every voyage ends upside down, on a desert island, or with a gun.
3x10|Peter buys a boat and hunts a legendary fish
4x3|A cruise ship plows through town
4x12|A storm leaves the guys on an island
6x4|Stewie follows Lois aboard a cruise
13x15|Brian says he has more pep than a conga line at sea
16x13|A steamship is full of familiar guest stars
16x19|A boat trip costs Quagmire dearly
18x1|A soft rock cruise flips over
18x17|Peter boards a ship of dead characters
19x4|An Australian marries his own catamaran
21x6|The Mayflower has a very peppy cruise director
23x16|Brian wins one on a game show
24x3|The guys search the sea and land on Fire Island
# Broadway musicals|spoof|Somebody is always one insult away from a big number.
2x1|Brian tries to make a gentleman of Peter
3x22|Peter leaves temple thinking of a fiddler
4x7|Chris's pimple talks and makes demands
4x13|Stewie tours Europe in "My Left Foot"
5x3|"Red Dawn" gets singing and dancing
7x12|Brian's legalization campaign has choreography
8x12|Peter swears that he was great in "Starlight Express"
14x7|A vintage number is all backhanded compliments
16x12|Stewie sings "Hamilton" with the hiccups
17x6|Meg is the entire cast of "Hair"
17x18|Brian writes one about President Taft
19x19|Quagmire gives himself to the cats
# Bible stories|theme|The good book, as remembered by people who skimmed it.
2x2|Abraham shoots a bartender
4x25|Brian goes over the boat and the animals
7x11|Brian finds scripture on the side of wine
11x8|Peter tells the Nativity his own way
13x3|Moses waits for a man collecting shells
14x5|Moses parts a buffet line
18x19|A motel Bible is good for three stories
# The silent era|gag|No talking, big gestures, and trouble once the microphones arrive.
4x27|A Griffin star is ruined by his own voice
7x1|Cleveland comes to the party as Chaplin
7x3|Brian thinks of an early adult film
12x11|Peter makes friends in black and white
13x12|Buster Keaton opens his mouth at last
14x16|Brian compares romance to dirty movies with no sound
# Red Sox and Fenway Park|theme|Home base for lost toupees, a wedding, and a Stewie from Boston.
2x13|Brian pitches in a shirt from an unlucky year
3x3|Stewie leaves a game with another kid's bat
4x22|A race on the DVD finishes at the ballpark
11x3|Quagmire's hairpiece comes off in front of the crowd
11x18|Lois gets the ticket that Peter wanted
15x14|Stewie passes on a great seat behind the plate
15x17|Peter's fantasy camp belongs to Lois
17x13|Peter picks the wrong restroom, and it changes his life
18x6|Peter and Lois marry there in the '90s version
19x12|Peter and Chris get into fake souvenirs
22x6|Boston Stewie lives under the seats
# Who invented that?|gag|Every great idea had a first day, and the show would like to have been there.
2x4|A Scottish Griffin comes up with golf
2x7|God and Einstein fight over Shrinky Dinks
4x14|Freedom gives the world peanut butter cups
4x21|Peter takes credit for clear cola
10x7|Somebody has to answer for rice cakes
10x20|Stewie condemns the father of turkey stuffing
11x7|Gutenberg cannot stop thinking about his press
12x2|Techno was apparently easy
12x12|Peter excuses a mistake with the first hybrid car
14x6|Stewie has an energy drink to his name
14x14|Peter's "Yanket" does not catch on
23x7|Germans brainstorm their way to Oktoberfest
23x12|A Griffin forefather thinks up basketball
# Starbucks|gag|Phony names, phony writers, and one cup in Westeros.
5x13|Writers go there to be seen writing
7x1|Cleveland meets Carolyn there
11x3|Carter has fun giving fake names
17x11|A cowboy orders at one in China
19x18|A cup wanders into a fantasy drama
24x2|A fall latte turns Lois and Meg to crime
24x15|Chris has a theory about Brian and stolen orders
# Angela|who|Peter's boss at the brewery, who fired him, rehired him, and deserved better than his eulogy.
4x13|She becomes Peter's boss
4x16|Peter thinks she would enjoy a cockfight at home
5x5|She threatens to fire Peter for falling behind
7x6|Peter blows up a rival's billboard to please her
8x14|She cannot keep her hands off Peter without his glasses
9x5|She is the ring girl at Lois's big fight
9x10|She has an affair with Peter in a drunken future
9x13|Chris impresses her, so Peter is out
9x18|She leads the rebels as Mon Mothma
12x2|She has a fling with Peter's tiny twin
12x9|She accepts a homemade coupon and rehires Peter
15x8|She has to answer to Carter
16x5|She meets a Tarantino ending
16x9|Carrie Fisher gives her last performance as Angela
17x9|Peter explains her death badly
17x15|She drifts back as a ghost
# Carl|who|The Mini-Mart manager has seen every movie and read nothing at all.
6x2|He hires Chris and Meg, and keeps only Chris
7x4|He hands Peter free gas to stay out of court
8x20|He is a Yoda who teaches by DVD
9x1|He explains "Labyrinth" to Tom over dinner
9x7|He sings for a copy of "The Wiz"
9x10|He credits his education to a couch and a drink
10x16|He helps Brian scare Stewie
11x16|The jury finds out that he cannot read
14x3|He does impressions at the comedy club
15x14|He steps up when Peter calls for archers
15x15|He is a hostage in his own store
18x3|He loses a pie contest to a baby
18x7|He has a second job selling adult books
# Neil Goldman|who|Meg's most determined admirer, who takes no as an opening offer.
2x14|He is introduced along with Meg's classmates
2x19|Without the retainer, his voice is velvet
3x8|He puts one kiss on a lot of T-shirts
4x8|His family briefly owns Meg
11x7|In the uncut version, Meg puts him on the spot and the jocks cheer
12x4|A bully roughs him up before turning on Meg
12x15|Chris uses his new wit to defend him
13x8|He refuses to take the SAT for Meg
13x15|He befriends Chris to get closer to Meg
14x19|He gets Chris to run for homecoming king
16x4|He pays his respects by yelling at a bench
17x6|His sabbath excuse falls on a Thursday
18x4|He helps look for Meg's killer in a gloomy teen drama
19x17|He squeezes Chris out of the catamaran business
21x9|He is counting on an injury settlement to retire
# Jerome|who|The coolest man at the Clam, to Peter's great distress.
8x7|He joins the guys, and he used to date Lois
11x19|His ball ends Horace's life, and he buys the bar
12x18|He does not want Chris near his daughter
14x1|Quagmire claims that he can cook better than Jerome's samples
14x19|Cleveland likes him better, and the guys sulk
16x4|He tells of a wedding with a tragic ending
16x15|He leaves the Clam in the wrong hands
17x9|Helium does nothing to his voice
19x18|He brags about his successful daughter
19x20|Peter interrupts the tale of his bronze medal
20x2|He is a bluesman with a deal to regret
20x17|He shares his pew with a woman nobody names
21x5|His staircase injury leads to a calendar
23x6|He now stocks recycled paper products
23x16|He makes customers sign a waiver
# Bonnie Swanson|who|Joe's wife has been pregnant, tempted, and very nearly done with all of this.
1x5|She moves in next door, already expecting
3x7|She takes Lois along to a Tae Jitsu class
4x3|Peter complains that she has been pregnant for six years
6x3|She shoots at Joe again and again, and misses
7x7|The baby finally arrives
8x13|She tells Lois that she has had affairs
9x12|She clears airport security with an extra secret
9x17|She goes to Paris hoping for an affair
10x23|Joe says that she was a stripper when they met
11x4|Time runs backward, and she is pregnant again
12x17|She picks a pointed target at the range
13x4|Her choice of house slopes toward a cliff
13x14|Joe leaves her to live for thrills
13x18|A counselor pairs her with Quagmire
14x8|Joe gets worse, and she leaves for Europe
14x16|She kisses Brian at her birthday party
18x8|She has a sister with a familiar situation
20x6|Peter cheats on Lois with her cooking
20x11|She rides the exercise bike network as "BSwanSong"
20x16|She tries to talk like a teenager to buy drugs
20x20|She gets Joe to sleep with a falcon hood
21x3|Her marriage heats up, thanks to Lois
21x5|She spreads Peter's bad news with a rented loudspeaker car
21x7|Her pier photo ties a street record
21x17|She locks up everything that she and Joe own
22x5|She likes an unflattering photo of Lois
22x10|Chris has a buyer for the water from her swimsuit
23x4|She has her own reason to urge Lois on stage
23x5|She pays to hear about other moms' mistakes
23x12|She enjoys Chris so much that she drops Lois
23x14|She and Lois start dating
24x2|She smells the spice on Lois and asks for lattes
24x5|She helps get rid of a nurse in Denver
24x14|She is very happy with Joey Goodtimes
# Susie Swanson|who|The baby next door has the thoughts of Patrick Stewart and a mean right hook.
3x7|She kicks Peter before she is born
7x7|She arrives, and Stewie writes her a song
7x13|She beats up Stewie over a doll
9x12|She thinks in a very grand voice
10x6|She meets her big brother and a horror movie
11x5|Her thoughts return, still very British
12x20|She turns one while Lois and Donna fight
14x11|Her commercial tryout gives the Griffins an idea
19x5|Her christening makes Peter a mob boss
21x4|Lois has some unkind thoughts about her looks
# Kevin Swanson|who|Joe's son was a neighbor, then a memory, then a guest at Thanksgiving.
1x5|He moves in with his parents
2x3|He is the boy Meg likes
3x5|He crashes into Joe and ends a recovery
7x13|Joe says, quite flatly, that he died in Iraq
10x6|He walks in alive and has some explaining to do
10x23|His birthday party turns grim
12x14|Joe takes his hand, just in case
17x6|Meg gets a date at last and does the dumping
# Babs Pewterschmidt|who|Lois's mother leaves Carter now and then, and has better reasons each time.
2x1|She and Carter make their entrance
4x17|Her affair with Jackie Gleason turns out to have scarred her son
4x24|She takes up with Ted Turner when the money goes
8x2|She admits that she hid being Jewish for Carter's country club
9x3|She learns that Carter has been cheating
12x10|She gets both of the scary old lady parts
14x12|She will not leave Carter home without a sitter
15x8|Carter has her committed to make room for Tricia
16x3|She sends the Griffins a nanny
17x5|She is in Antarctica when Carter gets hurt
18x3|She goes back to her humble hometown
20x7|She misses the story because she is kidnapped
21x15|She was once jealous of baby Lois
23x2|She reports deaths of people Lois never met
# Donna Tubbs-Brown|who|Cleveland's second wife came with two kids and no patience for Peter.
8x19|She still expects a proper wedding gift
10x8|She has a wild night in with Lois and Bonnie
12x20|She moves to Quahog and falls out with Lois
13x13|She must not hear about the bachelor party
13x18|A counselor pairs her with Joe in a couples swap
14x9|Peter takes a bad guess at her name
15x20|She makes a prank call to Cleveland
18x11|Her real hair is a mystery to her husband
20x19|She finds the women's version of the ranch dull
21x2|She keeps a certain nickname at the dinner table
21x3|She jogs with Quagmire every week
21x4|She cannot stand the group's new member
21x5|A romantic evening leaves her injured
22x12|She plays Peter's boss in a spy story
23x4|She refuses winnings from Bonnie's bra
23x10|She warns the podcasters about her neighbor and gets arrested
23x12|She walks with Chris and leaves Lois out
23x15|She turns up at the laser show that Meg invited everybody to
24x5|She has a new line of fruit juice to sell
# Ollie Williams|who|The weatherman gives the forecast in as few words as possible, at full volume.
3x9|He shouts for the first time
4x12|He has a soup order during the storm
7x12|One smoke, and he speaks gently
8x14|He breaks Peter's camera
9x10|He used to talk in long, elegant sentences
15x8|He has loud advice for Tricia
16x9|He tells his son to expect coal
16x17|He trades bodies with Tricia on the air
# Joyce Kinney|who|The new anchor has an old grudge and a borrowed last name.
9x1|Reruns put her in the titles before Diane is gone
9x2|She takes over the news desk
9x9|She befriends Lois, then broadcasts her secret
11x16|She once read the news in pajamas
13x1|She has a daytime show called The Flow
16x4|She turns up at book club as if nothing happened
17x18|Her show gives Lois the urge to declutter
# Monkeys and apes|gag|Chimps, gorillas, and the occasional orangutan wander in. The Evil Monkey in the closet has his own entry.
2x7|Typing monkeys take a crack at Romeo and Juliet
2x8|A Planet of the Apes scene shows how Peter's jokes land
7x14|Spencer Pratt is an orangutan, Planet of the Apes style
8x19|Loyal viewers get a clip of an ape scratching itself
10x17|Peter introduces a kitten to a gorilla and still misses the paper
10x18|Peter spends a year on a desert island with only a monkey
13x12|Monkeys watch a frog dance in a would-be viral video
14x6|One of Peter's two life goals is Chico's Monkey Farm
14x12|A chimpanzee spreads Peter's memoir
17x9|A monkey stuck at Coachella still beats being Brian's sidekick
17x18|Peter soaks in a hot spring with Japanese macaques
20x5|A stuffed one named Chi Chi upsets Rupert
21x15|Zoo gorillas have read Brian's novel, and they maul him
# Clowns|gag|Sad ones, scary ones, and one who does taxes.
2x10|Mr. Fargus has his biology class dissect a clown
2x11|A clown doll reminds Stewie of Stephen King
4x26|A frightening Ronald McDonald haunts Chris's bedroom
10x12|Peter suggests praying to unemployed clowns
11x10|Moise the bar mitzvah clown barely has any energy
13x9|Stewie vows to bounce back like a punching clown
14x2|Peter works as a rodeo clown for couples who are splitting up
14x12|Brian recalls learning that Joe was once a clown
16x5|Peter takes his Tarantino-style revenge in a fast-food clown suit
18x15|Bozo the clown has a namesake who does taxes
20x12|Meg makes a deal with Pennywise
22x1|Dr. Hartman owns a cannon that has held a dead clown
# Squirrels|gag|Small, smug, and usually up to something. Brian takes it personally.
4x22|A prehistoric squirrel from Ice Age goes after Peter
10x13|Squirrels make fun of Brian
11x7|Meg once taught Chris to poison squirrels, and they fooled him instead
11x10|Brian kills one on purpose
13x2|The Hopeful Squirrel 2 gets a laser-show introduction
15x5|Lois goes to war over her stolen tomatoes
18x4|A squirrel turns out to be behind the reboot orders
18x10|Brian brags about standing his ground
18x17|One distracts Peter in the race that puts him in a coma
19x3|Chris and Stewie raise an orphan, and Brian ends it
19x18|Brian is too slow to catch any, so Stewie coaches him
23x4|Squirrels lounge in hammocks made from Lois's bras
24x9|Squirrels chew the wires of Brian's voice necklace
# Cows|gag|They wear leather, fly badly, and sometimes talk.
3x10|Tom Green gets too close to a cow with six teats
4x7|Peter tries to fly a cow like a kite
4x13|One dairy cow likes milking time far too much
5x15|The cow in leather makes a quick return
6x8|Mr. Cow, a talking one, escapes the burger plant with Peter
12x10|Brian plays the cow in the first fairy tale
20x19|Peter eats a cow pie at the dude ranch
22x4|Peter is eating grass, so a senior takes him for a cow
# Pigs|gag|Storybook pigs, special pigs, and a pig who goes to school.
1x3|Peter gets pigs by knocking over a straw house and a stick house
3x7|Chris draws Meg's head on a pig's body
3x12|A pig attends class down South
5x10|Peter answers Meg's "I love you" with the farmer's line from Babe
6x6|Peter's pig cousin needs another house
7x8|Peter is happier than a pig among guinea pigs
8x1|A special pig sends Brian and Stewie looking for its home universe
11x15|Peter skydives onto the Angry Birds pigs
15x7|Brian plays the pig in Peter's Huckleberry Finn
15x15|Somebody really does put lipstick on a pig
18x10|Joe brings Peppa Pig's parents terrible news
20x10|A storybook pig joins Brian's muddled nativity scene
23x5|Meg dresses as one for a dating show
23x13|Stewie's cake credit card has Peppa Pig on it
# Giraffes|gag|Tall, quiet, and strangely popular with Quagmire.
5x8|Peter takes one from the zoo and names it Allison Janney
10x7|Peter gets stuck behind one at a baseball game
10x21|Quagmire marries one and denies the baby is his
11x18|Buying a toy giraffe rescues a real one
12x16|A giraffe on cocaine gets loose at a disco
19x2|A toy giraffe fails to replace Rupert
21x6|One waits in a church with a vampire and nothing to do
21x15|Peter watches from outside on the back of one
# Goats and sheep|gag|Farm animals keep turning up where they are least helpful.
9x17|Goat flu gets the Griffin kids pulled out of school
10x1|A Star Trek movie gets a special cut for goats
11x14|Peter's bird fetches a sheep instead of Lois's purse
14x4|The awful scream in the asylum is a sheep video on Peter's phone
14x18|Peter remembers his fright when a lamb went quiet
16x3|Peter tries to milk the male goats
20x18|Lois books a sheep shearer to deal with Meg's back
20x19|One of the sheep Joe counts sues the farmer and takes over
21x12|A talking sheep turns out to be an ad
# Frogs and toads|gag|Lick them, dance with them, or build them a statue. Kermit is under the Muppets.
2x14|Toad licking sweeps the high school
4x25|Mayor West builds a statue of a cereal frog
11x22|Dig 'Em the cereal frog is Peter's proof that some kids fail
13x12|A female frog dances at the bar for the camera
17x2|Brian does a song and dance like the Looney Tunes frog
17x9|Pepe the Frog floats by as a balloon
21x14|Kermit is one of the voices in Stewie's head
# Museum trips|theme|The Griffins get some culture, and the culture usually regrets it.
2x11|A curator compares Chris to a young Robert Mapplethorpe
2x20|Peter learns how the dinosaurs died and feels guilty
3x13|Peter rearranges a Picasso into a normal face
3x14|Quahog has a Museum of Irish Heritage
5x11|A Chicago art museum is on Stewie's bucket list
12x17|Peter spends a business trip in them and comes home cultured
13x18|Peter makes his own home follow museum manners
14x11|Peter takes the September 11 museum hard
16x16|Peter hosts from a television museum, and Don Knotts chases him
17x11|Peter and Trump take Smithsonian planes into battle
18x2|Quagmire and Ida laugh at Night at the Museum
19x8|The founder's statue is hidden in the local museum
19x12|A ticket taker calls Stewie three, so he gets surgery
22x7|Brian's museum shirts come from places he has never been
23x16|Peter puts himself on display at the Quahog Urban Museum
# Canada|theme|Peter has strong feelings about it, and they change every few years.
1x6|Peter signs off by insulting Canada
5x15|Peter expected to die at a Canadian film festival
6x11|Quagmire pictures the Canadian Alcatraz
9x7|Brian and Stewie pass under the Aurora Boreanaz
9x13|Chris claims that Canadian high schools are tougher
11x9|Two Canadian beers get a mention
11x13|Anne Murray becomes Stewie and Brian's obsession
11x17|Quagmire sings about Montreal, and the plane goes down
17x11|Justin Trudeau catches Peter and Trump with a maple leaf cushion
19x20|Cleveland becomes a Toronto Blue Jay and hates the weather
20x18|Peter drives Chris north to see if the girlfriend is real
# The Olympics|theme|Gold medals, sore losers, and one biathlete named Meg.
3x15|Joe competes in the Special People's Games
4x24|Stewie trains for gymnastics with Chris as his mat
7x1|Joe dresses as Mark Spitz, and nobody can tell
9x17|Peter tries out as a gymnast
12x10|A gold medal is credited to the wrong year
16x16|A Wheaties box shows up before it existed
17x7|Meg surprises everyone as a U.S. biathlete
23x7|Meg reminds Peter that she was in the Olympics
# Tennis|gag|A dog, a ball, and several people who take the score personally.
1x7|Peter gets misty over Brian's worn tennis ball
12x2|Peter suffers through tennis with Chip
14x13|Stewie threatens an official and gets thrown out of the club
18x9|Jimmy Connors arrives by window with a gift for Meg
19x20|Quagmire tells a tale of his days as a tennis star
20x3|Brian poses as a pet for six tennis balls
20x10|Peter plays fetch with Chris
21x4|A fine tennis ball is Stewie's bait for a tree house trap
21x10|Brian cannot leave two tennis balls alone on a stakeout
22x15|Brian's date hits every ball out of the court
23x14|Old Jimmy Connors footage has quite an effect on Lois
# Boxing|theme|When talking fails, somebody in Quahog laces up the gloves. Rocky has his own entry.
3x3|The Griffins watch Mike Tyson lose a spelling bee
4x5|Cleveland and Quagmire settle things in the ring
4x20|Mike Tyson fights Carol Channing
5x10|Stewie draws a heavyweight on the wall in crayon
5x17|Stewie spends big on a Las Vegas prizefight
9x5|Lois wins her first fight and gets pushed to turn pro
9x17|Peter does poorly as a boxing manager
14x6|Meg wonders what would have happened if Ali had quit
14x18|Peter plays a Punch-Out!! game starring Michael Douglas
15x15|Peter works out on a Dave Matthews punching bag
16x7|Peter and Putin end up in the ring, then sing a ballad
19x20|Peter spins a tale of being a champion from Philadelphia
# Golf|theme|A quiet sport, until Peter gets there. Caddyshack has its own entry.
2x2|Jesus fixes his bad shot
2x4|Peter's ancestor Angus Griffin invents the game
2x21|Cleveland Jr. turns out to be a prodigy
3x6|Lightning hits Peter while he is dodging his anniversary
4x5|Stewie asks Annika Sorenstam a blunt question
4x26|Peter drives golf balls into a ghostly portal
7x9|A 1989 raffle ticket wins Peter a day with O.J. Simpson
13x13|Peter invites Lois along and soon regrets it
16x19|A golf announcer does not understand golf
21x4|Peter earns a whole Saturday on the course
21x13|Quagmire says golf was made for cheating husbands
24x14|Peter plays mini golf without walking the course
# Basketball|theme|Peter knows two players and one video game glitch. Meg can really play.
3x5|Peter calls himself a white Larry Bird
3x7|Stewie hurts his back shooting hoops
4x12|Brian compares Peter's escapes to Kobe Bryant's
11x2|Lois pictures lonely NBA players on the road
13x15|Chris cites the Warsaw Globetrotters
14x5|Peter wins a sandwich from Larry Bird
14x9|Peter joins a game at the YMCA to prove a point
14x19|Peter keeps using one unbeatable shot in Double Dribble
16x2|The Griffins sit courtside
17x7|Dennis Rodman loses on purpose to free Peter
21x14|Meg becomes a star, as long as Peter insults her
23x12|A Griffin ancestor invents the game
# Mustaches|gag|In Quahog, a mustache is a lifestyle, and sometimes a pet.
2x5|Peter erases Cleveland's from a portrait
6x8|Peter grows one and gets mistaken for a fireman
7x1|Joe's makes him look like Magnum
11x2|Tom Tucker's hides an unfortunate birthmark
19x7|Wild West gives Peter a basket of baby mustaches
20x20|Cleveland gets excited about a mustache museum
21x12|Wild West was born with his
22x1|Lois is stuck at home with half of hers bleached
22x3|Tom Selleck's works as a guard dog
22x8|Joe babysits Tom Tucker's
# Tattoos|gag|Bad ideas, in ink.
4x5|A tattooed phone number gives Quagmire away
5x6|Lois has one she cannot remember getting
5x17|Brian loses his fur, and there is Ziggy
7x6|Frank Sinatra Jr. gets a Chinese character
11x6|Lois has "Serenity" on her back
13x10|Peter becomes a Justin and gets inked
14x18|Tom Tucker loses his job tattooing himself on live TV
15x1|Chris wants $50 for a shamrock
18x4|Neck-Tattoo Guy cites a Bible verse
20x8|An elderly Stewie explains his to the grandkids
21x8|Stewie gets a pop star's initials
21x9|Amber has the Hormone Monster on her arm
22x6|Boston Stewie has a Patriots player on him
23x9|Elle Hitler has three with a sad meaning
24x4|Chris gets a rude word across his chest
# Las Vegas|theme|What happens there ends up in a cutaway.
2x2|Francis reports that Thelma has gone there
3x22|Peter drives Chris there while trying to convert him
4x29|Peter and Lois see Jew Man Group
5x17|Stewie goes there for a prizefight
10x15|Joe goes to see a Cher impersonator
10x21|With no government, Chris drives there on mescaline
11x1|Freezing Stewie daydreams about a getaway
11x15|Peter is hurt skydiving there and meets Mahmoud
11x21|Two Brians and two Stewies have very different trips
12x13|Peter remembers a trip there with a married guy
12x19|Stewie compares Brian to the Siegfried and Roy tiger
16x13|Sherlock takes Watson there in 1896
22x12|Blofella wants to blow it up to get out of a timeshare
# Cheers|spoof|The bar sitcom keeps its regulars busy. Norm gets around.
5x9|Norm and Woody drop in
7x15|Norm is in Ace Merrill's gang
15x1|Stewie blames the decline on Kirstie Alley's arrival
15x2|Brian and Stewie close the restaurant like the finale
16x1|The guys try the sitcom while chasing an Emmy
# Dr. Seuss|spoof|Rhymes, odd machines, and one green Christmas thief.
1x5|Joe blames the Grinch for his wheelchair
7x1|Stewie finds a very dark Horton book
9x7|The Christmas opening credits nod to the Grinch special
10x19|Stewie recalls an awful book reading
12x4|Stewie imagines a Seussian cycle, and Meg rides it away
15x9|Peter takes the Grinch's place in the title
19x8|Horton hears The Who, the band
19x9|Lois steals Christmas, and Stewie is Cindy Lou
21x3|A bedroom fantasy gets the storybook look
24x2|Quagmire's catalog of feet borrows a title
# Planes, Trains and Automobiles|spoof|The John Candy comedy gets quoted almost every time the Griffins travel.
5x9|As a helicopter falls, Stewie looks like a devil to Brian
7x4|Lois scolds Peter and gets John Candy's hurt speech back
9x18|A walker driver dances to "Mess Around" at the controls
10x20|Peter offers kidnappers two dollars and a Casio
19x10|John Candy appears in a clip from the film
# Ferris Bueller and John Hughes|spoof|Skipped school, awkward birthdays, and the 1980s teen movies Peter still believes in.
4x11|Shauna meets Brian to the police station music
4x30|Stewie races home through the yards
5x2|A Sixteen Candles line plays on Brian and Stewie's radio show
5x11|Stewie visits the museum from Ferris's day off
9x1|Seamus asks the Breakfast Club's big question
9x17|Peter springs Meg and Chris from school
14x17|Stewie hums the song from the end of the movie
17x16|Peter gets the title backward
20x4|The ghost of John Hughes tells Peter to let go
# Nursery rhymes and fairy tales|spoof|Once upon a time, Peter showed up and it got worse.
1x3|Peter wrecks two little pigs' houses
1x6|Peter hunts for food by scaring Little Red Riding Hood
2x1|A pumpkin eater becomes a caviar eater in the title
3x9|Stewie plays Mad Libs with Cinderella
4x1|Stewie thinks Geppetto is worse with kids than he is
12x10|Peter reads Stewie three stories at bedtime
13x12|Stewie compares himself and Brian to Jack and Jill
13x14|Peter cites Humpty Dumpty to say Joe will be fine
13x17|Stewie gives the old woman in the shoe some advice
22x3|Peter tries to pay with magic beans
# Brian's Prius|gag|The hybrid says he cares about the planet. The dents say who borrowed it.
4x1|Brian drives the 2004 model
6x5|Stewie makes Brian drive him to the CIA
8x11|It backs out of the driveway with its gas engine running
9x7|It stalls and makes the wrong noise about it
13x5|Peter puts it in a pond
14x16|Joe has it towed as revenge
15x5|Peter borrows it and becomes a driver by accident
17x19|Brian crashes it and falls for a loaner Hummer
21x16|Peter cuts the brakes to get time off work
24x1|It holds a disabled parking permit
# Puppets|gag|Hands go in, and trouble comes out. The Muppets have their own entry.
2x12|Peter tries a puppet act for the reality cameras
2x15|Peter turns the house into one giant puppet
3x9|A hand puppet speaks for Mr. Weed at his funeral
5x11|Joe is the puppet when Peter becomes a bully
5x16|Stewie rules as King Friday XIII, with real puppets
9x11|Franz makes a puppet that looks like Chris
10x18|Peter turns Lois into Saggy Naggy
15x17|The kids have to stage a show to cover Meg's lie
21x5|Peter's puppet Leapy attacks him
23x9|Puppet shows are one reason Peter visits the library
# Pirates|theme|One parrot started it, and the hat is still in storage.
4x11|Peter's favor to Brian is set to a tune from The Pirates of Penzance
6x12|A pet parrot turns Peter into a pirate who robs the neighborhood
10x16|Peter says his performance carried a whole staging of The Pirates of Penzance
17x18|The pirate hat turns up in Peter's storage unit
21x2|The family remembers the stolen parrot that began it all
21x11|Quagmire survives them to get home
24x1|Stewie brings up Peter's Modern Major-General number
# Vampires and other monsters|spoof|Old movie monsters keep finding day jobs in Quahog.
6x11|Stewie offers Brian the cape from Peter's Count Crotchula costume
8x0|Meg once dated the Count from Sesame Street
9x2|A cartoon mystery ends with a villain unmasked from a mummy costume
10x11|Peter turns out to be a fan of True Blood
12x17|With no television, Peter recommends reading Frankenstein
14x15|Chris dresses as Frankenstein's monster to cure Stewie's fear
15x1|Frankenstein's monster takes a job approving bank loans
15x8|Peter would rather work for Dr. Frankenstein than for Carter
16x11|The guys dress Cleveland as Count Chocula to trick Peter
21x6|A vampire and a giraffe wait in a church with nothing to do
# Zombies|spoof|The dead get up now and then, usually to spoil somebody's evening.
4x21|A cement worker at a funeral says that Mayor West is afraid of them
5x10|Peter tries the pet cemetery on Francis and regrets the result
12x17|Without a television, The Walking Dead needs a replacement
14x4|Cleveland's movie idea has zombies in an empty hospital
16x1|An undead dragon comes for Peter in his bid for a drama award
16x9|Undead carolers overrun the Clam on a haunted Christmas tour
16x10|Chris mistakes Peter's Valentine costume for a zombie and attacks
# Aliens|theme|Visitors from other worlds. Roger's shows and E.T. have their own entries.
1x2|ALF is one of the faces in Peter's nightmare without television
3x21|Peter wishes to see Kelly Ripa off camera, and she is a heart-eating alien
6x7|Meg lands in the middle of the movie Aliens
7x11|Peter takes somebody with mumps for a fan in an alien costume
9x17|Aliens take Quagmire, and Peter borrows his car
10x17|Joe and Quagmire decide that Peter must be an alien
16x20|Aliens steer Peter and Eric Trump like video game characters
19x4|Meg hurts her back at her own party, and then aliens beam her up
# Magicians|theme|The tricks are poor, and the audience is worse.
3x5|Peter claims that he does magic better than Chris
4x28|Jesus hums a tune while showing off some weak tricks
5x6|Brian says that the Tooth Fairy is all smoke and mirrors, like Harry Houdini
6x9|Peter once put on a magic show for blind people
6x11|Brian does a boy's party to impress the boy's mother
12x6|Stewie remembers ruining a magician's show
12x19|Stewie compares Brian to the tiger from Siegfried & Roy's act
15x15|Joe will not go back to being a magician's assistant
19x6|A magician's forgotten vest costs Peter both of his arms
21x6|Cleveland admits that he does not care for David Blaine
# Funerals|theme|Somebody has died, and somebody else is about to make it worse.
3x9|A hand puppet speaks for Mr. Weed so that Peter can get his promotion
4x21|Quagmire's fake one has to be stopped before the cement dries
5x9|Stewie imagines a hero's service for Rupert, with bagpipes
8x2|Peter buries the pieces of a cardboard cutout
11x19|Brian is shut in the car while everybody mourns Horace
12x4|Meg pictures how her own would go
12x12|Peter says goodbye to Thelma and meets her best friend
12x13|The guys walk into one while they are looking for God
13x14|Peter daydreams about his own service
16x18|Mayor West reads from a gossip blog at a millennial's service
17x1|Brian's wife sits up in her coffin and says that she is fine
18x18|Stewie and Brian send holograms to Meg's
19x3|Chris and Stewie bury a squirrel
19x4|Peter pulls a gun out of Charlton Heston's hands
20x7|Lois learns the truth about her nanny at the service
20x15|Quagmire plans one with folded Hawaiian shirts
20x18|Jamie the handyman's twin turns up at his
21x10|Mourners cheer at Jeffrey Epstein's
21x16|Chris reads a poem for the parrot
23x4|A whoopee cushion gets a fiery Viking farewell
# The lottery|theme|A winning ticket is the start of the trouble, not the end of it.
4x2|Chris's teacher hits it big and quits, so Brian takes the class
8x12|Mr. Spock wins, insults the Enterprise crew, and leaves
8x0|A man dies in a car crash on the very day that he wins
10x1|Peter buys 200,000 tickets, and one of them pays off
10x16|Carl helps Brian fool Stewie with a fake ticket
17x13|Chris wins a little on a scratch ticket and becomes unbearable
23x8|The guys split 123 dollars three ways, and Peter sulks
# Comas and lost memories|theme|In Quahog, a bump on the head can take away a week, a year, or a whole marriage.
4x2|Peter forgets who he is and thinks he is Larry from Three's Company
6x7|Meg wakes up, and Peter tries to be a better father
8x9|A bachelor party puts Carter out, and Peter takes over his company
8x10|Peter forgets everything, including that he is married
10x3|Brenda's nursery rhyme wakes Quagmire
14x6|Meg knocks Karen out with a chair, and Peter leaves her there
16x2|Peter's new best friend existed only inside his head
16x20|A couch on the stairs sends Peter to meet God
17x13|Peter wakes up to news that he did not expect
17x19|Meg collapses at a live appearance after eating for her fans
18x17|A drag race drops Peter onto a cruise ship of the dead
22x14|Dr. Hartman's date to the premiere is in one
# Helicopters|theme|Somebody important is arriving. The Petercopter is under Peter's bad vehicles.
2x10|Peter leaves the school board the way that Nixon left the White House
3x8|Meg and Neil's ride to the news story is shot down
5x9|Brian and Stewie crash in the snow on the way to Aspen
7x6|The executive bathroom is so large that Peter flies in
8x11|Drunk Billy flies the news chopper into some water skiers
10x1|Peter remembers taking lobsters for a ride
11x22|One carries a yacht, which holds a limo, which holds another one
12x5|Peter and Lois once saw Tucson from the air
14x18|A rich stranger carries Lois away in his
20x16|The Petercopter nearly goes out with the trash
21x18|The guys crash one and forget that Joe is still strapped in
22x12|Nobody can hear Blofella's big speech over his
23x15|A commander arrives in one
# Bees|theme|Small, angry, and involved in more plots than you would expect.
7x5|Quagmire covers himself in honey and lets them do the rest
8x1|The barbershop quartet becomes four singing bees in a Disney world
10x8|Lois, Donna, and Bonnie put Brian in the costume
12x7|One scares Peter and Quagmire into perfect harmony
15x11|Stewie's hive gets into some steroids
19x4|A swarm finds Lois at the beach after the dream is over
19x7|Mayor Bee, who was thought to be dead, is back for the final scene
20x13|One bothers a town surveyor while he poses for his statue
21x9|Chris freezes them and glues on tiny leashes
22x3|A swarm around the trash costs Bruce a contest
# Rats and mice|theme|They live in the walls, the basement, and at least one tank of beer.
4x24|Peter used to raise rats in the basement
5x12|Singing mice announce that three weeks have passed
5x14|Stewie feeds one a bottle of sauce and spoils a steak
5x15|Peter's Sunday plans involve mice who fight like gladiators
6x7|The mice in a run-down house sound a lot like Mickey
8x1|Mayor West is a talking mouse in the Disney universe
15x3|Stewie finds a trap with only a foot in it
15x20|The sewer rats laugh exactly like Peter
17x4|One attacks tiny Brian, and Stewie shrinks to save him
17x13|Peter sees one in the ladies' room and screams
21x5|Peter drops one in a beer tank to ruin Cleveland
# Turtles|theme|Slow, patient, and not always on your side.
4x23|Mayor West has the Ninja Turtles theme playing in his motel room
8x12|Brian compares Lois to a snail who is riding on one
11x6|Stewie's pet Sheldon turns out to be evil
13x9|Stewie will not live like one who is afraid of tight spaces
14x1|Brian says that one should never be invited to a party
14x7|Chris lifts manhole covers, hoping to meet the Ninja Turtles
18x15|Stewie briefly becomes one
24x3|The guys meet an old one who is choking on a balloon ribbon
24x13|Two of them argue about the food in a store tank
# Dolphins and whales|theme|The ocean's smartest animals keep running into Peter.
3x3|Peter gives Chris a stern talk about a whale's blowhole
4x25|Moby Dick is a terrible house guest
10x14|Billy the dolphin moves in and will not leave
13x15|Peter compares Brian to a whale with a brother
18x1|Michael McDonald calls some whales to the rescue with his voice
22x5|Peter mistakes a dolphin for a shark and leaves Lois behind
# Sharks|theme|Real ones, singing ones, and one painted on a plane. The movie Jaws has its own entry.
7x16|In a past life, one took Joe's limbs when he was an octopus
9x11|Herbert's old fighter plane wears a painted grin
16x19|A boat trip goes very badly for Quagmire
19x20|"Baby Shark" replaces the Rocky music
20x13|Peter's biggest dream is to meet Jabberjaw
22x5|A real one ruins the guys' plan, and Lois saves Peter
23x13|Peter's cheesecake in the bay draws the ones that kill Jeffrey
24x1|Lois agrees with every parent about that song
# Spiders|theme|Eight legs, and usually a bad day for Lois. Spider-Man has his own entry.
3x6|Peter cheers himself up by remembering that spiders exist
5x2|Lois compares caring for Thelma to one from Charlotte's Web
12x19|One lures flies with free Aerosmith tickets
14x4|Peter salutes the first one, who had to think up the web
17x18|Peter finds a new way to kill them that spares Lois's books
18x4|Lois would rather find one in the kitchen than meet the boss
18x15|Stewie turns into one for a moment
18x19|Noah would happily sail without them
24x5|One keeps Lois on top of the kitchen table for three hours
# Pizza|theme|Ordered, delivered, judged, and once finished by a family with something to hide.
4x23|Mayor West is right to fear the Noid
5x13|Peter and Bill Clinton visit a kids' pizza arcade
12x14|Chris teaches Carter to order one online
15x5|Peter used to deliver them, and Uber is better
15x18|A New Orleans street parade blocks Brian's old route
16x19|A man from New York ruins Peter's slice
17x1|Jess's bucket list keeps going back to Pizza Hut
17x20|Quagmire wrecks Brian's debate clothes, then brings him one
18x12|A chef will not make Peter's gumball pizza, and a waitress pays
20x12|A delivery man dies, so the Griffins finish his route
21x2|Peter's homemade recipe is a Domino's pizza on top of his own
21x14|Meg can predict French bread pizza by the lunch lady's mitts
23x6|Stewie and Chris run a pizza shop on one old toy oven bulb
# Ice cream|theme|It fixes some things, starts fights over others, and is often a lie to get someone into the car.
1x1|Drunk Peter misbehaves at the shop
5x2|Peter defies Tom Tucker by eating it at dinner
7x2|Jesus proves who he is by turning vegetables into it
9x1|Herbert arrives at the mansion in the truck he always wanted
10x15|Lois promises Stewie a cone and takes him to prison
12x1|Peter complains that Lois wants to stop for some
15x8|Carter and Peter share some and plot revenge
17x3|Lois uses it to get Peter to a self-help seminar
17x13|The ballpark runs out of helmets, so Joe eats his from an athletic cup
18x9|Stewie takes a second free sample
21x7|A visit to an ice cream maker gets Peter to bid on a trip
21x18|Peter wants pints, and Lois keeps buying quarts
24x7|Peter runs off to Florida and feels better at Dairy Queen
# Sandwiches|theme|Two slices of bread, and more trouble than that sounds.
4x28|Peter is angry that bologna is round and bread is square
6x7|Meg nearly drowns because Peter wants one during a flood
14x5|Peter's one real win was a sandwich from Larry Bird
15x16|Strangers pay Peter $10 each, and a food truck is born
18x4|Arby's bosses secretly watch Meg eat
20x16|Peter plays a dangerous game with old salami
21x13|Becky wins Peter over with perfect triangles
22x1|Lois makes a grilled cheese with an attitude
22x8|Meg eats leftovers from behind Quiznos
22x14|Peter's Chris Christie movie counts to 10,000 of them
24x11|The family makes eight for charity, and Lois gets an award
# The piano at home|theme|Lois teaches, Peter plays only when he is drunk, and the thing is mostly covered in clutter.
2x20|Peter is brilliant at it, as long as he cannot see straight
11x14|Lois leaves her years of teaching off her resume
14x11|Lois plays "Alley Cat"
16x3|Peter points out that nobody has played it in a long time
18x10|Lois plays a gentle piece by Grieg
20x17|A gifted student named Alana learns the songs, then Lois's whole life
# Monty Python|spoof|The British sketch group gets borrowed, repeated, and once used as a punishment.
2x11|A penny splits a policeman open to show a small man inside
6x11|Dylan ties up Meg and makes her watch hours of it
10x22|Old film of clapping women follows a British sketch
11x9|A ragged man opens the episode, just like the old show
16x13|The clapping women return in London
# Bowling|theme|The Quahog lanes have hosted a tournament, an engagement, and one duel with a baby.
4x3|A man builds a missile under the lanes
7x11|Wil Wheaton wins Rupert from the crane machine
8x19|Bruce works the shoe counter
11x18|Lois fills in for Peter, wins, and gets along too well with the guys
12x9|Peter remembers working at the alley
15x17|Brian, on a pot cookie, coaches Chris through the video game kind
18x18|Meg turns out to be very good at it
19x6|Meg and Bruce have an accidental first date after his shift
20x15|Meg meets Seymour at the alley while she is trying to hustle pool
22x1|Stewie faces William to the sound of "The Final Countdown"
23x5|The Griffins run into Ernie's family at the alley
# Fishing|theme|The sea takes boats, bait, and very nearly a teddy bear.
3x10|Peter buys a boat and goes after a legendary fish
4x12|A storm sinks Peter's boat
6x12|Peter's pirate crew comes from his days on the water
8x5|Chris hooks Aquaman, and he and the monkey eat him
10x3|Quagmire misses a trip because he is unconscious at home
20x13|Stewie and Brian go after lobsters and nearly lose Rupert
22x10|Chris is embarrassed by the job title "bait master"
# Wigs and toupees|theme|Hair today, on the floor tomorrow.
5x17|The Griffins lose their hair and put on powdered wigs
7x16|A cruel king who looks like Stewie wears a long black one
11x3|Quagmire's flies off at Fenway, and everybody sees it
14x5|The family's highest alert is a dog in a wig
17x12|Lois sold her hair to buy Peter a gift
17x13|Peter tries on everything at Hairy Styles and takes it all home
18x10|Connie leaves a blonde one behind to fake her death
18x11|Cleveland has forgotten what Donna's own hair looks like
19x16|Hairy Styles is back, this time as Peter's barber
24x9|Lois takes off her red hair, and Peter does not like what is under it
# Martial arts|theme|A lot of kicking, very few black belts. The Karate Kid has its own entry.
3x7|Lois takes Tae Jitsu and starts fighting everybody
9x5|Bonnie is amazed that Lois can fight, even though they took the same class
11x4|Brian faced a rabbit at a karate tournament
12x14|Peter mistakes a boy's sign language for karate
14x2|A man practices his moves in the mirror
16x15|Stewie mixes gymnastics with karate to save an heiress
17x13|Peter wins at a kind of karate that is fought in socks
18x11|Brian prepares to face a boy who fights dirty
20x6|Peter borrows Joe's hat and becomes a ninja police officer
21x6|Peter's hologram claims to have a black belt
23x6|Tom Tucker covers a ceremony because his son's class is nearby
# Gambling|theme|The house wins, and sometimes the house is the Griffins' house. Las Vegas has its own entry.
1x5|Superheroes play strip poker in the Hall of Justice
1x6|Lois loses the family car at a casino
2x2|Thelma's habit gets out of hand
3x13|Carter plays poker with Bill Gates and Ted Turner
9x12|Bonnie says that her voice work pays for her habit
13x18|The guys have cards night while their wives book a trip
14x5|Peter could never understand pai gow poker
15x2|The guys bet on Chris's baseball games
18x3|Chris once tried working in a casino
18x16|Peter says that he lies only at the poker table
20x11|The kids bet on the date that their parents will split up
21x12|Old West plays strip poker against his horse
22x12|A spy chase goes around and around a casino
# Tacos and nachos|theme|A cheap meal with a high price.
14x1|Quagmire is not impressed by the Korean kind
14x18|Peter studies a taco billboard so closely that he misses Tom Tucker on it
16x8|A Taco Bell bag proves to Peter and Lois that Meg has been drinking
16x18|A millennial asks to be served as street tacos after he dies
17x1|Jess chokes on nachos while Brian hesitates
20x14|Quagmire demands to know whether it is a taco or a bell
21x8|Brian gets lunch for $1.67
23x2|Principal Shepherd and Shellie once dreamed of running a Taco Bell
23x8|The guys go out on Tuesdays for the week-old free ones
24x7|Meg's last wish is a plate of trash can nachos in Florida
# Guitars|theme|Somebody always brings one, and nobody asked for it.
3x11|Peter plays Lois a song on an old one from their folk act
4x5|Peter cheers up Cleveland with "Rock Lobster"
6x4|Stewie compares his plans for Lois to what bad players do to a guitar
7x7|Stewie sings while the guys plan a heist
12x7|Peter drops his pick, and Quagmire smashes his guitar on live TV
12x14|Chris and his band are not plugged in to anything
15x17|Peter dreams of tuning one in front of a crowd
16x3|Peter plans a day of bothering a guitar store
20x2|Muddy Drawers needs his only string to hold up his pants
20x8|Peter's giant amp gives away a secret party
21x18|Keith from accounting explains every song at length
22x5|Brian forgets that Stewie can play
22x7|A therapist makes Stewie and Brian write songs for each other
# Instruments nobody asked for|theme|Tubas, bagpipes, and one long saxophone solo.
3x12|One banjo note makes Stewie love country life
4x2|Peter plays trombone at Chris's open house
5x16|Stewie follows people down the street with a tuba
7x5|New Brian plays the flute every morning
10x9|Peter and Lois talk to each other by saxophone over the phone
11x22|A lost harmonica turns Peter into a one-man wind section
13x5|Peter plays a march on the tuba
13x11|Peter borrows Cleveland's saxophone for some Kenny G
15x13|Violin lessons make Peter brilliant and miserable
16x13|A killer in London leaves bagpipes behind
18x10|Chris cannot play the recorder, and a feud begins
21x7|A man in Paris plays the show's theme on an accordion
21x16|Chris plays a pop hit on the bagpipes at a parrot's funeral
22x5|Seamus offers to row along and play accordion
24x13|Chris marries the harpist from somebody else's wedding
24x14|Peter buys a used saxophone and learns one solo
# Karaoke|theme|Give a Griffin a microphone and stand well back.
4x4|The guys sing Journey at the Clam, and the customers come back
7x5|Peter sings R.E.M. on New Brian's karaoke night
13x10|Lois remembers when Peter could not stop
17x19|Paul McCartney sings everything except the Beatles
19x5|Mob bosses suggest an outing, and Peter's wire gives him away
19x13|Peter and his robot double share a song
20x7|Peter ends the night at his hotel with some
21x12|The guys perform as "The Glam Guys"
23x1|The older Iceman is saving his voice for it
23x2|Principal Shepherd takes the microphone
# Hockey|theme|Ice, fists, and one dog who plays.
5x4|Stewie sets up a gag about a coach, and no gag comes
12x6|Stewie and Brian are setting up a street net when the car comes
12x7|Peter starts hockey fights with his coworkers
13x8|Brian pictures Meg coaching the Mighty Ducks
15x18|Peter once starred as Hockey Cop
18x6|Peter's idea of the greatest trilogy is The Mighty Ducks
18x16|Brian, Stewie, and Chris make a movie about a dog who plays
20x6|Stewie meets Gritty
22x9|Peter turns the kitchen floor into a rink
23x14|Meg falls asleep to old championship games
24x1|Peter watches a 1987 brawl to learn about being a father
24x8|Chris forgets his Hamlet speech and gives a coach's speech instead
# Wrestling|theme|Folding chairs, big threats, and a sister with a stage name.
3x21|Bill Goldberg scares Peter into wishing that he had no bones
4x5|Andre the Giant looks down from the ceiling of Peter's chapel
5x11|One of Peter's ancestors wrestled a kangaroo
12x20|Chris smashes a vase over Rallo's head
14x6|Peter's sister, Karen, does it for a living
17x8|Peter and Chris go at it over the mowing, and Herbert watches
23x5|Principal Shepherd usually sleeps on the school mat
23x12|Chris prefers the professional kind
23x14|Lois enjoys a video of John Cena chopping wood
# The gym|theme|Quahog works out, mostly for the wrong reasons.
1x1|Hitler trains at Das Gym in the show's first cutaway
3x8|Stewie wants muscles, and the staff wants to sell him a membership
4x15|Brian studies for a final with a Rocky IV workout
7x13|Stewie starts training with Peter and ends up on steroids
10x15|Mort would rather go to jail than face his old gym teacher
13x2|Brian leaves his girlfriend for exercise
18x5|Meg and Chris send substitutes to gym class
19x4|The way out of Peter's dream runs through Das Gym
19x18|Stewie takes over Meg's bedroom and plays one song all day
20x11|Lois gets so strong on her new bike that Stewie worries
21x14|Quagmire goes to school basketball games because they are quiet
# Twins|theme|Seeing double, and not always by birth.
2x1|Two eerie ones in the mansion want Stewie to play forever
4x3|Peter's joined ancestors took opposite sides in the Civil War
4x29|Brian and Stewie remember being joined together
10x18|Peter thinks that he and Mother Maggie were separated at birth
11x12|Meg's twin ends up as a bookmark
11x13|Stewie shared the womb with a brother named Dave
12x2|The lump on Peter's neck is a cheerful brother named Chip
12x14|Peter keeps another one hidden in the dark
15x19|Chris looks after his girlfriend's babies
16x9|Chris would have had a brother named Tmas
17x11|Tom Tucker's brother reads the news in Washington, D.C.
18x8|Chalmers from Springfield has one on the police force
20x14|Lois plays a lady and her royal sister
20x18|Stewie leaves town in the luggage of Jamie's brother
# Clones|theme|One was already plenty.
8x6|Stewie makes simple-minded copies of himself and Brian
9x8|Dr. Hartman's try at copying a chicken explains a lot
9x12|Stewie's evil double takes his place
10x22|Peter lets his Robin Williams copies go free
15x20|Meg's Russian copy takes over her life
19x16|A jury of Patrick Swayze copies sets Peter free
# Video games|theme|The Griffins grab a controller, and then it stops being fun.
3x12|The FBI agents play one instead of guarding the house
8x10|Peter learns to drive on an Xbox 360
8x16|Peter buys the kids a console and then keeps it
11x6|Super Mario rescues Stewie from a turtle
14x18|Peter boxes Michael Douglas
14x19|Cleveland and the guys make up over some old favorites
18x16|Stewie is too young for Fortnite, so he goes to watch
21x12|Two horses miss their whistle because they are playing
21x13|Peter finds the console he has had for 30 years
22x12|Quagmire's story looks and sounds like an 8-bit game
24x6|Frodo is hooked on a gardening shooter
24x12|Dr. Hartman sings his way through one
# Talk shows|theme|Take a seat, face the host, and say something you will regret.
2x12|Diane's show gets the Griffins a series of their own
3x1|Peter once hosted with Brian as his sidekick
4x28|Stewie makes the rounds with his favorite hosts
5x2|Every guest at the table sounds like Kermit
7x2|Jesus sits down with Jay Leno
9x6|Brian argues with Bill Maher and his panel
11x14|Peter used to cohost with Kelly Ripa
12x7|Peter and Quagmire break up on Conan
15x5|Peter ends the night dressed as Johnny Carson
16x4|Joyce Kinney hosts The Flow
16x19|Brian and Stewie share the host's chair, and nobody can follow it
17x15|Quagmire takes a family question to daytime TV
17x18|Tricia Takanawa brings a book about decluttering to The Flow
20x1|Lois goes on with a host named Helen Disingenuous
21x3|The mistreated creatures turn out to be a talk show's staff
22x8|The guys start one for men
22x15|Mary and Joseph ask Maury for help
# Teeth|theme|Coming in, falling out, and once pulled by an angry daughter.
1x4|Stewie builds a time machine because his first one hurts
2x5|Quagmire loses all of his for one scene
5x6|Stewie sets traps for the Tooth Fairy
7x3|Each of Steve Buscemi's runs its own business
8x13|Meg yanks one out of Lois's mouth
10x3|Quagmire's new gap keeps moving around
13x4|A fire hydrant costs Brian his, and the new set changes him
18x2|Joe never got his grown-up set
18x8|Peter hopes for a cute prison picture without one
20x15|Meg still has to wear her retainer
21x13|Peter has used a grill brush for three years
21x17|Stewie has only four, so he mostly eats applesauce
22x4|Retired people gather to watch Lois bite an apple
23x3|Peter's first tour ends with a bite
# Therapy|theme|The couch is comfortable, and the answers are not.
2x4|Brian learns that he is in love with Lois
3x1|Brian's troubles go back to his mother
3x7|Stewie scares a child psychiatrist
3x19|A counselor puts hidden cameras in the Griffin house
5x4|Peter lies down on Dr. Katz's couch
5x10|Bruce hypnotizes Peter, and a family secret comes out
6x7|Fred and Wilma Flintstone see a marriage counselor
13x13|Cleveland opens a practice and treats Peter and Lois
13x18|Lois's dream vacation is really marriage counseling
16x12|Stewie opens up to the school psychologist
19x3|Chris and Stewie see Bruce as a couple
21x2|Peter and Lois gave up after four sessions
21x4|A therapist's hypnosis idea works too well
22x7|Brian and Stewie are told to stop being friends
22x8|A therapist finds out why Meg cannot cry
23x11|Stewie needs help after somebody calls Rupert a toy
24x5|Peter learns that he never got over Francis
# Statues|theme|Quahog honors its heroes in gold, in bronze, and by mistake.
2x5|The ones from the winning parade float hold up the golden clam
2x9|A gold Peter falls over and lands on Chris
3x21|Peter uses his powers to order one of Blair from The Facts of Life
4x20|Peter spends $30,000 on a very odd sculpture
4x25|Mayor West spends the town's money on a gold cereal frog
5x14|Peter puts himself on the roof of his restaurant
9x16|Stewie turns around for a second look at David
10x5|One of Brian stands in a future that he created
19x8|The town fights over Pawtucket Pat's, and it lands in the river
20x13|A surveyor swats at a bee and is stuck that way forever
# Birthdays|theme|There is cake, there is a banner, and somebody has forgotten your name.
1x3|Peter ruins Stewie's first and steals a circus to fix it
3x5|Connie invites Meg to hers for a cruel trick
4x14|Peter's sixteenth was a miserable one
5x10|Peter falls on Francis at Meg's party
9x5|Meg is left off the list for Peter's, and she comes anyway
9x11|Chris asks for the date of his, and only Franz knows it
10x10|Meg turns 18
10x23|A marriage falls apart at Kevin Swanson's party
11x6|Peter's poem makes Lois feel even older
12x20|Susie Swanson turns one, and the grown-ups fight
13x6|Jesus has a big one coming up, and the guys want to help
14x16|Bonnie's starts well and ends with Brian kissing her
16x4|Carter gives Chris a dollar with a printing mistake
17x3|Stewie gases the guests before he learns that he was invited
17x5|Carter gives Lois a gun
17x12|Brian's leaves him gloomy about his life story
18x18|Everybody forgets Meg's
20x6|Peter forgets Brian's name at the party store
20x8|Peter goes underground when the brewery bans office parties
22x1|Lois sends Peter to take Stewie to a party
22x11|Peter takes the job of piñata at Chris's
24x7|Meg has a sleepover for hers
# Prank calls and answering machines|theme|Leave a message, or better yet, do not.
3x12|Herbert introduces himself with 113 messages
5x7|Stewie and Brian sell an album of 1980s greetings
6x12|Peter's idea of cool is a machine from the mid-1980s
7x16|Alan Rickman records his own
9x12|Joe never finds out that his crank caller is Peter
11x22|Peter describes a long history of calling strangers
12x18|The guys cannot sleep, so they call Cleveland
13x11|Joe sings his greeting
15x20|Bonnie disguises her voice to call Joe
19x4|Joe changes his song to one about cutaways
# Newspaper comics|spoof|The funny pages, after they stop being funny. Peanuts has its own entry.
2x18|Stewie finds the best use for The Family Circus
3x5|Peter beats Andy Capp at darts
3x21|Chris uses boneless Peter to copy a strip
4x1|Stewie reviews Peter's Garfield book
5x17|Brian loses his fur, and there is a Ziggy tattoo under it
7x11|Stewie sends a picture of Meg to Calvin
8x8|Brian argues with the father from The Family Circus
10x7|Peter scolds Garfield's creator over a sad story
13x1|Peter's own strip gets the family run out of town
15x6|Brian follows a dotted line to poor little Billy
19x7|Elle the librarian loves Garfield
24x10|Stewie plays President Garfield as a lasagna fan
# Toy Story and Pixar|spoof|To the toy box, and beyond.
11x13|Buzz Lightyear misses Stewie's singing
11x18|A toy factory keeps an armed guard in case the toys wake up
15x10|Peter never finished his own Inside Out
15x13|Stewie compares Carter and Brian to Buzz and Woody
17x18|Woody and Buzz stay out of sight in the storage unit
18x7|Cleveland comes home from the Trojan War in "Troy Story"
18x15|The episode runs short, so there is a bonus cartoon
19x11|Brian uses Ratatouille to figure out his son's age
20x18|A studio joke suggests that not every movie is a hit
22x5|Peter's flowers for Lois come with a candle from Coco
24x11|Stewie's Woody boots are the first thing to make him tall
# Slasher movies|spoof|Masks, machetes, and men with a surprising home life.
5x17|Jason Voorhees talks to the news and manages a clothing store
7x1|Brian mistakes a yoga teacher's costume for a Freddy victim
8x19|Quagmire hires Freddy Krueger to deliver a joke
9x1|Tom Tucker could have played Freddy
9x12|Evil Stewie moves like Chucky
10x13|Peter knows exactly who wore the mask in Halloween 4
10x16|Jason is only there to sign his son up
13x4|Jason buys a house with a view of a camp
13x15|Peter sends Brian outside to guard against Michael Myers
# Stephen King|spoof|The horror writer has fans all over Quahog. The Shining has its own entry.
2x11|A clown doll scares even Stewie
5x10|Peter thinks about burying Francis with the pets
7x11|Peter fears a curse out of Thinner
7x15|Peter tells three King stories with the neighbors in them
9x11|Chris befriends a kind old man with a secret, as in Apt Pupil
13x2|A writer tells Brian who really writes the books
17x6|Meg gets a Stand by Me of her own
19x3|Peter hears "sedentary" and thinks of Pet Sematary
22x10|A family enjoys ordinary life before the horror starts
# Marvel heroes|spoof|The biggest team in the movies. Spider-Man and the Hulk have their own entries.
5x3|Peter tells Meg to travel like Iceman
8x20|Carl's Yoda would rather talk about Iron Man
13x8|Stewie ranks Brian with Black Widow
15x10|Peter has the animators turn the guys into the X-Men
16x7|Peter watches a spoof called Civil Union
16x14|Sub-Mariner insists that he cannot talk to fish
18x4|A crowd of very minor heroes rushes to a wolf attack
18x14|Peter visits Waquahog, with Cleveland as his host
20x4|Doug hands Stewie a Thor sippy cup
20x15|Peter tries the virtual reality game
# Pop stars|spoof|Britney, Bieber, and Taylor drop in, and nobody leaves happier. Michael Jackson has his own entry.
3x21|Shape-shifting Peter becomes Britney Spears to get a lock of hair
10x4|Stewie wants Justin Bieber tickets, and Herbert wins them
11x6|Conway Twitty gets crossed with Justin Bieber
12x13|Taylor Swift plays her guitar the wrong way around
12x15|Old Stewie says that nobody makes music like Bieber anymore
15x5|Taylor Swift goes to homecoming with Chris and gets a song out of it
20x11|A priest quotes Justin Bieber's father
21x14|Britney Spears asks her father for some cereal
# The Kennedys|theme|America's famous family, usually a few seconds before something goes wrong.
1x5|A police bullet hits a candy dispenser shaped like the president
4x22|Stewie gets compared to Lee Harvey Oswald
6x10|A room on Martha's Vineyard makes Lois feel like one of them
8x1|In a world without Sinatra, John F. Kennedy loses the election
11x12|Stewie shows how much can change in a minute
11x19|Peter points out that the Secret Service moved on
12x16|Preschool reminds Stewie of the family reunion
18x17|The president rents a convertible
19x6|Bruce announces Meg with a very unlucky pair of middle names
20x13|Oswald works from home
# Crime shows|spoof|Two notes, a body, and somebody who knew the victim.
5x6|Brian proves he is the Tooth Fairy by knowing about a Law & Order photo
5x7|Stewie's rival once played a body on CSI: Miami
7x10|Peter was a fine actor on Law & Order until he had an itch
11x2|One producer saves TV by making Law & Order six more times
20x13|Joe looks for background actors that he knows
22x9|The cast chats pleasantly before the case starts
# Florida|theme|Everybody ends up there sooner or later, whether they want to or not.
3x4|Horace sells the Clam, moves there, and hates it
9x15|Stewie pictures a wild new life
10x9|Carter moves to a retirement community
16x14|The guys serve with the Coast Guard during spring break
16x19|Mort hides in a motel
18x19|God sends Adam and Eve to Jacksonville
19x18|Peter dreams about retiring there
20x18|Stewie heads there in a suitcase
21x2|The family drives to the last Circuit City
21x10|Wild West saves the guys from an alligator there
22x4|Peter and Lois enjoy being the youngest people around
22x9|Lois recalls an evening on its northwest coast
24x7|Brian takes Meg there for her last wish
# Outer space|theme|One small step for Peter, and one long ride home.
2x18|Tiny Petoria has a space program
4x4|Peter thinks that the moon landing was faked
6x11|NASA lets go of the Cocoa Puffs bird
8x16|Mayor West flies up in a fishbowl helmet to punch Orion
11x7|Meg dreams of a space adventure with Kent
11x9|Chris goes to camp at the Kennedy Space Center
13x8|Stewie compares Brian to a dog sent into orbit
16x16|The family changes the channel during the moon landing
18x2|Brian takes a date very far away to keep her a secret
21x10|Peter comes home pretending to be an astronaut
23x15|Lois climbs onto a rocket to stop the launch
# Family sitcoms|spoof|Full House, Growing Pains, and a neighbor in suspenders, all grown up.
2x12|The Olsen twins are cast as Stewie and Brian
4x18|Kirk Cameron comes to Quahog to win back the church
7x11|Kirk Cameron preaches from Meg's sickroom TV
11x20|Jodie Sweetin turns up at the Griffins' door
15x11|Peter answers a burp with Stephanie Tanner's line
16x6|Brian flirts with Steve Urkel's catchphrase
21x11|Peter says that Meg Ryan looks like the baby from Full House
# Woody Allen movies|spoof|Nervous people in love, and one expert who steps out to settle the argument.
2x11|Neptune ends an argument like the expert in Annie Hall
5x7|Stewie and Olivia sit in the park and judge people
5x11|Stewie's tanning party copies a Hollywood one
7x2|Jesus tells George W. Bush that he is wrong
12x14|Peter ends the story with a thoughtful voice-over
# The Oscars|theme|The other big trophy. The Emmys have their own entry.
2x1|Brian takes credit for Marisa Tomei's win
3x2|Brian wins a Woodie, the adult film world's version
8x16|Peter stuffed the ballot box
11x21|Stewie hosts the ceremony
13x7|Stewie once had to dress Jonah Hill
16x2|Meryl Streep defends her private restroom with a statuette
21x1|Peter retells three winners with the family in them
22x2|A supermarket holds a memorial reel of its own
# Mel Gibson|spoof|The actor, the movies, and one stolen sequel.
4x1|Peter pretends to be him, then steals his Passion follow-up
5x6|His apology makes things worse
5x16|Stewie had to speak right after the Braveheart speech
6x5|Peter borrows a line from Lethal Weapon 2, and Brian objects
9x15|Peter shouts into a phone the way he does in Ransom
15x5|The Griffins bring their own copy of Braveheart to a theater
22x6|Braveheart makes Boston Stewie cry
22x12|Cleveland gets a partner named Sergeant Maniac
23x9|A William Wallace actor will not wear the face paint
# Die Hard|spoof|One man, one building, and one long argument about Christmas movies.
5x18|Peter crawls through a vent and admits where he got the line
8x4|Brian edits himself into a scene to impress Rita
13x16|Peter hunts the thief who took his lunch at work
18x8|Joe's friends say that the hero never does his paperwork
18x9|The school choir sings about it as a Christmas movie
# School dances|theme|A rented hall, a slow song, and a Griffin in trouble.
2x14|Peter, as the cool teen Lando, goes with Connie and then says that he wanted to take Meg
5x8|Meg has no date for the junior prom, so Brian takes her
13x13|Meg tries to pay for prom with Beanie Babies
14x19|Chris is voted homecoming king out of pity
15x5|Chris brings Taylor Swift
17x15|Quagmire is a chaperone and meets a daughter he did not know about
19x6|Meg has no date, and then there is Bruce
21x19|Lois was never prom queen, only "prawn queen"
22x11|Chris is named Homecoming Dunce for the fourth time
# Goodnight Moon|gag|Stewie's favorite bedtime book has had a rough time of it.
3x13|Brian knows that it is Stewie's favorite, and Peter does not
10x22|Lois reads a version about a town where dancing is banned
16x3|The nanny's version takes place in Chernobyl
20x5|Doug teases Stewie for still having it
21x14|A video tells Stewie that the book is a hoax
# James William Bottomtooth III|who|A gentleman with an enormous lower jaw and a speech nobody can follow.
4x15|He works with Brian at The New Yorker
4x25|He will not sign Brian's petition, and he sings instead
5x16|His son goes to Morningwood Academy, jaw and all
7x9|He joins the mob that wants O.J. out of town
7x12|He catches a bag of marijuana in his jaw
9x14|He sits in on Quagmire's class
23x16|He comes back after many seasons away
# Doug|who|Stewie's preschool rival, who is always a little cooler.
18x20|He borrows a shovel, digs to China, and sends pictures
19x5|His parents turn out to be named Cheryl and Gene
19x17|He gives Stewie an unfair nickname over some mustard
19x18|He takes over as Brian's trainer
20x1|Peter and the boys have to spend time with him
20x4|He races Stewie up the jungle gym for a frisbee
20x5|He and Stewie each promise to get rid of the other's friend
20x6|He tells Stewie that his cooties are fatal
20x8|Stewie's prank gives him a bloody nose
20x18|Stewie tries to get in shape to impress him and goes through a wall
21x10|He runs against Stewie for snack captain
# Diane Simmons|who|Tom Tucker's co-anchor for years, until one very bad weekend at a mansion.
1x7|Tom scolds her on the air
2x3|She and Tom eat Tricia Takanawa after the Y2K disaster
2x6|Tom comes after her with a chainsaw
2x7|Peter casts her, and she looks back on her student film
2x12|She hosts Diane!, a daytime show
4x20|Tom brings up her late husband on the news, and she cries
5x3|Her words set off the theme from The Electric Company
9x1|Lois works out that she is the killer
16x17|Her headstone gives her birth year
# Jake Tucker|who|Tom Tucker's son has an upside-down face and a talent for getting other people in trouble.
1x7|He appears for the first time
3x14|His face is not his only surprise
4x1|Brian and Stewie frame him after he gets Chris in trouble
4x8|Meg settles for him as a date to bother Neil
5x15|He tries out to be the church organist
5x17|Lake pollution accidentally turns his face the right way up
7x16|His colonial double loses his head, and it lands correctly
8x5|The Evil Monkey moves into his closet
8x13|He tries out for a preschool show at 15
# The dry martini line|gag|"Whose leg do you have to hump to get a dry martini around here?" Brian asked first, and other dogs keep borrowing it.
1x2|Brian asks it for the first time
5x10|O'Brian, the Irish version of Brian, has his own take
7x5|New Brian wants hugs instead of a martini
8x7|Brian finally says it again in the original form
12x8|The line gets one more twist
15x12|It is mixed into the closing theme
# "Buttscratcher!"|gag|Somewhere in the cheap seats, a vendor is yelling the name of a product nobody asked for.
5x16|Peter sells them at the ballpark at the top of his lungs
9x5|A vendor shouts it during Lois's boxing match
15x12|It is mixed into the closing theme
21x14|A vendor yells it at Meg's basketball game
# Jack's Joke Shop|gag|Quahog's worst source of fine comedy. Stewie is a loyal customer.
3x7|Stewie brings up the shop for the first time
5x9|He bought his chattering teeth and one terrible joke there
24x15|It is to blame when Marie Antoinette's beheading fails
# Ball in a Cup|gag|A ball. A cup. The commercial is far more exciting than the toy.
4x17|Stewie argues that the old toys are the best ones
6x6|Children on Carter's estate play with it, and Stewie remembers the ad
9x7|Santa brings one to Mayor West
15x20|The old ad's music returns to sell fruit bouquets
# Chris's face comes off|gag|Peter pulls, and the face leaves with him. Chris takes it well.
3x5|Peter tears it off for the first time
10x9|Peter does it again
11x19|It comes off a third time
# The Caldor couple|gag|An elderly pair who came for pants at Caldor and never really left the show.
5x15|They go shopping at Caldor
12x16|The husband is having a drink at the Clam
14x20|They turn up at bingo
20x9|They sit by a radio in the 1940s
# "Life Is a Highway"|gag|Joe has one favorite driving song, and he will not be taking requests.
16x15|It plays all episode long, and Joe says that he likes it
19x20|Cleveland's dream of America looks just like the video
20x10|Joe thinks that it is a Christmas song
24x14|It is still Joe's song for the car
# Weenie and the Butt|gag|Quahog's morning radio team, whose name is also the whole act.
5x2|Their show is heard for the first time
10x4|Stewie tunes them in while he drives
16x7|Russia turns out to have its own version of them
18x16|They now go by their real names, Devin and Lawrence
# Zac Sawyer|gag|Stewie puts on a teenager's name and is instantly more popular than any real teenager.
6x8|Stewie goes to high school as Zac and wins over the popular kids
12x11|He storms out of a television studio as Zac
18x4|Zac makes a third appearance
# Lois loves Chris Daughtry|gag|Some people have a type. Lois has one specific singer, and it is her username.
15x5|Her weakness for him first shows
17x2|She is DaughtryMom on Instagram
17x9|She still has the crush
18x18|The username has not changed
21x6|Daughtry tickets are a prize on the mom wheel
22x5|Peter hires the man himself for a date night, and the payment fails
# Stewie is born, again|gag|The show has filmed the delivery more than once, and he is annoyed every time.
1x3|A flashback shows him arriving
11x4|Time runs backward toward the delivery room
11x13|We see it a third time
# Peter gets jury duty|gag|The American legal system keeps asking for Peter, and he keeps answering.
4x19|Lois remembers him faking bigotry to get out of it
8x16|He sings "Surfin' Bird" until they let him go
11x16|He serves on the jury in Mayor West's murder trial
13x17|He fills in for Liam Neeson
# The banana suit|gag|It is peanut butter jelly time. Somebody has to wear the costume.
4x16|Brian dances in it to cheer Peter up
9x16|Stewie goes back in time and steals the bit
10x5|One pair of time travelers wears matching suits
15x4|The costume hangs in the production office
# The ipecac contest|gag|One family, eight cases of ipecac, one living room. The carpet never recovered.
4x8|Everybody drinks it, and everybody regrets it
11x4|The scene runs in reverse, which is worse
12x6|Vinny can still smell it in the carpet
18x18|Meg looks back on it as a family memory
# Gary the No-Trash Cougar|gag|Peter once wore a cat suit to fight litter. The suit has outlasted the message.
4x3|Peter wears the costume
15x4|It hangs in the show's hallway
17x18|It is in Peter's storage unit
# "It insists upon itself"|gag|Peter has strong opinions about art and about four words to express them.
4x6|He picks up the phrase "shallow and pedantic"
4x27|He finally admits what is wrong with The Godfather
18x6|"Shallow and pedantic" gets another outing
18x17|His Godfather review comes back to him in a coma
# Stewie's tricycle|gag|Three wheels, no brakes, and more police work than most stolen cars get.
3x8|It is stolen, and he interrogates a suspect
4x14|He rides it through a string of famous movies
8x7|He is back in the saddle
13x11|It is stolen again, and the guys open a detective agency
17x17|Peter throws it out, so Stewie sails to Garbage Island
# Left at the fire station|gag|Peter and Lois know exactly which building takes babies, and they have tried it.
11x2|They are seen dropping Meg off
21x10|Peter has tried it with Stewie
22x8|Chris brings it up to hurt Meg's feelings
# Brian's one scream|gag|Brian has yelled in terror many times. It is always the same recording.
8x18|He finds out about Ida and lets it out
14x15|He screams the very same scream
17x19|It plays again as he flies over the horizon
# Carter Pewterschmidt|who|Lois's father, a billionaire who would trade several relatives for a good parking space.
3x6|He offers Peter a million dollars to leave Lois
3x13|He wins CNN at the poker table and disowns his greyhound
3x14|He pays Peter $20,000 over his family's past with Nate Griffin
4x10|He helps Peter kidnap Lois to end her modeling career
4x17|It comes out that he put his son Patrick in an asylum
4x24|He pays for Peter's erotic novels and loses everything
5x16|He helps Chris get into a fancy school
6x4|He lies on the stand at Peter's trial
6x6|He takes Peter on as a servant
7x7|Peter and the guys go after his vault
8x2|He admits that he hid Babs's religion to get into a club
8x20|He plays the Emperor, and no acting is required
9x3|His affair comes out, and Peter blackmails him over it
10x9|He retires, falls apart, and has to be put back in his office
10x21|He goes to a rally dressed as an ordinary workingman
11x22|He credits another rich family with the first buckle on a hat
12x8|He is the one who called off the Christmas carnival
12x14|He makes Chris his heir for nursing his broken leg
14x9|He promises to make up a better story for Peter
15x8|He dates Tricia Takanawa until he works out why
15x13|He goes blind, and Brian becomes his guide dog
16x4|He gives Chris a single dollar for his birthday
17x5|He is in a vegetative state, and Dr. Hartman beats him at Mario Kart
18x3|He takes in the Griffins after their house burns down
18x14|He owns a baseball team, and Peter hurts its ticket sales
20x9|He plays a shady cardinal
21x3|He orders Peter and Lois a child-size Range Rover
21x15|His reputation needs saving after an oil spill
22x2|Chris calls him after catching Lois in the kitchen
22x8|He orders cookies for a big party
22x12|He turns out to be the villain at the docks
23x16|He buys Peter at auction and hangs him on the wall
24x8|He takes a real beating from Chris during a play
24x10|He plays a rich train passenger who needs guards
# Bertram|who|Stewie's half brother, with the same head and the same plans, and room for only one of them.
3x11|He and Stewie meet as sperm cells and end up singing a duet
4x22|He is born at last and fights Stewie for the playground
9x16|He goes back to kill Leonardo da Vinci, and Stewie kills him
# Horace|who|The Drunken Clam's original bartender, who had a hard life before it got worse.
3x4|He sells the bar, moves to Florida, and buys it back
4x3|Peter pulls him out of a fire
4x4|His forgotten karaoke machine saves the bar
5x18|He falls off a ladder, and Death comes to have a look
8x2|Peter's cardboard girlfriend turns out to be his
11x15|A phone call to him sets off a bomb
11x19|Jerome hits a ball straight back at him, and that is that
# Fouad|who|A brewery worker who has just learned about irony and thinks it is the best thing ever.
5x7|He teaches Peter about sarcasm
6x1|He is an Imperial officer in the prison block
6x6|Peter suspects him of being in the country illegally
14x15|He sits on a dream bench for forgotten characters
16x17|He swaps bodies with the studio ostrich
21x10|He enjoys a pun from off camera, and Brian is surprised that he still lives here
# Francis Griffin|who|The man who raised Peter. He was hard on everybody, including the Pope.
2x2|He retires from the mill, moves in, and goes to work for the Pope
4x18|He fights Peter's Fonz religion, then becomes its last follower
5x10|A drunken Peter falls on him from a unicycle, and he dies
8x2|His ghost comes to talk Peter out of being Jewish
24x5|Peter says his name at a very bad moment
# Thelma Griffin|who|Peter's mother: smoker, gambler, and keeper of one very large secret.
2x2|Her trip to Las Vegas is going well enough
5x2|She leaves Francis and dates Tom Tucker
5x10|The truth about Peter's father comes out
6x6|She admits that Peter was born in Mexico
10x9|She calls from a retirement home, hoping for a visit
12x12|She dies, and her cat goes with her
16x9|We see her as a young woman, with Lois's voice
# Jasper and Ricardo|who|Brian's cousin and his husband, who always seem to be having a better time than Brian.
2x18|Peter brings Jasper home as a new dog
3x1|Jasper sings at Club Med
3x2|Jasper lends Brian a place to stay, and we meet Ricardo
4x14|They flash by at a parade
4x25|They get married in the Griffins' backyard
12x6|They come back for Brian's funeral
# Vinny|who|The dog who took Brian's place, called his mother a lot, and did not hold a grudge.
12x6|The family brings him home from the pet shop
12x7|He takes Brian's spot in the opening titles
12x8|He helps save the dog whose job he took
15x1|Olivia hires him as her singing dog
# Miss Tammy|who|Stewie's preschool teacher, who is holding on until nap time.
13x9|She moves Stewie up to the purple room
13x17|She slips out for cigarettes while Lois covers the class
14x1|She thinks that Stewie needs a professional
15x6|She breaks the news about the measles
15x14|She makes a fuss over Stewie's scoliosis
20x8|She lets him go by Griffin-Suarez, for Rupert
24x1|She sees that Stewie is high
# Mayor Wild West|who|Adam West's cowboy cousin came for a visit and was somehow elected.
19x7|He comes to town, saves a librarian, and wins the race
20x3|He closes the evening with a message about colonoscopies
20x10|Brian drives into the nativity scene he carved
20x13|He hosts a short trivia segment
20x19|His dude ranch comes with a bear
21x6|He narrates from a bathroom that is for customers only
21x10|He turns out to be a graduate of a kindness camp
21x12|His outlaw father comes back every Father's Day
22x3|He used to sing with Tom Selleck in Cold Hard Stash
22x15|His narration is sped up because the show ran long
23x6|He gives Brian and Quagmire keys to the city
24x12|He teaches cats to play dead, online
24x13|He gives Peter and Lois an NAACP Image Award
24x15|He explains why he learned the violin
# Carol West|who|Lois's sister, who has had more last names than most families.
3x11|Husband number eight leaves, so Peter and Lois help with the baby
5x15|The Griffins hide at her house in Texas during honeymoon number nine
9x15|She meets Mayor West and marries again
11x12|She strays with a different mayor
14x14|She and a glass of wine get the mayor to change a law
17x20|She thinks that Brian should be the next mayor
# Muriel Goldman|who|Mort's wife, who kept the pharmacy afloat by overcharging everybody in it.
3x8|She and Mort are introduced
3x19|She and Mort play Eagles records along with old movies
9x1|She does not make it out of the mansion
10x15|The pharmacy starts losing money without her
13x1|Peter asks Homer to pass on a hello
16x4|There is a bench in her memory, and Neil talks to it
16x17|Her headstone gives her dates
17x15|She comes back as a ghost
20x13|She turns up in Peter's imagination, flirting
# The Salesman|who|Boats, cars, tanks, tattoos, volcano insurance. If you should not buy it, he has one left.
2x8|Peter turns down his boat for a mystery box
2x16|He sells Peter a car that is not finished
3x10|He runs a tattoo parlor and a bank for people who cannot pay
3x22|Peter buys volcano insurance
4x10|His pyramid scheme is called Cash$cam
5x3|Peter goes for a car and comes home with a tank
5x14|He sells Peter flannel pajamas
14x15|He is on the bench with the other forgotten characters
# Santos and Pasquel|who|Peter's fishing crew, who deserved a better captain.
3x18|Peter pays them in chips
4x5|They save Joe's life
4x8|They offer to babysit, and Stewie turns them down
4x12|Peter cannot afford them anymore, and they have to swim for it
6x6|They are working at the Clam, and Peter is not happy about it
# Tomik and Bellgarde|who|Two foreign friends who can almost pass for Americans. Almost.
6x11|They go over last night at the discotheque
8x9|They are back
8x12|They stop by the rescue and mention Gerbitz Day
9x1|They were invited to the mansion too
9x7|They try to explain Christmas
9x10|They come to Peter's 12-step meeting
12x17|Tomik now writes for a sitcom
# Preston Lloyd|who|The brewery boss who loves trains and productivity, and does not love birthday cake.
20x8|He takes over and bans office birthdays
20x20|He takes Peter to Atlantic City and tastes the beer for the first time
21x5|He believes that America runs on mediocre people
21x6|His Halloween costume is one hat
21x18|He has everybody pay a coworker back for the party snacks
22x2|He forgives a man who drained the budget, because of his hair
22x10|The Griffins win a stay at his cabin
# Paddy Tanniger|who|A short man with a short temper. You want to fight about it?
2x21|He runs the golf course
4x12|He sells Hummers alongside Brian
5x3|Brian and Stewie run him over with a tank
18x17|He is on the ship of the dead
# Mr. Weed|who|Peter's first boss, and the first boss that Peter outlived.
1x1|Peter loses his job at the toy factory
1x5|He hires Guillermo just to win a softball game
2x8|He has Peter sent off for sensitivity training
3x1|Peter wins a week off at his company picnic
3x3|Peter gets tired of being his doormat
3x9|He chokes on a dinner roll at the Griffins' table
6x5|Stewie asks Lois to say hello to him in the afterlife
# Elle Hitler|who|Quahog's librarian, whose last name is a lot to get past.
4x26|She is only a librarian in the background, named Joanna
6x2|Stewie tries to set her up with Brian
19x7|She runs for mayor, and Peter burns down her library
20x7|Stewie plays matchmaker for her
23x4|She joins the girls' night at a 1990s concert
23x9|She is Quagmire's secret girlfriend
24x12|Brian mauls one of her cats
# Meg's friends|who|Ruth, Patty, and Esther: the three people who will sit with Meg, most days.
4x4|They arrive as a set
5x10|They come to the birthday party that ends badly for Francis
9x4|Ruth goes with Meg to Connie's costume party
10x20|Ruth talks Meg into studying in Paris
12x4|They explain why it makes sense to leave Meg behind
14x12|Patty enjoys any movie in which a teenager gets sick
15x13|Meg and Ruth rap at the talent show
15x16|Ruth's birthday is where Meg finds roller derby
22x6|Patty's cat gets a funeral
22x14|They ignore her calls again
24x7|Something is wrong at a sleepover, and Patty gets the blame first
# Loretta Brown|who|Cleveland's first wife, who wanted a little more passion and found it next door.
1x4|She makes her first appearance
2x7|She loses the lead in the play to Diane Simmons
3x4|Lois wants her as a witness, and she misses the whole confession
4x5|Her affair with Quagmire ends the marriage
7x1|She is tricked into coming back and says that she still loves Cleveland
12x18|Peter does her voice for a prank call
# Cleveland Jr.|who|Cleveland's son, who went away a small ball of energy and came back a large ball of calm.
2x5|He makes his first appearance
2x21|Peter thinks he has found the next golf star
3x15|He is in a cheering crowd for a split second
8x19|He comes back much bigger
14x9|Peter shoots him by mistake while he climbs in a window
14x17|His pants come from a company that makes grill covers
16x4|He turns up at the drug den
21x2|He calls Lois "sad lady" to her face
21x9|He names his father's strangest hobby
22x10|He is the first guest to get yelled at in the cabin
23x12|The meat sticks in his socks attract a coyote
# Rallo and Roberta|who|Cleveland's stepkids, who moved to Quahog when their own show ended.
8x19|Rallo answers Peter with a fat joke at dinner
9x18|Rallo is the Millennium Falcon's copilot
12x20|They come to town with the family
14x11|Rallo attends the premiere of a peanut butter ad
14x16|Roberta is a guest at Bonnie's party
15x9|Roberta goes sledding with the neighbors
19x5|Peter and Cleveland both get Roberta's last name wrong
21x6|Roberta wears a costume to the Halloween carnival
# Stella|who|Peter's deaf coworker, who can tell who did it without hearing a thing.
10x11|She takes Opie's place at the brewery
12x15|Her cigarette breaks talk Peter into smoking
12x17|Peter goes to Chicago in her place
15x12|Peter asks her for advice when he loses his own hearing
20x8|She stands by Peter as he packs up his desk
21x16|She gets six weeks off to mourn a cat
# Jeffrey|who|Bruce's longtime boyfriend, then husband, then a sad story about a hat.
12x1|He and Bruce once crossed to Block Island by sailboard
14x14|Viewers finally get a good look at him
19x6|Bruce marries him at the end of Meg's wedding
22x1|Meg has a baby for the two of them
23x13|He goes into the ocean after his hat
# Olivia Fuller|who|A child star and Stewie's ex. The breakup involved a cardboard house and a match.
3x18|She and Stewie are a hit until they are not
5x7|They marry in a playhouse, and it goes badly
15x1|She pushes Stewie out of his own band
# Quagmire's kids|who|Nobody has the full count, least of all Quagmire.
4x11|One of them lives in Madrid and has the catchphrase
7x6|Three look-alikes at the same school call him Dad
8x6|A baby named Anna Lee is left at his door
10x21|One is a giraffe with his face, and he denies it
17x15|He meets his grown daughter Courtney at a prom
# Stacy Tucker|who|Tom Tucker's wife, and then very much not Tom Tucker's wife.
1x2|Diane brings her up on the air
2x7|She and Tom argue in a bar with Jake between them
3x15|Tom calls to say that he will be late and mentions the pool boy
5x2|Tom reports that the divorce is done
20x7|Tom celebrates the anniversary of the divorce
# Cheryl Tiegs|who|The model Quagmire never got over, who was a joke for years before she showed up.
4x12|Quagmire mentions her
8x7|He calls her the love of his life
9x1|He is still angry that James Woods took her
9x14|She finally appears, and Brian dates her
# Michael Eisner|who|The man who ran Disney spent several seasons running into the Griffins.
3x2|Brian washes his car in Hollywood
3x13|He is at Carter's poker game
3x21|He is back in the viewer mail stories
4x7|He hands Brian a goodbye gift that is really a bill
4x16|He is the villain at the end of the ride chase
# Gene Shalit|who|A film critic with a large mustache and a pun for every crime.
3x15|He gets his first mention
3x21|Peter uses his face to end a kiss
4x19|He robs Peter in movie titles
9x14|Peter wears his face again to argue with somebody
13x2|We see him at home with a wife the show made up
# Kenny Loggins|theme|He sang half of the movies that Peter likes, and the show keeps paying him for it.
5x1|His song plays as Peter passes a college exam
5x18|A song of his plays as young Lois walks past the pool
14x5|"Danger Zone" plays while young Peter swings nunchucks
16x14|Peter hands out sunglasses that play his songs
17x10|The guys watch Caddyshack, theme song included
18x1|Joe tells him that the gopher sang it
20x4|He says that the show has bought him several hot tubs
# Jolly Farm Revue|gag|The British children's show that Stewie loves enough to leave the country for.
3x20|Stewie runs away to London to join the cast
8x13|He gets on the show in disguise
10x18|Peter would be lost without it
12x19|Chris and Stewie watch it together
13x10|It is on at Peter's party
21x8|Its former child stars are not doing well
# Cutaways that go wrong|gag|The show's favorite joke is a quick trip somewhere else. Sometimes the trip has problems.
5x4|Stewie sets one up, and there is no clip
6x3|Cleveland complains about shows that do this
6x9|James Woods threatens to do one
8x3|Vladimir Putin introduces the Russian version
9x12|Peter steals one from Meg
10x5|We see what everybody does while a cutaway plays
10x14|Viewers have to read this one
10x22|The British version of the show has its own
12x9|A raise lets Peter afford a fancy lead-in
12x13|Peter spends his Sundays preparing them
13x1|Peter teaches Homer how they work
13x17|Liam Neeson does one, and it is not funny
13x18|The last one cost too much, so this one is old footage
17x3|There is no time left for the cast of Parks and Recreation
17x18|Lois declutters hers down to almost nothing
19x4|Peter and Lois are trapped inside them
19x19|Pouncy the cat gets a turn
# Stewie gets drunk|gag|He is one year old. Somebody should really be checking his bottle.
3x17|Brian gives him apple juice and tells him it is wine
4x28|He drinks for real and drives into the Clam
5x15|He takes the Communion wine for punch
8x17|He and Brian share a bottle in a bank vault
13x3|Cough medicine puts him in a top hat
21x7|He and Quagmire have too much wine in Paris
# Stewie gains weight|gag|The football head stays the same size. The rest of him does not.
2x17|He eats until he is enormous
11x17|Peter and the guys build him a jungle gym
20x18|He tries to get in shape and goes through a wall
# Bad disguises|gag|A hat, a mustache, and total confidence. It works more often than it should.
1x6|Peter goes as a horse
5x15|Stewie goes as a girl and feels right
7x3|Three travelers sneak through wartime Germany
8x13|Stewie gets a job as an actress
10x20|Stewie ends up for sale at an auction
16x10|Peter's Valentine disguise mostly involves missing glasses
18x9|Brian goes as Santa to help Stewie
20x12|Meg wears a dead man's pizza uniform
21x8|Brian squashes Stewie's head into a square
21x10|Peter goes out for drinks as a waffle
# Communion wine|gag|It is one sip. Nobody in this family has ever stopped at one sip.
1x1|Peter overdoes it in church
2x12|Meg shows everybody the clip
5x15|Stewie has too much and is declared possessed
9x9|Now it is Lois who gets drunk on it
# Hit by a car|gag|In Quahog, looking both ways is a matter of opinion.
1x2|Meg runs over William Shatner
2x4|Brian hits Dean Koontz while living life to the fullest
3x17|Pearl goes outside for the first time in decades and meets a truck
4x19|Peter backs over Brian on his way to work
4x20|Brian pushes Stewie in front of a bus in London
4x28|A boy chases Stewie's ball and becomes Casper
5x3|Meg drives the tank over Joe
8x1|A human Brian gets a few happy steps into our world first
9x14|Quagmire runs over Brian forward and then in reverse
10x20|The best lead in Paris runs in front of a bus
12x6|Brian is hit, and for once it counts
16x18|A hoverboard rider is texting when the bus comes
18x5|A bus ends the fight between Brian and Quagmire
20x1|Lois hits Doug
23x9|Stewie gets it from Caitlyn Jenner
# Liam Neeson|gag|The show mocked his cowboy accent for years. Then he came over in person.
5x6|He tries to play an American cowboy
12x11|The real man shows up
13x17|He threatens Peter and sets off his own cutaway
15x4|He is in a photo in Lois's dressing room
# Thanksgiving|theme|One turkey, one family, and very little to be thankful for by dessert.
10x6|Kevin Swanson turns out to be alive, right at the table
12x7|Peter pictures Lois carving the bird
13x5|Peter eats the turkey the night before
14x6|Peter's sister comes to dinner
18x8|Quagmire has dinner with inflatable guests
24x14|Peter ruins the family football game
# Diapers|gag|Stewie can build a time machine, but this remains a two-person job.
1x4|Peter has not recovered from the last one
2x11|Stewie models a designer line
2x18|The comics page finds a new use
4x22|Peter tries the adult kind
5x13|Brian is the one who ends up wearing them
7x4|A dropped one sits there, forgotten
13x3|Stewie goes European
21x13|Peter changes one to a power ballad
22x7|There is a rash, and there is a cream
23x4|A vacuum helps with Stewie's change
24x1|The Swansons run out and use a plastic bag
24x2|Nobody has changed Stewie since October
# Toilet trouble|gag|The most dangerous room in the house is also the smallest.
4x11|Barney Rubble's model is brought up for comparison
5x13|Stewie and Brian watch a training video hosted by Roy Scheider
6x12|Peter misses
7x3|Mort takes a time machine for a restroom
8x20|Han confesses to clogging one in Cloud City
10x5|Peter makes the same mistake with the time machine that Mort did
12x20|Peter times the flushes to "Slow Ride"
16x8|One flushes much too hard
19x17|One apartment has a Hungry Hungry Hippos model
21x18|Brian remembers a special plunger from Germany
22x4|Peter finds the softest seat in the world
22x10|Lois and her cereal block the one at the cabin
# Elephants|gag|They never forget, and neither do the people who invite one to stay.
8x3|Peter hosts an exchange student who is an elephant
14x12|One pulls up in a pink mustache as Lois's party ends
19x8|Horton hears a different Who
24x9|Brian thinks that they live in Cuba
# Ducks and geese|gag|A steady supply of waterfowl, most of them there for a pun.
4x22|A duck boat costs Peter the race to Fenway Park
8x12|One of the founding fathers was a duck
10x3|Peter hears "Portuguese" and pictures a porch full of geese
10x16|Peter fears that the campers are sitting ducks
12x10|Stewie plays the golden goose
12x21|Peter joins a round of Duck, Duck, Goose
13x13|Mayor West leaves with ducks on his feet
19x12|Some ducks are invited to the Boston Tea Party
23x6|Brian breaks a duck boat so that Quagmire can save it
# Lobsters and crabs|gag|From the B-52's to a crab that would not leave the house.
2x12|Stewie goes for a swim in the tank at the Lobster Shanty
4x5|Peter sings "Rock Lobster" to cheer up Cleveland
10x1|Peter once took some lobsters up in a helicopter
10x3|The song comes back as "Iraq Lobster"
10x6|The giant crab has finally moved out
12x18|Chris picks out a lobster and gets a kiss
21x15|A crab is one of two witnesses to an oil spill
# Squid and octopuses|gag|Eight arms or ten, and none of them helping.
2x3|Stewie turns into an octopus after Y2K
2x6|The Griffins have a giant squid, and they ignore it
7x16|A psychic says that Joe used to be an octopus
13x13|Peter is feeling as low as a squid on the sea floor
# Snakes|gag|They hiss, they choke, and one of them is Tony Robbins.
3x16|The fire extinguisher is full of toy ones
3x22|Tony Robbins swallows Peter whole
13x15|One complains about an elderly Indiana Jones
18x19|Noah would like to leave them behind
19x9|Lois waits like a cobra for the family to need her
21x11|Peter's can of snakes trick comes in two sizes
21x16|The pet shop has one that is not well
# Raccoons|gag|Small hands, no training, and somehow always employed.
3x12|One will not stop attacking Peter
10x15|Peter buys a raccoon translator
17x20|Peter lets one do his accounting
18x18|One accepts Lois's egg salad from Peter
20x16|The vet's office has one as a janitor and one posing as a doctor
23x7|They taught Peter how to throw
# Penguins|gag|Always dressed for something nicer than what is happening.
2x7|Peter gives Anna one as a talking best friend
3x22|The Batman villain is delighted by a bus full of nuns
9x6|Penguin Publishing sends a difficult man
13x1|Lois and Marge discuss a sequel that nobody made
21x15|Stewie's stuffed one has a troubling past
# Bicycles|gag|Two wheels are two more than most of this town can handle.
2x6|Peter looks back on his first one
9x15|Peter and Mayor West go for a ride as brothers
12x5|Peter shouts the name of a salad at a man in Italy
12x21|Stewie remembers one from the Muppets
13x5|Peter and Brian steal one, and it eats Peter's pants
13x14|The man who made the penny-farthing is in a great mood
19x4|A pair of giant Swedish legs teaches spin class
20x11|Peter mocks them until he hears that Kermit rides
21x12|There were only three horses, so Cleveland takes one of these
# Taxis|gag|The meter is running, and something about the driver is wrong.
2x16|Peter meets some characters from an old sitcom
3x1|Brian leaves his own party in one
3x18|Bamm-Bamm grew up to drive one
4x23|Brian drives one
15x5|Angry drivers set Peter's car on fire
15x10|The guys take the one that Lois called
16x18|The driver looks nearly dead and then suddenly fine
19x20|Cleveland drives one in Havana
20x9|The driver seems to have lost his face in the war
# Elevators|gag|A small room, a long silence, and somebody Peter should not be talking to.
3x13|Carter would sooner be stuck in one with Nathan Lane
6x1|The Death Star's plays light jazz
12x19|"Love in an Elevator" plays while a spider gives away concert tickets
15x2|Peter shared one with Jay-Z on a bad night
16x20|Peter makes small talk while God picks a floor
17x14|Peter takes the stairs to avoid somebody, and it does not go well
# Skydiving and parachutes|gag|Jumping is easy. Peter keeps forgetting about the other part.
2x4|Brian jumps as part of living life to the fullest
2x14|Two men drift down and worry about their boss in bad Spanish
4x20|Stewie lets Brian pack his
9x1|Mayor West comes to dinner by parachute
11x15|Peter takes it up and meets Mahmoud
16x2|A jump ends Peter's friendship with Stryker Foxx
16x3|The nanny throws Stewie out of a jet, and he loves it
22x12|Lap Band gets away under an ad for Ozempic
23x1|Peter jumps with a very small Tom Cruise
# Haircuts|gag|Just a little off the top has never once been what happened.
4x9|Brian loses all of his fur
11x7|Felicity cuts hers, and Chris needs support
12x4|Brian gets shaved again
14x1|Peter has to do something about Javier Bardem
17x6|Chris learns how to raise the chair, and that is the whole course
18x11|Peter hates Lois's new one and goes to war over it
18x15|A manual shows Stewie in several of Chris Hemsworth's
19x16|Peter skips one for so long that animals move in
20x4|Stewie gets ready for his first one
21x9|Lois has to get a bowl cut to be forgiven
# Stewie's ray guns|gag|Most babies get a rattle. Most rattles do not need a power source.
1x1|One is hidden in his tuna fish
2x19|The death ray is on a shelf he cannot reach
9x7|He gets a new one for Christmas
15x4|His old one is a prop in the hallway
# Ghosts|theme|Dying in Quahog is rarely the end of the conversation.
2x19|Peter busts the one from the movie Ghost
4x28|Stewie explains how Casper got started
5x10|Hayden Christensen joins the ghosts, just like on the DVD
8x2|Francis has notes about Peter's new religion
8x6|Peter thinks that he is hearing Ronald Reagan
16x9|Patrick Swayze shows Peter around at Christmas
16x11|Peter meets Boo Berry and stops washing his hand
17x10|A ghost hunt turns Peter's hair white
17x15|Mayor West and others glow like retired Jedi
18x5|Peter traps the mayor's and suggests keeping him
20x4|John Hughes gives advice, but not from heaven
# Soda|gag|Cold, sweet, and usually the wrong brand.
2x1|Peter regrets dropping the jersey from the famous Coke ad
4x3|The Fortress of Solitude is out of Mr. Pibb
4x21|Peter once invented Crystal Pepsi
4x29|A desert mirage turns out to be RC Cola
5x11|Stewie sips a Tab very slowly
8x3|The discovery of Diet Coke is remembered
8x11|Meg swings a sack of cans
15x15|A woman out of the past asks Joe for a Tab
20x16|Joe cannot say no to a cream soda
20x19|Stewie adds Dr Pepper for medical reasons
# Milk|gag|It does a body good. It does Peter's body something else.
4x9|Chris goes out for some and falls into a music video
4x23|Brian says he needs some so that he can pass up Cleveland's fare
6x5|Emperor Stewie decrees that it all must come from Hilary Swank
10x8|Peter drinks some at bedtime, expecting trouble
10x12|A missing child appears on a high-tech carton
16x3|Peter tries to milk the wrong goats
20x2|It ruins Peter's career as Jim Morrison
21x9|Stewie holds his own intervention
21x18|Moses cannot eat a Milano without it
# Cookies|gag|People have ruined friendships, diets, and rehab over them.
2x15|Janet only wanted Stewie for his
4x10|Cookie Monster has some hidden at rehab
5x18|Roger the alien walks in and asks for some
11x9|Peter learns that fortune cookies can hurt
13x3|Lois's rank above Connie Britton's hair
19x1|The church gives up the chewy ones for Lent
22x8|The kids sell Meg Ahoy! on a very long Shark Tank
24x1|Stewie tries to steal some, and the whole day goes wrong
# Cake|gag|A dessert that keeps turning out to be something else.
3x12|Peter remembers a disappointing one
6x7|The Iron Giant stands on top of Meg's
10x7|Peter chokes on a rice cake and wants to know who did this
22x2|Joe's murder story is mostly about how one was layered
22x13|Peter, Meg, and Chris play "is it cake?"
23x13|Stewie's credit card is made of it
# Pie|gag|It gets thrown, stolen, proposed to, and once in a while eaten.
2x8|A baker with ten of them walks into a fight
4x3|Peter nearly married one
4x17|Peter has seen a movie and knows what a pie wants
7x1|One lands on Stewie
8x16|Ants get to Peter's first
8x20|One floats by in outer space
16x6|Peter keeps ordering shepherd's pie where they do not have it
18x3|Jason Biggs is banned from the contest
18x7|The store is out of apple, so Chris makes do
20x19|Peter eats a cow pie, which is not dessert
# Eggs|gag|Nobody in this house can be trusted with one for a full day.
2x10|The school egg drop uses condor eggs
4x2|Stewie dreams that he hatched from one
9x4|Peter empties the refrigerator for a prank
14x11|Stewie is sunnier than a sunny-side up one
15x19|Peter once sat on Quagmire's nest for him
18x18|Peter pretends to like Lois's egg salad
20x10|Meg hands out hard-boiled ones and gets a nickname
21x13|Peter taps one on a pan, and the pan breaks
22x2|Peter had to take care of one for school and forgot
22x10|A toss lasts about as long as a bad football game
# Cheese|gag|A food, a restaurant, and sometimes a reason to live.
4x6|An old cartoon about snacking on it comes back
5x13|Peter and Bill Clinton go to Chuck E. Cheese
8x9|Cheeseburger Helper puts it in everything
9x17|Jeez-It is the snack of the faithful
11x7|Chris tries to feed bad cheese to squirrels and eats it himself
12x13|Peter thinks that finding God will be as easy as finding some
18x12|Peter cannot work his Sunday at the birthday restaurant
18x18|Stewie and Brian skip a funeral for Chuck E. Cheese
19x20|A boxer drowns in a vat of cream cheese
24x4|Tom Brady allows none of it in his house
# Candy|gag|Taking it from a baby is harder than it sounds, and Peter has checked.
1x2|Peter once failed to give it up
1x7|Peter tries to take some from a baby
5x2|Stewie once sold Butterfingers
8x15|Nobody uses the Reese's Pieces on James Woods
9x4|Bullies take Stewie's on Halloween
10x8|Peter sold candy bars to stay out of trouble
15x15|Stewie is thinking about the Tootsie Roll song
20x3|Half of Stewie's Halloween candy disappears
20x10|A red M&M wants revenge
23x8|Peter marries a Blow Pop and regrets it
# Quahog's talent shows|gag|Everybody has a gift. The audience does not get to return it.
2x20|Peter wins on the piano, as long as he is drunk
4x23|Lois and Peter think that they were wonderful, but they were high
7x16|Griffin Peterson wins with rock and roll
15x13|Peter takes on a George M. Cohan number
19x19|Meg does a routine with her cat
# Board games|gag|Family game night, if the family were banned from several games.
4x6|Two Decades of Dignity is very close to Monopoly
4x25|Mayor West has swallowed some Stratego pieces
12x2|Stewie and Brian play Sorry! while Peter is in surgery
14x16|The batteries are dead, so Peter does the Operation buzzer himself
15x15|Peter steals the cannon from Joe's Monopoly set
20x20|Preston tours the four railroads in real life
# Swimming pools|gag|No running, no diving, and in Quagmire's case, no pool.
2x18|Joe's becomes part of Peter's new country
4x28|Peter coaxes Stewie into the water
4x30|Stu's troubles all go back to one
15x11|Gronk fills his with soup
17x20|Brian dives into the one Quagmire does not have
22x13|Meg counts it as a shower
23x6|Bonnie throws Joe's phone in
24x7|Lois tries to reach one from Joe's roof
# Kidnappings|gag|It happens so often that Quahog should offer punch cards.
2x2|Peter takes the Pope
4x10|Peter and Carter take Lois back from a party
5x9|Stewie is sure that somebody has taken Rupert
7x8|Stewie and Brian grab Peter and drop him at a camp
7x16|A king has Griffin Peterson taken on his wedding day
9x2|Brian grabs Nancy Pelosi to prove his loyalty
9x8|Stewie holds Brian to protect his kidneys
10x12|Lois takes a sick boy to the doctor against his parents' wishes
10x18|Peter answers an ad that was really a trap
10x20|Meg is taken in Paris
12x3|Quagmire is held by the woman he is dating
12x15|Chris locks Stewie in a backpack
13x1|Stewie locks up the bully who bothers Bart
19x15|Lois takes the witnesses
20x7|Lois's mother is missing the visit because somebody has her
22x7|Lois and Meg are held in a shared office
24x5|Lois, Donna, and Bonnie leave a waitress in Denver
# Cowboys|theme|Every few years, somebody in Quahog buys a hat.
2x3|Twinkie the Kid's family looks back
3x3|Peter becomes a cigarette ad
5x6|Liam Neeson gives it a try
5x15|Peter's new Texas friends turn on him
5x17|Peter sings a cowboy song
8x11|Peter thinks he is tougher than Billy the Kid
17x11|One tries to order at a Starbucks in China
19x7|Wild West rides in and leads the last song
21x12|His outlaw father rides in after him
24x11|Stewie goes to a party as Woody, and the boots make him tall
# The mall|gag|Half the stores are closed, and the Griffins are banned from the other half.
3x16|The family has to buy every present all over again
4x1|A car chase goes straight through one
4x4|A free makeover there turns Meg into somebody new
4x24|Meg says that she has plans there
5x7|Stewie goes to laugh at Olivia and falls in love
5x10|Stewie remembers a Santa who let him down
8x5|One is on its last legs
10x21|Peter watches strangers giggle
12x8|Peter pretends that he might buy something at Tiffany's
12x14|Carter gets hurt there
14x2|Quagmire and Ida spend Father's Day there
14x11|The Griffins find a casting call
14x18|Peter gets left behind
15x9|Peter becomes its Santa
18x9|Meg searches every one she can find for one Santa
24x1|Lois once fell down an escalator, and the place closed before she could sue
# Night at the opera|gag|The Griffins do culture, briefly and usually from the wrong seats.
3x17|Pearl sings Carmen for Brian
5x8|Meg flicks a lamp on and off to Madama Butterfly
8x8|A singer closes the episode with Rossini
12x13|Peter does not trust the cast of one
13x8|Stewie takes Brian to see Carmen
18x20|One is performed in Stewie's bedroom
22x10|Peter needs a repair video and ends up watching a gerbil sing
# See you in court|gag|Somebody is always suing. It is usually about Peter.
2x8|One bad joke at work ends with Peter at a women's retreat
2x19|Luke Perry sues over a story in the school paper
6x4|Peter is tried for the murder of Lois
11x14|Peter loses one, and Lois has to find work
14x9|Peter's lawyer turns the trial against Cleveland Jr.
18x20|Brian sues Stewie over a children's book and loses
19x16|A jury made up entirely of Patrick Swayzes lets Peter walk
20x1|The Griffins build Doug a treehouse to avoid one
20x13|Peter sues his neighbor, who is also his lawyer
20x19|One of Joe's sheep takes the farmer to court
23x3|Peter once fought for his right to hot dog water
24x1|Lois tried to sue a mall
24x12|The guys sue for a share of a valuable toy
# Faking a death|gag|The paperwork is easy. Staying dead is the hard part.
2x6|Peter puts it on a form to get out of a hospital bill
2x14|Lando Griffin dies at Deadman's Curve, and he never existed
4x21|The guys try it to get Quagmire out of a marriage
8x8|Stewie does it to show Brian that he is loved
10x6|Kevin Swanson admits that he did it to leave Iraq
12x18|Peter says that Loretta did it for tax reasons
13x18|A marriage counselor does it for the program
15x7|Peter does it as Huck Finn
17x2|Brian plans to do it to get out of being married
17x8|An heiress does it, and she turns out to be Meg
18x10|Connie does it with a wig
# Pancakes and waffles|gag|Breakfast is served, and so is everything that comes with it.
2x5|Meg waits tables at a pancake house
3x6|A man yells about waffles, and the stock market listens
7x5|New Brian's are better than three restaurants'
17x5|Shaquille O'Neal's are missing the "S"
17x20|Stuck on a cliff, Brian admits that all he wants is pancakes
19x4|Peter watches a hospital drama about them
20x4|Nobody can say whether heaven serves them
21x10|Peter becomes one to get out of the house
24x1|The IHOP waitress is the same girl from the movie theater
# A trip to the zoo|gag|The animals are behind bars, which is safer for them.
1x3|Peter stocks a petting zoo by blowing down some houses
5x8|Officer Peter helps himself to a giraffe
13x5|Peter and Brian go looking for a turkey
14x5|Peter throws tater tots at a panda
18x17|Peter's coma has him eaten at one
21x15|Lois climbs in with the gorillas
# Up in flames|gag|Quahog's fire department is one of its busiest employers.
1x4|The basement bar goes up
3x4|The British pub burns, and Horace gets his bar back
3x16|An ember and a turkey wreck Christmas
4x3|The Clam burns while Peter chats about TV
4x30|Stu loses his apartment
5x7|Stewie burns down the playhouse with Olivia inside
8x7|Peter burns down Jerome's house
10x15|Mort's pharmacy burns, with help
14x9|Peter's peace offering sets Cleveland's house on fire
15x2|Brian and Stewie burn down their own restaurant
15x5|Angry cabbies set Peter's car on fire, and he keeps driving it
15x14|Flaming arrows turn out to be flaming
16x18|A restaurant burns while everybody looks at a phone
17x15|Quagmire reads a map with a magnifying glass
18x3|Stewie burns down the house over a medal
19x7|Peter burns down the library
# Refrigerators|gag|The light comes on, and there is somebody in there.
3x12|Peter finds an old Crunch Berry under it
5x9|Peter is inside, and he says that his name is Zuul
6x7|Meg nearly drowns in one
10x8|Quagmire works hard to keep his this empty
10x9|Stewie has seen what old people keep in theirs
12x21|Two Stewies leave Peter's old love note in there for Lois
17x19|Meg finds fame as "Refrigerator Meg"
22x5|Stewie, Brian, and Danny DeVito all want the same small one
# The View|spoof|The daytime talk show that Stewie fears and Peter once wanted more of.
2x8|A sensitive Peter wants it to run three hours
4x2|Stewie dreams about one of the hosts
4x18|Brian uses it as a punishment
22x8|Some cats fill in for a host
22x10|Its advice ruins the cabin's plumbing
# The Office|spoof|A show about a boring workplace, enjoyed by people avoiding theirs.
4x19|Thomas Edison keeps the lights on for it
7x12|Peter knows one of the actors only by his forehead
9x2|Brian watches it after a rescue
20x16|Lois saves it for her day off
23x6|Jim's faces turn up in a spy story
# He-Man|spoof|By the power of a very old cartoon.
4x7|He stops by one last time
5x6|A figure from it guards Stewie from the Tooth Fairy
7x13|Stewie lifts a barbell and shouts the line
7x15|Two of the villains have joined a gang
8x1|A figure is standing in the toy universe
12x16|Peter hopes that Quagmire's package has some inside
# All in the Family|spoof|A bigot, a chair, and a piano. The Griffins owe this show some rent.
4x14|Peter shows an old clip on his own channel
5x1|The closing credits are done in its style
16x16|Peter becomes an Archie Bunker for the 1970s
# Saved by the Bell|spoof|Peter and Stewie learned everything about high school here.
2x21|Peter freezes time to talk to us
8x10|Peter brings home one of its stars
15x5|Stewie has the caffeine pill breakdown
20x10|Brian puts Slater in the manger
21x1|Hannibal Lecter would like a message from Slater
# An Officer and a Gentleman|spoof|Somebody is getting carried out of this scene.
3x11|Peter cries at the song
5x2|A line from it becomes a radio sound effect
11x13|The ending makes Meg cry
12x16|Joe is carried away in a naval cap
22x6|The love song plays at the end
# It was all a dream|gag|Do not get too upset about anything until somebody wakes up.
2x3|A woman from Dallas dreamed the end of the world
6x5|Lois's revenge was only a simulation that Stewie had built
10x17|Stewie put Brian through a whole adventure to test their friendship
11x17|The dream about the American Dad! family belongs to Hank Hill
16x2|Peter's career as a stuntman happens during a coma
19x4|Peter ate some bad oysters on the beach
19x9|Peter saves Christmas, but only in his sleep
21x11|Peter's romance with Meg Ryan lasts as long as the movie
22x10|Peter dreamed the vacation during a heart attack
# The show runs out of time|gag|Some stories get an ending. Others get cut off.
10x6|There is no time to find out which Kevin is real
13x13|Peter hurries Meg along because the show is ending
16x10|Nobody has an ending, so Billy Joel comes in to sing
18x1|The ship is sinking, and then everybody is simply home
18x15|A cartoon about Cleveland fills the last few minutes
19x1|Chris and Peter walk in as beatniks to finish things off
19x6|Peter's tiny arms will have to wait
23x4|Peter and Lois make up as fast as they can
# Wearing a wire|gag|Nobody in this town should be trusted with a hidden microphone.
7x9|Peter's shorts out in front of O.J. Simpson
11x15|Joe asks Peter to wear one among his new friends
19x5|Peter gives himself away to the Mafia at karaoke
19x14|Chris wears one to a buffet raid
# Broken legs|gag|Quahog must have a wonderful view from the hospital windows.
5x14|A giant robot falls on Peter
11x17|Quagmire steps into Peter's animal trap
12x2|Peter falls down the basement stairs in high heels
12x14|Carter tries to climb an escalator that is going down
13x2|Brian's gives out at the start of a marathon
15x17|Peter breaks one of Lois's sliding into her and the other driving home
16x7|Brian loses a fight with a coworker
16x8|Brian passes the time by watching the neighbors
18x5|A bus hits Brian in the middle of a fight
21x7|Lois backs off a cliff for the perfect photo
24x7|Lois skates off Joe's roof and misses the pool
# Stewie dressed as a girl|gag|He always says that it is for the plan.
5x15|He is Stephanie in Texas, and he wins a pageant
7x14|He is Desiree, Brian's date for the evening
8x13|He is Karina, star of a children's show
13x7|He dresses as a woman to get a seat in a Titanic lifeboat
20x20|He steps in as Juliet on opening night
# Left behind by the family|gag|They count heads about as carefully as they do everything else.
4x13|Meg is still floating in a South American river
5x3|Peter goes to the rink to get Meg and leaves without her
12x17|Peter comes home from the park with somebody else's baby
14x18|Peter is left at the mall, where he takes over the kiddie train
19x17|Meg and Chris are left on their own while everybody else moves out
# The Griffins sell food|gag|The food is often good. The business never is.
5x14|A rare coin pays for a restaurant, and Peter bans guests like Joe
13x3|Lois's bakery needs a loan from Cookie Monster
15x2|Brian and Stewie open an Italian place with Frank Sinatra Jr.
15x16|Peter opens a food truck and eats until he cannot leave it
22x8|Meg's cookies only work when she is crying
23x6|Stewie and Chris make pizza in an Easy-Bake Oven
24x2|Lois and Meg run a secret coffee bar on stolen spice
# Going blind|gag|It never lasts, and nobody learns to be careful.
4x3|Peter eats too many nickels
10x11|Brian dates a woman who cannot see that he is a dog
15x13|Carter needs a guide dog, and Brian enjoys the lifestyle
20x1|Lois's eye surgery goes wrong, and she makes a brand of it
# Drones|gag|Quahog looked safer before things started to fly.
15x6|Peter goes after a bat with an armed one
15x11|A hawk takes Peter's new one to the wrong yard
17x3|Stewie has one pointed at Lois when he makes a friend
21x2|A swarm of delivery drones rescues the family
21x18|A stunt influencer hangs Brian from one over the ocean
# Auctions|gag|Somebody should take away Peter's paddle.
2x1|Peter bids $100 million that he does not have
10x20|Brian poses as a rich buyer to find Meg
15x14|The guys lose a castle to the mayor's group
19x6|Meg wins 30 pounds of wood chips online
21x7|Peter and Lois win a weekend in Vermont
23x14|Lois outbids Bonnie for a romantic trip
23x16|Peter offers himself for sale
24x12|Peter swallows the prize item before anyone can buy it
# Hurricanes|theme|Rhode Island gets more than its share.
3x4|One spares the Clam, and then the bar burns down anyway
4x12|Peter sails straight into one for better fishing
10x2|The family is stuck at home while Brian tries mushrooms
18x19|The Griffins read the Bible in a motel, and Brian is chained up at home
# Floods|gag|Check who touched the plumbing last.
6x7|Meg is sent into the sunken kitchen for a beer
14x14|Peter drinks from a hydrant and soaks the library
17x14|Peter sets off the brewery's fire alarm
20x7|Peter unclogs a toilet with a pitching machine
21x16|A parrot will not flush
22x4|A clogged shower nearly drowns Stewie and Brian
# Balloons and blimps|gag|Anything full of gas suits this show.
1x1|Peter dumps welfare money from one over the Super Bowl
3x20|Stewie and Brian borrow a hot-air balloon and land by the Pope
12x1|Brian and Stewie hunt for treasure from the air
12x2|Peter's little twin floats off under an orange one
17x9|Peter attacks a giant beer mascot at a parade
# Hypnosis|gag|It works, just not the way anybody wanted.
3x2|Stewie tries it on a whole television audience
5x10|Bruce tries it on Peter, who learns that Francis is not his real father
21x4|Peter now responds to the theme from Extra
# Ernie the Giant Chicken|who|Peter's archenemy has a life between fights: a wife, a son, a motorcycle, and a part in Star Wars.
5x18|A trip to the past shows Peter hitting Ernie at a dance
7x9|Ernie joins the mob chasing O.J. Simpson
8x20|Ernie plays Boba Fett
9x13|Ernie hears Chris clucking and calls it fake
9x18|Ernie is Boba Fett again
16x4|His wife, Nicole, finds him with Lois, and the two women fight instead
17x11|Ernie and his son tour a museum during Peter's fight with Trump
18x17|A drag race against Ernie puts Peter in a coma
19x10|Peter is Ernie's nurse at the hospital
19x13|Ernie mistakes the Peter robot for the real one
20x5|Quagmire puts on Peter's briefs and fights Ernie in his place
23x5|He welcomes Meg into his family, and she kills him
`;
