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
7|4|open|After an awkward scene at the store where Chris works, Peter threatens to sue. The manager, Carl, buys him off with free gas.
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
7|11|A|Sick in bed with the mumps, Meg watches Kirk Cameron on television and becomes a born-again Christian. Then she finds out that Brian does not believe in God, and she is appalled.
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
7|12|A|Carter finds Brian's price and says that he will get Brian's novel into print. Brian gives in and performs against marijuana, which is banned again.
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
9|1|open|Half of Quahog gets a mysterious invitation to a dinner in their honor at a mansion on a cliff. The host turns out to be James Woods, who says that his girlfriend, Priscilla, has helped him find God.
9|1|A|Quagmire's date, Stephanie, sits in Woods's chair and is shot dead. The guests try to flee, but a storm has destroyed the only bridge.
9|1|A|Everybody suspects Woods until the lights go out and he is stabbed in front of them. The killer is one of the guests, and almost all of them had a reason to hate him.
9|1|A|A secret room reveals that Woods was blackmailing Muriel Goldman for pills. She becomes the main suspect until she is found stabbed as well.
9|1|A|Jillian's husband, Derek, climbs to a balcony to call for help and is beaten to death with a Golden Globe. Meg finds the bloody award under Tom Tucker's bed, with Priscilla's body hidden above.
9|1|A|Tom is chased down and arrested in the morning. As the guests pack up, Lois chats with Diane Simmons and realizes that she knew too soon that Tom would lose his job.
9|1|A|Diane pulls a gun and confesses. Woods had dumped her, Tom was having her replaced, and she planned to kill one and frame the other.
9|1|end|Diane marches Lois to the cliff's edge and is shot by a hidden sniper. Lois thanks her unknown rescuer, but it was Stewie, who feels that killing Lois is his job alone.
9|2|open|The news clears Tom Tucker and introduces his new partner, Joyce Kinney. Lois reads that Rush Limbaugh is coming to Quahog to sign books, and Brian is outraged.
9|2|A|Brian goes to heckle him, but Limbaugh asks whether he has read any of his books. Brian has not, and later Limbaugh rescues him from a gang of muggers.
9|2|A|In return, Brian agrees to read a few pages. He stays up all night with the book and comes out of it a proud Republican.
9|2|A|Lois says that Brian only likes to disagree with whoever is around him. Dinner with Limbaugh becomes a shouting match, and Brian moves out to live with his hero.
9|2|A|Brian is a terrible roommate, replacing Limbaugh's things with shoddy American-made versions. He barges into the radio show, too, and is thrown out.
9|2|A|To prove his loyalty, Brian kidnaps Nancy Pelosi for questioning and lands in jail. Limbaugh bails him out and tests him with an invented story about an execution.
9|2|end|Brian's horror proves that he is still a liberal who likes to root for the underdog. They part as friendly enemies, and Limbaugh turns into a bald eagle and flies away.
9|3|open|Lois and Peter visit her parents and look through a photo album of Carter and Barbara's long romance, including the rival who nearly married Barbara during a war.
9|3|A|Sent to call Carter for dinner, Peter rows out to his yacht and finds him with another woman. Carter makes him swear to keep quiet.
9|3|A|Peter's friends point out what a secret like that is worth. After years of abuse from his father-in-law, he turns Carter into his personal servant.
9|3|A|Lois and Barbara are pleased that the two men are finally bonding. Then Peter forgets himself and blurts out the affair right in front of them.
9|3|A|Barbara throws Carter out. Peter takes him to a singles club, where he charms a woman named Paula and then loses her with one racist remark.
9|3|A|Carter realizes that he only wants Barbara and brings her roses. He finds her with Roginald, the same suitor from the war years.
9|3|end|Carter apologizes and tells Barbara that he loves her. She lets him move back in to earn her trust again, but she stops short of marrying him a second time.
9|4|open|Stewie sees monsters coming up the street and opens fire. Brian explains that they are children asking for candy, and Stewie decides that Halloween is the best idea ever.
9|4|B|Peter and Joe make Quagmire their prank victim for the night. They pelt him with eggs, trick him with a disguise, and set a disease-carrying mosquito on him.
9|4|A|Out trick-or-treating as a baby duck, Stewie is robbed of his candy by older boys. Brian goes to reason with them and comes back painted pink.
9|4|C|Meg dresses as a cat and goes to Connie's party, thrilled that nobody recognizes her. A game pairs her with a boy who is hidden inside an Optimus Prime costume.
9|4|B|Quagmire seems to be a good sport, and the three find an old Japanese fighter plane. He takes them up and dives at the sea, stopping just short, to pay them back.
9|4|A|Stewie's rocket launcher plan goes wrong, so he cries for his mother. Lois storms over to the head bully's house and shakes down his mother for candy and cash.
9|4|C|The closet door opens, the masks come off, and Meg is horrified to discover that the mystery boy is her brother, Chris.
9|4|end|Brian and Stewie sort their candy as Meg and Chris walk in. Each of them brags about meeting somebody wonderful at the party, and they leave it at that.
9|5|open|For Peter's birthday, Quagmire gives him tickets to a women's boxing match. When the champion asks for a challenger, Peter volunteers Lois with a plaster copy of her hand.
9|5|A|Lois knocks out the champion almost at once, to her own surprise. Peter sees a chance for fame and appoints himself her manager.
9|5|A|He blindfolds her and promises a fancy dinner, then leads her into another ring. Furious with him, she flattens her opponent and starts to train seriously.
9|5|A|Lois rises to the top of Quahog boxing until a broken nose makes her stop. She tells Peter her secret: in every fight, she pictured his face.
9|5|A|Mayor West holds a ceremony in her honor, and Deirdre Jackson, a champion who has killed three women in the ring, crashes it. She challenges Lois and humiliates Peter until Lois agrees.
9|5|A|Jackson promises to kill Lois in the sixth round and batters her through the first five. Then all of Lois's bottled-up rage comes out, and she wins by a knockout.
9|5|end|The new champion eats breakfast with her proud family, covered in bruises. Peter has a strange souvenir of his run-in with Jackson and puts it on his cereal.
9|6|open|Trucks deliver every unsold copy of Brian's novel to the house, and he gives up on writing. Then he sees that a silly self-help book is number one.
9|6|A|Brian dashes off his own self-help book in a few hours to prove how worthless they are. With Stewie's connections, Wish It, Want It, Do It becomes a huge hit.
9|6|A|Stewie becomes his publicist and plans a grand tour. At first Brian finds Stewie's pushy style embarrassing, but he soon turns into an even bigger diva.
9|6|A|Angry about a bad table at a restaurant, Brian makes Stewie find his own way back to the hotel. Stewie tries to win him over by booking him on Bill Maher's show.
9|6|A|When a famous guest drops out, Brian blames Stewie and fires him just before the broadcast. He walks onto the set full of himself.
9|6|A|Maher and the panel pick the book apart. Brian insults them, then admits that he wrote it in a day and thinks it is bad, and Maher loses all respect for him.
9|6|A|Panicking, Brian wets himself on live television. Maher rolls up a newspaper and chases him off the set like any other dog.
9|6|end|Back in Quahog, Brian offers an apology that mostly blames Stewie. Stewie takes it as the best he will ever get, then tells him that he cannot write.
9|7|open|A tired mall Santa is rude to Stewie, who swears to find the real one and kill him. Brian refuses to drive him to the North Pole, so he hitches a ride with a trucker.
9|7|A|Brian chases the truck into Canada, where Stewie sets off a flare and causes a huge wreck. Brian snaps that there is no Santa, but Stewie walks on.
9|7|A|A kind Canadian lends them his snowmobile. When it runs out of gas, a glowing vision of the actor David Boreanaz leads them to a cabin for the night.
9|7|A|They reach the workshop and find a filthy factory. The elves are worn-out mutants, the reindeer eat them, and Santa is dying from trying to satisfy the world's greed.
9|7|A|Santa collapses on Christmas Eve, so Brian and Stewie take the sleigh. They spend more than an hour making a violent mess of the first house and realize that the job is impossible.
9|7|A|The world wakes up to nothing under the tree. On the news, the two wheel out the dying Santa and ask everybody to want just one present a year.
9|7|end|People agree to ask for less, and a year later Santa is healthy and his workshop is bright and merry again. The Griffins open one present each.
9|8|open|Quagmire gives Peter his first Red Bull, and he is hooked. He races through life at top speed until Lois empties every can in the house.
9|8|A|Peter mixes his own energy drink and adds kerosene, ignoring Brian's warnings. His kidneys fail on the spot, and he needs regular dialysis until a donor turns up.
9|8|B|President Obama is coming to Chris's school, and the class must write about hope. Chris asks Meg what it means to her and hands in her words as his own.
9|8|A|Fed up with treatments, Peter skips one to stay at the bar and gets badly ill. Now he needs a transplant fast, and Lois is not a match.
9|8|A|Brian is a match, but his kidneys are so small that Peter would need both. He agrees to die for his friend, and Stewie kidnaps him to stop it.
9|8|A|Brian gently explains that a boy can get by without his dog, but he needs his father. Stewie lets him go, and he and Peter are prepared for surgery.
9|8|B|Chris wins the contest, and Meg is furious until she gets a share of the credit. Together they introduce the president, who sings to a crowd of swooning students.
9|8|end|At the last moment, Dr. Hartman finds that he is a match and gives up one of his own kidneys. Peter recovers, and Brian lives.
9|9|open|Lois admires the new anchorwoman, Joyce Kinney. She meets her at the store while buying supplies for a church bake sale, and the two hit it off.
9|9|A|Over drinks, they trade secrets. Lois admits that she once made an adult film in college, and Joyce promises never to tell a soul.
9|9|A|Joyce puts the story on the evening news. She reveals that they went to high school together and that Lois once humiliated her in front of everybody.
9|9|B|Stewie studies the film and notices an actor with a football-shaped head. He begins to have questions about where he really came from.
9|9|A|Lois becomes an outcast, her children are teased at school, and the preacher orders the family out of church. She can hardly stand to leave the house.
9|9|A|Brian tells her to stop hiding from her past. She goes back to church, admits that everybody makes mistakes, and plays the film for the whole congregation.
9|9|end|The churchgoers enjoy the movie so much that they welcome the Griffins back. Joyce's perfect revenge has failed, and she is left fuming.
9|10|open|Peter sneaks alcohol into a screening of The Sound of Music with Brian. They get so drunk and disruptive that Joe has to arrest them.
9|10|A|A judge orders them to attend Alcoholics Anonymous for thirty days. Neither of them thinks that he has a problem, and the first meeting bores them.
9|10|A|Peter decides that these people just need a place to drink in peace and brings beer to the next meeting. Soon it is the wildest party in town.
9|10|A|Joe comes to check on the noise. The group quickly disguises the hall as a church and fools him with a big song and dance about the evils of drinking.
9|10|A|Peter drives home drunk, hits a tree, and dies. Death shows him a future in which he keeps drinking and has become a filthy, cruel father whom his family fears.
9|10|A|Peter wishes that he had never touched beer, so Death shows him that life, too. He is a cheery, prissy milk drinker who finds Joe and Quagmire far too loud.
9|10|A|Death explains that there is a middle way, which is to drink less. Peter promises to try, and Death lets him live again.
9|10|end|Peter now throws half of every six-pack in the trash, and Lois is proud of him. Over at the dump, the seagulls that find the cans are hopelessly drunk.
9|11|open|Peter and Lois want Chris to have a hobby, but stamps do not interest him. He wanders into a new puppet shop and befriends its kindly old owner, Franz.
9|11|A|Chris and Franz make puppets and put on shows together. Herbert sees the old man and turns pale, because he knows him from World War II.
9|11|A|Herbert tells Peter and Lois that Franz ran the Nazi camp where he was held prisoner. They do not believe him and decide to have Franz over for dinner.
9|11|A|Looking for the bathroom at Franz's house, Chris opens the wrong door and finds a room full of Nazi keepsakes. Franz forces him and Peter into the basement at gunpoint.
9|11|A|Chris gets the gun but cannot decide whom to trust, so he asks both men for his birthday. Only Franz knows it, so Chris shoots Peter, and they end up captives again.
9|11|A|Chris calls to Herbert through the basement window. Herbert puts on his old uniform and marches in, and Franz tears off his sweater vest to show his own.
9|11|A|The two old soldiers have the slowest fight imaginable, with breaks for pills and a rest on the couch. It ends when Franz slips off the porch step and dies.
9|11|end|Herbert frees Peter and Chris, and he and Chris are friends again. Even Peter thanks him, mostly because he once made fun of Meg.
9|12|open|Bonnie is going out of town and asks Lois to help Joe with baby Susie. Lois passes the job on to Meg.
9|12|A|Meg and Joe have a nice talk on the drive to school, and she falls for him. Joe does not notice, even when she starts making him breakfast.
9|12|B|Brian tells Stewie that he has gone soft and is not evil anymore. Stewie builds a machine to bring back his wickedness, but it does not seem to work.
9|12|A|When Bonnie heads home, Meg sneaks one of Joe's guns into her luggage at the airport. Bonnie is arrested, and Meg moves in on Joe and starts talking about babies.
9|12|B|In fact, the machine has made a second, truly evil Stewie. He tortures Brian, beats up the original, and leaves the house to spread terror around Quahog.
9|12|A|Lois tells Meg that she and Joe have nothing in common. Meg jumps in front of his police car so that she will need a wheelchair, too, but she recovers and apologizes.
9|12|B|Stewie uses Brian as bait, and the two Stewies fight until nobody can tell them apart. Brian tells them both to look at their feet and shoots the one who does not giggle.
9|12|end|Meg and Bonnie make up, and Brian and Stewie walk home relieved. Then Stewie turns to the camera with a wicked grin and glowing yellow eyes.
9|13|open|A local contest offers a dirt bike to whoever keeps a hand on it the longest. Peter wins after nine hours by tricking Mayor West with a text message.
9|13|A|Chris and Meg sneak off with the prize the next day. Chris tries to jump a fire hydrant and smashes the bike to pieces.
9|13|A|The scolding turns into an argument about whose life is harder. Lois suggests that parents and children trade places for a week, and everybody agrees.
9|13|A|Meg whips through the housework in under an hour and cooks wonderful meals. Chris clears up all the work that Peter had ignored, and Angela is delighted.
9|13|A|School is much worse than Peter and Lois remember. Buried in homework and picked on by bullies, they beg to call the whole thing off.
9|13|A|Meg is willing, but Chris is not. Angela has given him Peter's job for good, so he is now the only one supporting the family.
9|13|A|The long hours wear Chris down. He starts drinking and shouting about money, just like a tired old father, until he has a heart attack.
9|13|end|In the hospital, Chris admits that adults have it hard as well. He goes back to school, Peter gets his job back, and the family returns to normal.
9|14|open|Brian wants to impress Denise, a woman he met at the police station, but strikes out. Quagmire is teaching a class on picking up women, so Brian signs up.
9|14|A|The lessons only ruin his chances with Denise. Quagmire admits that his methods are for one-night flings, not for love, and Brian feels cheated.
9|14|B|The dry cleaner loses Peter's favorite white shirt. Lois will not switch to another shop, so he declares war on the man.
9|14|A|Brian meets Cheryl Tiegs, the one woman Quagmire ever truly loved, and they click. He starts dating her and makes sure that Quagmire sees it.
9|14|A|Quagmire gets even by going out with Jillian, Brian's great lost love. The four of them have dinner, and the men trade insults until both women walk out.
9|14|B|Peter breaks into the dry cleaner's home and grabs a white shirt, which is far too small for him. The man will not shoot his own laundry, so he beats up Peter instead.
9|14|end|Alone again, Quagmire and Brian seem to make peace, and Quagmire offers him a ride home. Then he runs him over, first forward and then in reverse.
9|15|open|Lois's sister, Carol, calls in tears because her ninth husband has left her. She comes to stay with the Griffins and cry on Lois's shoulder.
9|15|A|Mayor West rings the doorbell, since he plans to ring every one in the city. He and Carol are instantly charmed by each other and go on a date.
9|15|A|They share a first kiss on the beach, and he proposes when they get back. Peter is overjoyed to be getting a brother-in-law and goes bike riding with him.
9|15|A|Lois fears that Carol is rushing into another disaster. She invites three of the ex-husbands to dinner as proof, and Carol calls off the wedding in tears.
9|15|A|The heartbroken mayor decides to leave for a new life in Alaska. Peter is furious with Lois and reminds her that nobody believed in the two of them, either.
9|15|A|Lois sees that she was wrong and races to the airport with Peter and Carol. The plane has just taken off, but Quagmire is the pilot, and Peter tricks him into turning around.
9|15|end|Carol and Mayor West fall into each other's arms, and the two are married in church. Peter finally has his brother.
9|16|open|Stewie loses an argument with Brian and uses his time machine to go back for a better comeback. He shows Brian how he has been changing old moments for fun.
9|16|A|A struggle over the machine leaves them in an empty nothingness outside of time. Stewie overloads his return pad to blast them home, and that explosion turns out to be the Big Bang.
9|16|A|So Stewie created the universe. His half brother, Bertram, hears this and plans to erase him by killing his ancestor Leonardo da Vinci. If that works, everything else will vanish, too.
9|16|A|Bertram slips into the time machine and heads for Renaissance Italy. Reality begins to fall apart, so Stewie and Brian go after him, arriving a little earlier.
9|16|A|They warn Leonardo and block the first attack. Bertram flees, and the half brothers battle over the rooftops of Italy in the artist's own flying machines.
9|16|A|Bertram manages to kill Leonardo, and Stewie shoots him dead with a crossbow. The universe is still in danger unless the family line goes on.
9|16|A|Stewie sends Brian home and stays behind to pass on his own DNA to Leonardo's girlfriend. That makes him his own ancestor, and the world is saved.
9|16|end|A priest delivers a centuries-old letter, and Brian digs up Stewie, who has been frozen under the house since the Renaissance. Stewie gives him a candle as a gift, and Brian is not impressed.
9|17|open|A news report about goat flu frightens Peter into taking Meg and Chris out of school. He announces that he will teach them himself in the garage.
9|17|B|Bonnie is going to Paris without Joe, who hates to fly, and Lois comes along. Once they arrive, Bonnie admits that she plans to have an affair.
9|17|A|Peter rides around on a scooter with no clothes on and invents history as he goes. He even takes his students on a drug-fueled trip to the desert.
9|17|B|Lois tries to keep Bonnie out of trouble, but a charming Frenchman named François wins her over. Like Joe, he uses a wheelchair.
9|17|B|Lois gives up and telephones Joe. He flies to Paris and stands up on his own two legs to win his wife back.
9|17|B|It turns out that Quagmire is hidden behind Joe, moving his legs for him. Bonnie is touched by all the effort and chooses her husband.
9|17|end|The goat flu passes, and the children return to school knowing nothing. Then their teacher tries riding a scooter naked, and suddenly Chris can answer a question.
9|18|open|The lights go out again, and the Griffins groan as Peter begins Return of the Jedi. The opening titles admit that Fox insisted on finishing the trilogy.
9|18|A|Lois's Leia sneaks into the palace of Jabba the Hutt, played by Joe, to free Peter's Han Solo. She is caught, and Chris's Luke has to fight the beast in the pit.
9|18|A|The heroes are about to be fed to a desert monster, played by Meg, when Luke and Lando turn the fight around. Leia chokes Jabba with her own chain.
9|18|A|Yoda tells Luke that he must face Vader and then dies. Luke learns that Leia is his sister, which she says that she knew already.
9|18|A|Han leads a team to the forest moon to shut off the Death Star's shield. They are captured by Ewoks, who decide that Quagmire's C-3PO is a god.
9|18|A|Luke surrenders to Stewie's Vader, and Carter's Emperor tries to make him angry. Nothing works until the Emperor mocks the career of Seth Green, and then Luke attacks.
9|18|A|Luke will not finish off Vader, so the Emperor blasts him with lightning. He asks his father politely for help, and Vader throws the Emperor to his death as the Rebels win.
9|18|end|Removing Vader's helmet, Luke accidentally breaks his neck, and an angry ghost lets him hear about it. The lights return, and Peter leaves the prequels to The Cleveland Show.
10|1|open|Lois puts the family on a tight budget. Peter hears about a huge lottery jackpot, secretly mortgages the house again, and spends it all on 200,000 tickets.
10|1|A|The Griffins spend three days checking tickets by hand, and Brian finds the winner. Lois hopes that the money will not change them, but Peter quits his job at once.
10|1|A|Peter lends money to Quagmire for a business idea and to Joe for Bonnie's birthday. In return, he makes them perform painful and humiliating tricks for him.
10|1|A|After he forces them to sing a duet and shoots them with a BB gun, his friends have had enough. They tell Peter that the friendship is over.
10|1|A|Lois warns Peter that he is turning into a monster, until he hands her an enormous diamond. After that, she is happy to spend as well.
10|1|A|Peter's card is declined at a restaurant, and he learns that the fortune is gone. The family wins a second jackpot, wastes that too, and loses the house.
10|1|end|Peter apologizes to his friends. Quagmire's investment has paid off, so he hands over enough to get the house back, though the family still sulks over the lost millions.
10|2|open|A hurricane is heading for Quahog, and the Griffins are stuck at home with no television. Brian decides to pass the time with magic mushrooms, and Stewie agrees to look after him.
10|2|B|The mushrooms hit hard. Brian loses touch with reality and cuts off his own ear, and Stewie patches him up and tries to keep him calm.
10|2|A|Bored and irritable, the rest of the family plays charades and takes everything out on Meg. This time, something in her snaps.
10|2|A|Meg starts with Chris, who never sticks up for her. Then she tells Lois what a terrible example she is and warns that she may never see her again once she turns 18.
10|2|B|Brian falls into a nightmare in which grotesque versions of his family and Quagmire attack him. Stewie stays by his side until the worst is over.
10|2|A|Meg tells Peter that his treatment of her would land him in jail. He waits for Lois to defend him, and she lists her own complaints instead.
10|2|A|With nobody to blame, the family members turn on one another, and Peter runs upstairs in tears. Brian praises Meg for her courage, but she sees that they cannot cope without a target.
10|2|end|Meg apologizes and takes the blame again so that the others can be happy, and they all hug. Stewie closes with a tongue-in-cheek message about learning more about drugs.
10|3|open|Peter and Joe arrive to take Quagmire fishing and find him unconscious after a dangerous private habit went wrong. He ends up in a coma.
10|3|A|His sister, Brenda, wakes him with a childhood rhyme. She has brought her boyfriend, Jeff, who bullies and hits her while everyone listens through the walls.
10|3|A|Lois takes Brenda to lunch, sees her black eye, and begs her to leave him. Brenda has an excuse for everything that Jeff does.
10|3|A|Her friends and family hold an intervention, and she seems ready to listen. Then Jeff walks in, and she announces that they are engaged and expecting a baby.
10|3|A|Quagmire wants to kill Jeff. Joe refuses to go along with murder until he sees Jeff strike Brenda just for changing the channel.
10|3|A|They invite Jeff on a hunting trip, but he has guessed the plan and brought his own gun. He knocks out Peter and Joe and marches Quagmire into the woods.
10|3|A|Jeff strangles Quagmire and starts to dig a grave. Used to being choked, Quagmire is still alive, and he drives Peter's car straight into Jeff, killing him.
10|3|end|The friends give Brenda a forged letter saying that Jeff has left her. She is heartbroken, but she is safe, and nobody tells her the truth.
10|4|open|Brian leaves Stewie alone in the car to finish singing along with the radio. Stewie bumps the gearshift, finds that he can drive, and takes off for a joyride.
10|4|A|While calling a radio contest, Stewie takes his eyes off the road and hits a lamppost. He creeps home with the ruined car and hopes that nobody will notice.
10|4|B|Ryan Reynolds stops Peter and Lois for directions and takes a special liking to Peter. Soon he is renting Cleveland's old house across the street.
10|4|A|Brian is furious, mostly because Stewie could have been killed, and says that he will tell his parents. Stewie runs away rather than be punished.
10|4|B|After a tickling match at a party and an almost-kiss at dinner, Peter thinks that the movie star is in love with him. Lois does not believe a word of it.
10|4|A|Lost in a strange neighborhood, Stewie is taken in by Consuela. Brian finds him, admits that leaving him in the car was a mistake, and offers to keep the secret.
10|4|A|Consuela refuses to give the baby back, and one of her relatives pulls a gun. Stewie grabs it, shoots her in the foot, and escapes with Brian.
10|4|end|Peter confronts Reynolds, who is insulted and says that he only loves Peter's spirit. He throws him out but gives him a phone so that they can always talk.
10|5|open|Brian cannot find a tennis ball that he buried years ago. He and Stewie take the time machine back to January 31, 1999, the day of the show's very first episode.
10|5|A|They sneak through the old story, laughing at the crude drawings, strange voices, and constant cutaways. Stewie warns Brian not to change anything.
10|5|A|Short on batteries, they hop to the Super Bowl and gather some of the cash that Peter is dropping from his blimp. That pays for a trip home.
10|5|A|Brian has secretly warned his younger self about the September 11 attacks, which now never happen. Without them, President Bush loses reelection and leads the South into a second Civil War.
10|5|A|Brian insists that it will all work out, so they visit the future. It is a nuclear wasteland, with a cyborg Joe and a mutant frog Quagmire.
10|5|A|They go back to undo the change, but Brian then helps himself to credit for Harry Potter. Each new fix brings more copies of them, until the Griffins' yard is full of Brians and Stewies.
10|5|A|The crowd votes to leave history alone. The first pair returns to the moment before they arrived and orders their earlier selves home at gunpoint, shooting one Brian in the leg.
10|5|end|Back in the present, a limping Brian and Stewie are glad that everything is normal again. Then Peter strolls in with his friends from 1999 to drink beer and watch television.
10|6|open|Lois hosts a big Thanksgiving dinner for her parents, her sister, the mayor, the Swansons, and both Quagmires. Brian and Ida in one room makes for a tense meal.
10|6|A|There is a knock at the door, and in walks Kevin Swanson, Joe and Bonnie's son, who was reported killed in Iraq. His parents are overcome with joy.
10|6|A|Kevin says that a bomb hidden in a turkey wiped out his unit and put him in a coma. Everybody hails him as a hero and hangs on his story.
10|6|A|Over dessert and football, the details stop adding up. Joe questions him like a policeman, and Kevin admits that he faked his death and deserted.
10|6|A|Joe places his own son under arrest. Kevin explains that he lost faith in the war and had come to like the Iraqi people, and the table splits into sides.
10|6|A|Brian agrees with Kevin, while Ida, a veteran, says that a soldier does not get to walk away. Then Kevin reminds Joe of a hungry thief that he once let go.
10|6|A|Joe remembers saying that laws are only words on paper. He is still disappointed, but he forgives his son and lets him stay.
10|6|end|As dinner winds down, a second Kevin walks in and says that the first one is a fake. Peter announces that there is no time for that, and the episode simply stops.
10|7|open|At Six Flags, Peter is told that he is too heavy for the new roller coaster. Dieting fails, so he squeezes into a girdle and takes the family to ride another one in Ohio.
10|7|A|The girdle gets him a seat, but the train cannot pull his weight up the first hill, and it wrecks. On the way home, the car dies in Amish country.
10|7|A|With no mechanic for miles, the Griffins stay in the village. Meg hates life without electricity until a kind Amish boy, Eli, shows her around.
10|7|A|Eli's strict father, Ezekiel, catches them kissing and forbids them to meet. Meg cries to Peter, who actually starts to win the man over.
10|7|A|Then Peter introduces Ezekiel to AC/DC. The horrified Amish send the family away behind a pair of horses, with Eli hidden among their things.
10|7|A|The Amish follow them to Quahog and vandalize the house, though they also do the yard work. Peter gathers Joe and Quagmire and declares war.
10|7|A|The battle comes down to Peter against Ezekiel, and Meg and Eli step between their fathers. Eli says that he truly loves her but belongs in his own world.
10|7|end|Meg and Eli share a last hug and say goodbye. The two fathers call a truce, become friends, and plan to visit each other.
10|8|open|Cleveland is back in Quahog for a visit. Tired of chores and nagging, he, Peter, Joe, and Quagmire drive off to New Orleans without their wives.
10|8|A|A sheriff pulls them over in rural Georgia, and Peter mocks him. The sheriff saves his real anger for Cleveland, breaks a headlight, and plants drugs in the trunk.
10|8|B|Lois, Bonnie, and Donna enjoy the quiet with a lot of wine. Soon they are giggling like teenagers and forcing Brian into a bumblebee costume.
10|8|A|The friends are sent to a work camp to dig ditches and break rocks. Just as they should be going home, the warden adds thirty more days.
10|8|A|Another prisoner warns them that they may never get out. Joe tumbles from his chair on purpose to draw the guards away, and the four run for it, still in chains.
10|8|A|They find keys in a nearby house, which belongs to the sheriff. Peter hides in a closet and pretends to be his wife, which works until the man remembers that he is single.
10|8|A|They jump on a freight train to Quahog, but the sheriff is waiting. Joe had called ahead, though, and the Quahog police surround him, and Joe shoots him in the leg.
10|8|end|The sheriff slinks away, and Joe says how good it is to be back among civilized people. Mayor West bikes past and insults them all.
10|9|open|Carter and Barbara drive Stewie through a snowstorm, and Carter falls asleep at the wheel and hits a tree. Joe takes away his license because of his age.
10|9|A|Barbara persuades Carter to give up his company and enjoy life. He has no idea what to do with himself, so he tags along with Peter and his friends and annoys them all.
10|9|A|Peter wants him gone and suggests a retirement community in Florida. Carter thinks that everyone there is waiting to die and refuses to stay.
10|9|A|Peter shows him a perfect day of shopping, bingo, and thermostat adjusting. Carter is won over and agrees to move in.
10|9|A|Six months later, Barbara calls for help. The ruthless tycoon has faded into a blank, silent old man who hardly knows what is going on.
10|9|A|Peter takes him to his old office and starts giving foolish orders about modernizing the company. Carter wakes up in a rage and takes back his desk.
10|9|end|Carter swears that he will work until he dies. Then Peter's own mother phones from her nursing home, and Peter dodges a holiday visit and leaves her where she is.
10|10|open|The Griffins throw Meg a surprise party for her 18th birthday, and the only guest who comes is Quagmire. He has been counting the days and asks her out.
10|10|A|Peter is furious, but Lois tells him to stay calm. She thinks that forbidding the romance will only make Meg want it more, as it did when she was young.
10|10|A|Meg and Quagmire go out, and he gets nowhere. He comes home to find Peter sitting in the dark, ready to threaten him, but he is not discouraged.
10|10|A|Peter tries to scare Meg off with a picture of what bad choices can do to a face. She is an adult now and does not care what he thinks.
10|10|A|Quagmire takes Meg to the secluded cabin that he keeps for romance. When Lois hears about the cabin, she admits that Peter was right, and they race after them.
10|10|A|Peter bursts in and tells Meg that he will be her father no matter how old she is. She goes to the car, while Lois gives Quagmire a gruesome warning.
10|10|end|Lois's price for forgiving Quagmire is one night a month at his cabin. Meg thanks her parents, and Peter recalls a mistake that he made at the same age.
10|11|open|A deaf woman named Stella takes Opie's job at the brewery, and Quagmire is smitten. To meet her, he arranges a night at the Clam for women with disabilities.
10|11|A|At the bar, Brian asks out a woman named Kate, then realizes that she is blind. The date goes beautifully until she mentions how much she hates dogs.
10|11|B|Stewie gets a splinter from the old staircase, so Lois has a new one put in. The polished steps are so slippery that Peter falls down them every single time.
10|11|A|Brian passes himself off as a hairy human gentleman. He fakes glamorous outings for her, including a concert staged in the garage.
10|11|B|Bruised and furious, Peter gives up on the stairs and decides to live on the second floor for good.
10|11|A|Kate's parents can see, and they want to meet him. Brian comes to dinner wrapped in bandages as a burn victim, with Stewie as his nurse, who even cuts off his wagging tail.
10|11|A|Tired of lying, Brian confesses. Kate says that she could have accepted a dog but not a liar, and she breaks up with him.
10|11|end|Lois brings back the old stairs, and Peter rejoins the family. On Stewie's advice, Brian simply puts on a new voice and starts over with Kate.
10|12|open|At a library sing-along, Stewie makes friends with a boy named Scotty Jennings. Lois gets along with his parents, Ben and Hope, and arranges a play date.
10|12|A|Scotty collapses while playing with Stewie, and Peter and Lois rush him to the hospital. Dr. Hartman says that he has Hodgkin's disease, which can be treated.
10|12|A|His parents already know. They are Christian Scientists who trust in prayer instead of medicine, and they take him home without treatment.
10|12|A|Lois argues with them and gets nowhere. She turns to Joe, who says that the police cannot interfere with a family's religion.
10|12|A|Lois decides to kidnap Scotty and take him to the doctor herself. Peter nearly carries off the boy's father by mistake, but they get away.
10|12|A|The news spreads, and an angry crowd blocks the hospital doors. Lois tells Ben and Hope that medicine may be the very answer to their prayers.
10|12|A|The parents think it over and let the doctors treat their son. Scotty beats the cancer.
10|12|end|By then Stewie has moved on to a new best friend, who has leprosy. Peter tests the power of belief by imagining himself as Kate Middleton at the royal wedding.
10|13|open|Peter learns that Tom Tucker was once an actor and offers to take him back to Hollywood as his agent. Tom says no, until he has to read one more silly story on the news.
10|13|B|At home, Chris introduces his new girlfriend, Lindsey, who looks exactly like Lois. Brian and Stewie are stunned that nobody else can see it.
10|13|A|Peter somehow gets Tom a part on NCIS. Before Tom's comeback can get going, they run into James Woods, who is supposed to be dead.
10|13|A|Woods explains that celebrities get the very best medical care, good enough to bring him back. Dazzled, Peter drops Tom to represent the bigger star.
10|13|B|Out for coffee with Bonnie, Lois spots Lindsey kissing another boy. She breaks it to Chris as gently as she can.
10|13|A|Woods turns out to be an impossible client and soon fires Peter. Tom's second try at fame fizzles as well.
10|13|B|Chris already knew about the other boys. He put up with it because Lindsey reminded him of a woman patient enough for a man like Peter, and he lets her go.
10|13|end|Tom goes home and gets his old seat at the news desk back. Quagmire, meanwhile, buys Lindsey an outfit just like Lois's and sends home Mort, who was already wearing one.
10|14|open|A ship full of luxury cars is sinking off Quahog, so Peter and the guys go diving for a free Mercedes. A talking dolphin named Billy helps Peter get a hood ornament.
10|14|A|Peter casually says that he owes Billy a favor. Billy takes him at his word and shows up at the house, eager to try living on land.
10|14|B|Stewie comes home from his new preschool covered in finger paint and says that the teacher ignores everyone. Brian goes to complain, sees how pretty Miss Emily is, and asks her out instead.
10|14|A|Peter finds the dolphin hilarious at first, but the jokes wear thin. Whenever he tries to throw him out, Billy finds a way to stay.
10|14|B|Miss Emily pulls Stewie's arm out of its socket. Still hoping for romance, Brian talks him out of reporting it.
10|14|A|Peter works out that Billy is miserable because he misses his ex-wife. The guys dress up as sea heroes and help him win her back.
10|14|B|Brian finds out that Miss Emily has a boyfriend. Suddenly concerned about the children, he calls the police, and she is arrested.
10|14|end|Billy returns to the ocean with his wife, and Peter has his house back. Stewie gets a new school, and all it cost him was one bad arm.
10|15|open|Peter runs over one of Brian's bones with the mower and injures Quagmire. Looking for medicine, they learn that Mort's pharmacy is going broke.
10|15|A|Muriel was the one who knew how to overcharge people, and without her Mort is lost. Peter and Quagmire offer to work in the store for him.
10|15|A|They are hopeless at filling prescriptions, and their mix-ups lead to a deadly school bus crash. Mort is worse off than before.
10|15|A|Mort remembers a cousin who got rich when his shop burned down. He talks the other two into setting fire to the pharmacy for the insurance money.
10|15|A|The store goes up in flames, and Joe investigates. The three have a silly alibi and very shaky nerves, especially Quagmire.
10|15|A|Peter accidentally calls Joe while discussing the crime and leaves it all on his voice mail. Joe has no choice but to arrest his friends.
10|15|A|Behind bars, they plead with him. Joe thinks of his own insurance company, which refused the operation that could have saved his legs, and destroys the evidence.
10|15|end|The guys go free, and the Griffins remark that Peter has once again done something awful and gotten away with it. He then checks on his other family, a wild bunch in the basement.
10|16|open|Peter wants to enter Chris in a hot dog eating contest and digs through the attic for things to sell. Brian buys an old Queen album because the giant robot on the cover terrifies Stewie.
10|16|A|Chris eats 41 hot dogs and beats Charles Yamamoto, the world champion. Lois is alarmed by his stomach pains and sends him and Peter to a weight loss camp.
10|16|B|Brian leaves the album cover all over the house to torment Stewie. It goes too far, and Brian has to talk him down and explain that the robot is not real.
10|16|A|On a hike, Peter and Chris find a camper who has been strangled. Peter immediately thinks of Lois's brother Patrick, a killer who hates overweight people.
10|16|A|Patrick is loose and turns up at the Griffins' house, but another camper dies while he is there. He says that a stranger let him out, and he helps with the investigation.
10|16|A|Patrick realizes that both victims were mistaken for Chris. That night the real killer, Yamamoto, creeps into Chris's room to punish him for his defeat.
10|16|B|Stewie, no longer afraid of the robot, holds the album cover up to Yamamoto. The shock stops the man's heart, and Chris is saved.
10|16|end|Patrick identifies Yamamoto as the man who freed him to take the blame, then slips away. Joe asks Peter to rough him up so that it looks like a struggle, and Peter overdoes it.
10|17|open|Peter skips a promised family day to play laser tag with the guys and brings home a joke newspaper that says he destroyed the world.
10|17|A|Lois tells Brian that he and Peter are only friends because they live together. They ignore her and head for the Clam, then see strange lights in the road and black out.
10|17|A|Peter, Brian, Joe, and Quagmire wake up in an empty hospital with no memories at all. The whole town is deserted, and they think that they are the last people alive.
10|17|A|A wrecked car leads them to Spooner Street, where they try to guess who they are. They decide that Joe was a stripper and that Brian must be Quagmire's dog.
10|17|A|The others find Peter's joke newspaper and conclude that he is an alien who wiped out humanity. Joe and Quagmire go looking for weapons.
10|17|A|Sent to spy on Peter, Brian becomes friends with him all over again and warns him to run. Joe catches up and fires, and Brian jumps in front of the bullet.
10|17|A|As Peter weeps over his friend, Brian wakes up. Stewie had plugged them into a simulation to test whether they were friends only by chance, and they have passed.
10|17|end|Stewie is running the same test on Lois, Meg, and Bonnie. They have not learned one another's names yet, because they are too busy fighting.
10|18|open|Peter discovers Jolly Farm Revue with Stewie and gets hooked, so he takes it badly when the show is canceled. He decides that Quahog's children need a new host.
10|18|A|Petey's Funhouse starts on public access television with Peter in charge. The star attraction is Saggy Naggy, a scolding puppet based on Lois.
10|18|B|Meg does brilliantly with a pig in biology class and wins an internship at the hospital. She is assigned to Dr. Hartman, who needs a cheat sheet to find body parts.
10|18|A|Children all over town come to hate the puppet. A group of them recognizes Lois in a store and attacks her, and even Stewie has turned against her.
10|18|B|Dr. Hartman is called away and leaves Meg in charge of his patients, since she knows as much as he does. She enjoys it until a real doctor steps in.
10|18|A|Lois agrees to quit nagging if Peter retires the puppet. Then she sees that he is about to do a comedy routine with a live puma, and she cannot keep quiet.
10|18|A|Peter ignores her and is mauled on the air. Meg uses her new skills to keep him alive.
10|18|end|The show goes off the air, and the station covers the disaster with a song about Kentucky. Meg points out that she saved Peter's life, and he asks her for water.
10|19|open|After dragging Stewie along on a night out, Brian takes him to the park to make it up to him. A boy pushes Stewie, and a girl named Penelope gets revenge with glue-filled taffy.
10|19|A|Penelope loves math, weapons, and chaos, and she has even managed to kill her own mother. Stewie has met his perfect match.
10|19|B|Lois is tired of being crushed by Peter in her sleep and buys twin beds. Unable to sleep without a cuddle, he moves in with Quagmire.
10|19|A|Stewie and Penelope tour the world, wrecking landmarks and starting a war. Brian points out that Stewie has plans, while she just likes to hurt people.
10|19|A|Stewie suggests slowing down and says that it was Brian's idea. Penelope orders him to kill the dog, and he finds that he cannot do it.
10|19|B|Peter and Quagmire settle into something close to a marriage, and Quagmire even gives him a special ring. Lois lies awake, missing her husband.
10|19|A|Penelope goes after Brian herself, and Stewie secretly blocks each attempt before telling him everything. The two geniuses fight, and she agrees to spare Brian.
10|19|end|Penelope kisses Stewie goodbye and leaves him dangling from a lamppost, and Brian thanks him. Peter goes home to Lois with a flattened Quagmire stuck to his back.
10|20|open|Connie and her friends pelt Meg with dodgeballs in gym class. When her friend Ruth mentions a semester in Paris, Meg spends all of her savings to go as well.
10|20|A|A friendly stranger shares their cab from the airport. Soon after, kidnappers break into the apartment and grab both girls while Meg is on the phone with Peter.
10|20|A|Peter tries to bargain with the kidnapper and gets nowhere. The FBI cannot act for 96 hours, by which time it will be too late, so Brian and Stewie fly to France.
10|20|A|They use a recording of the call to trace the gang and chase down the man from the cab. He runs in front of a bus, but another captive points them to an auction.
10|20|A|Brian poses as a rich buyer, with Stewie in disguise as a captive. He bids $500,000, cannot pay, and they are both chained up in the basement.
10|20|A|They break free and follow Meg to a yacht on the Seine. Her buyer turns out to want a bride for his son, a charming prince who offers to send her home if she refuses.
10|20|A|Meg happily says yes to the prince. Bursting in without knowing any of this, Stewie shoots him dead, then wipes her memory.
10|20|end|Meg is back in Quahog and remembers nothing about her almost-wedding. Lois tells her that Ruth survived, too, though not in one piece.
10|21|open|At the reopening of Mort's pharmacy, Peter falls in love with an "open" sign and hangs one on his own door. Customers walk in, so he starts a business.
10|21|A|Joe shuts him down for not having a license, and City Hall will not help. Angry at the government, Peter and Quagmire join the Tea Party.
10|21|A|At a rally, they cheer for a plain-talking laborer called Joe Workingman. It is Carter in disguise, and Brian warns Peter that rich companies are behind it all.
10|21|A|Carter recruits Peter to bring down the city government. Peter works the phones and talks a cheerful Mayor West into closing it completely.
10|21|A|At first, Quahog loves having no rules. Quagmire marries a giraffe, Chris takes a wild trip to Las Vegas, and Carter pollutes as much as he likes.
10|21|A|Within days, there is no power, water, or trash pickup, and people are rioting. Peter asks Carter for help and is turned away.
10|21|end|Peter calls the town together and proposes a brand-new idea that is exactly like a government. Everyone agrees, and he goes online to read his praise and is let down.
10|22|open|Brian and Stewie answer the viewers' mail again and introduce three stories that were made by request.
10|22|A|In the first, the show was British all along. Its Peter, Neville, thinks that he is related to the Queen and wants a lock of her hair to prove it.
10|22|A|Neville and his son chase the royal car on a stolen police motorcycle, and it ends in a fatal crash. After a run from the police, he learns that he was not related to her at all.
10|22|B|In the second story, Peter shouts at the sky in defense of Robin Williams and is struck by lightning. Now everything he touches turns into Robin Williams.
10|22|B|It is great fun until he changes Lois by accident and has no family left. He sends the copies out to make the world laugh and gives up his hands to end the curse.
10|22|C|The third story shows a whole day through Stewie's eyes, from diaper change to playground to a frightening ride in Brian's car.
10|22|C|After his bath, he pops back to 1994 and saves Kurt Cobain with ice cream. The singer lives and becomes very heavy.
10|22|end|Lois's bedtime story is cut short when a drunken Peter calls her away. Stewie tries to sleep through the noise, and it turns into a dream about lumberjacks.
10|23|open|Joe makes a big arrest and gets on the news, but Bonnie shrugs it off. His pretty new partner, Nora, is much more impressed, and she kisses him at the party he throws to celebrate.
10|23|A|Joe tells his friends, who say that a fling would only make him even with Bonnie for Paris. He invites Nora to his hideaway, an accessible restroom stall.
10|23|A|Nothing much can happen there, and the guilt eats at him. Bonnie overhears him confess and says that she never went through with her own affair.
10|23|A|The marriage falls apart in front of everyone at their son Kevin's birthday party. With divorce in the air, Lois orders Peter to repair the damage.
10|23|B|Outside the Clam, Peter backs his car into the Giant Chicken's. Their fight lands on Stewie's time machine and tears through history and outer space.
10|23|B|Man and chicken drop out of the sky onto an oil rig and destroy it. Peter swims for shore, sure that Ernie is dead, but the bird is still moving.
10|23|A|Over drinks, Joe says that he met Bonnie when she was a stripper. Peter invites each of them to the club where it happened and recreates that first night.
10|23|end|Bonnie offers Joe a dance, and he gives her one instead. They agree to forgive each other little by little and stay married.
11|1|open|Lois's old boyfriend Ross Fishman brings his perfect family to dinner and brags about climbing Mount Everest. Peter cannot stand it and claims that the Griffins are going, too.
11|1|A|Back home, Peter wants to wriggle out of it. Lois is so annoyed by the Fishmans that she insists on climbing the mountain and beating them to the top.
11|1|A|The climb goes surprisingly well, and the Griffins think that they are in the lead. They reach the summit and find the Fishmans already there.
11|1|A|A terrible storm traps the family on the way down. They have no food, because Peter packed a mix tape instead of trail mix.
11|1|A|They come across the frozen body of the Fishmans' son, Ben, and eat him to stay alive. Farther down, they awkwardly pass his parents, who are looking for him.
11|1|A|Within sight of camp, Lois decides that they cannot leave Ross and Pam to die. The family turns back, and Peter is lowered into a crevasse to pull them out.
11|1|end|As a helicopter is about to take the Fishmans to the hospital, Peter casually mentions that his family ate their son. He waves the pilot off before they can answer.
11|2|open|The Nielsen company picks the Griffins to have their viewing measured. Peter is thrilled that somebody finally cares what he likes to watch.
11|2|A|Tom Tucker comes begging for advice, and Peter's silly ideas ruin the news. Drunk on power, he steals a whole pile of ratings boxes.
11|2|A|With so many boxes, Peter can bend every show to his will. He puts lightsabers in Mad Men and roller skates in Breaking Bad.
11|2|A|Television becomes unwatchable, and an angry mob comes for him. He is thrown out of the Clam, and hardly anybody will even treat his injuries.
11|2|A|Peter decides to put everything right, but Mayor West, furious about a change to his favorite show, shoots the boxes to pieces.
11|2|A|Out of options, Peter gathers the top television producers and asks for their help. Each of them leaves to make a very familiar kind of show.
11|2|end|Television goes back to normal, and Peter makes up with his friends. Across the street, Herbert has repaired the broken boxes and starts making requests of his own.
11|3|open|At a Red Sox game, Quagmire reaches for a fly ball and his toupee comes off in front of the whole stadium. The clip is soon all over the news.
11|3|B|Tired of the jokes, Quagmire decides to live as a bald man. He starts acting like a cranky senior, so his friends push him to get a hair transplant.
11|3|A|At the hospital, Brian overhears that Carter is dying of cancer. He tells Lois, but the family finds her father in perfect health, and everybody is angry at Brian.
11|3|A|Certain that this Carter is an impostor, Brian takes Stewie to spy on his company. They hear talk of a secret called Specimen Z and sneak downstairs to find it.
11|3|A|Specimen Z is a cure for cancer. Carter has hidden it since 1999 because he makes more money from treating the disease, and he has the two of them thrown out.
11|3|A|Stewie has swiped the cure on the way out. Carter comes to take it back, and Lois shames him into promising that he will share it with the world.
11|3|end|Carter's big announcement turns out to be a new deodorant, and he admits to Lois that he lied. Peter says that justice was done, because a magazine drew devil horns on him.
11|4|open|Brian has been using Stewie's time machine to impress his dates. When he sees that it counts every trip, he turns the dial backward to hide the evidence.
11|4|A|The machine melts down and knocks out Brian and Stewie. They wake up in a world where everything runs in reverse, including a fight with the Giant Chicken.
11|4|A|At first it is interesting, but the years are slipping away faster and faster. Cleveland is back in his house, and Stewie's teeth start to disappear.
11|4|A|Bonnie is pregnant again, and baby Susie is gone. Stewie realizes that he will vanish as well once time gets back to the day of his birth.
11|4|A|He hurries to repair the machine but gets too young to walk. Lois takes him off to the hospital to be unborn, and Brian has to finish the job alone.
11|4|A|Brian tries the only thing that he can think of, which is turning the dial the other way. The machine blows up again, and time starts to move forward.
11|4|end|Brian rushes to the hospital in time to see Stewie born, and he accidentally gives him his name. On the way home, Chris insists that the baby talked, and no one believes him.
11|5|open|The news reports the arrest of Bobby Briggs, a heroin dealer. Joe confesses to his friends that Briggs, and not the Grinch, is the man who put him in a wheelchair.
11|5|A|Joe throws a party and feels at peace for the first time in fifteen years. Then Briggs escapes during a prison open house, and the chief will not give Joe the case.
11|5|A|Peter volunteers himself and Quagmire, and the three set out on their own. In Atlantic City, Quagmire gets an address out of the crook's old girlfriend.
11|5|B|Quagmire leaves his new cat with Lois and a long list of instructions. The whole family adores her, and Brian gets so jealous that he hurts himself proving that dogs are just as good.
11|5|A|Briggs gets away across the rooftops, and Joe is arrested along with his friends. He realizes that these officers are crooked and helped Briggs hide, so the guys escape in their car.
11|5|A|Peter has kept a phone number as a souvenir, and Joe recognizes a Mexican area code. The friends fly to Texas and wait for Briggs at the border.
11|5|A|Joe corners Briggs in the Rio Grande and shoots him in the legs so that he will know how it feels. The bullet hits an artery, and Briggs dies.
11|5|end|Quagmire kicks the body into the river, and the guys head home. Joe thanks them for everything, then calmly explains the blood that is running down his leg.
11|6|open|Lois is dreading her 43rd birthday. Brian suggests a surprise party to cheer her up, but Peter reads a poem about how old she is.
11|6|A|Crushed, Lois decides to be young again. She gets a new look and wants to go out every night, and at first Peter loves it.
11|6|B|Stewie finds a turtle in a park pond and brings him home as a pet named Sheldon. The turtle hates being taken from his pond and starts plotting against him.
11|6|A|Peter cannot keep up. When he runs out of steam at a party, Lois leaves him behind and runs off with a much younger crowd.
11|6|B|After several near misses, Stewie catches Sheldon in the act and flushes him down the toilet. The turtle climbs back and mails him the head of his beloved Rupert.
11|6|A|Peter sees Lois on the news among Justin Bieber's fans. She slips backstage to meet the singer, and Peter bursts in and beats him up.
11|6|B|In their final battle, Sheldon has Stewie beaten. Super Mario drops in and stomps the turtle, then admits that the job does not thrill him the way it used to.
11|6|end|Peter says that he is sorry and loves Lois just as she is, and she comes home. He then gets her age wrong, hears the real number, and orders her out.
11|7|open|Meg tells her friends that she is in love with Kent, a popular boy at school. After a daydream nearly gets her run over, she finds the courage to ask him out.
11|7|A|The evening seems perfect until she leans in for a kiss. Kent had no idea that it was a date, and he tells her that he is gay and has a crush on her brother.
11|7|B|Stewie overhears part of this and thinks that he is the brother Kent likes. He is flattered and begins to prepare for a romance.
11|7|A|Meg offers to be Kent's pretend girlfriend, and he turns her down. She decides that if she cannot have him, Chris should, but Chris is not interested.
11|7|A|Meg comes up with a cruel plan to drug her brother and tells Kent that Chris likes him. Then Chris leaves her an old photo of the two of them that he has kept for years.
11|7|A|Ashamed, she pours the drugged drink into a houseplant but forgets to call off Kent. He comes over, Chris is confused, and the whole scheme comes out.
11|7|end|Both boys are furious with Meg, and Kent never wants to see her again. Brian cheers her up with some bleak advice, and Stewie complains of poison ivy.
11|8|open|The Griffins are decorating their tree when Meg finds a manger ornament. Peter takes it as his cue to tell the story of the first Christmas, more or less.
11|8|A|Peter is Joseph, who falls for Lois's Mary in the village. She keeps him waiting because she believes that she is meant for something special.
11|8|A|An angel, played by Bruce, tells Mary that she will have God's child. Joseph has his doubts but sets out with her for Bethlehem, riding a mule played by Meg.
11|8|A|Quagmire, Cleveland, and Joe are the three wise men, following a bright light. On the way they call on King Herod, played by Carter, who decides to kill the child.
11|8|A|Mort's innkeeper has no room until Mary goes into labor, and then he offers a stable. The angel takes a list of names to God, who picks "Jesus" almost by accident.
11|8|A|The wise men arrive with their gifts, and so does Herod with his army. Stewie's baby Jesus turns the manger into a fighter plane and wipes them all out.
11|8|end|Story over, a pregnant couple with a broken-down car knocks at the Griffins' door. Peter has learned nothing and goes to get his baseball bat.
11|9|open|Peter and Lois are called to school about an essay that Chris wrote. He overhears them doubting how smart he is, and his feelings are hurt.
11|9|A|To make up for it, they let him choose any summer camp. Eager to prove them wrong, he picks a space camp run by NASA.
11|9|A|Chris is lost among all of the brilliant campers. He gives up and calls his parents to come and take him home.
11|9|A|Before they leave, he shows the family around a real space shuttle. Stewie pushes the wrong button and launches them all into orbit.
11|9|A|Chris blames himself as the news spreads that they may never get back. Mission Control has a plan, but Peter breaks the radio while trying to fix it.
11|9|A|With nobody to guide them, they have to land the shuttle alone. Chris uses what he learned at camp to slow it down, and when it starts to spin, he steadies it so that the autopilot can take over.
11|9|end|They land safely, and Chris is cheered as a hero. The family comes home to find that Consuela has tried to make off with their house.
11|10|open|Brian's play, A Passing Fancy, opens at the Quahog Playhouse, and the whole town loves it. He is soon impossible to live with.
11|10|A|Stewie shyly asks Brian to read a play that he has written, too. Brian expects something childish and finds a masterpiece, far better than his own.
11|10|A|Eaten up by envy, he tells Stewie that it is no good and buries the only copy in the yard. Stewie digs it up and understands exactly what happened.
11|10|A|Stewie lets him have it, saying that Brian's work is a pile of clichés that even Peter and Chris could follow. Brian falls apart.
11|10|A|Stewie's play is headed for Broadway, and he makes Brian come along to New York. At a party, famous playwrights tell Brian that his play is the worst they have seen.
11|10|A|Outside, Brian admits that he knew all along. With a dog's short life, he had hoped to be remembered for one thing, and Stewie is moved by his honesty.
11|10|A|On opening night, the audience walks out of Stewie's play. He says that he polished it a little, but really he ruined it on purpose to spare his friend.
11|10|end|Leaving the theater, Stewie says how much he would love to live in New York someday. A pterodactyl swoops down and carries them both off.
11|11|open|Joe has taken a student ID from a rude kid, so he, Peter, and Quagmire use it to get lunch at Harvard. It turns into a very drunken night on the town.
11|11|A|Quagmire wakes up married to Charmese, an aging prostitute who has no plans to leave him. Joe warns that a divorce could cost him everything.
11|11|A|Quagmire does what he can to be a husband, but he cannot stand living with her. She wonders whether he is gay and says that in that case the marriage would be over.
11|11|A|Quagmire eagerly says yes, and she starts to pack. Then she catches him watching the wrong kind of video and demands proof that he likes men.
11|11|A|He asks Peter for the biggest favor of their friendship. Peter agrees, but only if Quagmire takes him out on a proper date first.
11|11|A|After a miserable evening, the two men climb into bed with Charmese looking on. Neither of them can hide how much he hates the idea.
11|11|A|Charmese stops them and says that she can see the truth. She grants him his divorce anyway, because he treated her better than most men have.
11|11|end|The two friends hug in relief, barely dressed, and notice that Quagmire's webcam is on. Peter's horrified family has been watching the whole thing at home.
11|12|open|It is Valentine's Day, and romance is in the air all over Quahog. Peter and Lois plan to spend the whole day in bed, which turns out to be harder than it sounds.
11|12|A|Meg meets an online date who really likes her but steals her kidney for his boss. She makes him finish their day together anyway, and he falls for her and gives it back.
11|12|B|A woman whom Quagmire throws out curses him, and a shock from her hair gadget turns him into a woman. After Joe flirts with him, he decides to enjoy it.
11|12|C|Curious about love in the 1960s, Stewie travels back and falls for a sweet little girl. He kisses her, learns that she is Lois, and is sick to his stomach.
11|12|A|Stewie invites all of Brian's old girlfriends over to explain why he is always single. Brian insults every one of them, and they chase him through the streets.
11|12|B|Mayor West finds his wife, Carol, with the mayor of Weekapaug. He fights the man for her at a park opening and wins her back with a flag pin.
11|12|C|Consuela sneaks across the border to be with her husband, Juan. Chris goes out with Herbert's grandniece, Sandy, after Herbert coaches her.
11|12|end|Night falls, and most of the couples are happy, though Lois's goodnight kiss makes Stewie sick all over again. Peter finally gets to sleep beside Lois and then has a seizure.
11|13|open|Chris is teased at school for his cheap sneakers, and Lois will not buy better ones. He takes money from her purse, and Meg catches him.
11|13|A|Meg promises to keep quiet if he does whatever she says. Her orders go from chores to downright criminal errands, and she has no plan to ever stop.
11|13|B|Stewie is cranky after a bad birthday party until Lois plays an Anne Murray song in the car. He is enchanted, and he soon wins over a sneering Brian.
11|13|A|Chris runs away and moves in with Herbert, and Meg has to hide the fact that he is missing. Herbert is delighted to have some company.
11|13|B|Brian and Stewie argue about what "Snowbird" means and go to Canada to ask the singer. Anne Murray kindly tells them that they are both right.
11|13|A|Chris turns out to be a lazy, messy roommate who takes Herbert for granted. Fed up, the old man throws him out.
11|13|B|Stewie learns that Anne Murray did not write the song and calls her a fraud. He ties her up and makes her sing it anyway, with a gag in her mouth.
11|13|end|Meg finds Chris, tells him that she is sorry, and admits that they need each other to survive the family. Herbert sees them hug and drives off to cry with friends.
11|14|open|Chris builds a birdhouse, and a falcon swoops in and eats every bird. Peter is so impressed that he gets a falcon of his own, Xerxes, and trains it to fetch things.
11|14|A|Peter uses Xerxes to steal a couple's motorcycle. The owner sues and wins all of the family's money, along with the bird.
11|14|A|Lois has to find work, and a man at the job agency likes her voice. She pictures a career in film, but the job is on a phone sex line.
11|14|A|The pay is too good to turn down, and half the men in town become her callers. She comes home exhausted, with no energy left for Peter.
11|14|A|Frustrated, Peter calls a line that Quagmire recommends and is charmed by the voice on the other end. Lois knows at once that it is him, but he has no idea.
11|14|A|Peter asks the mystery woman to meet him, and Lois sadly plays along. He lies about a business trip, and she puts on a disguise and goes to the motel.
11|14|A|The next morning, she reveals who she is, furious that he cheated on her with herself. Peter says that some part of him must have known, which proves that they belong together.
11|14|end|Lois forgives him, and only then does he mention the $7,000 phone bill. Their new passion disgusts the children.
11|15|open|Bored with their evenings at the Clam, the guys try skydiving on Peter's suggestion. He is hooked and keeps jumping, though he hardly ever lands safely.
11|15|A|A crash in Las Vegas puts him in a hospital bed beside a friendly man named Mahmoud. They get along so well that Peter brings him to the Clam.
11|15|A|Mahmoud does not drink or stare at women, so the evening falls flat. Peter prefers his new friend's company anyway and begins to study Islam.
11|15|A|Mahmoud takes Peter to a meeting with his other friends. Peter does not grasp that he has joined a terrorist cell that plans to blow up the Quahog Bridge.
11|15|A|Something Peter says makes Joe and Quagmire suspicious, and they explain what he is mixed up in. He wants to quit, but Joe asks him to stay and wear a wire.
11|15|A|Peter gives himself away, and the plotters force him at gunpoint to drive the van full of explosives. He begs Mahmoud to stop, but it does no good.
11|15|A|Joe reaches the bridge in time and knocks the detonator away. The whole group is arrested, and Peter is thanked for his help.
11|15|end|To celebrate, Peter phones the Clam for a table, and his call sets off the bomb. The bridge blows up, and he tells everyone to run.
11|16|open|One of Mayor West's aides is found stabbed to death. The man had been trying to blackmail the mayor, who is arrested and put on trial for murder.
11|16|A|Twelve Quahog residents are locked in a jury room, and eleven of them vote guilty right away. Only Brian thinks that they should talk about it first.
11|16|A|The others just want to go home and do not trust politicians. Brian shows that the blackmail note was on hotel paper, so somebody may be framing the mayor.
11|16|A|Brian agrees to give in if he is still alone on the next vote. Herbert admits that he has doubts, too, and the arguing goes on.
11|16|A|Quagmire acts out the witness's wild party to prove her story. Instead he proves that she could never have seen out the window, and the vote reaches six to six.
11|16|A|One by one, the jurors switch, including Peter, who finally learns what "guilty" means. Carter is the last holdout.
11|16|A|Pressed by Brian, Carter confesses that he is just angry at the mayor for blocking a land scheme. He breaks down in tears, and Mayor West goes free.
11|16|end|At home, Stewie points out that the real killer is still loose and that people keep dying. The lights go out.
11|17|open|Peter dreams that the family from American Dad! has moved in across the street, and it ends with him being shot. The dream proves to belong to Hank Hill of King of the Hill.
11|17|A|Quagmire plans a trip to the strip clubs of Montreal and has the guys lie to their wives. On the way, Peter fools around with the plane's door, and they crash in the woods.
11|17|A|One of Peter's animal traps breaks Quagmire's legs, so Peter goes for help alone. Just after he leaves, the others find out that they are in somebody's backyard.
11|17|A|Two months later, the search is nearly over when a clue turns up. The family finds Peter hairy, filthy, and grunting like an animal.
11|17|A|The Griffins bring him home and try to teach him to be human. Tapes that he once made for himself only persuade him to run wild again.
11|17|A|Nothing works, so the family sadly drives him back to the forest. As he walks away, Meg says goodbye, and his need to tell her to shut up brings back his speech.
11|17|end|Peter is soon his old self and gets his trip to Montreal at last. Onstage at the strip club is the actress who played Mrs. Garrett, whose doll kept him company in the wild.
11|18|open|A cold makes Peter's voice deep and rough, and Lois finds it irresistible. When he gets better, he does everything he can to catch another one.
11|18|A|He makes himself so sick that he lands in the hospital, just before his bowling tournament. He talks a reluctant Lois into taking his place on the team.
11|18|B|A toy company recalls Rupert because the bear's eyes could come off. Lois mails him back without telling Stewie, who is handed a stuffed giraffe instead.
11|18|A|Lois wins the tournament and trades dirty jokes with the guys like an old pal. They have three tickets to a Red Sox game, and they choose her over Peter.
11|18|B|Stewie and Brian join a factory tour and slip away to the recall room. Thousands of identical bears are waiting there to be burned.
11|18|A|Peter complains that these are the only friends he has. He tries to win them back, but he is so needy that nobody wants him around, and Lois steps aside for him.
11|18|B|Stewie spots the real Rupert on the belt to the furnace and climbs on to save him. Brian throws toy after toy into the machine until a pogo stick jams it.
11|18|end|Overjoyed, Stewie squeezes Rupert tight. One of the bear's eyes pops off into his mouth, and he chokes on it, just as the recall had warned.
11|19|open|The Drunken Clam plays softball against Mort's pharmacy team. Horace pitches to Jerome, who hits the ball straight back at him and kills him.
11|19|B|At the funeral home, Meg looks for the bathroom and walks in on an embalming. She is so calm about it that the undertaker offers her a job.
11|19|A|Jerome feels terrible, but Peter tells him that it was an accident. The guys go to raise a glass to Horace and find that the bank has closed the bar.
11|19|A|Lois will not let them drink at home, so they break into the Clam. In the morning, a demolition crew is outside, and Peter claims the bar as his own and refuses to leave.
11|19|B|Chris hangs around Meg's work and borrows a dead man, Mr. Dugan, to get into R-rated movies. The body falls apart in a swimming pool just before the funeral.
11|19|A|The police surround the bar. Joe is sent in to talk his friends out and ends up joining them against his own chief.
11|19|B|Meg makes Chris lie in the coffin and pretend to be Mr. Dugan. Neither of them knows that the man's face was promised to a transplant patient, and Chris loses his.
11|19|end|Jerome saves the day by buying the Clam with money that he made playing lacrosse. His new customers take the guys' old booth, so they drink on the floor by the trash.
11|20|open|Crime is out of control in Quahog, and the Griffins come home to find that they have been robbed. Peter sells the house online and buys a farm.
11|20|A|The family slowly warms up to the idea, except for Brian. He knows what people mean when they take a dog to a farm, and he briefly holds Stewie hostage.
11|20|A|Country life is pleasant but does not pay, and they are about to lose the place. Brian leaves for college to study farming.
11|20|A|Sheltering from a tornado in the cellar, the Griffins find a meth lab. Lois is all for reporting it, but Peter persuades her to use it just until they are out of debt.
11|20|A|Peter sets up deliveries by pigeon and becomes paranoid, while Stewie buys the ingredients. Brian returns to find the family filthy, jumpy, and in its underwear.
11|20|A|The news shows Quahog flooded with their drugs and worse off than ever. Ashamed, Lois tells everybody to pack, and the farmhouse blows up behind them.
11|20|end|The crime wave has made houses so cheap that they can buy their old one back. Then a former child star comes to the door looking for drugs, and Peter goes to deal with her.
11|21|open|At Quahog's Pride festival, Brian wins a pair of tickets to a Celine Dion show in Las Vegas. Stewie wants to go by his new teleporter instead of a plane.
11|21|A|There is a flash, and nothing seems to happen, so they leave for the airport. They do not know that copies of them have already arrived in Las Vegas.
11|21|A|The copies hit a jackpot at once and enjoy a fancy suite, a Ferrari, and the concert. The originals find their room taken and end up in a dump far from the Strip.
11|21|B|The unlucky pair loses everything, including the tickets home. They borrow from a loan shark and lose that money on a basketball game.
11|21|B|The two pairs accidentally swap backpacks. The loan shark's man catches the lucky pair with no cash, forces Brian to choose who will die, and shoots Stewie.
11|21|B|Broke and hopeless, the other two agree to jump off a hotel roof together. Stewie loses his nerve at the last second, and Brian falls alone, just before Stewie finds the cash in the bag.
11|21|A|The surviving Brian and the surviving Stewie meet at the bus station and realize what the machine did. Each of them lies about how his partner died.
11|21|end|They head home together, with Stewie keeping quiet about the money. In Heaven, the other Brian and Stewie give each other a frosty hello.
11|22|open|Peter sits on Stewie's harmonica in the bathtub, and it gets stuck where nobody wants a harmonica. He makes the best of it with a music act that ends with a pop on national television.
11|22|A|Chris hits it off with Amanda Barrington, whose family owns an exclusive country club. She invites the Griffins there, to the horror of Carter, who is a member.
11|22|A|Carter tries so hard to flatter the Barringtons that they throw him out. Peter is given his place and brings him back as a guest so that everyone can laugh at him.
11|22|A|Carter breaks down in tears and begs for help. Peter puts in a good word, learns that they cannot both be members, and quits, which costs Chris his girlfriend.
11|22|A|On Brian's advice, Peter plans to make Carter look richer than the Barringtons. They arrive by helicopter with a yacht and a limousine, posing as business partners of royalty.
11|22|A|Mr. Barrington is ready to welcome Carter back until Peter ruins the disguise. Carter turns on Peter so cruelly that the club is impressed and lets him in anyway.
11|22|end|Peter is thrown out and goes home happy just to be himself. When Lois asks for money to have her hair done, he cuts it on his own and makes a mess of it.
12|1|open|Peter's breath is so foul that nobody can stand near him. A dentist finds a week-old shrimp stuck in his mouth, and the family celebrates with dinner at the Founding Father.
12|1|A|The waiter tells Stewie that his paper place mat is a real treasure map left by Miles "Chatterbox" Musket. Lois says it is a joke, but Peter believes every word.
12|1|A|His friends laugh at him, so he digs alone and actually finds a chest. It holds a clue to the real treasure, and Peter has already told the whole town.
12|1|A|All of Quahog joins the race. Peter and Lois ditch the family, Meg and Chris team up, and Brian and Stewie follow their own theory in a hot air balloon.
12|1|A|The clue brings everyone to a graveyard on Block Island. Peter fights with his neighbors and even with Chris, and Lois is so disgusted that she leaves him there.
12|1|A|A coffin lid points the crowd to a baseball stadium in Pawtucket. Seeing his friends brawl over nothing, Peter knows that Lois was right and goes home to apologize.
12|1|end|Lois figures out that the treasure is behind a painting at the Drunken Clam. The chest holds nothing but an expired coupon for the restaurant where it all started.
12|2|open|Lois makes Peter buy a new shirt for church, and a salesman spots a lump on his neck. Dr. Hartman opens it up and finds a tiny, talking twin.
12|2|A|Peter names him Chip and takes him home, still attached. Chip frightens the children at first, but his cheerful love of life soon wins everybody over.
12|2|A|Chip wants to try everything, and Peter wants to sit down. After Chip has a fling with Peter's boss, Angela, Peter decides that he has to go.
12|2|A|Dr. Hartman separates them, but the family insists that Chip live with them. He redecorates the house and plays with the children, and Lois says that Peter used to be fun like that.
12|2|A|Mad with jealousy, Peter tries to feed Chip to a dingo. Chip survives, realizes that he is not wanted, and slips away.
12|2|A|The family goes out to search for Chip, leaving Peter alone. Wearing high heels, he falls down the basement stairs and breaks his leg.
12|2|A|Chip comes back, makes a splint, and drags his brother to safety. Peter is ashamed of himself, and the two finally make peace.
12|2|end|Chip decides to see the world and floats away under an orange balloon. A narrator reveals that he ended up with a part on a television sitcom.
12|3|open|Quagmire needs a new computer and takes Peter and Joe shopping for one. Peter soon ruins it. The repair clerk, Sonja, sees what is on it and likes Quagmire's taste.
12|3|A|Their first date is so wild that he wakes up drugged and handcuffed, and he thinks that he has found his soulmate. His friends tell him to be careful.
12|3|B|Looking for Halloween decorations, Lois finds Oscar, Stewie's first teddy bear. Stewie wants nothing to do with him, then starts meeting him in secret in the attic.
12|3|A|Sonja's demands get stranger and rougher, and Quagmire hides his black eyes behind sunglasses. When he seems to have doubts, she beats him and locks him in the trunk of his car.
12|3|B|After a quarrel, Stewie hands Rupert over to Brian so that he can be with Oscar. He is horrified when he sees how Brian treats the bear, and he wants him back.
12|3|A|Ida has not seen Quagmire for days and asks Peter and Joe for help. They search the seedy side of town and find him tied up in a storage container.
12|3|A|Sonja catches them and pulls the trigger on Joe's own gun. It is not loaded, so he tackles and arrests her, and Quagmire is free.
12|3|end|Stewie and Brian let Rupert choose between them, and the bear tips over toward Stewie. Up in the attic, poor Oscar does not take the news well.
12|4|open|Meg bumps into Mike Pulaski, a violent new student, and spills her lunch all over him. He promises to beat her up after school on Friday.
12|4|A|Meg tries hiring jocks, changing schools, and getting expelled, and nothing works. Even her friends decide that it is safer not to know her.
12|4|B|Peter strolls around the house naked and finds out how much it bothers Brian. Naturally, he starts doing it everywhere, just to torment him.
12|4|A|Quagmire finds Meg crying in the restroom. He once let a bully run his life and does not want the same for her, so he offers to train her.
12|4|B|Peter's pranks get more and more extreme, and Brian asks Stewie for advice. Stewie tells him to fight nudity with nudity and shave off all his fur.
12|4|A|On the day of the fight, Mike pounds Meg until she remembers her natural weapons. She pops a pimple in his face and grosses him out so completely that he melts.
12|4|B|Peter comes at Brian for one more prank and sees him hairless and wrinkled. He is so horrified that he promises to stay dressed, and Brian borrows Stewie's clothes until his fur grows back.
12|4|end|Meg has won her fight, and Mike will not be bothering her again. The victory does her little good, because viewers learn that a hot dog will kill her within a year.
12|5|open|A price war makes flights to Europe cheap, but Peter does not want to go. Lois tricks him onto a plane to Italy by saying that they are headed for a water park.
12|5|A|Angry about the lie, Peter sulks in the hotel room while Lois sees the sights. Brian makes him look out the window just as she rides off with a local man on a scooter.
12|5|A|Peter gets a lesson in charm from Dean Martin and sets out to win back his wife with an Italian accent. She resists at first, and then she is swept away.
12|5|A|Their marriage has never been better, so Peter burns the family's passports. From now on, he announces, the Griffins live in Italy.
12|5|A|Within a month, they are more Italian than the Italians, and Meg is dating a man named Mario. But Peter has no job, and Lois starts to worry about money.
12|5|A|The consulate makes new passports sound impossible. The family stows away on a cargo ship among a load of adult dolls and tries hard not to move.
12|5|end|Back in Quahog, they agree that it was a wonderful trip. Mario comes to take Meg away, and the two run off together through a level of his video game.
12|6|open|Brian and Stewie race away from Native American warriors in a changed America. Guns that they left behind at Jamestown have rewritten history, and they barely manage to put it right.
12|6|A|Stewie has had enough of narrow escapes, so he has his time machine crushed at the junkyard. The two come home with an old street hockey net that they found there.
12|6|A|They are setting up their first game when a speeding car hits Brian and drives off. The vet can do nothing, and the family gathers to say goodbye.
12|6|A|Brian tells them that he loves them, and he dies. Stewie tries to rebuild the time machine, but the man who sold him the parts is dead.
12|6|A|A month after the funeral, the house is still full of gloom. Lois suggests a new dog, and Peter picks Vinny, a smooth-talking Italian from the pet shop.
12|6|A|Vinny cooks, jokes, and charms everybody from Meg to the guys at the Clam. Stewie sees him as an intruder and tries to break his spirit.
12|6|A|One night, Vinny hears Stewie crying. He talks about the owner whom he lost, and Stewie learns that the new dog understands exactly how he feels.
12|6|end|Stewie accepts Vinny as part of the family. The dog lies down beside the crib, just where a friend is needed, and they go to sleep.
12|7|open|Quagmire is hiding out at the Griffins' house when a bee scares him and Peter. They scream in perfect harmony and discover that they can sing together.
12|7|A|They stop at Mort's pharmacy for paper to write songs on, and he talks himself into being their manager. Their first show, at the library, becomes an online hit.
12|7|A|They wow the crowd at a music festival, and a slicker manager makes them an offer. They fire Mort on the spot and get ready to tour.
12|7|A|Lois wants Peter home for Thanksgiving, but he goes anyway. The two folk singers enjoy the crowds, the fans, and a life on the bus.
12|7|A|Success goes to Peter's head, and he starts making every decision for both of them. Quagmire gets angrier with each stop on the tour.
12|7|A|On Conan O'Brien's show, Peter drops his pick into his guitar in the middle of a song. Quagmire smashes the instrument and walks off, and the duo is finished.
12|7|end|On Thanksgiving, Peter begs his family to forgive him, and he and Quagmire make up. Then he steps back onto the tour bus, and it is clear that he cannot face giving up fame.
12|8|open|The Griffins arrive at the mall for the Christmas carnival and learn that it has been canceled. Stewie smashes up the place, and Vinny finds out that Carter is to blame.
12|8|A|Carter hates Christmas, so Peter tries to fix him with eggnog, a fake letter, and worse. What finally works is telling him that people think he is Jewish.
12|8|B|The carnival is back on, but Stewie does not care. When the mall Santa asks what he wants, he realizes that he only wants Brian.
12|8|B|Vinny does his best to act like Brian, books and all, and it does not help. Then Stewie spots an earlier version of himself at the mall, on a shopping trip through time.
12|8|B|That Stewie still has a working return pad. Vinny distracts him with flattery and steals it, and he and Stewie say a warm goodbye, since they will now never have met.
12|8|B|Stewie jumps back to the day of the accident and shoves Brian out of the car's path. He explains everything, returns the pad, and fades away with Brian thanking him.
12|8|end|On Christmas morning, Brian is alive and home with his family. He thanks Stewie for saving his life, and this Stewie has no idea what he is talking about.
12|9|open|Frank is retiring, so Angela puts Peter in charge of the brewery's forklift. He has the time of his life with it and accidentally destroys a beached whale that he meant to save.
12|9|A|Peter drinks a whole vat of beer, passes out at the controls, and drives through a wall into a meeting. Two executives go to the hospital, and he is fired.
12|9|A|Weeks go by without a paycheck, so Lois takes a job as an assistant manager at a grocery store. Peter stays home to cook, clean, and look after the children, and does all of it badly.
12|9|A|When Lois comes home in a romantic mood, Peter finds that he cannot perform. The family makes fun of him, and Dr. Hartman's pills do nothing.
12|9|A|Joe and Quagmire try some very hands-on cures, all of them useless. Quagmire finally points out that the trouble began when Peter lost his job.
12|9|A|Quagmire pleads with Angela, who has replaced Peter with a studio audience. Peter hands her a homemade coupon for a second chance, and she accepts it.
12|9|end|Peter rushes to the grocery store to tell Lois that he is working again in every way. They celebrate right there on a pile of bread, and a passing shopper is impressed.
12|10|open|Peter and Lois come home from their anniversary, and Stewie cannot sleep. Peter sits down to read him some fairy tales, starring everybody they know.
12|10|A|In the first, Peter is Jack, who trades the family cow, Brian, to a troll for magic beans. His wife, Lois, throws them out, and a beanstalk grows overnight.
12|10|A|Jack climbs up, steals a golden goose who looks like Stewie, and wakes Chris, the giant. The beanstalk is cut down, the giant falls, and the couple is rich but no happier.
12|10|B|Next, Stewie is Red Riding Hood, chatting with Brian's Big Bad Wolf on the way to Grandma's. The wolf gets there first and eats her.
12|10|B|Neither of them can be bothered to keep up the disguise. Peter's woodsman bursts in and cuts the wolf in half, then runs next door, and it seems that he is just a maniac.
12|10|C|Then Lois is Cinderella, bullied by her stepsisters, Meg and Stewie. Mayor West, her fairy godmother, turns Joe into a carriage and sends her to the ball.
12|10|C|She dances with Peter's Prince Charming and loses her slipper at midnight. He finds her the next day and marries her, and it lasts for seven whole months.
12|10|end|Stewie is asleep at last. Peter says goodnight to the other children without noticing that something is badly wrong in both of their rooms.
12|11|open|Brian's teenage son, Dylan, wants to visit, and Brian cannot be bothered. Then he learns that Dylan is on a Disney Channel show, and he is suddenly a devoted father.
12|11|A|Brian uses the reunion to get himself hired as a writer on the show. He looks down on the other writers and fills his scripts with material no children's show could use.
12|11|B|On a hunting trip, Quagmire asks Peter to stop waving his gun around. Peter shows him that it is perfectly safe and shoots him in the arm.
12|11|A|Brian is fired, and Dylan realizes that his father only came for the job. He tells him exactly what kind of parent he is and wants nothing more to do with him.
12|11|B|Quagmire ends the friendship, and he and Peter fight over Joe. Joe chooses Quagmire, and Peter is so miserable that Lois has to talk him out of despair.
12|11|A|Brian is truly sorry, but he is banned, and the studio guards beat him up when he sneaks in. Stewie wins a part as a cool teen, Zac Sawyer, and delivers the apology in the middle of a scene.
12|11|B|Peter offers to let Quagmire shoot him, never expecting a yes. They wrestle over the gun, Joe shoots Peter in the arm, and Quagmire then shoots him in the head to call it even.
12|11|end|Dylan meets Brian in the park and gives him another chance. Peter can barely think or move, but he is delighted that the three friends are together again.
12|12|open|Peter eats a tube of raw cookie dough and has a humiliating accident at work. He comes home to a houseful of people, sure that they have heard, and learns that his mother has died.
12|12|A|At Thelma's funeral, Peter meets her best friend, Evelyn, a lonely widow. They comfort each other, and soon he is treating her as a new mother.
12|12|B|Brian mentions at the service that everybody dies sooner or later. It is news to Stewie, and he is terrified.
12|12|A|Evelyn gives Peter a kiss that is not motherly at all. She blames her medicine, but she keeps trying, and he breaks off the friendship.
12|12|B|Brian takes Stewie to a synagogue, a Buddhist temple, and a church to hear what comes next. None of it helps, and then Brian says that he believes in nothing at all.
12|12|A|They meet at Thelma's grave, where Evelyn admits that she took advantage of him. Peter says that he was only looking for his mother, and they forgive each other.
12|12|A|He hugs her so hard that he breaks her back and kills her. In a panic, he props her up on a bench and leaves her for the groundskeeper.
12|12|end|Brian stops Stewie from giving up and tells him to find something to live for. Stewie picks singing and songwriting, and Brian's sympathy runs out at once.
12|13|open|Peter and the guys, with Cleveland visiting, cheer for the Patriots against Buffalo. The team throws the game away and loses for the tenth time in a row.
12|13|A|The winning players thank God on television. Peter decides that God must be fixing the games and sets out with his friends to have a word with Him.
12|13|A|They try a church, but there is a sad funeral inside. In Nashville, Carrie Underwood thanks God for her success but does not know where He lives.
12|13|A|The search goes on through Greece, Jerusalem, and India. All they find is Chronos, the god of time, who can only tell them what time it is.
12|13|A|They give up and go home to the Clam, where Death stops by. He offers to take them straight to Heaven.
12|13|A|God admits that He makes the Patriots lose because their coach, Bill Belichick, never smiles. If the guys can change that, He will leave the team alone.
12|13|A|Belichick sits stone-faced through everything they try. Then Peter describes the medical care that Joe needs, and the coach finally cracks up.
12|13|end|The deal is done, and Lois says that Peter should have asked for something bigger. He says that he did make one more wish, and Meg begins to fade away.
12|14|open|Chris wants to do something with his father, and Peter is not interested. Then Carter breaks his leg on an escalator, and only Chris is willing to look after him.
12|14|A|The old man and the boy hit it off. Chris teaches him to order pizza online, play in a garage band, and generally act like a teenager.
12|14|A|Once he is healed, Carter tries to pay Chris, who will not take a cent. Carter is so touched that he makes his grandson the only heir to his fortune.
12|14|A|Peter is furious and tries to destroy the will, then changes tactics. Suddenly he dresses like Chris and wants to be his best friend, but nothing works.
12|14|A|The guys joke that whoever marries Chris will be set for life. Peter takes it seriously, tricks Lois into signing divorce papers, and proposes to his own son.
12|14|A|Chris agrees, and they drive to Vermont, planning the wedding along the way. It is the most time that the two of them have ever spent together.
12|14|A|Lois and the family interrupt the ceremony. Chris says that he always knew it was about the money, but he just wanted to be with his dad.
12|14|end|Ashamed, Peter calls it off, and they agree to be father and son. He closes with some thoughts on love in the style of a famous New York filmmaker.
12|15|open|Peter notices that his coworker Stella gets extra breaks because she smokes. He lights up to get out of work, and soon he is hooked.
12|15|B|Brian drives Chris to school, and Stewie sees four bullies pick on him. Stewie writes some comebacks for him, but Chris ruins every one.
12|15|A|Lois wants Peter to quit, so he sneaks cigarettes all day and gets jumpier and grayer. At a clinic, a man named Mr. Stone sees the perfect face for his campaign against smoking.
12|15|B|Stewie hides in Chris's backpack and feeds him lines. Chris flattens the bullies, rescues Neil Goldman, and is soon running for class president.
12|15|A|Peter becomes a celebrity, but he has to keep smoking so that he looks sick enough. Lois watches in horror as the fame and the cigarettes wear him down.
12|15|B|Stewie wants to stop, and Chris locks him in the backpack. At the debate, Stewie tells him that he has become a bully himself, so Chris quits the race and says that he is sorry.
12|15|A|Mr. Stone decides after a NASCAR event that Peter is not very interesting and drops him. Peter is ready to return to his old life.
12|15|end|Lois and Brian explain that the damage to his body cannot be undone. Peter does not care for that and asks for a happier ending instead.
12|16|open|A package for Quagmire comes to Peter's house, and Peter opens it and finds a whip. He has a wonderful time cracking it at people all over town.
12|16|A|At the Clam, three tough strangers are sitting in the guys' booth. They scare off Peter, Joe, and Quagmire, who have to sit at the bar like tourists.
12|16|B|After watching an old Western, Stewie persuades Brian to become blood brothers. He wakes up with a cold sore, and Brian has to admit that he has herpes.
12|16|A|Word gets around that the guys backed down. Quagmire's crew ignores him, Bonnie rejects Joe, and Chris takes over as man of the house.
12|16|B|Stewie's disguise fails at school, and everyone runs from him. Chris says that Brian infected him the same way, and the brothers team up to ruin Brian's dates and his reputation.
12|16|A|Lois orders Peter to go back and fight. The guys are badly beaten, but he makes a stirring speech about all that his family and friends have lived through in that booth.
12|16|B|Brian asks why Stewie is being so cruel. Stewie says that what hurt was the lie, and Brian apologizes and promises to be honest.
12|16|end|The strangers turn out to be soldiers about to ship out to Afghanistan, and the whole bar cheers for them. Peter and his friends look worse than ever.
12|17|open|Lois asks Peter to take Stewie to the park. He gets bored, sneaks off to the Clam, and rushes back so fast that he brings home the wrong baby.
12|17|A|He tries to hide the mistake until a stranger shows up with the real Stewie. Lois calls him an idiot, and this time it really hurts him.
12|17|A|Quagmire tells him to broaden his horizons. Peter takes a business trip that Stella turned down and spends his free time in Chicago's museums and theaters.
12|17|A|More trips follow, to San Francisco, St. Louis, and New York. Peter comes home well read, well dressed, and interested in everything.
12|17|A|The new Peter is unbearable. He lectures his friends, swaps the television for a bookcase, and makes everyone around him feel slow.
12|17|A|Brian catches Lois watching a hidden television. She admits that she misses the husband who never made her feel stupid, and she comes up with a cure.
12|17|end|Lois sends Peter to Tucson, which she considers the dumbest city in the world. He comes back as his old foolish self, and she and Brian could not be happier.
12|18|open|After a news report about a boy who stayed up too long, the guys bet on who can go without sleep the longest. By hour 62, they are seeing things, and Peter wins.
12|18|A|He celebrates with a family dinner, where Chris runs into a classmate, Pam. She is Jerome's daughter, and before she leaves, she surprises him with a kiss.
12|18|A|Chris introduces Pam as his girlfriend. Jerome forbids her to date a white boy, and Peter calls him a racist, though he is hardly comfortable himself.
12|18|A|Peter invites Jerome and Pam to dinner to smooth things over. His song about the good things white people have done makes Jerome even angrier, and he takes Pam home.
12|18|A|Heartbroken, Chris runs away with Pam, and Meg finds their note. The two fathers have to get into one car and look for them.
12|18|A|A policeman stops them and harasses Jerome for no reason. Peter sees what he puts up with all the time, and Jerome explains why he is so protective.
12|18|A|They find the young couple hiding in a motel, and Jerome is furious. Peter agrees out loud that the races should stay apart, and hearing it makes Jerome ashamed.
12|18|end|Jerome apologizes and gives Chris and Pam his blessing. Then Peter asks him for help with the other bed, where Randy Quaid is out cold.
12|19|open|At a college fair, Peter and Lois are amazed to learn that Meg is a top student. She has an interview at her favorite college, and Peter loses a bet and has to drive her.
12|19|B|Looking for a quiet place to read, Brian goes outside and is sprayed by a skunk. No bath helps, so Lois makes him live in the yard until the smell wears off.
12|19|A|Peter ignores Meg on the drive until she plays his favorite Bob Seger song on a diner jukebox. For the first time, they talk, and they find that they like each other.
12|19|A|They crash a campus party together and miss the interview. Lois is furious, but Meg says that she has never had this much fun with her father.
12|19|B|Out in the yard, Brian learns that he can hunt and that he runs faster on four legs. He decides that he was meant to be wild and will not come in, even when Stewie begs.
12|19|A|Peter's stunts get crazier, and Meg is worn out. Lois will not rescue her, because learning to deal with him is part of growing up.
12|19|B|The first clap of thunder ends Brian's life in the wild. He races for the house, forgetting all about his freedom.
12|19|end|Meg sets up a new interview and tells Peter that she needs a father more than a party friend. She goes alone and gets in, though college does not treat her kindly.
12|20|open|Cleveland walks into the Clam with news: his show has been canceled, and he is back for good. His friends welcome him by making fun of it for as long as they can.
12|20|A|The Browns' old house is a wreck after all its tenants, but the family fixes it up. Then Chris breaks an heirloom vase over Rallo's head, and Donna spanks him.
12|20|A|Lois is outraged, and Donna calls her a bad mother. They declare war on each other and forbid their husbands to be friends.
12|20|A|Peter and Cleveland meet in secret, first on an airplane and then during a fake traffic stop. Their wives find out, and Peter ends up sleeping on the couch.
12|20|A|Chris says that they should get the women to make up instead. The men trade plans by flashlight in Morse code, and every scheme fails.
12|20|A|At Susie's first birthday party, there is a three-legged race. Peter turns down Lois and chooses Cleveland, and both men finally stand up to their wives.
12|20|A|Peter twists his ankle, and Cleveland cannot carry him, so they hug and roll toward the finish line. Moved by the sight, Lois and Donna call off the feud.
12|20|end|Peter and Cleveland come in second and do not mind at all. Back at the Clam, everyone is together again and right back to insulting The Cleveland Show.
12|21|open|Peter and Chris charge at each other with mattresses and break the television in the middle of Stewie's show. He throws a fit, is sent to bed, and wishes that he had never been born.
12|21|A|The next day, he rebuilds his time machine and goes back three years to break up his parents. They are young, silly, and very much in love.
12|21|A|He runs up Lois's credit cards and shaves Peter's head, and they only like each other more. Then he gives away Peter's magazines and writes insults on the walls.
12|21|A|That does it. Peter walks out, and Stewie fades away, only to be born into a rich family in a grand English manor.
12|21|A|At first he loves the luxury. But his new brothers are smarter than he is, his parents leave him to the servants, and he makes an enemy of little Cousin Earl.
12|21|A|Stewie misses being the clever one in a family that loves him. He sneaks into his father's laboratory at Oxford and builds a crude time machine.
12|21|A|He warns his earlier self about what is coming, and the two of them put an old love note from Peter in the refrigerator. Lois finds it, and the marriage is saved.
12|21|end|A falling studio light finishes off the British Stewie, and ours goes home happy. Then Cousin Earl turns up from the other timeline and shoots him in the arm.
`;
