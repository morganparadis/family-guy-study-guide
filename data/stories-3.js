// Every episode's whole story, beat by beat, in our own words: seasons 13 to 18.
// season|episode|open, A, B, C, or end|what happens
const STORIES_3_RAW = String.raw`
13|1|open|Peter's new newspaper comic strip insults women so badly that an angry crowd forms, and the Griffins have to flee Quahog in the station wagon.
13|1|A|Their car is stolen at a gas station outside Springfield. Homer Simpson meets them at the Kwik-E-Mart, the police are no use, and the Simpsons take the whole family in.
13|1|B|Bart teaches Stewie skateboarding, slingshots, and prank calls. Stewie is so devoted that he kidnaps and tortures Nelson, the bully who picks on his new hero.
13|1|C|Lisa tests Meg for a hidden talent and is jealous to find she is a natural on the saxophone. Chris and Brian, meanwhile, lose the Simpsons' dog and have to fake his presence.
13|1|A|Peter and Homer find the stolen car and celebrate at Moe's, until Homer tastes Pawtucket Patriot Ale and realizes that it is just Duff with a different label.
13|1|A|Duff sues, and Peter must defend his brewery in a courtroom packed with both towns. Judge Fred Flintstone says both beers copied his own, but he still rules for Duff.
13|1|A|Homer tries to make up, Peter lashes out, and they brawl across Springfield, through nuclear waste, and into outer space. Beaten to a pulp, they agree to admire each other from far away.
13|1|end|Back home, the comic strip is forgotten and nobody comes to shut the brewery. Stewie claims to be over Bart, then fills a chalkboard with promises to stop thinking about him.
13|2|A|At a pool party at the Swansons' house, Peter discovers that Joe has secretly written a children's book about a squirrel who cannot walk. He pushes Joe to send it to a publisher.
13|2|A|The book sells, and Joe hides behind a pen name so that the other cops will not tease him. His stiff first reading scares the children, so Peter jumps in and wins them over.
13|2|B|Brian spots a runner named Chloe at a coffee shop and claims to be one, too. Their first date is a run, and he gets hooked on the high.
13|2|A|Now the public face of the author, Peter gets laughs on Tom Tucker's show by mocking disabled people. Joe objects, Peter will not stop, and Joe quits his own book.
13|2|B|Brian grows bony, smug, and hard to live with. He even drops Chloe so that nothing will interfere with training for the Quahog Marathon.
13|2|A|Peter writes a sequel with help from Quagmire and Cleveland, and it is so dirty that parents drag their children out. The publisher fires him.
13|2|B|Brian's overworked leg snaps as soon as the marathon starts, and the other runners trample him. Stewie, who had warned him, visits with thoughts about itching inside a cast.
13|2|A|Peter finds Joe throwing away his writing supplies and apologizes. Joe forgives him, admitting that the book would never have been published without his push.
13|3|open|News of an earthquake in Haiti inspires Lois to hold a blood drive. She bribes Peter into donating with cookies from her grandmother's recipe, and he is so impressed that he suggests a shop.
13|3|A|The bank's manager turns out to be Cookie Monster, who needs one taste to approve the loan. The new store opens under the name Peter's Wife's Cookies, but hardly anyone comes.
13|3|B|Stewie cannot sleep without a bedtime story from Lois. Tired of hearing about it, Brian gives him strong cough medicine, and Stewie soon wants much more than one dose.
13|3|A|Quagmire advises Peter that sex sells, so Peter staffs the counter with women in bikinis. Lois is furious until she sees the money, and she grudgingly lets it continue.
13|3|B|Drunk on medicine, Stewie takes his Big Wheel for a ride and hits another child. He comes home to find that Brian and his toys have organized an intervention.
13|3|A|Peter goes further and turns the bakery into a strip club with cookies. Lois walks out, Peter comes home to admit he was wrong, and she gives the shop back to the bank.
13|4|open|Peter pulls Brian's old rope toy out of the couch, and the two fight over it. Peter ties it to his car with Brian still biting down, and a fire hydrant takes out all Brian's teeth.
13|4|A|Lois refuses to pay for a dog's dental work. Brian weeps at the Clam until Quagmire, of all people, lets him use his own dentist and his own account.
13|4|A|The dazzling new teeth embarrass Brian at first, then go to his head. A passerby mistakes him for a real estate agent, and the real agent offers him a job.
13|4|A|Brian can sell anything, so his boss gives him a horrible condo that nobody will take. When Brian overhears that Quagmire has bonus money, he has his buyer.
13|4|A|He repays the dentist money to win some trust, shows a misleading video, and invents interest from a pilot Quagmire hates. Quagmire signs, then sees the actual dump.
13|4|A|Joe explains that a buyer has 72 hours to cancel, so Brian hides in a motel. Quagmire is already in the room, waiting for him.
13|4|A|Brian says that Quagmire may be his only true friend, a touching speech meant to run out the clock. Quagmire grabs a lamp and smashes the teeth he paid for.
13|4|end|With his smile gone, Brian's real estate career is over. He goes back to his old life, and the family tries to comfort him.
13|5|open|A cheap J. C. Penney version of the big Thanksgiving parade starts the holiday. Lois then finds the turkey gone, along with photos in which Peter says that he and Brian ate it.
13|5|A|Sent out for a replacement, Peter and Brian try every store within 60 miles and buy the last bird. Peter then drives Brian's Prius into the water and rescues the turkey first.
13|5|B|With Peter missing and guests on the way, Stewie urges Chris to be the man of the house and coaches him through the job.
13|5|A|They are thrown off a bus, wreck a stolen bicycle, and lose the turkey to an armed driver. Peter then admits that he ate the first bird alone and framed a sleeping Brian.
13|5|A|Passing the zoo, Peter decides to steal a turkey there. Brian falls in with the lions, Peter saves him with a dead flamingo, and they ride home on the zoo's tram.
13|5|B|Chris handles the pressure by getting drunk while Lois stalls her hungry guests. Stewie is about to take over the dinner when Peter finally walks in.
13|5|A|Peter cannot bring himself to kill the bird and gets permission to seat it as a guest. A drunken Chris staggers in with a shotgun, and dinner is served after all.
13|5|end|Peter signs off by cheerfully reporting that within four years he and Lois were divorced and Stewie was dead.
13|6|A|Shopping before Christmas, Peter and Lois run into Jesus at the Quahog Mall. He is still in town because things at home with his father are awkward.
13|6|A|His apartment is so gloomy that Peter takes him to the Clam. While planning his birthday, the guys learn that he has never been with a woman, and they vow to fix that.
13|6|A|Speed dating gets them nowhere. Then Lois is kind to him, and Jesus decides that she is the one, offering Peter an expensive massage chair for his permission.
13|6|B|Stewie sees Rupert picking out a heart necklace and is sure that it will be under the tree for him.
13|6|A|Lois reluctantly leaves with Jesus while Peter enjoys his chair at the bar. The other customers then reveal that Jesus pulls this lonely virgin act on somebody every year.
13|6|A|Peter races to the hotel by toboggan, but Lois has already called it off for the sake of their marriage. Jesus claims it was all a lesson about temptation and gets out fast.
13|6|end|Rupert's gift to Stewie turns out to be a Joni Mitchell album. Stewie cries as it plays, and we see the necklace on Mayor West.
13|7|open|Principal Shepherd tells Peter and Lois that Chris will repeat ninth grade unless he passes his history final. Peter's coaching is no help at all.
13|7|A|Stewie and Brian take Chris through time instead, telling him that he is only dreaming. They watch Jefferson pitch the Louisiana Purchase and meet Hemingway, who cannot survive a chat with Brian.
13|7|A|They see D-Day, Washington crossing the Delaware, and Jane Austen. Brian slips away to kill Pavlov for what he did to dogs, and Chris still learns nothing.
13|7|A|Stewie calls him a moron. Hurt, Chris storms off with the return pad and boards the Titanic, so the other two have to jump aboard and search for him.
13|7|A|They make up with him in the dining room just as the iceberg hits, and water ruins the pad. Dressed as women, they reach the lifeboats too late.
13|7|A|Chris makes room by throwing an officer overboard, and Stewie apologizes and praises his strength. Once on dry land, Stewie fixes the pad and takes everyone home.
13|7|end|Chris wakes up as clueless as ever. Luckily, the officer was an ancestor of his history teacher, who was never born, and the replacement does not believe in tests.
13|8|open|Meg is nervous about the SAT, and her friends suggest paying a smart person to take it. Neil says no, so she flatters Brian about his novel until he agrees.
13|8|A|Brian sits the test dressed as Meg and scores a miserable 1,000 out of 2,400. His whole idea of himself as the family genius falls apart.
13|8|A|Peter, a veteran of not being smart, shows him how much fun it is. They enjoy a demolition derby and a trip to Florida, and Brian has never been happier.
13|8|A|Stewie is puzzled by how fast his friend is changing. Then Brian's nose gushes blood, he collapses, and Dr. Hartman finds a harmless tumor that has been dulling his mind.
13|8|A|Brian likes his new life and refuses surgery. Stewie lures him to opera, yoga, and a fancy restaurant, but none of it brings the old Brian back.
13|8|A|Stewie nearly accepts it, until Peter and Brian plan to spend an evening breathing car exhaust in the garage. He tricks Brian into surgery by promising him a bonus body part.
13|8|end|Brian wakes up as his old snobbish self and thanks Stewie bitterly for ending the happiest days of his life. Peter got the bonus operation for real, and it does not hold.
13|9|open|A photographer at Stewie's preschool graduation offers Meg a modeling job. Peter and Lois cannot believe it, and Peter tears off his own ears.
13|9|A|After the shoot, Meg learns that the pictures were only of her feet, for people with a very particular interest. She is uneasy until she sees how popular they are.
13|9|B|Brian tells Stewie that a preschool graduation means nothing. Stewie quits school to see the world, and the two of them end up at a folk festival, with Stewie disguised as an adult.
13|9|A|Chris comes across the photos online and shows his parents. They order Meg to stop, and she stands up to them for never believing in her and leaves for a party.
13|9|B|Brian and Stewie fall for a hippie named Cassandra and sabotage each other. She dies of an overdose in her tent, and they leave her at a cliff that is already crowded.
13|9|A|Peter and Lois get the party's address from Quagmire and reach Meg in time, saying they are sorry. The 50 waiting men were promised a foot, so they lend them one of Joe's.
13|9|end|Stewie returns to preschool feeling worldly. Joe, who was kept busy watching Tower Heist, comes to the door convinced that his foot is pregnant.
13|10|A|Meg's field trip has to be paid for by check, and Peter learns that his checks are fake. To open a real account, he needs his birth certificate.
13|10|A|The certificate says that his first name is Justin and that Peter is only his middle name. He becomes the hip, tattooed young man that he thinks a Justin should be.
13|10|B|Quagmire is arrested because a girl he met at Peter's big party was underage. Joe is the officer who has to take him in.
13|10|B|Quagmire's mother, Crystal, returns to defend him. She once had a wild love life and is now deeply religious, and he cannot stand hearing her preach.
13|10|B|His friends are such poor character witnesses that Quagmire testifies himself and blames his childhood with Crystal. The judge gives him 20 years and one last day of freedom.
13|10|B|Crystal asks to have him released to her care, but the judge refuses. Quagmire tells her that he would rather sit in prison than take her advice.
13|10|end|As Quagmire gets ready to report, the judge arrives to say that he is free. Crystal won the man over by spending the night with him, and mother and son make peace.
13|11|open|Someone steals Stewie's tricycle, and Peter and the guys go after the thief. Peter cracks a boy's alibi by noticing that his lemonade still has solid ice after hours in the heat.
13|11|A|Another kid hires them right away, so the guys open a detective agency. A run of neighborhood thefts becomes their big case, and a hidden camera catches Chris.
13|11|A|In Chris's room they find Heather, a life-size girlfriend built out of stolen things. Lois is alarmed and sends Peter to put a stop to it, but he gives Chris dating tips instead.
13|11|A|Flowers arrive, and Lois is thrilled until she reads that they are for Heather. She realizes that her son is a better boyfriend to a doll than Peter is to her.
13|11|A|Lois brings Peter along on Chris and Heather's picnic, hoping that he will pick up some romance. He ruins it again and again.
13|11|A|Eaten up by jealousy, Lois steals Heather at night, stabs her, and buries her in the woods. In the morning she tells Chris that she has no idea where the doll went.
13|11|A|Chris is so heartbroken that Lois confesses and shows him the grave. She tells him that a real girlfriend treated that well would make him happy.
13|11|end|Chris comes home with a dominatrix who already knows Peter's name. Peter kneels like a quarterback, hoping to run out the clock before Lois asks why.
13|12|A|Brian wants more time away from Stewie. After watching Joe and Bonnie with baby Susie, Stewie decides that a child would bring the two of them together again.
13|12|A|He collects Brian's DNA, builds a machine to inject it, and makes himself pregnant. He sells Brian on it as a second chance to be a good father.
13|12|B|A news report about somebody's hit video convinces Peter, Joe, Cleveland, and Quagmire that they can be internet stars, too. They start filming at the Clam.
13|12|A|Brian is dragged along to the checkup, the shopping trip for bigger clothes, and the pregnancy photo shoot.
13|12|B|Nobody watches their videos, not even Joe's string of terrible movie impressions. Someone else's clip of Chris struggling to cross a street makes the news instead.
13|12|A|Stewie goes into labor at McBurgertown, and Brian delivers a whole litter of half-dog, half-human babies in his car before they can reach the hospital.
13|12|A|The babies have health problems, the costs worry them, and the strain is ruining both parents. They admit that this was a mistake and leave the litter at an animal shelter.
13|13|A|Joe and Quagmire squabble at the Clam over how much the oceans weigh, and Cleveland calms them down so well that he decides to become a therapist.
13|13|A|Peter and Lois become patients. Told to include his wife more, Peter shares his golf and helps with laundry, and he is soon desperate for some time alone.
13|13|B|Meg needs money for the prom, and nobody wants her Beanie Babies. Quagmire helps her get a job with airport security, where she is taught to be rude.
13|13|A|Peter blames Cleveland and threatens to tell Donna what he did with a stripper at his bachelor party. Terrified, Cleveland disappears.
13|13|B|Compared with everyone else at the airport, Meg is a great beauty, and she loves the attention. Jealous coworker Marla attacks, and Meg wins with a homemade flamethrower.
13|13|A|The guys search for two days, with frequent detours for miniature golf. They find Cleveland hiding in his closed deli, which he calls one of his many failures.
13|13|B|Marla gets even by planting missing security bins in Meg's locker, and the boss fires her. Peter asks about her day, then hurries her along because the show is ending.
13|14|open|At the Clam, the guys argue over whether the pudding on a new billboard is real. Peter climbs up to check and finds a boy who has been missing for a week.
13|14|A|Mayor West gives Peter the key to the city. Joe has spent years protecting Quahog without any thanks, and the sight of it breaks something in him.
13|14|A|Joe quits the police, leaves Bonnie, and announces that he will live for thrills. The guys join him on a wild road trip toward Niagara Falls.
13|14|A|On the tram over the river, Joe tricks Peter into opening the door so that he can jump. His friends finally see how unhappy he really is.
13|14|A|In the struggle, Peter, Cleveland, and Quagmire tumble into the water and are swept toward the falls while Peter pictures his own funeral.
13|14|A|Joe races along the shore in his wheelchair and lets his legs dangle in the river, and his friends climb them to safety. He feels like a hero again.
13|14|end|Joe gets his badge back with no trouble at all. Nobody else had applied for a low-paid job with a good chance of being shot.
13|15|A|Brian is sick from years of drinking, and he will not take the medicine the vet prescribed. Peter tries tricking him, then forcing him, and gets a nasty bite.
13|15|A|Brian is sent to an obedience school run like an army camp. He is mocked by a drill sergeant and strapped into a chair for a slideshow set to Beethoven.
13|15|B|Neil Goldman befriends Chris at school as a fellow outcast. Chris is delighted to have a buddy, but Neil is really after an invitation closer to Meg.
13|15|A|Brian comes home medicated, meek, and perfectly behaved. When a drunk Peter wants to do something disgusting to Meg's bed, Brian is horrified, and Peter misses his old partner.
13|15|B|Neil finally gets his date with Meg at the movies. As they start to kiss, he sees Chris's face on her, and guilt sends him running.
13|15|B|Neil begs Chris's forgiveness from the lawn with a boombox over his head. Meg yells at him for dumping her just when she had given him a chance.
13|15|A|Peter gives Brian a very undignified poke in place of the vet's treatment, and the old rude Brian returns. The two go straight back to making trouble.
13|16|A|Bored in front of the television, Peter discovers an infomercial for old celebrity roasts. He begs his friends to give him one, imagining an evening of fond stories.
13|16|A|Quagmire hosts at the Clam, and everyone, including Carter, tears into Peter. He had not understood what a roast is, and he runs out crying.
13|16|A|Hiding from the guys in a coffee shop, Peter is mistaken for the barista by a table of women. They find him funny and invite him to sit down.
13|16|A|The group lives on gossip, and soon the target is Lois. Brian tells Peter to defend his wife, but he feeds them more stories to stay popular.
13|16|A|Peter confesses to Lois, who had already guessed. She warns him that they surely talk about him, too, so he steps away, listens in, and hears them joke about his weight.
13|16|A|Lois plans a revenge for the two of them to carry out. A few of the pranks go wrong, but every one of the women gets what is coming.
13|16|end|Peter returns to the guys and apologizes for staying away so long. None of them had noticed that he was angry.
13|17|open|Quagmire throws himself a festival to celebrate his thousandth conquest, which turns out to be a fish. At the bar, Peter will not stop bragging that he could beat up Liam Neeson.
13|17|A|Neeson is filming in nearby Connecticut, so Peter's tired friends dare him to prove it. A costume lures the wrong Irish actor, and a fake confession booth lands Peter in jail.
13|17|B|Lois becomes a class mother at Stewie's preschool. Stewie is horrified, then furiously jealous when she fusses over a boy named Landon.
13|17|A|Neeson pays the bail himself to confront the man who has been insulting him. Peter hits him with a metal tray, the tray bends, and Peter quickly offers to be his servant.
13|17|B|Stewie tries to get rid of Landon with a whole grape and then tries to charm the boy's mother. He finally breaks down, and Lois says that he will always be her baby.
13|17|A|Peter runs humiliating errands, including jury duty and Twitter posts in Neeson's name, while telling the guys that he won. They follow him to Connecticut and learn the truth.
13|17|A|Pushed too far, Peter refuses an order and fights at last. Neeson beats him easily, but his friends are impressed that he went through with it and lived.
13|18|A|The wives interrupt poker night with news of a couples-only trip to the Bahamas. Quagmire is left out until he shows up on departure day with Kimi, whom he met online.
13|18|A|The resort is really a marriage counseling retreat, and the men are furious at being tricked. Counselor Noel decides that everyone is badly matched and swaps the partners.
13|18|B|Carter babysits and is disgusted that the kids only want their screens. He takes the gadgets away, but swimming, jacks, and exercise all fall flat.
13|18|A|Peter gets along so well with Kimi that Lois admits the trip was a mistake and wants to leave. Just then, armed rebels attack and seem to kill Noel.
13|18|B|Carter finally reaches the children by teaching them old-fashioned pranks. They start to enjoy life without a plug.
13|18|A|The couples flee through the jungle, and Peter's flare brings down a passing plane. One by one they are caught, and pairs are led away to the sound of gunshots.
13|18|A|Left for last, Peter and Lois declare their love, and then the hoods come off. Noel staged the whole rebellion as therapy, though the plane was very real.
13|18|end|Back home, someone turns on the television. The children resist for a moment, then sink into a show about police chases as Carter gives up and leaves.
14|1|A|Miss Tammy tells Lois that Stewie cannot pay attention, and Dr. Hartman instantly hands over ADHD pills. They turn Stewie into a silent, staring lump.
14|1|A|Brian is outraged at drugging a child until Meg mentions how much work the pills help kids get done. He pretends to throw them out and takes them himself.
14|1|B|Quagmire claims that he can cook better than Jerome's Korean samples, and then he proves it. A television producer gives him a show, but only if goofy Peter comes along.
14|1|A|Wide awake and typing madly, Brian invents a fantasy saga called Space Shire 7, complete with a 2,000-page outline and a model of its world.
14|1|B|Quagmire fires Peter for clowning, and Peter gets his own, more popular show. Their feud becomes a televised cook-off, with butter as the secret ingredient.
14|1|A|Brian and Stewie pitch the saga to George R. R. Martin at a fan convention. Martin calls it a drug-fueled pile of clichés, and they swear off the pills.
14|1|B|Joe wrecks Quagmire's ingredients by mistake. Seeing him in tears, Peter gobbles up his own dish so that his friend can win, at great cost to his heart.
14|1|end|Quagmire picks friendship over fame, and both men leave television in the most disgraceful way they can. At the Clam, Cleveland angrily asks why they did not just quit.
14|2|A|With Father's Day coming, the guys realize that they have never met Joe's father. They track down Bud Swanson as a surprise, and Peter spoils it a day early.
14|2|A|Joe admits that Bud despises disabled people and does not know about the wheelchair. Putting Joe on a horse fails when Peter scares it off, so the two men swap identities.
14|2|B|Dr. Hartman tells Stewie that he will only grow to five foot one. At the mall, Stewie meets a tiny Tom Cruise, reaching for a shirt in the same size.
14|2|A|As Joe, Peter takes Bud on a police ride-along and shows off by abusing the badge. He loves having a dad so much that he asks Bud to move in.
14|2|B|One afternoon is enough. Tom Cruise now follows Stewie everywhere, so he and Brian trap the little star in the park and mail him back to a shoe company.
14|2|A|Bud catches the real Joe outside, and Peter goes over to order him indoors. Joe finally snaps and beats Peter up, which gives away the whole trick.
14|2|A|Bud confesses that his cruelty came from fear of becoming disabled himself, and he and Joe make peace.
14|2|B|Dr. Hartman admits that he read the chart wrong. Stewie will be a normal height after all, so he no longer needs a pocket-size friend.
14|3|A|Brian's political stand-up flops at a comedy club, so he reads Stewie's Twitter posts instead and gets big laughs. Stewie finds out that his jokes were stolen.
14|3|B|A drunk Peter passes out on Lois's half of the bed, leaving her in the crater on his side. The next day, she insists on a new mattress.
14|3|A|Done with Brian, Stewie builds a robot best friend named Lyle. They sneak onto theme park rides dressed as one adult and share a hatred of the same movie.
14|3|B|Lois guards the new mattress so strictly that Peter misses the old one. He and the guys go hunting for it and are briefly locked up in an asylum as patients.
14|3|A|Lyle gets so clever that he finds Stewie dull. He builds two robot pals of his own, and the three of them play a cruel trick on Stewie.
14|3|B|The guys find the mattress on the set of an adult film. Peter wins Lois over with its family history in stains, until they both start itching and throw it out.
14|3|A|Stewie warns Brian that the robots are too smart to be stopped. Brian picks up the garden hose and shorts out all three.
14|3|end|Brian leaves the dead robots on the mattress at the curb. Herbert finds the pile and suspects that somebody is setting a trap for him.
14|4|open|Peter and the guys leave a bad horror sequel sure that they could write a better one. They break into an abandoned asylum at night to get ideas.
14|4|A|A noise sends them running, the door is locked, and a vent drops them into the basement. A man with a hook for a hand appears, and they beat him to death.
14|4|A|Too late, they learn that he was the caretaker and only wanted to help. Quagmire wants to confess, but Joe, the policeman, talks them into burying him.
14|4|B|Brian starts wearing glasses to look deep and impress women. Stewie cannot bear it and swears to destroy them.
14|4|A|The killing makes Peter so jumpy that he nearly pulls a knife on Lois over dirty dishes. He sneaks out to frame Quagmire and finds all the guys trying to frame each other.
14|4|B|Stewie recruits Chris to steal the glasses from Brian's locker at the spa, and they get trapped in the sauna. He finally smashes them off Brian's face with a baseball bat.
14|4|A|With shovels raised, the friends realize that they are living in a horror movie, and a poor one. The news that their victim was a terrible person soon cures their guilt.
14|4|end|The guys turn their night into a movie called Cereal Killer. Out at the grave, a hook and a car door push up through the dirt.
14|5|open|After a fake commercial for a drink called Vodka Beer, a letter from the estate sends Peter to his late mother's house. He wants his old adult magazines back.
14|5|A|He also finds a videotape of himself as a teenager, full of big plans. Watching it, Peter decides that he has turned out to be a failure.
14|5|A|Terrified that Chris will end up the same way, Peter orders him to spend his time with Brian and become a better sort of man.
14|5|A|Brian teaches him about books that he clearly has not read himself, and it works too well. Chris grows so refined that he no longer wants to goof off with his father.
14|5|A|Lonely and sorry, Peter goes to the zoo and throws tater tots at a panda.
14|5|A|At a coffee shop reading, Chris finally sees through Brian and calls him a phony in front of the whole crowd.
14|5|A|Chris finds his father by the panda and tells him what Peter was dreading: he wants to grow up to be just like him.
14|6|A|Peter's estranged sister, Karen, invites herself for Thanksgiving. She is a professional wrestler called Heavy Flo, and she says hello by passing gas in his face.
14|6|A|Karen flattens him in a family football game and tells his friends his secrets. Meg notices that Karen treats Peter exactly the way Peter treats her.
14|6|A|Peter admits that Karen bullied him all through childhood while their parents did nothing. Meg finally understands where his cruelty toward her began.
14|6|A|To settle the score, Peter dresses as a woman, takes the name Maxi Paddy, and challenges his sister to a match at an arena in Connecticut.
14|6|A|He slips up and uses her real name in the ring. Karen sees who is under the costume and gets ready to break his arms.
14|6|A|Meg storms in wearing a costume of her own and knocks Karen out with a chair, saving the father who torments her.
14|6|end|Karen lies in a coma and needs an organ. Peter claims that he is not a match and leaves her there.
14|7|A|Peter and Lois have a night out at a steakhouse, where one toothpick turns Peter into a swaggering tough guy. They run into Quagmire and Ida and share a table.
14|7|A|Later, Quagmire tells Ida that he is in love with Lois. His phone has called Peter by accident, and Peter hears every word.
14|7|A|Peter stews for days while Lois finds it funny. At a neighborhood picnic he cannot hold it in any longer, and he shames Quagmire in front of everyone.
14|7|A|The guys can barely keep a conversation going at the Clam without Quagmire. He is so embarrassed that he decides to move away.
14|7|A|Peter admits to Lois that he is really afraid of losing her. She promises that she is going nowhere, but he still wants Quagmire to suffer.
14|7|A|Lois sits the two men down to say what they really think. Quagmire agrees to keep his feelings to himself, and the friendship survives.
14|7|A|Peter's idea of justice is to march Quagmire naked through a medieval town while shouting "shame" at him.
14|8|open|Peter, Quagmire, and Cleveland see an ad for a bull run and try to keep it from Joe. They invent a look-alike contest, he arrives in costume, and they have to bring him.
14|8|A|A carelessly thrown bottle cap tips over Joe's wheelchair in front of the bulls. He is left paralyzed from the neck down, and Bonnie runs off to Europe.
14|8|B|Brian meets Tori at a car wash and starts an affair. When her husband, a bitter Navy SEAL named Vic, walks in, Brian pretends to be the couple's new dog.
14|8|A|The guys try to entertain Joe, but the work wears them down. They quietly put him in a state home.
14|8|B|Vic suspects that his wife is cheating and chains Brian in the yard to guard the house. When Brian complains, Tori skips town and leaves him there.
14|8|A|Peter lands in legal trouble and needs Joe's help, so he has to admit where Joe is. The guys phone Dr. Hartman to get him released, and the ringing comes from inside Joe.
14|8|B|Stewie finds Brian through the tracking device in his neck. His rescue team is made up of Chris and Vice President Joe Biden.
14|8|end|The doctor's lost phone had been pressing on Joe's spine since an operation. Once it is out, Joe can use his arms again.
14|9|open|Peter puts the family couch on the lawn as a drinking spot, and it vanishes. Brian says it was probably taken for trash, but the guys form a neighborhood watch.
14|9|A|Ignoring Joe's rule about weapons, Peter gets guns. He sees a figure climbing in Cleveland's window, shoots, and hits Cleveland Jr. in the arm.
14|9|A|The police call it an accident, but Cleveland will not forgive Peter. He goes on Tom Tucker's show and calls the shooting a hate crime, and the town turns on the Griffins.
14|9|A|Peter brings a drink and cigars to make peace and sets Cleveland's house on fire. His shouts to get out sound like threats, and Joe is ordered to arrest him.
14|9|A|Carter bails Peter out and hires a lawyer who paints Junior as a dangerous criminal, over Peter's own objections. Peter is acquitted, and Cleveland ends their friendship.
14|9|A|When an angry mob turns on the Browns, Peter steps in and admits that he shot Junior because he was scared and stupid, and that he should pay for it.
14|9|A|Moved that Peter finally took the blame, Cleveland claims that he fired the gun himself. The crowd loses interest and goes home, and the friends make up.
14|9|end|Peter apologizes to Junior, who seems to accept. Then Junior threatens him, laughs, threatens him again, and skips away, leaving Peter badly rattled.
14|10|A|The guys discover that Quagmire once starred in a South Korean soap opera while he was in the Navy. They get hooked, but the last episode is missing.
14|10|A|Unable to find it at home, they fly to South Korea. Strangers there still know Quagmire as American Johnny, and the others fall for the local pop music.
14|10|A|Quagmire's old co-star, Sujin, finds him through a phone app. She even kept his cat, whose kittens make him a grandfather.
14|10|A|The old flame lights up again, and Quagmire announces that he is staying in Korea with Sujin.
14|10|A|Peter, Joe, and Cleveland make a loud, silly music video with a giant marshmallow, hoping that it will coax their friend home.
14|10|A|Quagmire changes his mind when Sujin's grandparents, aunts, uncles, and cousins start moving in. He catches up with the guys at the airport.
14|10|end|Mayor West closes the show by boasting about his trip to Lake Havasu with Mort and Tom Tucker, all of them badly sunburned.
14|11|open|A letter from the bank says that the Griffins are almost broke, and Lois worries about Stewie's college money. Peter's answer is to buy a metal detector.
14|11|A|Peter keeps digging up things that belong to other people, so they go to the mall to return it. There they find tryouts for a peanut butter commercial.
14|11|A|Hearing that Joe and Bonnie are entering Susie, they put Stewie in, too. He wins the part by picking on Brian, and it pays $2,000.
14|11|A|The neighbors squeeze in to watch the ad's debut. Lois wants to save the money, Peter wants to spend some, and soon Stewie's work is filling the house with gadgets.
14|11|A|Stewie flops at the next tryout, and his parents sulk. Brian wakes at night to find them drilling an exhausted Stewie and dosing him with a homemade energy drink.
14|11|A|Brian warns Stewie what happens to child stars. At an orange juice shoot, Stewie passes the drugs that Peter gave him to a crew member, wrecks the set, and gets fired.
14|11|end|Peter and Lois apologize for pushing him so hard. Brian winks at Stewie about their secret plan, and Peter, who sees it, is deeply spooked.
14|12|open|Babs no longer trusts Carter to be home alone, so she and Lois go to a spa and leave Peter to watch him.
14|12|A|They have nothing to say to each other until Peter introduces Carter to the internet. A supposed African prince promises a million dollars, and both men send money.
14|12|B|Brian drives Meg's friends to practice to get rid of them. Then he notices that Patty has a surprisingly good figure, and he starts to pursue her.
14|12|A|Peter and Carter fly to Africa to get their cash back and are captured. The village turns out to have been saved by Carter's money, and it treats him as a hero.
14|12|A|Carter orders them to tear down everything that the money built. When Peter objects to his cruelty, Carter pays to have him locked up again.
14|12|B|Meg confesses that she hid Patty's looks from her so that she would stay in the group. Patty forgives her and remains her friend.
14|12|A|Peter's prison memoir makes the news, and Lois arrives just in time to stop his execution.
14|12|A|Carter admits that being treated like a helpless old man had hurt him. He says he is sorry and promises the village its money.
14|13|A|Cleveland's song-naming app dazzles Peter, who fills his own phone with so many apps that it stops working. He buys a new one and gives the old one to Chris.
14|13|A|One app books a strange vacation by mistake, and Peter grumbles his way through Hawaii because he is allergic to nearly everything there.
14|13|A|Chris likes a classmate named Marcy and sends her one terribly judged photo. Her father finds it, and Chris is put on the offender registry.
14|13|B|Brian drives Stewie to tennis practice, notices the club's bar and its women, and decides to stay. He brags that he is terrific, and they enter the tournament as partners.
14|13|A|Chris is put on medication that shuts down his urges. His grades shoot up and he starts tutoring, but he is hardly himself anymore.
14|13|B|Brian skips practice to flirt, and the tournament shows that he cannot play. Stewie threatens an official over a call, and they are thrown out.
14|13|A|Marcy explains that she never meant to report him, and one touch on the arm brings back the old Chris. Sadly, it is too much for the school's elderly librarian.
14|14|A|A bet over hot sauce at the Clam starts Peter doing stunts for money. He drinks from a fire hydrant on a dare and floods the library.
14|14|A|Mayor West responds by raising the drinking age to 50. None of the guys is old enough, but Brian is, if you count in dog years.
14|14|A|Peter whistles for Brian, who comes running in hope of a car ride. Instead he is asked to be the group's beer buyer, and he goes along with it.
14|14|A|Brian drinks right along with them, until Stewie points out that Peter only wants him around because he can buy the beer.
14|14|A|A police officer catches Peter drinking in the park, and he names Brian as his supplier within seconds. Brian is sent to pick up trash on the roadside.
14|14|A|Peter soon joins the same roadside crew, this time because he was caught littering. The two serve their sentence side by side.
14|14|end|The mayor will not budge on the law until his wife, Carol, comes to the door with a glass of wine in her hand. After that, the drinking age comes down.
14|15|A|Stewie has nightmares, including one where he ruins his line in the theme song. He refuses to sleep in his own bed and moves in with Peter and Lois.
14|15|B|Crowded out, Peter tries the kitchen table before Brian mentions a futon in the attic. He turns the place into a hideout called the Pete Pad and invites the guys.
14|15|A|Brian dresses Chris as a friendly monster and has the neighbors parade in costume, but nothing calms Stewie. So Stewie builds a machine to send Brian into his dreams.
14|15|B|A game of lawn darts in the attic is the last straw, and Lois seals the door. The guys are stuck for hours, throwing insulation, while she does all their chores.
14|15|A|Brian chases the monster through a dream preschool, a dinner with Glenn Close, and a horrible version of Dr. Hartman's office, where he picks up a deadly syringe.
14|15|A|He kills the creature, and it melts away to show Brian himself. Stewie's great fear was disappointing his best friend.
14|15|B|Peter threatens to ruin Lois's wedding dress unless she opens the door. She pries it loose, and four men tumble out onto the floor.
14|15|end|In the morning, Brian describes his heroic night in full, and Stewie looks at him as if he is strange.
14|16|A|Joe marks Bonnie's birthday with footage of himself before his injury, and she slips away in tears. Brian goes in to comfort her, and they kiss.
14|16|B|Principal Shepherd orders students to do community service, and Meg is sent to a retirement home. The residents treat her so badly that she starts stealing from them.
14|16|A|Brian makes Peter swear to keep the secret. Peter lets it out at game night, right in the middle of charades.
14|16|A|Joe seems calm, then has Brian's car towed and knocks him out. A meeting to make peace turns into insults, so Brian and Bonnie run away together.
14|16|B|Chris finds out about Meg's thefts and joins in. They pile up treasures until guilt gets to them, and they are caught while putting everything back.
14|16|A|The runaways use up their gas and take jobs at a diner. The romance dies quickly over the dishes, and Bonnie slaps some sense into Brian.
14|16|A|Joe tracks them down through the chip in Brian's ear, and he and Bonnie make up. Brian asks for some credit as a matchmaker, and Joe shoots him.
14|17|A|Lois wants Stewie in a fancy preschool, so Cleveland helps her get a postal job to pay for it. He also teaches her to read other people's mail.
14|17|B|At his exclusive new school, Stewie makes friends with a rich boy named Chadley. After seeing Chadley's house, he is ashamed to show his own.
14|17|A|Sorting mail that cannot be delivered, Lois finds a letter that Peter wrote to an old girlfriend, Gretchen, a week before the wedding. She delivers it in person.
14|17|A|The letter was full of Peter's doubts about marrying, and Gretchen uses that to pressure him into one last concert. Meg reads her next message as a threat to kill Lois.
14|17|B|Stewie and Brian borrow a television pitchman's mansion and throw Chadley a party there. It ends when the owners come home, and Stewie admits that he is not rich.
14|17|A|Gretchen holds Lois at gunpoint in the post office and makes her read the letter. Peter explains that he was only afraid of letting her down.
14|17|A|Lois pretends that she is finished with Peter, waits for Gretchen to relax, and knocks her out. Then she tells him that she was scared before the wedding, too.
14|17|end|The fight costs Lois her job, and Stewie leaves the fancy school, where the other children minded both the lying and the empty wallet.
14|18|open|Peter spots Tom Tucker on a billboard, but Tom's days at the desk are ending. Quahog 5 is grooming a handsome younger man named Dallas Portland to replace him.
14|18|A|One of Peter's stunts ruins Lois's underwear, so the family goes to the mall and drives home without him. He hijacks the kiddie train and rides in circles all night.
14|18|B|Brian tells Shelby, who works at a jewelry store, that he is a millionaire. To keep up the act, he buys a ring for $10,000, planning to return it.
14|18|A|Peter tries to make Tom look young again. A skateboarding video ends with a bear attack, and an on-air tattoo goes badly wrong.
14|18|B|Chris mistakes the ring for a lug nut and swallows it on a dare from himself. Brian and Stewie rush him to a health food store for high-fiber cereal.
14|18|A|Tom climbs to a rooftop, ready to jump. When Dallas arrives to cover it, Peter pretends to be the desperate one so that Tom can talk him down on live television.
14|18|A|A pigeon startles them and Tom falls, but the crowd below breaks his landing. The ratings are so good that he gets his desk back.
14|18|B|Shelby learns the truth about Brian. Being broke does not bother her nearly as much as being lied to.
14|19|A|Neil nominates Chris for homecoming king. Lois, Brian, and Stewie go to the school ready to console him, and to everyone's shock, he wins.
14|19|A|Chris starts acting like real royalty at home. Meg suspects a cruel prank, and Brian and Stewie sneak into school to find out, but Brian's flirting gets them thrown out.
14|19|B|Peter, Joe, and Quagmire walk out of the Clam and leave Cleveland with the bill. Jerome buys him a drink, and a new friendship is born.
14|19|A|A television report shows that his classmates voted for him out of pity because they think that he is disabled. Brian tells Chris, who refuses to believe it.
14|19|B|The jealous guys decide that Cleveland prefers Jerome because both are Black, and they try some awful stunts. He tells them that it was about the check.
14|19|A|At the dance, the queen turns out to be a girl who died in a car crash, and Chris finally understands. He scolds the crowd for using him to feel good about themselves.
14|19|A|Outside, Chris makes up with Brian and Stewie. He does not need pity, just the support of the people who really know him.
14|19|B|Jerome confesses that he does find Cleveland boring. Cleveland goes back to his old friends, and they settle in for video games.
14|20|open|Brian's computer freezes, and he waits on hold for technical support. He falls for the voice of a worker named Padma and starts lying to impress her.
14|20|A|He drags Stewie to India to meet her, and they have a lovely time. Then she brings him home to her family, and he learns that she is about to marry another man.
14|20|B|With Bonnie away, Joe takes Peter to bingo night, where Joe is a star known as the Big Cheese. Peter is bored until he wins a game and everyone claps.
14|20|A|Padma calls off the wedding and declares her love for Brian. Her furious father has already paid a dowry, and Brian, who has no money, promises to cover it.
14|20|B|Winning goes to Peter's head. He dresses like a champion, takes over as bingo captain, and pushes Joe out of his own favorite night.
14|20|A|Brian goes on the Indian version of the big quiz show and misses his very first question, which is about cricket.
14|20|B|Peter will not give Joe back his place, so Lois sends in Meg and Chris to pester him mid-game. He soon surrenders and goes home.
14|20|A|Padma says that her father does not need the money and that she does not want to marry Brian. She thanks him for saving her from an unhappy life and leaves.
14|20|end|The whole cast joins in a big Indian dance number. Brian leaps in and is mauled by a tiger while everyone keeps dancing.
15|1|open|Lois catches Stewie and Brian watching a grim cut of the Willy Wonka movie and switches to a sugary children's band. Stewie says he could write better songs, and Brian dares him to.
15|1|A|They form Red Shirt, Blue Shirt and sing about real baby problems at a party. The crowd loves them, and so does Olivia, whom Stewie had last seen in a burning playhouse.
15|1|B|Chris wants $50 for a shamrock tattoo, and his parents tell him to get a job. Peter gets him hired as Quagmire's assistant, and he is great at managing the traffic.
15|1|A|Olivia becomes president of the fan club and whispers to Stewie that Brian gets all the attention. Then she tells Brian that Stewie plans to dump him.
15|1|A|Brian fires Stewie, and Olivia takes his place on stage, just as she had planned.
15|1|B|Lois finds out what Chris's job involves when Quagmire's belongings show up in the dishwasher. She pays him $1,100 from a paint can to quit and never mention it again.
15|1|A|At a big show, Brian sees Stewie crying in the crowd and walks away from the act. He apologizes, and the two are friends again.
15|1|end|Olivia needs a new dog for the band. Vinny, the dog who once replaced Brian in the family, is happy to step in.
15|2|A|Chris loses his temper at a street festival, so Peter lets him throw rotten apples at passing cars. He hits the baseball coach's door, and his arm wins him a place on the team.
15|2|B|At the same festival, Brian and Stewie run into Frank Sinatra Jr., who talks them into opening an Italian restaurant with him.
15|2|A|A father insults Chris at his first game, and Peter bets $100 on his son and wins. Soon he and the guys are making money on every pitch.
15|2|B|Opening night is dead until Frank becomes the face of the place. Then the crowds arrive, but he keeps giving everybody free meals.
15|2|A|Once Chris is on the news, nobody will bet against him. Peter needs him to lose the big game on purpose, and Chris starts drinking to pitch badly until Lois steps in.
15|2|A|The guys disguise themselves as students and break Chris's arm to protect their bets. He turns out to throw just as well with the other one.
15|2|B|Frank finally agrees to charge for the food, but the customers refuse to pay and leave. He moves on, and Brian and Stewie burn the restaurant down.
15|2|A|During the title game, Chris knocks out his own coach with a ball and falls apart on the mound. The bets against him pay off after all.
15|3|A|The airline pilots go on strike, and Quagmire is out of work. Money thrown at him by a bachelorette party gives him an idea, and he starts dancing at a strip club.
15|3|A|The guys follow him and find him on stage. When a client refuses to pay for a private visit, Peter steps in and becomes his manager for a share of the fee.
15|3|B|Peter drops Brian from his health insurance, so Brian takes a job at a hardware store. He instantly acts like an expert, though he cannot find a single aisle.
15|3|A|Success makes Peter pushy. He walks out of Meg's cello recital, where he is the only listener, to take a business call, and he books Quagmire with anyone who pays.
15|3|B|Stewie gets so tired of the handyman act that he sets up Brian with a shaken can of soda for the boss. It works, and Brian is fired.
15|3|A|One customer's tastes are so alarming that Peter has to rescue his friend, and he quits. Quagmire then learns that the strike ended a month ago, and the email had gone astray.
15|3|B|Brian's hernia ruptures as he tries to carry Stewie. With no insurance, he talks Stewie through emergency surgery and finally shows that he knows his tools.
15|4|open|James Woods welcomes viewers to a documentary about how Family Guy is made. The Griffins are actors, and old props line the studio hallways.
15|4|A|At a table read, Peter follows along in the script and discovers that his own character is about to be killed off.
15|4|A|The producers give him another chance, and he behaves so badly that they throw him off the show for good.
15|4|A|David Spade joins the family as Uncle Ricky. Everyone is thrilled with him at first, and by the end of the week, nobody is.
15|4|A|Peter moves into a grand hotel to wait for new acting jobs. None come, he is thrown out, and he ends up in a shabby apartment.
15|4|A|He goes to Fox with a show of his own, and the network orders three seasons of it. What Peter really wants is a way back onto the studio lot and into his old job.
15|5|A|Chris needs a date for homecoming and aims high, making a collage for Taylor Swift. To everybody's amazement, she says yes.
15|5|B|Peter borrows Brian's Prius for the school run, and a stranger climbs in, thinking that it is a hired ride. Peter decides to become a driver.
15|5|A|Taylor meets the family, where Stewie questions her about an old boyfriend and Meg is not impressed. At the dance, Chris is a perfect gentleman, and the two become a couple.
15|5|A|That leaves her nothing to complain about in a song. She tries singing something kind about him at a concert, and the audience boos.
15|5|B|Angry cab drivers beat Peter up and set his car on fire. He goes on working in what is left of it.
15|5|A|Taylor offers to give up her career for Chris. He insults her on purpose so that she will have a new breakup song, and she understands what he is doing.
15|5|end|Peter shows up in his burned-out car to drive Chris home. He then closes the night dressed as a talk show host, in honor of Johnny Carson.
15|6|A|It is time for Stewie's shots, but Lois worries after hearing that vaccines cause autism, a claim that has been proven false. She and Peter turn him into their cause.
15|6|A|They treat Jenny McCarthy like a doctor and hold a rally that nobody else attends. Still, the idea catches on and spreads through Quahog.
15|6|B|A bat gets into the house, and Peter names it after Matt Damon. He goes after it with a drone covered in weapons before settling for a tennis racket.
15|6|A|Measles breaks out all over town. Stewie runs away, and Brian follows a dotted comic strip trail that leads only to a very dead little boy.
15|6|A|Actor Sean Penn saves Stewie on a bridge and brings enough vaccine for the town. Lois is not grateful, because she does not care for his politics.
15|6|end|The Griffins toast their good luck, then mention that around 150 people died because of them.
15|7|open|Peter crashes his car into a house, and the owner locks him in the library until the police come. With nothing else to do, he picks up the novels he skipped in high school.
15|7|A|In The Great Gatsby, Stewie narrates as Nick, and Brian is the millionaire Gatsby, who throws parties to win back Lois's Daisy from her brutish husband, played by Peter.
15|7|A|A tipsy Daisy runs over her husband's girlfriend in Gatsby's car. The dead woman's husband, played by Joe, shoots Gatsby in his own swimming pool.
15|7|B|In Huckleberry Finn, Peter is Huck, who fakes his death to escape Stewie, his awful father. He floats away on a raft with Jim, played by Cleveland.
15|7|B|Quagmire and Joe join them as con men, and there is a plunge over a waterfall. Huck later wakes at home and learns that they skipped ahead and Jim is already free.
15|7|C|In Of Mice and Men, Stewie is George, and Chris is strong, gentle Lennie. Lennie squeezes a puppy too hard, crushes a bully's hand, and then kills the bully's wife, played by Meg.
15|7|end|With Lennie about to be hanged, George shoots his friend himself. Stewie then turns to the camera and wishes the students luck with their book reports.
15|8|A|Carter buys the brewery, mostly for the joy of bossing Peter around. Peter then learns that he plans to save money by putting toxic chemicals in the beer cans.
15|8|A|Peter takes the story to Tricia Takanawa. She dates Carter to get a confession while her crew hides in his closet, with Chris holding the microphone.
15|8|B|Joe stops Brian for running a red light and finds that his license has expired. The car is taken away, and Brian has to pass the test again.
15|8|A|Tricia falls for Carter's life of luxury, and he sends Babs to an institution to make room. As the new lady of the house, Tricia takes charge of Peter, who rather enjoys her discipline.
15|8|B|Stewie coaches Brian by making a gory safety film and shouting a mysterious four-letter code at him. Brian never does work out what it means.
15|8|A|Tricia leaves Carter, and he and Peter plan to drug her drink at an awards dinner. Peter sees how coldly her mother treats her and drinks it himself.
15|8|B|The examiner looks up Stewie's code and spills hot coffee in his lap. He passes Brian in exchange for a ride to the hospital and back.
15|8|end|The Griffins discuss how Babs was tossed aside. They agree that she will be back in her usual place whenever the show needs her.
15|9|open|Peter's snow day stunt destroys an antique table that belonged to Lois's grandmother, so the family goes to the mall to find another one.
15|9|A|The mall's Santa has a drinking problem, and a security guard decides that Peter is big enough to take over. Peter soon notices that people let Santa do anything.
15|9|B|Brian and Stewie spend the season walking into strangers' Christmas parties for free food and for Brian to meet women.
15|9|A|Peter drinks and misbehaves all over Quahog in the red suit. The real Santa arrives and threatens him with the naughty list, and the two start trading pranks.
15|9|B|At a printer company's party, Stewie pretends to be an executive and scolds the light drinkers. The real boss fires them all, so a guilty Stewie writes the survivors huge checks.
15|9|A|Santa runs out of patience and wraps his belt around Peter's neck. Badly frightened, Peter agrees to hang up the suit.
15|9|end|To show that there are no hard feelings, Santa leaves Peter a treasured magazine that he first found when he was 12.
15|10|A|Quagmire can get his friends cheap seats on his flight to San Francisco. Peter, Joe, and Cleveland steal the cab meant for the wives and leave with Lois's suitcase by mistake.
15|10|B|Lois is going to a timeshare weekend with Bonnie and Donna. She opens the wrong suitcase and finds a doll made to look just like her.
15|10|A|The guys enjoy the city, complete with matching haircuts. On the way home they tour the cockpit, decide that the autopilot does all the work, and insult Quagmire until he throws them out.
15|10|A|Three Eastern European terrorists take over the plane and jam the radio. Quagmire keeps the cockpit door shut, even with a gun pointed at Peter, while the families watch the news.
15|10|A|Joe and Cleveland sneak below to get a gun from Joe's luggage. Peter ends up fighting a hijacker on the open landing gear until Cleveland knocks the man off.
15|10|A|A fourth hijacker in business clothes seizes the cockpit and aims for Las Vegas. Quagmire turns on the seat belt sign and rolls the plane to knock him out.
15|10|A|Military jets do not know that it is over, and Peter waving a gun does not help. They hit a wing, and Quagmire brings the plane down safely on Lake Mead.
15|10|end|The guys thank Quagmire and take back everything they said about his job. Peter adds one last detail for the audience: the name of the budget airline.
15|11|A|Peter buys a drone, and a hawk carries it off to the house behind his. When the guys go to ask for it back, they find the owner dead.
15|11|A|Football star Rob Gronkowski buys the place. The guys are thrilled until his party goes on day and night, and Peter gets roughed up for asking him to keep it down.
15|11|B|At a pretend tea party, Brian learns that Stewie keeps bees. They sell the honey at a farmers' market, and it is gone in no time.
15|11|A|Peter, Joe, Quagmire, and Cleveland try to scare off Gronk by dressing Cleveland as a leprechaun. All four of them are beaten up.
15|11|B|Stewie gives the bees steroids so that they will make more honey. The bees get stronger and meaner, chase the partners out of the market, and follow them home.
15|11|B|Stewie throws the hive over the back fence to be rid of the queen. It lands on Gronk, who enjoys the honey, panics at a few bees, and moves out.
15|11|end|The honey makes Gronk fail a drug test, and his team suspends him. He gets even by throwing a bus through the Griffins' roof.
15|12|A|The guys try to start a podcast, but Peter cannot work the equipment. His fumbling accidentally mixes a great piece of music, and a club hires them all.
15|12|B|Lois cannot stop sneezing and decides that she is allergic to Brian. He has to move into Stewie's room, and Stewie is delighted.
15|12|A|The club owner tells Peter that he would do better alone. He drops his friends to become a star DJ, and they are hurt.
15|12|B|Living with Brian's messy habits soon cures Stewie of his joy. He brings in a ferret to drive him out.
15|12|A|At his big solo show, Peter suddenly cannot hear. He does not realize that he is playing an audiobook to the crowd, and his career is over.
15|12|B|Stewie and Brian make up, but the ferret attacks, and it takes both of them to fight it off. Lois was really sneezing at straw that Peter had stuffed in the pillows.
15|12|A|Peter's deafness turns out to come from pills that he had been putting in his ears. With his hearing back, he returns to his friends.
15|13|open|At the high school talent show, a boy's violin solo leaves Peter spellbound. Carter's eyesight is so poor that he mistakes the stage for a restroom.
15|13|A|Peter gathers Joe, Quagmire, and Cleveland into a string quartet, and they are soon booked for a wedding. Then the others notice that Peter has not practiced, and they fire him.
15|13|B|Lois talks Carter into eye surgery, which leaves him temporarily blind. Brian becomes his guide dog, looks down on his snobbery, and then falls in love with being rich.
15|13|A|To win back his chair, Peter takes violin lessons from Mr. Washee Washee, whose teaching is brutal.
15|13|B|The bandages come off, and Carter drops Brian at once. Missing the good life, Brian and Stewie spray his eyes with bad city water, which blinds him and burns his skin.
15|13|A|Peter plays beautifully at the wedding, but the lessons have left scars. He smashes his violin, and the guys destroy the party along with it.
15|13|end|Brian is horrified by what he has done and promises to help Carter through a long recovery. Stewie pulls a lever to skip the whole thing and put everything back.
15|14|A|Mort leaves the Clam for a date that he found on Tinder, and Quagmire is amazed to learn what the app does. He installs it and vanishes into endless swiping.
15|14|B|Stewie's bad back turns out to be scoliosis, and he gets a brace. He is upset until he finds out how nicely people treat him.
15|14|A|Quagmire swipes so long that he turns into something like a pale cave creature who is afraid of the sun. The guys agree that they must save him.
15|14|A|They hire a professional to pose as a match and cure him. The woman whom he actually takes home turns out to be a murderer.
15|14|B|Stewie uses his brace to push ahead in a restaurant line until a man with polio puts him in his place.
15|14|B|He is cured but keeps wearing the brace for the attention. His neck gets so weak that he ends up needing a bigger one.
15|14|C|The guys try to buy an abandoned castle at auction and lose to Mayor West's group. They attack it with flaming arrows and burn the place down.
15|15|A|Joe's police work has shrunk to stocking shelves and looking after a gerbil that outranks him. Then he takes Peter along, and Peter turns out to have a real gift for catching crooks.
15|15|B|A store clerk takes Stewie for a girl, so he joins a football team to prove himself. He makes one catch, is buried under a pile of players, and gets a concussion.
15|15|A|Together they bring down a gang of drug dealers, but Joe tells the chief that he did it alone. Peter sees the mayor praising him and feels betrayed.
15|15|A|Peter demands payment for his silence, including one minute to raid Joe's house with a shopping cart. Without his partner, Joe loses his confidence.
15|15|B|Brian and Chris are supposed to watch over the injured Stewie, and neither of them is up to it. Chris even walks out of the hospital nursery with somebody else's baby.
15|15|A|Peter charges into a robbery at the mini-mart with ointment in his eyes and is taken hostage with Carl. Joe does not wait for backup and saves them both.
15|16|open|A documentary about the food industry frightens Lois, and she throws out the junk food. The Griffins will be eating healthy from now on.
15|16|A|Peter sneaks out at night to make a monstrous sandwich in his car. The smell attracts Cleveland, who is on a diet at home, and then strangers offer them $10 each.
15|16|A|Peter opens a food truck and does wonderful business. Lois orders him to stop, he refuses, and she throws him out, so he lives in the truck.
15|16|B|Meg celebrates Ruth's birthday at the rink, and a roller derby coach recruits her on the spot. Chris warns her that she will be hurt.
15|16|B|In the championship, Meg is about to be run over when Chris rushes in and takes the hit. From his injuries, he urges her to keep playing.
15|16|A|Peter eats so much of his own food that he no longer fits through the door. Rescuers tear off the roof, lift him out by crane, and hose him down in the street.
15|16|A|Lois explains that the healthy food was never about his looks. She wants more years with him, and Peter is touched enough to eat well for exactly one evening.
15|17|A|Peter is off to a Red Sox fantasy camp, and he leaves his friends behind in case they are better than he is. Lois comes along simply as his guest.
15|17|B|Meg insists on babysitting. Stewie sprays her with a hose, she gives him a time-out, and she forgets about him for six hours while he runs away from home.
15|17|A|The team is one player short, so Lois fills in and turns out to be terrific. The coach and the players adore her, while Peter is cut from the squad.
15|17|B|Out in the world, Stewie shelters inside a horse like a movie frontiersman. Meg hides his absence from Lois with a story about a puppet show.
15|17|A|Lois threatens to report the players for harassing her unless Peter gets a turn. He taps the ball, tears both hamstrings, and scores while a fielder has a heart attack.
15|17|A|Peter slides into Lois and breaks her leg. He laughs about it so hard on the drive home that he crashes the car and breaks the other one.
15|17|B|Stewie comes home to give Meg a furious scolding for scaring him, but he cannot remember her name. The children then have to put on that puppet show.
15|18|A|Principal Shepherd falls apart during his divorce, and the school board wants a parent to fill in. Peter is not serious about it until Lois tells him not to do it.
15|18|A|Meg is ashamed to have him there until some bullies go after her in front of him, and he gives them a taste of it. Her friends see how useful he could be.
15|18|B|Brian complains that the house is too noisy for writing, and he and Stewie open a cozy bed-and-breakfast. Nearly all their guests turn out to be prostitutes.
15|18|A|Meg turns her father loose on everyone who has ever tormented her, and the revenge keeps growing.
15|18|B|The women take over the inn and decide that it would run better with the owners dead. Brian and Stewie step outside to discuss an offer and are locked out.
15|18|B|Stewie calls the police on his own business. He and Brian watch the raid from a bench across the street, sharing the raisin bread that he got back through the mail slot.
15|18|A|Lois warns the board how far Peter means to go, and Shepherd returns from a sleazy vacation to take back his job. Meg tells Peter that she liked having a dad who defended her.
15|19|open|Chris meets Isabella at a water park after snatching her swimsuit top. She tracks him down to yell at him, and Stewie talks him into asking her out.
15|19|A|The romance goes well, though Lois has doubts when she learns that Isabella has twin baby boys. Then Isabella says that she is being deported to Mexico, and Chris offers to watch them.
15|19|A|Feeding two babies is far beyond him, but he will not give up. Consuela, who is Isabella's aunt, tells the family that her niece will not be allowed back.
15|19|A|Chris is ready to quit school and find a job. To stop him, Lois takes everyone south to return the twins, but the village is so dangerous that she offers to bring them all home.
15|19|A|Quagmire flies in to help, and crooked police take both his plane and the family car. The whole group is left to walk through the desert.
15|19|A|Coyotes attack at night, and Chris lets them bite him to protect the twins. Even Lois is convinced that he means it.
15|19|A|Consuela finds them, thanks to trackers she had put in the babies, and says they are already back in the United States. Chris admits that he is not ready to be a father and ends things.
15|19|end|A gang of mongooses from an earlier joke tricks its way into the house, kills the whole family, and takes the television.
15|20|A|At a ladies' night, the wives make prank calls, and Lois pretends to be Peter's long-lost daughter. His panic makes her suspicious.
15|20|A|She follows him to a sperm bank and learns that he was a donor before they married. He had needed the money for lessons in imitating a modem.
15|20|A|Lois persuades him to meet his grown children, and a crowd of them comes to a backyard dinner, including a German son who can understand Stewie.
15|20|A|One son, Larry, stays to help clean up and reminds Lois of a young Peter. They spend a happy afternoon together, and it ends in a kiss that she regrets.
15|20|A|Peter walks in on Larry making another move. Larry says that he loves Lois, and father and son start swinging.
15|20|A|Larry is winning until Lois knocks him out with a flowerpot. She explains that looking like Peter is no match for all the years she has had with the real one.
15|20|end|Peter promises to go on flushing his donations down the sink. Below the street, the rats and alligators have his laugh.
16|1|open|The Griffins are watching television when Peter grows bitter that Family Guy has never won the big Emmy, not even after its Simpsons crossover. He launches his own campaign for one.
16|1|A|He goes for the comedy prize first, borrowing from Modern Family, Transparent, and others, with a glamorous new wife in place of Lois. Dr. Hartman nearly performs surgery over a joke.
16|1|A|The voters hate it so much that they say the show now owes them a trophy. Brian suggests drama, so Peter copies Breaking Bad, The Sopranos, and Game of Thrones.
16|1|A|The Emmy board orders him to stop. He only widens the campaign, chasing stunts, documentaries, reality shows, and every other category he can find.
16|1|A|Bill Maher takes Peter aside and explains that the same shows win every year. A trip to the library to look over past winners proves it.
16|1|A|Lois brings in a roomful of real Emmy winners, who list the show's faults one after another. Peter gives up and decides that his family is prize enough.
16|1|end|A touching fan email turns out to be about The Simpsons. Then a live-action Ty Burrell strangles a rubber chicken, is handed an Emmy, and says that he has no room for another.
16|2|A|A restaurant marks its restrooms with confusing figures, and Peter picks the ladies' room by mistake. He likes it so much that he starts using women's restrooms everywhere.
16|2|A|One day, he hits his head hard on the counter in there. A daring paramedic named Stryker Foxx patches him up.
16|2|A|Stryker has the other half of Peter's best friend necklace. Dazzled by his exciting new life, Peter tells Joe, Cleveland, and Quagmire that he has outgrown them.
16|2|A|Peter cannot keep up with Stryker's hobbies. On a wingsuit trip, Stryker tries one trick too many and is smashed to pieces in front of him.
16|2|A|Peter plans a wingsuit jump of his own to win back his friends. They talk him out of it and forgive him, but a farewell fist bump tips him off the cliff.
16|2|A|He somehow pulls off the very trick that killed Stryker, then hits a tree. He wakes up in a hospital, where the guys say that he has been in a coma since the restroom.
16|2|end|There never was a Stryker or a falling-out. Relieved, the four friends celebrate at a Mexican prom.
16|3|open|Tired of mowing, Peter brings home a herd of goats, and they are wrecking the house just as Lois's parents stop by. Barbara is appalled and hires a nanny.
16|3|A|Natalia, from Belarus, takes over the children, though her bedtime stories are remarkably grim. Peter and Lois are suddenly free to enjoy each other like newlyweds.
16|3|A|The fun starts to wear thin. After one tipsy night, they discover that they have planned a whole weekend away, and they decide to go through with it.
16|3|B|Natalia is really an assassin. When rival spies shoot up the house, she fights them off and escapes with Stewie in her care.
16|3|A|In a tiny cabin, all that time together has Peter and Lois ready to separate. They drive home to break the news, see their children waiting, and realize what holds them together.
16|3|B|On her getaway jet, Natalia straps a parachute on Stewie and pushes him out. He floats down near home and wants another turn.
16|4|open|Carter gives Chris a single dollar for his birthday, and Chris is so insulted that he throws it on the floor. Stewie grabs it, Peter takes it, and off it goes.
16|4|A|Carter reveals that a printing mistake put two Founding Fathers on the bill and made it worth a fortune. He and Chris set out to track it across Quahog.
16|4|B|Lois gets into a fight with Nicole, wife of the giant chicken. Like their husbands, they smash their way across town, and a proposal is one of the casualties.
16|4|A|The dollar passes from hand to hand, through the Clam, a strip club, and the bench honoring Neil's mother, and each new owner has a small sad story of his own.
16|4|A|Brian loses a bet with Stewie about quitting drinking, which leads them to Dr. Hartman's drug den. A friend's robbery attempt goes wrong, and Cleveland Jr. shoots him.
16|4|A|Carter and Chris finally recover the dollar, but it is worthless. Seamus wrote his phone number on it when he asked Meg out.
16|4|end|The bill ends up back with Seamus, who thinks that Meg turned him down. She had saved his number before spending it.
16|5|open|Peter promises to show us a single event, the day he is fired from the brewery, as three very different movie directors might have filmed it.
16|5|A|In Quentin Tarantino's version, Peter arrives hours late, and Angela fires him. He steals a golden keg on the way out, and she and a gunman shoot him and leave him for dead.
16|5|A|He wakes from a coma, dresses as a fast-food clown, and picks up a cartoon hero's sword. Then he storms the brewery and cuts down Angela and everyone in his way.
16|5|B|In Wes Anderson's version, Stewie narrates, and Peter gets a very elegant memo. The brewery is no longer available for the play he was staging, so the family puts it on outside their lighthouse.
16|5|B|That one closes with a sad little note: Peter dies at 43 while chasing a video game creature into the street.
16|5|C|In Michael Bay's version, a muscular Peter smashes open a keg for a drink and is fired. Then giant robots attack the wonders of the world, and only a well-thrown keg can stop them.
16|5|C|He rounds up his old friends and heads for Istanbul, where he seems to give his life with one last heroic throw. He is not really dead, of course.
16|5|end|Peter asks Lois which of the three stories she liked the best. She tells him that she did not care for the episode.
16|6|A|Brian goes back to Twitter to join a protest and keeps posting with almost no audience. Before a movie, he sends a tasteless joke and thinks no more about it.
16|6|A|He walks out of the theater into a furious mob. The joke has been called racist, it has spread everywhere, and everyone in Quahog knows who wrote it.
16|6|A|Brian deletes the post and all his accounts, but it is far too late. His attempt to apologize in public offends a new group with every greeting he tries.
16|6|A|The rest of the family pays for it, too. They are shunned all over town, and even the school cafeteria erupts into a fight.
16|6|A|The Griffins ask Brian to leave until things calm down. As he goes, Stewie stops him, but only to take back the collar with their address on it.
16|6|end|Brian rents a sad little apartment from an odd landlord with very few rules. For once, the show does not put things right, and the story carries on next week.
16|7|open|Survivor host Jeff Probst reminds viewers that Brian is now living alone. Meanwhile, the guys sit down for their yearly viewing of Rocky IV, and the disc will not play.
16|7|A|They buy a Russian bootleg in which the Russian boxer wins. Peter sends an angry letter to Vladimir Putin, boasting that no Russian could ever beat an American.
16|7|B|Brian owes rent to his landlord, so he takes a job at a crisis hotline. He falls for his coworker Martha and studies her Facebook page when his charm fails.
16|7|A|Putin arrives in Quahog and beats up Peter while his bodyguards hold him still. Then the two hit it off, and Peter goes to Russia as his guest.
16|7|A|Peter learns that Putin is fixing football games and that Tom Brady may be suspended. Outraged, he challenges his new friend to settle it in a boxing ring.
16|7|B|Martha turns Brian down, and he lets his landlord plant drugs in her desk. She comes to apologize just as the police arrive, then attacks him, and he breaks his leg.
16|7|end|Peter gets home with radiation sickness from something in his tea. Brian, with nobody to look after him, licks his broken leg.
16|8|A|Stuck in his apartment with a broken leg, Brian watches the neighbors. He sees Principal Shepherd dragging a big, dripping red bag and decides that the man has killed his wife.
16|8|B|Peter and Lois want the television to themselves, so Peter pushes Meg to crash a party. Nobody speaks to her until she has a drink and starts juggling bottles behind the bar.
16|8|A|Joe says that he needs better proof, so Brian sends Stewie to search the apartment. Shepherd nearly catches him, and Stewie hides by posing as one of his dolls.
16|8|B|Peter goes to talk Meg out of drinking and ends up getting drunk with her. They wake up on a boat drifting in the open sea.
16|8|B|The two survive a ridiculous adventure on the way home, and Peter is proud of his wild new daughter. One hangover is enough for Meg, who gives up drinking.
16|8|A|Shepherd comes over with a baseball bat to face the spies, and Brian falls out the window. The wife is alive and simply left him, and the bag holds food stolen from the school.
16|8|end|The school board gets back about $200 worth of groceries. Brian is a hero to the town again, and the family welcomes him home.
16|9|open|Peter wants a lazy Christmas, but Lois has planned chores, charity work, and time with her parents. He refuses all of it, so she takes the children to Newport without him.
16|9|A|Drunk and alone, Peter passes out during a Patrick Swayze movie. The actor's ghost wakes him up and vows to give him back his Christmas spirit.
16|9|A|In the past, Peter sees himself as a happy little boy with a plate of cookies. Back then, Christmas was all about him, and he wishes that it still were.
16|9|A|In the present, they drop in on families all over Quahog, including Lois and the children at Carter's house. They are getting along perfectly well without him.
16|9|A|In the future, Peter is dead, and all that is left of him is a bad smell from an elderly Brian. Lois has a new husband named Lance.
16|9|A|Shaken out of his selfishness, Peter drives to the Pewterschmidts' house and says that he is sorry, with some hurried gifts in hand.
16|9|end|Peter celebrates by dancing with Swayze's ghost, just as the actor once did on a famous comedy show. His family cannot see any ghost and looks on with concern.
16|10|A|Alone on Valentine's Day, Brian eats a whole box of chocolates and poisons himself. At the vet's office, he meets Ellie, a beautiful show dog.
16|10|B|Chris is waiting for Arthur Valentine, a holiday character whom his parents made up in a year when nobody sent him a card. Peter and Lois decide that he is too old for it.
16|10|A|Ellie likes Brian but keeps her distance. Her contract says that she must breed with the winner of a dog show, so he has only one way to be with her.
16|10|B|Chris will not believe the truth, so his parents run over a dummy dressed as Arthur in front of him. The shock leaves him unable to move or speak.
16|10|A|Stewie coaches Brian to victory in the show. Then Brian learns that the mating will take place before an audience, and he cannot do it, so the runner-up gets Ellie.
16|10|B|Peter dresses up as Arthur to revive him, and Chris attacks what he thinks is a zombie. Peter takes off the costume, and Chris finally accepts the truth.
16|10|end|Neither story has much of an ending, so Billy Joel turns up and leads the whole cast in a song.
16|11|A|A drunk Brian, jealous of Stewie's love for Rupert, tears the bear to shreds. Stewie is heartbroken and declares that their friendship is over.
16|11|B|At the supermarket, Peter meets Boo Berry, the ghost from his favorite cereal, and shakes his hand. He vows that he will never wash it again.
16|11|A|Stewie wants to scatter Rupert's ashes from a mountaintop in Vermont, and Brian goes along to make up for what he did. Stewie passes along every insult Rupert ever had for him.
16|11|B|As the hand grows filthier, Peter's friends can hardly stand to be near him. They dress Cleveland as Count Chocula to trick him into shaking hands with a golf ball washer.
16|11|A|On the mountain, Stewie explains that Rupert mattered because he would never leave. Brian is middle-aged, and dogs do not live forever.
16|11|A|Stewie hurts his ankle on the climb, and Brian carries him the rest of the way up. By the time they reach the top, they are friends again.
16|11|end|On the way home, Brian finds a matching bear in an old toy store and slips it into Stewie's arms while he sleeps.
16|12|open|Stewie is sent to the office of Dr. Pritchfield, a child psychologist, because he pushed a classmate down the stairs. He fills the time with small talk and brags about his accent.
16|12|A|The doctor says that he can already tell a lot about him. Stewie picks up a photo of Pritchfield with his much younger husband and coolly takes their marriage apart.
16|12|A|Pritchfield answers that Stewie seems very lonely, and Stewie bursts into tears. He admits that he pushed the boy because he liked him and was afraid of not being liked back.
16|12|A|Between sniffles, he talks about anxiety, pulling out his hair, and never fitting in. He performs a bit of Hamilton through hiccups.
16|12|A|Stewie drops his guard and his accent, revealing that he has sounded American all along. He plans to live as his real self, then decides that being ordinary would be worse.
16|12|A|Pritchfield has a heart attack and asks for his pills. Stewie realizes that this man knows his secret, and he sits still and lets him die.
16|12|end|That night, Stewie wakes up screaming and asks Brian to stay with him. He says that he did something terrible but not what it was, and he lies awake.
16|13|open|In foggy Victorian London, Stewie's Sherlock Holmes and Brian's Dr. Watson save the crown jewels. Holmes thinks that he has caught Moriarty and faces a dull retirement as Watson plans his wedding.
16|13|A|Then women whose names begin with "V" start turning up dead, their insides replaced with bagpipes. It is the work of a killer known as the Scottish Brute.
16|13|A|They catch the Brute and lock him in prison, but the murders go on. The new killer is left-handed, and the Brute is famous for having only right hands.
16|13|A|Holmes sets a trap with a decoy, puts on a steam-powered robot suit, and catches Constance, Watson's own fiancée.
16|13|A|They chase her to the top of the Eiffel Tower in Paris. She snags her shoe and falls to her death, teasing Holmes with one last clue on the way down.
16|13|A|The clue points to Queen Victoria. They race home to face the real Moriarty, who created the Brute and planned to kill the queen and let Holmes take the blame.
16|13|end|With the case closed, Holmes admires the mighty British Empire, naming one country after another that will soon break away from it.
16|14|open|Peter buys a secondhand cap with the name of a warship on it, and strangers thank him for his service. He enjoys the free treatment so much that he gets caps for Joe and Cleveland.
16|14|A|Quagmire, who really was in the Navy, is disgusted. The other three go on collecting discounts and praise for wars they never fought.
16|14|A|They are caught by actor Eric Dane, who knows that the ship on the caps exists only on his television show. A judge sentences them to serve in the Coast Guard.
16|14|A|Ida talks Quagmire into going along to Florida. He tries to turn his friends into professionals, fails, and walks out on them.
16|14|A|In the middle of spring break, the guys learn that four fraternity brothers plan to set off a bomb on a foam-covered party boat.
16|14|A|They are losing the fight when Quagmire storms in with a machine gun. Peter finds the bomb and sends it away on a jet ski, which turns around and comes straight back.
16|14|A|Quagmire uses the ship's crane to get rid of the bomb just in time. His friends finally understand what real service is, more or less.
16|15|A|Brian needs cash after he hits Consuela's car, so he asks Stewie to teach him about investing. Stewie, it turns out, owns every coin-operated horse in town.
16|15|B|The guys gather at the Clam to watch a fight and find Jerome leaving for a month to care for his mother. Peter begs to run the bar, which he calls his lifelong dream.
16|15|A|Brian invests in a protein shake that is making everybody rich. Stewie discovers that it is made out of dogs and backs out, but Brian keeps his shares.
16|15|B|To liven up the place, Peter brings in a bull. It destroys the bar along with the only picture Jerome has of his mother, who dies while he is visiting her.
16|15|A|Brian tours the factory and nearly becomes an ingredient himself. Stewie bursts in with Rupert at his side and saves him.
16|15|B|The guys know that Jerome will want to hit someone, so they build dummies of themselves. Peter mixes up the plan and puts the dummy outside and himself in the bar.
16|15|end|Brian says that Wall Street corrupted him. Stewie points out that Wall Street did not make him willing to eat other dogs for a profit.
16|16|open|Peter welcomes viewers to a television museum to celebrate 60 years of Family Guy, which he claims has survived 19 cancellations and two assassination attempts.
16|16|A|In a black-and-white episode from 1956, the Griffins buy a television so that they can see Elvis. Peter threatens to send Lois to the moon, and she finds holes in the plan.
16|16|B|In 1969, the show is a bright Saturday cartoon with a new theme. A wizard has given Stewie the power of speech, and the family flips past the moon landing out of boredom.
16|16|C|In 1973, Peter is a loud bigot in an armchair who pushes Chris to fight in Vietnam. Quagmire's stories change his mind, and he goes in his son's place.
16|16|C|In each decade, Herbert moves in nearby and insists a little too strongly that he is not a wanted man named Roy Mitchell. Meg's hair, meanwhile, gets worse.
16|16|end|Back in the museum, the old shows are not quite as harmless as they look. Peter is chased through the exhibits by Don Knotts.
16|17|A|Brian falls for Peter's new virtual assistant, Brandee, and spends himself broke on her advice. His things are taken away, and then so is she.
16|17|A|Stewie decides that he could run Brian's life better. He builds a device to swap their bodies, though everybody keeps their own voice, and gets to work on the mess.
16|17|A|As they try to change back, Peter and Chris tumble in fighting. Now Stewie is in Peter, Brian is in Chris, and nobody is where they belong.
16|17|B|Lois drags the man she thinks is her husband off to a romantic inn. Stewie, in Peter's body, barricades himself in the bathroom, and she breaks down the door.
16|17|A|People Stewie cheated while he was Brian come to collect, and there is a car chase. It ends at a power pole, and a surge makes nearly everyone in Quahog trade bodies.
16|17|A|Tricia and Ollie swap on the air, and Quagmire ends up inside a hamster. Stewie coaches Brian through wiring the device to a tower to catch a lightning bolt.
16|17|end|The lightning strikes, the machine reverses itself, and Quahog's citizens go back to being themselves.
16|18|A|The brewery wants younger customers and hires an expert named Hammer to explain millennials. He is texting on a hoverboard when a bus hits him, and Peter gets his job.
16|18|A|Peter walks through a cloud of vape smoke and comes out a complete millennial. The guys help him make videos, and after several flops, one of them is a huge hit.
16|18|A|A powerful Silicon Valley executive sees Peter's work and invites him to visit. The whole family gets to come along to see how the internet is run.
16|18|A|On a tour, Peter learns that the entire internet lives in one building. He mistakes the server room for a restroom, pulls the fire alarm to flush, and wipes out the web.
16|18|A|With nothing online anywhere, Peter tries acting out the internet live for people, pop-up ads and viruses included.
16|18|A|Meg and Chris remember how they once rescued their wet phones. The family buries the server in rice, and the internet comes back.
16|18|end|The world returns to its screens at once. A fancy restaurant burns to the ground around diners who never look up from their phones.
16|19|open|Joe borrows a ski boat from the police storage lot and takes the guys out for the day. A shark attacks Quagmire and robs him of the body part he values most.
16|19|A|His friends try everything to cheer him up, and all of it flops. They are thrilled when he takes up ventriloquism again, until they see that his show hides a plan to end his life.
16|19|B|Brian and Stewie learn that there is a $10,000 reward for Mort, who is wanted over a drug scam. They break into his computer and trace him to a motel in Florida.
16|19|A|The guys reach Quagmire in time. Then Ida visits and offers him the part that was removed when she became a woman, and doctors attach it.
16|19|B|They have Mort in hand when he makes a run for it, straight into the arms of two mobsters who had been following them.
16|19|B|Stewie sets up a trade for some evidence and then admits that he lost it. Agents swoop in, and Mort turns out to be helping them, with the reward already in his pocket.
16|19|A|Quagmire's new equipment comes with an ugly mole and some discomfort, but he has his old life back, thanks to his parent.
16|20|open|A free weekend of a premium channel keeps Peter on the couch for days, and his skin grows into it. He refuses to be ripped loose, so his family tries cutting him free in his sleep.
16|20|A|Peter tries to go downstairs with the couch still attached and Chris pushing. He bursts through the door, crashes, and falls into a coma.
16|20|A|He makes small talk with a stranger in an elevator and complains that it is slow. The stranger is God, who is deciding whether Peter goes up or down.
16|20|A|Peter fires off his hardest questions about how the world is run. God answers with one of his own, wondering if the Griffins might be better off without him.
16|20|A|Peter begs for another chance and gets a single day. He says some very backhanded goodbyes to the children and ruins a family dinner by losing his temper.
16|20|A|Driving home, he sees that he has wasted his gift. He brings everyone back safely and humbly tells God that he was right about him.
16|20|end|That is what God wanted to hear, and Peter wakes up with his family. There is one catch: his death has been set for four years from now.
17|1|A|Brian, still on his own, falls for a woman named Jess and learns that she is dying of cancer. After only days together, he proposes to her in the hospital.
17|1|A|The local news reports on the devoted dog, and Quagmire, of all people, calls him a good guy. Brian also notices how much other women admire him for it.
17|1|A|Bruce marries them with the family watching. Moments after the vows, Jess's doctor hurries in with wonderful news: her cancer is gone.
17|1|A|Brian had counted on a very short marriage. Now he is back in his small apartment with a wife he barely knows, her religious mother, and a lot of cats.
17|1|A|Jess chokes at a restaurant, and Brian hesitates a little too long before getting help. She appears to die.
17|1|A|At the funeral, Brian realizes that he never even learned her last name. Then Jess sits up in her coffin and says that she feels fine.
17|1|end|Brian breaks down sobbing in front of everyone. The marriage is still on, and he has another episode of it ahead of him.
17|2|open|Brian is ready to burn down his building to get out of his marriage. Peter has a better idea: let himself go until Jess leaves him.
17|2|B|Meg has something on Peter, so Chris gets stuck watching Stewie and brings him to a party. The brothers come home with a vaping habit.
17|2|A|Brian eats until he is enormous, and Jess does not seem to mind. Then his hip gives out, she has to nurse him, and her patience is gone.
17|2|B|Lois finds Stewie's vape in his piggy bank and takes it away, so he goes after Chris's. They end up nose to nose over the last one and see how far they have sunk.
17|2|A|Jess says that she is paying for a new hip and drops Brian off to be put down. Peter races to the pound to rescue him.
17|2|A|Jess admits that she was hurt when he nearly let her choke. Each has now wished the other dead, so they decide that they are a perfect match.
17|2|B|Chris tries to get his vape back and catches Lois smoking. She answers the charge of hypocrisy by showing him how silly he looks with it.
17|2|end|After the commercial, Jess has died. The family argues over who told whose secrets, and Brian shakes out her ashes in the bushes.
17|3|A|Stewie is about to kill Lois with a drone when a boy named Hudson starts chatting with him. Within minutes, he has a real friend of his own age.
17|3|A|Hudson says that they cannot play together if Stewie murders his mother. Stewie buries all his weapons in the yard and becomes a sunny, sweet child.
17|3|B|Lois tricks Peter into a Tony Robbins seminar by letting him think that they are going for ice cream. Robbins refuses to let him be his first failure.
17|3|A|Stewie hears about Hudson's birthday party and has no invitation. Convinced that he has been snubbed, he digs up his weapons and plans his revenge.
17|3|B|The speaker's voice seems to come out of Peter's car after a lightning strike. It coaches him to demand extra bacon at a restaurant and then a raise at work.
17|3|A|Stewie gasses the guests and wrecks the bouncy castle. Only then does he learn that he was invited, and that Brian had thrown the invitation away.
17|3|B|Peter gets his raise and discovers that there was no magic in the car. Tony Robbins had simply been living in the trunk.
17|3|end|Brian confesses that he was afraid of being replaced. Stewie tells him that they are not just friends but family, and the two go out for ice cream.
17|4|open|Stewie finds a dog whistle in a party bag and drives Brian crazy with it. Brian puts it on a high shelf and makes fun of him for being too short to reach.
17|4|A|Stewie builds a shrink ray to teach Brian how it feels. When a rat attacks the tiny dog, Stewie has to shrink himself to save him.
17|4|B|Peter and Lois call an exterminator, and he turns out to be painfully lonely. He finds one reason after another not to leave.
17|4|A|The two are sucked into the vacuum and dumped in the trash. Brian presses the wrong button on the machine, and they shrink all over again, down to microscopic size.
17|4|A|They are taken in by a tribe of water bears led by a kindly fellow named Vernon. The tribe helps them on their way back to the machine.
17|4|B|The exterminator covers the house in a tent and fills it with poison, with Meg and Chris still inside. Peter has to run in and drag them out.
17|4|A|Stewie and Brian grow again, and so do two dust mites that chase them through the fumes. A tiny Tom Cruise turns up in a tiny spaceship to rescue them.
17|4|end|Full size once more, Stewie thanks the water bears with a single drop of water. It drowns the entire tribe.
17|5|A|Carter gives Lois a gun for her birthday, and she is not pleased. They struggle over it, it goes off, and he is shot in the head.
17|5|A|Carter lives, but his mind has been wiped. Babs is far away in Antarctica, so the Griffins take him in.
17|5|A|The new Carter is gentle, curious, and full of wonder. Lois teaches him about the world and finally has the loving father that she always wanted.
17|5|A|Peter and the children miss the old monster and his money. They trade plans to make him cruel again, until they see him singing happily with Lois.
17|5|A|Babs comes home to find that her reformed husband means to give away everything they own. She solves that by shooting him in the head as well.
17|5|A|Lois realizes that kindness will not suit the life he has. She puts him in front of trashy reality television until the old, hateful Carter comes back.
17|5|end|Peter tries to hand the show over to Stan from American Dad! and finds out that the series has moved to another network.
17|6|A|Stewie chokes on a grape, and Meg saves his life. Feeling that he owes her, he persuades Brian to help him make her life a little better.
17|6|B|Principal Shepherd calls in Peter to discuss Chris's grades and beats him in a word game along the way. He suggests that Chris would be happier at a vocational school.
17|6|A|Signing Meg up for the school shows does not make her popular, so Stewie and Brian decide that she needs a boyfriend. Neil Goldman turns them down, so they settle for Kevin Swanson.
17|6|B|The new school greets Chris with a chorus of "Ayyy!" and he fits right in. He picks up the swagger, and tough new friends start coming to dinner.
17|6|A|They take over a restaurant to give the couple a perfect evening. Then a crowd of food critics arrives, and the kitchen falls into chaos.
17|6|B|Chris decides that he wants his old school back and confronts Shepherd at a street festival. He wins his place with the same word trick that caught his father.
17|6|end|Stewie and Brian think that the date was a failure. Meg is thrilled, because turning down someone so messed up has done wonders for her confidence.
17|7|open|Meg has a secret. She has made the United States Olympic team as a biathlete, skiing and shooting, and she wants to surprise her family with it.
17|7|A|The whole family flies to South Korea to watch her compete. For once, the big event is supposed to be all about Meg.
17|7|A|On a train ride, Peter annoys a conductor so much that he is thrown off on the wrong side of the border. He becomes a prisoner of North Korea.
17|7|B|Stewie grows close to skating commentator Tara Lipinski. Her jealous partner, Johnny Weir, warns him off, and Chris takes a beating in Stewie's defense.
17|7|A|Kim Jong-un will let Peter go only if he wins a game of basketball. Dennis Rodman steps in and loses to him on purpose.
17|7|A|Peter is freed, and the same conductor promptly throws him off the train again, this time between the two countries. Meg grabs her skis and rifle, attacks the soldiers' base, and frees her father.
17|8|A|Stewie sees Brian in a society photo with a very rich and very old widow named Pip. He guesses that it is a con and insists on joining in.
17|8|A|They move in close and start waiting for the end, only to meet her elderly husband. It is Quagmire in disguise, running the same scheme.
17|8|B|Peter teaches Chris how to mow lawns for money. Herbert sees Peter from behind in shorts, takes him for another boy, and offers $600 to have him come over.
17|8|A|Quagmire is tired of waiting and offers Brian and Stewie a share if they hurry things along. The news then reports that Pip has died of a heart attack.
17|8|B|Chris is jealous of Herbert's new favorite and angry that Peter leaves him all the work. The two end up wrestling on the lawn.
17|8|A|The heirs gather for the reading of the will and learn that Pip was millions in debt. Now all of it belongs to them.
17|8|B|Chris shouts "Dad" at Peter, and the shock makes Herbert burst apart. His old dog plants a piece of him, and a fresh Herbert grows.
17|8|end|Pip faked her death to escape her bills. She peels off her face to reveal Meg, who is overjoyed that this was her episode all along.
17|9|open|The brewery holds a memorial for Angela, who went swimming too soon after a meal. Peter gives the eulogy for the boss he drove crazy for years.
17|9|A|New bosses Bert and Sheila, a married couple, take over in the name of efficiency. Peter is moved from job to job until he lands in recycling.
17|9|A|The couple are in the restroom worrying about their tired old mascot when they find Peter there, happily drinking a beer. They make him the new face of Pawtucket Patriot.
17|9|A|Bert and Sheila stop by the house, meet Brian, and add him to the ads as a party dog named Hops. The public goes wild for him.
17|9|A|Soon Brian is the Top Dog, and Peter is his sidekick, taking all the falls. He grows more bitter with every commercial.
17|9|A|At a parade, Peter attacks the giant Hops balloon, and its helium spreads across Quahog. Furious residents swear off the beer, and Brian loses the job.
17|9|end|Peter is holding a hostage to avoid arrest when Brian comes to say that he is sorry. The two friends make up right there.
17|10|A|Joe has the guys comparing house prices, and Peter learns that somebody was murdered in his. They hold a ghost hunt, tire of his jokes, and leave him alone in the basement.
17|10|A|Lois finds him in the morning, so frightened that his hair has turned white. Everyone agrees that it makes him look wise.
17|10|A|Tom Tucker, nursing a breakup at the bar, decides that the hair belongs on the news. Peter becomes a Channel 5 anchor and is told to make up a crime story.
17|10|B|Brian and Stewie find out that Chris ignores girls because he is hooked on internet pornography. They set out to break the habit and teach him to use his imagination.
17|10|A|Peter's lies blaming immigrants for the town's crime are a sensation. He feuds with Tom until Lois makes him promise that he is finished with fake news.
17|10|B|Chris is cured and goes out with an actual girl. Her friends kill people for fun, and the next day's paper reports a dead teenager.
17|10|end|Peter has barely given Lois his word when Donald Trump calls. The president loves his work and wants him in Washington as press secretary.
17|11|open|The Griffins pack up and move to Washington, D.C., where Peter starts work as the president's press secretary. His talent for making things up is perfect for the job.
17|11|A|Meg hates the move until Ivanka Trump gives her a makeover. Suddenly she is one of the most admired young women in the capital.
17|11|A|Meg tells her family that the show's version of Donald Trump mistreated her. Peter loves his job, and none of them will believe her.
17|11|A|The family walks in as it is about to happen again. Peter finally takes Meg's side, quits, and promises to become a kinder man, which lasts only a short time.
17|11|A|Trump mocks him for failing. Peter questions how rich he really is, and they fight through the White House, a press conference, and a museum.
17|11|A|They steal two old planes, crash into each other, and end up hanging from the Washington Monument. Trump reaches down to help, but both men fall.
17|11|A|Canada's Justin Trudeau catches them with a giant air mattress and goes on his way. Peter and Trump watch the sunset and put their quarrel behind them.
17|11|end|The Griffins turn to the camera with some homework for viewers, urging them to look up a famous political dossier.
17|12|A|Brian's birthday leaves him gloomy because he has never written the story of his life. Stewie builds him a robot copy instead and calls it a living autobiography.
17|12|B|A new massage parlor opens in town. When Peter hears how much Quagmire is willing to spend there, he goes and gets a job.
17|12|A|Brian doubts the robot until he learns that it shares every one of his opinions. The two become so close that they spend the night together.
17|12|B|Quagmire arrives for an appointment and is dismayed to find Peter on duty. Joe and the police burst in, because the place is a front for prostitution.
17|12|A|Brian starts to notice the robot's smug, irritating habits. He will not believe that they are his own until he sees proof.
17|12|B|To get out of the charges, the guys take Joe to another massage parlor and gather something to hold over him. He tries hard to behave, but it works.
17|12|B|Peter took the job to buy Lois a comb. She had sold her hair to buy him massage oil, and neither gift is any use now.
17|12|A|Brian shuts down the robot in disgust, and Stewie walks in clapping. Showing Brian how tiresome he can be had been the plan from the start.
17|13|A|Peter uses the transgender restroom at a Red Sox game, and the big screen salutes his bravery. At work, Bert and Sheila are eager to show their support.
17|13|A|He enjoys the special treatment too much to correct them. He buys a pile of wigs, goes out in a wedding gown, and learns Lois's long bedtime routine.
17|13|A|At a club with low ceiling fans, Peter is hit in the head and falls into a coma. Bert and Sheila think that they are being kind and arrange surgery for him.
17|13|A|Peter wakes up to discover that his act has become permanent. Lois is stunned, and life as a woman turns out to be far harder than he had imagined.
17|13|A|Ida, who really has lived this, takes him under her wing. She tells him about growing up in Texas and what it took for her to become herself.
17|13|A|With Ida's help, he raises the money online for an operation to undo it all.
17|13|end|Peter wakes up as his old self. Quagmire, who has been waiting for a man he could hit, runs in and punches him.
17|14|open|Peter takes the brewery stairs to avoid a coworker in the elevator and gets stuck partway up. Joe cannot rescue him, and Peter sets off the fire alarm and floods the building.
17|14|A|Bert and Sheila blame his weight for millions in damage. The guys try to help him diet and exercise, and he cheats at every turn.
17|14|B|Brian reads a romance that Lois wrote for her writing group and takes it as a wish list. He tries to win her with a horse, and it goes badly.
17|14|A|Quagmire runs out of patience and locks Peter in his basement. It is a cruel way to diet, but Peter finally gets thin.
17|14|B|At the grocery store, Brian spots a clerk named Horatio who matches the hero of her story. He and Stewie follow Lois one night and see her pick him up.
17|14|B|They accuse her of having an affair. Horatio has learning disabilities, and she is taking him to spend time with horses. Now she also knows that Brian read her pages.
17|14|A|The new Peter catches Sheila's eye. He asks Lois to join them, and when she refuses, he says that he is still willing to go.
17|14|end|Brian stumbles through an apology while Stewie quietly parks a horse behind him and fires a shotgun. Chris closes with a plea for viewers to visit their library.
17|15|open|On the way to a football game, the guys discover the joy of party buses. They like it so much that they start sneaking onto other people's.
17|15|A|The guys agree to chaperone the high school prom, where Quagmire gets talking with a girl named Courtney. She says "Giggity," and his emergency DNA kit proves that she is his daughter.
17|15|A|To everyone's surprise, he wants to do this properly. He sees the poor place where Courtney is living and asks her to move in with him.
17|15|A|Quagmire plans a father-daughter camping trip with Peter and Meg. Peter does not want to be there, and his bad mood soon spreads to Quagmire.
17|15|A|Quagmire is short with Courtney and hurts her feelings. Then he reads a map through a magnifying glass, sets it alight, and burns down the forest around them.
17|15|A|Surrounded by flames, he apologizes and promises her a fresh start if they live. The firefighters who save them turn out to be old friends from the party buses.
17|15|end|Peter calls everybody together for a big finish, and even the town's ghosts come. He then performs comedy about Lois's new pillows, and nobody laughs.
17|16|open|The Griffins sit down in a studio to record a DVD commentary for one of their episodes. Brian and Stewie first have to explain to viewers what a DVD is.
17|16|B|In the episode that they are watching, Peter buys everyone a new phone. They get so hooked that they do not look up when Jesus runs wild in church.
17|16|A|Between stories from the set, Lois finds out that Peter is paid more than she is. The extra money goes to his first wife, Sarah Paulson, whom he had never mentioned.
17|16|B|Peter gets his head stuck in the staircase, and one by one the others do, too. A burglar finds them helpless and invites friends over for a party.
17|16|A|Lois hits back by hinting that Chris may have another father. She declares the marriage over and walks out of the booth.
17|16|B|The guys free the family and discover that the staircase is a valuable antique. It goes on display at the old-time village where Lois had dragged them all.
17|16|A|Seth MacFarlane and the cast come in and break the news that the Griffins are only cartoons.
17|16|end|Lois comes back shaken by the news. If none of them is real, she decides, they may as well make the best of it together.
17|17|open|Lois orders the garage cleaned, and Peter finishes fast by throwing out everything in it. That includes Stewie's beloved Big Wheel.
17|17|A|Stewie and Brian try the dump, but the wind has carried the trike out to sea. They follow it by boat to a floating island made of trash.
17|17|B|A middle-aged woman keeps rejecting Quagmire, so he asks Lois for help. She texts him the right things to say during a date, and it works.
17|17|A|Stewie finds his Big Wheel, but Brian loads an old VCR on the boat, and it crashes through the hull. They are stranded.
17|17|A|The island is full of partygoers who fell off cruise ships and never went home. Brian loves their lazy life so much that he refuses to leave.
17|17|B|Lois is angry to learn that Quagmire is using her advice on lots of women. He says he is sorry, then tricks her into helping him with one more.
17|17|A|Stewie will not go home without his friend. He powers his Big Wheel with parts from old margarita machines and laptops and tows the whole island back to Quahog.
17|18|open|On Joyce Kinney's talk show, Tricia Takanawa promotes her new book about getting rid of anything that does not make you happy. Lois is inspired.
17|18|A|She asks the family to go through their belongings and part with the junk. Peter is especially attached to his, which includes a fortune in old cigarette coupons.
17|18|A|Lois loves her tidy new home and cannot stop there. She decides that her husband does not bring her joy, either, and Peter has to go.
17|18|A|Peter does not last long at Quagmire's house. He ends up sleeping in a storage unit surrounded by souvenirs of old episodes, including his glued-together copy of "Surfin' Bird."
17|18|A|Lois goes on to throw out the children and everything else she owns. Alone in a perfectly empty house, she is miserable and sees what she has really lost.
17|18|A|She stumbles into Stewie's time machine and is swept through the 1950s, the 18th century, the future, and the Stone Age before her family catches up with her.
17|19|open|Peter takes the family to a convention for internet stars and challenges a young man named Corey to make Meg famous. Brian is thrown out for a crude remark.
17|19|A|Refrigerator Meg is born. She eats whatever she can find on camera, and followers pour in, including half the neighborhood.
17|19|B|Brian and Stewie nod off in the Prius and crash it. Stung by jokes about his car, Brian demands the toughest loaner in the shop and gets a Hummer.
17|19|A|Meg learns that she has diabetes, but she keeps eating for her audience and signs up to promote a drug for it.
17|19|B|Power goes to Brian's head, and he spins the truck around on Mark Ruffalo's lawn. The actor really does turn into the Hulk, and he throws them all the way to New Hampshire.
17|19|B|Brian cannot bear to give back the Hummer, so Stewie smashes the repaired Prius to win him two more weeks.
17|19|A|Meg collapses at a live appearance, and the Hummer gets her to the hospital. She lives, but she loses both feet.
17|19|end|Meg is promising a healthier life when the bleachers collapse under her overweight fans and crush the school janitor. Dr. Hartman gives her the man's feet.
17|20|open|Quahog mourns Mayor West. Brian leads a petition to take James Woods's name off the high school and call it Adam West High, and this time he wins.
17|20|A|West's widow, Carol, is so moved that she tells Brian to run for mayor himself. He loves the idea of being important.
17|20|A|Quagmire cannot stand the thought of Brian in charge, so he enters the race purely out of spite. He sabotages Brian in the middle of their debate.
17|20|A|Brian storms onto Quagmire's campaign bus to have it out and accidentally knocks out the driver. The bus crashes and is left hanging over a cliff.
17|20|A|Stuck together, the rivals admit what they want. Quagmire dreams of a street with his name on it, and Brian's great ambition involves pancakes.
17|20|A|The bus falls as they climb out, with Quagmire clinging to Brian's waist. Brian sees Mayor West holding his hand and winking, and then it is only a branch.
17|20|end|The election is canceled, and the Griffins ask fans to choose the next mayor online. A tribute to Adam West brings the season to a close.
18|1|open|The brewery has to let one man go, and it comes down to Peter and one coworker. Peter faints from the stress before he can hear the answer.
18|1|A|Dr. Hartman prescribes a collection of smooth 1970s soft rock known as yacht rock. It works so well that Quagmire, Cleveland, and Joe get hooked on it, too.
18|1|A|The guys learn about a cruise with all the singers they love and bring their families along. Brian is put in a dog crate and stored below deck.
18|1|A|On board, they mingle with their musical heroes, and Joe argues with Kenny Loggins about his own song. Meg even meets a possible boyfriend named Chad.
18|1|A|The captain leaves the wheel to have fun with Peter. Nobody is steering when a huge wave hits and turns the ship upside down.
18|1|A|The survivors climb toward the bottom of the ship, now the top, where the hull is thinnest. They find Brian along the way.
18|1|end|They reach the hull and realize that nobody brought anything to cut it with. As the water rises, the show gives up and simply puts everyone safely back at home.
18|2|open|The guys wake up with hangovers, certain that they had a million-dollar idea last night and unable to remember it. They start wearing police body cameras so that it never happens again.
18|2|A|The footage shows Peter, Joe, and Cleveland giving a drunken business pitch, while Quagmire is in bed with a stranger. Joe then mentions that every camera uploads straight to the internet.
18|2|B|Ida sees her son's video and goes to a hotel bar to drink alone. Brian is there doing the same, and they spend the night together, just as they did years ago.
18|2|B|Ida expects him to slip away in the morning, but this time Brian stays. They decide to become a real couple, and Quagmire is beside himself.
18|2|B|Brian tries to prove to Quagmire that he is serious, with no success. At dinner, though, it is plain that he is a little embarrassed to be seen with her.
18|2|B|Quagmire makes Ida choose between them. Brian is sure of himself, but she picks her son.
18|2|end|Brian and Ida part kindly and look back on their happy times. Peter interrupts the tender moment, having just knocked out Chris in an argument.
18|3|open|Stewie is showing off his latest race medal when Brian explains that everyone got one. Stewie checks his shelf and learns that every trophy he owns is for taking part.
18|3|A|In a rage over his worthless awards, he accidentally burns down the whole house. The Griffins have to move in with Carter and Babs.
18|3|A|Lois slips back into her rich-girl ways, and Peter hides in the garage. There he finds Babs, who confesses that she grew up poor in a beach town, not so different from him.
18|3|B|Determined to win something real, Stewie takes up baking for a pie contest. His first attempts are awful, but he slowly gets better.
18|3|A|Peter and Babs go out and get gloriously drunk, and he tells her to live her own way. She does exactly that by leaving Carter and going back to her hometown.
18|3|A|Peter dresses Carter up as a trucker and takes him to win her back. Carter knocks over a row of trucks, and Babs has to save him from a beating.
18|3|A|Touched that he tried to fit in, Babs admits that her old town is no longer home. She goes back to her husband and her mansion.
18|3|B|Stewie comes in fifth and is crushed. Brian points out that only a handful of bakers get a ribbon at all, and he is proud again.
18|4|open|A focus group gathers to test new versions of Family Guy, with the Griffins on hand to see how each one goes over.
18|4|A|The first pilot is Lois!, with Lois as a busy career woman and Peter at home. He disguises himself as an important client so that she can win a big promotion at work.
18|4|B|The Q is a gloomy teen mystery in which Meg has been murdered. Chris, Neil, Ruth, and Patty investigate, and Peter is the sheriff who shoots a wolf that turns into Brian.
18|4|C|Family Guy Again keeps only the characters nobody likes. Chris is married to Tricia Takanawa, and they share a home with Joe until his record collection gets him thrown out.
18|4|A|Peter tries out ideas of his own, including shows for people with no attention span and a spoof of BoJack Horseman. None of them goes over well.
18|4|A|The executives find out that their orders to change the show came from a squirrel loose in the building, and the reboot is canceled.
18|4|end|Family Guy stays just as it was, with one exception. The show has been told to use Joe more, so he arrives with his big band records and sings.
18|5|open|Tired of being known only for his sex life, Quagmire decides to do something nice for the town. He opens a cat cafe right next to Brian's favorite bar.
18|5|A|Brian is outraged and protests that animals are a health risk, and the cafe is shut down. The same rule then bans him from the bar.
18|5|B|Meg and Chris get into trouble at school, and Lois sends them off to a Christian camp that she saw in an ad.
18|5|A|Stewie gets Brian in everywhere by calling him his emotional support animal. It ends when Brian will not offer him any support.
18|5|A|Quagmire has to keep all of the cats at his house, and they overwhelm him. He and Brian come to blows, and then a passing bus hits Brian and breaks his leg.
18|5|A|Quagmire drops the feud at once to bandage him and nurses him back to health. Brian thanks him by offering to be his support dog.
18|5|B|A mass baptism is too much for Lois. She leads the camp in a prayer, steals the counselor's car keys during it, and drives her children home.
18|5|end|In the car, Lois tells Meg that the two of them are too smart for religion, which horrifies her. Meg runs off to live with an anime family in Japan, who treat her just as badly.
18|6|open|The Wi-Fi goes out, and the Griffins have to talk to one another. Peter and Lois tell the children how they fell in love in the 1990s, as if it were a sitcom from those days.
18|6|A|Peter and his friends are always together, and he is crazy about Lois. By the time he is ready to propose, her father has pushed her into an engagement to Tom Tucker.
18|6|A|Peter makes her a mix tape, the great love letter of the decade, and it works. Lois starts to come around.
18|6|A|Carter invites the whole gang to a beach house and hires television host Daisy Fuentes to tempt Peter. Lois sees them kiss and believes the worst.
18|6|A|Heartbroken, Peter throws himself into the internet business with Quagmire. They build a search engine that can only answer questions about the Goo Goo Dolls.
18|6|A|Peter interrupts Lois's wedding to Tom and says that he loves her. She turns him down until Daisy admits that Carter paid for the kiss.
18|6|end|With the truth out, Lois leaves Tom behind and chooses Peter. The two get married at Fenway Park.
18|7|open|Peter and Lois celebrate their anniversary at an adult bookstore. When their card is refused, they grab an armful of goods, run, and get in the mood for three great love stories.
18|7|A|First comes ancient Greece, where Peter's Paris steals Lois's Helen. In this telling, the war with Troy has something to do with mixing chocolate and peanut butter.
18|7|A|The Greeks are getting their wooden horse ready when Stewie, as Achilles, notices that Troy's only defense is a beaded curtain. They just walk in.
18|7|B|Next they are Romeo and Juliet, even though her father has promised her to a nobleman from a canned pasta family. The Clam becomes a tavern called Ye Soused Mackerel.
18|7|B|The famous poison scene is played for laughs. Juliet kisses Romeo in the hope of sharing his poison and tastes only a hot dog from Costco.
18|7|C|Last is Fatal Attraction, with Peter as a married man whose fling will not leave him alone. A home-cooked pot pie stands in for the famous rabbit.
18|7|C|Peter thinks that he has finished her off in the bathtub. She rises again, and Stewie, as the couple's child, is the one who shoots her.
18|8|open|Lois announces that her whole family is coming for Thanksgiving. Joe mentions that the local jail does a lovely holiday, and Peter decides that the guys should get themselves arrested.
18|8|A|The plan works, and they are picked up by a policeman who is the twin of a Simpsons character. But half the town had the same idea, so the jail is full.
18|8|A|The guys are sent to the state penitentiary instead. No judge is available until Monday, so they must last the whole weekend.
18|8|A|Each of them joins a different gang for protection. Peter is turned away everywhere except by one crew, and it wants him to stab Cleveland to get in.
18|8|B|Brian and Stewie come to visit, and Stewie admits his secret. He has been sending love letters to several of the inmates.
18|8|A|Peter hesitates, and it turns out that the others have orders, too. Quagmire stabs Peter, Joe stabs Quagmire, Cleveland stabs Joe, and Peter completes the circle.
18|8|A|The whole prison is about to riot when Peter quiets everybody with a heartfelt speech. He ends it by saying how much he misses his family.
18|8|end|Lois hears him and promises to be there when he comes home. He gets out early, helped by an inmate who has probably just stabbed the warden.
18|9|A|Meg brings Stewie to see Santa at the mall. She is completely smitten with the man, while Stewie is scared out of his wits.
18|9|A|Meg hurries back for another visit and finds Peter in the suit. The first Santa was only a temp, and Peter encourages her to go and find him.
18|9|A|She drags the terrified Stewie from one mall to the next, but none of the other Santas is the right one. She makes such a scene that one mall bans her.
18|9|B|Brian climbs in Stewie's window dressed as Santa to cure his fear. Stewie calms down enough to say what he wants for Christmas, and it is a new dog.
18|9|A|On Christmas Eve, a discouraged Meg finally meets him again. He is the real Santa Claus, who drops in on every mall at least once a year.
18|9|A|He comforts her and gives her back her belief in the magic of the season. Then he leaves in a car that barely runs, and she starts to wonder.
18|9|end|After Christmas, tennis champion Jimmy Connors climbs in through the window. He leaves Meg two tennis balls to remember him by.
18|10|open|Chris cannot play the recorder because his music teacher quit and was replaced by a bird. Lois is appalled and volunteers to teach the class herself.
18|10|A|Connie D'Amico makes trouble in class. Lois, once a popular girl herself, tries to win her over with music and gets a tomato thrown at her.
18|10|A|Brian tells Lois to show her who is boss, so she sends Connie to the principal. She does not know that it is Connie's third offense, and the girl is expelled.
18|10|A|Connie takes revenge with fake web pages, rude bumper stickers, and by buying up every paper towel in the store. Lois finally snaps and threatens her in front of everyone.
18|10|A|Connie is then reported dead in a car crash, with her brakes tampered with. Everyone heard the threat, and Lois goes to jail.
18|10|A|Faced with looking after himself, Peter sets out to prove that his wife is innocent. He gets absolutely nowhere.
18|10|A|Joe brings Lois home and explains that Connie is alive. She had killed Peppa Pig, put a blonde wig on the body, and left it in the car to fool the police.
18|10|end|Jail has left Lois muscular, bold, and very pleased to see her husband. Peter does not stand a chance.
18|11|A|Brian runs into George Townsend, a dog he knew years ago, who is now a rich businessman and author. George gives all the credit to being neutered.
18|11|B|Lois comes home with a new haircut, and Peter hates it. His friends convince him that the way to fight back is to be as annoying as possible.
18|11|A|Brian gets a taste of fame when he tries to vandalize Mort's pharmacy and accidentally knocks out a robber. George tells him that only one small operation stands between him and greatness.
18|11|B|Lois answers Peter's campaign by being just as unbearable. Their war of nerves ends with the two of them in each other's arms in the kitchen, and he still hates the hair.
18|11|A|Stewie finds the truth in George's own book and races to the clinic. George wants revenge because Brian abandoned him long ago to live with Peter.
18|11|A|Strapped to the table, Brian learns all this as the gas starts to flow. He and Stewie persuade George that being left behind is what made him a success.
18|11|A|George stops halfway through, but he has already eaten what he took. The doctors fill the gap with a jester's bell, and Brian jingles all the way home.
18|11|end|Meg, missing for the whole episode, walks in and starts describing her amazing trip. Peter shouts for the credits until they roll.
18|12|open|Peter cannot pay for a round at the Clam. He learns that Joe and Cleveland have credit cards their wives know nothing about, and he gets one, too.
18|12|A|He cannot resist bragging about it to the delivery driver, who tells Lois. She grounds him like a child and will not let him out of the house.
18|12|A|Peter digs a tunnel from home and bursts through the floor of the bar. He proudly takes the guys down to see it, and it collapses on all four of them.
18|12|A|Brian knows where Peter went but has promised not to tell Lois. The trapped men realize that their only hope is that he cannot keep his mouth shut.
18|12|A|Brian tells Stewie, who wails like an ordinary baby and drops hints until Lois understands.
18|12|A|Sure that he is about to die, Peter confesses that Lois once killed a woman, and that he was the one who picked out the victim.
18|12|A|The men are dug out alive. Peter and Lois run toward each other like lovers in a movie, and she punches him.
18|12|end|A flashback to their honeymoon explains everything. The chef would not make Peter a chocolate chip gumball pizza, so he had Lois go after the waitress as a present to him.
18|13|open|Fifty years from now, Stewie is an elderly inventor living in luxury in California. Brian, kept alive by one of his pills, arrives with news that Peter is dying.
18|13|A|They fly home and pick up Chris and Meg on the way. Stewie is shocked to find the old house falling to pieces around his parents.
18|13|A|From his bed, Peter makes Stewie promise to take care of the family. Stewie has the house rebuilt just before his father seems to slip away.
18|13|A|Stewie passes out cigars in Peter's honor and heads for the door. The second he is gone, Peter sits up, and everyone laughs at how easily they fooled him out of his money.
18|13|A|Stewie had known all along, and he left the gas on. Chris lights his cigar, and the house explodes behind him.
18|13|A|Brian lies in the ruins, begging to be put out of his misery. Then Stewie snaps out of it: he is a baby in a costume shop, looking at an old man outfit.
18|13|end|He had feared getting old, and now he looks forward to it. Meg dreams of being Eva Perón until Peter makes her the back half of a horse.
18|14|open|Peter gets a job coaching Quahog's minor-league team, which Carter has just bought. He then takes far too much advantage of a shrimp special at the ballpark.
18|14|A|His stomach attacks him during the anthem, and he drops to one knee. The crowd takes it for a protest against police violence, and he becomes a hero overnight.
18|14|A|Lois wants him to confess until a shoe company offers him a fortune. Peter signs autographs and makes ads about a cause that he has never thought about.
18|14|A|The ads hurt ticket sales, and Carter flattens Peter with a baseball bat. Unconscious, he visits Waquahog, a proud hidden city where Cleveland is his guide.
18|14|A|The people there cheer for him but also question why he is really doing it. Peter wakes up with a conscience, or something like one.
18|14|A|Promoted to manager, Peter trades Meg to American Dad! He then admits to the crowd that he was only sick, says that injustice does matter to him, and gives up the job.
18|14|end|The family finally checks on Meg in her new show. She is trying to push her way into its opening song, and Stan and Roger tell her to shut up.
18|15|open|Quagmire is on medication and cannot drink, so everyone goes to an escape room. Stewie quietly solves the puzzles, and Brian takes all the credit.
18|15|A|Brian shows Stewie a video of baby Chris solving a Rubik's Cube. He says that Chris was a genius until he grew up, and that the same thing will happen to Stewie.
18|15|A|Terrified, Stewie builds a machine to change his DNA and protect his mind. It turns him into a perfectly ordinary baby, and Brian has lost his best friend.
18|15|A|Brian pushes buttons to reverse it and makes everything worse. Stewie becomes a turtle, a spider, a caveman, and a long line of monsters.
18|15|A|Brian looks for advice in a horror movie, but Peter has taped over it. Chris is no help either, so Brian goes back in time.
18|15|A|He reaches Stewie just before the machine is finished and confesses. The video had been playing backward, and Chris was really eating the cube.
18|15|A|Stewie says that one of the two Brians must be drowned to fix the timeline. Brian is already doing it when Stewie realizes that he mixed up which one.
18|15|end|The story comes up short, so the show fills the time with a sweet little cartoon about Cleveland and his very bad day delivering mail.
18|16|A|Brian goes to return a keyboard and takes Stewie and Chris along. The three of them wreck the electronics store, and Brian is handed the bill.
18|16|A|Inspired by actor Zach Braff, they ask the public to fund a movie that they have no plan to make. They only want enough to pay off the store.
18|16|B|Peter sweats so much in a room with no air conditioning that his bosses send him to work from home. He is soon driving Lois out of her mind.
18|16|A|One blunder after another keeps the money pouring in. The total reaches $1.5 million, and now they have no choice but to make a film.
18|16|B|Peter treats the house as a real office. Lois kisses him and is reported to human resources, and then the woman in charge is reported for touching his hand.
18|16|A|The first script dies at a table read. They settle on a story about a dog who plays hockey, but he says something racist on screen, and the audience is furious.
18|16|B|Lois gets even by turning the entire house into an office. Peter takes the hint and begs his boss to let him come back to work.
18|17|open|Peter has never read a book, and it embarrasses Lois at her party. She orders him to read one, and he goes looking for the novel 1984.
18|17|A|He is given the Van Halen album with the same title by mistake and falls head over heels for the band. Lois sends him to take it back.
18|17|A|On the way, he pulls up beside the giant chicken, and they race without a word. A squirrel distracts Peter, and he crashes and lands in a coma.
18|17|B|Dr. Hartman tells Lois that her husband is brain-dead and that she can turn off the machines. She has to think about letting him go.
18|17|A|In his own head, Peter wanders through strange visions and old jokes. He ends up on a cruise ship filled with all the characters who have died on the show.
18|17|A|He might have stayed, but the ship has no Wi-Fi. He escapes, wakes up, and sees Lois standing there with the plug in her hand.
18|17|A|Peter does not trust her anymore and punishes her with one ridiculous demand after another. She finally packs up the children and leaves.
18|17|end|Peter decides to forgive her and speeds to the airport with Van Halen blasting. He catches his family before they can board, and all is well.
18|18|open|It is Meg's birthday, and nobody told her that it is also Cut Classes Day. Her family goes out for fun with a barrel wearing her hat, and she goes bowling alone.
18|18|A|Bruce hands her driver's license to another customer, who dies in a car crash. Meg is watching the news when it announces her own death.
18|18|A|Hardly anyone comes to her funeral, and no one seems very upset. Meg decides to leave town and start over as a young woman named Natalee Hallway.
18|18|A|She makes friends quickly in her new life, but keeping up the lies wears her out. She gets homesick and calls Chris to tell him the truth.
18|18|B|Losing a sister has made Chris the most popular boy at school. He does not want to give that up, so he pushes her into a moving van.
18|18|A|The driver ties her up in a warehouse. Meg gets free the hard way, by hitting her head on the floor until she is slippery enough to slide out of the ropes.
18|18|A|She crashes her memorial at the school just in time to hear that Lois and Brian really do love her. Chris has to admit that she is alive.
18|18|end|Lois tells Meg that she had known the death was fake. Faking things, she explains, is a big part of being a wife.
18|19|open|A hurricane traps the Griffins in a motel, while Brian is still chained up at home in the flood. With nothing else to do, Peter reads aloud from the Bible by the bed.
18|19|A|First, Peter and Lois are Adam and Eve, living in paradise with strict rules about apples and gopher holes.
18|19|A|They eat an apple anyway. God throws them out of the garden and banishes them to Jacksonville, Florida.
18|19|B|Next, Peter is Noah, who builds an ark out of wood from the front of his neighbor's house. He takes two of every animal, though he would gladly leave out the snakes and spiders.
18|19|C|A snack of crackers and wine reminds Peter of the Last Supper. Jesus takes his friends to a Mexican restaurant, where another table's birthday song keeps drowning him out.
18|19|C|Judas has already made a deal with Pontius Pilate to give him away, and soldiers come to break up the dinner.
18|19|end|The storm ends, and the hungry Griffins race to the restaurant next door. The slowest one has to pay, so they push Meg to the ground before they run.
18|20|open|Principal Shepherd thinks that he is talking to a smart speaker, but the microphone is on. The whole school hears him make fun of Chris's weight.
18|20|A|Lois demands action, and the school board fires him. She and Peter then find him living in his car, feel guilty, and invite him to stay with them.
18|20|B|Brian discovers that Stewie writes popular children's books about a very stupid dog. He recognizes himself on every page and decides to sue.
18|20|A|Shepherd makes himself much too comfortable. Bit by bit, he turns the Griffins' home into a copy of the high school, with all the same rules.
18|20|B|Peter, Quagmire, and Brian's old girlfriends all turn up for the trial. Stewie makes Brian look like a fool on the stand and easily wins the case.
18|20|A|The family tries to throw Shepherd out, and he locks them in the basement and calls it detention. They end up getting to know him better.
18|20|A|The Griffins petition the school board to forgive him, and he gets his old job back, which also gets him out of the house.
18|20|B|Brian says that losing in court has made him want to write again. His first project is a very unkind book about Stewie.
`;
