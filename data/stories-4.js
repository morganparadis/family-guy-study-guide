// Every episode's story, beat by beat, in our own words: seasons 19 to 25.
// season|episode|open, A, B, C, or end|what happens
const STORIES_4_RAW = String.raw`
19|1|open|Church goes badly for Stewie. The Wi-Fi is awful, and the priest announces that the chewy cookies are off the menu for Lent, so he screams the worst word he knows in front of everyone.
19|1|A|The whole town shuns Lois for raising a baby who curses. She thinks this is Stewie's first word ever, and she becomes determined to find out who taught it to him.
19|1|A|Television is her first suspect, but Stewie only watches Caillou. Next she waxes the stairs so Peter will tumble and swear, yet he shouts squeaky-clean words because he has been hanging around with Caillou's dad.
19|1|A|Turned away at the grocery store, Lois wipes her tears with an antibacterial wipe. It stings, out comes the very same word, and she realizes that Stewie learned it from her.
19|1|A|She checks in to a retreat to clean up her language. When the word she picks as her calming mantra horrifies the class, she decides she is happy with her mouth as it is and leaves.
19|1|B|Peter is left in charge of Stewie and tries to bond with him. He gets into the vodka Lois keeps in the freezer, then sends rocks flying at the baby with the lawnmower.
19|1|end|Stewie greets Lois with "Mommy," then refuses to say it again for her camera. He tells Brian it was only a trick, and Chris and Peter wander in as beatniks because nobody knows how to finish the episode.
19|2|open|Stewie comes home from daycare glowing over his Busy Bee award. He is in such a good mood that he decides to make a photo collage for his teddy bear, Rupert.
19|2|A|Hunting for old pictures, Stewie finds out that Rupert once belonged to Chris and even had another name, Skippy. He feels so betrayed that he hands the bear back to his brother.
19|2|A|To make Rupert jealous, Stewie brings home a new bear named Anton, and he gives a toy giraffe a chance too. Neither helps, and the camera he hid in Rupert shows the bear doing fine with Chris.
19|2|A|Stewie travels the world to find himself, with stops in Bali, Venice, and an Indian retreat. The wisdom he brings home is that both Chris and Rupert have to die.
19|2|A|He rents a lake house and invites the pair to dinner, but he spills his plan early and knocks Chris out. Soon the brothers are fighting in a rowboat and arguing about whether Hitchcock made The Talented Mr. Ripley.
19|2|A|Stewie knocks Chris out again and dumps him in the lake. Only then does the nanny cam footage show him that Chris had been planning to give Rupert back.
19|2|A|Horrified, Stewie tries to undo his own murder, and it takes him several attempts to haul Chris out of the water alive.
19|2|end|Chris recovers in the hospital, where Dr. Hartman stops by hoping to give his heart to somebody else. The brothers agree never to tell anyone what really happened at the lake.
19|3|open|Peter takes a chainsaw to a tree because he wants to give the Keebler elves a door. He hurts his elbow, and a baby squirrel loses its home.
19|3|A|Chris and Stewie take in the orphan and fuss over it like new parents. They nurse it back to health and even pose with it for a Christmas card portrait.
19|3|B|Peter sees Dr. Hartman about his elbow, and the chiropractic treatment stretches him to a towering height. He enjoys it at first, scaring children at the Quahog fair by posing as Slender Man.
19|3|A|The brothers pick a song and start filming the squirrel's first steps. Before the big moment is over, Brian grabs the little animal and mauls it to death.
19|3|B|Being too big for the fair rides makes Peter miserable. Lois finds that her insults shrink him, but she gets carried away and leaves him only inches tall.
19|3|A|After the funeral, Chris starts packing up the squirrel's things, and Stewie turns on him. Their grief becomes a blame game, so they go to Bruce for couples counseling and patch up most of it.
19|3|end|At Christmas, Stewie brings in the mail and finds one of their own holiday cards, with the squirrel smiling between them. He breaks down in tears.
19|4|open|The Griffins spend a day at the beach, where Peter is crushed to see a sign banning alcohol. He and Lois keep sneaking off to be alone, and the kids keep finding them.
19|4|A|Back home, the family is still in their hair. Peter and Lois snap at the same moment, both set up the same kind of joke, and vanish into the place where the show's cutaway gags live.
19|4|A|They work out the rules: it takes two people to get in, but one person can hop between gags by naming an old one or inventing a new one. Without children around, it is a wonderful vacation.
19|4|B|The kids report their parents missing, but Joe is busy doodling Star Wars ships. Meg throws a party that only Principal Shepherd attends, hurts her back dancing on a table, and is beamed up by aliens.
19|4|A|Lois misses the children and talks Peter into wishing them all together again. The wish backfires, and the rest of the family lands inside the gags with them, stuck and out of ideas.
19|4|A|Peter reaches Joe by phone, and Joe digs up a fan theory about how to escape. They must return to the show's very first cutaway, set in a gym, and get rid of Hitler.
19|4|A|While the others argue over who should do it, Meg simply walks in carrying Hitler's head. The door home is open.
19|4|end|Peter wakes up on the beach, because bad oysters knocked him out and the whole thing was a dream. Lois goes to throw something away, and a swarm of bees gets her.
19|5|open|The Griffins attend Susie Swanson's christening at an Italian restaurant, with a rabbi filling in because no priest was free. Joe asks Peter to be the baby's godfather.
19|5|A|Peter has only heard that word in mob movies, so he starts acting like a crime boss. The restaurant staff are so scared that they give him anything he wants, which convinces him he is good at it.
19|5|A|In a white suit and with a cat on hand, he signs up Joe, Quagmire, and Cleveland and runs rackets all over Quahog. Joe worries, then realizes that this could lead him to the real Mafia.
19|5|B|Peter ships Chris off to Italy because that is what a don does with a son. Chris falls in love and marries, but his bride is killed by a car bomb just as Peter calls to warn him.
19|5|C|Brian keeps annoying different members of the family, and each time he meets a death straight out of a mob movie, only to turn up again.
19|5|A|Joe sends Peter to a meeting of Mafia bosses wearing a wire. When somebody suggests karaoke, Peter blows his own cover, and the police burst in.
19|5|A|One don escapes the raid and takes Peter and Joe hostage. A jar of Prego, the same store-bought sauce that Peter had sneered at, comes to life and shoots him.
19|5|end|Life goes back to normal until Brian admits that he finished Lois's wine. She takes him for a walk in the woods and feeds him to a wood chipper, as in Fargo.
19|6|open|Meg cannot find a date for the school dance, which has a climate change theme. She goes to the bowling alley instead and gets to know Bruce, who hands out the rental shoes.
19|6|A|A snack after his shift turns into an accidental first date, and before long they are a couple. Lois is worried, because everything about Bruce tells her that he likes men.
19|6|B|Peter puts on a vest that a magician forgot at the Clam and goes to a swing concert. Dancers' wallet chains catch it and tear off both of his arms, and Dr. Hartman can only regrow them slowly.
19|6|A|Bruce's parents, Phil and Candy Straight, press him to settle down, so he proposes, and Meg says yes. Lois tries to stop it, but dinner with the Straights wins her over.
19|6|A|At the altar, Meg halts her own wedding. She has known all along that Bruce is gay, she can see he is unhappy, and she urges him to tell his parents the truth.
19|6|A|Bruce comes out and proposes to his boyfriend, Jeffrey, on the spot. The priest refuses to marry two men, so the party moves to a Walgreens parking lot and Peter performs the ceremony.
19|6|end|Peter still has a tiny pair of arms, but the episode announces that it has run too long to wrap that up. It rattles off a bunch of little-arm jokes instead.
19|7|open|Quahog has been falling apart since Mayor Adam West died. Lois decides that the town needs a new leader and backs its librarian, a woman with the unfortunate name of Elle Hitler.
19|7|A|Peter cannot believe that Lois wants such a minor character, so he looks up Adam West's cousin, a cowboy from a cigar ad named Wild West. The cowboy says no, then rides into town on nomination day.
19|7|A|Lois points out that Peter only wants West because he is a man. To make up, Peter takes her to stay at West's mustache farm, and it works far too well: she says the cowboy's name in bed.
19|7|A|Now jealous, Peter switches sides and tries to ruin West's campaign. Cutting off the famous mustache fails, so he plans to vandalize the library and pin it on the cowboy.
19|7|A|Peter burns the library down by accident with Elle still inside. West had claimed he could levitate and nobody believed him, but he floats in and carries his rival out.
19|7|A|West wins the election 43 to 19, a turnout so small that Tom Tucker says nobody really cared. He makes peace with Peter by giving him a basket of baby mustaches.
19|7|end|The new mayor leads a campfire song with the Griffins, Peter's friends, and a crowd of the show's animals, including a few that were supposed to be dead.
19|8|A|Brian lands a job writing for a news site called the Hog. Stewie keeps poking holes in his articles, so he goes looking for a real scoop about Quahog's hero, the brewery founder Pawtucket Pat.
19|8|A|Deep in the historical society's papers, Brian finds Pat's diary. The founder stole his famous beer recipe from the Narragansett people, then killed them to keep it quiet.
19|8|A|Brian's story splits the town and the Griffin house. He wants Pat's statue torn down, while Peter and plenty of beer lovers insist that it stay right where it is.
19|8|A|When nobody will help him, Brian drags Stewie along to tow the statue away. His car rips in half, but the statue topples into the river anyway.
19|8|A|Stewie is thrilled until he hears that they could go to jail, and keeping the secret nearly breaks him. Meanwhile, both sides gather where the statue stood, ready to brawl.
19|8|A|The Narragansett step in before a punch is thrown. Their leader points out that nobody ever asked them, and that there are bigger problems to fix than a statue.
19|8|end|The statue is fished out and put in the local museum, where nobody will ever look at it. The Griffins cannot find their way home, because Lois always used it as a landmark.
19|9|open|Lois is tired of doing Christmas alone, so she hands the shopping to the rest of the family. Peter never filled the gas tank, and they get no farther than a strip mall and buy nothing.
19|9|A|Peter dashes out to fix everything, falls asleep in the car, and only dreams that he got a tree and saved the holiday. Lois storms out, saying that she will spend Christmas in Cabo.
19|9|A|She really checks in to a motel nearby and spies on them, sure that they will fall apart without her. At first they do, and it turns out that Christmas is much harder than it looked.
19|9|A|In a rage, Peter covers the roof in lights and it actually looks great. The family finds its holiday spirit, which is the last thing Lois wanted to see.
19|9|A|Jealous, Lois creeps in on Christmas Eve like the Grinch and takes the tree and the presents. Stewie even turns up dressed as Cindy Lou Who.
19|9|A|She returns the next day in a sombrero, pretending to be fresh from Mexico. Instead of complaints, she gets a loving note and a lumpy bowl that the family made for her in pottery class.
19|9|end|Her heart grows three sizes, which is a medical emergency, and she ends up in the hospital. She never confesses, and an innocent neighbor takes the blame for the theft.
19|10|open|A flu outbreak flattens the whole Griffin family except for Peter. The hospital is overwhelmed, so he signs up as a volunteer nurse in spite of his fear of blood and needles.
19|10|A|One of his patients is his oldest enemy, Ernie the Giant Chicken, who refused the bird flu vaccine and is dying. His wife, Nicole, has also left him for a bigger rooster.
19|10|A|Peter wants nothing to do with him until Dr. Hartman shames him into it. The two old foes start talking and learn that each once hoped to serve the other for Thanksgiving dinner.
19|10|B|A DNA test tells Brian that he is one percent cat, and he takes it very seriously. To prove it to Quagmire, he tries to land on his feet after a fall and is badly hurt.
19|10|A|Ernie's heart stops. Peter realizes that life without a nemesis would be dull and that he does not want all the blame for their wreckage, so he pounds on the chicken until he comes back.
19|10|B|Stewie writes Brian a DNA report of his own. It is mostly a list of flaws, but it finishes by calling him a great guy, which is what Brian needed to hear.
19|10|end|Peter looks outside at night and spots Ernie lurking in the dark. He turns off the light and goes to bed happy, because his enemy is back.
19|11|A|Brian starts dating Holly, who works at a shoe store, and then learns that she has a young son, Kyle. The boy is cold to him until Brian chases off some bullies and helps him build a pinewood derby car.
19|11|B|Joe inherits a classic sports car from his uncle on the condition that nobody ever drives it. He obeys so strictly that the guys only get a pretend ride in the garage.
19|11|A|Brian suggests a family outing, and Holly answers that she wants to see other people. The breakup means that he loses Kyle too, right before the big race.
19|11|B|Peter distracts Joe with a phony survey while Cleveland finds the key, and the guys take the car out. Peter answers his cell phone at the wheel and crashes it.
19|11|A|Brian admits that he tried so hard because he failed his own son, Dylan. Stewie pushes him to go to the derby, but he gets there late, and Kyle has already finished next to last.
19|11|B|Peter's repairs only make the car worse, so he finally confesses. Joe is relieved to be free of all that upkeep, and the guys work the pedals so he can drive what is left of it.
19|11|A|Holly is touched that Brian showed up and lets him stay friends with Kyle. When she asks about his Saturday night, it is because she needs a sitter while she goes on a date.
19|11|end|The guys wrap things up in German for no reason, and Meg says good night for Disney. It turns out that a room of men in their underwear has been watching the show.
19|12|open|At a baseball game, a fan pays Peter $300 for a ball he brought from home, thinking it is a home run ball. Peter and Chris smell a business opportunity.
19|12|A|They buy a pile of secondhand sports junk, invent a story for each piece, and clean up at a memorabilia show. Chris decides that sports are too small and starts faking other treasures.
19|12|B|A museum ticket taker guesses that Stewie is three years old, and he is so insulted that he gets plastic surgery. The first operation works, but he cannot stop and loses control of his face.
19|12|A|Quagmire buys a pilot's cap that he believes was worn by his hero, Sully Sullenberger. It is part of a Halloween costume, and Peter does not have the heart to tell him.
19|12|C|Meg is stuck in an ankle monitor that keeps her close to her family, for reasons nobody explains. In the end, she cuts off her own foot and goes into hiding.
19|12|A|Quagmire wants the cap signed at an airport event, so Peter and Chris stand there waiting for disaster. Sully signs it without a word, and later tells Peter that he knew and wanted to give a fellow pilot some confidence.
19|12|end|Dr. Hartman does a surprisingly good job of fixing Stewie's face, and Stewie ruins it again. Peter and Chris never pay for a single one of their scams.
19|13|open|Lois makes Stewie eat his broccoli, so he designs a killer robot that looks like Peter to get revenge. He scraps the idea because the technology does not exist yet.
19|13|A|A naked robot Peter arrives from the future anyway. It gets clothes from the real Peter through the Clam's restroom window, takes Cleveland's gun, and shoots Ernie the Giant Chicken for his motorcycle.
19|13|A|Stewie is stunned that the machine is hunting him and not Lois. A robot Lois arrives to protect him, but it is Brian who makes the Peter robot back down, simply by stepping in front of it.
19|13|A|The two travel to 2060 to find out who reprogrammed it and walk into a war between robots of everybody they know. The culprit is an older Brian, whose friendship with Stewie ended over a nasty Instagram comment.
19|13|B|While the world falls apart, the real Peter spends his day trying to reach a high tree branch. He finally gets up there, meets a female version of himself, and falls in love.
19|13|A|Back home, Stewie and Brian swear that they will never have that fight, and then they start bickering. One rude comment later, robot versions of half of Quahog are chasing them.
19|13|end|The only thing that can switch off the attack is proof that the friendship will last. Stewie and Brian kiss, and the robots stop.
19|14|open|Peter and the guys sing the Muppet Show theme on the way to New Orleans, where Mort marries a woman named Rachel. He got a bargain on the place because a bar mitzvah was canceled.
19|14|A|The wedding makes Stewie want to try married life, so he sends away for a bride from Ukraine named Zlata. He gets a job at a car rental counter and loves the dull daily routine.
19|14|B|Peter and Chris discover the hotel's free breakfast buffet and are hooked for life. Back in Quahog, they sneak into one hotel after another, once posing as brothers from Sweden.
19|14|A|Romance does not interest Stewie, but it does interest his wife, who takes up with Brian. Stewie smashes Brian's car with a bat and cries, and then the three settle the terms over dinner.
19|14|B|The police lean on Chris to wear a wire during the biggest buffet raid yet, at a luxury hotel. Peter gets away, and Chris is the one who goes to prison.
19|14|A|Zlata leaves in spite of the arrangement. Stewie thinks that he can finally quit the rental counter, and then he learns that he has been promoted to assistant manager.
19|14|end|Peter kills some guards and steals their uniforms so that he can visit Chris behind bars. Father and son get to have breakfast together after all.
19|15|open|Lois's morning is one gross family chore after another. Her one calm stop is House of Brews, a coffee shop with a wall honoring the customer of the week.
19|15|A|Sure that she deserves the honor, Lois learns every barista's name and pours on the charm. She is passed over twice, and she does not take it well.
19|15|A|Chris jokes that saving an employee's life might do the trick. Lois hides peanuts in the car of a barista who is allergic so she can rush in as the hero, but the woman reacts while driving and crashes.
19|15|A|The barista's mother mentions that the parking lot has cameras. Lois hurries back, finds that a worker has seen what she did, and ties him up in the shed.
19|15|A|She promises to feed his cat, which is how she runs into his two suspicious roommates and has to kidnap them too. She even cooks for one man's grandmother, insisting all the while that she is a good person.
19|15|A|Joe and the police work out the whole story. Lois calmly does her housework as the news covers the rescue of her hostages and officers come to the door.
19|15|end|After six months in prison, she tries a new coffee shop in the next town that has its own customer of the week board. She leaves a big tip, nobody notices, and her smile starts to slip.
19|16|open|Peter refuses to get a haircut because his barber has died. His hair grows so long that it can grab things, and a rat, a bat, a cat, and a hot dog all come tumbling out of it.
19|16|A|Lois asks Brian to talk sense into him, and he finds Peter making moonshine. Brian drinks too much of it, the police chase them, and he wakes up in an animal shelter.
19|16|A|The shelter scans a microchip that Brian never knew he had. It belongs to the Hendersons, a rich and educated couple who owned him before the Griffins did.
19|16|A|Fed up with stupid antics, Brian moves in with them and expects clever conversation. They look down on him, preach at him, serve him dog food, and treat him like an ordinary pet.
19|16|B|The Griffins fall apart without their dog. Peter decides to get him back the only way he knows, smashing through the Hendersons' window and kicking them both in the head, Road House style.
19|16|A|Brian is moved that somebody would go to so much trouble for him. He decides that he would rather be the smart one in a dumb family than the dumb one in a smart family.
19|16|A|Joe has to arrest Peter for the break-in, and the case goes to trial. Every member of the jury is Patrick Swayze, so Peter walks free.
19|16|end|Earlier, Lois let slip that she and Peter took Chris from a Dutch family. The last scene visits those poor parents, who still wonder what became of their boy.
19|17|open|At an open house for Stewie's daycare, some hip young couples take Peter and Lois for first-time parents their own age. The Griffins are too flattered to correct them.
19|17|A|After admiring their new friends' place, they notice an empty apartment in the same trendy complex. They move in with Stewie to feel young again and leave Meg and Chris alone on Spooner Street.
19|17|B|The older kids barely manage by themselves. Chris runs side businesses selling pool chlorine and catamarans, and a complaint about meat floating in a swimming pool leads him straight to his parents.
19|17|A|Meg and Chris dress up as a hip young couple and join the group of friends. They want to expose the lie, and Peter and Lois are not giving in easily.
19|17|A|Everyone heads to Quachella, the local music festival. The walk from the parking lot is so exhausting that Peter and Lois finally crack, confess their age, and blow Meg and Chris's cover too.
19|17|B|Neil Goldman squeezes Chris out of the catamaran business by selling one to Cleveland. Chris bounces back by giving a motivational speech to a nurses' convention that never invited him.
19|17|end|Peter and Lois are relieved to be middle-aged again. Nobody was watching the little ones in the apartment pool, however, and Stewie is the only child to make it out.
19|18|open|Peter and Lois want a comfortable old age, and they decide that a rich daughter would pay for it. They stuff Meg's application to Brown University with lies, and she gets in.
19|18|A|While helping Meg move in, Peter notices that one of the beds is empty and simply stays. He works through every kind of college student there is, embarrassing her all over campus.
19|18|A|Meg calls him a fraud, and he shouts back that she is one too, because her application was fake. Now the whole campus knows, and the dean suspends her.
19|18|B|Brian is too slow to catch squirrels anymore, so Stewie promises him a trainer and a nutritionist and plays both parts himself. His coaching gets Brian nowhere.
19|18|A|Brian comes up with a way out for Meg: if she can truly do everything on the application, it is no longer a lie. She knocks off one wild claim after another.
19|18|B|Stewie's rival, Doug, takes over and turns out to be a better trainer. Brian sees how much that hurts Stewie, fires Doug, and gives up on fitness for good.
19|18|A|The final test is windsurfing over Providence Falls. It is the one thing that Meg cannot do, and her time at Brown is finished.
19|19|open|Peter learns that all of his friends love home makeover shows, so the four of them start their own. Nobody will hire them, and they practice on the Griffin house until there is a huge hole in the wall.
19|19|A|A stray cat named Pouncy strolls in through the hole and goes straight to Meg. The family is happy to keep her, and only Brian thinks that something is off.
19|19|A|Alone with Brian, Pouncy reveals that all cats can talk but would rather not. Her plan is to cut Meg off from everybody and turn her into a lonely cat lady.
19|19|A|Nobody believes Brian, least of all Meg, who says the cat is the one bright spot in her miserable life. Only Quagmire takes it seriously, since cats took over his own life long ago.
19|19|A|Brian makes a scene and means to apologize, but by morning Pouncy has led Meg away to a run-down house full of strays. He suits up for a rescue and is captured.
19|19|A|All Meg has to do is put on a hand-knit sweater, and the change will be complete. Quagmire bursts in and puts it on himself, figuring that he is too far gone to save anyway.
19|19|end|Quagmire accepts his fate with a big number in the style of Cats. Safe at home, Brian promises Meg that he will be a better dog to her.
19|20|open|The cable is out at the Clam, and the bar's television only gets local channels. With no game to watch, the guys pass the time by inventing sports careers for themselves.
19|20|A|Cleveland goes first, as a Havana taxi driver who dreams of playing baseball in America. He slips away from a game in Barbados, builds a raft, and drifts at sea for a week before landing in Miami.
19|20|A|He makes the big leagues with the Toronto Blue Jays. Unfortunately, nobody warned him about Canadian weather, and his body reacts to it violently.
19|20|B|Quagmire says that he was a tennis prodigy from New York who became a star in the 1970s. His career slides after that and comes to a sudden stop at the 2001 US Open.
19|20|B|Jerome starts to explain why he owns only half of an Olympic bronze medal. Peter cannot wait for his own turn and cuts him off, so we never find out.
19|20|C|Peter's story is Rocky with more food. He is a hopeful Italian boxer from Philadelphia who fights his way to the title, then drowns in a vat of cream cheese.
19|20|end|Joe does not believe a word of any of it. He then casually mentions that he once competed in a national aerobics championship.
20|1|open|Taking Stewie to daycare, Lois runs into his rival, Doug, with her car. To avoid a lawsuit, she agrees to have her eyes checked and to have a treehouse built for the boy.
20|1|A|Dr. Hartman talks her into LASIK, and thanks to his cat, the surgery leaves her blind. She feels invisible, so Meg, an expert on that subject, suggests that she talk about it online.
20|1|A|The video is a hit, and Lois turns her blindness into a brand called ICU. Then she wakes up one morning able to see perfectly and decides not to mention it to anyone.
20|1|B|Peter and the boys finish the treehouse, but messages from Doug's father keep demanding more time with his son. They are stuck playing with Stewie's worst enemy or facing court.
20|1|A|Meg notices her mother using the stairs without help and picking shirts by color. Lois keeps up the act for the money, right up to an appearance on a big talk show.
20|1|A|Reese Witherspoon walks out with a giant check, and Lois reacts to seeing her on live television. The game is over, and she has to own up to all of it.
20|1|B|Fed up, Stewie calls Doug's father and learns that Doug had the phone all along and sent the messages himself. He was lonely, and his father only stops by to grab the phone and go see his mistress.
20|1|end|Stewie and Doug agree to be friends in private and enemies at school. Lois's punishment is a daytime court show with Cleveland as its host.
20|2|open|At a record store, the guys complain that movies never get rock stars right. They decide to tell the stories themselves.
20|2|A|Peter plays Jim Morrison and forms The Doors with Ray Manzarek. He loves strawberry milk but cannot digest it, which wrecks a big show at the Whisky a Go Go, and a drug overdose finishes him off.
20|2|B|Peter credits white musicians with inventing rock, so Jerome corrects him with the tale of Muddy Drawers, a bluesman so poor that his only guitar string holds up his pants. Muddy sells his soul to the Devil for success.
20|2|B|Muddy tours with a rude driver who slowly becomes a friend, as in Green Book. The driver turns out to be Elvis Presley, who takes the songs, becomes a star, and leaves Muddy forgotten.
20|2|C|Stewie picks up an album and imagines himself as Elton John, whose dream is to do people's taxes. His parents push him into music, and Brian joins him as his songwriting partner, Bernie Taupin.
20|2|C|Fame, drugs, and a pushy manager take their toll, and the partners split up on the way to a party in the Hollywood Hills. They make up only after Elton lands in the hospital.
20|2|end|Peter salutes the four-man group from the 1960s that changed music forever. He does not mean the Beatles; he means the Trashmen, and the guys launch into "Surfin' Bird."
20|3|open|It is Halloween, and Quagmire hits it off with Carrie, who is out trick-or-treating with her niece. On their next date, he finds out that she adores dogs, which he cannot stand.
20|3|A|To keep her, Quagmire says that he is a dog person and hires Brian to play his pet for six tennis balls. Brian takes the job because he wants a front-row seat when it all goes wrong.
20|3|B|Half of Stewie's Halloween candy disappears. Chris says that Peter used to rob him too and helpfully shows Stewie a hiding place in the backyard.
20|3|A|When Quagmire says that Carrie may be the one, Brian hands her an engagement ring on his behalf. She says yes and moves in with a whole pack of rescue dogs that take over the house.
20|3|A|At the engagement party, Quagmire says the word "walk" in his speech and is trampled. He finally admits that he hates dogs and that Brian was in on the act.
20|3|A|Carrie could have lived with the truth about the dogs, but not with the lie, and she leaves. Quagmire concedes that Brian had a point and still promises to get even with him.
20|3|B|Stewie's buried candy vanishes as well, and he is heartbroken. He never learns that Chris was Peter's partner the whole time and that the two are sharing the loot.
20|3|end|Mayor Wild West closes the evening with a public service message, urging the men at home to get a colonoscopy.
20|4|open|Chris wants advice about a girl, so Peter hands him a stack of 1980s movies on tape. Chris copies what he sees, and Joe brings him home in trouble.
20|4|A|Lois tells Peter that those old movies taught terrible lessons. He sets out to prove that the decade still holds up by acting out scene after scene, until she throws him out of the house.
20|4|A|His tribute to Caddyshack goes too far when he takes a bazooka to the lawn and kills the gopher. Looking at what he has done, he has to admit that the 1980s have not aged well.
20|4|B|Doug outshines Stewie in tumbling class and at show and tell. When a frisbee gets stuck on top of an old jungle gym that everyone calls a death trap, Stewie volunteers to go get it.
20|4|A|Peter tries living in other decades, but none of them feels like home. He is ready to end it all when the ghost of John Hughes appears and helps him let the past go.
20|4|B|Doug joins the climb, and it becomes a race that Stewie wins, only to get his foot stuck. Trapped together as a storm rolls in, the boys talk, and Doug confesses that Stewie's brains scare him.
20|4|B|Doug's kindness is a trick to grab the frisbee and the glory. Stewie catches up, and both fall a whole two feet to the ground, where a new bunch of kids could not care less.
20|4|end|The boys agree to be friends, and their climb becomes a movie. Stewie hates that Chris Pine plays Doug and Paul Giamatti plays him, but he is sold once Chris Hemsworth shows up.
20|5|A|The guys discover Duds & Suds, a laundromat that serves beer, and make a night of washing their clothes. Peter and Quagmire go home in each other's briefs without noticing.
20|5|A|The underwear changes them. Quagmire giggles, plays "Surfin' Bird" for his airline passengers, and gets into a fight with the giant chicken, while Peter turns into a tireless flirt who cannot stand Brian.
20|5|B|Lois gives Stewie a stuffed monkey named Chi Chi, and it causes trouble at home with Rupert. Doug has a similar problem with someone called Miss Tiggywinkles, so the boys agree to bump off each other's target.
20|5|B|Doug does his part by shoving the monkey off a shelf. Stewie goes to do his and finds out that Miss Tiggywinkles is a living cat, so he pays Brian to handle it, and the cat rips Brian to shreds.
20|5|A|Joe solves the mystery of the switched briefs, and everybody else thinks it is hilarious. Peter and Quagmire trade back but are so embarrassed that Quagmire thinks about moving away.
20|5|A|Lois, who rather enjoyed the new Peter, tells them that a silly mix-up is no reason to end a friendship. The two agree and make peace.
20|5|B|Miss Tiggywinkles turns up dead, and nobody ever learns how. Doug snaps a photo of Stewie holding her so that he can blame him, and Stewie chases him down the street.
20|5|end|The chase stops when an older bully named Tyler drives up and insults Doug. Stewie learns that even his rival has a rival, and that Tyler's own tormentor is a drunken stepfather.
20|6|open|The Griffins throw Brian a tenth birthday party. Peter forgot his name at the party store, so the banner is blank, and Joe leaves for a long stakeout right after giving him a stick.
20|6|B|Stewie shares some Play-Doh with a girl in his class and then hears that she has cooties. Doug, who is playing doctor, examines him and announces that the case is fatal.
20|6|A|Peter goes next door to look for Joe, and Bonnie invites him to stay for dinner. Her cooking is so good that he can no longer enjoy anything Lois makes.
20|6|B|Stewie sets out to make peace with death. He records a farewell video, takes handfuls of vitamins, and plans a protest with other sufferers, while Brian refuses to take any of it seriously.
20|6|A|Peter keeps slipping over to Bonnie's table and covering his tracks as though he were having an affair. The guilt starts to eat at him faster than he can eat her dinners.
20|6|B|Stewie travels to a clinic in Burlington, Vermont, to end it all. Brian catches up with him, swallows some of the tainted Play-Doh himself, and tells him to enjoy whatever time he has.
20|6|A|Peter finally confesses everything to Lois. She is a little hurt, but mostly she likes the idea of having fewer meals to cook.
20|6|end|Peter holds a press conference about the episode, as if he had just played a ball game. A question about the show's later time slot makes him storm off.
20|7|open|Peter goes out for exercise gear and comes home with a pitching machine that he uses for everything. He tries to unclog a toilet with it and floods the whole house.
20|7|A|The Griffins turn up at Carter's mansion just as he is leaving for a funeral. It is for Meredith, the nanny Lois adored and who quit without a goodbye, so Lois insists on going along.
20|7|B|With the owner gone, Peter opens the mansion as a hotel and puts the kids to work. Guests pour in, including Tom Tucker, who is celebrating the anniversary of his divorce.
20|7|C|Stewie and Brian play matchmaker for the town librarian and steer her toward Dr. Hartman. Principal Shepherd falls for her too, and she picks the doctor because he has more money.
20|7|A|At the funeral home, Meredith's sister tells Lois the truth. Carter had an affair with the nanny, and he fired her once Babs found out.
20|7|A|Lois is furious, because Meredith was the only adult who paid attention to her as a child. She gives the eulogy and then refuses to say a word to her father on the long drive home.
20|7|C|Stewie takes care of the loose end by tripping Dr. Hartman's mother into Principal Shepherd's arms, while Peter closes out his hotel with karaoke.
20|7|end|While Lois sleeps in the car, Carter has her childhood pond rebuilt on his land, and she forgives him. Then he hears that the old groundskeeper has died and realizes that he has another confession to make.
20|8|open|Peter runs the birthday parties at the brewery, and they have grown into full stage productions. A stern new boss, Preston Lloyd, takes over and bans them, because only productivity matters to him.
20|8|A|Peter goes underground. He finds a forgotten conference room and hosts secret birthday bashes there, with everything set up to vanish if the boss comes by.
20|8|B|Stewie plays a prank on Doug that gives him a bloody nose. It is his third strike, so his teacher walks him across the street for one day of detention at the elementary school.
20|8|A|Peter plugs in the giant guitar amp from Back to the Future, right next to Preston's office. The blast knocks everything off the boss's wall, and Peter is fired.
20|8|B|Stewie comes home acting like a hardened ex-convict, with a tattoo on his back. He torments Chris with a kiddie cartoon and threatens Rupert for never visiting him.
20|8|A|When Peter packs up his desk, Opie, Stella, and the others stand by him. Preston takes him back, reasoning that a worker this bad makes everybody else feel better about themselves.
20|8|B|Lois runs Stewie a bubble bath, and the tough guy melts away in seconds. Brian is still surprised to see the ink on his back.
20|8|end|Chris points out that nobody needs a birthday to put on a show. Peter and the family close with a rousing number about June.
20|9|open|In a black-and-white 1940s Quahog, Peter is private eye Mac Bookpro. He has just finished a case about Seamus's cheating wife when a glamorous stranger, played by Lois, walks in.
20|9|A|Her name is Heddy, and she wants him to find her missing daughter, a nun called Sister Megan. The trail leads to a shady cardinal, played by Carter, and a pair of thugs who nearly beat him up.
20|9|A|Sister Megan turns up shot dead, and a roll of film is found with her. The pictures show both Heddy and the cardinal keeping company with gangsters.
20|9|A|A small-time crook, played by Chris, spills the rest: the cardinal is part of a scheme to corner the illegal liquor trade. Mac goes to the church and finds the man stabbed.
20|9|A|Joe's policeman arrives and points out that the bullet that killed Megan matches Mac's gun. The detective has been framed, and a newspaperman, played by Brian, has to bail him out.
20|9|A|Mac chases Heddy to the docks, but she is only running because she fears for her life. The real mastermind is his own secretary, played by Stewie, who grew up in the orphanage where Megan was cruel to him.
20|9|A|The secretary has been getting even with everyone who ever wronged him and saves Mac for last. Before he can fire, Seamus knocks him out, and the police haul him away.
20|9|end|The killer is sent to an asylum for some very harsh treatment. Mac and Heddy plan a wedding in Hawaii on December 7, 1941, with no idea how badly they have picked the date.
20|10|open|A commercial introduces the Happy Asking Panda, the season's hottest toy, whose eyes flash whenever it collects a password or a bank number. Stewie wants one badly.
20|10|A|Mayor Wild West unveils a nativity scene that he carved by hand. Brian is sick of how commercial Christmas has become, and he rants about it at the Clam while drinking far too much.
20|10|A|On the drive home, he plows into the nativity scene. He hides the wrecked car in a Spirit Airlines parking lot, where it blends in with all the other clunkers.
20|10|A|The mayor questions the entire town and even borrows Brian's nose to sniff out clues. With no culprit found, he cancels Christmas, and Brian has to watch his family's hearts break.
20|10|A|Stewie knew the secret, but he wants his panda, so he sends an unsigned tip. The mayor finds the shape of baby Jesus's head pressed into the hood of the car and arrests Brian.
20|10|A|From his cell window, Brian sees the town enjoying Christmas and understands that it is about family. The mayor lets him out and says that teaching him this was the plan all along.
20|10|end|In China, the factory behind the panda finally gets into the Griffins' bank account and finds only $17. The toy costs $23 to make, and the whole spy operation collapses.
20|11|open|Peter gives Lois a fancy exercise bike for Valentine's Day because he heard about it on a morning show. She is hooked at once and builds an incredible set of muscles.
20|11|B|Stewie is thrown by his mother's new body. He starts to read every kind word, and especially their Mommy and Me class, as romance.
20|11|A|Peter tries the bike and injures himself in a very bad place, and his voice shoots up several notes. The pastor hears it and makes him the star of the church choir.
20|11|A|The choir boys are furious at being upstaged, and they make trouble for Peter. He prays for help, and Jesus agrees to train him in the style of The Karate Kid.
20|11|B|Lois lets Stewie sleep in her bed one night, and he plans a second evening to match it. Then he sees that her muscles are gone, because she quit after three days, and his crush goes with them.
20|11|A|Peter and the choir boys brawl in the church, and he wins with a crane kick. It shakes the crucifix off the wall and onto his old injury, which brings his normal voice back.
20|11|end|Everyone promises never to speak of the fight again. Lois ends with a message about all of the exercise gear that nobody uses, and she trips over a weight on her way out.
20|12|open|Lois is invited to a reunion at her snobby girls' school and is terrified that Peter will embarrass her. She bumps into Quagmire looking sharp in his pilot's uniform and gets an idea.
20|12|A|Quagmire agrees to pose as her husband, and he is a sensation. Her classmates adore him, and Lois ends up standing around while he gets all of the attention.
20|12|B|At home, nobody wants the healthy dinner that Lois left, so they order a pizza. The delivery man, Georgie, asks to use the bathroom and dies in there of a heart attack.
20|12|B|To keep suspicion off themselves, the Griffins decide to finish his route. Meg wears his clothes, body and all, and she and Peter deliver pizzas around town, including one to the police station.
20|12|A|The hotel puts the fake couple in the honeymoon suite. Lois is all set to turn down Quagmire's advances, but he never makes any, because he has a date with a waitress and would not do that to Peter.
20|12|A|Lois admits that she wanted him to try so that she could feel wanted. Quagmire says that Peter is the man for that job, then makes a filthy remark on purpose so she can slap him.
20|12|end|The family is trying to stuff Georgie into a sewer opening that is too small when Lois walks up. She is too glad to see Peter to care, and he is delighted that he got to skip the reunion.
20|13|open|Peter buys a hammock straight out of a beer commercial and settles in for perfect peace. His new backyard neighbor's sprinkler soaks him every time.
20|13|A|He hires a smooth local lawyer named Brick Baker to sue the man. In court, he learns that Brick is also the neighbor, so he is up against his own attorney.
20|13|B|Brian craves a lobster roll, but the line at the truck is endless. Stewie trades some opioids for a boat, and the two set out to catch lobsters by themselves.
20|13|A|Peter's friends give shaky testimony that is just good enough for a cartoon courtroom, and he wins. Brick takes his revenge by charming the guys and treating them to a "Surfin' Bird" musical.
20|13|B|A storm batters the boat, and Rupert goes overboard. The first rescue attempt fails, so Stewie dives alone, passes out on the ocean floor, and has to be saved by Brian.
20|13|A|Peter tries to have his bar chat with the family instead, and it is hopeless. He goes to Brick and demands his friends back.
20|13|A|Brick is happy to hand them over, because all they did was talk about Peter. The guys decide that beer is the only thing they have in common, and that it is enough.
20|13|end|Brian spent the whole trip insisting that a movie starred somebody called Bachmann Todd. An announcer credits that made-up name at the very end, and Brian yells that he was right.
20|14|open|One of Peter's uncles dies, and the Griffins discover that his HBO Max account still works. They plan to enjoy it until his credit card runs out, starting with three shows that look very familiar.
20|14|A|In the Game of Thrones spoof, a line of unlucky brothers dies one after another, and Stewie's nasty little prince becomes the heir. Then Peter's character shows up to claim the crown.
20|14|A|The new king spends his power on petty laws about bragging and wedding pictures. An army of the dead invades, and hardly anybody lives to sit on the throne.
20|14|B|In the Succession spoof, Peter is a tycoon who must choose which child gets his company, although he swears that he has decades left. None of them impresses him.
20|14|B|At the last second, he hands the whole business to Gwendoline Christie. She was only passing through on her way to the first sketch, for which she was late.
20|14|C|The guys play the gossiping parents in Big Little Lies, with Chris as the new father in town. His son is accused of hurting a classmate, and somebody has left a mess at the foot of the school stairs.
20|14|end|Peter is the only one who enjoyed any of it. Chris adds up the Emmys won by the three real shows and gets 114, against none for theirs, which wipes the smile off Peter's face.
20|15|open|Meg meets a charming stranger named Seymour at the bowling alley and offers him a ride home. He makes a stop on the way, and she finds herself driving a getaway car.
20|15|A|Instead of running, Meg finds that she loves it. She calls herself Thrash, helps Seymour with one robbery after another, and snacks on mustard packets the whole time.
20|15|B|Peter gives bad directions, but the guys finally reach a virtual reality center, where he gets to be the Hulk. Quagmire leaves with a case of hiccups that will not quit.
20|15|B|Neither his friends, nor Dr. Hartman, nor a preacher can cure him. After days without sleep, Quagmire begs Peter to finish him off, and Peter is a little too willing.
20|15|A|Chris overhears Meg and Seymour planning to rob a discount clothing store, and he worries about her. The job goes badly, and the police shoot Seymour just as he says that he loves her.
20|15|B|A scratch from his cat finally cures Quagmire, but Peter already has him locked in the trunk. The car he is driving and the one Meg is driving smash into each other, and Quagmire gets away.
20|15|A|Meg looks for Seymour in the wreck and finds nobody. Chris tells her that he never existed, and that bad mustard made her see things, and then he takes the blame for her crimes.
20|15|end|One more twist: Seymour is real after all, and Meg's story was a Family Guy game he was playing at the virtual reality center. He liked it, and he picks Bob's Burgers next.
20|16|open|Brian hears somebody at the door, races to bark at what he takes for a delivery, falls down the stairs, and breaks his arm. He is sent home with a bottle of strong painkillers.
20|16|A|Lois has a day to herself while Stewie is at preschool, and out of boredom she takes half of one pill. Before long she is hooked, and Brian's bottle is empty.
20|16|B|Cleaning out the garage, Peter is about to throw away an old ping-pong table when Cleveland asks for it. Cleveland fixes it up, and his house becomes the neighborhood's favorite place to be.
20|16|A|Lois hunts for more pills at the vet's office and even the high school, with no luck. When she drops the last one in the toilet and tries to send Stewie in after it, Brian steps in.
20|16|A|Brian tricks her by saying that a pill is hidden in his dog crate, then locks the door behind her. She sweats it out in there, pestering Stewie and dreaming about expired coupons.
20|16|B|Jealous, Peter asks Brick Baker for help and learns that the table legally belongs to Cleveland. He sneaks over at midnight to burn it, finds Cleveland waiting, and agrees to play him for it.
20|16|B|On the last point, Cleveland takes pity on his wheezing friend and serves softly. Peter swings so hard that he smashes the table, and Cleveland admits that he was sick of the company anyway.
20|16|end|Lois has one more wild vision and decides that she is through with drugs. She puts on some trippy music instead to bring back a little of the calm.
20|17|open|Lois's best piano student, Alana, cannot afford Juilliard. Lois feels sorry for her and talks Peter into letting her live with them and earn the money as their housekeeper.
20|17|A|Alana is perfect at everything, from the chores to midnight snacks for Peter. She charms the whole family, even singing with Brian, but Lois begins to suspect that the girl wants more than a job.
20|17|A|Brian tries to confront Alana and gets nowhere. Lois decides to pay the tuition early just to be rid of her, and Alana spends it on two men who are hired to kill Lois.
20|17|A|The men lure Lois in with a new store that is too good to be true and throw her off a cliff. Alana leaves a forged note saying that Lois has run off to begin a new life.
20|17|A|Alana changes her looks to match Lois and moves into her place. Peter swears that nobody could ever replace his wife, but then he wonders about dinner, and soon he is at the altar with Alana.
20|17|A|The church happens to sit at the bottom of that very cliff, and Lois drops into the middle of the wedding. Alana admits that she envied the way Peter loves her, and Joe takes her away.
20|17|end|Lois visits Alana in jail and hears how restful life is there. She begs to switch places and has to be dragged out, and Chris interrupts Stewie's narration because he wants a line.
20|18|open|Chris comes home from summer camp with an announcement: he has a girlfriend named Jennifaire, and she lives in Canada. He is suddenly full of advice for Peter about women.
20|18|A|Quagmire points out how convenient a girlfriend in Canada is. Peter offers to drive Chris up to see her, planning to catch him in the lie along the way.
20|18|B|Stewie tries to get fit on a treadmill after Doug insults him, and he is launched through his bedroom wall. Lois calls a handyman named Jamie, and both she and Meg fall for him on sight.
20|18|B|Mother and daughter fight dirty for his attention. Meg hangs a banner about Lois turning 50, and Lois brings in a sheep shearer for the hair on Meg's back.
20|18|A|On the road, Peter lets slip that he thinks Chris is too much of a loser to have a girlfriend. To make up for it, he confesses that he once invented one himself in high school.
20|18|B|One of their stunts sends Jamie flying into power lines. He says that he feels fine, and then a truck runs him over.
20|18|A|Jennifaire turns out to be real, but Chris quietly waves her off and says that he made her up, so that his father will not feel alone. She understands, since her own father is the band Nickelback.
20|18|end|At the funeral, Lois and Meg are thrilled to meet Jamie's identical twin, until he says that he lives in Florida. Stewie heads there with him, hidden in the luggage.
20|19|open|Quahog has a block party with a big backyard water slide. After his turn, Stewie finds blood in his swim trunks and decides that he has gotten his period.
20|19|A|Brian says that he only scraped himself on a bump in the slide. Stewie will not hear it, and he goes on such a tirade that Brian almost starts to believe him.
20|19|B|Peter, Joe, Quagmire, and Cleveland are tired all the time and even scared of teenagers. Mayor Wild West invites them to his dude ranch for a weekend to get their spark back.
20|19|A|The bleeding stops the next day, and Stewie draws a new conclusion: he and Rupert are expecting. Brian tries to scare him out of it by bringing up the weight that he would gain.
20|19|B|The guys learn to ride and rope, and then West sends them out on a cattle run alone. A bear attacks them, steals Peter's hat, and leaves their pride in pieces.
20|19|A|After pretending to end the pregnancy with a drink of vitamins and Dr Pepper, Stewie admits that he knew the truth all along. He still buys himself a gift of designer boots.
20|19|B|The guys set a trap and bring down the bear, and inside the costume is Mayor Wild West. He was testing them the whole time, and they passed.
20|19|end|Lois, Bonnie, and Donna try the women's version of the ranch and find it dull. Lois says that the men's was better, and the mayor compares it to the two versions of Ghostbusters.
20|20|open|Preston Lloyd has to save the brewery's deal with its New Jersey distributor. A test tells him who his least useful employee is, so he takes Peter along on the business trip to Atlantic City.
20|20|A|The guys tell Peter that business trips are mostly free time, so he hides them in his car. Preston drives slowly and stops at every historical marker on the way.
20|20|B|Chris meets a new girl, Heather, who is playing Juliet in the school play. Its Romeo has just dropped out, so Chris tries out, and Stewie coaches him into the part.
20|20|A|Preston catches Peter sneaking off to a bar, and Peter talks him into his first drink. A wild night follows, and in the morning the boss is nowhere to be found.
20|20|B|Stewie fights with Principal Shepherd about how the play should look and takes over as director. He is so harsh that Heather quits, but the heartbreak gives Chris the raw feeling that Stewie wanted.
20|20|A|Peter has to give the big presentation alone. He throws out the script, speaks from the heart about beer, and wins the distributors over.
20|20|A|Preston is fine. He hated his first sip and spent the day looking at trains, and he is proud of how useful Peter turned out to be, even if a body or two is floating in the harbor.
20|20|end|Opening night is a triumph. Chris is a moving Romeo, a steak from the play's sponsor plays Mercutio, and Stewie steps in as Juliet.
21|1|open|With the Academy Awards coming, Peter wants to salute some past winners. He spins a wheel of titles, nudges it when he does not like the result, and tells the stories with his own cast.
21|1|A|Lois is Clarice, an FBI trainee sent to catch a killer played by Chris. Her boss has her ask for help from another killer, Hannibal Lecter, played by Stewie, who is behind glass.
21|1|A|Stewie's Lecter drops so many hints that he finally gives up and says the name. While he escapes, Lois tracks down the killer, rescues Meg, and later gets a phone call about dinner plans that she would rather not have.
21|1|B|In American Beauty, Peter is Lester, a bored husband who loses his job, learns that his wife is cheating, and becomes fixated on a cheerleader. He takes the part because he expected a different movie.
21|1|B|His strict neighbor, played by Joe, looks through a window and badly misreads what he sees. He makes a pass at Lester, is turned down, and shoots him.
21|1|C|Peter is Forrest Gump next, telling strangers how he played college football and went to Vietnam. He turns down his war buddy's seafood dream and loves Jenny, played by Lois, who will not marry him.
21|1|C|Heartbroken, he runs across the country for years without stopping. When he finds Jenny again, she introduces him to their son, played by Stewie, shortly before she dies.
21|2|open|Lois sees Cleveland's family having a wonderful time together and wants the same thing for hers. Every activity that she tries falls flat with the Griffins.
21|2|A|Peter remembers that renting movies was the one thing he and his father enjoyed together. Quahog's Blockbuster is long gone, so he packs everyone into the car to visit the last one on Earth, in Bend, Oregon.
21|2|A|The drive is endless and miserable. They even have to turn around halfway because Peter forgot to rewind his old copy of Ladyhawke, and Lois suggests driving into a pond to get it over with.
21|2|A|At the store, the clerk refuses to rent them anything. Peter's late fee has grown to $32,419, and he cannot pay it, so the family makes a run for it.
21|2|A|Two armed employees chase them into the forest, where they hide in a cabin. Cornered at last, Peter admits that the whole trip was a stupid idea.
21|2|A|Brian and the kids surprise him by listing his other stupid ideas, from the horse to the parrot to the blimp, and saying that they loved them all. Lois finally has the family moment that she wanted.
21|2|A|Before anyone is shot, a swarm of Amazon delivery drones swoops in, fights off the clerks, and flies the Griffins home. Chris had ordered them a movie online.
21|2|end|They have the tape but not the cable for the VCR. Lois loads a shotgun and heads for the last Circuit City, in Florida, while Jeff Bezos listens in through their speaker.
21|3|open|Carter gives Peter and Lois a Range Rover at an anniversary pool party, but he has ordered the child-size model. While Lois changes out of her swimsuit, Joe opens the wrong door and sees everything.
21|3|A|The next day, Bonnie brags that Joe is a new man in bed after a nine-year drought. Lois realizes that she is the reason, and she decides to help their marriage by putting on shows at her window.
21|3|B|Stewie claims the little car and becomes a snob overnight. Then he picks up a drunk Brian, who throws up on the seats, and the costs and headaches start piling up.
21|3|A|Quagmire spots what is going on and tells Peter, who marches over and knocks Joe down. Lois confesses that she liked being noticed, and Peter admits that she no longer excites him.
21|3|B|Distracted by a happy boy on a Big Wheel, Stewie crashes into a pole and nearly loses Rupert. He burns what is left of the car, files a claim, and blackmails the insurance man to get paid.
21|3|A|Joe asks Lois to stop because Peter's friendship matters more to him. Hungry for attention, she dresses as a nurse and visits some elderly veterans, and the police take her to jail.
21|3|A|Peter is already there, having tried to get even with her. Behind bars, they agree that the mystery is gone and that they would still rather be bored with each other than with anybody else.
21|3|end|They go home and try adding stories to their love life. The last one turns out to be a bedtime tale told by Chris, and Stewie bans him from ever telling another.
21|4|open|Over lunch, Lois tells Bonnie, Donna, and Elle about her date night with Peter. It was nice, but he skipped something in bed that she was looking forward to.
21|4|A|A therapist suggests hypnotizing Peter so that a certain sound will put him in the mood to please her. By accident, the trigger that sticks is the theme music from the TV show Extra.
21|4|A|Lois learns what the cue is and plays it as often as she can. Her marriage has never been better, and Peter earns a whole Saturday of golf.
21|4|B|Stewie shows off a stylish new treehouse, and Brian and Chris gush over it. Then he hears them laughing behind his back, so he remodels it as a man cave and catches them doing it again.
21|4|A|At the Pewterschmidt mansion, Peter takes a plate up to Babs, who is in bed watching celebrity news. The theme comes on, and the hypnosis works on the wrong woman.
21|4|B|Stewie lures the two critics back with the promise of a fine tennis ball. He force-feeds them dry quiche and aims a crossbow at them, and they talk their way out by praising the crossbow.
21|4|A|The ride home is silent. Peter gets to the trash can and is violently sick, and then he hears Meg turn on Extra in the next room.
21|4|end|Stewie realizes that even the crossbow compliments were fake, and he shoots Brian and Chris after all. Before the night is over, he has shot himself, too.
21|5|open|A romantic moment on a staircase leaves Jerome in a wheelchair. The guys want to pay for surgery that could help him walk, and Joe suggests selling a calendar of men in uniform.
21|5|A|The photo shoot is a success, and the calendar sells. Then everyone notices that Cleveland's picture shows more of him than he meant to, and the post office fires him.
21|5|A|Peter tells an offensive joke at the brewery and brings Cleveland in to prove that he has a Black friend. Cleveland knows every road in town so well that Preston hires him to run deliveries.
21|5|A|Cleveland fixes late shipments, puts up with Peter's noisy habits, and rises to a job with an enormous title. Peter is moved down to making small talk in the office kitchen.
21|5|A|After Cleveland shows him up at a party too, Peter sneaks a rat into a beer tank before a health inspection. Cleveland takes care of it, and a call from the inspector exposes Peter.
21|5|A|Preston fires Peter, but Cleveland speaks up for him, arguing that every workplace needs somebody average. Preston gives in, and Cleveland turns down another promotion because he misses carrying the mail.
21|5|A|At the post office, he learns that his firing was never official and that he could have come back a week ago. He tries out a painful rubber band trick to keep the calendar problem from happening again.
21|5|end|Peter has learned nothing from any of it. He is soon posing for a picture with Mort so he can show his coworkers that he has a Jewish friend.
21|6|open|At the Halloween carnival, Peter wanders into a hologram show and meets its inventor. He leaves with a machine that can create a talking hologram of anyone.
21|6|A|Peter designs a copy of himself to handle his chores and fills it with lies, claiming a black belt and a gift for fine cooking. The new Peter is a dream husband, and the old one naps.
21|6|A|Watching through holes cut in his own portrait, Peter sees the hologram kiss Lois and burns with jealousy. He gets stuck there and cannot do anything about it.
21|6|A|Peter orders the hologram to disappear, and at first it agrees. Then it decides that it deserves his family more than he does, and it locks him in the basement.
21|6|A|Lois notices that her husband is far too thoughtful to be Peter and works out the truth. She tries to sneak the kids away, but the hologram has the car keys and traps them.
21|6|A|The real Peter breaks out, and the two Peters fight, with a short break for pudding. The hologram tries to download his mind and finds nothing there.
21|6|A|Stewie builds up a charge of static electricity and zaps the hologram, which flickers through several other cartoon dads and dies. Peter promises to be about half as good as it was.
21|6|end|Later, Peter suggests spending some time together as a family. That is so unlike him that Lois suspects another hologram, and Stewie starts rubbing up a new spark.
21|7|open|At a fundraiser for his daycare, Stewie plays hide-and-seek for the first time and cannot get enough of it. His parents win a weekend trip to Vermont in the auction.
21|7|A|Looking for a hiding place that Brian will never guess, Stewie climbs into Quagmire's suitcase. When it is opened, he is in Paris, on Quagmire's layover.
21|7|B|Bonnie holds the street record for likes on a photo, and Lois is determined to beat it in Vermont. Glassblowing and every other pretty scene fail to win over the internet.
21|7|A|Quagmire had plans with two flight attendants, but Lois makes him feel guilty enough to babysit. To their surprise, he and Stewie get along wonderfully and share a lot of wine.
21|7|A|Stewie wanders off drunk to follow the storybook girl Madeline. The Paris police are on strike, so Quagmire has to call Brian and ask him to fly over and help.
21|7|B|Peter keeps asking Lois to step back for a better picture, and the edge of a cliff breaks off under her. She is flown to a hospital with a broken leg and says that no record is worth this.
21|7|A|They find Stewie in a cemetery. Brian tells him that he was simply too good at hiding, and the three of them enjoy the city together.
21|7|end|Peter checks the phone and sees that the photo of Lois's broken leg has beaten Bonnie's record. Lois is thrilled, and the pain is forgotten.
21|8|open|Stewie is devoted to MEBR, a pop star who got her start on his favorite show, Jolly Farm. He bribes Brian with an open can of food to go with him to her concert.
21|8|A|Stewie posts a comment from the show that he means kindly, and MEBR takes it as an insult. Her fans declare war, and his account is blocked.
21|8|B|Peter gets winded by everything but would rather die than eat vegetables. Dr. Hartman gives him lap band surgery, and the weight falls off, leaving sheets of loose skin behind.
21|8|A|The fans fake a photo of Stewie, publish the address of his favorite yogurt shop, and mock his apology video. Then a bomb on his Big Wheel blows Rupert to pieces.
21|8|B|Lois hoped that a fitter Peter would spend time with Chris, but he would rather go out and show off. He finally helps with the science fair by stretching out his skin and flying as a human kite.
21|8|B|Lightning strikes in midair, and Peter puffs back up to his old size. The kite wins Chris the science fair in spite of an accident with a judge's glass eye.
21|8|A|Stewie goes to the Quahog Walk of Fame to have it out with MEBR in person. She barely remembers the comment, and her fans ignore his big speech.
21|8|end|Brian squashes Stewie's head into a square so that he can slip away unnoticed, and he has a surprise at home. He has sewn Rupert back together.
21|9|open|At the Quahog Fall Festival, Peter and Chris play a quiz game about how well families know each other. They get everything wrong, so Lois orders them to spend more time together.
21|9|A|They bond at once by making fun of Lois. With Meg on their side, they can outvote her on everything, and she loses control of her own house.
21|9|B|Brian falls for Amber, a rough carnival worker who will be gone in three days. It seems perfect, until she dumps him because they have nothing in common.
21|9|A|On advice from Bonnie and Donna, Lois forges essays and voicemails to turn father and son against each other. The trick works until they compare notes and figure out who wrote them.
21|9|B|Brian cannot stand being the one who gets dumped, so he wins Amber back just to end it himself. Her Uncle Earl makes it clear that leaving her would be very bad for his health.
21|9|A|Peter and Chris hang Lois's piano in the air as a threat. She admits that she felt left out, and Peter forgives her only after she gets the same awful bowl cut that she once tricked him into.
21|9|B|Brian finally makes it home after a very rough week with Amber. Nobody has remembered to take down the piano, and it lands on him.
21|9|end|Peter leaves to hunt the whale that he says killed his father, which makes no sense until the last twist. The whole story is a screenplay that Seamus wrote, and it makes him famous.
21|10|open|The guys find an electric scooter outside the Clam and ride it all the way down the East Coast. Mayor Wild West gallops after them and saves them from an alligator in Florida.
21|10|A|The rescue inspires Stewie to go into politics. He runs for snack captain at preschool, a job with a paper hat and no duties, and finds that he is up against Doug.
21|10|A|Doug fights dirty, and he keeps rising in the polls even after an accident in his pants during the debate. Every time Stewie hits back, some giant news story drowns him out.
21|10|A|Stewie and Brian stake out Doug's treehouse and catch him with a binky. Before they can enjoy it, Doug tells the voters that Stewie was an accident.
21|10|A|Brian admits that he has always wondered. Stewie tries everything to make his parents confess, including loud rock music, which only gets Peter and his friends dancing.
21|10|A|Chris turns out to be Doug's source, because he quit the campaign in a huff. To make up for it, he shows Stewie a hidden library that includes a tape of the very night in question.
21|10|A|The tape shows that Lois wanted another baby and Peter did not, so Stewie was only half an accident. Voters like a candidate with an embarrassing secret, and his numbers climb.
21|10|end|Doug goes down in a plane crash on election day, and Stewie wins the race. He is now in charge of standing near the crackers.
21|11|open|Peter is late to the Clam because of a family emergency, and it takes a beer to remind him that Chris has broken up with his first love. The guys start trading stories about their own.
21|11|A|Quagmire tells his as Cast Away. He is a delivery pilot engaged to Helen Hunt, and he crashes on an empty island because he was managing two fantasy football teams at once.
21|11|A|Four years pass with a volleyball for company, and he survives storms, pirates, and Peter's trick cans to get home. Helen has married somebody else, but some portable adult videos help him move on.
21|11|B|Joe's story is Dirty Dancing. He teaches at a lake camp and picks a shy guest named Jennifer as his partner after the camp's star dancer needs an illegal operation on her jaw.
21|11|B|Dr. Hartman blames Joe for the botched surgery and keeps the couple apart. Joe stands up to him, and he and Jennifer dance together at the talent show.
21|11|C|Peter falls for Meg Ryan at the movies in 1989, and one day she pulls him into the screen. He follows her from film to film, playing her leading men, until they say that they love each other.
21|11|C|Then he wakes up, still in his theater seat, because he dozed off during the movie. His great romance was only a dream.
21|11|end|Donna wants Cleveland to tell one about her, and Peter will not give him a turn. The guys pretend that he is telling it, but she notices that there are no flashback effects.
21|12|open|On Father's Day, the Griffins treat Peter's most annoying habits as charming. Then he joins Joe, Cleveland, and Quagmire for a scavenger hunt led by Principal Shepherd on his pedal bus.
21|12|A|The clues take the guys to Goodwill and to the mansion of Ernie the Giant Chicken, whose family got rich in telecommunications. The last stop is Mayor Wild West's ranch, where he is loading his gun.
21|12|A|He does this every year, because his father, Old West, walked out on him as a boy and shows up on this day to say sorry. The mayor will not listen, and the old man leaves alone.
21|12|A|Camping in the Griffins' yard, Old West explains that he tried to give up being an outlaw for his son. A failed talent show audition sent him right back to crime.
21|12|A|Peter coaches him on being a modern father, with new clothes and some practice advice for Chris. The mayor is not impressed and has his father arrested on warrants from several states.
21|12|A|The guys and the mayor's stepfather, Allen, break Old West out of jail. They distract Joe with a Trojan horse shaped like the TV detective Bosch and race back to the ranch on horses and one bicycle.
21|12|A|Old West finally tells the truth: he left so that his boy would not grow up to be like him. The mayor forgives him and asks him never to come back.
21|12|end|Old West rides off into the distance, but not to retire. He has another son in Utah, who is planning to shoot him on Independence Day.
21|13|open|Peter digs out his old video game console, but Chris thinks that Donkey Kong is boring. They act it out on the front of the house instead, and a rolling water jug breaks Lois's foot.
21|13|A|With Lois in bed for a week, Peter has to look after the kids. He sends Meg to school with a grenade for lunch and uses a shop vac to suck up everybody's food.
21|13|A|Strangers see him out with Stewie, assume that he is a widower, and praise him as a hero. Peter starts to correct them, is interrupted, and decides that he likes the free stuff too much to try again.
21|13|A|A single mother named Becky invites him and Stewie over for play dates. He reminds her of her late husband, Scott, a subject so dull that nobody can stay awake for it, and one day she kisses him.
21|13|A|The guys tell Peter either to end it or to go all the way as a cheater. Before he can break the news, Becky invites herself to dinner at his house.
21|13|A|Peter spends the evening racing between Becky downstairs and Lois upstairs, tripping over the same rug every time. Bonnie, a prowler, and the mouse from Dumbo all make things worse, and the two women finally meet.
21|13|A|Both are angry at him. Peter confesses that he loved the attention, but that he is lucky to have a wife who helps raise his kids, and Lois tells Becky that she can do much better.
21|13|end|Becky agrees and is almost over it. Then she starts to tell Scott's story one more time, the whole family yawns together, and she storms out.
21|14|open|Meg shoves her way through the lunch line to grab the pizza slice with two pepperonis. Principal Shepherd, who coaches girls' basketball to impress a divorce judge, asks her to try out for the team.
21|14|A|She is unstoppable at tryouts and hopeless in practice. Quagmire figures out the difference: Peter was insulting her at tryouts, and nothing makes her play harder.
21|14|A|Peter agrees to sit in the stands and yell cruel things at every game. Lois objects until Meg starts to win, and then she is delighted to be the mother of a star.
21|14|B|A video about the true purpose of naps pulls Stewie into the world of baby conspiracies, and that one checks out. Next he learns that the floor is not really lava, and he walks in on his parents.
21|14|B|The shock splits him into a crowd of personalities, including a proper lady, a country boy, Kermit the Frog, a bully named Rick, and Gilbert Gottfried. Brian cannot cope and takes him to Bruce for help.
21|14|A|Peter shouts himself hoarse, and without his insults, Meg falls apart on the court. Her team reaches the championship only because the other side is disqualified for playing Gilbert Gottfried.
21|14|B|Brian finally calms Stewie by telling him that he did not see what he thinks he saw. He adds that parents tell small lies for their children's own good.
21|14|end|Dr. Hartman warns Peter not to strain his voice, but Meg eggs him on until he gives her one last insult. She wins the championship, and her reward is a picture on the wall at Applebee's.
21|15|open|Lois insists on telling the family about a dream she had. Meg and Chris knock themselves out with emergency pills, and Stewie escapes with Brian to the sinking Titanic.
21|15|A|A Pewterschmidt ship causes an oil spill in the Gulf of Mexico, and Carter needs good press. Lois will not let him pin it on Peter, so he poses for pictures with an orphan named Tatum.
21|15|A|To his own surprise, Carter enjoys the girl's company and adopts her. Lois remembers how he ignored her as a child, when he took eight years to learn her name, and she burns with jealousy.
21|15|A|He takes everyone to the zoo, the very trip that he always refused to make with Lois. She is so wrapped up in her feelings that she loses track of Tatum.
21|15|A|The family splits up to search, which Chris takes literally by dividing in two. They find the girl in the gorilla exhibit, where a zookeeper has just been killed trying to reach her.
21|15|A|Lois climbs in to save her. She starts describing one of her strange dreams, and even the gorillas cannot bear it, so they back away and Tatum is safe.
21|15|A|Lois says that she is sorry, and Carter admits that he was a bad father to her and wants to make up for it. For a moment, everybody is a happy family.
21|15|end|Dinner at Carter's mansion takes place at a table so long that he cannot hear a word Tatum says. He decides that she has to go, while Peter watches from outside on a giraffe.
21|16|open|A coworker gets six weeks off to mourn her cat, and Peter wants the same deal. He cuts the brakes on Brian's car, but Brian survives, so he goes shopping for a pet that is about to die.
21|16|A|The pet store sells him an 80-year-old macaw that speaks German, and Peter names it Gonzo. The bird refuses to die, and the whole family grows fond of it.
21|16|B|Brian publishes a book himself and gives Stewie a signed copy. He then finds that same copy in a free library down the street, and he is so hurt that he gives up writing forever.
21|16|A|Joe looks into the bird's past and finds out that it used to belong to Hitler. The neighbors turn on Peter for keeping it, and Lois calls Animal Control.
21|16|B|Brian falls into a slump, so Stewie and Chris secretly buy up his book online to make it look like a hit. Lois lets the secret slip, and Brian is crushed all over again.
21|16|B|Stewie admits that he gave the book away because he was jealous that Brian had finished something. They make up, and Brian promises never to try anything big again.
21|16|A|Peter flees with Gonzo to Rabbi Goldstein, where the bird starts reciting scripture. It turns out that Gonzo is Jewish and only pretended to be a Nazi in order to survive.
21|16|end|They celebrate with matzo, and Gonzo chokes to death on it. Chris plays the bagpipes at a bathroom funeral, and the toilet overflows when Peter tries to flush the body.
21|17|open|The Griffins take an off-season vacation on Nantucket, where James Taylor seems to have a song ready for everything. They leave feeling closer than ever.
21|17|A|Back home, Lois learns that she has been banned from the rental app for stealing. She questions everyone, but it turns out that she took a fancy shampoo bottle herself, and it is nowhere near empty.
21|17|A|The family will not stop teasing her, and Joe and Bonnie lock up everything they own. Lois goes back to return the bottle in person, but the owner, Dottie, will not change the review.
21|17|B|Stewie and Brian loved the saltwater taffy so much that they bought a mountain of it to resell. They go door to door in Quahog, and the only person who wants any is Bruce.
21|17|A|Lois stakes out Dottie's house and spots her weakness: she lives on food deliveries. Lois signs up as one of the island's two drivers so she can hold a bad review over Dottie's head.
21|17|A|Dottie gives in and clears Lois's name. Lois then tells her everything that she did in the house, including eating yogurt in her wedding dress, as a warning about renting to strangers.
21|17|end|Stewie and Brian give the taffy a new name, ChewAnon, and get Joe Rogan to hear that it cures COVID-19. It sells like crazy at Donald Trump's rallies.
21|18|open|The brewery's longtime night watchman, Moses, retires, and Peter volunteers to take over. What sells him is the news that another worker keeps dirty magazines in his desk.
21|18|A|On his first night, he catches a drunk Principal Shepherd and two fellow principals trying to get in after the bars have closed. They pay him for beer, which gives him an idea.
21|18|A|Peter and the guys turn the brewery into a secret bar every night after hours. Joe picks the music, money rolls in, and before they know it, the vats are empty.
21|18|B|Stewie and Brian see a poster offering $1,000 for a lost dog that looks just like Brian. They disguise him and turn him in, planning to grab the cash and run.
21|18|B|The owner is Chase, a stunt influencer whose dogs all end up dead for the sake of a video. He locks Brian in a crate and then hangs him from a drone over the ocean to sell a slippery product.
21|18|A|Moses reappears and suggests robbing a rival's beer truck to refill the vats. The guys use a police helicopter, and the plan ends with the helicopter in the water and Joe still strapped in.
21|18|B|Chris tackles Chase at the controls, and the drone goes wild. Brian and Stewie drop from the sky and land safely in a kiddie pool full of the product.
21|18|end|Peter goes to Preston to confess, blames Cleveland, and finds that nothing is missing. Moses filled the vats with the beer that he had been sneaking home, one bottle a week, for thirty years.
21|19|open|Brian applies for a check mark on Instagram, but the one he gets is the wrong color. Stewie realizes that his account has been hacked, and Brian panics about his private messages.
21|19|A|Meg traces the hacker to Chelyabinsk, Russia, and flies there with Brian and Stewie. They find Ivan, a poor man who only wanted to enjoy an American life through Brian's posts.
21|19|B|Quagmire has a new girlfriend, Stephanie, and invites Peter and Lois on a double date. Lois recognizes her as the middle school bully who once pushed her into a pool.
21|19|B|The bad memories hit Lois so hard that her body slips back to its awkward teenage shape, crooked spine and all. Dr. Hartman diagnoses Severe Nerd Damage.
21|19|A|Ivan agrees to give the account back, and he has eyes only for Meg. She discovers that Russians consider her a great beauty, so she decides to stay with him.
21|19|B|At Joe's pool party, Stephanie runs into Lois while playing catch and sends her into the water again. Lois explodes, but Stephanie swears that both splashes were accidents.
21|19|B|Stephanie says that she always looked up to Lois. She has even started a charity for children with scoliosis and named it after her, and Lois sees that she had the story wrong all along.
21|19|end|Feeling brave, Lois wants to clear up some other old problems, starting with her marriage. Peter would rather die than have that talk.
21|20|open|Meg is happy in Russia with Ivan, although she misses some comforts from home. A harmless post about cheeseburgers counts as an insult to Putin, and agents shoot her with a dart.
21|20|A|She pulls through, and Ivan is so shaken that he proposes with a ring dug up from his mother's grave. They marry, but Meg is sad that her family is not there.
21|20|B|Chris brings home a yearbook without a single picture of himself in it. Lois tells him to join a club, but nothing suits him, not even Peter's old Peter Club.
21|20|B|Chris learns that Principal Shepherd has been using the school for a secret and very improper video business. He joins in for activity credit and tells Lois that he is on the debate team.
21|20|A|Ivan suggests visiting America and lends Meg his phone to call home. Then she hears him bragging at the bar that he only married her for a green card.
21|20|A|Meg uses the phone to post insults about Russia and Putin in Ivan's name. She strolls out as the agents arrive with their darts, tosses the phone in the snow, and heads back to Quahog.
21|20|B|Lois uncovers the video business and reports it to the school board. Chris explains that it was paying for budget cuts and that he finally found something he was good at.
21|20|end|Chris still agrees to give it up because he wants his mother to be happy.
22|1|open|Lois is stuck at home with a half-bleached mustache, so she sends Peter to take Stewie to a birthday party. He passes the job to Meg, and she finds him at the same bowling alley with his friends.
22|1|A|Meg stays late to help Bruce clean up, and he tells her that he and Jeffrey dream of having a child but cannot afford it. Moved, she offers to carry a baby for them.
22|1|A|Her parents hate the idea, but Dr. Hartman does the job with an old circus cannon. Meg's moods and cravings, like buffalo sauce through a hollow pickle, soon wear everyone out.
22|1|A|The months race by in a montage, in which Peter picks up a drug habit and gets over it. Meg then gives birth to a girl named Liza Judy Barbra.
22|1|A|Bruce and Jeffrey need more time to get their home ready, so Meg takes care of Liza. To Lois's amazement, she is wonderful at it, and she loves being needed for once.
22|1|A|Meg invents one excuse after another to keep the fathers from taking the baby. They miss the early milestones, and she grows more attached every day.
22|1|end|Then Liza starts to babble the names of gay icons. Meg takes it as proof of where the girl belongs and brings her home to Bruce and Jeffrey.
22|2|open|The brewery is getting an open floor plan designed by a guru called the WeWork Lunatic. Peter is sent home without pay for two months, and Lois tells him to find another job.
22|2|A|He picks the Stop N Shop, the grocery store where she goes to get away from her family. He sends shoppers to the wrong aisles and chats with her nonstop until she blows up and is banned.
22|2|B|Joe wants to talk about murder cases, but the guys are bored by them. Brian is fascinated, and the two team up to write a true crime book about one of Joe's unsolved cases.
22|2|A|Bonnie suggests giving Peter a taste of his own medicine, so Lois takes a job at the Clam. He is thrilled to see her there, which ruins the whole point.
22|2|B|The victim's parents tell them nothing, but they come away with the key to a storage unit. Inside, a gang of famous crime reporters is waiting, and a fight breaks out over who gets the story.
22|2|B|In the middle of the brawl, Brian and Joe see how ugly it is to chase fame through somebody's death. They drop the book.
22|2|A|Lois explains that the store was her one escape. Peter learns that the manager hired him by mistake, thinking that he had an intellectual disability, and he tells the truth and quits so that she can shop again.
22|2|end|Peter gets his old job back because the remodeling is off. The WeWork Lunatic gave himself the whole budget as a bonus, and Preston likes his hair too much to stay mad.
22|3|open|At the flea market, Stewie buys a teapot from Bruce. Peter falls in love with Dr. Hartman's old Mr. Potato Head, but Lois refuses to let him spend hundreds of dollars on it.
22|3|A|A Tom Selleck commercial convinces Peter to take out a reverse mortgage. He gets the toy and a jet ski, and then he learns that the family is about to lose the house.
22|3|B|Stewie resells his teapot for a big profit and starts a business in antiques. Brian joins in, and Bruce accuses them of moving in on his territory.
22|3|A|Mayor Wild West goes with Peter to New York to find Selleck, because the two mustached men once had a country band. They are arrested at Selleck's door, where his living mustache stands guard.
22|3|B|Bruce demands a contest: whoever sells more stays, and the loser leaves the market for good. Bruce takes an early lead, but a trash can by his booth draws a swarm of bees, and his customers run.
22|3|A|Peter and West break out of jail and get hired as extras on Blue Bloods to reach the star. West plays their old single, and he and Selleck are friends again.
22|3|A|Selleck agrees to save the house, and Peter pushes his luck by asking for a line on the show. He decides that celebrities will do the right thing if you embarrass them in public.
22|3|end|Stewie and Brian win the contest and discover that running a booth is exhausting. Stewie quits on the spot, spilling the other sellers' criminal secrets on his way out.
22|4|open|Lois has saved up for a romantic trip, but Peter spends the money on a homemade jetpack that flies him into a spy balloon. Joe offers them his mother's condo in Florida instead.
22|4|A|The condo is in a retirement village. Peter and Lois are disappointed until they see that they are the youngest people around, and the residents gather to admire their arms and their real teeth.
22|4|B|An old magazine tells Stewie how Whitney Houston died, and he swears off baths. He decides to try the shower and asks Brian to come along, even though Brian has been scared of washing since he was a puppy.
22|4|B|The spray knocks both of them flat, and the tub begins to fill because years of Meg's hair have blocked the drain. Stewie dives to the bottom, clears it, and saves them.
22|4|A|Lois goes looking for a bathroom and finds out what the kindness is about. The residents have a chart showing who will get which of the couple's organs, although nobody wants Peter's brain.
22|4|A|The old folks corner them, but they planned to be done by 4 p.m. and are running late for dinner. They give up and shuffle away, and Lois calls it the best vacation that she has ever had.
22|4|end|Joe set up the whole thing because he wanted a new pair of legs. He sends Cleveland on the same trip next and is soon standing on Cleveland's legs, asking how the vacation was.
22|5|open|Peter has forgotten his wedding anniversary. Seamus rescues him by lending him a boat for a dinner at sea, and the evening is going so well that he and Lois jump in for a swim.
22|5|A|Something moves in the water, and Peter paddles away in terror, leaving Lois behind. It is only a dolphin, and it brings her safely back to shore.
22|5|A|Lois says that she forgives him, but she wishes that her husband could be the strong one for once. His gifts do not help, so Quagmire suggests faking a danger so that he can play the hero.
22|5|B|Stewie beats Danny DeVito to a mini-fridge that somebody threw out. He turns his bedroom into a college dorm around it, complete with a roommate named Guy.
22|5|A|The guys' plan collapses when a real shark shows up, and it is Lois who saves Peter. She sees through the trick but does not mind, because she has learned that she is the strong one.
22|5|B|Brian keeps fussing that the fridge is dangerous for a toddler, and Stewie calls him a killjoy at his big party. Brian agrees to relax, and nobody notices that the fridge door is open.
22|5|end|The next morning, Brian opens the bedroom door and finds that Stewie has frozen solid. He weeps over his little friend, in a spoof of the end of The Shining.
22|6|open|Meg bakes cupcakes for herself, and Chris sits on them. Stewie, meanwhile, is laughing his way through Lois's mail when he learns that she once donated eggs to a fertility clinic.
22|6|A|One of the eggs became a child, and Stewie dreams of a brilliant sibling at Harvard. He finds a foul-mouthed Boston orphan with his own face, who lives under the seats at Fenway Park.
22|6|B|Meg posts the squashed cupcakes to embarrass Chris, but strangers love the picture. They go into business online, with Chris sitting on whatever food the customers pay for.
22|6|A|Stewie takes his brother home and uses him to scare the adults into a later bedtime. Then the boy sees Lois kiss Stewie good night, and he admits that he wants a family too.
22|6|B|Mean comments and strange requests get to Chris, and he quits. Peter fills in as the star, and his demands drive Meg up the wall.
22|6|A|Stewie spends a week teaching Boston Stewie some manners for an adoption fair. A nice couple is interested until they say that they root for the Jets, but then Mark Wahlberg's seven sisters take him in.
22|6|B|Chris tries working on his own and feels cheap. Meg tells him that he is worth more than that, and the two make up by sitting on a batch of cupcakes together.
22|6|end|Meg closes down the business in a big musical montage, as sentimental as the end of a movie.
22|7|open|Peter is off to climb a greasy pole, so he orders Meg to fill in as Lois's errand partner. She has to watch his training video first.
22|7|A|Lois opens a random bottle of Snapple and wins $10,000. She wants a water filter, but Meg tells her that Peter is the fun parent, so she decides to blow it on a secret trip to the tropics.
22|7|B|Stewie thought that he and Brian were trying a new ramen place, but Brian forgot and had a sandwich. After a tearful fight, they try a friendship therapist, Dr. Wagner.
22|7|B|Her exercises, including writing songs for each other, only make things worse. She finally snaps that they are bad for each other and should end the friendship.
22|7|A|Calling themselves the Snapple Babes, Lois and Meg show off at the resort. A father and son who kidnap for a living decide that they must be heiresses to the Snapple fortune and grab them.
22|7|A|The crooks learn that they are wrong but will not let go. Lois fights her way out with the contents of her purse, shooting earrings through a straw and swinging a brick.
22|7|A|Back home, Lois tells Meg that every family needs one parent who is not cool. Meg has just seen how useful a boring, prepared mother can be.
22|7|end|Stewie and Brian end up at the same wedding, fail to ignore each other, and make up in a photo booth. Cleveland's narration adds that they soon broke up again and patched it up at another wedding.
22|8|open|Meg has a terrible day of dead pets and disappointment and bakes cookies to cheer herself up. The mail brings a rejection from the University of Rhode Island, and she sobs into the batter.
22|8|A|The cookies are the best that anyone has ever tasted. Stewie, Brian, and Chris turn her misery into a company called Meg Ahoy!, and they work hard to keep her crying.
22|8|B|Peter is fed up with Lois's talk shows, since they are all for women. Joe calls in a favor from Tom Tucker, and the guys get a show of their own, set around a bar table.
22|8|B|The show is a hit, and fame goes straight to their heads. After one insulting comment too many, Lois, Donna, and Bonnie sit in the audience, ready to destroy it.
22|8|B|On the air, Peter runs out of things to say and admits that he was wrong. Lois cannot bring herself to humiliate him after that, and they make up.
22|8|A|Carter orders cookies for a big party, but Meg cannot squeeze out a single tear. A therapist explains that she is happy because her brothers and Brian are finally spending time with her.
22|8|A|The others decide that her happiness is worth more than the money, and they close the company. They have no idea that the therapist is a rival cookie boss, Mr. Fields, in disguise.
22|8|end|Mr. Fields throws back his head and laughs at how well his trick worked. There is a gas leak in the building, and everybody inside laughs until they die.
22|9|open|Lois sells the family television to pay for Christmas presents. Peter loves old-fashioned network shows, and he refuses to believe that streaming could ever replace them.
22|9|A|His friends talk him into trying Netflix, but the doorbell rings first. It is Kevin James, who lost his last viewer when Peter lost his TV and has nowhere to go.
22|9|A|Kevin is stuck in sitcom mode, waiting for applause and reading his side of every chat from cards. Peter takes him in and teaches him to act like an ordinary man.
22|9|A|It works, and then parts of Kevin's body start to fade away. Dr. Hartman says that he is losing his relevance, and that only the love of a live audience can cure him.
22|9|B|The family pitches new sitcoms for him. Stewie and Brian come up with a show called Baker's Dozen, decide that it is too good to waste on Kevin James, and sneak off to write it.
22|9|A|Peter puts Kevin in the town's Nativity play, with Meg as Mary. The crowd is cold until Peter gives a speech about the simple joy of network television, and Kevin becomes solid again.
22|9|A|Forgotten sitcom stars walk out of a cornfield, and executives rush up with offers. Kevin rises into the sky in a burst of stars, and Lois lets Peter have his TV back.
22|9|end|Stewie and Brian finally pitch their show at a studio, but the executives have already bought an idea from Chris. Stewie tries another producer and gets a computer thrown at him.
22|10|open|At the brewery picnic, the prize for the egg toss is five nights at Preston's cabin in Maine. Peter and Lois win by using a hard-boiled egg.
22|10|A|Peter invites Quagmire, the Swansons, and Cleveland's family to come along. Lois agrees once she realizes that she will be able to yell at other people's children.
22|10|A|A high-fiber cereal leads Lois to ruin the main toilet, and Peter takes the blame. Quagmire's strict schedule also makes him miss the trained bear show that he has wanted to see since he was a boy.
22|10|A|He finally reaches the bear show and learns that it has closed for good. Peter comes back and screams at everyone, burns the schedule, and wrecks part of the cabin in the process.
22|10|A|Hurt, the others drive away, although Joe's slow van holds up the big exit. Peter has to fix the place alone before Preston arrives, and he loses his time to a video of a gerbil singing opera.
22|10|A|Lois tells the group that inviting them was Peter's idea, and they come back to help. They also left their phone chargers behind.
22|10|A|The cabin is still a ruin when Preston walks in, and Peter takes all of the blame. Preston is thrilled, because he only owned it for a tax scheme, and he spends the rest of the week with them.
22|10|end|None of this ever happened. Peter had a heart attack during the egg toss, and he dreamed the entire trip.
22|11|open|At the Homecoming game, Chris is crowned Homecoming Dunce for the fourth time. Lois feels so sorry for him that she decides to watch over him at school.
22|11|A|The oldest teacher at Adam West High retires and is trampled by the football team. Lois takes his place under her maiden name, with a disguise and no teaching degree at all.
22|11|A|Two popular boys start talking about how attractive the new substitute is. Chris is horrified, but he plays along to fit in, and they invite him to sit at their lunch table.
22|11|A|They see her drive him home and jump to the wrong conclusion. Chris lets the rumor grow, and overnight he is the most admired boy in school, which disgusts Meg.
22|11|A|The boys demand proof, so he secretly takes a private photo of Lois. It spreads through the whole school and lands on Principal Shepherd's desk.
22|11|A|Furious, Lois orders Chris to tell everybody the truth. When she hears how lonely he was before, she changes her mind and backs up his lie, which saves his reputation and destroys hers.
22|11|end|Chris wraps up the story himself. Lois went to prison for six years, one of the popular boys died on an e-bike, and he married Elizabeth Hurley's son and took his name.
22|12|open|At the Clam, Peter moans that the brewery was never his dream. Joe suggests that they all describe the job that they really wanted.
22|12|A|Peter is a hefty secret agent named Lap Band. His boss, played by Donna, sends him to Belgium to meet Agent Alice, played by Lois, and stop a villain named Blofella, played by Stewie.
22|12|A|Blofella wants to blow up Las Vegas to get out of a bad timeshare. The two chase each other in circles around a casino, stop for a Santana concert, and end up on the roof.
22|12|A|Lap Band borrows a lightsaber, knocks the villain off the building, and rescues Alice. She throws herself at him, and he lets her know that he is gay.
22|12|B|Quagmire is an overweight bachelor of the 1980s who invents aerobics and becomes a sensation. On The Tonight Show, he meets Jane Fonda, who steals his leg warmers, and his legs get too cold to exercise.
22|12|B|His career dies while Fonda gets rich from his idea. She drops by his failed gym to gloat, and Peter fast-forwards through the angry speech that follows.
22|12|C|Cleveland is a Los Angeles cop on his last day, teamed with Joe as the wild Sergeant Maniac. Their hunt for a drug gang leads to the docks, where the boss turns out to be their chief, played by Carter.
22|12|end|The chief claims diplomatic immunity, and Cleveland takes him down anyway. A judge lets him go, and Quagmire's logo appears at the end because he says that he produced it.
22|13|open|The Griffins visit a marine park, where Stewie falls in with the dolphins and manatees and nearly drowns. Meg dives in and saves him, and the park offers her a lifeguard job.
22|13|A|Meg loves it there. It is quiet, nobody insults her, and one of the manatees even has a crush on her.
22|13|B|The owner of a local coffee shop is canceled over a tweet, and Stewie and Brian win the place with a clever name. They are so proud of the name that they forget to buy any coffee.
22|13|B|Brian pours cheap Folgers from the store next door and passes it off as something special. Principal Shepherd exposes him, but the young customers think that it is cool.
22|13|A|Peter gets a cut-rate season pass and brings all of his friends to Meg's peaceful pool. She throws them out for breaking rules, and then he passes out in the kiddie pool and she has to give him CPR.
22|13|B|Somebody reveals that Brian has been pestering a congresswoman with messages. Now he and Stewie are canceled too, and they hand the shop over to Principal Shepherd.
22|13|A|People take the rescue for a kiss, and the family is a laughingstock. Lois is upset with Meg until Peter collapses on the stairs and she sees why the skill matters, though it is Stewie who steps in.
22|13|end|Peter tells Meg that he is sorry, while his narration says that nobody really revived him and he is in bad shape. Meg quits when it gets two degrees cooler, and Shepherd's shop is a hit.
22|14|open|Tom Tucker reports that a movie about Chris Christie will be filmed in Quahog, with Brad Pitt in the lead. Peter is outraged that the part did not go to a big man.
22|14|A|He and Brian organize a protest with other heavyset citizens. Peter's speech about honest casting uses three examples, and all three prove him wrong.
22|14|A|The producer hires Peter to keep him quiet, and his job is to teach Pitt how to live as a large person. First he shows his new friend off at home, where the family fights to greet him.
22|14|A|The lessons work too well. Pitt gains the weight and throws out his back, so he cannot do the movie, and Peter gets the part.
22|14|A|Filming goes smoothly, and Peter is sure that he is a star. At the premiere, the audience barely reacts, and even he can see that he is a terrible actor.
22|14|A|Brian is proud of him for standing up for fairness. Peter has decided that acting should be left to actors, since they can bring more to a part than a matching body.
22|14|end|Stewie tells Brian that he has caught the acting bug himself. He ends the episode with his own take on A Streetcar Named Desire.
22|15|open|Brian goes to the vet for a new tracking chip and falls for Emma, the nurse. She smells like dogs, her car is filthy, and she cannot keep a tennis ball on the court, so she is perfect.
22|15|A|The catch is that Emma is a devout Christian, so Brian pretends that he is too. At a Christian rock concert, she says that she is waiting for marriage, and he wishes that her religion had never existed.
22|15|A|He takes the time machine to ancient Israel to make it so, and Stewie tracks him there by his chip. Brian learns that Jesus only does miracles because God makes him, and that he really wants to do comedy.
22|15|A|Brian talks God into it with a song on his phone, and Jesus becomes a stand-up star. A joke that offends the wrong crowd gets him crucified anyway.
22|15|A|The present is now a mostly Jewish world, where medicine is so good that Joe can walk. Brian loves it until somebody explains the rules of the Sabbath, and he wants another change.
22|15|A|Stewie goes back once more and pays Moses to walk away. That leaves a world with no religion at all, and God has been reduced to delivering the mail.
22|15|A|God is not happy about his new job and beats both of them up. Stewie wants to undo everything, Brian stubbornly refuses, and God comes at them again.
22|15|end|Bruised and bandaged, Stewie and Brian sit in church and sing hymns with everyone else. The world is back to the way it was.
23|0|A|Joe has lost the giant pumpkin contest to smug Patrick McCloskey again and again, and this year he can think of nothing else. Peter, Cleveland, and Quagmire get so tired of hearing about it that they steal his entry.
23|0|B|Stewie plans for himself and Brian to go trick-or-treating as Sonny and Cher. They fall out over it, and Brian walks off to look for better friends.
23|0|A|The guys only mean to hide the pumpkin, but they smash it by accident. Peter makes it up to Joe by climbing inside a pumpkin himself, all 307 pounds of him.
23|0|B|Lonely and furious, Stewie builds a machine that brings Rupert to life, knocking out the Wi-Fi in the process. The bear listens to him complain about Brian and takes the talk of wanting him dead seriously.
23|0|A|Peter's weight wins Joe first place, until McCloskey catches him cheating. Then the truth comes out about everybody: every grower in the contest, McCloskey included, has a heavy man hidden in his pumpkin.
23|0|B|Rupert sets out to murder Brian, and Stewie works out what is going on. The bear admits that he is hurt, because he has always come second to the dog.
23|0|B|Stewie has to choose, and he drowns Rupert in a toilet, which turns him back into a toy. Brian confesses that he has no other friends and says sorry for being selfish.
23|0|end|Rupert comes out of the dryer, clean and silent. Stewie takes his old bear back and fills him in on everything that happened.
23|0b|A|Every worker at the brewery must take part in the white elephant gift swap, and it even counts toward the yearly review. Peter forgets until the last second and grabs a Christmas tree brooch from home.
23|0b|A|The brooch turns out to be a treasure that Lois has had since childhood. By then it belongs to Widow Lloyd, the elderly mother of Peter's boss, Preston.
23|0b|B|Brian hints that Stewie may be on the naughty list, with plenty of old crimes to back it up. Stewie panics, throws away his weapons, and starts doing good deeds to earn his presents.
23|0b|B|Meg finds his vaporizer in the trash, and the two of them wrestle over it. It goes off, and Meg is reduced to a pile of ashes.
23|0b|A|Peter, Joe, Cleveland, and Quagmire dress up as pest control workers and slip into the senior home. For once, one of Peter's plans goes smoothly, and he gets the brooch back.
23|0b|B|Stewie's first thought is to hide the evidence, but guilt gets the better of him. He tells Santa the truth in his letter and gives up every other wish to have Meg back.
23|0b|B|On Christmas morning, Meg is alive under the tree. Santa has put her legs on backward, which Stewie blames on a busy night.
23|0b|end|Peter confesses to Lois, who kindly decides that Widow Lloyd should keep the brooch. They pin it on her while she sleeps, stab her without noticing, and she bleeds to death.
23|1|open|In this spoof of Top Gun, it is 1969 in San Diego. Hotshot Maverick, played by Peter, and his partner Goose, played by Joe, arrive at the Navy's elite flight school.
23|1|A|Maverick falls for Charlie, the instructor played by Lois, and clashes with Stewie's chilly Iceman. When anyone questions his flying stories, he shouts that they are classified.
23|1|A|A mission goes wrong, the plane goes down, and Goose is killed. Maverick quits in grief and spends the next 35 years acting out scenes from other Tom Cruise movies.
23|1|A|The Navy calls him back to train a new class, and he agrees when it threatens to take away his shoe lifts. One of the students is Rooster, Goose's son, played by Chris.
23|1|A|Rooster blames Maverick for his father's death, and he is also angry that his mother was left out of the sequel. The two fly a dangerous mission together all the same, and they pull it off.
23|1|A|On the way home, they are shot down by Charlie, who is furious about being left out of the sequel too. She takes both men prisoner, and being stuck together finally helps them make peace.
23|1|A|Maverick and Rooster escape in a stolen jet with the women close behind. Iceman, whom everybody believed to be dead, swoops in to save them, says that he is healthy, and dies for real.
23|1|end|The pilots return to base as heroes. Peter brags about how much money the real sequel made, then goes skydiving with Tiny Tom Cruise.
23|2|A|Peter jokes with the guys by text while he eats the one salad he promised Lois he would have every year. Cleveland and Quagmire laugh, but Joe only sends a thumbs-up.
23|2|A|Peter demands to know why, and Joe tells him the truth: he has never found Peter funny. For a man who thinks of himself as the comedian of the group, it is a terrible blow.
23|2|B|Lois hears how little supervision there will be on the class trip to Washington, D.C., and signs up as a chaperone. She embarrasses Chris and Meg, and their friends want nothing to do with her.
23|2|B|Lonely at the hotel, she gets talking to Principal Shepherd, who is just as sad. He tells her about Shellie Barnes, the love he lost in an argument over combining a Pizza Hut with a Taco Bell.
23|2|A|Peter sneaks into Joe's bedroom at night to add a laugh to his own text from Joe's phone. He sets off traps around the bed, flees, and falls down the stairs.
23|2|B|Lois finds out that Shellie lives close by and pushes the nervous principal to visit her. Her dream restaurant has failed, her life is a mess, and an ailing uncle has moved in.
23|2|B|The great romance is not going to restart. Lois points out the bright side, which is that his life has turned out better than Shellie's, and Shepherd goes home cheered up.
23|2|A|In the hospital, Peter apologizes for making such a fuss and lists everything that he has broken. Joe bursts out laughing at last, and Peter sheds a happy tear.
23|3|A|Preston orders Peter to start giving tours of the Pawtucket Brewery, and his first group goes badly, with one visitor getting bitten. Then Justice Brett Kavanaugh shows up, far keener on the samples than on the tour.
23|3|A|The two men get roaring drunk and become fast friends. Peter wakes up in a judge's robe, with a note saying that Brett has taken over his life and left him the Supreme Court.
23|3|A|Peter's fooling around charms the other justices, and he settles in happily in Washington. His family calls to scold him for leaving, and Brian warns him that a ruling against same-sex marriage is on the way.
23|3|B|Back in Quahog, Brett ignores the Griffins and parties for days with Joe, Cleveland, and Quagmire. A wet T-shirt contest breaks the spell when he decides that the result goes against the rules.
23|3|B|His meltdown teaches him something about himself. He loves beer and he loves rules, and he can have both, so he heads back to claim his seat.
23|3|A|Peter's idea of helping is to talk the justices into banning marriage for everybody, straight couples included. Brett walks in and stops things before they can vote.
23|3|A|Peter asks for one last word. He argues that letting gay people marry really takes away their freedom, and that backward logic is enough to save same-sex marriage.
23|3|end|Brett slips something into Peter's drink to send him on his way. Peter wakes up at home, back in his own life.
23|4|A|Lois has a girls' night planned with Bonnie, Donna, and Elle Hitler, at a concert of 1990s acts, as long as Peter watches Stewie. His nonsense with the guys, which leaves him inside a block of ice, makes her late.
23|4|A|The women end up at a bar called The Tipsy Shrimp, where Seamus is dying onstage at an open mic night. Lois heckles him so well that her friends push her to take a turn.
23|4|A|She lets loose about life with Peter, and the crowd loves it. Calling herself Lois C.K., she picks up weeks of bookings and then an offer of her own regional TV special.
23|4|A|Peter knows nothing about it until Joe tells him that he is the whole act. Hurt, he turns into a sensible, well-behaved husband so that she will have nothing left to say.
23|4|A|The plan works, and Lois runs dry just as the special gets close. She even gives Peter money to go out and get as drunk as he can.
23|4|A|On the big night, she tries jokes about Joe and Quagmire instead, and the audience turns nasty. Peter leaps onstage to defend her, catching the food that people throw in his mouth.
23|4|A|He clears the room by daring the crowd to throw beer bottles and not light cans of seltzer. Husband and wife make up at high speed, since the episode is almost out of time.
23|4|end|Joe takes over the special with political jokes, to an audience set up to clap for every one, and Lois is not pleased. Sir Mix-a-Lot sees out the credits with a music video.
23|5|A|Hoping to find love, Meg joins a farm-themed dating show where everybody wears an animal costume. Dressed as a pig, she clicks right away with a guy in a chicken suit.
23|5|A|They are the first couple sent home, and then he makes a confession. It is not a suit: he is a real chicken named Nugget, and his father is Ernie the Giant Chicken, Peter's great enemy.
23|5|A|They hide the romance, but one night Peter catches Nugget sneaking into Meg's room. Nugget's good manners at dinner make no difference, and Peter tells Meg to choose.
23|5|A|Meg chooses Nugget and moves in with the chickens. Peter celebrates at first, then finds that he misses her, and his attempt to trade basketball star Brittney Griner for her goes nowhere.
23|5|A|The two families run into each other at the bowling alley, and Ernie makes fun of Peter. Meg is surprised to find that she feels sorry for her dad.
23|5|A|Ernie orders her to disown Peter or leave. She tells the two fathers that they are exactly alike, breaks up with Nugget, cuts off Ernie's head, and goes home.
23|5|end|The Griffins are glad to have her back. Meg says that Nugget is gay and offers his texts, full of little chickens, as evidence, though the news comes suspiciously soon after she killed his father.
23|6|A|Brian is hooked on a flight simulator app and thinks that flying looks easy. He sneaks onto Quagmire's next flight to prove it, just as Quagmire and his co-pilot eat some very old shrimp.
23|6|A|Food poisoning knocks out both pilots, and Brian takes over and brings the plane down safely. Mayor Wild West gives him and Quagmire keys to the city, and they are sent on a press tour.
23|6|B|Lois digs her childhood Easy-Bake Oven out of a closet, and Stewie finds that it makes wonderful pizza. He and Chris open a backyard restaurant, Mount Ve-Stewvius, and it is an instant hit.
23|6|A|Everywhere they go, Brian is the hero and Quagmire is the pilot who was sick in a sink. The humiliation is too much, and he quits flying.
23|6|B|The oven's 1960s light bulb burns out right when pizza reviewer Dave Portnoy is coming. The brothers steal a replacement from Herbert's house, traps and all, and win Portnoy over.
23|6|B|Their triumph is short. Joe can overlook the dirty kitchen but not the missing wheelchair ramp, and he shuts the place down.
23|6|A|Lois makes Brian see that he took away the one good thing in Quagmire's life. To give it back, he sabotages a duck boat on the last stop of the tour so that Quagmire can save the day.
23|6|A|Quagmire rescues everybody aboard but blocks Quahog Harbor. That holds up supplies that Peter, Joe, and Cleveland need, so the two heroes are in trouble with their friends.
23|6|end|Tom Tucker breaks one more story: the autopilot was on the whole time, and Brian never landed anything. Brian is crushed, and Quagmire feels much better.
23|7|open|At the brewery's Oktoberfest, a tipsy Lois wants Peter to win her a prize by knocking over milk bottles. His elbow gives out, his throw is pitiful, and everybody laughs.
23|7|A|Peter explains that his father never had time to teach him, so he learned to throw from raccoons. His friends and family question his manhood, and then he is asked to throw the first pitch at a little league game.
23|7|B|Brian gets his back cracked at the same fair and is shocked by the bill. Sure that anyone could do the job, he and Stewie open a clinic called BS Chiropractics.
23|7|B|Business is good, mostly because they milk their patients and never cure them. Chris, who works the front desk, quits and opens a rival clinic where people actually get better.
23|7|A|Meg, the real athlete in the family, takes on the job of coaching her dad. They have only two days to fix a lifetime of bad throwing.
23|7|B|The clinic war ends when agents from the federal health department arrive. They close down both businesses.
23|7|A|Peter loses his nerve on the big day until Meg uses reverse psychology on him. He throws a perfect strike, hurts his arm doing it, and wins back everybody's respect.
23|7|end|His dainty victory lap costs him some of that respect right away. Meg helps him off the field with his sore arm.
23|8|open|Chris tells his family about the worst day of his life. An embarrassing problem trapped him at his desk when he had to give a book report on Tom Sawyer, and the whole class laughed.
23|8|A|Chris is ready to run away from home. Brian has another idea, which is to borrow Stewie's time machine and make sure that the disaster never happens.
23|8|B|Quagmire, Joe, and Cleveland pool their money for scratch tickets, and Peter spends his on a horoscope scroll. The tickets win $123, and Peter has to watch the others show off what they buy.
23|8|A|Back at school in the past, Brian and Chris swap the present Chris in for the old one, and the report goes fine. They come home to find that Meg's face has been ruined in a lab explosion.
23|8|A|The laughter at Chris had distracted Meg at just the right moment and kept her out of harm's way. By saving himself, he put her in its path.
23|8|A|Stewie, Brian, and Chris go back again to stop their earlier selves. Chris bravely gives the report the humiliating way, and Meg is safe.
23|8|A|Brian admits that his plan was a mistake. Awful teenage memories are part of growing up, he tells Chris, and nobody should erase them.
23|8|B|Eaten up by jealousy, Peter is arrested for stealing lottery tickets. The guys spend the last of their winnings to bail him out, he admits that he feared they were now too good for him, and everybody says sorry.
23|9|A|Quagmire lets slip that he is seeing somebody and will not say who. Peter, Joe, and Cleveland live through his love life, so they stake him out to learn her name.
23|9|A|The stakeout is a flop, but the secret comes out anyway: she is Elle Hitler. The guys cannot see the appeal until she wins them over, partly by always knowing what she wants for dinner.
23|9|B|Dr. Hartman nearly runs over Stewie in the Stop N Shop parking lot, so Lois puts the boy on a leash. Brian gets to hold the other end, and the power goes to his head.
23|9|B|He drags Stewie around until the neighborhood's leashed dogs let him know what they think of it. Brian realizes that he has become the kind of owner he has always hated.
23|9|B|Brian does the right thing and unclips the leash. Stewie is promptly run over by Caitlyn Jenner.
23|9|A|The guys find out that Elle is cheating, because Quagmire has never satisfied her. The great ladies' man confesses that he does not really know how.
23|9|A|Ashamed, he gives up women for gardening and long races, and even his catchphrase is off limits. Peter restores his pride by reminding him that there is nobody else like Quagmire.
23|9|end|He goes back to Elle, determined to please her for once. She turns out to be so much better at it that he has an aneurysm, which he survives.
23|10|open|Peter finds his lost iPad and makes a discovery: the other pictures on Hulu are links to other shows. He clicks on a few of them, and the family acts them out.
23|10|A|First comes Only Murders in the Building. Peter's Tim is killed, and three neighbors, played by Stewie, Brian, and Meg, start a podcast to solve the crime.
23|10|A|All of the evidence points to Jeffrey Dahmer, played by Chris, but the podcasters decide that he is a nice guy. Donna, the neighbor who warned them, is arrested, and he drugs the trio on a carriage ride.
23|10|B|Next is The Dropout, with Lois as Elizabeth Holmes. She changes her voice, opens her eyes very wide, and sells investors a machine that uses a drop of blood to tell you which Sex and the City character you are.
23|10|B|Peter's pushy Sunny takes over her company, Quizznos, and wants to switch to The Sopranos. The machine does not work, so they fake the results for Walgreens, until a scientist played by Chris exposes them.
23|10|C|Last is The Bear, with Peter as Carmy, a star chef who comes home to Chicago to run his dead brother's beef restaurant. Remy the rat lends a hand, and Stewie arrives as a food critic.
23|10|C|The story falls apart because Peter does not know what happens in the show. Chris is the only one in the family who has actually watched it.
23|10|end|Peter closes with a solemn tribute to the streaming services that did not make it. Quibi, Seeso, and CNN+ are among the dear departed.
23|11|open|Brian proudly shows off a hole that he has dug in the yard, and Chris kicks dirt back into it. Stewie is horrified to find Rupert buried at the bottom.
23|11|A|While he gives the bear a bath, Stewie spots a tag that says where Rupert was made: China. He throws himself into Chinese culture for Rupert's sake, then decides that the bear must miss his family.
23|11|A|Stewie flies to Beijing with a grumbling Brian and tracks down the toy factory. He picks out two workers on the line as Rupert's parents, because one has the same mouth and the other the same glassy eyes.
23|11|A|The workers do not much care, but they let their visitors come to dinner. Stewie is about to ask for their blessing to marry Rupert when he and Brian are arrested as American spies.
23|11|A|Stewie suggests a complicated scientific escape from prison, and Brian simply digs under the fence. They are soon caught again and told that they can go free if they turn somebody else in.
23|11|A|They hand over Chris by claiming that he is Richard Gere, the actor who speaks up for Tibet. They expect him to be sent home as soon as anyone takes a good look at him.
23|11|A|Stewie decides that he and Rupert do not need anybody's approval. He declares his love out loud, uses a word that he does not know is an insult, and starts a fight.
23|11|end|Chris is still locked up in China and doing very well. The guards and prisoners all believe that he is Richard Gere, and he happily takes their questions.
23|12|A|Worried about Chris's weight and blood pressure, Lois asks Principal Shepherd to find him a sport. He is hopeless at all of them until an urgent need for a bathroom reveals that he is a gifted speed walker.
23|12|B|Brian barks loudly to warn Spooner Street about coyotes, and he startles Quagmire into ruining a sculpture made of rice. Quagmire reports him, and Joe fits him with a shock collar.
23|12|A|Chris joins Lois, Bonnie, and Donna on their walks, and the women enjoy him so much that they drop Lois. She challenges her own son to a race for her place in the group.
23|12|B|Quagmire has great fun teasing a dog who cannot bark back. Brian steals a second collar from Joe's car and snaps it on Quagmire, so now both of them have to whisper.
23|12|A|Lois falls behind in the race, and Chris lets her win. He tells her that these friends should be hers, and adds that having grown women as friends is not what he had hoped.
23|12|B|The coyotes turn out to be real, and they attack Quagmire. Brian draws them toward himself and uses the jolts from his own collar to scare them off.
23|12|B|Brian explains that he still cannot stand Quagmire. He is a dog, though, and guarding the neighbors is his duty, even the ones he hates.
23|13|open|In this spoof of The White Lotus, the Griffins and their friends stand at an airport and watch a casket go onto a plane. The story jumps back one week to find out who is inside.
23|13|A|The gang checks in at a Bermuda resort managed by Brian, who has just gotten sober. Lois wants romance, but Peter wants the best cheesecake in the world, so she goes to see a lighthouse with Quagmire.
23|13|B|Stewie turns into Desmond Voyage, the fussy character he plays on trips. He makes friends with Bruce, Jeffrey, and a man named Dennis, and complains to Brian about everything.
23|13|A|Friends hint that Lois and Quagmire are having an affair, and Peter goes looking for proof. What he uncovers is that they ate some of his cheesecake and threw the rest into the ocean out of guilt.
23|13|A|Lois tells him what is really wrong. She came for a romantic vacation, and he has ignored her since they arrived.
23|13|C|Meg and Chris cannot afford the rum and T-shirt they want from the gift shop, so they steal them and get caught. They are brought to Brian, who drinks the rum, wrecks Stewie's room, and loses his job.
23|13|B|Dennis promises a sacrifice at the top of a volcano, and Stewie is sure that it will be him. It turns out to be nothing worse than posting a group selfie without editing it.
23|13|end|On the boat ride back, Jeffrey jumps in after his hat and is killed by sharks that came for the cheesecake. The casket is his, and Dennis offers to go home with Bruce, who cheers up quickly.
23|14|open|At the high school's charity auction, Lois and Bonnie fight over a romantic coastal trip for two. Lois wins it with a bid of $500.
23|14|A|A frank talk with Meg makes Lois realize that she looks after everybody's needs except her own. She starts to put her own pleasure first, gets carried away, and lets the housework slide.
23|14|A|She runs into Bonnie at an adult store, where Principal Shepherd secretly works. The old rivals find that they have a lot in common, and they shock the whole town by starting to date.
23|14|A|Lois and Bonnie leave for the couples' trip together. Peter and Joe take so much teasing that they decide to follow their wives and break it up.
23|14|A|On the trip, the husbands see that Lois and Bonnie are happier than they have been in years, and they cannot bring themselves to interfere. They check into a motel and spend the night together to get even.
23|14|end|Lois comes home and says that nothing happened, since the affair only sounded good in theory. Peter, sweating, keeps his own night a secret and shoos Joe away when he turns up with a trip planned.
23|15|A|Meg has two tickets to a Dua Lipa laser show at the planetarium, and nobody will go with her, not even Herbert. She goes alone and finds Lois there with Bonnie and Donna.
23|15|A|Feeling unwanted, Meg joins a local space program that wants to send one of Quahog's losers to Mars. She beats Seamus for the seat only because his wooden limbs disqualify him.
23|15|B|Stewie falls for a unicorn doll at Goldman's Pharmacy and names it Made In, after the half-covered tag. He brings it home to join him and Rupert.
23|15|B|Rupert and Made In get along a little too well, and Stewie feels left out. He gives the unicorn to Brian, mentions that it squeaks, and makes Rupert watch it get torn apart.
23|15|A|Meg enjoys being admired for once, but she is having second thoughts about leaving Earth. Lois has kept quiet so far, and when she sees Meg's doubts, she rushes to stop the launch.
23|15|A|The countdown goes on, so Lois climbs onto the rocket. It takes off with her aboard and falls into the sea.
23|15|end|Commander Bensinger arrives by helicopter and announces that Lois's extra weight brought down the rocket. She insists on a smaller number, and they are still arguing during the rescue.
23|16|A|Stewie drags Brian to New York for The Price Is Right. Brian acts above it all until his name is called, and then he is thrilled and wins a boat.
23|16|A|Stewie calls him a hypocrite as the prize goes to his head. To prove that he has principles, Brian names the boat Row v. Wade and uses it to bring women from Texas north for legal abortions.
23|16|B|Peter, Joe, Cleveland, and Quagmire drink so much that they all pass out. While they are out cold, the street artist Banksy paints a picture on Peter's face.
23|16|B|Joe tells him not to wash, because it could be worth a fortune. Peter puts himself on display at the Quahog Urban Museum, then agrees to be sold at auction.
23|16|B|Lois ruins the painting before the sale. Banksy announces that this was the plan all along, and that the real art was the people involved.
23|16|A|Brian asks Meg for directions to a clinic, since he does not know where any are. She has a question for him too: how will he pay $40,000 in taxes on his prize?
23|16|A|Brian thinks about turning in a few of his passengers for reward money, which would betray everything he claims to stand for. He gives up the boat instead.
23|16|B|Carter buys Peter anyway, smudged face and all. He hangs his son-in-law on the living room wall.
23|17|A|Brian reads Charlie and the Chocolate Factory to Stewie at bedtime and finds that his favorite childhood book has been rewritten to offend nobody. Lois admits that her mothers' group did it.
23|17|B|Peter, Joe, Cleveland, and Quagmire get so drunk that they marry one another, and they do it again the next night. Alarmed, they all give up alcohol at once.
23|17|A|Brian's protest gets him an interview on Fox News, where Sean Hannity twists what he says. The publicity turns his failed novel, Faster Than the Speed of Love, into a hit with people he cannot stand.
23|17|B|Without beer, the guys have nothing to say to each other, and they go their separate ways. Peter pours his energy into his family and follows Lois around, talking about water.
23|17|A|Brian reads from his novel at a political convention with angry protesters outside. The writing is so bad that the two sides come together and agree to ban only his book.
23|17|B|Lois cannot take any more of her sober, attentive husband. She stages an intervention to get him to start drinking again, and he tearfully gives in.
23|17|end|The guys reunite at the Clam. They know now that beer is all that holds them together, and they choose it anyway, whatever it costs their families.
23|18|open|A community college professor throws Brian out of writing class because he has no fresh ideas. Stewie offers him some inspiration in the form of a time machine tour of the great authors.
23|18|A|They call on Luke the Evangelist, Charles Dickens, and Ernest Hemingway, and then Brian hits it off with Mark Twain. Against Stewie's advice, he invites Twain to the present.
23|18|A|Twain borrows a phone to catch up on history and discovers internet pornography. He loses all interest in writing, grabs Brian's phone, and runs off with it.
23|18|A|With Twain's books in danger of never existing, Brian decides that the stories matter more than who wrote them. He hands in Huckleberry Finn as his own, old-fashioned language included, and is expelled.
23|18|A|Chris is the one who reports that something has gone wrong with history on the internet. The trail leads to California, where Twain has found work in adult films.
23|18|A|Brian and Stewie tell Twain that anybody can do that job, but hardly anybody can write as he does. He agrees to go home and takes a modern adult toy along with him.
23|18|end|The Griffins see a commercial for the company that Twain built on his souvenir, now run by Mark Twain V. Stewie and Brian suspect that this change to history is too big to undo.
24|0|open|At the pumpkin patch, Stewie and Brian notice that the radio has almost no Halloween songs except "Monster Mash." They decide to write a new one themselves.
24|0|A|Lois, who is sick of the holiday, tells Chris that he is too old to trick-or-treat and has to stay home and hand out candy. Peter hates to lose their tradition, so the two make a secret plan.
24|0|B|The songwriters try a rap and then a Halloween take on "We Didn't Start the Fire." Stewie is more interested in living like a famous songwriter than in writing, and Brian walks out.
24|0|A|Peter and Chris say that they are going to a football game and head out of town with Joe, Cleveland, and Quagmire. Bonnie and Donna were told the same story, and the wives soon put it together.
24|0|A|Masked killers attack the guys in the woods and chase them into a cabin. Peter even helps one of them start a stubborn chainsaw.
24|0|A|Held hostage, the men say how sorry they are for lying to their wives. The masks come off, and the killers are Lois, Bonnie, and Donna, getting even.
24|0|A|Everybody makes up, and Lois has had a wonderful time. Planning the scare has given her back her love of Halloween.
24|0|end|Stewie and Brian have finished their song after all. They perform it as a big spooky number, with the family joining in.
24|0b|open|Lainey Wilson sings the opening of this spoof of cozy Christmas movies. Lois is a career woman at Big Pie in Cityopolis, with three coffees in her hands and no time for love.
24|0b|A|Her boss, Carter, is furious that his pies are ranked second. He sends her to tiny Townsville to steal the recipe from Aunt Maude's Pies, and the job of CEO could be her reward.
24|0b|A|Car trouble strands Lois in town, and the mechanic is Peter, a single father who also happens to own Aunt Maude's. They fall in love in a day, although he is already seeing Bonnie.
24|0b|A|Peter shows her Townsville's Christmas fun and gets stuck under the ice at the skating rink. Then he finds out why she really came, and he ends it.
24|0b|A|Andie MacDowell appears and tells Lois that her career matters less than she thinks. Lois takes Bonnie's place in the Christmas pageant, sings with Peter, and wins him back.
24|0b|A|Carter is fired, and Lois is called to the city to take his job. She has everything she used to want, misses Peter, and quits.
24|0b|end|On her way out to join him, she has an accident that leaves her paralyzed. Peter turns her down, and there goes the happy ending.
24|1|open|Quahog's first cannabis dispensary opens, and Brian spends big on gummies. He leaves them in the pantry, close to the Oreos that Lois is saving as a reward for Peter.
24|1|A|Stewie sneaks down at night for cookies and eats the gummies too, thinking that they are candy. Miss Tammy at daycare sees that he is high, and he is sent to live with Joe and Bonnie.
24|1|A|Lois has to finish online parenting courses to get him back. She returns home with a long list of safety rules for the whole family, and Stewie cannot stand them.
24|1|A|He gets high again, on purpose this time, and slips some into Lois's wine so that she will relax. Something amazing happens: she can understand every word he says.
24|1|A|Mother and son talk honestly for the first time, about Peter, the family, and their neighbors. Stewie even tells her about the years he spent trying to kill her, and why.
24|1|A|They go out for a night on the town, with a movie and a stop at IHOP. On the way home, they leave a disgusting surprise in the Swansons' yard.
24|1|end|By morning, the magic has worn off, and both have only a hazy memory of it. Lois tells Stewie that he cannot have an Oreo, and he vows to kill her all over again.
24|2|open|The Griffins stop at Starbucks, where the pumpkin spice latte is back. Lois treats Meg to her first one as a step into womanhood, and Meg is hooked.
24|2|A|Meg is horrified to learn that the drink will soon vanish until next year. She talks Lois into robbing the place for the ingredients, and they get away without being recognized.
24|2|A|Bonnie bumps into Lois at the supermarket and smells the spice on her. She promises to keep quiet in return for lattes, then tells several other women.
24|2|A|Lois and Meg turn the garage into a secret coffee bar. Business is so good that they have to keep stealing to stay in stock.
24|2|A|Joe has a footprint from the crime scene but no name to go with it. Quagmire keeps a database of women's feet, and it leads straight to Lois.
24|2|A|Mother and daughter go on the run and see how far out of hand it has all gotten. Still, they agree that it has brought them closer.
24|2|A|Then they remember that peppermint mocha season comes right after pumpkin spice. With something new to look forward to, they give themselves up.
24|2|end|Lois and Meg are sentenced to community service. Quagmire is working beside them, because Joe told the other officers about his foot files.
24|3|open|It is Fleet Week at the Drunken Clam, and the guys meet the Navy SEAL who shot Osama bin Laden. He hints that the body drifted toward Quahog, and Peter smells a tourist attraction.
24|3|B|Brian explains internet memes to Stewie and warns him that they take no effort or originality. Stewie is addicted at once and starts posting his own.
24|3|A|Out at sea, Peter grumbles about Lois and wishes for a world with only men in it. Lightning hits the boat, and the guys wash up on an island where there is not one woman.
24|3|A|They think that Peter's wish came true, until Lois explains that they are on Fire Island. They have a great time until they learn that older, plainer men are expected to pay for everybody else.
24|3|B|Stewie's memes spread everywhere, and he gets a book deal for a novel that does nothing but explain jokes. Brian tries to tell the public how lazy it all is, and nobody listens.
24|3|B|Brian and Chris perform a "lobotomeme" to flush the memes out of Stewie's head. He seems to be cured.
24|3|A|Peter and his friends owe the islanders money and run for the ferry, riding a deer full of cocaine. He apologizes to Lois, but when she starts describing her dreams, he goes back with the $5,000.
24|3|end|Stewie lets the viewers in on a secret. The operation only partly worked, and he still loves memes.
24|4|A|Meg has a job selling chowder at Gillette Stadium, and Peter and the guys use it to get near Tom Brady, who is now an announcer. She throws them out, and Brady notices how well she knows football.
24|4|A|He hires her to feed him smart things to say on the air. Meg is thrilled and believes that the two of them have a real connection.
24|4|B|Stewie learns how old his bedroom furniture is, so Brian takes him to Ikea. They cannot pick just one room, so they move in and try a new one every day.
24|4|A|Meg overhears Brady say that he only wants her for what she knows. She plans her revenge for the Super Bowl, where she lures him into proposing.
24|4|B|Stewie passes the store off as his mansion and throws a dinner party. There is no water or gas, and guests who work out the truth end up tied and gagged in storage.
24|4|A|Brady admits how much he needed Meg's help, but he also announces that nobody in his house may eat cheese. They call off the wedding.
24|4|B|Stewie and Brian already have a group photo with their guests, so they decide that they can call the party off.
24|4|end|The missing guests are finally found in storage. Suspicion falls on Matt Lauer.
24|5|A|Peter turns his baseball cap backward to deal with a spider, and Lois finds it irresistible. At the worst moment, he calls out "Francis," and she thinks that he means his dead father.
24|5|A|He is really thinking of Frances, the pretty new waitress at the Clam. The guys tell him to keep that to himself, so he lets Lois believe that he is grieving.
24|5|A|Lois takes him to a therapist, Dr. Snelling, who gives him homework. He has to spend more time with his kids and write a letter to his father.
24|5|A|At his father's grave, Peter bursts into tears because his phone has died in the middle of a video of Frances. Lois takes it for a breakthrough and proudly brings the family to the Clam to celebrate.
24|5|A|There she meets the waitress and understands everything. She tells Peter not to come home, and his grand gesture with a boombox and a rude kite only makes things worse.
24|5|A|Peter moves in with Quagmire, who tells him to try honesty. He finally writes the letter to his father and promises in it to be a better dad than Francis was.
24|5|A|The letter wins Lois over. She admits that she has her own fantasies, and that hers are about Chris Hemsworth.
24|5|end|Frances has stopped coming to work, and there is a reason. Lois, Bonnie, and Donna kidnapped her and left her at a nursing school in Denver.
24|6|open|Stewie and Brian read direct messages from fans, the modern version of viewer mail. They present three stories based on what people asked for.
24|6|A|The first explains what happened to Chris's earring. As Frodo, he has to destroy it in the fires of Mount Doom, with Herbert, Peter, Quagmire, and Joe as his companions.
24|6|A|One by one, his friends drop out, and Stewie's Gollum goes along instead. At the volcano, Gollum gives his life to get rid of the earring, and he hates the music playing as he goes.
24|6|B|The second tells how the family came to Quahog. The pioneer Griffins grow tired of Oregon and take the famous trail the wrong way, through rivers and snow, losing one Meg after another.
24|6|B|An angel named Jerry clears the mountain pass after Peter prays. The Griffins reach Quahog, take a log cabin from the Native family who own it, and Peter goes to work on a whaling ship.
24|6|C|The third is a lost 1960s variety show hosted by Quagmire. He stumbles through songs and sketches and explains each of his own jokes, while Peter complains from off camera.
24|6|C|Quagmire's guests include Orson Welles, and he has to ask the crowd not to whistle at his niece. He signs off because the 1970s have come and will not need him.
24|6|end|Stewie tries to wrap things up, but the marching band from Quagmire's show comes through. He has to stand aside and let it pass.
24|7|A|Brian shows Stewie that he can smell what illness a person has. At Meg's birthday sleepover, he picks up some clothing that he thinks is Patty's, and his nose tells him that its owner has cancer.
24|7|A|The clothing is Meg's. Told that she may be dying, she names her last wish, a plate of trash can nachos at Chaz Inferno's in Florida, and Brian agrees to take her.
24|7|B|The sleepover gets Peter hooked on truth or dare. He plays with Lois, who quits when he asks how many men she has slept with, and he cannot let it go.
24|7|A|On the road, Dr. Hartman calls to tell Meg that she is healthy. She is having too much fun to stop, so she keeps the news from Brian.
24|7|B|To end the nagging, Lois takes a dare and rollerblades off Joe's roof toward the pool. She misses the water and breaks her leg.
24|7|A|The doctor calls Brian the next day, and he accuses Meg of being selfish. She admits that the nachos were never the point: she wanted time with one relative who did not make fun of her.
24|7|B|Peter says that he is sorry, and Lois decides to tell him after all. The answer is 60, and Peter faints.
24|7|B|Peter takes the number very hard. Lois calms him down with a kind lie about how well he compares with all the others.
24|8|open|The Quahog Playhouse is about to close, so Lois plans a fundraiser. The Griffins and their neighbors will put on three plays, one after another, in a single night.
24|8|A|First is To Kill a Mockingbird, with Peter as a lawyer called Fatticus Inch, defending Cleveland's Tom. The jury convicts an innocent man, and Black members of the audience sit in a very shaky balcony.
24|8|A|Brian, meanwhile, has lost patience with a real mockingbird that keeps making fun of him. He kills it, while its proud parents in the audience think that their son is acting.
24|8|B|Next is The Odd Couple, with Quagmire as tidy Felix and Peter as filthy Oscar. Peter uses the prop toilet for real, and Meg has to bring out the tongs.
24|8|B|Radios left over from the first play keep breaking in with baseball news. Oscar throws Felix out, and the balcony finally collapses, which delights Joe, who needs players for his wheelchair sports team.
24|8|C|Last is Hamlet, starring Chris, with Quagmire as the wicked uncle and Peter as the ghost. So much has gone wrong that Lois skips to the end, and Hamlet simply beats up his uncle.
24|8|end|Everybody takes a bow, and the playhouse is saved, but not by the money. Quahog has made it legal to misbehave in theaters, and even Shakespeare's ghost approves.
24|9|A|At a rally for migrants, Brian falls for Carmen, a Cuban American food vendor. Her date for the evening is deported, so she agrees to go out with Brian.
24|9|A|They go to the Quahog Havana Club, where the loud horns and the smoke give Brian a migraine, and he passes out. He wakes up with a Cuban accent and cannot get rid of it.
24|9|B|Peter and Lois have a lovely double date with a couple named Crystal and Clay. Then the neighbors warn Peter that the two of them are swingers.
24|9|A|Brian is afraid that Carmen will think he is mocking her. He goes to her cousin's wedding with a necklace that uses AI to change his voice, though it stops for commercials.
24|9|B|Peter and Lois are not interested, but they very much want to be asked. They flirt harder and harder, until Crystal and Clay say that they have no interest in them that way.
24|9|A|Stewie's chicken nuggets attract squirrels, which chew through the wires of the necklace. The accent comes out, the whole wedding is insulted, and Carmen's parents lead a bread fight.
24|9|A|Brian is knocked into a fountain and gets his own voice back. He has lost Carmen for good.
24|9|B|Peter and Lois argue about what they did wrong, and the argument turns passionate on Crystal and Clay's couch. Their hosts throw them out.
24|10|open|In this Old West spoof, outlaw Quiet Burp, played by Peter, and his gang are hired to guard Carter's rich Vivienne on a train. A masked bandit reaches through the window and takes his money.
24|10|A|With a $5,000 reward on offer, the gang rides to the town of Golden Stream. Burp falls in love there with the schoolteacher, Lucy, played by Lois.
24|10|B|Stewie and Brian play Kitt and Dog Holloway, an improv act that had to fire John Wilkes Booth. They bomb in Golden Stream, then fail at running a store and at panning for gold.
24|10|A|On their second date, Burp breaks wind, and Lucy pulls her scarf over her nose. He knows that covered face: she is the bandit.
24|10|A|Lucy explains that Vivienne got rich selling faulty bone saws to the army, and that she is giving the money to soldiers' families. Burp tells his gang, and they tie him up and go after the reward.
24|10|A|Sheriff West lets Burp and Lucy escape, with the gang and Vivienne close behind them.
24|10|B|Kitt and Dog are in the middle of an argument when they spot gold in a cliff. They blast it with dynamite, and the rockslide flattens everybody who was chasing Burp and Lucy.
24|10|end|Burp and Lucy get ready to marry. Kitt and Dog, who have no idea whom they saved, spend their gold on a nightclub.
24|11|A|Stewie goes to a costume party as Woody from Toy Story, and the boots make him much taller. He loves the feeling so much that he buys Uncle Sam stilts, and Brian soon gets a pair to keep up.
24|11|B|Peter rips his pants in church, and Lois scolds him while they shop for a new suit. To prove that women still want him, he joins a dating app with Quagmire's help.
24|11|B|Nobody responds to Peter's profile. Then he comes across Lois's, and he cannot confront her without admitting that he is on the app himself.
24|11|A|Two models, Sydney and Odette, are drawn to the towering pair and take them out clubbing. They promise even more if Stewie and Brian can pass an athletic test on the beach.
24|11|A|Stewie falls off his stilts into the water and nearly drowns. Brian throws off his own stilts, gives up the act, and saves him.
24|11|A|Brian confesses that he hated being the short one, and Stewie promises that they will always be best friends. The models leave them for another baby and dog with fake muscles.
24|11|B|Peter makes a fake profile with pictures of Chris's bus driver, and Lois agrees to a date. She explains that she only wanted to feel attractive, just as he did, and they promise to compliment each other more.
24|12|open|Peter, Joe, Cleveland, and Quagmire all have colonoscopies on the same day. They rent a cabin to get through the preparation together, and it has only one bathroom.
24|12|A|The others get clean results, but Dr. Hartman finds a 1980s G.I. Joe figure inside Peter. Cleveland looks it up and learns that it is worth $100,000.
24|12|B|Stewie's class visits an animal shelter with Brian as a helper, and a kitten starts to win him over. Then it startles him, and his instincts take over. He is sure that he has killed it.
24|12|B|Mayor Wild West announces that the kitten was his and swears to punish whoever took it. Stewie and Brian find a double among Elle Hitler's cats, and Brian attacks that one too.
24|12|A|Peter will not share the money, so his friends take him to court. Chris studies the very specific law that applies and wins the case for his dad.
24|12|A|At Chris Christie's auction house, Peter is about to be rich. He decides that no amount is worth losing his friends, and he swallows the toy.
24|12|B|Brian and Stewie confess to the mayor, who says that his cat was only playing dead and is perfectly fine. Brian's punishment is to be called a bad boy six times.
24|12|end|Quagmire wants to rent the same cabin next time, but the owner is furious at how they left it. Consuela arrives to clean, takes one look, and throws away the whole house.
24|13|A|Stewie is sad to be single until he announces that Rupert has proposed. Brian expects to be best man, but the honor goes to Chris, and Brian is told to carry the rings.
24|13|B|Peter and Lois stay in for date night and decide to film themselves in bed. They are ashamed of how it looks, and then Peter posts it to YouTube by accident.
24|13|A|Stewie treats Brian badly through all of the wedding planning. At the bachelor party, everybody has fun while Brian runs errands.
24|13|B|The video goes viral, and to the couple's surprise, people love it. Mayor Wild West gives them an NAACP Image Award for spreading a message about body positivity.
24|13|A|Brian refuses to go to the wedding until Chris tells him that he is being selfish. He shows up, and Stewie gets cold feet at the altar.
24|13|A|Stewie admits that the whole thing was a trick to make Brian jealous, because he wanted Brian to propose. Brian agrees to marry him for friendship's sake, but the courthouse will not allow it.
24|13|A|Chris does not want the deposit to go to waste, so he marries Elle, who was hired to play the harp. She is arrested.
24|13|end|Peter and Lois decide that it does not matter what anybody else thinks of them. They tell each other how much they are in love.
24|14|A|At a school fundraiser, Peter dips into Meg's college fund to buy a used saxophone. He sets out to learn the solo from "Careless Whisper" and drives everybody crazy.
24|14|A|The noise keeps Joe awake, so Quagmire gives him some powerful pills left over from his Navy days. Joe starts to walk in his sleep, on legs that do not work by day, and he is suddenly fun.
24|14|A|An expert tells Joe that the pills bring out a separate personality, one he cannot remember afterward. The sleeping version gets a name, Joey Goodtimes.
24|14|A|Joey throws wild parties and makes Bonnie very happy. Joe sees that everybody likes the other man better, and it hurts, but he keeps on taking the pills for their sake.
24|14|A|The guys take Joey golfing, and he wears them out completely. They realize that they miss the old Joe, mostly because having him around made them feel better about themselves.
24|14|A|They wake him up by asking one boring question after another until dull, dependable Joe comes back. He is happy to be wanted.
24|14|end|Joe has poured the rest of the pills into the last hole on the golf course. Two groundhogs who live underneath find them.
24|15|open|Stewie is on the phone with tech support about his broken time machine. Brian says that a history book works just as well, and he starts teaching a lesson that nobody asked for.
24|15|A|In the French Revolution, Chris is King Louis and Meg is Marie Antoinette. Their parties bankrupt France, they decide to tax the poor, and Brian's Robespierre and Stewie's Danton lead the people against them.
24|15|A|The rebels behead the royals and then cannot stop. Anybody who annoys them goes to the guillotine, and at last so do Danton and Robespierre.
24|15|B|In the Civil War, Peter's Lincoln puts Brian's General Grant in charge. He also bumps an actor named John Wilkes Booth, played by Stewie, from a show, and Booth gets his revenge after the war is won.
24|15|C|In World War II, Peter's Churchill begs Joe's Roosevelt for help and gets none until Pearl Harbor is bombed. Stewie plays Hitler, who is too busy fuming about the Von Trapp family to stop losing.
24|15|C|The dying Roosevelt tells Truman, played by Chris, to make peace with Japan. Truman takes it the wrong way and drops the bomb.
24|15|end|All along, the family has been guessing why Brian is teaching. He finally admits that it is community service, for a matter involving Jenna Ortega and some bedding.
25|0|open|Stewie is invited to a Halloween masquerade ball on a yacht, and he brings Brian. On the way in, they see a swimmer drowning and decide that a rescue would ruin their tuxedos.
25|0|A|A moment later, an SUV runs them both over. They wake up in Hell, where the Devil reads out a long list of the awful things they have done over the years.
25|0|A|The Devil shows them around, and they are appalled by the conditions. They complain about everything and then organize the other dead people into a union.
25|0|A|Worn out by their demands, the Devil quits and puts Stewie and Brian in charge. They try to keep everybody happy and find that the job is impossible.
25|0|A|They track down the Devil, who confesses that he never wanted the position. It used to be fun, he says, but now it is mostly paperwork.
25|0|A|Stewie reminds him that the fear of Hell is what keeps the world from falling apart. Feeling useful again, the Devil goes back to work.
25|0|end|Stewie and Brian get a second chance at life and return to the moment before they died. They leave the swimmer to drown again, but this time they look both ways before they cross.
25|0b|A|Peter, Cleveland, and Quagmire all want to play Santa at the Quahog Christmas Festival. Quagmire leaves at the mention of a background check, and Cleveland gets the job over a very bitter Peter.
25|0b|B|Lois is worried because Bonnie is having a Christmas party on the same day as hers. She forces Brian to sing for her guests, and he is so good that he saves the party.
25|0b|B|Brian discovers the secret of his new voice, which is chocolate cake caught in his throat. He keeps on eating it and takes one singing job after another.
25|0b|A|Peter tries to ruin Cleveland's big moment at the tree lighting, and both of them end up stuck in a chimney. Cleveland explains that Santa gave him hope as a boy, and he wanted to pass it on.
25|0b|B|Dr. Hartman warns Brian that people food could kill him. Jesus persuades him that risking his life for one more good show is an act of charity.
25|0b|A|Peter and Cleveland are finally rescued, only to find that the town has moved on without them. Elle Hitler is the new Santa, and Cleveland is not happy about it.
25|0b|B|Brian throws up all over the festival and very nearly dies. He says that he would do it again.
`;
