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
`;
