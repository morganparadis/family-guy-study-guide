// Every episode's story, beat by beat, in our own words: seasons 7 to 12.
// season|episode|open, A, B, C, or end|what happens
const STORIES_2_RAW = String.raw`
7|1|A|Looking for a copy of The God Delusion, Brian meets Carolyn, a fellow atheist after the same book. They hit it off at once and start dating.
7|1|A|Stewie warns Brian that he ruins every romance by going to bed too soon. Brian agrees to take things slowly, and proudly does so for three weeks.
7|1|A|The plan backfires. Carolyn decides that Brian only wants to be friends and starts seeing Cleveland, and Brian keeps stumbling on the happy couple all over town.
7|1|A|To pry them apart, Brian and Stewie visit Cleveland's ex-wife, Loretta. She regrets cheating on him with Quagmire and comes to beg Cleveland for another chance.
7|1|A|Cleveland was about to elope to Hawaii, so he asks his friends for advice. Peter and Lois say no to Loretta, while Brian sings her praises for his own selfish reasons.
7|1|A|Peter sends Quagmire to Loretta's hotel room to prove that she has not changed. She turns him down and hits him in the face with an iron.
7|1|A|Cleveland forgives Loretta but tells her that they both need to move on. Then he goes to see Carolyn and catches her with Quagmire.
7|1|end|Dumped by the same woman, Brian and Cleveland patch up their friendship. Cleveland admits that Carolyn left him with an embarrassing medical souvenir.
7|2|open|The Griffins eat at a 1950s diner, where Peter hears his favorite song, "Surfin' Bird," on the jukebox. The record is from the 1960s, so the strict owners let him have it.
7|2|A|Peter plays the song day and night and even spends thousands of dollars from the family savings on a television ad about it. Everyone at home is close to snapping.
7|2|A|Brian and Stewie sneak the record out while Peter sleeps and smash it. To be safe, they also buy up every copy at the local record store.
7|2|A|Peter storms into the shop for a replacement and recognizes the clerk as Jesus, who drops in on Earth about once a century for some quiet time.
7|2|A|Peter brings Jesus home to dinner, where he wins over the table by turning the food into dessert. Peter then talks him into announcing his return.
7|2|A|Jesus walks across a fountain to fetch Peter's dollar, and the crowd goes wild. Soon he is on talk shows and at Hollywood parties, with no time for Peter.
7|2|A|Fame goes to his head, and he is arrested after turning up in a daze in a celebrity's apartment. Peter bails him out, and Jesus admits he needs to grow up.
7|2|end|Before leaving, Jesus thanks Peter with a gift. It is a brand new copy of "Surfin' Bird," and the family's suffering starts all over again.
7|3|open|During an Oscars party at the Griffins' house, a desperate Mort runs into Stewie's room and mistakes his new time machine for a portable toilet. He vanishes into the past.
7|3|A|Stewie and Brian go after him and land in Warsaw. Mort is in a synagogue full of dead relatives, sure that he has reached Heaven.
7|3|A|Then they learn the date: September 1, 1939, the day the Nazis invade Poland. The return pad will not work, so they decide to get Mort safely to England.
7|3|A|Mort travels disguised as a Catholic priest until he is asked to give a dying soldier his last rites. His cover is blown, and the three flee by motorbike and stolen submarine.
7|3|A|In England, Stewie finds that the return pad is out of uranium. The only supply is in a Berlin laboratory, so they join the Royal Air Force and fight their way there by bomber.
7|3|A|Stewie dresses as Hitler, with Brian and Mort as officers, and they get the uranium. Then the real Hitler walks in, and they barely escape to the present.
7|3|end|They arrive just before Mort first ran upstairs. Stewie destroys the extra Mort and the machine, so the earlier Mort bursts in, finds no toilet, and has an accident.
7|4|open|After an awkward scene at the store where Chris works, Peter threatens to sue. The manager, Carl, buys him off with free gas for a year.
7|4|A|Peter burns through fuel on silly trips, so Lois suggests one to the Grand Canyon. The family leaves early in the morning and forgets Stewie at home.
7|4|B|Stewie wakes to an empty house and enjoys being his own boss. When Cleveland and Quagmire come to check on him, he takes them for burglars and uses tear gas.
7|4|A|The family notices that Stewie is missing at Ground Zero and heads back. Peter manages to wreck the car, then spends their last money on curtain rings.
7|4|B|Stewie keeps the two men chained in the basement in front of an endless television help channel. Once the food is gone, he has to find work at McBurgertown.
7|4|A|Stuck far from home, Lois lashes out at Peter for being stupid. She feels awful when he tells her that everybody else likes him the way he is.
7|4|B|Stewie loses his fast food job for taking leftovers. Hungry and alone, he admits to himself that he needs his family after all.
7|4|end|Brian finds the family a ride in a pickup truck, and Stewie is overjoyed to see them. Nobody remembers Cleveland and Quagmire, still chained up and reciting the help channel.
7|5|open|Inspired by Jackass, Peter and his friends film their own dangerous stunts. Peter tries to jump a lake, hits a tree, and drops into the water.
7|5|A|Brian swims out to save Peter but hurts his back, and Joe has to rescue them both. Lois points out that their dog is getting old.
7|5|A|Dreading the day he loses Brian, Peter brings home a spare. New Brian is young, helpful, and always cheerful, and the family adores him.
7|5|A|Ignored in his own home, Brian packs up and leaves. Stewie, who finds the new dog's sunny manner unbearable, begs him to return.
7|5|A|Brian refuses to come back while his replacement is there, so Stewie confronts New Brian. The dog smugly reveals that he has mistreated Rupert, Stewie's beloved teddy bear.
7|5|A|Stewie kills New Brian, puts the remains in the trash, and writes a fake goodbye note for the family to find.
7|5|end|The Griffins welcome the real Brian home as if nothing had happened. Upstairs, a shaken Stewie scrubs Rupert over and over in the shower.
7|6|open|Sent upstairs at the brewery with some reports, Peter discovers the luxurious executive bathroom. He decides that he will do anything to get a key.
7|6|A|To impress his boss, Angela, Peter blows up a rival's billboard and takes part of a children's hospital with it. She recommends him for a promotion anyway.
7|6|A|Human Resources finds that Peter never finished third grade. He has to go back to Mrs. Wilson's class, where he insults her and teases Omar, the best student.
7|6|B|Frank Sinatra Jr. returns to sing with Brian at the Quahog Cabana Club. The owner wants to sell, so the two buy the place and let Stewie redesign it.
7|6|B|Stewie turns the old club into a trendy nightspot called pLace. Frank and Brian feel out of touch at first, then throw themselves into the scene.
7|6|A|Mrs. Wilson says that Peter will pass if he does well in the spelling bee. Omar stumbles on "coagulate," and Peter wins with a word he knows by heart.
7|6|B|Andy Dick crashes the club, and all of the cool guests run for the door. Left with an empty room, Frank and Brian go back to singing together.
7|6|end|Peter returns to work to claim his bathroom key and is arrested for the hospital explosion instead. He gets one week in jail, out in time for the show's usual Sunday slot.
7|7|A|Joe is too worried about Bonnie's coming baby to spend time with his friends. Peter tries to hurry labor along by playing bad sitcoms near her belly.
7|7|A|Bonnie finally gives birth to a girl, Susie. Joe cannot pay the $20,000 hospital bill, so he borrows from a loan shark and is soon in deep trouble.
7|7|B|Stewie takes one look at baby Susie and falls madly in love. He writes her song after song, trying to find one good enough.
7|7|A|Peter and the guys ask Carter for help, but he would rather enjoy watching Joe suffer. Peter decides that they will simply rob his mansion.
7|7|B|Stewie's courtship peaks with a full music video, in which he sings Bryan Adams's big movie ballad to a baby who cannot even sit up.
7|7|A|The crew reaches Carter's vault, only to find Lois waiting for them. She persuades Joe that stealing is not the answer, and the heist is off.
7|7|end|At dinner, Stewie says he has moved on from Susie to Bryan Adams. Lois got the cash by telling Carter it was for a divorce lawyer, and she will not say whether she was joking.
7|8|open|Sent out for groceries, Peter comes home with a brain-damaged racehorse. He enters it in a race, where it goes berserk and causes $100,000 in damage.
7|8|A|The horse drops dead, and Peter gets rid of it by hurling it into Mort's pharmacy. Deep in debt, he signs up for paid medical experiments.
7|8|A|One test injects Peter with a gene that makes him gay. Lois is upset at first, then starts to enjoy a husband who shops, dresses well, and bakes.
7|8|A|The fun ends for Lois when Peter loses all interest in her. Just as she decides to make the best of it, he leaves her for a man named Scott.
7|8|A|Seeing Lois so miserable, Stewie and a reluctant Brian kidnap Peter and drop him at a camp that claims it can turn him straight.
7|8|A|When Scott comes looking for him, Brian confesses. Lois decides that Peter's happiness matters most, pulls him out of the camp, and sends him back to Scott.
7|8|end|The gene wears off at the worst possible moment, and Peter hurries home. Everyone agrees never to mention it, and then Mort throws the dead horse through their window.
7|9|open|A title card calls this a lost episode from March 2007, found in the Griffins' basement. It is set before O.J. Simpson's robbery arrest that September.
7|9|A|Peter is supposed to be watching Stewie but invites the guys over instead. Stewie gets stranded on the roof in a storm while trying to fix the satellite dish.
7|9|A|While looking for tools, Peter finds a winning raffle ticket from 1989, good for golf with any celebrity. He picks his boyhood hero, O.J. Simpson.
7|9|A|Peter has somehow never heard about the murder trial. His friends fill him in and hide a microphone on him, hoping that he can get a confession on the golf course.
7|9|A|The wire shorts out and gives him away. Simpson is so sad about never escaping suspicion that Peter declares him innocent and invites him home.
7|9|A|The family is uneasy, and word gets around. Peter throws a party so that Quahog can get to know his guest, but Mayor West arrives leading an angry mob.
7|9|A|Simpson quiets the crowd with a humble speech about how nobody is perfect. The whole town apologizes and gathers around to hug him.
7|9|end|Moments later he pulls a knife, kills three people, and runs, with the mob right behind. Peter quietly concedes that he was probably guilty after all.
7|10|open|Fox News starts broadcasting in high definition, and its glamorous star Rhonda Latimer suddenly shows every wrinkle. She is fired, which leaves a reporting job open.
7|10|A|Lois auditions and gets the job, brushing off Brian's warnings about the network's politics. Her first assignment is a hit piece about the private life of Michael Moore.
7|10|B|Now that Lois works at Fox, Peter sees his chance to sell a cartoon. He, Chris, and Meg start creating Handi-Quacks, a show about three disabled ducks.
7|10|A|Watching Moore's house, Lois sees Rush Limbaugh come out and assumes the two are a couple. Fox kills the story to protect Limbaugh, and she admits that Brian was right.
7|10|B|Meg offers sensible ideas, so Peter fires her and keeps Chris, whose ideas are nonsense. The guys lend their voices to a very crude pilot.
7|10|A|Lois and Brian go after the story on their own and burst into the bedroom. Both men turn out to be Fred Savage, who has been playing famous people in bodysuits to keep acting.
7|10|B|The head of Fox loves Handi-Quacks and wants just one change: a plum for a nose instead of a tomato. Peter walks out over it, even after being offered full control.
7|10|end|The Griffins sit down to watch Fred Savage's new sitcom. Lois mentions that she is no longer a reporter and does not bother to explain why.
7|11|open|The Griffins attend Quahog's Star Trek convention. Peter pushes Meg into a photo with a man he thinks is in an alien costume, but the man really has the mumps.
7|11|B|Stewie never gets to put a question to the cast of The Next Generation. Furious, he builds a working transporter and beams them all into his bedroom.
7|11|A|Sick in bed with the mumps, Meg watches Kirk Cameron on television and becomes a born-again Christian. She is horrified to learn that Brian is an atheist.
7|11|A|When Brian will not convert, Meg tells the whole town. He becomes the most hated resident of Quahog, and no bar or store will sell him a drink.
7|11|B|Stewie kills Denise Crosby to show he means business, then takes the others to McDonald's, bowling, and a carnival. They bicker so much that he sends them home, his love of the show ruined.
7|11|A|Desperate for alcohol, Brian pretends to find God. Meg is thrilled and takes him to a book burning, where science books and even a children's logic primer go into the fire.
7|11|A|Brian drops the act and asks Meg why a loving God would give her such a hard life. She gives in, and he tells her to look for answers inside herself.
7|11|end|The view pulls back from Brian and Meg, out past the stars, to show that their whole universe sits in a lampshade. The bedroom belongs to a live-action Adam West and Rob Lowe.
7|12|open|Quagmire adopts a stray cat, James, and forgets about his friends. While he is away buying it a birthday present, the guys decide to shave the cat as a prank.
7|12|A|Peter accidentally kills the cat and drives off with Brian to hide the body. The police ignore all the blood but arrest Brian for a little marijuana.
7|12|A|On probation, Brian tries to pass a drug test with Stewie's urine, and Lois catches him. He decides that the law should change instead of him.
7|12|A|With Stewie's help, Brian puts on a huge musical number that wins over the town. Mayor West makes marijuana legal, and Quahog becomes calmer and more productive.
7|12|A|Carter's timber business starts losing money to hemp. He hires Peter to turn people against the drug, but their dull campaign gets nowhere without Brian's passion.
7|12|A|Carter finds Brian's price and offers to publish his novel, Faster Than the Speed of Love. Brian gives in and performs against marijuana, which is banned again.
7|12|A|Critics tear the novel apart, and it does not sell one copy. Brian has given up his principles for a pile of books that Stewie uses as a fort.
7|12|end|Quagmire comes by offering $50 for news of his missing cat. Peter takes the money, calmly says that he killed it, and shuts the door.
7|13|open|At a backyard barbecue, Stewie fights with Joe's baby daughter, Susie, over a doll. She beats him up, and Peter is ashamed for him.
7|13|A|Peter takes Stewie to the gym to toughen up. When the weights prove too heavy, a trainer suggests steroids, and Peter gives the baby an injection.
7|13|B|Connie D'Amico has dated almost every popular boy at school and needs a fresh idea. She decides that going out with a nobody will boost her image and picks Chris.
7|13|A|Stewie swells into a mountain of muscle with a nasty temper. The family is frightened of him, and he bullies Brian most of all.
7|13|B|Chris is so sweet that Connie really falls for him. His new popularity makes him shallow, though, and he snubs Meg and cheats on Connie with two girls at his own party.
7|13|B|Now an outcast, Connie turns to Meg, who agrees to help after Chris hits her with a javelin. They show the school an embarrassing video of him dancing, and his fame is over.
7|13|A|The drugs wear off, and Stewie's muscles turn to loose, sagging skin. With Brian coming to get even, he jumps out the window and glides away on it.
7|13|end|Back at the bottom of the social ladder, Chris apologizes to Meg. She asks what being popular was like, and he tells her all about it.
7|14|A|Brian learns that his ex-girlfriend Jillian is marrying Derek. Peter will walk her down the aisle, and everyone in the family is invited except Brian.
7|14|A|Stewie brings Brian to dinner with the couple. Derek speaks several languages, plays sports, and is maddeningly nice, so Brian goes off to a bar to get very drunk.
7|14|A|He wakes up beside Lauren Conrad from The Hills. Stewie is thrilled and leaks the news online, and the press has a wonderful time with the odd couple.
7|14|A|Brian is about to end it when he finds that Lauren is brilliant and only plays dumb for the public. Soon he is the one who cannot keep up.
7|14|A|Lauren sees that Brian is still in love with Jillian. Stewie dresses up as his date, Desiree, to make Jillian jealous, but only gets attention for himself.
7|14|A|Encouraged by Lauren, Brian interrupts the wedding and declares his love. Jillian kindly tells him that he had his chance and that they both have to move on.
7|14|end|Brian watches the newlyweds dance. Stewie reminds him that he still has Lauren, but Brian confesses that she will not speak to him because he gave her worms.
7|15|open|Lois says that Peter watches too much television and should read. He picks out three stories by Stephen King and tells them to us with his neighbors in the main parts.
7|15|A|In Stand by Me, young Peter, Quagmire, Cleveland, and Joe follow the railroad tracks to find a dead body. A train on a bridge costs Joe the use of his legs.
7|15|A|The body is Meg. Mayor West's gang wants the credit for finding it, and Peter scares them off with a gun before realizing they can just come back tomorrow, so he gives it up.
7|15|B|In Misery, Brian is a children's author who crashes in a snowstorm. His biggest fan, Stewie, takes him in, then learns that he has killed off Snuggly Jeff.
7|15|B|Stewie holds him captive until he writes a new book that brings Snuggly Jeff back. Sheriff Joe comes to help and is shot, and the author's own fate is left hanging.
7|15|C|In The Shawshank Redemption, Peter is a new prisoner who befriends Cleveland and asks for a rock hammer. Carter, the crooked warden, sells the figurines he carves.
7|15|C|Thrown into solitary for playing a pop record to the whole prison, Peter decides to leave. Carter tears down a David Cassidy poster and finds the tunnel behind it.
7|15|end|Cleveland gets parole and finds Peter's note but cannot remember the name of the Mexican town. Peter waits on the beach for a friend who never comes.
7|16|open|Cleveland introduces the guys to his Jamaican cousin, Madame Claude, a psychic who sees past lives. Joe was an octopus, and Quagmire was Jack the Ripper.
7|16|A|She reads Peter's palm and sees that he was Griffin Peterson, the true founder of Quahog. In 17th-century England, Griffin is about to marry Lady Redbush, who looks like Lois.
7|16|A|King Stewart, a royal Stewie, wants her for himself. He has Griffin kidnapped on his wedding day and shipped to the New World, then tells her that he is dead and marries her.
7|16|A|Griffin makes friends with fellow exiles on the ship and founds the colony of Quahog. He even takes a new wife, who looks like Meg and gets on his nerves.
7|16|A|Trapped in a loveless marriage, Lady Redbush learns from the court jester that Griffin is alive. They sail to Quahog together, and Griffin ends his second marriage with a gun.
7|16|A|Six months later the king notices that his queen is gone and invades. He and Griffin each take a hostage, get nowhere, and agree to settle things with a talent show.
7|16|A|The king tells jokes stolen from his jester. Griffin and his friends answer with a loud, futuristic rock number and win both the lady and the town.
7|16|end|King Stewart sails home, and Griffin and Lady Redbush live happily into what passed for old age. Back in the present, the guys return to watching television.
8|1|open|At Quahog's Clam Day fair, Stewie wins with a prize pig. He tells Brian that it came from a parallel universe and shows off the remote control that took him there.
8|1|A|Their first stop is a Quahog where Christianity never existed, so science is a thousand years ahead. Dazzled by its cures and flying cars, Brian wants to see more.
8|1|A|They race through one odd world after another: frozen, two-headed, pixelated, and a cheerful Disney version that turns violent the moment Mort walks in.
8|1|A|Brian gets tired of the trip and asks to go home. Stewie finally admits that he has just been pressing buttons and has no idea how to get back.
8|1|A|They land in a world where dogs run everything and people are pets. Stewie works out the way home, but Brian loves it there, and they break the remote fighting over it.
8|1|A|They ask the dog Griffins for help, and that family's Stewie has a remote of his own. Before he can fetch it, our Stewie bites the dog Peter and is sent to the pound.
8|1|A|Both Brians and the dog Stewie break him out just before he is put down. The remote opens a portal, and Brian and Stewie finally head home.
8|1|end|The dog family's pet, a human Brian, jumps through at the last second, dreaming of a world run by people. He takes a few happy steps and is hit by a car.
8|2|open|Peter falls for a cardboard cutout of Kathy Ireland and brings her home as his new love. After finding her in Chris's room, he tears her apart and buries her in the yard.
8|2|A|Peter makes up with Lois and notices a lump in her breast. The test comes back clear, but her medical records hold a surprise: her mother is Jewish.
8|2|A|Barbara confirms it, and Carter admits that he hid the truth to get into the country club. Peter is more excited than anyone and becomes loudly, exhaustingly devout.
8|2|A|The ghost of Francis, Peter's stern Catholic father, warns him that he is going to Hell. Terrified, Peter flips completely and turns against his wife's new faith.
8|2|A|Barbara tells Lois not to let a husband bury who she is, as she did. Lois plans a Passover Seder for the family, over Peter's objections.
8|2|A|Determined to have Easter instead, Peter staggers into the dinner drunk in a bunny suit and does his best to ruin it.
8|2|end|Jesus appears, reminds Peter that he is Jewish himself, and tells him to treat people kindly. Asked which religion is right, he says none of them, which delights Brian.
8|3|open|Losing a race for the bathroom, Peter starts using the one in Cleveland's empty house. That ends when two new neighbors rent the place: Chevy Chase and Dan Aykroyd.
8|3|A|Brian and Stewie snoop next door and find a secret base under the house. President Reagan loved the actors' movie Spies Like Us so much that he made them real spies.
8|3|B|Peter bores the famous guests with his John Wayne impression. Certain that he is a natural, he joins an improv group with Quagmire and Joe.
8|3|A|The actors are hunting a Soviet sleeper agent in Quahog. They go to warn Mayor West, accidentally say the trigger phrase, and discover that he is the agent.
8|3|B|Quagmire tries to teach the art of improv, but Peter answers every scene with John Wayne. The audience loves it, and Quagmire, furious, stops the show.
8|3|A|The spies trail West to Russia and are promptly arrested. Vladimir Putin, embarrassed by the old plan, gives them a ride to stop the mayor.
8|3|A|They arrive just as West launches a nuclear missile at America. Aykroyd takes over its controls and sets off the warhead harmlessly in space, and the leftovers smash Cleveland's new house in Virginia.
8|3|end|Safe on the couch, Brian and Stewie repeat the trigger phrase, and Meg snaps to attention as another sleeper agent. Even her Soviet contact tells her to shut up.
8|4|open|Peter picks up Road House at a video store's closing sale and starts kicking everything around him. He tries it while driving and crashes into a young woman's car.
8|4|A|Brian gets a date with the driver, Nicole, but she has gone out with someone else when he arrives. He starts talking to her mother, Rita, and likes her even more.
8|4|A|After weeks of secret dating, the couple is caught sneaking out of the Griffins' house. The family has a field day with jokes about Rita's age.
8|4|A|Brian invites Rita to dinner to prove them wrong. They badger her until she tearfully says that she is 50, and Brian follows her out and proposes.
8|4|A|Ashamed of themselves, the Griffins give the couple their blessing. Then Rita breaks her hip during a romantic evening, and Brian becomes her full-time nurse.
8|4|A|Sent out for her medicine, Brian spots a group of young women heading into a bar. He follows them in and cheats on Rita.
8|4|end|Brian realizes that he loves Rita and confesses. She calls off the wedding, not because she is too old for him but because he is too immature for her.
8|5|open|Chris fails a test and blames the Evil Monkey in his closet. Nobody believes him, so he sets up a camera and finally catches the creature in a trap baited with food.
8|5|A|The monkey turns out to be polite and heartbroken. He moved into the closet after his wife cheated on him, and all that pointing and shaking was a health problem.
8|5|B|Stewie is desperate to see Miley Cyrus in concert, but it is sold out. He blackmails Brian into helping, and they sneak backstage and charm her with a lie about his head.
8|5|A|The monkey helps Chris write a book report that earns a passing grade. Chris realizes that his closet monster gives him more attention than his father does, and Peter gets jealous.
8|5|B|Stewie and Miley become close friends until he notices her making his phone act up. He and Brian spy on her and learn that she is a robot built by Disney.
8|5|B|Brian has selfish reasons for wanting her reprogrammed, and Stewie gives it a try. Miley goes haywire and tears through Quahog, tossing cars and smashing buildings.
8|5|A|Peter and Chris are just making peace when Miley grabs the monkey and climbs a skyscraper. Peter and Quagmire shoot her down from a biplane, and Peter catches the falling monkey.
8|5|end|With father and son on good terms, the monkey says goodbye. He moves into the closet of Tom Tucker's son, Jake, where another family needs his help.
8|6|open|Peter buys a ham radio at Quagmire's garage sale and thinks he has reached the ghost of Ronald Reagan. When it is only an impressionist, he marches over for a refund.
8|6|A|In the middle of the argument, the two men notice a baby in a basket on Quagmire's doorstep. She is his daughter, and he names her Anna Lee.
8|6|B|Tired of doing his own chores, Stewie clones himself a dim, obedient servant. Brian is so impressed that he asks for a copy of himself, too.
8|6|A|Quagmire tries to be a father, but Anna Lee's crying ruins one date after another. He decides to give her up for adoption.
8|6|B|Stewie lets his clone do the work, so Brian's double comes out even dumber. It cannot manage the simplest errand.
8|6|A|Quagmire cannot stop thinking about his little girl, and his friends go with him to get her back. Then he sees how happy she is with her new parents.
8|6|B|The badly made clones start to fall apart and dissolve into puddles. Brian finds himself oddly tempted to lick up what is left.
8|6|end|Quagmire decides that the kindest thing is to leave Anna Lee where she is loved. He says a quiet goodbye and goes home without her.
8|7|open|With Cleveland gone to Virginia, Peter, Quagmire, and Joe hold interviews for a new friend. Jerome wins them over with his skill at darts.
8|7|A|Peter introduces Jerome to Lois and learns that they once dated. Drunk and jealous, he throws a bottle through Jerome's window and accidentally burns the house down.
8|7|A|Jerome swears revenge on whoever did it, without suspecting Peter. Peter's guilt gets worse when Lois invites their homeless friend to move in.
8|7|B|Brian asks to be the fourth man himself, and Peter tells him that Quagmire cannot stand him. His attempt to fix things only insults Quagmire's sister.
8|7|B|Brian tricks Quagmire into dinner by hinting that Cheryl Tiegs will be there. He asks what he has done wrong, and Quagmire answers with a long, furious list of everything he hates about him.
8|7|A|Peter's jealousy boils over, and he throws Jerome out. Lois then shows him the present that Jerome had bought for him, and he goes to say that he is sorry.
8|7|A|Jerome forgives him, and they are friends again. He also mentions that he slept with Meg, and Peter hardly blinks.
8|7|end|Brian comes home crushed by Quagmire's speech. Stewie tells him that he only needs to like himself, admits to being a fan, and lets him sleep in his room.
8|8|open|Brian is thrilled when a literary society invites him to be honored for his novel. He arrives to find that he misunderstood what the group meant by "special."
8|8|A|He drowns his sorrows, drives home drunk, and kills a dog on the road. He buries it in secret, but Stewie saw everything and enjoys making him squirm.
8|8|B|Quagmire spills Kool-Aid in the Griffins' kitchen and lets Peter take the blame. Sick of scrubbing, Lois hires a maid named Consuela.
8|8|A|Unable to stand the guilt, Brian confesses. Joe and the family just laugh, since nobody thinks that killing a dog is a crime.
8|8|B|Consuela does things her own way and will not go home at night. Peter and Lois offer her money to leave, and she keeps the cash and stays.
8|8|A|Brian starts a movement for animal rights, but Quahog loves its meat too much. After he mentions that some people eat dogs, the crowd chases him to find out how he tastes.
8|8|B|Peter finally knocks Consuela out with chloroform. He leaves her in a basket on Joe's porch, like an abandoned baby.
8|8|end|To cheer Brian up, Stewie fakes his death with a stray dog and a liquor store fire. Brian sees how deeply the family mourns him and decides to let them cry a bit longer.
8|9|open|On the Pewterschmidts' yacht, Peter brings up his bachelor party and learns that Carter never had one. Back in Quahog, he takes him to a strip club to make up for it.
8|9|A|The excitement gives Carter a heart attack, and he falls into a coma. Even Dr. House, television's great medical genius, cannot wake him.
8|9|A|Carter's will puts Lois in charge of Pewterschmidt Industries. Inspired by the doctor's disregard for rules, Peter takes over the company instead.
8|9|A|Peter fires the whole board of directors and brings in his friends. Under him, a serious business starts to turn out ridiculous products.
8|9|A|Carter wakes up and demands his company back. Peter refuses and gives him work as a janitor, enjoying every humiliation he can think up for his father-in-law.
8|9|A|Carter and Lois plan to scare Peter out with a fake swamp monster. The trouble is that a second one appears, and it chases them, too.
8|9|A|Peter signs the company away in terror. The extra monster is unmasked as Dr. House, who has been helping with the scare.
8|9|end|Peter is sad to lose the job until Lois tells him that he gets to keep the corporate jet. He jumps for joy in a freeze-frame and then really is stuck in the air.
8|10|open|The Griffins see an ad for Family Feud auditions, try out, and make it all the way to the final round.
8|10|A|Peter gets into a fight with host Richard Dawson over the prize money and hits his head on a podium. He wakes up with no memory of his family or his life.
8|10|A|Lois patiently reintroduces him to the children, his friends, and even his silverware. When she reaches married life, he likes that lesson best.
8|10|A|With no memory of his wedding vows, Peter decides that he is free to see other women. He brings one home to bed, so Lois takes the children and moves to a cheap apartment.
8|10|A|Quagmire sees the chance he has waited for and goes to comfort Lois. Lonely and hurt, she begins to give in.
8|10|A|Brian rushes home to warn Peter, only to learn that a fight with the Giant Chicken has knocked his memory back into place. Peter runs to save his marriage.
8|10|A|Lois tells Quagmire that she trusts him, and his conscience stops him cold. Peter bursts in and tells Lois that he wants to spend the rest of his life with her.
8|10|end|The happy couple walks home together. Left behind, Quagmire tries more and more extreme medical equipment to fix the problem that ruined his big night.
8|11|open|Quahog is hosting a rodeo, and Peter signs up. He practices roping and riding on Meg and Chris, then lasts only a moment on a real bull, which gives him a terrible time.
8|11|A|Brian is hired to write a magazine article about a typical teenage girl. He and Stewie follow Meg and find out that her boyfriend, Luke, is a prison pen pal.
8|11|A|Brian tells Peter and Lois, who forbid Meg to see Luke. He escapes during a riot and hides in her bedroom, and Brian walks in to apologize and finds him.
8|11|A|Peter works out who the stranger is by reading the episode's own plot in TV Guide. He calls Joe, who arrests Luke for escaping and Meg for hiding him.
8|11|A|Three months later, Meg comes home from prison as a hardened thug. She beats up Peter, frightens the whole house, and pays her family back for years of cruelty.
8|11|A|At school, she flattens Connie and the popular crowd with a sack of soda cans and is suspended. She decides to steal enough money to start a new life.
8|11|A|Meg forces Brian at gunpoint to drive her to rob Mort's pharmacy. He shows her his finished article, which calls her sweeter and kinder than the average girl.
8|11|end|Touched that somebody noticed, Meg gives up crime and goes home as her old self. She closes with a weak joke about Wesley Snipes, and Peter is not impressed.
8|12|open|On a family hike, Chris and Stewie wander after a butterfly and get lost in the woods. They are missing for days with almost nothing to eat.
8|12|A|Frantic, Lois consults a psychic, who promises that the boys are safe. Bruce finds them soon after, and Lois is completely hooked on fortune-telling.
8|12|B|While they were lost, Chris promised himself that he would ask out Ellen, a classmate with Down syndrome. Stewie coaches him and dresses him up in a big musical number.
8|12|A|Brian wants to prove that psychics are frauds, so he has Peter do a fake reading in the park. It goes so well that Peter believes he has real powers.
8|12|A|Peter opens a psychic business and performs onstage. Then Joe comes to him for real help: a man has been strapped to a bomb, and time is running out.
8|12|B|Chris expects Ellen to be sweet and grateful, but she is bossy and rude. He admits that he believed a stereotype, and she sends him home.
8|12|A|Peter stalls with pointless questions and an old comedy routine about the victim's name until the bomb goes off. Only then does he admit that he is not psychic.
8|12|end|Stewie tells Chris to be proud that he kept his word and asked the girl out, even if the date was a disaster.
8|13|open|Brian catches Stewie watching Jolly Farm Revue, the British show he once swore off. An American version is holding auditions, but the only part left is for a girl.
8|13|A|Stewie puts on a dress and a wig, calls himself Karina, and wins the part with a made-up sob story. On set, he falls for a castmate named Julie.
8|13|B|Peter spots a gray hair on Lois and keeps teasing her about getting old. Then Meg brings home Anthony, a boyfriend so normal that nobody can believe it.
8|13|A|Julie's awful boyfriend, Randall, is also on the show and does not like Karina. Julie and "Karina" grow close anyway, and at a sleepover they become best friends.
8|13|B|Feeling old and unwanted, Lois flirts with Anthony and kisses him on the couch. Meg catches them and scares her mother off by yanking out a tooth.
8|13|A|Julie says that she wishes Karina were a boy. During a live taping, Stewie pulls off the wig and tells everybody the truth.
8|13|B|Lois confronts Peter about his insults. He confesses that he is the one afraid of aging, and that he worries she could find someone better, so she forgives him.
8|13|end|Julie's shocked mother takes her away before Stewie can say goodbye. He has lost the job and the girl, so he settles for ice cream with Brian.
8|14|open|At Stewie's preschool play, he freezes onstage and wets himself. Peter films it, then notices Richard Dreyfuss in the audience and pesters him on camera instead.
8|14|A|Peter sells the Dreyfuss tape and becomes a pushy celebrity photographer. He bothers the town's news team until Ollie Williams smashes his camera and glasses.
8|14|A|He goes to work in contact lenses, and his boss, Angela, suddenly finds him irresistible. She starts making demands that have nothing to do with beer.
8|14|A|Angela orders Peter to her house, and he is afraid of losing his job. He smuggles Quagmire in under his clothes to take his place, but even Quagmire backs out.
8|14|A|Peter turns Angela down and is fired. While he drinks, Robert Mitchum speaks to him out of an old movie and tells him to stand up for himself.
8|14|A|Peter goes to confront Angela and finds her trying to end her life in the garage. He revives her, and she confesses that she has been lonely for ten years.
8|14|A|To give her hope, Peter returns as an English gentleman named Reginald Knickerbocker and takes her to dinner. She sees through the disguise but feels better and rehires him.
8|14|end|At the Clam, Peter reveals that he paid Mort to handle the romantic part of the evening. Then he remembers that Mort is still inside his clothes.
8|15|open|Stewie jams a toy spaceship into Peter's ear, so Peter throws Rupert into the basement. Going after his bear, Stewie finds a forgotten television script that Brian wrote.
8|15|A|Lois reads What I Learned on Jefferson Street and loves it. She urges Brian to pitch the drama to the network, and CBS says yes.
8|15|B|Meg chases Chris for reading her diary, and they knock Stewie down the stairs. He is out cold with a bad head wound, so they cover it with a hat.
8|15|A|Elijah Wood reads well for the lead, but the producers bring in James Woods, who plays it for laughs. The executives prefer him.
8|15|B|Peter discovers the secret and helps to hide it, since he has knocked out the children many times himself. Then a raccoon bites Stewie's head and makes matters worse.
8|15|A|Brian's serious drama becomes Class Holes, a silly sitcom with a chimpanzee. He is told to go along or be fired, and Lois is ashamed of him for giving in.
8|15|B|Peter throws the unconscious Stewie behind Lois's car as she backs out, so she thinks that she hit him. Months later, Stewie walks in with his head bandaged.
8|15|end|Brian stands up to the producers and quits. Lois praises his integrity, and then Peter's own show, Bigger Jaws, comes on the television.
8|16|open|The news reports that Stephen Hawking has found a black hole, but the Griffins do not notice. Peter is too busy bragging that he has been picked for jury duty.
8|16|A|Learning that everyone gets jury duty, Peter does all he can to be thrown out of court, including a performance of "Surfin' Bird."
8|16|A|The news then announces that the black hole will swallow Earth within a day. Quahog panics, and people rush to do everything that they never dared to do.
8|16|A|As the final seconds tick away, Peter tells Lois that he loves her but cannot stand being around his children. Then the news team reveals that it was all an April Fools' joke.
8|16|A|The world is still here, and so are three very hurt children. Peter claims that he was kidding, but Meg, Chris, and Stewie stop speaking to him.
8|16|A|He tries to take an interest in each child, with terrible ideas about how to do it. He ends up high and crashes through walls and the roof.
8|16|A|A heartfelt speech does not work either, so Peter buys the children an Xbox 360. They forgive him at once and call him the best father ever.
8|16|end|Meg asks for a turn on the new Xbox, but Peter is busy playing Call of Duty online. Quagmire and Joe tell him how bad he is at it.
8|17|open|Brian takes Stewie along to the bank to visit his safe deposit box. They are still inside the vault when the door closes for the weekend.
8|17|A|Stewie has a phone with enough battery for one call, and he wastes it on a clothing store. Brian loses his temper, hits him, and makes him cry.
8|17|A|There is nothing to clean Stewie up with after a diaper disaster. Threats, tears, and guilt push Brian into helping in the most disgusting way possible.
8|17|A|They open a bottle of scotch from Brian's box and get drunk. Brian pierces Stewie's ear and confesses that he voted for John McCain.
8|17|A|Stewie says that Brian has no purpose in life, and the insults turn cruel. A gun from the box goes off, and they dive under a table as the bullet bounces around the vault.
8|17|A|Sober again, Stewie asks why a gun control supporter owns a gun. Brian admits that he keeps it, and the scotch, in case he ever decides to end his life.
8|17|A|Shaken, Stewie tells him that he is the only person he truly cares about. He says that making somebody else happy may be purpose enough.
8|17|end|Brian reads David Copperfield aloud until Stewie falls asleep. In the morning the vault opens, and he quietly carries him out.
8|18|open|Quagmire's father, Dan, a decorated Navy officer, comes to visit. Peter and Joe expect another ladies' man and are surprised by his gentle, delicate manner.
8|18|A|Peter jokes about Dan, so Quagmire invites him and Lois to a Navy ball to see how respected his father is. The sailors' praise only makes Quagmire wonder.
8|18|A|Quagmire asks his father directly. Dan explains that she is a transgender woman and has come to Quahog for surgery, and she comes out of the hospital as Ida.
8|18|A|At dinner, the Griffins ask Ida endless questions, and Quagmire storms out. He tells her that he does not know whether he can handle this, and she leaves for a hotel.
8|18|A|Brian, who has been away at a web series seminar, stops at that same hotel for a drink. He meets a charming woman named Ida, and they spend the night together.
8|18|A|Brian shows off her picture, and Peter and Lois howl with laughter. When Stewie fills in the missing details, Brian is sick for half a minute straight.
8|18|A|Quagmire and Ida apologize and make peace. She happily tells him that she has met somebody, and his good mood ends when he hears that it is Brian.
8|18|end|Quagmire charges into the Griffins' house and gives Brian a savage beating. Battered on the floor, Brian still gets in one last taunt about Ida before slamming the door.
8|19|open|Chris is suspended for repeating a filthy joke that he heard from Quagmire. When Peter hears it, he laughs so hard that he soils himself.
8|19|A|Quagmire and Joe keep repeating the punch line to make it happen again. Peter wonders who thinks up jokes like that, and the friends decide to find the source.
8|19|A|The trail runs through half of Quahog to a bar in Virginia. They tell Bonnie and Lois that they are driving to Maine and head south instead.
8|19|A|The bartender in Stoolbend got the joke from Cleveland, who joins the hunt. He heard it from a Washington bellhop named Sal, who runs when they ask about it.
8|19|A|After a car full of gunmen attacks them, men in black suits knock them out. They wake up on a remote island with a great stone temple.
8|19|A|Inside, a secret society of the world's finest minds is writing dirty jokes. Its Dean says that the guys know too much and can never leave.
8|19|A|Peter jabs Cleveland with a pencil to trick the guard, and they break out. A dying writer drops what he calls the greatest joke ever, and Peter grabs it as a candle burns the place down.
8|19|end|Flying home, Peter reads out the world's greatest joke, and it is a playground rhyme about a chicken. Cleveland answers by stabbing him back with the pencil.
8|20|open|The power goes out at the Griffins' house again. With no television, Peter picks up where he left off and tells the story of The Empire Strikes Back.
8|20|A|On icy Hoth, Luke, played by Chris, is grabbed by a Cookie Monster wampa. Peter's Han Solo rescues him, and Herbert's ghostly Obi-Wan sends him to find Yoda.
8|20|A|Stewie's Darth Vader attacks the Rebel base. Han flees with Lois's Princess Leia, Brian's Chewbacca, and Quagmire's C-3PO, and hides in a cave that is really a giant space slug, Meg.
8|20|A|Luke crashes on a swamp planet and trains with Yoda, played by Carl from the Mini-Mart. The lessons involve a lot of movie talk and a workout montage straight from Rocky IV.
8|20|A|Vader hires bounty hunters to catch Luke's friends as bait. The Giant Chicken, playing Boba Fett, tracks them to Cloud City, where Mort's Lando turns them in.
8|20|A|Vader tortures Han with a Paula Cole song, then has him frozen in carbonite. Lando changes sides and frees the others, but Boba Fett flies off with Han.
8|20|A|Luke leaves his training early to save everyone and duels Vader. He loses a hand, learns that Vader is his father, and drops down an air shaft until Leia rescues him.
8|20|end|Luke gets a new hand and complains that the story has no real ending. When the lights come back on, Peter picks on Chris about Seth Green's work until he storms off.
8|0|open|At her college reunion, Lois runs into her old roommate Naomi, with whom she once had a romance. Naomi asks to come over and discuss something important.
8|0|A|Peter assumes that a wild night is planned and tries one seductive costume after another. In fact, Naomi and her husband, Dale, cannot have a baby and want Lois to carry one.
8|0|A|Lois says yes, and Dr. Hartman performs the procedure in his usual strange way. Peter hates the idea and tries underhanded tricks to end the pregnancy.
8|0|A|Lois is standing firm when the news reports that Naomi and Dale have died in a car crash. Now she is pregnant with no parents waiting for the child.
8|0|A|She and Peter visit a family planning center and agree on an abortion. Outside, a protester shows Peter a video that turns him against the idea.
8|0|A|At home, the two switch sides and argue it out. Lois says that the choice is hers, and at last they sit down to talk about it calmly.
8|0|end|At dinner, Lois speaks warmly about the newest member of the Griffin family. After a pause, Peter turns to the viewers and says that they went through with the abortion.
`;
