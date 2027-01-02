// Character files, reworded from the Family Guy Wiki (CC BY-SA). # slug|name|full name|role|voice|first episode, then > intro, then - fact|episodes
const CHARACTERS_RAW = String.raw`
# peter|Peter Griffin|Justin Peter Löwenbräu Griffin|Griffin dad, brewery worker, menace|Seth MacFarlane|1x1
> Quahog's most dangerous man with a free afternoon. His paperwork alone is a mystery: wrong name, wrong country, wrong father.
- The birth certificate he needs to open a bank account shows that Peter is really his middle name and Justin is his first.|13x10
- The beer-brand middle name Löwenbräu came out at a high-society gathering and the show has barely touched it since.|2x1
- He was born in Mexico and his mother never did the paperwork, so he spent decades in America as an undocumented immigrant.|6x6
- He got his citizenship by calling off a servants' revolt against his father-in-law, who pulled strings for him in return.|6x6
- Francis Griffin raised him, but his biological father is Mickey McFinnigan, the town drunk of an Irish village.|5x10
- One of his ancestors, Nate Griffin, was enslaved by the Pewterschmidts, the very family Peter later married into.|3x14
- His old sperm bank visits left him with dozens of extra children, a batch he only learns about years later.|15x20
- He plays piano beautifully, but only while drunk. Sober, the talent disappears completely.|2x20
- He studied trombone at junior college and still had the chops to play at Chris's school open house.|4x2
- Violin lessons from Mr. Washee Washee made him brilliant and so traumatized that he smashed the instrument and quit for good.|15x13
- He once hid balloons, confetti, and a victory banner in the ceiling and waited 15 years to win an argument with Lois.|4x14
- An IQ test placed him below the threshold for intellectual disability, and he took the news badly.|4x6
- His bulk gives him his own gravity: Brian tossed household objects at him and they settled into orbit.|4x17
- Thirty burgers in one sitting gave him a stroke. Three months of symptoms vanished after five minutes at a stem cell lab.|6x8
- The years of picking on Meg trace back to his own childhood, when his sister Karen did the same things to him.|14x6
- His feud with Ernie the Giant Chicken began over an expired coupon, though a later time-travel story plants an earlier grudge.|2x3,5x18
- He has piloted a personal helicopter, an airship, a pterodactyl, and a giant boomerang, naming all of them after himself.|10x10,10x12
- One of his kidneys used to belong to Dr. Hartman, who donated it after a homemade energy drink wrecked Peter's own.|9x8
- His age never settles: 43, 42, 58, and 45 have all been given at different points in the show.|5x11,14x14,15x17,20x20
- He and the guys won a costume contest at a 1980s TV convention by dressing as the A-Team.|4x15
- An award he won for having the most ticks is dated 1965, which would make him far older than he claims to be.|2x17
# lois|Lois Griffin|Lois Patrice Griffin (née Pewterschmidt)|Griffin mom, heiress, piano teacher|Alex Borstein|1x1
> She gave up a fortune to marry a towel boy. The respectable housewife act covers a rap sheet, a ring record, and a very busy past.
- She met Peter while he was working as a towel boy for her great-aunt, Marguerite Pewterschmidt.|
- Her older brother Patrick was hidden in an asylum, and she went about 30 years without knowing he existed.|4x17
- She made an Olympic diving team, but being pregnant with Meg ended that plan.|4x28
- She earned a black belt in the martial art of Tae-Jitsu, then used her skills on the out-of-towners bothering Quahog.|3x7
- As a boxer she climbed to the top fighter ranking in Rhode Island, and the same story shows she speaks a Ukrainian dialect.|9x5
- She learned Klingon because the women at her nail salon spoke it and she suspected they were gossiping about her.|18x12
- In their younger days she and Peter performed as a duo, with Lois on mandolin.|4x23
- She appeared in an adult film in college. Joyce Kinney got the story out of her as a friend, then broadcast it.|9x9
- Believing Peter was lost at sea, she married Brian. The marriage was annulled when Peter turned up alive.|4x12
- Her resume says she has been a housewife since 1992 and never mentions the piano lessons.|11x14
- Her middle name is Patrice on that resume, but a wedding vow in a different story turns it into a very long math joke.|11x14,18x6
- She was raised Protestant, yet her mother is Jewish, which makes Lois and her children Jewish by descent.|8x2
- Doctors had to rearrange her insides after Chris was born and warned that reaching 50 would be lucky.|8x6
- Glimpses of the future contradict that warning by showing her as an old woman.|4x30,18x13
- She confesses to a catatonic Chris that she once killed a jaywalker.|16x10
- She killed a waitress on her honeymoon to show Peter how much she loved him.|18x12
- Her devotion to singer Chris Daughtry runs so deep that her Instagram handle is built around him.|15x5,17x2
- Her brief shoplifting career ended with an arrest by her own neighbor, Joe.|4x9
- She calls herself a Gemini, which would put her birthday in late May or June.|19x15
- Peter says she had a stroke that left her unable to say the name Jack Robinson.|13x5
- She would not pay to fix Brian's knocked-out teeth, because that would be spending people money on a dog.|13x4
# chris|Chris Griffin|Christopher Cross Griffin|Middle child, artist, former paperboy|Seth Green|1x1
> Sweet, foggy, and sometimes startlingly gifted. His origin story keeps changing, and so does the question of whose kid he is.
- He shares his full name with singer-songwriter Christopher Cross, which is no accident.|
- His existence paid for the house: a defective contraceptive led to a lawsuit, and the settlement bought 31 Spooner Street.|3x11
- Lois once wondered aloud whether Philip Seymour Hoffman was his real father, citing the filming of Twister.|17x16
- Hoffman had already replaced Chris on screen years earlier, when the family's reality show recast him.|2x12
- One gag says the Griffins kidnapped him from a Dutch family when he was a baby.|19x16
- Another scene turns up adoption papers for him, even though the show has depicted his birth more than once.|17x5
- He had a stillborn twin, and Lois had picked the name Tmas so the pair would make a holiday pun.|16x9
- His drawings nearly made him an art star in New York, but success meant cutting off his family and he refused.|2x11
- During the family's stay in London he was the only Griffin who picked up the local slang and accent.|4x20
- While hiding out in South America he accidentally married a chief's daughter named Loka.|4x13
- His second marriage, to Tammy in Italy, was cut short when she was killed by a car bomb.|19x5
- His grandfather Carter made him the sole heir to the entire Pewterschmidt fortune.|12x14
- He once broke into Goldman's Pharmacy on the orders of Doug, a talking pimple on his own face.|4x7
- The Evil Monkey in his closet turned out to be friendly. They made peace, and it moved into Jake Tucker's closet.|8x5
- He considered converting to Judaism to get better at math, long before learning he was already Jewish through his mother.|3x22,8x2
- His birthday is February 8, a date borrowed from his voice actor.|9x11
- He held the paper route for years, left it for the Mini-Mart, and eventually went back to delivering papers.|3x12,6x2,19x3
- Joe makes him nervous, because Chris thinks he is a Transformer that got stuck halfway through changing.|10x15
- He is pictured as a British redcoat in one costume story and as Queen Victoria in another.|7x16,16x13
# meg|Meg Griffin|Megatron Harvey Oswald Griffin|Oldest child and family lightning rod|Mila Kunis; Lacey Chabert (early episodes)|1x1
> Quahog's designated punching bag has done prison time, faked her own death, and scared the entire household into obedience.
- Lois chose Megan, but Peter altered the birth certificate so that her legal name is Megatron.|12x4
- Her middle names are Harvey Oswald, according to Bruce in the story where he nearly marries her.|19x6
- Brian testified in court that her real father is a man named Stan Thompson, then later pointed out how much she resembles Peter.|3x13,7x11
- Her birthday is March 23, and she wore dentures as a small child because her baby teeth never arrived.|18x18
- She cannot taste salt, a fact she mentions once and nobody ever follows up on.|1x5
- Her heart sits in the same place as her brain because of a rare birth disorder.|11x7
- She was carrying a conjoined twin that nobody knew about until a date removed it and kept it as a bookmark.|11x12
- The same date stole one of her kidneys. She got it back and keeps it in a jar in her bedroom.|11x12
- She could play drums at age one, and later shows real skill on cello and saxophone.|1x3,13x1,15x3
- She is a serious bowler, an interest that shows up in two different stories.|18x18,19x6
- She went to prison for hiding an escaped convict and came home tough enough to rule the house by fear.|8x11
- She worked out that the family needs her as its scapegoat, and took back her complaints so everyone else could function.|10x2
- As an heiress with a comically endless name, she ran up $18 million in debt and faked her death to escape it.|17x8
- Prince Faisal planned to marry her, until Stewie killed him while trying to rescue her.|10x20
- In one version of the future she has transitioned and lives as a man named Ron.|4x30
- One episode kills her off and replaces her with a clone, which raises questions about every Meg since.|15x20
- Her yacht-cruise romance ended when a rogue wave took her sweetheart's head, though she kept carrying the rest of him.|18x1
- Her voice changed after the first season, but Lacey Chabert came back years later for a single line.|11x4
- Peter's unsent anger management letter to her says he believed she was a housecat for the first four years of her life.|3x7
- Peter admits that they are secret best friends, then throws lemonade in her face to keep up appearances.|5x9
- Lois made her practice piano while wearing an ankle cuff chained to an iron ball.|2x20
- Peter tried to seduce actor Luke Perry to get her out of a libel suit, and said he would take a bullet for her.|2x19
- She was 16 for years, turned 17 at a party where her parents had to guess the number, and reached 18 five seasons later.|5x10,10x10
# stewie|Stewie Griffin|Stewart Gilligan Griffin|Baby, inventor, retired matricidal genius|Seth MacFarlane|1x1
> A one-year-old with a time machine, a weapons cache, and a very complicated relationship with a teddy bear.
- At his birth the doctor found something else inside Lois: a map of Europe marked up for bombing its capitals.|1x3
- His exact time of birth is 11:34 a.m., revealed in a story where he meddles with his own timeline.|11x4
- He set off the Big Bang during a time travel mishap, making him the accidental cause of the universe.|9x16
- Leonardo da Vinci is among his ancestors, which is why a rival went back in time to kill the artist.|9x16
- Time spent frozen on the way home from the past means he is technically almost 500 years old.|9x16
- His football-shaped head is explained by hitting the ceiling while jumping on a bed, but his birth scene shows it already that way.|3x19,1x3
- He has admitted to Brian, quite casually, that he has killed seven other babies.|8x8
- The famous two-parter where he takes over the world was only a computer simulation he built to test the idea.|6x4,6x5
- He shot Diane Simmons from a distance to save Lois, on the principle that nobody else is allowed to kill her.|9x1
- His first public word was a curse picked up from Lois and shouted in church. The second was Mommy.|19x1
- He concludes that people understand him only when he truly wants them to, after two decades of inconsistent evidence.|19x1
- His first time machine existed for a petty reason: he wanted to skip the pain of teething.|1x4
- He built robot doubles of himself and Brian as cover for a trip, and they have been reused on later adventures.|4x29,5x9,9x7
- He created a ray to keep his intelligence from fading after puberty and named it after actor Josh Gad.|18x15
- One future shows him at 35 as an unremarkable electronics store clerk with no conquests of any kind.|4x30
- He still enjoys talking about killing Lois and ruling the world, but admits those goals have slipped down his list.|16x12
- After Brian was killed by a car, Stewie stole a time device from his own past self to undo the death.|12x6,12x8
- His stated dream job, mentioned in two separate episodes, is racecar driver.|8x9,9x8
- A scene in his mother's college film hints that Peter might not be his biological father.|9x9
- Peter shrugged off his macaroni picture of an owl. A week later the whole family hung on his every word because he was an evil genius.|6x5
- When foster siblings invited him to join a friendly human rainbow, he suggested a game of drinking what was under the sink.|2x5
- He was nasty to Vinny at first. He softened when Vinny explained that he had lost his own owner and knew how grief felt.|12x6
- He talks to Brian on the ride home from being born. Chris asks if anyone else heard that, and Lois brushes him off.|11x4
- He and Brian visit singer Anne Murray to ask what "Snowbird" means, and she understands every word he says.|11x13
# brian|Brian Griffin|Brian Edward Griffin|Dog, unpublished-ish author, martini enthusiast|Seth MacFarlane|1x1
> The family intellectual is a college dropout with a vacuum phobia. He is also the only Griffin whose funeral had to be taken back.
- He was born on a farm in Austin, Texas, one of five puppies. His parents were named Biscuit and Coco.|2x13
- His mother's body had been made into a table by the time he came home, so he and Stewie stole it and buried her.|2x13
- He attended Brown University but never finished, which later cost him a job at The New Yorker.|4x15
- He once served in the Peace Corps, long before Chris tried the same escape.|4x13
- He claims to have spent time in Andy Warhol's circle.|2x11
- He speaks French and Tagalog fluently, gets by in Spanish, and belongs to MENSA.|
- Working as a police drug dog led to a cocaine addiction, which therapy traced back to his mother abandoning him.|3x1
- During his Los Angeles stretch he directed adult films and was good enough to earn an award nomination.|3x2
- His long-suffering novel finally got published only because Carter was bribing him to oppose legal marijuana.|7x12
- He was a stray washing windshields when Peter took him in, but another episode shows home movies of him there as a puppy.|1x7,7x5
- He left behind a friend named Shredder when he was adopted, and Shredder's revenge cost him a testicle.|18x11
- That loss makes little sense, since an earlier episode had already shown him recovering from being neutered.|4x3
- He was not the first talking dog in the house. The Griffins previously had one named Todd.|
- He has a teenage son named Dylan, and Quagmire considers his absence from the boy's life unforgivable.|6x11,8x7
- He declares himself an atheist, although earlier episodes show him thanking God and reading a Bible.|7x11,3x1,3x3
- He quietly voted for John McCain, which sits awkwardly with the bumper stickers on his Prius.|8x17
- He keeps a gun in a safe deposit box and admits to Stewie that he has struggled to find a purpose in life.|8x17
- A genetic test found that he is 1 percent cat, and he used it in a failed attempt to win over Quagmire.|19x10
- He was killed by a car and replaced by another dog before time travel erased the accident.|12x6,12x8
- One future has him dead from eating chocolate out of the trash. In heaven he drinks martinis with Ernest Hemingway and Vincent van Gogh.|4x30
- Lois put him in diapers because she was tired of stepping in his messes. He got out of them by using Mayor West's garden instead.|5x13
- He can't keep his balance in the back of a moving van, and he blames it on being a dog.|4x9
- As Chewbacca, he forgets the mission and runs off barking after a pig's ear.|6x1
- He says he is seven in an early episode. Five seasons later the family worries about his age, and he is only eight.|2x4,7x5
# quagmire|Glenn Quagmire|Glenn Quagglechek|Airline pilot, neighbor, serial bachelor|Seth MacFarlane|1x1
> Behind the catchphrase is a cat person, a serious reader, and the most detailed grudge in Quahog.
- He was born Glenn Quagglechek and is half Polish. He was also a heavy child.|9x14
- His driver's license gives his age as 61, and he credits carrots for looking younger.|7x10
- That age caused trouble later, when his own parent claimed to have been 61 at a much later point in life.|17x13
- He met Peter in the Navy, yet a trip to the 1980s has the two already acquainted before that.|3x6,5x18
- He lost Cheryl Tiegs, the one woman he truly loved, and has been trying to fill the gap ever since.|9x14
- He is a widower. His wife Joan died because she grabbed hold of Death's arm.|4x21
- He killed Jeff, his sister Brenda's abusive boyfriend, with Peter's car, and Joe forged a letter to hide it.|10x3
- He has a deaf brother named Gary in addition to his sister Brenda.|
- His father transitioned and is now Ida, whom Brian dated before anyone told him who she was.|8x18
- His cat James died when the guys tried to shave him as a prank, and Peter then tried to collect the reward money.|7x12
- He has been bald for years under a wig. Losing it changed his personality so much that his friends pushed him into a transplant.|11x3
- The wig contradicts an earlier story in which he was stranded on an island and his hair grew long.|4x12,11x3
- His case against Brian runs through hypocrisy, freeloading, bad writing, and fatherhood, and ends with the charge of being dull.|8x7
- The one thing known to turn him off is a person who says rubbish instead of garbage.|7x4
- He owns both a monoplane and a biplane on top of his airline job.|5x2,8x5
- He has taken three improv classes and gets touchy when other people do not respect the craft.|8x3
- He says he was a tennis prodigy as a child, and Joe does not believe a word of it.|19x20
- Peter gives his birthday as February 29, though nobody in the room can confirm it.|13x10
- A past-life regression story casts him as Jack the Ripper.|7x16
- While everyone else said goodbye at Brian's funeral, he was watching baseball on his phone.|12x6
- He was sore at Brian long before the famous rant. It bothered him that Brian got the lead in Lois's production of The King and I.|2x7
- When Brian boasted of being 1 percent cat, he told him to prove it by jumping off a roof and landing on his feet.|19x10
# cleveland|Cleveland Brown|Cleveland Orenthal Brown Sr.|Mail carrier, former deli owner|Mike Henry; Arif Zahir (from season 20)|1x1
> The calmest man on Spooner Street had an entire show's worth of life elsewhere, then came home and got back in the bathtub.
- His slow way of speaking comes from an injury: he was a fast-talking auctioneer until a totem pole hit him on the head.|4x3
- He was a talented minor-league baseball player before he settled in Quahog.|3x6
- He first met Peter in the 1970s by giving him a ride in his van after a breakup with a woman named Maxine.|3x6
- He has served as president of the Quahog Chamber of Commerce.|3x16
- His deli was wiped out by Superstore USA, reopened when the chain collapsed, and was sold when he left town.|5x3
- His first marriage ended after Loretta had an affair with Quagmire, one of his closest friends.|4x5
- After the divorce he dated a woman named Bernice, and later Carolyn, who had been Brian's girlfriend.|7x1
- He headed to California to be a baseball scout, stopped in his hometown, and married his childhood crush Donna Tubbs instead.|
- Brian and Stewie saw him back on Spooner Street in a possible future years before he actually returned.|10x5,12x20
- After moving back he tried life as a therapist, then found steadier work delivering mail.|13x13,14x17
- A wardrobe malfunction cost him the postal job, and at the brewery he was promoted past Peter almost at once.|21x5
- He came all the way back to Quahog once just to see Meg kissing a boyfriend.|8x13
- He lost a kidney to an organ thief on Valentine's Day and was mostly amused about who might receive it.|11x12
- His opening line in one episode suggests that his mother Cookie has died, which an earlier short had hinted at.|18x15,19x13
- Mike Henry based the voice on a man he had met whose pronunciation of Maryland stuck with him.|
- Mike Henry was still credited in a few leftover episodes after Arif Zahir had taken over the role.|20x1,20x2,20x3,20x5
- Wreckage from a destroyed missile landed on his house while he was in the bath. Tim the Bear came over and said that he didn't get it.|8x3
- He agreed to ask for one Christmas gift a year to save Santa, on the condition that it is never a gym membership.|9x7
# joe|Joe Swanson|Joseph Swanson|Police officer and neighbor|Patrick Warburton|1x5
> The toughest cop in Quahog told everyone a heroic lie about his injury for years. The real story had fewer Christmas villains.
- He said he was paralyzed fighting the Grinch on an orphanage roof one Christmas.|1x5
- He later confessed that he made that up. A drug dealer named Bobby Briggs shot him while he was undercover.|11x5
- He got his legs back for a short time, until his son Kevin ran into him and undid it.|3x5
- A later set of working legs made him so unbearable that Bonnie tried to shoot him in the spine. She missed, so he did it himself.|6x3
- He claims he was saving one last walk for Susie's wedding, then used it to get away from Peter at the bar.|12x12
- An errant phone inside his back once left him fully paralyzed, courtesy of Dr. Hartman.|14x8
- He has a glass eye because Peter shot out the real one.|10x1
- He met Bonnie when she was working as a stripper, a story he told during a rough patch in their marriage.|10x23
- He gets regular crank calls mocking his disability and has never figured out that the caller is Peter.|9x12
- He is the only person on Spooner Street who pays for cable.|2x5
- He runs a home theater with its own movie-studio logo.|4x26
- He helped Quagmire hide a killing by forging a goodbye letter from the victim.|10x3
- He let Peter, Quagmire, and Mort go after an arson because an insurance company had once cheated him too.|10x15
- He asked too many questions about secret military technology, and an orbital laser reduced him to ash.|21x10
- In a past life he was an octopus whose legs were eaten by a shark.|7x16
- Bonnie told him that his mother had died, and he was not sure he believed her.|16x10
- His family tree includes a father named Bud, an unnamed sister, and his children Kevin and Susie.|
- Even with his lower half melted into his driveway, he beat a giant mutant rat in a fight.|2x3
- He and his friends with disabilities joined together into one giant robot called Crippletron. Stewie beat it by being small and quick.|5x14
- He dressed up as the sea god Neptune for Peter's plan to get Billy Finn back together with his wife.|10x14
- He tried to pick up Daria, the deadpan MTV cartoon character, in the 1990s.|18x6
- Teased for not finishing a 16-ounce steak, he shot the leftovers and then pointed the gun at his friends.|4x17
# bonnie|Bonnie Swanson|Bonnie Swanson|Joe's wife, long-term expectant mother|Jennifer Tilly|1x5
> She was pregnant for well over a hundred episodes and has been quietly planning her exit from the marriage for most of the rest.
- Her pregnancy with Susie began before the audience met her and lasted 116 episodes.|1x5,7x7
- Her black hair was auburn in her first appearance, and the old color slipped back in once by mistake.|1x5,3x16
- She was a stripper when Joe met her, and the memory of it later helped patch up their marriage.|10x23
- She brought Lois to Paris, intending to have an affair, and a call to Joe brought her home.|9x17
- When Joe lost the use of his whole body, she left him behind and went to Europe.|14x8
- She turned 46 at a party where she shared a passionate kiss with Brian, and the two tried to run away together.|14x16
- At that party she told Joe he could call her Bonald in private, so even her first name is in question.|14x16
- There are hints that she has moved cocaine for a man called Ricardo.|9x12
- She says she needs her voiceover checks to fund a gambling habit, a wink at Jennifer Tilly's poker career.|9x12
- Lois calls her Debbie in one early scene, a recording slip that nobody caught in time.|2x5
- She admits to Lois that she has had affairs with men she met online.|8x13
- At the shooting range she takes special satisfaction in a target drawn as a wheelchair symbol.|12x17
- She once picked a new house for the family that was tilting toward a cliff, with a sliding door on the downhill side.|13x4
- Valerie Bertinelli plays her in the TV movie about Joe's life.|3x15
- Her sister Denise turned up for Thanksgiving with a husband named Wendell, and she has a brother few people have met.|18x8,21x15
- She asked Santa for platinum-plated silverware in the big Christmas wish song.|9x7
- When Joe got working legs and walked out, she tried to shoot him back into the wheelchair. She missed every time.|6x3
- With Lois missing and Joe's blessing, she was one of the women Peter took on a date.|6x4
# mort|Mort Goldman|Mortimer Schuel Goldman|Pharmacist and hypochondriac|John G. Brennan|3x8
> The neighborhood pharmacist cannot keep a customer's secret, his own symptoms, or a building unburned.
- He was a 1970s record mogul with his own label until allergies and an olive addiction ended his career.|12x7
- He joined a Renaissance fair to conquer a fear of swords, having been stabbed in the ear twice, at ages five and 30.|3x9
- He bowled a perfect game by rolling the ball down the lane at a crawl.|4x3
- He wandered into Stewie's time machine thinking it was a restroom and ended up in Warsaw at his grandparents' wedding.|7x3
- After Muriel's murder his finances collapsed, because she had been the one who knew how to overcharge customers.|10x15
- He plotted with Peter and Quagmire to burn down his own store for the insurance money.|10x15
- He escaped a mob by strapping on a menorah and using it as a jet pack.|11x2
- His niece is actor Jennifer Love Hewitt, a family connection he rarely gets to use.|3x19
- He remarried in New Orleans, to Rachel, and picked the venue because a canceled bar mitzvah got him a deal.|19x14
- Despite that marriage, a hidden code later identified him as a participant in an adult-themed reality show.|23x5
- Cleveland took over his spot in the opening titles when he came home to Quahog.|9x2,12x20
- Stewie rigged one bomb to go off when he burped and hid another in his wallet, knowing he would check his money after the first blast.|10x19
- Peter threw a dead horse through the window of his pharmacy. He threw it back through Peter's.|7x8
- His record label, Mort Town, handled a group called Earth, Wind, Fire and Pollen.|12x7
- Quagmire phoned him in Muriel's voice and made him believe that she had only faked her death.|12x18
- He picked up the hockey net that Stewie had thrown away and saved it for Neil's birthday.|12x6
- When the ghost of his wife, Muriel, drifts into a crowd scene, Mayor West's ghost pushes her out of the way.|17x15
# carter|Carter Pewterschmidt|Carter Pewterschmidt|Billionaire industrialist, Lois's father|Seth MacFarlane|2x1
> He owns a steel company, a movie monster, and most of the people he meets. The one thing money never fixed is his son-in-law.
- He offered Peter a million dollars not to marry Lois, and also refused to pay ransom when Lois was kidnapped.|3x6
- He keeps a Rancor in a pit under the mansion and once dropped a debt-collecting lawyer in with it.|4x24
- Backing Peter's erotic novels cost him his fortune, his wife, and his home until Barbara came back with new money.|4x24
- He has owned CNN twice, once by winning it at poker and once through his remarriage.|3x13,4x24
- He is a war veteran who was presumed dead when his letters stopped, and he crashed a party to win Barbara back.|9x3
- He committed his son Patrick to an asylum and kept it from his other children for decades.|4x17
- His vault has a combination lock, a voice lock, an anatomical lock, and a question about the worst man's name.|7x7
- Retirement nearly finished him. He became listless and recovered only when he was returned to his office.|10x9
- His German grandmother is alive in Brazil, and he calls her once a year at Christmas.|16x9
- He disowned his prize greyhound, Seabreeze, after her puppies turned out to be Ted Turner's.|3x13
- He sounds just like Dr. Hartman, and the two men finally notice it when Peter points it out.|6x3
- Besides his three known children, family listings mention an adopted daughter named Tatum and a fifth child who died.|
- Peter asked him for startup money. He put five dollars at the bottom of a jar packed with salt and barbed wire.|4x24
- For a billionaire, he has cheap taste in soda. He keeps stacks of Diet Rite in his car.|7x12
- He canceled the Christmas carnival at the Quahog Mall, and Peter had to talk him into bringing it back.|12x8
- He hates Peter, but he still bailed him out of jail and paid for a lawyer.|14x9
- He was talked into retiring after he fell asleep at the wheel and caused a crash.|10x9
# barbara|Barbara Pewterschmidt|Barbara Pewterschmidt (née Hebrewberg)|Lois's mother, society matron|Alex Borstein|2x1
> The perfect country club wife is a carefully built act, and the woman underneath it is a good deal more interesting.
- She is a Jewish Holocaust survivor who hid her religion so that Carter could keep his country club memberships.|8x2
- She grew up modestly in Weekapaug, Rhode Island, and puts on the high-class manner for Carter's benefit.|18x3
- Her affair with Jackie Gleason was discovered by her young son Patrick, and the shock put him in an institution.|4x17
- She left Carter when he went broke, married Ted Turner, and returned with a large piece of Turner's money.|4x24
- She was engaged to a man named Roginald when Carter came home from a war everyone thought had killed him.|9x3
- Carter shut her in a mental hospital during his affair with Tricia Takanawa, and the episode never lets her out.|15x8
- She gets along with Peter better than Carter does, though she once said Lois should have married a chimp instead.|3x22
- She has buried or lost track of several grandchildren, including one the family simply left behind.|
- Her time in the mental hospital is never resolved. Stewie says that they will just bring her back when they need her.|15x8
- She caught Carter cheating and asked for a divorce, then decided that she was too old to marry again.|4x25
- In the first Star Wars spoof, she plays Luke's Aunt Beru, with Carter as Uncle Owen.|6x1
- When Lois asked her to sleep with Peter to even the score over Bill Clinton, she said yes right away.|5x13
# herbert|Herbert|John Herbert|Elderly neighbor and veteran|Mike Henry|3x12
> The whistling old man at 35 Spooner Street gives every parent on the block good reason to worry. His war record is something else entirely.
- He served in the Army Air Corps in World War II and was held prisoner in a German camp.|9x11
- He tried to warn Chris about his old Nazi tormentor, Franz Gutentag, and finally settled things in a one-on-one battle.|9x11
- His first name went unspoken on the show for years, until a Valentine's Day story confirmed that it is John.|11x12
- He is the oldest living member of the Skull and Bones society.|
- He once left 113 phone messages after the Griffins moved away with the paperboy.|3x12
- He rescued Chris from a man-eating tree during the Griffins' haunting.|4x26
- James Woods once swapped his medication for methamphetamine, which gave Herbert a motive at the mansion murders.|9x1
- He was first imagined as a creepy school bus driver before the writers made him a neighbor.|
- He shares his home with Jesse, an elderly dog who has as much trouble getting around as he does.|5x5
- Mike Henry based him partly on an old man he once worked with at a grocery store, and he used the voice to scold the other writers.|3x12
- A superstore took over the paper route with a truck that shoots out newspapers, and he got hit.|5x3
- Ernie the Giant Chicken stole his ice cream truck to run Peter down during one of their fights.|10x23
- He sent Jesse out for a walk, and the old dog tried to eat the finger that Peter had just blown off.|5x5
- He loses his false teeth to Stewie, who sneaks in and takes them while he is asleep.|5x6
# tom-tucker|Tom Tucker|Tom Tucker|Quahog 5 News anchor|Seth MacFarlane|1x1
> The mustache is a contract dispute, a cover-up, and a national treasure, depending on which episode you believe.
- When he was fired, he had to hand over his mustache because it was fake and belonged to the station.|4x28
- A later episode says the mustache is real and hides a birthmark shaped like a swastika.|11x2
- He shaved it off once and had the ashes scattered at sea near Acapulco, where it was supposedly born.|11x2
- He played Michael Myers in the fourth Halloween movie under the name George P. Wilbur.|10x13
- Peter managed his Hollywood comeback and won him a part on NCIS, then dropped him to represent James Woods.|10x13
- He was jailed for a string of murders that his co-anchor Diane had committed to frame him.|9x1
- He dated Peter's mother, Thelma, and Peter happily began to treat him as a father.|5x2
- He is divorced from Stacy, the mother of his son Jake.|5x2
- A twin brother named Tim reads the news in Washington, D.C.|17x11
- His father, Tom Tucker Sr., has sat beside him at the anchor desk.|18x14
- A younger reporter, Dallas Portland, nearly ended his career before Peter staged a rooftop rescue of it.|14x18
- In a British remake of the show, he is a newsreader called Clive Trowley.|10x22
- All he wants for Christmas is a golden comb for his mustache.|9x7
- Before Quahog, he was a news anchor on Channel 12 in St. Louis, where a birthmark under his mustache gave him trouble.|11x2
- While reporting on Quahog's rising crime, he lets slip that he drives a 2006 Infiniti.|11x20
- He and Joyce get soaked covering the Thanksgiving parade, while the anchors from channels 2 and 6 sit under awnings.|10x6
- He had the flu on air and sneezed so much that his mother came to the news desk to look after him.|19x10
- He read out the words at the third grade spelling bee that Peter entered.|7x6
# diane-simmons|Diane Simmons|Diane Simmons (née Seidelman)|News anchor turned murderer|Lori Alan|1x1
> She spent years trading insults on air, then settled the score with a knife, a trophy, and a very detailed plan.
- She was born Diane Seidelman, a detail that came out during Lois's community theater production of The King and I.|2x7
- She killed five people at a mansion weekend and planted evidence so that Tom Tucker would take the blame.|9x1
- Her first victim, Stephanie, died by accident. The bullet had been set up for James Woods.|9x1
- Two humiliations set her off: Woods broke up with her, and Tom persuaded the station to hire someone younger.|9x1
- She was about to shoot Lois when a hidden Stewie fired first, sending her over a cliff.|9x1
- She had a husband who died by suicide, which Tom brought up on live television.|4x20
- She hosted a daytime talk show, and the Griffins' appearance on it aired their secrets.|2x12
- Her gravestone gives her years as 1970 to 2010, which fits her age of 40.|16x17
- During the Y2K apocalypse, she and Tom ate their colleague Tricia Takanawa.|2x3
- She took acting seriously in college and made some very pretentious student films.|2x7
- She and Muriel Goldman were swapped when Stewie's machine scrambled the town. Both had been dead for years.|16x17
- Peter's coma puts her on a cruise ship full of the show's dead characters, sailing through the Panama Canal.|18x17
- She quit Lois's play when Peter took it over, so Peter played Anna himself, as a robot assassin from the future.|2x7
# joyce-kinney|Joyce Kinney|Joyce Chevapravatdumrong|Quahog 5 News anchor|Christine Lakin|9x2
> Diane's replacement arrived with a bright smile and a grudge she had been holding since high school.
- Kinney is a stage name. Her real surname, Chevapravatdumrong, belongs to one of the show's own writers.|9x9
- She went to high school with Lois, who humiliated her there in front of the entire student body.|9x9
- She befriended Lois to collect her secrets, then revealed them in a televised exposé.|9x9
- She was hired to be younger than Diane, but sharing a graduating class with Lois makes her about the same age or older.|9x1,9x9
- She once anchored the news from bed, in sleepwear, surrounded by stuffed animals.|11x16
- She hosts a talk show called The Flow, and she later turns up in Lois's book club as if nothing had happened.|16x4
- She took over the anchor desk after Diane died, and reruns had already put her in the opening.|9x2
- Her show, The Flow, is where Lois heard about the book that made her throw everything out.|17x18
- Lois blindfolded her and pulled a prank with a hot dog in front of the whole school. She waited years to pay it back.|9x9
- Her big revenge fizzled. Lois's church forgave her, and she was furious.|9x9
- She read the news looking like a wreck because she had come straight from her sister's wedding.|11x19
# tricia-takanawa|Tricia Takanawa|Tricia Takanawa|Quahog 5 field reporter|Alex Borstein|2x3
> If there is a hurricane, a plague, or a prison break, she is standing in it with a microphone.
- Tom Tucker and Diane Simmons ate her during the Y2K disaster, and she was back at work soon after.|2x3
- Alex Borstein first developed the type of character as a reporter in a MADtv sketch.|
- Meeting David Bowie destroyed her composure so completely that even her voice changed.|4x28
- She began an affair with Carter Pewterschmidt to expose his plan to put toxic materials in beer cans.|15x8
- Her methods owe a lot to her mother, Irene, who first appeared during the mayor's murder trial.|11x16,15x8
- Her personal life stays mostly off camera, apart from a boyfriend named Tyrone.|10x12
- She gave Meg the makeover that launched the family's short pop career.|4x4
- Life as the lady of Carter's mansion suited her. She took charge of Peter and drilled him like a strict mother.|15x8
- Her book about getting rid of whatever brings you no joy set Lois off on a cleaning spree.|17x18
- She filed a report on the flu epidemic while hanging over a toilet, sick with it herself.|5x1
- A flying car knocked her down while she was covering a hurricane.|3x4
- Joyce Kinney got her name wrong on the air and called her Tricia Nakahoma.|10x9
# ollie-williams|Ollie Williams|Ollie Williams|Weatherman and sports reporter|Phil LaMarr|3x9
> Quahog's fastest forecast usually lasts about a second and never needs a map.
- He could once speak in full sentences, but drinking left him able to talk only in short bursts.|9x10
- Marijuana has the opposite effect, slowing him down enough to deliver a calm, ordinary forecast.|7x12
- He punched Peter and smashed his camera during Peter's time as a paparazzo.|8x14
- His great-great-great-great-grandfather, Ali Williams, was a news reporter too, so the job runs in the family.|
- He has a family at home, and one Christmas he told his son that bad behavior had earned him coal.|16x9
- He and Tricia traded bodies when one of Stewie's machines malfunctioned across town.|16x17
- He was caught in a hurricane once and yelled for chunky soup.|4x12
- He uses a standing desk at the station.|15x8
- Peter once connected him to a long list of celebrities, all the way to Oprah Winfrey.|8x14
- In the opening for the Channel 5 news, he is shown helping a homeless man.|9x9
- He helps Tom Tucker bring viewers up to date on the first half of a two-part story.|6x5
# hartman|Dr. Hartman|Dr. Elmer Hartman|The Griffins' alarming physician|Seth MacFarlane|2x6
> The worst doctor in the building is also, by default, everyone's doctor.
- He is officially the lowest-rated doctor at his own hospital.|11x2
- Peter's lawsuit over a routine exam got his license revoked, and then Peter needed him for a cancer scare.|5x1
- He tried to clone a chicken and ended up creating the huge, violent bird that has been fighting Peter ever since.|9x8
- He gave Peter one of his own kidneys after ruling out Brian's as unusable.|9x8
- He is dyslexic, which he had apparently never thought to mention to his patients.|14x2
- He left his cell phone inside Joe during an operation and made him a quadriplegic.|14x8
- He says he graduated from Boston University, but has admitted to skipping the class on back adjustments.|19x12,9x10
- He told Lois he was marrying a man and becoming Dr. Ramirez, then was later involved with Elle Hitler.|17x10,20x7
- His mother still controls his cookie supply and makes him finish his surgeries first.|13x3
- He has a brother in prison, whose name and crime go unmentioned.|10x18
- He is named after Butch Hartman, an animator and a friend of Seth MacFarlane.|2x6
- He was on the jury when Mayor West stood trial for murder, along with Carl and Brian.|11x16
- He asked his father to sneak him and Seamus into the movies, then was annoyed when his father stayed to watch.|13x15
- He gets a stethoscope for Christmas, which makes you wonder what he had been using.|9x7
- He came back from a vacation in Cancun with a tan, just in time for Peter's kidney crisis.|9x8
- In the Springfield courtroom, he sits next to Dr. Nick, another doctor nobody should trust.|13x1
# seamus|Seamus|Seamus Levine|Fisherman with wooden limbs|Seth MacFarlane|3x10
> Quahog's resident sea dog has at least four explanations for his arms and legs. All of them are suspicious.
- His last name is Levine, revealed more than a decade after his first appearance.|11x12
- Asked about his wooden limbs, he once snapped that his father was a tree.|3x10
- He has also said he was a puppet carved by James Woods and wished to life, but only from the neck up.|9x1
- Moments later he changed the story: he was an ordinary man until a night of smoking with Woods, who ate his limbs.|9x1
- A flashback to his youth shows him courting Lois with perfectly normal arms and legs.|18x6
- He is a skilled organist who auditioned to play at the Griffins' church.|5x15
- One of his hollow arms holds rolled-up pictures, including a map of Middle-earth.|5x1
- He introduced a son named Woody and promised he would become a regular, to general indifference.|18x9
- He took over the late Mayor West's place in the opening titles.|
- He drove the getaway car after Mayor West flashed the Quahog Mini-Mart.|11x13
- His nets once came up full of laptops, thrown into the sea by men hiding what was on them.|13x6
- He once hauled up his net and found Meg in it, along with the day's catch.|4x10
- He met a woman at a bar who also has wooden limbs, and admitted that his are cheap plasterboard and can't get wet.|10x11
- He has worked as a mall Santa at Christmas, wooden limbs and all.|18x9
# bruce|Bruce|Bruce|Man of many jobs|Mike Henry|1x3
> Clerk, medium, priest, lawyer, therapist, referee. If Quahog has a counter, Bruce has probably stood behind it.
- His name went unspoken until he turned up on the school board, years after his first appearance.|5x16
- His first known job was behind the counter of a horror novelty shop.|1x3
- He was the therapist whose session revealed that Francis was not Peter's biological father.|5x10
- He served as Peter's defense lawyer in the trial over Lois's apparent murder.|6x4
- He is 52 but told his partner Jeffrey that he was 39.|14x14
- Pressure from his parents, Phil and Candy Straight, led him to propose to Meg.|19x6
- That ceremony ended with him coming out to his parents and marrying Jeffrey instead.|19x6
- He works the shoe counter at the bowling alley and has a pet rabbit named Steven.|8x19
- He attends the same Alcoholics Anonymous meetings as much of the town.|9x10
- His slavery-era ancestor was named Tobi, and he was fussy about the accent marks in it.|4x27
- When Stewie's device mixed up half the town, he traded bodies with the Kool-Aid Man.|16x17
- He works as a couples counselor, years after playing therapist to Peter.|19x3
- He officiated Brian's wedding, grumbled about watching yet another one, and hinted to Jeffrey, who looked away.|17x1
- He plays the Tinker Bell figure in the Disney-style universe and sings in the song about pie.|8x1
# loretta|Loretta Brown|Loretta Marie Callender Brown|Cleveland's first wife|Alex Borstein|1x4
> She left the show over a sore throat, left Cleveland over a lack of passion, and left the world by bathtub.
- She was written out mainly because the low, rough voice was hard on Alex Borstein's throat.|
- Her affair with Quagmire began because she felt Cleveland had no passion left in him.|4x5
- Brian and Stewie tricked her into coming back by claiming that Cleveland wanted to reconcile.|7x1
- She turned Quagmire down the second time around and said she still loved Cleveland.|7x1
- She died in the spinoff when Peter dropped a dinosaur skeleton on the house and she fell from the bathtub.|
- She left her estate to Cleveland Jr. on the condition that none of it be spent on his father.|
- Peter later prank-called Cleveland in her voice, claiming she had faked her death to dodge the IRS.|12x18
- She had the lead in Peter's stage show until he took the part away and gave it to Diane Simmons.|2x7
- Quagmire came to her hotel room to test her, and she hit him in the face with an iron.|7x1
# jerome|Jerome|Jerome|Owner of the Drunken Clam|Kevin Michael Richardson|8x7
> He arrived as Cleveland's substitute, killed the bartender by accident, and ended up owning the bar.
- He dated Lois more than 20 years before he met Peter.|8x7
- He moved in with the Griffins after Peter accidentally burned down his house.|8x7
- A ball he hit during a game killed Horace, and he apologized at the funeral.|11x19
- He bought the Drunken Clam with money he had earned playing lacrosse. He also has a brother named Lacrosse.|11x19
- He is raising a daughter, Pam, who dated Chris and later left for college.|12x18,19x18
- He once lost his childhood sweetheart and their daughter shortly after the wedding.|16x4
- The only picture he had of his mother was a painting, and a bull Peter brought into the bar destroyed it.|16x15
- His deep voice is immune to helium, even when a burst parade balloon floods the town with it.|17x9
- He is a bronze medalist in track and field, though Peter cut off the story.|19x20
- He hung Peter's anti-smoking poster at the Clam, right alongside his pictures of Black celebrities.|12x15
- He accepted one of Peter's comic strips as payment for a beer.|13x1
- He once tried to raise the standard of the bar food at the Clam.|14x1
- He told Quagmire off for swearing in the bar, because his mother was there.|13x4
- When the whole town went hunting for treasure, all he wanted from it was a grape wine.|12x1
# francis|Francis Griffin|Francis Griffin|Peter's stepfather, devout mill worker|Charles Durning|2x2
> Work, guilt, and the Church, in some order. He loved Peter and made sure to mention that he did not like him.
- He was not Peter's biological father, a truth Peter had buried and recovered only through hypnosis.|5x10
- When even the Pope approved of Peter's marriage, Francis decided that the Pope was not Catholic enough.|2x2
- The Pope hired him as a special assistant, which solved his forced retirement from the mill.|2x2
- He turned Peter and Lois's getaway car into an insult by taping his own sign to the back.|2x2
- He joined forces with Brian to sabotage Peter's church of the Fonz, then became its last follower.|4x18
- He died after a drunken Peter fell on him from a unicycle at Meg's birthday party.|5x10
- He came back as a ghost to talk Peter out of embracing Judaism.|8x2
- His death was the first event to contradict the future shown in the Untold Story movie.|5x10
- His last words, after Peter fell on him, were to call his son a fat, stinking drunk.|5x10
- His birthday gift to Meg was a cookie from his retirement home.|5x10
- He took Stewie to be baptized, and the holy water turned out to be tainted.|4x18
- Lois and Brian celebrated his death on the front lawn while Peter had his back turned.|5x10
- He whacked Brian with a Bible when Brian questioned his beliefs and made fun of them.|2x2
# thelma|Thelma Griffin|Thelma Griffin|Peter's mother, gambler, chain smoker|Florence Stanley; Phyllis Diller; Alex Borstein|2x2
> Her visits were so dreaded that the Griffins had a rocket-powered escape pod built into the house.
- Peter was conceived on a trip to Ireland, during a fling she kept quiet for more than 40 years.|5x10
- She went to Mexico to end her pregnancy and gave birth there instead, then fell in love with the baby.|6x6
- She never filed Peter's birth paperwork, which is how he ended up undocumented.|6x6
- She left Francis, took up with Tom Tucker, and then left Tom too.|5x2
- She supported a serious gambling habit in Las Vegas and used Peter's house to recover.|2x2
- She died of a stroke and asked to be buried with her cat Mittens, so Peter had the healthy cat put down.|12x12
- Her friend Evelyn responded to the loss by making a pass at Peter.|12x12
- Lois took her to a night for single people, and that is where she met the town's news anchor.|5x2
- Afraid of drawing attention to baby Peter at the border, she carried him home from Mexico and skipped the forms.|6x6
- She told young Peter never to talk to strangers, and because he listened he missed out on a giant haul of Halloween candy.|12x17
- She let her daughter Karen bully Peter for years and did nothing about it.|14x6
- She spent her last years at the Quahog Acres retirement village.|12x12
# mickey-mcfinnigan|Mickey McFinnigan|Mickey McFinnigan|Peter's biological father|Seth MacFarlane|5x10
> The most celebrated drunk in his Irish village, and the answer to most questions about Peter.
- He had no idea Peter existed until Peter came to Ireland as a grown man to find him.|5x10
- He refused to believe the claim until Peter beat him in a drinking contest.|5x10
- His companion is O'Brian, a talking sheep who serves as his version of Brian.|5x10
- He creates a puzzle: Peter's Griffin ancestors all look like Mickey, though they should not be related to Peter by blood.|
- His name came up again nine seasons after Peter found him.|14x2
- A later story calls Francis Peter's dad throughout, as if the trip to Ireland had never happened.|24x5
- He and Peter sang with the whole pub about how proud they were of each other.|5x10
- Their drinking contest was held at a pub called Wifey McBeaty's Tavern.|5x10
# karen-griffin|Karen Griffin|Karen Griffin|Peter's sister, pro wrestler|Kate McKinnon|14x6
> Peter's big sister wrestles for a living and practiced on him first.
- She is a professional wrestler who performs under the stage name Heavy Flo.|14x6
- She bullied Peter exactly the way he bullies Meg, and their parents let it happen.|14x6
- She shared his embarrassing secrets with his friends, including the stutter he gets when he is upset.|14x6
- Meg knocked her into a coma with a chair during a match, and Peter declined to help her recover.|14x6
- She normally spends Thanksgiving with her mother, and she wrote to Peter only because that was not possible.|14x6
- She flattened Peter in a friendly family football game and finished with her trademark wrestling move.|14x6
- Quagmire remembers a match that she wrestled right after September 11.|14x6
- Her hello to Peter is the same rude one that he once gave Meg.|14x6
- The hospital wanted to know Peter's blood type so that he could help her, and he would not let them check.|14x6
# carol-west|Carol West|Carol West (née Pewterschmidt)|Lois's much-married sister|Carol Kane; Julie Hagerty|3x11
> Her list of former last names takes longer to read than some of the marriages lasted.
- Mayor Adam West was at least her tenth husband, after a run of surnames from Johnson to Fong.|9x15
- Her eighth husband, Ted, left while she was pregnant, so Lois and Peter stepped in for the birth.|3x11
- Her baby son was never seen again after the episode he was born in, not even at family Thanksgiving.|3x11,10x6
- She was on her ninth honeymoon when the Griffins hid out in her Texas home.|5x15
- She cheated on Mayor West with a different mayor, and West fought to win her back.|11x12
- After West's death she suggested that Brian run for mayor.|17x20
- She is the only one of Carter and Barbara's children without red hair.|
- Her sister thought that she was rushing into marriage number ten, so she invited three of the old husbands to dinner as a warning.|9x15
- One of her former husbands is the cartoon dog Doggie Daddy.|9x15
- One look at her in the doorway with a glass of wine was enough to make Mayor West lower the drinking age.|14x14
- Peter reveals that he makes dirty phone calls to her when he is drunk.|2x20
- An old family photo shows her as a little girl riding a tricycle.|4x17
# patrick-pewterschmidt|Patrick Pewterschmidt|Patrick Pewterschmidt|Lois's secret brother|Robert Downey Jr.; Oliver Vaquer|4x17
> Lois was thrilled to get her long-lost brother released. The large men of Quahog were less thrilled.
- As a boy he caught his mother with Jackie Gleason, and the breakdown left him with a hatred of overweight men.|4x17
- After his release he became the Fat Guy Strangler, drawing many victims from an advocacy group for large people.|4x17
- He introduces everyone to his wife, Marian, who is imaginary.|4x17
- He nearly added Peter to his list of victims before being sent back to the institution.|4x17
- He was wrongly blamed for a second series of killings and helped Peter solve them before he slipped away.|10x16
- His voice changed between visits: Robert Downey Jr. played him first, then Oliver Vaquer.|4x17,10x16
- Lois was on the phone swearing that he was still locked up shortly before she found him in her own house.|10x16
- Joe turned to apologize for accusing him and found that he had already vanished.|10x16
- The place where his parents hid him is called the Brookfield Asylum.|4x17
# neil-goldman|Neil Goldman|Neil Goldman|School newspaper editor, Meg's admirer|Seth Green|2x14
> Head cheerleader of the Meg Griffin fan club, membership one, and a surprisingly smooth talker without dental work.
- Without his retainer he has a deep, velvety voice supplied by Seth MacFarlane.|2x19
- Sam Beckett of Quantum Leap is said to be trapped inside him until Meg falls in love with him.|3x8
- He printed Meg's one desperate kiss on T-shirts and distributed them to the whole school.|3x8
- He finally won a date with Meg and left partway through because he felt guilty about using Chris.|13x15
- He was named after one of the show's early writers.|
- He angrily threw money at his mother's memorial bench and told her to buy herself something in Hell.|16x4
- He dated a girl named Cicillia, who was charmed by his psoriasis.|4x8
- His parents signed Meg over to him by contract to settle a debt. He tore it up himself, because he only wanted her if she wanted him.|4x8
- Overcome with guilt, he stood on the Griffins' lawn with a boombox over his head to win back his friendship with Chris.|13x15
- He works the counter at his father's pharmacy, where he is also employee of the month.|4x8
- He talks with Chris about actor Seth Green at Meg's wedding. Green is the one doing his voice.|6x7
- He was in Meg's biology class and objected when the students were told to dissect a pig.|10x18
# connie-damico|Connie D'Amico|Connie D'Amico|Head cheerleader and bully|Fairuza Balk; Lisa Wilhoit|2x14
> The queen of the school keeps picking fights with the Griffins and keeps losing them.
- Her surname was changed from Resedes, reportedly because it was hard for Mila Kunis to say.|
- Peter, undercover as a teenager named Lando, publicly dumped her at a school dance.|2x14
- She took Chris on as a popularity project, and lost her own standing when he became the popular one.|7x13
- Meg came back from prison and settled their score with a sack full of soda cans.|8x11
- She had Lois as a music teacher, and Lois got her expelled.|18x10
- She faked her own death using a pig in a blonde wig and nearly got Lois blamed for it.|18x10
- She was back on a school trip later, so the expulsion apparently did not stick.|23x2
- She fell for a popular new boy named Zac Sawyer, who was really Stewie in disguise. His revenge for being mocked got her arrested.|6x8
- She captains a dodgeball team, picks everybody except Meg, and then lets all of them throw at her.|10x20
# kevin-swanson|Kevin Swanson|Kevin Swanson|Joe and Bonnie's son|Seth MacFarlane; Scott Grimes|1x5
> The boy next door vanished from the show, was declared dead in passing, and then walked in on Thanksgiving.
- Joe announced that he had died in Iraq in one flat sentence, long after viewers had last seen him.|7x13
- He came home alive and admitted that he had faked his death and deserted.|10x6
- Joe began to arrest him, then relented after being reminded of a thief he had once let go.|10x6
- He lived with a foster family for a time because of how Joe reacted to losing a contest to him.|3x5
- He accidentally ended one of Joe's brief recoveries by crashing into him.|3x5
- He has PTSD, and his friends from the service were killed, which made his welcome-home birthday a grim one.|10x23
- He was Meg's early crush, and years later their one real date let her enjoy being the one who did the dumping.|2x3,17x6
- He told the Thanksgiving table that a bomb hidden in a turkey had wiped out his unit. His up-to-date T-shirt and movie opinions gave him away.|10x6
- Just as that dinner winds down, a second Kevin walks in and calls the first one a fake. Peter says there is no time for it.|10x6
- He worked at the Quahog Mini-Mart and was there when Peter turned up naked, which mortified Meg.|2x12
- According to Chris, he spends a lot of time at the bus stop but never gets on a bus.|10x23
- He shares a bedroom with his baby sister, Susie, and tells her grim war stories at night.|11x5
- He washed cars next to Brian at the charity car wash in Joe's Special People's Games story.|3x15
- He is 25 by the time the guys go after the man who shot his father, according to Quagmire.|11x5
# susie-swanson|Susie Swanson|Susie Swanson|Joe and Bonnie's baby|Patrick Stewart (inner thoughts)|7x7
> She took about a decade to arrive and has been narrating in a distinguished baritone ever since.
- Only once before birth did she visibly move, and she used the occasion to kick Peter.|3x7
- Stewie fell hard for her at birth, sang to her, and moved on by the end of the episode.|7x7
- She beat up Stewie with a Barbie doll while she was still a newborn.|7x13
- She was more than two seasons old before she met her brother Kevin, who had been reported killed in Iraq.|10x6
- She officially turned one at a party overshadowed by a feud between Lois and Donna.|12x20
- Her hair is usually blonde, but in one episode it is black like her mother's.|21x4
- Seeing her with Joe and Bonnie is what made Stewie decide that he and Brian needed a baby.|13x12
- Patrick Stewart speaks her thoughts, and she once stopped to introduce him.|9x12,11x5
- Her parents entered her for a peanut butter commercial, and Stewie got the part.|14x11
- Joe asked Peter to be her godfather at an Italian restaurant, and Peter took the job the wrong way.|19x5
- The song Stewie sang to win her over was Bryan Adams's big ballad from Robin Hood: Prince of Thieves.|7x7
# jillian|Jillian Russell-Wilcox|Jillian Russell-Wilcox (née Russell)|Brian's longest relationship|Drew Barrymore|5x5
> Cheerful, kind, and unburdened by facts. Losing her may be the biggest mistake Brian ever made.
- She thought Rhode Island's capital was Rhode Island City and that Hitler was still alive.|5x5
- She is one of the few adults who holds normal conversations with Stewie.|
- Stewie secretly paid the rent while she and Brian lived together, and the truth helped end it.|6x2
- After the breakup she dated Mayor West, who moved into her old apartment.|6x2
- Both of her parents were dead by her wedding, so Peter walked her down the aisle and also worked as DJ.|7x14
- Her husband, Derek, was murdered at James Woods's mansion while trying to call for help.|9x1
- She was pregnant when she was widowed, but only the extended version of the episode says so.|9x1
- She later went to work as a barista, and Brian still follows her on Instagram.|16x4,21x4
- She once took a box of Junior Mints for an iPod, the music player everybody had at the time.|7x14
- She thought James Woods was a real shark, because he starred in a TV series called Shark.|9x1
- In the big Christmas song she asks for colored eggs, because she has mixed it up with Easter.|9x7
- She was sad about lemonade because she believed that the lemons had to be killed to make it.|5x5
- Quagmire took her out only to get back at Brian for dating Cheryl Tiegs. Both women walked out during a shared dinner.|9x14
# rupert|Rupert|Jerry Suarez|Stewie's teddy bear|David Boat; Derek Jacobi|1x7
> Confidant, accomplice, wedding officiant, and occasionally a concealed weapon. He is also, technically, a toy.
- Chris owned him first and called him Skippy, and Brian suspects he belonged to Peter before that.|19x2
- He came to life with the goal of killing Brian and said his real name is Jerry.|23x0
- Stewie's preschool teacher lets him sign as Griffin-Suarez to honor their bond.|20x8
- Brian destroyed him out of jealousy, then helped Stewie carry the ashes up a mountain in Vermont.|16x11
- He conducted the ceremony when Stewie married fellow toddler Olivia Fuller.|5x7
- A teleporter accident once fused him with Stewie into a single creature.|4x8
- He tells the other stuffed animals that he is not what Stewie imagines him to be.|13x7
- He was subject to a manufacturer's recall, and Stewie launched a full rescue mission.|11x18
- Fans of MEBR blew him up along with Stewie's big wheel, and Brian later stitched him back together.|21x8
- Stewie shot him in the head out of mercy after seeing the giant robot on a Queen album cover.|10x16
- A strange Rottweiler tore him to shreds, and Lois sewed him back together.|5x1
- Sheldon the turtle pulled off his head and left it in a box for Stewie to find.|11x6
- Brian once ate one of his legs in the middle of an argument with Stewie about the economy.|4x30
- In the Springfield courtroom, he sits near Bobo, the teddy bear that belongs to Mr. Burns.|13x1
- Stewie builds a snowman of him with a teddy bear's head and a bodybuilder's muscles.|9x7
# principal-shepherd|Principal Shepherd|John Shepherd|High school principal|Seth MacFarlane; Gary Cole|2x14
> He runs the school with a firm hand and his personal life with no hands at all.
- He has been divorced three times, from Lorraine, Fiona, and Felicia.|15x18,16x8,21x14
- Brian spied on him and became convinced that he had murdered his wife Fiona.|16x8
- The leaking bag Brian saw was full of food taken from the school cafeteria.|16x8
- He approved Peter's plan to pose as a student and break up a toad-licking craze.|2x14
- He expelled Chris for being the least intelligent student in the building.|5x16
- He lost Elle Hitler to Dr. Hartman's bank account and was paired with Hartman's mother instead.|20x7
- He keeps dolls in his apartment, which gave Stewie a place to hide during a break-in.|16x8
- He insulted Chris's weight over the school loudspeaker because he thought he was talking to a smart speaker, and it cost him his job.|18x20
- Living on the Griffins' couch, he slowly turned their house into a school and gave the whole family detention in the basement.|18x20
- He tricked Peter with a word game and gave himself a point on the board. Chris later used the same trick to get back into school.|17x6
- He looks muscular after buying new gym equipment, and he insists that it has nothing to do with his divorce.|13x15
- He serves on the PTA board with the Performance Artist, and he is the one who reveals that the man's name is Bruce.|5x16
- He came to the mayoral debate and asked Lois what she would do about crime.|5x17
- He fired Lois from teaching sex education and brought in a speaker who preached abstinence.|5x6
# angela|Angela|Angela|Peter's boss at the brewery|Carrie Fisher|4x13
> She ran the shipping department, disliked Peter on sight, and rehired him anyway.
- She had not dated anyone in 10 years when Peter found out how lonely she was.|8x14
- Peter organized a cockfight in her living room because he had heard she liked animals.|4x16
- He saved her life when he found her in her running car, one of the few kind things in their history.|8x14
- She promoted Peter to forklift driver and then fired him after he tried to drink a whole vat of beer.|12x9
- She agreed to rehire him after he gave her coupons good for one rehire and one hug.|12x9
- She was the ring girl at Lois's title fight and scolded the audience for booing.|9x5
- Peter's eulogy says she died because she went swimming too soon after a meal.|17x9
- She liked Chris's work so much that she gave him Peter's job for good.|9x13
- While Peter was out of work, she filled his position with a studio audience.|12x9
- She knew all along that the 1920s millionaire courting her was Peter in a costume.|8x14
# horace|Horace|Horace|Original Drunken Clam bartender|John G. Brennan|2x18
> For decades he poured the beer, absorbed the damage, and threatened to sell the place.
- He sold the bar after a hurricane and moved to Florida, where an alligator laid eggs inside him.|3x4
- He bought the Clam back after its British owner was arrested for burning it down.|3x4
- He lost a testicle in a knife fight with his own mother.|3x4
- Peter, blind at the time, pulled him out of a fire that God had started by accident.|4x3
- When he fell off a ladder and Death came to check on him, Peter used the visit to travel back to 1984.|5x18
- He was killed by a ball that Jerome hit, leaving the bar facing foreclosure.|11x19
- Jerome hit the ball right back at him while he was pitching for a strikeout.|11x19
- He owned a karaoke machine and had forgotten about it. It was in his storage room until Peter and the guys dragged it out and saved the bar.|4x4
- The New Yorkers who came to see the leaves shot him, then took his kegs and the remote for his TV.|3x7
- He gave Peter the cardboard cutout of Kathy Ireland that Peter then had an affair with.|8x2
# opie|Opie|Opie|Shipping department star employee|Mark Hentemann|4x13
> Nobody knows what he is saying or what he does, but management loves it.
- He has been employee of the month at least 20 times and was promoted over Peter.|
- He speaks perfectly normally when he is sober, which hints at what has been garbling his words.|14x14
- He was fired and replaced by Stella, a deaf woman, but was eventually back at work.|10x11,17x9
- He has children, and he plays Santa for them on Christmas while pretending to know nothing about it.|16x9
- He joined his fellow workers in standing up for Peter at the brewery.|20x8
- His voice, Mark Hentemann, also wrote the episode that introduced him.|4x13
- The Decepticon Soundwave once held his job at the brewery.|4x16
- He beat Peter for Employee of the Month, although nobody could understand a word he said.|4x16
- He spent an episode dressed as Quagmire, when Brian had the neighbors trade looks to confuse Stewie.|14x15
# fouad|Fouad|Fouad|Brewery worker and student of irony|Mike Henry|5x7
> No joke is complete until he has laughed loudly and explained why it worked.
- He first appeared because Peter credited him with explaining sarcasm.|5x7
- Peter suspected him of being in the country illegally, shortly before learning that he himself was.|6x6
- He swapped bodies with a studio ostrich when Stewie's machine scrambled the town.|16x17
- He was gone long enough that Brian was surprised to hear he still lived in Quahog.|21x10
- Early drawings gave him a beard.|5x7
- He is the officer waiting in the prison block in the show's first Star Wars special.|6x1
- Stewie once dreamed of him sitting on a bench for characters the show had stopped using.|14x15
- When Brian's Chewbacca asks for a cell near the pool, he laughs and explains that prisons do not have pools.|6x1
- He was in the audience when Peter premiered his first movie.|5x7
# carl|Carl|Carl|Mini-Mart manager and film buff|H. Jon Benjamin|4x23
> He can tell you the running time of anything and the price of nothing.
- His film knowledge came from years of drinking on the couch and watching movies.|9x10
- He cannot read, which he tried to hide while serving on the jury in Mayor West's trial.|11x16
- He hired both Meg and Chris, but fired Meg because they never got along.|6x2
- He gave Peter free gas in order to avoid a lawsuit.|7x4
- He once did impressions of Bob Belcher and Sterling Archer, who share his voice actor.|14x3
- He helped Brian use a fake lottery ticket to frighten Stewie with a Queen album cover.|10x16
- He has a second job behind the counter of an adult bookstore.|18x7
- He thanked Brian for letting him be Yoda.|10x16
- He shares a bus bench with Consuela as Stewie goes by, hanging under Brian's car.|10x22
- He was a guest at James Woods's mansion, but nobody ever explains what he had against Woods.|9x1
# jake-tucker|Jake Tucker|Jake Tucker|Tom Tucker's upside-down son|Seth MacFarlane|1x7
> His face is the wrong way up, and he has more important trouble to cause.
- Toxic waste in Lake Quahog briefly turned his face the right way up.|5x17
- Brian and Stewie planted drugs on him, and he was sentenced to 200 hours of community service.|4x1
- He plays piano, and he auditioned to be the organist at the local church.|5x15
- He inherited the Evil Monkey from Chris's closet, though it was never actually evil.|8x5
- His colonial counterpart was beheaded, and the head landed so that the face finally looked normal.|7x16
- His upside-down face is not his only problem: he also has no bottom.|3x14
- He tried out for a preschool TV show at 15, far too old for the part.|8x13
- His vodka got Chris in trouble at a school dance, and his father refused to believe that he had done anything wrong.|4x1
- Meg wanted a date to make Neil jealous and had to settle for him. He only came for the presents.|4x8
- He took up with Cicillia, Neil's old girlfriend, once Neil and Meg became a couple.|4x8
# jasper|Jasper|Jasper|Brian's cousin, dance instructor|Seth MacFarlane|2x18
> Brian's Los Angeles cousin lives for dancing and never misses the opportunity for a one-liner.
- He taught dance at Club Med and lent Brian his Los Angeles apartment.|3x2
- Peter once brought him home to be the family's new dog.|2x18
- He told the Griffins about Brian's secret film career so they would come and support him.|3x2
- He married Ricardo in the Griffins' backyard after Brian forced the mayor to drop a ban on same-sex marriage.|4x25
- He sang the party hit "Hot Hot Hot" at Club Med.|3x1
- His top is pale green the first time we see him and pink the next.|2x18,3x2
- Brian stayed with him in Los Angeles while he looked for work.|3x2
- He was one of the mourners when Brian was hit by a car and died.|12x6
- Brian gave him away at his wedding, which was held in the Griffins' own yard.|4x25
- He chatted with Brian over video about the hit play that Brian had written.|11x10
# ricardo|Ricardo|Ricardo|Jasper's husband||3x2
> A quiet man whose wedding turned into a citywide political crisis.
- He is from the Philippines and met Jasper through Club Med.|3x2
- His wedding nearly fell through when Mayor West tried to ban same-sex marriage to distract from a scandal.|4x25
- He and Jasper returned to Quahog together to attend Brian's funeral.|12x6
- He and Jasper are on screen for just a few frames while Stewie rides through a pride parade.|4x14
- In a scene cut from his wedding, he asks Stewie what is going on, and Stewie replies in Tagalog.|4x25
- Lois was against his wedding at first. A visit to her unhappily married parents changed her mind, and she came to wish him well.|4x25
- Mayor West, who had tried to stop the wedding, ended up performing it.|4x25
# bertram|Bertram|Bertram|Stewie's half brother and rival|Wallace Shawn|3x11
> The only baby in Quahog as dangerous as Stewie, and he has the head to prove they are related.
- He debuted before he was even conceived, fighting Stewie as a sperm cell in a microscopic space battle.|3x11
- He was born to a gym teacher and her partner after a mix-up at Peter's sperm bank.|4x22
- He fought Stewie for control of the playground, lost, and fled.|4x22
- He went back to the Renaissance and killed Leonardo da Vinci in order to erase Stewie from history.|9x16
- Stewie killed him with a crossbow and then had to repair the timeline himself.|9x16
- The producers debated whether to bring him back at all, since he had been gone for several years.|4x22
- He and Stewie found out that they both dislike the actor Jason Patric.|3x11
- He and Stewie sang a love duet together just to make Peter cry.|3x11
- Stewie knew his name the moment they met on the playground, and nobody had told him.|4x22
# vinny|Vinny|Vinny|Brian's temporary replacement|Tony Sirico|12x6
> He had a short stay, a wise-guy attitude, and a surprisingly good heart.
- The Griffins bought him from a local pet shop after Brian was killed.|12x6
- He claims to be one-sixteenth cat, an odd boast for a dog.|12x6
- Stewie warmed to him only after learning that Vinny had also just lost someone.|12x6
- He took Brian's place in the opening titles for a short time.|12x7
- He helped Stewie save Brian, knowing it meant that he would never have met the family.|12x8
- He resurfaced later when Olivia needed a singing dog for her act.|15x1
- He is an Italian greyhound.|12x6
- He keeps calling his mother to tell her how things are going at the Griffins'.|12x6
- He tried to cheer Stewie up by acting like a brainy writer, and it did not help.|12x8
- He flattered a younger Stewie into taking off his backpack, which held the time device.|12x8
- He won Peter over at the pet shop by offering to fetch an iPhone that "fell off a truck" instead of a stick.|12x6
# new-brian|New Brian|New Brian|The dog who was too perfect|John Viener|7x5
> Polite, musical, helpful, and dead by the end of the episode.
- Peter brought him home because he thought the original Brian was getting old.|7x5
- He played the flute every morning, tutored Chris, and wrote Peter a novelty song.|7x5
- Brian moved out because of him and stayed first with Cleveland and then with Quagmire.|7x5
- Stewie killed him over his treatment of Rupert and forged a suicide note.|7x5
- He was first drawn as a golden retriever, but the color changed so that he would stand out in the yellow kitchen.|7x5
- He sang "Summer Nights" from Grease as a duet with Lois.|7x5
- He borrowed Brian's old line about a dry martini and changed it to ask for hugs.|7x5
- The novelty song that he wrote to win Peter over was called "I Like Farts."|7x5
- He had a favor for everybody in the family. For Meg, it was some deodorant.|7x5
# nate-griffin|Nate Griffin|Nathaniel Griffin|Peter's ancestor||3x14
> Peter found him in the library records, and nothing about the family tree was simple after that.
- He was enslaved by the Pewterschmidts, and Peter collected reparations for it from Carter.|3x14
- Peter spent that money on his own copy of the Pee-wee's Playhouse set at home.|3x14
- He eloped with a Pewterschmidt daughter, so the two families were joined long before Peter and Lois.|4x27
- He founded the Department of Motor Vehicles for the specific purpose of annoying white people.|4x27
- His original name is said to have been Richard Bachman, and he picked Nate Griffin as his American name.|
- He appeared to Peter in a bathroom mirror to give him advice.|3x14
- Peter found out about him from a photograph.|3x14
- He and his wife had three children who look just like Meg, Chris, and Stewie.|4x27
# buzz-killington|Buzz Killington|Buzz Killington|Victorian party guest|Danny Smith|5x5
> He was the life of the party in the late 1800s, and he has the etchings to prove it.
- He stopped a drinking party cold by asking everyone to sit down and look at etchings.|5x5
- He auditioned to fill Joe's place in the group when Joe got his legs back.|6x3
- Stewie used him as an insult when describing New Brian.|7x5
- He holds third place on Quahog's comedy leaderboard, against all available evidence.|23x4
- Drew Barrymore named his debut as her favorite cutaway in the episode.|5x5
- On his third visit he bothered Stewie, not Peter, for a change.|7x5
- Peter compared Lois to him when she spoiled the mood, and that is how he came into the show.|5x5
# pearl-burton|Pearl Burton|Pearl Burton|Retired jingle singer|Alex Borstein|3x17
> A great voice that the world only wanted to hear selling things.
- She sang opera at Carnegie Hall, where the audience drowned her out with requests for her commercials.|3x17
- She hid from the world for decades, and most people assumed she was dead.|3x17
- Brian met her through community service that followed his drunk driving arrest, and fell in love with her.|3x17
- He finally persuaded her to go outside, where she was hit by a truck.|3x17
- Before she died, he used a virtual reality helmet to show her the life they could have had.|3x17
- Her big concert at Carnegie Hall was in 1961.|3x17
- She took a bath every evening while Paul Harvey was on the radio, and Brian had to warm up the water during the commercials.|3x17
- She insulted Brian for weeks before he finally yelled back and walked out.|3x17
- Brian found out who she used to be from a TV documentary about scandals, then ran back to her house.|3x17
- She sails on the cruise ship of dead characters in Peter's coma, 15 seasons after the truck hit her.|18x17
# randy-fulcher|Randy Fulcher|Randy Fulcher|Peter's childhood bully|Chris Cox|5x11
> The terror of Peter's school days grew up to work in insurance.
- He made a habit of pulling Peter's pants down in public, or yanking them up when that was worse.|5x11
- Peter hunted him down for revenge as an adult and found that he has multiple sclerosis.|5x11
- Chris knocked Peter down to protect him, which taught Peter that he had become the bully.|5x11
- Peter planned to push him around the way Dick Cheney once treated shoppers as a Walmart greeter.|5x11
- Peter turned into a bully himself first. Lois told him that he had become Randy Fulcher, and that is what sent him looking.|5x11
- Peter meant to beat him up even after learning how sick he was.|5x11
- When Peter heard that he had MS, he took the letters to stand for something about a monkey.|5x11
- Peter and Chris caught up with him outside his insurance office.|5x11
# quagmires-kids|Quagmire's Kids|Anna Lee, the Madrid son, and others|Quagmire's far-flung children|Seth MacFarlane (Madrid son)|4x11
> Nobody has a complete count, but the chin is a reliable clue.
- One grown son lives in Madrid, with a ponytail, a mustache, and his father's catchphrase.|4x11
- The Madrid son is awkward, since Quagmire had said he had never been with a Spanish woman.|2x4,4x11
- At least three look-alikes attend the same elementary school, and each one called him Dad when he walked in.|7x6
- A baby named Anna Lee was left on his doorstep, and he gave her up so that she could have a better home.|8x6
- One of his supposed children is a giraffe with his face, though he denies being the father.|10x21
- Courtney is the grown daughter he met at a prom, and she came to live with him.|17x15
- Quagmire went to take Anna Lee back from her new parents. Then he saw how happy she was, said a quiet goodbye, and left her there.|8x6
- Quagmire last went to Atlantic City about 20 years ago. Twin dancers with his face now work at a club there.|11x5
- His look-alike in the Spanish class calls him "Papa?" instead of "Daddy?"|7x6
- The giraffe's first word was "Giraffiidy," and Quagmire used it as proof that the baby was not his.|10x21
- When Quagmire posed as Peter's father at school, the teacher said that he looked a lot like a boy in her class.|7x6
# sheila|Sheila|Sheila|Cutaway character||11x7
> One cutaway, one scandal, and a surprising role in the history of publishing.
- Her husband accused her of cheating and invented the printing press so that he could tell everyone.|11x7
- It took him six months to build, and then he discovered that nobody in town could read.|11x7
- Stewie brings up her story while thinking about Meg's fixation on a classmate.|11x7
- Stewie thought that Meg was as fixated on her crush, Kent, as Sheila's husband was on his machine.|11x7
- Her husband built a machine that changed the world just to spread gossip about her.|11x7
- She is a cautionary tale about obsession, told in the same episode where Meg nearly drugs her brother to please a boy.|11x7
# mayor-west|Mayor West|Adam West|Longtime mayor of Quahog|Adam West|2x12
> The show's fictional mayor governed by instinct, and his instincts were mostly about taffy, zombies, and missing water.
- He spent $100,000 of public money hunting for whoever was stealing his water, which was simply going down the drain.|2x19
- He proposed a ban on same-sex marriage to distract voters from a costly gold statue of a cereal mascot.|4x25
- He sent most of the police force to Colombia to rescue a character from a movie.|5x8
- He had graves sealed with cement because he believes the dead might climb back out.|4x21
- He turned out to be a KGB sleeper agent, activated by a remark about a quiet Italian family.|8x3
- He keeps a board game, a life raft, and a magazine stored inside his stomach.|
- He says his body is 95 percent helium, and nobody has run a test to argue the point.|8x1
- Jumping into toxic waste to gain superpowers gave him lymphoma instead, in a what-if story.|3x21
- He married Lois's sister Carol, which made him Peter's brother-in-law as well as his mayor.|9x15
- He stood trial for murdering an aide and was acquitted after Brian talked the jury around one by one.|11x16
- The town renamed its high school for him after his death, dropping the name of James Woods.|17x20
- Peter later caught his ghost with a proton pack and planned to hold it until the city found a new mayor.|18x5
# evil-monkey|Evil Monkey|The Evil Monkey|Former resident of Chris's closet|Danny Smith|2x15
> The most feared pointing finger in Quahog belonged to a heartbroken house guest with a mineral deficiency.
- He moved into the closet after he found his wife with another monkey, then lost his job and his home.|3x15,8x5
- His trembling arm comes from a copper deficiency, and his menacing scowl is only his thinking face.|8x5
- He points at people because he is trying to start a conversation.|8x5
- He spent a stretch as a Jehovah's Witness, complete with reading material.|5x17
- Brian's son Dylan beat him up, which finally let Chris see the inside of his own closet.|6x11
- When the Griffins were away, he relaxed on Chris's bed with headphones and classic rock.|4x10
- He helped repair the bond between Chris and Peter, then left to try the same with Tom and Jake Tucker.|8x5
- He has regional counterparts, including one in Asiantown and another in Iraq.|4x9,5x4
- Danny Smith wanted his real name to be Gunnar, but the other writers could not take it seriously.|
- He popped out to scare Chris one night, found Herbert asleep in the room instead, and slowly shut the door again.|6x10
- Chris's heavy metal band once performed a whole song about him.|5x4
- He came back to join the other animals of the show in singing a cowboy song from Three Amigos.|19x7
# consuela|Consuela|Consuela|Maid and union leader|Mike Henry|6x3
> She came to Quahog in a throwaway joke, asked for more Lemon Pledge, and never left.
- She was introduced as the head of a maids' union with one firm demand about cleaning supplies.|6x3
- She has worked for Superman, answering the door at the Fortress of Solitude.|6x5
- The Griffins hired her, could not get her to leave, and finally left her unconscious on Joe's porch.|8x8
- She visited her son Rodrigo in prison and cleaned the glass between them before she went.|8x11
- She tried to keep Stewie as her own child, calling him Ernesto, until he shot her in the foot.|10x4
- She also kept house for Penelope, where her duties included dusting a room full of weapons.|10x19
- She has a husband named Juan, and they spent one Valentine's Day together at the Mexican border.|11x12
- She turned out to be a curling asset, helping Mexico defeat Canada.|11x17
- She once went out with Quagmire, who took her to the Quahog Playhouse.|11x10
- Mike Henry based her on a maid who had once worked for him.|
- Her nephew Mikey sells light-up yo-yos, and Peter could not wait to buy one.|8x8
- When the Griffins were lost in space, she had their whole house moved to her own neighborhood.|11x9
- She was the maid at James Woods's mansion on the night of the murders.|9x1
- She broke a missile while dusting for Penelope and insisted that it was already broken.|10x19
# death|Death|Death|The Grim Reaper|Norm Macdonald; Adam Carolla|2x6
> He collects the souls of the living, then goes home to his mother.
- He sprained his ankle chasing Peter and recovered on the Griffins' couch while Peter filled in for him.|2x6
- While he was off duty, nobody on Earth could die.|2x6
- He uses his own eye socket as a bottle opener.|2x20
- He finally got a date with a pet store clerk named Amy, found her tiresome, and ended it with a touch.|3x6
- He handles only humans. Dogs are collected by a dog of his own.|3x9
- He let Peter revisit 1984, which nearly erased the Griffins' marriage.|5x18
- He died in a car accident that Carter caused, and a higher authority named Superdeath came for him.|10x9
- He was then reborn as a girl in China, but returned to his old job almost at once.|10x9
- He personally told Cleveland that his spinoff had been canceled.|12x13
- He was first cast as the Emperor in the Star Wars specials before Carter replaced him.|
- He left a frat house after a few beers and backed straight into a police car.|2x20
- He showed Peter what life would be like without alcohol, then told him simply to drink responsibly.|9x10
- As a teenager he wore a pro-smoking T-shirt, and young Peter laughed in his face on a dare from young Quagmire.|3x21
- Stray soccer balls once broke off his whole lower leg. He was walking on it again soon after.|3x6
# giant-chicken|Ernie the Giant Chicken|Ernie|Peter's archenemy|Danny Smith|2x3
> A family man, a sore loser, and the cause of more property damage than any storm in Rhode Island.
- He and Peter once forgot why they were fighting and went out to dinner, then came to blows over the check.|5x16
- His wife is named Nicole, and she supplied his first name at that dinner.|5x16
- Nicole later left him for a larger chicken, though they seem to have reunited since.|19x10,23x5
- One battle landed on Stewie's time pad and carried on through several periods of history.|10x23
- Another fight plays entirely in reverse because time itself was running backward.|11x4
- Peter revived him from his hospital deathbed because life without the feud felt empty.|19x10
- He is on friendly terms with Lois, which bothers both Peter and Nicole.|16x4
- He has survived a propeller, a rocket engine, and a shotgun blast to the head.|4x3,10x23,19x13
- Meg dated his son Nugget, then killed Ernie when he made her choose between the two families.|23x5
- Producer Alec Sulkin has said that this death is permanent, after years of false endings.|
- One planned death was dropped years earlier because the staff wanted him available for a movie.|
- Dr. Hartman says he once tried to clone a chicken and got a large, angry, man-sized one. He never connects it to Ernie.|9x8
- He hit Peter with a run of yard tools and kitchenware, and each blow switched Peter's memory on or off. Luckily it was an odd number.|8x10
- In the 1980s a friend calmed him down after Peter punched him, saying he would probably never see that guy again.|5x18
# james-woods|James Woods|James Woods|Recurring villain, as a fictional version of the actor|James Woods|4x11
> The show's invented version of the actor is a clingy friend, an identity thief, and very easy to catch with candy.
- He became Peter's best friend while Brian was busy with a girlfriend, and he took the breakup badly.|4x11
- Peter and Brian caught him in a crate with a trail of candy and had him shipped to a secret warehouse.|4x11
- He came back, stole Peter's identity, and took over his house and family.|6x9
- The very same candy trick worked on him a second time.|6x9
- He turned Brian's serious television drama into a sitcom with a chimpanzee co-star.|8x15
- He invited the people he had wronged to his mansion to apologize, and was murdered there.|9x1
- A Hollywood hospital brought him back to life because celebrities get better medical care.|10x13
- A patch of woodland near Quahog was named after him, as was the high school until it was renamed.|4x17,17x20
- His chimp co-star is named Mr. Nubbins, and he wanted the two of them to make a buddy cop drama next.|8x15
- Diane Simmons had his girlfriend Priscilla lead him to religion, all to set up the dinner party where he was killed.|9x1
- He hosts an episode that pretends Family Guy is a live-action sitcom and goes behind the scenes.|15x4
- His Springfield counterpart, the one who once ran the Kwik-E-Mart, met him in the crossover.|13x1
# jesus|Jesus|Jesus|Occasional visitor to Quahog|Seth MacFarlane; Alec Sulkin|1x3
> The show's comic version is easygoing, a little weary of fame, and hard to recognize at the mall.
- He was living quietly as a record store clerk when Peter recognized him.|7x2
- Going public made him an instant celebrity, and the pressure led him to return to a private life.|7x2
- He visited the Griffins to settle a family argument over religion and reminded them that he is Jewish.|8x2
- He drives a Cadillac Escalade, which has come in handy for a quick exit from the Drunken Clam.|4x3
- Peter once thanked him for a favor he had not done, and Vishnu politely let it go.|3x13
- He celebrated a birthday on the town with Peter and the guys after they met at the mall.|13x6
- He is noticeably short, since people in his time were smaller on average.|5x1
- His lonely act at Christmas is a trick that he pulls on somebody every year. Lois fell for it, and Peter got a massage chair out of the deal.|13x6
- Brian went back in time and learned that he would rather do comedy than miracles.|22x15
- After a fight with Joseph he phoned God and asked to move in. God was in bed with a girlfriend named Janet and said it was a bad time.|4x16
- He played for the jocks in a dodgeball game against the meek.|8x13
- If he had given up, one gag says, he would be slumped in a chair yelling about why the ironing board is still out.|4x23
- His birthday gets read out with those of the Pawtucket Brewery workers born in December.|20x8
- He has a son named Billy, and he answers the boy's complaint about bullies with sarcasm.|15x8
# god|God|God|Creator, as played for satire|Seth MacFarlane|1x1
> The show's version of the Almighty has limitless power and a very ordinary set of distractions.
- He accidentally burned down the Drunken Clam by using lightning to light a woman's cigarette.|4x3
- He nearly granted Meg's melodramatic wish to be struck down, but a phone call interrupted him.|2x12
- He relayed a request from Conway Twitty that Peter stop using his performances as a gag.|12x13
- He missed an emergency alert because he was watching Family Guy on his phone.|16x18
- In Peter's telling of history, the universe began with a borrowed cigarette lighter and a rude prank.|4x27
- The Parents Television Council repeatedly criticized the show for how it portrays him.|
- He sent biblical plagues to the Griffin house when Peter let people worship him, and sent them again as soon as Peter bragged.|2x9
- He made the Patriots lose because their coach never smiles, and offered to stop if Peter and the guys could change that.|12x13
- Peter met him in an elevator and complained that it was slow, not knowing that the stranger was choosing which way he would go.|16x20
# greased-up-deaf-guy|Greased-up Deaf Guy|Greased-up Deaf Guy|Uncatchable local legend|Mike Henry|3x1
> Many have chased him, few have touched him, and nobody has held on.
- He made his debut as a contest at the toy factory picnic, where employees tried to catch him.|3x1
- He says he used to be a lawyer before his current line of work.|4x1
- On his way to a meeting, a grease truck exploded and cost him his suit and his hearing.|11x4
- He supplied the drugs that Brian and Stewie used to frame Jake Tucker.|4x1
- Mike Henry named him Jay at a live show, after a fan who had asked, but the series never made it official.|
- He closed the show's comeback episode by telling America how good it was to be back.|4x1
- Stewie once used him to distract Brian.|4x29
- He was one of the 25 people Peter said hello to on a game show, last on the list.|9x8
- Mort chased him out of the pharmacy with a broom while he bragged that he could not be caught.|4x10
- He shows up in the opening that copies the Law & Order titles.|4x2
- He was booked for a talk show segment at the end of an episode, but time ran out before he could come on.|15x5
# ida-davis|Ida Davis|Ida Davis|Quagmire's parent, decorated Navy veteran|Seth MacFarlane|8x18
> A Vietnam War pilot who came to Quahog to be honored and to begin living openly as herself.
- She came to town for a military honor and told her son that she is a woman and planned to transition.|8x18
- Glenn struggled with the news at first but chose to support her.|8x18
- She met Brian at a hotel after an argument with Glenn, and their night together enraged her son.|8x18
- She disagreed with Brian about Kevin Swanson's desertion, saying that leaving fellow soldiers was the unforgivable part.|10x6
- A piece of stationery from that hotel helped clear Mayor West of murder.|11x16
- She grew up in Football, Texas, and says she spent 61 unhappy years before her transition.|17x13
- She has Crohn's disease, which she mentioned while helping Glenn through a medical emergency.|16x19
- The look of actor Paul Bettany influenced the way she was designed.|
- Peter and Joe first met her dancing to "These Boots Are Made for Walkin'," and only Glenn saw nothing unusual in it.|8x18
- She joined the search for Glenn when he was kidnapped by Sonja, a woman with even wilder tastes than his.|12x3
- She was one of the exes whom Stewie brought together to explain why Brian fails at love.|11x12
# brenda-quagmire|Brenda Quagmire|Brenda Quagmire|Quagmire's younger sister|Nana Visitor; Kaitlin Olson|8x7
> Her story is one of the few that Quahog plays almost entirely straight.
- She woke her brother from a coma-like state by singing him a nursery rhyme from their childhood.|10x3
- Lois tried to talk her into leaving her abusive boyfriend Jeff after noticing a black eye.|10x3
- Her brother's plea at an intervention nearly persuaded her, until Jeff arrived.|10x3
- She announced that she was pregnant and engaged to Jeff shortly before his death.|10x3
- She appears among the dead in Peter's coma dream, even though she is still alive.|18x17
- Lois got nowhere when she asked her for the truth about Jeff.|10x3
- Joe agreed to help get rid of Jeff only after he saw him hit her for changing the channel.|10x3
- Nobody told her what really happened to Jeff. She was given a forged letter saying that he had left her.|10x3
- Brian made Quagmire furious by taking her for one of his dates.|8x7
# muriel-goldman|Muriel Goldman|Muriel Goldman|Pharmacist's wife|Nicole Sullivan|3x8
> She kept the pharmacy profitable by methods that did not survive her.
- She met Mort through a dating service, and both of them had their first kiss at age 14.|3x8
- She and Mort liked to play a Hotel California record over old movies to see whether the two lined up.|3x19
- James Woods had talked her into selling him drugs, so she was briefly the main suspect at his mansion.|9x1
- She was cleared when she was found dead, having caught Diane Simmons planting evidence.|9x1
- Her gravestone gives her years as 1968 to 2010, making her 42.|16x17
- Mort's new wife still uses the streaming password that belonged to Muriel's uncle.|19x14
- She and Mort liked to play Eagles records along with old movies to see if they matched.|3x19
- She and Mort walked into the mansion arguing about cheeseburgers.|9x1
- There is a park bench in her memory, and Neil still talks back to it.|16x4
# cleveland-jr|Cleveland Jr.|Cleveland Orenthal Brown Jr.|Cleveland and Loretta's son|Mike Henry; Kevin Michael Richardson|2x5
> He left Quahog as a tiny blur of energy and came back as a different person, possibly literally.
- He began as a small, hyperactive boy who talked fast, then returned from the spinoff large, calm, and deep-voiced.|
- A scene cut before broadcast blamed his change in size on Ritalin.|
- A spinoff episode claimed he is a secret agent who killed the original boy and took his place.|
- Peter shot him by mistake while he was climbing through a window of his own house.|14x9
- He accepted Peter's apology, then threatened him in private and laughed, leaving Peter unsure if he meant it.|14x9
- He is married to a woman named Cecilia, according to family listings.|
- As a boy he was a golf prodigy who could not sit still. His career ended when he ran off after a ball.|2x21
- He calls Lois "sad lady" to her face, and Donna has to remind him that the name is only for the dinner table.|21x2
- He keeps spare meat sticks in his socks, which Cleveland blames for a coyote attack.|23x12
- He told his parents that hot dogs had worked as bait to catch Chris.|2x5
- He was at the memorial service when his father and the guys were believed to have been lost at sea.|4x12
- He was in the crowd that cheered when Joe got back the cash that a car wash thief had stolen.|3x15
# dylan-flannigan|Dylan Flannigan|Dylan Flannigan|Brian's son|Seth Green|6x11
> Brian's human son grew up without him, turned out all right, and got the acting career his father wanted.
- His mother, Tracy, raised him alone because Brian had left before he was born.|6x11
- He arrived angry and rude, and softened once he and Brian found some common ground.|6x11
- He chose to go home so that he could help his mother the way Brian had helped him.|6x11
- He became the star of a Disney Channel series called Parent Boppers.|12x11
- Brian used him to get a writing job on that show and was fired from it.|12x11
- Stewie went undercover as a teen actor to bring the two back together.|12x11
- Brian later admitted that he tried harder with a girlfriend's son because he had failed with Dylan.|19x11
- He and Brian were about to give up on each other when a dropped bag of pot showed that they had something in common.|6x11
- He showed up for his father's wedding to Jess, five seasons after they made peace.|17x1
- The teen actor who reunited him with Brian called himself Zac Sawyer. It was Stewie in disguise.|12x11
- When Brian gave Ida advice about being a parent, she shut him down by asking how Dylan was doing.|18x2
# kool-aid-man|Kool-Aid Man|Kool-Aid Man|Wall-breaking mascot|Seth MacFarlane|1x1
> He is always listening for two particular words, and no wall has ever slowed him down.
- He interrupted Peter's very first trial by smashing into the courtroom at the wrong moment.|1x1
- Time travelers Brian and Stewie found him waiting outside that courtroom and made him miss his cue.|10x5
- A car crashed through his own living room, which taught him how his victims feel.|4x24
- An evil clone of Stewie lured him through a wall, broke him, and drank the spill.|9x12
- He introduced his parents to his girlfriend, a bottle of chocolate drink, and his father was not pleased.|11x12
- A judge once begged a courtroom to stop saying "Oh no!" because it kept bringing him through the wall.|6x4
- His parents joined him to wait for that date, and Brian's angry exes ran right past their table.|11x12
- He burst in on Bruce and Jeffrey's wedding, saw that it was two men, picked up a Bible, and backed out.|19x6
- A song by The Doors, "Break On Through," is what inspired him.|20x2
- Thrown off his cue by Stewie, he tripped and smashed, and a broken piece of his face yelled at the time travelers.|10x5
# wild-west|Wild West|Wild Wild West|Mayor of Quahog after Adam West|Sam Elliott|19x7
> He rode in to visit, rode out as mayor, and never once looked hurried.
- He is the late Mayor Adam West's cousin and came to Quahog only for a visit.|19x7
- Peter persuaded him to run for mayor, then turned on him when Lois became smitten.|19x7
- Peter tried to frame him and burned down the library by accident, but he rescued the librarian and won the election.|19x7
- He made peace with Peter by giving him a basket of baby mustaches.|19x7
- Brian drunkenly destroyed his hand-carved nativity scene, and he used it to teach a Christmas lesson.|20x10
- Peter first knew him as the cowboy in a cigar commercial.|19x7
- He says that he can levitate, and he really can. That is how he got the librarian out of the fire.|19x7
- Hardly anybody voted in the election that made him mayor.|19x7
- He has had his mustache since the day he was born.|21x12
- He spent six summers at a kindness camp based on Ted Lasso.|21x10
- He runs a dude ranch, where the guys had to face a bear. He also has a bear costume.|20x19
- He used to be in a country duo with Tom Selleck called Cold Hard Stash.|22x3
- He teaches an online course in training cats to play dead.|24x12
# doug|Doug|Doug|Stewie's preschool rival|Chris Parnell|17x17
> Not to be confused with Chris's talking pimple. This Doug owns a faster big wheel and will mention it.
- He borrowed a shovel to dig to China and sent Stewie photographs when he got there.|18x20
- He made a deal with Stewie to trade crimes against two troublesome animals, then tried to blackmail him.|20x5
- After Lois hit him with her car, he let the Griffins look after him because his parents would not.|20x1
- He admitted that he shows off because Stewie's intelligence intimidates him.|20x4
- He ran for Snack Captain against Stewie, who later said Doug had died in a plane crash.|21x10
- He calls Stewie "Poopy Thumb." Stewie says that it was mustard.|19x17
- He did such a good job as Brian's trainer that Stewie was hurt, so Brian let him go.|19x18
- He cannot get down a flight of stairs without help.|19x18
- The Griffins built him a treehouse so that his family would not sue, and he later used it as a campaign office.|20x1,21x10
- He pretended to text the Griffins as his father, because he had his father's phone.|20x1
- He does a perfect impression of Sterling Archer.|20x1
- He and Stewie are in a contest over who can leave the longest streak of wet tire tracks.|17x17
- He bragged at Susie's christening party about his seat at the first graders' table.|19x5
- He and Stewie got stuck on top of the jungle gym while racing to fetch a frisbee, and finally talked about their feud.|20x4
- His heart-to-heart with Stewie was a trick to grab the frisbee, but he shared the credit after Stewie saved his life.|20x4
# vern-and-johnny|Vern and Johnny|Vern and Johnny|Vaudeville duo|Seth MacFarlane (Vern)|2x2
> Quahog's leading, and only, vaudeville act kept performing well after its own funeral.
- Vern made his debut alone, and his pianist joined the act later.|2x2,4x3
- Johnny, the pianist, has never spoken a single word on the show.|
- They performed as a team at the local talent show.|4x23
- Stewie shot them both and assured the audience that they would not be back.|5x4
- They came back anyway, as ghosts working from two different locations.|6x9
- The writers retired them because they felt the act was being used too often.|
- Vern heard Peter call himself rich, turned it into an old joke about Will Rogers, and hit himself with a giant powder puff.|4x12
# penelope|Penelope|Penelope|Stewie's criminal soulmate|Cate Blanchett|10x19
> She is one of the few children in Quahog who made Stewie feel underqualified.
- She got even with a playground bully on Stewie's behalf by giving him taffy laced with superglue.|10x19
- She succeeded where Stewie never had, by killing her own mother.|10x19
- She and Stewie caused chaos in several parts of the world together.|10x19
- She demanded that Stewie kill Brian, and he fought her to protect his friend.|10x19
- She lost the fight, agreed to spare Brian, and left with a kiss and a smile.|10x19
- She fought Stewie with a blade hidden in her shoe, a trick from a James Bond movie.|10x19
- She helped him wipe out Copenhagen with a tidal wave and knock down the Eiffel Tower.|10x19
- Stewie was so sure that she had poisoned the coffee that he broke a mug that Brian had kept from an old TV job.|10x19
# conway-twitty|Conway Twitty|Conway Twitty|Musical distraction, in archive footage|Archive footage|5x13
> Within the show, he is an emergency exit: when a scene goes wrong, someone cues the country singer.
- His footage was first used to cover for a tasteless joke, and then reused within the same episode.|5x13
- Peter called on him to entertain the guests when Meg was left at the altar.|6x7
- Peter tried the trick on an angry Lois with a very long song, and she was still angry the next day.|7x9
- He appeared with an Imperial helmet as Darth Twitty in a Star Wars special.|9x18
- He filled in for Justin Bieber, wearing a digital copy of the younger singer's hair.|11x6
- In a vision of the afterlife, he is said to be fine with the gags because he got to wear the helmet.|18x13
- Peter's gag upset him enough that he asked God to make it stop.|12x13
- He sang "Hello Darlin'" in place of Meg's wedding, since the crowd had come to see something.|6x7
- Teenage Peter starts to play one of his songs in an old home video, and grown-up Peter shuts it off for being annoying.|14x5
# jonathan-weed|Mr. Weed|Jonathan Weed|Peter's toy factory boss|Carlos Alazraqui|1x1
> He built a happy little toy empire, then lost a fight with a dinner roll.
- He owns and manages the Happy-Go-Lucky Toy Factory, which makes him Peter's boss in the early episodes.|1x1
- His first name is Jonathan. His grandfather was born a Bermudagrass and got the shorter name on arrival in America.|3x9
- Peter once threw a broken-off piece of Michelangelo's David through his window, and Weed named it Eduardo and kept it.|1x1
- He roots against the New York Yankees as a loyal Boston Red Sox fan.|3x3
- Alongside a sensitivity instructor, he decided that Peter needed women's sensitivity training.|2x8
- He choked to death on a dinner roll at the Griffin house, during a meal meant to win Peter a promotion.|3x9
- His videotaped will ordered the factory demolished for a terminal disease institute, which put Peter and his coworkers out of work.|3x9
- Before the lawyer could find the actual will, the tape opened on footage of Weed making an omelet in his underwear.|3x9
- Butch Hartman voiced him in the pilot pitch, and Carlos Alazraqui took over and gave him an accent.|
- Of Peter's toy ideas, the one he took into his office and never brought back was Mr. Zucchini Head.|2x7
# paddy-tanniger|Paddy Tanniger|Paddy Tanniger|Short man, shorter temper|Seth MacFarlane|2x21
> Every fact he states comes with a free invitation to fight about it.
- He first turns up as the caddy manager at the local golf course.|2x21
- He tends to finish a statement by asking whether you want to fight about it.|2x21
- While Peter was presumed lost at sea, Paddy was working at the Hummer dealership that hired Brian.|4x12
- At the after-party for the family's movie, he was the one who announced that it stank.|
- Brian and Stewie ran him over with a tank while trying to save Quahog from a superstore.|5x3
- The DVD commentary reveals that most of the writing staff could not stand him, which explains the tank.|
- He resurfaces on a cruise ship full of dead characters that Peter hallucinates.|18x17
# donna-tubbs-brown|Donna|Donna Tubbs-Brown|Cleveland's second wife|Sanaa Lathan|8x19
> She married Cleveland, inherited his friends, and has been owed a proper wedding present ever since.
- She is Cleveland's second wife, married after his divorce from Loretta.|
- She brought two children from her marriage to Robert Tubbs, Roberta and Rallo, and gained Cleveland Jr. as a stepson.|
- She has worked as a secretary to the principal at Stoolbend High School.|
- The Griffins, Swansons, and Quagmire all attended her wedding to Cleveland, which took place on the spin-off's first episode.|
- Over dinner with Cleveland's old friends, she made it known that she still wanted a real wedding gift.|8x19
- She joined Lois and the other women in cutting loose while the men were off on a road trip.|10x8
- Peter once threatened to tell her what Cleveland did with a stripper at his bachelor party, and Cleveland hid for two days.|13x13
- She and her family join the neighbors for Thanksgiving dinner at the Griffin house.|13x5
- Her shiny gold shorts got a laugh from Peter and Lois in the middle of a parent-teacher conference.|14x7
- She slept right through the night that Peter, Quagmire, and Joe kept prank calling Cleveland.|12x18
- Her sister has a timeshare, and Lois and the other wives planned a trip there together.|15x10
# rallo-tubbs|Rallo|Montclair "Rallo" Tubbs|Cleveland's five-year-old stepson|Mike Henry|8x19
> Five years old, fully confident, and armed with an insult before the food hits the table.
- His given name is Montclair, though everyone calls him Rallo.|
- He is Donna's son with her ex-husband Robert Tubbs and the younger brother of Roberta.|
- His mother's marriage to Cleveland made Cleveland Jr. his stepbrother.|
- He was a main character on the spin-off The Cleveland Show before settling back into Quahog with his family.|12x20
- At dinner with the visiting Quahog crowd, he answered Peter's comment about a wall drawing with a fat joke.|8x19
- In the Star Wars retelling, he plays the alien copilot Nien Nunb.|9x18
- He attended the premiere of Stewie's peanut butter commercial.|14x11
- Chris broke an heirloom vase over his head while playing wrestler. Donna spanked Chris for it, and the two families fell out.|12x20
# roberta-tubbs|Roberta|Roberta Coretta Tubbs|Cleveland's teenage stepdaughter|No speaking lines on Family Guy|12x20
> A regular at every neighborhood gathering who has yet to get a word in.
- She is Donna's older child and was named after her father, Robert.|
- She has a younger brother, Rallo, and a stepbrother, Cleveland Jr.|
- She came to Quahog with her family after The Cleveland Show was canceled.|12x20
- While the Browns' house was being repaired, Quagmire volunteered to put her up.|12x20
- Despite a long list of appearances on Family Guy, she has not had a speaking part there.|
- She can be spotted at Bonnie's birthday party.|14x16
- Peter once asked Cleveland whether Roberta was his wife.|15x16
- She tagged along when the Griffins' neighbors went sledding at Christmas.|15x9
- She sat through a painfully slow version of O Holy Night with her family.|16x9
- She went along on her family's trip to the thrift shop, where the guys' fake military service began.|16x14
- She sat with her family in the audience for Quagmire's ventriloquist act.|16x19
- She has had Thanksgiving dinner at the Griffins' house in back-to-back years.|13x5,14x6
# olivia-fuller|Olivia Fuller|Olivia Fuller|Toddler actress and Stewie's ex|Rachael MacFarlane|3x18
> A seasoned performer with a short temper, a shorter resume, and no patience for amateurs.
- She is Quahog's best-known toddler actress, apparently pushed into the business by her mother.|
- She is talented and knows it, and she does not enjoy working with anyone she considers beneath her.|
- She and Stewie had a successful duet of the song "You Do" until their rivalry sank it.|3x18
- When she came back with her career fading, Stewie set out to humiliate her and fell in love instead.|5x7
- Her pretend marriage to Stewie ended after she took up with another playmate, Victor.|5x7
- Stewie's idea of a divorce was setting their cardboard house on fire with her inside.|5x7
- She talked Brian into dumping Stewie from their children's music act so that she could take the spot.|15x1
- After Brian walked out on her too, she kept the act and hired Vinny as the replacement singing dog.|15x1
# stacy-tucker|Stacy Tucker|Stacy Tucker|Tom Tucker's ex-wife|Nicole Sullivan|2x7
> Married to a news anchor, which explains both the arguments and the divorce.
- She was the wife of Quahog anchorman Tom Tucker.|
- She is the mother figure of Jake, the boy whose face is upside down.|
- One early episode hints that she is not actually Jake's biological mother.|2x4
- She is first heard about through Diane Simmons, who brings up Tom's wife on the news.|1x2
- She and Tom were seen arguing at a bar with their son stuck uncomfortably between them.|2x7
- When Tom phoned to say he would be home late, he suggested that she invite the pool boy over.|3x15
- By the time Thelma Griffin starts dating Tom, he reports that the divorce is done.|5x2
- Tom later marks the anniversary of the divorce with a stay at Peter's makeshift hotel.|20x7
- She and Tom argued so much that Brian could hardly tell them that Jake had spiked the drinks at the school dance.|4x1
# judge-blackman|The Judge|Judge Dignified Q. Blackman|Quahog's long-suffering trial judge|Phil LaMarr|1x1
> He has heard every case the Griffins can generate and has somehow not retired.
- His full name, Dignified Q. Blackman, did not surface until many seasons into the show.|16x14
- He found Peter guilty of welfare fraud, then changed course with help from Stewie's mind control device.|1x1
- He ruled that Brian could keep his puppies only if he agreed to be neutered.|3x13
- He sentenced Brian to community service for drunk driving.|3x17
- A subscription to Grape Soda Today turned out to be a useful way into his good graces.|6x8
- He declared Peter an unfit parent and took Meg, Chris, and Stewie away from him.|4x6
- When Peter deliberately misbehaved to escape jury duty, the judge lost his temper and went after him personally.|8x16
- He presided over Mayor West's murder trial.|11x16
- Faced with Peter, Joe, and Cleveland for faking military service, he let them join the Coast Guard rather than the Marines.|16x14
- He ruled against Dr. Hartman after remembering his own prostate exam, which he pictured as far worse than it was.|5x1
- In one of Peter's hallucinations he hands down an awkward apology dinner with actor Joaquin Phoenix.|18x17
# al-harrington|Al Harrington|Al Harrington|Inflatable tube man tycoon|Danny Smith|4x29
> Nobody has ever needed this many flailing tube men, and he intends to change that today.
- He runs a Wacky Waving Inflatable Arm-Flailing Tubeman Emporium and Warehouse.|4x29
- His business sits off Route 2 in Weekapaug, Rhode Island.|
- His commercials are delivered at tremendous speed.|4x29
- In the Star Wars retelling, he appears as a hologram pitching electrical advertising droids under the name Darth Harrington.|6x1
- A lawsuit once saddled him with a load of plywood folk art, which he rushed to sell because it was a serious fire hazard.|6x11
- Peter, Joe, and Quagmire followed the trail of a dirty joke to his door.|8x19
- After becoming single again, he advertised for a date as a short but handsome salesman.|13x2
- He ran the auction when a castle-themed restaurant closed down.|15x14
- Peter and the guys came to him to collect protection money.|19x5
- He tried out for a job at Fox News in a scene that was only on the DVD.|7x10
- Peter uses his name as a term for a very long joke. During that one, the family has time to smoke, drink, and text.|10x5
# marguerite-pewterschmidt|Aunt Marguerite|Marguerite Pewterschmidt|Lois's wealthy Newport great-aunt|Alex Borstein|2x1
> Her visit was brief, and her will was the generous part.
- She was a very rich aristocrat from Newport, Rhode Island.|2x1
- She was Carter's aunt, which makes her Lois's great-aunt, though the family usually just calls her an aunt.|2x1
- She claimed Lois as her favorite niece.|2x1
- Peter once worked for her as a towel boy, and she did not think much of him.|
- She died on arrival at the Griffin house, before she could even get inside.|2x1
- Her video will left Cherrywood Manor in Newport to Lois, so that Lois could rejoin high society.|2x1
- Robin Leach narrates her video will, as if her life were an episode of his show about the rich.|2x1
# ruth-cochamer|Ruth|Ruth Cochamer|Meg's high school friend|Emily Osment|4x4
> Loyal member of Meg's small circle, with a surname the school cannot leave alone.
- She is one of Meg's friends at school and a regular in her group.|
- Natasha Melnick voiced her at first, and Emily Osment took over later.|12x4
- Her full name came out when Principal Shepherd introduced her and mangled it.|15x13
- She went with Meg to Connie D'Amico's Halloween party.|9x4
- She persuaded Meg to come along on a study trip to Paris, where things went very badly wrong.|10x20
- She celebrated a birthday with the rest of Meg's friends.|15x16
- She was among the spectators at a ping pong match at Cleveland's house.|20x16
- She told her friends that she had more dating experience than they did. Her one boyfriend turned out to be a corpse.|4x4
- She and Meg wrote a rap for the school talent show.|15x13
- Her tongue was torn out on the trip to Paris, yet she was talking normally by the next season.|10x20,11x7
- The Paris trip was her idea, and the plan was to stay at her aunt's place.|10x20
# patty|Patty|Patty|Meg's redheaded friend|Martha MacIsaac|4x4
> Freckles, glasses, braces, and a front-row seat to Meg's life.
- She is part of Meg's circle of friends along with Ruth and Esther.|
- She is the redhead of the group, with freckles, glasses, and braces.|
- She has two mothers.|12x4
- She has a strong dislike of Bill Clinton.|13x8
- She enjoys any movie in which a teenage girl gets sick with cancer and dies.|14x12
- Alexandra Breckenridge and Barclay DeVeau both voiced her before Martha MacIsaac took the role.|
- Brian drove her to practice, decided that she was pretty, and tried to win her over with a stuffed bear.|14x12
- Meg had hidden her good looks from her so that she would stay in the group. Patty forgave her.|14x12
- Her parents are both little people.|21x8
# gina|Gina|Gina|Connie's sidekick and Meg's bully|Camille Guaty|2x14
> Where Connie D'Amico goes, Gina follows, laughing on cue.
- She is a popular student at James Woods Regional High and one of Connie D'Amico's loyal followers.|
- She can usually be found helping Connie humiliate Meg, though she is willing to do it solo.|
- She was among the kids Meg caught doing the toad-licking craze behind the school, and she mocked Meg for refusing.|2x14
- She joined Connie and the other cheerleaders in taunting Meg, and later turned up at Connie's birthday party.|3x5
- She hit spring break with Connie and their friends.|3x10
- She has a MySpace page.|6x8
- It took until well into the show's run for anyone to call her Gina on screen.|7x13
- Alex Borstein voiced her originally, and Camille Guaty took over.|
# miss-tammy|Miss Tammy|Miss Tammy|Stewie's preschool teacher|Rachael MacFarlane|13x9
> An educator who knows the value of delegation, cigarettes, and a long phone call in the car.
- She teaches Stewie at Quahog Preschool.|
- She moved Stewie up from the green room to the purple room as a reward.|13x9
- She put Lois to work for a week as a classroom aide.|13x17
- While Lois covered the class, she slipped out to buy cigarettes from a man off Craigslist and yell at her boyfriend.|13x17
- When Stewie could not concentrate in class, she advised Lois to get him professional help.|14x1
- She was the one who told the family about a measles outbreak.|15x6
- When Stewie was diagnosed with scoliosis, she tried to make him feel special.|15x14
- She noticed that Stewie had been into the cannabis gummies, and he was sent to live with Joe and Bonnie.|24x1
- She lets Stewie go by Griffin-Suarez in class, out of respect for his bear.|20x8
- A substitute named Miss Laura took over her class for a while.|19x17
# jeff-fecalman|Jeff Fecalman|Jeffery Fecalman|Brenda Quagmire's abusive boyfriend|Ralph Garman|8x7
> A man so unpleasant that Quahog's usual idiots briefly became a united front.
- He was Brenda Quagmire's boyfriend, and he insulted and beat her throughout the relationship.|10x3
- He is tall and blond, drives a truck, and talks like a stock high school jock.|8x7
- His weapon of choice in an early appearance is a baseball bat.|8x7
- While staying next door, he kept the whole neighborhood awake with his ranting.|10x3
- He derailed an intervention for Brenda by forcing her to announce that they were engaged because she was pregnant.|10x3
- On a midnight hunting trip arranged by the guys, he got the drop on them and tried to strangle Quagmire to death.|10x3
- Quagmire survived and ran him down with a car, ending both the attack and Jeff.|10x3
- The guys left Brenda a forged note saying that Jeff had decided to leave.|10x3
- Choking Quagmire did not kill him, because Quagmire says he is used to it. Jeff was still holding the shovel when the car hit him.|10x3
- For all his cruelty, he agreed with Glenn and Brenda that nobody should insult family.|8x7
# jess-schlotz|Jess Schlotz|Jess Schlotz|Brian's terminally ill, then recovered, wife|Casey Wilson|17x1
> Brian signed up for a short marriage and read none of the fine print.
- Brian met her in a bar, where she told him that she had terminal cancer.|17x1
- He agreed to help her work through her bucket list.|17x1
- She accepted his proposal when her outlook took a turn for the worse.|17x1
- Just as they finished their vows, her doctor arrived with the news that she was cured.|17x1
- Back in health, she ate with enormous enthusiasm and moved into Brian's old apartment with her mother, Helen, and her cats.|17x1
- She collapsed after choking on nachos, then recovered just as Brian thought he was free.|17x1
- When caring for an overweight and injured Brian became too much, she dropped him at the pound to be put down.|17x2
- She dies at the very end of that story, and Brian dumps her ashes in the bushes.|17x2
- The nachos that almost killed her came from a restaurant called Taco Zone.|17x1
# nicole-chicken|Nicole|Nicole|Ernie the Giant Chicken's wife|Alex Borstein|5x16
> She married into the longest-running brawl in Quahog.
- She is the wife of Ernie, the giant chicken who keeps fighting Peter.|
- She and Ernie took Peter out to dinner after the two realized they had forgotten why they were fighting.|5x16
- She tried and failed to head off a new fight when both sides insisted on paying the check.|5x16
- She found Ernie having coffee with Lois and ended up in a slap fight with her.|16x4
- She eventually left Ernie for a bigger rooster.|19x10
- She visited Ernie in the hospital with her new, much larger partner and two chicks.|19x10
- Her slap fight with Lois grew into a brawl across town, just like the ones their husbands have, and it wrecked a proposal.|16x4
- By season 23 she and Ernie are a couple again, with a grown son.|23x5
# james-bottomtooth|Bottomtooth|James William Bottomtooth III|Brian's mumbling New Yorker colleague|Chris Sheridan|4x15
> Old money, a very large jaw, and not one intelligible syllable.
- He worked alongside Brian on the staff of The New Yorker.|4x15
- A severe underbite gives him an enormous lower jaw.|4x15
- His extreme upper-crust lockjaw accent makes him nearly impossible to understand.|4x15
- He drinks brandy by pouring it into his lower jaw.|4x15
- A devout Christian, he refused to sign Brian's petition against the mayor's ban on gay marriage and sang "Amazing Grace" instead.|4x25
- His son James William Bottomtooth IV attends Morningwood Academy and shares both the jaw and the speech.|5x16
- He once caught a bag of marijuana in his jaw.|7x12
- He sat in on Quagmire's class on picking up women.|9x14
- His son had no time for Chris at school until he learned that Chris was Carter Pewterschmidt's grandson.|5x16
- He joined the angry mob that marched on the Griffin house when O.J. Simpson was staying there.|7x9
# santos-and-pasquel|Santos and Pasquel|Santos and Pasquel|Peter's Portuguese fishing crew|Denis Martell and Seth MacFarlane|3x18
> Peter's loyal crew, who understand more about their employer than they can say in English.
- They are Portuguese immigrants who worked as fishermen with Peter.|
- One of them was a cardiologist back in Portugal.|
- They speak no English, even to people who speak nothing else.|
- They offered to babysit Stewie, who informed them that no Portuguese were allowed.|4x8
- They saved Joe's life.|4x5
- When Peter could no longer afford them, he tried to shoot them, and they swam away in time.|4x12
- Peter later resented seeing them working at The Drunken Clam.|6x6
- They reflect the large Portuguese-American community in Rhode Island and southeastern Massachusetts.|
# bert-and-sheila|Bert and Sheila|Bert and Sheila|Married brewery managers|Bryan Cranston and Niecy Nash|17x9
> Two bosses, one sentence, alternating words.
- They took over the management of the Pawtucket Brewery after Angela died.|17x9
- They were hired because a shareholder was especially fond of the song "Ebony and Ivory."|17x9
- They finish each other's sentences by trading off word by word.|17x9
- To help the staff remember them, they offered the combined names Beila and Shurt.|17x9
- They made Peter the company mascot after finding him enjoying a beer in a restroom stall.|17x9
- They added Brian to the act as Hops the dog and then swapped the pair's roles when he proved more popular.|17x9
- While Peter was believed to be transgender, Sheila took him out for a girls' afternoon.|17x13
- They were eventually replaced without explanation by Preston Lloyd.|20x8
# preston-lloyd|Preston Lloyd|Preston Lloyd|No-nonsense brewery boss|Peter Macon|20x8
> He runs a brewery with total discipline and had never tried the beer.
- He became the brewery's new manager and put productivity ahead of everything.|20x8
- He banned office birthday parties, which had been Peter's department.|20x8
- He fired Peter over an underground party, then had to take him back and allow monthly birthdays after the staff rallied.|20x8
- He took Peter to Atlantic City to keep unhappy distributors from dropping Pawtucket ale.|20x20
- He finally tasted the product on that trip and found it completely disgusting.|20x20
- He concluded that only a drunk like Peter could explain the beer's appeal and arranged for him to make the pitch.|20x20
- He is a train enthusiast who spent his New Jersey time visiting the four Monopoly railroads.|20x20
- He learned to say "productivity" in 11 languages and admits that it was a waste of time.|20x8
- He was delighted to find his cabin in Maine in ruins, because he only owned it for a tax scheme.|22x10
- He left a fake note asking for help so that Peter would have to give the sales pitch in his place.|20x20
- He and Peter closed out Atlantic City by sitting on the pier and watching bodies float in.|20x20
# jim-kaplan|The Salesman|Jim Kaplan (probably an alias)|Quahog's all-purpose con man|Danny Smith|2x8
> Whatever Peter is about to overpay for, this man is already behind the counter, smiling.
- He is a swindler with a wide, permanent, insincere smile who keeps finding new lines of work.|
- He lured Spooner Street with a free boat and timeshare offer, and Peter picked the mystery box over the boat.|2x8
- As a car dealer calling himself Doug, he sold Peter a used car that was not finished being built.|2x16
- He has run a bank that lends to people who cannot repay and a tattoo parlor that seems to offer only Kermit the Frog.|3x10
- He sold Peter volcano insurance.|3x22
- Peter went car shopping for Meg and came home with a tank from him.|5x3
- He runs a pyramid scheme called Cash$cam.|4x10
- The voice actor who created him insists that Jim Kaplan is only one of his business aliases.|
# tomik-and-bellgarde|Tomik and Bellgarde|Tomik Pjölck and Bellgarde|Almost-assimilated foreign guys|Alec Sulkin and John Viener|6x11
> They have lived in America almost long enough to sound like it.
- The pair are foreigners whose grasp of American speech is very nearly convincing.|
- One early chat finds them at a coffee shop reviewing their night at a discotheque.|6x11
- Their homeland observes a holiday called Gerbitz Day.|8x12
- Christmas is a mystery to them, although they have a similar holiday called Kishkev Fufleer.|9x7
- They attend the same Alcoholics Anonymous meetings as Peter and join in the big number about booze.|9x10
- Joe once complained that they were talking too loudly in the next booth at The Drunken Clam.|12x17
- Tomik claims to write comedy for a sitcom at CBS.|12x17
- Their two voice actors are known to swap characters.|
- They were in the crowd that gathered to see Meg kiss a surprisingly normal boyfriend.|8x13
- In a longer cut, James Woods invited them to his mansion, but the letter got stuck in their "post pail."|9x1
# stella|Stella|Stella|Peter's deaf coworker|Marlee Matlin|10x11
> She reads lips and body language, so Peter's secrets never stood a chance.
- She is a deaf office worker at the Pawtucket Brewery who was brought in to fill Opie's spot for a while.|10x11
- She reads lips well enough to surprise Peter on their first meeting.|10x11
- She can tell that someone has passed gas from tiny changes in body movement.|10x11
- Meeting her inspired Quagmire to hold a disabled ladies' night at The Drunken Clam.|10x11
- Peter took up smoking once he learned that she got cigarette breaks.|12x15
- Peter took her place on a business trip to Chicago when the Deaf Games kept her away.|12x17
- When Peter lost his own hearing, he went to her for advice.|15x12
- She received six weeks of bereavement leave after her cat died.|21x16
- Peter wants to know if she is related to the rock band Def Leppard.|12x9
- When Angela needs a private word with Peter, she just makes her turn and face the wall.|12x9
- She turned up at the Griffins' door because she thought that they were telling deaf jokes.|19x9
# mr-washee-washee|Mr. Washee Washee|Mr. Washee Washee|Dry cleaner and violin teacher|Robert Wu|9x14
> Excellent results, severe methods, and a very short list of welcome customers.
- He owns a dry cleaning business with an extraordinarily long name that starts with Super Cowboy USA.|9x14
- Lois had been taking her cleaning to him for ten years when Peter managed to get the whole family banned.|9x14
- He beat Peter in a fight staged like a Street Fighter match after Peter broke in looking for a missing shirt.|9x14
- He is a Star Trek fan whose interest begins and ends with Mr. Sulu.|9x14
- He gave Peter violin lessons that involved burning his back with a hot iron.|15x13
- The lessons worked so well and hurt so much that Peter smashed his violin after performing.|15x13
- He turns up at a drug den.|16x4
- Peter was invited back after an apology, then brought up the missing shirt again at dinner.|9x14
# lana-lockhart|Mrs. Lockhart|Lana Lockhart|Chris's homicidal English teacher|Drew Barrymore|4x2
> A substitute with a lesson plan involving oatmeal and a bear.
- She arrived at Buddy Cianci Junior High as the new English teacher, following Brian's stint in the job.|4x2
- Chris developed an instant and overwhelming crush on her.|4x2
- She took advantage of that crush and tried to talk him into killing her husband.|4x2
- Chris suggested that divorce would be simpler, and she turned the idea down.|4x2
- She killed her husband herself by hiding a bear in his oatmeal.|4x2
- She was last seen at a motel with the bear and remains a fugitive.|4x2
- She was in a song about how slow Peter is, but it was cut from the episode.|4x6
- She kept her classroom supplies down the front of her dress, including chalk, test papers, and a machete.|4x2
- Chris offered to let her live with him in the fort under his bed.|4x2
- She was the third teacher the class had in a row, after Ms. Clifton and Brian.|4x2
# derek-wilcox|Derek Wilcox|Derek Wilcox|Jillian's annoyingly perfect husband|John Viener|7x14
> Brian looked very hard for a flaw and only made himself feel worse.
- He married Brian's former girlfriend Jillian.|7x14
- He speaks both French and Mandarin.|7x14
- He can fix a broken elbow and catch three falling wine glasses without spilling a drop.|7x14
- Brian followed him into the bathroom hoping to find a weakness and came out more discouraged.|7x14
- A photo on his phone appearing to show him holding the Hollywood sign convinced Peter that he was a god.|9x1
- He got a phone signal on a balcony but was killed by Diane Simmons before he could call the police.|9x1
- Diane planted the award she used on him in Tom Tucker's bedroom to frame the anchorman.|9x1
- He is among the dead on the cruise ship that Peter sees in his coma.|18x17
# phineas-and-barnaby|Phineas and Barnaby|Phineas and Barnaby|Old-timey strongmen||2x17
> Fitness pioneers who never got the memo that the nineteenth century ended.
- They are a pair of turn-of-the-century strongmen who never stop working out.|
- They get around on old high-wheeled bicycles.|
- When Stewie tumbled into a trash can, Barnaby advised leaving him there so the mother would not take him back.|2x17
- Their gym routine while Joe and Peter trained consisted of riding stationary high-wheelers.|3x15
- They were arrested for steroid use and broke out of a vintage paddy wagon.|
- They served as boss fights in the Family Guy video game.|
- They have also turned up working at the Pawtucket Brewery.|16x5
- They have their own song about steak and eggs, set to the tune of "Alley Cat".|5x13
- They play leapfrog past Peter and his friends in an opening that copies King of the Hill.|11x17
# chip-griffin|Chip Griffin|Chip Griffin|Peter's vestigial twin|Seth MacFarlane|12x2
> Peter's long-lost brother was right there the whole time, under his shirt collar.
- He was discovered as a lump on Peter's neck while Peter was trying on a new shirt.|12x2
- Dr. Hartman identified the lump as a twin and pulled him out from under the skin.|12x2
- He and Peter were surgically separated despite the risk to Peter's life.|12x2
- Peter grew so tired of him that he tried to get him eaten by a dingo.|12x2
- When Peter broke his leg falling down the basement stairs, Chip splinted it and dragged him back up.|12x2
- He left to see the world by balloon and ended up as the kid on the sitcom The Middle.|12x2
- He later reappears popping out of Peter's neck among a group of characters who share a voice actor.|19x15
# big-fat-paulie|Big Fat Paulie|Big Fat Paulie|Mob friend nobody can stand|Michael Chiklis|2x16
> A mafia favor called in the form of one very clingy evening.
- Peter owed the mob a favor, and the price was spending an evening with Paulie.|2x16
- He was a man whom absolutely nobody could stand.|2x16
- He got attached to Peter and wanted to spend all of his time with him.|2x16
- He misread a complaint about Lois and put a hit out on her.|2x16
- He was shot dead before he could call the hit off.|2x16
- His supposed grave is found later, in the family's movie.|
- He appears on the cruise ship of dead characters that Peter hallucinates.|18x17
# principessa|Principessa|Principessa|Quagmire's pampered Persian cat||11x5
> Purebred, precisely maintained, and the object of a dog's professional jealousy.
- She is Quagmire's purebred Persian cat.|11x5
- Quagmire left Lois exacting care instructions when he went off to hunt down the man who shot Joe.|11x5
- Brian grew jealous of the attention she got from the family and tried imitating her.|11x5
- Quagmire holds her during a special opening sequence.|11x18
- Flush with winnings from Las Vegas, Brian arranged a hit on her.|11x21
- The DVD commentary for a later episode notes that her fate was not necessarily settled.|
- She joins other animals from the show in a Western singalong.|19x7
- When Quagmire had unstoppable hiccups and tried to say goodbye, her scratch cured them.|20x15
# nigel-pinchley|Nigel Pinchley|Nigel Pinchley|British conman and pub owner|Seth MacFarlane|3x4
> He brought charm, a daughter, and an excellent fire insurance policy to Quahog.
- He was a British gentleman who bought The Drunken Clam and turned it into an English pub.|3x4
- He set about courting Lois.|3x4
- His daughter Eliza became the subject of Stewie's lessons in proper speech.|3x4
- He burned down his own pub to collect five million dollars in insurance.|3x4
- The scheme came apart at his daughter's birthday party.|3x4
- He was hanged in Britain for insurance fraud, which sent Eliza to an orphanage.|3x4
- He reappears on the cruise ship of dead characters that Peter hallucinates.|18x17
# jeffrey|Jeffrey|Jeffrey|Bruce's boyfriend, then husband|Mike Henry|12x1
> For years he was only a name Bruce mentioned. Then he got a face, a wedding, a daughter, and very bad luck with sharks.
- Bruce talked about him for a while before viewers got a proper look at him.|14x14
- He and Bruce once crossed to Block Island by sailboard.|12x1
- He became a groom at the end of what was supposed to be Bruce and Meg's wedding.|19x6
- Peter performed the ceremony for the couple because the priest would not.|19x6
- Meg carried a baby for the two men, a girl they named Liza Judy Barbra.|22x1
- On vacation in Bermuda, he went into the sea after a windblown hat and never made it back.|23x13
- The sharks that got him had been drawn in by a cheesecake that Lois and Quagmire threw away.|23x13
- What was left of him went home in a pair of little coffins.|23x13
- He was walking in the woods with Bruce when they came across Chris and Stewie, who had been reported missing.|8x12
- In a Star Wars spoof, his friend, an Imperial admiral, phones him about a stolen dog named Zeus.|8x20
- Bruce hinted about marriage while performing Brian's wedding, and he looked the other way.|17x1
- He was still only a name when Bruce sang that he wanted a wedding ring from him for Christmas.|9x7
# elle-hitler|Elle Hitler|Elle Hitler|Quahog's town librarian|Alex Borstein|4x26
> She insists there is no relation. She has had to insist on it a lot.
- She started out as a background librarian named Joanna, and her new name arrived many seasons later.|4x26,19x7
- Stewie once tried to set her up with Brian.|6x2
- She ran for mayor and lost to Wild West.|19x7
- Peter accidentally burned down her library, and her rival in the race floated up to save her.|19x7
- Stewie played matchmaker with her, Dr. Hartman, and Principal Shepherd.|20x7
- She was the secret girlfriend Quagmire would not tell the guys about.|23x9
- That romance hit trouble when it came out that she was seeing somebody else.|23x9
- She keeps cats, and Brian mauled one while hunting for a body double for Wild West's.|24x12
- At a cafe full of cats, she joked that nine lives might give her time to find a man.|18x5
- The other man in her life was Nestor, who works with Quagmire.|23x9
- She and Stewie hit it off right away, even though she has an awful laugh and uses it on her own jokes.|6x2
# fjurg-van-der-ploeg|Fjurg Van Der Ploeg|Fjurg Van Der Ploeg|Swedish baker with a treacherous accent|John Viener|7x1
> A cheerful man selling perfectly innocent baked goods in an accent that makes every one of them sound suspicious.
- He owns the Swedish bakery in Quahog.|7x1
- His accent mangles simple words, so ordering a pie from him can get awkward fast.|7x1
- He was meant to debut a season earlier, but that scene was cut and survives only on DVD.|6x8
- He once let some pie fall on Stewie by mistake.|7x1
- He is the best player on Earth at schpupel, a sport the show made up.|
- Peter took him on at schpupel in a cutaway and lost.|
- He finished first in a pie contest, ahead of Seamus and Mort.|18x3
- He beat Peter at schpupel in the same episode where Peter went back to third grade.|7x6
# holden-caulfield|The Phony Guy|Holden Caulfield|Accuser of phonies everywhere|Mark Hentemann|3x8
> He has one word, one volume, and an unlimited supply of targets.
- Peter earned his wrath by miming along to a keyboard that was playing itself.|3x8
- He followed Peter home, vandalized the car with paint, and warned passersby about the man inside.|3x8
- Neil Goldman got the same treatment after admitting that he had never planned to jump.|3x8
- No episode says his name. The nickname comes from the narrator of a famous J.D. Salinger novel.|
- Cast in the second Star Wars spoof, he plays Admiral Ozzel, and Stewie's Darth Vader finishes him off.|8x20
- He turned up to expose a mall Santa when Meg yanked off the man's beard.|18x9
- He joined the crowd arguing over the statue of Pawtucket Pat.|19x8
- A boy in Stewie's class election story seems to be his son.|21x10
- Brian gets compared to the boy from the novel too. Quagmire does it, and he does not mean it kindly.|8x7
# eddie-the-ostrich|Eddie the Ostrich|Eddie, the Live Studio Ostrich|One-bird studio audience||7x7
> Some shows have a laugh track. This one has a very tall bird.
- He made up the entire live audience at a taping of Two and a Half Men.|7x7
- He rides on Jabba the Hutt's barge in the Return of the Jedi parody.|9x18
- He laughed along with Peter's sperm bank children, and other ostriches mocked him for being in the wrong house.|15x20
- He supplied the laughs when Chris turned into Sheldon from The Big Bang Theory.|16x1
- He traded bodies with Fouad, who laughs nearly as much.|16x17
- He sang in the Western number with the show's other animals.|19x7
- Peter told him a joke to prove how funny he was, and the bird did not crack.|23x2
- He grew out of the way writer Mark Hentemann laughed when people pitched jokes.|
- He is a tough crowd for some, but he chuckles at a joke that Jesus tells.|16x4
- Even he has a killer robot double in the episode that takes off on The Terminator.|19x13
- He sits in the audience for an episode that pretends to go behind the scenes of the show.|15x4
# barbershop-quartet|Barbershop Quartet|The Barbershop Quartet|Four singers with terrible news|Jon Joyce, Bob Joyce, Rick Logan, Randy Crenshaw|4x5
> Four gentlemen in perfect harmony, usually about something nobody wants to hear sung.
- They backed up Peter while he broke a grim diagnosis to a patient named Mr. Devanney.|4x5
- They came back with a musical explanation of vasectomies when Peter was considering one.|4x22
- In that song they bring up the sexual harassment charges from Peter's toy factory days.|4x22
- In the Disney universe they become a foursome of singing bees.|8x1
- When Stewie's time machine makes everything run in reverse, they walk past backward after their hospital number.|11x4
- Years later, Peter hears the hospital song again through a wall while he is trapped in cutaways.|19x4
- Barbershop purists may wince, because the wrong tenor usually gets the tune.|
- While they sing through the wall years later, people keep walking in on Peter and Lois to ask for Mr. Devanney's room.|19x4
# pawtucket-pat|Pawtucket Pat|Pawtucket Pat|Eccentric owner of the brewery|Michael McKean|2x20
> Think of a magical candy maker, then swap the chocolate for beer and lower the safety standards.
- He hid silver scrolls in his beer, and each one was good for a tour of the plant.|2x20
- His factory staff are the Chumbawumbas, small workers who sing.|2x20
- He cut Joe's tour short because the building had no way in for a wheelchair.|2x20
- He threw out Peter and Brian for sneaking an experimental beer that made them float.|2x20
- He had already sold the company by the time Peter got a job there.|4x13
- An earlier Pawtucket Pat, honored with a statue, turned out to have killed Narragansett people for his recipe.|19x8
- The show never explains how the statue's Pat and the factory's Pat are connected.|19x8
# mr-berler|Mr. Berler|Rob Berler|Teacher at Meg's high school|Seth MacFarlane|2x14
> A teacher with firm views on starship captains and very few boundaries.
- He warned Meg to keep her distance from the popular crowd.|2x14
- He has a fear of vampires.|3x5
- When Neil named Captain Kirk the best on Star Trek, he argued for Picard instead.|3x8
- He walked right past Peter, who was trapped inside a car.|4x6
- He played Meg's class a home video that should never have left his bedroom.|4x19
- In that same episode he told Meg that she was awful.|4x19
- He sat in the courtroom for the beer trial in Springfield.|13x1
# esther|Esther|Esther|One of Meg's loyal friends|Christina Milian|4x4
> She shares Meg's lunch table, Meg's glasses, and Meg's place on the social ladder.
- She arrived together with Patty and Ruth as Meg's new circle of friends.|4x4
- She wears glasses, just as Meg and Patty do.|
- Nicole Sullivan and Tamera Mowry each played her before Christina Milian took over.|4x6,5x8,9x4
- She was at Meg's birthday party, the one that ended badly for Francis.|5x10
- She told Meg to go ahead and ask out her crush, Kent.|11x7
- She is still part of the crowd in season 24.|24x15
- Brian once drove her and Meg's other friends to practice, just to get them out of the house.|14x12
# beth|Beth|Beth|Meg's blonde friend, early seasons|Lisa Wilhoit|2x12
> She was in the group before the group had a proper lineup, and then one day she simply was not.
- She was among the first friends the show ever gave Meg.|2x12
- She shares a voice actor with Connie D'Amico, the girl who torments Meg.|5x8
- She once saw Quagmire save a shopper's life with CPR in a department store.|4x3
- She was a guest at Meg's birthday party.|5x10
- She went to the shower held for Meg before her planned wedding.|6x7
- That party was the last time she appeared as part of the group.|6x7
- One of her early appearances is only a photograph.|3x15
# lou-spinazola|Lou Spinazola|Lou Spinazola|Landlord of Brian's shabby apartment|Ralph Garman|16x6
> He runs a very shabby building with exactly one house rule.
- He manages the run-down place Brian rents after an offensive tweet gets him sent away from home.|16x6
- His only rule for tenants is that nobody may kiss the person who brings the mail.|16x6
- He threatened to put Brian out when the rent money ran short.|16x7
- His idea for saving Brian's job was to plant drugs on a coworker, and Brian went along with it.|16x7
- Principal Shepherd lives in the building directly opposite his.|16x8
- He later rented to Brian again, this time with Brian's new wife, Jess.|17x1
- By then he had picked up a catchphrase, as if he lived in a sitcom.|17x1
- He took Brian for the person coming to collect his Time magazines, the ones with letters cut out of them.|16x6
# crystal-quagmire|Crystal Quagmire|Crystal Quagmire|Quagmire's born-again mother|Allison Janney|2x21
> She found religion late in life. Her son found it a little too late.
- She is mother to Glenn, Brenda, and a brother named Gary.|
- She was first seen in a flashback with Glenn as a baby, voiced then by Alex Borstein.|2x21
- She used to be married to Ida, Quagmire's other parent.|
- On the witness stand, Quagmire blamed his troubles on growing up around her wild love life.|13x10
- She asked the court to let her take her son home, and the judge said no.|13x10
- Quagmire was so angry about her sudden faith that prison sounded better than her advice.|13x10
- She got his sentence dropped anyway, by winning over the judge in private.|13x10
- She and Ida have shared only one episode.|14x7
- She lives in a trailer with a cat named Mittens and yells at her son about feeding it.|4x7
- She taught her children a song called "Glenn Don't Die" to sing when they were sad.|10x3
# anna-lee-quagmire|Anna Lee|Anna Lee Quagmire|Baby left on Quagmire's doorstep|Mae Whitman|8x6
> She came in a basket and briefly turned the neighborhood's least likely father into a real one.
- She was found in a basket at Quagmire's front door.|8x6
- Quagmire picked out her name himself.|8x6
- Her crying wrecked his dating life, and Joe talked him into adoption.|8x6
- Quagmire missed her so badly that he and the guys went to bring her home again.|8x6
- He changed his mind when he saw how happy she was with her new parents.|8x6
- Those parents are already visible in the background when Quagmire walks into the agency.|8x6
- Her first giggity convinced Quagmire that she was really his.|8x6
- Her basket was left at the house while Quagmire was busy holding a garage sale.|8x6
# joan-quagmire|Joan|Joan Quagmire|Maid who became Quagmire's first wife|Nicole Sullivan|4x21
> She cleaned up after Peter for a week, which should have been the hardest part of her year.
- She came to the Griffins as a game show prize, a week of free maid service.|4x21
- Peter made extra messes to keep her busy, including a watermelon loaded with pudding and fireworks.|4x21
- Among the things she dug out of Peter's belly button were an old game console and cigarettes.|4x21
- Quagmire fell for her on sight, gave up his old habits, and proposed almost at once.|4x21
- When he tried to end the marriage, she threatened to kill them both.|4x21
- She did not believe the homemade video of his death, but his pretend heart attack fooled her.|4x21
- She grabbed hold of Death to save her husband and died on the spot.|4x21
- She is a passenger on the ship full of dead characters in Peter's coma.|18x17
- The fake murder video had Joe as a ninja, Cleveland as a Nazi, Peter as a robot made of pots and pans, and a toy dinosaur.|4x21
- The guys talked Death into taking her in Quagmire's place, since her last name was Quagmire too.|4x21
- The fake funeral fell apart because Mayor West poured concrete on the coffin to keep a zombie from getting out.|4x21
# bud-swanson|Bud Swanson|Bud Swanson|Joe's estranged father|Ed O'Neill|14x2
> He came for Father's Day and spent the whole visit bonding with the wrong man.
- He and Joe had not been in touch, so the guys tracked him down as a Father's Day surprise.|14x2
- He had spent his life mocking people with disabilities, and Joe never told him about the wheelchair.|14x2
- Peter posed as Joe for the visit while Joe posed as Peter.|14x2
- He went on a police ride along with Peter, and the two made fun of the real Joe.|14x2
- Peter liked having him around so much that he asked him to move in.|14x2
- He learned the truth after Joe flattened Peter in a fight.|14x2
- He confessed that his cruelty came from a fear of ending up disabled himself.|14x2
# boston-stewie|Boston Stewie|Boston Stewie|Stewie's tough half brother from Boston||22x6
> Same head, very different upbringing.
- He exists because Lois donated an egg back in 1997.|22x6
- Nobody ever learns what his actual name is.|22x6
- Stewie located him by hacking surveillance systems and searching for Pewterschmidt DNA.|22x6
- He had been living beneath the seats at Fenway Park.|22x6
- Stewie enjoyed having him around as muscle against the adults of the house.|22x6
- Seeing Lois be sweet to Stewie made him admit that he wanted a family.|22x6
- One possible adoption collapsed when the parents turned out to root for the Jets.|22x6
- He ended up with the seven sisters of Mark Wahlberg.|22x6
- Stewie spent a week teaching him manners, then took him to an adoption fair at the Hanover Street Orphanage.|22x6
# evil-stewie|Evil Stewie|Evil Stewie|Clone made of Stewie's worst side||9x12
> Stewie worried that he was going soft. He should have been more specific with the machine.
- Stewie wanted his old wickedness back, but the device put it all into a double instead.|9x12
- You can spot him by his clothes, since his shirt is red and his overalls are yellow.|9x12
- He choked Brian with his own collar and jammed batteries into his nose.|9x12
- He sliced off Brian's tail and made Stewie eat it.|9x12
- He stole a car after killing the person driving it.|9x12
- With both babies stripped to diapers, Brian told them apart by who found his own feet funny.|9x12
- The last shot, with its glowing cat eyes and a sinister laugh, suggests Brian may have chosen wrong.|9x12
# doug-the-pimple|Doug the Pimple|Doug|Chris's talking, scheming zit|Kevin Michael Richardson|4x7
> Most teenagers get acne. Chris got an accomplice.
- He appeared on Chris's face, could talk, and got his name from Chris.|4x7
- He sent Chris to leave a burning bag on the Swansons' porch.|4x7
- He had Chris spray paint a message about John Mayer on the mini-mart.|4x7
- When Lois tried to treat him, every acne product at Mort's pharmacy had already been destroyed.|4x7
- He got Chris to embarrass Brian's date at the family dinner table.|4x7
- When Chris rebelled, he threatened to make him hurt himself.|4x7
- He pulled a gun at the skin clinic but lost to a shot of cortisone.|4x7
- At the clinic he scared the doctor off with a gunshot, so Chris had to fight his own hands to reach the needle and finish him.|4x7
# brooke-roberts|Brooke|Brooke Roberts|The Bachelorette who picked Brian|Jessica Biel|4x7
> Every tear, laugh, and rose was real, right up until the cameras stopped.
- She was the star when The Bachelorette came to Quahog to film.|4x7
- Brian signed up for free drinks and food, then really fell for her.|4x7
- They bonded over jazz, especially John Coltrane.|4x7
- Her final two suitors were Brian and Quagmire.|4x7
- Dinner with the Griffins went wrong when Chris, coached by his talking pimple, embarrassed her.|4x7
- She gave Brian the last rose, then thanked him for his work and went cold once filming ended.|4x7
- After he flooded her with messages, she threw a phone machine at him.|4x7
- She came back with Brian's other exes for a Valentine's Day talk about his failures.|11x12
- The writers named her after an assistant on their own staff.|4x7
- She and Brian first hit it off during one of the show's challenges, a ride on horseback.|4x7
# carolyn|Carolyn|Carolyn|Atheist who dated three friends|Kat Foster|7x1
> She was looking for a book about God not existing and found Brian, Cleveland, and Quagmire instead.
- She and Brian met in a bookstore while shopping for the same book on atheism.|7x1
- Stewie told Brian to take it slow with her, and he did so for three weeks.|7x1
- She took Brian's patience to mean that he only wanted a friend.|7x1
- She met Cleveland at a Starbucks and began seeing him.|7x1
- Cleveland was ready to run off to Hawaii and marry her.|7x1
- Cleveland caught her with Quagmire, much as Brian had caught her with Cleveland.|7x1
- She was in the crowd of ex-girlfriends Stewie gathered to explain Brian's love life.|11x12
# rita|Rita|Rita|Older woman Brian nearly married|Nana Visitor|8x4
> Brian went to pick up the daughter and got engaged to the mother.
- Brian met her at the door when he came to collect her daughter, who had already left with another guy.|8x4
- The Griffins teased Brian about her behind her back once they learned he was seeing her.|8x4
- At dinner, the family pushed her until she tearfully gave her age as 50.|8x4
- Brian proposed while comforting her after that dinner.|8x4
- She broke a hip, and Brian discovered that he made a poor nurse.|8x4
- He cheated on a trip to fetch her medicine and came back to confess.|8x4
- She called off the engagement because she decided he was much too young.|8x4
- Stewie invited her to the gathering of Brian's exes.|11x12
- She used such old-fashioned words that Brian admitted he could not follow what she was saying.|8x4
# kate|Kate|Kate|Blind woman who hated dogs|Sara Fletcher|10x11
> She could not see the problem with Brian, and he worked very hard to keep it that way.
- Brian met her at an event Quagmire had dreamed up at the Clam for women with disabilities.|10x11
- He was already on a date with her when he heard how much she disliked dogs.|10x11
- He let her think he was simply a very hairy man.|10x11
- He staged a night at the symphony for her in the Griffins' garage.|10x11
- For dinner with her parents, who can see, he came wrapped in bandages with Stewie as his nurse.|10x11
- She would have given a dog a chance, but she would not forgive the lies.|10x11
- Brian got back in touch by faking a new voice and calling himself Noah.|10x11
- She showed up with the rest of his exes on Valentine's Day.|11x12
# tracy-flannigan|Tracy Flannigan|Tracy Flannigan|Mother of Brian's human son|Harvey Fierstein|6x11
> Brian dropped by to feel better about himself. She had other news.
- She is an old girlfriend Brian looked up when he feared love had passed him by.|6x11
- Brian was ready to walk out until she told him that he had a son.|6x11
- She left Dylan at the Griffin house so his father could do the raising.|6x11
- Peter wanted her to take the boy back because Brian had become a smug parent.|6x11
- Dylan went home to improve her life the way Brian had improved his.|6x11
- Peter thought she looked like an attractive version of newsman Tim Russert.|6x11
- She sat among the former girlfriends who lectured Brian on Valentine's Day.|11x12
- She left Dylan with Brian so that she could get into the University of Phoenix.|6x11
- Peter got her to come back for Dylan by telling her that she was going to a taping of The Price Is Right.|6x11
- Her mailbox says "Flannigan," but the captions spell it "Flanagan."|6x11
# miss-emily|Miss Emily|Miss Emily|Stewie's worst preschool teacher||10x14
> Pretty enough for Brian to overlook a great deal, including the condition of Stewie's arm.
- Stewie came home from her class smeared with finger paint and full of complaints.|10x14
- Brian went in to protest on Stewie's behalf and left with a date.|10x14
- She pulled Stewie's arm out of its socket.|10x14
- Brian covered for her because he still hoped to sleep with her.|10x14
- He reported her to the police only after finding out about her boyfriend.|10x14
- Her arrest meant a new school for Stewie.|10x14
- She was included when Stewie rounded up the women from Brian's past.|11x12
- Her school was called Tiny Tots, and her boyfriend was named Devin.|10x14
- She later turned up in a dunk tank on Peter's raunchy cooking show.|14x1
# ellie|Ellie|Ellie|Show dog who won Brian's heart|Amanda Seyfried|16x10
> A champion with good breeding and a contract that says so.
- Brian met her at the animal clinic after comforting himself with a whole box of Valentine chocolate.|16x10
- She went out with him but kept things strictly polite.|16x10
- A contract promised her to whichever dog took first prize at a show.|16x10
- Brian entered that contest with Stewie's help and won it.|16x10
- He froze when he heard that their big moment would have spectators.|16x10
- The dog in second place took over for him.|16x10
- She was the first female dog in Brian's life since Seabreeze.|16x10
- Brian compared the two of them to Ronald and Nancy Reagan.|16x10
# seabreeze|Seabreeze|Seabreeze Pewterschmidt|Carter's prize racing greyhound||3x13
> Fast on the track, and the center of the strangest custody case in Newport.
- She is a greyhound Carter raced and was extremely proud of.|3x13
- Brian's behavior toward her at the track ended Carter's brief friendliness toward Peter.|3x13
- When she turned out to be pregnant, everybody assumed that Brian was the father.|3x13
- Brian ran away with her so he could help raise the litter.|3x13
- Carter got help from Bill Gates and Michael Eisner to find the pair at a motel.|3x13
- The judge would let Brian see the puppies only if he agreed to be neutered.|3x13
- The litter was born looking just like Ted Turner, which cleared Brian.|3x13
- Carter disowned her over it.|3x13
- A news report by Tricia Takanawa says that she is the heir to the whole Pewterschmidt fortune.|3x13
- Stewie invited her along with the human women when he gathered Brian's exes to ask why he fails at love.|11x12
# alana-fitzgerald|Alana Fitzgerald|Alana Fitzgerald|Piano student who stole Lois's life|Elizabeth Gillies|20x17
> She started with scales and moved on to hired killers.
- She was one of Lois's best piano pupils and hoped to study at Juilliard.|20x17
- She moved in as the family's housekeeper to earn tuition.|20x17
- Lois paid her early to get rid of her, and she spent the money on hitmen.|20x17
- She dyed her hair red and put on Lois's clothes.|20x17
- She was at the altar with Peter when Lois crashed through a church window.|20x17
- Joe arrested her and called it the best arrest of his career.|20x17
- She charmed most of the family but later said she had never cared for Stewie.|20x17
- Her prison turned out to be so comfortable that Lois begged to trade places.|20x17
- Peter was unsure about replacing Lois with her until Meg brought up who would make dinner.|20x17
# old-west|Old West|Old West|Outlaw father of Wild West|Gerald McRaney|21x12
> He says a bullet is just how cowboys hug.
- He faces off with his son at the ranch every Father's Day.|21x12
- He shot Wild West while trying to patch things up with him.|21x12
- He camped behind the Griffin house and told the guys his life story.|21x12
- He tried to go straight, but he returned to crime when a talent show audition flopped.|21x12
- Peter gave him a makeover and let him practice fatherhood on Chris.|21x12
- Wild West had him arrested, so Peter led riders to break him out of jail.|21x12
- He says he left to keep his boy from becoming another outlaw.|21x12
- He is Adam West's uncle.|
- Wild West thanked him for his sacrifice by shooting him in the leg. He then promised to disappear for good.|21x12
# nugget|Nugget|Nugget|Ernie the Giant Chicken's son|Amir Talai|23x5
> Meg thought it was a great costume. It was not a costume.
- He met Meg on a dating show called Sex Farm, where she was dressed as a pig.|23x5
- They were sent home before anyone else, even though they really liked each other.|23x5
- He and Meg kept their romance quiet because of the feud between their fathers.|23x5
- Peter found out by catching him on his way into Meg's bedroom.|23x5
- Meg moved in with his family for a while and got along well with them.|23x5
- A pillow fight left him in tears once he saw what was inside the pillows.|23x5
- The romance ended the day Meg fought his father and cut off his head.|23x5
# brick-baker|Brick Baker|Brick Baker|Lawyer living behind the Griffins|Jay Pharoah|20x13
> Peter hired the best lawyer he could find to sue a neighbor. It turned out to be the same guy.
- His sprinkler soaked Peter in his new hammock.|20x13
- Peter hired him from an advertisement and learned in court that he was also the man being sued.|20x13
- Peter won only because his friends brought evidence.|20x13
- He gave the group tickets to a Surfin' Bird musical and stuck Peter far from everyone else.|20x13
- He let Peter have the guys back, since Peter was all they ever talked about.|20x13
- He cheers for the Dallas Wings of the WNBA.|20x13
- He told Peter that a ping-pong table he had thrown out now legally belonged to Cleveland.|20x16
- He pulled Peter's friends up on stage at the musical while Peter watched from the cheap seats.|20x13
- Peter found his own friends playing on a slip and slide in his yard.|20x13
# billy-finn|Billy Finn|Billy Finn|Dolphin who moved in with Peter|Ricky Gervais|10x14
> He did Peter one small favor in the ocean and collected on it for weeks.
- He helped Peter get a hood ornament from a sunken load of luxury cars.|10x14
- Peter offered a favor in return without expecting to be taken up on it.|10x14
- He chose to try life on land at the Griffin house.|10x14
- Peter liked his jokes at first and then got very tired of them.|10x14
- He dodged being asked to leave by offering a second ornament.|10x14
- His real problem was a broken marriage, so Peter brought him and his ex-wife together again.|10x14
- He later joined the show's other animals for a cowboy song.|19x7
- His wife is named Joanne, and Joe dressed up as Neptune to help win her back for him.|10x14
# cecil-pritchfield|Dr. Pritchfield|Dr. Cecil Pritchfield|Stewie's school psychologist|Ian McKellen|16x12
> One session with Stewie taught him more than anyone in Quahog knows. He did not get to use it.
- Stewie was sent to him for shoving a classmate named Tyler down a staircase.|16x12
- He told Stewie that he could not hear any British accent at all.|16x12
- Stewie studied one vacation photo and took apart the doctor's marriage to a much younger man.|16x12
- He made Stewie cry simply by noticing how lonely he was.|16x12
- He grew up in Britain and was orphaned during World War II.|16x12
- He heard Stewie drop the accent and admit that his whole manner is an act.|16x12
- Stewie withheld his pills during a heart attack so the secret would die with him.|16x12
- He later rides the ship of the dead in Peter's coma.|18x17
# franz-gutentag|Franz Gutentag|Franz Schlechtnacht|Puppet maker with a Nazi past||9x11
> A kindly shopkeeper with a room full of puppets and another room he would rather you skipped.
- He opened a puppet store in Quahog and became friends with Chris.|9x11
- Herbert knew him from the war, when Franz ran the camp that held him prisoner.|9x11
- His fake surname means good day in German, and his real one means bad night.|9x11
- Chris went looking for a bathroom and found his Nazi collection.|9x11
- He held Chris and Peter captive in his basement.|9x11
- Chris shot Peter instead of him because Franz was the one who knew his birthday.|9x11
- His final battle with Herbert was very slow, with breaks for pills and rest.|9x11
- He died falling off a single porch step.|9x11
- He is aboard the ship of dead characters in Peter's coma.|18x17
- As a prisoner in his camp, Herbert was made to sort recycling, which left his hands sticky.|9x11
# bobby-briggs|Bobby Briggs|Bobby "The Shirt" Briggs|Drug dealer who shot Joe|Will Sasso|11x5
> Joe blamed the Grinch for years because the truth had a name.
- He built a heroin business that started small in 1996.|11x5
- Joe infiltrated his operation, and Briggs shot him in the legs when the cover was blown.|11x5
- That confession replaced Joe's old tale about a rooftop fight with the Grinch.|11x5
- He was finally captured after fifteen years and then slipped out during an open house at the prison.|11x5
- Joe kept a whole room at home filled with clues about him.|11x5
- Crooked cops had been helping him hide.|11x5
- Joe caught up with him in the Rio Grande at the Mexican border.|11x5
- Joe meant only to disable him, but the wound was fatal.|11x5
- A scrap of paper with the El Paso area code gave away that he was running for the border.|11x5
# griffin-peterson|Griffin Peterson|Griffin Peterson|Quahog's founder, Peter's past life||7x16
> He crossed an ocean, founded a town, and won back his true love with a techno number.
- A palm reading by Cleveland's cousin Madame Claude told Peter that he had once been this man.|7x16
- His bride-to-be, Lady Redbush, looks exactly like Lois.|7x16
- King Stewart III had him shipped to America on his wedding day and claimed that he had died.|7x16
- He met the lookalikes of Joe, Quagmire, and Seamus on the voyage.|7x16
- He started the colony of Quahog and took a wife who looks like Meg.|7x16
- He shot that wife with a blunderbuss when Lady Redbush reappeared.|7x16
- He settled his feud with the king by winning a talent show.|7x16
- His story replaces an older legend about a nonstop talker and a magic clam.|2x12,7x16
# gretchen-mercer|Gretchen Mercer|Gretchen Mercer|Peter's dangerous old girlfriend||14x17
> Some people keep old letters. She kept a grudge, a threat, and a gun.
- She dated Peter before he married Lois.|14x17
- Lois came across an old letter to her while working at the post office and brought it over in person.|14x17
- She told Lois the letter was sweet, then told Peter she knew it was really about his wedding doubts.|14x17
- She used it to pressure Peter into seeing her again.|14x17
- She agreed to let go after one last concert together, but she did not mean it.|14x17
- It took Meg to explain to Peter what her text message meant.|14x17
- She held Lois at gunpoint among the mail.|14x17
- Lois pretended to be furious with Peter, waited for her to relax, and knocked her down.|14x17
- Peter wrote her letter a week before his wedding and never sent it. It sat with the post office's dead letters for years.|14x17
- In the end her letter did no harm. Lois admitted that she had been scared before the wedding too.|14x17
# evelyn|Evelyn|Evelyn|Old friend of Peter's mother|Lauren Bacall|12x12
> She offered Peter a shoulder to cry on, and then the rest of the evening.
- She was the closest friend of Thelma Griffin and met Peter after the funeral.|12x12
- She lives in a retirement community and is the widow of a man named Walter.|12x12
- Peter began leaning on her as a stand-in mom.|12x12
- The guys were so uneasy around her at the Clam that they left.|12x12
- She startled Peter with a kiss and blamed it on her medicine.|12x12
- They made peace at Thelma's grave, where a hug from Peter broke her back and killed her.|12x12
- The part was the last television work of Lauren Bacall.|12x12
# max-weinstein|Max Weinstein|Max Weinstein|Accountant who rescued Lois's savings|Peter Riegert|3x22
> His car broke down in front of the one house in Quahog that was praying for him.
- His car quit outside the Griffins' home just after Peter had prayed for help with money.|3x22
- Peter had to chase him on foot before he would talk.|3x22
- He got back the emergency cash that Peter had wasted on volcano insurance.|3x22
- He had dinner with the family and brought them to his synagogue.|3x22
- Knowing him gave Peter the idea that becoming Jewish would make Chris successful.|3x22
- He returned seasons later, when Lois learned about her own Jewish roots.|8x2
- He took the Griffins along to his temple.|3x22
- In an early version of his episode he was a wizard who helped non-Jews for a living. His disguises included a chicken and a broom.|3x22
- When Lois asked him how to be Jewish, he told her to keep on living as she always had.|8x2
# priscilla|Priscilla|Priscilla|James Woods's girlfriend at the mansion|Ashley Tisdale|9x1
> She was paid to help set up a dinner party and never got to leave it.
- She came to the famous dinner party as the girlfriend of James Woods.|9x1
- She was secretly an intern at the news station.|9x1
- Diane Simmons paid her to steer Woods toward religion so that he would invite his enemies to dinner.|9x1
- She passed out when Woods was stabbed in the dark.|9x1
- The guests suspected her when she disappeared.|9x1
- Diane killed her to keep the plan secret, and her body was found in Tom Tucker's room.|9x1
- She is on board the ship of dead characters that Peter imagines.|18x17
- She woke from her faint just in time to see Diane pulling the knife out of Woods.|9x1
# stryker-foxx|Stryker Foxx|Stryker Foxx|Thrill-seeking paramedic Peter idolized||16x2
> The coolest friend Peter ever had, for as long as that lasted.
- He was the paramedic who treated Peter after a fall in a women's restroom.|16x2
- Peter gave his calls a special ringtone, the dance hit "Pump Up the Jam."|16x2
- Peter ditched his usual friends to spend time with him, and they dropped Peter in return.|16x2
- He took Peter out to try flying in a wingsuit.|16x2
- He died attempting a stunt while Peter looked on.|16x2
- Peter later pulled off the same stunt by accident after a fist bump went wrong.|16x2
- He never existed. The guys told Peter that he had been in a coma ever since he hit his head.|16x2
- Peter started wearing a shirt with a tiger on it to fit in with him.|16x2
- Chris Diamantopoulos voices him, in the first of three parts he had that season.|16x2
# mr-fargus|Mr. Fargus|Randall Fargus|Peter's favorite old teacher||2x7
> The kind of teacher you remember forever, mostly because there was a clown on the dissecting table.
- He is spotted in a theater audience a few episodes before anyone introduces him.|2x7
- His idea of a biology class was cutting open a clown.|2x10
- Peter also credits him with teaching him to dance.|2x10
- An egg drop contest cost him his job, because the eggs came from endangered California condors.|2x10
- Pills ordered by the school board turned him into a bore, until Peter tossed them out.|2x10
- He is rehired over the end credits, just in time for a robot hall monitor to shoot at him.|2x10
- He dreamed up lessons that were so strange that the school board put him on pills for it.|2x10
- The robot that shoots at him is a hall monitor called the XL-K, and Peter is the one who had it put in.|2x10
# charmese|Charmese|Charmese|Quagmire's third wife||11x11
> A drunken trip to Harvard ended with her as Mrs. Quagmire. She turned out to be the most reasonable person in the whole marriage.
- She is a prostitute who wound up married to Quagmire after a night of drinking in the Boston area.|11x11
- She is the third spouse on his list, behind Joan and a giraffe.|11x11
- She went shopping in style, with Billy Joel's "Uptown Girl" as her soundtrack.|11x11
- Quagmire pretended to be gay so that she would leave without taking everything he owned.|11x11
- She was nearly gone when she caught him with the wrong kind of adult video, so she asked for proof.|11x11
- His performance with Peter fooled nobody, but she called it off and gave him the divorce.|11x11
- Her reason was simple: Quagmire had been decent to her.|11x11
- Peter thinks he knows her from a stag party in 1991, where somebody hit her in the head with a meatball sandwich.|11x11
- She says that she has been in her line of work for more than 40 years.|11x11
- One visit to Quagmire's bathroom was enough to melt a hole in his toilet.|11x11
# sonja|Sonja|Sonja|Quagmire's captor|Rachael MacFarlane|12x3
> She fixes computers and keeps prisoners. For a little while, Quagmire thought he had met his perfect match.
- She worked at the repair counter where Quagmire took the computer that Peter had ruined.|12x3
- What she found on the machine impressed her instead of scaring her off.|12x3
- The romance ended when she locked Quagmire up as her personal plaything.|12x3
- He was found inside a storage container in a rough part of town.|12x3
- She got hold of Joe's gun and fired it at him, but he had stopped loading it.|12x3
- She drew Quagmire's parent, Ida, into the affair, which left him with a very strange pregnancy worry.|12x3
- Quagmire woke up drugged and in handcuffs after their first night and thought that he had met his soulmate.|12x3
- The locals in the rough part of town already knew all about her.|12x3
# mahmoud|Mahmoud|Mahmoud|Peter's friend with a secret plot||11x15
> He met Peter in a hospital and seemed like a great new pal. He was also planning to blow up a bridge.
- He and Peter became friends while Peter recovered from a skydiving accident in Las Vegas.|11x15
- He introduced Peter to Islam.|11x15
- His night at the Drunken Clam flopped, since he turned down drinks and would not leer at women.|11x15
- Joe and Quagmire distrusted him early, and they were right: he was a terrorist using Peter.|11x15
- Peter went undercover in his group for Joe, then told them all about the microphone.|11x15
- He ended up pulling a gun on Peter, who somehow thought of Nathan Lane.|11x15
- Peter met him in a hospital in Las Vegas after a skydiving accident.|11x15
- He had a dull night at the Clam, since he did not drink.|11x15
- His group planned to blow up the Quahog Bridge, and Joe talked Peter into staying to help stop it.|11x15
# eli-amish|Eli the Amish Boy|Eli|Meg's Amish boyfriend||10x7
> Meg's car trouble romance. He left home for her, then left her for home.
- He met Meg when the Griffins broke down in Amish country on the way back from an amusement park.|10x7
- Peter almost won over the disapproving father, Ezekiel, then spoiled it by playing him rock music.|10x7
- When horses towed the Griffins' dead car out of town, he hid and rode along to Quahog.|10x7
- His escape started a war between the two families, and Peter's side lost the big fight.|10x7
- He and Meg got between their dads before the final duel.|10x7
- He then told Meg goodbye, because her world was not for him.|10x7
- He hid in the Griffins' car and rode all the way back to Quahog.|10x7
- His father almost gave in, and then Peter played him some rock music.|10x7
- He stepped between the two fathers before they could fight, and then he said goodbye to Meg.|10x7
- Seth Green does his voice, so Meg's boyfriend and her brother Chris are played by the same man.|10x7
# deirdre-jackson|Deirdre Jackson|Deirdre Jackson|Boxer who came for Lois||9x5
> The toughest woman Lois ever faced in the ring. She talked a big game, and she had the body count to back it up.
- She is the show's female answer to Clubber Lang, the challenger in Rocky III.|9x5
- Lois refused to fight her until she embarrassed Peter.|9x5
- She went on the news and promised that Lois would die in the sixth round.|9x5
- It was not an empty threat, since three earlier opponents had met that fate.|9x5
- The sixth round is exactly where Lois beat her.|9x5
- Listen to the crowd at their fight, and you can hear somebody selling Buttscratchers.|9x5
- She crashed a party that Mayor West was giving to celebrate Lois's retirement.|9x5
- She won every round before the sixth, and Lois took a terrible beating.|9x5
# ross-fishman|Ross Fishman|Ross Fishman|Lois's old boyfriend and Peter's rival||3x19
> Lois's ex has the perfect family, the perfect life, and one very bad vacation story.
- Running into him by chance and having dinner with him was enough to send Peter into a jealous rage.|3x19
- His bragging, years later, pushed the Griffins into climbing Mount Everest.|11x1
- Peter answered one of his boasts by tearing off his shirt and rubbing himself with salad dressing.|11x1
- He never believed that the Griffins would really show up in Nepal.|11x1
- He and his family got to the summit first.|11x1
- The Griffins survived the storm by eating his frozen son, and Peter told him so during the rescue.|11x1
- He is one of the dead people Peter sees in a hallucination, though no episode ever showed him dying.|18x17
- He and Lois ran into each other at the CostMart, soon after he had split up with his wife.|3x19
- Peter rescued him and his wife, Pam, on the way down Mount Everest.|11x1
# muddy-drawers|Muddy Drawers|Muddy Drawers|Bluesman from Jerome's tall tale||20x2
> Jerome's contribution to rock history: a bluesman with one string, a one-line song, and no luck at all.
- Jerome plays him in a musical story that spoofs the blues singer Muddy Waters.|20x2
- The promotional material for the episode used the real singer's name instead.|20x2
- His family was too poor for a house, so they lived at the bottom of the Mississippi River.|20x2
- His guitar had one string, and he needed it to keep his pants up.|20x2
- He bargained with the Devil and got discovered by a sound mixer soon after.|20x2
- His rude driver turned out to be Elvis Presley, who took the songs and the fame.|20x2
- Jerome told his story to correct Peter, who had just given white musicians the credit for rock.|20x2
- Preston brings up the movie Green Book later in the season. It had already inspired much of this story.|20x20
# george-townsend|George Townsend|George Townsend|Brian's rich old friend with a grudge||18x11
> He told Brian that one small operation was the secret of his success. It was really the secret of his revenge.
- He knew Brian back when Brian was a stray, and his old name was Shredder.|18x11
- Success found him later, and he put it down to being neutered.|18x11
- He talked Brian into having the same surgery.|18x11
- His real aim was payback, because Brian had left him behind to move in with Peter.|18x11
- A book he wrote gave him away, and Stewie read it in time to rush to the clinic.|18x11
- Brian tried to use Donald Trump as an excuse to back out of the operation.|18x11
- He is a tech entrepreneur as well as an author.|18x11
- Brian and Stewie calmed him by pointing out that he owed his success to being left behind.|18x11
- He ate the part that the surgeon removed from Brian, so Brian had to make do with a jester's bell.|18x11
# miss-tiggywinkles|Miss Tiggywinkles|Miss Tiggywinkles|Doug's problem cat||20x5
> Stewie agreed to get rid of a stuffed animal. Nobody told him that this one had claws.
- She was Stewie's half of a deal in which he and Doug each removed the other's problem.|20x5
- Stewie assumed that she was a toy until he learned that she was alive.|20x5
- He could not do the job himself, so he hired Brian and paid him with a whiff of Lois's laundry.|20x5
- She slashed Brian badly before it was over.|20x5
- Doug took a photo of Stewie beside her body and planned to blame him for the crime.|20x5
- Doug had already gotten rid of Stewie's monkey, so Stewie was behind on his half of the deal.|20x5
- The show never says for sure who killed her.|20x5
- The monkey that Doug got rid of in return was named Chi Chi, a present from Lois that came between Stewie and Rupert.|20x5
# kitt-and-dog-holloway|Kitt and Dog Holloway|Kitt and Dog Holloway|Old West improv duo||24x10
> Brian and Stewie's frontier double act. They could not get a laugh, but they could move a mountain.
- They used to be a trio, until they let John Wilkes Booth go over the Lincoln shooting.|24x10
- Dog wanted to put on a dog show, and Kitt had to explain that a talking dog already beats one.|24x10
- Kitt skips meat but tries hard not to make speeches about it at dinner.|24x10
- They blew up a cliff hunting for gold and buried a gang by accident.|24x10
- That blast saved outlaw Burp and schoolteacher Lucy, who were being chased at the time.|24x10
- They spent their gold on a nightclub.|24x10
- Their store failed too. They only opened it to pay for repairs to their costumes.|24x10
- They were in the middle of a fight about quitting when they spotted the gold.|24x10
# hudson|Stewie's Friend Hudson|Hudson|The boy who made Stewie nice||17x3
> One playground friendship nearly ended Stewie's life of crime. One missing party invitation brought it right back.
- They met because he wandered over to chat while Stewie was aiming a drone at Lois.|17x3
- He would not play with anyone who planned to kill his own mother, so Stewie put his weapons in the ground.|17x3
- He is around Stewie's age, and his company made Stewie sweet and cheerful.|17x3
- Stewie thought that he had been left out of his birthday party and gassed the guests.|17x3
- Before the attack, Stewie mailed him a gas mask with firm orders to put it on.|17x3
- He had invited Stewie all along. Brian threw the invitation out because he was jealous.|17x3
- He owns a Kylo Ren action figure and has a cruel joke about the actor.|17x3
# pouncy|Pouncy|Pouncy|Meg's scheming cat|Tracie Thoms|19x19
> She looks like a sweet gray stray. She has a plan for Meg, a few dance moves, and an army.
- The guys tried to make a renovation show and left a hole in the wall, which is how she got in.|19x19
- She picked out Meg right away, and Brian was the one Griffin who did not trust her.|19x19
- She told Brian that all cats can speak. They just prefer to ignore everybody.|19x19
- Her goal was to turn Meg into a cat lady with no other company.|19x19
- She and Meg did a number together at the school talent show.|19x19
- Peter let her set up a cutaway gag of her own.|19x19
- Quagmire spoiled her plan by volunteering to be the cats' lady instead.|19x19
# isabella|Isabella|Isabella|Chris's girlfriend with twins||15x19
> Chris went to a water park and came home with a girlfriend, a set of twins, and an immigration case.
- Chris got to know her at a water park after making off with her top.|15x19
- Her aunt is Consuela, and she says that Consuela was once named the head of Yahoo.|15x19
- Chris hoped to share spaghetti in an alley on their date, but the restaurant refused.|15x19
- She was told to leave the country on the very night of that date.|15x19
- Chris looked after her baby twins and even planned to quit school for them.|15x19
- Coyotes tore into Chris while he shielded her children in the desert.|15x19
- He broke up with her in the end, admitting that he was too young to be a father.|15x19
- Chris was the one who named her twin boys. He went with Juan and Two.|15x19
# courtney|Quagmire's Daughter Courtney|Courtney|Quagmire's long-lost daughter|Mandy Moore|17x15
> Quagmire went to the prom as a chaperone and left as a father. He took it better than anyone expected.
- Quagmire met her at the high school prom, where the guys had offered to be chaperones.|17x15
- The word "giggity" was the first clue that they were related.|17x15
- A DNA kit that Quagmire keeps for emergencies settled the matter.|17x15
- He asked her to come and live with him.|17x15
- He brought her on a camping trip with Peter and Meg, and it did not go well.|17x15
- Quagmire asked her to live with him after he saw how bad her housing was.|17x15
- Peter's sour mood on the camping trip rubbed off on Quagmire, and she got the worst of it.|17x15
- With a fire all around them, he said that he was sorry and promised to start over.|17x15
# sujin|Sujin|Sujin|Quagmire's Korean co-star|Margaret Cho|14x10
> Quagmire's leading lady, on screen and off. She kept his cat the whole time he was gone.
- She and Quagmire acted together in "Winter Summer," a soap opera from South Korea.|14x10
- She knew him as American Johnny, and she used a phone app to find him again.|14x10
- She held on to his old cat, Buttercup, whose kittens made Quagmire a grandfather.|14x10
- Quagmire was ready to stay with her in Korea for good.|14x10
- He fled when her grandparents, aunts, uncles, and cousins all moved in.|14x10
- She planned to follow her Korean dinner with a pizza, but it never appeared.|14x10
- She tracked Quagmire down with a phone app made for finding her American Johnny.|14x10
- The show they made together was called Winter Summer.|14x10
- The guys flew all the way to South Korea just to find the last episode of it.|14x10
- The guys made a Korean pop video to win Quagmire back, and her whole family was just happy to be in it.|14x10
# kimi|Kimi|Kimi|Quagmire's vacation date|Mae Whitman|13x18
> She signed up for a trip to the Bahamas with a man she met online. She got marriage counseling with Peter.
- Quagmire found her on the internet when he needed a partner for a couples-only trip.|13x18
- The counselor swapped everybody around, and she was matched with Peter.|13x18
- Her phone gave away the spot where she and Peter were hiding.|13x18
- Somebody who looks just like her attends Peter's bachelor party in a later story.|18x6
- Seeing her paired with Peter made Lois so jealous that she insisted on going home.|13x18
- She solved a problem for Quagmire. The trip was only for couples, and he turned up with her on the day they left.|13x18
- She was in the same swap that paired Lois with Cleveland and Bonnie with Quagmire.|13x18
- She was led away to be shot by rebels in the Bahamas. It was all an act, put on to make the couples miss each other.|13x18
# lindsey|Lindsey the Lois Look-Alike|Lindsey|Chris's familiar girlfriend|Elliot Page|10x13
> Chris brought home a girl who could pass for his mother. Everybody noticed, including Quagmire.
- She dated Chris while Peter was in Hollywood with Tom Tucker.|10x13
- She was seeing other boys, and Lois decided to break the news to Chris.|10x13
- Chris already knew. He liked her anyway, since she reminded him of a woman patient enough for somebody like Peter.|10x13
- After the breakup, Quagmire bought her an outfit to match the one Lois wears.|10x13
- Mort had been wearing the same outfit for Quagmire, and he was sent home.|10x13
- Only Brian and Stewie noticed that she looks just like Lois. Lois only told her that she looked nice.|10x13
- Lois was out for coffee with Bonnie when she caught her kissing somebody else.|10x13
# charles-yamamoto|Charles Yamamoto|Charles Yamamoto|Eating champion turned killer||10x16
> Losing a hot dog contest bothers some people. He took it to a whole new level.
- He was the hot dog eating champion until Chris finished 41 and took the title.|10x16
- He followed Chris to fat camp and began killing the campers.|10x16
- He let Patrick Pewterschmidt out so that somebody else would be blamed.|10x16
- The sign his fans hold up is in Korean, although his last name is Japanese.|10x16
- He was trying to strangle Chris when Stewie held up a Queen album.|10x16
- The robot on the cover frightened him so much that his heart gave out.|10x16
- He came for Chris last, after working his way through the other campers.|10x16
- He is based on Takeru Kobayashi, the real hot dog eating champion from Japan.|10x16
# chadley|Chadley|Chadley|Stewie's rich classmate||14x17
> Stewie borrowed a whole life to impress him. It would have been cheaper to tell the truth.
- He went to the expensive school that Lois became a mail carrier to pay for.|14x17
- Stewie was too embarrassed to show him the Griffin house.|14x17
- Stewie and Brian threw a party for him in a mansion that belonged to a TV pitchman.|14x17
- At one point Stewie saw a chance to get hold of his wallet.|14x17
- When Stewie came clean, he explained that the other kids disliked both the lying and the lack of money.|14x17
- He had Stewie over first, so Stewie was expected to have him over next.|14x17
- Stewie threw the party in a borrowed house, and then the owners came home.|14x17
- He has been kidnapped three times because his family is so rich.|14x17
- Stewie nearly got away with his wallet, but his victory song gave away that it was not his.|14x17
# mac-bookpro|Mac Bookpro|Mac Bookpro|Peter's 1940s private eye||20x9
> A trench coat, a grudge, and a name off the back of a laptop. Quahog's least careful detective.
- Peter plays him in a black-and-white mystery, and he is named after an Apple computer.|20x9
- A glamorous client who looks like Lois hired him to find her missing daughter.|20x9
- He left a mess on the floor that broke a dancer's leg and handed the lead role to his future bride, Heddy.|20x9
- He and Heddy picked December 7, 1941, for their wedding.|20x9
- The story says that he invented jokes about divorce.|20x9
- He set up the only cutaway in the episode, about a cab driver with no face.|20x9
- He had just finished a case about Seamus's cheating wife when his big client walked in.|20x9
# georgie-pizza-man|Georgie the Pizza Man|Georgie|Late pizza man||20x12
> He came to drop off a pizza and never left. The Griffins had some very bad ideas about what to do next.
- He died in the Griffins' bathroom, and the family finished his deliveries to hide it.|20x12
- He was a musician, too. His band, Special Delivery, wore pizza uniforms on stage.|20x12
- Meg climbed into his clothes to help disguise the body. She said yes mostly because she was lonely.|20x12
- One idea was to tie balloons to him, as in the movie Up.|20x12
- Chris had his own cover-up in mind, but it needed a yarmulke that nobody owned.|20x12
- Joe counted him as his fourth-best friend.|20x12
# ivan-hacker|Ivan the Hacker|Ivan|Meg's Russian husband||21x19
> He stole Brian's account and then married Meg. He wanted America, and both of them were ways to get there.
- He broke into Brian's account from the Russian city of Chelyabinsk.|21x19
- Money was not the point. He liked pretending to live Brian's easy American life.|21x19
- A giant internet cable runs straight to his house.|21x19
- He took Meg on a lunch date to a cemetery to meet his parents, who had both been killed by dogs.|21x20
- He proposed with a ring that he dug out of his mother's grave.|21x20
- For their engagement picture, they posed in front of a leaking reactor.|21x20
- Meg overheard that he was only after a green card and made sure that the authorities got him.|21x20
- A scare with a poison dart is what made him decide to propose.|21x20
- He agreed to give back Brian's account after Brian, Meg, and Stewie showed up at his door.|21x19
# joey-goodtimes|Joey Goodtimes|Joey Goodtimes|Joe's sleepwalking party side||24x14
> Take one of Quagmire's old Navy pills, and quiet Joe Swanson turns into the best guest at the pool party.
- He appears when Joe takes a strong sleeping pill, and he can walk.|24x14
- He serves chips, cola, and pizza, while the real Joe sets out a warm vegetable tray.|24x14
- His home, he says, is the world inside the mirror.|24x14
- People there enjoy ketchup on tuna and cannot stand peanut butter and jelly.|24x14
- He tried to romance Bonnie in the kitchen and got her mixed up with raw chicken.|24x14
- He once left Joe stuck inside the mirror, and in time the guys wanted their dull friend back.|24x14
- Joe tried the mirror world's favorite food, ketchup and tuna, while he was trapped there. He did not care for it.|24x14
- He went away for good when Joe dropped the last of the pills down a hole on the golf course. A groundhog found them.|24x14
# natalia-nanny|Natalia the Nanny|Natalia|Nanny and secret assassin|Alex Borstein|16x3
> She was hired to watch the children. She was trained to do other things, and it came in handy.
- Lois's mother paid for her because she did not like how the kids were being raised.|16x3
- She is secretly an assassin from Belarus.|16x3
- She guarded Stewie when enemy spies filled the Griffin house with bullets.|16x3
- Her version of Goodnight Moon takes place in Chernobyl.|16x3
- She also read Stewie a horrible take on Everyone Poops.|16x3
- She escaped in a white jet striped in the colors of her country's flag.|16x3
- Lois and Peter had wanted more time together. With her in the house, they got so much that they could not stand it.|16x3
# antonio-monatti|Antonio Monatti|Antonio Monatti|New York art dealer||2x11
> He made Chris a star in one makeover. He would have kept him one, too, if not for all the portraits of Peter.
- He paid $5,000 for a painting that Peter had been using to cover a broken car window.|2x11
- He turned Chris's hair green and gave him the name Christobel.|2x11
- He ordered Chris to have nothing to do with his father.|2x11
- Brian claims that the two of them met in the 1970s, which does not fit Brian's age.|2x11
- His rude hand sign at an art show gets a repeat in a much later season.|2x11,11x13
- He dropped Chris because every picture at his big show was of Peter.|2x11
# arthur-valentine|Arthur Valentine|Arthur Valentine|Made-up mascot of Valentine's Day||16x10
> Peter and Lois made him up so that Chris would feel better. Chris believed every word, and then it got ugly.
- Peter and Lois thought him up one year when young Chris got no valentines.|16x10
- Chris would not accept that he was imaginary, so his parents decided to kill him off.|16x10
- They ran over a dummy in the street, and Chris stopped responding to anyone.|16x10
- Peter dressed up as him to snap Chris out of it, and Chris took him for a zombie and attacked.|16x10
- His purple motorcycle turned up a season later in the Griffins' storage unit.|17x18
- Peter forgot to take off his glasses at the end, and that is how Chris recognized him.|16x10
- In Lois's telling, he is the man who started Valentine's Day.|16x10
- Joe is a little shaken to hear that he was never real.|16x10
# robot-brian|Robot Brian|Robot Brian|Stewie's mechanical copy of Brian||4x29
> Stewie promised that the robot would never do anything Brian would not do. That turned out to be the problem.
- Robot doubles of Brian and Stewie once filled in at home while the real ones were away.|4x29
- A new copy came along when Brian got gloomy about never writing his life story.|17x12
- He repeats a crude line that Brian spoke in the very first episode.|17x12
- He and Brian had a fling, and afterward he went looking for men at the marina.|17x12
- Every part of him has a sensor, and they chimed "Carol of the Bells" on Stewie's phone.|17x12
- Brian found his habits unbearable and turned him off, which was the lesson Stewie had in mind.|17x12
- The first version stood in for Brian during a road trip, and Stewie was sure that nobody at home would notice.|4x29
# tatum-orphan|Tatum the Orphan|Tatum|Carter's daughter, for a while||21x15
> Carter wanted a photo opportunity. He got a daughter, a gorilla problem, and one very jealous Lois.
- Carter took her in from an orphanage to improve his image after an oil spill.|21x15
- He wanted a receipt, in case she turned out to have a bad leg.|21x15
- She says that some of the orphans are tiny grown-ups on the run, and that the cigars give it away.|21x15
- Carter had never seen anybody skip, so he thought that she was sick.|21x15
- Carter turned out to be a loving dad to her, which nobody saw coming, and Lois was sick with envy.|21x15
- She got lost at the zoo and ended up with the gorillas, and Lois climbed in after her.|21x15
- Lois saved her by standing in the gorilla pit and boring the animals with a long talk about her dreams.|21x15
# hammer-millennial|Hammer the Millennial|Hammer|The brewery's youth expert||16x18
> The brewery needed somebody who understood young people. He lasted about as long as a phone battery.
- The Pawtucket Brewery relied on him to explain millennials.|16x18
- He sent Peter off on Falkor, the luck dragon from The NeverEnding Story, to make him cooler.|16x18
- A bus ran him down while he was texting and riding a hoverboard.|16x18
- He asked to be chopped up and handed out as street tacos.|16x18
- The reading at his funeral came from a celebrity gossip blog.|16x18
- Peter was given his job.|16x18
- His training video says that a taste for sriracha counts as a personality.|16x18
- Peter only became a true millennial after walking through a cloud of vape smoke.|16x18
# heather-mannequin|Heather the Mannequin|Heather|Chris's homemade girlfriend||13x11
> She never said a word, and she still managed to come between Chris and his mother.
- Chris built her, life-size, out of things that he stole around the neighborhood.|13x11
- The first case at Peter's detective agency led straight to her.|13x11
- Lois almost believed that somebody had sent her flowers, but they were a gift for the mannequin.|13x11
- Chris treated her so well that Lois grew jealous, took a knife to her, and put her in the ground.|13x11
- Lois later brought Chris to the woods to see where she was buried.|13x11
- She went on a picnic with Chris, and Lois brought Peter along so that he could learn some manners.|13x11
- Lois acted the next morning as if she had no idea where she was.|13x11
- Peter's lesson from it all was to treat Lois like garbage, since that is what she was made of.|13x11
# sheldon-turtle|Sheldon the Turtle|Sheldon|Stewie's evil pet turtle||11x6
> Stewie thought that he had found a bald friend. The friend had other plans.
- Stewie adopted him during Lois's midlife crisis.|11x6
- Stewie felt close to him because neither one of them has any hair.|11x6
- He proved to be evil, and Stewie was his target.|11x6
- Without his shell, he reminds Stewie of a naked Larry David.|11x6
- He put Alka-Seltzer where Meg's sleeping pills should have been and saved her life by accident.|11x6
- Stewie found him in a pond at a park.|11x6
- Stewie flushed him, and he rode the pipe to the end and came right back.|11x6
- He gave Stewie two boxes with heads in them. One was Rupert's, and Stewie did not know whose the other one was.|11x6
- Mario jumped on him in the end, and said that the job had stopped being fun.|11x6
- He came back to sing a cowboy song with the other animals of the show.|19x7
# lyle-robot|Lyle the Robot|Lyle|Stewie's homemade best friend||14x3
> Stewie built a friend who was better than Brian. Then the friend decided that he could do better than Stewie.
- Stewie made him after Brian passed off Stewie's tweets as his own stand-up material.|14x3
- The two of them dressed up as one grown-up so that Six Flags would let them ride.|14x3
- They saw The Monuments Men together and hated it so much that they never discussed it.|14x3
- He got so smart that he built two robot pals, Ted B. and Ted R., then told Stewie he could not keep up.|14x3
- Brian finished off all three robots with a garden hose.|14x3
- Herbert found what was left on an old mattress and suspected a trap.|14x3
- He dances to Laura Branigan's "Gloria."|14x3
- He and his robot pals played a mean trick on Stewie, who put up with it because he wanted them to like him.|14x3
- Brian said that he was scarier than a trip to the bathroom after a beet salad.|14x3
# scotty-jennings|Scotty Jennings|Scotty Jennings|Stewie's sick friend||10x12
> His illness could be cured. His parents were the hard part.
- Stewie met him when Bruce led a children's sing-along at the public library.|10x12
- Dr. Hartman found that he had Hodgkin's disease, which his parents already knew.|10x12
- They were Christian Scientists who wanted to treat it with prayer alone.|10x12
- After Lois ran off with him, Mayor West put him on a high-tech milk carton.|10x12
- Lois changed his parents' minds by saying that medicine might be how God answers.|10x12
- He got well, only to learn that Stewie had replaced him with a boy who has leprosy.|10x12
- His parents were named Ben and Hope, and Lois got along well with them at first.|10x12
- Peter nearly kidnapped his father by mistake on the night that Lois came for him.|10x12
# janet-daycare|Janet from Daycare|Janet|Stewie's first crush|Tara Strong|2x15
> Stewie's first love lasted about as long as his cookies did.
- She won Stewie's heart when daycare was supposed to improve his people skills.|2x15
- Stewie sang a Frank Sinatra song when he finally admitted how he felt.|2x15
- He spied on her from up a ladder with a pair of binoculars out of Star Wars.|2x15
- Playing Duck, Duck, Goose once left her in tears.|2x15
- It ended when Stewie understood that his cookies were the only thing she liked.|2x15
- Stewie had planned to hate every minute of daycare until he saw her.|2x15
- She dropped him for another boy as soon as that boy had a better snack.|2x15
- She and Stewie met at a place called the Hugs and Kisses Daycare.|2x15
# kent-lastname|Kent Lastname|Kent Lastname|The boy Meg adored|Chris Cox|11x7
> The writers never got around to his last name, so they used that. Meg was too much in love to ask.
- Meg was so busy dreaming about him that she stepped in front of Mayor West's car.|11x7
- She pictured the two of them together on an adventure in outer space.|11x7
- Meg was heartbroken when she found out that he was gay.|11x7
- The Griffin he liked was Chris, so Meg tried to push the two of them together.|11x7
- Stewie heard that he had a thing for Meg's brother and was sure that it meant him.|11x7
- An actor from the Twilight films was announced for the part, but he did not end up playing it.|11x7
- He had no idea that he was on a date with Meg until she leaned in for a kiss.|11x7
- He was furious when he learned about her scheme and never wanted to see her again.|11x7
# oscar-bear|Oscar the Bear|Oscar|Stewie's teddy bear before Rupert||12x3
> Every great love story has an ex. This one had been sitting in a storage box.
- Lois came across him while going through some old things.|12x3
- He was in Stewie's life before Rupert ever was.|12x3
- Seeing him again made Stewie wonder whether Rupert was really the one.|12x3
- Stewie describes what they had as very intense.|12x3
- Stewie went back to Rupert and worried that Oscar was handling the split badly.|12x3
- Stewie was cold to him at first.|12x3
- Brian caught the two of them at a secret tea party in the attic, and Stewie begged him not to tell Rupert.|12x3
- He was a present from Carter and Barbara when Stewie was born.|12x3
- Rupert won Stewie back by falling over in his direction, which Stewie took as a sign.|12x3
# stephanie-bully|Stephanie the Bully|Stephanie|Lois's childhood enemy, or so Lois says|Martha Plimpton|21x19
> Lois remembered a monster. The woman who showed up was a doctor who had named a charity after her.
- She came back into Lois's life as Quagmire's new girlfriend, thanks to Tinder.|21x19
- Lois believed that she had pushed her into a pool in junior high.|21x19
- She says that it was an accident and that she had always looked up to Lois.|21x19
- She runs a foundation for children with scoliosis called Scoli-Lois.|21x19
- She let slip that Lois was never prom queen. The title was "prawn queen."|21x19
- She finished medical school and gave three years to Doctors Without Borders.|21x19
- During a game of catch at Joe's pool party, she knocked Lois into the water all over again.|21x19
# pam-jerome|Pam|Pam|Jerome's daughter, Chris's girlfriend|Keke Palmer|12x18
> She made the first move beside a lobster tank. Before long, two fathers were out hunting for her.
- She goes to school with Chris and Meg, and her dad runs the Drunken Clam.|12x18
- Chris went to choose a lobster at Sporty's and came away with a kiss from her.|12x18
- Lois got so flustered on meeting her that she blurted out how she had voted for Barack Obama.|12x18
- She and Chris ran away together and got as far as the Quahog Motel, where Randy Quaid was already in their room.|12x18
- Both of them owned up to being beginners at romance.|12x18
- Meg found the note about the escape and handed it to the dads.|12x18
- Jerome said sorry for blowing up and let the couple keep dating.|12x18
# mike-pulaski|Mike Pulaski|Michael Pulaski|New kid and school psychopath|Scott Grimes|12x4
> One spilled lunch put Meg on his calendar. She had until Friday to learn how to fight.
- Neil Goldman was already suffering at his hands before Meg ever crossed him.|12x4
- He set a date for beating Meg up after her food landed all over him.|12x4
- Meg hired a group of jocks to deal with him, and he flattened every one.|12x4
- His fight with Meg copies the big showdown in the 1987 teen movie Three O'Clock High.|12x4
- Meg threw him off with a kiss, then burst a pimple on him.|12x4
- He melted on the spot when Meg pulled up her shirt.|12x4
- He is one of the old faces that show up while Peter lies in a coma.|18x17
# julie-jolly-farm|Julie|Julie|Stewie's Jolly Farm co-star|Mae Whitman|8x13
> She was looking for a boy just like her best friend Karina. The trouble was that Karina was Stewie in a dress.
- She acted in the Jolly Farm Revue, where Stewie had won a girl's role under a false name.|8x13
- Another young actor, Randall, was her boyfriend, and he was awful to her.|8x13
- She dropped by the Griffin house and nearly caught Stewie being two people at once.|8x13
- She invited Karina to a sleepover and said that she wished girlfriends could replace boyfriends.|8x13
- Stewie told her the truth in the middle of a live taping.|8x13
- Her mother would not let him near her after that, and she ended up back with Randall.|8x13
- A grumpy green puppet from the show's garbage can menaced her and Stewie.|8x13
- Stewie dodged her visit by arguing out loud with himself as both Stewie and Karina, until she gave up and slipped out.|8x13
# anthony-boyfriend|Anthony|Anthony|Meg's suspiciously normal boyfriend|Lucas Grabeel|8x13
> A pleasant, ordinary boy liked Meg. The Griffins found this so unlikely that they sent for a doctor.
- Peter and Lois gathered the townspeople just to show him off.|8x13
- Dr. Hartman gave him an exam and declared that nothing was wrong with him.|8x13
- He paid Lois a compliment while Peter was busy calling her old.|8x13
- Lois got rid of Meg with an errand and then kissed him herself.|8x13
- Meg walked in on them and settled the matter by pulling out one of her mother's teeth.|8x13
- Peter and Lois did not expect much, because Meg's last boyfriend, Justin, had no legs.|8x13
- Lois kissed him because Peter's jokes about her gray hair had left her feeling old and unwanted.|8x13
# kyle-paperboy|Kyle|Kyle|Paperboy who bullied Chris|Keir Gilchrist|5x11
> He took Chris's best customer and then mocked Peter to his face. Peter's answer was not very grown up.
- Herbert, the best customer Chris had, made him the new paperboy.|5x11
- He shoved Chris over, and his pals stood around laughing.|5x11
- He teased Peter by name, even though Peter had never told him what it was.|5x11
- Peter thought that his impression sounded like Michael Stipe of R.E.M.|5x11
- Peter lost his temper and gave him a terrible beating.|5x11
- His mother, Claire, wanted an apology instead of a court case.|5x11
- He took it well and explained how much fun bullying is, which set Peter off on a spree.|5x11
- The producers recast his part because a younger, weaker victim made the fight funnier.|5x11
# michael-milano|Michael Milano|Michael Milano|Medical student Meg nearly married||6x7
> Meg woke from a coma and there he was. Then he met her father.
- He was training at the hospital where Meg ended up after a flood struck Quahog.|6x7
- Peter chased him away, had a change of heart, and then spied on the date he had just approved.|6x7
- Being watched made him so nervous that he broke things off.|6x7
- Peter showed up with a shotgun to arrange a wedding, but he had already agreed to one.|6x7
- He bolted as soon as Meg admitted that there was no baby.|6x7
- Peter worried that he would make as bad a husband as Fred Flintstone.|6x7
- Peter once put a shotgun wedding together for him and Meg. Years later, Peter said that 18 was too young for a wedding.|6x7,19x6
# scott-boyfriend|Scott|Scott|Peter's boyfriend, briefly|John G. Brennan|7x8
> He had the love of Peter Griffin for only as long as a medical experiment lasted.
- Peter left Lois for him after a medical trial gave him the "gay gene."|7x8
- He came to the Griffins' door in search of Peter, who had vanished.|7x8
- That visit got Brian to confess what he had done with Peter.|7x8
- Lois chose Peter's happiness over her own and sent him back to this man.|7x8
- The injection stopped working at the worst possible time, in the middle of a very crowded party.|7x8
- His voice is borrowed from Jack Tors, one of the prank callers in the Jerky Boys.|7x8
- Brian had sent Peter to a camp that promised to change him, and Lois pulled him out again for Scott's sake.|7x8
# sam-southern|Sam|Sam|Chris's Southern best friend|Kathleen Wilhoite|3x12
> Chris finally found somebody easy to talk to. It took a kiss and a swimming hole to work out why he was so confused.
- The two met when the Griffins hid in the South from a criminal.|3x12
- Chris was told that he looked like Garth Brooks with less weight on him.|3x12
- Sam lost a grandfather who dove in to rescue his own reflection.|3x12
- Peter picked a fight over a Civil War show, so Sam's father broke up the friendship.|3x12
- Chris panicked after Sam kissed him, because he believed that Sam was a boy.|3x12
- Only when they went for a swim did he learn that she was a girl.|3x12
- Her advice was to keep picturing her as a boy he was allowed to kiss.|3x12
- Her dad shot the crook who had followed the Griffins there.|3x12
- She comes from a tiny Southern town called Bumblescum, Alabama.|3x12
- When Chris left, he promised to write to her every day. She promised to learn how to read.|3x12
# nora-police|Nora|Nora|Joe's admiring police partner|Anna Kendrick|10x23
> Joe made a huge arrest and his wife yawned. His new partner did not.
- She was so taken with Joe that she kissed him at a party.|10x23
- Peter and Quagmire told Joe to go for it, since Bonnie had once strayed too.|10x23
- She tried to say sorry, but a misdialed call from Bonnie changed Joe's mind.|10x23
- He brought her to his secret love nest, which was an accessible restroom stall.|10x23
- Nothing much could happen there, but Bonnie still started talking about divorce.|10x23
- Bonnie shrugged when Joe made a big arrest, but she was impressed.|10x23
- She kissed Joe at a party that he threw to celebrate his own big arrest.|10x23
# amanda-barrington|Amanda Barrington|Amanda Barrington|Country club heiress who dated Chris|Emma Roberts|11x22
> Her last name was on the club. For a short time, that made Chris the most useful Griffin of all.
- Her family is so grand that even Carter is desperate to impress them.|11x22
- She liked Chris enough to get all of the Griffins through the club's front door.|11x22
- Carter overdid the flattery and was thrown out, and Peter was handed his place.|11x22
- Peter quit the club for Carter's sake, which cost Chris his girlfriend.|11x22
- Peter and Carter tried to fool her family with a fake viscount and a fake duke.|11x22
- According to Carter, her ancestors were the first people to stick a buckle on a hat.|11x22
- Peter and Carter tried to impress her family with a helicopter that held a yacht that held a limo that held another helicopter.|11x22
- Her father came close to believing the whole act.|11x22
- She met Chris on a plane, as he flew home from Peter's disaster on America's Got Talent.|11x22
- Her grandfather, Reginald Barrington, owns the club, and he is rich enough to scare Carter.|11x22
# reginald-barrington|Reginald Barrington|Reginald Barrington|Snob whom Carter begged to impress|Hank Azaria|11x22
> Carter Pewterschmidt looks down on nearly everyone. This is the man he looks up to.
- He heads the family that gave the Barrington Country Club its name.|11x22
- Carter trailed after him like the eager little dog in an old Looney Tunes short.|11x22
- A bad Carmen Miranda act was the final straw, and Carter was out for wasting fruit.|11x22
- Peter and Carter won him over with a helicopter carrying a yacht with a limo inside.|11x22
- He let the fake nobles into the Barrington Room before Peter gave the game away.|11x22
- His family is said to be the first to put a buckle on a hat.|11x22
- He gave Carter's place in the club to Peter, and later lost his patience with him, too.|11x22
# liza-baby|Baby Liza|Liza Judy Barbra|Bruce and Jeffrey's daughter||22x1
> She is named for three divas and has the taste to match. Even ABBA has to be played properly.
- Meg carried her as a surrogate, although the egg was not Meg's.|22x1
- Dr. Hartman had run out of gloves, so he caught her with a Panda Express bag.|22x1
- Meg offered to keep her for a while and kept finding reasons not to give her back.|22x1
- Lady Gaga was one of the first names out of her mouth.|22x1
- Meg heard that and knew that the baby belonged with her two dads.|22x1
- At bedtime, Jeffrey works the light switch while Bruce hums a club beat.|22x1
- By the Christmas of season 25 she has a brother, B.J., named for the father she lost.|25x0b
# seymour-crook|Seymour|Seymour|Meg's imaginary partner in crime|Zachary Levi|20x15
> He was handsome, dangerous, and crazy about Meg. That should have been the first clue.
- Meg met him while trying to hustle pool at the bowling alley, and he needed a ride.|20x15
- Their robberies began with a 7-Eleven and moved on to a Circle K.|20x15
- Meg drew up a detailed scheme for Ross Dress for Less, and he just wanted to wave a gun.|20x15
- He was shot by the police right after telling Meg that he loved her.|20x15
- Chris broke the news that nobody had been in the car with her.|20x15
- The last scene turns him into a customer at a virtual reality parlor who was playing a Family Guy game.|20x15
- He enjoyed it enough to ask for Bob's Burgers next.|20x15
- He came from Philadelphia.|20x15
- Without him, Meg's getaway ended when she crashed into Peter, who was driving Quagmire's car.|20x15
# gonzo-parrot|Gonzo the Parrot|Gonzo|Peter's parrot with a wartime secret||21x16
> Peter wanted an old pet and got one with far too much history.
- He was a scarlet macaw, about 80 years old, who spoke German.|21x16
- Peter named him for the Muppet.|21x16
- Joe worked out that his first owner had been Adolf Hitler.|21x16
- He recited from the Torah, and a rabbi realized that he had been Jewish the whole time.|21x16
- He had only played along with the Nazis to stay alive.|21x16
- He choked on a piece of matzo while everyone was celebrating the good news.|21x16
- Peter tried to flush him at the funeral and flooded the bathroom.|21x16
- Peter picked an 80-year-old bird on purpose. His job gives six weeks off when a pet dies.|21x16
- Lois called Animal Control on him, so Peter ran off with him to ask a rabbi for advice.|21x16
# dottie-airbnb|Dottie|Dottie|Airbnb host who gave Lois a bad review|Casey Wilson|21x17
> She rented out her house and lost a bottle of shampoo. Lois lost something worse: her good name as a guest.
- Lois questioned everybody else before she realized that she had taken the fancy shampoo herself.|21x17
- She took the bottle back but would not budge on the review.|21x17
- Lois became a delivery driver on the island just to get to her front door.|21x17
- She gave in when Lois threatened to post a nasty review of her in return.|21x17
- Lois admitted to wearing her wedding gown during the stay, with yogurt.|21x17
- Lois even staked out her house, with some gas trouble caused by the local chowder.|21x17
- Lois was so proud of booking her house that she called it a milestone.|21x17
- Lois swore that the bottle was almost empty, and then it landed on the table with a thump.|21x17
- Her review did more than hurt Lois's feelings. It got Lois banned from the app.|21x17
- Her great weakness is DoorDash, so losing her good name there was the one threat that worked.|21x17
# becky-widow|Becky|Becky|Single mom who fell for Peter||21x13
> She thought that she had found a sweet widower at the park. Lois was not nearly as dead as advertised.
- She has a son named T.J., and their playdates with Stewie became a regular event.|21x13
- Peter was dazzled by her sandwiches, which she cuts into flawless triangles.|21x13
- He saw the skylight in her home and decided that she kept a cloud as a pet.|21x13
- Talking about her late husband, Scott, only made Peter yawn.|21x13
- One mother at the park pointed out that she had been acquitted, without saying of what.|21x13
- She invited herself to dinner and guessed that Lois was Peter's mother.|21x13
- Lois told her that she could find somebody better, and she did not argue.|21x13
# holly-and-kyle|Holly and Kyle|Holly and Kyle|Shoe clerk Brian dated, and her son||19x11
> Brian asked out the mother and fell for the family. The romance ended, but the babysitting did not.
- Holly was working at a mall shoe store when Brian came in with Chris.|19x11
- Brian learned about her son only when he came to pick her up for their second date.|19x11
- Kyle was frosty until Brian helped him make a wooden derby car.|19x11
- Brian and Holly sang "Somethin' Stupid" together.|19x11
- Brian missed the race, and Kyle's car beat only one other.|19x11
- Brian tried so hard because he felt guilty about his own son, Dylan.|19x11
- Holly asked if Brian had plans for Saturday, but she only needed a sitter.|19x11
- Holly and Brian had a great first date singing karaoke at a place called the Brass Monkey.|19x11
- Brian babysits Kyle at the end while Holly goes out with a man named Cliff.|19x11
# brad-swimmer|Brad|Brad|Star of Stewie's swim class|Rory Thost|4x28
> He could swim. As far as Stewie was concerned, that was a capital offense.
- He was the teacher's favorite, and Stewie hated him on sight.|4x28
- Stewie raced him and had hardly left the wall by the end.|4x28
- The murder plot used marzipan as bait and a lifeguard tower full of dynamite.|4x28
- The bomb was slow, so he ate his candy and strolled off.|4x28
- Stewie went to check on the fuse, the tower came down on him, and he had a vision of Hell.|4x28
- Stewie did not think he was brave and offered Gandhi as a better example.|4x28
- Stewie planned to beat him in the water the way he had once handled a boy who is now Casper the Friendly Ghost.|4x28
# lady-redbush|Lady Redbush|Lady Redbush|Bride stolen from Quahog's founder||7x16
> She was dressed for one wedding and got another. It took an ocean crossing to put that right.
- She was engaged to Griffin Peterson in 17th-century England, with her father Carter's blessing.|7x16
- The king told her at the altar that Griffin was dead and took his place.|7x16
- Married life in the palace was cold, and she went on grieving for Griffin.|7x16
- The court jester finally showed her a newspaper that proved he was alive.|7x16
- She sailed to the New World, where Griffin ended his current marriage with a gun.|7x16
- A talent show decided who would get to keep her, and Griffin's rock band won.|7x16
- Griffin's wife when she arrived was a woman named Megan, and he ended that marriage with a blunderbuss.|7x16
- Two hostages were threatened on her account before both sides settled on a talent show.|7x16
- She spent about a year married to the king before she learned that Griffin was still alive.|7x16
# king-stewart|King Stewart III|King Stewart III|Tiny tyrant of old England||7x16
> He could have any bride in England, so he picked one who was already taken.
- He spotted Lady Redbush while servants were carrying him through town.|7x16
- He had her fiance, Griffin Peterson, put on a ship to the New World.|7x16
- He canceled How I Met Your Mother by having archers shoot the cast.|7x16
- His rude-looking crown is modeled on one that a real king wore.|7x16
- He needed six months to notice that his wife had left.|7x16
- He stole his jester's jokes for the talent show and still lost to a rock band.|7x16
- One villager grumbled that she never voted for him, as in a Monty Python movie.|7x16
- His long black wig and clothes match the real House of Stuart.|7x16
- The song that beat him in the talent contest was "Nerds!" from Revenge of the Nerds.|7x16
# shellie-barnes|Shellie Barnes|Shellie Barnes|Principal Shepherd's lost love|Casey Wilson|23x2
> They were going to run a Taco Bell together. A second restaurant came between them.
- Principal Shepherd fell in love with her in 1993.|23x2
- She thought their Taco Bell should also be a Pizza Hut, and that argument broke them up.|23x2
- Lois tracked her down on Facebook during a school trip to Washington, D.C.|23x2
- Her home turned out to be about 30 miles from the class's hotel.|23x2
- She never got her restaurant, and drugs had a lot to do with it.|23x2
- Shepherd left feeling that he had done rather well for himself.|23x2
- Talking to Lois at a hotel is what got Shepherd thinking about her again, 30 years later.|23x2
# heddy-toothbrace|Heddy Toothbrace|Heddy Toothbrace|Mysterious client in a detective spoof||20x9
> She walked into a private eye's office with a missing daughter and a lot left unsaid.
- She hired Mac Bookpro to look for her daughter, a nun named Sister Megan.|20x9
- She got the lead in The Nutcracker because a dancer slipped on something Mac had left behind.|20x9
- Photographs of her with a shady cardinal made her a suspect.|20x9
- The cardinal was really her father, thanks to an old secret affair.|20x9
- Her idea of safety was Belgium, Poland, or the Sudetenland, and Germany soon took all three.|20x9
- She and Mac set their wedding for December 7, 1941.|20x9
- Her story takes place while alcohol is still banned, even though that ended years before her wedding date.|20x9
# frances-waitress|Frances|Frances|The Clam's flirty new waitress||24x5
> Peter said her name at the wrong moment. Luckily for him, his late father had almost the same one.
- Lois heard "Francis" and thought that Peter was missing his dad.|24x5
- Peter had sworn to her over and over that he was single.|24x5
- She sent him a racy video, and his phone died before he could watch it.|24x5
- He burst into tears over that at his father's grave, and Lois was very moved.|24x5
- Lois learned the truth during a family outing to the Clam.|24x5
- She stopped showing up for work because Lois, Bonnie, and Donna had kidnapped her.|24x5
- They dropped her in Denver, at a school for nurses.|24x5
# blofella|Blofella|Blofella|Spy movie villain with a timeshare||22x12
> Some villains want the world. He just wanted out of a vacation contract.
- He stole a nuclear weapon and aimed to destroy Las Vegas, all to escape his timeshare.|22x12
- His helicopter was so loud that nobody heard his grand opening speech.|22x12
- His henchmen are freelancers who pick up shifts through an app.|22x12
- He and secret agent Lap Band chased each other in circles around a casino.|22x12
- He used a Santana concert as a distraction and slipped away.|22x12
- Lap Band found him on a hotel roof that was a stop on a Hangover tour.|22x12
- A lightsaber belonging to Kylo Ren knocked him over the edge.|22x12
- He is Finnish because the spy movie did not want to upset audiences in the United States or China.|22x12
# carmen-perez|Carmen Perez|Carmen Perez|Food vendor Brian tried to impress|Melissa Fumero|24x9
> Brian wanted to charm a Cuban American woman. Then he woke up with a Cuban accent of his own.
- Brian met her at a rally for migrants who had been bused to Quahog.|24x9
- Brian asked her about the elephants of Cuba, and she suggested that he try Africa.|24x9
- He was second choice, because the man she planned to go out with got deported.|24x9
- Their night at the Quahog Havana Club ended with Brian passed out on the floor.|24x9
- He came to with a Cuban accent and hid from her so she would not feel mocked.|24x9
- He went to her cousin's wedding with a gadget around his neck to fix his voice.|24x9
- The gadget failed, her parents started a bread fight, and that was the end of it.|24x9
- She was selling food at the rally where Brian met her.|24x9
- The loud band and the smoke at the Havana Club gave Brian a migraine, and he fainted.|24x9
# amber-carny|Amber|Amber|Carnival worker who dumped Brian|Nicole Sullivan|21x9
> She lives in a van, bathes at a Taco Bell, and decided that Brian was not good enough for her.
- Brian could not work out her age and settled on either 27 or 61.|21x9
- Her van has an Insane Clown Posse logo outside and crushed Froot Loops inside.|21x9
- She watches Fuller House on a cracked iPad that belongs to her stepson.|21x9
- Brian called a monster truck "Grave Maker," and she took it very badly.|21x9
- He won her back for a while with cigarettes and Nicorette gum.|21x9
- She plans to enjoy both at once, a treat known to carnies as a "surf and turf."|21x9
- After the breakup she got even by swiping the Griffins' mail.|21x9
- She nearly left Brian because he could not recite some song lyrics that she loves.|21x9
- She has a tattoo of the Hormone Monster from Big Mouth on her arm.|21x9
# ladawn-babysitter|LaDawn|LaDawn|Babysitter who broke Stewie's heart||4x8
> She was young, pretty, and spoken for. Stewie handled the news with a tire iron.
- She got the job over a blob from the old cartoon The Herculoids.|4x8
- Stewie knocked out her boyfriend and shut him in the back of Brian's car.|4x8
- When she turned Stewie down, he drugged her and made it look like she had thrown a party.|4x8
- Lois fired her, and she cried but still left Stewie a mixtape.|4x8
- He went looking for her, but she was gone.|4x8
- Weeks went by before he remembered the boyfriend.|4x8
- Her name is a tribute to Liddane Sanders, who worked in production on the show.|4x8
# naomi-and-dale|Naomi and Dale Robinson|Naomi and Dale Robinson|Couple who asked Lois for a baby|Julia Sweeney and Jackson Douglas|8x0
> They had one enormous favor to ask, and one very lucky ticket. Neither worked out.
- Naomi shared a room with Lois in college, and for a while the two were more than friends.|8x0
- They met again at a reunion, and Peter got the wrong idea about why she wanted to visit.|8x0
- She and her husband, Dale, wanted Lois to carry a child for them.|8x0
- Meg volunteered to do it instead.|8x0
- A car crash killed them both on the very day that Dale won the lottery.|8x0
- Their story was never shown on Fox because of its abortion plot.|8x0
- Dale's voice belongs to Jackson Douglas, who was married to Alex Borstein at the time.|8x0
# tori-and-vic|Tori and Vic|Tori and Vic|Couple who kept Brian as a pet|Alexandra Breckenridge (Tori)|14x8
> Brian went home with a married woman. When her husband walked in, he took the only role available: family dog.
- Tori met Brian at a car wash and did not mention a husband.|14x8
- Vic is a Navy SEAL who is sore that he gets no credit for killing Osama bin Laden.|14x8
- Brian played the part of their new dog and kept it up because it had its benefits.|14x8
- Vic suspected that his wife was cheating, so he chained Brian outside to catch the man.|14x8
- Brian grumbled about it, and Tori skipped town and left him on the chain.|14x8
- Stewie, Chris, and Joe Biden came to get him out.|14x8
- Stewie found Brian there because of a tracking device in his neck.|14x8
- Vic gave Brian up only after his rescuers told him that it was the patriotic thing to do.|14x8
# hendersons|The Hendersons|Mr. and Mrs. Henderson|Brian's rich first owners|Cary Elwes and Judy Greer|19x16
> They were educated, wealthy, and happy to have Brian back. They just thought that he was a dog.
- An animal shelter found them by scanning a microchip that Brian never knew he had.|19x16
- Brian moved in with them because he was sick of the Griffins.|19x16
- They talked down to him and expected him to behave like a dog.|19x16
- Mr. Henderson served him Alpo, which he thought looked disgusting.|19x16
- They dropped a line from a TED Talk, and Brian thought they meant the movie Ted.|19x16
- Peter broke in and kicked them both in the head, Road House style.|19x16
- He went on trial for it and walked free, because every juror was Patrick Swayze.|19x16
- Brian only ended up at the shelter that found them because he got drunk on Peter's homemade moonshine.|19x16
- Their children have grown up and gone off to Harvard, a long way from Meg and Chris.|19x16
# emma-vet-nurse|Emma|Emma|Vet's nurse with firm beliefs||22x15
> She smells like dogs and loses tennis balls. To Brian she was perfect, right up until she mentioned church.
- She was the one who put a new tracking chip in Brian.|22x15
- Her car is so grimy that a passenger has to hang out of the window and call directions.|22x15
- She is an evangelical Christian, so Brian pretended to be one too.|22x15
- Their big date was a Christian rock show.|22x15
- She told him that she was waiting for marriage, and he lost his temper with the whole religion.|22x15
- His tantrum ended with a trip through time to talk Jesus into doing stand-up comedy.|22x15
- She plays tennis and keeps hitting the ball out of the court, which made her even better company for a dog.|22x15
- Brian spent the whole story trying to erase her religion, and he ended it singing hymns with Stewie.|22x15
# padma-tech-support|Padma|Padma|Tech support agent Brian flew to meet|Sheetal Sheth|14x20
> Brian called about a frozen computer and ended up on a plane to India.
- They flirted over the phone, and Brian told her plenty of lies about himself.|14x20
- Brian and Stewie traced her to a call center in Bangalore, where she stood up to be seen.|14x20
- She turned out to be engaged and called it off at a family party.|14x20
- Brian promised her father that he would cover the bill, although he had no money.|14x20
- He tried to win it on a quiz show and flopped, since he knew nothing about India.|14x20
- The flop convinced her not to marry him, and her sister took over the old fiance.|14x20
- She still thanked him, because he had saved her from a match she did not want.|14x20
- Her father was angry about the broken engagement because he had already paid for the wedding.|14x20
# miles-musket|Miles "Chatterbox" Musket|Miles Musket|Legendary founder who never shut up||2x12
> The colony threw him out because nobody could take another word. He started a town instead.
- After his exile he made friends with a magic clam that could talk.|2x12
- His story is a twist on Roger Williams, who was cast out and then founded Providence.|2x12
- Peter played the clam in a pageant about him and lost the costume to a wave.|2x12
- A waiter told Stewie that a placemat was a map to his treasure, and Peter fell for it.|12x1
- The hunt led to Block Island and the coffin of a man named Timmy Musket.|12x1
- A psychic's version of history gives the credit for Quahog to Griffin Peterson instead.|7x16
- His own crew threw him overboard because he would not stop talking about his plans for the new world.|2x12
- When the clam had finally heard enough, he thought about shooting it in its sleep. It was awake and saw him.|2x12
- After the clam left, he never said another word. Tuberculosis and a tomahawk to the head finished him off.|2x12
- Will Ferrell, the star of Anchorman and Elf, provides his nonstop voice.|2x12
# quiet-burp|Quiet Burp|Quiet Burp|Outlaw in a Western spoof||24x10
> He is an outlaw with highlights, a gluten-free diet, and terrible timing on dates.
- He leads the gang hired to guard a rich man named Vivienne on a train.|24x10
- He came into the saloon with curled hair because he had walked into the salon first.|24x10
- He took the middle side in the Civil War and kept the two-toned uniform.|24x10
- His backup plan for dodging the war was to live in Atlanta as Madeline.|24x10
- He opened a letter from Skidmore College nine years late.|24x10
- He passed gas on a date and unmasked a thief that way.|24x10
- His own gang tied him up so that they could collect the reward.|24x10
# lucy-stools|Lucy Stools|Lucy Stools|Schoolteacher and train robber||24x10
> By day she taught the children of Golden Stream. On the side, she robbed a rich man.
- She snatched a bag of money through a train window ahead of a rival gang.|24x10
- The cash was meant for the families of soldiers who had suffered under bad bone saws.|24x10
- She gave herself away by covering her face with a scarf when Burp broke wind.|24x10
- She had eight children with her late husband and somehow lost twelve.|24x10
- She and Burp got away from his gang thanks to a rockslide.|24x10
- Her schoolhouse was later turned into a disco called Studio One.|24x10
- She and Burp got ready to marry once a rockslide had flattened the gang that was after them.|24x10
# vivienne-tycoon|Vivienne|Vivienne|Bone saw tycoon of the Old West||24x10
> He made a fortune on saws that did not quite cut it.
- His Civil War business was bone saws, and they were not sharp enough.|24x10
- He hired Quiet Burp's gang to keep his money safe on a train.|24x10
- His cash was gone before the real train robbers had even climbed aboard.|24x10
- He put up a $5,000 reward to get it back.|24x10
- He came after the money himself and was crushed by falling rock.|24x10
- The thief reached in through the train window, so his hired guards had to chase the money on horses.|24x10
- Lucy Stools took it to help the families of soldiers who were hurt by his saws.|24x10
# guillermo-softball|Guillermo|Guillermo|The toy factory's softball ringer||1x5
> Mr. Weed had one plan for winning the company game. Peter threw a ball at it.
- Mr. Weed put him on the payroll purely to win the annual softball game.|1x5
- Peter hurt him with a bad pitch in practice and had to find a replacement or be fired.|1x5
- That search is what brought Peter and his new neighbor Joe together.|1x5
- Peter once saw him using Mr. Weed as a weight to lift.|1x5
- He is in the crowd at the theater when Peter breaks wind on stage.|2x7
- After hurting him, Peter dreaded going back to his old line of work, which he says was modeling underwear.|1x5
# dr-kaplan|Dr. Kaplan|Dr. Bruce Kaplan|Brian's psychiatrist||2x4
> Brian had a bladder problem. This man worked out that it was really a Lois problem.
- The Griffins sent Brian to him over a series of puddles in the house and one at the supermarket.|2x4
- His first guess was a midlife crisis, so Brian went off to see the world.|2x4
- Brian told him about a dream borrowed from Logan's Run, where nobody lives past 30.|2x4
- The clue that cracked it was a water fight that Lois and Peter had while washing the car.|2x4
- He got Brian to say out loud that he was in love with Lois.|2x4
- Brian came home from his travels sure that he was cured, and then had another accident.|2x4
- His voice is Sam Waterston, the longtime prosecutor of "Law & Order."|2x4
- He was called back to treat Brian's cocaine habit. Brian decided that he did not need the help and fired him.|3x1
- He also saw Brian about his fear of being left alone. Another actor filled in for Sam Waterston that time.|2x13
# meredith-nanny|Meredith|Meredith|Lois's beloved childhood nanny||20x7
> Lois grew up believing that her nanny had just walked away. The funeral told her otherwise.
- She was the one grown-up in the mansion who had time for young Lois.|20x7
- The two of them used to pass the time beside a pond.|20x7
- Carter had an affair with her and then fired her once Babs found out.|20x7
- Lois got the truth from her sister, Jacqueline, whose eyesight comes and goes.|20x7
- Carter blamed the affair on Babs and a five-year headache brought on by a Phil Collins song.|20x7
- He had a copy of the pond built near the mansion to make it up to Lois.|20x7
- Lois gave the eulogy at her funeral and then would not speak to her father on the long drive home.|20x7
# stu-griffin|Stu|Stu Griffin|Stewie at 35|Seth MacFarlane|4x30
> Stewie set off to meet his father and found himself instead. He was not impressed by what he had turned into.
- He is Stewie as a grown man, met on a trip into the future.|4x30
- He is a timid, lonely clerk at an electronics store, and he dreads working the returns counter on Tuesdays.|4x30
- Stewie first spotted him on television and hoped that he was looking at his real father.|4x29
- An accident at the pool as a baby is what made him so timid. Stewie went back and fixed it.|4x30
- Stewie's meddling with his life cost him his job.|4x30
- He has news from history: Walt Disney was thawed out, and the tales of Jesus's powers were a bit exaggerated.|4x30
- He took little Stewie to dinner with the family and told them his name was Pablo.|4x30
- He had never had a girlfriend. A date that Stewie set up with a coworker went so badly that she told everybody, and he lost his job.|4x30
- He was only using his time travel for a vacation when Stewie jumped onto him and rode along.|4x30
# francois|François|François|Bonnie's admirer in Paris||9x17
> He had charm, a French accent, and a lot in common with Joe. That last part was the trouble.
- He took a shine to Bonnie when she and Lois went to Paris.|9x17
- He gets around in a wheelchair, just like the husband Bonnie had left at home.|9x17
- He borrowed his romantic lines from Meat Loaf's "I'd Do Anything for Love."|9x17
- He admitted that Paris has its problems too, chiefly mimes attacking other mimes.|9x17
- Lois came back from shopping and found him in Bonnie's room.|9x17
- His bad luck was that Lois called Joe, who flew to Paris even though he hates to fly.|9x17
- He lost Bonnie to a trick. Joe seemed to be standing on his own legs, but Quagmire was behind him and moving them.|9x17
- When he lost Bonnie, he told her she was better off. After three years of the accent, she would have seen that he was a jerk like the rest.|9x17
# daggermouth|Daggermouth|Daggermouth|The most feared fish in Quahog||3x10
> A monster of the deep with a price on its head. It was also a machine with a merchandise line.
- It was a legendary killer fish, and there was a reward for anybody who caught it.|3x10
- Peter went after the reward because he needed the money.|3x10
- Seamus warned Peter about it before he set out.|3x10
- It turned out to be a robot, built by a fisherman named Salty to sell souvenirs.|3x10
- It ends the story with a show of its own, called Daggermouth and Boom Boom.|3x10
- A punk band from Vancouver took its name.|3x10
- Seamus could not describe it very well. He says that his glasses were still being made at the time.|3x10
- The reward for killing it was $50,000. Peter ended up with the same amount as hush money and paid off the house.|3x10
- Its cartoon was picked up by Nickelodeon and pairs it with a cat named Boom Boom.|3x10
# salty|Salty|Salty|Fisherman who faked a sea monster|Brian Doyle-Murray|3x10
> Everybody thought a fish had killed him. He was alive, well, and working on a television pitch.
- The town believed that the killer fish Daggermouth had finished him off.|3x10
- He had really built the fish himself, as a robot, to sell merchandise.|3x10
- He pitched Daggermouth to Nickelodeon as a series.|3x10
- He gave Peter $50,000 to keep the secret.|3x10
- His plan worked. By the end of the episode, his robot fish has a television show of its own.|3x10
- The money he paid Peter saved the Griffins' house, which the bank had already sold out from under them.|3x10
# hennessey|Hennessey|Hennessey|Rival fisherman|Michael Chiklis|3x10
> Peter took up fishing for a living. This man took up making him regret it.
- He was a fellow fisherman who picked on Peter from the start.|3x10
- He sent Peter to a "great fishing spot" that turned out to be Sharon, Massachusetts.|3x10
- Following his directions, Peter's boat crashed into a bar mitzvah.|3x10
- His voice belongs to Michael Chiklis.|3x10
- He was not the only one who was rude. The other fishermen at the docks laughed at Peter, too.|3x10
- Peter had borrowed $50,000 for the boat that this man sent to a town with no sea.|3x10
- The boat trip he planned for Peter ended with Peter running over Mordecai, the Dancing Yiddish Clown.|3x10
- He put up a sign at Peter's fish stand that made a filthy claim about Peter and the fish.|3x10
- He dared Peter to go after Daggermouth because he was hoping that Peter would fail.|3x10
# black-knight|The Black Knight|The Black Knight|Star of the Renaissance fair|Will Ferrell|3x9
> He was Peter's boyhood hero. Then Peter met him as a grown man, and the armor came off.
- Peter remembers him as a hero who once rescued him, but Peter had been given LSD that day and told it was a cheeseburger.|3x9
- Peter lost his job at the toy factory and tried out as a jouster to be near him.|3x9
- He got jealous over his girlfriend, Maid Madeline, and chased Peter away.|3x9
- Mort was so afraid of him that he ran away from their joust.|3x9
- He lost to Peter after hearing, in the middle of the match, that his Hyundai was being towed.|3x9
- Peter was offered his job as the champion and turned it down.|3x9
- He chased Peter off in front of Peter's whole family.|3x9
- Peter tried to tell him about the childhood rescue, and he was too busy shaving to listen.|3x9
- Peter dug a moat around the house to keep him out, long before the two of them met again.|1x1
# dallas-portland|Dallas Portland|Dallas Portland|The reporter who replaced Tom Tucker|Ken Marino|14x18
> He is named for two cities and handsome enough for both.
- He is the younger, better-looking man who took over Tom Tucker's news desk.|14x18
- The wives in the neighborhood got together just to watch him read the news.|14x18
- He came out to cover Tom's threat to jump.|14x18
- Peter pretended to be the desperate one, which gave Tom the chance to look like a hero on camera.|14x18
- The station had been grooming him for the desk while Tom was still on the billboards.|14x18
- He lost the job as fast as he got it. Tom's rooftop rescue drew such good ratings that the station took Tom back.|14x18
- His big break was covering the story of Peter, whose family had left him behind at the mall.|14x18
# shelby-jeweler|Shelby|Shelby|The jeweler Brian lied to||14x18
> She could spot a real diamond. Spotting a fake millionaire took a little longer.
- She works at a store called Jason Jewelry, where Brian met her.|14x18
- Brian told her that he was a millionaire.|14x18
- He bought a $10,000 ring to keep the act going.|14x18
- Chris swallowed the ring because he took it for a lug nut.|14x18
- She minded the lying more than she minded his empty wallet.|14x18
- Brian had planned to take the ring back and get his money after he impressed her.|14x18
- Brian rushed back to return the ring just before closing, and Chris finally lost it, and everything else, right in front of her.|14x18
# gloria-ironbachs|Gloria Ironbachs|Gloria Ironbachs|Lawyer who tried to fix Peter|Candice Bergen|2x8
> She set out to teach Peter some respect. It worked too well, and then Lois had to undo it.
- She is a feminist lawyer who took the case when Peter's joke got him sued.|2x8
- She said that the case would go away if Peter took a sensitivity class at the community center.|2x8
- The class did nothing for him, so he was sent on a women's retreat.|2x8
- She insulted Lois's family at a charity dinner, and the two of them got into a fight.|2x8
- Her suit was torn before that fight was over.|2x8
- She looked down on Lois for staying home with her children, and Lois answered that feminism is about having a choice.|2x8
- Her fight with Lois woke up the old Peter and undid all of her work.|2x8
# sarah-bennett|Sarah Bennett|Sarah Bennett|The co-worker who sued over a joke|Faith Ford|2x8
> Peter told her a joke. She told a lawyer.
- She heard one of Peter's jokes at the factory and did not find it funny.|2x8
- She sued, with Gloria Ironbachs as her lawyer.|2x8
- The case is the reason that Peter went to sensitivity training and then to a women's retreat.|2x8
- Faith Ford is her voice. She and Candice Bergen, the voice of the lawyer, are also together in the show's Murphy Brown gag.|2x8,2x11
- Her lawsuit really did change Peter. He came back from the retreat so sensitive that he took a pregnancy test and hogged the mirror.|2x8
- Peter told her the joke because he had just decided that he was a brilliant comedian.|2x8
- She can be seen waiting in line at a fancy restaurant years later.|4x28
# boothbishop|Boothbishop|Boothbishop|The British driver Peter robbed||6x12
> He was out for a drive in a classic green Mini. Then a pirate ship on wheels pulled up beside him.
- He was attacked on the road while Peter was living as a pirate.|6x12
- The two of them fought with swords through the car windows, with one driver's wheel on the right and one on the left.|6x12
- Cannons blasted from car to car, like two warships meeting.|6x12
- Peter's crew made off with a load of spices, tobacco, and sugar cane.|6x12
- His name comes back years later in another episode with British characters.|17x8
- He was driving a green Mini, the small classic kind from before BMW made them bigger.|6x12
# anna-vet-intern|Anna|Anna|Chris's girlfriend from the vet's office|Amanda Bynes|6x12
> Chris won her heart by being himself. Then he took dating advice from his father.
- She worked as an intern at the animal hospital, where Chris met her.|6x12
- Chris sang "Crazy for You" to her.|6x12
- Peter told Chris to be mean to her, and she broke up with him for it.|6x12
- Her hair is red in the publicity art and blonde in the episode.|6x12
- She is counted among Chris's past girlfriends in a later story.|20x18
- Chris hit Brian with a chair so that he would have a reason to go back to the vet and tell her that he was sorry.|6x12
- She forgave him and took him back.|6x12
- The vet she interned for is Dr. Jewish, who treats most of the animals on the show.|6x12
# adrien-beaky|Adrien Beaky|Adrien Beaky|The parrot who made Peter a pirate||6x12
> One stolen bird, one eye patch, and Peter had a whole new career.
- Peter stole him from the vet's office.|6x12
- Having a parrot on his shoulder is what turned Peter into a pirate.|6x12
- His name is a pun on the actor Adrien Brody.|6x12
- He died of his battle wounds back at the vet's, and word is that he did not go with much dignity.|6x12
- Peter was sad only until a pipe organ took his mind off it.|6x12
- The theft gets a mention again in season 21.|21x2
- He turns up alive in a season 19 ending, along with other creatures that were supposed to be dead.|19x7
- Joe is the one who said that Peter looked like a pirate with him on his shoulder.|6x12
# jamie-handyman|Jamie|Jamie|The handyman Meg and Lois fought over|Justin Hartley|20x18
> He came to fix a few things around the house. He left it in pieces, and so did a rocket.
- Meg and Lois both fell for him and competed for his attention.|20x18
- The sight of him makes Lois blurt out, "Bocce balls!"|20x18
- Meg tried stilts to get him to notice her.|20x18
- He was launched by rocket into the power lines, said he was fine, and was hit by a truck.|20x18
- Arby's did the food at his funeral, where guests were told to litter.|20x18
- He has an identical twin from Florida, and Stewie went home in the twin's luggage.|20x18
- Lois called him because Stewie had been thrown through a bedroom wall by a treadmill.|20x18
- His twin brother turned up at the funeral. He is a masseuse who only does inner thighs.|20x18
# chase-stuntman|Chase|Chase|Stunt star of the internet|Karan Brar|21x18
> He makes dangerous videos with his dog. Ask what happened to the last dog.
- He is an influencer who lives in a TikTok house full of ring lights.|21x18
- He calls every one of his dogs Rover, and Brian was Rover IV.|21x18
- The number is there because his stunts keep killing the dogs.|21x18
- Stewie and Brian had been trying to cheat him out of a reward.|21x18
- He offered $1,000 for his lost dog, who looked exactly like Brian.|21x18
- He hung Brian from a drone over the ocean to sell a slippery product, until Chris tackled him at the controls.|21x18
- The product he was selling was a Fire & Ice jelly, and a pool full of it broke Brian and Stewie's fall.|21x18
# dennis-boyfriend|Dennis|Dennis|Bruce's second husband||23x13
> He met Bruce on a trip that went very badly for somebody else. By Christmas they were married.
- He met Bruce, Jeffrey, and Stewie on vacation and told them there would be a "sacrifice" on the volcano. It was a group selfie.|23x13
- He comforted Bruce after sharks killed Jeffrey.|23x13
- He was Bruce's new boyfriend by the next fall.|24x2
- He and Bruce are married by the Christmas of season 25.|25x0b
- He offered to go home with Bruce on the boat that was carrying Jeffrey's casket.|23x13
- Stewie knew him while playing Desmond Voyage, the fussy character he uses on trips.|23x13
- He met the others at the White Lotus Bermuda, a resort that spoofs the HBO series.|23x13
# bj-bruce-jeffrey|B.J.|Bruce Jeffrey|Bruce's son|Mike Henry|25x0b
> His name is a tribute to the man his father lost. He also has a job lined up on another show.
- He is the son of Bruce and the brother of Liza, and the Griffins learned about him at the Christmas festival.|25x0b
- The letters stand for Bruce Jeffrey, in honor of Bruce's late husband.|25x0b
- Mike Henry, who also plays Bruce, is his voice.|25x0b
- He is due to be a main character in the spinoff Stewie, planned for 2027.|25x0b
- In the spinoff, he is one of the classmates at Stewie's new preschool, and he loves to gossip.|25x0b
- His arrival gives Liza a little company. She was born three seasons earlier, while Jeffrey was still alive.|22x1,25x0b
- He has a stepfather named Dennis, since Bruce had married again by that Christmas.|25x0b
# the-devil|The Devil|The Devil|Tired boss of Hell|Kieran Culkin|25x0
> He never asked for this job. One day with Stewie and Brian was enough to make him quit it.
- Stewie and Brian met him after they were killed by an SUV.|25x0
- He says that he did not want the job, and that it comes with a lot of office chores.|25x0
- Their constant complaints made him walk out and leave the two of them in charge.|25x0
- A pep talk got him to come back to work.|25x0
- He keeps a list of sins, and it includes things that Stewie and Brian did many seasons ago.|25x0
- He gave Stewie and Brian a tour, and they responded by organizing the dead into a union.|25x0
- What brought him back was hearing that the fear of Hell keeps the whole world from falling apart.|25x0
# steve-bellows|Steve Bellows|Steve Bellows|Criminal out to get Joe|Ed Asner|3x4
> Joe put him away. He spent his time in prison planning a visit.
- He is one of the toughest criminals Joe ever sent to jail.|3x4
- He was locked up in the same prison as Joe and the guys after the fire at the bar.|3x4
- He planned to kill Joe and all of his friends at midnight on Saturday.|3x4
- Ed Asner is the actor who gives him his gruff voice.|3x4
- Joe and the guys were in his prison only because they were blamed for a fire that they did not set.|3x4
- His plan fell apart because Lois got the real arsonist to confess, and the guys were let out just in time.|3x4
- Joe warns his cellmates that this man once shot somebody to death just for snoring.|3x4
- He found the cell empty and stabbed himself to see what it was like. It hurt, so he decided that he belonged in prison.|3x4
# eliza-pinchley|Eliza Pinchley|Eliza Pinchley|The neighbor girl Stewie tried to refine||3x4
> Stewie bet that he could teach her to speak like a lady. He won for almost a whole party.
- She is the daughter of Nigel Pinchley, the Englishman who took over the Drunken Clam.|3x4
- Stewie bet Brian that he could cure her of her Cockney accent before her birthday party.|3x4
- The story follows My Fair Lady, with Stewie as the teacher.|3x4
- She spoke beautifully at the party until an accident brought the old accent right back.|3x4
- Her father was hanged, and she was sent to an orphanage.|3x4
- She wrote Stewie a letter that included her plan to kill Lois.|3x4
- Stewie thought that her letter was lovely.|3x4
- It took two people to voice her. Tara Strong did the talking and Michelle Horn did the singing.|3x4
# amanda-rebecca|Dr. Amanda Rebecca|Dr. Amanda Rebecca|Host of the marriage tapes|Victoria Principal|2x13
> She was hired to save the marriage. Peter could not take his eyes off the screen, which was not the same thing.
- She is an adult film star who is the host of a set of marriage counseling tapes.|2x13
- Peter got hooked on the tapes, but not on the advice.|2x13
- Lois won him back by adding a scene of her own to one of the videos.|2x13
- Two moments from her story come back in a season 4 montage.|4x14
- Her voice is Victoria Principal, one of the stars of Dallas.|2x13
- Peter hid what he was up to while he watched her tapes, and the moment was good enough to be shown again later.|4x14
- The marriage advice was only a cover for selling adult videos of herself.|2x13
# luke-inmate|Luke|Luke|Meg's prison pen pal|Chace Crawford|8x11
> He wrote a good letter. The trouble started when he delivered himself.
- He was an inmate at the local prison, and he and Meg got to know each other by mail.|8x11
- Meg slipped away from home to visit him.|8x11
- He broke out and went straight to her.|8x11
- Peter told Joe about him, and Meg was locked up for hiding him.|8x11
- Stewie compared him and Meg to a wild woman who meets an even wilder man.|8x11
- He got out during a prison riot and hid in Meg's bedroom.|8x11
- Peter figured out who he was by looking up the episode in TV Guide.|8x11
# martha-hotline|Martha|Martha|Brian's co-worker at the hotline|Kristen Bell|16x7
> She was about to say she was sorry. The police showed up first.
- She worked with Brian at a suicide hotline, a job he took because he owed Lou Spinazola rent.|16x7
- She was not interested in Brian, so he studied her Facebook page for clues.|16x7
- Lou planted drugs in her desk, and Brian went along with it.|16x7
- She apologized to Brian just as the police came for her.|16x7
- Then she attacked him, and he broke a leg on the stairs.|16x7
- She is voiced by Kristen Bell. When the show made fun of the actress a season later, somebody else did the voice.|16x7,17x7
# toby-kidney|Toby|Toby|Meg's Valentine's Day date|Keir Gilchrist|11x12
> Other boys take a girl's heart. He was more practical about it.
- He went out with Meg on Valentine's Day and stole one of her kidneys.|11x12
- Meg said that he still had to spend the whole day with her.|11x12
- He gave the kidney back in the end, and Meg keeps it in her bedroom.|11x12
- He also removed a conjoined twin that Meg never knew she had, and used it as a bookmark.|11x12
- Their day together is set to Frank Sinatra singing "Let's Fall in Love."|11x12
- He met Meg online, and he stole the kidney for his boss, not for himself.|11x12
- He really did like her, and by the end of the day he had fallen for her.|11x12
# mr-cow|Mr. Cow|Mr. Cow|Talking cow and star witness|Ricardo Montalban|6x8
> Every whistleblower takes a risk. This one was also on the menu.
- He is a talking cow created by genetic engineering.|6x8
- Peter found him after sneaking into the plant that supplies McBurgertown.|6x8
- The two of them escaped together so that he could tell the world about the company.|6x8
- He was one of the last roles of Ricardo Montalban, who died a year and a day after the episode aired.|6x8
- He offered Peter and Brian a deal: get him out, and he would tell the public everything.|6x8
- Guards chased the three of them down a hallway full of doors, like something out of an old cartoon.|6x8
- His story did what Peter's lawsuit could not, and it hurt the burger company badly.|6x8
- He told the public to eat more salad, then hoped to move in with the Griffins. They said that he would be too much work.|6x8
- He lost his wife at the same slaughterhouse, and that is why he wanted to talk.|6x8
# mother-maggie|Mother Maggie|Mother Maggie|Host of the Jolly Farm Revue|Anne Hathaway; Katharine McPhee|8x13
> She keeps a farm full of puppets in line. Peter thinks that she is speaking right to him.
- She is the host of the American version of Stewie's favorite show, Jolly Farm.|8x13
- She was introducing the letter T when Stewie pulled off his disguise on the air.|8x13
- Peter got so attached to her that he said they were like twins separated at birth.|10x18
- Her show was canceled, and Peter took it hard.|10x18
- On the American show, Katharine McPhee took over her voice from Anne Hathaway.|8x13,10x18
- An earlier Mother Maggie, voiced by Lauren Graham, was part of the British show that Stewie ran away to join. He found a shabby set and an unkind cast.|3x20
- She told the children watching that her show was ending so that she could have fertility treatments.|10x18
- Her face is on the box of a toy that Stewie bought at the mall.|12x8
- The British one is blonde, rude, and a heavy smoker. The American one has dark hair.|3x20,8x13
# randall-jolly-farm|Randall|Randall|The rude boy on the Jolly Farm set||8x13
> Every cast has one. This one also had the girl.
- He was one of the young actors on the Jolly Farm Revue.|8x13
- Stewie could not stand him, even before finding out that he was Julie's boyfriend.|8x13
- He was no better as a boyfriend than he was as a co-star.|8x13
- Julie went back to him after Stewie gave up his disguise.|8x13
- He did not care for Stewie either, whom he knew as a new girl named Karina.|8x13
- Julie liked Karina so much more than him that she wished Karina were a boy.|8x13
# prince-faisal|Prince Faisal|Prince Faisal|The prince Meg almost married||10x20
> He asked politely, and he offered her a plane ticket home. Nobody told Stewie that part.
- His father bought Meg from kidnappers because he wanted a bride for his son.|10x20
- He told Meg that he would fly her home if she did not want to marry him.|10x20
- She liked him and said yes.|10x20
- Stewie shot him a moment later, thinking that this was a rescue.|10x20
- Stewie wiped Meg's memory, because she remembered that he had died but not who did it.|10x20
- He and his father were on a yacht on the Seine when Meg was brought to him.|10x20
- Meg went home remembering nothing about him or the wedding they almost had.|10x20
# mr-stone|Mr. Stone|Mr. Stone|Head of an anti-smoking campaign|John Viener|12x15
> He needed the sickest smoker in town. Then he needed him to stay that way.
- He made Peter the face of a campaign against cigarettes.|12x15
- Peter had to look terrible for the ads, so he had to keep on smoking.|12x15
- He dropped Peter after a NASCAR event, when he saw that his spokesman was nothing special.|12x15
- Peter Dinklage was announced for the part, but John Viener is the one who voices him.|12x15
- He spotted Peter at a clinic, while Lois was trying to get Peter to quit.|12x15
- His campaign made Peter famous and much sicker, and Lois had to watch it happen.|12x15
- He works at an ad agency with a lazy third partner. It is called Anderson, Wheeler & Thirdname.|12x15
- Peter begged to keep the job, so he told him to touch his toes. Peter could not do it.|12x15
# mrs-wilson|Mrs. Wilson|Mrs. Wilson|Peter's third grade teacher|Debbie Reynolds|7x6
> She taught Peter in third grade when he was a boy. Then she had to do it all over again.
- She teaches at Martin Mull Elementary.|7x6
- Peter came back to her class as a grown man because he had never finished third grade.|7x6
- He told the class a rude story about her and forgot that she was the teacher in it.|7x6
- She is among the dead people Peter sees in a later vision, although the show never said how she died.|18x17
- She let Peter pass because he won the spelling bee, thanks to a word that he knew by heart.|7x6
- Her best student was Omar, whom Peter teased.|7x6
- Debbie Reynolds plays her, in the same episode as her real daughter, Carrie Fisher.|7x6
- One of the boys in her class looks exactly like a small Quagmire.|7x6
# omar-speller|Omar|Omar|Star of the third grade|Chace Crawford|7x6
> He was the best speller in the room until one word got in his way.
- He was the top student in the class that Peter joined.|7x6
- He was the one to beat at the spelling bee.|7x6
- The word that knocked him out was "coagulate."|7x6
- Peter won the bee once he was gone, and that let him pass third grade.|7x6
- Peter teased him in class, even though Peter was the only grown man in the third grade.|7x6
- He lost to a man who knew one winning word by heart.|7x6
- He and Peter were classmates only because the brewery would not promote Peter until he finished third grade.|7x6
# flappy|Flappy|Flappy|Owner of the pancake house||2x5
> He runs a pancake house with a big heart. Meg took full advantage of it.
- He owns Flappy Jack's House of Pancakes.|2x5
- He hired Meg as a waitress when she wanted to buy a Prada bag.|2x5
- He believed that she was a single mom and that Stewie was her baby.|2x5
- Meg added that the baby had a drug problem, and the tips got better.|2x5
- A kind redheaded server helped Meg get the job. The script calls her Delores.|2x7,2x5
- Meg's story worked too well. A worried customer called child services, and Stewie was sent to a foster family.|2x5
- Stewie played along at his restaurant because he got pancakes out of it.|2x5
- The child services worker got Meg's details from him. He had no idea what she was up to.|2x5
- He is in the audience at the Brine when Lois's theater group puts on The King and I.|2x7
# leonard-cornfeathers|Leonard Cornfeathers|Leonard Cornfeathers|Casino boss|Bobby Slayton|1x6
> Peter told him a tall tale. He came back with a taller one.
- He is in charge of the casino where Lois gambled away the family car.|1x6
- Peter claimed to be part of the tribe so that he could get the car back.|1x6
- He made up a vision quest to see if Peter meant it.|1x6
- The joke was on him, because Peter really did have a vision. It was the Fonz.|1x6
- Peter and Chris talked their way through his test and got the car back.|1x6
- The quest that he invented did some good. It got Peter to look at Chris's drawings and give up on making him a scout.|1x6
- The casino that he runs is called Geronimo's Palace, and it is where Lois caught gambling fever.|1x6
- Look closely and his neck is a different color from his face and hands. The makers point it out in their commentary.|1x6
- He is in the crowd at the Brine for the local production of The King and I.|2x7
# snuffles|Snuffles|Snuffles|The Griffins' other dog||19x2
> Brian found a photo of himself with the family. It was not him.
- Snuffles was a dog who lived with the Griffins.|19x2
- Brian came across an old picture of Snuffles and thought that he was looking at himself.|19x2
- Stewie told Brian who was really in the photo.|19x2
- Snuffles was hit by a car, according to Stewie.|19x2
- Snuffles comes up in an episode about replacing old friends, on the day Stewie goes through the family photos for a collage.|19x2
- So far, that photo is the only time the show has brought Snuffles up.|19x2
# rufus-griffin|Rufus Griffin|Rufus Griffin|Peter's movie-making cousin||2x9
> He took Hollywood's biggest hits and made them his own, one title at a time.
- He is Peter's cousin, and he made blaxploitation takeoffs of Hollywood hits, including one on Back to the Future.|2x9
- His golf comedy was called Caddyblack.|2x9
- His firefighter movie was Blackdraft.|2x9
- For his version of Kramer vs. Kramer, he just put the word "Black" in front.|2x9
- Peter was amazed a season later to find a Black ancestor, and seemed to forget all about him.|3x14
- He came up in the same episode in which Peter begged the networks to save a show about the Gumbel brothers.|2x9
# ulysses-griffin|Ulysses S. Griffin|Ulysses S. Griffin|The Griffin who ended the Civil War||2x18
> Some generals win with strategy. This one won with a strong stomach.
- He is a Griffin ancestor from the time of the Civil War.|2x18
- He beat Robert E. Lee in a drinking contest, and that settled the war.|2x18
- He is modeled on General Ulysses S. Grant.|2x18
- The real Lee was known for not drinking at all, so it was hardly a fair fight.|2x18
- He is one of several ancestors whom Peter credits with a big moment in history. Another is said to have invented golf.|2x18,2x4
- He comes up in the same episode in which Peter starts a country of his own.|2x18
- He was Peter's great-great-uncle and the top general in the Union Army, if you believe Peter.|2x18
- His peace deal with Lee had one catch: slavery would end, but the South still would not have to read.|2x18
# griffin-ancestors|The Griffin Ancestors|The Griffin Ancestors|Peter's very odd family tree||2x8
> Whatever Peter is about to do, somebody in his family did it first. Most of them did it badly.
- Huck Griffin rode a raft down the river, which Peter took as proof that he could handle a boat.|2x8
- Angus Griffin, from Scotland, came up with golf.|2x4
- Jabba the Griffin was a very large great-great-uncle who looked like somebody from Star Wars.|2x17
- Osias Griffin was one of the first people to own a telephone.|3x14
- Thomas Griffin was a famous philosopher.|3x14
- King Arthur Griffin sat on a throne.|4x13
- One great-aunt was Ella Fitzgerald Griffin, and another was known as Legs Go All the Way Up Griffin.|4x28,10x7
- Before Stewie, the last star in the family was a great-aunt who was a queen of the burlesque stage.|14x11
# james-the-cat|James|James the Cat|Quagmire's cat||7x12
> He was orange, he had a comfortable home, and he ran into Peter.
- He belonged to Quagmire, who thought at first that he might be hiding under the house.|7x12
- Peter and the guys shaved him as a prank, and it killed him.|7x12
- Peter kept on going because he had heard that cats have nine lives.|7x12
- Quagmire offered a reward for him, and Peter tried to collect it.|7x12
- He was white in early drawings. Seth MacFarlane found that dull, so he became orange.|7x12
- Peter's blunt confession about him is echoed by one that Brian makes to Quagmire a season later.|8x18
- He was a stray, and Quagmire loved him so much that he forgot about his friends.|7x12
- He was shaved while Quagmire was out buying him a birthday present.|7x12
- When Cleveland came to borrow a lawn mower, Quagmire spoke as the cat in a high voice to get out of lending it.|7x12
# loka|Loka|Loka|Chris's accidental wife||4x13
> One dance, and Chris was a married man. Nobody had explained the custom to him.
- She is the daughter of a chief in the South American village where Chris went with the Peace Corps.|4x13
- Chris got the whole village dancing, and by local custom that made her his wife.|4x13
- Chris's trouble in Mexico years later is a lot like his time with her.|15x19
- She still counts, which means that his later wedding was not his first.|19x5
- Her village liked Chris until he said that he was a freshman. Then everybody grabbed a spear, just like the students back home.|4x13
- Chris left her behind when his family fled by seaplane.|4x13
- Her father is Chief Oleki, and she has a brother named Hidalgo.|4x13
# carrie-dog-lover|Carrie|Carrie|Quagmire's dog-loving fiancee||20x3
> She had a pack of rescue dogs. He had a secret and a borrowed pet named Brian.
- She met Quagmire on Halloween while she was out with her niece. She told him that she was the Purge.|20x3
- Quagmire hid his dislike of dogs and had Brian play his pet.|20x3
- He told her that the dog was named Harvey, then Bob Weinstein, then Spot.|20x3
- Brian handed her an engagement ring to get Quagmire in trouble, and she said yes.|20x3
- Quagmire said "walk" at the engagement dinner, and all of her dogs went wild.|20x3
- She lost her fiance when he finally admitted that he cannot stand dogs.|20x3
- She said that she could have lived with the truth about the dogs, but not with the lie.|20x3
# dr-snelling|Dr. Snelling|Dr. Snelling|Peter and Lois's therapist|Alfred Molina|24x5
> His advice is good. It is everything else about him that you have to watch.
- He told Peter to write a letter to his dead father.|24x5
- He had the wrong idea, because the Francis on Peter's mind was a new waitress at the Clam.|24x5
- He puts out a weekly newsletter with exactly one joke in it.|24x5
- He has sent Lois texts that no therapist should send.|24x5
- Lois was the one who brought Peter to him, because she thought that Peter was grieving.|24x5
- His homework worked by accident. Peter's letter won Lois back, although he had been thinking about a waitress all along.|24x5
- He also told Peter to spend more time with his kids.|24x5
# commander-bensinger|Commander Bensinger|Commander Bensinger|Head of Quahog's space program|Keith David|23x15
> He is looking for somebody to send to Mars. He would rather not get them back.
- He runs QuESO, the local space program.|23x15
- His plan is to send one student to Mars, and he is after losers, not the best and brightest.|23x15
- Meg narrowly won the seat over Seamus, whose wooden limbs were against the rules.|23x15
- The flight came down in the ocean, and Meg and Lois were both rescued.|23x15
- Consuela was sorry to hear that his program has nothing to do with cheese.|23x15
- He blamed the crash on Lois's extra weight, and she was still arguing with him about the number while they were being rescued.|23x15
- Lois climbed onto his rocket to stop the launch, and it took off anyway.|23x15
# widow-lloyd|Widow Lloyd|Widow Lloyd|Preston's mother|Debra Wilson|23x0b
> Widow is her first name. As far as anyone can tell, her husband is fine.
- She is the mother of Preston Lloyd, Peter's boss at the brewery.|23x0b
- Her first name really is Widow, although her husband still seems to be alive.|23x0b
- She ended up with the Christmas tree brooch that Lois has had since she was a girl.|23x0b
- Peter had given the brooch away in an office gift swap, so he sneaked into a senior home to steal it back.|23x0b
- Peter borrowed her glaucoma sunglasses to look like the Terminator.|23x0b
- Lois let her keep the brooch. The Griffins pinned it on her in her sleep, stabbed her by mistake, and never noticed.|23x0b
# peter-hologram|Peter's Hologram|Peter's Hologram|The better Peter from the carnival||21x6
> Peter had a copy made to do the boring parts of his life. The copy decided to keep the rest too.
- It came out of the Holo-Maker 9000 at a Halloween carnival.|21x6
- Peter trusted the machine as soon as he heard that Star Trek used the same technology.|21x6
- Peter told some lies when he described himself, and one of them was that he has a black belt.|21x6
- It wanted the family for itself and locked Peter in the basement.|21x6
- It learned about feelings from a single episode of This Is Us.|21x6
- When it takes a beating, it flickers into Homer Simpson and Fred Flintstone.|21x6
# terminator-peter|Terminator Peter|Terminator Peter|Killer robot from the future||19x13
> Stewie drew up a robot to punish Lois for a plate of broccoli. The future built it, and then sent it after Stewie.
- Stewie came up with the design but gave up on it because nobody could build it yet.|19x13
- An older Brian reprogrammed it to kill Stewie after an Instagram comment ended their friendship.|19x13
- It got its clothes from the real Peter, who tossed them out of a restroom window at the Clam.|19x13
- It walked into the Clam with no weapon and came out with a gun of Cleveland's.|19x13
- It shot Ernie the Giant Chicken and took his motorcycle.|19x13
- It backed down at a motel when Brian stepped in front of Stewie.|19x13
- It sang "Here Comes the Hotstepper" at karaoke with the real Peter.|19x13
# baby-squirrel|The Baby Squirrel|The Baby Squirrel|Orphan raised by Chris and Stewie||19x3
> Two brothers, one tiny orphan, and a very good Christmas card. Then Brian came home.
- Peter cut down its tree with a chainsaw because he was looking for the Keebler elves.|19x3
- Chris and Stewie took it in and raised it as if they were its parents.|19x3
- They had a Christmas card photo taken with it at Sears.|19x3
- They set the video of its first steps to "I Love L.A." after turning down a long list of songs about walking.|19x3
- Brian killed it.|19x3
- The brothers went to couples counseling with Bruce afterward.|19x3
# zac-sawyer|Zac Sawyer|Zac Sawyer|Stewie's teenage disguise|Seth MacFarlane|6x8
> The coolest kid at James Woods High was a baby in a costume.
- Stewie made him up to prove that he could be popular in high school.|6x8
- He won over the school, Connie D'Amico included.|6x8
- He came back so that Stewie could get into a television studio and say sorry for Brian.|12x11
- He stormed out of that studio to the sound of "Here I Go Again."|12x11
- His third outing came in season 18.|18x4
- Connie finally saw through him and embarrassed him at school. He got even, and the police took her away.|6x8
- Stewie created him to win a bet with Brian, who gave him one week.|6x8
# lando-griffin|Lando Griffin|Lando Griffin|Peter's teenage disguise|Seth MacFarlane|2x14
> He was cool, he was gone too soon, and he was Peter in a jacket.
- Peter went undercover at the high school to stop kids from licking toads.|2x14
- He sang the students out of the habit with a number based on Grease.|2x14
- He promised to take Meg to the Winter Snow Ball and then dropped her for Connie D'Amico.|2x14
- He told the whole dance that he should have come with Meg.|2x14
- He was reported dead at Deadman's Curve. The police found no body and told everyone to move on.|2x14
- The school flag flew at half-staff for him, even though he never existed.|2x14
- Peter and Connie both seem to have forgotten him by season 7.|7x13
# no-trash-cougar|Gary the No-Trash Cougar|Gary the No-Trash Cougar|Peter's anti-littering mascot||4x3
> Give a hoot was taken. So Peter put on a cougar suit.
- He is a mascot against littering, played by Peter in a cougar costume.|4x3
- His costume hangs in the hallway when the show takes viewers behind the scenes.|15x4
- It also turns up in the storage unit where Peter spends the night.|17x18
- The outfit was popular enough to be made into an action figure.|4x3
- The suit shares backstage space with the Petoria flag and Brian's banana costume.|15x4
- Peter wore the suit once. Since then, the show has only brought it back as an old prop.|4x3,15x4,17x18
# phil-and-candy-straight|Phil and Candy Straight|Phil and Candy Straight|Bruce's parents||19x6
> The Straights had one big hope for their son. It was right there in the family name.
- They are the mother and father of Bruce.|19x6
- They pressed him to settle down, and he proposed to Meg.|19x6
- They had dinner with the Griffins and won over Lois, who had been against the wedding.|19x6
- Bruce came out to them at the altar and proposed to Jeffrey on the spot.|19x6
- The priest would not marry the two men, so Peter did it with his parents there.|19x6
- They heard the news about Bruce because Meg stopped her own wedding and urged him to tell them.|19x6
# lonely-exterminator|The Lonely Exterminator|The Lonely Exterminator|Bug man in need of a friend||17x4
> He came about the bugs. He stayed for the company.
- He came to the Griffin house while Stewie and Brian were shrunk to a tiny size.|17x4
- He was much more interested in having somebody to talk to than in any insects.|17x4
- Peter heard "exterminator" and took him for a former Terminator.|17x4
- He put on sunglasses and promised to be back.|17x4
- He daydreamed about spending an evening with Peter.|17x4
- He finally put a tent over the house and filled it with poison while Meg and Chris were still inside.|17x4
- Every time he seemed to be done, he came up with another reason to stay.|17x4
# vernon-water-bear|Vernon|Vernon the Water Bear|Leader of the water bears|Kyrie Irving|17x4
> He is too small to see and too kind to last on this show.
- He leads a village of microscopic water bears.|17x4
- His people took in Stewie and Brian when the two of them were shrunk.|17x4
- One of his neighbors is a tiny version of Patrick Stewart.|17x4
- Stewie thanked the village with one drop of water after he grew back, and it drowned them all.|17x4
- Stewie got through his grief by watching Jean-Claude Van Damme.|17x4
- He speaks with the voice of Kyrie Irving, a basketball star.|17x4
# allen-stepfather|Allen|Allen|Wild West's stepfather|Tony Hale|21x12
> Every cowboy needs a sidekick. This one packs snacks.
- He is the stepfather of Mayor Wild West, and he helps look after him.|21x12
- He carries a juice box in case the mayor's blood sugar drops.|21x12
- He thought that margaritas would be a nice way to celebrate a jailbreak.|21x12
- Old West turned the idea down because that is not his drink.|21x12
- He is against vaccines.|21x12
- He helped to break the mayor's real father out of jail.|21x12
- He and the guys got past Joe with a Trojan horse shaped like the TV detective Bosch.|21x12
- He drove Principal Shepherd home in a carpool after the showdown at the ranch.|21x12
- He kept hinting during the jailbreak that the others should take him out for drinks to thank him.|21x12
# pope|The Pope|The Pope|The guest Peter kidnapped|Dwight Schultz|2x2
> He came to town for a visit. Peter took him home to settle a family argument.
- Peter kidnapped him to patch things up with Francis.|2x2
- Peter told him that they were in Boston and pointed out a barn as Harvard.|2x2
- When he said that it was only a barn, Peter asked if he had gone to Yale.|2x2
- Francis yelled at him too, and he decided that Peter must be a very patient son.|2x2
- He hired Francis, who turned out to be a rather rough bodyguard.|2x2
- His car has two license plates in one, and they do not match.|2x2
- Peter stole the Popemobile and posed as his driver to get him to the house.|2x2
- An aide scolds him like a child for leaving his nightclothes on the floor, and he complains that his hat is stupid.|3x20
- Brian and Stewie's balloon scoops him up in the middle of a speech and drops him on a statue.|3x20
- He warns Brian and Stewie that God will strike them down. He waits, and nothing happens.|3x20
- Peter hangs the camp food in a tree to keep it safe from him, and he runs in and jumps for the sausages.|5x17
- A new one moves into the Vatican and grumbles that the last one's magazines are still coming.|11x17
# santa-claus|Santa Claus|Santa Claus|The real one, and he is tired||3x16
> He has delivered presents to Quahog, chased Peter in a mall, and nearly died of overwork. He keeps coming back anyway.
- Stewie went to the North Pole to get even with him and found him sick and worn out.|9x7
- Brian and Stewie took over his deliveries for a night and made a mess of it.|9x7
- His presents for the neighbors included handcuffs for Quagmire and a wheelchair flag for Joe.|9x7
- He showed up in person when Peter started drinking on the job as a mall Santa.|15x9
- He visits every mall at least once a year, and that is how Meg met the real one.|18x9
- He frightened Stewie badly in season 3.|3x16
- He was once pulled over on Christmas Eve.|7x13
- His masseuse was with him when he got the news that Meg had been vaporized.|23x0b
- He somehow knew what Stewie really wanted for Christmas, and he brought him plutonium.|3x16
- According to a Kansas school lesson, he was created by Jeannie from I Dream of Jeannie.|4x27
- When Mrs. Claus saw that the two of them had no mail, he told her that nobody ever writes to her.|13x10
- Brian and Stewie took him on the local news to beg everyone to ask for just one gift a year, and it cured him.|9x7
- Peter assumes that anybody he sees at 2 in the morning is Santa.|20x17
# cult-leader|The Cult Leader|The Cult Leader|Man in the white robe|John O'Hurley|1x3
> He promised his followers a better place. Then he met a baby with a grudge.
- He runs a deadly cult that Meg got mixed up with.|1x3
- His followers planned to drink a poisoned punch together.|1x3
- Peter got Meg away from his group, but he was not finished yet.|1x3
- Stewie took him for the Man in White who had delivered him, and finished him off.|1x3
- He chased Meg all the way home, and that is how he ended up at Stewie's birthday party.|1x3
- Peter walked right into his meeting to fetch Meg and never noticed that anything was wrong with the punch.|1x3
- Beating him put Stewie in such a good mood that he enjoyed his first birthday after all.|1x3
# jennifer-cult|Jennifer|Jennifer|Meg's friend with a secret|Rachael MacFarlane|1x3
> A friend invites you over, and there is punch. It is a good idea to ask what is in it.
- She is a friend of Meg's.|1x3
- She also belongs to a deadly cult.|1x3
- Her punch recipe is cyanide, arsenic, rat poison, and a book by Paul Reiser.|1x3
- She was Rachael MacFarlane's first part on the show.|1x3
- Being Seth's sister did not get Rachael out of an audition for her.|1x3
- Lonely Meg liked her because she was cheerful, and that is how she ended up at the party.|1x3
- Her cult is called Heaven's Helpers, and she dresses for it in a jogging suit and a blank smile.|1x3
- She drank the poisoned punch herself and died in the same story that introduced her.|1x3
# human-brian|Human Brian|Human Brian|Brian as a man with a dog's life|Seth MacFarlane|8x1
> In a world run by dogs, somebody has to be the pet.
- He comes from a universe where dogs are in charge and people are kept as pets.|8x1
- He is that world's version of Brian, and he belongs to a dog version of the Griffins.|8x1
- He has dark hair shaped like the top of Brian's head, a big nose, a white sweater, and a collar.|8x1
- He told Brian that life is a dog-eat-dog business.|8x1
- He was hit by a car, much as Brian himself was four seasons later.|8x1,12x6
- Seth MacFarlane called Brian the simplest character to redesign for that world.|8x1
# happy-asking-panda|The Happy Asking Panda|The Happy Asking Panda|The toy that asks too many questions||20x10
> It is soft, it is cute, and it would love to know your bank balance.
- It was the toy that every child wanted for Christmas in season 20.|20x10
- It is really a spy that gathers information for a foreign government.|20x10
- Stewie had one, and it secretly stole bank data.|20x10
- The plan failed because people like Peter have less in savings than one panda costs to make.|20x10
- It looks a lot like a Furby, a toy that real spy agencies once banned.|20x10
- Its eyes flash whenever it picks up a password or a bank number.|20x10
- It got into the Griffins' bank account and found $17. The toy costs $23 to make.|20x10
- Stewie wanted one so badly that he secretly turned Brian in, because the mayor had called off Christmas.|20x10
# shauna|Shauna|Shauna|The teacher Brian dated||4x11
> Brian wanted to impress her, so he tried to rename a school. Peter wanted Brian back, so he called James Woods.
- She is a teacher who went out with Brian.|4x11
- Brian took up a campaign to rename James Woods High after Martin Luther King Jr. to please her.|4x11
- Peter brought in James Woods himself to stop it.|4x11
- Brian told her how a silly stunt cost Peter a job with an airline.|4x11
- She and Brian broke up near a movie theater with an Ashley Judd title on the sign.|4x11
- She made Brian choose between her and Peter, and he chose Peter.|4x11
- They met because Lois wanted Peter at a school meeting and Peter sent Brian.|4x11
# rabbi-goldberg|Rabbi Goldberg|Rabbi Goldberg|Quahog's rabbi|Ben Stein|3x22
> When faith comes up in Quahog, this is the man with a dry answer.
- He first appears when Peter wants Chris to become Jewish.|3x22
- That episode was held back from network television, so many viewers met him late.|3x22
- He returns when Lois learns about her own Jewish family.|8x2
- His voice is Ben Stein, who is Jewish himself.|3x22
- Peter first went to temple as the guest of Max Weinstein, the accountant who had just rescued Lois's emergency money.|3x22
- His world is one that Lois was kept out of. Her father hid her Jewish side to get into a country club.|8x2
- He told Peter that becoming Jewish takes years of study and won't make anybody smarter.|3x22
- The sermon that Lois and her family sat through was about Passover.|8x2
# seamus-son-woody|Woody Levine|Woody Levine|Seamus's son||18x9
> He is a chip off the old block, and with this family that is hardly a figure of speech.
- He is the son of Seamus, the fisherman.|18x9
- He has the same wooden arms and legs as his father.|18x9
- Seamus promised that he would be a regular from now on, and nobody got very excited.|18x9
- He and his father appear at a table that was empty only a moment before.|18x9
- His first name is a joke about what he and his father are made of.|18x9
- For all his father's big promises, he made his debut in the middle of Meg's search for a mall Santa.|18x9
# frank-sinatra-jr|Frank Sinatra Jr.|Frank Sinatra Jr.|Brian's singing partner|Himself|4x19
> He shares a stage with a dog and a baby and treats it as a normal night's work. Just do not ask him to run a restaurant.
- He called Brian up to sing at a nightclub, and it pulled Brian out of a deep gloom after a near-fatal accident.|4x19
- Stewie pushed his way into the act, and the three of them became a new Rat Pack.|4x19
- He and Brian bought the Quahog Cabana Club and let Stewie turn it into a trendy nightspot. The cool crowd left as soon as Andy Dick came in.|7x6
- He talked Brian and Stewie into an Italian restaurant and then sank it by giving everybody free meals.|15x2
- He greeted Stewie by name and called Brian "Elliot," after all of their shows together.|15x2
- The show jokes that Mia Farrow is his mother. She came to the club to scold him for keeping a baby and a dog out late.|4x19
- His last visit aired seven months after he died, and it is dedicated to him.|15x2
- The club that he and Brian bought was renamed pLace, with a small p and a big L.|7x6
# cheryl-tiegs|Cheryl Tiegs|Cheryl Tiegs|Quagmire's lost love|Herself|9x14
> For years she was only a name that made Quagmire sad. Then she walked in and went out with Brian.
- Quagmire was talking about her five seasons before anybody saw her.|4x12
- He calls her the great love of his life.|8x7
- Quagmire blamed James Woods for taking her, but later he admitted that his own jealousy had driven her away.|9x1,9x14
- Brian used her name to trick Quagmire into having dinner with him.|8x7
- Brian dated her and made sure that Quagmire saw it. Quagmire answered by dating Jillian.|9x14
- She and Jillian both walked out of a double date because the men would not stop trading insults.|9x14
- Chris found a poster of her at Quagmire's house while finishing a scavenger hunt.|3x11
- Stranded on an island, Quagmire said that if he went blind, every woman would be her to him.|4x12
- Losing her is what turned Quagmire into the man his neighbors know today.|8x7
# moses-watchman|Moses|Moses Beauford|The brewery's night watchman|Jay Pharoah|21x18
> He guarded the beer for 30 years. Not all of it stayed at the brewery.
- He took home one bottle a week from the brewery for three decades.|21x18
- He says that a night watchman needs integrity, dedication, and a habit of mumbling the comebacks he should have used on his wife.|21x18
- His portable TV only ever shows Oakland A's games, in the dead of night, with hardly anybody in the seats.|21x18
- Early on he planned to rob a beer truck to hide a shortage, but he never found the right crew until Peter and the guys came along.|21x18
- He tried to surprise them from the shadows and hid so well that they could not tell who was talking.|21x18
- When the vats ran dry, he saved Peter's job by filling them with the beer that he had sneaked home.|21x18
- He cannot get through a mint Milano without milk.|21x18
# michael-eisner|Michael Eisner|Michael Eisner|Disney boss who keeps turning up||3x2
> Hollywood is a big town, and Quahog is a small one. He bothers the Griffins in both.
- Brian washed his car while he was trying to get a start in Hollywood.|3x2
- He was one of the rich guests at Carter's poker game.|3x13
- He was back for the viewer mail stories, his third visit in a single season.|3x21
- He gave Brian a goodbye present that was really the bill for a TV mansion, and then he ran away.|4x7
- He is the villain waiting for Peter and Stewie at the end of a chase through the rides.|4x16
- He gave Brian a pair of Mickey Mouse ears with his name on them, invited him to Disneyland, and told him to bring money.|3x2
- He used a boneless Peter as a towel on his way to the sauna.|3x21
- Peter pushed him off a cliff at Disney World, and crocodiles ate him.|4x16
# karina|Karina|Karina Smirnoff|The Jolly Farm star who was really Stewie|Seth MacFarlane|8x13
> Jolly Farm needed a girl. Stewie needed the job more than he needed his dignity.
- Stewie made her up because the only part left on the American Jolly Farm was for a girl.|8x13
- She got the job with a sob story that was completely invented.|8x13
- She refused to play a meek little girl. The producers let her be tougher, and she was a hit.|8x13
- Brian made a pass at her before he found out who was under the wig.|8x13
- She and Julie became best friends at a sleepover, which was hard on Stewie, because he had a crush on Julie.|8x13
- Her career ended on live television, when Stewie pulled off the wig.|8x13
- The story follows Tootsie, right down to a photo shoot with a new version of that film's song.|8x13
# made-in|Made In|Made In|The unicorn who came between Stewie and Rupert||23x15
> A label covered one word of its tag, and Stewie took the rest for a name.
- Stewie read its name off the tag, where a sticker hid the word "China."|23x15
- He fell for it on a shelf at Goldman's Pharmacy.|23x15
- To impress it, he had Brian walk up and pretend to be a fan who wanted an autograph.|23x15
- It got along with Rupert a little too well. They bonded over the fact that both of them can go in the dryer.|23x15
- It squeaks. Stewie mentioned that to Brian when he wanted to be rid of it.|23x15
- Jealous Stewie made Rupert watch while Brian tore it apart.|23x15
- It cost Stewie six dollars, and for a while it, Stewie, and Rupert were a happy threesome.|23x15
# biscuit|Biscuit|Biscuit|Brian's mother||2x13
> Brian went back to Texas to find his mother. He was years too late, and she was a piece of furniture.
- She lived on a farm near Austin, Texas, and Brian was one of her five puppies.|2x13
- Brian was taken from her when he was very small, and it bothered him enough to bring it up in therapy.|2x13
- He was too late. She had died before he came back to find her.|2x13
- The people on the farm had her stuffed and made into a table. They meant it as a tribute.|2x13
- Brian and Stewie took her away and buried her, and Stewie gave a strange but sincere eulogy.|2x13
- Brian was still thinking about her 12 seasons later, and that is when he said her name again.|14x15
- Her owner told Brian that she loved all her puppies and let him go only because she thought he would be happier.|2x13
- Brian was asked for her maiden name, plus every digit of his credit card, just to get a check mark online.|21x19
- In his book, Brian calls her a female dog in the rude way. He points out that it is simply true.|21x16
# hops|Hops|Hops|Party dog of the beer ads|Seth MacFarlane|17x9
> Peter had a dream job as the face of the beer. Then the bosses met his dog.
- He is a character that Brian played in ads for the Pawtucket Brewery.|17x9
- Bert and Sheila came up with him after they stopped by the house and met Brian.|17x9
- He started as a partner for Peter and soon became "Top Dog," with Peter as the sidekick.|17x9
- The public went wild for him, and he got his own giant balloon in a parade.|17x9
- Peter attacked the balloon out of jealousy, and the helium spread across Quahog.|17x9
- Angry townspeople swore off the beer, and that was the end of him.|17x9
# stewies-clones|The Dim Clones|Copies of Stewie and Brian|Stewie's homemade servants||8x6
> Stewie wanted somebody to do his chores. He got what he paid for.
- Stewie made the first one of himself because he was tired of doing his own chores.|8x6
- Brian was so impressed that he asked for one, too.|8x6
- Stewie let his copy do the work on Brian's, so the second one came out even dumber.|8x6
- Brian's copy could not manage the simplest errand.|8x6
- Stewie's has a surprisingly strong handshake.|8x6
- Both of them fell apart and dissolved into puddles, and Brian was tempted to lick up what was left.|8x6
- Stewie did not learn from it. His next copy of himself turned out to be evil.|9x12
# irene-takanawa|Irene Takanawa|Irene Takanawa|Tricia's hard-to-please mother||11x16
> Her daughter is on television nearly every night. She has notes.
- She is the mother of reporter Tricia Takanawa.|11x16
- Her first scene has her watching one of Tricia's reports and hating it.|11x16
- She did not get a name until her second visit, four seasons later.|11x16,15x8
- She came to an awards dinner for the local news and treated Tricia coldly.|15x8
- She saved Tricia from a nasty prank without knowing it. Peter saw how she acted, felt sorry for Tricia, and drank the spiked drink himself.|15x8
- Tricia's strict way with Peter is a lot like hers.|15x8
- By her own account she is 121 years old, and she is still not too tired to criticize.|15x8
- She complains that Tricia has given her no grandchildren to take care of her when she is old.|15x8
# pip-heiress|Pip|Margaret "Pip," and dozens more names|Newport widow with a secret||17x8
> Three con men waited for her to die. She beat all of them to it.
- She is a very old and supposedly very rich widow from Newport society.|17x8
- Brian and Stewie set out to charm her for her money, and then they met her elderly husband. It was Quagmire, running the same con.|17x8
- Her full name goes on for dozens of parts, with Roosevelt, Kennedy, Geico, Motel Six, and Monty Python among them.|17x8
- The news said that she had died of a heart attack.|17x8
- Her will was a nasty surprise. She was millions in debt, and it all went to her heirs.|17x8
- She had faked her death to get away from her bills.|17x8
- She peeled off her face at the end, and she was Meg, thrilled that the episode had been hers all along.|17x8
# horatio|Horatio|Horatio|Lois's friend from the grocery store||17x14
> Brian thought that he had uncovered an affair. He had uncovered a kind deed.
- He works at the local Stop N Shop.|17x14
- He matched the hero of a romance that Lois wrote for her writing group, and that made Brian suspicious.|17x14
- Brian and Stewie followed Lois one night and saw her pick him up.|17x14
- He has learning disabilities and lives in a group home.|17x14
- Lois was taking him to a stable to spend time with horses.|17x14
- He is the reason that Lois found out about Brian reading her private pages.|17x14
- The dashing cape from Lois's story is real. It comes from his old Darth Vader costume.|17x14
- The story that he inspired is about a blond man in a cape who rides a horse, and Brian tried to act it out for Lois.|17x14
# landon|Landon|Landon|Stewie's rival at preschool||13x17
> He did nothing wrong. He was only standing too close to Lois.
- He was in Stewie's preschool class when Lois came to help out as a class mother.|13x17
- Lois made a fuss over him, and Stewie was beside himself with jealousy.|13x17
- Stewie tried to get rid of him with a whole grape.|13x17
- When that failed, Stewie decided to win over Landon's mother instead.|13x17
- He was never a real threat. Lois told Stewie that he would always be her baby.|13x17
- The grape came back around. In a later story, Stewie is the one who chokes on one.|13x17
- While chasing after his mother's attention, Stewie fell and scraped his knee. She kissed it better, and Landon never noticed.|13x17
# chloe-runner|Chloe|Chloe|The runner Brian tried to impress||13x2
> She liked to run. Brian liked her, so he said that he did, too.
- Brian spotted her in a coffee shop and claimed that he was a runner.|13x2
- Their first date was a run.|13x2
- She got Brian hooked on running, and it made him bony, smug, and hard to live with.|13x2
- Brian broke up with her because she was getting in the way of his training.|13x2
- He gave her up for nothing. His leg snapped at the start of the Quahog Marathon, and the other runners trampled him.|13x2
- Her voice is Maya Rudolph, best known for Saturday Night Live.|13x2
- She taught Brian about the runner's high, and he rated it as good as any drug he had tried.|13x2
# corey|Corey|Corey|Internet star with his own channel||17x4
> He has a camera, a channel, and an opinion about everything. Peter had a daughter to spare.
- His channel is called Corey's World, and Fox made a real YouTube page for it.|17x4
- Peter challenged him at a convention to make Meg famous, and Refrigerator Meg was the result.|17x19
- Chris once worried that Corey had vanished and joined a terrorist group.|17x8
- He made a home repair video that Peter needed for a cabin. Peter watched a gerbil sing opera instead.|22x10
- He has a stepfather named Todd.|22x10
- He admits that fans who meet him at a convention will find out that he is only 5 feet 2 inches tall.|17x19
- He ended up on network TV as a punishment. A video of him yelling at his stepmother in a Walmart had cost him his YouTube fame.|23x5
- Stewie looked up his video on getting someone out of a rat hole, then left Brian waiting while he watched a guitar lesson.|17x4
- Corey's World also covers yard work. One of his videos teaches viewers how to start a lawn mower.|17x8
- He also gives lessons on finding your way around the dark web, and Stewie is a viewer.|21x14
# patrick-mccloskey|Patrick McCloskey|Patrick McCloskey|Joe's rival in the pumpkin contest|Glen Powell|23x0
> His license plate says "PUMP KING." It does not say how he does it.
- He has beaten Joe in the giant pumpkin contest again and again.|23x0
- Joe wanted to beat him so badly that his friends got sick of hearing about it and stole the pumpkin.|23x0
- He lives on the East Side, near the coast, where the damp air helps his pumpkins to grow.|23x0
- He caught Joe cheating with Peter hidden inside a pumpkin.|23x0
- He was no better himself. He had a heavy man inside his own pumpkin, and so did every other grower.|23x0
- The plate on his vehicle reads "PUMP KING."|23x0
# scottish-brute|The Scottish Brute|The Scottish Brute|Terror of Victorian London||16x13
> Sherlock Holmes had plenty of suspects. Only one of them left bagpipes.
- He is the killer in a story that casts Stewie as Sherlock Holmes and Brian as Dr. Watson.|16x13
- His victims are women whose names start with "V," and he leaves bagpipes where their insides used to be.|16x13
- He is famous for having two right hands.|16x13
- That is what cleared him of the later murders, because the new killer was left-handed.|16x13
- Holmes and Watson locked him up in Newgate Prison.|16x13
- He did not become a legend on his own. Professor Moriarty created him as part of a plot to kill the queen.|16x13
- The artists slipped up twice and drew him with one hand of each kind.|16x13
# jerry-kirkwood|Jerry Kirkwood|Jerry Kirkwood|Preacher who scared the school|David Cross|5x6
> Lois taught the students the facts. He came to undo it.
- He took over at the high school after Lois was fired for teaching real sex education.|5x6
- His method was to frighten the students with nonsense.|5x6
- Meg believed every word he said and thought he was as great a visionary as Picasso.|5x6
- Peter was so convinced that he locked himself in a chastity belt.|5x6
- His lessons backfired, and the students only came away confused.|5x6
- Lois pushed him aside at his own assembly and gave everybody honest advice.|5x6
- His group is called the Opal Ring Crusade, a takeoff on the purity ring movement.|5x6
- One of his warnings was that sex turns people into al-Qaeda agents.|5x6
# victor-playmate|Victor|Victor|The other boy in Olivia's life||5x7
> Stewie had one good day in the park with Olivia. Then this boy said hello.
- He is a friend of Olivia's, and he ran into her while she was out with Stewie.|5x7
- Stewie was jealous of him from the first minute.|5x7
- He brags about an acting job as a dead baby on CSI: Miami.|5x7
- He is modeled on Alan Alda's smug character in the film Crimes and Misdemeanors.|5x7
- Stewie came home to make up with Olivia and found her playing with him.|5x7
- That was the end of the pretend marriage. Stewie burned down the cardboard playhouse.|5x7
- He and Olivia once made a Flintstones vitamins commercial together.|5x7
- He wants to be a writer. His story ideas include a kid who picks his nose and a kid who finds his blanket in the kitchen.|5x7
- Jeff Bergman, known for his impressions, plays him with an Alan Alda voice.|5x7
# alyssa|Alyssa|Alyssa|The Young Republican Chris liked|Chad Morgan|4x25
> Chris had no strong views on politics until he saw her.
- She is the reason that Chris joined the Young Republicans.|4x25
- She promised Chris a reward if he got rid of Brian's petition.|4x25
- Chris set fire to every signature that Brian had collected in order to please her.|4x25
- Brian had to try something more desperate to save the wedding, and he took the mayor hostage.|4x25
- Chris was more excited about a date with her than he had been about mushrooms.|4x25
# wework-lunatic|The WeWork Lunatic|The WeWork Lunatic|Office guru with great hair||22x2
> He came to tear down the walls. He left with the money.
- He was hired to give the brewery an open floor plan.|22x2
- His project sent Peter home for two months without pay.|22x2
- That is why Peter took a job at Lois's favorite grocery store and got her banned from it.|22x2
- He paid himself the whole budget as a holiday bonus, so nothing was ever built.|22x2
- Preston Lloyd could not stay mad at him because he liked his hair too much.|22x2
# kathy-ireland-cutout|The Kathy Ireland Cutout|The Kathy Ireland Cutout|Peter's cardboard girlfriend||8x2
> She was quiet, she was flat, and Peter was sure that she was the one.
- She is a cardboard stand-up of a famous model, and Peter treated her as a real girlfriend.|8x2
- Peter sang a Billy Ocean ballad the first time he saw her.|8x2
- He found her in Chris's room and decided that she had been cheating on him.|8x2
- He tore her up and buried the pieces in the yard.|8x2
- Lois put the romance near the top of the dumbest things that Peter has ever done.|8x2
- She turned up again among the junk in Peter's storage unit, nine seasons after her burial.|17x18
# sydney-and-odette|Sydney and Odette|Sydney and Odette|Models who like them tall|Sydney Sweeney; Alana Haim|24x11
> They only date tall men. Nobody told them to look down and check for stilts.
- They took Stewie and Brian out clubbing while the two of them were walking around on stilts.|24x11
- Sydney only had eyes for Stewie, who had started the whole thing.|24x11
- They set an athletic test on the beach before the romance could go any further.|24x11
- The test ended with Stewie in the water, nearly drowning, and Brian kicking off his own stilts to save him.|24x11
- They moved on to another baby and dog, who had fake muscles.|24x11
- Brian was with them partly out of envy. He had hated being the short one.|24x11
# rachel-goldman|Rachel|Rachel Goldman|Mort's second wife|Courtenay Taylor|19x14
> Mort had been alone for ten years. She said yes, and he got a deal on the hall.
- She married Mort in New Orleans.|19x14
- Mort got the place cheap because somebody had canceled a bar mitzvah.|19x14
- Her wedding vows included a joke about terrible wine.|19x14
- She is his first wife since Muriel, who was murdered at a dinner party ten seasons earlier.|9x1,19x14
- Her new in-laws were at the wedding. They had last been seen in the episode in which Horace died.|11x19,19x14
- Peter and the guys sang the Muppet Show theme on the way to her wedding.|19x14
- She is introduced as the niece of Madeleine Albright, the former secretary of state.|19x14
- In their vows, she and Mort bring up her sore feet, the pocket napkins they share, and their crooked home businesses.|19x14
# desmond-voyage|Desmond Voyage|Desmond Voyage|Stewie on vacation|Seth MacFarlane|23x13
> Some people pack a swimsuit. Stewie packs a whole new personality.
- Stewie made him up to play whenever he travels.|23x13
- He avoids gluten for no reason except the fuss that it makes.|23x13
- He made friends with Bruce, Jeffrey, and a man named Dennis.|23x13
- He complained to Brian about everything on the trip.|23x13
- He heard that there would be a sacrifice on a volcano and was sure that it would be him. It was a group selfie.|23x13
# rj|RJ|RJ|Unlucky boyfriend, eager witness|Mike Henry|5x15
> If something odd happens in Quahog, he saw it, and it ruined his evening with his girlfriend.
- His first scene is a TV interview with Tom Tucker about the night he saw Bigfoot by the lake.|5x15
- The date at the lake was a washout, but he does not blame Bigfoot. He blames the mosquitoes.|5x15
- He is a stormtrooper in the Star Wars spoof, and a drill on the Death Star spoils his plans there, too.|6x1
- He entered the contest to win a dirt bike, the same one that left Peter and Lois trading jobs with the kids.|9x13
- Stewie dreams that he is stuck on a bench with him and the other characters the show stopped using.|14x15
- In the show's version of The Great Gatsby, he cleans Jay Gatsby's pool.|15x7
- His girlfriend Janine liked his strong throwing arm enough to marry him. Then it shattered, and she took back her yes.|16x4
- She came around in the end and was back at his side while his arm was in a cast.|16x4
# doug-the-jock|Doug the Jock|Doug the Jock|Football player in Connie's crowd||2x14
> He owns one jacket and has never had an idea of his own. At this school, that makes him royalty.
- He plays football for the high school and is hardly ever seen without his letterman jacket.|2x14
- He helped with a mean prank on Meg by hiding in a closet and holding a pig.|3x5
- He was one of the older students with paddles who made Chris's first days of high school so painful.|4x13
- He became Chris's friend once Connie made Chris popular.|7x13
- Meg got him back after her time in prison, when she went through the popular kids one by one.|8x11
- The artists never settled on him. Two very different designs have both been used as Doug.|2x14,3x5
# weenie-and-the-butt|Weenie and the Butt|Devon and Lawrence|Morning radio hosts|Joe Lomonaco; John Viener|5x2
> Two grown men, one board of sound effects, and no second joke. Quahog has listened to them for years.
- Their station, WQHG, hired Brian to host a show called The Lunch Hour right after theirs.|5x2
- They found Brian by luck. He had grabbed a microphone at an air show to look for Stewie, and they liked his voice.|5x2
- They gave away tickets to a Justin Bieber concert while Stewie was out driving.|10x4
- Another ticket giveaway, for Celine Dion in Las Vegas, set off a road trip for Brian and Stewie.|11x21
- Russia has its own version of the pair, with a name that is just as silly and much more medical.|16x7
- Complaints about their behavior forced them to drop the nicknames and go on air as Devon and Lawrence.|18x16
- The station did not fire them, because they had only six months left on their contracts.|18x16
- They are still working in the future, when Stewie is a rich old man.|18x13
# nancy-postal-lady|Nancy the Mail Carrier|Nancy the Mail Carrier|Spooner Street's mail carrier|Lori Alan|1x1
> She has carried the mail since the very first episode, and she brought the letter that blew Peter's first big lie.
- She handed Lois the welfare check that Peter had been hiding. Neither woman knew that it was fraud.|1x1
- She tried out for Peter's stage version of The King and I and came back in uniform to ask which part she got.|2x7
- She delivered the solvent that got Brian and Stewie apart after they had been glued together.|3x19
- She was one of several women Peter married while he was shopping for a new religion.|4x18
- Those marriages ended as soon as the wives told him that he would have to give up beer.|4x18
- Peter saw her on a cruise ship full of dead characters while he was in a coma, a bad sign for the mail.|18x17
# dave-and-dotty-campbell|Dave and Dotty Campbell|Dave and Dotty Campbell|Friendly neighborhood nudists|Fred Willard; Jane Lynch|3x18
> Lovely people, generous hosts, and very easy to shop for. They own no pants.
- They met the Griffins when Peter pulled Dave out of the ocean and saved him from drowning.|3x18
- Peter assumed that the waves had taken Dave's swimsuit. There had never been a swimsuit.|3x18
- Their thank-you dinner was where the Griffins learned that the whole family goes without clothes.|3x18
- They have two children, a toddler and a teenager named Jeff, who got along well with Meg.|3x18
- They are big KISS fans and went to a festival for the band with Peter and Lois.|3x20
- A clip of Dave bending over to touch his lawn turns up in the montage about TV censorship.|4x14
- They vanished for years, then popped up in the crowd that came to look at Meg's boyfriend Anthony.|8x13
# the-storyteller|The Storyteller|The Storyteller|Man who explains where things come from||7x5
> Every legend needs a wise old voice. This one has the voice, the chair, and none of the facts.
- He sits in an enormous chair and steps in at the end of a gag as if it had been an ancient fable.|7x5
- His first tale claims to show how people came to say "What a croc!"|7x5
- He watched some women squeeze together for a photo until they turned into one person, then called it history.|9x3
- He gave popcorn man Orville Redenbacher the same treatment, with one more made-up origin for a saying.|15x20
- He turned up in the Helen of Troy story to confirm that a crude Medusa joke was correct mythology.|18x7
# evelyn-brown|Evelyn Brown|Evelyn Brown|Cleveland's mother||17x15
> Her son told everybody that she had died. Nobody seems to have checked with her.
- She is married to LeVar Brown, and both of them were regulars on The Cleveland Show.|17x15
- On this show, she first turns up in a crowd with her husband and the rest of her old cast.|17x15
- Cleveland got word that she was dead.|18x15
- He mentioned her death again a season later, so it did not seem to be a mix-up.|19x13
- She was alive and well years after that, sitting through the guys' drunken wedding.|23x17
- She and LeVar did not want to be at that wedding at all.|23x17
# naafp|The NAAFP|National Association for the Advancement of Fat People|Peter's club for big men||4x17
> Peter finally noticed his own size. Most people would buy a salad. He started a movement.
- Peter founded the group right after it dawned on him that he was fat. Its name is a play on the NAACP.|4x17
- It had plenty of snacks at every meeting and never enough chairs.|4x17
- Meetings were sometimes held in the Griffins' house. Women were not allowed to join.|4x17
- Lois's brother Patrick turned out to be the killer who was picking off the members.|4x17
- One member survived an attack and asked if he could eat one who had not.|4x17
- The group has its own anthem, sung at a member's funeral. TV viewers missed it because the scene was cut.|4x17
- A clip of the anthem did get on TV years later, in Brian's collection of musical numbers.|8x17
# sheriff-nichols|Sheriff Nichols|Sheriff Nichols|Crooked Georgia lawman|Ralph Garman|10x8
> He needs about four minutes to turn a traffic stop into a prison sentence.
- He broke a headlight on the guys' car so that he would have a reason to stop them.|10x8
- He learned that Joe was a police officer, too, and threw Joe's badge off the road.|10x8
- He planted drugs in the trunk, which put all four friends in a work camp.|10x8
- Their two weeks behind bars turned into a month, with no promise that it would stop there.|10x8
- The guys broke into his house after escaping. Peter hid and answered as his wife, and it worked for a while.|10x8
- The trick failed only because he remembered that he was not married.|10x8
- He beat them back to Quahog, but Joe had called his fellow officers. Joe shot him in the leg and sent him home.|10x8
# barbara-classmate|Barbara the Classmate|Barbara the Classmate|Girl Chris had a crush on|Rachael MacFarlane|3x9
> Chris got a job for her sake. It almost got him killed.
- She wears her long blond hair in two pigtails and went to junior high with Chris.|3x9
- Peter's talk about his toy factory job went so badly that she asked if the claims adjuster could come back.|3x9
- Chris took a paper route to buy her a present, which is how he met Herbert and walked in on a robbery.|3x12
- The present was perfume from Elizabeth Taylor's line. He tried to help her put it on and sprayed her in the eyes.|3x12
- Peter tried to set the two of them up again after Chris broke up with Anna.|6x12
# jennifaire|Jennifaire|Jennifaire|Chris's Canadian girlfriend||20x18
> Everybody has heard of the girlfriend who lives in Canada. This one has the nerve to be real.
- Chris said that he met her at camp. Peter and the guys were sure that he had made her up.|20x18
- She is a model for Tim Hortons, the Canadian coffee chain.|20x18
- Her pay includes her own weight in coffee every month.|20x18
- Peter drove Chris to Canada to prove that she did not exist, because he had once invented a Canadian girlfriend himself.|20x18
- She came out of the house while Peter sat in the car feeling ashamed, and Chris waved her away to spare his dad.|20x18
- She understood completely. Her own father embarrasses her, because he is the entire band Nickelback.|20x18
# pengrove-pig|Pengrove Pig|Pengrove Pig|Well-read pig on Jolly Farm Revue|Michael McKean|3x20
> On screen, he is the wisest pig in England. Stewie should have stopped there.
- He is part of the original British Jolly Farm Revue, the show that Stewie ran away to Europe to join.|3x20
- His magic tome is supposed to hold every book that was ever written.|3x20
- Stewie got to the studio and found that the pig was a grubby old man in a costume.|3x20
- The tome was a fake, too. It held rude pictures of his co-star Mother Maggie.|3x20
- He is missing from the American version of the show, where Stewie lands a job.|8x13
- His face is on the box of a toy that Stewie buys at Christmas.|12x8
# mass-media-murderer|The Mass Media Murderer|The Mass Media Murderer|Gunman who hates the news||3x8
> He has strong opinions about television news and a gun to go with them.
- He took TV journalist Hugh Downs hostage on top of City Hall.|3x8
- Tom and Diane were afraid to cover it, so Meg and Neil were sent up there as interns.|3x8
- Hugh Downs did not wait to be rescued. He captured the gunman himself.|3x8
- He robbed a mini-mart next, and Chris walked in on it during his paper route.|3x12
- Chris picked him out of a lineup, and Peter chatted to him about exactly who Chris was.|3x12
- He broke out of prison and followed the Griffins to their hiding place in the South.|3x12
- He was shot by the father of Chris's friend Sam, and his body was kicked off a bridge into the river.|3x12
# craig-hoffman|Craig Hoffman|Craig Hoffman|Coolest boy in school||4x4
> He plays by his own rules, and some days he breaks those, too.
- Meg had a crush on him, but he would not date her. He once mistook her for a boy.|4x4
- Her makeover changed his mind at once, and he asked her out.|4x4
- He told Meg that he would pick her up when he was ready. He was ready a few minutes later, during school.|4x4
- His new car was big news at Meg's slumber party. She noted that its blue-green color matched his eyes.|4x6
- He is named after a real writer and producer who worked on the show's early seasons.|4x4
# ezekiel-amish|Ezekiel|Ezekiel|Eli's strict Amish father|John Viener|10x7
> He gave up electricity and engines. He was not ready for Peter.
- He caught his son Eli kissing Meg and told the two of them never to meet again.|10x7
- Peter nearly won him over, then played him some AC/DC.|10x7
- He and his neighbors sent the Griffins home with horses pulling their car, and did not notice Eli hiding inside.|10x7
- The feud followed the family to Quahog, where the Amish wrecked the house and also did the yard work.|10x7
- Peter challenged him to a one-on-one fight to settle the war, and their children stepped between them.|10x7
- He and Peter ended up as friends and talked about visiting each other.|10x7
# jimmy-woodchuck|Jimmy the Woodchuck|Jimmy the Woodchuck|Young rodent with a dream||13x17
> Every parent wants a doctor in the family, except for one father who had a tongue twister to protect.
- He is the star of a cutaway that Stewie sets up while planning to charm Landon's mother.|13x17
- He told his parents that he wanted to be a doctor and not go into the family business of chucking wood.|13x17
- His father tried out the new version of the famous tongue twister, and it was a disaster to say.|13x17
- Jimmy gave up medicine because the rhyme no longer worked.|13x17
- His father told him to test his next big idea before bringing it to the family.|13x17
- He came back to sing with the other animals at the end of the cowboy episode.|19x7
# edgar-the-bull|Edgar the Bull|Edgar the Bull|Bull who flattened the Clam||16x15
> Peter wanted more life in the bar. He got about a ton of it.
- Peter brought him to the Drunken Clam while he was running the place for Jerome.|16x15
- Peter thought that a tight belt would keep him tame. He had put it in the worst possible spot.|16x15
- The song Life Is a Highway calmed him down for a moment, and then he tore the bar apart.|16x15
- He also destroyed the only picture that Jerome had of his mother.|16x15
- At home, he told his father that he had been studying for his college tests.|16x15
- His father caught him with one vocabulary word. He did not know what "sanguine" meant.|16x15
- He sang with the show's other animals at the end of the cowboy episode.|19x7
# bingo-the-dingo|Bingo the Dingo|Bingo the Dingo|Peter's hired mouth||12x2
> He was brought in to do one terrible job. He kept getting distracted by better snacks.
- Peter brought him home because he was jealous of his tiny twin, Chip, and wanted him eaten.|12x2
- Peter warned Chip that he would end up as a pile on Joe's lawn.|12x2
- Peter handed Chip a steak and called it a game of catch. Chip threw it right back.|12x2
- Peter tucked the steak into his own pants, and Bingo went after it.|12x2
- He grabbed Stewie on his way out. Stewie's last request was for Brian to clear his browser history.|12x2
- He and Stewie both survived, and he sang with the other animals seven seasons later.|19x7
# coach-doyle|Coach Doyle|Coach Doyle|Chris's baseball coach|Kyle Chandler|15x2
> Most coaches hold tryouts. This one got hit by the talent.
- He discovered Chris when a rotten apple smashed into his car.|15x2
- He was not angry for long. He saw the arm behind the throw and put Chris on the team.|15x2
- His new pitcher won so often that nobody would bet against Chris anymore.|15x2
- Chris knocked him out with a ball in the title game, pitching with his other hand after the guys broke his good arm.|15x2
- Nobody else could pull Chris from the mound, so the team walked batter after batter and lost.|15x2
- His voice, Kyle Chandler, won an Emmy for playing the football coach on Friday Night Lights.|15x2
# magic-clam|The Magic Clam|The Magic Clam|Talking shellfish of Quahog legend||2x12
> The town's founding hero was the only one in the story who knew when to stop talking.
- Legend says that he saved Miles Musket from drowning after the man was thrown out of his colony for chattering.|2x12
- The two became friends, but Miles could not stop talking, and the clam grew sick of him.|2x12
- Miles planned to kill him in bed. The clam woke up, left in the morning, and was never seen again.|2x12
- Quahog still holds a pageant where the mayor welcomes him back. Peter wore the clam costume one year.|2x12
- Madame Claude later called the whole tale a myth and said that Griffin Peterson was the real founder.|7x16
# allison-janney-giraffe|Allison Janney the Giraffe|Allison Janney|Stolen zoo giraffe||5x8
> Tall, dignified, and never once seen on The West Wing.
- Peter stole the giraffe from the zoo while the town had no police to stop him.|5x8
- The officers were all in South America, because Mayor West had sent them there.|5x8
- The name comes from the actor Allison Janney, who was in The West Wing and Juno.|5x8
- The giraffe's stay in the neighborhood cost Cleveland a bathroom.|5x8
- The giraffe came back to sing with the rest of the animals when the show went West.|19x7
# helen-disingenuous|Helen Disingenuous|Helen Disingenuous|Daytime host who gives away money||20x1
> She is very moved by your story. It says so right there in her last name.
- Her talk show is known for handing money to good causes.|20x1
- She booked Lois after a video about being blind made her famous.|20x1
- Lois could see again by then, and choosing a dress by its color for the show gave her away to Meg.|20x1
- Lois fooled nobody once Reese Witherspoon walked out with a giant check and she reacted to it.|20x1
- The money was for a charity that Lois had never explained very clearly.|20x1
- She and her show are a spoof of talk show host Ellen DeGeneres.|20x1
# mayor-wests-mother|Mayor West's Mother|Mrs. West|The only person who can ground a mayor|Katharine Ross|9x5
> Her son runs a city. She would still like to know where he has been.
- Mayor West invited the whole town to a party at his house because he thought that his parents were away.|9x5
- His parents were home. He called off the party and ran.|9x5
- She checks on whether he has finished his "mayor homework." He sighs and tells her that it is called a bill.|14x16
- She walked in while he was admiring a brooch in a text from Meg, who had stolen it.|14x16
- Her voice, Katharine Ross, is married to Sam Elliott, who later joined the show as the next Mayor West.|14x16,19x7
# mebr|MEBR|Mary Elizabeth Becca Ryan|Pop star with a scary fan club|Emmy Raver-Lampman|21x8
> She forgave Stewie right away. She just forgot to tell several million other people.
- She got her start on Jolly Farm Revue, Stewie's favorite show, before she became a singer.|21x8
- Stewie loved her first single so much that he bribed Brian to go to her concert.|21x8
- He posted that she was his favorite pig, meaning her old TV role. She took it as an insult.|21x8
- Her fans call themselves the Marionettes, and they harassed him for days.|21x8
- They blew up his Big Wheel with Rupert on it. Brian had to sew the bear back together.|21x8
- Stewie confronted her at the Quahog Walk of Fame, and she could barely remember what he had posted.|21x8
- Her fans answered his speech about going too far by throwing pretzels at him.|21x8
# super-devil|Super Devil|Super Devil|Satan, but taller||5x15
> The regular Devil was not frightening enough for Texas, so the local news found a bigger one.
- A religion reporter in Texas named Dallas Houston broke the story that he exists.|5x15
- The main thing that makes him worse than Satan is six extra inches of height.|5x15
- He rides a motorcycle that can fly and wears a black cape with matching gloves.|5x15
- He carries a jar of marmalade that makes people cheat on their spouses.|5x15
- Brian killed him by accident. He fired his new gun in the air for fun, and down came the motorcycle.|5x15
- A photo in George W. Bush's house shows the two of them having a beer together.|5x15
# mrs-parkers|Mrs. Parkers|Mrs. Parkers|Toughest resident at the retirement home|Alex Borstein|14x16
> Her memory comes and goes. Her opinion of Meg never moves.
- Meg was sent to help her at the Quahog Retirement Home as community service.|14x16
- She forgot who she was talking to and told Meg how much she hated the new volunteer, Meg.|14x16
- Her complaints were that Meg was ugly and smelled like a boy.|14x16
- She sent Meg to a drawer for some itch cream. Meg found a brooch there and kept it.|14x16
- That brooch was the start of a crime spree, and Chris soon wanted a share.|14x16
- She agreed not to call the police if Meg and Chris would keep coming back and listen to old people's stories.|14x16
# bat-damon|Bat Damon|Bat Damon|Bat who moved in with the Griffins||15x6
> He is small, he is quick, and he did much less damage to the house than the man chasing him.
- He got into the Griffins' house, and Peter named him after Matt Damon.|15x6
- Peter's first plan was a drone with knives and a gun attached. It did not help.|15x6
- Peter switched to a tennis racket and broke half the house swinging at him.|15x6
- He landed on Stewie's head. Peter swung anyway, and only Stewie got hit.|15x6
- The captions spell his name with one "T," but the show's Facebook page gives him two.|15x6
- He joined the animals' singalong in the cowboy episode.|19x7
# dj-butcher|DJ Butcher|DJ Butcher|TV hero with two careers|Phil LaMarr|13x16
> By day, he cuts meat. By night, he cuts records. His customers have some questions.
- He is the lead in a TV show of the same name that Peter and Brian watch.|13x16
- He works in a nightclub, where he has to ask each customer if they want meat or music.|13x16
- He offered one man a sample, and the man could not tell if it would be a song or a slice.|13x16
- He got so confused himself that he admitted he should probably quit.|13x16
- He was working at a strip club when he turned up again three seasons later.|16x4
# mike-drunkbeater|Mike Drunkbeater|Mike Drunkbeater|Redneck comedian||5x12
> He has one dog, one catchphrase, and a full parking lot.
- He tells jokes on the Redneck Comedy Tour, a spoof of the Blue Collar Comedy Tour.|5x12
- Peter saw the tour in Quahog at a club called The Brine and came home a changed man.|5x12
- His fellow comics are Stink Fleaman, Walt Abernathy, and Larry, who works for the water and power department.|5x12
- He is known for one catchphrase, "Oooo, that dog of mine!"|12x11
- Stewie borrowed it to complain about Brian, then told viewers to look it up online.|12x11
# marlin-johnson|Marlin Johnson|Marlin Johnson|Comedian only Jerome remembers||12x15
> Jerome cannot believe that you have never heard of him. He will do the whole act for you, because it is very short.
- His picture hangs on the wall of the Drunken Clam.|12x15
- Joe asked who the man in the picture was, and Jerome could not believe that he had to explain.|12x15
- His famous routine is mostly the noise "Oh-Ee-Oh-Ee-Hey-Yo."|12x15
- Cleveland brought him up as an example when the guys planned a dirty comedy roast.|13x16
- Jerome heard the name, walked in, and praised the exact same routine again.|13x16
# tim-28|Tim the Oldest Student|Tim the Oldest Student|Junior high student, age 28|Dave Walsh|4x2
> Some students are held back a year. He lost count.
- He told Brian on the first day of class that he was 28 years old and loved smoking weed.|4x2
- He was in the remedial class at Buddy Cianci Junior High when Brian took over as its teacher.|4x2
- Brian gave a speech about all of the low-paid jobs that the students could do. Tim found it inspiring.|4x2
- He said that no teacher had ever told the class that they could do anything.|4x2
- He stood up for Brian by raising a squeegee and a spray bottle.|4x2
# von-jiner|Von Jiner|Von Jiner|TV executive with no ideas|John Viener|18x4
> He was asked to fix the show. It was an order, and nobody had checked who gave it.
- His title at Fox is Vice President of Creative Bankruptcy.|18x4
- He ran a focus group at a mall to test new versions of Family Guy after Disney bought the network.|18x4
- His audience did not care for a version with Lois in charge and complained that men still wrote it.|18x4
- He also had to read out questions that Peter had secretly written.|18x4
- He canceled the whole reboot when he learned that the order came from a squirrel loose in the offices.|18x4
- He left the show as it was, except for one new rule. It had to have more Joe.|18x4
# cobain-playmate|Cobain|Cobain|Six-year-old the size of a baby|Issac Ryan Brown|19x17
> His parents have thought about everything except bedtime.
- He lives in the trendy apartment complex where Peter and Lois pretended to be young parents.|19x17
- Lois set up a playdate because he was about the same size as Stewie.|19x17
- He told Stewie that he was really six. An all-natural diet had kept him from growing.|19x17
- Neither he nor the other children there take naps or have a bedtime, which horrified Stewie.|19x17
- The parents wandered off during pool time, and Stewie was the only child who made it out.|19x17
# loiss-old-classmates|Lois's Old Classmates|Madison, Vivian, and Scowly|Rich women at the reunion||20x12
> Lois was afraid of what they would think of Peter. She should have asked what anybody thinks of them.
- Lois was so worried about impressing them that she brought Quagmire to the reunion as her husband.|20x12
- It worked too well. They adored Quagmire and mostly ignored Lois.|20x12
- Madison Lexington Broadway runs a scholarship for upper-crust families who can only afford Cornell.|20x12
- Madison's father shoots elephants, and she brings it up herself.|20x12
- Vivian Yachtbrunch arrived by sailing her yacht straight into the hotel.|20x12
- Scowly's wedding announcement was funny enough for Jay Leno to read out on The Tonight Show.|20x12
# joanne-fuller|JoAnne Fuller|JoAnne "Jo-Jo" Fuller|Plain girl with a makeover coming||11x19
> She went home plain and came back gorgeous. The laws of the 1980s did the rest.
- She comes from a teen movie that the guys act out because the Drunken Clam is closed and they are bored.|11x19
- Everybody at school thinks that Peter is dating her. He says that they are only old friends and neighbors.|11x19
- Peter was chatting up Amanda Small, the prettiest girl in school, when JoAnne arrived with a whole new look.|11x19
- He dropped Amanda on the spot. He said that in an '80s movie, a made-over tomboy always wins.|11x19
- She picked Peter up in her arms and carried him away.|11x19
# bernie-the-hamster|Bernie the Hamster|Bernie the Hamster|Small talker, literally|Will Sasso|7x5
> Brian had just won his home back from one rival. The next one fit in a hand.
- He arrives in the last minutes of the story in which Peter replaced Brian with a younger dog.|7x5
- Peter took one look at this talking hamster and was completely in love.|7x5
- Brian had only just been welcomed back, and he decided to let Peter have this one.|7x5
- He sang with the other animals of the show twelve seasons later.|19x7
# the-dean-of-jokes|The Dean of Jokes|The Dean of Jokes|Head of the secret joke society|Marc Alaimo|8x19
> He guards the most important secret in the world, and the secret is mostly about bodily functions.
- He runs a hidden island where the smartest people alive write the world's dirty jokes.|8x19
- His men knocked out Peter, Joe, Quagmire, and Cleveland for following one joke back to its source.|8x19
- He told them that they knew too much and could never go home.|8x19
- They got out of their cell because Peter stabbed Cleveland with a pencil to fool the guards.|8x19
- He called off his men when Peter threatened to destroy the best dirty joke ever written.|8x19
- He lost the whole place to a fire that Peter started on the way out.|8x19
# blake-walker|Blake Walker|Blake Walker|Publisher of Joe's squirrel book|Glenn Howerton|13x2
> He knows a good book when he sees one, and a good face for the back cover.
- He runs Piedmont Publishing, which bought Joe's children's book about a squirrel who cannot walk.|13x2
- He let Joe use the pen name David Chicago to avoid trouble with the police department.|13x2
- Joe frightened the children at a reading, so Blake talked him into letting Peter play the author.|13x2
- He told Brian a trade secret about who really writes Stephen King's books.|13x2
- He backed Peter for a second book and dropped him when it turned out to be filthy.|13x2
# dean-distantfaraway|Dean Distantfaraway|Dean Distantfaraway|Brown University official||19x18
> Brown has two deans. You can tell them apart by how far away they are standing.
- Brown let Meg in because of a fake record that Principal Shepherd had given to Peter and Lois.|19x18
- A colleague called Dean Nearby was close enough to hear Peter say that it was fake.|19x18
- Dean Nearby suspended Meg, but the school gave her one way back in.|19x18
- Dean Distantfaraway ran the trials in which Meg had to do everything that her application claimed.|19x18
- Meg passed one wild test after another until she had to windsurf over a waterfall.|19x18
# gayle-pta|Gayle|Gayle|Perfect mother at the PTA|Rachael MacFarlane|22x11
> She has a job, four children, and plenty of time to notice what you forgot.
- She is raising four children and has a job, and she still bakes.|22x11
- She supplied the cupcakes for Adam West High's Homecoming game.|22x11
- She managed to criticize Lois very sweetly for bringing nothing to the bake sale.|22x11
- Lois has to work with her on the PTA and cannot stand her.|22x11
- Lois was having a bad night already. Chris was named Homecoming Dunce for the fourth time at the same game.|22x11
# noel-counselor|Noel|Noel|Marriage counselor in the Bahamas|John Viener|13x18
> Other counselors ask how that makes you feel. This one hires gunmen.
- He runs the island retreat that the wives passed off to their husbands as a vacation.|13x18
- He decided that all of the couples were badly matched and had everyone swap partners.|13x18
- Peter was very happy with the change, because he was paired with Quagmire's date, Kimi.|13x18
- He was shot dead when armed rebels attacked the resort, or so it seemed.|13x18
- The rebels led the couples away one at a time, which made them say what they really felt.|13x18
- He then walked in alive. The attack and the gunshots were all part of his treatment.|13x18
# marvin-astley|Marvin Astley|Marvin Astley|Bandleader with a famous cousin|Luke Adams|5x18
> One phone call from him gave the world a song that nobody can escape.
- He led the band at the Newport Country Club dance in 1984.|5x18
- He was singing the slow song Earth Angel while Peter tried to win Lois back.|5x18
- He heard Brian perform Never Gonna Give You Up and rang his cousin, singer Rick Astley.|5x18
- He told Rick that he had found the bland, ordinary sound that he had been looking for.|5x18
- He is a spoof of Marvin Berry in Back to the Future, who phones his cousin Chuck about Johnny B. Goode.|5x18
# greg-mitchell|Greg Mitchell|Greg Mitchell|Angry man at the window||17x9
> He lives in a cutaway, he knows it, and he is still not cleaning up after your dinosaur.
- He yelled at Peter from his window for not picking up after his pet dinosaur.|17x9
- Peter told him that he was only part of a story and might not be real.|17x9
- He answered that Peter might not be real in his own world, either.|17x9
- Their fight turned into an ad for his own show, Greg in the Window.|17x9
- He came back at the end to watch the mess left by Peter's attack on the parade balloon.|17x9
- His wife complained that he spent more time with the window than with her. He prefers the window.|17x9
# viscount-and-duke|The Viscount and the Duke|Viscount James Earl Tennisracquet and the Duke of LaCrosseteam|Royals who arrived late||11x22
> They have titles, manners, and the worst timing in Europe.
- Peter and Carter used their names to get back into the Barrington Country Club.|11x22
- Carter needed the trick because he had been thrown out of the club and wanted to impress Reginald Barrington.|11x22
- Peter slipped up and ruined the disguise. Carter was so mean to him about it that the club took Carter back.|11x22
- The real pair turned up just as Peter was being thrown out.|11x22
- They gave their names and were told that they had already arrived.|11x22
# taylor-castaway|Taylor the Castaway|Taylor the Castaway|Happy resident of a trash island||17x17
> Lost at sea, living on garbage, and having the best time of anybody in the episode.
- They fell off a boat during a booze cruise and never bothered to go home.|17x17
- They live with other lost partygoers on a floating island made of trash.|17x17
- The islanders eat whatever half-finished food washes up, and they spend the rest of the day drinking.|17x17
- Brian loved their way of life so much that he refused to leave with Stewie.|17x17
- Stewie towed the whole island home with his Big Wheel, powered by margarita machines and laptop fans.|17x17
# gail-devaraux|Gail Devaraux|Gail Devaraux, formerly Devaraux-Slanski|Office worker having a terrible week||15x9
> She went to the office party for the free food. So did Stewie, and that was the problem.
- She worked at a printer company called Printex until its Christmas party.|15x9
- Brian and Stewie crashed that party, and Stewie posed as an executive because it was so dull.|15x9
- Stewie set up a drinking contest in which the losers would be fired. The real boss liked the idea.|15x9
- Stewie was given a job there and called her about his slow internet, and learned that she had lost hers.|15x9
- Her divorce came through the same week, which is why her last name got shorter.|15x9
# jenny-cats|Jenny|Jenny|Peter and Bruce's fellow AA member|Laura Vandervoort|9x10
> She had her life completely in order. Then Peter brought beer to the meeting.
- She sat beside Bruce at Peter's first Alcoholics Anonymous meeting.|9x10
- One wild night convinced her that it was time to stop drinking.|9x10
- She lives with two cats. Their names are Clean and Sober.|9x10
- Her group did not stay sober for long once Peter and Brian started bringing drinks to the meetings.|9x10
- Brian went home with her to meet the cats, and Peter pointed out that Brian hates cats.|9x10
# abby-quagmire-niece|Abby|Abby|Quagmire's little niece|Karley Scott Collins|9x7
> She is five, she is brave, and she only came to the mall to see Santa.
- She is the five-year-old niece of Quagmire, who is sweet and patient with her.|9x7
- He took her to the mall to tell Santa what she wanted for Christmas.|9x7
- Brian was nice to her because he hoped that it would make Quagmire like him.|9x7
- He took her for a boy, then said the wrong thing about her illness and frightened her.|9x7
- Lois got a call later that she was back in the hospital.|9x7
# clark-new-guy|Clark|Clark|Cleveland's temporary replacement||20x20
> The group had an opening. He is still on probation.
- He joined the guys on their trip to Atlantic City.|20x20
- He said that it was not fair to make fun of Peter while Peter was not there to hear it.|20x20
- Quagmire texted Cleveland that the new man was not working out. Cleveland sent a thumbs up.|20x20
- He came out of the hotel bathroom the next morning to report a dead body and said that he had found it that way.|20x20
- Quagmire texted Cleveland that he was starting to like him. Cleveland sent another thumbs up.|20x20
# tim-and-the-stump|Tim and the Stump|Tim and the Stump|Forbidden love in a backyard||5x3
> His wife wanted it gone. He could never say why he kept putting it off.
- His wife was nagging him to get rid of a tree stump in the yard when a shell came through the roof.|5x3
- Peter had fired it from his tank at a drive-in, because the movie did not have enough action.|5x3
- The blast killed his wife, and he went straight out to the yard.|5x3
- He told the stump that they could finally be together.|5x3
- The stump can talk, and it pointed out that it was rooted to the ground. Tim promised to find a way.|5x3
# mittens-quagmire|Mittens the Cat|Mittens the Cat|Quagmire's mother's loud cat||4x7
> Nobody in this family ever wins an argument, and he likes to sit in the middle and meow.
- He ran around meowing when Brooke from The Bachelorette came to meet Quagmire's mother.|4x7
- Quagmire said that there was food in the bowl. His mother said that it was old food.|4x7
- Quagmire told him to shut up and was scolded for talking that way to a member of the family.|4x7
- The writers gave him a ruder cat name at first, according to the DVD commentary.|4x7
- He is not the only cat with this name. Peter's mother, Thelma, was buried with a different Mittens.|12x12
# barnaby-bananas|Barnaby Bananas|Barnaby Bananas|Monkey, nephew, Harvard man||17x12
> He is the first monkey in the family to go to college, and Joe told him not to bother.
- Joe said that he would be a monkey's uncle, and the next scene showed that he was one.|17x12
- Joe tried to tell him gently that Harvard is only for humans.|17x12
- He went anyway, and he finished. Joe was there when he collected his diploma.|17x12
- His mother, Janine, was at the graduation, and Joe congratulated her.|17x12
- His big day was ruined when the guys walked up and handed Joe some blackmail pictures.|17x12
# sensei-dan|Sensei Dan|Sensei Dan|Karate teacher on his phone||18x11
> He teaches discipline, focus, and respect, as long as the battery lasts.
- He teaches the karate class where Brian trains against children.|18x11
- One boy in the class missed a low kick, so he pulled out a sword in a match that was meant to be bare hands only.|18x11
- Brian ran to him for help, but he would not look up from his phone.|18x11
- Brian tried again later in the story and got exactly the same answer.|18x11
# marla-tsa|Marla|Marla|Jealous airport guard|Alex Borstein|13x13
> She can spot a weapon in any bag. She did not expect one to be made out of the bags.
- She works for the TSA at the airport where Quagmire got Meg a job.|13x13
- She wanted her coworker Larry for herself, but he thought that Meg was the prettiest woman there.|13x13
- Larry told her that the two of them should just be friends, and she blamed Meg.|13x13
- She challenged Meg to a fight and lost to a blowtorch made from confiscated items.|13x13
- Meg was fired after missing security bins turned up in her locker. It was Marla's revenge.|13x13
# justin-candy-thief|Justin the Candy Thief|Justin the Candy Thief|Halloween bully||9x4
> He is big enough to rob a baby. He is not big enough to handle the baby's mother.
- He and two friends stole Stewie's candy on his first night of trick-or-treating.|9x4
- Brian went to talk sense into the boys and came back painted pink.|9x4
- Stewie came after them with a rocket launcher, and one of them knocked him off a roof with a rock.|9x4
- Lois marched over to his house to get the candy back.|9x4
- She also left with his own candy and $40, after threatening his mother.|9x4
# janet-and-robert|Janet and Robert|Janet and Robert|Newlyweds who were upstaged||22x7
> Their wedding was lovely. Everybody was watching a baby and a dog.
- They almost called off the wedding because of something that happened in Jamaica. Nobody says what it was.|22x7
- Janet forgave Robert, and Stewie thinks that she was weak to do it.|22x7
- Stewie and Brian had ended their friendship, and each was shocked to see the other among the guests.|22x7
- The two of them spent the reception dodging each other and trading insults.|22x7
- They made up before the night was over, and Brian sang a song about Stewie.|22x7
# coach-herrera|Coach Herrera|Coach Herrera|Volunteer football coach|Nat Faxon|15x15
> He coaches small boys for free. He had never coached one quite this small.
- He had a new player when Stewie signed up for football after being mistaken for a girl.|15x15
- He kept Stewie on the bench because the other boys were so much bigger.|15x15
- Brian insulted him until he gave in and put Stewie in the game.|15x15
- Brian also threw a drink at a car that he thought was the coach's. It was somebody else's.|15x15
- Stewie was knocked cold with a concussion almost as soon as he played.|15x15
- He came to the hospital to tell Stewie that he had shown real guts.|15x15
# jesse-dog|Jesse the Dog|Jesse the Dog|Herbert's elderly dog|Mike Henry|4x16
> Some people grow to look like their dogs. Herbert and Jesse seem to have finished the job.
- He looks like Herbert, hums like Herbert, and drags his back legs wherever he goes.|4x16
- Somebody once expected him to chase a ball, which was asking a lot.|4x16
- He hummed a few happy notes, just as Herbert does, and then dozed off.|5x3
- When fireworks scattered Peter's fingers, he joined the race to grab one, up against Peter and Joe.|5x5
- He was the one who noticed Chris trapped in Franz's basement after Herbert had walked right past.|9x11
- When Herbert burst apart from shock, he planted a scrap in the ground and grew himself a new owner.|17x8
# johnson-toy-factory|Johnson from the Toy Factory|Johnson from the Toy Factory|Toy factory worker, Peter's old colleague|Seth MacFarlane|1x1
> Every office has a guy like this. He shows up, he does his job, and nobody asks for his first name.
- He worked with Peter at the Happy-Go-Lucky Toy Factory and came up with a toy of his own.|1x1
- He skipped the big company baseball game because his wife was having a baby.|1x5
- He still made it to Joe's party right after that game.|1x5
- He and Peter were the last two standing in a tranquilizer dart contest at the company picnic.|3x1
- He sat behind Peter when Mr. Weed's will was played on video, just before the factory was torn down.|3x9
- Years later, he had the seat in front of Brian and Shauna at the movies.|4x11
# dumb-beaver|The Dumb Beaver|The Dumb Beaver|Dim animal who keeps wandering in|Alec Sulkin|7x9
> Stewie meant it as an insult. Then the show cut to an actual beaver, and he never really left.
- He first appeared because Stewie used his name as an insult when Lois guessed wrong about a golf partner.|7x9
- He backed away in a hurry when O.J. Simpson came along.|7x9
- He saw Brian's new teeth and joked about putting him to work on a dam.|13x4
- Peter gave him credit for helping the show out now and then.|13x4
- Peter and the guys ran into him when their escape tunnel caved in.|18x12
- He joined the other animals of the show in singing a cowboy song at the end of a western.|19x7
- He and a friend stopped Meg during a walk in the lake and offered her company.|19x12
# til-death|'Til Death|'Til Death|Peter's racehorse, bought on impulse||7x8
> Lois gave Peter money for a can of beans. He came home with a horse, and the horse was not a good one.
- Peter bought him at an auction in Louisville, Kentucky, with the grocery money.|7x8
- He shares a name with a Fox sitcom that had trouble finding viewers.|7x8
- He spent his days standing in the way and licking whatever was close by.|7x8
- He wore a purple number 5 in the Quahog Derby, then left the track and charged into the stands.|7x8
- After he died, Peter threw him into Mort's pharmacy, and Mort threw him back through the Griffins' window.|7x8
- Death did not stop him from joining the animals' sing-along at the end of a western.|19x7
- He turned up in the Griffins' version of the opening titles of "Succession."|20x14
# jeremy-wish-kid|Jeremy the Wish Kid|Jeremy the Wish Kid|Boy whose wishes come true, mostly||2x9
> He gets his wishes granted. It is the rest of life that keeps letting him down.
- The Grant-A-Dream Foundation made him a star on "Hollywood Squares," just as he had asked.|2x9
- He used his moment on the game show to make a dark joke about his own blood count.|2x9
- He was about to catch a home run ball at a Red Sox game when Peter grabbed it.|3x3
- He and his mother went shopping for kidneys at CostMart.|3x19
- Another wish got him onto the Death Star, where he stood in the Emperor's honor guard.|9x18
# xerxes-falcon|Xerxes|Xerxes|Peter's trained falcon||11x14
> He came for the songbirds and stayed for the crime. He was the most capable pet that Peter ever had.
- He arrived by eating the birds at Chris's brand-new birdhouse, and Peter wanted a falcon of his own at once.|11x14
- Told to fetch dinner, he brought Peter a hot meal on a plate and set it on fire, restaurant style.|11x14
- Sent to find Lois's purse, he came back with a whole sheep. Peter told her that the sheep was her purse now.|11x14
- He landed on the soft spot on top of Stewie's head, and the head went flat.|11x14
- Peter had him steal a motorcycle with a sidecar. The owners sued and won everything, including the bird.|11x14
- He came back to sing with the rest of the show's animals.|19x7
- The Griffin kids counted him among their fond memories of Peter's stunts.|21x2
# cocky-jogger|The Cocky Jogger|The Cocky Jogger|Neighbor who runs and mentions it||20x16
> He will not stop to help you, but he will slow down long enough to tell you his numbers.
- Peter asked whether a car had hit him. He said that he had outrun it.|20x16
- He heard Lois screaming for help and explained that he was far too fit to stop.|20x16
- He gave her a figure for how well his body uses oxygen, and he sneered when she did not follow.|20x16
- After a bomb blew up Stewie's Big Wheel, he dropped by to say that his fitness watch had once exploded.|21x8
- The exploding watch did not keep him from winning that 10K, of course.|21x8
- He was the man pushing a charity 5K at the brewery's company picnic.|22x10
# pawtucket-patriot|The Pawtucket Patriot|The Pawtucket Patriot|Colonial face on the beer label|Wally Wingert|1x4
> He has given Peter more advice than any doctor, and all of it has been about beer.
- He is the colonial gentleman on every bottle of Pawtucket Patriot Ale.|1x4
- He spoke to Peter, who was stuck at home under house arrest and missing his friends.|1x4
- He hinted that a bar in the basement would bring the guys over, and it brought in half the town.|1x4
- Quagmire, very drunk, thought that the man on the label was about to hit him and swung first.|11x19
- The brewery decided that he was old and tired and gave his job to Peter for a while.|17x9
# todd-goldstein|Todd Goldstein|Todd Goldstein|CBS executive who fixed Brian's script||8x15
> He loved everything about Brian's script, apart from the words, the mood, and the point.
- He was the top programming executive at CBS when Brian came in with a serious drama.|8x15
- Elijah Wood read well for the lead, but he called in James Woods too and liked the laughs better.|8x15
- He turned the drama into a sitcom called "Class Holes!" and added a studio audience and a chimpanzee.|8x15
- Whenever Brian complained, he reminded him that he had wanted a television show for years.|8x15
- He would not go back to the original version, so Brian quit.|8x15
# helen-schlotz|Helen Schlotz|Helen Schlotz (née Boardwart)|Brian's live-in mother-in-law|Alex Borstein|17x1
> Brian married Jess because it would be over soon. Nobody had mentioned her mother.
- Brian met her at his wedding and told her that she could stay, sure that the marriage would be a short one.|17x1
- Her daughter was cured minutes after the vows, and she moved into Brian's small apartment.|17x1
- She told Brian to cancel HBO because it offended her faith.|17x1
- When Jess sat up in her own coffin, she called it a miracle. Brian cried.|17x1
- She complained to Jess about how Brian smelled and how much he drank.|17x2
# jamie-karen-becca|Jamie, Karen, and Becca|Jamie, Karen, and Becca|Peter's gossipy coffee shop friends|Rachael MacFarlane as Jamie; Alex Borstein as Becca|13x16
> They thought that Peter was hilarious. They also thought a few other things, which they saved for when he left.
- They met Peter in a coffee shop when he was hiding from the guys after his roast.|13x16
- They met Lois once and started picking her apart as soon as she was gone.|13x16
- Lois warned Peter that they were surely doing the same to him. He listened in, and she was right.|13x16
- He tried to cut Becca's brakes and cut his own instead.|13x16
- He beat Jamie's daughter in a diving contest and ended her Olympic dream.|13x16
- He had the groom stabbed at the wedding of Karen's daughter.|13x16
# charlie-stag-party|Charlie from the Stag Party|Charlie from the Stag Party|Top scorer at Quagmire's stag party||1x1
> Every drinking game has a winner. He was in no shape to enjoy it.
- He was a guest at the stag party where Peter broke his promise to Lois not to drink.|1x1
- He was the leading scorer in the drinking game that Quagmire ran that night.|1x1
- He was later seen standing in front of a grandfather clock, in no state to read it.|1x1
- He tried out for Peter's production of "The King and I."|2x7
- Brian and Stewie saw him at the very same party when they traveled back to the first episode.|10x5
# keith-guitar|Keith from Accounting|Keith from Accounting|Brewery accountant with a guitar||21x18
> He keeps a guitar in his office. You will hear about it, and then you will hear it.
- He works in accounting at the brewery and keeps hinting about his guitar until somebody asks for a song.|21x18
- He became a regular when Peter turned the brewery into a secret bar after hours.|21x18
- Each of his songs comes with a long story first, and the singing is only all right.|21x18
- His wife was at home with a new baby while he was at the bar performing.|21x18
- He was last seen that night about to start his own take on the 99 bottles song.|21x18
- He broke into a meeting with the guitar again, and Peter said that he had got it in an office gift swap.|23x0
# parker-stanton|Parker Stanton|Parker Stanton|Silicon Valley boss|Chris Diamantopoulos|16x18
> He runs the most powerful company in Silicon Valley. He also let Peter Griffin near the servers.
- He is the chief executive of a tech giant called Boop.|16x18
- He appeared in the Griffins' living room as a hologram to invite them out to California.|16x18
- He was impressed by the way Peter had sold Pawtucket beer to millennials.|16x18
- He gave the family a tour of the one building that holds the entire internet.|16x18
- Peter took his server room for a restroom, and the whole internet went down.|16x18
- A pile of rice saved his company. Meg and Chris had once dried out their phones the same way.|16x18
# cinnamon-horse|Cinnamon the Horse|Cinnamon the Horse|Half of a disguise for Joe||14x2
> The plan was to make Joe look as if he could walk. The horse had not been told about the plan.
- Peter used her as a pair of legs for Joe, so that Bud Swanson would not find out about the wheelchair.|14x2
- Her front legs went into Peter's pants, and her head went up the back of Joe's shirt.|14x2
- Peter tried to get her moving with a wet towel, and she wrecked the house with Joe still tied on.|14x2
- Peter went after her with a shotgun, but she got away.|14x2
- Mayor West met her later, still in the pants, and had some thoughts about them.|14x2
- She sang along with the show's other animals years later.|19x7
# matt-and-kate|Matt and Kate|Matt and Kate|Hip young parents|Damien Fahey; Rachael MacFarlane|19x17
> They thought that Peter and Lois were their age. It was the nicest thing that anybody had said in years.
- They met Peter and Lois at an open house for Stewie's school and took them for fellow young parents.|19x17
- They invited the Griffins out for late-night drinks, far from the usual Spooner Street crowd.|19x17
- Peter needed their bathroom, and the visit led him to an empty apartment in the same complex.|19x17
- The toilet in that apartment was shaped like a Hungry Hungry Hippo, which settled the matter.|19x17
- They also welcomed a second new couple, who were really Meg and Chris in disguise.|19x17
- They learned the truth about all four Griffins at the Quachella music festival.|19x17
# albert-caretaker|Albert the Caretaker|Albert the Caretaker|Hook-handed asylum caretaker|Danny Smith|14x4
> He had a hook for a hand and a dark basement to stand in. He only wanted to show them the door.
- He looked after the abandoned Quahog Asylum, where the guys were hunting for horror movie ideas.|14x4
- He came to help them after they got locked in. They saw the hook and beat him to death.|14x4
- They buried him with his car and swore to keep quiet.|14x4
- Each of the guys stole another one's shovel to leave at the grave as false evidence.|14x4
- He turned out to be a fake war hero with stolen medals and a member of a hate group, so they stopped feeling bad.|14x4
- His hook came up through the dirt at the end, along with a door from the car.|14x4
# johnny-wind-chimes|Johnny Wind Chimes|Johnny Wind Chimes|The loudest burglar in town|Fred Tatasciore|14x4
> A burglar needs a quiet step. He picked a different path, and everybody can hear him on it.
- Peter named him as the only partner in crime who was worse than Quagmire.|14x4
- He tried to rob a place while wearing wind chimes, and they rang each time he moved.|14x4
- He was not working alone, so another thief had to listen to it too.|14x4
- He passed by when Carter was handing Cleveland a birthday card to mail to Chris.|16x4
# captain-beckman|Fire Captain Beckman|Fire Captain Beckman|Head of Fire Station No. 5||11x2
> He has spent his life fighting fire. He had not expected it to be armed.
- He ran Quahog Fire Station No. 5 and hosted its open house.|11x2
- Joe made fun of his crew for carrying hoses instead of guns, then shot out the tires of the fire truck.|11x2
- Joe's parting shot was that he would see them all at softball.|11x2
- He showed the visitors how firefighters used to do it, with bare fists.|11x2
- The fire took a gun and shot him twice, then used the gun on itself.|11x2
- Peter met him again on a cruise ship full of the show's dead.|18x17
# harold-pig|Harold the Pig|Harold the Pig|Pig with a secret||15x15
> People say that you can put lipstick on a pig. Nobody had asked the pig how he felt about it.
- He came from a remark that Peter made about Joe trying to dress up a dull police job.|15x15
- He was trying on lipstick at a department store when his wife walked up.|15x15
- He wiped it off in a panic and said that he was only waiting for her.|15x15
- Left alone at the mirror, he asked himself who he really was.|15x15
- He was happy enough to sing with the show's other animals a few seasons later.|19x7
# captain-jim|Captain Jim|Captain Jim|The pilot with an attitude|John Viener|12x5
> This is your captain speaking. He is in a mood, and he would like you to know it.
- He was at the controls when the Griffins flew to Italy.|12x5
- He took the plane right over the Seven Flags Atlantis park, and Peter was crushed that they were not stopping.|12x5
- He told the passengers that they could unbuckle, stretch their legs, and let out any gas that they had been holding.|12x5
- His copilot asked why he was being so unpleasant. He blamed it on pilot matters and would not explain.|12x5
# tony-mobster|Tony the Mobster|Tony the Mobster|Driver on a mob trip to Florida||16x19
> He went to Florida to catch a traitor. He also had a theme park in mind.
- He and his boss secretly followed Brian and Stewie as they tracked Mort to Florida.|16x19
- He hoped that they would have time for the Wizarding World of Harry Potter, and his partner said yes.|16x19
- They grabbed Mort outside his motel just as he was running away from Brian and Stewie.|16x19
- Stewie offered to trade a flash drive of evidence for Mort, then admitted that he had lost it.|16x19
- Federal agents closed in on everybody. Mort had been helping them against the mob all along.|16x19
# smarmy-tiestraightener|Smarmy J. Tiestraightener III|Smarmy J. Tiestraightener III|Lois's rival at the winery|Chris Parnell|18x4
> You do not need to hear him speak. It is all there on the business card.
- He works at the Pretty House on the Label Winery and wants the same promotion as Lois.|18x4
- He exists only inside a test episode, in which Family Guy has been rebuilt around Lois and her career.|18x4
- He was moments from getting the job when a company president came in to praise Lois.|18x4
- That president was Peter in a mask, and Lois got the promotion.|18x4
- His scene fell apart into Lois and Peter pulling mask after mask off each other, down to the bone.|18x4
# rupert-the-giraffe|Rupert the Giraffe|Rupert the Giraffe|Stewie's very brief replacement bear||19x2
> He had the right name and the wrong neck. Nobody was ever going to be fooled.
- Stewie tried him out after learning that the real Rupert had once belonged to Chris.|19x2
- He lasted one night. Stewie called him an Uber in the morning.|19x2
- He threw up all over the driver's car, and Stewie's passenger rating dropped.|19x2
- There were no hard feelings, it seems. He was riding along when Stewie wrecked his toy car.|21x3
# dr-gravitas|Dr. Gravitas|Dr. Gravitas|The doctor for serious news||17x1
> Some news is too important for Dr. Hartman. That is most news, and it is why this man has a job.
- He was brought in to talk to Jess about her cancer because Dr. Hartman was not serious enough for it.|17x1
- He told her that the treatment had failed and that she had two weeks left.|17x1
- He rushed into her wedding to say that she was cured, moments after Brian had married her.|17x1
- He took charge over Dr. Hartman when Peter's heart had to be shocked back into rhythm.|18x17
# doris-billingsly|Doris Billingsly|Doris Billingsly|Ghost of 31 Spooner Street||17x10
> The Griffins never asked who had lived there before them. She was still around to tell them.
- She lived at 31 Spooner Street long before the Griffins and was killed there in 1962.|17x10
- Peter learned about her while the guys were looking up what their homes were worth.|17x10
- Her murder inspired a ghost hunt that ended with Peter alone in the dark basement.|17x10
- She took over Stewie's body and demanded that somebody solve her case.|17x10
- She was among the passengers on the ship of the dead in Peter's coma.|18x17
# bentley-brewery|Bentley|Bentley|The brewery's outcast||18x11
> He did one small favor for his wife. He has eaten lunch alone ever since.
- He works with Peter at the brewery, and nobody wants to sit with him.|18x11
- His crime was putting up a sign-up sheet to sponsor his wife in a charity walk.|18x11
- Peter used him to warn Lois about what happens to men whose wives sell things at the office.|18x11
- Lois sold her homemade jewelry anyway, and the glares sent Peter straight to his table.|18x11
- He kindly offered Peter half of his sandwich. Peter said no for a very ignorant reason.|18x11
# mr-trampledon|Mr. Trampledon|Mr. Trampledon|Adam West High's oldest old-school teacher||22x11
> He should have been suspicious of his own name years earlier.
- He had taught at Adam West High for longer than anybody else.|22x11
- He was the last teacher there who still hit students for acting up.|22x11
- He was told to stop, and he quit rather than change his ways.|22x11
- The school honored his career at the Homecoming football game.|22x11
- The football team ran out and trampled him, so the ceremony became a memorial.|22x11
# mr-fields|Mr. Fields|Mr. Fields|Cookie boss posing as a therapist||22x8
> His advice to Meg was warm, wise, and completely correct. He gave it for the worst possible reason.
- He called himself Dr. Brad Matthews and set up a fake therapist's office to meet Meg.|22x8
- His wife is the famous cookie seller, and Meg's tear-filled cookies were hurting business.|22x8
- He told the group that Meg could not cry because she was finally getting time with her family.|22x8
- They gave up the cookie company for her sake, which was what he had wanted all along.|22x8
- His evil laugh turned out to be a gas leak. Everybody in the building laughed until they died.|22x8
# jack-and-sarah|Jack and Sarah|Jack and Sarah|Stewie's foster parents||2x5
> They opened their home to children who needed one. They also knew a good handbag when they saw it.
- They took Stewie in when child services removed him from the Griffins' house.|2x5
- He joined a full house of children from different backgrounds, including Li and Pablo.|2x5
- The neighbors of Spooner Street launched a rescue mission against them, and it flopped.|2x5
- They gave Stewie back in return for the Prada bag that Meg had just saved up for.|2x5
- Their children went to see Peter's version of "The King and I." They had the sense to stay home.|2x7
# fluffy-cat|Fluffy|Fluffy|The cat who replaced Brian||1x7
> The Griffins wanted a pet that would not talk back. They got one that threw explosives.
- Peter brought in this cat right after Brian walked out, and it was Stewie who had suggested one.|1x7
- The new pet did not wait long before throwing firecrackers at the family.|1x7
- One attack ended with claws in Peter's eyelids and the cat on top of his head.|1x7
- It took very little of this before everybody wanted Brian back.|1x7
- The grudge must have faded, because Fluffy sang with the show's other animals many seasons later.|19x7
# jeremy-in-the-trunk|Jeremy in the Trunk|Jeremy in the Trunk|LaDawn's unlucky boyfriend|Seth Green|4x8
> He went to see his girlfriend at work. Nobody has seen him since, at least not breathing.
- He was dating LaDawn, the babysitter Stewie had fallen for.|4x8
- Stewie knocked him out and shut him in the trunk of Brian's Prius.|4x8
- Stewie was kind enough to leave him an iPod with the Strokes on it.|4x8
- Weeks went by before Stewie remembered that he was in there.|4x8
- Peter saw him on a cruise ship of dead characters, which answered the question.|18x17
# house-of-brews-baristas|Kyle, Lisa, and Kyle H.|Kyle, Lisa, and Kyle H.|Baristas at House of Brews||19x15
> They choose the customer of the week. They had no idea how badly somebody wanted it.
- Lois bought an expensive piece of art that Kyle had on display in the shop, and it got her nowhere.|19x15
- Lisa is allergic to peanuts, so Lois filled her car with them in order to save her life.|19x15
- Lisa's car crashed and burned before Lois could be a hero, and then Lisa was run over.|19x15
- Kyle H. had seen what Lois did, so she kidnapped him and promised to look after his cat.|19x15
- His two roommates got suspicious, and Lois tied them up too.|19x15
# jumpy-kangaroo|Jumpy|Jumpy|Paul Hogan's mail carrier||17x3
> Other people get a mail truck. Paul Hogan gets a kangaroo.
- This kangaroo brings the mail to Paul Hogan, the star of "Crocodile Dundee."|17x3
- Stewie says that the actor is paid each time somebody claims that a thing is not what it is, as in his knife scene.|17x3
- Stewie's joke sent Jumpy hopping over with a royalty check.|17x3
- Peter made the same kind of joke soon after, so Jumpy had to bring a second one.|17x3
- Jumpy took a break from the mail to sing with the other animals.|19x7
# quahog-thugs|The Quahog Thugs|The Quahog Thugs|Meg's roller derby team||15x16
> They wanted somebody who was used to being knocked down. They had come to the right Griffin.
- Their coach spotted Meg at the rink during Ruth's birthday and signed her up.|15x16
- Their first match was against the Medford Dumpcakes.|15x16
- Chris was so shocked by the violence that he begged Meg to quit.|15x16
- He threw himself in front of a skater to protect her and landed in the hospital.|15x16
- He changed his mind and told her to go and help them win the championship.|15x16
- Nobody watched them play the final. The crowd was looking at a boy who was very good at a dancing game.|15x16
# inspector-daniels|Inspector Daniels|Inspector Daniels|Health inspector at the brewery||21x5
> He came to find a rat. In a way, he did.
- Peter called him to the brewery, hoping to get Cleveland fired.|21x5
- Peter had dropped a dead rat into one of the beer tanks for him to find.|21x5
- He found nothing, because Cleveland had checked the tank first.|21x5
- His visit got Peter fired instead, until Cleveland stood up for him.|21x5
- He is hard of hearing because he stood too close to the stage when the band Muse played.|21x5
# raj-crow|Raj the Crow|Raj the Crow|Crow with a mean sense of humor||12x4
> Every group of friends has a joker. His jokes come with a body count.
- He told another crow that a part on a power line was packed with corn.|12x4
- The other crow took a peck at it and was electrocuted.|12x4
- A third crow watched it happen and remarked on how dark his humor was.|12x4
- Meg is the one who told his story, in an episode that she narrates herself.|12x4
- He behaved himself long enough to sing with the show's other animals.|19x7
# phil-who-crowed|Phil Who Crowed|Phil Who Crowed|Ruined by one bad impression|Ralph Garman|13x16
> The pack howled at the moon. He tried something different, and it cost him everything.
- His pack was howling at the moon when his friends talked him into crowing like a rooster, then laughed at him.|13x16
- He went home drunk, fought with his family, and ended up living on the street.|13x16
- His old friends drove by and were shocked to see how far he had fallen.|13x16
- One of them, Robert, could not resist crowing at him again. Nobody in the car survived.|13x16
- The whole story was a movie that Peter had made, called "Cock-a-Doodle-doo."|13x16
- Peter had drugged Quagmire to get him to play the part.|13x16
# boise-and-jacksonville|Boise and Jacksonville|Boise and Jacksonville|Feuding kids in a TV spoof||20x14
> Their fathers named them after cities and then went to war over them.
- They exist only in the Griffins' spoof of "Big Little Lies."|20x14
- Boise is Quagmire's daughter in the story, and Jacksonville is the son of Chris, the new father in town.|20x14
- They are classmates at Gwyneth Paltrow Elementary School.|20x14
- Boise was picked on because her father drives the cheapest kind of Tesla.|20x14
- She blamed Jacksonville, who said that he had not done it. The fathers took it from there.|20x14
- Cleveland had nothing good to say about the name Jacksonville.|20x14
# broderick-brown|Broderick Brown|Broderick Brown|Cleveland's brother, the surgeon||2x17
> He talks about surgery the way other men talk about combat. It does not calm the patients.
- He is Cleveland's younger brother and works as a cosmetic surgeon.|2x17
- Cleveland sent Peter to him because of Chris's weight.|2x17
- He described removing fat as if he were a soldier creeping through the jungle.|2x17
- Chris decided against the operation, so Peter took his place on the table.|2x17
- That first visit got Peter hooked, and he soon had himself rebuilt into a very handsome man.|2x17
# silas-pewterschmidt|Silas Pewterschmidt|Silas Pewterschmidt|Lois's terrible ancestor|Seth MacFarlane|3x14
> Carter did not invent being awful. It has been in the family for centuries.
- He was among the first colonists in America, according to the family photo album.|3x14
- One picture in the album shows him trading for corn with a knife held to a baby.|3x14
- Of all his descendants, Carter is the one who looks the most like him.|3x14
- He enslaved Nate Griffin, who fell in love with his daughter.|4x27
- The couple ran away and had a family before he tracked them down.|4x27
# donny-sciberra|Donny Sciberra|Donny Sciberra|Host of the KISS Forum|Jon Favreau|3x20
> He has one subject, one chair, and a public access channel. He needs nothing else.
- He hosts "KISS Forum" on Rhode Island cable access television.|3x20
- He tore into Dennis DeYoung of Styx for saying that KISS was no good.|3x20
- An ad during his show told Peter about the KISS-Stock concerts.|3x20
- He had Peter and Lois on as guests after she turned out to know Gene Simmons.|3x20
- As soon as the show was over, he started another one, "Battlestar Galactica Forum."|3x20
# ermagerd-and-the-tweeters|Ermagerd and the Tweeters|Ermagerd and the Tweeters|House band at Club Meh||18x4
> They play the hottest club in town. Please nod your head until they are finished.
- They are the house band at Club Meh, the hangout in a teen drama version of Family Guy called "The Q."|18x4
- The drama stops so that they can promote a song, because their label belongs to the same company as the show.|18x4
- Chris and his friends have to hush and nod along, although they are trying to solve Meg's murder.|18x4
- Their song has only one line, which is also the title, and they sing it three times.|18x4
# carson-producer|Carson the Producer|Carson the Producer|Runs Channel 5's cooking shows|John Viener|14x1
> He saw a cook and a clown and thought that they came as a set.
- He produces the late-morning cooking show on Quahog's Channel 5.|14x1
- He liked Quagmire's food and Peter's jokes, so he hired them as a team.|14x1
- When Quagmire fired Peter, he simply gave Peter a show of his own.|14x1
- Peter's recipes were mostly butter on frozen food, and he had no problem with that.|14x1
- He settled the feud with a cook-off to decide which of the two would stay.|14x1
# timmy-cordray|Timmy Cordray|Timmy Cordray|The boy who got Rupert||5x9
> He was a nice boy with a new teddy bear. He did not know who was coming for it.
- His father, Stanford, bought Rupert at the Griffins' yard sale.|5x9
- The bear was meant to cheer him up about moving from Quahog to Aspen, Colorado.|5x9
- Stewie and Brian crossed the country to get the bear back from him.|5x9
- Stewie and his father raced on skis, and he stood to gain both Rupert and Brian.|5x9
- His father won the race for it, but Stewie told a butler to pour hot tea on him and ran off with the bear.|5x9
# brenda-old-flame|Brenda the Old Flame|Brenda the Old Flame|Peter's ex, and a busy mother|Meredith Scott Lynn|3x19
> Peter went to see her to make Lois jealous. He left with a new respect for how things had turned out.
- Peter had dated her years before, and he looked her up when he and Lois were fighting over jealousy.|3x19
- He hoped that she would make Lois envious. She came to the door with two babies in her arms.|3x19
- She was not quite sure whether she was pregnant again, though her husband had told her so.|3x19
- The question was settled on the doorstep, where she gave birth in the middle of the chat.|3x19
# the-stevensons|The Stevensons|Jim and Abby Stevenson|The couple who bought the Griffins' house|Danny Smith; Alex Borstein|3x10
> They bought a lovely home in Quahog. The listing should have mentioned the family inside.
- They bought the Griffins' house and everything in it when the bank sold it early.|3x10
- The Griffins had not moved out yet, so the two families had to live together.|3x10
- Jim loves culture but is hopeless at Pictionary. He kept guessing "jackal," and Stewie lost his temper.|3x10
- Abby has an eye for art and fussed over Peter as if he were her own boy.|3x10
- Peter bought the house back with Salty's money, but the couple were still there, in bed with him and Lois.|3x10
# denise-and-wendell|Denise and Wendell|Denise and Wendell|Bonnie's sister and her husband||18x8
> Joe could put up with one holiday a year. Then Wendell called him Joseph.
- Denise is Bonnie's sister, and she brought her husband to Quahog for Thanksgiving.|18x8
- Wendell is disabled, just as Joe is, and Joe thinks that he is a show-off.|18x8
- Wendell keeps calling Joe "Joseph," no matter how often he is corrected.|18x8
- Peter offered Wendell a Red Sox ticket after "Chris," who was Joe in disguise, would not stand up.|18x8
- Wendell called him "Christopher" and was told that it was just "Chris."|18x8
# topsy-horse|Topsy the Horse|Topsy the Horse|Polo pony on steroids||11x22
> He is big, he is angry, and he does not like a certain very common word.
- He lives at the Barrington Country Club, where he is saved for guests.|11x22
- He is full of steroids, and Carter had to ride him in a polo match.|11x22
- One word sets him off, and it is "what." Carter needed to hear that again, so he said it.|11x22
- He stomped on Carter, who made matters worse by screaming.|11x22
- Peter explained that screamers had killed his parents.|11x22
# the-turtlenecks|The Turtlenecks|The Turtlenecks|Children's band in matching tops|Nolan North|15x1
> Four grown-ups, four matching tops, and not one song that speaks to Stewie.
- There are four of them, dressed alike, and they are a clear nod to the Wiggles.|15x1
- Lois put them on for Stewie because she did not like the movie that he was watching with Brian.|15x1
- Stewie thought that their songs had nothing to do with what babies care about.|15x1
- That complaint led him to start a band with Brian.|15x1
- Brian and Olivia, without Stewie, opened for them at the Quahog Arena.|15x1
- One actor, known for the "Uncharted" games, does the voice of the whole group.|15x1
# hope-and-ben-jennings|Hope and Ben Jennings|Hope and Ben Jennings|Scotty's parents|Judy Greer as Hope|10x12
> They were pleasant, polite, and easy to like. Then somebody mentioned a doctor.
- Lois met them at the library and liked them enough to set up a play date for the boys.|10x12
- They already knew that Scotty was sick when Dr. Hartman broke the news.|10x12
- They took him home without treatment because they trusted prayer to heal him.|10x12
- Peter nearly carried Ben off by mistake on the night that Lois came for Scotty.|10x12
- Lois told them that medicine could be the answer to their prayers, and they let the doctors help.|10x12
# mr-harrison|Mr. Harrison|Mr. Harrison|Cigarette company boss|Gary Cole|3x3
> He sells cigarettes, he buys toy factories, and he thought that Peter would be easy to handle.
- He ran the El Dorado Cigarette Company, which bought the toy factory where Peter worked.|3x3
- His company used the toys to make smoking look fun to children.|3x3
- Peter started asking questions, so Mr. Harrison made him president to keep him quiet.|3x3
- He sent Peter to Washington to stop a law against smoking.|3x3
- Peter turned on him in front of Congress, and the company was fined $100 million.|3x3
# denise-protester|Denise the Protester|Denise the Protester|The one Brian took a class for|Jessica Stroup|9x14
> Brian finally met a woman who shared his politics. Then he took advice from Quagmire.
- Brian met her at the police station when he went to pick up Peter.|9x14
- She is a proud Democrat who goes to a lot of protests, and Brian was smitten.|9x14
- She turned him down at first, so he signed up for Quagmire's class on meeting women.|9x14
- She gave him a second chance, he used what he had learned, and she walked out.|9x14
- Quagmire said that his lessons were never meant for somebody Brian truly liked.|9x14
# gerardo-groundskeeper|Gerardo|Gerardo|Carter's head groundskeeper|Alex Fernandez|6x6
> Peter swore that he would never forget him. He meant it for most of an hour.
- He looks after the grounds at Carter and Barbara's mansion.|6x6
- He befriended Peter, who had turned out not to be a citizen and was working on the estate.|6x6
- Carter broke up the workers' Cinco de Mayo party, and Peter led them in a revolt.|6x6
- Carter would make only Peter a citizen. He told Peter to take the deal, and said the rest would find their own way.|6x6
- Peter promised always to remember him, and by the end was calling him Ronaldo.|6x6
# sandy-belford|Sandy Belford|Sandy Belford|Child services worker|Debra Wilson|2x5
> She asked the neighbors what the Griffins were like. It was a very bad week to ask.
- Her case began with the wild stories that Meg told about Stewie for bigger tips at the pancake house.|2x5
- She talked to the neighbors, who were angry about a missing trophy and had nothing nice to say.|2x5
- She took Stewie away and placed him with a foster family.|2x5
- Quagmire charmed her into telling him where the foster family lived.|2x5
- She was still with him after the rescue was over, asking what he did for a living. He asked why she was still there.|2x5
# wanda-keptmymaidenname|Wanda Keptmymaidenname|Wanda Keptmymaidenname|Talk show agent||20x1
> She books the guests for a beloved TV host. Her name tells you one thing about her home life.
- She works for Helen Disingenuous, the star of a national talk show.|20x1
- She wanted Lois on the show because of her videos about living with blindness.|20x1
- Lois could see perfectly well again by then, and she took the offer anyway.|20x1
- She showed up just as Meg was about to ask her mother some hard questions.|20x1
- The booking ended in disaster when Lois reacted to Reese Witherspoon walking out on stage.|20x1
# officer-reeses|Officer Reeses|Officer Reeses|Policeman who found a candy||4x14
> He was called to a car crash. He left with a business plan.
- He was on duty one night when two drunk drivers ran into each other.|4x14
- One driver had been eating chocolate, and the other had been eating peanut butter.|4x14
- The two snacks got mixed up in the crash, so he had a taste and saw a fortune in it.|4x14
- He shot both men so that the idea would be his alone.|4x14
- The real peanut butter cup came from Harry Burnett Reese, a former dairy farmer, and nobody was shot.|4x14
# ethan-closet-monster|Ethan the Closet Monster|Ethan the Closet Monster|Stewie's former tenant|John Viener|12x12
> Chris had a monkey in his closet. Stewie had a monster, and the monster had a lease.
- He lived in Stewie's closet, and Stewie was never afraid of him.|12x12
- Brian mentioned him as proof of how brave Stewie had been before he learned about death.|12x12
- Stewie was throwing him out for breaking a rule against renting to others.|12x12
- He came out to argue about it until another monster told him to give up, because they had been caught.|12x12
# meg-peterson|Meg Peterson|Meg Peterson|The Quahog founder's unlucky wife|Mila Kunis|7x16
> Being Meg was not any easier four hundred years ago.
- She married Griffin Peterson, the founder of Quahog, in the story of Peter's past life.|7x16
- She looks just like Meg, and her husband treats her about as well as Peter treats Meg.|7x16
- He married her when he had already put his lost bride, Lady Redbush, out of his mind.|7x16
- Lady Redbush escaped from the king and turned up in Quahog, so somebody had to go.|7x16
- He promised a long and difficult divorce, took her out back, and used a gun.|7x16
`;
