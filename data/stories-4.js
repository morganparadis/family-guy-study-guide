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
20|1|open|Lois hits Doug with her car while dropping Stewie off at daycare. To avoid a lawsuit, she agrees to have her eyes checked and to have a treehouse built for the boy.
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
20|3|A|Carrie leaves him, not because of the dogs, but because he lied to her. Quagmire admits that Brian had a point and still promises to get even with him.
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
20|8|open|Peter runs the monthly birthday parties at the brewery, and they have grown into full stage productions. A stern new boss, Preston Lloyd, takes over and bans them, because only productivity matters to him.
20|8|A|Peter goes underground. He finds a forgotten conference room and hosts secret birthday bashes there, with everything set up to vanish if the boss comes by.
20|8|B|Stewie plays a prank on Doug that gives him a bloody nose. It is his third strike, so his teacher walks him across the street for one day of detention at the elementary school.
20|8|A|Peter plugs in the giant guitar amp from Back to the Future, right next to Preston's office. The blast knocks everything off the boss's wall, and Peter is fired.
20|8|B|Stewie comes home acting like a hardened ex-convict, with a tattoo on his back. He torments Chris with a kiddie cartoon and threatens Rupert for never visiting him.
20|8|A|When Peter packs up his desk, Opie, Stella, and the others stand by him. Preston takes him back, reasoning that a worker this bad makes everybody else feel better about themselves.
20|8|B|Lois runs Stewie a bubble bath, and the tough guy melts away in seconds. Brian is still surprised to see the ink on his back.
20|8|end|Chris points out that nobody needs a birthday to put on a show. Peter and the family close with a rousing number about June.
20|9|open|In a black-and-white 1940s Quahog, Peter is private eye Mac Bookpro. He has just finished a case about Seamus's cheating wife when a glamorous stranger, played by Lois, walks in.
20|9|A|Her name is Heddy, and she wants him to find her missing daughter, a nun called Sister Megan. His questions around town lead him to a shady cardinal, played by Carter, and a pair of thugs who nearly beat him up.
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
20|14|B|At the last second, he hands the whole business to Gwendoline Christie. She was only passing through, because she was late for the Game of Thrones sketch.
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
20|16|open|Brian races to bark at a delivery man, falls, and breaks his arm. He is sent home with a bottle of strong painkillers.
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
20|19|B|The guys set a trap and bring down the bear, and inside the costume is Mayor West. He was testing them the whole time, and they passed.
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
21|4|end|Stewie realizes that even the crossbow compliments were fake, and he shoots Brian and Chris after all. One accidental look at Meg makes him turn the weapon on himself.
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
`;
