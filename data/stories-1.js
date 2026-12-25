// Every episode's story, beat by beat, in our own words: seasons 1 to 6.
// season|episode|open, A, B, C, or end|what happens
const STORIES_1_RAW = String.raw`
1|1|open|The Griffins watch a very special Brady Bunch in which Jan reports Greg for smoking. At dinner, Lois takes away Stewie's mind control device because toys are not allowed at the table.
1|1|A|Peter promises Lois that he will not drink at a stag party, then loses count of his beers in a drinking game. He sleeps through his shift as the toy factory's safety inspector the next day.
1|1|A|Dangerous toys slip past him, the press has a field day, and Mr. Weed fires him. Peter tells the kids but hides the news from Lois, then flops at one odd job after another.
1|1|A|He applies for welfare, and a processing mistake turns his weekly check into $150,000. Peter tells Lois that he got a big raise and starts spending like a king.
1|1|A|He rents the Statue of David, digs a moat around the house, and buys gifts for everyone. Then the mail arrives, Lois opens the check, and the lie falls apart.
1|1|A|To give the money back and win Lois over, Peter and Brian dump the cash from a blimp over the Super Bowl. The stunt gets them shot down and lands Peter in court.
1|1|A|Peter apologizes and Lois stands by him, so the judge sends both of them to jail. Stewie cannot get by without parents, so he turns his mind control device on the judge.
1|1|end|Peter goes free with his old job back and swears off welfare fraud. He already has new schemes in mind, starting with a minority scholarship.
1|2|open|Stewie's toy phone asks him to count to three, and he answers by blasting it with a ray gun in the yard.
1|2|A|Lois sends Peter out to teach Meg to drive, even though Star Trek is on. His tips include racing strangers at red lights, so she flunks her road test.
1|2|A|On the way home, Peter tries to watch a television through somebody's window and plows into the town's cable transmitter. He promises Meg a convertible if she takes the blame.
1|2|A|With no TV to watch, Peter falls apart. He straps a cardboard television frame to himself and strolls around Quahog, treating ordinary people as if they were channels.
1|2|B|Forced to eat broccoli, Stewie decides to wipe out the world's supply. He steals the family's satellite dish and uses it to build a machine that controls the weather.
1|2|A|Meg finally tells the truth, and an angry mob turns on Peter. Lois calms everyone by pointing out that they have been spending time together, and Peter becomes a fanatic about family outings.
1|2|B|Stewie's machine brews up a terrible storm over Quahog. Lightning destroys the device and knocks him off the roof before the broccoli suffers any harm.
1|2|A|His worn-out family cannot keep up, so Peter heads to a festival with William Shatner. Meg, practicing her driving in the storm, runs over both men, and Shatner dies.
1|2|end|Peter lies in a full-body cast with nothing to do but watch TV, and he is soon hooked again. His family is relieved to have the old Peter back.
1|3|A|Lois books Cheesie Charlie's for Stewie's first birthday. Peter goes to pay the deposit, picks a fight with a boy over a watch from the claw machine, and ends up canceling the party.
1|3|A|He covers for himself with a wild story about Nazis running the restaurant, then tells Lois that he has a better party planned at home. He has nothing planned.
1|3|B|Stewie remembers the Man in White who pulled him out of the womb and fears that the birthday means being put back. He tries to flee by plane, then decides to stay and fight.
1|3|C|Lonely Meg makes a cheerful new friend named Jennifer, who invites her to a party. Meg does not realize that her new crowd is a cult planning to die together.
1|3|A|Peter steals livestock from a couple of little pigs for a petting zoo and diverts a whole circus into the backyard. Lois only wants all of her children there, and Meg is missing.
1|3|C|Peter walks into the cult's gathering and talks Meg into coming home by telling her how much Lois cares. He leaves without ever noticing that the punch is poisoned.
1|3|B|The robed cult leader chases Meg back to the house, where Stewie takes him for the Man in White. After a showdown indoors, Stewie finishes him off.
1|3|end|Convinced that he has beaten his greatest enemy, Stewie comes out to the yard in a wonderful mood and enjoys his first birthday after all.
1|4|open|Stewie's first tooth is coming in, and it hurts. When Lois says the pain will pass with time, he resolves to build a machine that can skip ahead.
1|4|A|Peter takes Chris to soccer and drinks with Quagmire on the sidelines. He punches a loudmouth who insults Chris, then finds out that the man is actually a pregnant woman.
1|4|A|House arrest cuts Peter off from his friends. The Pawtucket Patriot on his beer can seems to offer some advice, so Peter builds a bar in the basement and the neighborhood pours in.
1|4|A|Lois tries singing for the customers and loves the attention, especially from the men. Peter hates sharing her and orders her to stop, but she keeps going back to the stage.
1|4|B|Lois finds Stewie's blueprints and passes them around the bar. Horrified that his secret is out, he hurries to change the machine so that it runs time backward.
1|4|A|Peter sends the customers' neglected wives downstairs to shut the place down. Once Lois explains that she only wanted to feel appreciated, the wives take her side.
1|4|A|Fire breaks out while Peter and Lois are talking, and it traps them in the basement. Peter finally sees how badly he has treated her, just as the flames close in.
1|4|end|Stewie reverses time and erases the brawl, the bar, and the fire. In the repeat of that day, Peter stumbles into the time machine and smashes it, which leaves Stewie stuck with the same sore tooth.
1|5|open|Mr. Weed is desperate to win the toy factory's softball game, so he hires a muscular ringer named Guillermo and expects Peter to help keep the team on track.
1|5|A|Peter fills in as pitcher at practice and injures Guillermo with a wild throw. He now has to find a replacement or lose his job.
1|5|B|The Swansons move in next door, and Lois goes over to meet pregnant Bonnie. Meg falls for their son, Kevin, and struggles to get him to notice her.
1|5|A|Peter is rude to the new family until he hears that Joe played ball in college. He signs Joe up at once and finds out at the field that his star uses a wheelchair.
1|5|A|Joe wins the game anyway and throws a party. He turns out to be a police officer who says he was hurt fighting the Grinch on an orphanage roof, and everybody adores him.
1|5|A|Sick with envy, Peter barges into a bank robbery to prove that he can be a hero, too. He and Brian become hostages, and Joe has to talk the robbers into giving up.
1|5|B|While the crowd is busy with the hostages, Meg at last works out a way to catch Kevin's eye.
1|5|end|The crowd carries Joe off on its shoulders, and Peter goes home feeling small. Back at the house, his family says that nobody has to carry him around for them to see a hero.
1|6|open|The Youth Scouts hold a soapbox derby, with Speed Racer in the lineup. Chris runs over his scoutmaster and gets thrown out of the troop, which he never liked anyway.
1|6|A|Chris is too scared to tell Peter that he would rather draw. Peter packs everybody into the car and heads for scout headquarters in Manhattan to get him back in.
1|6|B|Brian skips the trip to enjoy a science show in peace. PBS replaces it with a marathon of One Day at a Time, and the reruns slowly turn his brain to mush.
1|6|A|Peter needs a bathroom, so the family stops at a Native American casino. Lois gets hooked on gambling within minutes and loses the car.
1|6|A|To win the car back, Peter announces that he belongs to the tribe. The doubtful elders invent a vision quest as a test and send him into the wilderness.
1|6|A|Chris goes along, hoping to confess about the scouts. Hungry and dazed, Peter chats with trees and then meets his spirit guide, who is the Fonz.
1|6|A|The Fonz tells him to listen to his son. Peter finally looks at Chris's drawings, sees real talent, and gives up on making a scout out of him.
1|6|end|Peter and Chris win the car back with their story. The family closes with a lesson about not stereotyping people, and Peter spoils it by insulting Canada.
1|7|open|A heat wave bakes Quahog, and the Griffins have no way to cool the house. Peter learns that a dog show pays $500 and talks a reluctant Brian into entering.
1|7|A|Brian performs like a pro until Peter balances a dog biscuit on his nose and expects him to beg for it. Insulted, Brian walks out and costs them the prize.
1|7|A|They argue all the way home, Brian gets a ticket for breaking the leash law, and Peter reminds him that he used to be a stray. Brian packs up and leaves.
1|7|B|Peter replaces him with a cat right away. The animal is so vicious that the whole family soon wants Brian back and starts searching for him.
1|7|A|On his own, Brian learns how Quahog treats dogs. Shops, a restaurant, and even the bus station throw him out, and he is chased away from a public drinking fountain.
1|7|A|Worn down, he attacks a man who insults him and is arrested. The sentence for a dog is death, so Brian studies the law and speaks for himself at the city council.
1|7|A|The council refuses to listen to an animal. Peter gives a moving speech about his friend, which does nothing, and then hands every member $20, which works perfectly.
1|7|end|Brian takes a proud drink from the fountain. Alone with Peter, he licks his face like any happy dog, then promises to murder him if word gets out.
2|1|open|Lois's rich great-aunt Marguerite comes to visit and drops dead on the front step. Her glitzy video will, hosted by Robin Leach, leaves Lois a mansion in Newport.
2|1|A|The family moves into Cherrywood Manor, where the servants greet them with a grand musical number. The song was all that Marguerite had paid for, so they start to leave.
2|1|A|Peter hires them back and reveals how he can afford it. He has sold the house on Spooner Street without asking Lois.
2|1|A|Peter embarrasses himself among the snobs of Newport, so Brian coaches him in good manners, with electric shocks whenever he picks trashy talk shows over Frasier.
2|1|A|The lessons work too well. Peter turns into an unbearable snob and bids $100 million that he does not have on a vase at a charity auction.
2|1|A|Peter tries to have the mansion declared a historic landmark by making up ridiculous stories about it. The experts see through every one of them.
2|1|end|Hidden photographs prove that the manor was once a brothel for famous leaders. Peter sells them, buys back the old house, and stops worrying about what Lois's relatives think.
2|2|open|Peter's father, Francis, is forced to retire from the mill, so Peter invites him to move in. Peter hopes that living together will finally earn him some approval.
2|2|A|Francis is fiercely religious and finds sin everywhere. He scolds Meg for holding a boy's hand, disapproves of Lois for not being Catholic, and makes the whole house miserable.
2|2|A|Peter gets him a job at the toy factory. Francis is so good at it that he quickly becomes foreman, and his first big decision is to fire his own son.
2|2|A|The Pope is visiting, and he is the one person Francis respects. Peter poses as his driver, steals the Popemobile, and brings him home to settle the family quarrel.
2|2|A|The Pope praises Peter and his marriage, so Francis decides that even the Pope is not Catholic enough. After one round of yelling, the Pope is amazed at Peter's patience.
2|2|A|Father and son finally admit that they love each other, even though they do not like each other much. The Pope hires Francis to travel with him as a very rough bodyguard.
2|2|end|Peace lasts only a moment, because Peter's mother, Thelma, turns up and wants to stay. The Griffins run for an escape pod and blast away from the house.
2|3|open|On the last day of 1999, a man in a chicken suit tells Peter that the Y2K bug will destroy the world. Peter distrusts chickens, thanks to a huge fight over an expired coupon.
2|3|A|He believes the warning anyway and drags the family into the basement in protective suits. Lois is annoyed about missing Quagmire's party until midnight strikes and the missiles fly.
2|3|A|Most of the world is in ruins, and Peter eats the family's entire supply of dried food in one sitting. He remembers that Twinkies can survive anything, so they set out for the factory in Natick.
2|3|B|Stewie falls into nuclear waste on the way and sprouts tentacles. He gradually turns into an octopus and lays hundreds of eggs.
2|3|A|The snack factory is still standing, and the Griffins found New Quahog around it. The town thrives, with Peter in charge because he picked the job for himself.
2|3|A|Peter tears up the water pipes to make guns, which ruins the crops. The furious townspeople banish the family and burn the weapons, just as Stewie's eggs hatch and his babies attack.
2|3|end|The Griffins trudge off in search of another snack factory. Then Pam from Dallas wakes up in live action, tells Bobby about her odd dream, and learns that he has never heard of Family Guy.
2|4|open|Stewie hosts a gentle children's show in the style of Mister Rogers in the opening scene. Back in the real world, a mysterious puddle turns up on the Griffins' carpet.
2|4|A|Peter and Lois blame Stewie, who insists that he is innocent. They ignore him and begin a potty training campaign, while Brian quietly scrubs a fresh stain at night.
2|4|A|Brian has an accident in line at the supermarket, which clears Stewie and embarrasses everybody. The family sends the dog to a therapist named Dr. Kaplan.
2|4|A|Brian describes a dream borrowed from Logan's Run, and Dr. Kaplan decides that he is having a midlife crisis. Brian sets off to see the world and comes home believing that he is cured.
2|4|B|Stewie wants revenge for taking the blame. He wets the living room himself so that Brian will be in trouble again and have to go back to therapy.
2|4|A|Brian mentions that one of his accidents came after he watched Lois and Peter splash each other at a car wash in the driveway. Dr. Kaplan realizes that Brian is in love with Lois.
2|4|A|Brian and Lois finally have an honest talk about his feelings. She is kind about it, and they agree that being close friends is worth protecting.
2|4|end|Peter hears only that his pal loves a woman who will probably marry an idiot. The next scene shows him on the golf course, proving the point.
2|5|open|The neighbors build a parade float together, with a theme from a very specific Who's the Boss? episode. They win a golden clam trophy and immediately argue over who should keep it.
2|5|B|Girls at school make fun of Meg's cheap purse, so she takes a job at Flappy Jack's House of Pancakes to save for a Prada bag. She tells the boss that Stewie is her baby.
2|5|A|As a compromise, the trophy hangs above Spooner Street. It vanishes overnight, and the neighbors accuse one another, stockpile weapons, and set traps around their homes.
2|5|B|Meg learns that sob stories bring in bigger tips, so she claims that Stewie has a drug habit. He plays along for the pancakes until a worried customer contacts child services.
2|5|A|A child services worker asks the neighbors about the Griffins. Still angry about the clam, they say awful things, and Stewie is sent to live with a foster family.
2|5|A|The neighbors feel terrible and join forces to get him back. Their rescue mission falls apart, so Meg gives up her brand-new Prada bag in exchange for her brother.
2|5|end|With peace restored, Brian advises everybody to leave the mystery alone. Then he digs in the yard, where he has buried the trophy because he cannot resist shiny things.
2|6|open|A health scare sends Peter to Dr. Hartman, and the hospital bill horrifies him. To avoid paying, he writes on the insurance form that he is dead.
2|6|A|The Grim Reaper takes paperwork seriously and comes to the house to collect him. Peter runs, Death gives chase, and Death trips and sprains his ankle.
2|6|A|Death has to recover on the Griffins' couch, where he complains and bosses the family around. While he is off his feet, nobody on Earth can die.
2|6|A|Peter promises to keep it quiet, then gets drunk and proves it to the whole bar. The news spreads, and people everywhere start trying reckless things with no fear of the result.
2|6|A|Death needs a memorable disaster to show the world that dying is back. He hands Peter his robe and orders him to crash a plane carrying the young stars of Dawson's Creek.
2|6|A|Peter cannot bring himself to hurt the passengers. He accidentally kills both pilots with a touch, and actress Karen Black takes over and lands the plane.
2|6|end|Two dead pilots are enough to scare people again, so Death is satisfied. His ankle heals, and he leaves Peter a Boz Scaggs collection as a thank-you gift.
2|7|open|Lois becomes the new director of Quahog's community theater and picks The King and I for her first show. She is thrilled to have something creative of her own.
2|7|A|Half the town comes to audition, including Peter, who sings a children's show theme badly. Lois keeps him out of the way by naming him producer, a job she thinks is harmless.
2|7|A|Peter takes his title seriously. He takes the lead role from Loretta, gives it to Diane Simmons, and starts adding ideas such as a talking penguin.
2|7|A|Lois objects to alien twins and other nonsense, and the two fight over who is in charge. Peter pushes her out and makes himself the director.
2|7|A|Rehearsals become a nightmare of constant rewrites, and Diane quits. Peter steps into the leading lady's part himself, opposite Brian as the king.
2|7|A|On opening night, the musical has become a science fiction epic set after nine nuclear wars, with Anna as a robot ninja. The audience is delighted.
2|7|end|Lois tries to convince the crowd that it is watching garbage and nearly succeeds. Then Peter breaks wind on stage, and Quahog loves him all over again.
2|8|open|A free boat lures Peter and his friends to a pushy timeshare pitch. Peter could go home with the boat, but he trades it for a mystery box that holds comedy club tickets.
2|8|A|Peter gets onstage drunk with a leaky beer bottle in his pants. The crowd laughs at the wet patch, and he decides that he is a brilliant comedian.
2|8|A|He tries a sexist joke at work, and Sarah Bennett sues with help from a tough lawyer, Gloria Ironbachs. Sensitivity class teaches him nothing, so he is shipped off to a women's retreat.
2|8|A|Talking gets the women nowhere with Peter. They finally make him feel something as painful as childbirth, and he comes out of it a new man.
2|8|A|Lois enjoys the caring Peter for about a day. Then he hogs the mirror, takes a pregnancy test, and lectures her for being a housewife.
2|8|A|His friends try to toughen him up, and Cleveland brings him to a huge gathering of Black men. Peter says all the wrong things and is chased through the streets.
2|8|A|At a charity dinner, Gloria sneers at Lois's life as a mother. Lois says that feminism is about choice, and when Gloria insults her children, the two of them brawl.
2|8|end|The fight wakes up the old Peter, who rushes Lois home. Soon he is asking for a sandwich again, and Lois is surprised by how glad she is.
2|9|open|Peter and Chris bond over Gumbel 2 Gumbel, a crime show starring the broadcasting brothers. Lois suggests using it to reward Chris for studying, and then the network cancels it.
2|9|A|Begging the networks gets them nowhere, so Peter tells a wish-granting charity that Chris is dying of a made-up disease. Pepperoni slices stuck to his chest serve as proof.
2|9|A|NBC agrees to bring back the show in exchange for movie rights to the boy's death. Peter is celebrating when he sees mourners with candles gathering outside for Chris.
2|9|A|Lois finds out and is furious. To explain why Chris is not dying, Peter announces that he has healed him with his own hands.
2|9|A|People believe it and begin to worship Peter, who enjoys being a god far too much. Brian and Lois warn him that somebody upstairs might object.
2|9|A|God responds with a set of biblical plagues on the Griffin house. Peter refuses to take the hint until a giant gold statue of himself falls on Chris.
2|9|end|Peter admits that he is not God, Chris recovers, and the plagues stop. Peter starts bragging again, the plagues come right back, and he quickly changes his mind.
2|10|open|Lois decides to run for school board president, and her only rival drops out. Meanwhile, Peter hears that his favorite old teacher, Mr. Fargus, now works at Chris's school.
2|10|A|The school board has put Mr. Fargus on medication that makes him dull. Peter throws out the pills, the wild lessons return, and an egg drop with condor eggs gets him fired.
2|10|A|Lois will not promise to hire him back, so Peter enters the race against his own wife. She has facts at the debate, and he tells the crowd that she eats babies.
2|10|B|With Lois busy campaigning, Stewie finds that his schemes are no fun when she is not there to foil them. To his horror, he misses her.
2|10|A|Peter gives Chris his old adult magazines as a father-to-son gift. Then he airs an ad with a private photo of Lois in lingerie and wins by a landslide.
2|10|A|Peter surprises everybody by doing the job well for a while. Then Chris is caught with the magazines at school, and a consultant tells Peter to blame Lois.
2|10|A|At the microphone, Peter cannot go through with it. He admits that the magazines were his, resigns, and climbs into a helicopter the way Nixon did.
2|10|end|Mr. Fargus gets his job back over the credits. The robot hall monitor that Peter had installed opens fire on him.
2|11|open|Peter spends his birthday at a run-down amusement park. He remembers its owner from school and gets upset that he has never done anything to be remembered for.
2|11|A|Chris gives him a beautiful painting, and Peter uses it to cover a broken car window. Art dealer Antonio Monatti spots it there and pays $5,000 for it.
2|11|A|Peter decides that a famous son will be his legacy, so he packs up the family and moves them to New York to launch Chris's career.
2|11|A|Monatti dyes Chris's hair green, renames him Christobel, and introduces him to Kate Moss. He also orders Chris to stay away from his embarrassing father.
2|11|B|Hurt at being shut out, Peter disowns Chris and tries to make a star of Meg instead. Her talent is bird calls, and the two of them perform for tips in the park.
2|11|A|Chris's big show opens, and every single picture is of Peter. Monatti is disgusted and drops him, but Peter finally sees that his son already remembers him.
2|11|end|The family heads home without a famous artist. Calvin Klein notices Stewie on the way out and hires him to model designer diapers.
2|12|open|Quahog acts out its founding legend, about a man who would not stop talking and a magic clam. Peter plays the clam, loses the costume to a wave, and drives home naked.
2|12|A|Meg invites friends to a slumber party and begs her family to behave. Peter humiliates her anyway, so she drags them all onto Diane Simmons's daytime talk show.
2|12|A|A producer in the audience loves the shouting and puts cameras in the house. The Real Live Griffins makes the family famous, and Peter starts performing for the lens.
2|12|A|Meg cannot stand being filmed, so she quits and moves out. She tries living with Cleveland and then Quagmire, while the show simply hires a prettier girl to play her.
2|12|A|Lois and Peter meet their real daughter in secret and ask the producer to bring her back. He replaces them, too, with Fran Drescher and Tom Arnold.
2|12|A|Soon every Griffin has a celebrity stand-in, down to the Olsen twins as Stewie and Brian. The real family has to wait out the contract in a motel.
2|13|open|A flashback shows Brian as a puppy in Texas being taken from his mother. He tells his therapist about it, then offers to pick up Stewie from Lois's parents in Palm Springs.
2|13|A|Stewie is happy to leave after getting a maid in trouble out of boredom. Brian gets drunk at the airport bar, and somebody steals their bags and their tickets.
2|13|A|Their credit card is refused at a grim motel, so they run for it and steal a car. A plan to pose as crop dusters gives them a plane, which they crash right away.
2|13|B|Back home, Lois gets Peter to watch marriage counseling tapes. They turn out to be hosted by an adult film star, and he becomes hooked on them for the wrong reasons.
2|13|A|The trip passes through Austin, where Brian was born. He looks for his mother and learns that she has died and that the farm's owners had her stuffed and made into a table.
2|13|A|Brian and Stewie take her away and give her a proper burial, with a strange but sincere eulogy from Stewie. The two then ride a train home and sing a big duet.
2|13|B|Lois wins back her husband by recording herself onto one of the tapes. Peter likes it so much that he keeps rewinding the best part instead of joining her.
2|13|end|Stewie tells Lois that the trip went smoothly, covering for Brian. Brian offers to repay him, and all that Stewie wants is a certain Brady Bunch episode recorded.
2|14|open|A smuggler's plane full of hallucinogenic toads crashes near Quahog. The cargo hops into town, and licking toads quickly becomes the hottest thing at the high school.
2|14|A|Peter and Lois find a toad in Chris's pocket, although Meg was holding it for a popular boy. Peter persuades the principal to let him go undercover as a student.
2|14|A|He becomes Lando Griffin, a leather-jacketed rebel who smashes the cafeteria jukebox with his fist. Meg expects a disaster, but Lando is soon the coolest kid in school.
2|14|A|Peter uses his fame to tell everyone that toads are for losers, in a number straight out of Grease. The students listen, and the craze ends.
2|14|A|Lando agrees to go to the Winter Snow Ball with Meg, and her popularity soars. Then Connie D'Amico asks him, and Peter is too flattered to say no.
2|14|A|Brian explains that Peter is reliving an old high school crush. Lois tells Meg to go to the dance alone, and Peter is crowned king with Connie at his side.
2|14|A|Up on stage, Peter tells the crowd that he should have come with Meg. The other students suddenly treat her like a star.
2|14|end|Lando speeds away and is reported killed at Deadman's Curve. The school lowers its flag and dedicates the yearbook to a boy who never existed.
2|15|open|Stewie has terrible people skills, so Lois signs him up for daycare. He plans to hate every minute of it until he meets a little girl named Janet.
2|15|A|Stewie fights the feeling, spies on Janet through binoculars, and finally admits that he is smitten. He sings about it in the style of Sinatra and shares his lunch with her.
2|15|B|Lois misses having some excitement in her life. Peter steers her toward a job as a flight attendant, mostly because her family gets to fly for nothing.
2|15|B|Peter hops all over the map on free tickets while Lois is run off her feet by rude passengers. The adventure she wanted turns out to be hard, dull work.
2|15|A|Stewie discovers that Janet cares only about the cookies in his lunch. When she drops him for another boy with a treat, his first romance is over.
2|15|B|Hijackers send a flight with Peter and Lois on board to Cuba. The two of them get home on a raft with refugees, which is adventure enough for Lois.
2|16|open|The family needs a new car, and Peter ignores Lois's advice at the dealership. He buys one with a picture where the engine should be, and it dies on the lot.
2|16|A|A gangster at Cleveland's Deli offers to wreck the lemon so that Peter can get another car. The mob then says that he owes a favor in return.
2|16|A|The favor sounds easy. Peter has to take the Don's nephew, Big Fat Paulie, to the movies, because nobody else can stand spending time with him.
2|16|A|Paulie decides that Peter is his best friend and never leaves him alone. When Peter says that Lois objects, Paulie assumes that he wants her killed and orders a hit.
2|16|A|Peter explains the mistake, and Paulie agrees to cancel. Before he can make the call, rivals gun him down in an absurdly long hail of bullets.
2|16|A|Lois remembers that a mob boss must grant favors at his daughter's wedding. They go to beg for her life, and Peter wastes his one request on the Don's snack.
2|16|end|The Don calls off the hit anyway, and the family relaxes. Their new car still blows up, and the hitman runs up too late to warn them about the bomb.
2|17|open|Brian's fleas infest the house, and Peter would rather befriend them. Exterminators show up with guns and wreck the place, so Brian pays for everyone to stay at a hotel.
2|17|A|A lifeguard at the hotel pool mistakes Chris for a van. Embarrassed about his size, he starts to diet and exercise, although none of it works as fast as he would like.
2|17|B|Stewie finds Chris's hunger hilarious and stuffs his face in front of him. His own weight balloons until he can barely move and his hands no longer reach his mouth.
2|17|A|Peter takes Chris to a surgeon to have the fat removed, but Chris decides to keep trying on his own. Peter goes under the knife instead and comes home slim.
2|17|A|He goes back for more work and becomes stunningly handsome. Lois cannot keep her hands off him, and a private club for beautiful people lets him in.
2|17|A|Peter becomes unbearably vain and does nothing when the club turns Chris away. Lois tells him that his new looks have made him ugly in other ways.
2|17|end|Peter admires himself in the car mirror, crashes into a lard factory, and lands in a vat. He eats his way out and returns to his old size, having learned nothing.
2|18|open|A history class of the future is learning about Peter Griffin. In the present, he loses his temper over a tax audit and decides to cheer himself up with a swimming pool.
2|18|A|City Hall refuses him a building permit, and Mayor West shows him the map. The Griffin house is not on it, which means that it is not part of the United States.
2|18|A|Peter declares independence and founds Petoria, with himself as president. He goes around town misbehaving and boasting about his diplomatic immunity.
2|18|A|The United Nations gives his country a terrible seat and no respect. A diplomat explains that invading somebody works, so Peter annexes Joe's pool and names it Joehio.
2|18|A|The world's dictators love it and come over for a pool party. The army surrounds the house, cuts off the power, and leaves Lois and the kids to go without.
2|18|A|With shots fired and supplies gone, Lois makes Peter see sense. He sits down for peace talks, returns the pool to Joe, and rejoins the United States.
2|18|end|Back in the future classroom, the students finish the story of Petoria. One of them wants to know whether the family could understand the baby.
2|19|open|Meg visits Brown University and learns that running a Luke Perry fan club does not count as an activity. To improve her chances, she joins the school paper.
2|19|A|Her editor is Neil Goldman, a classmate who is hopelessly in love with her. She writes a strong story about Mayor West spending town money to hunt for whoever steals his water.
2|19|A|Peter thinks that the article is boring. He secretly replaces it with an invented one claiming that Luke Perry is gay, and it runs under Meg's name.
2|19|B|Tired of being small, Stewie builds a mind control device to get himself a bigger body. He steers Chris around with it and prepares to use him against Lois.
2|19|A|Newspapers everywhere pick up the story, and the actor comes to Quahog to sue the Griffins. Peter decides to win by proving that the lie is true.
2|19|B|Somebody runs the microwave, and the signal shorts out. Chris gets control of himself again and goes after Stewie.
2|19|A|Peter tries to trap Perry into a compromising photo and gets nowhere. Meg apologizes and prints a correction, and the actor drops the lawsuit.
2|19|end|Mayor West catches up with the actor at a hotel and demands an end to the water thefts. Luke Perry has no idea what the man is talking about.
2|20|open|Lois's piano students lose to her rival Alexis's pupil every year. Meanwhile, Pawtucket Pat announces that four silver scrolls are hidden in his beer, each one good for a brewery tour.
2|20|A|Peter drinks can after can and is ready to quit when he finds a scroll. He races home with it, trips, and sits clutching his knee for a very long time.
2|20|A|Peter brings Brian on the tour, a boozy wonderland full of singing workers. Joe is turned away because the building has no wheelchair access.
2|20|A|Pat warns everybody about a beer that never goes flat. Peter and Brian sneak some, float toward a fan in the ceiling, and are thrown out when they get down.
2|20|A|Drunk and angry, Peter sits down at the piano at home and plays like a master. Lois has found her contestant, but he can do it only when he is drunk.
2|20|A|She keeps him full of beer until the big night. Peter can barely find the keys, yet once she points him the right way, he plays beautifully and wins.
2|20|end|Lois finally beats Alexis, but she feels guilty about what she did to Peter. All that drinking has cost him some brain cells, and he barely notices.
2|21|open|Chris lets Peter down on a camping trip, so Peter decides that the boy needs to learn responsibility. He signs him up for work at the local golf course.
2|21|A|Cleveland's hyperactive son picks up a club and turns out to be astonishingly good. Peter sees a champion and starts coaching Cleveland Jr. instead of paying attention to Chris.
2|21|B|Stewie shreds Brian's books for a papier-mache project and gets sick after his shots. Brian takes revenge by telling him that the shots are part of a mind control plot by Lois.
2|21|A|Feeling replaced, Chris spends his time with Quagmire, who is delighted to have a protege. They go to the beach and then to a strip club called the Fuzzy Clam.
2|21|B|Stewie believes every word that Brian says. Feverish and frightened, he begins to hallucinate and fights to stay awake.
2|21|A|A dancer at the club listens to Chris and persuades him to give Peter another chance. Peter has grown jealous of Quagmire and wants his son back, too.
2|21|end|Cleveland Jr. runs off after a golf ball, and that is the end of his career. Peter and Chris make up, and Peter admits that he should have been watching his own boy.
3|1|open|Brian's therapist suggests volunteering, and Brian starts by helping blind and elderly people. Meanwhile, Peter wins a week off at the company picnic, where the big contest is to catch a greased-up runner.
3|1|A|Joe sees how good Brian's nose is and recruits him to sniff out drugs at the airport. Brian finds a suitcase of cocaine on his first shift and inhales some by accident.
3|1|A|He becomes an addict and turns mean, snapping at everybody and staying out all night. The Griffins sit him down for an intervention, and he agrees to get help.
3|1|A|Rehab costs so much that the family has to give up its cruise. Peter sees how luxurious the clinic is, pretends to have a drug problem, and checks in for a free vacation.
3|1|B|Peter treats the clinic as a summer camp and pulls pranks on everybody. One of them causes chaos at the center for pregnant teenagers next door.
3|1|A|Therapy links Brian's troubles to losing his mother as a puppy. The head doctor then blames everything on Peter, so Brian defends his friend and leaves with him.
3|1|end|The family throws Brian a welcome home party, and he turns it into a goodbye. He needs to find himself, so he leaves Quahog, and the story is to be continued.
3|2|open|A recap shows wild action scenes that never happened. Brian then arrives in Los Angeles, moves in with his cousin Jasper, and tries to make it as a screenwriter.
3|2|A|He washes cars and waits tables while Hollywood ignores him. At last he is hired to direct a movie, and only then learns that it is an adult film.
3|2|A|Brian brings real artistic ambition to the job and becomes a success. He is too ashamed to tell the Griffins, so he lies when they come out to visit.
3|2|B|Stewie has his own reason for the trip. He gets onto a TV show about funny children so that he can hypnotize the audience with a mind control device.
3|2|B|Host Bill Cosby picks up the gadget and accidentally uses it on Stewie. The would-be conqueror ends up cheerfully praising the comedian's worst movies on stage.
3|2|A|Jasper lets the family in on Brian's secret. The Griffins decide to support him and turn up at the Woody Awards, where his work has earned a nomination.
3|2|end|Brian sees that these people love him no matter what he does for a living. He heads back to Quahog with them, and Peter brings a tied-up film star along.
3|3|open|Peter skips work to take the family to a Boston Red Sox game, where Stewie steals another boy's bat. Mr. Weed is at the same game and catches him.
3|3|A|The El Dorado cigarette company buys the toy factory and starts making toys that push smoking. Peter objects, so the owners make him president to keep him happy.
3|3|A|Peter forgets his principles as soon as the perks arrive. He enjoys a personal flatterer, a big office, and the money, while Lois warns him about what he is selling.
3|3|A|The bosses send him to Washington to charm Congress and stop an anti-smoking bill. He turns out to be a natural lobbyist, mostly because politicians like to party.
3|3|B|Back home, the toys work exactly as planned. Lois is horrified to find that Stewie has started smoking.
3|3|A|Peter stands up to speak for the company, then sees Stewie hacking and wheezing. He turns on his employers in front of everybody and calls for them to be punished.
3|3|end|Congress fines El Dorado a ridiculous sum and then a merely enormous one, which ruins the company. The cast closes with a fake public service message.
3|4|open|A hurricane tears through Quahog and leaves the Drunken Clam standing. The guys celebrate, and then Horace tells them that he has sold the bar and is moving to Florida.
3|4|A|The new owner, an Englishman named Nigel Pinchley, turns it into a proper British pub. No other bar suits the guys, so they protest by dumping a shipload of British beer.
3|4|B|Nigel's daughter, Eliza, has a thick Cockney accent. Stewie bets Brian that he can teach her to speak like a lady in time for her birthday party.
3|4|A|The pub burns down that night, and the police blame Peter, Joe, Cleveland, and Quagmire. In jail, a killer whom Joe once arrested plans to murder them all.
3|4|A|Lois suspects Nigel and flirts with him until he admits that he set the fire for the insurance. Bonnie and Loretta miss the confession, but an insurance agent in the closet hears it.
3|4|B|Eliza speaks like royalty at her party and nearly wins the bet for Stewie. Then she wets herself, and the old accent comes roaring back.
3|4|A|The guys are released just before the killer can strike, and Horace buys back the bar. Nigel is sent home to England and hanged for his crime.
3|4|end|Eliza writes from an orphanage and promises Stewie that she will kill Lois if she ever gets out. He finds it a lovely letter.
3|5|open|Peter loves to beat Chris at everything until he starts to feel that his son is more of a man than he is. His pride never recovers, and he goes looking for ways to feel tough.
3|5|A|Peter buys a ridiculously long car, then finds the National Gun Association. A pro-gun history film and a room full of new friends convince him that a weapon is the answer.
3|5|B|Meg tries out for cheerleading and is put on the flag squad instead. During a performance, Connie D'Amico and her friends blast her with rotten meat in front of the school.
3|5|A|Over Lois's objections, Peter takes Chris on a hunting trip to prove who is the better man. He acts like a movie cowboy and gets them into deep trouble.
3|5|B|Connie invites Meg to her birthday party, and Lois talks her into going. It is another cruel trick, and Lois finally sees that kindness will not work on these girls.
3|5|A|A bear attacks, and Peter is no use at all. Chris keeps his head, drives the animal off, and saves his father's life.
3|5|end|Peter admits that being a man is about courage and tells Chris that he is proud. Back in town, Lois gives up on being nice and helps Meg get back at Connie's crowd.
3|6|open|Peter and Lois have an anniversary, and he sends her on a romantic scavenger hunt. It is really a trick to keep her busy while he plays golf with his friends.
3|6|A|Lois follows his clues all over town and slowly realizes that he has ditched her. Out on the course, Peter keeps playing in a storm and is struck by lightning.
3|6|A|Out of his body, Peter meets Death, who says that his time has not come. His marriage is in danger, though, and he has to learn why before it is too late.
3|6|A|Death shows him the past, starting when Peter was a towel boy who fell for a rich girl. Her father offered him a million dollars to leave her, and he turned it down.
3|6|A|Carter's servants dropped Peter in the ocean, but he found his way back to Lois. Peter watches all this happily and misses the point, which drives Death crazy.
3|6|B|Death wants something in return. Peter helps him ask out Amy, a pet shop worker, but her endless talk about animals wears him out, and he ends the date with a deadly touch.
3|6|end|Peter wakes up and still has to fix his anniversary. Death brings Peter Frampton to sing the couple's old song, and Lois forgives her husband.
3|7|open|Autumn arrives, and rude New Yorkers flood into Quahog to look at the leaves. They fill the bar, block the streets, and cover the Griffins' lawn with trash.
3|7|A|Bonnie brings Lois to a Tae Jitsu class, and Lois turns out to be amazingly good. She earns a black belt, knocks out her own teacher, and scares the tourists out of town.
3|7|A|Lois likes the feeling too much and starts settling everything with her fists, even at home. She and Peter get into a fight in front of the kids.
3|7|A|Her temper spreads through the house. Stewie hits Peter with a bat over some graham crackers, so Lois takes him to a child psychiatrist and sees what she has started.
3|7|A|The family goes to anger management together, and it makes everything worse. Being told to share their feelings only gives them more to fight about.
3|7|A|The living room explodes into a brawl with everybody against everybody. Furniture flies, old grudges come out, and Peter gets a horse painting broken over his head.
3|7|end|Worn out and laughing, the Griffins start to make up and agree that they feel better. Stewie then hits Lois with a chair, and the battle starts again.
3|8|open|Meg has a crush on Tom Tucker and applies for an internship at Channel 5. She gets it because Diane thinks that the other girls are too pretty.
3|8|A|Meg is thrilled until she finds that Neil Goldman has been hired as well. He follows her everywhere and is certain that they belong together.
3|8|B|A bully named Charlie steals Stewie's tricycle. Stewie captures him in a net, ties him up in the basement, and questions him like a prisoner of war.
3|8|A|A gunman who hates the media takes a hostage at City Hall. The anchors expect whoever covers it to be killed, so they send the interns up in the helicopter.
3|8|A|They are shot down and expect to die, so Meg lets Neil kiss her. They survive, the camera caught everything, and Neil shows it to the whole town.
3|8|A|Meg tells Neil that the kiss meant nothing, and he climbs onto City Hall and threatens to jump. She talks to him kindly, and he admits that he never meant to do it.
3|8|A|Neil slips anyway and survives by landing on Meg. A stranger who has been hounding Peter for being a phony decides that Neil deserves the same treatment.
3|8|end|Lois comes home with the tricycle, which had been left out on the street. That does not make Charlie's time in the basement any less educational.
3|9|open|Peter speaks at Career Day in Chris's class and gets a cold reception. Worried about his future at the toy factory, he invites his boss to dinner.
3|9|A|Mr. Weed has a wonderful time and gives Peter a big promotion. Brian chokes on a roll, which shoots out of his mouth and into his boss's throat, and the man dies at the table.
3|9|A|A video will orders the factory torn down, so everybody is out of work. Peter tries one dull job after another and hates them all.
3|9|A|Lois tells him to follow a dream, and he remembers the Black Knight, a jouster he idolized as a boy. He joins the Renaissance fair and learns to fight on horseback.
3|9|A|The Black Knight turns out to be a bully. His girlfriend flirts with Peter, so he threatens the newcomer and chases him away in front of his family.
3|9|A|Ashamed, Peter goes back to challenge him, with nervous Mort jousting first and fleeing. Mort then has the Black Knight's car towed, and the distraction helps Peter win.
3|9|end|The fair offers Peter the champion's job, and he turns it down to go home with his family. Lois points out that he is still unemployed as the episode ends.
3|10|open|Months without work have turned Peter into a giant lump on the couch. Brian gets him outside with a forklift, and a visit to the docks gives him a new goal.
3|10|A|Peter borrows $50,000, buys a boat at a police auction, and gives it a very long name. The other fishermen laugh at him, and one sends him to a fishing spot in a town with no sea.
3|10|A|The bank is so sure that he will fail that it sells the house early. The Griffins have to live alongside strangers unless Peter can come up with the money.
3|10|B|Meg wants to spend spring break at the beach, and Lois goes along as chaperone. The kids at the party ignore Meg and adore her fun-loving mother.
3|10|A|There is a reward for catching Daggermouth, a legendary killer fish. Seamus warns Peter about it, but he sets sail anyway with Quagmire, Joe, and Cleveland.
3|10|B|Lois goes too far and ends up in the back of a police car with Meg. They escape together, and Lois tells her daughter that being popular is not everything.
3|10|A|The monster is a robot, built by a supposedly dead fisherman named Salty to sell toys and launch a TV show. He pays Peter $50,000 to keep quiet.
3|10|end|The debt is paid and the house is saved. Peter and Lois settle down to watch the fish in its brand-new television series.
3|11|open|Lois's sister, Carol, is about to have a baby, and her latest husband has left her. Lois and Peter rush to her side, and Peter ends up delivering the child.
3|11|A|The birth gives Lois baby fever, and Peter agrees to try for another. Stewie overhears and is appalled at the idea of a rival for his crib and his plans.
3|11|A|He does everything he can to keep his parents apart, from disguises to sabotage. Nothing cools them off for long, so he decides to attack the problem at its source.
3|11|A|Stewie builds a tiny ship, shrinks himself, and flies into Peter's body. He blasts away at the enemy until only one opponent is left.
3|11|A|The last sperm cell, Bertram, pilots a ship of his own and is every bit as evil as Stewie. After a furious dogfight, they find out that they want the same things.
3|11|end|The two villains sing a love song together that makes Peter burst into tears outside. Stewie no longer hates the idea of a brother and hopes to meet Bertram someday.
3|12|open|Chris takes a paper route to buy a present for a girl he likes, and one elderly customer, Herbert, is far too fond of him. On his rounds, he walks in on a store robbery.
3|12|A|Chris picks the thief out of a lineup, and Peter foolishly tells the man all about him. The crook escapes and promises revenge, so the FBI hides the Griffins in a tiny Southern town.
3|12|B|Peter and Brian become the local law, which means painting the car like the General Lee and drinking. Meg is suddenly popular, and Stewie joins a jug band.
3|12|A|Chris makes a best friend named Sam and loves the country life. Then Peter interrupts a Civil War show to say that the South lost, and Sam's father keeps the two apart.
3|12|A|Sam kisses Chris, who panics because he thinks that Sam is a boy. He offers to stay friends, then finds out at the swimming hole that Sam is a girl.
3|12|A|The careless FBI agents let the family's address slip, and the crook tracks Chris down at a party. Sam's father shoots him, because neighbors look after each other there.
3|12|end|The Griffins say goodbye and drive home to Quahog. Their answering machine holds 113 messages, all from Herbert, who wants to know where his paperboy went.
3|13|open|The Griffins travel to visit Lois's parents, and Brian is lonely and frustrated along the way. Peter dreads another weekend with Carter, who cannot stand him.
3|13|A|Peter gets into Carter's poker game with some of the richest men in the country, and Carter begins to enjoy his company. For once, the two of them are getting along.
3|13|A|At the dog track, Brian loses control around Carter's prize greyhound, Seabreeze. Carter is furious, and the new friendship is over in an instant.
3|13|A|Seabreeze turns out to be pregnant, and everybody assumes that the puppies are Brian's. He wants to be a father, so he runs off with her to a cheap motel.
3|13|A|Carter uses his powerful friends to track them down, and the matter goes to court. Peter defends Brian by raking up embarrassing family secrets.
3|13|A|The judge says that Brian may see the puppies only if he agrees to be neutered. He loves them enough to say yes, and he gets ready for the operation.
3|13|end|Seabreeze gives birth just in time, and the puppies look exactly like Ted Turner. Brian is spared, and Carter wants nothing more to do with his champion.
3|14|open|Chris starts talking in street slang, so Peter decides to teach him about his own heritage. A trip to the Museum of Irish Heritage gets him interested in the family tree.
3|14|A|Library records turn up a surprise. Peter had an ancestor named Nate Griffin, who was Black, and he throws himself into this new identity with embarrassing enthusiasm.
3|14|B|Stewie sees cheerleaders whip a crowd into a frenzy and decides that they have mastered mind control. He studies their methods and keeps notes.
3|14|A|Peter then finds a picture proving that Nate was enslaved by Lois's own family. He confronts Carter, who pays him $20,000 to stay quiet about it.
3|14|A|Peter spends the money turning the living room into a copy of the Pee-wee's Playhouse set. Cleveland and his friends are disgusted at how selfish he has been.
3|14|B|Stewie ties up a cheerleader and takes her place on top of the human pyramid. It collapses under him, along with his hopes of commanding the crowd.
3|14|end|Nate appears to Peter in a bathroom mirror and shows him how selfish he has been. Peter throws the rest of the money onto the court at a basketball game to share it, and over the credits he raps the theme song.
3|15|open|The neighbors hold a car wash for charity, and a masked thief grabs the money. Joe chases him and fails to catch him, which destroys his confidence.
3|15|A|Joe mopes and gives up, so Peter talks him into entering a decathlon for athletes with disabilities. He trains him hard, and Joe slowly gets excited again.
3|15|B|Meg, Chris, and Stewie find a money clip with $26 in it. Nobody will share, so they agree to wait for the owner and guard it, and each other, day and night.
3|15|A|Joe falls behind at the games, and Peter panics. He steals steroids from Mort's pharmacy, slips them into Joe's drink, and watches him win the gold.
3|15|A|Joe becomes famous, with a cereal deal and a TV movie. He drops Peter for a real agent, and jealous Peter tells the world about the steroids.
3|15|A|The medal is taken away, and Joe sinks lower than before. Peter's conscience sends him over to apologize, with a little help from an armed angel on his shoulder.
3|15|B|A stranger comes to claim the money clip just as the kids are tearing each other apart. Joe recognizes the man as the car wash thief and goes after him.
3|15|end|Joe makes the arrest on his own, with nothing in his drink. He has his confidence back, and the kids have nothing at all.
3|16|open|Lois is determined to give her family a perfect Christmas, and she stays cheerful no matter what. She sends Peter out with a single gift for charity, and he gives away all of them.
3|16|A|The whole family has to race to the mall to buy presents again. Peter does not care, because he only wants to be home in time for the KISS Christmas special.
3|16|B|A nightmare convinces Stewie that Santa sees everything and is as powerful as Darth Vader. To win him over, he agrees to play baby Jesus in the town pageant.
3|16|A|Brian stays behind to watch the turkey, and a fire guts the house. Lois smiles through that, too, until Meg says that they are out of paper towels.
3|16|A|Lois snaps and storms through Quahog, wrecking everything festive in her path. Finally, she climbs the giant town tree to tear off the star.
3|16|B|Stewie, dressed for the manger, gives the crowd a touching speech about being kind at Christmas. He is mostly showing off for Santa, but Lois hears it and calms down.
3|16|end|She is climbing down when the police shoot her with a tranquilizer dart. The family wishes viewers a merry Christmas while Lois drools in a rocking chair.
3|17|open|Brian has a terrible date and worries that he will always be alone. At a laser show full of couples, he drinks too much, and Joe arrests him on the drive home.
3|17|A|The judge gives him 100 hours of helping the elderly, and he is sent to Pearl, who has not left home in decades. She insults him until he yells back and quits.
3|17|B|Peter grows a beard after watching Grizzly Adams, and a rare swallow builds a nest in it. The bird is protected by law, so he could go to prison for moving it.
3|17|A|Brian learns from TV that Pearl was a brilliant singer who hid away after fans wanted only her old jingles. He rushes back in time to stop her from ending her life.
3|17|A|He tells her how beautiful her voice is, and the two become close. With a big song about all that she has missed, he coaxes her outside, where a truck hits her.
3|17|A|At the hospital, Brian puts a virtual reality helmet on Pearl, and they live out an entire marriage in a few minutes. Then she dies, grateful for her day outdoors.
3|17|B|The swallow flies off and leaves three chicks behind. Peter raises them with more care than he gave his own children, then sadly lets them go and shaves.
3|17|end|Brian and Peter drink to the loved ones they have lost. A blonde smiles at Brian, and a very large bird smiles at Peter, but neither one is ready.
3|18|open|Stewie wants the house to himself for his parties, so he pushes Brian to audition for the local theater. The judges dislike Brian and offer a place in acting school to Stewie.
3|18|A|In class, Stewie clashes with Olivia, a polished child star who sneers at his work. When he learns that both of them are about to be cut, he suggests that they team up.
3|18|A|Their quickly written duet is a smash, and they go on the road as a song-and-dance act. Success makes them unbearable to each other.
3|18|B|Peter pulls a drowning man out of the sea, and the grateful family asks the Griffins to dinner. The hosts are nudists, and Meg gets along well with their son, Jeff.
3|18|B|Peter and Lois forbid her to date him. Meg points out that he is the rare boy who remembers her name, and her parents feel terrible about it.
3|18|A|Stewie and Olivia have a spectacular fight and split up. He flops on his own, and she goes on to even greater fame without him.
3|18|B|To make up for being rude, Peter and Lois invite Jeff over and greet him with no clothes on. Meg is mortified, but she gets to have her date.
3|18|end|Stewie runs into Olivia again and lies about his big career plans. Alone, he remembers his moment in the spotlight a little too fondly.
3|19|open|At a giant discount store, Lois bumps into an old boyfriend, Ross Fishman, and agrees to have dinner with him. Peter already hates the idea.
3|19|B|At the same store, Stewie tries to taste some industrial glue, and Brian grabs him. The two are stuck together until the company can send a solvent.
3|19|A|Lois goes to dinner despite Peter's jealousy, and he embarrasses her by interfering. A counselor puts cameras in the house, watches the results, and suggests time apart.
3|19|A|During the trial separation, Peter moves out and starts to date. He somehow wins the heart of actress Jennifer Love Hewitt, who is Mort's niece.
3|19|B|Brian and Stewie learn to swim, bathe, and sleep as a pair, bickering all the way. While they wait for the solvent to work, they have to rescue someone from a well.
3|19|A|Lois goes out with Quagmire to make a point and lands in the same restaurant as Peter and his date. She sees them together and attacks the actress in a rage.
3|19|end|Peter is delighted to learn that Lois is as jealous as he is. They get back together and spend dinner punching any server who comes too close.
3|20|open|The show opens with classic cartoon title cards. Stewie is hooked on Jolly Farm, a British children's program, and decides to run away and live there.
3|20|A|He sneaks onto a plane to London, and Brian boards it to bring him home. It takes off with both of them, and they end up in the Middle East by mistake.
3|20|A|They steal a camel after distracting its owner with a song, and it dies in the desert. A hotel's hot-air balloon takes them on to the Vatican, where they land by the Pope.
3|20|B|Peter takes Lois to a run of KISS concerts, with both of them in full makeup. Gene Simmons holds out the microphone, and she does not know a single word.
3|20|A|Brian and Stewie cross Europe by train. Brian argues with a Munich guide who claims that everybody was on vacation during the war, and Stewie enjoys Amsterdam.
3|20|A|In London at last, Stewie finds that the farm is only a shabby set and that the actors are cruel. He takes a disgusting revenge on his favorite star and agrees to go home.
3|20|B|Peter feels betrayed by a wife who faked being a fan. At a diner, Lois recognizes the singer without his makeup as an old boyfriend, and Peter's faith in her is restored.
3|20|end|Peter goes on public access television to share the proud news about his wife and KISS with everybody in town.
3|21|open|Brian and Stewie introduce a special episode made from ideas that fans sent in. Its three separate stories have nothing to do with the real world of the show.
3|21|A|A genie grants Peter some wishes. After a bully on the bus threatens to break his bones, he wishes that he had none, and he turns into a helpless blob.
3|21|A|Peter slips down a drain and washes up in Hollywood, where he is prized as a cushion for stunt performers. A surgeon finally builds him a new skeleton.
3|21|B|In the second tale, toxic waste gives the Griffins superpowers, although Meg can only grow her fingernails. They use their gifts to bully all of Quahog.
3|21|B|Mayor West rolls in toxic waste so that he can fight them, and he gets cancer instead of powers. Ashamed of themselves, the family members agree to behave.
3|21|C|The last tale turns the gang into little kids in an old comedy short. Peter and Quagmire both like Lois, so they dare each other to spend a night in a haunted house.
3|22|open|Lois has saved some emergency money, and Peter hands it to a crook selling volcano insurance. Meg needs new glasses, thanks to Stewie, so the money has to come back.
3|22|A|Quagmire and Cleveland tell Peter how well their Jewish accountants have done for them. Peter prays for one of his own, and Max Weinstein's car breaks down outside.
3|22|A|Peter chases him down and begs for help, and Max soon recovers the cash. Peter is so impressed that he invites Max to dinner and goes along with him to temple.
3|22|A|He gets it into his head that Chris would be smart and rich if he were Jewish. Lois tells him that this is an offensive stereotype, and he goes ahead behind her back.
3|22|A|Peter sneaks Chris off to Las Vegas for a quick bar mitzvah. Lois gets the truth out of Brian with a dog whistle and races after them in Quagmire's car.
3|22|A|She bursts in and stops the ceremony, which makes the congregation angry. The Griffins escape and catch a bus, and Lois explains that success has nothing to do with religion.
3|22|end|Peter says that he understands and is sorry. The bus turns out to be full of nuns, who are not pleased about his plans to leave the Church and go after him with rulers.
4|1|open|Peter tells the family that they have been canceled and reads a long list of Fox shows that would have to fail before they could return. All of them have failed, so here they are.
4|1|A|Peter and Lois need to bring some excitement back to their marriage, so they plan a second honeymoon. Peter reads a comic book at the wheel, crashes, and spends the trip money on repairs.
4|1|A|He learns that Mel Gibson has a private suite at a fancy hotel and gets in by pretending to be him. There he finds the actor's unreleased sequel to The Passion of the Christ and steals it.
4|1|B|Brian cannot control the kids at home, so Stewie agrees to help. While they chaperone a school dance, Chris is caught with vodka that belongs to Jake Tucker.
4|1|A|Two of Gibson's priests chase the couple through a shopping mall. Peter buries the film in a cornfield, and the priests swoop down in a crop duster and carry Lois off.
4|1|B|Tom Tucker refuses to believe that his son did anything wrong. Brian and Stewie plant drugs in Jake's locker, and he is sentenced to community service.
4|1|A|Peter goes to Gibson's estate at Mount Rushmore and hands over a can with something much worse than film in it. A chase across the presidents leaves Lois hanging from Washington's face.
4|1|end|Peter pulls her to safety and tricks Gibson into walking off the mountain. The danger does wonders for the marriage, right there on top of the monument.
4|2|open|Chris's English teacher wins the lottery and quits on the spot. Lois suggests Brian as a substitute, and he takes over the class with grand ideas about literature.
4|2|A|Brian does so well that he is moved to a room full of troubled students. Classic books and a rapper act get him nowhere, because nobody there expects to have a future.
4|2|A|He finally reaches them by lowering the bar. If they work hard, he promises, they can land modest jobs, and the students are truly inspired.
4|2|B|Mrs. Lockhart takes over Brian's old class, and Chris is smitten at once. She sees how he feels and asks him to kill her husband for her.
4|2|B|Chris is horrified and suggests a divorce instead. Lois finds the murder instructions in his laundry, assumes the worst, and gets to work hiding the evidence.
4|2|B|The husband does turn up dead, and the family thinks that Chris did it. The news then clears him by naming the real killers, his teacher and a bear.
4|2|end|Mrs. Lockhart hides out at a motel, dressed up for a night on the town. Her accomplice, the bear, would rather stay in bed and watch TV.
4|3|open|Mort becomes a local star by bowling a perfect game. The party ends when Lois finds Quagmire hiding above the stalls in the ladies' room, spying on her.
4|3|A|The women of the street want Quagmire thrown out of the neighborhood. Before Peter can sort it out, Ernie the Giant Chicken attacks, and their fight smashes half the city.
4|3|A|Quagmire may stay if he learns to control himself, so his friends train him like a lab animal. He slips up at the mall and stumbles onto a woman having a heart attack.
4|3|A|He saves her with CPR and is declared a hero, although his reasons were not noble. Peter now feels like the only one of his friends who has never done anything special.
4|3|B|Peter tries to set a world record by eating nickels, and the metal poisoning takes his sight. He gets a guide dog and becomes even more dangerous than before.
4|3|B|God sets the Drunken Clam on fire while trying to light a woman's cigarette. Blind Peter strolls in, orders a drink, and rescues Horace without knowing that anything is wrong.
4|3|end|Peter receives new eyes and a medal from Mayor West. The ceremony copies the ending of the first Star Wars movie, right down to the crowd.
4|4|open|A new mall across the street is stealing the Drunken Clam's customers. The guys find a dusty karaoke machine in the storage room, and the place fills up again.
4|4|A|Their singing goes over so well that Peter decides to start a band with his friends. They book a prison show before learning a single song, and the inmates riot.
4|4|B|Meg feels ugly and ignored, so she accepts a free makeover at the mall. She comes back blonde and glamorous, and suddenly the whole school wants to know her.
4|4|A|The friends' band is finished, but Peter finds that his family can sing together. A producer named Dr. Diddy signs them, mostly so that he can sell Meg's new look.
4|4|B|Fame turns Meg into a rude, demanding star. The family is booked on Saturday Night Live, where Jimmy Fallon charms her and then humiliates her on live TV.
4|4|A|Peter storms the stage and beats up Fallon, partly for hurting his daughter and partly for laughing during sketches.
4|4|end|Meg goes back to her hat and glasses because beauty is too much work. The living room turns out to be a set, and Peter says good night with the cast as if he had hosted.
4|5|open|Peter and Brian hear noises from Cleveland's house and walk in on Loretta with another man. They see only his back, which has a phone number tattooed on it.
4|5|A|Peter breaks the news to Cleveland in his usual tactless way. Loretta says that Cleveland has no passion in him, and he apologizes to her, so she throws him out.
4|5|A|Cleveland moves in with the Griffins, and Peter tries to cheer him up with a song on the guitar. Peter then sees the tattooed number again, this time on Quagmire.
4|5|A|Peter wants Cleveland to get angry for once in his life. He coaches him until his friend finally explodes and goes looking for Quagmire with murder in mind.
4|5|A|Quagmire hides at Mayor West's mansion, where the mayor's odd habits soon drive him back out. He decides that he would rather face Cleveland.
4|5|A|Cleveland gets his chance and cannot hurt his friend, no matter what he did. Quagmire says that he is sorry, and Cleveland decides to divorce Loretta.
4|5|end|Quagmire feels that he still has something coming to him. The two friends work out the rest in a boxing ring, with Rocky music playing them off.
4|6|open|The Griffins hold a game night, and Lois slips Peter questions meant for preschoolers so that he can win for once. He decides that he is a genius and tells everybody.
4|6|A|Brian gets sick of the bragging and dares him to take a test for a genius grant. The results show that Peter has an intellectual disability, and he is crushed.
4|6|A|Peter knocks down Tom Tucker with the car, and Tom forgives him because of his diagnosis. Peter discovers that he can now get away with nearly anything.
4|6|A|He runs wild around town until he sneaks behind the counter of a burger place to grab the fryer. Hot oil splashes Lois, who ends up in the hospital.
4|6|A|With Lois gone, the state decides that Peter is not fit to raise children and sends the kids to live with Cleveland. Peter is left alone in an empty house.
4|6|A|Brian tells him to prove that he is a good father. Peter instead tries to make Cleveland look like a bad one by filling his house with prostitutes, and the plan backfires.
4|6|A|His plea in court is a disaster, too, and the judge turns him down. Peter goes home and gives up hope of getting his family back.
4|6|end|Lois walks in, healed and with the kids beside her, because she is a fit parent. Peter could not be happier, even though she will smell of french fries for months.
4|7|open|Cleveland is lonely after his divorce, so Peter takes him to try out for The Bachelorette. The producers pass on him and pick Brian, who says yes for the free drinks.
4|7|A|Brian plans to laugh at the whole business, then meets Brooke, who loves jazz as much as he does. Against his better judgment, he begins to care about winning.
4|7|B|Chris grows a pimple that he names Doug, and it can talk. Doug orders him to leave a burning bag on a neighbor's porch and spray paint the mini-mart.
4|7|A|The final two are Brian and Quagmire. Brooke comes to dinner with the Griffins, where Doug makes Chris embarrass her, but she gives Brian the last rose anyway.
4|7|A|As soon as the cameras stop, Brooke thanks Brian for his good work and walks away. He cannot believe that it was only a show, so he pesters her until she throws a phone at him.
4|7|B|Lois tries to clear up the pimple, but somebody has smashed every acne product at the pharmacy. Joe has proof that it was Chris, who decides to get rid of Doug.
4|7|end|Doug pulls a gun at the skin clinic and threatens to finish them both. Chris wrestles free and gets a shot of cortisone into him, and the pimple is gone.
4|8|open|Peter forgets his wallet, and Mort lets him run up a tab at the pharmacy. Peter thinks that this makes everything free and buys enough ipecac for a throwing-up contest at home.
4|8|A|The tab grows to $34,000, and Peter cannot pay. He offers Meg to the Goldmans in trade, since Neil has always adored her, and they sign a contract.
4|8|B|Stewie falls for his new babysitter, LaDawn, and finds out that she has a boyfriend. He knocks the boy out and locks him in the trunk of Brian's car.
4|8|A|Meg is put to work in the Goldmans' yard. Brian reads the contract and finds a way out, because the deal is off if Neil is ever unfaithful.
4|8|A|Lois dresses as Mystique and tries to tempt Neil at a phony X-Men convention. He tears up the contract himself, because he wants Meg only if she wants him, too.
4|8|B|LaDawn does not return Stewie's feelings, so he frames her for throwing a wild party. Lois fires her, and she leaves him a mixtape that makes him feel awful.
4|8|A|Neil goes right back to his other girlfriend. Meg, who was so eager to be rid of him, finds herself jealous.
4|8|end|Weeks go by before Stewie remembers the boyfriend in the trunk. Peter, for no reason at all, announces that he will run for mayor in the next episode.
4|9|open|Lois is short of money at the supermarket, so she hides a ham in her purse. She gets away with it, and the thrill is like nothing in her daily life.
4|9|A|Soon she is stealing everything in sight, up to a famous painting for the dining room. Brian catches her at an auto parts store and makes her see that she has a problem.
4|9|A|She is loading up the car to return it all when Joe arrests her. In court, she tries to pocket the judge's gavel and is given three years in prison.
4|9|A|The house falls to pieces without her, with filth everywhere and nobody fed. Peter visits the prison and sneaks her out by hiding her inside his mouth.
4|9|A|The Griffins flee in a laundry van and hide in Asiantown. Chris pulls a rickshaw, Stewie sews shoes in a sweatshop, and Peter takes up sumo wrestling.
4|9|A|Joe spots Peter wrestling on TV and comes after them. The chase goes through the streets and down into the sewers, where it turns into a scene from Star Wars.
4|9|end|Lois decides to give herself up for her family's sake. Joe slips and nearly falls to his death, she saves him, and he gets her sentence dropped in return.
4|10|open|On a visit to her parents, Lois remembers that she once dreamed of being a model and that her father forbade it. She decides that it is not too late.
4|10|A|A photo of her in her underwear reaches the newspaper, and an agent signs her up. Peter enjoys being a model's husband until he sees how other men look at her.
4|10|B|Brian has worms and cannot afford the medicine. Too proud to ask Peter, he owes Stewie and goes to work for him at Cash Scam, a pyramid scheme with a very honest name.
4|10|A|Peter orders Lois to quit, and she rebels instead. She takes diet pills, stays out all night, and starts to lose herself in the parties.
4|10|A|Peter goes to Carter for help, and the two of them kidnap her from a Vogue party. Carter plans to end her career by force, just as he did years ago.
4|10|A|Peter sees himself in Carter and does not like it. He tells Lois that the choice is hers, and now that nobody is stopping her, she gladly gives it up.
4|10|B|Brian cannot stand Stewie's speeches about their company any longer. He says out loud that it is a scam, and Stewie fires him.
4|11|open|Lois wants Peter at a PTA meeting, and he sends Brian to take his place. Brian meets Shauna, a teacher at the high school, and is taken with her immediately.
4|11|A|To impress her, Brian suggests renaming James Woods High after Martin Luther King Jr. Peter loves the actor's movies and cannot believe that his best friend would do this.
4|11|A|Peter brings James Woods himself to the school meeting. The actor humbly agrees that Dr. King deserves the honor, and everyone is so touched that the old name stays.
4|11|A|Brian is furious and stops speaking to Peter. Peter and James Woods become inseparable, with a song about their friendship to prove it.
4|11|A|Shauna makes Brian choose between her and Peter, and he chooses Peter. He goes home and finds James Woods sleeping in his spot and playing fetch in his yard.
4|11|A|The new friend soon turns clingy and flies into a rage when Peter is a few minutes late. Peter misses his dog, and the two of them make up and plan to get rid of the actor.
4|11|end|A trail of candy leads James Woods under a crate, and the trap drops. He is wheeled into an enormous warehouse, where top men will supposedly look into him.
4|12|open|Business is terrible for Peter's fishing boat, and he can no longer pay his crew. Seamus tells him about a better spot, which happens to lie in the path of a hurricane.
4|12|A|Peter sails out with Quagmire, Cleveland, and Joe, and the storm sinks them. They float to a desert island on a raft made from Quagmire's inflatable companions.
4|12|A|Months pass before a cruise ship finds them. Peter walks in his own front door, delighted to be back, and learns that Lois thought he was dead and married Brian.
4|12|A|Brian has been supporting the family by selling Hummers, and he has been a decent husband. Peter tries to be a good sport about it and is miserable.
4|12|A|Lois finds that she still wants Peter, and the two of them sneak off to a motel. She is torn, because Brian has done nothing wrong.
4|12|A|Brian hears how unhappy she is and realizes that she belongs with Peter. Although he loves her, he steps aside and lets the marriage end.
4|12|end|Brian then learns that Lois had been about one day away from warming up to him. The old family is back together, and his timing is as bad as ever.
4|13|open|Chris is about to be a freshman, and Joe warns him about the paddling that awaits new students. Lois tells him that it is a myth, then yells that a freshman has arrived.
4|13|A|Everybody at school gets a swing at him, and even Mayor West joins in. Brian talks about his own days in the Peace Corps, and Chris sees a way to escape.
4|13|B|Peter lands the job of his dreams, making beer in Pawtucket. Workers may have all they want for free, but not during a shift. He cannot wait, so he is demoted to work under Opie.
4|13|A|Chris is a big hit in a South American village. He leads everybody in a dance and learns too late that, by local custom, he has just married the chief's daughter, Loka.
4|13|A|The Griffins fly down to see him, and Peter discovers that $37 makes him the richest man around. He pays people pocket change to entertain him, and he plans to stay.
4|13|A|Chris accuses his father of hiding from his problems, and Lois points out that he is doing the same thing. He decides to go home and face high school.
4|13|end|He mentions that he is a freshman, and the villagers grab their spears. The family escapes by seaplane and forgets Meg, who is floating in the river, full of darts.
4|14|open|Stewie breaks up a terrorist plot, then pedals home on his tricycle through a string of famous movies. In the garage, he runs over Homer Simpson.
4|14|A|An actor has an embarrassing wardrobe accident on live TV at the Emmys. The FCC panics and starts to censor everything on the air, including harmless old sitcoms.
4|14|A|Outraged, Peter launches his own station, PTV, from the house. It shows uncut classics, a sitcom with Brian and Stewie, and whatever Quagmire does after midnight.
4|14|A|The channel is a huge success, but Lois worries about children seeing it. She calls the FCC, while Brian argues that parents should decide what their kids watch.
4|14|A|Peter, Brian, and Stewie answer with a big musical number about the censors. The FCC enjoys the song, shuts the station down, and begins to censor real life in Quahog.
4|14|A|Black bars cover people, and air horns drown out swearing. When the rules get between Lois and her husband, she admits that he was right, and a banner he hung years ago drops down.
4|14|end|The Griffins take the fight to Congress, which refuses to budge. Peter points out what the famous buildings of Washington look like, and the lawmakers give in.
4|15|open|The guys dress up as the A-Team and take first prize in a costume contest. Brian writes about it for the local paper, and The New Yorker likes the story enough to call him.
4|15|A|Brian gets an office, a brandy glass, and very snobbish coworkers. He mentions that he never finished college, and they throw him out the same day.
4|15|B|The guys love their costumes so much that they decide to be the A-Team for real. They get a van and offer to protect the people of Quahog, whether they need it or not.
4|15|A|Lois pushes Brian to finish his degree at Brown, and Stewie sneaks along as his roommate. One tough professor makes his life miserable, so Brian starts copying Stewie's work.
4|15|B|The team sets out to save a local park from being torn up. They get to chatting with the builders, forget why they came, and break up in shame.
4|15|A|Brian cannot face the final exam without cheating, so he quits and goes home. Lois chases him out with the vacuum cleaner, and Stewie puts him through a Rocky-style training course.
4|15|A|He almost misses the test, and the A-Team rides again to get him there. He answers every question honestly.
4|15|end|Brian fails, but he is proud that he did it on his own. His family tells him that he should have cheated.
4|16|open|Peter loses Employee of the Month at the brewery to Opie, whom nobody can even understand. His efforts to win over his boss, Angela, go nowhere.
4|16|A|Lois sees Stewie's violent drawings at preschool and notices only that Peter is not in any of them. She tells her husband to spend some time with his son.
4|16|A|They have nothing in common until Peter drops a box on Lois and Stewie shrieks with laughter. Peter decides that hurting Lois is a great way to bond.
4|16|A|The pranks get meaner until the two of them push her car into a lake with her in the trunk. She survives and yells at Peter, and Stewie feels betrayed when he apologizes.
4|16|B|Chris breaks Herbert's window with a baseball and works off the cost by doing chores. The lonely old man enjoys the company far too much.
4|16|A|Peter takes Stewie to Disney World to win him back, then loses him in the crowd. The park puts Stewie to work in a creepy boat ride with other captured children.
4|16|A|Peter rescues him, frees the kids, and escapes through a ride straight out of Indiana Jones, with the head of Disney on their heels. Stewie decides that he likes his father after all.
4|16|end|With the window paid for, Chris stops coming around. Herbert and his old dog mope at home until the Little League World Series comes on.
4|17|open|Peter would rather eat steak than have a checkup, so Lois drags him to the doctor. Told that he is fat, he smashes a family photo and uncovers a boy whom she has never seen before.
4|17|A|Lois learns that she has a brother, Patrick, and that her parents locked him in a mental hospital. As a child, he had caught their mother with Jackie Gleason.
4|17|B|Peter embraces his size and starts a civil rights group for fat people. The first meeting is a mess, but its members are proud to belong.
4|17|A|Lois brings Patrick home, and he seems gentle, apart from an invisible wife named Marian. Brian and Stewie both suspect that he is not well.
4|17|A|Peter dresses as Ralph Kramden and shouts his famous threat, which sets off terrible memories. Large men all over Quahog start turning up strangled.
4|17|A|Lois refuses to believe that her new brother could be guilty, even as the bodies pile up. Then she finds his room full of victims and photos and has to face it.
4|17|A|Peter hides his group at the house, and Patrick chases him into the woods. Lois finds her brother choking Peter and saves him by threatening to stab the imaginary wife.
4|17|end|Patrick says that he is sorry and agrees to go back to the hospital. Lois has lost a brother again, but this time she knows where to visit him.
4|18|open|Peter's father, Francis, comes to visit and insists that Stewie be baptized as a Catholic. The church's holy water is tainted, but he goes ahead anyway.
4|18|A|Stewie becomes very sick and has to live inside a sterile bubble. Lois is furious that nobody asked her, and she tells Peter to work out what he believes for himself.
4|18|A|Peter samples a few religions and fails at all of them. Mormons do not drink, he has nothing to say on people's doorsteps, and he tackles a Hindu guru by mistake.
4|18|A|He decides to worship what he really loves and opens a church devoted to the Fonz from Happy Days. To everyone's surprise, the pews fill up.
4|18|A|Francis thinks that it is an insult to God, and Brian thinks that it is an insult to reason. The believer and the atheist join forces to bring it down.
4|18|A|At the next service, rival TV stars start sitcom churches of their own and lead people away. Kirk Cameron takes the rest back to Christianity, and Peter is left with an empty room.
4|18|end|Lois tells him that it was worthwhile if he reached even one person. Alone, stubborn old Francis kneels in front of a picture of the Fonz and claps along to the music.
4|19|open|Peter backs the car over Brian on his way to work. Brian survives the operation, but coming that close to death leaves him gloomy about how short life is.
4|19|A|At a nightclub, he is called up to sing with Frank Sinatra Jr., and it brings him back to life. He takes up tuxedos, martinis, and late nights, and the family is happy for him.
4|19|B|Meg makes a friend named Sarah, who invites her to a school club. It is the Lesbian Alliance, and Meg pretends to belong because it is nice to be wanted.
4|19|A|Stewie barges into the act, and the three of them become a new Rat Pack. Then Brian gets too drunk to watch him, and Stewie comes home missing an ear.
4|19|A|Peter forbids Brian to go on performing, and Brian bites him. Peter is suddenly scared of his own dog, and Brian is so ashamed that he ends up drinking in the gutter.
4|19|B|Meg goes to Sarah's house to tell the truth about herself. She apologizes for lying to make friends, just as Sarah is hoping for something more.
4|19|A|Stewie finds Brian and talks him into forgiving himself. The trio goes back on stage, and this time Brian keeps his drinking under control.
4|19|end|Mia Farrow, whom the show jokingly treats as the singer's mother, marches into the club. She scolds Sinatra Jr. for staying out late with a baby and a dog.
4|20|open|Peter shows up at his high school reunion claiming to be a millionaire, an astronaut, and a secret agent. The lies fall apart as soon as Tom Brady walks in.
4|20|A|Drunk and desperate for a bathroom, Peter flattens everybody in his way. Brady has never seen such blocking and gets him a job with the New England Patriots.
4|20|B|Stewie starts taking bets, and Brian puts $50 on Mike Tyson to beat Carol Channing. She outlasts him, and Brian keeps putting off the payment.
4|20|A|Peter is good at football and unbearable about it. After a touchdown, he leads the whole stadium in a musical number, and the Patriots get rid of him.
4|20|B|Stewie comes to collect, and it is brutal. He beats Brian in the bathroom, then comes back with a gun and a flamethrower until he gets his money.
4|20|A|Peter lands in London with the Silly Nannies, a team that would rather dance around a maypole. He tries to toughen them up and challenges the Patriots to a game.
4|20|A|His teammates run away at the kickoff, and Peter faces the whole New England team alone. He is crushed, but Brady respects him for standing there.
4|20|end|Stewie has promised Brian one free shot and is going mad waiting for it. On a London street, Brian calmly pushes him in front of a bus.
4|21|open|Peter goes on Wheel of Fortune, asks for ridiculous letters, and solves the puzzle with a lucky guess. His prize is a week of free maid service.
4|21|A|The maid, Joan, puts up with a week of Peter's worst messes, ending with a loaded watermelon. Then Quagmire meets her, falls in love, and proposes.
4|21|A|The neighbors can hardly recognize him, because he becomes polite and quiet to match her. At the wedding party, an accident with Lois's dress reminds him of what he is giving up.
4|21|B|Lois decides that it is time to stop breastfeeding Stewie. He goes through a miserable withdrawal, tries a support group, and even sneaks into her room at night.
4|21|A|Quagmire asks for a divorce, and Joan threatens to kill them both. His friends show her a ridiculous homemade video of his death, and she does not believe a second of it.
4|21|A|He fakes a heart attack and is about to be buried when Mayor West orders the coffin sealed in cement. Peter has to stop the funeral, and the trick is out.
4|21|A|Death arrives to collect Quagmire, and Joan grabs his arm to stop him. That one touch kills her, and Peter persuades Death that one Quagmire is as good as another.
4|21|end|Stewie finally accepts life without his mother's milk, and then Lois misses the closeness and starts again. Quagmire goes straight back to being himself.
4|22|open|A pregnancy scare convinces Peter and Lois that they have enough children. Peter agrees to a vasectomy, once a barbershop quartet has explained it in song.
4|22|A|He leaves a sample at a sperm bank first, just in case. He knocks over the shelves and refills all of the jars himself, so a local couple has his child, a boy named Bertram.
4|22|A|Bertram is every bit as evil as his half brother, and he wants the playground. The two babies fight an air battle with toy planes, and nobody wins.
4|22|B|The operation leaves Peter with no interest in romance, and Lois comforts herself with food. He teases her about her weight, so she eats even more out of spite.
4|22|A|Bertram sends a girl to give Stewie chickenpox, which knocks him out of the war. Stewie recovers, comes back with a sword, and disarms his brother in a duel.
4|22|B|Lois becomes enormous, and Peter finds that he adores it. Their love life is better than ever until her heart gives out and doctors remove the fat.
4|22|end|Stewie digs a hole at night with a gangster from The Sopranos, but it is only for a tree. Bertram has given up and run away, for now.
4|23|open|Meg gets an internship with Mayor West, and the family is impressed with her for once. Brian, embarrassed that he has no job, starts driving a cab.
4|23|A|An outrageous parking ticket makes Brian furious at the city. He decides to expose Mayor West as a crook, even though Meg swears that her boss is a kind man.
4|23|B|Peter and Lois dust off their old folk duo for the town talent show. They have no new ideas, so they go back to smoking pot for inspiration.
4|23|A|Brian and Stewie meet a mysterious informant in a parking garage, and he turns out to be Kermit the Frog. He tells them where the mayor will be that night.
4|23|A|They spy on a motel room and are shocked to learn that Meg is secretly seeing her boss. Brian takes pictures and gets ready to ruin the mayor.
4|23|A|Mayor West ends things with Meg because he does not want her name dragged through the news. Brian overhears, sees that the man is decent, and destroys the pictures.
4|23|end|Peter and Lois believe that they gave a brilliant performance. Chris tells them that they were too high to sing a note and gives them a stern talk about drugs.
4|24|open|Quagmire takes the guys to an adult bookstore, and Peter buys a steamy novel. It is so dull that he writes to the author with a sample of how it should be done.
4|24|A|His friends love the sample, so Peter writes books of his own, with titles borrowed from the classics. Carter puts up a few dollars for photocopies and becomes his publisher.
4|24|A|The books are a hit around town, and Betty White records the audio versions. A driver gets carried away while listening and crashes through the Kool-Aid Man's wall.
4|24|A|The victim sues the publisher, and Carter loses everything he has. Barbara leaves him for Ted Turner, and he moves in with the Griffins to learn how ordinary people live.
4|24|A|Carter is hopeless at being poor. He and Peter try one scheme after another to get rich, including holding up a train with hardly any passengers on it.
4|24|B|Stewie trains for Olympic gymnastics in the house, with a passed-out Chris as his landing mat. Brian does not think much of his chances.
4|24|A|Just as the two men learn to live without money, Barbara comes back with half of Ted Turner's fortune. Carter is rich again and drops Peter at once.
4|24|end|Lois mentions that she once turned down $10 million from her parents. Peter smiles and listens while he imagines killing her.
4|25|open|Brian's cousin Jasper arrives with his boyfriend, Ricardo, and announces that they are getting married. Everybody is thrilled except Lois, who does not approve.
4|25|A|Mayor West has spent a fortune in town money on a gold statue of a cereal frog. To make people forget about it, he proposes a ban on gay marriage.
4|25|A|Brian collects thousands of signatures against the ban, and Lois will not add hers. She takes Stewie and goes to stay with her parents.
4|25|B|Chris joins the Young Republicans because he likes a girl named Alyssa. She offers him a reward to destroy Brian's petition, and he sets it on fire.
4|25|A|Brian starts over and gets every signature again. The mayor throws the pages out the window, so Brian grabs a guard's gun and takes him hostage.
4|25|A|Lois sees the standoff on TV while visiting her parents, who admit that they do not love each other. If they can be married, she decides, then so can Jasper.
4|25|A|She hurries back and talks Brian into putting down the gun. The mayor sees that everybody has forgotten his statue, so he drops the ban and the charges.
4|25|end|Jasper and Ricardo get married in the Griffins' backyard, with Mayor West performing the ceremony. Lois is there to wish them well.
4|26|open|Joe shows off his fancy new home theater, and Peter cannot stand it. He starts digging up the backyard to build something even bigger.
4|26|A|Peter unearths the skull of a Native American chief. Brian begs him to put it back, but Peter keeps it and plays with it as if it were a toy.
4|26|A|That night, the television talks to Stewie, and the furniture stacks itself. A tree grabs Chris, and Herbert fights it off in an epic battle.
4|26|A|Lois insists that everything is fine until Stewie is sucked into his closet and disappears. A medium explains that the way back out is through Meg's backside.
4|26|A|Lois goes in to fetch him, and mother and son come out safely. The spirits are still angry, though, and the whole house folds up and vanishes.
4|26|A|Peter has thrown the skull in the trash, and now they need it back. Carrot Top took it for his act, so the family chases him through a hall of mirrors at his mansion.
4|26|end|The chief is buried properly, and the house returns. Lois puts the TV outside to be safe, and Peter brings it back in and leaves Meg on the doorstep.
4|27|open|Burglars break in during the night, and the family runs to a panic room that Peter built in the attic. It has no phone and no handle on the inside.
4|27|A|To pass the time, Peter tells the history of the Griffins. He starts with the Big Bang and moves on to a caveman who invents the wheel and a Moses with a familiar chin.
4|27|B|The family stuffs Meg into an air vent to go for help. Peter calls to her over a loudspeaker, and the burglars find her right away.
4|27|A|Peter keeps going with Nate Griffin, who was captured in Africa and enslaved. Nate falls in love with the plantation owner's daughter, escapes with her, and founds the DMV.
4|27|B|Peter fires a flare gun and sets off the sprinklers. The room is sealed tight, so the water starts to rise toward the ceiling.
4|27|A|He tells two more tales as the water climbs. One is about a silent film star with a ridiculous voice, and the other is about an uncle named Peter Hitler, who drives Adolf crazy.
4|27|B|Certain that they are about to drown, Peter confesses that he never liked The Godfather. The others are so shocked that they spend their last minutes arguing about it.
4|27|end|Joe opens the door just in time and reports that the burglars want to press charges against Meg. He leads her away, and her family thinks that she is off to a dance.
4|28|open|Peter teaches Stewie to swim by throwing him in the pool, and the baby almost drowns. Lois signs him up for proper lessons instead.
4|28|A|Stewie cannot stand Brad, the star of the swim class. He packs a lifeguard chair with dynamite and uses marzipan as bait, but the chair falls on Stewie instead.
4|28|A|He has a vision of Hell and comes back determined to be good. His sweetness exhausts Brian, who tests him by eating a spider until the old Stewie bursts out.
4|28|B|A religious video store will not rent Peter the movies he wants. His angry rant catches the eye of the news station, which gives him a segment about things that annoy him.
4|28|B|Viewers love him, and Tom Tucker is fired after trying to sabotage him. Tom has to hand over his mustache, which belongs to the station.
4|28|A|Stewie takes up drinking to cope. Brian tries to cure him by giving him far too much at the Drunken Clam, and Stewie drives the car through the wall of the bar.
4|28|B|Tom gets the crash on tape and uses it to get even. The station fires Peter for the way his family behaves, and Tom has his old desk back.
4|28|end|Stewie wakes up with an awful hangover and swears off alcohol. He feels alone in the world and wishes that he had someone just like him.
4|29|open|Peter brings home a TiVo. On the news, Stewie sees a man in San Francisco with a head exactly like his own and decides that he has found his real father.
4|29|A|He and Brian fail to raise the airfare, so they hitch a ride with Quagmire. He is touring the country in an RV and hopes to meet a woman in every state.
4|29|B|Chris and Meg keep interrupting their parents' private time. Peter and Lois decide that the kids need dates of their own, and they give them some terrible lessons.
4|29|A|A woman robs Quagmire in New Jersey and leaves him handcuffed to a motel bed. Stewie and Brian leave him there and take the RV.
4|29|B|Lois and Peter send the kids to the mall to try out what they learned. Then Lois worries about what people will say about them as parents.
4|29|A|Stewie takes too many caffeine pills and crashes in the desert. He is ready to give up until Brian talks him into finishing the trip in a rental car.
4|29|end|Stewie corners the stranger on a San Francisco cable car and gets a shock. The man is not his father. He is Stewie himself, visiting from 30 years in the future.
4|30|open|The grown-up Stewie goes by Stu and is only there on vacation. Expecting to see himself ruling the world, Stewie jumps onto him as he travels back to his own time.
4|30|A|The future is a letdown. Stu is a timid 35-year-old who works at an electronics store, has never had a girlfriend, and lives in a grubby apartment with Rupert.
4|30|B|Stu takes Stewie to dinner with the family and calls him Pablo. Meg is now a man named Ron, Chris is a police officer with a nasty wife, and Brian died from eating chocolate.
4|30|A|Stewie fixes up the apartment and arranges a date with a coworker. It goes horribly, she tells everybody, and Stu loses his job and then his home to a fire.
4|30|A|Stu explains where it all went wrong. The memory of the swimming pool accident came back to him when he was 20 and left him afraid of everything.
4|30|A|They ask elderly Lois for help, and she reveals that she knew who Pablo was all along. She lends them the money for a time travel watch.
4|30|A|Stewie returns to the pool on the day it happened and saves himself from the falling chair. His younger self rewards him by vaporizing the extra Stewie.
4|30|end|Life goes on with a slightly braver baby. Nearby, Meg chats with a boy named Ron and mentions how much she likes that name.
5|1|open|Flu is going around Quahog, and Peter tricks his way into a vaccine meant for the elderly. Dr. Hartman checks his file and notices that he has never had a prostate exam.
5|1|A|Peter agrees to the exam with no idea what it is, and he comes out sure that he has been assaulted. Lois laughs at him, so he turns to his friends and then to a lawyer.
5|1|B|A dog in the park rips Rupert to pieces, and Lois fights it off and sews the bear back together. Stewie is so grateful that he starts to adore her.
5|1|A|In court, Peter tells a wildly exaggerated version of his checkup. The judge gets swept up in it and takes away Dr. Hartman's license.
5|1|B|Stewie's love is exhausting, because he will not leave his mother alone for a minute. Brian advises Lois to ignore him, which is harder than it sounds.
5|1|A|Peter starts running to the bathroom all the time, and Seamus warns him that it could be serious. No doctor will go near him after the lawsuit, so he has to beg Dr. Hartman for help.
5|1|B|Stewie falls down the stairs while Lois is ignoring him, and she rushes to apologize. By now he is disgusted with her, and he goes back to hating her.
5|1|end|Dr. Hartman does the exam and finds a minor infection and a tiny Mr. Sulu. Peter admits that he was wrong, and the doctor gets his license back.
5|2|open|The Griffins go to an air show and are let down when nobody crashes. Peter's mother, Thelma, turns up and tells him that she has left his father.
5|2|A|Lois takes Thelma to an event for single people, where she meets Tom Tucker. Peter is horrified to find the news anchor dating his mother and tries to break them up.
5|2|B|Brian talks his way into his own radio show and plans to fill it with serious discussion. Stewie keeps making prank calls, and the producer likes him better than Brian.
5|2|A|Tom asks Peter to let his mother be happy. Peter gives in and is soon treating Tom as the father he always wanted, strict dinner rules included.
5|2|B|Stewie becomes the cohost, and the show turns into a loud mess of sound effects called Dingo and the Baby. Listeners love it, so Brian swallows his pride.
5|2|A|Thelma ends the romance without warning, and Peter thinks that it must be his fault. He tells Tom to give his attention to his real son, Jake, instead.
5|2|B|The writer Gore Vidal comes in for an interview, hears what kind of show it is, and leaves. Brian is so embarrassed that he quits, and Cleveland and Quagmire take over the time slot.
5|3|open|Peter is supposed to pick up Meg at the roller rink. He goes skating there with his friends instead, has a wonderful time, and leaves without her.
5|3|A|Meg wants a car so that she never has to rely on him again. Peter takes her to buy a used sedan and is talked into spending the money on an army tank.
5|3|A|He tears up the neighborhood in it and knocks Cleveland's bathtub out of the house. Then he lets Meg drive, they run over Joe, and the tank is impounded.
5|3|A|Meg takes a job at Superstore USA to earn the money herself. The giant store ruins the local shops, and even Peter is out of work when it starts brewing its own beer.
5|3|A|A heat wave arrives, and the store drains the town's electricity to keep itself cool. Peter goes there to protest, feels the air conditioning, and comes home with a job.
5|3|A|Meg turns out to be his boss, and the manager orders her to fire him for being useless. She quits instead, because family comes first, even hers.
5|3|end|Brian and Stewie get the tank and drive it straight through the store while Peter and Meg run for the exit. One last shell brings the place down, and the lights come back on in Quahog.
5|4|open|An army recruiter shows a thrilling video at Chris's school, and Chris is ready to sign up. Lois hates the idea and tells Peter to get him interested in something else.
5|4|A|Brian goes to the recruiting office to complain and steps out to feed the parking meter. When he returns, Stewie has enlisted them both, because there is a bonus for bringing a friend.
5|4|B|Peter takes Chris to look at the school's activities, and he joins a heavy metal band. Soon he is wearing black, being rude to everyone, and worshiping Marilyn Manson.
5|4|A|Brian hates boot camp and wants to run away. Stewie persuades him that he has never finished anything, so he sticks it out, and they are sent to Iraq.
5|4|B|Peter and Lois go to the Grammys to confront Manson, and Peter hits him. The singer is upset to hear about Chris and offers to come to the house.
5|4|A|After a frightening attack, Brian and Stewie want to go home. They claim to be gay and then shoot each other in the foot, but the army will take anybody.
5|4|A|Word suddenly comes that democracy has kicked in and the war is finished. The two of them fly back to Quahog with nothing worse than sore feet.
5|4|end|Marilyn Manson tells Chris to respect his parents and to eat properly. He then advises Peter to take the boy fishing.
5|5|open|Peter tumbles down the stairs during the theme song and lands on a dancer. Stewie walks up to the camera and tells everybody to stop filming.
5|5|A|Quagmire comes home from Florida with illegal fireworks. Peter ties a bundle together to make one enormous firecracker, and it takes all of the fingers off his right hand.
5|5|B|Brian is oddly secretive about his new girlfriend, Jillian, so Stewie arranges for the family to meet her. She is sweet, pretty, and not at all bright, and Stewie is overjoyed.
5|5|A|Doctors put Peter's fingers back on, but he can no longer type. His boss threatens to fire him, so Lois comes to the brewery and does the work for him.
5|5|A|Peter finds it thrilling to have his wife at the office and flirts with her as if she were his secretary. In the end, she gives in, and the work gets done, too.
5|5|B|Stewie mocks Brian without mercy for dating her only for her looks. Meeting Jillian's equally clueless friends convinces Brian that he has to break up with her.
5|5|end|Brian goes to her door to end things, and one look at her changes his mind. Stewie waits hours in the car and then serenades him about how shallow he is.
5|6|open|Mayor West chases a pizza man with a crossbow that shoots cats, and he breaks the window of an adult video store. Chris and his friends take a tape, and Lois catches them with it.
5|6|A|Lois decides that the school needs proper sex education, and she volunteers to teach it. Parents are angry that she covers safety and not just waiting, so she is fired.
5|6|B|Stewie loses a tooth and hears that a fairy will come for it in the night. He thinks that this sounds like a dangerous intruder and starts setting traps.
5|6|A|A preacher named Jerry Kirkwood takes over and frightens the students with nonsense. Meg believes every word, and Peter is so convinced that he locks himself in a chastity belt.
5|6|A|Lois discovers that the students have found some very silly ways around the rules. She realizes that scaring them has only left them confused.
5|6|B|Stewie gathers more teeth as bait, including Herbert's dentures. Brian finally tells him that there is no Tooth Fairy and that he has been worrying about nothing.
5|6|A|Lois pushes the preacher aside at his own assembly. She tells the students to wait until they are ready and gives them the honest facts about staying safe.
5|6|end|Stewie can rest easy, but perhaps he should not. A strange man named T. Fairy is out there stealing teeth, and he likes to roll around in them.
5|7|open|Stewie hears that Olivia, his old stage partner, has lost her Hollywood career and is coming to the Quahog mall. He goes there to laugh at her and falls in love instead.
5|7|A|Olivia is not interested at first. Stewie watches how Quagmire treats women, decides that being mean is the secret, and is amazed when it seems to work.
5|7|B|Lois takes Peter to a sad romantic movie, and he cries his eyes out. After renting a pile of others, he announces that he will direct one of his own.
5|7|A|Stewie and Olivia spend a happy day in the park making fun of people. Then she runs into her friend Victor, and Stewie burns with jealousy.
5|7|A|The two toddlers hold a pretend wedding in a cardboard playhouse, and Rupert officiates. They bicker like a couple that has been unhappy for decades.
5|7|A|A double date with Brian and Jillian turns into one long argument. Brian tells Stewie to patch things up, but he comes home to find Olivia playing with Victor.
5|7|A|Stewie declares the marriage over and sets the playhouse on fire. He tells Brian that he is finished with women, and Brian helps him think through what that might mean.
5|7|end|Peter shows his friends the finished movie, in which he and Lois star. It makes no sense from beginning to end, and nobody can find anything nice to say.
5|8|open|Mayor West watches Romancing the Stone and sends almost the whole police force to Colombia to rescue its heroine. Quahog is left with Joe and hardly anybody to help him.
5|8|A|Meg cannot find a date for the junior prom, and one boy goes to terrible lengths to avoid her. Brian feels sorry for her and offers to take her.
5|8|B|Joe signs up Peter, Cleveland, and Quagmire as police trainees. They expect car chases, learn that the job is mostly dull, and abuse their badges to pass the time.
5|8|A|Brian drinks his way through the prom and loudly defends Meg when Connie insults her. Meg is so touched that she decides they are now a couple.
5|8|A|He tells her again and again that they are not, and she bakes him a very unpleasant pie. Stewie wanders in for a slice and drives Brian crazy with the way he says one word.
5|8|A|Meg refuses to hear no, so she knocks Brian out and drives off with him in the trunk. Chris saw it happen but takes two days to mention it.
5|8|A|The trainees finally have a real case, and they find Brian tied up in a hotel room. Quagmire offers to talk to Meg, which worries everyone.
5|8|end|For once, Quagmire is a perfect gentleman. He tells Meg that the right person will come along, lends her a picture book about it, and sends her home happy.
5|9|open|The Griffins hold a yard sale, and Brian sells Rupert to a stranger without thinking. Stewie finds the bear missing and is certain that he has been kidnapped.
5|9|A|Brian confesses, and Stewie orders him to help get Rupert back. They trace the buyer through the money he paid with, but his house is empty and a moving truck is pulling away.
5|9|B|Peter tries to jump over a row of cars like Evel Knievel, and Joe takes away his license. Lois makes Meg drive him around, and he annoys her every mile of the way.
5|9|A|An address leads Brian and Stewie toward Aspen, Colorado. They hitch rides across the country and then need a helicopter, which Stewie earns by dancing with Gene Kelly.
5|9|A|Brian crashes the helicopter in the snow. They walk the rest of the way and find the buyer, who has given Rupert to his own son and will not hand him over.
5|9|B|An angry driver bumps into Meg's car and insults her, so she beats him up. Peter is proud of her for the first time, and they have a great day together.
5|9|A|Stewie agrees to a ski race with Rupert as the prize. He puts rockets on his skis, smashes into a tree, and loses, so he snatches the bear and flees in a stolen car.
5|9|end|Peter gets his license back and has a confession for Meg. He will still be mean to her in front of the others, but the two of them are secret best friends.
5|10|open|Meg is turning 17 and hopes for a grown-up party. Her parents forget how old she is and throw one for a small child, with party games and a drunken clown played by Peter.
5|10|A|Peter rides a unicycle at the top of the stairs, loses control, and lands on his father. Francis dies in the hospital after using his last words to insult his son.
5|10|A|Peter gives up drinking out of guilt and tries something much worse. Under hypnosis with Bruce, he remembers that Francis was not his real father.
5|10|A|Thelma admits that Peter's father is an Irishman named Mickey McFinnigan. Peter and Brian fly to Ireland and learn that he is the proud drunk of a small village.
5|10|B|Stewie decides that everything in the house is his and breaks Lois's necklace. She spanks him, feels terrible about it, and has no idea that he liked the attention.
5|10|A|Mickey laughs at the idea that Peter could be his son. Peter challenges him to a drinking contest and wins, which is all the proof that anybody there needs.
5|10|B|Stewie misbehaves on purpose to be punished again, and Lois will not do it. He begs for stranger and stranger things until he hears himself and stops.
5|10|end|Brian reminds Peter that Francis raised him and loved him in his own way. Peter makes peace with having two fathers, and the whole pub breaks into song.
5|11|open|Peter takes Stewie along to a day of golf, and the baby comes home with a tan. Stewie admires himself in the mirror and decides that he needs a great deal more of it.
5|11|A|He puts a tanning bed in his room and throws a party for other tanned people. Brian promises to wake him after a few minutes, dozes off, and leaves him cooking for hours.
5|11|B|Chris loses Herbert, his best customer, to a new paperboy named Kyle. When he complains, Kyle shoves him to the ground while the other boys laugh.
5|11|A|Stewie's burned skin peels, and a mole shows up underneath. Convinced that he is dying, he writes a list of last wishes and drags Brian along to carry them out.
5|11|B|Peter goes to talk to Kyle, is mocked, and beats him up. Kyle forgives him and explains how good it feels to be a bully, and Peter wants to try it.
5|11|B|Peter picks on his friends and family until Lois says that he has become Randy Fulcher, who tormented him in school. He tracks down Randy to get even.
5|11|B|Randy now has multiple sclerosis, and Peter means to beat him anyway. Chris steps in, knocks his father down, and makes him see what he has turned into.
5|11|A|Dr. Hartman tells Stewie that the mole is harmless, so he gives up tanning. He then finds out how little care Brian put into recording his final words.
5|12|open|Peter enjoys a redneck comedy show so much that he adopts the whole lifestyle. He buys a pickup truck, moves the couch onto the lawn, and wrecks Quagmire's car by backing into it.
5|12|A|Peter drives Quagmire to the airport and drains fuel out of his plane, thinking that it will make the truck fly. The plane runs dry in midair and crashes.
5|12|A|Quagmire takes the blame and loses his job as a pilot. He burns through his savings, moves in with the Griffins, and fails at every other line of work.
5|12|A|Peter has a plan to make him a hero. The guys will drug the pilots on a flight, and Quagmire will step in and land it in front of everyone.
5|12|A|They knock out the crew and then learn that Quagmire never boarded, because he met a woman at the check-in desk. Nobody on the falling plane knows how to fly.
5|12|A|Quagmire is moping in a bar when Hugh Hefner tells him to believe in himself. He runs to the control tower and gets on the radio.
5|12|end|He talks Peter through the landing one step at a time, and everybody survives. The airline is so grateful that he gets his job back.
5|13|open|Peter joins a gym because he feels old and out of shape. Bill Clinton's car breaks down outside the house, and Peter lifts it with his bare hands and lands in the hospital.
5|13|A|He sinks into gloom about his age until Clinton visits and tells him that it is all in the mind. The former president takes him out, and they become close friends.
5|13|B|Lois is tired of stepping in what Brian leaves on the lawn, and she orders him to use a toilet. Stewie is learning, too, so they study a training video that terrifies them both.
5|13|A|The good times get out of hand, with drugs, pranks, and an attempt to steal a pig. Lois goes to tell Clinton to stop and ends up in bed with him.
5|13|A|Peter is heartbroken and moves in with Quagmire. Lois says that he may sleep with somebody else to make things even, and he picks her mother.
5|13|A|He backs out at the last moment and goes home, and the two of them forgive each other. Then he visits Clinton to end the friendship and falls for the famous charm himself.
5|13|end|Brian ends up in diapers and only pretends to use the toilet. He moves his business to Mayor West's yard, and the mayor thinks that he has grown sausages.
5|14|open|Peter is fed up with the things that Mort borrows and never returns. He uses his best suit for a very tasteless scarecrow, so Lois takes him shopping for a new one.
5|14|A|He comes home with flannel pajamas and learns that shuffling on the carpet makes static electricity. He shocks everyone in the house until Lois tears out the carpet.
5|14|A|A rare old coin is hidden underneath, and it sells for $50,000. Peter and Lois decide to open a restaurant, although neither knows anything about running one.
5|14|A|The place is empty until Joe offers to bring in some friends. Peter pictures a room full of tough police officers and gets a crowd of people in wheelchairs.
5|14|A|Business is booming, but Peter thinks that his guests make the restaurant look uncool. He bans anybody with a disability, and Joe is deeply hurt.
5|14|A|The banned customers join together into a giant robot and attack the building. Stewie works out how to stop it, and it falls on Peter and breaks his leg.
5|14|end|Two weeks in a wheelchair show Peter how hard daily life can be. He tells Joe that he is sorry, and Joe invites him over to watch TV.
5|15|open|Lois becomes the organist at church and makes the whole family attend. Stewie takes the Communion wine for punch, drinks far too much, and throws up in front of everyone.
5|15|A|The town decides that he is possessed by the devil and plans an exorcism. The Griffins run away to Texas and move in with Lois's sister Carol.
5|15|A|Peter makes friends with the cowboys right away, while Brian is appalled by their opinions. Stewie wears a dress as a disguise and becomes Stephanie.
5|15|A|Lois enters him in the Little Miss Texas pageant, and he throws himself into it. She also learns that nobody is looking for them anymore and keeps it quiet, since she likes it there.
5|15|B|Meg and Chris want to join a club for local teenagers. To get in, they must sneak onto George W. Bush's ranch and steal his underwear.
5|15|B|Peter tells his new friends about his intellectual disability, and they strap him into an electric chair. His horse, who sounds like Gilbert Gottfried, gets him out.
5|15|A|Brian hears the truth from Jillian and confronts Lois at the pageant. Stewie wins the crown, his wig falls off, and the furious crowd charges at the stage.
5|15|end|The whole family rides to safety on the talking horse. Back home, Lois decides that good values come from the people themselves and not from the place where they live.
5|16|open|Brian notices that Chris's history book is badly out of date. Lois complains at a school meeting and hears that low test scores have cost the school its money for new ones.
5|16|A|Principal Shepherd finds a quick way to raise the average, and that is to expel Chris. Lois is furious and has to find another school that will take him.
5|16|B|Peter runs into Ernie the Giant Chicken, and their fight tears through a subway, a building site, and the sky. A runaway Ferris wheel finally flattens an apartment block.
5|16|B|Lying in the wreckage, they realize that neither one remembers why they are fighting. Ernie takes Peter to dinner with his wife, and they brawl again over who will pay.
5|16|A|Lois's father gets Chris into Morningwood Academy, a school for the very rich. The other boys look down on him and beat him with socks full of money.
5|16|B|The rest of the family takes odd jobs to pay the tuition. Peter sells back scratchers at the ballpark, and Stewie follows heavy people around with a tuba until they pay him to stop.
5|16|A|Carter pulls more strings and gets Chris into a secret society, so the boys accept him at last. Chris sees how cruelly they treat an orphan and does not like it.
5|16|A|He tells his grandfather that he would rather be with his own family and friends. Carter arranges it, and Chris goes home to James Woods High.
5|17|open|The Griffins borrow Quagmire's cabin for a vacation at Lake Quahog. An oil company has been dumping poison in the water, and everybody's hair falls out after a swim.
5|17|A|Lois storms into city hall and finds out that Mayor West allowed it in return for hair oil. She is so disgusted that she decides to run against him.
5|17|A|Her careful, thoughtful answers put the voters to sleep. Brian tells her to keep it short, so she repeats a few emotional words that mean nothing, and she wins.
5|17|B|Peter enjoys being married to the mayor. He uses the city's electricity to bring a comedian back from the dead, gets the wrong one, and has to run for his life.
5|17|A|Lois cannot raise taxes to clean the lake, so she frightens people with a ridiculous story about villains hiding in it. The money pours in, and the water is clean again.
5|17|A|There is cash left over, and she buys herself a purse with it. Then the oil company offers her a fur coat, and she agrees to let the dumping start again.
5|17|A|Watching the new pipe open, Lois sees that she has become just what she ran against. She shuts it off and resigns on the spot.
5|17|end|Adam West simply announces that he is mayor again. A few people point out that this is not how it works, and he shoots them, so nobody else brings it up.
5|18|open|Horace falls off a ladder at the Drunken Clam, and Death comes to collect him too soon. Peter, jealous of Quagmire's stories, complains that he never got to enjoy being single.
5|18|A|Death agrees to send him back to 1984 for one night, with Brian along. Peter skips a movie date with Lois, goes out with Cleveland, and kisses Molly Ringwald.
5|18|A|He wakes up in a changed present. Molly Ringwald is his wife, Lois is married to Quagmire, and her three children all have Quagmire's chin and catchphrase.
5|18|A|Brian loves this world, because Al Gore is president and cars can fly. Peter only wants Lois, so he waits for somebody to die and begs Death for another chance.
5|18|A|Back in 1984, he ruins the date over and over until Death runs out of patience. Lois gives up on him and goes to the country club dance with Quagmire.
5|18|A|Peter and Brian crash through the ceiling onto the stage and hurt one of the musicians. Brian takes over the band while the children start fading out of a family photo.
5|18|A|Peter punches Quagmire, kisses Lois, and asks her to marry him. She says yes, and the picture fills in again.
5|18|end|Brian plays Never Gonna Give You Up to celebrate, a few years before anybody has heard it. Home looks normal again, apart from Roger the alien from American Dad in the house.
6|1|open|The power goes out during a night of TV, and the Griffins have nothing to do. Peter offers to tell them the story of Star Wars, beginning with part four.
6|1|A|Princess Leia, played by Lois, is captured by a very small Darth Vader, played by Stewie. She hides a call for help inside Cleveland's R2-D2, who escapes with Quagmire's C-3PO.
6|1|A|The droids land on a desert planet and end up with Luke, played by Chris. He finds the message and is rescued from Sand People by Herbert as old Obi-Wan Kenobi.
6|1|A|Luke comes home to find his aunt and uncle dead, along with the orchestra that was playing the music. With nothing to keep him there, he sets off to save the princess.
6|1|A|They hire Peter's Han Solo and Brian's Chewbacca, who fly them in the Millennium Falcon. Meanwhile, the Death Star blows up Leia's home planet to make a point.
6|1|A|The Falcon is pulled inside the Death Star, where the heroes free Leia and get stuck with the trash. They find a perfectly good couch in there and insist on taking it along.
6|1|A|Obi-Wan switches off the beam that holds the ship and is cut down in a duel with Vader. The others get away and join the rebels.
6|1|A|Luke flies at the Death Star with Vader close behind him. Han returns just in time to clear the way, and one lucky shot blows the whole thing up.
6|1|end|The lights come back on as Peter finishes his tale. Chris points out that Robot Chicken told it first, Peter makes fun of that show, and Chris walks out in a huff.
6|2|open|Brian skips an ice show with Jillian because he wants to work on his novel. Peter goes in his place and has such a good time that he tells her she deserves more from Brian.
6|2|A|Jillian gives Brian a choice between moving in with her and breaking up. He is furious with Peter, but Lois says that he is being unfair, and he agrees to share a place.
6|2|B|Meg has a job at a convenience store and gets Chris hired, too. He and Carl, the boss, love to talk about movies, and Meg is ignored.
6|2|A|Living together is nice, but Brian cannot afford the rent. Stewie moves in and pays part of it with his paper route money, and Brian keeps that from Jillian.
6|2|B|Carl gives Chris the promotion that he had promised to Meg. She complains and loses her job, and Lois tells Chris to stand up for his sister.
6|2|A|Stewie blurts out the secret about the rent in the middle of an argument. Brian then admits that he never wanted to move in, and Jillian ends it.
6|2|B|Chris refuses to share his opinions on films until Carl takes Meg back. She does not want to go back, but she is touched that he did it for her.
6|2|end|Stewie makes Brian see that his own fear ruined things, and Brian goes to win Jillian back. Mayor West is already living there, so he returns to the Griffins.
6|3|open|Lois, Bonnie, and their friends start spending their evenings at the Drunken Clam. The men feel crowded out, so Peter suggests building a club where no women are allowed.
6|3|A|The new club is popular until the women march in to spoil it. Everybody ends up dancing except Joe and Bonnie, and he feels worse than ever about his legs.
6|3|A|Joe has a leg transplant and can walk again. He is so excited that he drags his friends to rock climbing, karate, and dancing until they are ready to drop.
6|3|A|The guys cannot keep up, and Joe decides that they are holding him back. He finds sportier friends and has no more time for the old ones.
6|3|A|Peter holds tryouts for a new fourth friend, and nobody fits. Then Joe walks out on Bonnie, too, because she no longer suits his exciting life.
6|3|A|Peter, Quagmire, and Cleveland agree that the old Joe was better and attack him to injure his back again. He beats them easily, even three against one.
6|3|A|Bonnie arrives with his gun, takes aim at his spine, and keeps missing. Joe gets tired of waiting for it to be over and does it himself.
6|3|end|Joe is back in his wheelchair and back at the bar. He says that he is sorry for how he acted, and his friends forgive him.
6|4|open|Brian buys Lois cruise tickets for her birthday and hopes to go with her. She thanks him and takes Peter, leaving both the dog and the baby behind.
6|4|A|Stewie is outraged and swears that he will make her pay. Brian points out that he has been threatening to kill her for years and has never done it.
6|4|A|Peter embarrasses Lois in front of the captain, and she goes out on deck to be alone. Stewie pulls up in a speedboat, opens fire, and she falls into the sea.
6|4|A|The search is called off, and the family has to carry on without her. A year goes by, and Peter even starts to date again.
6|4|B|Stewie cannot resist hinting to Brian about what he did. Brian promises to prove it, so Stewie throws out the gun and his drawings of the crime.
6|4|A|Peter collects a large insurance payment, which makes his friends suspicious. They find the evidence in the family's trash, and Joe arrests Peter for murder.
6|4|A|The trial goes terribly, and Carter lies on the stand to make things worse. Peter is moments away from a life sentence.
6|4|end|The courtroom doors open, and Lois walks in alive. She says that Peter is innocent and that the one who tried to kill her is Stewie.
6|5|open|Lois explains that a merman pulled her out of the sea and that she lost her memory. She worked at a camp for overweight children until a blow to the head brought it all back.
6|5|A|Stewie escapes from the courthouse, races home, and ties up his family. Cleveland drops by at the wrong time and is shot.
6|5|A|He takes Brian hostage and makes him drive to CIA headquarters. There he gets past the agents from American Dad and seizes control of the world's electricity.
6|5|A|Stewie names himself ruler of the world and starts making laws. He bans cheap movie sequels and has people line up to throw apples at Peter.
6|5|A|The family has been freed by Chris and finds Stewie's hidden weapons. Lois decides that only she can stop him and arms herself for war.
6|5|A|Mother and son fight an enormous battle in the Oval Office. She has him at her mercy and cannot pull the trigger, so he takes aim at her.
6|5|A|Peter bursts in and shoots Stewie first. He tries out a few movie one-liners over the body, and Brian does not think that any of them fit.
6|5|end|None of it happened. Stewie climbs out of a simulator, tells Brian that he is not ready to rule yet, and complains about unsatisfying endings until the screen cuts to black.
6|6|open|Herbert sings at a Veterans Day event, and Peter is overcome with love for his country. He wears a flag suit and bans everything foreign from the house.
6|6|A|Peter decides that immigrants are the problem and starts a group to keep them out. He even gets the brewery to fire its workers who have no papers.
6|6|A|He asks his mother for his birth certificate to prove how American he is. Thelma admits that he was born in Mexico and that she never filed the forms.
6|6|A|Peter loses his own job under the rule that he pushed for. He fails the citizenship test, and officials do not even believe that his marriage to Lois is real.
6|6|A|The family has to move to the workers' quarters on Carter's estate, where Peter does backbreaking chores. He makes friends with the people he once tried to drive out.
6|6|A|Carter barges in on their Cinco de Mayo party, and Peter leads the workers in a revolt. He demands citizenship for every one of them.
6|6|A|Carter offers it to Peter alone, and the others tell him to take the deal. He becomes a citizen and goes home, while they get nothing for their trouble.
6|7|open|A flood hits Quahog, and Peter sends Meg into the sunken kitchen to get him a beer. She is trapped underwater, nearly drowns, and falls into a coma.
6|7|A|Peter sits by her hospital bed and promises to be a better father. Meg wakes up to find him overprotective and a kind medical student named Michael smiling at her.
6|7|B|Stewie sees a chance to get rich from the flood. He talks Brian into buying a ruined house so that they can fix it up and sell it.
6|7|A|Peter scares Michael away, sees how sad Meg is, and gives them his blessing. He then spies on their date, and Michael is so unnerved that he ends it.
6|7|B|The repairs go from bad to worse, and the upstairs caves in. Out of money and patience, the partners blow up the house instead.
6|7|A|Meg announces that she is pregnant, and Peter brings a shotgun to arrange a wedding. Michael had already agreed to do the right thing.
6|7|end|At the altar, Meg admits that there is no baby, and Michael runs for the door. Peter tries to comfort her and fills the silence with a song by Conway Twitty.
6|8|open|Peter collects Cleveland's mail, reads one of his magazines, and grows a mustache. He is sure that it gives him new talents, such as the ability to speak Italian.
6|8|A|Firefighters at a burning McBurgertown see the mustache and hand him a hose. He rescues the owner, but the flames destroy his beloved whiskers.
6|8|B|Stewie bets Brian that he can become the most popular kid in high school within a week. He enrolls as Zac Sawyer and quickly wins over Connie and her friends.
6|8|A|The owner rewards Peter with free burgers for life. He eats 30 of them at one sitting and has a stroke that leaves one side of his body paralyzed.
6|8|A|After months of slow progress, Peter walks into a stem cell lab and is cured in five minutes. He takes the burger chain to court and loses.
6|8|A|Peter and Brian sneak into the company in disguise and discover a hidden slaughterhouse. A talking cow offers to tell the public everything if they help him escape.
6|8|A|Guards chase them through a hallway full of doors while music plays. They get the cow to the press, and his story does serious damage to the company.
6|8|end|Connie sees through Zac and makes a fool of him at school. Stewie gets his revenge with a trick that lands her in serious trouble, and the police lead her away.
6|9|open|Peter goes to a Barry Manilow concert with his friends and loses his wallet. James Woods, who has escaped from his crate, is the one who finds it.
6|9|A|Peter and Brian follow the stolen credit card to a restaurant and find the actor there. He is angry about the warehouse and has a plan to get even.
6|9|A|With Peter's papers in hand, James Woods moves into the house and claims the family as his own. The law is on his side, and Joe has to throw the real Peter out.
6|9|A|Peter sneaks back in dressed as one of Chris's friends and is caught. Brian is tied up in the yard, and the two of them end up living in a hotel.
6|9|A|Brian sees that the trick can work both ways. If James Woods can be Peter, then Peter can be James Woods, with a famous name to ruin.
6|9|A|Peter goes on David Letterman's show in disguise and says the most offensive things he can think of. The public turns on the actor, and his career collapses.
6|9|end|A trail of candy leads James Woods into another box, just like last time. Peter gets his family back and tells Brian that they should start with the candy from now on.
6|10|open|Peter leaves Lois alone once too often to go out with his friends, and she is hurt. Brian has won a writing award, and he invites them both to Martha's Vineyard to patch things up.
6|10|A|Peter forgets the romance and heads for the hotel bar. Lois spends the day around town with Brian, who is good company and notices everything about her.
6|10|B|Herbert is hired to babysit while everyone is away. He plays word games with Stewie and reads Chris a bedtime story, and Chris finally starts to wonder about him.
6|10|A|Brian reads his winning essay at the party, and it is plainly about Lois. She is touched, and Peter arrives late and very drunk.
6|10|A|Back in her room, Brian tells her that he loves her and forces a kiss on her. Lois throws him out, and he phones Stewie, sick with regret.
6|10|A|Lois tells Peter the next morning, and he confronts Brian in the bar. Their argument turns into a fistfight, and then the two old friends forgive each other.
6|10|A|Brian apologizes to Lois, who admits that she sometimes has feelings for him, too. She chooses Peter, and Brian confesses that he copied most of the essay from a movie.
6|10|end|The family says goodbye to the island with a big song about Massachusetts. At home, the Evil Monkey comes out of the closet and finds Herbert asleep in Chris's room.
6|11|open|Brian performs magic at a boy's party to impress the boy's widowed mother, and it turns out that she has a boyfriend. Afraid that he has missed his chance at love, he thinks back over old flames.
6|11|A|He visits Tracy, whom he left years ago, and is ready to slip away again. Then she tells him that they have a teenage son, Dylan.
6|11|A|Tracy drops the boy off at the Griffins' house so that his father can deal with him. Dylan smashes things, ties up Meg, and beats up the Evil Monkey in Chris's closet.
6|11|A|Brian has had enough and orders him to leave. Dylan is walking out with his father's pot when the two of them discover that they have something in common.
6|11|A|Brian says that he is sorry for not being there, and they grow close. With some attention, Dylan becomes polite, hardworking, and pleasant to have around.
6|11|A|Fatherhood goes to Brian's head, and he lectures Peter and Lois about how to raise children. They get so sick of it that Peter asks Tracy to take the boy back.
6|11|end|Brian is ready to fight for him, but Dylan has already made up his mind. He wants to help his mother the way that Brian helped him, and father and son say goodbye.
6|12|open|Brian has a stomachache after eating one of Stewie's diapers, so the Griffins take him to the vet. Peter steals a parrot from the office, and Chris falls for Anna, a young intern.
6|12|A|Peter's friends joke that he needs an outfit to match his bird. He dresses as a pirate, signs up a small crew, and calls himself Long John Peter.
6|12|A|The pirates terrorize the neighborhood and attack a British man in his car. It turns into a full sea battle on the road, with cannons, swords, and a haul of spices and tobacco.
6|12|A|Peter wins, but the parrot is badly hurt and dies at the vet's office. He grieves only until he finds a pipe organ to play with.
6|12|B|Chris asks Anna out, and they get along beautifully. Peter sees him being kind to her and warns him that girls only like boys who treat them badly.
6|12|B|Chris insults Anna on their next date, and she leaves him. Lois is furious with Peter and tells Chris to trust his own good nature.
6|12|B|He needs a reason to go back to the vet, so he hits Brian with a chair. Chris apologizes to Anna, and she takes him back.
6|12|end|Brian lies on the floor at home, battered and begging for help. Stewie walks over, kicks him in the stomach, and leaves.
`;
