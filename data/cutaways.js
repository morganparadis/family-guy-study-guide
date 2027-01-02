// Cutaway gags, reworded from the Family Guy Wiki (CC BY-SA). season|episode|title|set up by|what happens|what it spoofs|extra search words
const CUTAWAYS_RAW = String.raw`
1|1|Hitler works out|Lois Griffin|A gag about Adolf Hitler at the gym backs up Lois's theory that bad self-image causes global trouble.|Adolf Hitler|dictator weights muscles exercise jealous history
1|1|Peter's drinking montage|Lois Griffin, Brian Griffin|A run of clips shows drunk Peter misbehaving at church, an ice cream shop, and the movies.||alcohol beer mass theater embarrassing
1|1|Hungover Peter|Peter Griffin|The morning after a stag party, Peter's headache sounds to him like accountants pounding on adding machines.||hangover bachelor calculator drunk skull
1|1|Peter's failed jobs montage|Peter Griffin|Newly fired, Peter cycles through odd gigs, including cereal pitchman, human sneeze guard, and talent show contestant.|Cocoa Puffs|unemployed work career salad bar
1|1|Peter hides from the truth|Peter Griffin|Two examples of Peter's cowardice: backing down from a tank at Tiananmen Square and posing as a household lamp.|Tiananmen Square protests|china coward protest disguise lampshade
1|1|Peter's first fart|Peter Griffin|Quizzed about disabilities at the welfare office, Peter looks back on passing gas for the first time at 30.||flatulence late bloomer gassy
1|1|Drunk Clinton|Peter Griffin|Peter's oversized welfare check makes him picture a tipsy Bill Clinton at work in the government.|Bill Clinton|president white house money alcohol
1|1|Diff'rent Strokes excuse|Peter Griffin|Peter points to a dark storyline from the sitcom Diff'rent Strokes to excuse his own bad behavior.|Diff'rent Strokes|arnold willis seventies eighties special episode
1|1|Jan tells on Greg||The Griffins watch a Brady Bunch scene in which Jan snitches to her parents about Greg smoking.|The Brady Bunch|cigarette tattle very special episode sitcom
1|2|Road Runner gets run over|Brian Griffin|Brian brings up a Southwest road trip on which the cartoon Road Runner ends up under the car.|Looney Tunes|wile coyote desert bird driving roadkill
1|2|Fast Animals, Slow Children|Peter Griffin|Fox airs a reality show whose title says it all: speedy animals against kids who cannot keep up.|Fox reality specials|chase predator parody network
1|2|It's a girl|Peter Griffin|While preparing Meg for life's letdowns, Peter thinks back to the letdown of learning he had a daughter.||birth hospital baby disappointment father
1|2|Stupid kid stuff|Peter Griffin|Peter calms a mob mad at Meg over the car wreck by recalling dumb things children do.||childhood crowd blame crash
1|2|Peter embarrasses Meg in class|Peter Griffin|Peter bursts into Meg's classroom to make her clear leg hair out of the shower drain.||school humiliation shaving bathroom clog
1|2|Peter gives up candy|Brian Griffin|Brian doubts Peter can quit TV, citing a failed attempt to quit candy with a Willy Wonka twist.|Willy Wonka & the Chocolate Factory|sweets chocolate addiction withdrawal
1|2|Scooby-Doo Murder Files|Peter Griffin|Peter imagines the Scooby-Doo gang handling a much grimmer kind of case than usual.|Scooby-Doo|shaggy velma mystery machine detective crime
1|2|Charles Manson watches TV|Peter Griffin|Peter writes off television as something Charles Manson must sit in front of all day.|Charles Manson|cult killer prison couch
1|2|Ensign Ricky's bad odds||On the Star Trek episode Peter will not turn off, Captain Kirk warns his landing party that somebody will probably die, and young Ensign Ricky can guess who.|Star Trek|redshirt kirk shatner landing party doomed crewman
1|2|Ponch misses everything||In a CHiPs scene, Officer Ponch flirts with a blonde driver while a drive-by shooting and a truck full of illegal cargo go by behind him.|CHiPs|highway patrol motorcycle erik estrada cop
1|3|West Side Story gang fight|Peter Griffin|Talking to Meg about fitting in, Peter remembers a street gang that fights with choreographed finger snaps.|West Side Story|musical dancing jets sharks rumble
1|3|Hanson's bus breaks down|Lois Griffin|Lois compares Meg's good mood to the day a bus stalled outside the Griffin house, courtesy of the band Hanson.|Hanson|brothers pop music tour nineties
1|3|Peter is a terrible liar|Brian Griffin|Brian offers proof that Peter has never been able to tell a convincing lie.||fib dishonest excuse caught
1|3|Disco Jesus|Peter Griffin|Peter says only a visit from Jesus could improve Stewie's party, and a disco-ready savior appears.|Jesus|dance seventies birthday religion
1|3|Meg's busy first birthday||On her first birthday, Meg takes her first steps, says her first words, and plays the drums, all at once.||meg baby birthday walk talk drums milestone
1|4|Naked priest walks into a bar|Cleveland Brown|Cleveland reminds Peter of an off-color bar joke he told the previous evening.||humor offensive drunk clam
1|4|Narnia in the chores|Peter Griffin|A household job goes wrong for Peter and somehow involves the magical land of Narnia.|The Chronicles of Narnia|wardrobe fantasy dryer laundry faun
1|4|Gun-shy about diapers|Peter Griffin|Peter would rather not watch Stewie, having been scarred by the last diaper he had to change.||babysitting baby poop nervous
1|4|Jack-in-the-box gift|Peter Griffin|Hoping to patch things up with the soccer mom he hit, Peter mails her baby a toy.||apology present punch infant surprise
1|4|Rebellious Peter montage|Peter Griffin|On house arrest, Peter counts the crimes he got away with: loitering, public urination, and crashing Wimbledon.|Wimbledon|tennis criminal lawbreaker outlaw
1|4|Ping-pong Peter|Peter Griffin|His ankle monitor keeps Peter from a night out with the guys, setting up a table tennis gag.||paddle bracelet house arrest bored
1|4|Homicide: Life on Sesame Street|Peter Griffin|Stuck indoors, Peter sees TV shows blur together until a gritty cop drama plays out among the Muppets.|Homicide: Life on the Street; Sesame Street|bert ernie detective puppet mashup
1|4|Cleveland and Quagmire's night out|Peter Griffin|Housebound Peter tries to picture what his buddies Cleveland and Quagmire are doing without him.||nasty friends bar evening
1|4|Baby Peter's teething pains|Peter Griffin|Peter explains that his mother treated his sore baby gums with alcohol.||thelma infant booze liquor childhood
1|4|Leslie Uggams mix-up|Peter Griffin|Peter boasts he could have dated Lola Falana, but the woman he meets is actually Leslie Uggams.|Leslie Uggams; Lola Falana|singer actress celebrity mistaken identity
1|4|John Wilkes Booth's Mentos ad||A sunny candy commercial on the Griffins' TV stars John Wilkes Booth on the night he goes after President Lincoln.|Mentos; John Wilkes Booth|abraham lincoln theater assassination freshmaker mint
1|5|The former neighbor|Peter Griffin|Peter grumbles about the previous guy next door, who took a toaster on loan and kept it.||borrowed appliance moved kitchen
1|5|Peter the Calvin Klein model|Peter Griffin|After hurting Guillermo, Peter dreads a return to his supposed former career modeling for Calvin Klein.|Calvin Klein ads|underwear fashion commercial photo
1|5|The missing bingo ball|Lois Griffin|To make Quahog sound thrilling to Bonnie, Lois tells of the day bingo was short an "I."||lost letter game boring church
1|5|Planting a tree in Jerusalem|Peter Griffin|Peter's complaint about Lois pushing him to socialize leads to a tree-planting trip in Jerusalem.||israel gardening holy land friends
1|5|The softball ringer|Peter Griffin|With Guillermo out, Peter hunts for a secret weapon to take his place on the team.||baseball substitute replacement player
1|5|Lucky's orphanage|Joe Swanson|Joe tells the story of how he was hurt on duty, a mission set at an orphanage.||police wheelchair legs paralyzed injury
1|5|Peter sings at Sunday school|Peter Griffin, Brian Griffin|Peter brags about performing for church kids until Brian points out that he blanked on the lyrics.||guitar bible forgot song
1|5|The Batcave|Peter Griffin|Peter dashes off to do something heroic in a scene modeled on Batman's secret headquarters.|Batman|robin superhero pole costume batmobile
1|5|Strip poker heroes|Peter Griffin|Peter learns that heroism is not all play, with a card game among superheroes as the counterexample.||superhero cards clothes gambling
1|6|Peter breaks the rules|Peter Griffin|Peter thumbs his nose at authority right up until somebody gives him a kick.||rebel defiant sign punishment
1|6|Sneaking into the county fair|Chris Griffin|Chris remembers how one badly timed sneeze blew his and Peter's plan to get into the fair free.||nose ticket fence stealth carnival
1|6|WASP watching|Peter Griffin|Chris studies wasps for a merit badge, except these are white Anglo-Saxon Protestants rather than insects.||boy scouts bugs wealthy preppy observation
1|6|Peter never knows when to stop|Peter Griffin|Playing medic, Peter keeps right on treating a patient who has already gotten better.||doctor cpr hospital persistent
1|6|Chief Grand Cherokee|Peter Griffin|Peter claims descent from a Native American rainmaker with a badly garbled war record.|Jeep Grand Cherokee; Wounded Knee|ancestor tribe car name battle
1|6|Peter pretends to be gay|Peter Griffin|Peter recalls convincing people he was gay simply by tuning in to a certain sitcom.|Caroline in the City|nbc nineties television fooled
1|6|Peter's cereal message|Peter Griffin|Peter believes his alphabet cereal is spelling out a warning, but the bowl is full of plain O's.|Alpha-Bits; Cheerios|breakfast letters spoon omen spirit
1|6|Peter finds food in the wild|Peter Griffin|Peter's version of foraging is dressing as the Big Bad Wolf and frightening Little Red Riding Hood.|Little Red Riding Hood|fairy tale basket forest survival
1|7|Freak boy|Tom Tucker|Tom Tucker scolds Diane on air for a hurtful word, with a so-called freak in mind.||news anchor offensive son label
1|7|Brian's barbershop quartet|Meg Griffin|Meg suggests Brian win over dog show judges by imitating an entire barbershop quartet.||singing harmony contest impression talent
1|7|Taking candy from a baby|Peter Griffin|Peter tests the old saying about babies and candy and finds it harder than advertised.||infant lollipop steal idiom easy
1|7|Peter on Jeopardy!|Peter Griffin|Going for quiz show cash, Peter gives a bathroom-related answer that is not what Jeopardy! wanted.|Jeopardy!|alex trebek game contestant trivia
1|7|Liza's little blue pills|Peter Griffin|The show's version of Liza Minnelli reaches for some small blue tablets to perk herself up.|Liza Minnelli|singer performer medicine backstage
1|7|Peter hits a deer|Chris Griffin|Peter's car strikes a deer, which gets up and wants to trade insurance details.||driving accident road animal crash
1|7|Back in the day|Lois Griffin|Lois longs for the days when Peter and Brian were close, prompting a glimpse of happier times.||friendship nostalgia fight buddies
1|7|Peter meets stray Brian|Peter Griffin, Brian Griffin|Peter and Brian look back on the day they met, when Brian was a homeless dog.||flashback adoption windshield street origin
1|7|Brian's tennis ball|Peter Griffin|Coming across a worn tennis ball, Peter gets sentimental about his games with Brian.||fetch toy missing memories dog
1|7|Peter asks MacGyver for help|Peter Griffin|Peter turns to improvising TV hero MacGyver for a plan to rescue Brian.|MacGyver|gadget paper clip escape gum
2|1|Peter swears in court|Peter Griffin|Peter argues that some places are fine for swearing, and offers a courtroom oath as an example.||judge witness cursing bible profanity
2|1|How Lois met Peter|Lois Griffin|Lois credits her Aunt Marguerite with the occasion on which she and Peter first crossed paths.||meeting romance couple relative
2|1|Christmas with the in-laws|Peter Griffin|Peter thinks back on a holiday spent with Lois's wealthy parents, the Pewterschmidts.||carter barbara rich dinner snob
2|1|Lois deserves diamonds|Peter Griffin|Peter says his wife merits life's finer things, starting with diamond jewelry.||necklace jewels expensive gift ring
2|1|Brian helps Marisa Tomei|Brian Griffin|Brian takes credit for a true miracle: getting Marisa Tomei her Oscar.|Marisa Tomei; My Cousin Vinny|academy award actress hollywood win
2|1|Ted Turner's gift giving|Mr. Brandywine|Mr. Brandywine likens big-spending Peter to media mogul and donor Ted Turner.|Ted Turner|charity billionaire philanthropy cnn donation
2|1|One-horse town|Meg Griffin|Meg's put-down of Quahog is taken literally, as a town with just the one horse.||small idiom boring animal
2|1|Stewie's new friends|Lois Griffin|Lois disapproves of the crowd that Stewie has started to spend time with.||playmates baby bad influence company
2|1|Mean Joe Greene's jersey|Peter Griffin|Short on cash, Peter regrets dropping the jersey a football star tossed him, as in the soda ad.|"Mean" Joe Greene Coca-Cola ad|steelers coke commercial tunnel shirt
2|2|Pewterschmidt-Griffin wedding|Lois Griffin|A look back at Peter and Lois's wedding shows how his father felt about her being Protestant.||francis catholic marriage religion ceremony
2|2|Peter's absent dad|Peter Griffin|With his father missing from a relay race, Peter runs beside a corn stalk and takes third.||francis childhood sports school lonely
2|2|Thelma in Las Vegas|Francis Griffin|Francis reports that Peter's mother has gone to Vegas, and we see how she is doing.||mom casino gambling slot machine
2|2|Abraham and Isaac|Brian Griffin|Brian cites the Bible story, but the scene swaps in Abraham Lincoln shooting Isaac from The Love Boat.|Book of Genesis; Abraham Lincoln; Isaac Washington|president bartender sacrifice gun
2|2|Griffin and son|Peter Griffin|Peter imagines running a junkyard-style business with his dad in the manner of Sanford and Son.|Sanford and Son|sitcom salvage truck seventies
2|2|Jesus on the golf course|Peter Griffin|A factory worker's talk of Jesus cuts to him on the links, making up for a flubbed shot.|Jesus|cheating miracle club ball swing
2|2|Peter goes to Hell|Peter Griffin|Fearing damnation for being a poor son, Peter finds Hitler, Capone, Booth, and Superman playing cards there.|Adolf Hitler; Al Capone; John Wilkes Booth; Superman|devil poker afterlife villains
2|2|Peter opens the plane door|Peter Griffin|Kidnapping the Pope may be reckless, but Peter once opened an airliner's door as well.||airplane flight passenger dangerous sucked
2|3|Party at someone else's house|Peter Griffin|Peter praises the joy of partying in a home that is not his to clean.||mess guests trash host
2|3|The first chicken fight|Peter Griffin|Peter accepts a coupon from a giant chicken and winds up in their first epic brawl.||ernie expired punch rooster battle feud
2|3|Peter takes forever to get ready|Lois Griffin|Lois is tired of waiting on Peter, who emerges in her exact outfit and has to go change.||matching dress clothes late date
2|3|All the wasted food|Lois Griffin|Facing scarcity, Lois thinks of every bit of food the Griffins ever threw away.||hungry leftovers dinner apocalypse garbage
2|3|Twinkie the Kid documentary|Peter Griffin|Peter remembers watching a documentary about the snack cake mascot Twinkie the Kid.|Twinkie the Kid; Hostess|cowboy dessert biography factory
2|3|New Quahog jobs montage|Peter Griffin|Settlers draw their occupations at random, and hardly anyone lands work they can do.||lottery hat careers assigned apocalypse
2|3|New Quahog's new theater|Brian Griffin|Brian counts the settlement's freshly built theater among its proudest achievements.||stage play drama town postapocalyptic
2|3|Founding fathers slap fight|Peter Griffin|Peter wonders how America's founders would have resolved arguments without guns, and gets a slapping match.|Founding Fathers of the United States|history colonial wigs washington weapons
2|3|Bulimia clinic counselor|Peter Griffin|Exile from New Quahog reminds Peter of his dismissal from a counseling job at an eating disorder clinic.||kicked out fired therapy insensitive
2|3|Peter feeds Tom Selleck||Peter is shown on Magnum, P.I., giving food to its star, Tom Selleck.|Magnum, P.I.|magnum mustache selleck food hawaii detective
2|3|Peter beats the Trix rabbit||Peter ambushes the cartoon rabbit who never gets any cereal, then eats the whole bowl himself.|Trix|breakfast mascot bunny silly
2|4|Peter's intervention|Peter Griffin|Talk of staging an intervention over the puddles on the floor takes Peter back to his own.||addiction family confront urine help
2|4|The Lindbergh baby|Peter Griffin|Thinking about potty training mishaps, Peter offers an explanation for the vanished Lindbergh baby.|Lindbergh kidnapping|charles aviator toilet missing history
2|4|Peter uses the potty alone|Peter Griffin|Peter fondly remembers the milestone of going to the bathroom without any help.||toilet training proud grown
2|4|Logan's Run|Brian Griffin|Feeling his years, Brian asks his therapist about the sci-fi film in which aging is fatal.|Logan's Run|psychiatrist old thirty chase future
2|4|Dan Rather leads a normal life|Peter Griffin|Peter assures Brian that crazy people can do fine, with newsman Dan Rather as his exhibit.|Dan Rather|cbs anchor therapy insane journalist
2|4|Brian pursues his dreams|Brian Griffin|Brian vows to live fully, then digs up artifacts, skydives, and hits author Dean Koontz with a car.|Dean Koontz|archaeology parachute writer van bucket list
2|4|The soup that got away|Peter Griffin|Asked to pick soup or salad, Peter wistfully remembers a soup he let slip away.||restaurant waiter romance regret menu
2|4|Bored at the drive-in|Peter Griffin|Meg's account of her day is even duller to Peter than one night at the drive-in.||movie car screen sleepy outdoor
2|4|Angus Griffin invents golf|Peter Griffin|Peter tells of a Scottish forebear, Angus Griffin, who came up with the game of golf.||scotland ancestor kilt club sport
2|5|Quagmire never gives up|Peter Griffin|Peter gives an example of how stubborn Quagmire gets once he has his eye on something.||glenn persistent determined pursuit
2|5|Stewie teaches piano|Stewie Griffin|Weighing possible jobs, Stewie pictures himself giving piano lessons, which still beats bassoon.||music instructor keyboard student instrument
2|5|Quagmire's free cable|Peter Griffin|Peter explains how Quagmire got the entire street hooked up to cable without paying.||tv television channels neighbor illegal
2|5|Peter flashes a traffic cop|Peter Griffin|Peter attempts the old trick of baring his chest to escape a ticket, with no success.||police speeding pulled over shirt
2|6|Ignoring the giant squid|Peter Griffin|Peter plans to treat his lump the way the family treats the giant squid at home, by ignoring it.||tentacles elephant room denial health
2|6|Peter haggles for a casket|Lois Griffin|Lois insists the family cannot lose Peter, who is busy bargaining over the price of a coffin.||funeral death salesman bargain
2|6|Peter's first bike|Peter Griffin|Peter remembers his earliest bicycle and how he used to play with it.||childhood riding wheels kid toy
2|6|Stewie grows into a man|Stewie Griffin|Stewie daydreams about the grown man he will someday turn into.||adult future puberty aging
2|6|Death's awkward teen years|Death|Death thinks back to a date he went on as an adolescent.||grim reaper skeleton romance dating girl
2|6|Titanic without death|Brian Griffin|Brian argues that dying is necessary, and a deathless version of Titanic shows the problem.|Titanic|ship ocean iceberg jack rose drowning
2|6|If Hitler were still alive|Death|Death makes the case for his job by showing a world in which Hitler never died.|Adolf Hitler|dictator grim reaper alternate history
2|6|Dawson's Creek|Peter Griffin|Standing in for Death, Peter pictures the teen drama whose cast he has been assigned to kill.|Dawson's Creek|joey pacey wb nineties actors
2|6|60 Minutes After Dark||The serious news show gets a racy late-night edition, and reporter Lesley Stahl makes a bawdy remark about a colleague.|60 Minutes; Lesley Stahl|cbs newsmagazine spicy adult
2|7|Einstein at the patent office|Lois Griffin|Lois says great minds often begin in dull jobs, with Albert Einstein's patent office days as proof.|Albert Einstein|scientist inventor clerk genius relativity
2|7|God invents Shrinky Dinks|Peter Griffin|Peter credits God with creating Shrinky Dinks, but Albert Einstein attacks him over the invention.|Shrinky Dinks; Albert Einstein|toy craft patent idea stolen
2|7|Peter's creativity montage|Peter Griffin|Peter dabbles in painting, sculpture, and music, and all his art circles back to one crude subject.||artist statue phallic canvas song
2|7|There's Something About Stewie|Stewie Griffin|Stewie skips the stage for the big screen, starring in a riff on There's Something About Mary.|There's Something About Mary|comedy movie hair actor
2|7|Producer Peter|Lois Griffin|Made producer of The King and I, Peter imagines tumbling from his hilltop mansion into a Mexican hacienda.|The King and I|hollywood theater rich cliff fall
2|7|Sean Penn, newsman|Peter Griffin|Peter defends casting newscaster Diane by claiming stars like Sean Penn got their start reading the news.|Sean Penn|anchor reporter actor journalism
2|7|Diane's student film "Lint"|Diane Simmons|Diane Simmons looks back on her acting credit, an independent movie made in college.||arthouse pretentious black white actress
2|7|Monkeys write Shakespeare|Peter Griffin|A writers' room full of monkeys works on Romeo and Juliet, testing the famous theory about typing apes.|Infinite monkey theorem; Romeo and Juliet|typewriter chimps playwright script
2|8|Free Tibet|Peter Griffin|Peter says he knows plenty of generous givers, which leads to a gag on the "Free Tibet" slogan.|Free Tibet movement|giveaway china phone activism
2|8|Peter tapes over the wedding|Peter Griffin|Peter records late-night softcore over the only video of his marriage to Lois.||vhs tape adult movie erased ceremony
2|8|Aunt Lil gets the wrong tape|Lois Griffin|Lois mails her Aunt Lil the wedding video, unaware that Peter recorded something racy on it.||vhs relative shock mail adult
2|8|Peter's instant flashback|Peter Griffin|Peter wistfully remembers nearly winning a boat, an event that happened only moments earlier.||memory recent mystery prize recall
2|8|Huck Griffin|Peter Griffin|Peter claims a family gift for boating, inherited from a river-rafting forebear named Huck Griffin.|Adventures of Huckleberry Finn|mark twain mississippi raft ancestor
2|8|Peter's joke bombs|Brian Griffin|Brian reminds Peter that his jokes never land, with a scene drawn from Planet of the Apes.|Planet of the Apes|comedy gorilla monkeys unfunny
2|8|Workplace training video|Mr. Weed|Mr. Weed says the toy factory has long shown staff a film about sensitivity on the job.||harassment office instruction women sexism
2|8|Unenlightened Peter montage|Brian Griffin|Brian lists Peter's sins against women: using someone's wife as a puddle bridge and spying on a locker room.||sexist chivalry coat peeping mud
2|8|Peter suffers through pregnancy|Peter Griffin|Peter recalls Lois's pregnancy mainly as a hardship for himself.||expecting baby complaining cravings husband
2|9|Peter writes to Craig T. Nelson|Peter Griffin|An earlier letter-writing campaign by Peter to rescue a TV show got nowhere.|Craig T. Nelson; Coach|canceled fan mail network sitcom
2|9|Peter and Anne Frank|Peter Griffin|Peter's noisy eating proves disastrous when he shares a hiding place with Anne Frank.|The Diary of Anne Frank|attic chips crunch snack nazis
2|9|Jeremy on Hollywood Squares|Mr. Harris|Mr. Harris recalls arranging for a terminally ill boy named Jeremy to appear on Hollywood Squares.|Hollywood Squares|game show wish sick celebrity
2|9|Black to the Future|Peter Griffin|Accused of exploiting people, Peter mentions a cousin who made exploitation movies, such as a Back to the Future riff.|Back to the Future; blaxploitation films|delorean seventies funk relative
2|10|Teachers without background checks|Lois Griffin|Lois pictures the sort of person who might land a teaching job if nobody checked their past.||school hiring criminal election classroom
2|10|Peter notices girls developing|Peter Griffin|Peter recalls first noticing girls "develop," with a pun on the word.||photos darkroom puberty wordplay
2|10|Clown dissection|Peter Griffin|Peter remembers his teacher Mr. Fargus livening up biology by having the class dissect a clown.||science frog school circus lab
2|10|Mr. Fargus's dance lesson|Peter Griffin|Peter thinks back on the time his favorite teacher, Mr. Fargus, showed him how to dance.||steps moves school music
2|10|Peeping Mr. Rogers|Peter Griffin|Peter tells Chris that every man sneaks a look, even the show's version of Mister Rogers.|Mister Rogers' Neighborhood|voyeur window sweater trolley
2|10|Peter loses at checkers|Brian Griffin|Brian recalls Peter going to extreme lengths to cover up a checkers defeat.||board game sore loser evidence hide
2|10|The Six Dollar Man|Peter Griffin|Peter wants to run like TV's bionic hero, but his budget is about a million times smaller.|The Six Million Dollar Man|steve austin cheap slow motion cyborg
2|10|Juarez Griffin|Peter Griffin|Peter honors his tiny great-grandfather, who was remarkably good in a fight.||mexican ancestor small boxer short
2|11|Stephen King's clown doll|Peter Griffin|A clown doll strikes Stewie as something out of a Stephen King horror story.|Stephen King|scary novelist creepy toy it
2|11|Cousin Kathy Griffin|Peter Griffin|Peter claims comedian Kathy Griffin as a famous member of his family.|Kathy Griffin|comic redhead relative celebrity
2|11|Peter sells his soul again|Peter Griffin|Peter trades his soul for fame, but Satan finds it was already sold and wishes for a lawyer.|Faust legend|devil contract hell bargain
2|11|Andy Warhol's Lassie|Brian Griffin|Brian says he ran with Andy Warhol in the seventies, when the artist put his spin on Lassie.|Andy Warhol; Lassie|pop art studio collie film
2|11|Brian takes Peter to the theater|Brian Griffin|Brian remembers bringing Peter along to see a play.||stage audience culture embarrassing broadway
2|11|Young Robert Mapplethorpe|Museum Curator|A curator says Chris's art recalls early Robert Mapplethorpe, prompting a glimpse of the photographer as a youngster.|Robert Mapplethorpe|museum camera controversial gallery photo
2|11|Murphy Brown|Lois Griffin|Lois praises the sitcom Murphy Brown for jokes ripped from the headlines.|Murphy Brown|candice bergen cbs topical news references
2|11|Peter's implant mix-up|Peter Griffin|Peter triggers a bomb he hid in infant Chris, only to learn he planted it in somebody else's baby.||detonator explosion hospital remote bobby
2|12|Lisa McDonald|Meg Griffin|Meg decides having Peter for a father is worse than being the daughter of Ronald McDonald.|Ronald McDonald|clown fast food burger embarrassing dad
2|12|Kill me now|Meg Griffin|Mortified by Peter, Meg begs God to strike her dead, and he very nearly does.||lightning prayer smite embarrassment heaven
2|12|Peter's communion, revisited|Meg Griffin|Meg brings up Peter's mortifying behavior at Communion in a repeat of a scene from the first episode.||church wine priest replay pilot
2|12|Peter's wacky antics|Peter Griffin|Peter is eager to share his goofy stunts with a television audience.||reality show camera prank silly
2|12|Meg's M*A*S*H exit|Peter Griffin|Peter reveals the reality show's backup plan for removing Meg, modeled on a famous M*A*S*H farewell.|M*A*S*H|henry blake helicopter plane written off
2|12|Soccer practice stand-ins|Peter Griffin|Peter says the family must return to Chris, since they left a set of substitutes with him.||replacements lookalikes doubles field sports
2|12|Peter's dream TV show|Peter Griffin|Peter pitches a series about a retired umpire running a bar at the center of the Earth.||sitcom baseball planet core idea
2|13|Two Ernest movies|Peter Griffin|Peter shows how badly he handles choices by agonizing over a pair of Ernest movies.|Ernest film series|jim varney video store rental decision
2|13|Lois reads in peace|Lois Griffin|Lois enjoys getting some reading done with nobody around to bother her.||book quiet interruptions novel relax
2|13|Peter can't communicate|Peter Griffin|Peter offers an example of how poorly he gets his point across to Lois.||marriage talking couple misunderstanding
2|13|Uncle Jerry's home movie|Peter Griffin|Peter reminds Lois that he once sat through her Uncle Jerry's disturbing film of a killing.||snuff projector family murder polite
2|14|Peter gets too real|Peter Griffin|Peter remembers a drug trip in which reality became a bit more than he could take.||hallucination high sketch live action
2|14|People do crazy things|Peter Griffin|Peter gives an example of the strange things people will do to be liked.||peer pressure popularity accepted acceptance
2|14|Phoebe Diamond|Peter Griffin|Peter describes a girl named Phoebe Diamond, whom he liked in high school.||teenage crush romance classmate
2|14|Witch burning|Peter Griffin|Peter proposes ridding schools of drugs the old-fashioned way, in the style of colonial witch trials.|Salem witch trials|stake puritans fire massachusetts
2|14|Stewie as Oliver Twist|Stewie Griffin|Stewie insists that Oliver Twist's tale would have ended differently with him in the lead role.|Oliver Twist|dickens orphan gruel bowl workhouse
2|14|Lois misses her junior dance|Lois Griffin|Lois tells Meg how sad she was to miss a dance in her own school days.||prom teenager disappointment teenage regret
2|15|The Cat in the Hat|Peter Griffin|Peter's memory of getting into trouble plays out with the mischief-making Cat in the Hat.|The Cat in the Hat|dr seuss rhyme mess children's book
2|15|Lois and Kim Richards|Lois Griffin|Lois describes the exciting life she once led, with former child star Kim Richards involved.|Kim Richards|actress disney witch mountain wild past
2|15|House puppet|Meg Griffin|Peter converts the Griffin home into one gigantic puppet, and Meg doubts he should be left alone.||strings mouth giant building neighbors
2|15|Peter flies to Australia|Peter Griffin|Peter spends a thrilling day traveling to Australia by plane.||airline outback travel flight trip
2|15|What if Kurt Cobain had quit?|Peter Griffin|Peter argues against giving up by asking Lois to consider Nirvana's Kurt Cobain.|Kurt Cobain|grunge rock singer seattle musician
2|15|Peter flies to Kentucky|Peter Griffin|Peter travels to Kentucky hoping to meet Colonel Sanders and learns that he is no longer living.|Colonel Sanders; KFC|fried chicken airplane tears dead
2|15|TV Communists|Peter Griffin|Peter assures a Cuban customs officer that he is nothing like the Communists seen on television.||castro cuba airport soviet sitcom
2|16|Taxi|Peter Griffin|Peter says cabs are full of interesting characters, leading to a gag about Taxi.|Taxi|cab driver sitcom danny devito passengers
2|16|The Atlantic City trip|Lois Griffin|Lois uses an Atlantic City vacation to prove that Peter never pays attention to her.||casino gambling new jersey listening
2|16|Peter rents a mustang|Peter Griffin|Left without the car, Peter rents a mustang and gets the kind with hooves.|Ford Mustang|horse vehicle rental riding pun
2|16|The mob in the movies|Peter Griffin|Peter believes mobsters exist only on film, so we see one of those screen portrayals.|Mafia movies|gangster godfather italian mafia
2|16|Damn you, Entertainment Tonight|Stewie Griffin|Stewie racks his brain for where he picked up the name Mickey Rourke, and blames a celebrity news show.|Entertainment Tonight; Mickey Rourke|gossip actor tv memory
2|16|Peter and the Cavity Creeps|Peter Griffin|Peter used to run with a rough bunch, the tooth-attacking villains of old toothpaste ads.|Crest "Cavity Creeps" commercials|dental gang teeth cartoon
2|16|Drive-by argument|Peter Griffin|Peter favors moving to England, where passing cars deliver spirited debate instead of gunfire.||british london polite street shooting
2|16|Peter's unusual growth|Peter Griffin|Peter puzzles over a strange growth he has discovered on his lower half.||doctor medical anatomy confused body
2|16|Peter's bad gifts|Peter Griffin|Peter shows that he has never had a knack for picking presents.||birthday anniversary shopping awful
2|16|Peter on The Dating Game|Peter Griffin|Peter says he is past the age for dating, with a scene from The Dating Game.|The Dating Game|bachelor contestant seventies single
2|17|What could happen?|Stewie Griffin|Stewie imagines the worst that might come of Lois leaving him behind at the house.||home alone baby unsupervised danger
2|17|Natural flea cure|Brian Griffin|Trying a natural remedy for his fleas, Brian visits an acupuncturist.||needles itching dog scratching chinese medicine
2|17|Old Yeller|Stewie Griffin|With Brian full of fleas, Stewie recommends the sad ending given to Old Yeller.|Old Yeller|dog shotgun rabies farm classic
2|17|No credit cards accepted|Peter Griffin|Peter frets about businesses that refuse to take plastic.||visa cash payment store commercial
2|17|Jabba the Griffin|Peter Griffin|Peter names a hefty great-great-uncle of Chris's who resembles a certain Star Wars crime lord.|Jabba the Hutt; Star Wars|slug leia ancestor fat alien
2|17|Jennifer Love Hewitt's surgery|Meg Griffin|Meg says stars have cosmetic work too, setting up a joke about Jennifer Love Hewitt.|Jennifer Love Hewitt|plastic surgeon actress doctor nose
2|17|Anything for a beautiful person|Peter Griffin|Told that people bend over backward for the attractive, Peter thinks of a time he did so.||handsome good looking favor pretty
2|17|Better not to fit in|Peter Griffin|Peter tells Chris that blending in with the crowd can sometimes be a mistake.||outsider belong conform group advice
2|18|Peter sells his body to science|Peter Griffin|Peter tells Cleveland about the time he sold himself for scientific research.||experiment laboratory money donate cadaver
2|18|Surround sound headphones|Joe Swanson|Joe shows off a new TV whose headphones deliver full surround sound.||stereo speakers home theater audio
2|18|Quagmire's plug-in playmate|Glenn Quagmire|Quagmire boasts about his latest adult gadget, a companion that runs on electricity.||doll robot blow up power cord
2|18|Discount surgery|Peter Griffin|Peter regrets hiring a cut-rate surgeon now that he knows medical bills are tax deductible.||cheap doctor operation irs taxes
2|18|The unneeded new dog|Lois Griffin|Lois gives examples of things the Griffins can live without, including a second dog.||pet money frivolous purchase brian
2|18|Josiah Griffin|Peter Griffin|Peter shares the story of his grandfather, Josiah Griffin.||ancestor history family relative old
2|18|Petoria's space program|Lois Griffin|Lois describes how Peter's tiny new nation tried to reach outer space.||rocket nasa astronaut country launch
2|18|Ulysses S. Griffin|Peter Griffin|Peter tells of a Civil War-era forebear named Ulysses S. Griffin.|Ulysses S. Grant|general union drinking ancestor lee
2|18|Family torture|Lois Griffin|Lois says being stuck in the house reminds her of when the family was tortured.||prisoner trapped captive pain siege
2|18|Brian sticks by Peter|Brian Griffin|Brian points out that he has remained loyal to Peter through some terrible moments.||friendship loyalty hard times dog
2|18|Feed the children of Petoria||Susan Sarandon hosts a charity appeal for the hungry children of Peter's new country, which means Stewie.|Susan Sarandon|tim robbins starving donate commercial
2|19|Memories of Brown|Brian Griffin|Brian reminisces about his days as a student at Brown University.|Brown University|college ivy league campus dorm
2|19|Stewie can't reach the death ray|Stewie Griffin|Being so little keeps Stewie from getting the death ray he is after.||short height amusement ride weapon tiny
2|19|Bum fight|Lois Griffin|Lois worries that without college, Meg faces a grim future posing in a bikini at street brawls.||homeless brawl university poor tramp
2|19|Peter's high school job|Peter Griffin|Peter looks back on what he did for work as a high schooler.||teenager part time employment paycheck
2|19|Tall and fat|Stewie Griffin|Tired of being tiny, Stewie wishes to be big and pictures the result.||height size grow wish large
2|19|Thomas Jefferson scandal|Peter Griffin|Peter says politics has always been scandalous, citing the private life of Thomas Jefferson.|Thomas Jefferson|president founding father affair history
2|19|Celebrity secrets|Peter Griffin|Peter insists that every star is hiding something, and uses singer Ricky Martin as his example.|Ricky Martin|latin pop closet famous
2|19|People believe crazy things|Peter Griffin|Peter demonstrates how the public will swallow any wild claim it hears.||gullible hoax rumor newspaper lie
2|19|Peter busts the ghost from Ghost||Peter, working as a Ghostbuster, bursts in on the pottery wheel scene and sucks Patrick Swayze's spirit into his equipment.|Ghost|ghostbuster patrick swayze pottery wheel clay vacuum
2|20|Peter on Password|Cleveland Brown|Cleveland remembers Peter teaming with actor Tony Randall on the game show Password.|Password; Tony Randall|clue contestant word guessing
2|20|Losing to Alexis Radcliffe|Lois Griffin|Lois recalls the sting of being beaten by her rival, Alexis Radcliffe.||piano competition jealous sore loser
2|20|Impressionable Stewie|Lois Griffin|Lois fears that watching Peter drink will rub off on Stewie.||alcohol baby copying influence beer
2|20|Barbra Streisand marries James Brolin|Peter Griffin|Peter ranks his happiest day alongside the wedding of Barbra Streisand and James Brolin.|Barbra Streisand; James Brolin|singer actor marriage celebrity
2|20|Peter's bedroom mix-up|Peter Griffin|Peter complains about Lois's performance one night, but she was away at her mother's house.||wrong woman affair mistaken intimate
2|20|How the dinosaurs died|Peter Griffin|A museum visit left Peter guilt-ridden after he learned what supposedly wiped out the dinosaurs.||extinction exhibit shame fossils childhood
2|20|Hit on the Cap'n|Brian Griffin|Brian says rivals will stop at nothing, as a contract killing among cereal mascots shows.|Cap'n Crunch|breakfast mob assassination competition
2|20|Teenage drinking games|Peter Griffin|Peter remembers that the drinking games of his youth were a lot more fun.||beer party alcohol high school
2|21|Chinatown male bonding|Peter Griffin|Peter thinks of the time he and Cleveland became closer friends in Chinatown.|Chinatown|noir detective buddies seventies
2|21|Peter's own world|Peter Griffin|Peter admits that he sometimes seems to live on a planet all his own.||daydream spacey fantasy imagination
2|21|Kevin becomes a man|Joe Swanson|Joe predicts that his son Kevin will grow into an admirable adult.||swanson teenager future father proud
2|21|Robbed by a goldfish|Chris Griffin|Chris tells of an unpleasant run-in with a fish who turned out to be a thief.||pet bowl mugged crime aquarium
2|21|Making Chris a man|Peter Griffin|Peter's lessons in manhood for Chris include the proper handling of Oreos and dining out.|Oreo|cookies restaurant fatherhood teaching
2|21|Lost in Space dad|Peter Griffin|Peter promises to be a better father than the one on Lost in Space.|Lost in Space|robot will robinson sci-fi sixties
2|21|Quagmire alone with mom|Glenn Quagmire|Quagmire looks back on a boyhood with only his mother around.||childhood glenn single parent home
2|21|Peter's robot twin|Peter Griffin|Training Cleveland Jr. at golf would be Peter's proudest feat since he beat his mechanical double.||android duplicate fight evil clone
2|21|A prank on Little House||The family watches Little House on the Prairie, where somebody plays a mean trick on the blind daughter.|Little House on the Prairie|frontier ingalls mary blindness
3|1|Behind the Music: Leif Garrett|Brian Griffin|Listless Brian has seen Leif Garrett's Behind the Music so often that he can recite it exactly.|Behind the Music; Leif Garrett|vh1 documentary quoting depressed rerun
3|1|Brian and Toucan Sam|Brian Griffin|Brian tries out for a Froot Loops commercial, reading his part beside Toucan Sam.|Froot Loops|cereal audition bird nose mascot
3|1|Vacation in Purgatory|Peter Griffin|With a free week coming, Peter suggests the family return to last year's destination, Purgatory.||afterlife waiting limbo catholic travel
3|1|I'm the Greatest Captain|Stewie Griffin|Stewie pictures a sailor's life, leading his crew in a boastful musical number.||ship sea singing pirate song
3|1|Peter's sidekick|Peter Griffin|Peter misses the era when he and Brian were a hero and helper team.||partner crimefighter adventure duo
3|1|Brian's cousin at Club Med|Brian Griffin|To replace a lost vacation, Brian offers to call on a cousin employed at Club Med.|Club Med|resort beach dog tropical
3|1|George Harrison's security guard|Peter Griffin|Rehab bores Peter as much as his former job protecting Beatle George Harrison.|George Harrison|bodyguard intruder beatles sleeping
3|2|Good times with Brian|Peter Griffin|With Brian away, Peter lingers on memories of the fun they shared.||nostalgia friendship missing dog buddies
3|2|Peter's California family|Peter Griffin|Peter mentions he has not visited California since he had an entirely different family there.||surfer blond secret west coast
3|2|Peter interrupts Cats|Lois Griffin|Lois recalls Peter disrupting a show the last time they went, a performance of Cats.|Cats|musical broadway theater audience feline
3|3|Learning on the street|Peter Griffin|Peter tells Lois that skipping school for baseball is fine, since the street educates kids too.|Sesame Street|truancy education classroom city
3|3|Mike Tyson at the spelling bee|Peter Griffin|The Griffins' previous family outing was watching boxer Mike Tyson lose at spelling.|Mike Tyson|heavyweight contest letters word defeat
3|3|Dilbert|Peter Griffin|Peter calls office life hilarious, then takes it back after a look at Dilbert.|Dilbert|comic strip cubicle scott adams unfunny
3|3|Kenneth the mail clerk|Peter Griffin|Peter says raises went to the whole plant, even Kenneth, a tough mail clerk with a soft side.||office softie worker package delivery
3|3|Subliminal advertising|Brian Griffin|Brian accuses cigarette makers of hooking children on smoking with hidden messages.||tobacco commercial brainwash hypnotic television
3|3|Peter's blowhole lesson|Peter Griffin|Peter gives Chris a firm talk about the wrong use for a whale's blowhole.||ocean aquarium marine mammal advice
3|3|President Peter|Peter Griffin|Peter daydreams about running the country from the Oval Office.||white house politics leader washington
3|3|Peter gets no respect|Peter Griffin|Peter wishes Bobby well and gets only a crude insult in return.||rude coworker congratulations ignored
3|3|Peter's "That Guy" number|Peter Griffin|Bound for Washington, Peter imagines himself in a musical opening modeled on a classic sitcom.|That Girl|theme song sixties marlo thomas city
3|3|Enemies on Capitol Hill|Peter Griffin|Peter explains that he has not exactly made friends among the powerful in Washington.||congress senate politics feud
3|3|Cigarette spokesperson montage|Peter Griffin|Peter pictures himself fronting ads for one tobacco brand after another.||smoking commercial cowboy camel mascot
3|3|Alyssa Milano reacts|Peter Griffin|Alyssa Milano is watching at home when Peter compares soaring profits to her being high.|Alyssa Milano|actress lawsuit television insult charmed
3|4|Dreaming of Richard Jeni|Peter Griffin|Peter tells Chris that sleep can bring nice surprises, like his dream about comic Richard Jeni.|Richard Jeni|stand-up comedian bed night
3|4|Benjamin Disraeli|Peter Griffin|Peter doubts that every Briton is charming and offers Prime Minister Benjamin Disraeli as evidence.|Benjamin Disraeli|england victorian politician obscure
3|4|I Remember Cecil|Peter Griffin|Peter imagines British control of action movies, resulting in the very genteel I Remember Cecil.||england film period drama explosions
3|4|Peter in Tron|Peter Griffin|Peter says only his friend Eric has ever beaten him, in a contest styled after Tron.|Tron|light cycle video game computer race
3|5|Peter's better at magic|Peter Griffin|Peter claims to outdo Chris at everything, magic tricks among them.||magician illusion competitive father wand
3|5|Peter's stupid calls|Peter Griffin|Peter knows about dumb phone calls, having once lied to Lois that he was at work.||telephone excuse fib caught
3|5|Stewie performs "Rocket Man"|Stewie Griffin|Stewie offers Meg lessons in cool with a spoken-word "Rocket Man" in the style of William Shatner.|"Rocket Man"; William Shatner|elton john smoking stool performance
3|5|Meg stays at Mr. Berler's|Meg Griffin|Meg visits Mr. Berler's home overnight and leaves with the answers to a test.||teacher school exam cheating
3|5|Mom has her ways|Lois Griffin|Lois has an unexplained talent for obtaining things, such as the plans to the D'Amico home.||blueprints house spy break in
3|5|Jesus and Moses with guns||A history film at the National Gun Association shows Jesus and Moses beating the Romans with firearms.|National Rifle Association|nra bible propaganda movie weapons
3|6|Peter's anniversary gift|Meg Griffin|Meg brings up an earlier present that Peter gave Lois for their anniversary.||marriage terrible romantic wrapped
3|6|Peter fails simple tasks|Lois Griffin|Lois complains that even the easiest job is beyond Peter, and gives an example.||errand chore incompetent husband
3|6|Worse things than this|Peter Griffin|Peter puts troubles in perspective by noting that the world also contains spiders.||bugs arachnid fear scared creepy
3|7|White man in a Spike Lee movie|Peter Griffin|Peter compares sibling fights to the way white characters talk in Spike Lee's films.|Spike Lee|director dialogue race parody
3|7|Julie Andrews cuts loose|Lois Griffin|Lois plans to get wild in the manner of Julie Andrews, who famously bared all on film.|Julie Andrews; S.O.B.|actress topless movie mary poppins
3|7|Lois the sideshow attraction|Lois Griffin|Lois remembers a stretch of her life spent as a carnival sideshow act.||circus freak tent performer
3|7|Stewie shoots hoops|Stewie Griffin|Stewie explains that his sore back comes from playing basketball.||court dunk sports injury ball
3|7|Speed 3: Glacier of Doom||Peter watches an invented third Speed movie whose title promises a glacier.|Speed 2: Cruise Control|action sequel ice slow film
3|8|Disc gun at the wedding|Peter Griffin|Peter remembers bringing a toy disc shooter to Cleveland's wedding.||loretta church ceremony plastic
3|8|Stewie the grease monkey|Stewie Griffin|A session of tricycle repairs leaves Stewie feeling like a real auto mechanic.||garage car tools oil wrench
3|8|Peter meets Christopher Columbus|Peter Griffin|Peter recalls Brian bringing him along to see Christopher Columbus.|Christopher Columbus|explorer director ship 1492
3|9|Dinner with Margot Kidder|Peter Griffin|Peter thinks back on a meal with Superman actress Margot Kidder that went badly.|Margot Kidder|lois lane restaurant celebrity breakdown
3|9|Peter on The Electric Company|Peter Griffin|Peter remembers starting work on the educational kids' series The Electric Company.|The Electric Company|pbs silhouette syllables reading seventies
3|9|Meatball in the vacuum|Peter Griffin|Peter ranks the Black Knight with another jerk, the repairman who worked on their vacuum.||clog cleaner handyman appliance
3|9|Match Game gets easy||Chris watches an old Match Game in which host Gene Rayburn's question about forgetful Freddy practically fills in its own blank.|Match Game|gene rayburn brett somers rerun quiz panel
3|10|Meg is humiliated at school|Meg Griffin|Meg shares a story of being embarrassed in front of her schoolmates.||bullying students teased cafeteria
3|10|The SeaWorld trip|Meg Griffin|Meg thinks back on a day the Griffins spent at SeaWorld.|SeaWorld|whale shamu aquarium vacation park
3|10|Peter's time on the ocean|Peter Griffin|Peter brags about how experienced he is out at sea.||sailor boat ship water fishing
3|10|A cultured house|Stewie Griffin|Stewie dreams of how the Griffin home might be with a dash of sophistication.||fancy refined classy art
3|10|Peter saves the guys' butts|Glenn Quagmire|Quagmire tells of the time Peter came through and rescued his friends.||rescue hero buddies joe cleveland
3|10|Tom Green on the farm||Comedian Tom Green goes much too far with a cow and its udder.|Tom Green|comic milk dairy gross
3|11|Being there for Lois|Peter Griffin|Peter says he has never let Lois down, apart from a single occasion.||husband absent birth marriage missed
3|11|The Griffins' pet rock|Peter Griffin|Peter gets sentimental about the pet rock the family used to own.|Pet Rock|seventies fad stone toy
3|11|Stewie's wonderful thing|Lois Griffin, Stewie Griffin|Lois asks what would be the family's greatest joy, and Stewie privately pictures something else.||fantasy evil baby mother dream
3|11|Cousin Oliver|Stewie Griffin|Stewie fears being swapped for a newcomer, the way Cousin Oliver took over on The Brady Bunch.|The Brady Bunch|bobby replaced sitcom kid new baby
3|11|Stewie and Bertram's team montage|Stewie Griffin|Stewie thinks through all the benefits of joining forces with his half brother Bertram.||partners alliance villains duo sperm
3|12|Bad birthday cake|Peter Griffin|Peter remembers a past birthday party where the cake was a disappointment.||dessert candles frosting celebration
3|12|Peter the folk singer|Peter Griffin|Peter thinks fondly of his very first job, performing folk music.||guitar sixties hippie coffeehouse
3|12|Peter's bad interview|Brian Griffin|Brian notes that Peter always bombs when he interviews for work.||resume hiring office unemployed
3|12|No Way Out|Chris Griffin|Chris's feelings for Sam baffle him as much as the plot of a Kevin Costner thriller did.|No Way Out; Kevin Costner|twist ending movie crush confused
3|12|Buck Owens|Peter Griffin|Peter's folksy line about a bowlegged caterpillar earns a chuckle from country star Buck Owens.|Buck Owens; Hee Haw|cornfield hillbilly joke southern
3|13|Carter's e-mail|Peter Griffin|Peter shows how badly he gets on with his father-in-law by sharing an e-mail from him.||computer message hate rich lois's dad
3|13|Stewie's night at the club|Stewie Griffin|Stewie pictures the nightclub he visits when he needs to unwind.||dancing lounge music relax
3|13|Peter on Survivor|Peter Griffin|Peter remembers his turn as a contestant on the island competition Survivor.|Survivor|tribe castaway reality show voted
3|13|Vishnu deserves the credit|Peter Griffin|Peter thanks Jesus for a blessing that was in fact the work of the Hindu god Vishnu.|Vishnu; Jesus|hinduism prayer deity arms religion
3|13|Macaroni picture|Carter Pewterschmidt, Peter Griffin|After a threat from Carter, Peter imagines the fate in store for him.||pasta craft art father-in-law scared
3|13|Lois's decoy|Lois Griffin|Lois employs a stand-in so she can sneak away to see Brian.||double lookalike impostor disguise secret
3|13|Brian at Denny's|Lawyer, Brian Griffin|A lawyer questions Brian in court over something that took place at a Denny's.|Denny's|restaurant waitress testimony trial witness
3|13|Peter tapes over Citizen Kane|Brian Griffin|Brian now rents films for Peter, who ruined a copy of Citizen Kane by recording over it.|Citizen Kane|orson welles rosebud sled spoiler vhs
3|13|Neutered Brian|Peter Griffin|Peter tries to picture how Brian would act after being fixed.||vet dog snip surgery personality
3|14|The airport hotel hypnotist|Stewie Griffin|Cheerleaders entrance Stewie as thoroughly as a hypnotist he and Brian saw at an airport Hilton.||trance mesmerized stage show swirl
3|14|Peter narrates his life|Brian Griffin|Brian remembers the irritating stretch when Peter provided running narration for everything he did.||voiceover annoying storyteller novel
3|14|Playing Operation|Peter Griffin|Peter remembers a game of Operation that he played with Chris.|Operation|board surgery tweezers buzzer
3|14|Osias Griffin's telephone|Peter Griffin|Peter tells of a forebear who was among the first people to own a phone.||ancestor invention prank call antique
3|14|Thomas Griffin, philosopher|Peter Griffin|Peter recalls a celebrated thinker several generations back in the Griffin family tree.||ancestor wisdom deep thoughts colonial
3|14|Stewie advises O.J. Simpson|Stewie Griffin|Stewie plants a terrible idea in the head of O.J. Simpson.|O.J. Simpson|football trial nineties advice
3|14|Fried chicken from Cindi|Peter Griffin|Peter's daydream about a cheerleader copies a famous movie fantasy, but fried chicken flies out in place of rose petals.|American Beauty|fantasy food petals cheer
3|14|Ireland before alcohol||A look at Ireland before drinking arrived shows a gleaming land of space-age machines.|The Jetsons|irish heritage future flying technology whiskey beer
3|14|Dennis Miller loses Peter||Peter watches a Dennis Miller spoof stuffed with big words and obscure history, but the only word that stumps him is "rant."|Dennis Miller Live|comedian talk show vocabulary monologue
3|15|Sweatin' to Books on Tape|Peter Griffin|Peter exercises to a Richard Simmons workout set to audiobooks rather than oldies.|Richard Simmons; Sweatin' to the Oldies|aerobics fitness video shorts
3|15|The missing deaf team|Tom Tucker|Covering the Special People's Games, Tom Tucker wonders where the deaf athletes have gone.|Special Olympics|stadium announcement hearing news sports
3|15|John, Yoko, and Stewie|Stewie Griffin|Stewie warns Brian that he will get what John Lennon got, hinting at his role with Yoko Ono.|John Lennon; Yoko Ono|beatles breakup threat music
3|16|Taping Monday Night Football|Brian Griffin|Brian explains how Peter wrecked the VCR in an effort to record a football game.|Monday Night Football|recorder video tape broken television
3|16|KISS Saves Santa, part 1|Peter Griffin|Peter dreams up the opening of a holiday special in which the band KISS comes to Santa's aid.|KISS|christmas rock gene simmons makeup
3|16|The Three Wise Men|Lois Griffin|Lois gives her account of the travelers who brought presents to the baby Jesus.|The Nativity|bethlehem magi gold frankincense myrrh
3|17|Peter cheers people up|Peter Griffin|Peter's idea of comforting someone was a vow to solve the JonBenét Ramsey case.|JonBenét Ramsey case|investigation promise parents tactless
3|17|Apple juice for wine|Brian Griffin|Brian serves Stewie apple juice and persuades him that he is drinking wine.||drunk fake placebo glass tipsy
3|17|Brian at Hickory Farms|Brian Griffin|Brian looks back on the most miserable job of his life, at Hickory Farms.|Hickory Farms|sausage cheese mall samples store
3|17|Grizzly Adams and Ben||Peter watches the 1970s mountain man show, with Grizzly Adams and his bear Ben reimagined as a couple.|The Life and Times of Grizzly Adams|beard wilderness romance
3|18|Sexy party|Stewie Griffin|Stewie daydreams about hosting a very glamorous, very grown-up bash.||music dancing underwear guests invitation
3|18|Linda Evans is nowhere|Stewie Griffin|Stewie predicts Olivia Fuller will fade away like Linda Evans, shown by her total absence.|Linda Evans|dynasty actress forgotten career empty
3|18|Grown-up cartoon child stars|Peter Griffin|Peter says child stars do fine, but Elroy Jetson gets tossed from a bar and collected by Bamm-Bamm Rubble.|The Jetsons; The Flintstones|drunk cab hanna-barbera washed up
3|19|Stewie's head|Lois Griffin|Lois remembers what went wrong with Stewie the last time nobody was watching him.||baby unattended accident stuck football
3|19|Jealous Peter montage|Brian Griffin|Brian recalls Peter getting possessive at a film, at a concert, and toward his own reflection.||mirror lois envy husband paranoid
3|19|The Pac-Man divorce|Peter Griffin|Peter fears that separating from Lois will go as badly as the split between Pac-Man and his wife.|Pac-Man; Ms. Pac-Man|arcade video game dots marriage
3|19|Peter's way with women|Peter Griffin|Peter frets that the charm he once had with the ladies has deserted him.||flirting pickup seduce single dating
3|19|Peter banned from the disco|Peter Griffin|Peter explains that a certain disco no longer lets him in.||dancing nightclub seventies bouncer
3|20|Peter looks up "faux pas"|Peter Griffin|Peter has to make a phone call to learn the term for Lois's social blunder.||french phrase mistake etiquette telephone
3|22|Math in the real world|Chris Griffin|A teacher tells Chris he will need math as an adult, and we see it put to the test.||school algebra numbers useful class
3|22|Laser eye surgery|Meg Griffin, Lois Griffin|Meg wants her vision corrected by laser, but Lois gives an example of the procedure going wrong.||glasses doctor lasik beam blind
3|22|Lois married a child|Lois Griffin|Lois remembers how immaturely Peter behaved at their wedding.||bride groom kiss silly ceremony
3|22|Credit due to Jewish people|Peter Griffin|Peter complains that others have long grabbed the credit for things Jewish people accomplished.||history invention achievement stolen recognition
3|22|Tactless Peter|Brian Griffin|Brian tells of a dinner party where Peter said exactly the wrong thing.||guests rude insensitive embarrassing table
3|22|Peter in the wrong temple|Peter Griffin|Invited to a Jewish temple, Peter expects the booby-trapped kind from Indiana Jones.|Indiana Jones|synagogue adventure idol boulder harrison ford
3|22|Peter's Catholic upbringing|Peter Griffin|Sitting in a synagogue, Peter worries about how his Catholic childhood would view it.||nun guilt temple religion ruler
3|22|Fiddler on the Roof|Peter Griffin|On the way out of temple, Peter thinks of another great Jewish musical moment.|Fiddler on the Roof|broadway violin tevye tradition
3|22|Tony Robbins|Peter Griffin, Lois Griffin|Peter promises Lois that his plan is not as foolish as his encounter with motivational speaker Tony Robbins.|Tony Robbins|self-help giant teeth seminar
3|22|Stewie loses to Sinbad|Stewie Griffin|Stewie resents a Star Search defeat at the hands of comedian Sinbad.|Star Search; Sinbad|stand-up talent competition ed mcmahon
3|22|Lifetime's new slogan||A spoof of the Lifetime channel leans on every stereotype about its shows, then declares it television for idiots.|Lifetime|women network promo channel
3|22|Jerry and George repeat themselves||Lois and Brian watch a Seinfeld clip in which Jerry and George do nothing but say each other's words back.|Seinfeld|sitcom costanza echo diner
4|1|Peter in The Passion of the Christ|Peter Griffin|Peter pictures himself playing Jesus in Mel Gibson's crucifixion drama.|The Passion of the Christ|cross movie bible roman
4|1|Beyond Bed Bath & Beyond|Peter Griffin|Peter explores the store's mysterious "Beyond" department and learns what lies inside.|Bed Bath & Beyond|space portal shopping retail door
4|1|The Honeymooners|Peter Griffin|Peter expects his trip with Lois to resemble the classic sitcom The Honeymooners.|The Honeymooners|ralph kramden alice moon black white
4|1|Geppetto and Pinocchio|Stewie Griffin|Stewie says he handles kids better than Geppetto, the woodcarver who made Pinocchio.|Pinocchio|puppet nose growing lie father
4|1|Peter's gene splicing|Peter Griffin|Peter tries his hand at combining DNA in the lab.||genetics science mutant hybrid experiment
4|1|Peter forgets how to sit|Peter Griffin|Peter faces a chair and cannot remember how sitting works.||couch stupid standing confused
4|1|Peter persuades Congress|Peter Griffin|Peter uses his gift for convincing people to talk Congress into a war.||politicians speech invasion washington
4|2|Everything Meg needs|Peter Griffin|Lois worries about leaving Meg by herself, but Peter says she has been fully provided for.||home alone supplies daughter weekend
4|2|Ted Danson and Mary Steenburgen|Peter Griffin|Peter finds the parent-teacher meeting livelier than time with this famous married couple.|Ted Danson; Mary Steenburgen|actors cheers boring celebrity
4|2|You Can't Do That on Television|Peter Griffin, Lois Griffin|Lois wonders if Ms. Clifton will return, and the answer nods to a slime-filled kids' show.|You Can't Do That on Television|nickelodeon green goo canadian eighties
4|2|Affleck and Damon write a script|Brian Griffin|Brian assures his students that they could be the next Matt Damon and Ben Affleck.|Ben Affleck; Matt Damon; Good Will Hunting|screenplay actors oscar boston writing
4|2|Chris's favors for Brian|Peter Griffin|Peter lists what Brian owes Chris for, including the delicate recovery of some dental floss.||dog swallowed gross owe help
4|2|Peter's water slide|Brian Griffin|Brian knows all about idiots for friends, having seen Peter build his own water slide.||homemade stairs flood pool splash
4|2|Vincent van Gogh|Peter Griffin|Peter advises Chris to charm his teacher with a small gesture, like Van Gogh and his ear.|Vincent van Gogh|painter cut artist romance gift
4|2|Stewie's gift to Chris|Stewie Griffin|Stewie goes shopping for a protective present to hand to his older brother.||condom pharmacy contraception drugstore buying
4|2|Donny and Marie Osmond|Mrs. Lockhart|Mrs. Lockhart cautions Chris about impulsive choices with a joke about singing siblings Donny and Marie.|Donny & Marie Osmond|variety show brother sister regret
4|2|Peter thinks he's Larry|Brian Griffin|A bump on the head convinces Peter that he is Larry from Three's Company.|Three's Company|amnesia sitcom neighbor jack tripper
4|2|Merry Old Land of Oz|Lois Griffin|Lois's fear of Chris in jail blends the prison series Oz with The Wizard of Oz.|Oz; The Wizard of Oz|hbo inmates musical dorothy emerald
4|2|Peter joins the Wonder Twins|Peter Griffin|Peter regrets a mission with the Wonder Twins in which he took a humiliating form to help Jayna.|Wonder Twins; Super Friends|zan shapeshift superhero feminine
4|3|Peter marries a pie|Peter Griffin|Peter mocks Joe's love for his medals, then confesses to nearly wedding a dessert.||bride bakery groom food altar
4|3|Brian's operation|Peter Griffin|Peter explains that surgery on Brian gave him the idea for how to reform Quagmire.||neuter vet castrate womanizer snip
4|3|Cleveland the auctioneer|Peter Griffin|Peter remembers when slow-talking Cleveland had a celebrated career calling auctions.||bidding gavel sold job drawl
4|3|Conjoined Civil War twins|Peter Griffin|Peter had conjoined twin ancestors who took opposite sides in the Civil War.|American Civil War|union confederate brothers siamese soldiers
4|3|Stewie's Big Wheel|Stewie Griffin|Stewie says Peter's swallowed nickels waste more money than his own customized Big Wheel did.|Big Wheel|tricycle rims pimped ride hip-hop
4|3|Nobody cared for Meg|Meg Griffin|Asked to help blind Peter, Meg notes nobody helped when she lost her limbs, sight, hearing, and speech.||disabled bed neglected bandages
4|3|Peter and the superheroes|Peter Griffin|Peter spends a week alongside Superman, Wonder Woman, Batman, and Aquaman and never quite belongs.|Super Friends|justice league powers cape hall
4|3|Gerhardt Cycleplane crash||A pedal-powered airplane stacked with wings falls apart, just as the real one did.|Gerhardt Cycleplane|old flying machine footage wreck wings
4|4|Ruth's real boyfriend|Ruth Cochamer|Ruth claims more dating experience than her friends, though her one boyfriend was a dead body.||corpse popular meg's friend romance
4|4|Peter's hospital pranks|Peter Griffin|Peter tells of when he pulled practical jokes on people in a hospital.||doctor patient trick test results
4|4|Coyote Ugly at the Clam|Joe Swanson|Joe recalls the guys staging a Coyote Ugly routine on the bar of the Drunken Clam.|Coyote Ugly|dancing counter bartender wheelchair
4|4|Faking the moon landing|Peter Griffin|Peter suggests miming their instruments, as fake as he believes the moon landing was.|Moon landing conspiracy theories|astronaut apollo neil armstrong stage hoax
4|4|The Tin Man comes out|Peter Griffin|Peter wants the band to grow, much as the Tin Man did on realizing he was gay.|The Wizard of Oz|scarecrow dorothy heart yellow brick
4|4|Peter plays the White House|Peter Griffin|Peter remembers being the entertainment at a White House event.||president performer singing washington
4|5|Golfing with Annika Sorenstam|Stewie Griffin|On the links with golf champion Annika Sorenstam, Stewie bluntly questions her about her gender.|Annika Sorenstam|lpga course player rude swing
4|5|Peter paints the Sistine Chapel|Peter Griffin|Criticism of his work on the Sistine Chapel ceiling, starring André the Giant, puts Peter off helping.|Sistine Chapel; André the Giant|michelangelo wrestler pope fresco
4|5|Drunk at the library|Peter Griffin|Peter lost his borrowing privileges after getting plastered and reading in the library.||books librarian beer card loud
4|5|Quagmire's national confession|Glenn Quagmire|Quagmire recalls admitting to an affair before the entire country, like a certain president.|Clinton-Lewinsky scandal|speech television press apology intern
4|5|Peter's bad news barbershop song|Peter Griffin|Peter breaks a grim diagnosis to a patient through an upbeat barbershop number.||hospital aids quartet singing tactless
4|5|Superman's S|6|Peter wants Cleveland to explain the letter on Superman's chest.|Superman|logo costume krypton symbol
4|5|John Edward's psychic show|Lois Griffin|Lois remembers how stressful it was to take Peter to a taping by psychic John Edward.|John Edward; Crossing Over|medium dead audience spirits
4|5|Quagmire's old friendship|Glenn Quagmire|Quagmire thinks back to how things were before he fell out with his friend.||cleveland buddies nostalgia affair past
4|5|Bewitched meets the exorcists||Cleveland and Stewie watch a Bewitched episode that suddenly breaks into the priests' chant from The Exorcist.|Bewitched; The Exorcist|samantha endora witch sitcom demon
4|6|The Vagina Monologues|Peter Griffin|Peter ranks family game night above a performance of The Vagina Monologues.|The Vagina Monologues|play theater feminist women stage
4|6|Peter locks his keys out|Brian Griffin|Brian recalls Peter locking himself inside his car with the keys on the outside.||stupid trapped door vehicle window
4|6|Fire trucks and ambulances|Peter Griffin|Peter describes a nature documentary he saw in which the wildlife were emergency vehicles.|National Geographic|siren animals wild engine mating
4|6|Peter meets Timer|Peter Griffin|Winning at Trivial Pursuit thrills Peter more than meeting Timer, the snack-loving cartoon from old PSAs.|"Time for Timer" PSAs|cheese seventies saturday morning yellow
4|6|Cloris Leachman|Peter Griffin|Peter plans to spend his MacArthur genius grant on acquiring actress Cloris Leachman.|Cloris Leachman; MacArthur Fellowship|money rich purchase award
4|6|People with worse days|Lois Griffin|Lois comforts Peter over his test results by naming people whose days went even worse.||unlucky intelligence comfort bad luck
4|6|Stewie's regrettable joke|Stewie Griffin|Falling for Brian's handshake trick embarrasses Stewie more than the offensive joke he once tried to tell.||fooled awkward crowd racist prank
4|6|Rocky Dennis|Peter Griffin|After splashing Lois with hot fryer oil, Peter compares her unkindly to the teen from Mask.|Mask; Rocky Dennis|burn face cher kitchen
4|6|Stewie's iPod commercial|Peter Griffin|Peter says losing the kids is worse than Stewie's turn in a silhouette-style iPod ad.|iPod commercials|apple dancing music earbuds shadow
4|6|A very sleepy Jake and the Fatman||In a spoof of the crime drama, Jason McCabe is too drowsy and too busy thinking about food to solve anything.|Jake and the Fatman|detective william conrad nap hungry
4|6|Dan Rather whistles||Stewie watches the evening news, where anchor Dan Rather whistles like a kettle as he talks.|Dan Rather; CBS Evening News|newscaster teapot speech
4|7|Peter becomes a man|Peter Griffin|Peter thinks back to the event that marked his passage into manhood.||coming of age puberty growing up
4|7|Quagmire does a favor|Glenn Quagmire|Quagmire has to trade some personal favors to get a spot on a dating show.|The Bachelorette|producer casting audition reality
4|7|Chris, Doug, and the Snorks|Chris Griffin|Chris expects a bond with his talking pimple like none since the undersea Snorks.|Snorks|acne cartoon eighties underwater friends
4|7|Jesus watches The Bachelorette|Trevor|Contestant Trevor says hello to Jesus, who happens to be tuned in to the show.|The Bachelorette; Jesus|television greeting couch heaven
4|7|Peter's cow kite|Brian Griffin|Brian recalls Peter's doomed attempt to fly a kite that involved a cow.||string wind animal flying
4|7|Stewie parties in Chris's room|Stewie Griffin|Stewie imagines the wild time he would have if he took over his brother's bedroom.||music dancing room move celebration
4|7|Celebrity plaster molds|Peter Griffin|Peter says Lois did wild things in her youth, such as making plaster casts of Hall & Oates.|Hall & Oates; Cynthia Plaster Caster|groupie rock band duo statue
4|7|Brooke's date with Quagmire|Brooke Roberts|Brooke describes a dinner date spoiled by both Quagmire and his mother.||bachelorette restaurant awkward mom
4|8|Stewpert|Meg Griffin|Leaving Stewie alone makes Meg think of trouble, in the form of an experiment called Stewpert.||clone baby science rupert fusion
4|8|Meg turns Neil down|Meg Griffin|Meg remembers what followed the last time she refused to date Neil Goldman.||nerd rejection crush school
4|8|Peter's breakfast machine|Peter Griffin|Peter calls Mort's prices a worse rip-off than his elaborate contraption for making breakfast.||rube goldberg eggs gadget kitchen
4|8|Stewie on Blind Date|Stewie Griffin|Stewie shows how poorly he meets strangers with his appearance on Blind Date.|Blind Date|dating show restaurant captions single
4|8|Kirk Cameron in Les Misérables|Stewie Griffin|Meeting LaDawn excites Stewie more than a staging of Les Misérables featuring Kirk Cameron.|Les Misérables; Kirk Cameron|musical growing pains broadway france
4|8|Stewie meets Pam and Tommy|Stewie Griffin|Stewie dreads repeating the blunder he made on meeting Pamela Anderson and Tommy Lee.|Pamela Anderson; Tommy Lee|baywatch drummer awkward celebrity tape
4|8|Cooler than Brian|Stewie Griffin|Stewie pictures himself as smoother than Brian, whose moves on younger women fall flat.||flirting pickup car fail smooth
4|8|Kramer vs. Predator|Cicillia|Cicillia says Neil's DVD of her looks better than a mashup of a custody drama and an alien hunter.|Kramer vs. Kramer; Predator|dustin hoffman courtroom crossover monster
4|8|Stewie as Jiminy Glick|Stewie Griffin|Stewie imagines being Jiminy Glick, Martin Short's oversized celebrity interviewer.|Jiminy Glick|talk show fat suit comedy host
4|8|Hitler and Eva Braun|Stewie Griffin|Stewie romanticizes going out together with LaDawn like Hitler and Eva Braun in the bunker.|Adolf Hitler; Eva Braun|couple world war berlin doomed
4|8|Everybody Loves Raymond spoof||Ray talks with his wife in the show's take on the family sitcom.|Everybody Loves Raymond|ray romano debra barone comedy
4|9|Kidnapped at the grocery store|Lois Griffin|Lois cautions that no place sees more child abductions than the supermarket.||shopping cart missing stranger danger
4|9|Brian surprises Stewie|Stewie Griffin|Stewie thinks of a time when Brian caught him completely off guard.||scare startled jump birthday dog
4|9|Peter's hospital comedy act|Brian Griffin|Brian says Peter can spoil anything, having once told jokes to seriously ill children.||stand-up sick ward tasteless
4|9|The Winona Ryder thing|Brian Griffin|Brian rates Lois's stealing as more serious than Winona Ryder's shoplifting case.|Winona Ryder|theft store actress saks arrest
4|9|Peter's fantasy world|Brian Griffin|Brian suggests therapy, which helped Peter after he got lost in a make-believe land.||imagination psychiatrist unicorn delusion
4|9|The Blob|Chris Griffin|Chris has not been this rattled since he sat through the monster movie The Blob.|The Blob|horror slime jelly scared film
4|9|He's Quagmire!|Announcer|An announcer introduces Quagmire like a sitcom star as he wrecks a serious occasion.||theme jingle funeral intro lecherous
4|9|Peter does Lois's things|Peter Griffin|Filling in for Lois, Peter attends her book club and tries something private and very ill-advised.||flexible wine women housewife stretching
4|9|Greg Louganis joke|Peter Griffin|Peter's boast of athletic talent sets up a joke about Olympic diver Greg Louganis.|Greg Louganis|diving board pool olympics head
4|9|Stewie's trip to Nebraska|Stewie Griffin|Talk of a new setting reminds Stewie of the time he visited Nebraska.||midwest travel cornfield vacation dull
4|9|Peter and Karl Malden|Peter Griffin|Peter remembers a drug-fueled hangout with the show's version of actor Karl Malden.|Karl Malden|cocaine nose streets san francisco
4|10|The Four Peters|Peter Griffin|Peter misses being part of a group, like his old act made up entirely of Peters.||singing quartet doo-wop band clones
4|10|Stewie's impressive trophy|Stewie Griffin|Lois's trophy ranks behind only the one Stewie once swung at Justin Timberlake.|Justin Timberlake|award grammy hit singer weapon
4|10|Lois's Maxell ad|Lois Griffin|Lois recalls Carter blocking her dream of modeling, with a nod to a famous cassette tape ad.|Maxell "Blown Away Guy" ad|chair speaker wind model father
4|10|Worm feast|Stewie Griffin|Stewie pictures the banquet that worms are enjoying inside Brian's gut.||parasite dog stomach dinner intestines
4|10|Stewie the millionaire playboy|Stewie Griffin|Stewie dreams of a rich bachelor's life of leisure.||wealthy yacht mansion suave money
4|10|Naming Rhode Island|Peter Griffin|Peter feels luckier than Rhode Island did on the day it was given a name.||state history map colonial founders
4|10|Cookie Monster in rehab|Stewie Griffin|Stewie mentions the Sesame Street muncher's stay in a treatment center for his habit.|Cookie Monster; Sesame Street|addiction muppet hospital relapse
4|10|The Garden of Eden|Lois Griffin|Lois says a Vogue party is even harder to get into than the Garden of Eden.|Vogue; Garden of Eden|adam eve bible bouncer nightclub
4|10|The rep from Cincinnati|Stewie Griffin|Stewie praises Brian's smooth handling of a representative from the Cincinnati office.||business meeting corporate salesman ohio
4|10|Peter does ecstasy|Peter Griffin|Peter is as happy as he was during an experiment with ecstasy.||drugs rave pills euphoric dancing
4|11|Sighing Softly to the River|Peter Griffin|Peter reminds Brian of a past favor, set around a tune from The Pirates of Penzance.|The Pirates of Penzance|gilbert sullivan operetta stage singing
4|11|Quagmire's Spanish son|Glenn Quagmire|Quagmire suspects he has children around the globe, including one in Spain.||matador bullfighter lovechild father
4|11|Marco Polo with Helen Keller|Stewie Griffin|Stewie finds Brian's date sadder than a round of Marco Polo against Helen Keller.|Helen Keller|swimming pool deaf blind game
4|11|Peter's vanishing act|Stewie Griffin|Stewie would sooner read The Da Vinci Code than watch Peter try to make himself disappear.|The Da Vinci Code|magic trick magician dan brown
4|11|Peter fired by the airline|Brian Griffin|Brian tells Shauna about a foolish stunt that cost Peter his airline job.||pilot plane cockpit airport flight
4|11|Riding the washing machine|Peter Griffin|Peter finds James Woods more thrilling than a ride on the family washer.|James Woods|laundry spin cycle vibration appliance
4|11|Christina Aguilera's manager|Peter Griffin|Peter enjoys James Woods's company more than he did managing Christina Aguilera.|Christina Aguilera; James Woods|singer pop star dirty music
4|11|Reagan Smash|Peter Griffin|Peter recalls the show's version of Ronald Reagan as livelier late in life, Hulk-style.|Ronald Reagan; The Incredible Hulk|president angry break old
4|11|Ditched at a party|Brian Griffin|Brian will not desert Peter the way people desert a drunk woman at a party.||college friends abandoned alcohol passed out
4|11|Stewie at the Miss USA pageant|Stewie Griffin|Peter strikes Stewie as sadder than his own flirting with Miss USA contestants.|Miss USA|beauty queen backstage pickup crown
4|11|Star Trek: The Next Generation|Peter Griffin|James Woods unsettles Peter more than a certain episode of Star Trek: The Next Generation.|Star Trek: The Next Generation|picard riker enterprise sci-fi
4|11|That '70s Show|Peter Griffin|Needing a wild plan, Peter turns to the style of That '70s Show.|That '70s Show|basement circle smoke eric kelso
4|11|Top men|Peter Griffin|Peter says James Woods is in capable hands, echoing the warehouse ending of Raiders of the Lost Ark.|Raiders of the Lost Ark|crate government indiana jones storage
4|12|Bobcat or Bjork|Peter Griffin|Peter felt this defeated once before, on a game show about telling Björk from a bobcat.|Björk; Bobcat Goldthwait|singer screaming quiz contestant sound
4|12|Farting contest|Peter Griffin|Peter proves he enjoys a challenge by beating Michael Moore in a contest of gas.|Michael Moore|filmmaker bathroom stall flatulence
4|12|Kobe Bryant|Brian Griffin|Brian comforts Lois by saying Peter slips out of trouble as well as basketball star Kobe Bryant.|Kobe Bryant|lakers nba legal controversy
4|12|A Peter Griffin Christmas|Peter Griffin|Peter hopes to pay for his own holiday album with his fishing income.||carols record singing music santa
4|12|Ponce de León Griffin|Peter Griffin|Peter remembers an adventurous ancestor who shared a name with the Fountain of Youth seeker.|Juan Ponce de León|explorer spanish conquistador florida
4|12|Meg dates the Super Friends narrator|Lois Griffin|Lois says Meg went out with the booming announcer from the Super Friends cartoon.|Super Friends|voiceover meanwhile hall justice boyfriend
4|12|Construction worker Peter|Peter Griffin|Peter once built things in New York but never mastered the art of the catcall.||hard hat whistling building manhattan
4|12|Peter's DeLorean time machine|Peter Griffin|Peter offers his homemade time-traveling DeLorean as proof of his brains.|Back to the Future|marty doc brown car inventor flux
4|13|Paul Reiser does stand-up|Peter Griffin|Peter is as serious about the Freshman Hunt as he was at a Paul Reiser comedy set.|Paul Reiser|comedian sitcom jokes club
4|13|Cave squabble|Stewie Griffin|Stewie notes that couples have bickered forever, as a pair of prehistoric spouses shows.||caveman stone age argument marriage
4|13|Sandy Duncan's glass eye|Peter Griffin|Peter wants better pay than he got as the artificial eye of Sandy Duncan.|Sandy Duncan|actress unemployment job prosthetic
4|13|Not smarter than the average bear|Peter Griffin|A brewery job beats the paid study that measured Peter's brains against a bear's.|Yogi Bear|intelligence test experiment research maze
4|13|Stewie's high school niche|Stewie Griffin|Stewie plans to survive high school as the girls' flamboyant male confidant.||gay best friend gossip popular teen
4|13|S&M cow|Peter Griffin|Peter is as eager for the workday as a dairy cow who enjoys being milked a little too much.||farm milking machine kinky leather
4|13|Stewie does Tootsie|Stewie Griffin|Told that he is unhirable, Stewie sets out to prove his agent wrong as in Tootsie.|Tootsie|dustin hoffman drag actress disguise
4|13|Lou Gehrig|Chris Griffin|Chris says Lou Gehrig was a true hero, but the ballplayer turns out to have a hidden motive.|Lou Gehrig|yankees baseball farewell speech stadium
4|13|Kevin Federline's magic mirror|Peter Griffin|Peter likes shipping beer even less than serving as an enchanted mirror for Kevin Federline.|Kevin Federline; Snow White|britney spears rapper fairest reflection
4|13|Muppet Labs|Peter Griffin|Peter's brewery job is worse than his time assisting Muppet scientist Dr. Bunsen Honeydew.|The Muppet Show|beaker laboratory experiment puppet
4|13|My Left Foot: the musical|Stewie Griffin|Stewie takes a song-and-dance version of My Left Foot on a European tour.|My Left Foot|daniel day-lewis broadway stage disabled
4|13|King Arthur Griffin|Peter Griffin|Peter becomes the mightiest Griffin since the one who ruled as King Arthur.|King Arthur|excalibur sword stone medieval ancestor
4|13|Will Ferrell and Bewitched|Stewie Griffin|Stewie says the South America trip cost less than the price of having seen Bewitched.|Bewitched; Will Ferrell|movie ticket refund nicole kidman
4|14|Meg's play|Peter Griffin|Peter remembers sitting in the audience for a play that Meg was in.||school theater acting bored drama
4|14|Peter's 16th birthday|Peter Griffin|Peter would take his miserable sixteenth birthday over seeing Meg perform.||party forgotten teenager cake
4|14|George W. Bush in Vietnam|Stewie Griffin|Stewie likens Peter's lateness to George W. Bush turning up in Vietnam.|George W. Bush; Vietnam War|president soldier missed late draft
4|14|The Honeymooners goes wrong|Brian Griffin|Brian noticed that something seemed off about an episode of The Honeymooners.|The Honeymooners|ralph alice punch classic edited
4|14|Peter's mail-order business|Peter Griffin|Peter tells of when he ran a company that sold things through the mail.||catalog shipping package entrepreneur
4|14|Classic TV montage|Peter Griffin|To promote his station, Peter revisits old favorites such as All in the Family and The Waltons.|All in the Family; The Waltons|archie bunker john-boy reruns sitcom
4|14|Chris and Jackie Mason|Lois Griffin|Lois remembers how strongly comedian Jackie Mason influenced Chris.|Jackie Mason|jewish accent impression copy stand-up
4|14|Peter babysits|Brian Griffin|Brian argues that TV harms kids less than an evening in Peter's care.||children sitter irresponsible night
4|14|Ozzy Osbourne cleaned up|FCC Agent|An FCC agent takes pride in having made rocker Ozzy Osbourne family friendly.|Ozzy Osbourne|swearing censor black sabbath bat metal
4|14|Inventing peanut butter cups|Peter Griffin|Peter says free expression gave us treasures such as Reese's Peanut Butter Cups.|Reese's Peanut Butter Cups|chocolate candy accident collision commercial
4|14|Freeing the slaves|Brian Griffin|Brian compares the current tension to the awkward mood right after emancipation.|Emancipation Proclamation|civil war history plantation slavery
4|14|Designing the Lincoln Memorial|Congressman|A congressman weighs ideas for how the monument to Lincoln ought to look.|Lincoln Memorial|statue washington sculptor chair architect
4|15|Tag body spray for sick cats|Peter Griffin|Peter expects more from the TV convention than he got from a body spray made for ailing cats.|Tag body spray ads|cologne commercial axe veterinarian
4|15|Brian at Woodstock|Stewie Griffin|Stewie predicts Brian will suit The New Yorker as well as he suited Woodstock.|Woodstock; The New Yorker|hippies concert sixties festival mud
4|15|The A-Team opening|Peter Griffin, Joe Swanson, Cleveland Brown, Glenn Quagmire|Peter, Joe, Cleveland, and Quagmire recreate the title sequence of The A-Team.|The A-Team|mr t hannibal van mercenaries theme
4|15|Louis XVI gets canned|Lois Griffin|Lois consoles Brian over his firing by pointing to France's ill-fated Louis XVI.|Louis XVI|king guillotine french revolution job
4|15|Gary Coleman fills in|Stewie Griffin|Off at college with Brian, Stewie leaves actor Gary Coleman at home in his place.|Gary Coleman|diff'rent strokes substitute short impostor
4|15|Kelly McGillis training film|Classmate|A classmate of Brian's has seen a harassment awareness film with Top Gun's Kelly McGillis.|Kelly McGillis; Top Gun|workplace video instructor eighties
4|15|Ashlee Simpson cheats|Stewie Griffin|Stewie excuses cheating as common, with a jab at Ashlee Simpson's lip-sync mishap.|Ashlee Simpson; Saturday Night Live|singer live concert caught
4|15|Steve and Helen make up|Man at party|A party guest tells Brian that a quarreling couple reconciles with great passion.||argument lovers reunite bedroom loud
4|15|Brian's Rocky IV training|Brian Griffin|Brian decides to prepare for his final on his own, with a workout montage out of Rocky IV.|Rocky IV|studying snow siberia drago exam
4|15|Bill Cosby's aerobics class||Bill Cosby leads a workout for a room of men dressed just like him, with moves made from his mannerisms.|The Cosby Show|sweater exercise fitness video
4|16|The Bridges of Madison County|Stewie Griffin|Stewie shares his dream of becoming a photographer of Madison County's covered bridges.|The Bridges of Madison County|clint eastwood meryl streep iowa romance
4|16|The Sand People choir|Peter Griffin|Peter hates the brewery as much as singing in a choir of Star Wars desert raiders.|Star Wars|tusken tatooine desert music robes
4|16|Cleveland interviews Penélope Cruz|Cleveland Brown|Cleveland praises hard work, using his days as an E! reporter with Penélope Cruz.|Penélope Cruz; E!|red carpet actress spanish accent
4|16|Doc Brown's miscalculation|Stewie Griffin|Stewie compares his error to an unflattering side of Doc Brown in Back to the Future.|Back to the Future|delorean marty mcfly racist inventor
4|16|Building the pyramids|Lois Griffin|Lois praises honest labor by bringing up the Jewish workers who built the pyramids.|Ancient Egypt|pharaoh slaves moses stone desert
4|16|Jesus and Joseph|Peter Griffin|Peter calls the father-son bond sacred, then we see Jesus at odds with Joseph.|Jesus; Saint Joseph|carpenter stepdad bible teen
4|16|Kim Cattrall|Lois Griffin|Lois defends the usefulness of the elderly with a jab at Sex and the City's Kim Cattrall.|Kim Cattrall; Sex and the City|samantha actress age senior
4|17|The girl before Lois|Peter Griffin|Nagged by Lois, Peter wonders about the woman he met on the eve of his wedding.||alternate wife regret bachelor marriage
4|17|Peter's rhinoceros romance|Peter Griffin|Being called fat is more awkward for Peter than a fading love affair with a rhinoceros.||animal zoo breakup bed horn
4|17|Stewie meets Bobby McFerrin|Stewie Griffin|Sneaking into the grandparents' house thrills Stewie more than meeting singer Bobby McFerrin.|Bobby McFerrin|don't worry be happy beatbox vocals
4|17|Ball in a cup|Stewie Griffin|Stewie argues for simple old toys by playing with a ball and cup.||antique game string wooden bored
4|17|Weird commercial|Stewie Griffin|Lois's brother Patrick strikes Stewie as stranger than an odd TV ad he saw.||advertisement bizarre television surreal
4|17|Peter slays the dragon|Peter Griffin|Peter ranks his fat-rights group as his finest idea since he defeated a dragon, a.k.a. Cybill Shepherd.|Cybill Shepherd|knight sword actress moonlighting fantasy
4|17|Inventing singing|Stewie Griffin|Stewie finds Patrick more creative than whoever invented singing, illustrated with a Billy Joel tune.|"The Longest Time" by Billy Joel|doo-wop cavemen acapella harmony
4|17|Paul Shaffer fire alarm|Peter Griffin|Peter sets Patrick off like a fire alarm that features bandleader Paul Shaffer.|Paul Shaffer|letterman keyboard late show bell
4|17|Tara Reid's surgeon|Brian Griffin|Brian calls hiding Patrick a worse fiasco than Peter's work as cosmetic surgeon to Tara Reid.|Tara Reid|implants plastic doctor american pie
4|17|Brian finds George W. Bush|Brian Griffin|Brian proves his tracking nose by locating the president in the wake of Hurricane Katrina.|George W. Bush; Hurricane Katrina|hiding treehouse new orleans disaster
4|17|Outbid by one dollar||Lois watches The Price Is Right as a contestant curses at the rival who bid just one dollar more.|The Price Is Right|game show bleep swear angry
4|18|Tainted holy water|Francis Griffin|Francis cannot see how blessed water might go bad, so we learn where it has been.||church baptism priest germs dirty
4|18|Stewie's bath with Kathy Bates|Stewie Griffin|Stewie finds baptism as unpleasant as sharing bathwater with actress Kathy Bates.|Kathy Bates|hot tub misery older woman
4|18|Face/Off|Peter Griffin|Peter muddles his Travolta films and pictures Brian and Stewie trading faces.|Face/Off; John Travolta|nicolas cage swap action surgery
4|18|Peter rents out Lois's womb|Peter Griffin|Peter recalls leasing space inside Lois to immigrant tenants from the city.||apartment landlord uterus housing crowded
4|18|Soothing TV announcers|Stewie Griffin|Stewie plans to put Chris at ease before striking, a trick he credits to TV announcers.||voiceover commercial calm trap lull
4|18|Jesus Quantum Leap|Peter Griffin|Peter's account of Jesus gets tangled up with the body-hopping series Quantum Leap.|Quantum Leap; Jesus|scott bakula sam beckett time travel
4|18|Peter on steroids|Chris Griffin|Chris finds Stewie more keyed up than Peter was while taking steroids.||muscles rage bodybuilder angry strong
4|18|Happy Days|Peter Griffin|At the dinner table, Peter reminisces about the sitcom Happy Days.|Happy Days|fonzie richie jukebox fifties arnold's
4|18|Peter's first time|Peter Griffin|His failed religious search lets Peter down even more than losing his virginity did.||disappointing sex awkward youth
4|18|Aaron Neville megaphone|Peter Griffin|Starting a church beats another of Peter's thrills: a megaphone that sounds like singer Aaron Neville.|Aaron Neville|soul falsetto loudspeaker vibrato voice
4|18|Pinball number count|Stewie Griffin|Stewie describes an unbelievable morning by way of the pinball counting cartoon from Sesame Street.|Sesame Street "Pinball Number Count"|pointer sisters numbers twelve seventies
4|18|Stewie on helium|Lois Griffin|A spin inside a ball makes Stewie as dizzy as the party where he inhaled gas.||balloon squeaky voice whippets high
4|18|Cousin Mary's wedding|Francis Griffin|Peter's new church shames Francis as much as his conduct at Cousin Mary's wedding did.||embarrassing family ceremony father reception
4|18|Opposites Attract|Brian Griffin|Brian tells Francis that unlike partners can click, referencing Paula Abdul's duet with a cartoon cat.|Paula Abdul's "Opposites Attract"|mc skat kat music video dance
4|18|Aquaman's errands||The Griffins watch a cartoon in which Aquaman orders sea creatures to run silly errands for him.|Aquaman|fish superhero super friends ocean chores
4|18|The hens of The View||Brian makes Stewie watch The View, where the hosts cluck like hens and one of them lays an egg.|The View|chicken talk show barn
4|18|Jaws goes to Fire Island||Peter watches a fifth Jaws movie that does not really exist, with the shark on Fire Island.|Jaws|sequel vacation beach film
4|19|Hanging out with the Rock|Stewie Griffin|With Brian laid up, Stewie is left with only "The Rock" for company.|Dwayne Johnson|wrestler pebble stone friend boring
4|19|Joe's wheelchair ramp|Peter Griffin|To get Brian inside, Peter helps himself to the ramp from Joe's house.||borrow neighbor disabled stuck porch
4|19|Sunshine Bear|Meg Griffin|Meg's stuffed animals flee, though Sunshine Bear would rather die than go back to her.||toy plush friends lonely escape
4|19|Swimming with the bulls|Brian Griffin|Brian feels a rush greater than when Peter joined bulls in the water.|Running of the Bulls|pamplona spain pool horns
4|19|Edison hoards electricity|Stewie Griffin|Stewie expects their act to be the biggest thing since Edison tamed electricity and kept it to himself.|Thomas Edison|inventor light bulb selfish power
4|19|John Goodman's family|Lois Griffin|Lois tells Peter to be grateful for food, unlike the underfed relatives of actor John Goodman.|John Goodman|roseanne dinner hungry eating big
4|19|Peter dodges jury duty|Lois Griffin|Lois recalls Peter faking bigotry to be excused from serving on a jury.||court racist lawyer trial excuse
4|19|Mugged by Gene Shalit|Peter Griffin|Brian's bite scares Peter as much as being robbed by film critic Gene Shalit.|Gene Shalit|mustache today show movie puns thief
4|19|Peter's fake Hasidic excuse|Lois Griffin|Lois finds Meg's act flimsier than Peter posing as a Hasidic Jew for time off.||pretending holiday boss costume work
4|19|Stewie's messed-up laugh|Brian Griffin|Brian says some things cannot be controlled, Stewie's bizarre laugh among them.||giggle weird sound funny noise
4|20|Brian packs the parachute|Stewie Griffin|Stewie compares Rupert's poor decision to his own mistake of letting Brian prepare his parachute.||skydiving plane falling teddy bear
4|20|Internet porn night|Peter Griffin|Peter turns down a reunion because Sundays are set aside for adult websites.||computer online calendar busy schedule
4|20|Big shot Peter|Peter Griffin|Peter dreams of being an important man whom everyone admires.||rich successful boss reunion impress
4|20|Peter's $30,000 statue|Lois Griffin|Lois brings up a costly, tasteless sculpture Peter bought of Harriet Tubman with Gwyneth Paltrow.|Harriet Tubman; Gwyneth Paltrow|art money waste expensive bizarre
4|20|Condensation||Lois watches a very dry BBC Four program called "Condensation."|BBC Four|british boring television show
4|21|Kebert Xela|Brian Griffin|Peter's Wheel of Fortune win is odd, but Brian has seen a stranger game show moment with Alex Trebek.|Jeopardy!; Alex Trebek; Superman's Mr. Mxyzptlk|backwards name host vanish trick
4|21|The Great Space Coaster|Peter Griffin|Peter thinks his new maid will outdo even his magical ride on the Great Space Coaster.|The Great Space Coaster|children's show eighties puppets flying
4|21|Alec Baldwin feeds his brothers|Lois Griffin|Struggling to nurse Stewie, Lois sympathizes with Alec Baldwin, imagined nursing the other Baldwins.|Alec Baldwin; Baldwin brothers|breastfeeding milk actor siblings
4|21|Peter's Daisy Dukes phase|Stewie Griffin|Stewie finds his formula more revolting than the period when Peter wore tiny denim cutoffs.|The Dukes of Hazzard|jean shorts legs fashion
4|21|Tomahawk'd|Peter Griffin|Peter suspects a hoax like his Punk'd-style prank on Ashton Kutcher, which featured a missile.|Punk'd; Ashton Kutcher|mtv hidden camera explosion bomb
4|21|Writing the Bill of Rights|Stewie Griffin|Stewie says weaning is harder than the Founding Fathers' struggle to draft the Bill of Rights.|Bill of Rights|constitution amendments arms colonial history
4|21|Quagmire avoids commitment|Peter Griffin|Peter notes that Quagmire has wriggled free of obligations in the past.||marriage escape womanizer dodge excuse
4|21|Peter tries to read|Stewie Griffin|Stewie calls sucking milk from a filthy rug sadder than watching Peter struggle through reading.||book illiterate words slow
4|21|Peter invents Crystal Pepsi|Peter Griffin|Peter calls faking Quagmire's death his best brainstorm since he came up with clear cola.|Crystal Pepsi|soda nineties beverage drink failure
4|21|That's Quagmire!|Peter Griffin|The episode wraps up sitcom-style as Peter declares that life is back to normal.||ending theme freeze frame credits
4|21|Lois goes on strike|Brian Griffin|On Brian's television, the "Malcolm in the Middle" mother nags too often, so Hal finishes her with a refrigerator door and leaves with the boys.|Malcolm in the Middle|hal fridge sitcom nagging strike cranston
4|21|Quagmire and Joan in Disney movies|Glenn Quagmire|Quagmire daydreams that he and Joan waltz, share spaghetti, and ride a magic carpet like famous cartoon couples.|Beauty and the Beast; Lady and the Tramp; Aladdin|disney romance fantasy love jasmine belle
4|22|Santa knows when you're sleeping|Lois Griffin|Lois can spot Chris's fibs the way Santa keeps tabs on snoozing children.|"Santa Claus Is Comin' to Town"|christmas watching surveillance north pole
4|22|Lee Harvey Oswald|Stewie Griffin|Peter's surprisingly sharp aim leads Stewie to a comparison with Lee Harvey Oswald.|Lee Harvey Oswald; JFK assassination|rifle dallas kennedy book depository
4|22|Peter and Lois roleplay|Lois Griffin|Lois traces her pregnancy scare to an evening when she and Peter acted out characters.||costumes couple bedroom pretend
4|22|Ice Age|Peter Griffin|Peter tells of freezing his nuts, with a nod to the acorn-chasing squirrel of Ice Age.|Ice Age|scrat animated movie cold prehistoric
4|22|Sauron loses a contact|Stewie Griffin|Stewie tells a kicked kid to weep like the giant Eye of Sauron hunting for a lost lens.|The Lord of the Rings|mordor tower tolkien vision
4|22|Peter tries adult diapers|Peter Griffin|Peter says the vasectomy has freed him to explore new experiences, such as adult diapers.||incontinence underwear depends bathroom
4|22|Diversity at Abercrombie|Stewie Griffin|Running an empire is harder, Stewie says, than spotting a nonwhite model in an Abercrombie & Fitch catalog.|Abercrombie & Fitch|clothing store fashion preppy photos
4|22|What B.C. does to comedy|Stewie Griffin|Stewie vows to hurt Bertram as badly as the comic strip B.C. hurts humor.|B.C.|caveman newspaper funnies johnny hart
4|22|Peter's prison "Milkshake"|Peter Griffin|Lois's weight gain embarrasses Peter as much as his "Milkshake" performance for convicts.|"Milkshake" by Kelis|jail inmates dancing song entertainer
4|22|Coach Peter|Stewie Griffin|Stewie compares his ambush to Peter's days coaching baseball, when he took on a shady drifter as his assistant.||little league team hire stranger
4|22|Danny Aiello in the bedroom|Peter Griffin|Lois prefers their heavier love life to the night Peter gave his anatomy a Danny Aiello persona.|Danny Aiello|actor impression puppet intimate
4|22|The other vowels hate Y|Stewie Griffin|Stewie promises that Bertram will loathe him more than the vowels loathe part-time member Y.||alphabet letters grammar sometimes snub
4|22|Stallone and Danza in "What?"||Sylvester Stallone and Tony Danza star in a film called "What?" that jokes about how hard both men are to understand.|Sylvester Stallone and Tony Danza|movie mumbling trailer actors accents
4|23|Ding! Fries are done|Lois Griffin|Lois suggests Brian take a part-time job, recalling Peter's singing stint in fast food.|"Carol of the Bells"; Burger King|burger fryer uniform christmas
4|23|Meg's interview with Adam West|Meg Griffin|Meg recounts her peculiar job interview with Mayor Adam West.|Adam West|intern city hall quahog weird
4|23|Todd Griffin|Peter Griffin|Peter tells Brian about Todd, the dog the family owned before him.||pet previous replaced predecessor
4|23|Chevron's talking cars|Peter Griffin|Peter enjoys Brian's cab more than life with the chatty cars from the gas station ads.|Chevron commercials|clay animation vehicle taxi
4|23|Peter at The Phantom of the Opera|Peter Griffin|Peter loves the theater, with one exception: his visit to The Phantom of the Opera.|The Phantom of the Opera|mask musical broadway chandelier
4|23|Handful of Peter|Peter Griffin|Peter reminisces about Handful of Peter, the band he and Lois once had.||folk duo singing music act
4|23|Sounds of the Rainforest|Brian Griffin|Brian says his parking ticket cheats him worse than Peter's CD of rainforest noises did.||relaxation nature album jungle rip-off
4|23|Jesus's goals|Lois Griffin|Lois preaches persistence by asking what might have happened had Jesus quit on his dreams.|Jesus|ambition giving up career bible
4|23|Stewie Cruise|Stewie Griffin|A kiss from Meg leaves Stewie woozier than his excitable cousin, Stewie Cruise.|Tom Cruise|couch jumping oprah crazy actor
4|23|Filthy hotel rooms|Stewie Griffin|Stewie recalls a TV news investigation into how unclean hotel rooms are.||black light stains germs report
4|23|Uncle Sam's nipples|Brian Griffin|Brian says his scoop will be bigger than the pair on Uncle Sam's chest.|Uncle Sam|poster patriotic shirtless america
4|23|Baked at the talent show|Chris Griffin|Chris gives Lois and Peter the honest reason they lost the contest: they were high.||marijuana stoned weed performance singing
4|23|The other Scarecrow and Mrs. King|Brian Griffin|Brian watches Amanda King work with the straw man from Oz, whom drug dealers have pulled apart and scattered around the room.|Scarecrow and Mrs. King|kate jackson wizard oz straw spy
4|24|Meg at the mall|Meg Griffin|Meg refuses to babysit Stewie, citing the social life she claims to have.||shopping friends lonely busy excuse
4|24|Peter's rat farm|Peter Griffin|Peter expects his novel to earn more than the rats he used to raise in the basement.||rodents business breeding vermin money
4|24|Computer speech function|Stewie Griffin|Tumbling on Chris amuses Stewie more than making his computer talk.||typing robot voice crude mac
4|24|Peter's erotic title montage|Peter Griffin|Peter dreams up names for the steamy bestsellers he might write.||books author covers parody naughty
4|24|Julia Roberts loves herself|Peter Griffin|Peter says Carter will adore their home more than the show's version of Julia Roberts adores herself.|Julia Roberts|actress vain mirror smile ego
4|24|The Tracey Ullman Show sketches|Peter Griffin|Peter says the Griffins survived worse, back when they were crude shorts on The Tracey Ullman Show.|The Tracey Ullman Show; The Simpsons|early animation origin eighties drawings
4|24|Renée Zellweger's scrunch face|Peter Griffin|Peter tells Carter a movie line only makes Renée Zellweger's squinty expression more rewarding.|Renée Zellweger|theater ticket actress squint waiting
4|24|The Naughty Flapper Girl|Peter Griffin|A coin-operated booth at the adult store shows Peter an antique film about women's voting rights in the time of William Howard Taft.|William Howard Taft|peep show silent film suffrage vote booth
4|24|Blind Justice|Peter Griffin|In a DVD scene, Peter and Brian watch a blind detective dash out of the police station on a case and run straight into a wall.|Blind Justice|blind cop detective wall dvd deleted
4|24|The thinking grenade|Peter Griffin|Peter concentrates better when he handles live grenades, which he then throws through the nearest window.||grenades think window explosion idea
4|25|Moby Dick visits|Peter Griffin|Peter likes having company over, aside from the time the great white whale dropped by.|Moby-Dick|guest melville ahab house ocean
4|25|Peter and the Proclaimers|Stewie Griffin|Stewie says Jasper will blend in with the Griffins just as Peter did with the Scottish duo.|The Proclaimers|500 miles walking twins glasses
4|25|Chris does mushrooms|Chris Griffin|A date with Alyssa excites Chris more than his experience with mushrooms.||hallucination drugs trip psychedelic
4|25|Clueless Popeye|Lois Griffin|Lois says Peter misses the obvious even more than Popeye the sailor does.|Popeye|spinach forearms olive oyl doctor
4|25|Noah's ark|Brian Griffin|Brian retells the story of Noah and his boatload of animals.|Noah's Ark|flood bible pairs rain species
4|25|Stewie misses the parade|Stewie Griffin|Stewie laments the day a grand parade went by without him.||floats marching band regret street
4|25|Brian in West Quahog|Brian Griffin|Brian admits to shameful acts in West Quahog, like trying to make sense of Sex and the City.|Sex and the City|gay neighborhood hbo carrie watching
4|25|Brainwashed like Elizabeth Smart|Lois Griffin|Lois realizes her parents shaped her views and compares herself to kidnapping survivor Elizabeth Smart.|Elizabeth Smart|abduction utah news prejudice
4|25|Peter saves Luke Skywalker|Peter Griffin|Peter claims to be cool under pressure, having once rescued Luke Skywalker.|Star Wars|tauntaun hoth lightsaber jedi rebel
4|26|Statler and Waldorf|Lois Griffin|Lois has more faith in Peter's home theater than in his balcony, home to the Muppet hecklers.|The Muppet Show|old men critics construction puppets
4|26|Gay mailbox|Peter Griffin|Peter claims the building supply store stocks everything, right down to a gay mailbox.||hardware home improvement flamboyant letters
4|26|Speaking braille|Peter Griffin|Peter was last this thrilled when he learned to talk in braille.||blind language bumps dots reading
4|26|Stewie on Jackass|Stewie Griffin|Stewie escapes to a happy place where he is a daredevil on Jackass.|Jackass|johnny knoxville stunt mtv pain
4|26|Bob Costas in the tub|Peter Griffin|Peter finds the seance odder than bath time with sportscaster Bob Costas.|Bob Costas|bathtub announcer olympics nbc
4|26|Hunting with Dick Cheney|Peter Griffin|Peter says reentering the house is as risky as a hunting trip with Dick Cheney.|Dick Cheney hunting accident|vice president shotgun quail shot
4|26|The incomplete three-way|Peter Griffin|An accidental grab by Brian is more awkward for Peter than a threesome missing its woman.||men uncomfortable bed waiting absent
4|26|Carrot Top's lost luggage|Chris Griffin|Chris remembers when an airline misplaced the bags of prop comic Carrot Top.|Carrot Top|suitcase airport redhead props comedian
4|26|Nobody young watches JAG|Peter Griffin|On Peter's television, Sarah MacKenzie stops mid-speech to ask whether anyone watches the show, and Harm says older people keep it on for company.|JAG|navy lawyer elderly viewers noise cancelled
4|26|Rocky versus a Martian||The movie playing at Joe's house is a sixth "Rocky" film in which the champ challenges a Martian to a bout on Mars.|Rocky|boxing mars alien sequel space
4|26|The forgotten SNL cast|Stewie Griffin|A DVD cutaway recreates the show's sixth season opening, naming Denny Dillon, Gail Matthius, Ann Risley, and other little-remembered performers.|Saturday Night Live|1980 season six opening credits forgotten
4|26|Fast Talking High Trousers||Peter and Lois watch a black-and-white show sending up 1940s movies, full of rapid patter and very high waistbands.|1940s films|old movie pants fast talk radio
4|27|Tony Danza's breath|Peter Griffin|Peter's oxygen is swapped for a tank of Tony Danza's breath, and Judith Light apparently got his.|Who's the Boss?; Judith Light; Tony Danza|sitcom air scuba mix-up
4|28|Stewie's foray into politics|Stewie Griffin|Stewie mentions a short-lived attempt at a political career.||campaign election candidate debate vote
4|28|The summer in India|Peter Griffin|Stewie decides swimming lessons are no worse than the summer he passed in India.||hindu travel heat asia vacation
4|28|Edited Prince of Tides|Peter Griffin, Lackluster Video clerk|Peter argues with a Lackluster Video clerk who says the store cuts scenes from The Prince of Tides.|The Prince of Tides; Blockbuster Video|rental censorship streisand nolte
4|28|Peter hosts Family Feud|Peter Griffin|Peter longs to be on TV again, having once walked away from hosting Family Feud.|Family Feud|richard dawson game show survey kissing
4|28|Gandhi was brave|Stewie Griffin|Stewie scoffs that Brad is not brave and holds up Mahatma Gandhi as the real thing.|Mahatma Gandhi|india peaceful comedian courage
4|28|Casper the Friendly Ghost|Stewie Griffin|Stewie plans to beat Brad in the water as easily as he dealt with another boy, now Casper.|Casper the Friendly Ghost|drowned pool cartoon spirit
4|28|Peter replaced on Roseanne|Lois Griffin|Lois argues that swapping Peter out of the cast of Roseanne was a mistake.|Roseanne|sitcom recast husband actor tv
4|28|Detective Scrotes|Stewie Griffin|Stewie jokes that a freshly shaved part of him could pass for Michael Chiklis's brother.|Michael Chiklis|bald cop shaving lookalike the shield
4|28|I Have Confidence|Stewie Griffin|Stewie makes up his mind about what he wants, in a bit titled after the Sound of Music song.|The Sound of Music|musical singing maria julie andrews
4|28|Disturbing Bugs Bunny cartoon|Brian Griffin|Brian finds Stewie's behavior more unsettling than a certain Bugs Bunny cartoon he once watched.|Bugs Bunny|looney tunes rabbit elmer fudd
4|28|Stormtroopers grind Peter's gears|Peter Griffin|Peter gripes about failing to find the droids he wants, and two Stormtroopers share his frustration.|Star Wars|news segment rant robots empire
4|28|Keeping Lara Flynn Boyle warm|Peter Griffin|Peter calls the TV station his best gig since serving as Lara Flynn Boyle's nighttime heat source.|Lara Flynn Boyle|actress thin job bed cold
4|28|Ella Fitzgerald Griffin|Peter Griffin|One branch of the Griffin family tree belongs to Peter's musical-sounding great aunt.|Ella Fitzgerald|jazz singer ancestor glass voice
4|28|Stewie and Steve Bartman|Stewie Griffin|Stewie admits that faking good behavior isn't his worst deed, which brings up the Steve Bartman affair.|Steve Bartman|chicago cubs baseball foul ball fan
4|28|Sexy party, third edition|Peter Griffin|Another sexy party gets underway in this return of the running gag.||dancing music recurring celebration
4|28|Stu Griffin|Stewie Griffin|Stewie longs for somebody else in the world who is exactly like him.||lookalike adult future double grown
4|28|Roger Moore|Stewie Griffin|Stewie is relieved his drinking spree left no lasting damage, leading to a Roger Moore gag.|Roger Moore|james bond actor drunk hangover alcohol
4|28|Pushing the creative envelope|Peter Griffin|Peter looks back on the time he moved into directing.||filmmaker movies career hiatus
4|28|The episode that went too far|Peter Griffin|Peter names one episode, about improper family relations, that he believes crossed the line.||taboo controversial offensive show
4|28|Peter's part-time jobs|Peter Griffin|Peter runs through his side gigs, among them Disneyland employee, fireman, and astronaut.|Disneyland|montage work theme park space firefighter
4|28|Lois's dark period|Lois Griffin|Lois revisits a rough stretch of her life that included an arrest and work as a stripper.||montage police jail club downfall
4|28|Brian in the Iditarod|Brian Griffin|Brian talks about the time he raced in Alaska's famous sled dog contest.|Iditarod|snow mushing competition alaskan
4|28|Brian meets the fans|Brian Griffin|Brian reports that he used some of his time off to visit with his admirers.||autograph hiatus convention public
4|28|Chris on The West Wing|Chris Griffin|Chris brings up his guest spot on the White House drama The West Wing.|The West Wing|president acting nbc cameo
4|28|Meg entertains the troops|Meg Griffin|Meg says she passed some of her time performing for the military.||soldiers uso army stage show
4|28|Stewie's talk show circuit|Stewie Griffin|Stewie makes the rounds as a guest with David Letterman, on Inside the Actors Studio, and on The View.|Late Show with David Letterman / Inside the Actors Studio / The View|interview james lipton montage celebrity
4|29|T. rex salesman|Peter Griffin|Peter cautions a Circuit Shack clerk against tricks, remembering the salesman who unloaded a Tyrannosaurus rex on him.||dinosaur electronics store scam tivo
4|29|Jew Man Group|Peter Griffin|Peter recalls a Las Vegas trip where he and Lois caught a Jewish twist on a famous stage act.|Blue Man Group|show performers theater parody drums
4|29|Stewie in 90210|Stewie Griffin|Stewie imagines blending in with the Beverly Hills, 90210 teens, including the one who looks too old.|Beverly Hills, 90210|high school drama andrea zuckerman
4|29|Wacky Waving Inflatable Arm-Flailing Tubeman|Peter Griffin|Peter complains the kids irritate him more than TV announcers, setting up a tube man commercial.||al harrington warehouse ad sale dancing
4|29|Peter on Today with Katie Couric|Stewie Griffin|Stewie cites Peter's appearance on the Today show as proof that the man is an idiot.|Today / Katie Couric|morning interview host nbc
4|29|Meg on The Last Crusade|Peter Griffin|Peter brings up the time he took Meg along on an Indiana Jones style quest.|Indiana Jones and the Last Crusade|grail adventure temple movie
4|29|Robot Brian and Stewie|Stewie Griffin|Stewie assures Brian that nobody will miss them, since robot versions are standing in at home.||replacements decoys androids duplicates
4|29|Quark Griffin|Stewie Griffin|Stewie ranks the thought of Lois and Peter together as grosser than his cousin Quark Griffin.||relative family alien disgusting
4|29|Conjoined twins|Brian Griffin|Brian promises to stay by Stewie's side, just as when the two were conjoined twins.||attached siamese joined together loyalty
4|29|Horses are terrible people|Peter Griffin|Peter reassures Lois that sending the kids away doesn't make them bad, unlike horses.||animals guilt parents comparison
4|29|ThunderCats roommates|Stewie Griffin|Stewie hopes for wacky television roommates and pictures the cast of ThunderCats.|ThunderCats|cartoon lion-o cheetara 80s apartment
4|29|Fruit stands in chase scenes|Stewie Griffin|Stewie questions why every chase seems to run into a fruit stand.||action movie cliche car crash cart
4|30|Jesus' exaggerated abilities|Stu Griffin|Stu claims that the stories about Jesus' powers were blown out of proportion.||miracles bible magic religion
4|30|House full of idiots|Stewie Griffin|Stewie is happy to escape the fools he shares a home with.||family dumb griffins leaving
4|30|TV in your head|Stewie Griffin|Stewie asks about the futuristic gadgets he had been promised, such as a television inside the head.||technology implant invention tomorrow
4|30|Unfreezing Walt Disney|Stewie Griffin, Stu Griffin|Stewie asks whether Walt Disney was ever thawed out, and Stu confirms that he was.|Walt Disney|cryogenic frozen legend future
4|30|Wonder Woman|Stewie Griffin|Stewie boasts of feeling as invincible as Superman, which leads to a Wonder Woman gag.|Wonder Woman|superhero dc lasso bracelets
4|30|Desert island with Bono|Peter Griffin|Marooned with Bono on an island is Peter's idea of a trip far worse than Sonoma.|Bono|u2 singer castaway stranded wine
4|30|President Douchebag|Stu Griffin|Stu gives a history lesson on how a man named Douchebag ended up in the White House.||election politics name future
4|30|Rupert's leg injury|Stewie Griffin|Stewie thinks back to the incident that damaged his teddy bear Rupert's leg.||stuffed toy hurt torn flashback
4|30|Working returns|Stu Griffin|Stu describes the misery of being stuck on the returns counter every Tuesday.||store retail customer service job
4|30|The stork|Stewie Griffin|Stewie's entire grasp of reproduction comes from the old myth about babies being delivered.||bird birth pregnancy facts bundle
4|30|Brian in Heaven|Lois Griffin|Lois takes comfort in the idea that Brian has gone on to a better place.||dead dog afterlife clouds angel
4|30|Directing Terms of Endearment|Stewie Griffin|Peter was the original director of Terms of Endearment until he got fired, as Stewie notes.|Terms of Endearment|film set hospital scene shirley maclaine
4|30|Unappreciated gift|Stewie Griffin|Stewie says improving Stu's life is just the latest of his presents to go without thanks.||present ungrateful gratitude giving
4|30|Stewie's airport job|Stewie Griffin|Stewie argues that finding work is easy, since even he landed a spot at an airport.|Jonny Quest|runway plane signal cartoon hanna-barbera
4|30|College fund catapult|Lois Griffin|Lois recalls Peter blowing Meg's college savings on a medieval catapult.||siege weapon wasted tuition spending
5|1|Peter's college exam|Peter Griffin|Peter thinks back to his college days, the last time he had any sort of exam.||doctor physical test student school
5|1|Hawaii with Rupert|Stewie Griffin|Stewie promises Rupert the Hawaiian getaway they have both been dreaming about.||teddy bear vacation island beach
5|1|Swamp injustice|Peter Griffin|Peter complains that wrongdoing goes unpunished too often, pointing to the Louisiana swamps.||bayou crime legal lawsuit
5|1|Learning Spanish from Sábado Gigante|Stewie Griffin|Stewie dozes off in front of Sábado Gigante and picks up Spanish.|Sábado Gigante|univision variety show sleeping language
5|1|The Second Coming|Peter Griffin|Peter is nearly as excited for his court date as he is for the return of Jesus.||christ religion trial lawsuit
5|1|Dr. Jekyll and Mr. Sulu|Brian Griffin|Brian observes that Stewie seems transformed, prompting a Jekyll and Hyde riff with Star Trek's Sulu.|Strange Case of Dr Jekyll and Mr Hyde / Star Trek|george takei potion personality change
5|1|Testifying against Michael Jackson|Stewie Griffin|Stewie warns Lois that he will take the stand against her, as he did against Michael Jackson.|Michael Jackson|trial court witness singer
5|1|Robin: Boy Wonder||The Griffins watch a show in which Robin reaches a car teetering over a ravine. He has no powers, and his phone has no signal.|Batman|sidekick cliff car cell phone reception
5|2|Peter watches The Ring tape|1|Peter would sooner sit through the cursed videotape from The Ring than attend the air show.|The Ring|horror movie vhs samara well
5|2|Picking people out of a crowd|Peter Griffin|Peter brags about his knack for spotting individuals in a crowd.||finding identify talent faces
5|2|Peanuts reunion|Peter Griffin|Peter likens the jolt of his mother's surprise news to a reunion of the Peanuts gang.|Peanuts|charlie brown snoopy lucy grown up
5|2|Tim McCarver on the radio|Brian Griffin|Brian concedes that Stewie would make a better broadcaster than sportscaster Tim McCarver.|Tim McCarver|baseball announcer commentator host
5|2|Charlotte's Web with Tourette's|Lois Griffin|Lois compares assisting Thelma to the struggles of a Charlotte's Web spider with Tourette syndrome.|Charlotte's Web|pig wilbur barn swearing words
5|2|Bladder control commercial|Thelma Griffin|Thelma sets off a spoof of ads for bladder control products.||incontinence medicine elderly grandma montage
5|2|Nosy waiter|Peter Griffin|Peter tells Lois she pries as much as a waiter who once served them.||restaurant meddling server questions
5|2|What the grandkids think|Peter Griffin|Peter wonders how the grandchildren feel about Thelma dating Tom Tucker, which reveals Stewie's thoughts.||imagination grandma anchorman romance
5|2|Three Wishes|Tom Tucker|Tom promises Thelma more joy than the wish-granting show Three Wishes ever gave a child.|Three Wishes|amy grant reality tv charity
5|2|Dwarf among midgets|Brian Griffin|Brian says his hit show makes him feel as important as someone slightly taller than his peers.||height little person radio success
5|2|Darth Vader, meter maid|Peter Griffin|Peter insists his family drama is no weirder than Darth Vader's stint writing parking tickets.|Star Wars|sith traffic cop car job
5|2|Stewie's Butterfinger ads|Brian Griffin|Brian feels like a sellout, comparing himself to Stewie shilling for a candy bar.|Butterfinger|commercial bart simpson chocolate endorsement
5|2|What happened to the Peanuts gang|Peter Griffin|A grown Charlie Brown attends a reunion as a drug dealer and admits what he sold Snoopy, hinting that the dog and Woodstock are dead.|Peanuts|snoopy woodstock charlie brown punk drugs reunion
5|2|RoundTable||A television talk show gathers only guests with thick, froggy voices, namely Ray Romano, Harold Ramis, Al Michaels, and Kermit the Frog.|Kermit the Frog|panel talk show voices ray romano ramis
5|3|Red Dawn: The Musical|Peter Griffin|Peter says guy time hasn't been this fun since he appeared in a Broadway version of Red Dawn.|Red Dawn|stage singing wolverines soviet invasion
5|3|Iceman's commute|Peter Griffin|Peter tells Meg that people always find a way to travel, using the X-Men's Iceman as proof.|X-Men|superhero ice slide marvel transportation car
5|3|Who buys a Hummer|Brian Griffin|Brian speculates about the kind of jerk who would drive a Hummer.|Hummer|suv truck gas guzzler driver
5|3|Basic cable|Peter Griffin|Peter accuses Meg of spoiling his good time the same way basic cable does.||television censored edited channel
5|3|Peter's favor with Yogi Bear|Peter Griffin|Peter says an impounded tank is hardly his worst act, recalling a favor for a park ranger.|Yogi Bear|jellystone boo-boo cartoon ranger smith
5|3|Petted too hard at Kmart|Stewie Griffin|Stewie traces Brian's hatred of big stores to an overly rough petting outside a Kmart.|Kmart|kid shopping retail dog of mice men
5|3|Roving gang of Tom Brokaws|Peter Griffin|Peter calls Superstore USA the town's biggest disaster since a wandering pack of Tom Brokaws.|Tom Brokaw|news anchor street gang nbc
5|3|Easter at Richard Gere's house|Peter Griffin|Peter says being out of a brewery job is worse than spending Easter with Richard Gere.|Richard Gere|holiday actor bunny rumor
5|3|The Electric Company|Diane Simmons|Diane's words on the news set off the theme from The Electric Company.|The Electric Company|pbs children 70s educational blackout
5|3|Superstore USA paper route|Chris Griffin|Chris is out of work once Superstore USA starts running a newspaper route of its own.||delivery boy bike walmart competition
5|3|Get the sensation|Peter Griffin|Peter says the store's cool air makes him feel as though he's on a mountain peak.|York Peppermint Pattie|commercial candy cold breeze
5|3|Peter takes the SATs|Peter Griffin|Peter says his new job is going better for him than the SATs did.||college test exam school score
5|3|Herpes from a toilet seat|Lois Griffin|Lois declares the hot weather more miserable than catching herpes from a toilet seat.||bathroom std infection excuse
5|3|The Even Couple||Lois and Peter take the tank to a drive-in to see a Neil Simon film in which Jeff Daniels and Bill Pullman are too much alike.|The Odd Couple|drive-in neil simon roommates daniels pullman
5|4|Mickey Rooney saves his country|Peter Griffin|Peter tells Lois that Chris might serve the nation the way Mickey Rooney did.|Mickey Rooney|army actor war military
5|4|National distraction|Peter Griffin|Peter observes that a missing white girl can pull the whole country's attention away.||news media coverage disappearance
5|4|Peter visits Dr. Katz|Brian Griffin|Brian warns that enlisting would land kids in therapy, just like Peter with Dr. Katz.|Dr. Katz, Professional Therapist|squiggly animation comedy central psychiatrist
5|4|Peter the horse whisperer|Peter Griffin|Peter says Chris should discover his own talent, as he did when he whispered to horses.|The Horse Whisperer|ranch animal trainer robert redford
5|4|Chris as Muddy Waters|Chris Griffin|Chris thinks he has what it takes to be a music star like Muddy Waters.|Muddy Waters|blues guitar singer bathroom
5|4|The Wizard of Oz grants wishes|Stewie Griffin|Stewie predicts Brian will do as well with the recruiter as the Wizard did at granting wishes.|The Wizard of Oz|dorothy scarecrow tin man lion
5|4|Zinédine Zidane's telegram|Stewie Griffin|Stewie says Brian's beating must hurt more than a birthday telegram delivered by Zinédine Zidane.|Zinédine Zidane|headbutt soccer world cup france
5|4|Gregory Peck's kids|Peter Griffin|Peter notes that children are hard to manage and offers Gregory Peck's as an example.|Gregory Peck|actor atticus finch boys from brazil
5|4|No clip available|Stewie Griffin|Stewie expects a cutaway about Peter confronting a hockey coach and is surprised when none plays.||meta missing fourth wall joke
5|4|Peter covers up his gas|Lois Griffin|Lois compares Chris's conduct to Peter faking coughs to mask his farts.||hide noise smell bathroom humor
5|4|Minnie Driver's head|Stewie Griffin|Stewie calls Brian's obstacle course finish more impressive than squeezing Minnie Driver's head into the frame.|Minnie Driver|actress big face army training
5|4|Democracy kicks in|Soldier|A soldier declares that democracy has just taken effect in Iraq, and a montage follows.||war celebration freedom middle east
5|4|Vision of democracy|Stewie Griffin|Stewie credits a single man with having foreseen democracy arriving in Iraq.||dream prophet war president
5|4|Riddle for the guard|Peter Griffin|Peter keeps a guard occupied by posing a riddle.||puzzle brainteaser distraction sneak army base
5|5|Hole in the Bottom of the Sea|Stewie Griffin|Stewie bristles at being treated like the slow retirees he sings for each Thursday.|There's a Hole in the Bottom of the Sea|song elderly nursing home folk
5|5|New hiding place|Peter Griffin|Peter is as glad to have his fingers back as he was to find a fresh spot for his dirty magazines.||stash secret adult reattached
5|5|Partying with the Lord of Darkness|Peter Griffin|Peter ranks this night out above the one spent with the big-horned villain from Legend.|Legend|tim curry devil demon 80s fantasy
5|5|Boston-area book report|Stewie Griffin|Stewie calls Jillian dimmer than a book report given by a Boston-area student.||accent massachusetts classroom dumb
5|5|Buzz Killington|Peter Griffin|Peter tells Lois she spoils the mood even more than Buzz Killington does.||victorian top hat party boring gentleman
5|5|When two people are alone|Brian Griffin|Brian informs Stewie that he has no idea how couples behave in private.||dating romance girlfriend intimate
5|5|Our American Cousin reviews|Brian Griffin|Brian expects dumping Jillian to be rougher than the notices for Our American Cousin.|Our American Cousin|lincoln ford's theatre play critics
5|5|Danny DeVito and Rhea Perlman|Peter Griffin|Peter always knew Lois would warm to him, just like Rhea Perlman and Danny DeVito.|Danny DeVito / Rhea Perlman|couple short actors marriage taxi cheers
5|6|Confused like Michael Jackson|Lois Griffin|Lois warns that skipping sex education will leave kids as mixed up as Michael Jackson.|Michael Jackson|singer school class health
5|6|Money matters|Peter Griffin|Peter believes he can handle sex ed because he once lectured addicts on finances.||teaching drugs budget seminar
5|6|Missed opportunities and Tetris|Peter Griffin|Peter says too many chances have already slipped past him, with a Tetris gag to match.|Tetris|video game blocks puzzle regret
5|6|Liam Neeson, American cowboy|Peter Griffin|Peter says kids without his wisdom are as doomed as Liam Neeson attempting a cowboy role.|Liam Neeson|western irish accent actor
5|6|Knight Rider segue|Lois Griffin|Lois delivers a line that slides straight into Knight Rider.|Knight Rider|kitt car hasselhoff 80s intro
5|6|Picasso the visionary|Meg Griffin|Meg praises Jerry Kirkwood as a man of vision on par with Pablo Picasso.|Pablo Picasso|painter cubism art portrait
5|6|Britney Spears' dietitian|Stewie Griffin|Stewie figures the Tooth Fairy made less noise than Britney Spears' dietitian.|Britney Spears|pop singer food nutrition weight
5|6|The unused turn signal|Peter Griffin|Peter swears to stay as untouched as a certain driver's turn signal, a joke built on a stereotype.||car blinker abstinence driving
5|6|Geri on The Facts of Life|Stewie Griffin|Stewie prepares to battle the Tooth Fairy, using Geri's struggle with comedy on The Facts of Life as his model.|The Facts of Life|geri jewell sitcom 80s comedian
5|6|Mel Gibson's apology|Peter Griffin|Peter promises a sex ed talk more convincing than Mel Gibson saying sorry.|Mel Gibson|actor scandal public statement sincere
5|6|Harry Houdini|Brian Griffin|Brian says the Tooth Fairy is pure illusion, in the same class as Harry Houdini.|Harry Houdini|magician escape artist trick magic
5|6|What happened to Jillian's tooth|Stewie Griffin, Brian Griffin|Stewie and Brian try to work out where Jillian's missing tooth went.|Tooth Fairy|dental girlfriend pillow mystery
5|7|Luke and the rebel pilot|Stewie Griffin|Stewie plans to embarrass Olivia more thoroughly than Luke Skywalker embarrassed a fellow rebel pilot.|Star Wars|briefing death star x-wing womp rats
5|7|Sandra Oh|Lois Griffin|Lois holds a debt over Peter for humiliating her when Sandra Oh was present.|Sandra Oh|grey's anatomy sideways actress awkward
5|7|Fouad learns sarcasm|Peter Griffin|Peter credits a foreign coworker at the brewery with improving his understanding of sarcasm.||immigrant laughing funny accent work
5|7|Sounds of the 80's|Brian Griffin, Stewie Griffin|Brian and Stewie pitch compilation albums of 1980s answering machines and studio audiences.||commercial infomercial cd laugh track
5|7|Chester Cheetah|Stewie Griffin|Stewie thinks he has more cool than the cartoon cheetah who sells snacks.|Cheetos / Chester Cheetah|mascot orange chips ad
5|7|The original Pretty Woman|Peter Griffin|Peter claims a film background because he was first cast as the lead in Pretty Woman.|Pretty Woman|julia roberts richard gere necklace
5|7|Q*bert's roommate|Stewie Griffin|Stewie found sharing a place with Q*bert easier than being Olivia's husband.|Q*bert|arcade video game pyramid cursing
5|8|Cockney pickpockets|Peter Griffin|With no police around, Peter recruits a crew of charming cockney thieves.|Oliver Twist|orphans fagin london dodger stealing
5|8|Meg's backup date|Meg Griffin|Meg's fallback date turns her down because his little brother's funeral falls during the dance.||rejected prom school excuse
5|8|Deep-sea training|Peter Griffin|Peter hopes police academy goes more smoothly than his training for deep-sea diving.||underwater ocean cop suit pressure
5|8|Something, Something, Something, Dark Side|Stewie Griffin|Stewie compares juicy news about Meg and Brian to the Emperor discovering how to write Star Wars dialogue.|Star Wars|palpatine sith vader speech formula
5|8|Locked in her room|Lois Griffin|Lois wonders how Meg fills her time behind a closed bedroom door.||teenager alone daughter private
5|8|Bubble gum from the garbage|Lois Griffin|Lois says Brian's trouble with Meg beats the time he ate gum out of the trash.||dog chewing stomach sick
5|9|Peter's anvil|Peter Griffin|Peter gets nostalgic about all the good times he shared with his anvil.||heavy metal drop yard sale fun
5|9|Funeral for a friend|Stewie Griffin|Stewie admits that funerals are more than he can bear.||burial mourning death grief coffin
5|9|My Black Son|Peter Griffin|Peter dreams up a sitcom that plays out entirely in his own mind.||tv family theme song imaginary
5|9|Sharon Stone|Stewie Griffin|Stewie calls Brian's deed more horrible than a night with Sharon Stone.|Sharon Stone|basic instinct actress bed
5|9|Left behind after the Rapture|Stewie Griffin|Without Rupert, Stewie foresees the isolation awaiting Pat Robertson and Jerry Falwell once the Rapture has come and gone.|Pat Robertson / Jerry Falwell|televangelist preachers heaven religion
5|9|Billy Dee Williams|Peter Griffin|Peter pays Meg a compliment, calling her as cool as the flip side of a pillow.|Billy Dee Williams|smooth lando actor bed
5|9|Watching Lost in Translation|Peter Griffin|A movie outing with Cleveland and Quagmire to see Lost in Translation falls short of Peter's day with Meg.|Lost in Translation|bill murray tokyo theater bored
5|10|Behind Robert Loggia at the airport|Peter Griffin|Peter says organizing kids' parties is worse than being in line behind Robert Loggia.|Robert Loggia|spelling name counter gravelly actor
5|10|Lois fakes it|Lois Griffin|Lois tells Peter how she faked her way through Meg's previous birthday.||party pretending daughter age
5|10|Asian Santa|Stewie Griffin|Stewie remembers feeling shortchanged by an Asian mall Santa.||christmas presents claus shopping
5|10|Pet cemetery|Peter Griffin|Peter weighs laying his father Francis to rest among the buried pets.|Pet Sematary|grave dead stephen king burial
5|10|Mother Teresa overdoses|Stewie Griffin|Stewie claims his worst fright since a dark gag about Mother Teresa collapsing in his car.|Mother Teresa|nun drugs panic scared
5|10|Peter's buried memory|Peter Griffin|Peter suddenly recalls Francis admitting that he was not his dad.||repressed flashback childhood hypnosis father
5|10|Lois's rampage|Stewie Griffin|Stewie tells Rupert all about Lois's violent outburst.||teddy bear angry mother attack
5|10|Stewie wants another rush|Stewie Griffin|Stewie finds he enjoys being roughed up by Lois and hopes for a repeat.||spanking punishment thrill mother
5|10|Bony-fingered nun|Villager|A McSwiggan villager boasts that a poke in the chest from the boniest nun wouldn't bother you.||ireland irish village drinking catholic
5|10|Ben Affleck prepares for a role|Peter Griffin|Peter vows to train for his drinking contest as hard as Ben Affleck prepares to act.|Ben Affleck|actor mirror rehearsal ireland
5|10|Halfway through Failure to Launch|Peter Griffin|Peter proves his toughness by noting he lasted through half of Failure to Launch.|Failure to Launch|matthew mcconaughey romantic comedy movie
5|10|Fifty years without a punch||Two men in Ireland square up and circle each other for half a century because neither will throw the first punch.||irish fight circling old men standoff fists
5|11|Britney Spears, bad parent|Stewie Griffin|Stewie rates Peter's parenting below the show's version of Britney Spears.|Britney Spears|mother baby pop singer sunburn
5|11|Peter's mogwai|Lois Griffin|Lois says sunburning Stewie was more careless than Peter giving his mogwai a late-night meal.|Gremlins|gizmo creature midnight food pet
5|11|Wisconsin nymphomaniac|Stewie Griffin|A tanned Stewie predicts more romantic success than an insatiable Wisconsin woman who lived upstairs.||neighbor accent apartment bronze
5|11|Turn of the Century Take on All Comers Griffin|Peter Griffin|Peter remembers an ancestor known for accepting any fight at the turn of the century.||boxer brawler old-timey boxing relative
5|11|Randy Fulcher|Peter Griffin|Peter thinks back on Randy Fulcher yanking down his pants.||bully school pantsed childhood humiliation
5|11|Dinner with Martin Landau|Stewie Griffin|Stewie finds Lois wiping him with spit even worse than dining with Martin Landau.|Martin Landau|actor meal restaurant saliva
5|11|Brokeback Mountain, the horses' view|Devon|Devon hands Brian a screenplay retelling Brokeback Mountain from the perspective of the horses.|Brokeback Mountain|cowboys script ranch tent
5|11|The Old Man and the Midget|Peter Griffin|Peter likens the bond between Chris and Kyle to a mismatched pair in a Hemingway-style title.|The Old Man and the Sea|friendship friends little person
5|11|Handmade electric razor|Peter Griffin|Peter confesses he's a poor builder and points to the electric razor he put together himself.||shaving invention homemade tool
5|11|Jim Henson's wait-and-see attitude|Stewie Griffin|Told to wait and see about possible cancer, Stewie cites Jim Henson as a cautionary tale.|Jim Henson|muppets kermit puppeteer illness doctor
5|11|Stewie's bucket list|Stewie Griffin, Brian Griffin|Fearing cancer, Stewie tackles life goals including a Chicago art museum, ballroom lessons, and a national commercial.|Ferris Bueller's Day Off|montage dying wishes dancing brian
5|11|Dick Cheney, Walmart greeter|Peter Griffin|Peter plans to push Randy Fulcher around the way Dick Cheney treated shoppers as a Walmart greeter.|Dick Cheney|vice president store rude bully
5|12|Peter at the comedy club|Peter Griffin|Peter prefers the Redneck Comedy Tour to his previous outing to see stand-up.|Blue Collar Comedy Tour|comedian heckler jokes audience
5|12|Half a fudgesicle in one bite|Stewie Griffin|Stewie expects Peter's redneck act to hurt more than gulping down half a fudgesicle.|Fudgsicle|ice cream brain freeze cold
5|12|Top Gun fantasy|Peter Griffin|Peter drifts off into a daydream that puts him in Top Gun.|Top Gun|jet fighter pilot maverick tom cruise
5|12|Crotch shot|Peter Griffin|Peter gives his word that he is finished living like a redneck.||truck groin hit country
5|12|Living with Marlee Matlin|Stewie Griffin|Stewie predicts Quagmire will be a worse housemate than Marlee Matlin was.|Marlee Matlin|deaf actress roommate noise
5|12|Prom Night Dumpster Baby|Peter Griffin|Peter refuses to toss Quagmire out like an abandoned newborn, cueing a dark musical number.||song singing trash dance
5|12|Joe's nurse|Joe Swanson|Quagmire gives home nursing a try, with Joe as his patient.||caretaker wheelchair medical job
5|12|Quagmire on the Enterprise|Glenn Quagmire|Quagmire looks back on a stint working aboard Star Trek's famous starship.|Star Trek|space crew kirk spock job
5|12|Moose on the interstate|Joe Swanson|Joe thinks Peter's scheme promises more headaches than a moose wandering into highway traffic.||animal road cars antlers danger
5|12|Hot chick with a bad laugh|Peter Griffin|Peter warns of turbulence ahead by comparing the flight to an attractive woman with an awful laugh.||date annoying plane beautiful
5|12|He's Quagmire, second round|Announcer|An announcer brings back the theme that celebrates Quagmire as the only man for the job.||song intro jingle womanizer
5|12|Peter Griffin's Champagne Dance Party|Stewie Griffin|Stewie pictures Peter hosting a bubbly television dance program, one of many shows he could do.|The Lawrence Welk Show|bubbles variety host music
5|12|Cosmos for Rednecks|Peter Griffin|On television, Carl Sagan's talk about the universe is overdubbed so that he seems to endorse what a stereotypical redneck viewer believes.|Cosmos: A Personal Voyage|carl sagan science dubbed edited space earth
5|13|Racist Sunflower|Peter Griffin|Peter wants the kids out of the house and away from a bigoted flower.||plant garden prejudice talking
5|13|Writers in Starbucks|Chris Griffin|Chris accuses Meg of being as phony as the authors who camp out at Starbucks.|Starbucks|coffee shop laptop screenplay pretentious
5|13|Joseph Merrick on Match.com|Stewie Griffin|Stewie finds Peter's tank top sadder than the Elephant Man trying online dating.|The Elephant Man / Match.com|deformed profile internet website
5|13|Conway Twitty, part one|Farmer|A farmer introduces country singer Conway Twitty for a musical interruption.|Conway Twitty|live performance clip song distraction
5|13|Dead bird gift|Lois Griffin|Lois finds Brian's lawn habits grosser than the lifeless bird he once gave her for Christmas.||dog present holiday gross
5|13|Stewie's drawing|Brian Griffin|Brian brings up how hurt Stewie was when Peter and Lois found fault with his artwork.||picture crayon fridge criticism art
5|13|Lorena Bobbitt marries The Thing|Lois Griffin|Lois calls herself the worst wife since Lorena Bobbitt wed the rocky member of the Fantastic Four.|Fantastic Four / Lorena Bobbitt|superhero stone knife marriage marvel
5|13|Peter's physical|Peter Griffin|Peter says his last medical checkup was the only other time he misread a person this badly.||doctor exam prostate hartman bill clinton
5|13|The first telephone|Lois Griffin|Lois expects better results from her scheme for Peter and her mother than the earliest phone delivered.|Alexander Graham Bell|inventor history call watson
5|13|Conway Twitty, part two|Alexander Graham Bell, Thomas Watson|Alexander Graham Bell needs a diversion while with Thomas Watson, so Conway Twitty takes over.|Conway Twitty|country singer music telephone inventor
5|13|Uma Thurman's eye wrangler|Peter Griffin|Peter recalls managing Uma Thurman's eyes during the making of Pulp Fiction.|Pulp Fiction / Uma Thurman|movie set tarantino actress crew
5|14|Mexican Super Friends|Peter Griffin|Peter ranks Mort as a worse freeloader than a Mexican version of the Super Friends.|Super Friends|superheroes justice league cartoon borrowing
5|14|Meg's towel habit|Stewie Griffin|Stewie calls Peter's backside even grosser than the way Meg dries off with a towel.||bathroom shower hygiene butt floss
5|14|Brian's old roommate|Brian Griffin|Brian remembers being less than thrilled with a former roommate as the O.J. Simpson verdict was announced.|O.J. Simpson trial|courtroom tv reaction apartment 1995
5|14|Patrick Stewart's vocal cords|Peter Griffin|Peter looks forward to funding a surgery that trades his vocal cords for Patrick Stewart's.|Patrick Stewart|voice swap picard british actor
5|14|Exploding cupcakes|Peter Griffin|Peter remembers his previous attempt at the food business, which featured volatile baked goods.||restaurant bakery blow up dessert
5|14|Liza Minnelli's Playboy shoot|Stewie Griffin|Stewie predicts Peter's restaurant will succeed about as well as Liza Minnelli posing for Playboy.|Liza Minnelli / Playboy|magazine photo cabaret failure
5|14|Violet Gray and Pig-Pen|Stewie Griffin|Stewie cites his business background, in a gag featuring two Peanuts characters.|Peanuts|charlie brown dirty job experience
5|14|M. Night Shyamalan's commercial|Peter Griffin|Peter hires M. Night Shyamalan to direct an ad for his restaurant.|M. Night Shyamalan|twist ending sixth sense director
5|14|Ben Stiller's life lesson|Peter Griffin|Peter expects a cop-filled restaurant to top the day Ben Stiller showed him how to be himself.|Ben Stiller|actor comedian advice police
5|14|M.C. Escher's rap video|Peter Griffin|Peter finds Joe's friends filling the restaurant stranger than a hip-hop video by M.C. Escher.|M.C. Escher / Relativity|stairs optical illusion artist music
5|14|The endless Maude theme||The Maude theme song will not stop, as the singers add one famous woman from history after another.|Maude|bea arthur sitcom opening long
5|14|Tyra Banks and the iguana||The host of America's Next Top Model gets so mad at a contestant that a giant iguana comes out of her mouth.|America's Next Top Model; Tyra Banks|lizard yelling fashion
5|15|Feeding the homeless|Peter Griffin|Peter gripes that playing the church organ is dull and recalls working to feed the homeless.||soup kitchen charity shelter volunteer
5|15|Stewie meets Jesus|Stewie Griffin|Stewie imagines how an encounter with Jesus would go.||christ religion church bible
5|15|Wasted Meg|Lois Griffin|Lois worries that the family lacks morals, and an intoxicated Meg makes her point.||drunk teenager party values
5|15|Gladiator mice|Peter Griffin|Peter is glad to resume his Sunday plans, which involve mice fighting like gladiators.|Gladiator|arena rodents battle roman
5|15|Imagination land|Peter Griffin|Peter proposes hiding in a make-believe land where burps and farts trade places.||fantasy world gas silly
5|15|Sneakers O'Toole|Brian Griffin|Brian compares finding religious tolerance in Texas to separating Sneakers O'Toole from his shoes.||footwear stubborn man feet
5|15|Stubborn as a mule|Brian Griffin|Brian says that Texans are as hardheaded as the proverbial animal.||donkey state farm refuse
5|15|Straight figure skater|Peter Griffin|Peter fears that being horseless in Texas will make him as conspicuous as a straight male figure skater.||ice skating competition stereotype olympics
5|15|WNBA|Brian Griffin|Brian ranks the state of Texas below women's professional basketball.|WNBA|sports league game dunk
5|15|Senior citizen adult film|Chris Griffin|Chris calls sneaking onto the Crawford Ranch kinkier than adult movies aimed at the elderly.||old people retirement bush texas
5|15|Canadian film festival|Peter Griffin|Peter had always assumed his end would come during a festival of Canadian movies.||cinema canada boring theater death
5|15|Now It's Just Getting Sad||An ad promotes a new sitcom for Julia Louis-Dreyfus, and even its title makes fun of the so-called Seinfeld curse.|Julia Louis-Dreyfus; Seinfeld|elaine commercial flop promo
5|16|Dragged off|Stewie Griffin|Stewie notes that other groups before the Griffins have been hauled away against their wishes.||captured forced taken kidnapped
5|16|Following the Braveheart speech|Stewie Griffin|Stewie boasts of his persuasive powers, having once spoken right after the Braveheart hero.|Braveheart|william wallace scottish battle mel gibson
5|16|John Footpenis|Lois Griffin|Lois argues that the founding fathers never intended bad schools, bringing one oddly named patriot to mind.|John Hancock / Declaration of Independence|colonial signature history america
5|16|Teaching Cleveland Jiffy Pop|Stewie Griffin|Stewie claims teaching skills because he showed Cleveland how to prepare Jiffy Pop.|Jiffy Pop|popcorn stove foil snack cooking
5|16|King Friday XIII|Stewie Griffin|Stewie imagines Morningwood Academy giving him more power than the puppet monarch King Friday XIII.|Mister Rogers' Neighborhood|make-believe pbs royal throne
5|16|Rocky at the meat plant|Chris Griffin|Chris compares his misery to the day he had to eject Rocky Balboa from the meat plant.|Rocky|boxer punching beef freezer stallone
5|16|Healthy as a horse|Carter Pewterschmidt|Carter promises that Skull and Bones membership will leave Chris as fit as a horse.|Skull and Bones|secret society yale animal vet
5|16|Butt-Scratchers|Peter Griffin|To help cover Chris's tuition, Peter hopes to return to hawking butt-scratchers.||stadium vendor yelling baseball job selling
5|16|Lois and Meg's night job|Lois Griffin|Lois tells Chris about the late shift that she and Meg have been working.||money evening employment mother daughter
5|16|Following fat people with a tuba|Stewie Griffin|Stewie describes a job trailing overweight pedestrians and providing tuba accompaniment.||music instrument walking oompah brass
5|16|How I Met Your Father||A twist on How I Met Your Mother has Ted and Barney, voiced by their real actors, end up kissing each other.|How I Met Your Mother|neil patrick harris josh radnor sitcom
5|17|The Price Is Right yodeler|Peter Griffin|Peter rates the family vacation above one spent with the mountain climber from The Price Is Right.|The Price Is Right|cliffhangers game show bob barker
5|17|Peter as Salieri|Stewie Griffin, Peter Griffin|Peter does his own take on the jealous composer Antonio Salieri.|Amadeus|mozart classical music piano envy
5|17|Free oil for Adam West|Mayor West|Mayor West discloses that the Quahog refinery supplies him with complimentary oil for his hair.|Adam West|grooming pollution corruption perk
5|17|Evil Monkey's new faith|Chris Griffin|Chris observes that the Evil Monkey mellowed after becoming a Jehovah's Witness.|Jehovah's Witnesses|closet pointing religion door pamphlet
5|17|Peter's cocaine daydream|Peter Griffin|Peter figures that with Lois as mayor, he could get away with using cocaine.||drugs politics power husband
5|17|Disney cows|Brian Griffin|Brian doubts that Lois can reach voters any better than Disney reaches its viewers.|Disney / Home on the Range|animated farm movie audience
5|17|The Legion of Doom's plot|Lois Griffin|Lois invents a terror threat by the Legion of Doom, unaware how near the truth she is.|Super Friends / Legion of Doom|villains lex luthor swamp election
5|17|Las Vegas prizefight|Stewie Griffin|Stewie says the price of Lois's purse exceeded what he spent on a Vegas boxing trip.||fight gambling expensive handbag
5|18|Mechanical bull|Peter Griffin|Peter says his last wild act was climbing onto a mechanical bull.|Urban Cowboy|bar rodeo riding country
5|18|Death stays near Mike Wallace|Death|Death explains that he prefers to remain close to newsman Mike Wallace.|Mike Wallace|60 minutes grim reaper old journalist
5|18|Raising hell|Peter Griffin|Peter pledges to cause more trouble than the villain of the horror film Hellraiser.|Hellraiser|pinhead monster nails party
5|18|Menstrual Ms. Pac-Man|Peter Griffin|Peter boasts about long hours spent on an odd variation of Ms. Pac-Man.|Ms. Pac-Man|arcade video game period 80s
5|18|Fat Lonely Women's Club|Peter Griffin|Peter's best time in ages dates back to accidentally walking into a club for lonely, overweight women.||meeting attention group dating
5|18|Why Tom Cruise runs|Peter Griffin|Peter finds Brian's explanation sillier than the theory about Tom Cruise sprinting through every film.|Tom Cruise|action movies chase actor running
5|18|Lieutenant Shiny Sides|Peter Griffin|Peter struggles to stay composed, as he did after losing his beloved goldfish.||pet fish death bowl grief mourning
5|18|The Jetsons|Brian Griffin|Brian corrects Peter about flying vegetable oil cars, which didn't exist under President George Bush.|The Jetsons|future cartoon al gore space family
5|18|Joe Piscopo's barbells|Peter Griffin|Peter calls this his biggest blunder since gifting Joe Piscopo a set of weights.|Joe Piscopo|snl comedian muscles bodybuilder workout
6|1|Watto's lightsaber|Obi-Wan Kenobi|Obi-Wan informs Luke that lightsabers are common around the neighborhood, even for the likes of Watto.|Star Wars|junk dealer alien tatooine herbert
6|2|The Gyllenhaal siblings|Meg Griffin|Meg pitches herself and Chris as a sibling act to rival the Gyllenhaals.|Maggie Gyllenhaal / Jake Gyllenhaal|actors family team movies
6|2|Stewie takes the paper route|Stewie Griffin|Stewie steps in to deliver newspapers on the route Chris used to have.||bike delivery money job customers
6|2|The founders' can-do spirit|Stewie Griffin|Stewie urges Brian to be like the founding fathers, whose Benjamin Franklin undercuts equality with a prejudiced exception.|Declaration of Independence|colonial history jefferson congress antisemitism
6|2|Meg's phone job|Meg Griffin|Meg finds employment as an operator on an adult telephone line.||call customer work awkward
6|2|Bucky LaGrange|Chris Griffin|Chris believes Meg was dealt a worse hand than a baseball player without arms.||sports athlete disabled bat pitcher
6|2|The movie with the endless title||A Lifetime movie warns women that men are terrible and will hurt them, and it takes a very long title to do it.|Lifetime|tv film channel women
6|3|Jack Black's last movie|Peter Griffin|Peter calls women at The Drunken Clam a greater catastrophe than Jack Black's latest film.|Jack Black|bar flop comedy actor
6|3|Cleveland hates cutaways|Cleveland Brown|Cleveland complains about shows that keep cutting away for pointless nonsense.||meta fourth wall self-referential irony
6|3|Colin Farrell|Stewie Griffin|Stewie tells Brian that even Colin Farrell has more value than he does.|Colin Farrell|irish actor insult useless
6|3|Head of the maids union|Joe Swanson|Joe feels less useful than Consuela, who leads the union for maids.||cleaning lady housekeeper lemon pledge
6|3|Bullfrogs in Ethiopia|Peter Griffin|Peter expects Joe's new legs to bring him more joy than an Ethiopian vacation brings bullfrogs.||flies africa animals happy
6|3|Joe's old wheelchair|Peter Griffin, Joe Swanson|Peter asks what became of Joe's wheelchair, and Joe explains that he donated it.||charity gift disabled walking
6|3|Jackée Harry's grocery shopper|Peter Griffin|Joe's exercise regimen wears Peter out more than fetching groceries for Jackée Harry ever did.|Jackée Harry|227 actress food supermarket tired
6|3|Pilate and Judas|Lois Griffin|Lois advises Peter to find a new soulmate, as Pontius Pilate did with Judas Iscariot.||bible jesus betrayal friends silver
6|3|Peter goes through puberty|Peter Griffin|Peter tells Joe that he's different now, just as Peter himself was after puberty.||voice adolescence teenager growing change
6|3|Taking out Hitler|Peter Griffin|Peter justifies injuring Joe again by likening it to getting rid of Hitler.|Adolf Hitler|nazi moral assassination wwii
6|4|Can't Slow Down|Peter Griffin|Peter says he discovered his true self by listening to a Lionel Richie album.|Lionel Richie / Can't Slow Down|music record 80s singer identity
6|4|Ringo writes a song|Brian Griffin|Brian says the cruise tickets are money thrown away, much like Ringo Starr's efforts at songwriting.|Ringo Starr / The Beatles|drummer john paul band fridge
6|4|Let down by The Lake House|Stewie Griffin|Stewie measures his current disappointment against how he felt after watching The Lake House.|The Lake House|keanu reeves sandra bullock mailbox romance
6|4|Water on guitar|Stewie Griffin|Stewie threatens to do to Lois what obnoxious amateurs have done to the guitar.||acoustic college singer party song
6|4|Peter's awkward dates|Peter Griffin|Peter lists some uncomfortable dates, including a cancer patient, a stick figure, and Bonnie Swanson.||montage widower dinner restaurant dating
6|4|Back-to-school shopping|Chris Griffin|Chris denies that Lois has vanished, since she just took him shopping for school.||clothes store denial missing mother
6|4|Meg in her room|Stewie Griffin|Stewie says that sounds from Meg's bedroom are reaching his ears.||noise listening wall private
6|4|Richer than Barbra Streisand|Peter Griffin|Flush with insurance money, Peter declares that his fortune beats Barbra Streisand's.|Barbra Streisand|wealthy singer cash life policy
6|4|Quagmire's stand-up routine|Glenn Quagmire|Quagmire shares the story of his time performing comedy on stage.||jokes microphone club comedian
6|4|Carnival with Rupert|Stewie Griffin|Stewie daydreams about spending a day at the carnival with his teddy bear.||fair rides romance montage fantasy
6|4|God's mistake|Peter Griffin, Joe Swanson|Peter says his murder arrest is an error, comparable to God creating Rosie O'Donnell.|Rosie O'Donnell|creation heaven comedian police wrong
6|4|Telegraph sex|Stewie Griffin|Stewie accuses Peter of finishing Lois off the way phones finished off romance by telegraph.||morse code operator old-timey western
6|4|Booger finger|Prosecutor, Chris Griffin|Chris takes the witness stand and describes his father's bad behavior.||court testimony trial nose picking
6|4|Pat Tillman|Prosecutor, Meg Griffin|Meg tells the court that her father killed a man during his army service.|Pat Tillman|football soldier trial testimony friendly fire
6|5|Cleveland in Heaven|Peter Griffin|After Stewie kills Cleveland, Peter comforts himself with the idea of a better place.||afterlife death clouds angels
6|5|Stewie on American Idol|Stewie Griffin|Stewie begins his bid for world conquest, claiming the fame American Idol denied him.|American Idol|singing audition simon cowell judges
6|5|Willem Dafoe under the bed|Stewie Griffin|Stewie recalls the time Willem Dafoe was lurking beneath his bed.|Willem Dafoe|monster scary night actor bedroom
6|5|Aladdin IV: Jafar May Need Glasses|Stewie Griffin|Stewie bans Disney's direct-to-DVD sequels, with a fourth Aladdin film as evidence.|Disney / Aladdin|genie villain vision optometrist video
6|5|Stewie outlaws sex|Stewie Griffin|As world ruler, Stewie passes a law against sex.||banned illegal dictator couples decree
6|5|Hilary Swank's milk|Stewie Griffin|Emperor Stewie issues a ridiculous decree naming Hilary Swank as the world's only milk supplier.|Hilary Swank|actress dairy dictator law
6|5|Apples at Peter|Stewie Griffin|Stewie orders the entire population to pelt Peter with apples.||fruit throwing dictator law punishment
6|6|Peter remembers 9/11|Peter Griffin|Peter swears that he recalls what happened on September 11.|September 11 attacks|patriotism memory flashback terrorism
6|6|Jewish adult film|Peter Griffin|Peter promises to keep Quahog free of illegal immigrants, comparing its cleanliness to a Jewish adult film.||movie parody clean couple
6|6|Peter the Pig|Peter Griffin|Peter says America needs immigrants the way his pig cousin needs another house.|The Three Little Pigs|big bad wolf fairy tale straw
6|6|Cartoon Pals|Peter Griffin|Peter announces a pause in the action for an act break.||commercial theme song animated intermission
6|6|Acting American at the airport|INS agent|An immigration agent informs Peter that he flunked at behaving like an American air traveler.||ins test security line citizenship
6|6|Realistic Dirty Dancing ending|Peter Griffin|Peter compares his immigration shock to a truer-to-life finish for Dirty Dancing.|Dirty Dancing|patrick swayze lift baby corner
6|6|Peter as a housekeeper|Peter Griffin|Peter thinks about cleaning homes for a living.||maid job hotel immigrant vacuum
6|6|Peter as a nanny|Peter Griffin|Peter thinks about looking after children for a living.||babysitter childcare job kids
6|6|Strip club on a Tuesday afternoon|Stewie Griffin|Stewie likens sharing quarters with the help to visiting a strip club during its slowest hours.||dancer empty depressing weekday
6|7|Autographed Dean Cain photo|Peter Griffin|Peter rescues a signed Dean Cain picture that predates what he calls the actor's desperate phase.|Dean Cain|superman lois and clark flood autograph
6|7|Andy Garcia's conjoined twin|Stewie Griffin|Stewie says Andy Garcia looked better with an attached twin than Meg looks now.|Andy Garcia|siamese actor ugly makeover
6|7|Peter's regrets about Meg|Peter Griffin|Peter feels guilty over how poorly he has treated Meg through the years.||daughter abuse mean father remorse
6|7|Abraham and Isaac|Peter Griffin|Peter believes he's an even poorer father than the biblical Abraham.|Book of Genesis|sacrifice son knife god mountain
6|7|Meg and the aliens|Peter Griffin|Peter swears off treating Meg as though she were from outer space.|Aliens|extraterrestrial sci-fi monster daughter
6|7|Richer than Bob Saget|Stewie Griffin|Stewie promises Brian that their coming wealth will top Bob Saget's.|Bob Saget|full house money comedian flipping
6|7|I'm Rich and You're Poor, But Let's Dance Together|Lois Griffin|Peter brings Meg to a movie about dancers from opposite sides of the tracks.|Step Up / Save the Last Dance|teen romance film theater class
6|7|Peter confronts Connie D'Amico|Meg Griffin|Meg can hardly believe that Peter took her side against Connie D'Amico.||school popular girl bully defend
6|7|The Flintstones see a marriage counselor|Peter Griffin|Peter fears Michael Milano might turn out as rotten a husband as Fred Flintstone.|The Flintstones|wilma bedrock therapy couple cartoon
6|7|Jodie Foster, bad man|Peter Griffin|Peter suspects Michael Milano of being a bad man and names Jodie Foster as another.|Jodie Foster|actress boyfriend gender suspicion
6|7|72 virgins in Heaven|Peter Griffin|Peter finds Meg and Michael a lovelier sight than the virgins awaiting a suicide bomber.||afterlife paradise terrorist martyr
6|7|Doggie Hell|Stewie Griffin|Stewie warns Brian that murder will earn him an eternity in Hell for dogs, where Satan scares them with a vacuum cleaner.||afterlife punishment devil vacuum
6|7|Conway Twitty, part three|Peter Griffin|Peter decides that Meg's wedding guests deserve entertainment and turns things over to Conway Twitty.|Conway Twitty|country singer music clip performance
6|8|Mr. Monopoly|Peter Griffin|Peter expects a mustache to bring him the Monopoly man's good life, minus the jail time.|Monopoly|board game rich prison top hat
6|8|Stewie's horse leg|Stewie Griffin|Stewie calls the mustache the ugliest growth in the house since a horse's leg.||mutant experiment limb facial hair
6|8|Buff hamster|Chris Griffin|Chris likes Peter's coming-of-age offer more than a muscular hamster he once received.||pet gym rodent strong gift
6|8|Will Smith's nice clean rap|Stewie Griffin|Stewie thinks he's more popular at the high school than Will Smith's family-friendly hip-hop.|Will Smith|fresh prince music lyrics no cursing
6|8|Helen Hunt's offer|Peter Griffin|Peter prefers free McBurgertown burgers to an advance he once got from Helen Hunt.|Helen Hunt|actress mad about you fast food
6|8|Old married couple|Stewie Griffin|Stewie tells Connie they'll soon be bickering like longtime spouses.||elderly husband wife arguing relationship
6|8|Robin Williams' jumping-off point|Peter Griffin|Peter says suing a burger chain is easier than feeding Robin Williams ideas to riff on.|Robin Williams|improv comedian impressions props stand-up
6|9|Foghorn Leghorn at KFC|Cleveland Brown|Cleveland swore off KFC because of how Colonel Sanders treated Foghorn Leghorn.|Looney Tunes / KFC|chicken rooster fried bucket
6|9|Peter's other family|Peter Griffin|Peter says there's a second family that values him just as he is.||secret wife kids double life
6|9|Peter loses his wallet|Peter Griffin|With his wallet gone, Peter can't pay for a haircut, a traffic ticket, or a movie rental.||montage money barber cop video store
6|9|Revenge on the pigeon|Peter Griffin|Peter swears vengeance, recalling how he got back at a bird that soiled his car.||poop windshield payback droppings
6|9|James Brady's cocktail party|Stewie Griffin|Stewie finds James Woods's visit more awkward than James Brady attending a cocktail party.|James Brady|reagan press secretary shooting guests
6|9|Fake thrill|Stewie Griffin|Stewie contrasts a celebrity father with the phony delight of bumping into an ex-girlfriend.||awkward street pretending happy breakup
6|9|Stewie's viral video reaction|Stewie Griffin|Stewie is furious after Brian shows him a notoriously gross internet video.|2 Girls 1 Cup|computer shock disgusted 2 girls 1 cup
6|9|Weird stuff at Quagmire's|Peter Griffin|Peter is unsettled by strange things he comes across in Quagmire's home.||house bizarre creepy neighbor
6|9|Almost a cutaway|James Woods|James Woods menaces everyone with the prospect of launching one of Peter's trademark gags.||meta fourth wall hijack imposter
6|9|Peter swallows Mini-Me|Peter Griffin|Peter promises to return to his usual gags, such as swallowing the actor who played Mini-Me.|Austin Powers / Verne Troyer|eating small actor dr evil
6|9|James Woods advises Meg|Chris Griffin|Chris reports to Lois that James Woods has been counseling Meg.||fatherly talk daughter imposter dad
6|9|Magic for the blind|Peter Griffin|Peter says his current plan beats his magic show for people who couldn't see it.||magician tricks audience bad idea
6|9|Spider-Man on a date|Stewie Griffin|Stewie says he can produce Peter's new ID as quickly as Spider-Man finishes a romantic encounter.|Spider-Man|superhero web fast bedroom
6|9|Top Men, second appearance|Peter Griffin|Peter says the James Woods problem is now in the hands of Top Men.|Raiders of the Lost Ark|warehouse crate government indiana jones
6|10|Handkerchief look|Chris Griffin|Chris ranks Brian's award alongside the first chemotherapy patient's idea to wear a handkerchief.||cancer bald scarf head fashion
6|10|Pewterschmidt-Griffin wedding|Lois Griffin|Lois says her parents still resent how Peter acted when the couple got married.||ceremony bride reception carter babs
6|10|Fruit Stripe Gum|Peter Griffin|Peter says Quagmire's refusal to babysit is a bigger disappointment than Fruit Stripe Gum.|Fruit Stripe Gum|zebra flavor chewing candy
6|10|Cleveland tours with Black Box|Peter Griffin|Peter explains that Cleveland is unavailable because he's on the road with Black Box.|Black Box|dance music 90s singer everybody
6|10|Stork startling|Peter Griffin|Peter reads out a vacation resort's odd activity, which consists of scaring storks.||birds martha's vineyard trip hobby
6|10|The Osmonds waste water|Lois Griffin|Lois scolds Peter for squandering Brian's big moment as the Osmonds squander water.|The Osmonds|donny marie family mormon shower
6|10|A night with Lois|Brian Griffin|Brian imagines how a romantic evening with Lois might go.||fantasy love crush dream dog
6|10|Stewie at the Grateful Dead concert|Stewie Griffin|Stewie tells Brian about the Grateful Dead show where he lost his mind.|Grateful Dead|hippie drugs trip band jerry garcia
6|10|Spirit of Massachusetts|Peter Griffin|Peter praises everything the state of Massachusetts has to offer.|The Spirit of Massachusetts|tourism commercial jingle boston song
6|11|Mexican funeral|Stewie Griffin|Stewie says Joel's birthday celebration is even worse than a funeral in Mexico.||party pinata casket stereotype
6|11|The dead Pink Panther|Stewie Griffin|Stewie tells Brian that Jared's father is even more dead than the Pink Panther.|The Pink Panther|cartoon cat insulation widow
6|11|Tomik and Bellgarde|Stewie Griffin|Stewie suffers more watching Brian flirt than watching two immigrants who nearly pass for American.||foreign accent guys slang almost
6|11|Count Crotchula|Stewie Griffin|Stewie offers Brian a cape left over from Peter's Halloween costume.|Dracula|vampire magician outfit costume
6|11|Telling off Matthew McConaughey|Stewie Griffin|Stewie says dressing up for the magic show was as pointless as informing Matthew McConaughey that he's terrible.|Matthew McConaughey|actor shirtless insult gym
6|11|Young Tracy Flannigan|Brian Griffin|Brian remembers a younger Tracy Flannigan and concedes that he behaved poorly.||ex-girlfriend flashback breakup regret son
6|11|The Wizard of Oz goodbye|Brian Griffin|Brian finds his reunion with Tracy more awkward than an altered farewell from The Wizard of Oz.|The Wizard of Oz|dorothy scarecrow tin man fart
6|11|Lonely old widow|Peter Griffin|Peter compares Brian's future to that of a solitary widow in a ground-floor apartment.||elderly woman alone downstairs neighbor
6|11|Peter Griffin's Front Parlour Ribticklers|Peter Griffin|Peter presents an old-fashioned joke in the style of a bygone era.||vaudeville victorian antique humor vintage
6|11|Meg watches Monty Python|Peter Griffin|Peter tells how Dylan made Meg sit through the forgettable Monty Python sketches.|Monty Python's Flying Circus|british comedy boring unfunny
6|11|Sonny the Cuckoo Bird at NASA|Brian Griffin|Brian plans to evict Dylan quicker than NASA dropped the Cocoa Puffs mascot.|Cocoa Puffs|cereal astronaut crazy chocolate fired
6|11|Annoying mosquito|Peter Griffin|Peter considers Brian a worse nuisance than a summertime mosquito.||bug bite buzzing insect itch
6|11|Canadian Alcatraz|Glenn Quagmire|Quagmire thinks tricking Tracy would be simpler than breaking out of Canada's version of Alcatraz.|Alcatraz|prison jail escape polite guards
6|12|Philadelphia with E.T.|Stewie Griffin|Stewie finds Peter's pirate crew more disturbing than Philadelphia starring Tom Hanks and E.T.|Philadelphia / E.T. the Extra-Terrestrial|alien hospital lawyer spielberg
6|12|Michael J. Fox as Zorro|Peter Griffin|Peter admits to a bigger mistake than Disney hiring Michael J. Fox to play Zorro.|Zorro / Michael J. Fox|sword masked hero casting shaking
6|12|Hasbro's Best Thing Ever|Chris Griffin|Chris says he gets as worked up as a kid seeing a toy ad.|Hasbro|excited commercial hyper children 80s
6|12|Wait for the Beep|Peter Griffin|Peter tells Chris that being mean to Anna will make him cooler than a mid-1980s answering machine.||phone message rap recording retro
6|12|Peter frames O.J. Simpson|Lois Griffin|Lois notes that Peter has wrecked lives before, with O.J. Simpson as the example.|O.J. Simpson trial|murder glove evidence blame
6|12|1940s phone call|Peter Griffin|Peter finds raising kids more complicated than placing a telephone call in the 1940s.||operator switchboard connect old-time
6|12|Peter misses the toilet|Peter Griffin|Peter compares missing out on teenage fun to missing his target in the bathroom.||pee aim regret advice
7|1|Horton Hears Domestic Violence|Stewie Griffin|While browsing a bookstore, Stewie finds a dark Dr. Seuss style tale of a bystander who does nothing.|Horton Hears a Who!|elephant children's book neighbor 911 seuss
7|1|Carolyn's strong signals|Brian Griffin|Brian tells Stewie about the obvious hints that Carolyn wants to sleep with him.||flirting date hints girlfriend
7|1|37-year-old woman on a blind date|Stewie Griffin|Stewie urges Brian to enjoy himself, but not in the manner of a woman, 37, on a blind date.||desperate single dinner dating
7|1|Shouting Arabgram|Brian Griffin|Brian says reuniting the Browns is unlikely, but so was a singing-telegram style business with an Arab shouter.||messenger delivery loud startup yelling
7|1|Cyrano de Bergerac|Peter Griffin|Peter vows to reveal Loretta's cheating as plainly as Cyrano revealed his own bigotry.|Cyrano de Bergerac|big nose balcony play poetry
7|2|No time before the guests arrive|Peter Griffin|Peter wants a better dinner than last night's, when company came before he could use the bathroom.||poop party host uncomfortable
7|2|Star Jones's arms|Brian Griffin|Brian swears to ruin the Surfin' Bird record as thoroughly as weight-loss surgery ruined Star Jones's arms.|Star Jones|the view skin flabby talk show
7|2|Walking Allan Sherman record|Lois Griffin|Lois says records can't stroll off by themselves, apart from one by Allan Sherman.|Allan Sherman|comedy album vinyl novelty camp song
7|2|God quits smoking|Jesus Christ|Jesus is happy to be out of the house because his father has given up cigarettes.||cranky heaven nicotine angry dad
7|2|Marlee Matlin calls Moviephone|Peter Griffin|Peter suggests that he and Jesus watch an online clip of Marlee Matlin phoning Moviephone.|Marlee Matlin / Moviephone|deaf actress youtube showtimes
7|2|Bedroom distraction|Peter Griffin|Peter says the world needs Jesus the way a man with performance trouble needs something to think about.||sex impotence couple savior
7|3|Steve Buscemi's teeth|Peter Griffin|Peter remarks that Steve Buscemi's teeth all operate as independent businesses.|Steve Buscemi|actor crooked smile dentist mouth
7|3|Ensure commercial|Peter Griffin, Chris Griffin|Chris and Peter slip into an advertisement for the nutrition drink Ensure.|Ensure|shake elderly beverage ad vitamins
7|3|European See-and-Say|Stewie Griffin|Stewie built his time machine once a European version of the See 'n Say stopped amusing him.|See 'n Say|toy animals sounds pull string
7|3|Silent movie adult film|Brian Griffin|Brian says abandoning Mort in the past would be less responsible than an adult film from the silent era.||black and white title cards 1920s
7|4|Stressful morning|Peter Griffin|Peter describes the tense start to his day.||work rush tired anxiety
7|4|Useless Aquaman|Stewie Griffin|Stewie calls Peter even less helpful than the superhero Aquaman.|Aquaman|dc ocean fish beach rescue
7|4|Matthew Fox's heavy breathing|Stewie Griffin|Stewie rejects a trip to the island from Lost because he can't stand Matthew Fox's breathing.|Lost / Matthew Fox|jack plane crash vacation tv drama
7|4|Persian radio|Stewie Griffin|Stewie regrets staying awake all night with a Persian radio station on.||iranian farsi music tired insomnia
7|4|James Gandolfini's workout room|Stewie Griffin|Stewie says the empty house sees less activity than James Gandolfini's home gym.|James Gandolfini|sopranos exercise treadmill abandoned
7|4|Patch Adams|Peter Griffin|Peter says Cleveland and Quagmire are as good with children as Robin Williams in Patch Adams.|Patch Adams|clown doctor hospital red nose
7|4|Joseph's wedding night|Stewie Griffin|Stewie's discarded diaper sits idle, much like Joseph on the night he married Mary.|Nativity of Jesus|virgin mary bible bethlehem husband
7|4|Joe keeps busy|Lois Griffin|Lois tries to reach Joe so he can look in on Stewie, but he's occupied.||phone call neighbor unavailable cop
7|4|Morbidly Obese Albert|Stewie Griffin|Stewie warns Rupert that without income they'll be worse off than Morbidly Obese Albert.|Fat Albert and the Cosby Kids|cartoon junkyard gang cosby overweight
7|4|Fozzie Bear in Saudi Arabia|Peter Griffin|Peter wants to hurry home before Stewie is harmed as Fozzie Bear was in Saudi Arabia.|The Muppets|comedian jokes wocka middle east
7|5|Peter's acrylic nails|Peter Griffin|Peter figures he can adapt to an aging Brian because he adapted to fake fingernails.||manicure long tapping salon
7|5|Abraham Lincoln and Dale|Peter Griffin|Peter predicts the two Brians will be better companions than Lincoln and his neighbor Dale.|Abraham Lincoln|president log cabin feud
7|5|Two Carol Alts|Stewie Griffin|Stewie compares the aging Brian to supermodel Carol Alt, whose memory is going in a pair of cutaways.|Carol Alt|model replacement duplicate new
7|5|Quagmire drunk dials|Peter Griffin|Peter says Brian is behaving as erratically as Quagmire making calls while intoxicated.||phone alcohol ex late night
7|5|Best pancakes|Peter Griffin|Peter rates New Brian's pancakes above those at IHOP, Applebee's, and Denny's.|IHOP / Applebee's / Denny's|breakfast restaurant montage syrup
7|5|Mumm-Ra watches Brian|Cleveland Brown|Cleveland defends the leash by warning that somebody could be watching, and Mumm-Ra is.|ThunderCats|mummy villain cauldron dog law
7|5|Buzz Killington returns|Stewie Griffin|Stewie says New Brian drains the fun from a room faster than Buzz Killington.||victorian top hat boring gentleman party
7|5|Crocodile at an alligator rally|Stewie Griffin|Stewie says New Brian fits the family as poorly as a crocodile among rallying alligators.||reptile outsider crowd protest
7|6|Indoor hot air balloon|Peter Griffin|Peter seeks a promotion to fund his lifelong wish for a hot air balloon inside the house.||flying ceiling basket raise dream
7|6|Kim-Lee Sung at the Apollo|Brian Griffin|Brian vows to make the club bigger than the Apollo Theater, where Kim-Lee Sung performs.|Apollo Theater|harlem stage amateur night comedian
7|6|Homeless people begging|Peter Griffin|Feeling like a cog at his job bothers Peter, though panhandlers bother him slightly more.||panhandler street money cash
7|6|John Madden's wedding videos|Stewie Griffin|Stewie predicts Brian's club will fail quicker than a wedding video company run by John Madden.|John Madden|football announcer telestrator commentary
7|6|Last clap contest|Peter Griffin|Peter finds repeating third grade more annoying than battling Cleveland to clap last.||applause theater hands competition
7|6|Michael Jackson's dance move|Stewie Griffin|Stewie urges Brian to toughen up, using Michael Jackson's rough crotch-grabbing dance move as the benchmark.|Michael Jackson|singer choreography grabbing pop
7|6|Stewie the field reporter|Stewie Griffin|Stewie brings in cash by reporting on location for Quahog 5 News.||journalist tv microphone live broadcast
7|6|Prince on The Price Is Right|Stewie Griffin|Prince turns up as an unlikely game show contestant when Stewie mocks how badly Brian and Frank Jr. fit in.|Prince / The Price Is Right|singer purple bidding bob barker
7|6|A game of Schpupel|Peter Griffin|Peter compares outspelling third graders to defeating Fjurg Van Der Ploeg at an obscure game.||swedish dutch champion sport foreign
7|6|Yosemite Sam at Barneys|Brian Griffin|Brian mentions buying extremely tight jeans at Barneys, which leads to Yosemite Sam.|Looney Tunes / Barneys New York|cowboy pants clothing store mustache
7|6|John Wilkes Booth's bum rap|Stewie Griffin|Stewie says a visit from Andy Dick hurts a club's name more than history hurt John Wilkes Booth.|John Wilkes Booth / Andy Dick|lincoln assassin theater reputation
7|7|Jackson Pollock|Peter Griffin|Peter claims expertise in paint because he once met Jackson Pollock.|Jackson Pollock|artist splatter drip canvas modern art
7|7|Seamus in the sauna|Peter Griffin|When Joe skipped a sauna trip, the guys recruited the wooden-limbed sailor Seamus instead.||steam pirate peg leg handicapped
7|7|Live studio ostrich|Announcer|An announcer reveals that Two and a Half Men plays to an audience of one large bird.|Two and a Half Men|sitcom taping laughing charlie sheen
7|7|Soiled sports car|Cleveland Brown|Cleveland brings up Peter's bathroom accident in a fancy car.||poop pants convertible test drive
7|7|Hannity and Colmes|Stewie Griffin|Stewie believes that he and baby Susie are as natural a pair as Hannity and Colmes.|Hannity & Colmes|fox news pundits debate love
7|7|Ludwig van Beethoven|Brian Griffin|Brian tells Stewie that the last part of his song resembles Beethoven.|Ludwig van Beethoven|composer classical deaf piano symphony
7|7|Christian Bale's outburst|Peter Griffin|Peter says Carter is nastier to him than Christian Bale, a gag swapped out after the first airing.|Christian Bale|terminator rant audio set yelling
7|7|Danger in Cincinnati|Glenn Quagmire|Quagmire considers spending his cut of the money on making a film.||action movie heist trailer ohio
7|7|Fjurg Van Der Ploeg's bakery|Peter Griffin|Peter claims Carter's vault holds more dough than a Swedish bakery.||bread pastry sweden baker rich
7|7|Are You Smarter Than a Hispanic Maid?||Consuela is on a quiz show that asks whether people are smarter than she is.|Are You Smarter Than a 5th Grader?|game show trivia maid cleaning contestant
7|8|Dragon's Lair|Peter Griffin|Peter tells Lois he's dependable, having come close to beating Dragon's Lair.|Dragon's Lair|arcade video game knight dirk castle
7|8|Predicting Wild Hogs|Peter Griffin|Peter claims psychic instincts because he guessed how Wild Hogs would end.|Wild Hogs|motorcycle bikers movie travolta theater
7|8|Disposing of 'Til Death|Peter Griffin|Peter promises Lois that his dead horse's remains have been dealt with.|'Til Death|sitcom brad garrett fox body
7|8|Matt Damon's neck|Peter Griffin|Peter is relieved to avoid employment as the neck of Matt Damon.|Matt Damon|actor job body part bourne
7|8|James Bond's persuasion|Peter Griffin|Peter assures a doctor that his powers of persuasion exceed those of James Bond.|James Bond|007 spy seduction agent
7|8|Married gay celebrities|Peter Griffin|Peter lists stars he claims were gay despite having wives, with a joke about Ronald Reagan.|Ronald Reagan|closeted president nancy actors
7|8|Uncle Ray|Lois Griffin|Lois worries that people will treat Peter as they treated her uncle with unusual anatomy.||relative different medical oddity
7|8|Asian family|Chris Griffin|Chris assures Lois that the Griffins have a tighter bond than an Asian family.||close relatives stereotype crowded
7|8|Pig among guinea pigs|Peter Griffin|Peter claims a happiness beyond that of a pig surrounded by guinea pigs.||animals rodents farm joy
7|9|Peter Griffin Jr.|Lois Griffin|Lois remembers what happened the last time Peter was home alone with one of the kids.||baby son babysitting accident death
7|9|Investment banker dad|Stewie Griffin|Stewie rates Peter's fathering below that of a wealthy New York banker.||wall street neglect son rich
7|9|Conway Twitty, part four|Peter Griffin|Peter needs something to divert attention and calls on Conway Twitty once again.|Conway Twitty|country singer music clip song
7|9|Brian startles himself awake|Peter Griffin|During an argument over O.J. Simpson, Peter mocks Brian for being woken by his own gas.||dog fart sleeping stupid
7|9|Knife trick|Lois Griffin|Lois observes that spilled lasagna joins a list of household accidents, including a trick with a knife.||hand stabbing fingers injury
7|9|O.J.'s gift for Fred Goldman|O.J. Simpson|O.J. crafts a yarn God's eye that he plans to mail to Fred Goldman.|O.J. Simpson trial|craft popsicle sticks victim father
7|10|Fast-talking FedEx guy|Lois Griffin|Lois recalls a former boyfriend, the speed-talking man from the FedEx ad.|FedEx|john moschitta commercial quick speech date
7|10|Peter on Law & Order|Peter Griffin|Peter says he was good on Law & Order until an itch got in the way.|Law & Order|detective courtroom scratching acting tv
7|10|Al Gore's button|FOX Executive|A Fox News executive shows off a button for a machine audible only to Al Gore.|Al Gore / Fox News|noise annoying politician prank
7|10|FDR's press secretary|FOX Executive|A Fox News executive compares outing Rush Limbaugh to an unwise hire by Franklin Roosevelt.|Franklin D. Roosevelt|president little person lap 1940s
7|10|Commissioner Gordon's update|Stewie Griffin|Stewie likens one unpleasant mental picture to Commissioner Gordon telling Batman about a bathroom visit.|Batman|bat signal gotham poop michael moore
7|11|Thicker|Peter Griffin|Peter fears mumps like the gypsy curse on Britney Spears in a Stephen King style tale.|Thinner / Stephen King|weight horror book swelling
7|11|Shampoo on planes|Dr. Hartman|Dr. Hartman says ignoring one's health is as unfunny as ignoring the rules about shampoo on flights.||tsa airport security liquids terrorism
7|11|Flash Gordon|Brian Griffin|Brian wonders what God is up to in the skies, bringing Flash Gordon into the picture.|Flash Gordon|ming merciless space 1980 disasters
7|11|Desperate for alcohol|Brian Griffin|Brian craves a drink so badly that he recruits Chris to help him get one.||liquor store booze addiction underage
7|11|Wine in the Bible|Brian Griffin|Brian tells Meg he's prepared to drink wine as people in scripture did.|The Bible|jesus drunk church communion
7|12|Cleveland visits Quagmire|Cleveland Brown|Cleveland describes what went on when he stopped by Quagmire's place.||neighbor house story cat
7|12|Title spoken in the movie|Peter Griffin|Peter gets this thrilled only when a film's characters say the film's name.||theater title drop excited audience
7|12|Sensitive car alarm|Peter Griffin|Peter dislikes police nearly as much as an alarm that went off at the slightest touch.||vehicle siren loud noise
7|12|Anti-pot commercial|Meg Griffin|Meg reminds Brian about the ads warning people away from marijuana.||psa weed drugs dog say no
7|12|Baby Mama|Stewie Griffin|Accused of being sick, Brian gets backup from Stewie, who calls the plot of Baby Mama sicker.|Baby Mama|tina fey amy poehler surrogate drug test
7|12|People Peter hates|Peter Griffin, Lois Griffin|Too high to set up a proper gag, Peter simply reads off names of people he can't stand.||list stoned marijuana celebrities rant
7|12|Carter's Bangles records|Carter Pewterschmidt|Carter had to sell his Bangles albums before he finished memorizing the words.|The Bangles|80s band singing walk like an egyptian
7|12|Peter's siren song|Peter Griffin|Peter boasts of the days when his singing lured sailors to a watery end.|The Odyssey|mermaid rocks ship greek mythology
7|13|Peter could eat a horse|Peter Griffin|Peter takes a common saying about hunger literally.||starving food idiom animal
7|13|Tina Yothers episode|Peter Griffin|Peter says Stewie's beating hurt to watch more than a Family Ties episode centered on Tina Yothers.|Family Ties / Tina Yothers|sitcom jennifer keaton 80s
7|13|No more tears|Stewie Griffin|Stewie calls the makers of Johnson & Johnson baby shampoo liars over their famous claim.|Johnson & Johnson|bath soap eyes stinging
7|13|Fred Flintstone's smell|Gina|Gina tells Chris that he smells like the wrong end of Fred Flintstone.|The Flintstones|caveman bedrock stink odor
7|13|Drunk Santa Claus|Chris Griffin|Chris assumes Connie has had more to drink than Santa on the night of his DUI.||sleigh reindeer police pulled over christmas
7|13|Call with a blind girl|Stewie Griffin|Stewie admires his own looks, rating them above a steamy call with a girl who can't see.||braille telephone sexy outfit
7|13|Distracting Trumpet|Chris Griffin|Chris wants to take Connie to a movie pairing Chazz Palminteri with Paul Sorvino.|Chazz Palminteri / Paul Sorvino|mafia gangster film jazz music
7|13|One-legged guest|Chris Griffin|Chris fears another embarrassment like the time Peter met a visitor with one leg.||amputee awkward dinner rude
7|13|Seagull at an Adam Sandler movie|Meg Griffin|Meg plots to make Chris a social reject, with a seagull at an Adam Sandler film as her yardstick.|Adam Sandler|bird theater outcast comedy
7|13|Lady and the Tramp and Michael Vick||Lois and Brian watch a version of the Disney romance that adds Michael Vick, the football player convicted in a dogfighting case.|Lady and the Tramp; Michael Vick|dogs spaghetti cartoon dark
7|14|Non-praying mantis|Stewie Griffin|Stewie says Brian doesn't fit in, much like a mantis with no interest in prayer.||insect atheist bug church outsider
7|14|Brian's dates since Jillian|Brian Griffin|Brian insists to Stewie that he has been seeing people since his split from Jillian.||dating ex breakup women dinner
7|14|Lois ruins Kix|Peter Griffin|Peter begs Lois not to spoil Jillian's big day for him as she spoiled Kix.|Kix|cereal breakfast mother healthy
7|14|Fake Bill Cosby tape|Lauren Conrad|Lauren Conrad describes a staged scandal video, in the show's fictional joke about Bill Cosby.|Bill Cosby / Lauren Conrad|the hills reality star hoax comedian
7|14|Sting's last three words|Peter Griffin|Peter promises Jillian a better wedding singer than Sting, whose song endings are his only clear parts.|Sting|the police mumbling musician reception
7|14|Mr. Magoo and Lindsay Lohan|Stewie Griffin|Stewie suggests that Lauren Conrad took the blame for another driver, pointing to Mr. Magoo.|Mr. Magoo / Lindsay Lohan|nearsighted car dui crash
7|14|Brian gives Lauren worms|Brian Griffin|Brian says Lauren Conrad stopped speaking to him once she caught worms from him.||dog parasite breakup dating
7|15|Bitter enough veterans|Richard Dreyfuss|Old Man Pressman sends his dog Chopper to talk with wounded veterans who aren't sufficiently bitter.|Stand by Me|wwii junkyard richard dreyfuss narrator soldiers
7|15|Old Man Pressman|Glenn Quagmire|Quag Chambers recalls how mad the junkyard owner was when the boys snuck back in.|Stand by Me|dog chopper fence stephen king
7|16|Alan Rickman's answering machine|Peter Griffin|A beer sits waiting for the absent Cleveland, reminding Peter of Alan Rickman's lonely answering machine.|Alan Rickman|actor british voice messages snape
7|16|Peter Strawberry|Peter Griffin|Peter believes that in an earlier life he was a piece of fruit.||reincarnation berry farm past lives
7|16|Octopus Joe|Madame Claude|Madame Claude has a vision of Joe's former life as an octopus.||reincarnation psychic tentacles sea
7|16|Quagmire as Jack the Ripper|Madame Claude|Madame Claude's vision reveals Quagmire's former life as Jack the Ripper.|Jack the Ripper|psychic london killer reincarnation victorian
7|16|Comedy professors|Griffin Peterson|A panel of comedy scholars certifies Griffin Peterson's Martin Luther joke as an intelligent one.||academic judges humor reformation colonial
7|16|Olde Quahog abortion clinic|Griffin Peterson|Griffin Peterson speaks about finishing construction of the colonial town's abortion clinic.||17th century settlers building medical
8|1|The stereopticon|Stewie Griffin|Stewie expects to astonish Brian as the stereopticon astonished Americans in 1910.||slide projector antique technology amazed
8|1|Mayor McCheese assassination|Stewie Griffin|Stewie describes a universe where Lee Harvey Oswald's victim was a McDonald's mascot.|McDonald's / JFK assassination|kennedy motorcade cheeseburger dallas
8|1|A dog-eat-dog world|Human Brian|Human Brian says life is rough and that the nightly news proves it.||alternate universe expression newscast multiverse
8|2|Cat turf war|Lois Griffin|Lois thinks falling for a Kathy Ireland cutout is Peter's dumbest act since a territorial fight with a cat.||gang feud animal cardboard
8|2|Lady Macbeth|Peter Griffin|Peter claims a deeper betrayal than the one Duncan suffered at Lady Macbeth's hands.|Macbeth|shakespeare king murder play dagger
8|2|Stewie's pediatrician|Stewie Griffin|Stewie says learning he's Jewish shook him as much as a visit to his doctor did.||checkup baby hospital shock
8|2|Quagmire's spinoff|Brian Griffin|Brian says people overdo things, as Quagmire did when he believed his own series was coming.|The Cleveland Show|tv sitcom ego quitting
8|2|Peter's Parker Lewis phase|Lois Griffin|Lois says Peter is acting stranger than when he modeled himself on Parker Lewis.|Parker Lewis Can't Lose|90s sitcom cool shirts high school
8|2|Slow rooster|Peter Griffin|Peter compares Lois's newfound heritage to a mentally disabled rooster that holds everyone back.||farm bird morning crow chicken
8|3|Living with elephants|Peter Griffin|Peter hosts an exchange elephant and hopes his own son is enjoying the elephant's family.||student animal trunk abroad africa
8|3|Discovery of Diet Coke|Peter Griffin|Peter ranks Cleveland's bathroom among discoveries, above overweight women finding Diet Coke.|Diet Coke|soda drink weight explorer
8|3|Victorian girl ghost|Peter Griffin|Peter expects Dan Aykroyd and Chevy Chase to be better company than a spectral Victorian child.||haunted house spooky horror dress
8|3|Honorary spies|Dan Aykroyd|Dan Aykroyd explains how Ronald Reagan gave him and Chevy Chase honorary spy status.|Spies Like Us|president cold war agents comedy
8|3|Dazed and confused|Stewie Griffin|After a blow to the head, Stewie can't recall what the gag was supposed to be.||meta forgetful concussion dizzy
8|3|Russian cutaway gag|Vladimir Putin|Vladimir Putin introduces a cutaway made in the Russian manner.|Vladimir Putin|soviet president moscow bear foreign humor
8|3|Mike Brady's first marriage|Mayor West|Mayor West says the day has soured in the same way as Mike Brady's earlier marriage.|The Brady Bunch|sitcom wife divorce widower 70s
8|4|White track stars|Peter Griffin|Peter dismisses DVDs as relics, on par with white champions in track.||running sprinter race olympics obsolete
8|4|Whitney Houston and Bobby Brown|Brian Griffin|Brian says his romance with Rita is more peaceful than that of Whitney Houston and Bobby Brown.|Whitney Houston / Bobby Brown|singer couple fighting marriage drugs
8|4|Bad first impressions|Brian Griffin|Brian notes that his family, Peter most of all, tends to put off the women he dates.||girlfriend embarrassing rude meeting parents
8|4|Malcolm in the Middle, season 15|Brian Griffin|Brian says Rita isn't past her prime like the cast of a very late Malcolm in the Middle season.|Malcolm in the Middle|sitcom frankie muniz aging long-running
8|4|Women of the Olympics|Peter Griffin|Peter likens life's disappointments to a Playboy issue devoted to Olympic athletes.|Playboy / Olympic Games|magazine sports pictorial letdown
8|5|Failing mall|Peter Griffin|Peter would find homework help worse than visiting a shopping center on its last legs.||stores closed empty shops depressing
8|5|Evil Monkey's finale|Chris Griffin|Chris blames the Evil Monkey for his trouble studying.||closet pointing bedroom scary school
8|5|Ellen Barkin's face|Peter Griffin|Peter compares Chris's science test to God leaving a hot iron too long on Ellen Barkin.|Ellen Barkin|actress creation heaven pressing
8|5|Hapless suicide bombers|Peter Griffin|Peter tells the Evil Monkey he was missed, referring to an attack by mentally challenged bombers.||terrorists america inept disabled
8|5|Books that look like DVDs|Peter Griffin|Peter says Chris lets him down as badly as books mistaken for DVDs at a distance.||library movie shelf reading disappointed
8|5|Sir Henry Giantholeinthetorso Wickenshire|Stewie Griffin|Stewie compares an engineered Miley Cyrus to a duelist whose missing torso made him unbeatable.|Hannah Montana / Miley Cyrus|gun pistol disney robot android
8|6|Basement find|Peter Griffin|Peter marvels at the surprising things that turn up in a basement.||cellar downstairs discovery hidden
8|6|Shrunky Dunks|Peter Griffin|Peter says overpaying for Quagmire's ham radio beats even Shrunky Dunks as a swindle.|Shrinky Dinks|toy oven plastic craft refund
8|6|1950s food|Stewie Griffin|Stewie says peanut paste is a healthier diet than what Americans ate in the 1950s.||dinner family lard retro nutrition
8|6|Palestinian alarm clock|Peter Griffin|Peter finds the ham radio more useless than an alarm clock from Palestine.||explosion wake up middle east bomb
8|6|Peter's radical surgery|Peter Griffin|Peter tells Quagmire to commit to a decision, as he did with an extreme enhancement procedure.||penis enlargement operation doctor
8|6|Fred Flintstone gets pulled over||A police chase show catches Fred Flintstone driving drunk.|The Flintstones; World's Wildest Police Videos|bedrock dui cops cartoon arrest
8|7|Statler without Waldorf|Peter Griffin|Peter says losing Cleveland leaves the guys incomplete, like one Muppet heckler without the other.|The Muppet Show|balcony old men critics puppets
8|7|Other people's kids|Peter Griffin|Peter says Brian annoys Quagmire as much as parents who constantly discuss their children.||bragging photos coworkers boring
8|7|London Gentlemen's Club|Peter Griffin|Peter says that without Cleveland, the guys are as dull as a stuffy British club.||england stodgy tea cigars aristocrats
8|7|York Peppermint Patty|Peter Griffin|Peter gives Jerome top marks for coolness, even above the York mint candy.|York Peppermint Pattie|chocolate commercial breeze snow
8|7|Lois tells Peter about Jerome|Lois Griffin|Lois recalls just what the couple was up to when she first mentioned Jerome.||ex-boyfriend flashback confession marriage
8|7|Black Jesus, part one|Stewie Griffin|Stewie spots a small Black Jesus on the crucifix that Jerome wears.||necklace cross jewelry religion
8|7|Joe's parrot|Joe Swanson|Joe warns Peter not to wreck things with Jerome as he did with Joe's bird.||pet talking feathers ruined
8|7|Black Jesus, part two|Peter Griffin|Peter directs a prayer to both God and Black Jesus.||religion church faith worship
8|7|Recipe for disaster|Stewie Griffin|Stewie says courting Quagmire's friendship is as risky as bringing flowers into an office of overweight women.||bouquet delivery secretaries stampede
8|7|Lewis, Clark, and the map ripper|Brian Griffin|Lewis and Clark travel with a man who shreds maps, a partnership Brian expects to outdo with Quagmire.|Lewis and Clark Expedition|explorers sacagawea paper torn west
8|7|The Rat Pack's worst songs||An infomercial at the Clam sells the crooner songs that Frank Sinatra, Dean Martin, and their pals should never have recorded.|The Rat Pack|sammy davis album commercial singers offensive
8|8|Chris Matthews's big head|Stewie Griffin|Stewie says Brian's ego has outgrown even the head of Chris Matthews.|Chris Matthews|hardball msnbc pundit news host
8|8|Animals killing animals|Peter Griffin|Peter notes that creatures in the wild take each other's lives constantly.||nature predator murder dog accident
8|8|Peter on the swing set|Lois Griffin|Lois says Consuela's stubbornness exceeds that of Peter on a playground swing.||park refusing maid childish
8|8|Dark Curious George book|Stewie Griffin|Stewie says Brian is more shaken than when he read an unsettling Curious George story.|Curious George|monkey children's story teacher disturbing
8|8|The lawyer at 555-5555||A lawyer's Spanish-language commercial gives a phone number that is nothing but fives.||attorney ad telephone television
8|9|Come to the Caribbean|Peter Griffin|Peter imagines Carter taking his yacht on a voyage to the Caribbean.||boat islands sailing tourism vacation
8|9|Hamburger Helper|Peter Griffin|Peter offers Carter friendship and assistance, in the spirit of the Hamburger Helper mascot.|Hamburger Helper|talking glove hand food dinner
8|9|German bedtime story|Peter Griffin|Peter calls Lois more depressing than the tales told to German children at night.|Grimms' Fairy Tales|grim kids scary struwwelpeter
8|9|New Pewterschmidt products|Peter Griffin|Peter pitches odd inventions to the company, including Jeremy Irons Cereal and Scream-in-a-Box.|Jeremy Irons|montage business heart monitor presentation
8|9|Peter's Christmas list|Lois Griffin|Lois finds Peter more irritating now than when he writes down what he wants for Christmas.||santa presents holiday demands
8|9|Jeremy Irons Cereal returns|Peter Griffin|Peter gives Carter his own box of Jeremy Irons Cereal.|Jeremy Irons|breakfast actor british product
8|10|Peter's cave|Peter Griffin|Peter plans to spend $5,000 on a cave of his own and order everyone to stay out.||game show money hermit rock
8|10|Robin Williams' agent|Stewie Griffin|Stewie feels ignored, comparing it to Robin Williams' agent ignoring that his client's humor has faded.|Robin Williams|comedian hollywood pretending career
8|10|Foreign leftovers|Brian Griffin|Brian says Stewie's diaper smells like a coworker's reheated foreign lunch.||microwave office stink break room
8|10|Dwayne Johnson plays with dolls|FOX|Dwayne Johnson acts out a love scene between Peter and Lois in place of the real thing.|Dwayne Johnson|the rock toys censored puppets
8|10|Porcupine meets pineapple|Lois Griffin|Lois compares Peter's excitement to that of a porcupine encountering a pineapple.||spiky animal fruit love mistaken
8|10|Baby on a plane|Stewie Griffin|Stewie says babies belong in the inner city no more than they belong on flights.||crying passenger airline annoying
8|10|Mexican wedding|Glenn Quagmire|Quagmire considers his date with Lois as certain as events at a Mexican wedding.||ceremony guarantee pregnant bride stereotype
8|10|Peter gets his memory back|Peter Griffin|Peter explains how his amnesia ended and everything came back to him.||remember recovery head injury
8|10|Fat guy ordering dessert||A fling with Quagmire is said to be unavoidable, like a heavy man asking for dessert.||restaurant waiter menu inevitable
8|11|The Ballad of Billy the Kid|Peter Griffin|Peter believes he's more of a cowboy than the outlaw Billy the Kid.|Billy the Kid / Billy Joel|western song gunslinger piano
8|11|Goofy Goes to Hell|Stewie Griffin|Stewie cautions Brian that some dogs end up in the bad place, with Goofy as proof.|Goofy / All Dogs Go to Heaven|disney devil afterlife cartoon short
8|11|Crazy meets crazier|Stewie Griffin|Stewie says Meg and Luke resemble an unhinged woman who finds an even more unhinged man.||couple relationship prison boyfriend dating
8|11|Corporate stock photos|Chris Griffin|Chris misses the days when Meg was as predictable as the pictures on a business website.||office handshake diverse smiling generic
8|11|Chinese NASCAR|Meg Griffin|Meg tells Brian that China is worth visiting now that it has stock car racing.|NASCAR|asia track drivers stereotype
8|11|Drunk Billy flies the news chopper||Channel 5's helicopter is in the hands of Drunk Billy, who crashes it into some water skiers.||pilot traffic report wilhelm scream lake
8|12|Starlight Express|Lois Griffin, Peter Griffin|Peter wishes the family had seen him in Starlight Express, a finer Sunday than hiking in the woods.|Starlight Express|roller skates musical train andrew lloyd webber
8|12|Stewie Defeats Truman|Stewie Griffin|Stewie ponders a return to politics now that an earlier campaign disgrace has faded from memory.|Dewey Defeats Truman|newspaper headline election president 1948
8|12|Duck founding father|Stewie Griffin|Stewie tells Chris to seize the day, citing a waterfowl among America's founders.||colonial bird declaration bread quack
8|12|Confident Italian|Stewie Griffin|Stewie recommends that Chris face everything with the self-assurance of an Italian man.||swagger flirting italy self-esteem
8|12|Snail on a turtle|Brian Griffin|Brian warns Lois that she's being fooled, invoking a snail riding on a turtle.||slow fast shell psychic scam
8|12|Quagmire the condom|Peter Griffin|Peter predicts that Quagmire will die and come back as a contraceptive.||reincarnation psychic rebirth prophylactic
8|12|Doggie dominatrix|Chris Griffin|Chris tells Ellen that she's harsher than a dominatrix for dogs.||strict leash whip bossy date
8|12|Mr. Spock the fraud|Peter Griffin|Peter brands Star Trek's Mr. Spock a genuine phony.|Star Trek|vulcan mind meld psychic nimoy
8|13|Meg's last boyfriend|Lois Griffin|Lois wants Meg's latest boyfriend to be a step up from his predecessor.||dating ex weird relationship
8|13|James Earl Jones as Darth Vader|Stewie Griffin, Karina Smirnoff|Karina says certain actors are made for a role, as James Earl Jones was for Darth Vader.|Star Wars / James Earl Jones|voice casting suit actress
8|13|Jesus vs. the meek|Lois Griffin|Lois dreads deceiving Peter, thinking of Jesus misleading the meek about their reward.|Sermon on the Mount|inherit earth bible lie promise
8|13|Nervous passenger|Meg Griffin|Meg says riding with her grandfather at the wheel puts her on edge.||driving car carter old man
8|13|Adam West laugh break, part one|Stewie Griffin|Mayor West finds one of Stewie's jokes funny and takes time out to laugh.|Adam West|laughing pause giggle batman
8|14|Message to future Peter|Peter Griffin|Peter records a message meant for himself in years to come.||time video older self letter
8|14|The Guy in the White Hat Griffin|Peter Griffin|Peter wants to be amid the action like his uncle, known for his white headwear.||relative cowboy history witness
8|14|Doe-eyed Peter|Angela|Angela notices Peter's lashes and drifts into a fantasy about him.||boss eyelashes deer crush beautiful
8|14|American brothers in China|Peter Griffin|Peter expects an easier time with Angela than an American searching China for his brother.||crowd lost tall finding asia
8|15|After writing Mein Kampf|Stewie Griffin|Stewie asks whether finishing a script leaves Brian feeling as Hitler did about his book.|Mein Kampf / Adolf Hitler|author nazi writer proud
8|15|A day at the park|Chris Griffin|Chris thinks Stewie could have used a hat during an outing to the park.||head injury helmet football playground
8|16|Stuffing the Oscar ballot box|Peter Griffin|Peter tells Brian he does vote, citing the time he rigged the Academy Awards.|Academy Awards|cheating hollywood election best picture
8|16|Kicked out of Coldplay|Peter Griffin|Peter plans to be dismissed from jury duty just as he was dismissed from Coldplay.|Coldplay|band chris martin music rehearsal
8|16|Ants at a picnic|Peter Griffin|Peter vents about insects making off with his pie at an outdoor meal.||bugs food stealing basket
8|16|Last day on Earth|Tom Tucker|Tom wonders how folks are spending the end times as Jesus, Mayor West, and Quagmire make the most of it.||montage apocalypse black hole orion mort
8|16|Youthful shenanigans|Peter Griffin|Peter compares himself to an elderly man revisiting the pranks of his younger days.||old mischief nostalgia fun
8|16|Peter and the cavalryman|Peter Griffin|Musket in hand, Peter lives out his dream of protecting a Native American woman from a menacing soldier.||gun western army hero frontier
8|16|Highlights in history|Tom Tucker|Tom's tribute to the past covers the Battle of Hastings, the Ottoman Empire, and the dawn of television.|Battle of Hastings / Ottoman Empire|montage news 1066 tribute
8|16|Reverse gas|Peter Griffin|Peter claims the unusual ability to draw his farts back in.||backwards talent inhale silly
8|16|Jason Mraz|Peter Griffin|Peter owns up to a history of blunders, including one that involves Jason Mraz.|Jason Mraz|singer guitar hat mistake
8|16|Henry Kissinger tells the story||The family watches a sitcom like How I Met Your Mother, but Henry Kissinger is the narrator and nobody can follow his accent.|How I Met Your Mother; Henry Kissinger|german diplomat voice parody
8|18|Adam West laugh break, part two|Glenn Quagmire|This time, Quagmire's joke is what gives Mayor West the giggles.|Adam West|laughing pause batman recurring
8|18|Aquaman's secret identity|Peter Griffin|Peter speaks of his idol Aquaman and the hero's everyday name, Arthur Curry.|Aquaman|superhero dc disguise ocean fish
8|18|Family in debt|Peter Griffin|Peter says Quagmire refuses to face facts about his father, like a household drowning in bills.||denial credit cards money spending
8|19|It's a trap|Peter Griffin|Peter fears an ambush at the principal's office and plans wisecracks for when he and Lois are bound together.|Indiana Jones and the Last Crusade|school ropes captured adventure quips
8|19|Monkey scratch|Peter Griffin|Peter rewards viewers who lasted through the episode with footage of an ape scratching.||animal video fourth wall bonus chimp
8|20|Han Solo's Juicy Fruit ad|Peter Griffin, Han Solo|Peter, as Han Solo, drifts into a commercial for Juicy Fruit gum.|Juicy Fruit / Star Wars|chewing jingle skiing tauntaun
8|20|R2-D2's niece|Cleveland Brown, R2-D2|Cleveland's R2-D2 won't budge on attending his niece's recital.|Star Wars|droid family performance yoda dagobah
8|20|Han Solo's Big Brother confessional|Lois Griffin, Princess Leia|After Leia criticizes him, Peter's Han Solo comments in the style of a reality contestant.|Big Brother / Star Wars|diary room interview house
8|20|Legion of Doom in the swamp|Cleveland Brown, R2-D2|Cleveland's R2-D2 wonders what the swamp might be hiding, and the villains' headquarters fits.|Super Friends / Star Wars|dagobah luthor lair droid
8|20|Join the Empire|Stewie Griffin, Darth Vader|Stewie's Darth Vader brings up a video made to recruit for the Empire.|Star Wars|military enlistment stormtrooper commercial
8|20|Calling Tom Selleck|Chris Griffin, Luke Skywalker|Chris, playing Luke Skywalker, cries out for Tom Selleck.|Tom Selleck / Star Wars|magnum mustache cloud city hanging
8|0|Watching grass grow|Peter Griffin|Peter would choose staring at a lawn over mingling with a crowd of strangers.||boring yard party reunion
8|0|God: He Knows What Turns You On|Peter Griffin|Expecting a wild night, Peter offers thanks to God, who gets his own cheeky slogan.||prayer commercial heaven threesome
8|0|Night with a mermaid|Peter Griffin|Peter rates his hoped-for bedroom plans above a romance with a mermaid.|The Little Mermaid|fish ocean tail fantasy
8|0|One-way|Meg Griffin|Meg answers the talk of a three-way by recalling a night that involved nobody else.||alone lonely solo sad
8|0|Peter's misdirected text|Peter Griffin, Naomi Robinson|Joe receives a flirty phone message that Peter meant for Naomi.||wrong number cell awkward sexting
8|0|Italian getting glasses|Lois Griffin|Lois compares the life change of having a baby to an Italian getting his first pair of glasses.||eyesight vision optometrist stereotype
8|0|Pregnant Lois|Chris Griffin|Chris recalls how wild Lois becomes whenever she's expecting.||hormones moody mother mood swings
8|0|Meg dates The Count|Meg Griffin|Meg mentions her old relationship with the number-loving vampire from Sesame Street.|Sesame Street|counting muppet dracula boyfriend
8|0|Tiny carpet people|Peter Griffin|Peter cites his peaceful arrangement with the miniature race inhabiting the family's rug.||small civilization floor orders micro
8|0|Cats on TV|Stewie Griffin|Stewie warns that Lois's age could lead to genetic trouble like that of certain televised cats.||chromosome pregnancy defects animals
8|0|Indian food|Peter Griffin|Peter equates choosing parenthood with choosing whether to have Indian cuisine.||curry spicy stomach bathroom restaurant
8|0|Prouder than a peacock|Peter Griffin|Peter feels more pride now than he did back when he was a peacock.||bird feathers tail logo
9|1|Mayor-O-Matic 5000|Mayor West|Mayor West says a machine is running Quahog in his absence.||robot government automatic politician computer
9|1|Tom Tucker as Freddy Krueger|Tom Tucker|Tom says James Woods persuaded him to pass up playing Freddy Krueger.|A Nightmare on Elm Street|horror audition glove actor anchorman
9|1|Making Seamus|Seamus|Seamus holds James Woods responsible for turning him into the man he is now.||wooden limbs sailor pirate origin accident
9|1|Dr. Hartman's skeleton|Dr. Hartman|Dr. Hartman says James Woods mixed up his model bones, ruining his grasp of anatomy.||medical school prank doctor surgery
9|1|Herbert's pill switch|Herbert|Herbert says James Woods swapped his Cialis for methamphetamines.|Cialis|old man drugs prescription energy
9|1|Tomik and Bellgarde's invitation|Peter Griffin|Peter observes that the two foreign friends had also been asked to the party.||immigrants accent guests mansion dinner
9|1|Stephanie's body|Lois Griffin, Diane Simmons|Lois asks where Stephanie's corpse went, a question that stumps Diane too.||murder mystery missing dead killer
9|2|European adult film|Brian Griffin|Brian would choose a European adult movie over reading Rush Limbaugh's book.|Rush Limbaugh|foreign conservative radio author
9|2|Stan Smith's boost|Brian Griffin|Brian embraces conservative politics and gets encouragement from the CIA man from the show American Dad.|American Dad!|republican crossover agent cartoon
9|2|McCain and Limbaugh, mystery solvers|Brian Griffin, John McCain|John McCain tells Brian how he and Rush Limbaugh once cracked cases as a team.|Scooby-Doo / John McCain|detectives gang clues van senator
9|2|Mike and Carol talk in bed||The Griffins watch a Brady Bunch scene with Mike and Carol chatting in bed. Shelley Long, who played Carol in the movies, does her voice.|The Brady Bunch|sitcom parents bedroom
9|3|Peter hates PBS|Peter Griffin|Peter makes his dislike of public television clear.|PBS|pledge drive educational channel broadcasting
9|3|Diabeto|Peter Griffin|Peter says Lois's mother hands cooking to a maid who needs medicine for her overweight son.||diabetes insulin child servant rich
9|3|Peter's body lags behind|Peter Griffin|Peter is so grossed out that his body falls out of step with his own reaction.||eww disgusted freak out delayed panic
9|3|Quiet as a church mouse|Peter Griffin|Asked to keep Carter's affair secret, Peter vows silence by comparing himself to a church mouse.||cheating pewterschmidt promise hush
9|3|Footsie with Heather Mills|Lois Griffin|Lois remembers a mortifying dinner where Peter tried playing footsie with Heather Mills.|Heather Mills|restaurant leg table embarrassing model
9|3|Carter hates two-part sitcoms|Peter Griffin|Peter warns that bossing Carter around will irritate him even more than a sitcom episode split in two.||to be continued television tv cliffhanger
9|3|French ambulance|Carter Pewterschmidt|Packed off to France by Peter, Carter gives a rude description of what the ambulance sirens there sound like.||paris siren emergency vehicle noise
9|3|Where fat girls come from|Peter Griffin, Storyteller|Three women posing for a bar photo blend into one larger woman, and a Storyteller presents it as an origin tale.||picture merge combine fable narrator
9|4|Brian's reflection|Stewie Griffin, Brian Griffin|Teased for not understanding Halloween, Stewie fires back that Brian mistakes his own mirror image for another dog.||barking confused pet
9|4|Being a Mets fan|Stewie Griffin|Robbed of his candy by bullies, Stewie ranks Halloween as a bigger disappointment than rooting for the Mets.|New York Mets|baseball team losing sports letdown
9|4|Lost at the grocery store|Joe Swanson|Joe thinks back to the day Peter went missing in a supermarket.||aisle shopping wandering
9|4|Stealing Peter's paper|Stewie Griffin|After his candy is swiped, Stewie relates to Peter, whose newspaper keeps being taken by Mort Goldman.||neighbor theft driveway pharmacist
9|4|Pretty like Scarlett Johansson|Meg Griffin|Meg gets some attention at a Halloween party and says she feels as pretty as Scarlett Johansson.|Scarlett Johansson|actress costume confidence celebrity
9|5|Birthday invitations|Peter Griffin|Peter fills Lois in on how he went about handing out invites to his birthday party.||cards guests celebration
9|5|Burping in the parking garage|Peter Griffin|Peter remembers how powerful he felt letting out burps in an underground parking garage.||belch echo dominance control loud
9|5|Bourbon and anime|Peter Griffin|Peter justifies wanting Lois's boxing winnings by saying he has bourbon and anime to pay for.||money whiskey japanese cartoons spending
9|6|Mayor West gets a laugh, part 3|Delivery Guy|A deliveryman remarks on the pile of boxes holding Brian's book, and Mayor Adam West enjoys a chuckle.||running gag packages shipping
9|6|Quiet as a guy in a coma|Stewie Griffin|Stewie swears he will stay as silent about Brian's new book as somebody in a coma.||hospital patient secret unconscious
9|6|Holding Melanie Griffith's skin|Stewie Griffin|Stewie recalls an old job in which he had to hold back Melanie Griffith's loose skin.|Melanie Griffith|actress facelift assistant wrinkles
9|6|Whatever happened to Spuds MacKenzie|Brian Griffin|Brian wonders how the beer commercial dog Spuds MacKenzie has been spending his time lately.|Spuds MacKenzie (Bud Light)|bull terrier mascot 1980s advertising
9|6|The guy from Penguin Publishing|Stewie Griffin|Stewie decides Brian is even harder to deal with than a certain man at Penguin Publishing.|Penguin Books|publisher book editor author office
9|6|Russian grandma|Stewie Griffin|Stewie ranks traveling with Brian below a stay with his Russian grandmother.||visit trip relative babushka russia
9|7|Unholy birth conditions|Lois Griffin|Lois marvels at the rough surroundings in which Mary had to deliver her baby.|The Nativity|manger stable bethlehem jesus christmas
9|7|Kid holding up the line|Brian Griffin|Brian grumbles that every line seems to get stuck behind one heavyset kid.||queue waiting slow santa mall
9|7|Reality turns its back on Gary Busey|Stewie Griffin|Feeling abandoned by Santa, Stewie likens it to the way reality walked out on Gary Busey.|Gary Busey|actor crazy snub christmas
9|7|Eeyore's negative attitude|Stewie Griffin|Tired of Brian's gloom, Stewie measures him against Eeyore, the famously downbeat donkey.|Winnie the Pooh|sad depressed hundred acre wood
9|7|Birds too tired to fly|Truck driver|A trucker reveals his cargo is a load of birds that were too worn out to migrate north.||driver hauling migration wings exhausted
9|7|Stewie's robot family|Stewie Griffin|Stewie assures Brian that nobody will notice they are gone, because he has set up robot cover.||decoy replacement androids duplicates missing
9|7|Letters from Bridgeport, Connecticut|Stewie Griffin, Brian Griffin|Brian likens the grim North Pole to Bridgeport, Connecticut, and Stewie dreads the angry mail on its way.|Bridgeport, Connecticut|complaint city insult viewers
9|8|Brian and the neighbor's dog|Peter Griffin|Peter gripes that Brian and the dog next door are keeping him awake.||barking noise night insomnia
9|8|Lois pours out Peter's Red Bull|Lois Griffin|Lois explains to Peter that she dumped his supply of Red Bull.|Red Bull|energy drink sink caffeine
9|8|Outshined by a sibling|Stewie Griffin|Stewie reminds Meg that overshadowed siblings are nothing new, pointing to the Brontë sisters.|The Brontë sisters|bronte authors jealous novelists literature
9|9|Lois's drunken mishap|Stewie Griffin|Stewie cautions Lois about overdoing the communion wine, given how tipsy she got before.||church drinking alcohol priest
9|9|The unreliable guillotine|Tom Tucker|Tom Tucker notes that the guillotine failed to do its job about half the time.||execution blade french revolution news
9|9|Lady bigshot|Lois Griffin|Lois imagines Joyce Kinney must feel as grand and important as Miss Piggy.|The Muppets|diva famous pig anchor
9|9|Phone number for the housekeeper|Peter Griffin|Peter hates ordering pizza, saying the accents make it as tricky as giving a housekeeper a phone number.||delivery language barrier misunderstanding
9|9|Original ending to Grease|Lois Griffin|Lois assures Joyce her old adult film has vanished, just like the first ending of Grease.|Grease|musical movie lost alternate danny sandy
9|9|The pornograph machine|Joyce Kinney|Joyce Kinney brings up an antique adult-entertainment gadget from around the turn of the century.||old-fashioned phonograph invention vintage
9|9|Facebook friends|Lois Griffin|Lois believed she and Joyce were close, much like people who barely communicate properly on Facebook.|Facebook|social media online status comments
9|10|Rappers are poets like Wordsworth|Stewie Griffin|Stewie says Brian is a social drinker about as much as rappers are poets, with William Wordsworth invoked.|William Wordsworth|hip-hop poetry alcoholic romantic verse
9|10|South Attleboro waterslide|Peter Griffin|Peter tells how he and his buddies went to a South Attleboro water park while drunk.||massachusetts slide swimming drinking
9|10|Getting along before religion|Brian Griffin|Brian argues that folks managed fine before AA, the same way they lived peacefully before religion.||history peace alcoholics anonymous atheist
9|11|Legal prostitution|Franz Gutentag|Franz Gutentag notes that there are certain circumstances in which prostitution is allowed by law.||german puppet loophole
9|11|Turned into Irish Spring|Peter Griffin|Franz makes Peter nervous that he could wind up as soap.|Irish Spring|german nazi commercial shower
9|12|Peter steals Meg's cutaway|Meg Griffin|Meg starts to describe working for an elderly neighbor, but Peter hijacks the cutaway for himself.||meta interrupts flashback job old lady
9|12|Statler and Waldorf on Meg||Balcony hecklers Statler and Waldorf comment on Meg finally being given some lines.|The Muppet Show|muppets theater old men critics
9|12|Prank calls|Joe Swanson|Joe lets Meg know that he is on the receiving end of plenty of crank phone calls.||telephone joke police harassment
9|12|Death of the Kool-Aid Man|Stewie Griffin|Stewie frets that his evil double may be off killing again, with the Kool-Aid Man as a victim.|Kool-Aid Man|murder clone pitcher
9|13|Fake chicken|Chris Griffin|Chris mocks Meg with clucking sounds and catches the ear of Ernie the Giant Chicken.||taunt coward fight bird
9|13|Canadian high school|Chris Griffin|Chris insists that high schools up in Canada are rougher than American ones.||tough students bullies
9|13|Mean girl squad|Lois Griffin|Lois is hurt after a trio of girls whose opinions should not matter bring her to tears.||bullying clique teenagers crying
9|13|New spitball|Peter Griffin|Peter grouses about being struck by an updated version of the classic classroom spitball.||straw paper school prank
9|13|Police sketch artist|Peter Griffin|Peter feels hopeful about returning to his former position drawing suspects for the police.||job crime portrait
9|14|The high road|Peter Griffin|Peter describes a scene with Michael J. Fox instead of simply showing it.|Michael J. Fox|actor restraint tasteful sketch
9|14|The low road|Peter Griffin|Going back on his restraint, Peter plays the Michael J. Fox sketch anyway.|Michael J. Fox|actor tasteless scene shown
9|14|Dinner with Bubo the owl|Peter Griffin, Lois Griffin|Blamed for an awful dinner, Peter insists eating with the mechanical owl from Clash of the Titans was worse.|Clash of the Titans|robot bird restaurant greek mythology
9|14|Negatron|Peter Griffin|Peter says Brian's constant pessimism puts him in the same league as Negatron.|Transformers|megatron robot negative attitude decepticon
9|14|Meeting Cheryl Tiegs|Glenn Quagmire|Quagmire looks back on the first time he crossed paths with model Cheryl Tiegs.|Cheryl Tiegs|supermodel romance love past
9|15|Peter's broster|Peter Griffin|Peter longs for a brother or sister, since he grew up with only a "broster."||sibling family combination childhood
9|15|Like a teenage girl|Lois Griffin|Lois says her sister Carol falls apart as easily as a teenage girl does.||breakdown emotional crying pewterschmidt
9|15|Stewie in Florida|Stewie Griffin|Stewie figures he would do very well living a trashy, wild life in Florida.||party beach promiscuous vacation
9|15|Robert Loggia responds|Mayor West|Mayor Adam West makes an unfortunate remark about his aides having AIDS, and Robert Loggia answers it.|Robert Loggia|actor wordplay pun staff
9|15|The singles group|Mayor West|Mayor Adam West looks forward to announcing his engagement to the members of his singles group.||marriage wedding dating lonely
9|15|Big decisions|Peter Griffin|Peter reflects on life's weighty choices, such as whether he has time for some private fun.||alone schedule choice
9|15|Pay it forward|Peter Griffin|Peter swears to look after his fish, trusting they will repay the kindness one day.|Pay It Forward|pet aquarium favor rescue
9|15|Short Alaska summers|Lois Griffin|Lois mentions how quickly summer comes and goes in Alaska.||cold winter season snow brief
9|15|Pigeon at an ad agency|Peter Griffin|Peter calls Lois as stubborn as a pigeon that works in advertising.||bird office marketing meeting
9|15|Thomas Edison and Nikola Tesla|Peter Griffin|Peter consoles Carol about being cheated by pointing to the raw deal between Edison and Tesla.|Thomas Edison and Nikola Tesla|inventors electricity stolen credit rivalry
9|15|The Family Ties sequel||Steven and Elyse Keaton return in a made-up later episode of Family Ties, with Michael Gross and Meredith Baxter in their old roles.|Family Ties|keaton eighties sitcom reunion
9|15|German talk show||The show drops in on a very dull television talk show from Germany.||host interview tv boring europe
9|16|The last word on the moon|Stewie Griffin|Stewie says Brian must always have the final say, like a ground controller during the moon landing.|Apollo 11 moon landing|nasa astronaut radio houston argument
9|16|Annoying joke|Brian Griffin|Brian gets under Stewie's skin by thinking up a gag about a Planned Parenthood office on Halloween.|Planned Parenthood|clinic thought groan costume
9|16|Real genius|Stewie Griffin|Stewie ranks himself among true geniuses such as Thomas Edison.|Thomas Edison|inventor smart light bulb
9|17|Joe hates to fly|Bonnie Swanson|Bonnie explains Joe's dislike of air travel: he always gets stowed below the plane with the dogs.||airplane cargo luggage wheelchair airport
9|17|Peter the boxing manager|Stewie Griffin|Stewie doubts Peter should be in charge, recalling his poor showing as a boxing manager.||ring fighter coach sports
9|17|Olympic gymnast tryout|Peter Griffin|Peter offers his attempt to make the Olympics as a gymnast as evidence that he never gives up.|The Olympics|gymnastics sports persistence audition
9|17|Quagmire abducted by aliens|Peter Griffin|Peter admits he took Quagmire's car for a while when aliens had carried Quagmire off.||ufo borrowed driving spaceship
9|17|Good Morning, USA|Bonnie Swanson|Bonnie remarks that Joe can seem like someone else entirely, leading to an American Dad! style theme.||stan smith opening credits patrick
9|17|Peter's improbable history montage|Peter Griffin|Peter covers a string of historical subjects, from pioneers and Henry VIII to an extremely flamboyant music video.|Dancing in the Street (David Bowie and Mick Jagger)|homeschool class teacher mormon king joseph smith
9|17|Mime-on-mime violence|François|François admits Paris has its problems too, namely mimes attacking other mimes.||france crime silent invisible fight
9|17|Back to school|Peter Griffin|Peter lets Lois know the kids have returned to the classroom.||education students rodney dangerfield
9|17|Aladdin V: Jafar Answers the Census||In a made-up fifth Aladdin movie, the villain Jafar fills out his census forms.|Aladdin|disney vizier paperwork
9|17|Muppet sightseeing|Lois Griffin|Lois suggests seeing the sights the way the Muppets would, and she and Bonnie turn into Muppets for a moment.|The Muppets|puppet paris tour bonnie
9|18|Getting the Death Star idea|Darth Vader, Stewie Griffin|Vader, played by Stewie, says he was in the room when Emperor Palpatine dreamed up the Death Star.|Star Wars|space weapon inspiration sphere
9|18|Han jobs|Luke Skywalker, Chris Griffin|Luke, played by Chris, talks up the web-based job agency run by Han Solo.|Star Wars|employment website careers pun
9|18|Making the Kessel Run|Han Solo, Peter Griffin|Han Solo, played by Peter, brags that owning the Millennium Falcon has done wonders for his love life.|Star Wars|spaceship pickup line women parsecs
9|18|Entertainment Tonight theme|Luke Skywalker, Chris Griffin, John Williams|Luke asks John Williams for the E.T. music but is offered the Entertainment Tonight theme instead.|E.T. the Extra-Terrestrial and Entertainment Tonight|composer orchestra conductor star wars
9|18|Darth Twitty|Princess Leia, Lois Griffin|Leia, played by Lois, likens her lost home planet Alderaan to a Mississippi of outer space.|Star Wars and Conway Twitty|country music singer southern vader
9|18|The lighter side of the Force|Luke Skywalker, Chris Griffin|Luke invites Vader to come and relax on the Force's lighter side.|Star Wars|jedi comedy fun dark
10|1|Peter's sushi restaurant|Peter Griffin|Peter dreams of running a sushi place mainly for the chance to holler at diners.||japanese chef yelling fish customers
10|1|Brian's grooming|Lois Griffin|Lois mentions that tight finances forced them to put off having Brian groomed.||dog haircut shaggy fur money
10|1|Four-piece suit|Mayor West|Mayor Adam West plans to spend any lottery winnings on a suit with four pieces.||clothes tailor vest rich
10|1|Good karma from the USO|Peter Griffin|Peter believes performing in USO shows has earned him plenty of good karma.|USO|troops soldiers military entertainment
10|1|Peter quits his job|Peter Griffin|Peter describes how he walked out on his employer once he became a lottery winner.||resign boss brewery angela money
10|1|Stewie's mobile|Lois Griffin|Lois frets that sudden lottery wealth is making Stewie and Brian behave oddly.||crib toy rich spoiled baby
10|1|Chris's expensive tastes|Lois Griffin|Lois is also concerned that Chris now enjoys extremely pricey things.||luxury rich spoiled lottery money
10|1|Lobster flight|Peter Griffin|Having treated lobsters to a helicopter ride, Peter hopes his caviar will like the trip equally well.||seafood flying chopper rich lottery
10|1|Star Trek, edited for goats||Peter, Brian, and Chris watch a cut of The Wrath of Khan made for goats, with Kirk's famous yell turned into a bleat.|Star Trek II: The Wrath of Khan|captain kirk scream animal
10|2|G.I. José|Peter Griffin|Peter is let down when he misses out on watching a show called G.I. José.|G.I. Joe|cartoon soldier action latino parody
10|2|Stewie saw Lady Gaga|Stewie Griffin|Stewie comforts Brian through a bad trip by saying he survived something worse: seeing Lady Gaga undressed.|Lady Gaga|singer drugs hallucination mushrooms pop star
10|2|Family shouting match|Stewie Griffin|Stewie compares the Griffins' bickering to a quarrel between an Italian man and a Black woman.||argument yelling fight stereotypes
10|2|Irish bar fight|Chris Griffin|Chris says Lois's broccoli and brussels sprouts cause a digestive uproar like a brawl in an Irish pub.||vegetables gas stomach fart
10|3|Porch o' geese|Peter Griffin|Peter says that hearing the word "Portuguese" always made him picture a porch full of geese.||birds pun mishearing santos pasquale
10|3|Iraq Lobster|Peter Griffin|Peter says Brenda's boyfriend Jeff scares him as much as an Iraq lobster does.|Rock Lobster (The B-52's)|song parody military war music
10|3|A straight answer|Lois Griffin|Lois says getting honesty out of Brenda is as hard as getting a clear reply from a 23-year-old.||young woman indecisive evasive question
10|3|Soliciting a rooster|Peter Griffin|Peter informs Joe and Quagmire that propositioning a rooster is grounds for arrest.||chicken police bird prostitution
10|3|Watching Meg's skin care|Peter Griffin|Peter assures Jeff that hunting at night is better than sitting home while Meg squeezes her pimples.||acne zits mirror gross
10|4|Trouble at the doctor's office|Peter Griffin|Peter says his medical visit was mostly fine, aside from an autistic woman who was screaming.||hospital appointment checkup loud
10|4|Meeting Shelley Duvall|Peter Griffin|Peter recounts his encounter with actress Shelley Duvall.|Shelley Duvall|the shining celebrity popeye
10|4|Slow cruise|Stewie Griffin|Now that he can drive, Stewie is pleased to roll slowly by his girlfriend's home.||car spying jealous stalking
10|4|Lois's book club|Peter Griffin|Peter expects Ryan Reynolds's housewarming to beat his typical Friday night, when Lois hosts her book club.||reading women party neighbor boring
10|4|Hiding dents|Stewie Griffin|Stewie figures paint and bodywork can disguise Brian's damaged car, as makeup might for a plain woman.||prius cosmetics crash repair
10|4|Lesser showcase|Brian Griffin|Brian says people must accept their lot, even a game show contestant who wins the cheaper showcase.|The Price Is Right|prizes bob barker
10|4|Mexican food gas|Peter Griffin|Peter fears Moroccan cooking will upset his stomach just as Mexican meals do.||fart restaurant spicy digestion
10|4|Shipped off to Siberia|Stewie Griffin|Stewie dreads being sent to Siberia once his parents learn he crashed Brian's car.||russia exile snow punishment cold
10|5|During the Peter drinks montage|Lois Griffin, Brian Griffin|Traveling back to the first episode, Stewie and Brian see what everyone does while a cutaway plays.|Death Has a Shadow|time travel pilot behind scenes waiting
10|5|Present-day cutaway breaks|Peter Griffin|Stewie points out how the Griffins now spend the time while a cutaway is running.||pause waiting meta family
10|5|Failed attack in St. Louis|Peter Griffin|Peter mentions a follow-up to 9/11 aimed at St. Louis, Missouri, that did not come off.|September 11 attacks|gateway arch terrorists plane
10|5|Cookiebook|Stewie Griffin|Stewie wonders whether tampering with history left Cookie Monster, and not Mark Zuckerberg, inventing a social network.|Facebook and Cookie Monster (Sesame Street)|website muppet time travel
10|5|Future cutaway|Peter Griffin|Visiting the future, Stewie and Brian watch Peter introduce a cutaway of that era.||time travel technology setup meta
10|6|Giant crab|Peter Griffin|Peter is relieved the enormous crab has left, since the family can entertain visitors again.||monster house guests seafood claw
10|6|Peter's reaction, part 1|Ida Quagmire|Ida Quagmire remarks on chicken wings with their bones taken out, and Peter reacts.||boneless face transgender innuendo
10|6|Peter's reaction, part 2|Peter Griffin|Peter cracks a pun about a sun-dried tomato and a dead son, then reacts to it himself.||wordplay joke face kevin swanson
10|6|Susie watches a horror movie|Susie Swanson|Baby Susie Swanson looks on in terror at the movie The Human Centipede.|The Human Centipede|film scared infant television
10|6|Standing up to Mayor West|Joe Swanson, Mayor West|Mayor West tells his children, then his grandchildren, stories about people who stood up to him.||adam wheelchair joe storytelling future
10|6|Thanksgiving traditions|Peter Griffin|Peter argues that fathers getting drunk is an established part of Thanksgiving.||holiday alcohol dad turkey pilgrims
10|6|Peter fakes his own death|Peter Griffin|Peter recalls pretending to have died so he could skip going to the dentist.||teeth appointment funeral excuse
10|6|Pretend Not to Notice Race Day|Peter Griffin|Peter ranks Thanksgiving just behind a made-up holiday about politely pretending not to notice anyone's race.||awkward color blind celebration favorite
10|6|Peter's thought process|Peter Griffin|Peter's train of thought is so tangled that even the people directing the show lose track.||brain logic confusing meta
10|6|The directors' filler cutaway|Show directors|Baffled by Peter, the directors insert an unrelated clip that pairs the Cowardly Lion with Lindsay Lohan at a medical exam.|The Wizard of Oz and Lindsay Lohan|doctor random confused meta
10|7|Legs Go All the Way Up Griffin|Peter Griffin|Peter promises to diet until his figure matches that of his long-legged great-aunt.||ancestor relative weight loss tall
10|7|Who invented rice cakes|Peter Griffin|Choking on a rice cake, Peter asks himself what sort of person came up with the snack.||diet healthy food inventor bland
10|7|The Wright brothers|Stewie Griffin|Stewie praises Peter for realizing his dream, as the Wright brothers did.|The Wright brothers|airplane flight inventors kitty hawk
10|7|Explaining G.I. Joe|Stewie Griffin|Stewie does his best to explain what G.I. Joe is all about.|G.I. Joe|toy cartoon action figure soldiers
10|7|Staying in a youth hostel|Peter Griffin|Peter concedes that an Amish country inn is an improvement over spending the night in a youth hostel.||travel backpackers lodging hotel europe
10|7|Stuck behind a giraffe|Peter Griffin|To show how he avoids conflict, Peter recalls sitting behind a giraffe at a baseball game.||stadium tall neck blocked view
10|8|Selling candy bars|Peter Griffin|Peter reminds Lois of his job selling candy bars, meant to keep him clean and out of trouble.||chocolate fundraiser door door kids
10|8|Impossible tasks|Joe Swanson|Joe gripes about Bonnie's unreasonable chores, including vacuuming his wheelchair tracks out of the rug.||housework cleaning wife nagging
10|8|Single-guy fridge|Glenn Quagmire|Quagmire explains that a bachelor's refrigerator takes real effort to keep suitably bleak.||kitchen food empty lonely
10|8|Simpson jury|Peter Griffin|One look at the jury told Peter that he and his friends were doomed.|The Simpsons|court trial homer yellow judge
10|8|Sleeping like a log|Peter Griffin|Worn out from chain gang labor, Peter predicts he will sleep like a log.||prison tired bed night
10|8|Colonel Goatbanger|Peter Griffin|Urging an escape, Peter credits the Revolutionary War victory to the full commitment of men like Colonel Goatbanger.||soldier washington history name
10|8|Taking candy from a baby|Peter Griffin|Peter boasts that breaking out was simpler than swiping candy from a preemie.||hospital incubator steal easy
10|9|Pizza-place salad|Stewie Griffin|Stewie says Brian spoils snow the way pizza parlors spoil salad.||restaurant lettuce pee yellow
10|9|Old people's refrigerator|Stewie Griffin|Stewie remarks that the elderly always store bizarre things in the fridge.||grandparents food kitchen expired
10|9|Mayor West dream|Mayor West|The scene looks in on Mayor Adam West as he dreams.||sleeping bed night bizarre
10|9|Fiona Apple tribute video|Peter Griffin|Peter says Joe is in the family's debt because they kept his Fiona Apple homage secret.|Criminal (Fiona Apple)|music singer swanson embarrassing
10|9|Working stiff|Carter Pewterschmidt|Carter promises to stay on the job until his death and then keep going afterward.||corpse office pewterschmidt retirement boss
10|9|Phone sax|Peter Griffin|Peter describes the saxophone calls that he and Lois share over the telephone.||instrument music pun long distance
10|9|Can't sleep|Peter Griffin|Peter grumbles that having Carter in the house is ruining his rest.||insomnia night bed father-in-law noise
10|9|Too happy to survive 9/11|Peter Griffin|Carter's grin reminds Peter of a man who was inappropriately cheerful about surviving 9/11.|September 11 attacks|smile lucky survivor new york
10|9|Drill sergeant with Alzheimer's|Peter Griffin|Peter tells Carter that nobody works forever, citing a forgetful drill sergeant with Alzheimer's.||army military memory retirement yelling
10|9|Florida people|Peter Griffin|Peter cautions Carter about going out among Floridians, suggesting plenty of them are sex offenders.||retirement neighborhood crime warning
10|10|Jewish fight club|Peter Griffin|Noticing many parked cars, Peter assumes Mort Goldman is hosting a Jewish fight club.|Fight Club|boxing basement secret
10|10|Slide show of Meg|Stewie Griffin|Stewie regrets that nobody will get to view the Meg slide show he put together.||pictures projector birthday embarrassing presentation
10|10|Kicking ass and taking names|Peter Griffin|Peter pledges to beat people up and, true to the phrase, collect their names.||fight tough list literal
10|10|Quagmire's low standards|Peter Griffin|Peter complains that Quagmire will go after absolutely anything.||womanizer hookup glenn picky
10|10|Lois rebels|Lois Griffin|Lois thinks back to her days of defying her mother and father.||teenager youth pewterschmidt parents phase
10|10|Standing up to Spartacus|Peter Griffin|Peter brings up the occasion when he took a stand against Spartacus.|Spartacus|rome gladiator slave movie
10|10|Princess Bride interlude||The story pauses as a boy interrupts his grandfather with a question about it.|The Princess Bride|book reading bed grandson peter falk
10|10|Asleep on the job|Peter Griffin|Peter gripes that the show's artist has dozed off.||animator drawing sleeping meta cartoon
10|11|Japanese difference|Stewie Griffin|Stewie notes that Japan has something entirely different going on from China.||culture asia comparison
10|11|Female coworkers|Peter Griffin|Peter cannot see why Lois has trouble getting along with the women at her job.||office gossip workplace
10|11|Quagmire's different stuff|Glenn Quagmire|Quagmire confesses that his interests are wide and varied.||kinky fetish glenn unusual
10|11|At the drugstore|Peter Griffin, Lois Griffin|Lois reminds Peter that she mentioned the new stairs on the day he visited the drugstore.||pharmacy goldman staircase shopping
10|11|Listening to Titanic|Kate|Brian's blind girlfriend Kate describes how much she liked hearing the movie Titanic.|Titanic|film theater ship sound date
10|11|Dog people|Brian Griffin, Kate|Brian and Kate find common ground over how irritating dog people are.||owners pets park couple
10|11|Finding the Batcave|Stewie Griffin|Stewie reminds Brian of the time he discovered the Batcave.|Batman|bruce wayne secret lair superhero
10|11|Muggers|Kate|Kate thanks Brian for fighting off thieves who tried to rob the two of them.||blind girlfriend hero lie robbery
10|11|The Eiffel Tower|Kate|Kate, who is blind, expresses gratitude to Brian for taking her to the Eiffel Tower.|Eiffel Tower|paris france vacation girlfriend trick
10|11|Romeo and Juliet symphony|Kate|Kate says sorry for having wept at a symphony performance of Romeo and Juliet.|Romeo and Juliet|orchestra music crying blind date
10|11|Easily startled wallpaper|Peter Griffin|Peter says the staircase makes him as tense as their jumpy wallpaper does.||wall scared decor nervous
10|11|Slower is better|Brian Griffin|Brian argues for taking things slowly, with a sloth as the example.||animal lazy pace dating
10|11|Showgirls choreography|Stewie Griffin|Stewie reminds Brian that he was the one who devised the dance moves for Showgirls.|Showgirls|las vegas movie dancer elizabeth berkley
10|11|Peter's bedroom rig|Peter Griffin, Lois Griffin|Lois is puzzled by the contraption Peter has set up in their bedroom.||harness ropes pulley marriage
10|11|Peter's captive cousin|Peter Griffin|Peter says people stay in odd places, citing a cousin whose name recalls kidnapping survivor Jaycee Dugard.|Jaycee Dugard case|relative backyard news missing
10|11|Joe in Heaven|Peter Griffin|Peter suddenly realizes he left Joe hanging in the rig.||forgot dead angel wheelchair harness
10|12|Billy Bob Thornton's cat|Lois Griffin|Lois is pleased by how well Stewie and Scotty Jennings play, joking that Billy Bob Thornton and his cat do worse.|Billy Bob Thornton|actor pet friends playdate
10|12|Saying the wrong things|Lois Griffin|Lois remarks on Peter's habit of making inappropriate comments.||tactless awkward foot in mouth
10|12|Out-of-work clowns|Peter Griffin|Peter proposes that the Jennings family direct their prayers to unemployed clowns.||circus jobless religion
10|12|Seventh-day Adventists|Lois Griffin|Lois judges the Jennings family to be even kookier than Seventh-day Adventists.|Seventh-day Adventist Church|religion church beliefs christian
10|12|Painting a school|Peter Griffin|Peter likens their good deed to those volunteers who gather to paint a school.||charity community service brush helping
10|12|Multimedia milk carton|Mayor West|Mayor West announces that Scotty Jennings appears on a new high-tech kind of milk carton.||missing child photo video adam
10|12|The Boy Who Cried Wolf|Meg Griffin|Meg compares Lois to the shepherd boy whose false alarms cost him everyone's trust.|The Boy Who Cried Wolf|fable aesop liar sheep
10|12|Thelma and Louise|Lois Griffin, Peter Griffin|Lois feels like one half of Thelma and Louise until Peter mentions how their trip finished.|Thelma & Louise|cliff car movie fugitives
10|12|Peter marries the prince||The episode closes with the 2011 royal wedding, except that Peter has been superimposed in the bride's place beside Prince William.|Wedding of Prince William and Kate Middleton|royal wedding bride prince william kate ending
10|12|Dracula in San Francisco||Count Dracula has a close call with HIV while he is in San Francisco.|Dracula|count blood aids bay area
10|13|Good Night, and Good Luck|Peter Griffin|Peter explains how the title of Good Night, and Good Luck fooled him into walking out early.|Good Night, and Good Luck|movie theater george clooney leaving
10|13|Tom Tucker's Hollywood flashback|Tom Tucker|Tom Tucker reminisces about his time trying to make it in Hollywood.||actor anchor past michael myers fame
10|13|Peter Griffin Cadillac|Tom Tucker|Tom Tucker mixes Peter up with a different man of the same name.|Cadillac|car dealer salesman commercial mistaken identity
10|13|Giving out business cards|Peter Griffin|Peter recounts passing his business cards around Hollywood.||agent networking los angeles
10|13|Taunting squirrels|Stewie Griffin|Stewie calls attention to the way squirrels make fun of Brian.||dog tree animals teasing yard
10|13|Peter appeals to God|Peter Griffin|Peter makes a plea to God, who turns out to be preoccupied.||heaven prayer deity interruption
10|13|The return of James Woods|James Woods|Previously killed off, James Woods accounts for how he is alive again.|James Woods|actor resurrection murder doctors hollywood
10|13|Multitasking|Peter Griffin|Peter assures Tom Tucker that he can juggle far more than anyone would expect.||busy agent juggling work
10|13|Giving Chris bad news|Lois Griffin|Lois observes that Chris handles upsetting news poorly.||tantrum reaction sad son
10|13|Lindsey moves on|Chris Griffin|Chris reports that Lindsey has started seeing another person.||breakup girlfriend dating ex jealous
10|14|Dumb things|Lois Griffin|Lois says Peter has a history of foolish behavior.||stupid mistakes husband idiotic
10|14|Text cutaway|Peter Griffin|Peter's foolish act turns out to be a cutaway the viewers have to read for themselves.||words screen reading meta written
10|14|If babies ruled the world|Stewie Griffin|Stewie contends that everything would improve if infants were in charge.||government president politics toddler
10|14|Late-night bad news|Peter Griffin|Peter notes that bad news seems to arrive only in the dead of night.||phone call telephone sleeping
10|14|Living with ants|Peter Griffin|Peter backs up his claim of being good with animals by recalling his time among ants.||insects colony bugs roommate
10|14|The Adventures of Milo and Otis|Brian Griffin|Brian tells Miss Emily about an unpleasant trip to the movies involving Milo and Otis.|The Adventures of Milo and Otis|cat dog film theater teacher
10|14|Cocaine and dollhouses|Peter Griffin|Peter is eager for Billy Finn the dolphin to go so he can resume his cocaine and dollhouse hobby.||drugs miniature furniture houseguest
10|14|Two hood ornaments|Peter Griffin, Billy Finn|Peter and Billy Finn picture what it would be like to have a pair of hood ornaments.||car fantasy dolphin decoration
10|14|Reunited|Peter Griffin|Peter boasts about his gift for reconciling couples, claiming he wrote a song on the subject.|Reunited (Peaches & Herb)|music duet couple soul ballad
10|15|Raccoon translator|Lois Griffin|Lois is fed up with Peter's purchases, especially a device for translating raccoon.||gadget animal language money trash
10|15|Cher impersonator|Peter Griffin|Peter says Joe traveled to Las Vegas to watch a disabled Cher impersonator perform.|Cher|wheelchair singer show drag
10|15|Weekly circumcision|Peter Griffin|Peter gives up his weekly circumcision appointment so that he can lend Mort Goldman a hand.||jewish doctor rabbi pharmacy
10|15|Complaint letters|Mort Goldman|Mort claims the Torah includes directions for writing letters of complaint.|The Torah|jewish scripture moses customer service
10|15|Fooling Lois|Peter Griffin|Peter devises a scheme to hide his absence from Lois, not realizing she is slipping out as well.||decoy sneaking trick bed dummy
10|15|Beatles alibi|Peter Griffin|Needing a cover story, Peter claims that he and his companions were at a Beatles concert.|The Beatles|excuse lie band music 1960s
10|15|RoboCop's day off|Peter Griffin|Peter persuades Joe to relax by arguing that RoboCop himself once took time off.|RoboCop|robot police cyborg vacation break
10|15|Man in the mirror|Glenn Quagmire|Quagmire says that the face looking back at him from the mirror belongs to somebody else.||reflection glenn identity guilt
10|15|Joe's insurance plan|Joe Swanson|Joe recalls being shortchanged by his insurer following the accident that disabled him.||wheelchair claim company legs medical
10|16|Buying Mort a star|Peter Griffin|Peter regrets paying to have a star named in honor of Mort Goldman.||astronomy space gift certificate waste
10|16|Ferdinand Magellan|Stewie Griffin|Stewie is willing to pardon Brian, much as explorer Ferdinand Magellan pardoned a sailor's false "Land Ho" calls.|Ferdinand Magellan|ship ocean prank voyage crew
10|16|Sitting ducks|Peter Griffin|Peter fears that the campers at Camp Fresh Start are easy targets, or sitting ducks.||danger killer weight loss birds
10|16|Peter's patter-singing|Peter Griffin, Lois Griffin|Lois finds fault with Peter's fast-talking singing style, and he defends himself with a performance of "America."||song musical vocals spoken
10|16|The Pirates of Penzance|Peter Griffin|Peter maintains that his performance held up an entire staging of The Pirates of Penzance.|The Pirates of Penzance|gilbert sullivan opera stage theater musical
10|16|Peter versus the Riddler|Peter Griffin|Peter threatens Patrick Pewterschmidt with the same treatment he once gave the Riddler.|Batman|villain question mark puzzle threat
10|16|Anal-retentive bandits|Joe Swanson|Joe likens the killer they are after to a crew of extremely fussy bandits.||neat tidy robbers perfectionist outlaws western
10|16|Scary teenagers|Peter Griffin|Peter argues for giving Patrick a chance, citing how he conquered his fear of intimidating teens.||youths afraid kids street
10|16|Peter's M*A*S*H moment||Peter eats a baby in a very dark take on Hawkeye's terrible memory from the last episode of M*A*S*H.|M*A*S*H|alan alda finale bus chicken
10|17|A night without Peter|Peter Griffin|Peter thinks back to the previous occasion when his friends went out and left him behind.||guys quagmire joe excluded clam
10|17|Kitten and gorilla|Peter Griffin|Peter notes that introducing a kitten to a gorilla failed to land him in the newspaper.|Koko the gorilla|ape cat zoo animals photo
10|17|Fender guard|Lois Griffin|Lois tells Brian he used to hang in the garage as a cushion for Peter's car.||bumper parking dog tennis ball
10|17|Attractive friends|Stewie Griffin|Stewie says Brian is fooling himself, like women who insist that their friends are good-looking.||denial girls pretty matchmaking
10|17|He's Shirtpants|Announcer|An announcer introduces a character known only as Shirtpants.||fake show clothes intro sitcom
10|17|Former life: Peter the doctor|Peter Griffin|Trying to imagine his forgotten past, Peter pictures himself as a physician who keeps the mood cheerful.||amnesia hospital memory bedside jokes
10|17|Former life: Quagmire at the cookie factory|Glenn Quagmire|With his memory gone, Quagmire guesses that he used to run machinery at a Danish cookie plant.||amnesia denmark butter tin worker
10|17|Former life: Brian the speechwriter|Brian Griffin|Brian supposes that before losing his memory he wrote speeches for the first Black president.|Barack Obama|amnesia politics white house writer
10|17|Former life: Joe the voice actor|Joe Swanson|Unable to remember his life, Joe pictures himself providing the voice of an animated bird.||amnesia recording studio booth cartoon
10|17|A simple trick|Glenn Quagmire|Quagmire grumbles about wasting his morning trying to train Brian to do one small thing.||dog training pet command teach
10|18|Watching paint dry|Peter Griffin|Peter rates children's television as even duller than watching paint dry.||boring wall kids programs
10|18|Separated at birth|Peter Griffin|Peter senses such a connection with Mother Maggie that he compares them to twins separated at birth.||siblings reunited host children's television
10|18|Year on a deserted island|Peter Griffin|Defending alone time for Stewie, Peter cites his year as a castaway with just a monkey for company.||stranded beach survivor ape isolation
10|18|Italian mom without bad kids|Peter Griffin|Peter says losing Jolly Farm Revue would leave him as lost as an Italian mother whose children behave.||yelling television family stereotype purpose
10|18|Bad audio basement show|Peter Griffin|Petey's Funhouse takes the cable access slot of a basement program with awful sound.||public tv microphone low budget
10|18|Evite|Peter Griffin|Peter ranks Lois as his life's second-biggest annoyance, trailing only Evite.|Evite|email online invitation party website
10|18|Frat house|Peter Griffin|Peter seeks support from the residents of a fraternity house.||college brothers bros students help
10|19|Horrible Dr. Seuss reading|Stewie Griffin|Stewie remembers his previous book reading as a dreadful event featuring Dr. Seuss.|Dr. Seuss|author children's rhymes bookstore audience
10|19|Peter's plume pen|Lois Griffin|Lois objects to the late-night noise Peter makes while writing with his feathered quill.||feather ink scratching bed sleep
10|19|Charles Bronson snuggles|Peter Griffin|Peter insists that tough, emotionless men want cuddles too, using Charles Bronson as his example.|Charles Bronson|actor death wish cuddle bed
10|19|Maverick and Goose|Stewie Griffin|Stewie compares meeting Penelope to the moment Maverick first encountered Goose.|Top Gun|pilots navy jets friendship soulmate
10|19|Joan of Arc|Stewie Griffin|Stewie asserts that powerful women always end up being trouble, naming Joan of Arc.|Joan of Arc|france saint warrior dating history
10|20|Baby on an airplane|Meg Griffin|Meg would rather sit beside a baby on a flight than return for another term of high school.||crying plane passenger seat travel
10|20|Peter's part-time jobs|Peter Griffin|Peter talks about his experience working various part-time jobs.||employment work gig hours
10|20|Kidnappers and recruiters|Stewie Griffin|Stewie likens the people who took Meg to military recruiters who seek out minorities.||army enlist targeting abduction paris
10|20|Inventing stuffing|Stewie Griffin|Stewie condemns a kidnapper to Hell alongside whoever first thought of stuffing a turkey.||thanksgiving cooking bird holiday inventor
10|20|Teamwork with Lewis and Clark|Stewie Griffin|Stewie rates his partnership with Brian against Lewis and Clark plus a fellow who flips canoes.|Lewis and Clark Expedition|explorers river boat tipping wilderness
10|20|Jacque-hammer||A visit to Paris brings out a pun that mixes a Frenchman's name with a road worker's tool.||jackhammer france construction jacques wordplay
10|20|Fancy restaurant violinist|Peter Griffin|Peter plays the violin at an elegant restaurant and makes a nuisance of himself.||music dinner strings diner annoying
10|21|Falling stick figure|Peter Griffin, stick figure|Peter chats with a tumbling stick figure who suspects that his wife is having an affair.||warning sign cheating drawing slipping
10|21|Russian coats|Joe Swanson|Joe advises against living in Russia, where bulky coats make it hard to know whom you are romancing.||winter fur cold dating moscow
10|21|Just for Eagles|Glenn Quagmire|Quagmire argues that bald eagles deserve the freedom to choose for themselves.||hair dye bird commercial government
10|21|Peter's knitting club|Peter Griffin|Peter mentions that his fellow knitters have been finding fault with his recent projects.||yarn needles sweater crafts criticism
10|21|Japanese girls at the mall|Peter Griffin|Peter describes sitting in a mall and observing Japanese girls giggle through ordinary conversation.||laughing shopping food court giggling
10|21|First creature on dry land|Peter Griffin|Peter asks if Brian feels superior, like the very first animal to step out of the sea.||evolution fish legs walking ocean smug
10|21|Not the Village People|Peter Griffin|Peter says government ruins things, as the Village People did for any cop, construction worker, and chief meeting up.|Village People|disco band costumes ymca group
10|21|Half-asleep construction worker|Peter Griffin|Peter is eager to lay off government employees, beginning with a drowsy construction worker.||road crew sign lazy tired fired
10|21|Chris drives to Vegas|Chris Griffin|With no government to stop him, Chris takes mescaline and heads for Las Vegas by car.||drugs hallucination desert road trip nevada
10|21|Town going to Hell|Lois Griffin|Lois worries that Quahog is falling to pieces now that it has no government.||anarchy chaos riot tea party
10|21|Tampon commercials|Peter Griffin|Peter protests that without government, ads for tampons have stopped using the usual blue liquid.||advertising feminine hygiene television regulation
10|21|Quagmire marries a giraffe|Glenn Quagmire|Quagmire weds a giraffe. Nine months later the baby has his head, but he swears it is not his.||wedding zoo animal father denial bride
10|22|British cutaway|Neville, Announcer|Neville and an announcer set up a cutaway in the style of a British version of the show.||england accent uk remake pub
10|23|Not worth it|Joe Swanson|Joe says the only guidance he gets from his chief is that some punk is not worth it.||police captain cop movie cliche
10|23|¡Muy Importante!|Joe Swanson|Joe tells Bonnie that he has been asked to be a guest on the program ¡Muy Importante!||spanish talk show latino television interview
10|23|Who is watching the city|Glenn Quagmire|Seeing the whole police force at McShooty's, Quagmire wonders who is left to protect Quahog.||cops bar crime night superhero
10|23|C.B. radio romance|Peter Griffin|Peter describes flirting with strangers over C.B. radio when Lois is away.||trucker handle breaker phone talk
10|23|A terrible thing|Peter Griffin|Peter consoles Joe by saying that everybody has done something awful.||guilt confession affair regret past
10|23|Making a mistake|Stewie Griffin|Stewie concedes that no one is free of errors.||oops regret wrong admitting baby
10|23|When Joe met Bonnie|Joe Swanson|Joe tells the story of how he and Bonnie first got together.||swanson couple romance undercover flashback
11|1|Second love|Peter Griffin|Peter feels like Lois's runner-up, comparing himself to Scottie Pippen beside Michael Jordan.|Scottie Pippen and Michael Jordan|basketball chicago bulls nba sidekick
11|1|Double play|Brian Griffin|Brian remarks that the Griffins lack the teamwork needed to pull off a double play.||baseball infield team sports fielding
11|1|How Nepal got its name|Peter Griffin|Peter muses about where the name of Nepal came from.||country himalayas origin everest geography
11|1|Weed whacker|Peter Griffin|Peter gets a nagging feeling that he left the weed whacker running back home.||yard tool lawn trimmer forgot
11|1|Chiropractor school|Peter Griffin|Peter thinks reaching Everest's summit before Ross Fishman could outdo his graduation from chiropractor school.||back doctor diploma mountain climbing
11|1|Blocking out the cold|Stewie Griffin|Stewie copes with freezing conditions by daydreaming about a Las Vegas getaway.||casino fantasy mountain warm trip
11|1|Top of the world|Brian Griffin|Brian marks Mount Everest as his territory, dog style, and claims the whole world.||summit pee mountain peak flag
11|1|Frozen pose|Peter Griffin|Peter wants the family to freeze in a funny position to amuse whoever eventually finds them.||bodies everest snow death statue
11|1|Birds need to fly|Peter Griffin|Peter argues that eating was as essential for them as flying is for birds.||survival cannibalism food natural airport
11|2|Meg visits the fire station|Peter Griffin|Peter thinks back to the first time Meg toured a firehouse.||firemen truck childhood firefighters pole
11|2|Lonely NBA stars|Lois Griffin|Lois supposes firefighters get as lonely as NBA players who are away on road trips.|NBA|basketball travel hotel athletes cheating
11|2|Playing pretend|Stewie Griffin|Stewie does an impersonation in which he takes on the role of Peter.||impression imitation dad costume
11|2|Cary Elwes fan letter|Peter Griffin|Peter enjoys sending fan mail to people such as Cary Elwes and waiting to see who answers.|Cary Elwes|actor princess bride celebrity reply
11|2|Never picked|Peter Griffin|Peter mourns the fact that nobody ever chooses him for anything.||team last rejected gym chosen
11|2|Unfortunate birthmark|Tom Tucker|Tom Tucker recounts the problems he had because of a badly shaped birthmark.||skin face news anchor
11|2|Taking criticism|Peter Griffin|Peter observes that hearing criticism is not always easy.||feedback insult review feelings
11|2|Hungry Hungry Alec Baldwins|Peter Griffin|Peter calls his Nielsen box the best toy around, apart from a tabletop game starring Alec Baldwins.|Hungry Hungry Hippos and Alec Baldwin|board actor marbles eating
11|2|Superman wish|Peter Griffin|Peter regrets that Clark Kent and Lois Lane never got together in a Superman episode he watched.|Superman|superhero romance reporter television kiss
11|2|Sandra Bernhard tickets|Peter Griffin|Peter hands the Nielsen administrator tickets to a performance by Sandra Bernhard.|Sandra Bernhard|comedian stand-up show bribe
11|2|Public radio|Peter Griffin|Peter says his loneliness has reached a level he last knew as a public radio host.|NPR|broadcast quiet voice microphone station
11|2|Workplace comedy|Peter Griffin|Peter uses his ratings power to demand more office sitcoms with characters who address the camera.||mockumentary television interview documentary
11|3|Stock car souvenir|Peter Griffin|Peter recalls bringing home a memento from a stock car race.|NASCAR|racing track crash fans tire
11|3|Weekend bully|Peter Griffin|Peter tells Quagmire to tune out the teasing, as he does with a bully who works weekends.||mean harassment ignoring insults bald
11|3|Ham radio|Glenn Quagmire|Quagmire's hobby of ham radio gets disrupted by signals from his radar gun.||operator static interference speed
11|3|Barefoot guy|Peter Griffin|Peter remembers a period when he was known as the guy without shoes.||feet hippie party college
11|3|Women ordering dessert|Stewie Griffin|Eager to tell Lois about her father's illness, Stewie feels as giddy as women ordering dessert.||restaurant cake excited friends giggling
11|3|Laughter is the best medicine|Stewie Griffin|Stewie pictures his ailing grandfather Carter spending time at a comedy club.||stand-up comedian sick cancer jokes
11|3|Drive-by witness|Stewie Griffin|Stewie happens to be watching when a drive-by shooting takes place.||crime police gang car testimony
11|3|Sniffing out cancer|Brian Griffin, Stewie Griffin|Stewie thinks dogs can detect cancer by smell, but Brian sets him straight.||nose myth disease scent
11|3|Kleenex|Stewie Griffin|Stewie uses Kleenex to argue that major companies always hide the truth.|Kleenex|tissue corporation cover-up business lie
11|3|Waiting for Lois to hang up|Stewie Griffin|Stewie loses patience as Lois chats on and on with Bonnie over the telephone.||talking call bored toddler
11|3|Press release|Peter Griffin|Peter puts out an official press release about his latest bathroom visit.||toilet announcement media reporters
11|4|Successful moves|Brian Griffin|Brian observes that certain men simply have a knack for charming women.||flirting dating smooth pickup
11|4|Stewie picks up chicks|Stewie Griffin|Stewie is ashamed of his own method for picking up chicks.||flirting birds dating pun
11|4|The stutterer|Stewie Griffin|Stewie lists women Brian has dated, among them one who had a stutter.||girlfriend speech date brought home
11|4|Heidi Klum and Seal split|Stewie Griffin|Stewie recalls a difficult assignment: breaking the news that Heidi Klum had left Seal.|Heidi Klum and Seal|celebrity breakup model singer divorce
11|4|Rabbit karate fight|Brian Griffin|Brian says the present trouble tops the tension of facing a rabbit at a karate tournament.||martial arts bunny match competition
11|4|Faking the alphabet|Stewie Griffin|Stewie recounts blanking on the letters after G and bluffing through the rest of the alphabet song.||abc singing forgot preschool
11|5|Bobby Briggs|Joe Swanson|Joe reveals the true story of how he lost the use of his legs.||drug dealer shooting wheelchair cop crippled
11|5|Rupert's sitter|Stewie Griffin|Stewie arranges for a babysitter to look after his teddy bear, Rupert.||childcare stuffed animal toy babysitting
11|5|Dunkin' Donuts case|Police Chief|Joe's chief puts him on the trail of a man who has been tampering with Dunkin' Donuts pastries.|Dunkin' Donuts|police butt food crime investigation
11|5|Joe's spare room|Glenn Quagmire|Quagmire finds it odd that Joe devotes a room to Bobby Briggs while his two children share one.||obsession evidence wall kevin susie
11|5|Predatory birds|Glenn Quagmire, Peter Griffin|Quagmire despairs about modern life, so Peter notes that the founding fathers had struggles too, namely predatory birds.|The Founding Fathers|eagles attack colonial history america
11|5|Real crooks|Peter Griffin|Peter asks why Atlantic City police are not chasing the kind of criminals seen in films and on television.||robbers movie bad guys arrest
11|5|Making a break|Peter Griffin|Peter thinks Bobby Briggs is breaking away, as South America once separated from Africa.||continental drift continents escape geology
11|5|Plane hijacking pun|Peter Griffin|Peter says that on his last flight, the airplane was taken over by gay hijackers.||airline passengers flamboyant wordplay
11|6|Inner-city youth|Peter Griffin|Hoping to motivate city kids, Peter asks Lois for props, including a chess set.||mentor students school hat
11|6|Peter's baby shower|Peter Griffin|Peter figures Lois will enjoy a surprise party as much as he enjoyed his own baby shower.||gifts guests celebration birthday
11|6|Bald guys|Stewie Griffin|Stewie believes that he and Sheldon share the special bond common to all bald men.||hair turtle friendship nod
11|6|Fake grocery store|Peter Griffin|Peter keeps Lois occupied by sending her to a phony supermarket.||shopping decoy set distraction surprise
11|6|Serious Putty|Stewie Griffin|Stewie promotes a no-nonsense alternative to Silly Putty called Serious Putty.|Silly Putty|toy product egg stern commercial
11|6|King Stewie|Stewie Griffin|Stewie imagines himself as a monarch while noting that nobody enjoys public humiliation.||royal crown throne court embarrassed
11|6|Edward Scissorhands|Stewie Griffin|Stewie says Lois is pretending to be someone she is not, and brings up Edward Scissorhands.|Edward Scissorhands|tim burton johnny depp blades hands
11|6|Weird stuff montage|Brian Griffin|Brian lists strange household events, including Peter's overheated backside and Meg's pills being swapped for Alka-Seltzer.|Alka-Seltzer|pranks fizz sleeping foam
11|6|9/11 blog|Peter Griffin|Peter says Lois's youthful phase has grown stale, much like the 9/11 blog he used to keep.|September 11 attacks|website writing internet bored
11|6|Dry cleaner or dance club|Mayor West|Mayor West cannot keep straight which place is his dry cleaner and which is a dance club.||nightclub laundry adam clothes mixed up
11|6|Not what they used to be|Peter Griffin, Lois Griffin|Peter and Lois each acknowledge that age has changed them.||older marriage youth body couple
11|6|Conway Bieber|Peter Griffin|Peter introduces a musical act that crosses Conway Twitty with Justin Bieber.|Conway Twitty and Justin Bieber|country pop singer hair performance mashup
11|7|Meg's fantasy, part 1|Meg Griffin|Meg daydreams about sharing an outer space adventure with Kent Lastname.||crush astronaut romance dream
11|7|Working at the diner|Peter Griffin|Peter offers to cover a shift at the diner for Janis.||waitress restaurant uniform coffee
11|7|Printing press obsession|Stewie Griffin|Stewie says Meg is as fixated on Kent as the inventor of the printing press was on his machine.|Johannes Gutenberg|crush printer book history
11|7|Meg's fantasy, part 2|Meg Griffin|Meg drifts into a second daydream starring her crush, Kent Lastname.||romance dream love school boy
11|7|Mayor West's job swap|Mayor West|Mayor Adam West and a bird switch roles with each other.||trade worm nest exchange
11|7|Jewish See 'n Say|Brian Griffin|Brian hears his own cough and thinks of a Jewish edition of the See 'n Say toy.|See 'n Say|pull string sounds sick phlegm
11|7|Heart condition|Meg Griffin|Friends praise Meg for having her heart in the right place, but she says that is not true.||chest medical anatomy literal organ
11|7|Girls are terrible|Meg Griffin|Meg complains that girls are two-faced and hand out compliments they do not mean.||fake friends gossip catty
11|7|Chris's dark side|Meg Griffin|Meg warns Kent that Chris has a darker side to him.||evil brother secret scary
11|7|Felicity cuts her hair|Chris Griffin|Chris recalls Meg supporting him through the shock of Felicity's famous haircut.|Felicity|keri russell curly short tv drama
11|8|Two turtledoves|Peter Griffin|Money is too tight for Peter to match the present that he gave Lois last Christmas.|The Twelve Days of Christmas|birds gift holiday expensive
11|8|Mud hut|Joseph, Peter Griffin|Joseph, played by Peter, remembers an earlier date that ended in a letdown.||bible nativity house woman disappointed
11|8|Virginity coach|The Virgin Mary, Lois Griffin|Mary, played by Lois, credits a skilled virginity coach for helping her resist Joseph.|The Nativity|bible chastity abstinence trainer
11|8|Greek oracle|Robbie, Brian Griffin|Robbie, played by Brian, is excited about the arrival of an oracle from Greece.||bible prophet fortune future ancient
11|8|Visit from an angel|The Virgin Mary, Lois Griffin|Mary, played by Lois, recounts how an angel came to call on her.|The Annunciation|bible nativity pregnant gabriel heaven
11|8|Ben Him and Ben Her|Joseph, Peter Griffin|Joseph, played by Peter, is astonished to learn that Bethlehem has movies.|Ben-Hur|theater film pun bible epic
11|8|God picks the baby's name|Angel, Bruce|The angel, played by Bruce, offers to bring the couple's list of names to God for a decision.||jesus bible nativity choosing heaven
11|8|A real lemon|Dr. Hartman|Dr. Hartman mentions another miraculous birth, in which the mother's drinking caused trouble for her child.||doctor alcohol pregnant fruit bible
11|9|Nathaniel Hawthorne|Chris Griffin|Stung by criticism of his essay, Chris points out that he is no Nathaniel Hawthorne.|Nathaniel Hawthorne|scarlet letter author writer school homework
11|9|Stray cat at school|Peter Griffin, Lois Griffin|Peter defends letting Chris roam school like a stray cat, since some strays land good jobs.||education kitten career office
11|9|Hooked on a Feeling|Lois Griffin|Lois frets about how Chris will manage once his parents have died.|Hooked on a Feeling|song music future alone singing
11|9|Fortune cookies|Peter Griffin|Peter remarks that the truth can be hard to hear, as fortune cookies demonstrate.||chinese restaurant message paper honest
11|9|Peter's Eurotrip|Lois Griffin|Lois brings up Peter's earlier visit to Europe, which he did not enjoy.||vacation travel tourist abroad
11|9|Fun camp|Peter Griffin|Peter tells Chris that enjoying camp is entirely up to the camper.||summer cabin kids space attitude
11|9|Peter in the Boy Scouts|Peter Griffin|Peter thinks back to his difficult stint as a Boy Scout.|Boy Scouts of America|badge uniform troop camping childhood
11|9|Over-exaggerating Italian|Technician|A technician says one shuttle is kept on hand for any Italian who needs to exaggerate something.||space nasa rocket gestures stereotype
11|9|Fake friends|Peter Griffin|Peter says certain friendships are phony, like those between men whose wives are pals.||husbands awkward couples small talk
11|9|Fraud|Chris Griffin|Chris argues that people always know when someone is faking it.||impostor phony pretending exposed
11|9|Cougar chick|Stewie Griffin|Stewie cites the cougar that Peter once brought home as proof that anybody can slip up.||older woman wildcat animal pun
11|9|Funny waiter|Stewie Griffin|Stewie will not be sorry to leave behind a waiter who believes he is hilarious.||restaurant jokes server annoying table
11|9|Who wore it better|Stewie Griffin|Stewie is sorry that he lost his chance to outdress Jessica Alba.|Jessica Alba|fashion magazine outfit dress comparison
11|9|First marital aid|Peter Griffin|Peter remembers a bedroom device that his great-grandfather came up with.||invention ancestor antique griffin
11|9|Canadian Horror Story||A gag imagines American Horror Story as a Canadian show.|American Horror Story|canada scary fx series
11|10|Theater kid|Peter Griffin|Peter reveals that he did some theater of his own in the past.||drama stage acting school performer
11|10|The other brother|Chris Griffin|Chris hopes that he fits into his seat better than he did on an earlier occasion.||theater chair squeeze tight fat
11|10|Understudies|Stewie Griffin|Stewie complains about shows that swap in an understudy at the last moment.||replacement actor stage broadway performance
11|10|Moise the bar mitzvah clown|Peter Griffin|Peter gripes about Quahog's poor entertainment, including Moise, a clown with hardly any energy.||jewish party tired performer boring
11|10|Beaker in human resources|Stewie Griffin|Stewie recalls heading up human resources for the Muppets and dealing with Beaker.|The Muppets|hr office employee meeping lab
11|10|Squeezed like ketchup|Brian Griffin|Brian feels that he is being drained to the last drop, like a ketchup bottle.||condiment heinz squirt exhausted
11|10|I Can't Believe It's Not Butter!|Brian Griffin|Brian remembers secretly swapping the butter substitute Peter eats for the genuine article.|I Can't Believe It's Not Butter!|margarine spread prank tub toast
11|10|Harsh town|Brian Griffin|Brian says that New York is capable of being a cruel place.||city manhattan rude tough street
11|10|Figuring out Stuart Little|Stewie Griffin|Stewie notes that Peter needed a full year to make sense of Stuart Little.|Stuart Little|mouse movie confused family adopted
11|10|Stanley Kowalski|Stewie Griffin|Stewie wants a ride to a New York playwrights' party whose guest list includes Stanley Kowalski.|A Streetcar Named Desire|marlon brando tennessee williams stella theater
11|11|Out of place in Sweden|Peter Griffin|Peter fears he will stand out at Harvard as much as a Black man in Sweden.||university misfit scandinavia different
11|11|Helen Keller at Harvard|Peter Griffin|Peter is thrilled that his Harvard dining hall is the one where Helen Keller used to eat.|Helen Keller|college cafeteria blind deaf food
11|11|Divorced guy apartment|Glenn Quagmire|Facing a costly split from Charmese, Quagmire pictures living in a bleak apartment for divorced men.||bachelor lonely marriage sad rental
11|11|President Snow|Peter Griffin|Peter believes everybody has some good in them, but he draws the line at the villain of The Hunger Games.|The Hunger Games|movie donald sutherland evil
11|11|Someone for everyone|Glenn Quagmire|Quagmire assures Charmese that every person has a match, even a self-absorbed criminal.||dating narcissist mirror love creep
11|11|Doctors make mistakes|Peter Griffin|Peter says that nobody is perfect, and that doctors are no exception.||surgery hospital error medical malpractice
11|11|It's a Wonderful Life|Glenn Quagmire|Quagmire resolves to sleep with a man, in a bit that evokes It's a Wonderful Life.|It's a Wonderful Life|george bailey bridge christmas divorce
11|11|Peter's Spanish soap opera|Peter Griffin|To prove men can be passionate, Peter reminds Quagmire of his role in a Spanish soap opera.|Telenovelas|latino drama actor romance television
11|11|Peter's idea of Beowulf|Peter Griffin|Peter hears the title Beowulf and pictures another Teen Wolf movie, with Scott Baio as the star.|Teen Wolf; Scott Baio|harvard english epic werewolf
11|12|Peter's sleep apnea|Peter Griffin|Peter worries that his strange breathing at night might kill him.||snoring bed choking health
11|12|Victorian stripper|Peter Griffin|Peter thinks of a stripper from the Victorian era as a way to keep himself and Lois in bed.||corset old-fashioned dance ankle burlesque
11|12|Ringo as Prince Charming|Brian Griffin|Brian says every woman pictures Prince Charming differently, and for one of them he is Ringo Starr.|Ringo Starr|beatles drummer fairy tale romance
11|12|El Presidente|--|In the uncensored episode, Mexico's president and first lady send Valentine's greetings after Consuela's segment.||mexican politician spanish holiday maid
11|12|Quick change|Stewie Griffin|Stewie points to the Kennedy assassination as proof that everything can change within a minute.|Assassination of John F. Kennedy|jfk dallas jackie history sudden
11|13|Teslik shoes|Chris Griffin|Chris wears Teslik shoes, a brand favored by athletes from Latvia.||sneakers off-brand cheap sports footwear
11|13|Last year in high school|Chris Griffin|Chris recalls that just a year ago, being heavy and wearing a baseball cap made a student popular.||cool trend fashion fat hat
11|13|Door-to-door vacuum salesman|Peter Griffin|Peter looks back on his job going from house to house selling vacuums.||cleaner sales pitch carpet demonstration
11|13|Shoes make the man|Chris Griffin|Chris declares that a man is defined by what he wears on his feet.||sneakers footwear status style
11|13|Dive bars|Chris Griffin|Chris feels just slightly superior to folks who adore dive bars.||hipster pub drinking snob grimy
11|13|Dave Griffin|Stewie Griffin|Stewie tells Brian not to doubt his ability to get things done.||relative persuade influence favor
11|13|Buzz Lightyear misses Stewie|Stewie Griffin|Buzz Lightyear longs to hear Stewie sing "You Needed Me" again.|Toy Story and Anne Murray|toy pixar song astronaut lullaby
11|13|Georgia O'Keeffe|Stewie Griffin|Stewie contends that an artwork's true meaning is known only to its creator, such as Georgia O'Keeffe.|Georgia O'Keeffe|painting flowers painter museum gallery
11|13|Booger bomb|Peter Griffin|Peter confesses to a habit of hiding boogers inside novels by the Brontës.|The Brontë sisters|bronte library book snot nose gross
11|14|Steven Chu|Peter Griffin|Peter says that falcons demand respect, just as former energy secretary Steven Chu does.|Steven Chu|physicist cabinet bird politician scientist
11|14|American Airlines magazine|Peter Griffin|A story written by Peter gets read in the American Airlines in-flight magazine.|American Airlines|plane passenger seat pocket article author
11|14|Live! With Kelly and Peter|Peter Griffin|Peter is relieved that he need not go back to cohosting a talk show with Kelly.|Live! with Kelly and Michael|ripa morning television host job
11|14|Mary Kay|Lois Griffin|Lois is glad that she can avoid becoming a Mary Kay seller.|Mary Kay|makeup cosmetics saleswoman pink cadillac
11|14|Lois's voiceover work|Stewie Griffin|Stewie pictures what sort of voiceover jobs might suit Lois.||recording narrator nasal commercial microphone
11|14|Williams-Sonoma|Lois Griffin|Lois figures that phone sex earnings would let her buy cookware at Williams-Sonoma.|Williams-Sonoma|kitchen store expensive shopping money
11|14|Stu Man Group|Stewie Griffin|Stewie feels ready to act again, having done little since performing in the Stu Man Group.|Blue Man Group|paint drums stage percussion theater
11|14|Swear word on the air|Stewie Griffin|Stewie says work dried up for him once he cursed during a broadcast.||profanity live television career fired
11|14|Quagmire steers Peter wrong|Glenn Quagmire|Quagmire insists that his advice is sound, though he once sent Peter to a gynecologist.||doctor exam women appointment recommendation
11|14|Bad stomach|Peter Griffin|A beef bowl upsets Peter's stomach and calls to mind an earlier digestive disaster.||diarrhea bathroom food toilet sick
11|14|Seat filler for fetuses|Peter Griffin|Peter says that listening to his friends would have cost him work as a stand-in for fetuses.||womb ultrasound pregnant job placeholder
11|14|Peter's anime phase|Lois Griffin|Lois tells Bonnie she once kept quiet about Peter's enthusiasm for anime.|Anime|japanese cartoon costume hobby fan
11|15|The horse whisperer|Joe Swanson|Joe thinks back to when he worked as a horse whisperer.|The Horse Whisperer|ranch animal trainer cowboy quiet
11|15|Palm frond waver|Peter Griffin|Peter says his last new experience was a job fanning people with palm fronds.||leaf servant egypt pharaoh breeze
11|15|Winning the marathon|Peter Griffin|Peter says only his marathon victory gave him a thrill comparable to skydiving.||race running finish line cheating
11|15|Trashing the host|Peter Griffin|Peter is as determined to skydive as gay guests are to gossip about whoever threw the party.||insult catty leaving
11|15|Islamic café|Peter Griffin|Peter informs Lois that he plans to pass some time in Islamic cafés.||muslim coffee middle east mahmoud
11|15|Racquetball phase|Lois Griffin|Lois remembers when Peter treated every place he went as a racquetball court.||sports racket ball goggles bouncing
11|15|Good actor|Peter Griffin|Peter claims to have acting talent, citing how he behaved when Lois took the kids and left.||pretending sad performance husband alone
11|15|Chameleon hiding on Courtney Love|Peter Griffin|Peter promises to go unnoticed undercover, comparing himself to a chameleon hiding on Courtney Love.|Courtney Love|lizard camouflage singer disguise
11|15|Australian in a Jewish bakery|Peter Griffin|Peter compares his skill at blending in to that of an Australian inside a Jewish bakery.||undercover disguise accent deli bread
11|15|Ending with Nathan Lane|Peter Griffin|Mahmoud's gun reminds Peter of how he always expected an embrace with Nathan Lane to end.|Nathan Lane|actor hostage broadway death held
11|15|Peter lands in Angry Birds||Peter skydives straight into a level of the phone game and flattens every pig but one.|Angry Birds|parachute mobile app green pigs
11|16|Tricia's mom reviews her report|Tricia Takanawa|Tricia Takanawa endures her mother's harsh opinion of her news story.||asian reporter parent criticism television
11|16|Channeling anger|Peter Griffin|Peter copes with his temper by having the family bathe together.||tub water rage calm soap
11|16|Realistic home economics|Meg Griffin|Meg describes a home economics course that was a little too true to life.||class school cooking marriage teacher
11|16|Joyce Kinney anchors the news|Tom Tucker|Tom Tucker brings up how things go when Joyce Kinney is in charge of the newscast.||anchorwoman desk television broadcast sexist
11|16|Mayor West's strange exam|Dr. Hartman|A past checkup leads Dr. Hartman to suspect that something is not right with Mayor West.||doctor medical patient test adam
11|16|UN interpreter|Peter Griffin|Peter thinks back to his time translating at the United Nations.|United Nations|translator language diplomat headphones world leaders
11|16|Tyrannosaurus frustration|Peter Griffin|Peter is as frustrated as a tyrannosaurus whose short arms leave it unable to please itself.||t. rex dinosaur tiny reach
11|16|Mixed feelings about the mailman|Glenn Quagmire|Quagmire charges Brian with being of two minds about the mail carrier.||dog barking postal letter
11|16|Raiders director's cut|Peter Griffin|Peter is eager to get back to his director's cut of Raiders of the Lost Ark.|Raiders of the Lost Ark|indiana jones movie boulder extended
11|16|Too cool for the trial|Peter Griffin|Peter acted far too cool to pay attention during the court case.||jury courtroom sunglasses juror bored
11|17|New pope|Peter Griffin|Peter says meeting Cleveland's replacements feels as odd as a new pope settling into the Vatican.|The Vatican|neighbor moving catholic rome house
11|17|Stewie's eating disorder|Stewie Griffin|Stewie blames constant remarks about his weight for giving him an eating disorder.||anorexic body image diet mirror
11|17|Loved by the French|Glenn Quagmire|Quagmire insists that the people of France adore him.||paris fans popular comedy
11|17|Let's go to Montreal|Glenn Quagmire|Quagmire talks his friends into a Canadian trip with a pitch about Montreal.||song canada vacation travel quebec
11|17|Great liar|Peter Griffin|Peter brags about how skilled he is at lying.||dishonest fib story trick deceive
11|17|Davy Crockett|Glenn Quagmire|Quagmire doubts that staying alive in the wild is truly so hard, bringing up Davy Crockett.|Davy Crockett|frontier woods survival coonskin cap pioneer
11|17|Beach guy|Peter Griffin|Peter says that he is not suited to forests and prefers soaking up the view at the beach.||ocean sand shore relaxing sunset
11|17|Mr. Mom|Glenn Quagmire|Quagmire says that he has watched the movie Mr. Mom on four occasions.|Mr. Mom|michael keaton film 1980s plane comedy
11|17|Curling finals|Canadian Guy|Mexico and Canada meet on the ice to decide the curling championship.||broom stone sport winter olympics
11|17|Peter's Edna Garrett doll|Stewie Griffin|Stewie sees Peter's attachment to an Edna Garrett doll as similar to the volleyball friendship in Cast Away.|Cast Away and The Facts of Life|tom hanks island lonely mrs.
11|17|Impressionable Peter|Brian Griffin|Brian remarks on how readily Peter is influenced by whatever is around him.||copying gullible imitate behavior easily
11|17|Thousand-mile sheet|Stewie Griffin|Stewie doubts that retraining Peter could be tougher than folding a bedsheet a thousand miles long.||laundry fabric huge chore
11|17|Inspector Gadget's one-night stand|Stewie Griffin|Stewie says he can forget Peter as quickly as Inspector Gadget forgets a brief fling.|Inspector Gadget|cartoon detective robot date woman
11|18|Deep voice contest|Peter Griffin|Peter and Joe compete to see which of them can speak in the lower voice.||bass talking low competition
11|18|Secret admirer|Lois Griffin|Lois says that she, like Carly Simon, has somebody pining for her in secret.|Carly Simon|singer crush love letter mystery
11|18|Closing P. Diddy's mouth|Brian Griffin|Brian says a man has been employed just to shut P. Diddy's mouth.|P. Diddy|rapper jaw open hired assistant
11|18|Silver bullets|Peter Griffin|Peter names silver bullets as the poorest invention of all time.||werewolf gun ammunition monster
11|18|Shakespeare at the park|Peter Griffin|Peter says Lois is in his debt because he sat through outdoor Shakespeare with her.|William Shakespeare|play theater boring favor stage
11|18|Stewie's secret with women|Stewie Griffin|Stewie offers to teach Brian the method behind his luck with the ladies.||flirting dating pickup playground advice
11|18|Lois's softball chatter|Glenn Quagmire|Quagmire demonstrates that Lois only believes that she understands sports.||baseball team dugout cheering talk
11|18|Living toys|Tourguide|A toy factory guide explains that an armed guard stands by in case any toy comes alive and flees.|Toy Story|tour gun escape rupert recall
11|18|Peter makes new friends|Peter Griffin|Peter discovers that forming friendships does not come easily to him.||lonely buddies meeting people awkward
11|18|Saving wild giraffes|Brian Griffin|Brian notes that a real giraffe is rescued whenever somebody buys a toy one.||charity donation africa stuffed animal
11|18|The Rocky Dennis movie|Lois Griffin|Lois says Peter has not behaved this way since watching the film about Rocky Dennis.|Mask|cher face deformity emotional 1985
11|19|Spanish picnic|Stewie Griffin|Stewie says that his last park visit ended with him wandering into a Spanish family's picnic.||party food latino barbecue lost
11|19|Promise to a sick kid|Peter Griffin|Peter assures a hospitalized child that he will hit a home run.||baseball hospital bat softball dying
11|19|Brian left in the car|Stewie Griffin|Stewie is shocked that Brian was shut inside a sealed car while everyone attended Horace's funeral.||dog hot parked summer suffocating
11|19|Good order|Peter Griffin|Peter tells Jerome that Horace's death was awful, on par with a waiter failing to compliment his order.||restaurant menu server approval food
11|19|Meg roll|Meg Griffin|Meg expects that the funeral home will be a step up from the last job she had.||work sushi employment restaurant wrap
11|19|Moving on after JFK|Peter Griffin|Peter urges the guys to put the past behind them, as the Secret Service did after Kennedy's assassination.|Assassination of John F. Kennedy|agents dallas president guilt failure
11|19|New day dawning|Peter Griffin|Peter responds to the news that the Drunken Clam is shutting down.||bar closed sad sunrise horace
11|19|Doing things sober|Peter Griffin|Peter tells Lois how it went when he and his friends last attempted activities without alcohol.||drinking beer guys boring awkward
11|19|Uptight Vietnam vet|Chris Griffin|Chris says Meg is as tense as an Asian American veteran of the Vietnam War.|Vietnam War|soldier army nervous sibling insult
11|19|An alternative to drinking|Peter Griffin|Peter hunts for something to do that could take the place of alcohol.||hobby sober bar beer substitute
11|19|Testing Chris|Peter Griffin|During his last stretch at home, Peter kept checking whether Chris was autistic.||counting exam family diagnosis
11|19|The turn-of-the-century Clam|Peter Griffin|Peter tells of ancestors of the guys spending time at the Clam around the turn of the century.||old-fashioned bar history joe quagmire horace
11|19|Blackmail|Meg Griffin|Meg threatens to reveal to Jennifer Connelly who keeps sending her dog heads by mail.|Jennifer Connelly|actress package stalker secret threat
11|19|Crazy like a serial killer|Stewie Griffin|Stewie judges Peter to be every bit as unhinged as a serial killer.||murderer insane psycho basement
11|19|Kathleen Turner's mirror|Peter Griffin|Peter says they will pardon Joe in time, as Kathleen Turner's mirror eventually pardoned her.|Kathleen Turner|actress aging reflection forgiveness looks
11|19|Siblings like the Mannings|Meg Griffin|Meg tells Chris that brothers and sisters stay loyal, pointing to the Manning family.|Peyton and Eli Manning|football quarterback nfl support
11|19|Joanie's new boyfriend||Joanie Cunningham has a new boyfriend in a gag built on the spinoff Joanie Loves Chachi.|Joanie Loves Chachi|happy days emily osment sitcom
11|20|Outsourced bullies|Chris Griffin|Chris says his school's bullies are so overworked that their duties have been sent to India.||call center phone harassment offshore
11|20|Andy Griffith|Brian Griffin|Brian warns that innocent appearances can deceive, with Andy Griffith's wholesome show as his example.|The Andy Griffith Show|mayberry sheriff small town whistle
11|20|Being scared|Meg Griffin, Chris Griffin|Meg cannot think of a time when she was more frightened, but Chris can.||fear afraid terrified memory siblings
11|20|Peter's sense of wonder|Peter Griffin|Peter has his sense of wonder taken away from him.||childlike magic stolen imagination loss
11|20|Peter's big decisions|Lois Griffin|Lois objects to Peter making major choices without asking her first.||marriage impulsive farm husband consult
11|20|Trojan horse|Lois Griffin|Peter sells the farm move as a grand adventure, like the family's invasion of Troy.|The Trojan War|greek wooden soldiers hiding ancient
11|20|Striking gold|Stewie Griffin|Farm life leaves Stewie feeling like one of the first miners to find gold in California.|California Gold Rush|prospector 49er river pan nugget
11|20|Larry|Peter Griffin|Peter has a pal named Larry with whom he passes hours without exchanging a word.||silent friend buddy quiet neighbor
11|20|The Specific store|Lois Griffin|Lois gripes that Peter splits his days between the General store and the Specific store.||shopping pun country town items
11|20|Another failed business|Peter Griffin|Peter feels guilty at the thought of adding to his list of collapsed businesses.||bankrupt shop closing entrepreneur farm
11|20|Graduation speech|Peter Griffin|Peter considers himself talented at addressing graduating classes.||commencement college cap gown podium
11|20|Risk takers|Peter Griffin|Peter tells Lois that taking chances has always been part of who they are.||daring gamble danger couple bold
11|20|Kid Rock concert|Stewie Griffin|Stewie fears that buying cough medicine might have ended as badly as a certain Kid Rock concert.|Kid Rock|music show crowd drugs pharmacy
11|20|A hole in the ground|Lois Griffin|Lois uses an old saying about Peter's inability to identify his own backside.||butt ass idiom literal
11|21|Entertaining the in-laws|Peter Griffin|Peter ranks a Pride celebration well above hosting his wife's parents while she is at work.||carter babs awkward parade boring
11|21|One more day of summer|Peter Griffin|Peter says that his only prize ever was a single additional day of summer.||contest winner vacation season beach
11|21|Mort's cousin opens for Celine Dion|Brian Griffin|A cousin of Mort Goldman serves as the warm-up act before Celine Dion performs.|Celine Dion|las vegas comedian singer concert jewish
11|21|Sucking up the smoke|Stewie Griffin|Stewie explains that the Bellagio vacuums out its cigarette smoke and pipes it to inferior hotels.|Bellagio|casino las vegas ventilation cheap air
11|21|Hosting the Oscars|Stewie Griffin|Stewie takes on the job of emceeing the Academy Awards.|Academy Awards|seth macfarlane host ceremony monologue
11|21|Convention at the hotel|Desk clerk|A desk clerk says that a convention of promiscuous women has filled every room in the hotel.||las vegas lobby booked reservation
11|21|Doing worse with Peter|Stewie Griffin|Stewie assures Brian that traveling with Peter would have gone even more poorly.||trip las vegas partner gambling
11|21|Brian's cosmetic surgery|Brian Griffin|Brian plans to spend his winnings on plastic surgery.||facelift doctor vegas money vanity
11|21|Gamble on anything|Stewie Griffin|Stewie informs Brian that Las Vegas will take a bet on anything at all.||wager casino odds sportsbook betting
11|21|Loan shark|Brian Griffin|Brian fears that the man who lent them money means business.||debt gangster vegas threatening mob
11|21|Brian's personal business|Brian Griffin|Brian uses some of his gambling winnings to settle a private matter.||money vegas casino errand rich
11|21|Stewie wants his daddy|Stewie Griffin|In a tight spot, Stewie wishes for his father, whom he credits with always having the answer.||peter help advice trouble vegas
11|21|Milking it|Stewie Griffin|Stewie frets that Lois would exploit his and Brian's deaths for sympathy.||mourning funeral attention grief mother
11|22|Armenian neighbors|Stewie Griffin|Stewie schemes to get even with the Armenian family next door.||revenge plot noise feud
11|22|Attic painting|Peter Griffin|Peter hopes that an ancestor would take pride in how well he has done.||portrait griffin relative art old
11|22|Small talk|Chris Griffin|Chris finds it a struggle to make casual conversation with people.||awkward chatting party social stranger
11|22|Country club dream|Peter Griffin|Peter likens the Barrington Country Club to something from a gay man's dream.||fancy rich preppy golf paradise
11|22|Dig 'Em did not make it|Peter Griffin|Peter tells Lois some kids never succeed, naming Dig 'Em the cereal frog as proof.|Honey Smacks|mascot kellogg's breakfast failure
11|22|Peter's prank calls|Peter Griffin|Peter describes his history of placing prank calls.||phone telephone joke crank mischief
11|22|Buckle hat|Carter Pewterschmidt|Carter credits the Barringtons with being first to put a buckle on a hat.||pilgrim invention family wealthy history
11|22|Eating catnip|Peter Griffin|Peter marvels at rising from catnip eater to Barrington Country Club member.||cat drug high herb rich
11|22|Believing weird stuff|Peter Griffin|Peter remarks that religions hold some peculiar beliefs.||faith church scripture strange god
11|22|Clementine in the locker room|Carter Pewterschmidt|Carter's fondest club memory is strolling the locker room while sharing pieces of a clementine.||orange fruit old men naked snack
11|22|Backwards-knee birds|Peter Griffin|Peter urges Carter to be as daring as those birds whose knees bend the wrong way.||flamingo legs brave courage crane
11|22|The University of Arizona|Peter Griffin|Peter says admission to the club's Barrington Room is tougher than getting into the University of Arizona.|University of Arizona|college acceptance exclusive party school
12|1|Grossing out the new guy|Peter Griffin|Peter figures out that it was his bad breath that disgusted a new acquaintance.||mouth smell stink mint coworker
12|1|Four-hour erection|Peter Griffin|Peter compares Lois's stubbornness to the lasting side effect named in medication warnings.||pill commercial doctor drug persistent
12|1|Hurry-Up Shrimp|Peter Griffin|Peter is startled to discover week-old shrimp still lodged in his mouth.||seafood restaurant teeth gross old
12|1|George McFly|Lois Griffin|Lois warns Peter that someone is making a fool of him, as happened to George McFly.|Back to the Future|biff bully marty gullible knock
12|1|Nature documentary|Peter Griffin|Peter is offended at hearing that his search for treasure is a dumb idea.||animals narrator wildlife hunt map
12|1|Peas in a pod|Joe Swanson|Joe gets the cold shoulder from Peter, who suspects that he has found a promising clue.||vegetables treasure friends rival secret
12|1|Bald men in incubators|Stewie Griffin|Stewie describes Peter putting bald men in hospital incubators and caring for them like infants.||nursery newborn babies nurse
12|1|Ice cream stop|Peter Griffin|Peter grumbles about Lois wanting to pause for ice cream.||cone dessert driving trip delay
12|1|The new Lois|Peter Griffin|Peter swaps Lois out and puts reporter Tricia Takanawa in her place.||replacement wife asian treasure hunt
12|1|Believe|Peter Griffin|Peter's setup for a cutaway transports everyone into the Drunken Clam.||meta bar teleport treasure transition
12|1|Escape to the strip club|Peter Griffin|Peter uses a cutaway to flee from Lois and arrive at a strip club.||meta dancers getaway teleport argument
12|2|The bad priest|Peter Griffin|Peter is convinced that his priest holds a grudge against him.||church confession catholic sermon paranoid
12|2|Shopping without Lois|Peter Griffin|Peter admits that his previous shopping trip without Lois went terribly.||store groceries clothes disaster alone
12|2|Reassignment surgery|Peter Griffin|Peter trusts Dr. Hartman because the doctor once performed his reassignment surgery.||operation hospital gender elmer patient
12|2|Spoken jazz|Peter Griffin|Peter is pleased that he now cuts a striking silhouette during his spoken jazz act.||beatnik poetry shadow music chip
12|2|Cramping Stewie's style|Stewie Griffin|Stewie fears that Chip will get in the way of his social life.||vestigial twin tagalong embarrassing cool
12|2|New musket|Peter Griffin|Peter is excited for Chip to see the musket he just acquired.||gun colonial antique rifle shooting
12|2|Honest like George Washington|Peter Griffin|Peter puts his truthfulness on a level with George Washington's.|George Washington|cherry tree president lie founding father
12|2|Parent-teacher-cheetah meeting|Peter Griffin|Peter says tennis with Chip hurts more than a parent-teacher conference that includes a cheetah.||school wild cat watching match
12|2|Reincarnated as an airbag|Peter Griffin|Peter would choose to come back in his next life as an airbag.||car crash afterlife chest inflate
12|2|Full-of-life Peter|Lois Griffin|Lois thinks back to a time when Peter had passion and energy.||young husband enthusiastic past marriage
12|2|Predictable choice|Peter Griffin|Peter takes credit for creating a "Choose Your Own Adventure" book about pie in bed.|Choose Your Own Adventure|reading options dessert page author
12|2|The creation of techno music|Peter Griffin|Peter expects that ditching Chip will be as simple as inventing techno was.||electronic dance beat dj club
12|2|Peter's bar mitzvah|Peter Griffin|Peter would sooner remain at home and get ready for his bar mitzvah.||jewish hebrew torah ceremony studying
12|2|Quantum Creep||A time traveler named Sam jumps into other people's lives and behaves terribly once he gets there.|Quantum Leap|sam beckett scott bakula science fiction
12|3|First Model T|Peter Griffin|Peter likens Quagmire to the first person in the neighborhood with a Model T.|Ford Model T|antique car henry old-fashioned envy
12|3|Safe-sex costume|Lois Griffin|Lois comes across an old outfit of Chris's, a costume shaped like a condom.||halloween rubber latex closet dress up
12|3|Intense relationship|Stewie Griffin|Stewie sums up his bond with Oscar as an intense one.||teddy bear breakup drama toy rupert
12|3|Being different|Glenn Quagmire|Quagmire encourages Sonja not to fear standing apart from others.||unique weird unusual kinky glenn
12|3|No rush|Peter Griffin|Peter advises Quagmire to slow down before he settles on anything.||patience waiting hurry marriage decision
12|3|Fire engine freak-out|Stewie Griffin|Stewie doubts Brian's advice, considering how he loses control around fire engines.||siren howling dog truck barking
12|3|Blue and Yellow break up|Stewie Griffin|Stewie hopes that Rupert will cope with a breakup better than Blue and Yellow did.||colors green separation teddy bear
12|3|Forrest Gump|Peter Griffin|Peter says that love makes people behave strangely, with Forrest Gump as his example.|Forrest Gump|tom hanks jenny running movie
12|3|Apple picking|Joe Swanson|Joe is caught off guard when Quagmire skips their apple-picking outing.||orchard fruit fall autumn missing
12|3|Adam Levine dog whistle|Stewie Griffin|Stewie warns Brian that he owns a dog whistle modeled on Adam Levine.|Adam Levine|maroon 5 singer high-pitched falsetto
12|3|Oscar takes it hard|Stewie Griffin|Stewie is concerned that Oscar may not be coping with their split.||teddy bear dumped heartbreak toy
12|4|Brian's rain gear|Peter Griffin|Peter says that Brian goes nude at all times except when Lois puts him in rain clothes.||dog raincoat boots naked yellow
12|4|Meg's birth certificate|Meg Griffin|Meg reveals that the name on her official records is not Megan.||megatron peter hospital document newborn
12|4|A man's home is his castle|Peter Griffin|Peter refuses to put on clothes just to please Brian.||naked nude house medieval king
12|4|1950s women|Meg Griffin|Meg finds comfort in how far women have come since the 1950s.||housewife sexism retro husband rights
12|4|Grand entrance|Lois Griffin|Lois objects to Peter buying a staircase purely so that he could arrive in style.||stairs money dramatic gown home
12|4|Judge Judy's money|Meg Griffin|Meg points out that she is nowhere near as wealthy as Judge Judy.|Judge Judy|court television rich salary
12|4|Meg's funeral|Meg Griffin|Meg pictures how her own funeral might go.||coffin death mourners burial sad
12|4|Natural selection|Ruth|Ruth lays out why the group chose to abandon Meg.|Charles Darwin|friends herd survival animals weak
12|4|Tracey Bellings|Glenn Quagmire|Quagmire tells Meg about the bully he once had to deal with, Tracey Bellings.||school childhood daughter past threatened
12|4|When Peter stopped showering|Meg Griffin|Meg says that nothing has frightened her as much since Peter gave up showering.||smell dirty hygiene stink scared
12|4|Jeff Daniels interview|Brian Griffin|Brian recalls Peter's refusal to quit, in a bit set around Jeff Daniels on Inside the Actors Studio.|Inside the Actors Studio|james lipton audience question persistent
12|5|Helicopter tour of Tucson|Peter Griffin|Peter reminds Lois about the time they saw Tucson from a helicopter.||arizona desert flying sightseeing vacation
12|5|Role playing|Peter Griffin|Peter brings up a time when he and Lois acted out characters together.||bedroom costumes couple marriage pretend
12|5|Seesaw with Joe|Peter Griffin|Peter would rather share a seesaw with Joe.||playground teeter-totter wheelchair park heavy
12|5|Foreign compliment|Peter Griffin|Peter informs Brian that certain countries treat nudity as a form of praise.||naked culture abroad customs flattery
12|5|Italian school|Lois Griffin|Lois is concerned about how little her children are learning at their school in Italy.||class teacher education students
12|5|Giving to the mafia|Brian Griffin|Brian observes that the bulk of the family's money ends up with the mafia.||mob italy extortion gangsters payment
12|5|Shut-up-a-You-Facebook|Peter Griffin|Peter tells how the family came to give up being American citizens.|Facebook and Shaddap You Face|italy passport website italian accent
12|5|The Karate Kid V|Chris Griffin|Chris hopes to be there for the opening night of a fifth Karate Kid movie.|The Karate Kid|sequel theater martial arts premiere italy
12|6|Last Supper|Stewie Griffin|Stewie confesses that he has meddled with history on many occasions.|The Last Supper|jesus time machine painting disciples
12|6|Native American life montage|Stewie Griffin|Stewie shows how Native Americans have built their own versions of familiar modern things.||alternate history indian america timeline jamestown
12|6|White reservation|Stewie Griffin|Stewie dreads the idea of being confined to a reservation.||native american alternate history casino reversal
12|6|Early Christmas|Stewie Griffin|Stewie jumps forward in time so that he can get new toys ahead of everyone else.||machine future presents holiday
12|6|1920 election|Stewie Griffin|Stewie says that history can be a letdown to visit, using the election of 1920 as an example.|1920 United States presidential election|time travel voting women harding
12|6|PBS documentaries|Stewie Griffin|Stewie looks for a bright side: no more dreadful documentaries on PBS.|PBS|ken burns public television boring grief
12|6|A good idea at the time|Stewie Griffin|Stewie advises against haste, observing that crucifixion once sounded like a fine plan.||cross jesus romans regret rushing
12|6|Ride-along with Grimace|Joe Swanson|Joe tells why he dislikes bringing people on ride-alongs, with Grimace involved.|McDonaldland|police car purple mascot patrol
12|6|Ruined magic act|Stewie Griffin|Stewie promises to spoil things for Vinny the way he once spoiled a magician's show.||trick rabbit hat stage reveal
12|7|Awkward eye contact|Glenn Quagmire|Quagmire needs somewhere to hide after exchanging glances with a cross-dresser.||bar avoiding glenn flirting drag
12|7|Peter's udders|Peter Griffin|Peter feels as special as he did back when he had udders.||cow milk farm unique body
12|7|Sliced bread|Peter Griffin|Peter predicts that his band will be the best thing to come along since sliced bread.||loaf invention music toast saying
12|7|Mort Town Records|Mort Goldman|Mort tells of his earlier career producing music.|Motown Records|label soul singers producer goldman
12|7|Lied to|Peter Griffin|Peter says that this is not the first time he has been deceived.||dishonest tricked betrayed truth fooled
12|7|Jogging with the girls|Peter Griffin|Peter wishes he had spent his time on a run with the girls instead.||running exercise women gossip fitness
12|7|Worst performance|Peter Griffin|Peter says that he has sat through performances that were even worse.||show stage bad concert music
12|7|Hockey fight at work|Peter Griffin|Peter wants a healthier creative release than starting hockey fights with coworkers.||brewery office gloves brawl ice
12|7|Agoose Banwatti|Peter Griffin|Peter drops Mort as manager, preferring somebody as fierce as Indonesian kickboxer Agoose Banwatti.||martial arts fighter band fired tough
12|7|Carving the turkey|Peter Griffin|Peter pictures Lois slicing up the Thanksgiving bird.||knife holiday dinner november food
12|7|Kermie Jr. is sick||Kermit the Frog tells Miss Piggy that something seems wrong with their little one.|The Muppets|kermit miss piggy baby child ill
12|8|Shopping at Tiffany's|Peter Griffin|Peter enjoys visiting the mall and tricking sales staff into expecting a purchase.|Tiffany & Co.|jewelry store clerk diamonds browsing
12|8|Macy's cologne salesman|Stewie Griffin|Stewie gets rid of Vinny by sending him to pester the man selling cologne at Macy's.|Macy's|perfume spray department store christmas mall
12|8|Folgers|Peter Griffin|Peter is in good spirits until another person comes along and spoils his mood.|Folgers|coffee commercial christmas morning
12|8|Gluten-free Santa|Peter Griffin|Peter likens his killjoy father-in-law Carter to a Santa Claus who has given up gluten.||christmas cookies diet wheat celiac holiday
12|8|Happy June 16th|Lois Griffin|Lois looks back on Carter's lifelong grudge against Christmas, a holiday he would rather not acknowledge.||december dad pewterschmidt scrooge date xmas
12|8|Mystery box|Vinny|A present meant for Vinny, or sent by him, ends up with the wrong recipient.||gift package christmas mixup delivery dog
12|8|Home Alone with better burglars||A new take on the holiday comedy gives the house a pair of competent burglars, which ruins the boy's chances.|Home Alone|christmas movie burglars kevin mccallister traps competent
12|9|Fancy transition|Peter Griffin|Newly promoted and better paid, Peter can finally afford a showy effect to lead into his cutaway.||raise money wipe editing meta brewery
12|9|Peter's podcast|Joe Swanson|Peter hosts a podcast whose entire content is him listing different kinds of hats.||microphone radio headphones audio caps show
12|9|Picture day|Lois Griffin|Too broke to pay for school photos, Lois has the kids dash through the background of other students' portraits.||photographer yearbook poor cheap camera class
12|9|Crossing guard|Peter Griffin|Peter comes close to landing work as a crossing guard, but it doesn't pan out.||stop sign street school job traffic kids
12|9|Debussy|Peter Griffin|The thought of Lois bringing in extra income has Peter dreaming about more records for his collection.|Claude Debussy|vinyl classical music composer piano album
12|9|Bowling alley job|Peter Griffin|Peter remembers a stretch when he was employed at a bowling alley.||shoes lanes pins work rental strike
12|9|Washing machine|Peter Griffin|Peter mentions that the family's washer hasn't been behaving itself lately.||laundry appliance broken clothes spin repair
12|9|Tea time|Peter Griffin|In the middle of his household chores, Peter stops to unwind over tea.||housework cup break cleaning househusband relaxing
12|9|Droopy Dog on Viagra|Dr. Hartman|Dr. Hartman treats depression with male enhancement pills, and gloomy cartoon hound Droopy is the test case.|Droopy|doctor prescription sad basset medicine
12|9|Office supply store|Peter Griffin|Peter has gotten himself permanently barred from shopping at an office supply store.||banned staples paper pens kicked out
12|10|Jack be nimble|Jack's wife, Lois Griffin|In a nursery rhyme spoof, Jack's nagging wife says his talent for leaping over things could earn a paycheck.|Jack Be Nimble|candlestick jumping job fairy tale mother goose
12|10|Georgie Porgie|Jack's wife, Lois Griffin|Jack's wife brings up how badly he did at watching Georgie Porgie, who has a sleazy brother named Rick.|Georgie Porgie|nursery rhyme babysitting nagging fairy tale
12|10|Painterazzi|Drizella Tremaine, Meg Griffin|Meg's wicked stepsister character hopes the ball will draw the fairy tale age's paparazzi, who work with paint.|Cinderella|easel portrait celebrity photographers royal drizella
12|11|Can of Whup Ass|Peter Griffin|Peter confesses to Joe that his dumbest moment was cracking open a can of Whup Ass against himself.||fight beating drink literal stupid
12|11|Michael Chiklis in tight shirts|Stewie Griffin|To cheer Brian up, Stewie credits him with giving actor Michael Chiklis the go-ahead for snug shirts.|Michael Chiklis|bald clothes muscles shield advice
12|11|Walk and chew gum|Glenn Quagmire|Quagmire gripes that Peter can't manage the simple feat of strolling and chewing gum together.||coordination clumsy multitask bubble sidewalk
12|11|Silent movie friends|Peter Griffin|Short on buddies, Peter settles for hanging out with pals from the silent film era.|Silent films|black white title cards 1920s piano
12|11|Leo the Lion|Brian Griffin|Brian comes around to seeing his son Dylan in a gag built on the MGM lion.|MGM's Leo the Lion|roar logo studio movie mascot
12|11|Zooey Deschanel in Taken|Brian Griffin|Brian pitches Zooey Deschanel as the daughter in Taken to show what unconventional casting looks like.|Taken|kidnapped liam neeson quirky phone actress
12|11|Attack ads|Joe Swanson|Joe is fed up with Peter and Quagmire's feud, which plays out like a nasty political campaign.||election commercial smear politics tv fighting
12|11|Fired surgeon|Brian Griffin|Brian argues that dumping a writer mid-show is like dismissing a surgeon while the patient is still open.||hospital doctor operating room tv
12|11|Marvin Gaye's father|Brian Griffin|Brian rates himself a poorer parent than singer Marvin Gaye's father, who infamously killed his son.|Marvin Gaye|motown soul dad shooting
12|11|Yearbook page|Peter Griffin|In a dark joke, Peter wonders whether his death would earn him a whole page in the school yearbook.||photo memorial tribute dead student
12|11|Welcome back to Saving Private Ryan||Quagmire watches the war movie on TV, and an announcer brings viewers back to it after a commercial break.|Saving Private Ryan|world war ii normandy network voice
12|12|First hybrid car|Peter Griffin|Peter excuses a blunder by pointing to the inventors behind the original hybrid car.||prius engineers electric gas mistake vehicle
12|12|Dramatic garage door reveals|Peter Griffin|Stuck in a dull work meeting, Peter wishes he were home making grand entrances as the garage door rises.||opener driveway remote office bored entrance
12|12|Fire drill|Angela|Peter argues he should be excused from the office fire drill because he is literally ablaze.||burning flames brewery angela alarm evacuation
12|12|Kathy Bates butt double|Peter Griffin|Hoping to be known for something besides messing his pants, Peter cites his film work as Kathy Bates' rear end stand-in.|Kathy Bates|actress movie body hot tub
12|12|Enigmatic Facebook messages|Peter Griffin|Peter heads online to post alarming, vague status updates and never tells anyone what happened.|Facebook|social media attention vaguebooking cryptic computer
12|12|Black Eyed Peas|Stewie Griffin|Stewie compares his daily habit of picking up new knowledge to the Black Eyed Peas doing the same.|The Black Eyed Peas|fergie will.i.am band pop music learning
12|12|My Two Dads|Peter Griffin|Peter mixes up Paul Reiser and Greg Evigan, the co-stars of an eighties sitcom.|My Two Dads|1980s actors confused father television
12|12|Memory foam pillow|Brian Griffin|Brian struggles to get any rest when he has to go without his memory foam pillow.||bed sleep insomnia mattress night
12|12|Buddhists|Brian Griffin|Brian holds up Buddhists as masters of keeping calm, even when a present is underwhelming.||monk religion zen temple peace
12|12|The Sane Hatter|Peter Griffin|Peter's good mood reminds him of meeting the Mad Hatter's perfectly reasonable counterpart.|Alice in Wonderland|tea party hat normal lewis carroll
12|12|Deathbed forgiveness|Brian Griffin|Brian explains to Stewie the Catholic idea that a last-minute confession can still get a sinner through the pearly gates.|Catholicism|priest religion heaven dying repent
12|12|Skeptic|Lois Griffin|Lois recalls an earlier occasion when Peter wrongly assumed somebody was coming on to him.||flirting misunderstanding doubt attraction ego
12|12|Internet predators|Peter Griffin|Feeling deceived by Evelyn, Peter compares her to people who use the web to lure victims.||online chat catfish trick computer sting
12|13|Knowing his limits|Peter Griffin|Peter thinks he has worked out precisely how much beer he can drink and still get behind the wheel.||drunk driving car alcohol dui count
12|13|Cutaway gags|Peter Griffin|Peter spends part of every Sunday prepping his cutaways for the coming week, his runner-up favorite tradition.||meta pills organizer weekly jokes fourth wall
12|13|Naked bank dream|Peter Griffin|In a dream, Peter finds himself standing in a bank with nothing on.||nude teller nightmare embarrassed sleep
12|13|Fooling Brian|Peter Griffin|Peter moves his hand along the sofa so convincingly that Brian takes it for another animal.||couch dog trick fingers prank bark
12|13|Creepy opera|Peter Griffin|Peter gets the same uneasy feeling he had at an opera with a deeply disturbing cast of characters.||singing theater stage disturbed uncomfortable
12|13|Finding the cheese|Peter Griffin|Peter assumes tracking down God will take no more effort than locating some cheese.||mouse maze search rat easy fridge
12|13|Married guy in Vegas|Peter Griffin|Peter ranks the current journey below a Las Vegas getaway with a guy who has a wife.|Las Vegas|casino friend trip boring gambling
12|13|Little league umpire|Peter Griffin|Peter can't believe Heaven let him in, seeing as youth baseball has already banned him from umpiring.||kids strike home plate sports ban
12|13|Celebrity baby photographer|Peter Griffin|Peter figures his past photographing famous people's infants has prepared him to get a grin out of coach Bill Belichick.|Bill Belichick|patriots football camera portrait
12|13|1920s solo flight|Peter Griffin|Peter calls Belichick's smile his proudest feat since flying alone across the Atlantic in the twenties.|Charles Lindbergh|airplane pilot ocean aviator paris vintage
12|13|John Wayne's last movie||John Wayne stars in "Big Bill Doyle," a made-up Western that the show presents as his final film.|John Wayne|cowboy the shootist duke
12|14|Insanity practice|Peter Griffin|Offered a fishing trip with Chris, Peter prefers to stay in and rehearse being insane.||crazy asylum plea father son boat
12|14|Unspoken bond|Peter Griffin|Peter explains that every close connection he makes goes entirely without words.||silent friendship nod quiet stranger
12|14|Carter's leg|lois Griffin|Lois tells the family how a mishap at the mall left her father hurt.||injury broken escalator pewterschmidt shopping cast
12|14|Babs' photo shoot|Lois Griffin|Lois says her mother is away posing for a magazine, which explains her absence.||model grandmother pewterschmidt cover camera
12|14|Hair change|Lois Griffin|Lois fishes for a compliment on her new hairdo while her family remains oblivious.||salon haircut notice style hints
12|14|Books for poor green whales with guns|Brian Griffin, Carter Pewterschmidt|Told to leave his fortune to a good cause, Carter faces a charity that mashes many causes together.||donate will inheritance environment money billionaire
12|14|Master plan|Peter Griffin|Peter's big ambition is curing "ballzheimer's," a made-up illness with a crude pun for a name.||disease science research testicles forget
12|14|Cleaning Chris's room|Peter Griffin|Peter decides to tidy up Chris's bedroom and is left at a loss for words.||messy dirty teenager chore gross silent
12|14|Divorce trick|Peter Griffin|Peter dupes Lois into ending their marriage without her knowing what she is agreeing to.||papers sign lawyer wife prank
12|14|Jumping the gun|Peter Griffin|Peter warns Chris about being overeager, using a too-fast reply to a text message as the cautionary example.||phone dating desperate patience wait
12|15|Scarface|Stewie Griffin|Stewie measures Chris's unpopularity at school against that of drug lord Tony Montana.|Scarface|al pacino gangster cuban loser unpopular
12|15|King of Denmark Griffin|Peter Griffin|Claiming the law doesn't apply to him, Peter invokes a medieval ancestor who ruled Denmark.||royal crown 1300s throne history family
12|15|Owl and Costello|Stewie Griffin|Stewie's lesson on bullies who work in pairs brings up a comedy duo that is half bird.|Abbott and Costello|baseball routine vaudeville animal
12|15|Geometry test|Stewie Griffin, Chris Griffin|Chris blames his lack of wit on a late night of math studying, and Stewie checks on the result.||school exam shapes triangle grade homework
12|15|Sherlock Holmes|Stewie Griffin|Stewie boasts that he and Chris outclass Sherlock Holmes and Dr. Watson as a duo.|Sherlock Holmes|detective mystery partner pipe england
12|15|Coach God|Stewie Griffin|Stewie says his coaching beats the Almighty's, so we see God running a team.||sports whistle religion heaven players locker
12|15|Young people|Stewie Griffin|Stewie frets he won't live long enough to shake his head at the next generation.||old man grumpy elderly kids aging
12|15|Quitting smoking|Peter Griffin|Peter wants to give up cigarettes, or failing that, have the cigarettes give up on him.||tobacco habit nicotine addiction breakup
12|15|Roleplay trouble|Peter Griffin|Peter admits his cigarette habit has begun to spoil his and Lois's bedroom roleplay.||smoking cough costume marriage couple
12|16|Alternate reality|Peter Griffin|In another version of events, Peter leaves Quagmire's mail sealed and winds up shot by Lois.||envelope gun what if timeline letter
12|16|Power trip|Peter Griffin|Holding Quagmire's whip gives Peter the same rush as ruling over the life and death of ants.||insects god magnifying bug control stomp
12|16|Bad Halloween costume|Stewie Griffin|Stewie hasn't forgotten what Brian did to his Halloween outfit, and he brings it up.||dress trick treat ruined october
12|16|Uncomfortable phone calls|Stewie Griffin|After catching herpes from Brian, Stewie has the awkward duty of ringing people up to tell them.||disease std notify telephone cold sore
12|16|Wedding invitations|Stewie Griffin|A friend getting married ropes Stewie into the tedious work of preparing invitations.||envelopes bride stamps calligraphy help
12|16|Cowards Anonymous|Peter Griffin|Peter goes to a support group meeting meant for people who have no courage.|Alcoholics Anonymous|scared chairs circle afraid therapy
12|16|Kennedy family reunion|Stewie Griffin|Stewie says his time in preschool is a lot like a get-together of the Kennedy clan.|The Kennedy family|jfk politicians massachusetts party daycare
12|16|Coked-up giraffe|Stewie Griffin|Stewie calls Brian more dangerous than a giraffe on cocaine loose in a famous New York disco.|Studio 54|1970s nightclub drugs dancing animal
12|16|Goatee guys|Peter Griffin|Peter asks his friends for the kind of loyalty that goateed men show each other at barbecues.||beard facial hair grill cookout solidarity
12|16|Milestones montage|Peter Griffin|From the gang's favorite Drunken Clam booth, Peter runs through big moments that happened there.||bar memories flashback history beer table
12|17|Target practice|Lois Griffin|Lois tells Peter that Bonnie has been spending time firing guns at a shooting range.||pistol swanson aim bullets angry wife
12|17|Taking Stewie out|Peter Griffin|Peter's idea of an outing with Stewie is bringing him to a prostate exam.||doctor appointment baby father checkup office
12|17|Cross-country grandparent|Stewie Griffin|Stewie worries he will miss out on old age and being the grandparent who lives several states away.||visit phone distance grandkids elderly
12|17|Missed opportunity|Peter Griffin|Peter remembers a chance that got away and swears it won't happen to him again.||regret luck lost second
12|17|Deaf Games|Stella|Stella, Peter's deaf coworker, has to skip a Chicago work trip to be at the Deaf Games.|Deaflympics|hearing sports olympics brewery competition
12|17|John Goodman's heartbeat|Peter Griffin|Peter feels as tiny and unimportant as the pulse inside actor John Goodman.|John Goodman|heart weak roseanne big health
12|17|Cave diving|Peter Griffin|Eager for boundless excitement, Peter thinks back on the time he explored underwater caves.||scuba stuck explore tunnel narrow
12|17|NPR car rental|Peter Griffin|Peter credits part of his sophistication to public radio playing in a rented car.|NPR|station preset culture smart driving
12|17|Pilot without a calming voice|Brian Griffin|Brian says refined Peter sounds as off as an airline captain who lacks a soothing tone.||airplane announcement cockpit passengers flight intercom
12|18|Carpet cleaner|Peter Griffin|Peter recalls a carpet cleaning job that sent him to a lesbian customer's home.||rug shampoo work house vacuum
12|18|Gossip group|Chris Griffin|Chris tells Jerome about Pam, who shares his table for trading rumors.||lunch cafeteria friends talk girls
12|18|Chris's imagined date|Peter Griffin|Peter shares the picture he always had in his head of Chris with a heavyset girlfriend.||overweight dinner romance expectation son
12|18|Sex talk|Peter Griffin|Peter promises Jerome that he has already covered the birds and the bees with Chris.||puberty father son education awkward
12|18|Trip to Mexico|Peter Griffin|Peter confesses that he had his doubts before heading south for a Mexican getaway.|Mexico|vacation travel border sombrero tourist
12|18|Patrick Henry|Peter Griffin|Urging Chris to stand up for his beliefs, Peter turns to Revolutionary War orator Patrick Henry.|Patrick Henry|liberty speech patriot colonial 1775
12|18|Maverick's first time|Chris Griffin|Chris reasons that everyone starts out inexperienced in love, including the hotshot pilot from Top Gun.|Top Gun|tom cruise navy jet virgin nervous
12|18|Footloose dancing|Peter Griffin|Peter works out his fury through a vigorous dance in the style of Footloose.|Footloose|kevin bacon warehouse 1980s angry
12|19|Jean jacket lady|Peter Griffin|Peter can't see Meg as a college student and pictures her as a woman in denim instead.||university future clothes middle aged tough
12|19|Mardi Gras|Stewie Griffin|Stewie reminds Brian how hopeless it was to find peace and quiet during Mardi Gras.|Mardi Gras|new orleans beads noise parade party
12|19|Scrappy Brian|Brian Griffin|Brian breaks the news that his nephew, a takeoff on Scooby-Doo's pint-size relative, died overnight.|Scrappy-Doo|puppy cartoon dead annoying
12|19|O'Connor the gumball machine|Brian Griffin|Brian feels he has shamed all dogs, much as a gumball machine working traffic patrol might.||police officer candy ticket street cop
12|19|Brian's excitement|Brian Griffin|Brian compares his thrill to that of a guy having his first intimate experience with a woman.||virgin nervous happy romance novice
12|19|Podiatrist|Peter Griffin|Peter owns up to an old dream of making a career as a foot doctor.||feet toes medicine ambition shoes
12|19|Bob Seger|Peter Griffin|Peter has a theory that every tune in rocker Bob Seger's catalog is secretly about using the toilet.|Bob Seger|music singer bathroom poop detroit lyrics
12|19|Fiona Apple picking|Peter Griffin|Peter asks Meg along on an orchard trip where the crop is singer Fiona Apple.|Fiona Apple|fruit tree basket fall musician pun
12|19|Siegfried & Roy|Stewie Griffin|Stewie says Brian has turned wild like Mantecore, the tiger from the Las Vegas magic act.|Siegfried & Roy|white magicians attack illusion mauled
12|19|Schwarzenegger without the accent|Stewie Griffin|Stewie finds the Brian-free house as wrong as Arnold Schwarzenegger speaking with no Austrian accent.|Arnold Schwarzenegger|terminator voice actor movie missing
12|19|Providence tour|Lois Griffin|Lois answers Meg's confidence by recalling how sure Peter was before he led a Providence tour.|Providence, Rhode Island|guide city bus sightseeing group
12|19|Peter goes to the bank|Meg Griffin|Meg tells the story of tagging along with her father on a bank errand.||teller money deposit line daughter
12|19|Ugly Boy Scout|Stewie Griffin|Lois's reminder that life can be hard leads to a homely scout having a rough time.|Boy Scouts|uniform kid badge cookies unattractive
12|19|Comedy ball|--|Mayor West watches Brian lose his resolve about living outside and finds it hilarious.||adam laugh crystal dog house yard
12|19|Aerosmith tickets for flies||A spider lures flies into its web by offering them free tickets to an Aerosmith concert.|Aerosmith|love in an elevator insect trap
12|20|Slow Ride flushing|Lois Griffin|Lois is glad Peter has a new pastime, since his old one was timing toilet flushes to a Foghat song.|Slow Ride by Foghat|bathroom rock music hobby 1970s
12|20|Orphanage|Peter Griffin|Peter informs Cleveland that his former home was turned into a place for orphans.||kids parentless brown house children next door
12|20|House with small kids|Glenn Quagmire|Quagmire decides a home overrun by little children still beats one stuffed with junk.||hoarder toddlers mess clutter noise
12|20|Controlling anger|Peter Griffin|Peter manages his temper at the shot put by hurling it at spectators and calling it an accident.||track field throw sports crowd injury
12|20|Peter's right hand|Peter Griffin|Peter says his bond with Cleveland is tighter than the one with his own right hand.||friend buddy fingers best friendship
12|20|Guitar solo eye contact|Peter Griffin|Peter works out the proper length of time to hold someone's gaze while a guitarist solos.||concert band stare rock awkward
12|21|Cheating hands|Stewie Griffin|Stewie says Brian is as dumb as a man who thinks switching hands counts as an affair.||left right unfaithful idiot lonely
12|21|Toast house|Brian Griffin|Brian tells how Peter plugged toasters into every socket on the ground floor.||bread breakfast electricity kitchen power
12|21|Morons montage|Stewie Griffin|Stewie runs through the family's stupidity, from Chris's lemonade stand help to Peter's birthdays and Meg just existing.||idiots memories party clips annoyed
12|21|Muppet bike ride|Stewie Griffin|Stewie says splitting up his parents is easier than pedaling a bicycle in The Muppet Movie.|The Muppet Movie|kermit puppet strings legs cycling
12|21|Celebrity Peter|Lois Griffin|Lois tells Peter he has a famous person's looks.||lookalike resemblance actor flattery star
12|21|Basement Meg|Lois Griffin|Lois mentions that Meg is kept in the basement and isn't permitted on the upper floors.||downstairs locked daughter mistreated stairs
12|21|Rick Springfield|Stewie Griffin|Stewie is relieved that he won't end up the way singer Rick Springfield did.|Rick Springfield|jessie's girl 1980s rocker musician washed
12|21|Duck, Duck, Goose|Stewie Griffin|Stewie remembers the time Peter joined in on the children's circle game.|Duck, Duck, Goose|playground kids tag run head
12|21|Peter's magazine collection|Stewie Griffin|Stewie leaves Peter's adult magazines out for the charity pickup, and Chris finds them first.|Goodwill|donation box dirty porn stash
12|21|Mayor Chapstick|Stewie Griffin|The lip balm Stewie lost while time traveling turns up in Mayor West's possession.|ChapStick|adam tube machine past
13|1|Collecting a favor|Peter Griffin|Peter lands his comic strip in the newspaper by calling in what an editor owes him.||cartoon drawing publisher owe press
13|1|Offensive to women|Peter Griffin|Peter thinks back to an earlier time he managed to insult women.||sexist angry feminist trouble comic
13|1|Air Force|Peter Griffin|Peter shows Homer Simpson how a cutaway works by saying they are a better team than the Air Force.|The Simpsons|crossover springfield military planes
13|1|German adult film||Peter and Homer's crossover mischief somehow drops the pair into a gay adult movie from Germany.|The Simpsons|springfield porn wrong set
13|2|Mr. Peanut|Peter Griffin|Peter shows off his eye for talent by discovering the monocled Planters mascot.|Mr. Peanut|agent top hat nut scout cane
13|2|Al Harrington's dating ad|Brian Griffin|Al Harrington, freshly single and proud of his modest charms, goes looking for romance.||wacky waving inflatable tube man lonely personals
13|2|Mime|Joe Swanson|Joe learns that his police department has no patience for officers with an artistic side.||cop white face silent invisible box
13|2|Stephen King's ghostwriter|Blake Walker|Blake lets Brian in on the publishing world's secret about who writes Stephen King's books.|Stephen King|horror author novel typing ghost
13|2|Book signing|Peter Griffin|Peter botches things when it's his turn to autograph a book.||author pen bookstore fan mistake
13|2|Roger Ebert's ghost|Peter Griffin|Peter passes himself off as the spirit of late film critic Roger Ebert.|Roger Ebert|movie review thumbs up haunted impersonate
13|2|Giving it all she's got|Brian Griffin|Brian feels for Scotty, the overworked Enterprise engineer who is always squeezing out more power.|Star Trek|kirk spaceship engine captain scottish
13|2|Pointer|Stewie Griffin|Stewie remembers a period when Brian behaved like a pointer, the hunting breed.||dog aim stance phase bird
13|2|CeeLo Green buys pants|Peter Griffin|Singer CeeLo Green goes shopping and has a hard time finding trousers.|CeeLo Green|clothes store tailor short round musician
13|2|Gene Shalit's wife||A gag shows film critic Gene Shalit at home with a wife the show calls JoAnne.|Gene Shalit|critic mustache movie review spouse joanne
13|3|Paul Revere|Brian Griffin|Brian praises Lois's blood drive for Haiti by ranking her with midnight rider Paul Revere.|Paul Revere|horse british colonial hero boston
13|3|The Sandman|Stewie Griffin|Stewie is so wide awake that not even the mythical bringer of sleep can knock him out.|The Sandman|insomnia dust bed night tired
13|3|European diaper|Stewie Griffin|Stewie experiments with a diaper style from across the Atlantic.||baby europe skimpy fashion speedo
13|3|Connie Britton's hair|Peter Griffin|Peter ranks Lois's cookies above actress Connie Britton's locks for sheer deliciousness.|Connie Britton|nashville baking red shampoo eating
13|3|North Dakota|Peter Griffin|Peter is hired to sell the public on visiting North Dakota.|North Dakota|tourism advertisement state slogan cold
13|3|Moses and the seashells|Peter Griffin|Leading his people, Moses gets held up by a man who wants to gather shells.|Moses|red sea parting bible beach exodus
13|3|Breyers ice cream|Peter Griffin|Peter pushes Lois to be more creative, using Breyers ice cream to make his point.|Breyers|carton dessert idea frozen marketing
13|3|Rude telemarketing|Peter Griffin|Peter dreads a return to his old phone sales job, which had a very crude product line.||call center headset butt cold calling
13|3|Richard Branson|Peter Griffin|Peter tells Lois they are on their way to being richer than Virgin founder Richard Branson.|Richard Branson|billionaire wealthy balloon airline tycoon
13|4|Nautical-themed restaurant|Peter Griffin|Peter thinks Brian's rope could come in handy as decor if he ever opens a sea-themed eatery.||boat anchor seafood ship nets
13|4|Hot tub bubbles|Peter Griffin|Peter says taking Brian's rope is less stupid than the time he switched off the jets in a hot tub.||jacuzzi water naked embarrassing party
13|4|Lunch with the Sullivans|Chris Griffin|Chris describes his wild day, which included sharing a meal with the Sullivan family.||table food strange friend neighbors
13|4|Cosmetic surgery|Peter Griffin|Peter shares the story of Lois getting her breasts enlarged.||plastic surgeon implants wife operation
13|4|Ice-T|Brian Griffin|Brian talks about his friendship with rapper and actor Ice-T.|Ice-T|law order svu buddy detective
13|4|Boring meeting|Peter Griffin|Peter salutes Quagmire's cleverness by recalling his own escape from a tedious meeting.||work office excuse sneak out brewery
13|4|Funny People|Peter Griffin|Peter tells Quagmire that covers can mislead, and offers the movie Funny People as proof.|Funny People|adam sandler dvd comedy sad judd apatow
13|4|Nice cat|Brian Griffin|Brian promises to be so elusive that locating a friendly cat would be simpler.||kitten mean rare scratch hide
13|5|Performance and stamina|Peter Griffin|Peter is well aware of what those pills by the Quahog Mini-Mart register really do.||convenience store enhancement counter supplements men
13|5|Capp smear|Peter Griffin|Peter remembers Lois losing her temper over a medical test named like the cartoonist or comic strip Capp.|Andy Capp|doctor pun gynecologist comics exam
13|5|Father's Day tie|Peter Griffin|Handed a necktie for Father's Day, Peter knows exactly how he'll use it.||gift present dad clothes kids
13|5|Y2Gay|Stewie Griffin|Stewie fears that schooling Chris in manhood will flop worse than a gay-themed millennium scare.|Y2K|computer bug 2000 new year panic
13|5|Snoopy's first Happy Dance|Stewie Griffin|Stewie comforts Chris by showing that even Snoopy's famous dance needed work at the start.|Peanuts|charlie brown beagle practice schulz
13|5|Health nut|Peter Griffin|Peter tells Brian they belong together the way almond butter goes with sugar-free preserves.||jelly sandwich organic friendship diet
13|5|Not the Fountain of Youth|Peter Griffin|Peter reminds Brian of the time he claimed to have found the Fountain of Youth.|Fountain of Youth|water explorer ponce de leon old
13|6|Reflection|Meg Griffin|Watchers stack up, with one laughing at Meg's job at the mall and two others recognizing themselves in him.||audience meta tv couch viewers layers
13|6|Jeff Garlin's massage chair|Peter Griffin|Peter pictures comedian Jeff Garlin relaxing in a massage chair just like his.|Jeff Garlin|curb your enthusiasm recliner vibrating brookstone
13|6|Grudges|Peter Griffin|Peter assures Jesus he can forgive anybody, even the person who killed his son.||forgiveness murderer chris revenge religion
13|6|God's plan|Jesus|Jesus says family life in Heaven can get awkward where his father's plan is concerned.||dinner crucifixion dad bible
13|6|Planning Woodstock|Peter Griffin|Peter backs up his party planning skills by claiming he worked on Woodstock.|Woodstock|1969 festival hippies concert music
13|6|Birthday bash plans|Jesus|Jesus asks the guys to scale back the birthday party they are organizing for him.||thirty woman cake strip club age
13|6|Tasmanian Devil|Peter Griffin|Peter vows to treat Jesus with the tenderness the whirling Looney Tunes creature shows his children.|Looney Tunes|taz cartoon spinning tornado father gentle
13|6|Racy Advent calendar|Jesus|Jesus observes that Peter has been hard at work selling a naughty version of an Advent calendar.||christmas doors december chocolate product
13|6|Jesus Hitler Christ|Jesus|Jesus passes along the finest advice anyone ever gave him, which concerns his unfortunate middle name.||initials change bible savior dictator
13|6|Carrie Underwood|Jesus|Jesus tells the guys about going out with country singer Carrie Underwood.|Carrie Underwood|american idol take wheel date nashville
13|6|Absolutely sure|Peter Griffin|Peter insists he has no doubts about letting Lois spend the night with Jesus.||marriage permission virgin confident wife
13|6|Creating Lady Gaga|Peter Griffin|Peter claims responsibility for bringing pop star Lady Gaga into being.|Lady Gaga|singer costume laboratory invent music
13|6|Sponsored fantasy|Peter Griffin|Peter's daydream in his new recliner comes complete with a corporate sponsor.||advertisement chair product placement commercial massage
13|7|Failing homeroom|Peter Griffin|Peter admits his grades were so bad that he flunked homeroom.||school attendance student dumb report card
13|7|Apollo 13|Peter Griffin|Peter says he is dependable, citing the time he ran the show during the Apollo 13 crisis.|Apollo 13|nasa houston space astronauts mission control
13|7|Bus driver|Chris Griffin|Chris fears a future as a school bus driver whom moms and dads don't fully trust.||yellow kids suspicious career creepy
13|7|Two-headed girl|Stewie Griffin|Stewie tells Chris that brothers stay close, comparing them to conjoined sisters on a cable show.|TLC|twins reality television siblings together
13|7|Tony Sirico|Stewie Griffin|Stewie cracks a joke about Italians and gets on Sopranos actor Tony Sirico's bad side.|Tony Sirico|paulie mob gangster threat mafia
13|7|Jonah Hill at the Oscars|Stewie Griffin|Stewie claims teaching Chris is nothing next to finding Jonah Hill an outfit for the Academy Awards.|Jonah Hill|tuxedo stylist tailor red carpet
13|7|Tony Sirico II|Stewie Griffin|Tony Sirico returns to give Stewie warning number two about his jokes.|Tony Sirico|paulie sopranos italian mob again gangster
13|7|Bloody handkerchief ball|Stewie Griffin|Stewie describes a Titanic party where coughing up blood into hankies was evidently the fashion.|RMS Titanic|tuberculosis ship consumption dance 1912
13|7|Shower trouble|Brian Griffin|Brian regrets that romance in the shower has never once worked out for him.||bathroom slippery water girlfriend dog
13|8|Easy choice|Peter Griffin|Peter tells Meg he has been forced to pick between her and the television in the past.||tv daughter fire save neglect
13|8|The Mighty Ducks|Brian Griffin|Brian daydreams about Meg behind the bench as coach of the hockey team from the Disney movie.|The Mighty Ducks|ice kids sports emilio estevez
13|8|Star athletes|Meg Griffin|Meg grumbles that top athletes are favored at her school, even in the most serious emergencies.||jocks football unfair privilege hallway
13|8|Body shop|Neil Goldman|Neil Goldman is booked in at a body shop, a term that may not involve cars.||garage repair nerd car mechanic
13|8|Something for everyone|Stewie Griffin|Stewie observes that Amazon carries a product for every conceivable kind of shopper.|Amazon|online shopping package order website
13|8|1960s London Bobby|Brian Griffin|Brian tells Meg he is as ready to assist as a sixties policeman on a London beat.||british cop england helmet whistle
13|8|Lincoln's cabinet|Brian Griffin|Pretending to be Meg, Brian feels as conspicuous as the lone clean-shaven man advising Abraham Lincoln.|Abraham Lincoln|beard president 1860s whiskers history
13|8|Party like it's the Roaring Twenties|Peter Griffin|Peter welcomes Brian to the joys of stupidity with a 1920s-style celebration.|The Roaring Twenties|flapper jazz gatsby dumb charleston
13|8|Mildly funny email|Peter Griffin|Peter says a perk of being dumb is passing along so-so joke emails everybody has already read.||forward inbox chain computer office
13|8|Centipede among millipedes|Peter Griffin|Peter says Brian has taken to stupidity more smoothly than a centipede blending in with millipedes.||bugs legs insects crowd party
13|8|Crisis hotline|Peter Griffin|Peter offers his time answering a suicide prevention line as proof he keeps his head in a crisis.||phone operator counselor call help
13|8|The Avengers|Stewie Griffin|Stewie says Brian contributes about as much as Black Widow does alongside the other Avengers.|The Avengers|marvel superheroes hulk thor scarlett johansson
13|8|Doomed to fail|Stewie Griffin|Stewie accepts that helping Brian was as hopeless as an Asian man's visit to a hair salon.||haircut barber style spiky stereotype
13|8|Space dog|Stewie Griffin|Stewie mourns Brian as gone for good, like the dog the Soviets launched into orbit.|Laika|russia rocket sputnik 1957 cosmonaut
13|9|Tin Man's heart|Stewie Griffin|Promoted at preschool, Stewie feels as moved as the Tin Man getting a heart from the Wizard.|The Wizard of Oz|dorothy oz metal clock gift
13|9|Stranger things|Meg Griffin|Meg warms to the idea of modeling, reasoning that odder things have occurred.||weird foot unlikely unusual surprise
13|9|John Edwards|Meg Griffin|Meg tells her parents that they are worse than politician John Edwards.|John Edwards|senator scandal affair campaign
13|9|Making a deal|Stewie Griffin|Stewie brags about his skill as a negotiator, and we see him at work.||bargain haggle business trade shake
13|9|Eddie Crane|Peter Griffin|Peter thinks Meg's shot at fame would have been playing Eddie, the terrier from Frasier.|Frasier|dog jack russell sitcom seattle actor
13|9|Road trip|Stewie Griffin|Stewie and Brian travel by road in the company of Quahog's Baptist choir.||bus singing gospel church car
13|9|Encouragement|Evan|Evan says support matters to everybody, and points to Jason Biggs hearing from his grandfather.|Jason Biggs|american pie actor grandpa family proud
13|9|Claustrophobic turtle|Stewie Griffin|Stewie refuses to go through life like a turtle who is afraid of tight spaces.||shell panic animal trapped fear
13|9|One little snip|Peter Griffin|Peter thinks back to the day Meg was born and a small cut that was made.||scissors delivery hospital baby umbilical
13|9|Never back down|Stewie Griffin|Stewie pledges to keep bouncing back like Boppo, the blow-up clown made for punching.||toy inflatable boxing resilient fight
13|9|Dr. Finkelstein|Stewie Griffin|Stewie labels Brian a monster and names Dr. Finkelstein for comparison.|The Nightmare Before Christmas|frankenstein mad scientist creature jewish
13|9|Popular teacher|Stewie Griffin|Stewie's travels teach him that his new preschool teacher drew fans by going topless at a folk festival.||music hippie concert rhode island class
13|10|Meg's field trip|Peter Griffin|Peter reminds Meg about the time he brought her on a field trip.||school bus chaperone museum daughter
13|10|Stewie quits his job|Stewie Griffin|Convinced that Peter's million-dollar check is real, Stewie walks out on his employer.||rich boss resign fake money
13|10|Dirty Harry|Stewie Griffin|Stewie predicts a shock for Peter that tops anything Dirty Harry ran into.|Dirty Harry|clint eastwood cop magnum gun lucky
13|10|Peter's karaoke phase|Lois Griffin|Lois remembers when Peter was hooked on performing karaoke.||singing microphone bar song machine
13|10|Where the Wild Things Were|Peter Griffin|Peter remembers his own adventure in the land of Maurice Sendak's monsters, some time after the book.|Where the Wild Things Are|max boat island costume
13|10|The General|Peter Griffin|Peter brings up his stint in car insurance ads, modeled on the cartoon military mascot.|The General|commercial auto cheap penguin quagmire
13|10|Letters for Santa|Peter Griffin|Mail addressed to Santa Claus never gets to the North Pole because Peter grabs it.||christmas kids steal postal wishes
13|10|Growing up montage|Glenn Quagmire|Quagmire flashes back through a childhood shaped by his mother's constant string of lovers.||kid mom memories crystal men
13|10|Birthday surprise|Peter Griffin|Peter compares his current shock with a surprise he got on his birthday.||party cake shout friends guests
13|10|Brad Pitt and Angelina Jolie|Glenn Quagmire|Quagmire tells his mother that she falls below even Brad Pitt and Angelina Jolie as a parent.|Brad Pitt and Angelina Jolie|adopted kids celebrity couple brangelina
13|11|Vanity plate|Stewie Griffin|Stewie points out that his stolen tricycle's personalized plate probably doesn't suit whoever took it.||license bike thief custom theft
13|11|Huey Lewis and the Jews|Peter Griffin|Peter thinks his gang clicks like a Jewish spin on Huey Lewis's backing band.|Huey Lewis and the News|1980s music rock power of love
13|11|Jet Li dialogue|Peter Griffin|Peter calls searching Chris's room more pointless than scripting tough talk for martial arts star Jet Li.|Jet Li|kung fu action movie writer accent
13|11|Donkey Kong secret level|Peter Griffin|Peter finds Chris's doll girlfriend even odder than a hidden stage in Donkey Kong.|Donkey Kong|mario arcade video game ape barrels
13|11|Hot wings|Peter Griffin|Peter's memory of his latest quality time with Lois is her looking on while he devoured hot wings.||chicken spicy sauce eating date
13|11|Subway lessons|Peter Griffin|Peter gives elderly Asian passengers instructions on riding the subway.||train pushing crowded metro class seats
13|11|Dear Penthouse|Chris Griffin|Chris has a tale he thinks is worthy of the letters section in Penthouse.|Penthouse|magazine write adult story never thought
13|11|Creative voicemail messages|Peter Griffin|Peter says Lois gets on his nerves more than people who record cutesy voicemail greetings.||answering machine phone beep annoying song
13|11|Apples and oranges|Lois Griffin|Lois says she and Peter are as different as the two fruits in the old saying.||opposites marriage compare couple mismatch
13|11|Hamster Dance|Lois Griffin|Lois trusts Chris to move on from Heather, as he once did from a Hamster Dance-related tic.|The Hampster Dance|internet meme 1990s song tourette's
13|12|Jack and Jill|Stewie Griffin|Stewie says nothing can part him and Brian, just like the pair from the nursery rhyme.|Jack and Jill|hill pail water fall friends
13|12|Shush, Peter|Stewie Griffin|Stewie wants a night with Brian watching Lois struggle to keep Peter quiet during Nashville.|Nashville|tv talking show couch noise
13|12|Jos. A. Bank robbery|Stewie Griffin|Stewie ranks having a baby with Brian as his top idea since he held up a menswear store.|Jos. A. Bank|suits sale heist free clothes
13|12|Ron Livingston's parents|Stewie Griffin|Stewie expects to beam with pride the way Office Space actor Ron Livingston's folks do.|Ron Livingston|mom dad baby celebrity expecting
13|12|Buster Keaton talks|Peter Griffin|Peter expects the guys' viral video to startle people as much as Buster Keaton's debut in sound film.|Buster Keaton|silent comedy voice black white hollywood
13|12|Obamacare|Stewie Griffin|Pregnant Stewie wonders about billing Obama for his care, then gripes to Michelle about their guest quarters at a speech.|Barack Obama|president insurance health white house doctor
13|12|Baby shower|Stewie Griffin, Brian Griffin|Brian finds out to his surprise that Stewie threw a baby shower.||pregnant gifts party puppies games
13|13|Perceptive|Peter Griffin|Peter claims he can watch a Wrangler ad and spot which of the men are abusive husbands.|Wrangler|jeans denim commercial cowboys football
13|13|Doc Martens|Peter Griffin|Peter sees Cleveland as a natural helper, just like a doctor who shares the boot brand's name.|Dr. Martens|shoes physician punk aid footwear
13|13|Bathroom phone time|Peter Griffin|Peter sees no reason to be called a problem, since he mostly sits on the toilet with his phone.||game cell hours marriage counseling legs
13|13|Counting words|Peter Griffin|Peter's version of a shared activity is having Lois tally up his entire vocabulary.||list notebook couple smart language
13|13|Something inks|Peter Griffin|Peter, feeling down, compares himself to a squid lying on the sea floor.||ocean smell pun octopus underwater
13|13|Cop on a Segway|Meg Griffin|Meg says her clash with Marla was wilder than a police officer chasing around on a Segway.|Segway|scooter mall security wheels chase
13|14|McRib|Peter Griffin|Peter confesses that a clever ad campaign, like the McRib's, always wins his family over.|McDonald's McRib|sandwich fast food commercial barbecue limited
13|14|Fashion diplomacy|Joe Swanson|Joe explains that clothing choices have gotten him into trouble before.||outfit style wheelchair embarrassed dress
13|14|Band practice|Peter Griffin|Peter is anxious about not showing up for his band's rehearsal.||music garage drums late instruments
13|14|Humpty Dumpty|Peter Griffin|Peter expects Joe to recover from falling apart, pointing to the famously fragile egg.|Humpty Dumpty|wall king's horses nursery rhyme broken
13|14|Penny-farthing bicycle|Peter Griffin|Peter is in as good a mood as the man who came up with the giant-wheeled Victorian bike.||invention old fashioned big wheel 1800s
13|14|Lois's jeans|Peter Griffin|Peter owes Joe some support because Joe backed him when he put on Lois's jeans.||pants tight wear denim friend
13|14|Peter's funeral|Peter Griffin|Peter daydreams about what his own memorial service would look like.||coffin dead church mourners casket
13|15|Cruise ship conga line|Brian Griffin|Brian waves off his illness, saying he's peppier than vacationers dancing a conga at sea.||boat party tourists energy sick
13|15|Warsaw Globetrotters|Chris Griffin|Chris rates his partnership with Neil Goldman above a Polish edition of the famous trick basketball team.|Harlem Globetrotters|poland sports ball ghetto harlem
13|15|Pete in the Box|Peter Griffin|Peter knows about startling people because he used to spring out of a box like the toy.||jack crank pop goes surprise
13|15|Morgan Fairchild|Peter Griffin|Peter makes the crude point that even glamorous actress Morgan Fairchild has ordinary bodily functions.|Morgan Fairchild|fart butt blonde 1980s soap
13|15|Feeling powerful|Brian Griffin|Brian describes his surge of confidence with a crude comparison about lesbians.||strong energy bold joke crotch
13|15|Brian's bath|Peter Griffin|When Brian is due for a bath, Peter gets in the tub in his place.||dog wash soap water bubbles
13|15|Stewie goes to college|Stewie Griffin|Stewie backs sending Brian to school because his own college days were so much fun.||university campus party dorm frat
13|15|Betrayed|Chris Griffin|Chris feels let down, as when he mistook a lawyer's meeting for a marriage proposal.||attorney ring restaurant courtroom heartbreak
13|15|Whale brothers|Peter Griffin|Peter compares his closeness with Brian to a whale's bond with a brother who has a disability.||ocean sea siblings swimming animals
13|16|Adrian Peterson|Glenn Quagmire|Quagmire says Peter's excitement tops football star Adrian Peterson's in a garden full of trees.|Adrian Peterson|nfl vikings running back switch branches
13|16|Premature volcano|Peter Griffin|Peter shares the embarrassment of a volcano that erupts sooner than it meant to.||lava eruption mountain early humiliating
13|16|Panda in pillows|Peter Griffin|Peter fits in with his new crowd like a panda camouflaged on a pillow-covered bed.||bear black white hide camouflage
13|16|Mammograms|Peter Griffin|Peter goes along with his new gal pals for a round of breast screenings.||doctor x-ray clinic women checkup
13|16|Midwestern teenager|Brian Griffin|Brian warns Peter that his pals gossip about him like students targeting a new girl from the Midwest.||mean high school bully accent transfer
13|16|Stealing Peter's lunch|Peter Griffin|Peter plans to expose his friends' gossip just as he once caught whoever was swiping his lunch at work.||fridge office thief brewery detective food
13|16|Nasty wolf pack|Peter Griffin|Peter says the women he has befriended behave like a vicious bunch of wolves.||animals howl mean friends girls
13|16|Battlestar Galactica|Lois Griffin|Lois treats taking revenge as couple time, on par with watching Battlestar Galactica with Peter.|Battlestar Galactica|sci-fi space cylons marathon binge
13|17|Big dumpster|Peter Griffin|Peter is more hyped about Quagfest than anything since a huge dumpster sat in the front yard.||trash garbage party lawn excited
13|17|Lone Ranger and Tonto|Stewie Griffin|Stewie sees himself and Lois as partners on the level of the Lone Ranger and Tonto.|The Lone Ranger|western mask horse silver sidekick
13|17|Woodchuck doctor|Stewie Griffin|Stewie plans to charm Landon's mother so well that she can't resist, like a woodchuck near wood.||chuck tongue twister groundhog patient flirting
13|17|First dead man|Liam Neeson|Liam Neeson threatens Peter and sets off a cutaway of his own that isn't funny.|Liam Neeson|irish actor taken fight history
13|18|Babs' rap video|Carter Pewterschmidt|Carter says his wife is busy playing the prim old woman who turns up in a hip-hop video.||music rapper party grandma mansion
13|18|Owl mail|Lois Griffin|Lois says Peter was last this thrilled when an owl brought him a letter.|Harry Potter|hogwarts wizard bird envelope invitation
13|18|Stock footage plane crash|Peter Griffin|Because the last cutaway cost too much, Peter fills in with old archival film of an airplane crash.||budget vintage black white cheap aviation
13|18|University of Phoenix|Stewie Griffin|Losing his laptop to Carter has Stewie worried about finishing his online law degree.|University of Phoenix|college computer lawyer internet class
13|18|Museum behavior|Peter Griffin|Peter regrets the Bahamas trip as much as the time he made his home follow museum manners.||quiet art gallery hands off whisper
13|18|Buble Wrap|Stewie Griffin|Stewie was last this eager to get dressed up when he had crooner Michael Buble's packing material to play with.|Michael Bublé|popping singer plastic pun package
14|1|Naptime|Miss Tammy|Miss Tammy reports that Stewie won't leave his preschool classmates alone when they're supposed to be sleeping.||mats kids teacher disruptive blanket
14|1|Javier Bardem's haircut|Peter Griffin|Peter plays barber to actor Javier Bardem and has to deal with his hair.|Javier Bardem|no country for old men bob scissors
14|1|NASCAR cheering|Peter Griffin|Peter offers his support at a NASCAR race as evidence that he is a gifted cheerleader.|NASCAR|cars racing track fans crash
14|1|Turtle at a party|Brian Griffin|Brian says giving Stewie pills is as big a blunder as putting a turtle on the guest list.||slow late medication drugs invite
14|1|Energized T-shirt guy|Brian Griffin|Brian says he is more pumped than a sports fan who snagged a free shirt.||stadium cannon crowd catch arena
14|2|Father's Day at the mall|Glenn Quagmire|Quagmire marks Father's Day by going shopping with his dad, who is now a woman.||ida transgender store clothes parent
14|2|Break-up rodeo clown|Peter Griffin|Peter used to work as a clown who distracts people while a couple splits up.||cowboy bull barrel dating job
14|2|Rudolph the Uncircumcised Reindeer|Stewie Griffin|Stewie fears being shunned like a version of Santa's reindeer singled out for a different feature.|Rudolph the Red-Nosed Reindeer|christmas outcast misfit nose teased
14|2|OB-GYN|Peter Griffin|Peter says he is trustworthy with secrets and offers his time as a women's doctor as proof.||gynecologist patient hospital privacy pregnant
14|2|Boston fortune cookie|Peter Griffin|Peter says Joe is as sour as the message in a fortune cookie from Boston.|Boston|chinese restaurant paper insult accent
14|2|Charles Dickens|Joe Swanson|Joe's phrase for how much Peter's betrayal hurts gets taken literally with author Charles Dickens.|Charles Dickens|writer pun victorian england novelist
14|2|Karate guy|Stewie Griffin|Stewie considers Tom Cruise more unsettling than a man doing karate moves at his reflection.|Tom Cruise|mirror martial arts gym creepy
14|3|Social media|Stewie Griffin|Stewie believes nobody else under his roof understands how social media works.||facebook twitter posts instagram family
14|3|Jet ski license|Brian Griffin|Brian finds lifting Stewie's jokes simpler than getting licensed to drive a jet ski.||watercraft test permit boat easy
14|3|Vin Diesel|Stewie Griffin|Stewie once gave acting lessons to Fast and Furious star Vin Diesel.|Vin Diesel|muscles bald cars voice coach
14|3|Beet salad|Brian Griffin|Brian says Stewie's robot Lyle is scarier than a bathroom visit following a plate of beets.||red toilet vegetable panic poop
14|3|Waiting|Peter Griffin|Peter shows how little patience he has whenever he is made to wait.||line bored slow time impatient
14|3|Buffalo Bill|Peter Griffin|Peter's frantic search recalls the time a Silence of the Lambs-style madman abducted Meg.|The Silence of the Lambs|well basket lotion serial killer pit
14|3|Blueberry Hill|Peter Griffin|Peter goes to Blueberry Hill and finds his thrill there, as the old song has it.|Blueberry Hill by Fats Domino|1950s piano rock roll fruit
14|4|Butt house|Peter Griffin|Peter ranks his imagination with that of the original spider, who had to think up the web.||insect home first silk creative
14|4|Mess in the shower|Stewie Griffin|Stewie rates Brian below people who use the shower as a toilet.||bathroom gross poop drain disgusting
14|4|The Aspys|Peter Griffin|Peter says brainstorming a horror film wastes more time than an awards show for people with Asperger's.|The ESPYs|autism ceremony trophy red carpet
14|4|Monster cat|Peter Griffin|Peter lays out his horror movie concept, which stars a monstrous cat.||giant kitty scary film pitch
14|4|Zombie film|Cleveland Brown|Cleveland takes a turn proposing a movie, and his involves zombies.||undead horror pitch brains polite
14|4|Evil bar of soap|Peter Griffin|Peter's next horror pitch puts a wicked bar of soap in the villain role.||shower bathroom scary movie slippery
14|4|An Affair to Remember|Glenn Quagmire|Quagmire claims that reliable cell phones would have cut classic films, like this romance, to two minutes.|An Affair to Remember|empire state building call cary grant
14|4|Cops in jail|Joe Swanson|Joe tells the guys how police officers get treated when they land behind bars.||prison inmates officer beaten convict
14|4|Johnny Wind Chimes|Peter Griffin|Peter says Quagmire makes a poorer partner in crime than a noisy fellow named Johnny Wind Chimes.||burglar robbery sneaking jingle accomplice
14|5|Defcon 1|Peter Griffin, Chris Griffin|Peter tells Chris that the family's highest alert means showing a dog in a wig, and shows it anyway.||emergency hair cute military warning
14|5|Fish and chips and fat guys|Glenn Quagmire|Quagmire describes the gang's unity as equal to that of large men and fried fish.||british food team eating chubby
14|5|Pai gow poker|Peter Griffin|Peter gets inside his mother's old home with less trouble than learning a baffling casino game.||cards gambling dealer rules confusing
14|5|Nothing but net|Peter Griffin|Peter says his only real achievement was winning a sandwich from basketball legend Larry Bird.|Larry Bird|celtics mcdonald's commercial shots michael jordan
14|5|Mumford & Sons|Peter Griffin|Peter plans to help Chris succeed the way a father named Mumford did for his boy.|Mumford & Sons|banjo folk band music dad
14|5|Mission control|Brian Griffin|Brian imagines Chris growing into a considerate leader at space mission control.||nasa houston rocket launch headset
14|5|Walk Like an Egyptian|Lois Griffin|Peter once had a spell of moving like the Bangles hit, and Lois expects Chris's phase to pass too.|Walk Like an Egyptian by The Bangles|1980s pose dance arms hieroglyphics
14|5|Parting of the buffet line|Chris Griffin|Chris says Brian is a phony like Moses, seen here performing his famous miracle at a buffet.|Moses|red sea food bible restaurant
14|6|Monster Energy|Stewie Griffin|Stewie thinks Lois needs some of the energy drink that he invented.|Monster Energy|caffeine can tired mom hyper
14|6|Uncle Dan|Peter Griffin|Peter has an uncle known for tickling, and he prefers to leave the subject alone.||relative secret family uncomfortable childhood
14|6|Back to the Future's other ending|Peter Griffin|Peter foresees Karen's stay going as badly as a version of the time-travel classic that ends differently.|Back to the Future|delorean marty mcfly doc brown sister
14|6|Andrea the Giant|Glenn Quagmire|Quagmire remembers wrestler Karen challenging an opponent in the ring in the wake of 9/11.|André the Giant|wrestling heavy flo promo patriotic
14|6|Superman's date|Glenn Quagmire|Quagmire compares Karen's strength to a crude joke about Superman's powers on a date.|Superman|lois lane superhero strong kryptonite
14|6|White House|Peter Griffin|Peter says he can fake affection for his sister because he has told lies before, White House included.|The White House|washington dishonest president politics press
14|6|Jack Skellington's Fourth of July|Peter Griffin|Peter says Karen is wrecking Thanksgiving as badly as Tim Burton did Independence Day.|The Nightmare Before Christmas|fireworks skeleton holiday halloween gothic
14|6|Muhammad Ali|Meg Griffin|Meg asks how history would have gone if boxing champion Muhammad Ali had given up.|Muhammad Ali|boxer ring fight quit parkinson's
14|6|Getting cut|Peter Griffin|Peter says Karen leaves him feeling lower than a ballplayer who has been dropped from the roster.||baseball coach team rejected locker
14|6|Chico's Monkey Farm|Peter Griffin|Peter has two lifelong goals: standing up to his sister and visiting Chico's Monkey Farm.||zoo animals attraction chimps trip
14|7|Pheasant on the glass|Peter Griffin|At Smitty's, Peter asks for his previous order, a game bird dish with a punny presentation.||restaurant under dinner waiter
14|7|New kid|Peter Griffin|As a self-styled toothpick guy, Peter lurks by the rec center asking each child whether they just arrived.||tough street basketball neighborhood 1950s
14|7|Fish market|Peter Griffin|Peter has a job at the fish market.||seafood throwing seattle work smell
14|7|Chris's hernia|Lois Griffin|Lois says Chris hurt himself hoisting manhole covers in hopes of meeting the Ninja Turtles.|Teenage Mutant Ninja Turtles|sewer street lifting injury pizza
14|7|Broccoli|Peter Griffin|Peter can no longer enjoy broccoli, and Meg is the reason.||vegetable dinner disgusting food green
14|7|Men's coat|Glenn Quagmire|Quagmire says Peter is a real pal and points to Cleveland as someone who falls short.||jacket clothes friendship store honest
14|7|You're Hideous|Brian Griffin|Brian warns Peter against backhanded insults, like those in a number from a vintage musical.||song hollywood ugly duet passive aggressive
14|7|Tampa Bay|Stewie Griffin|Stewie says Peter's picnic soured as quickly as his own visit to Tampa Bay.|Tampa Bay|florida vacation beach ugly travel
14|7|Quagmire at the funeral|Lois Griffin|Lois says Quagmire's libido never rests, not even when his grandmother was being buried.||casket church inappropriate grandma mourners
14|7|Walk of shame|Peter Griffin|Peter thinks Quagmire deserves a fitting punishment, so a walk of shame is staged.|Game of Thrones|cersei bell nun naked morning
14|7|Parasailing|Joe Swanson|Joe thinks back to an outing when Quagmire brought him parasailing.||boat parachute ocean wheelchair beach
14|7|Unwanted trip|Peter Griffin|Peter complains that Lois lures him to places under false pretenses, including a solemn Holocaust site.|Auschwitz|vacation tour poland history husband
14|8|Eating an artichoke|Stewie Griffin|Stewie expects Brian's date with Tori to finish as unhappily as a meal of artichoke.||vegetable leaves dinner restaurant confusing
14|8|Claw machine|Brian Griffin|Brian calls the trick on Vic the greatest swindle this side of the arcade's prize grabber.||stuffed animal crane quarters rigged game
14|8|Daft Punk|Brian Griffin|Brian says his arrangement with Tori is as cushy as belonging to a helmeted French music duo.|Daft Punk|robots electronic dj anonymous paris
14|8|Thesaurus-asaurus|Brian Griffin|Brian finds Vic more frightening than a dinosaur with an endless supply of synonyms.||words vocabulary reptile prehistoric book
14|8|Hogwarts|Peter Griffin|Peter thinks Joe will adapt well to the nursing home, though he himself was a poor fit at wizard school.|Harry Potter|magic wand sorting hat gryffindor
14|8|Trapped baseball announcer|Brian Griffin|Brian feels as stuck as a broadcaster calling a baseball game.||booth sportscaster radio boring innings
14|9|Small talk class|Peter Griffin|Peter thinks Joe could use lessons in casual conversation.||chat weather teacher awkward polite
14|9|The Easy Button|Peter Griffin|Peter says buying guns takes less effort than pressing the big red button from the Staples ads.|Staples Easy Button|office firearm store commercial weapon
14|9|Serious George|Peter Griffin|Peter is as dedicated to his work as a no-nonsense counterpart to Curious George.|Curious George|monkey yellow hat children's book
14|9|Speed sign|Peter Griffin|Peter hasn't been this down since a roadside sign displayed how fast he was driving.||radar car sad limit road
14|9|Peter's dream trio|Peter Griffin|Peter names actresses S. Epatha Merkerson and CCH Pounder as his ideal companions for a threesome.|S. Epatha Merkerson and CCH Pounder|law order shield fantasy tv
14|9|Basketball at the YMCA|Peter Griffin|Peter tries to show that he isn't racist by joining a basketball game at the Y.|YMCA|court gym hoops team pickup
14|9|JAG fan fiction|Carter Pewterschmidt|Carter says he'll invent a better tale for Peter than the JAG story he once read at an NCIS convention.|JAG and NCIS|navy lawyer nerd audience writing
14|10|Naughty party line|Peter Griffin|Peter backs up his claim of being a dirty guy with his ads for a late-night chat number.||phone 900 commercial hot singles
14|10|The Shawshank Redemption|Peter Griffin|Hooked on a Korean soap, Peter says he was last this deep into something in Shawshank's prison setting.|The Shawshank Redemption|tunnel escape jail sewage morgan freeman
14|10|German producer|Peter Griffin|Missing the last tape, Peter understands how a movie producer in Germany felt just after World War II.||film 1945 casting berlin hollywood
14|10|Dave Navarro goes diving|Peter Griffin|Peter says losing the finale would doom them like a scuba outing with rocker Dave Navarro.|Dave Navarro|guitar ocean piercings sharks metal
14|10|Who's the Boss?|Peter Griffin|Peter skips work by letting his employer hear the sitcom Who's the Boss? through the phone.|Who's the Boss?|tony danza call sick excuse
14|10|American Johnny app|Sujin|Sujin tracks down Quagmire using a phone app designed to locate her American Johnny.||korean girlfriend gps map cell
14|10|Cute couple|Peter Griffin|Peter thinks Quagmire and Sujin go together like Pac-Man and his bow-wearing partner.|Pac-Man|video game ghosts arcade dots
14|10|Half-man, half-horse|Peter Griffin|Finding the drama's finale is one of Peter's dreams, and turning into a centaur is the other.||mythical creature hooves gallop wish
14|10|Chili's hostess|Peter Griffin|One hint of interest from a Chili's hostess, and Peter is prepared to leave Lois.|Chili's|restaurant flirting table menu divorce
14|11|Silly hunter|Peter Griffin|Peter swears he'll put food on the table, by hunting for it if necessary.||rifle woods rabbit deer dinner
14|11|Metal detector guy|Peter Griffin|Peter takes up beachcombing with a metal detector, tanning like leather and passing judgment on tourists.||sand treasure coins sunburn headphones
14|11|White House barf blog|Peter Griffin|Peter fears that soldiers have come about his blog, which is devoted to throwing up on the White House.||vomit government website army post
14|11|Usher|Peter Griffin|Buying a metal detector gave Peter his second-best day ever, just behind one involving Usher.|Usher|singer happiest r&b theater concert
14|11|Queen of Burlesque Griffin|Peter Griffin|Before Stewie, the family's last star was Peter's great-aunt, a queen of the burlesque stage.||dancer vaudeville feathers ancestor striptease
14|11|Rich guy socks|Peter Griffin|Peter says his last luxury was a pair of socks fit for a wealthy man.||fancy feet colorful clothes money
14|11|Sunny-side up|Peter Griffin|Peter says Stewie is cheerier than an egg fried sunny-side up.||breakfast yolk smile skillet happy
14|11|9/11 museum|Stewie Griffin|Stewie says Peter was last this distraught when he toured the September 11 museum.|9/11 Memorial & Museum|new york crying ground zero gift shop
14|11|Anne Hathaway's parents|Peter Griffin|With a famous child of his own, Peter now relates to actress Anne Hathaway's mom and dad.|Anne Hathaway|celebrity les miserables annoying oscar
14|11|Hotel business center|Brian Griffin|Brian proves Peter's stupidity with the story of him attempting to work in a hotel's business center.||computer printer lobby fax travel
14|11|Godzilla in Haiti|Stewie Griffin|Stewie intends to turn monstrous, like Godzilla rampaging through already hard-hit Haiti.|Godzilla|giant lizard destroy city japan
14|11|Drugs and dancing|Stewie Griffin|Stewie maps out a future for himself filled with dance and drugs.||club career ballet rave showbiz
14|12|Carter goes crazy|Lois Griffin|Lois says her father lost his mind and rearranged the furniture the last time Babs left him by himself.||alone pewterschmidt mansion couch insane
14|12|Ballpark food|Peter Griffin|Peter expects a day with Carter to be even less pleasant than a stadium meal.||hot dog baseball nachos stomach
14|12|Ants at a picnic|Brian Griffin|Brian says Meg's group bothers him more than insects invading a picnic.||bugs blanket food friends basket
14|12|Guy's wedding day|Peter Griffin|Peter says earning a million would thrill Carter more than marriage thrills a groom.||bride tuxedo church altar money
14|12|Clowning around|Brian Griffin|Discovering Patty's figure startles Brian more than learning that Joe worked as a clown.||circus makeup swanson red nose
14|12|Changes|Peter Griffin|Peter asks himself whether the African journey will transform him and Carter.|Africa|safari travel different growth trip
14|12|Rumps|Stewie Griffin|Stewie says Brian's desire for Patty is even stronger than his craving for the latest iPhone.|iPhone|apple store line butt lust
14|13|Jean suit|Peter Griffin|Peter says apps changed everything, just like whoever first paired a sports jacket with jeans.||blazer denim fashion inventor phone
14|13|Kelly and Michael|Stewie Griffin|Stewie thinks about a club gym workout with the Kelly Ripa and Michael Strahan show on.|Live with Kelly and Michael|treadmill exercise morning talk tv
14|13|Bearbnb|Peter Griffin|Peter tries to rent a room and books it by mistake through a service with a bear theme.|Airbnb|cabin lodging vacation app woods
14|13|Grinder app|Peter Griffin|Peter's new app leads him to a rendezvous with a man, a play on the gay dating service.|Grindr|sandwich hoagie phone meet mixup
14|13|Meg's wedding|Meg Griffin|Meg stages a pretend marriage to bounty hunter Duane "Dog" Chapman.|Duane "Dog" Chapman|bride ceremony mullet reality tv
14|13|Working out|Chris Griffin|Chris makes a list of folks who exposed themselves and came out ahead.||celebrities scandal photo famous flashing
14|13|Weigh-in at the club|Stewie Griffin|Stewie notices that the fragile elderly men at the Quahog Racquet Club step on the scale undressed.||locker room naked gym old
14|13|Rizzoli & Isles|Stewie Griffin|Stewie thinks he and Brian could pair up as well as a Rizzoli & Isles woman and her husband.|Rizzoli & Isles|detective tnt crime partners marriage
14|13|Hawaii|Peter Griffin|Peter says that Chris's trouble can't top the family's disastrous Hawaiian vacation.|Hawaii|island beach luau volcano travel
14|13|Pariah|Chris Griffin|Chris laments that everybody is avoiding him now.||outcast shunned lonely friendless school
14|13|1st place|Stewie Griffin|Stewie has already picked a home for the doubles tennis trophy he expects to win.||racket award shelf champion brian
14|13|Self-serve checkout|Peter Griffin|Peter says Chris is thinking more clearly than Peter did when he faced the grocery's self-scan lane.||supermarket barcode register machine bagging
14|13|Celebrities who bounced back|Chris Griffin|Chris runs through a very long list of celebrities whose careers went on just fine after revealing pictures of them appeared online.||famous names internet photos phone scandal
14|14|Oliver Platt on the stairs|Joe Swanson|Cleveland's hot sauce leaves Peter looking to Joe like actor Oliver Platt after a flight of steps.|Oliver Platt|sweating spicy red breathless climbing
14|14|Yanket|Peter Griffin|Peter earns money from stunts more easily than he did from the "Yanket," his own invention.|Snuggie|blanket sleeves infomercial product inventor
14|14|Boiling pot|Peter Griffin|For Peter, being sober at the bar is duller than standing over a pot until it bubbles.||water stove watched bored clam
14|14|Pointing birds|Peter Griffin|Brian brings Peter dead birds, and Peter finds them handy as pointers.||dog gift fetch finger stick
14|14|Tetherball|Peter Griffin|Peter plans to linger in the park until dawn, then claim the title of tetherball champion.||pole rope playground night sunrise
14|14|13 inches|Peter Griffin|Peter says he is an honest man with a single exception, a boast about measurements.||size lie ruler bragging truth
14|14|Thomas Edison|Peter Griffin|Peter asks where we'd be if inventor Thomas Edison had called it quits.|Thomas Edison|light bulb electricity dark invention
14|15|ShamPeter|Peter Griffin|Peter needs his rest before two performances, but fears Stewie won't let him get any.||stage theater sleep tired sham
14|15|Couchella|Peter Griffin|Peter recalls that the couch isn't available because it's away at a festival for furniture.|Coachella|sofa music desert concert california
14|15|Cartoon sheriff|Peter Griffin|Hearing about the attic futon, Peter expects to snooze as soundly as an animated lawman.||western snoring jail badge nap
14|15|Night shift|Stewie Griffin|Stewie's plan for avoiding sleep is to work overnight in a supermarket.||grocery stocking shelves awake job
14|16|Scumbag Spock|Brian Griffin|Guilty about kissing Bonnie, Brian feels sleazier than a badly behaved Mr. Spock.|Star Trek|vulcan kirk ears enterprise jerk
14|16|Hidden shame|Peter Griffin|Peter guards secrets well, apart from the day Brian stumbled on an embarrassing one.||closet caught embarrassed dog discover
14|16|Silent-era adult films|Brian Griffin|Brian says he and Bonnie are as unworkable as dirty movies made before there was sound.|Silent films|black white title cards piano porn
14|16|Logjam|Chris Griffin|Chris tells Meg to speed up the robbery or they'll be stuck like a large man in a water slide.||park tube clogged steal fat
14|16|Crossword puzzle|Bonnie Swanson|Bonnie describes the agony of sitting by as Joe fills in crosswords.||newspaper pencil clue marriage boring
14|16|Small Wonder|Chris Griffin|Chris wants to behave honorably, inspired by the father on a sitcom about a robot girl.|Small Wonder|vicki 1980s android inventor daughter
14|16|Craigslist couple|Brian Griffin|Brian thinks that he and Bonnie can make it work like people who meet through online ads, and the example is a gloomy one.|Craigslist|classified website dating bonnie affair
14|17|AC/DC|Brian Griffin, Peter Griffin|Brian asks why guitarist Angus Young still dresses like a schoolboy on stage.|AC/DC|rock band shorts uniform australian
14|17|Judd Hirsch|Stewie Griffin|Stewie fits in at his fancy new preschool as naturally as actor Judd Hirsch does in a shop for enormous sweaters.|Judd Hirsch|taxi clothing store big knit
14|17|Franklin Delano Roosevelt|Stewie Griffin|Stewie wonders if his rich-kid act is a deception like FDR's.|Franklin D. Roosevelt|president wheelchair polio secret 1930s
14|17|Fireside family talk|Lois Griffin|Peter will only get into awkward family matters with a crackling fire for dramatic effect.||fireplace flames brandy serious confession
14|17|Eyes Wide Shut party|Stewie Griffin|Carter and Babs can't be reached because they're at a masked party straight out of Kubrick's film.|Eyes Wide Shut|robes mansion secret society tom cruise
14|17|Achilles|Lois Griffin|Lois names jealousy as her weak spot and compares it to the Greek warrior's heel.|Achilles|myth troy arrow foot envy
14|17|First driver's license|Stewie Griffin|Stewie looks forward to the popularity enjoyed by the first student who can legally drive.||car teenager high school sixteen
14|17|The Peter-Catcher|Peter Griffin|Peter's inability to refuse things once led to his capture by a man who hunts Peters.|Chitty Chitty Bang Bang|child candy cage net lure
14|17|Donald Sterling|Stewie Griffin|Stewie says he funded the party by spending two weeks dating former Clippers owner Donald Sterling.|Donald Sterling|basketball nba racist old rich
14|18|Crabapples|Peter Griffin|Peter reports that he and the guys ruined Lois's underwear by launching crabapples with it.||slingshot shooting fruit bra elastic
14|18|Mount Rushmore scam|Brian Griffin|Brian goes after a con on par with Theodore Roosevelt getting himself carved on Mount Rushmore.|Theodore Roosevelt|president monument sculptor south dakota
14|18|Silence of the lamb|Peter Griffin|Abandoned at the mall, Peter remembers being this frightened when a lamb went quiet.|The Silence of the Lambs|farm sheep scared hannibal petting
14|18|The Voice|Peter Griffin|Peter says determination gets him anywhere, even onto the singing contest with the spinning chairs.|The Voice|audition judges blake shelton nbc
14|18|Shirt.gov||A jingle for a website called Shirt.gov breaks into the episode.||commercial government ad clothing healthcare
14|18|Charlie Rose|Peter Griffin|Peter remarks on the sad decline of interviewer Charlie Rose.|Charlie Rose|pbs talk show table journalist
14|18|Born to be a newsman|Tom Tucker|Tom Tucker says that broadcasting the news has been his destiny since birth.||baby anchor delivery mustache reporter
14|18|Billy Zane|Tom Tucker|Tom Tucker declares his career as finished as that of Titanic actor Billy Zane.|Billy Zane|washed up movie star fired
14|19|Sexy librarian|Chris Griffin|Chris says he may turn out to be a surprise, like a prim librarian with a glamorous side.||glasses books hair bun shy
14|19|Peter's Twitter feed|Peter Griffin|Peter says Cleveland would know when to leave him alone if he kept up with his very personal tweets.|Twitter|masturbating private social media schedule
14|19|Bourne without Matt Damon|Stewie Griffin|Stewie winces through Chris's speech as he would a Bourne film missing its star.|The Bourne Legacy|spy action movie jeremy renner election
14|19|One Direction|Stewie Griffin|Stewie says he connects with teenagers and cites a camping trip with the boy band.|One Direction|harry styles tent campfire british
14|19|The Decemberists|Peter Griffin|Peter says people like sticking with their own type, and offers a Decemberists crowd as evidence.|The Decemberists|indie rock hipster beards portland
14|19|Actor-writer-director|Stewie Griffin|Stewie says Chris is now as full of himself as a filmmaker who takes every credit.||movie ego hollywood arrogant triple
14|19|Goodyear blimps|Cleveland Brown|Cleveland regrets befriending Jerome as much as Goodyear must regret how it advertises.|Goodyear|tires airship balloon football sky
14|19|Chris's first kiss|Chris Griffin|Chris predicts homecoming will beat the night he got his very first kiss.||dance school romance teen girl
14|20|William Shakespeare|Brian Griffin|Brian says being famous can attract the wrong kind of notice, as playwright Shakespeare found out.|William Shakespeare|theater fans hamlet england bard
14|20|Defiance|Peter Griffin|Peter reminds Lois that he can't stand taking orders.||stubborn rebel refuse rules husband
14|20|Jeb Bush|Stewie Griffin, Brian Griffin|Stewie and Brian joke that housekeeper Consuela resembles Jeb Bush's wife, Columba.|Jeb Bush|florida governor maid politician 2016
14|20|Tori Spelling Bee|Peter Griffin|Peter's bingo victory is his first win since a word contest themed on actress Tori Spelling.|Tori Spelling|90210 letters school pun trophy
14|20|Thunderfart|Peter Griffin|Peter's one true talent is using claps of thunder to cover up passing gas.||storm lightning rain noise timing
14|20|Gwyneth Paltrow and Chris Martin|Stewie Griffin|Stewie grants that Brian and Padma look good together, but says so did this famously split pair.|Gwyneth Paltrow and Chris Martin|coldplay divorce conscious uncoupling celebrity
15|1|Magic Mike XXL|Stewie Griffin|Stewie wonders why Lois is suddenly steering him toward a movie about male strippers.|Magic Mike XXL|channing tatum dancers abs theater
15|1|Lumbar pillow|Stewie Griffin|Stewie wants to sing about real infant problems, like being used as Peter's back support.||cushion chair baby squashed sitting
15|1|Stewie's got ideas|Brian Griffin|Stewie sets his mind on creating something truly outstanding.||inspiration creative genius music plan
15|1|Airport dash job|Chris Griffin|Chris thinks about returning to work as the man who sprints through an airport when a rom-com wraps up.||romantic comedy running gate terminal love
15|1|Getting the word out|Stewie Griffin|Stewie describes how he publicized the band's debut party gig.||flyers promotion advertise concert show
15|1|Dog-style celebration|Brian Griffin|Brian plans a canine celebration with no Stewie, and Peter gets in on it.||howling party fetch run yard
15|1|Rock bottom|Stewie Griffin|Brian was around to see Stewie at his lowest point.||addiction sad fame drugs depressed
15|1|Pop-up restaurant|Chris Griffin|Chris is relieved that he turned down work at a pop-up restaurant.||book food waiter temporary trendy
15|1|Mash-up of Lois and Peter|Brian Griffin|Brian thinks Stewie could easily grow into a blend of his two parents.||combined face hybrid mom dad
15|1|Cheers|Stewie Griffin|Stewie says the sitcom Cheers lost something once Kirstie Alley joined.|Cheers|boston bar sam malone shelley long
15|1|iPhoto|Lois Griffin|Lois worries about what her mother and father might see in the family's shared photos.|Apple iPhoto|pictures album computer private carter
15|1|Frankenstein's Monster, loan officer|Brian Griffin|Brian likens Olivia to Frankenstein's creature after he took a bank job approving loans.|Frankenstein|green bolts mortgage desk suit
15|2|Jay-Z in the elevator|Peter Griffin|Peter wants Chris to vent his aggression, having once shared a tense elevator ride with Jay-Z.|Jay-Z|solange fight beyonce rapper hotel
15|2|The Last Supper|Peter Griffin|Peter warns Chris about regret with the tale of Evan, who skipped Jesus's final meal.|The Last Supper|disciples bible table baseball
15|2|Peter stubs his toe|Peter Griffin|Peter says Chris becoming the team's secret weapon hurts worse than a toe he once banged.||foot pain ouch furniture baseball
15|3|Brian's hernia|Brian Griffin|Brian tells the story of how he ended up with a hernia.||injury lifting doctor strain pain
15|3|Access Hollywood bus|Glenn Quagmire|Quagmire says the strike is as big a mess as Peter's ride on the bus made infamous by Donald Trump.|Donald Trump's Access Hollywood tape|billy bush microphone scandal election
15|3|Animal sobriety checkpoint|Glenn Quagmire|Quagmire says the strike is faring about as well as a drunk driving stop for animals.||police test road breathalyzer
15|3|College football bet|Peter Griffin|Peter is excited to have spare money for wagering on college games.||gambling bookie sports cash lose
15|4|Chris Griffin: Teen Doctor|Chris Griffin|Chris claims Family Guy was first conceived as a show about him being a teenage physician.|Doogie Howser, M.D.|pilot hospital original medical behind scenes
15|4|SEAL Team 6|Prop department staff|The prop crew says the Petercopter was borrowed for the raid to find Osama bin Laden.|SEAL Team Six raid on Osama bin Laden|helicopter military navy zero dark thirty
15|4|Discretecrepe.com|Stewie Griffin|Stewie lays out his startup, a website that deals in crepes on the quiet.||pancake delivery french internet business
15|4|Rehearsal with balloons|Meg Griffin|Meg says that Peter refuses to rehearse with castmates and uses balloons with scribbled faces instead.||actor diva script marker practice
15|4|Anonymous call|Stewie Griffin|Stewie hints that he may be the unnamed person who phoned in a complaint about Peter's conduct.||phone tip network report secret
15|4|Old Yeller remake|Brian Griffin|Brian's brief death on the show is explained as time off to film a new Old Yeller.|Old Yeller|dog rabies disney killed movie
15|4|Cheerios commercial|Peter Griffin|Peter tries out for the part of a loving father in a cereal ad.|Cheerios|audition breakfast actor bowl tv
15|4|Peter's true passion|Peter Griffin|Off the set, Peter's real love is weaving raunchy tapestries of the Minions.|Despicable Me|loom yellow craft art thread
15|4|T-shirt gun|Stewie Griffin|Stewie remembers Peter trying to rob a liquor store using the show's T-shirt launcher.||cannon stick up cashier merchandise robbery
15|5|Lois's tomatoes|Lois Griffin|Lois goes to war with a squirrel that keeps stealing from her garden.||vegetable plant rodent kill yard
15|5|Goggles|Peter Griffin|Peter finds something to do with Lois's goggles.||swimming eyes pool glasses safety
15|5|Delivering pizza|Peter Griffin|Peter finds that driving for Uber beats his old job of bringing people pizzas.|Uber|car driver delivery box tip
15|5|New Year's surprise|Stewie Griffin|Chris picks New Year's Eve to spring some unexpected news on everybody.||midnight countdown party announcement ball
15|5|Stewie's pill habit|Stewie Griffin|Stewie's excitement recalls the time he got hooked on caffeine pills while preparing for a big show.|Saved by the Bell|jessie spano excited breakdown singing
15|5|At the movies|Chris Griffin|Chris describes what a family trip to the theater is like.||cinema popcorn seats screen talking
15|5|Tweet|Stewie Griffin|Stewie remembers his wild streak, which includes posting a tweet.|Twitter|phone internet crazy post social
15|5|The Princess Bride remake|Stewie Griffin|Stewie shoots a new version of The Princess Bride and puts Bill Cosby in the cast.|The Princess Bride|poison goblet buttercup iocane comedian
15|6|Enhancement procedure|Peter Griffin|Peter expects removing the bat to go as smoothly as an enhancement procedure he once had.||surgery doctor size flying animal
15|6|Thinking before acting|Peter Griffin|Peter concedes that he now and then does things without considering them first.||impulsive mistake dumb reckless consequences
15|6|The chatty guy|Peter Griffin|Peter hopes to avoid an error as bad as choosing the urinal beside a talkative stranger.||bathroom restroom conversation awkward men
15|6|Spreading the Matrix news|Peter Griffin|Before helping Lois's vaccine crusade, Peter wants everyone to know The Matrix's directors are now sisters.|The Wachowskis|transgender movie filmmakers neo announce
15|6|Lois goes crazy|Stewie Griffin|Stewie remembers Lois coming unglued in the run-up to Thanksgiving.||turkey cooking holiday stress cleaning
15|6|Lounge singer|Peter Griffin|Peter tells Lois to add some spice, citing his nightclub act and its lopsided amount of words per line.||piano vegas song microphone tuxedo
15|6|Instagram police|Peter Griffin|Peter feels he is improving the world, as he did when he policed people's Instagram posts.|Instagram|selfie photos food arrest filter
15|6|Joker's wild|Peter Griffin|Peter tells how he got rid of the town's entire vaccine supply, with a nod to Batman's foe.||hospital explosion nurse heath ledger
15|6|John Goodman|Stewie Griffin|Stewie wants out of the house before his condition is worse than actor John Goodman's.|John Goodman|health unwell roseanne escape sick
15|6|Adult with braces|Stewie Griffin|Stewie says living at home is as hard to take as chatting with a grown-up who wears braces.||teeth orthodontist mouth metal staring
15|8|Frankenboss|Peter Griffin|Peter would sooner have Dr. Frankenstein as his employer than Carter.|Frankenstein|laboratory igor monster scientist job
15|8|Tiger mom|Peter Griffin|Peter wants to please Tricia, his strict coach, in contrast to how Jesus regards his kids.||asian parent disappointed religion pressure
15|8|Japanese chess|Tricia Takanawa|Tricia gives Peter a lesson in the Japanese approach to chess.||board game pieces reporter asian
15|8|Elderly Indiana Jones|Tricia Takanawa|Tricia sends Peter to help an aged Indiana Jones on yet another quest.|Indiana Jones|harrison ford whip old archaeologist temple
15|8|Robert Baden-Powell|Peter Griffin|Peter compares Tricia's fakery to the show's version of scouting founder Robert Baden-Powell.|Robert Baden-Powell|boy scouts uniform camping british
15|8|Dog party|Brian Griffin|With his license back, Brian is glad that he can attend dog parties once more.||driving car tree hats canine
15|9|Second passion|Peter Griffin|The show proposes that sledding was what Christ loved second most.|The Passion of the Christ|jesus snow hill winter mel gibson
15|9|Contest winner|Peter Griffin|Peter expects sledding to be as enjoyable as the time he took top prize in a sex contest.||trophy competition snow champion
15|9|Pool party creep|Stewie Griffin|Stewie describes how Peter makes everyone uneasy at pool parties.||swimming water staring summer backyard
15|9|Farmersonly.com|Peter Griffin|Peter once put on farm clothes to land a date through a website for rural singles.|FarmersOnly|overalls dating tractor country online
15|9|Wicked|Stewie Griffin|Getting a grown-up job thrills Stewie more than when the Oz musical played in town.|Wicked|broadway elphaba witch theater tickets
15|9|The Little Drummer Boy|Stewie Griffin|Stewie blames himself for spoiling Christmas, as the drummer boy did after discovering Rush's Neil Peart.|The Little Drummer Boy and Neil Peart|solo manger jesus drums loud
15|10|Hudson News|Peter Griffin|At airports, Peter likes to hang around the Hudson News shop and act like a very big deal.|Hudson News|magazines travel phone businessman terminal
15|10|Inside Out remake|Peter Griffin|Peter regrets leaving home before he could complete his own version of Pixar's Inside Out.|Inside Out|emotions joy sadness brain movie
15|10|The Quahog Girls|Lois Griffin|Lois daydreams about how she and the other wives would live with no men around.|The Golden Girls|bonnie donna widows sitcom friends
15|10|Appomattox|Peter Griffin|Peter says he beat the hijackers faster than the Civil War surrender was signed.|Surrender at Appomattox|lee grant confederate union general
15|11|Following fire trucks|Peter Griffin|Peter discovers that driving right behind fire trucks shortens his trips.||tailgating siren traffic emergency shortcut
15|11|Breakfast in bread|Peter Griffin|Peter thinks a drone promises more fun than his morning meal served inside a loaf.||bed pun toast eggs baking
15|11|Eighth grader's pride|Stewie Griffin|Stewie's new honey venture leaves him as smug as a boastful middle school student.||bees business bragging confident
15|11|Marley and me|Peter Griffin|Peter expects Gronkowski to be a great neighbor, recalling his days with a companion named Marley.|Marley & Me|dog bob reggae jacob football
15|11|Barry Bonds||Retired slugger Barry Bonds looks on as Stewie misuses steroids.|Barry Bonds|baseball needle muscles giants home run
15|11|Grover, go long|Peter Griffin|Peter and Rob Gronkowski toss a ball around, with a Sesame Street-flavored gag.|Sesame Street|football muppet patriots throw blue
15|11|Two if by Gronk|Peter Griffin|Peter plans to oust Gronk just as he once helped drive the British from America.|Paul Revere|lantern colonial revolutionary war church
15|11|The Italian Joe|Peter Griffin|Peter finds Gronk more irritating than dining Italian with a person who won't forget their trip to Italy.||restaurant pasta pronunciation pretentious travel
15|12|Bird watching|Peter Griffin|Peter says the guys' last group activity was looking for birds.||binoculars nature woods hobby friends
15|12|Cleveland's ramblings|Peter Griffin|Peter says Cleveland's rambling is harder to follow than an Italian man hinting at someone's orientation.||hand gesture talking gay long
15|12|Bad roommate|Stewie Griffin|Stewie figures Brian has to be an improvement on whoever he lived with before.||apartment messy sharing room annoying
15|12|John Travolta|Peter Griffin|Peter reasons that if John Travolta can fly planes, he can be a DJ.|John Travolta|pilot airplane cockpit grease actor
15|12|Lesser-known presidents|Glenn Quagmire|Quagmire recalls the gang's bank heists, done wearing masks of presidents few people recognize.|Point Break|robbery disguise history fillmore gun
15|12|Disney cruise|Peter Griffin|Peter hates being deaf so much that a voyage with Disney sounds better.|Disney Cruise Line|ship mickey vacation kids ocean
15|13|The Yankee Doodle Boy|Peter Griffin|Peter takes the stage at his school's talent show with an old George M. Cohan number.|The Yankee Doodle Boy|patriotic song kid dance flag
15|13|Cataracts quiz|Lois Griffin|Lois says Carter can hardly see, and an eye-themed quiz proves her point.||blind vision glasses game old
15|13|King Arthur|Lois Griffin|Lois tells Brian that looking after her father would make him as heroic as King Arthur.|King Arthur|sword stone excalibur camelot knight
15|13|Fake ID|Joe Swanson|Joe compares Peter's distress with the time he was busted for carrying a phony ID.||license bar underage bouncer police
15|13|You Got a Friend in Me|Peter Griffin|Stewie bursts Brian's bubble about Carter by bringing up what Woody assumed about Buzz.|Toy Story|pixar cowboy lightyear pretend friendship
15|13|Fat Guys deodorant|Peter Griffin|Peter promises to put in as much effort on the violin as his deodorant does on him.||armpit sweat smell commercial stick
15|13|Getting ready|Peter Griffin|Peter says he'll be prepared on time, which Lois never is before an evening out.||makeup late dress waiting wife
15|13|Things Stewie can't say|Stewie Griffin|Stewie jokes about the water crisis in Flint, Michigan, and hits a limit on what he may say.|Flint water crisis|lead pipes censored bleep taboo
15|14|White Castle|Peter Griffin|Peter thinks owning a medieval castle would top his outing to the slider chain.|White Castle|burgers fast food knight harold kumar
15|14|Sugar Ray|Stewie Griffin|Stewie can't stand riding along with Lois, thanks to a nineties band.|Sugar Ray|car radio singing mark mcgrath
15|14|401-gay|Peter Griffin|Peter considers putting his savings into a gay take on a retirement account.||401k money finance pension invest
15|14|Porsche Cayenne driver|Stewie Griffin|Stewie enjoys his special treatment as he would a surprisingly pleasant woman in a luxury SUV.|Porsche Cayenne|car rich rude parking nice
15|14|Fenway Park|Stewie Griffin|Stewie turns down a prime spot right behind home plate at a Red Sox game.|Fenway Park|boston baseball tickets seats stadium
15|14|Pampered|Stewie Griffin|In his back brace, Stewie laps up attention worthy of the British monarch.|Queen Elizabeth II|royal servants spoiled england crown
15|14|Peter at the beach|Peter Griffin|Peter says Quagmire looks rougher than he himself did following a beach day of disciplining strangers' kids.||spanking sand parents beaten bruised
15|15|Lipstick on a pig|Peter Griffin|Peter says that Joe is dressing up a dull job, and the old saying is shown literally.||makeup farm animal police desk
15|15|Magician's assistant|Joe Swanson|Joe has ruled out returning to his former work assisting a magician.||sawed half legs wheelchair stage trick
15|15|Bad news Larry|Stewie Griffin|Stewie says no one enjoys bad news apart from Larry, a fool who can't stand himself.||sad hates doctor depressed
15|15|Dave Matthews punching bag|Peter Griffin|Peter credits his peak fitness to boxing a bag decorated as Dave Matthews.|Dave Matthews|gym exercise band gloves singer
15|15|Orson Welles|Peter Griffin|Peter accuses Joe of finding fame by fooling the public as Orson Welles did.|The War of the Worlds|radio martians broadcast hoax 1938
15|15|Tootsie Roll jingle|Chris Griffin|Chris is curious about Stewie's thoughts, which turn out to feature a candy ad's tune.|Tootsie Roll|commercial song brain chocolate 1970s
15|15|Designated Shriver|Peter Griffin|Peter calls on Joe to be a hero with him, like a member of the Shriver family who stays sober.|The Shriver family|driver kennedy maria drunk car
15|16|Droopy Dog's makeover|Peter Griffin|Peter offers mopey cartoon hound Droopy as proof that improved looks won't fix your problems.|Droopy|sad basset handsome gloomy plastic surgery
15|16|Shyamalan surprise|Meg Griffin|Making the roller derby squad shocks Meg more than the latest M. Night Shyamalan film did.|M. Night Shyamalan|twist ending movie director skating
15|16|Gummy bears|Peter Griffin|Peter's insides refuse to accept the nutritious meals that Lois makes.||candy stomach digestion diet vegetables
15|16|Skeet shooting|Chris Griffin|Chris says skating on a derby team carries more risk than firing at clay targets.||gun shotgun disc roller danger
15|16|Too much money|Chris Griffin|Chris senses trouble ahead, the kind that comes from paying an athlete a fortune.||rich football spending sports broke
15|16|Halloween squash|Peter Griffin|Peter says life in his food truck makes him happier than a squash when Halloween comes.||pumpkin jack-o'-lantern gourd october vegetable
15|16|Running with scissors|Chris Griffin|Chris suffers a bad injury and compares it to when he ran while holding scissors.||cut accident stab blood hurt
15|16|Winnie-the-Pooh|Peter Griffin|Peter worries that he is wedged into his truck like the honey-loving bear in a hole.|Winnie-the-Pooh|stuck rabbit fat piglet
15|17|Tuning a guitar|Peter Griffin|Peter's dream is to adjust his guitar strings while a live crowd watches.||concert musician stage audience
15|17|Airport carousel|Peter Griffin|Peter runs into difficulty at an airport's baggage claim.||luggage suitcase belt conveyor travel
15|17|Tough decision|Peter Griffin|Picking one friend to bring is as hard on Peter as the time he had a large watermelon.||fruit choose carry fantasy camp
15|17|Pueblo lifestyle|Peter Griffin|The remaining item on Peter's bucket list is living in the manner of a pueblo community.|Pueblo peoples|adobe southwest desert ladder native
15|17|SportsCenter|Peter Griffin|Peter is sure that he will make it onto ESPN's highlight show.|SportsCenter|baseball anchors catch television
15|17|Subway ad campaign|Peter Griffin|Peter feels as doomed as the ad team that needed a fresh Subway pitch after losing its spokesman.|Subway|sandwich jared commercial marketing scandal
15|17|Ted Williams|Lois Griffin|Lois says the ballplayers may all be jailed for harassment, including Ted Williams's preserved head.|Ted Williams|frozen red sox cryonics baseball jar
15|18|Breakdown|Meg Griffin|Meg gives the details of how Principal Shepherd fell apart.||school crazy meltdown office stress
15|18|Night watch|Brian Griffin|Brian expects running a bed and breakfast to go no worse than his time standing guard at night.|Game of Thrones|wall dog bark security snow
15|18|Simon says|Peter Griffin|Peter credits his success at Simon says to being a born leader.|Simon says|game kids commands principal playground
15|18|Obvious|Brian Griffin|Brian says the inn's prostitutes are less subtle than George Takei was before coming out.|George Takei|star trek sulu gay bed breakfast
15|18|Comedy ball returns|Brian Griffin|Mayor West is entertained by what Brian gets up to.||adam laugh crystal watching magic
15|18|Hockey Cop|Peter Griffin|Peter plans to clean up the school like Gary Ratowski, his lead role in an eighties police show.||stick ice skates punks tv
15|18|Jazz pizza|Brian Griffin|Brian says managing a brothel is simpler than his old pizza route in New Orleans.|New Orleans|delivery trumpet music funeral band
15|18|Pro football kicker|Peter Griffin|Peter tells Lois he is excelling as principal, just as he did kicking in the pros.||nfl field goal miss sports
15|18|Parking lot fight|Peter Griffin|Peter promises Meg that her next bullies will face him, an adult, out in a parking lot.||teenagers school beat punch car
15|19|Peter Ferrari|Stewie Griffin|Stewie urges Chris to chase what he wants, just as Peter did in adopting Ferrari as a surname.|Ferrari|car sports legal name italian
15|19|Philadelphia|Chris Griffin|Getting Isabella's number is Chris's biggest thrill since the family visited Philadelphia.|Philadelphia|rocky steps cheesesteak travel vacation
15|19|Yahoo CEO|Isabella|Isabella says her aunt Consuela has been put in charge of Yahoo.|Yahoo|maid cleaning boss internet company
15|19|Nighthawks|Stewie Griffin|Stewie compares nonstop child care to his shift at the diner in Edward Hopper's painting.|Nighthawks by Edward Hopper|art counter coffee night museum
15|19|Future science|Chris Griffin|Organic groceries cost too much, so Chris will serve Jersey Mike's and trust tomorrow's medicine to fix it.|Jersey Mike's|sandwich sub healthy kids doctor
15|19|Confusing game show|Peter Griffin|Peter isn't bothered by Chris working, since he himself was well paid to host a baffling quiz program.||rules contestants television points prize
15|19|Nest sitting|Peter Griffin|Peter is due a favor from Quagmire after keeping his eggs warm for him.||bird tree hatch babysit feathers
15|19|Taking the blame|Peter Griffin|Peter admires Chris for looking after the children, when before he only handled Peter's traffic tickets.||court police driving son responsible
15|20|Mrs. Butterworth|Lois Griffin|Lois takes comfort in knowing that other wives, like the syrup lady, have useless husbands too.|Mrs. Butterworth's|pancakes bottle breakfast marriage maple
15|20|NFL announcer|Lois Griffin|Lois says Peter sounded as odd on the phone as when he faked interest in the network's postgame lineup.|NFL|football broadcaster fox promo sunday
15|20|Pop Secret and Orville Redenbacher|Lois Griffin|Lois says the household can't keep a secret, not even one that belongs to a popcorn brand.|Pop Secret and Orville Redenbacher|microwave snack bow tie corn
15|20|Kid Rock|Peter Griffin|Peter says helping others is rewarding, as when he served as Kid Rock's mentor.|Kid Rock|musician detroit teacher big brother
16|1|Best Cutaway|Peter Griffin|Peter works Downton Abbey's Maggie Smith into a gag about aging eyes, then hands her an Emmy for it.|Downton Abbey|award trophy british dowager old
16|1|Orange Is the New Black|Lois Griffin|Lois shows a darker side in a send-up of the Netflix women's prison series.|Orange Is the New Black|jail inmate jumpsuit emmy
16|1|Ryan O'Neal reaction|Peter Griffin|Peter borrows a shot of Ryan O'Neal from an old movie to show his shock at an anti-Family Guy Emmy plot.|Ryan O'Neal|clip actor conspiracy award
16|1|Live-action chicken fight|Peter Griffin|Ty Burrell stars in a chicken fight with real people, then declines an Emmy because his house is full.|Ty Burrell|modern family ernie giant costume award
16|2|Courtside|Brian Griffin|Brian says the Griffins' last family outing was sitting courtside for an NBA game.|NBA|basketball seats celebrities players front row
16|2|Relaxed by the pool|Peter Griffin|Peter compares his calm in the ladies' room to a woman posing cross-legged poolside in a Facebook photo.|Facebook|women's bathroom selfie vacation social media legs
16|2|Rookie firefighter|Peter Griffin|Peter looks back on an embarrassing moment from his early days on the fire department.||fireman job hose station humiliated
16|2|Single-loop roller coaster|Lois Griffin|Lois remembers how thrilled Peter was to find a roller coaster with just one loop.||theme park ride amusement excited giddy
16|2|Santa Fe sunset|Peter Griffin|Peter thinks back to the good times he had while living in Santa Fe.|Santa Fe, New Mexico|southwest desert moved lived adobe
16|2|Photography club|Stewie Griffin|Stewie has a photography club, and he would rather keep Brian away from it.||camera pictures friends embarrassed hobby photographers
16|2|Kathleen Turner's voice|Peter Griffin|Peter proves how fully he commits to things by recalling when he sounded like Kathleen Turner.|Kathleen Turner|husky raspy actress deep impression
16|2|Tomato soup|Peter Griffin|A gag built around tomato soup plays as Peter is asked to identify Stryker Foxx's body.||morgue corpse dead red food
16|2|Hanging out with Jerry Seinfeld|Joe Swanson|Joe brings up the night Peter ditched the guys to spend time with Jerry Seinfeld.|Jerry Seinfeld|comedian abandoned friends sitcom celebrity
16|3|Guitar store plans|Peter Griffin|Peter's plans for the day involve bugging everyone at the guitar store.|Guitar Center|music shop instruments annoying playing noise
16|3|Craig's list|Peter Griffin|Peter takes the name Craigslist literally and pictures a man named Craig with a very long list.|Craigslist|classified ads website pun internet
16|3|Good time goat|Peter Griffin|Peter worries about his reputation after a farm mix-up in which he tried to milk the male goats.||ranch animal rumor gossip barnyard
16|3|Delayed reaction|Barbara Pewterschmidt|Babs counts Peter among Lois's children, and it takes him a long while to notice the insult.||slow joke mother-in-law four kids dumb
16|3|Fair use|Peter Griffin|Peter gives a legal explanation for how the show got away with putting Mickey Mouse on screen.|Mickey Mouse|disney copyright lawyer cartoon fourth wall
16|3|Record nasal exhale|Peter Griffin|Peter sets a world record for the longest breath out of the nose while watching a Tina Fey movie.|Tina Fey; Guinness World Records|theater comedy laugh nostrils breathing
16|3|Independent movie sex|Lois Griffin|Lois likens a night out with Peter to the awkward love scenes found in indie films.|Independent films|arthouse cinema date bedroom uncomfortable
16|6|Meg's one-woman show|Stewie Griffin|Stewie dreads becoming like Meg, who performs gloomy solo shows on stage.||theater monologue actress sad performance
16|6|Shepherd's pie|Brian Griffin|Peter keeps asking for shepherd's pie at restaurants that do not have it on the menu.||waiter ordering food stubborn twitter
16|6|Trouble at Dick's|Peter Griffin|Peter explains that the staff at Dick's Sporting Goods still hold a grudge against him.|Dick's Sporting Goods|store banned sports angry employees
16|7|Ringo's future|Brian Griffin|Brian feels sure he is employable, which he says is more than can be said for Ringo.|Ringo Starr|beatles drummer job work unemployed
16|7|Pass the jelly|Lois Griffin|Dinner at the Pewterschmidt house goes wrong when Peter embarrasses Lois in front of her parents.||in-laws mansion table manners carter babs
16|7|Russian Rocky IV|Peter Griffin|Peter decides that a Russian take on Rocky IV beats having no movie at all.|Rocky IV|boxing drago stallone soviet sequel
16|7|Lionel Richie's royalty check|Vladimir Putin|A question from Vladimir Putin to Peter happens to earn Lionel Richie some royalty money.|Lionel Richie|hello singer song kremlin russia
16|7|Ronan Farrow|Peter Griffin|A quick gag about Ronan Farrow plays on the idea that appearances can be misleading.|Ronan Farrow|journalist reporter family resemblance
16|8|Waving back|Peter Griffin|Peter relives the social horror of waving to somebody who never returns the wave.||awkward hello embarrassed stranger greeting
16|8|The Usual Suspects|Peter Griffin|Peter compares Meg's hidden side to the twist ending of The Usual Suspects.|The Usual Suspects|movie keyser soze limp reveal surprise
16|8|Fight Club|Stewie Griffin|Stewie says that Fight Club was where he found out the world has bad people in it.|Fight Club|movie brawl fighting soap violence
16|8|High-powered toilet|Peter Griffin|Peter has to contend with a toilet whose flush is far too strong.||bathroom flushing suction restroom industrial
16|8|Discreet man in the ocean|Stewie Griffin|Stewie measures his discretion against a fellow standing alone out in the middle of the sea.||secret water peeing beach swimmer
16|9|Peabo Bryson Christmas|Cleveland Brown|Cleveland's holiday tradition is gathering his family to listen to Peabo Bryson.|Peabo Bryson|r&b singer music soul donna
16|9|Patrick Swayze's hair|Peter Griffin|Peter daydreams about bounding through Patrick Swayze's hair as though it were a grassy field.|Patrick Swayze|mane meadow running fantasy ghost
16|9|MILF-on-a-shelf|Patrick Swayze|Patrick Swayze's ghost shares the story of Peter's death with an adult spin on a holiday shelf toy.|The Elf on the Shelf; Patrick Swayze|christmas doll decoration parody mom
16|10|"Out" back steakhouse|Lois Griffin|Lois describes a past dinner at a steakhouse whose name turns out to be a pun on "out."|Outback Steakhouse|restaurant australian gay chain wordplay
16|10|Arthur Valentine|Lois Griffin|Lois gives her version of how Valentine's Day began, starring a man named Arthur Valentine.|Valentine's Day|history holiday february romance inventor
16|10|Stewie and Rupert's Valentine's Day|Stewie Griffin|Stewie spends Valentine's Day with his beloved teddy bear, Rupert.|Valentine's Day|stuffed animal romantic date february
16|10|Comedy jail|Peter Griffin|Peter is locked up for telling awful jokes and eventually winds up on death row.||prison puns execution crime inmate
16|10|Ron and Nancy Reagan|Brian Griffin|Brian sees his romance with Ellie as similar to the marriage of Ronald and Nancy Reagan.|Ronald and Nancy Reagan|president first lady couple dog show
16|11|Weird but strong|Meg Griffin|Meg says her parents' marriage is like Danny Trejo, odd on the surface but tough.|Danny Trejo|actor machete tattoos macho guy
16|11|Redstool|Peter Griffin|Peter recalls being a joke-cracking superhero who talks to the audience in the style of Deadpool.|Deadpool; Boo Berry|marvel costume mask cereal monster parody
16|11|Danny Trejo is strong|Vin Diesel|Vin Diesel weighs in on friendship and strength, and names Danny Trejo as truly strong.|Vin Diesel; Danny Trejo|fast furious actor family tough
16|12|Pritchfield's flashback|Dr. Cecil Pritchfield|Stewie's therapist begins the story of his childhood as an orphan in wartime London.|The Blitz|world war bombing england psychologist boy
16|13|Young Benny Hill|Stewie Griffin, Sherlock Holmes|While on the case in Victorian London, Sherlock spots Benny Hill as a youngster.|The Benny Hill Show|british comedian chase sax detective stewie
16|13|Gentleman's Wearhouse|Lois Griffin, Constance|Constance's wedding to Dr. Watson has its suits supplied by an old-time spin on a menswear chain.|Men's Wearhouse|tuxedo groom clothing store sponsor ad
16|13|Back to normal next week||Peter breaks into the Sherlock Holmes story to assure viewers the usual show will be back soon.||fourth wall announcement interruption victorian
16|13|Las Vegas 1896|Brian Griffin, Dr. Watson|Sherlock takes Dr. Watson to a very early Las Vegas for his bachelor party.|Las Vegas|stag night old west casino desert
16|13|The Tale of Constance|Stewie Griffin, Sherlock Holmes|Sherlock predicts that Constance's story will someday become a snooty stage musical.||broadway theater song playbill pretentious
16|13|The Love Boat|Brian Griffin, Dr. Watson|Dr. Watson notices that their ship is packed with B-list celebrities, much like The Love Boat.|The Love Boat|cruise tv guest stars ocean voyage
16|13|Room temperature gin||A break in the mystery shows off turn-of-the-century advertising messages, including one for warm gin.||old-time commercial alcohol vintage ad liquor
16|13|Madeline in Paris|Stewie Griffin, Sherlock Holmes|A trip to Paris tempts Sherlock into acting out the Madeline children's books.|Madeline|france schoolgirl two straight lines hat
16|13|The Gallagher grandparents|Stewie Griffin, Sherlock Holmes|Sherlock tells a story about the ancestors of Oasis brothers Liam and Noel Gallagher.|Oasis|band britpop siblings feud fighting manchester
16|14|Newman's Own|Peter Griffin|Passing himself off as a veteran gives Peter a bigger glow than buying charity salad dressing.|Newman's Own|paul newman bottle grocery donation good deed
16|14|Veteran at Walmart|Peter Griffin|Peter enjoys the perks of posing as a veteran, including having doors held for him at Walmart.|Walmart|military store courtesy uniform stolen valor
16|14|Roman intern|Glenn Quagmire|Quagmire mocks the Coast Guard by comparing it to a hopeless intern in ancient Rome.|Ancient Rome|navy toga incompetent emperor caesar
16|14|Knead-to-know basis|Peter Griffin|Peter keeps his whereabouts secret with a pun on "need to know" involving dough.||bread baker kneading wordplay bakery
16|14|Automatic sink|Peter Griffin|Peter likens the guys without Quagmire to a sensor faucet that never does its job.||bathroom hands water restroom motion useless
16|14|When you're here, you're family|Peter Griffin|Peter declares the Coast Guard crew family, setting up an Olive Garden scene.|Olive Garden|italian restaurant slogan pasta breadsticks
16|14|When you're here, you're family II|Peter Griffin|The guys return to the Olive Garden table, now filling up on their meal.|Olive Garden|italian restaurant pasta stuffed running gag
16|14|When you're here, you're family III|Peter Griffin, Glenn Quagmire|A third visit to the restaurant finds the guys unable to face any more pasta.|Olive Garden|italian endless bowl full running gag
16|15|Improvising|Brian Griffin, Stewie Griffin|Brian has to wing it on the spot when the teleprompter stops working.||tv host broadcast ad-lib script failure
16|15|Meg's ballet recital|Peter Griffin|Peter skips out on watching Meg dance in her ballet recital.||tutu bad dad absent stage dancer
16|15|Stephen Baldwin|Brian Griffin|Brian points to Stephen Baldwin as someone else who gave in to pressure from family.|Stephen Baldwin|actor brothers alec acting siblings
16|15|Waking a rooster|Peter Griffin|Peter fulfills his dream of being the one who wakes up a rooster.||farm morning crow alarm chicken revenge
16|15|Sappy investment commercial|Stewie Griffin|Brian and Stewie film a sentimental ad in the style of financial company commercials.||retirement stocks money tearjerker tv
16|15|Life Is a Highway||Tom Cochrane's "Life Is a Highway" video keeps popping up at odd points in the episode.|Tom Cochrane, "Life Is a Highway"|song road driving nineties running gag
16|15|Ricki and the Flash|Stewie Griffin|Stewie remembers his partnership with Brian as being like the band in Ricki and the Flash.|Ricki and the Flash|meryl streep movie rock singer guitar
16|15|Slow death|Brian Griffin|Brian pictures his own death as a long, drawn-out process that puts everyone out.||dying dog sick burden vet
16|16|Late to Normandy|Peter Griffin|Peter claims to be a veteran of the Normandy landings, though he shows up rather late.|D-Day|world war beach soldier invasion saving private ryan
16|16|Fortunate Son flashbacks|Glenn Quagmire|Every one of Quagmire's Vietnam flashbacks is set to the same Creedence Clearwater Revival song.|Creedence Clearwater Revival, "Fortunate Son"|war helicopter jungle music cliche
16|16|Fighting Donkey Kong|Peter Griffin|Quagmire talks of the terrors of combat while Peter battles Donkey Kong.|Donkey Kong|video game barrels arcade ape mario nintendo
16|16|1950s Raisin Bran ad||The 1950s part of the story stops for an old-fashioned commercial that pokes fun at the cereal.|Raisin Bran|breakfast sponsor vintage retro
16|17|Radiohead mom|Brian Griffin|Brian says humans and gadgets go together about as well as mothers and Radiohead.|Radiohead|band music parent car album
16|17|Disney jerk|Brian Griffin|Brian remembers a trip to Disneyland during which Stewie behaved terribly.|Disneyland|theme park vacation rude mickey line
16|17|Calming Michael Shannon|Stewie Griffin|Peter tries and fails to stop intense actor Michael Shannon from losing his mind.|Michael Shannon|crazy angry celebrity yelling body swap
16|17|Curveball|Lois Griffin|Lois throws in a surprise by saying she and Peter have an intimate weekend planned.||bedroom married couple baseball parents
16|18|One of the 300|Peter Griffin|Peter shows he is a team player by joining the Spartan warriors of 300.|300|movie sparta abs shield battle leonidas
16|18|Folding the map|Peter Griffin|A family trip to Europe is spoiled by the struggle to fold a paper map.||vacation tourists travel car frustrating
16|18|Amish comedian|Peter Griffin|Peter suggests an Amish stand-up act as entertainment for life without the internet.||comedy club beard buggy pennsylvania jokes
16|18|Oscar Pistorius's roommate|Peter Griffin|Peter remembers sharing a home with Oscar Pistorius, a time he ranks just above having no internet.|Oscar Pistorius|runner olympic athlete blade scared bathroom
16|18|Building New York|Peter Griffin|Peter takes inspiration from the workers who put up New York City with hard labor.|New York City|construction skyscraper immigrants steel history
16|19|Confusing two-host talk show|Stewie Griffin|Brian and Stewie host a talk show with Chris Pratt that is hard to follow with two hosts.|Chris Pratt|interview desk late night guest actor
16|19|Quagmire's romance novel|Glenn Quagmire|Quagmire's bond with his own anatomy is presented like something from a romance novel.||fabio book cover love story montage
16|19|Clueless golf announcer|Stewie Griffin|Stewie likens being in over their heads to a golf commentator who does not understand golf.||sports broadcaster whisper commentary mort
16|19|Pizza with a New Yorker|Peter Griffin|Peter tries to enjoy a slice of local pizza beside a man from New York.|New York-style pizza|snob cheese complaining food water crust
16|19|Elmer the writer|Mort Goldman|Writer Elmer Hartman struggles to come up with material for Mort.||script fourth wall screenwriter typing goldman
16|19|Elmer the writer II|Stewie Griffin|Elmer returns to finish off the script he has been writing.||screenwriter ending fourth wall typing hartman
16|20|Rock choir's hard song|Chris Griffin|Chris regrets that his school rock choir chose a fast, wordy R.E.M. song.|R.E.M., "It's the End of the World as We Know It (And I Feel Fine)"|singing lyrics class concert tongue twister
16|20|Snoop Dogg|Peter Griffin|Peter recalls an uncomfortable situation he once got into with Snoop Dogg.|Snoop Dogg|rapper smoking hip-hop awkward
16|20|James Brolin's picture|Tailor|Peter's tailor tells the story behind his photograph of James Brolin.|James Brolin|actor suit shop framed photo autograph wall
16|20|Computer simulation|Peter Griffin|Peter speculates that somebody above even God might be controlling the whole universe.||matrix video game sims reality theory
16|20|Russian language album|Peter Griffin|Peter takes on the challenge of recording an album in Russian, with a song about vodka.||music singer drinking moscow record
16|20|God's hard day's work|Peter Griffin|Peter admires the hard day of labor that God has put in.||heaven creation job tired universe
17|1|The Suit-Chute|Peter Griffin|Peter pitches his idea for a tuxedo with a special built-in modification.||inventor invention formal wear shark tank pants
17|1|Kanye West's antics|Glenn Quagmire|Quagmire vows that Brian's bachelor party will out-crazy whatever Kanye West is doing.|Kanye West|rapper wild stag night celebrity
17|1|The Peanuts Movie|Brian Griffin|Brian draws a crowd's attention when he goes to see The Peanuts Movie.|The Peanuts Movie|snoopy theater charlie brown beagle dog
17|2|Astronaut who starts at three|Peter Griffin|Peter tells of an astronaut who believes that no number is lower than three.||countdown rocket launch space nasa counting
17|2|Living off the grid|Chris Griffin|Chris warns that he must stay hidden from a mysterious "them."||conspiracy paranoid government tracking phone
17|2|Stranger Things monster|Brian Griffin|Brian shows off his keen hearing by picking up the Stranger Things monster passing gas.|Stranger Things|demogorgon netflix upside down fart ears
17|2|Al Pacino maker|Stewie Griffin|Lois's coffee habit leads her to buy a machine that produces Al Pacino.|Al Pacino; cappuccino makers|espresso pun kitchen caffeine actor yelling
17|3|Eddie Murphy bed|Stewie Griffin|Stewie enjoys a fold-down wall bed that comes with Eddie Murphy.|Eddie Murphy; Murphy beds|pun furniture comedian laugh hudson
17|3|Parks and Rec cast|Peter Griffin|Peter's cutaway about the Parks and Recreation cast gets shorted because of Tony Robbins.|Parks and Recreation; Tony Robbins|sitcom motivational speaker giant interrupted
17|3|Lego Tower of Pisa|Stewie Griffin|Stewie builds the Leaning Tower of Pisa from Lego bricks for the first time.|Leaning Tower of Pisa; Lego|blocks italy toys crooked model
17|3|Epitaph|Stewie Griffin|Stewie shows how blunt he is through the words on a gravestone.||tombstone cemetery grave honest funeral
17|3|Paul Hogan's royalties|Stewie Griffin|Paul Hogan earns money each time somebody says a thing is not really that thing.|Crocodile Dundee|knife australian actor movie quote check
17|3|Paul Hogan's royalties II|Peter Griffin|Peter uses the same Crocodile Dundee phrasing, bringing the Paul Hogan gag back.|Crocodile Dundee|knife australian check running joke quote
17|3|Victory shall be mine!|Stewie Griffin|Stewie utters his old catchphrase and sets off a musical-style interlude at home.||world domination early seasons classic villain
17|3|SNL celebrity interruption|Lois Griffin|Lois compares Peter's new outlook to a star barging into a Saturday Night Live sketch.|Saturday Night Live|cameo monologue applause surprise guest
17|3|Brian's wedding speech|Stewie Griffin|Stewie imagines himself giving a toast at Brian's wedding.||best man reception champagne marriage microphone
17|4|Van Damme clip|Stewie Griffin|Stewie celebrates payback against Brian by rolling footage of Jean-Claude Van Damme.|Jean-Claude Van Damme|kickboxer dancing action movie martial arts
17|4|Girly Friendston|Stewie Griffin|Stewie likens the wonders of the microscopic world to a gorgeous girlfriend he claims to have.||fake tiny lie shrunk made up name
17|4|Exterminator's nightcap|Exterminator|The exterminator drifts into a fantasy about spending an evening with Peter.||bug man drinks date romance pest control
17|4|Van Damme clip II|Stewie Griffin|Stewie grieves for his water bear friends by watching Jean-Claude Van Damme once more.|Jean-Claude Van Damme|tardigrade sad action movie kickboxer dancing
17|5|Cocaine and sushi|Lois Griffin|Lois describes her father's 1980s business meetings, which run on drugs and raw fish.||eighties wall street carter executives yuppie
17|5|No black jeans at Rush|Brian Griffin|Peter stands out at a Rush concert as the lone fan without black jeans.|Rush|band canadian rock crowd clothes
17|5|Mario Kart with Carter|Dr. Hartman|Dr. Hartman treats Carter's vegetative state as a perfect chance to win at Mario Kart.|Mario Kart|nintendo video game racing coma hospital
17|5|Christina Hendricks's bra|Peter Griffin|Peter cites his supportive work as an undergarment for Christina Hendricks on Mad Men.|Mad Men|wardrobe joan actress support sixties
17|5|Depardieu at Burning Man|Peter Griffin|Peter endures the trials of bringing Gerard Depardieu to the Burning Man festival.|Gerard Depardieu; Burning Man|french actor desert nevada heat
17|5|Vikings and animal testing|Lois Griffin|Lois describes Carter's needless testing on animals in a gag involving Vikings.|Vikings|lab cosmetics norse cruelty company
17|5|Going on safari|Lois Griffin|Lois recalls how happy she was on a safari trip.||africa animals lions jeep vacation
17|5|Stained glass Peter|Peter Griffin|Peter wants Carter's fortune so that he can be remade completely out of stained glass.||church window transformation inheritance rich colorful
17|5|Angry Shaquille O'Neal|Peter Griffin|Peter shows that nobody is immune to anger, using Shaquille O'Neal as proof.|Shaquille O'Neal|basketball shaq giant temper lakers
17|6|Causing a ruckus|Principal Shepherd|Principal Shepherd deals with Chris after he disrupts class.||school trouble detention noisy office
17|6|Judgy sitcom moms|Lois Griffin|Lois suffers through a party full of critical mothers straight out of a sitcom.||tv housewives gossip wine laugh track
17|6|Deschanel No. 5|Peter Griffin|Peter serves as the face of a perfume named with a twist on Zooey Deschanel.|Chanel No. 5; Zooey Deschanel|fragrance commercial pun quirky new girl
17|6|Barber school|Chris Griffin|Chris's whole education at barber school consists of pumping up the chairs.||haircut hydraulic trade vocational salon
17|6|Funeral flip-flops|Stewie Griffin|Stewie finds it hard to look mournful at a funeral in noisy flip-flops.||sandals shoes slapping grief church walking
17|6|The Michelin Man|Rocko|Rocko tells about a so-called job that Chris carried out on the Michelin Man.|The Michelin Man|mob hit mascot tires gangster mafia
17|6|Meg's one-woman Hair|Stewie Griffin|Stewie announces Meg as the only performer in a production of the musical Hair.|Hair|hippie broadway solo theater hairy
17|7|Training for the Olympics|Meg Griffin|Meg looks back on the long years of training behind her Olympic bid.|The Olympics|athlete biathlon practice winter sports
17|7|John Kruk endorsement|Lois Griffin|Meg turns down an endorsement offer in a gag featuring baseball's John Kruk.|John Kruk|phillies sponsor deal commercial player
17|7|Knicks change their name|Stewie Griffin|Stewie recalls the big day the New York Knicks adopted a different team name.|New York Knicks|basketball nba announcement figure skating commentators
17|7|Oksana Baiul|Brian Griffin|Brian thinks skater Oksana Baiul's name sounds like a spell Gandalf might shout at a mountain.|Oksana Baiul; The Lord of the Rings|wizard magic figure skating ukrainian
17|7|Speed skaters' tights|Stewie Griffin|Stewie's Olympic duty is helping speed skaters pull their suits up over huge thighs.|The Olympics|legs spandex uniform winter ice muscular
17|7|Garth Brooks's pants|Stewie Griffin|Stewie reveals that the pants on Garth Brooks are nothing more than a projection.|Garth Brooks|country singer jeans tight hologram
17|7|Dominick at La La Land|Lois Griffin|Peter spoils a viewing of La La Land with the Christmas song about Dominick the Donkey.|La La Land; "Dominick the Donkey"|theater musical italian novelty holiday
17|7|Gloria Allred's press conference||Chris's head is pasted over that of a man at one of lawyer Gloria Allred's real press conferences about a baseball coach's conduct.|Gloria Allred|lawyer reporters news podium baseball coach
17|8|Police station profiling|Joe Swanson|Joe treats Cleveland as a suspect at the police station because of his race.||cop racial bias arrested officer
17|8|Muscular zookeeper|Peter Griffin|Peter puts off a lawn lesson because he works weekends as a zookeeper with powerful thighs.||zoo animals legs shorts mowing job
17|8|Passive-aggressive alarm clock|Stewie Griffin|Stewie brings up an alarm clock that wakes its owner with snide remarks.||morning snooze bedroom rude talking waking
17|8|Laughing hyena|Brian Griffin|Brian compares scraping by without money to a scavenging hyena that cannot stop laughing.||africa savanna carcass animal scrounging
17|9|Dinosaur walker|Peter Griffin|Peter struggles through a job walking dinosaurs as if they were dogs.||prehistoric leash t-rex pets employment
17|9|Mascot gathering|Peter Griffin|Peter's new role as a brand mascot gets him in with the other mascots.||cereal characters costume brewery advertising party
17|9|The Joe Show||Joe daydreams about a television program with himself as the star.||sitcom theme song swanson wheelchair fantasy
17|9|Monkeys at Coachella|Peter Griffin|Peter would rather be a monkey stuck at Coachella than play second fiddle to Brian.|Coachella|music festival desert hipsters chimp
17|9|Dasani ruins water|Chris Griffin|Chris blames Dasani for spoiling water, just as Brian spoiled Beaglemania.|Dasani; Beatlemania|bottled drink brand taste beatles parody
17|9|The Bite Album|Chris Griffin|Chris reveals that Brian has a Beatles-style record to accompany Beaglemania.|The Beatles, The White Album|dog music band recording cover
17|10|Mysterious voices|Peter Griffin|Peter hears strange sounds coming from somewhere in the house.||ghost haunted noises spooky walls
17|10|2009 Jenner prediction|Stewie Griffin|Stewie points back to a 2009 joke about the Olympian now known as Caitlyn Jenner.|Caitlyn Jenner|callback old episode clip decathlon predicted
17|10|Sugar addiction|Chris Griffin|Chris remembers how rough it was to be hooked on sugar.||candy withdrawal rehab sweets junkie
17|10|Hooters after 9 p.m.|Peter Griffin|Peter turns into a difficult customer once it gets late at Hooters.|Hooters|restaurant waitress wings drunk beer
17|10|No-nose garbage man|Peter Griffin|Peter finds an upside in being a trash collector who has no nose.||smell stink sanitation truck job
17|10|Sanguelto|Peter Griffin|Peter appears in a commercial for a fictional blood-thinning drug.|Xarelto|medication side effects pharmaceutical tv prescription
17|10|IBS on The Bachelorette|Peter Griffin|Peter's time as a contestant on The Bachelorette is troubled by irritable bowel syndrome.|The Bachelorette|rose dating reality show stomach bathroom
17|11|Cowboy in a Chinese Starbucks|Peter Griffin|Peter's idea of blending in is a cowboy ordering at a Starbucks in China.|Starbucks|coffee shop western hat misfit
17|11|Sleepy Hollow captions|Lois Griffin|The people who write closed captions suffer through working on Sleepy Hollow.|Sleepy Hollow|headless horseman tv subtitles deaf liar
17|11|Billy Joel "Pressure"|Brian Griffin, Stewie Griffin|Brian and Stewie recall Peter falling apart at a Billy Joel concert.|Billy Joel, "Pressure"|piano singer song nervous stress
17|12|Minions 3|Lois Griffin|Peter's birthday gift to Brian is a Minions sequel with Harvey Weinstein in Gru's place.|Minions; Harvey Weinstein|despicable me dvd producer yellow
17|12|Cleveland's wardrobe|Stewie Griffin|Stewie once acted as Cleveland's stylist and helped him choose his clothes.||outfit fashion yellow shirt makeover closet
17|12|Blue Man Group|Peter Griffin|Peter remembers the difficulties of performing with the Blue Man Group.|Blue Man Group|paint drums pipes stage las vegas
17|12|Robot Brian's sensors|Stewie Griffin|Stewie explains the sensors he has built into every part of Brian's robot copy.||android machine touch replica inventor
17|12|Chris's model kit|Brian Griffin|Pieces of Chris's model kit snap together, as well matched as Brian and his robot double.||plastic airplane glue hobby building toy
17|12|Easily influenced Joe|Glenn Quagmire|Quagmire offers an example of how little it takes to sway Joe.||gullible impressionable swanson persuade follower
17|12|Good boy|Stewie Griffin|Stewie cannot make himself say the dead Brian was a "good boy," since it would be untrue.||dog funeral eulogy grief honest
17|13|Socks-on karate|Peter Griffin|Peter is victorious in a style of karate fought in socks.||martial arts sliding floor champion living room
17|13|Brewery men's room|Peter Griffin|Peter fondly remembers the hours he has passed in the bathroom at work.||pawtucket toilet restroom stall slacking job
17|13|Supporting Joe|Peter Griffin|The guys back up Joe during a road trip, an example Peter uses when he wants support.||wheelchair car friends travel help
17|13|Chris's lottery win|Lois Griffin|Chris wins a small amount on a scratch ticket and becomes impossible to live with.||hundred dollars gambling bragging rich scratcher
17|13|Space dog|Waiter|The running "space cats" bit wraps up when a space dog takes the cats captive.||astronaut gun waiter animals galaxy
17|14|Surfing lessons|Peter Griffin|Peter discovers how out of shape he is when he tries learning to surf.||beach ocean board wetsuit fat exercise
17|14|George Michael's "Faith"|Peter Griffin|Peter embarrasses himself by missing the quiet pause in a George Michael song.|George Michael, "Faith"|karaoke singing eighties music silence
17|14|Quagsberry rules|Peter Griffin|Peter must follow any order Quagmire gives him under a made-up set of rules.||dare game promise obey friends
17|14|Recently divorced|Peter Griffin|Peter longs for the freedom of a newly divorced man who has no children.||single bachelor marriage apartment happy
17|15|Petes headphones|Peter Griffin|Peter ranks party buses alongside headphones sold under his own name.|Beats by Dre|music audio brand pun commercial
17|15|Driving a Fiat|Peter Griffin|Peter's memory of driving a Fiat makes a party bus look far superior.|Fiat|tiny car italian small cramped
17|15|Calling Maury|Glenn Quagmire|Quagmire calls a daytime talk show so Andrew can hear that Courtney is not his daughter.|Maury|paternity test dna father povich tv
17|17|Pervert Hamlet|Peter Griffin|Peter would choose a seedy version of Shakespeare's prince over cleaning the garage.|Hamlet|play theater trench coat skull stage
17|17|Kidney Stone Phillips|Peter Griffin|Peter ranks Quagmire's rejection as more painful than a pun on newsman Stone Phillips.|Stone Phillips|dateline anchor medical ouch reporter
17|17|Hearing for the first time|Glenn Quagmire|Quagmire's new prospects are compared to a child getting a device that lets him hear.||cochlear implant deaf viral video aid
17|17|Target Pizza Hut|Stewie Griffin|Stewie pays for a boat rental with wages from the Pizza Hut inside a Target.|Target; Pizza Hut|job food court cashier store
17|17|Schedule change|Lois Griffin|Lois shuffles her calendar to make time for coaching Quagmire.||busy planner appointment dating housewife
17|17|GiggITy|Lois Griffin|Lois imagines a Pennywise-style Quagmire as she worries about the monster she has made.||clown stephen king sewer horror balloon
17|17|M.C. Escher floor plan|Stewie Griffin|Stewie finds Brian's choice more baffling than a house laid out by M.C. Escher.|M.C. Escher, Relativity|stairs impossible architecture illusion artist
17|18|Internet corn|Lois Griffin|The kids walk in on Peter looking at pictures of corn on the computer.||pun vegetable browser caught laptop embarrassed
17|18|Killing spiders|Peter Griffin|Peter comes up with a fresh method of killing spiders that spares Lois's books.||bug squash pest web insect
17|18|Simple pleasure|Stewie Griffin|Lois unwinds with a glass of lemon water and more anti-anxiety pills than she should take.|Xanax|drink medicine housewife relaxing mom
17|18|Theme from "Taft"|Brian Griffin|Brian moves on to writing a stage musical about President William Howard Taft.|William Howard Taft; Hamilton|broadway bathtub theater songwriter fat politician
17|18|Minimalist cutaway|Stewie Griffin|Stewie observes that Lois has pared her cutaway gags down to almost nothing.||decluttering empty blank fourth wall tidy
17|18|Bedtime story|Glenn Quagmire|Quagmire regrets not kicking Peter out after the previous night's behavior.||sleepover guest reading bed houseguest
17|18|John and Yoko's "Imagine"|Peter Griffin|Peter thinks the family's emptied living room resembles the setting of John Lennon's "Imagine" video.|John Lennon, "Imagine"|white piano yoko ono beatles bare apartment
17|20|In memoriam of Adam West|Peter Griffin|Peter pays respects to the late Mayor Adam West with a tribute.|Adam West|batman actor death clips farewell
17|20|Bad news for the improv team|Peter Griffin|Peter has the unpleasant job of telling an improv troupe something they will not like.||comedy actors theater yes and performers
17|20|Burned twice|Brian Griffin|Quagmire ruins Brian's debate outfit and then adds insult to injury by bringing pizza.||election mayor clothes prank campaign
17|20|Raccoon accountant|Brian Griffin|Peter makes the foolish decision to trust a raccoon with his finances.||taxes animal money trash bookkeeper
18|1|A "sort-of" gay flashback|Peter Griffin|Peter experiences a vaguely gay memory just before losing consciousness.||faint blackout yacht boat unconscious
18|2|Three billboards outside Quahog|Joe Swanson|Joe wants the guys to remove a trio of roadside signs they put up about him.|Three Billboards Outside Ebbing, Missouri|movie highway police red posters
18|2|Beautiful view from the shuttle|Brian Griffin, Ida|Ida suspects Brian is hiding their relationship when he takes her as far away as a space shuttle.||date orbit secret ashamed girlfriend
18|2|Peter's formaldehyde jars|Brian Griffin|Brian promises to stop hiding things, unlike Peter with his secret jars of formaldehyde.||specimens creepy preserved collection laboratory
18|2|How's Waldo|Brian Griffin|The searchers who finally locate Waldo have to break some tough news.|Where's Waldo?|striped shirt picture book missing found
18|3|Meaningless event|Brian Griffin|Brian dismisses Stewie's race by lumping it in with a Bar Mitzvah.|Bar Mitzvah|jewish party ceremony running unimportant
18|3|Mueslix|Peter Griffin|Peter would take a bowl of Mueslix over a stay with his in-laws, but only barely.|Mueslix|cereal breakfast granola bland kellogg's
18|3|Chris's casino job|Stewie Griffin|Stewie draws inspiration from Chris's effort at working in a casino.||dealer gambling cards blackjack las vegas
18|3|Belonging together like Grease|Peter Griffin|Peter argues that Babs and Carter are made for each other like the leads of Grease.|Grease|musical danny sandy carnival flying car
18|4|Spider in the kitchen|Lois Griffin|Lois would sooner discover a spider in her kitchen than have a meeting with the boss.||bug scared scream insect work
18|5|Lost Boys of Sudan|Principal Shepherd|Meg and Chris have a group of Sudanese refugees fill in for them in gym class.|Lost Boys of Sudan|school basketball substitutes tall africa
18|5|Peter at Christian camp|Peter Griffin|Peter has an unhappy time at a religious camp in a gag named after a history book.|Guns, Germs, and Steel|summer bible church counselor childhood
18|5|Squashed like a bug|Glenn Quagmire|Insects take offense when Quagmire says he will crush Brian like one of them.||threat ants offended complaint roach
18|5|1940s comedy school|Meg Griffin|Peter enrolls the kids in a school that teaches old-fashioned 1940s comedy.|1940s comedy|slapstick vaudeville black and white three stooges
18|5|The Bugsteins|Peter Griffin|A family of bugs is overwhelmed when Peter starts sharing facts about the Holocaust.||jewish insects history lecture uncomfortable
18|5|Gurglemax|Stewie Griffin|Brian and Stewie shoot a fiber ad that needs polite substitutes for bathroom words.|Metamucil|commercial laxative constipation euphemism supplement
18|5|Office Depot vest|Stewie Griffin|Stewie still owns the vest from his old job at Office Depot.|Office Depot|store employee uniform printer retail
18|7|Troy Story|Cleveland Brown|Cleveland's return home from the Trojan War is told under a pun on Toy Story.|The Trojan War; Toy Story|greek horse soldier family ancient
18|7|Rock hard|Peter Griffin|The Storyteller backs up Peter's joke that a look at Medusa leaves a man like stone.|Medusa|greek myth snakes statue gorgon
18|7|Family Feud|Carter Pewterschmidt|Carter refuses to be the host for a Family Feud-style clash between relatives.|Family Feud|game show survey steve harvey argument
18|8|Denise and Wendell|Joe Swanson|Joe cannot stand his in-laws Denise and Wendell, who love to show off.||bragging relatives thanksgiving bonnie sister
18|8|Quagmire's dolls at Thanksgiving|Glenn Quagmire|Quagmire has his holiday dinner with a table of inflatable adult companions.||lonely turkey plastic women bachelor
18|8|Prison yearbook|Peter Griffin|Peter loses a tooth in a fight and hopes for a cute, childlike yearbook picture behind bars.||jail inmate photo gap smile
18|8|Imitation Chris|Joe Swanson|Joe dresses up in an attempt to pass as Chris.||disguise costume impersonation hat swanson
18|9|Damp like Subway|Lois Griffin|Lois thinks the moist air in Meg's bedroom is like a Subway shop at bread-baking time.|Subway|sandwich smell humidity bakery sub
18|9|Joe Paterno's pep talk|Peter Griffin|Peter credits his talent for pep talks to his days playing football under Joe Paterno.|Joe Paterno|penn state coach college locker room
18|10|Skee-Lo's wishes|Peter Griffin|Peter uses rapper Skee-Lo and his badly chosen wishes as a warning to Chris about school.|Skee-Lo, "I Wish"|hip-hop nineties song taller genie
18|10|Standing up to squirrels|Brian Griffin|Brian boasts of how he stood his ground against the local squirrels.||dog yard tree authority barking
18|10|Candy store kid|Stewie Griffin|Stewie measures Connie's seriousness against an Armenian child let loose in a candy shop.||sweets bully business haggling
18|10|Peppa Pig's bad news|Joe Swanson|Joe visits Mummy and Daddy Pig to tell them something terrible about Peppa.|Peppa Pig|british cartoon police parents bacon
18|11|Sizzler grand opening|Brian Griffin|Brian uses his sudden celebrity to headline the opening of a Sizzler.|Sizzler|steakhouse ribbon cutting restaurant famous
18|11|Chicago Seinfeld|Stewie Griffin|Stewie describes a new version of Seinfeld that moves the show to Chicago.|Seinfeld|sitcom reboot midwest accent diner
18|11|Amateur photographer|Peter Griffin|Peter resolves to be even more irritating than someone who has just taken up photography.||camera lens hobby pictures annoying pose
18|11|Beatty and Bening|Stewie Griffin|Stewie jokes that a short attention span is what keeps Warren Beatty and Annette Bening married.|Warren Beatty; Annette Bening|actors hollywood couple distracted marriage
18|11|Dirty karate fighter|Brian Griffin|Brian expects that being neutered will help him beat a low-blow-throwing kid in karate.||martial arts dojo kick groin fixed
18|12|Fart balloon animals|Peter Griffin|Peter creates balloon animals that are filled with his own gas.||party clown gross smell inflate
18|12|Facebook food|Peter Griffin|Lois acts online as though nothing is wrong so that she can keep sharing meal photos.|Facebook|social media pictures dinner fight husband
18|12|Clappy's birthday restaurant|Peter Griffin|Being grounded costs Peter a Sunday shift at a birthday-themed restaurant.|Chuck E. Cheese|waiter singing clapping job party
18|12|Peter versus a black belt|Brian Griffin|Brian agrees to behave after watching what Peter did to a black belt.||karate martial arts obey dog scared
18|12|Having things covered|Peter Griffin|Peter shows the plan he has ready in case Lois learns that he snuck out.||grounded decoy sneaking alibi excuse
18|12|Honeymoon pizza revenge|Peter Griffin|Twenty years earlier, a seaside chef will not make Peter a gumball pizza, so he sends Lois after the waitress.||flashback honeymoon chocolate chip gun cafe
18|13|President Polar Bear|Stewie Griffin|In the future, a polar bear is president and global warming has been exposed as a hoax.||climate white house arctic politics
18|13|Family shocker|Stewie Griffin|Old Stewie explains that he split from his family because they wanted to change who he was.||estranged elderly future argument identity
18|13|On hold with United|Brian Griffin|Years into the future, Cleveland is still waiting on the phone for United Airlines.|United Airlines|customer service telephone music old plane
18|13|On hold with Spirit|Brian Griffin|Seamus has spent the same long years waiting for Spirit Airlines to pick up.|Spirit Airlines|telephone customer service sailor wooden pirate
18|13|Meg as Eva Peron|Meg Griffin|In the costume shop, Meg pictures herself as Argentina's famous first lady for a moment.|Eva Peron; Evita|halloween balcony daydream argentina
18|14|Cool Hand Luke|Peter Griffin|Peter remembers his excitement at meeting the hero of Cool Hand Luke.|Cool Hand Luke|paul newman prison eggs movie
18|14|John Wilkes "Photo Booth" Griffin|Peter Griffin|Peter's great-grandfather has a name that blends Lincoln's assassin with a photo booth.|John Wilkes Booth|ancestor pictures ford's theatre history activist
18|14|Small booth|Peter Griffin|A pair of sports announcers must call a game while squeezed into a tiny booth.||broadcast commentators cramped football uncomfortable
18|15|Dogs in Target|Lois Griffin|Lois looks down on the staff at Target in a gag about dogs in the store.|Target|shopping red shirts employees retail pets
18|15|Bozo the tax accountant|Stewie Griffin|Stewie wonders whether Bozo needs his job title because another Bozo does taxes.|Bozo the Clown|circus name office red hair
18|15|James Taylor changes rock|Stewie Griffin|Stewie compares his gene-altering invention to James Taylor's supposed upending of rock and roll.|James Taylor|folk singer guitar mellow music
18|15|Sylvester Stallone needs help|Stewie Griffin|Brian justifies asking for assistance by pointing out that Sylvester Stallone needs it, too.|Sylvester Stallone|rocky actor mumbling speech rambo
18|16|Poker lie|Peter Griffin|Peter says poker is the only place where he is ever dishonest.||cards bluff gambling clam lying
18|16|Class studies Peter's mistake||Students in a classroom analyze where Peter went wrong.||professor lecture college business lesson
18|16|Free Solo with a Midwestern mom|Stewie Griffin|A worried mother from the Midwest narrates the climbing documentary Free Solo.|Free Solo|rock mountain alex honnold cliff accent
18|16|Class studies the film||The class comes back to examine the errors Stewie, Chris, and Brian made with their movie.||professor lecture college lesson case study
18|17|Truth or Dare with Madonna|Lois Griffin|Lois recalls an awkward round of the party game with Madonna as she is today.|Madonna: Truth or Dare|singer pop star sleepover aging
18|17|JFK's rental convertible|Meg Griffin|JFK rides through Dallas in a rented convertible, as Meg explains how reckless Peter is.|John F. Kennedy assassination|president car motorcade texas insurance
18|17|Black Mirror nightmare|Lois Griffin|Lois marvels that Peter has not yet met his end in a grim Black Mirror-style plot.|Black Mirror|technology dystopia death phone sci-fi
18|17|High maintenance|Peter Griffin|Peter's revenge plan is to be more demanding than a fussy white woman on holiday.||karen vacation hotel complaining resort
18|17|Into the hedge with Homer|Peter Griffin|Peter imagines backing in and out of a hedge beside Homer Simpson, who is proud to be a meme.|The Simpsons|homer bushes meme disappear crossover
18|18|Funeral holograms|Stewie Griffin|Stewie and Brian skip Meg's funeral for Chuck E. Cheese, leaving holograms behind.|Chuck E. Cheese|arcade games pizza projection church
18|18|Stewie in 30 years|Stewie Griffin|Stewie pictures a risque Christmas scene from his grown-up life three decades on.||future adult holiday decorations fantasy
18|19|American version of The Office|Peter Griffin, Adam|In Eden, Adam asks when God will create the American remake of The Office.|The Office|bible garden sitcom british michael scott
18|19|Nighttime security guard|Chris Griffin|Chris plans to save reading the Bible for a quiet night job guarding a building.||watchman desk flashlight bored book
18|19|Dianetics|Chris Griffin|Chris gives a Scientology book credit for his being straight.|Dianetics|l ron hubbard religion church reading
18|19|Brian chained in the gully|Stewie Griffin|The family realizes they evacuated without Brian. Stewie says he left him chained in the backyard, and Brian is shown fighting the rising water.||hurricane flood forgotten dog chain backyard storm
18|20|Sirius XM host|Stewie Griffin|Stewie likens Chris to a personality on satellite radio.|Sirius XM|broadcast dj microphone car talk
18|20|Biggest Boy|Peter Griffin|Peter dreams that Chris takes a prize for size at the State Fair.||ribbon contest livestock pig farm fat
18|20|Honest about the witches|Stewie Griffin|Stewie claims the same honesty he once showed in dealing with the witches of Salem.|Salem witch trials|massachusetts puritans burning colonial accuse
18|20|Christopher Walken on Brian|Stewie Griffin|Christopher Walken speaks to the audience to share his low opinion of Brian's brains.|Christopher Walken|actor voice impression fourth wall stupid
18|20|Crush on Facebook|Peter Griffin|Peter gets a jolt of energy when a girl he liked in high school messages him.|Facebook|social media old flame love profile
19|1|Cleveland shakes it|Cleveland Brown|Cleveland can tell what is in any container with a quick shake.||box gift talent guess rattle mailman
19|1|Pilgrims' shorebird|Peter Griffin|Peter and his Magic 8-Ball are compared to the bird that guided the Pilgrims to Boston.|The Pilgrims; Magic 8-Ball|mayflower seagull ship history fortune
19|1|Comic Turns Illustrated|Lois Griffin|With Lois away, the family takes advantage of the privacy in a gag with a magazine-style title.|Sports Illustrated|alone house swimsuit issue bathroom
19|1|Jet skiing with Chris|Peter Griffin|Peter remembers a jet ski outing with Chris as proof that time alone is fun.||lake water father son ride
19|1|Wacky Juxtapositions|Trey Headband|Trey Headband presents comedy mismatches, including yoga paired with rude bathroom noises.||meditation sketch sound effects class stomach
19|2|The Marvelous Mrs. Maisel|Stewie Griffin|Stewie tells Rupert that nobody is without a past in a nod to The Marvelous Mrs. Maisel.|The Marvelous Mrs. Maisel|comedian fifties amazon stand-up teddy bear
19|2|Sleeping under a bear|Chris Griffin|Bruce hears Chris mention sleeping beneath a bear and feels he has missed out.||pun gay slang rupert stuffed animal
19|2|Peaches and cream|Stewie Griffin|Stewie declares Rupert and Chris a natural match, like fruit and cream.||dessert pair teddy bear jealous
19|2|Deepak Chopra Winfrey|Stewie Griffin|Stewie is sad to miss a show whose host blends Deepak Chopra with Oprah Winfrey.|Deepak Chopra; Oprah Winfrey|guru talk pun self-help audience
19|2|Jordan Peele|Chris Griffin|Chris makes the case that Jordan Peele gets more praise than he should.|Jordan Peele|get out horror key sketch comedy
19|3|Saran Wrap|Peter Griffin|Peter battles a roll of Saran Wrap that is as stubborn as his chainsaw.|Saran Wrap|plastic cling kitchen sticky food
19|3|Clumsy tall Peter|Peter Griffin|Peter's extra height makes him awkward during intimate time with Lois.||bedroom growth giant bed accident
19|3|Death in the Rocky movies|Chris Griffin|Chris wonders why dying looks so simple when it happens in Rocky films.|Rocky|boxing apollo creed mickey grief stallone
19|4|Early beach date|Peter Griffin|Peter thinks back to a seaside romance with Lois styled after the opening of Grease.|Grease|summer sand waves musical young love
19|4|Australian suit salesman|Peter Griffin, Lois Griffin|Peter and Lois face the hopeless task of selling men's formal wear to Australians.||outback shorts clothing store casual
19|4|Uptight guy at an Eagles concert|Lois Griffin|A stiff, tense man fails to loosen up at a concert by the Eagles.|Eagles|band rock mellow crowd seventies
19|4|Tom Brady's shower|Peter Griffin|Peter steers their cutaway trip into the shower of quarterback Tom Brady.|Tom Brady|patriots football locker room nfl
19|4|Charlton Heston's funeral|Peter Griffin|Peter compares his frustration to the burial of gun advocate Charlton Heston.|Charlton Heston|nra rifle cold dead hands casket
19|4|Swedish legs spin class|Lois Griffin|A huge pair of Swedish legs leads an exercise bike class.||cycling gym workout instructor giant
19|4|Pancake ER|Peter Griffin|Peter prefers a hospital drama about pancakes to a ride in a gassy hot air balloon.|ER|doctors breakfast syrup medical emergency
19|4|Tom Brady's locker II|Peter Griffin|Peter demands another trip to see Tom Brady in the locker room.|Tom Brady|patriots football nfl running gag
19|4|Together with the family|Peter Griffin, Lois Griffin|Stuck in cutaways, Peter and Lois long to be back with their kids.||homesick lost wish home couple
19|4|Catamaran wedding|Peter Griffin|Peter is upset to miss an Australian man's marriage to his own boat.||sailboat ceremony groom weird ocean
19|4|Three minutes|Joe Swanson|Joe tells Peter to ring him again once three minutes have passed.||phone call swanson busy waiting
19|4|Stuck near Robert Loggia|Peter Griffin, Lois Griffin|Peter and Lois try to catch a flight to Paris but land in an old airport gag with the actor.|Robert Loggia|cutawayland airport callback spelling name line
19|4|Return to Das Gym|Peter Griffin, Lois Griffin|The way home passes through the gym from the show's first cutaway, where Meg finishes off Hitler.|Adolf Hitler|cutawayland callback pilot exit weights
19|5|Bryan Singer's Casablanca|Stewie Griffin|Stewie imagines Casablanca as directed by Bryan Singer, a version that goes wrong quickly.|Casablanca; Bryan Singer|bogart airport black and white director
19|5|God's Father|Joe Swanson|Joe offers a theory about where the word "Godfather" comes from.|The Godfather|mafia religion heaven dad mob
19|5|Winter woods|Lois Griffin|Lois and Brian's snowy walk recalls Fargo, as Lois puts him through a wood chipper.||movie coen snow forest murder
19|6|Peter's new look|Peter Griffin|Peter remembers a past makeover that had him strutting with new curves and turning heads.||transformation dress drag figure walk
19|6|First-aid kit briefcase|Peter Griffin|Peter walks into offices with a first-aid kit, hoping to be taken for a businessman.||suit work pretending red cross
19|6|Black Hole Sun|Lois Griffin|Meg's huge grin reminds Lois of her role in a creepy Soundgarden video.|Soundgarden, "Black Hole Sun"|grunge smile stretched faces nineties music
19|8|Brian's job interview|Brian Griffin|Brian looks back at how an interview for work went.||resume hiring office writer journalist
19|8|Richard Kiel tribute|Brian Griffin|The show pauses to post a memorial card for actor Richard Kiel.|Richard Kiel|jaws james bond giant teeth memoriam
19|8|Horton Hears The Who|Brian Griffin|Brian sells Chris on a stunt with a story about Dr. Seuss's elephant hearing a rock band.|Horton Hears a Who!; The Who|concert loud pun daltrey ears
19|8|Woodward and Berenstain|Brian Griffin|Brian pictures his scoop beside a mashup of Watergate reporters and the Berenstain Bears.|Woodward and Bernstein; The Berenstain Bears|nixon newspaper journalism investigation children's book
19|8|Catherine the Great|Peter Griffin|Peter defends keeping a statue by bringing up Catherine the Great as part of history.|Catherine the Great|russia empress horse monument queen
19|8|Make Them Come to You|Peter Griffin|Peter pauses to promote a book he has written.||author plug advertisement self-help fourth wall
19|8|Mary Sparkle|Cleveland Brown|Mary Sparkle runs out of the shine that gives her the name.||glitter sad celebrity cleveland
19|8|Al Pacino's liver spots|Lois Griffin|Lois says Peter is in a worse temper than the marks on Al Pacino's forehead.|Al Pacino|actor old angry skin yelling
19|9|Waiting like a cobra|Lois Griffin|Lois bides her time like a snake until the family collapses without her.||strike reptile patient christmas mom
19|9|Ring doorbell camera|Brian Griffin|Peter removes the doorbell camera, and Brian holds him responsible when burglars come.|Ring|robbery security porch theft video
19|10|Last piece of bread|Peter Griffin|Peter's most recent good deed was taking the end piece of the loaf.||heel slice sandwich kitchen help
19|11|The Cheesecake Factory|Stewie Griffin|Stewie recommends The Cheesecake Factory as a place for Brian's date.|The Cheesecake Factory|restaurant menu dinner chain girlfriend
19|11|Quagmire's big green grill|Peter Griffin|Peter acts impressed while Quagmire shows off his fancy green barbecue.|Big Green Egg|bbq cooking backyard smoker polite
19|11|Psych canceled|Cleveland Brown|Cleveland remembers how badly Joe took the news that Psych was ending.|Psych|detective tv show usa network crying
19|12|Flies at the ballpark|Peter Griffin|Two flies have the time of their lives on a dropping, much as Peter expects at the game.||baseball insects dog gross fun
19|12|Ducks at the Boston Tea Party|Brian Griffin|Colonists make the mistake of including ducks in the Boston Tea Party.|Boston Tea Party|harbor birds water revolution history
19|12|Kenny Rogers's surgeon|Stewie Griffin|Stewie cannot pay for Jennifer Aniston's surgeon, so he uses the one Kenny Rogers had.|Kenny Rogers; Jennifer Aniston|facelift country singer gambler cosmetic
19|12|The Hudson Brothers|Peter Griffin|Peter rolls a clip to teach everyone who the Hudson Brothers were.|The Hudson Brothers|seventies band variety show music old
19|12|The Hudson Brothers II|Sully Sullenberger|Airline pilot Sully Sullenberger gets the Hudson Brothers bit going again.|The Hudson Brothers; Sully Sullenberger|plane river captain seventies running gag
19|13|Cosmetology school|Stewie Griffin|Peter finds a way to get himself admitted to a school for beauticians.||beauty hair makeup salon student
19|14|Helen Keller's tailor|Stewie Griffin|Stewie notes that Helen Keller found the right person, namely the one making her clothes.|Helen Keller|blind deaf sewing dress history
19|14|Bryan Singer's birthday party|Peter Griffin|Peter's proof that he can sneak in anywhere is a party thrown for Bryan Singer.|Bryan Singer|director hollywood crash hotel breakfast
19|15|Coffee for a soldier|Lois Griffin|Lois agrees to cover the cost of a coffee for a service member stationed abroad.||military cafe donation troops good deed
19|15|Rod Stewart's hair|Peter Griffin|An impulsive decision leaves Peter with the hairstyle of Rod Stewart.|Rod Stewart|haircut spiky blond singer salon
19|15|Her own Mountain|Lois Griffin|Lois gets someone to listen by having the fearsome Gregor Clegane at her side.|Game of Thrones|bodyguard knight cersei intimidating armor
19|15|Hero thinking 1|Lois Griffin|Lois thinks back and realizes that Lisa is allergic to peanuts.||food allergy mom save inner monologue
19|15|Hero thinking 2|Lois Griffin|Lois's inner voice stresses that peanuts are off limits for Lisa.||food allergy save thoughts running gag
19|15|Hero thinking 3|Lois Griffin|Lois recalls the other person who is counting on her to be heroic.||save thoughts running gag motivation
19|15|Battle of the wheelbarrow|Peter Griffin|Peter goes to war with earwigs over a wheelbarrow.||bugs insects garden yard fight
19|16|Chris auditions for Kubrick|Lois Griffin|Lois recalls Chris trying out for a part in front of director Stanley Kubrick.|Stanley Kubrick|the shining casting movie actor
19|17|Fast Times fantasy|Lois Griffin|Peter's daydream about a preschool mom borrows a famous scene from Fast Times at Ridgemont High.|Fast Times at Ridgemont High|pool phoebe cates eighties movie jealous
19|17|Richard Marx's clay horse|Richard Marx|Singer Richard Marx remembers how Peter belittled a horse he had sculpted.|Richard Marx|pottery art eighties ballad insult
19|17|Donated pants|Peter Griffin|Peter buys from a pants company that sends a matching pair to Africa for each sale.|TOMS|charity clothes shoes trousers
19|17|7-Eleven with a bathroom|Peter Griffin|Desperate at the music festival, Peter imagines a store with a restroom he can use and ruins his pants in real life.|7-Eleven|toilet accident concert convenience
19|18|Peter's golden years|Peter Griffin|Peter daydreams about being a retiree down in Florida.|Florida|retirement old elderly beach condo
19|18|Useless chiropractor|Brian Griffin|A chiropractor turns out to be no help at all when a real emergency strikes.||doctor plane medical back crack
19|18|Businessman in a hard hat|Peter Griffin|Peter's picture of success is a man in a suit wearing a construction helmet.||building site executive blueprint pointing
19|18|Tough conversation|Peter Griffin|Peter breaks it to Lois that he will not be leaving Brown University.|Brown University|college ivy league student phone wife
19|18|Weekend at the Cape|Peter Griffin|Peter decides that his weekend getaway at the Cape did him no good.|Cape Cod|massachusetts beach vacation trip
19|18|Game of Thrones coffee cup|Peter Griffin|Peter salutes the Starbucks cup that found its way into a Game of Thrones scene.|Game of Thrones; Starbucks|mistake blooper daenerys table dream
19|18|Blocked by 911|Peter Griffin|Peter needs an ambulance, but the emergency line has blocked his number.||phone operator police prank calls
19|19|Amusement park ride|Peter Griffin|Peter remembers the guys' last outing, when they rode an attraction together.||roller coaster fair joe quagmire cleveland
19|19|Cat cutaway|Pouncy|Peter invites Pouncy the cat to try introducing a cutaway of her own.||kitten pet fourth wall setup
19|19|Peter's extra pinky|Lois Griffin|Lois says she adjusted to Peter having one more little finger than most people.||hand sixth digit weird marriage
19|19|House Hunters: Westeros||A real estate show helps a fantasy queen and her companion shop for a new home.|House Hunters; Game of Thrones|daenerys cersei hgtv realtor castle
19|20|Steven Wright|Glenn Quagmire|Deadpan comic Steven Wright shows Quagmire has lost his sense of when someone is joking.|Steven Wright|comedian monotone stand-up one-liner dry
20|1|Take your cat to work day|Dr. Hartman|Lois's eye surgery happens on a day when hospital staff bring in their cats.||lasik doctor hartman laser pets eyes
20|1|Habitat for Sean Hannity|Peter Griffin|Peter likens a treehouse project to constructing an enclosure for Sean Hannity.|Sean Hannity; Habitat for Humanity|fox news zoo pun charity building
20|1|Robert Redford clip|Lois Griffin|Lois expects a talk show visit to make her more popular than a meme of Robert Redford.|Jeremiah Johnson|nodding gif beard actor helen disingenuous
20|1|Orangutan at Bananarama|Peter Griffin|Peter takes an orangutan to see Bananarama, thinking that the concert will be all about bananas.|Bananarama|ape monkey pop group venus fruit
20|3|Stewie plays Clue|Stewie Griffin|Stewie plays detective in a game of Clue and points the finger at a "fat man."|Clue|board whodunit mystery colonel mustard candy
20|3|William Hoover's grave|Brian Griffin|Brian recalls a trip to the cemetery that he found surprisingly enjoyable.||tombstone graveyard dog peeing name
20|4|Boston Superman|Chris Griffin|Chris reasons that anything can work, since someone once made a Superman movie in Boston.|Superman|accent superhero massachusetts cape clark kent
20|4|Baby's first haircut|Stewie Griffin|Stewie gets himself ready for the day his hair is first cut.||barber scissors toddler nervous salon
20|4|Beside Nathan Hale|Stewie Griffin|Stewie tells of an ancestor who went to the gallows next to Nathan Hale.|Nathan Hale|revolution spy hanged noose patriot
20|4|Kenny Loggins's hot tub|Peter Griffin|Kenny Loggins says the show's use of his music keeps paying for his hot tubs.|Kenny Loggins|footloose danger zone singer royalties eighties
20|4|Kenny Loggins's hot tub II|Stewie Griffin|Stewie's triumph over Doug means yet another hot tub for Kenny Loggins.|Kenny Loggins|footloose danger zone royalties running gag
20|5|Underwear exchange|Glenn Quagmire|Peter and Quagmire hand back the briefs that each has from the other.||swap laundry spies awkward trade boxers
20|5|Gossip|Peter Griffin|Peter assures himself that his friends are not chatting about the underwear swap.||rumor talking clam secret briefs
20|6|Uber Driver Ninja Warrior|Stewie Griffin|Stewie fears a late night of junk television, including an obstacle course show for rideshare drivers.|American Ninja Warrior; Uber|sleep contest car competition
20|6|Eating Play-Doh|Stewie Griffin|Stewie recalls snacking on modeling clay with a classmate.|Play-Doh|preschool friend toddler colorful
20|6|Ninja Cop|Peter Griffin|Peter takes Joe's police hat to pretend he is a crime-fighting ninja.||costume dress up eighties action movie
20|6|Meeting Gritty|Stewie Griffin|Stewie comes face to face with Gritty, the wild orange hockey mascot.|Gritty, Philadelphia Flyers|nhl fuzzy googly eyes monster
20|7|America's Funniest Home Videos|Peter Griffin|Peter wants Chris to take a painful baseball hit for a shot at being on TV.|America's Funniest Home Videos|afv groin camcorder prize ouch
20|7|Possessed radio|Peter Griffin|As a child, Peter is left in the care of a radio haunted by a dead homeowner.||ghost spirit thelma babysitter old
20|7|Pond with Meredith|Lois Griffin|Lois remembers passing the time at the edge of a pond with a friend named Meredith.||water friendship girlhood summer memory
20|7|Kevin Spacey's matchmaker|Stewie Griffin|Stewie recalls a job arranging dates for Kevin Spacey.|Kevin Spacey|actor dating house of cards fiddler
20|8|J.K. Rowling|Peter Griffin|Peter says he is to birthdays what J.K. Rowling is to disputed tales of wizardry.|J.K. Rowling; Harry Potter|author books magic controversy twitter
20|8|Sudden, loud noises|Stewie Griffin|Stewie is so jumpy about loud sounds that just hearing one described scares him.||startled fear jump scream afraid
20|8|TED Talk|Peter Griffin|Peter is invited to give a TED Talk, setting up a pun on the movie Ted 2.|TED Talks; Ted 2|lecture speech stage teddy bear
20|8|Nature finds a way|Joe Swanson|Joe complains that lawbreakers get around rules the way life does in Jurassic Park.|Jurassic Park|dinosaurs jeff goldblum police loophole
20|8|Radio City Rockette|Peter Griffin|Peter hopes to return to dancing with the Rockettes, even though his shoes are far too large.|The Rockettes|kick line christmas new york dancer
20|8|Stewie's back tattoo||An elderly Stewie shares the story behind his back tattoo with his grandchildren.||old future ink storytelling grandpa
20|9|The taxi driver's face|Peter Griffin as Mac Bookpro|Detective Mac thinks his cabbie's missing face was probably lost in France during the war.||noir cab soldier injury mystery
20|10|Flying Spirit Airlines|Brian Griffin|Brian remembers what it was like to take a trip on Spirit Airlines.|Spirit Airlines|plane budget cheap flight passengers
20|10|McGruff's partner|Brian Griffin|Brian recalls working cases with McGruff the Crime Dog.|McGruff the Crime Dog|detective trench coat police psa
20|10|Red M&M's revenge|Peter Griffin|A red candy shoots Peter in the arm to get even for the friends he ate out of an advent calendar.|M&M's|christmas chocolate mascot gun
20|11|Waxed like Caillou|Stewie Griffin|Stewie wants a wax so that he is as smooth as bald cartoon boy Caillou.|Caillou|hair removal salon kids show spa
20|12|Mean tweets at Sarah Snook|Peter Griffin|Peter goes online to insult people who resemble Lois, such as Sarah Snook of Succession.|Succession|twitter kendall roy redhead shiv hbo
20|12|Emily Blunt and John Krasinski|Glenn Quagmire|Quagmire compares his pretend marriage to Lois with the famous acting couple.|Emily Blunt; John Krasinski|quiet place fake husband wife office
20|12|Mean tweets at Tarantino|Lois Griffin|Lois plans online insults for people who look a bit like Quagmire, including Quentin Tarantino.|Quentin Tarantino|twitter director chin lookalike pulp fiction
20|12|Mean tweets at John Wayne Bobbitt|Glenn Quagmire|Lois's list of Quagmire lookalikes to insult online grows to include John Wayne Bobbitt.|John Wayne Bobbitt|twitter nineties news scandal lookalike
20|12|Upstaged saxophonist|Sax Player|A sax player asks Quagmire to imagine someone else stepping in to do his work.||musician band jazz pilot jealous
20|13|NFL referee|Peter Griffin|Peter dreams of officiating football games, though it ranks only second among his ambitions.|NFL|penalty flag whistle stripes sports
20|13|Far Side courtroom sketch|Peter Griffin|Peter is hired to sketch the trial and turns in a Far Side-style cartoon.|The Far Side|gary larson comic drawing court cow
20|13|Horace Teeperry|Peter Griffin|A bee bothers the town surveyor while he poses, leaving him with an odd-looking statue.||monument insect founder sculpture history
20|13|Wrong cutaway: Oswald at home|Peter Griffin|Peter introduces a cutaway about betrayal, but Lee Harvey Oswald working remotely appears instead.|Lee Harvey Oswald|jfk remote zoom mistake mix-up
20|13|Wrong cutaway: backstabbing|Peter Griffin|Peter calls for the Oswald cutaway this time and gets the backstabbing one he wanted earlier.|Lee Harvey Oswald|betrayal knife mix-up mistake order
20|13|Muriel Goldman's hint|Peter Griffin|The late Muriel Goldman turns up in Peter's imagination and suggests that they missed a chance at romance.||mort wife dead flirting
20|15|Bill Belichick's Christmas album|Meg Griffin|Meg compares her error to the grumpy football coach's holiday record.|Bill Belichick|patriots singing carols monotone nfl
20|15|Belichick's B-side|Glenn Quagmire|Quagmire rates his hiccups below the other side of Bill Belichick's Christmas record.|Bill Belichick|patriots coach vinyl carols nfl
20|15|Stevie Nicks concert|Meg Griffin|Meg remembers going with Peter to see Stevie Nicks perform.|Stevie Nicks|fleetwood mac shawl singer witch
20|15|Repressed memory|Peter Griffin|Dr. Hartman guides Peter through dealing with a traumatic memory he had buried.||hypnosis therapy doctor forgotten past
20|15|B-12 shot|Meg Griffin|Meg says her surge of adrenaline is like receiving a vitamin injection.||needle energy doctor rush syringe
20|15|Quagmire's funeral|Glenn Quagmire|Quagmire asks for his Hawaiian shirts to be folded with military funeral precision.||navy flag coffin clothes honor guard
20|15|Guarding Jeffrey Epstein|Peter Griffin|Peter offers his stint as Jeffrey Epstein's guard as proof that he keeps his word.|Jeffrey Epstein|jail prison cell asleep conspiracy
20|15|Front row for Nickelback|Peter Griffin|Peter splits his black jeans at a Nickelback concert and has to leave covered by a napkin.|Nickelback|rock show ripped pants embarrassing
20|16|Target cashier|Lois Griffin|Lois dreams of leaving her life behind with Esperanza, a woman who works the register at Target.|Target|store checkout affair romance escape
20|16|Peter goes insane|Peter Griffin|The constant sound of table tennis pushes Peter toward madness.||ping pong noise bouncing ball crazy
20|16|Lois's withdrawal nightmare|Lois Griffin|Lois dreams that Carter foresees her meeting Peter, and that all her pill coupons have expired.||pills drugs father expired pharmacy
20|16|Cocky jogger||A runner who is far too pleased with himself trots by, and the gag keeps coming back.||smug running exercise recurring
20|16|Netflix checks on Lois|Lois Griffin|Lois plans to watch The Office until the streaming service asks whether she is still alive.|Netflix; The Office|binge still watching couch free day
20|16|Brian's Hofstra degree|Brian Griffin|Brian boasts of being a Doctor of Letters, courtesy of Hofstra University.|Hofstra University|college doctorate diploma new york
20|17|Keyhole|Chris Griffin|Chris is pleased that he can still spy on Alana through a gap in the door.||peeping voyeur crush neighbor watching
20|17|Scissoring|Meg Griffin|Alana gives Meg some help with scissors in a gag built on a double meaning.||craft cutting paper pun innuendo
20|17|Fox fanfare on melodica|Hitman|A hitman's son plays the 20th Century Fox opening music on a melodica.|20th Century Fox fanfare|studio logo keyboard instrument movie intro
20|18|The End|Meg Griffin, Lois Griffin|Meg and Lois trade threats about finishing each other off.||fight mother daughter argument kill
20|18|The talk|Peter Griffin|Peter gives Chris his own explanation of the facts of life.||birds bees father son lesson
20|18|Dwight Eisenhower|Lois Griffin|Meg tries to expose Lois's real age to Jamie, with help from an Eisenhower reference.|Dwight D. Eisenhower|president fifties old canadian boyfriend
20|18|Canadian game show|Peter Griffin|Peter invents a Canadian girlfriend in his school days and says she hosts a game show.||fake lie hostess prizes canada
20|18|Pixar's Sweaters||Pixar releases a movie about sweaters, a hint that its films are not the sure hits they used to be.|Pixar|animated clothes knitwear trailer
20|19|Italian baptism|Stewie Griffin|Stewie sees his big milestone as a ceremony on par with an Italian baptism.||church rite of passage party priest
20|19|Christmas cards from Bob McKay|Glenn Quagmire|Quagmire gets holiday cards from nobody except the men who sold him a house and a car.||lonely realtor salesman mail
20|19|Seagull at Fordham|Cleveland Brown|Cleveland tosses out an acceptance letter, and a seagull ends up attending Fordham.|Fordham University|bird college mailman trash student
20|19|Rupert at work|Stewie Griffin|Stewie thinks he is expecting and accuses Rupert of hiding from it at the office.||pregnant teddy bear job neglect couple
20|19|Bear Scares|Peter Griffin|A bear attack makes Peter suspect they are on a Latvian prank show.||reality tv latvia hidden camera woods
20|20|Michelangelo|Stewie Griffin|Stewie remarks that Michelangelo, too, had to wait for people to value his art.|Michelangelo|sculptor david sistine chapel painter
21|2|Springsteen Jeep commercial|Peter Griffin|Peter wants the kids to treat a long drive as if it were Bruce Springsteen's car ad.|Bruce Springsteen's Jeep commercial|road trip blockbuster super bowl truck
21|3|Ms. Pac-Man|Lois Griffin|Lois compares an embarrassing moment with Joe to the violations suffered by Ms. Pac-Man.|Ms. Pac-Man|arcade video game ghosts maze
21|3|Sex research|Glenn Quagmire|Quagmire claims to conduct personal studies on the subject of sex.||scientist kinsey experiment lab clipboard
21|3|The Norway gag||A Norwegian scene is packed with holiday words and fish, and the narrator admits that the writers looked it all up online.|Norway|lutefisk julaften norwegians dance runeberg torte
21|3|Dr. Seuss in the bedroom|Peter Griffin, Lois Griffin|Peter and Lois share a fantasy drawn and told like a Dr. Seuss book.|Dr. Seuss|rhyme children's author couple
21|5|Les Dawson|Meg Griffin|Meg says a British comic she found on YouTube is the source of her joke, which puzzles Spencer.|Les Dawson|english comedian one-liner piano video
21|5|New mail carrier|Cleveland Brown|Cleveland frets over how his longtime customers will cope with a different mail carrier.||mailman postal route replaced letters
21|5|Free bird|Cleveland Brown|Cleveland imagines what a thieving bird is up to with his laptop.|Lynyrd Skynyrd, "Free Bird"|computer stolen nest seagull theft
21|5|Teddy Pendergrass|Cleveland Brown|Cleveland marks his new job with a romantic evening with Donna set to soul music.|Teddy Pendergrass|r&b singer wife slow jam
21|5|Accessible stall perk|Joe Swanson|Joe enjoys yelling at people who use the accessible bathroom stall without needing it.||wheelchair handicap restroom toilet
21|5|Cleveland can't say goodbye|Cleveland Brown|Cleveland finds farewells so hard that he cannot even get the word out.||bye leaving mail emotional
21|6|Mom Meet|Lois Griffin|Lois and Bonnie go to a get-together for local mothers.||swim parents group gathering social
21|6|QAnon rally|Peter Griffin|Peter turns up in the crowd at a rally for conspiracy believers.|QAnon|politics protest theory signs
21|6|Mayflower cruise director|Peter Griffin|The Pilgrims' voyage has a cheerful cruise director who addresses the passengers.|The Mayflower|ship history activities boat plymouth
21|6|FBI letter|Peter Griffin|A Spider-Man picture drawn by Peter arrives in the mail at the FBI.|Spider-Man; FBI|art agents superhero crayon envelope
21|6|Giraffe and vampire|Peter Griffin|With Peter's setup muffled, a vampire and a giraffe wait in a church with nothing to do.||gagged confused fourth wall wedding dracula
21|7|Twitch streamer|Stewie Griffin|Chris spends time watching somebody stream live on Twitch.|Twitch|video games gamer online internet
21|9|Rice pilaf company|Lois Griffin|Lois describes how her first day went at a business that makes rice pilaf.||job side dish food office factory
21|9|The Zohan, 40 percent louder|Peter Griffin|Peter, Chris, and Meg outvote Lois to see an Adam Sandler comedy that has been reissued with the volume up.|You Don't Mess with the Zohan|movie theater adam sandler loud
21|10|Peter disguised as a waffle|Peter Griffin|Peter turns himself into a waffle so he can slip out for drinks with his friends.||breakfast iron syrup sneaking costume
21|10|Foot-measuring device|Stewie Griffin|A shoe store clerk sizes a customer's foot with the gravity of a scientist.|Brannock Device|salesman sneakers metal ruler fitting
21|10|Simon Says|Stewie Griffin|Stewie plays Simon Says with Paul Simon, gets bored, and swaps him for Simon Cowell.|Paul Simon; Simon Cowell|game singer american idol judge
21|10|Epstein's eulogy|Stewie Griffin|Mourners cheer at Jeffrey Epstein's funeral after sportscaster Ken Harrelson announces that he is gone.|Jeffrey Epstein; Ken "Hawk" Harrelson|white sox home run call church
21|10|The Hill sizzle reel|Chris Griffin|Chris screens a promo for his unsuccessful show, a drama titled The Hill.||tv pilot trailer reality washington
21|10|Doug's source|Doug|Chris, hidden in shadow, feeds Doug the rumor that Stewie was not a planned baby.|All the President's Men|informant deep throat silhouette parking garage secret
21|10|Eyes Wide Shut party|Stewie Griffin|Stewie is turned away when he tries to get into a masked party like the one in Eyes Wide Shut.|Eyes Wide Shut|kubrick mansion password cloak mask
21|11|Chris's first love|Peter Griffin|Peter remembers how things ended between Chris and the first person he truly loved.||breakup heartbreak girlfriend sad romance
21|13|Orchid custody battle|Peter Griffin|Peter loses his orchid when it is removed from his care.||flower plant court divorce judge
21|14|Hard-nosed detective|Stewie Griffin|Detective Jenkins is taken off a murder case because he is about to crack it.||cop captain police cliche badge
21|14|Britney Spears's cereal|Stewie Griffin|Britney Spears asks for breakfast cereal, and her father says they have run out.|Britney Spears|conservatorship pop star dad kitchen bowl
21|15|Brooks Brothers ad|Carter Pewterschmidt|A commercial introduces the brothers behind the clothing store Brooks Brothers.|Brooks Brothers|suits preppy menswear rich carter
21|15|Australian House Hunters||The real estate show gets an edition set in Australia.|House Hunters|hgtv home buyers realtor accent
21|16|Meg's musical|Peter Griffin|Meg's class puts on its own production of The Sound of Music.|The Sound of Music|school play von trapp nazis stage
21|17|Cryptocurrency Carl|Brian Griffin|Crypto-rich Carl orders a flat black paint job for his mansion.||bitcoin money house nft tacky
21|18|German plunger|Brian Griffin|Brian thinks about his purchase of a randy toilet plunger from Germany.||bathroom talking accent plumbing gadget
21|19|ASPCA ad with the wrong song||An animal charity's usually heartbreaking commercial loses its effect because somebody chose completely unsuitable music for it.|ASPCA|dogs cats sad commercial shelter donate
21|20|College gloat|Peter Griffin|A future Chris talks about his college while mingling at a party.||bragging alma mater ivy league guests
21|20|Steve Martin's calling|Chris Griffin|Chris likens finding his purpose to Steve Martin finding his.|The Jerk|comedian rhythm dancing banjo movie
22|1|Griffins at the Tea Party|Stewie Griffin|The Griffins' colonial relatives join the Boston Tea Party but hate to waste the tea.|Boston Tea Party|harbor ancestors revolution history ship
22|1|Last meal on Death Row|Peter Griffin|Peter pictures himself on Death Row requesting candy underwear as his final meal.||prison execution edible guard food
22|1|Jeffrey's true crime play|Stewie Griffin|Jeffrey stages his own murder drama inside a Cracker Barrel.|Cracker Barrel|theater restaurant podcast actor script
22|1|TJ Maxx employees|Peter Griffin|Peter gives his take on how untidy the workers at TJ Maxx are.|TJ Maxx|discount store messy clothes retail
22|2|High school egg|Peter Griffin|Peter recalls a class assignment to look after an egg, which slipped his mind.||parenting project baby forgotten homework
22|2|Grocery store Oscars|Store Manager|A supermarket holds an awards show tribute, and Lois dislikes being listed behind Betty White.|The Academy Awards; Betty White|in memoriam banned stop shop ceremony
22|2|Curb with only Jeff||Jeff Garlin's whole job on a comedy is to shout back whatever Larry David has just said.|Curb Your Enthusiasm|larry david jeff garlin hbo repeat
22|3|Lake Havasu jet ski|Peter Griffin|Peter gets a jet ski for Lake Havasu and then lets it go to waste.|Lake Havasu|arizona garage purchase water unused
22|3|Harry and Meghan by the pool|Peter Griffin|The show's version of Prince Harry and Meghan Markle talk money while lounging poolside.|Prince Harry; Meghan Markle|royals duke netflix california rich
22|4|Jetpack Peter|Peter Griffin|Peter daydreams about cheating his way through a medical checkup by using a jetpack.||doctor flying physical exam rocket
22|4|Lois's airplane pills|Peter Griffin|Peter confesses the truth while Lois is out cold from the pills she took to fly.||plane sleeping passenger secret sedative
22|4|World's softest toilet seat|Peter Griffin|Peter discovers an incredibly cushioned seat in a bathroom at the retirement community.||padded elderly florida restroom comfortable
22|4|Peter's traps|Peter Griffin|Peter shows off the enormous muscles between his neck and shoulders.||trapezius bodybuilder gym flex buff
22|4|Dutch acknowledgment|Peter Griffin|A family in the Netherlands reacts to the show's joke about an eye chart.|Netherlands|holland optometrist letters watching tv
22|4|Joe's organ harvesting scheme|Peter Griffin|Joe hatches a plan to take Cleveland's legs for himself.||transplant surgery wheelchair stealing doctor
22|4|Stewie's baby shower|Stewie Griffin|Stewie agrees to have a shower but pictures the party with baby gifts.||bath presents pun party
22|5|Peter on MAD|Peter Griffin|Peter grins from the cover of MAD, in the spot that Alfred E. Neuman usually fills.|MAD magazine|gap tooth satire comic what me worry
22|5|Michael Douglas banquet|Glenn Quagmire|Michael Douglas invites guests to a dinner in a gag from Quagmire.|Michael Douglas|actor feast food table host
22|5|Forgotten safe word|Peter Griffin|Peter cannot remember the word that would put an end to a painful bedroom game.||whip leather dominatrix kinky pain
22|5|Obsolete nickel|Lois Griffin|A nickel grumbles that nobody has any use for him these days.||money five cents change jefferson talking
22|5|SNL opening credits|Peter Griffin|To say sorry to Lois, Peter gets her a spot in the opening titles of Saturday Night Live.|Saturday Night Live|apology cast announcer intro
22|5|Chris Daughtry on Cameo|Peter Griffin|Peter books singer Chris Daughtry for a date night with Lois, and then the payment does not go through.|Chris Daughtry; Cameo|venmo romantic song american idol
22|6|Jack in the box|Stewie Griffin|Chris presents Stewie with his own idea of a jack-in-the-box.||toy wind-up surprise crank pop
22|6|Harvard alumni|Stewie Griffin|Stewie lists some of Harvard's less flattering graduates, from Ted Cruz to the Unabomber.|Harvard University; Ted Cruz; Jared Kushner|college ivy league boston kaczynski
22|6|Georges Seurat|Chris Griffin|Painter Georges Seurat makes his famous dots while a crowd looks on.|Georges Seurat|pointillism art canvas french sunday afternoon
22|6|David Harbour attack|Stewie Griffin|A play on Pearl Harbor has a journalist from Japan going after actor David Harbour.|David Harbour; Attack on Pearl Harbor|stranger things hopper interview pun press
22|6|Timothee Chalamet in Dune|Peter Griffin|Slender Timothee Chalamet is carried off by the wind while filming in the desert.|Dune; Timothee Chalamet|skinny sand movie set arrakis
22|7|Tampa Bay Tom|Stewie Griffin|Tom Brady starts his new life after relocating to Tampa Bay.|Tom Brady; Tampa Bay Buccaneers|football quarterback florida patriots move
22|7|Broccolini|Lois Griffin|A farmer explains why he thought the world needed broccolini.||vegetable broccoli crop green inventor
22|7|Peter's favorite babysitter|Lois Griffin|Lois leaves Peter with a sitter, and he objects to the rules she has set.||childish bedtime husband home night out
22|8|Dumpster diving at Quiznos|Meg Griffin|Meg feeds herself on leftover sandwiches from the trash behind Quiznos.|Quiznos|garbage subs hungry eating food
22|8|Regis Philbin still speaks|Peter Griffin|Even buried in his grave, TV host Regis Philbin keeps on ranting.|Regis Philbin|talk show coffin cemetery millionaire kathie lee
22|8|Mustache-sitting|Joe Swanson|Joe looks after Tom Tucker's mustache while its owner is away.||facial hair babysitting news anchor favor
22|8|Long-Hallway Shark Tank|Chris Griffin|The Griffin kids and Brian pitch Meg Ahoy! on a Shark Tank with an extremely long entrance.|Shark Tank|cookies investors business walking entrepreneurs
22|8|Wedding night woes|Lois Griffin|Lois's romantic hopes for her first night as Peter's wife do not go as expected.||honeymoon newlyweds hotel bride marriage
22|9|Peter goes to Gap|Peter Griffin|Peter shops for a shirt at his local Gap.|Gap|mall clothes store clerk sizes
22|9|Desert vultures|Lois Griffin|One vulture wonders aloud why its kind always circles overhead.||birds buzzard flying talking carcass
22|9|Law & Order opening|Peter Griffin|The Law & Order cast enjoys some pleasant small talk before the crime gets underway.|Law & Order|detectives body dun new york cops
22|9|The Florida Panhandle|Lois Griffin|Lois recalls an evening out with Peter on Florida's northwest coast.|Florida Panhandle|dinner couple redneck beach romance
22|9|Quagmire's Netflix feed|Brian Griffin|Quagmire is served suggestions on Netflix that match Brian's taste in television.|Netflix|streaming algorithm remote password account
22|9|Peter's grandpa in Hell|Peter Griffin|Peter's Catholic grandfather is damned because he had meat on Fridays.||lent devil religion irish sin
22|9|Realtors|Peter Griffin|Peter explains the hard lot of people who sell houses for a living.||real estate agent open house sign
22|9|Hockey ice in the kitchen|Peter Griffin|Peter swaps the kitchen floor for a sheet of rink ice.||skating slipping zamboni remodel sports
22|10|Before the Stephen King story|Lois Griffin|People in a Stephen King book talk about ordinary life before the horror begins.|Stephen King|maine novel author small town scary
22|10|Meaningless Packers-Vikings game|Peter Griffin|Peter compares an egg toss to an NFL game with nothing at stake, a gag that plays twice.|Green Bay Packers; Minnesota Vikings|football late season announcers boring
22|10|Bob's Burgers promo||A pair of cutaways work as commercials for a Fox lineup of Family Guy and Bob's Burgers.|Bob's Burgers|fox promo commercial lineup crossover advert
22|11|Peter's football speech|Peter Griffin|Peter addresses the high school team on the single most important lesson in football.||pep talk coach locker room players
22|11|Peter the pinata|Chris Griffin|Peter spoils Chris's birthday by taking on the role of the pinata.||party candy stick kids hitting
22|11|Kerasilk color shampoo|Principal Shepherd|Peter is the model in a commercial for a color-protecting shampoo.|Kerasilk|hair shower ad salon slow motion
22|11|Pam & Tommy Lee Jones||The miniseries gets a new leading man, stern Tommy Lee Jones, who has no patience for any of it.|Pam & Tommy|pamela anderson hulu serious actor
22|12|Stoned police chief|Cleveland Brown|Cleveland gets late-night calls from a high police chief who has movie ideas.||marijuana phone cop script pitch
22|13|Dollywood|Peter Griffin|Peter regrets how the family's last visit to Dollywood went.|Dollywood|dolly parton theme park tennessee vacation
22|13|Meg in Oz|Meg Griffin|Meg imagines that her life has become The Wizard of Oz.|The Wizard of Oz|dorothy ruby slippers yellow brick road
22|13|Was that cake?|Peter Griffin|Peter makes a hoax "is it cake" video with help from Meg and Chris.|Is It Cake?|viral knife baking internet slicing
22|14|Standing up to Kanye|Peter Griffin|Peter is the one who tells Kanye West what he thinks.|Kanye West|rapper confrontation ye argument brave
22|14|Run-over Renner|Peter Griffin|Peter hits Jeremy Renner by mistake while plowing his driveway.|Jeremy Renner|hawkeye snowplow accident winter avengers
22|14|Confederate silver medal|Peter Griffin|A Confederate soldier happily treats losing the Civil War as a second-place finish.|American Civil War|south general lee loser history
22|14|Stewie in Streetcar|Stewie Griffin|Stewie sees himself on stage in a production of A Streetcar Named Desire.|A Streetcar Named Desire|stella brando play acting undershirt
22|14|Peter sat on a hamster|Peter Griffin|Peter's record includes the time he sat on a hamster at a school event.||pet class squashed accident
22|15|Joseph on Maury|Jesus Christ|Mary and Joseph go on a daytime talk show to settle the question of Jesus's father.|Maury|paternity test dna bible results
23|0|Mustache theft|Stewie Griffin|Stewie explains where he got the facial hair for the Sonny costume.|Sonny and Cher|halloween bono stolen disguise
23|0|Fort Bragg|Peter Griffin|Peter thinks a posting at Fort Bragg is all about boasting.|Fort Bragg|army base soldier pun bragging
23|0b|Procrastinating wise man|Stewie Griffin|One of the three wise men admits he has put off finding a present for baby Jesus.|The Three Wise Men|nativity gold frankincense myrrh bethlehem christmas
23|0b|Three wise men, continued|Peter Griffin|Baby Jesus is handed a set of presents that took very little effort.|The Three Wise Men|nativity gifts lazy manger bethlehem
23|0b|Stewie's big tip|Stewie Griffin|Stewie gives the Starbucks staff an extravagant gratuity.|Starbucks|barista coffee money jar generous
23|0b|Cheap Lady Chaos Store|Peter Griffin|Lois braves a discount housewares store where shoppers are fighting one another.|HomeGoods|bargain shopping brawl decor women
23|0b|Fox News at the senior home|Peter Griffin|Residents of a maximum security nursing home spend their time watching Fox News.|Fox News; Rikers Island|elderly prison television old people
23|0b|Santa's masseuse|Stewie Griffin|Santa's masseuse is on hand when word of Meg's vaporization gets to the North Pole.|Santa Claus|massage elves christmas news workshop
23|2|Substitute bully|Chris Griffin|A temporary bully fills in at school but has no clue how to pick on Chris.||teacher replacement lunch money nervous
23|2|Unknown death recap|Lois Griffin|Babs updates Lois on people who have died, though Lois has never heard of them.||mother phone obituary gossip strangers
23|2|Return policy call|Chris Griffin|Chris phones customer service because he wants to send back an adult doll.|RealDoll|refund company telephone awkward
23|2|Old college try|Peter Griffin|A pair of students shows barely any interest in studying.||campus lazy dorm effort phrase
23|2|Shepherd sings Sublime|Extra|Principal Shepherd performs his rendition of Sublime's "Santeria."|Sublime, "Santeria"|karaoke ska nineties music school
23|3|Hamburglar helper|Peter Griffin|Peter watches a McDonald's from outside so that the Hamburglar can break in.|McDonald's; Hamburger Helper|heist fast food burgers lookout pun
23|3|Quahog 5 bloopers|Tom Tucker|The local news team's on-air mistakes are collected in a reel.||tom tucker joyce anchor outtakes mishaps
23|4|Airplane cheek crash|Stewie Griffin|Peter plays airplane with a spoon of cereal and hits Stewie in the cheek.||feeding breakfast baby high chair
23|4|Stewie's new dad|Brian Griffin|Stewie tries out candidates for the job of being his new father.||audition casting replacement parent daddy
23|4|Lady Kneecaps|Bonnie Swanson|Sir Mix-A-Lot sings a knee-themed version of his hit at a nostalgia show.|Sir Mix-A-Lot, "Baby Got Back"|rapper nineties concert remix legs
23|4|Bra hammock|Peter Griffin|Peter turns Lois's bras into tiny hammocks where squirrels can lounge.||underwear backyard trees animals relaxing
23|4|Chore rush|Stewie Griffin|Lois hurries through her chores and even uses the vacuum for Stewie's diaper change.||cleaning housework mom speed baby
23|4|Upside-down bathroom|Lois Griffin|Peter reads the plans the wrong way up while redoing the bathroom.||remodel blueprints toilet ceiling renovation contractor
23|4|Whoopee cushion Viking funeral|Lois Griffin|Peter bids his whoopee cushion a fiery Viking farewell to show Lois he can mature.|Viking funeral|fart toy burning boat arrow
23|5|Peter on Alone|Peter Griffin|Peter competes on a solo survival show and has trouble behaving himself for the cameras.|Alone|wilderness reality contestant woods history channel
23|5|The crows were scared|Meg Griffin|Two crows take Bethenny Frankel for a scarecrow.|Bethenny Frankel|birds real housewives skinnygirl cornfield
23|5|George Santos|Meg Griffin|The show's version of George Santos rattles off claims that contradict one another.|George Santos|congressman politician liar new york
23|5|Peter's two sons|Peter Griffin|Peter says he has lost his daughter and pictures family life with a pair of boys.||meg brothers father imagination chicken
23|6|Caillou season finale|Stewie Griffin|Caillou ends its run with a scene modeled on the last moments of The Sopranos.|Caillou; The Sopranos|diner cut to black onion rings cartoon
23|6|Pete Davidson's love life|Stewie Griffin|The show's version of Pete Davidson reveals how he does so well at dating.|Pete Davidson|comedian snl girlfriends tattoos advice
23|6|Jim Halpert as Jack Ryan||John Krasinski plays a spy exactly the way he played his old office character.|Jack Ryan; The Office|john krasinski smirk camera action
23|7|Inventing Oktoberfest|Meg Griffin|German business leaders brainstorm ways to convince the world that they are fun people.|Oktoberfest|beer lederhosen meeting history image
23|7|Son in front of a tree|Brian Griffin|Brian tries out family portrait work, posing a boy beside a tree.||photographer camera picture autumn career
23|7|Beta dad farmers market|Peter Griffin|Peter asks a market vendor whether the strawberries might be too spicy.||wimpy fruit stand produce mild
23|7|Watching Stanley Tucci|Peter Griffin|Lois is glued to the screen while Stanley Tucci is on.|Stanley Tucci|actor italy food travel cooking crush
23|8|Marrying a Blow Pop|Peter Griffin|Peter weds a Blow Pop and soon wishes he had not.|Blow Pop|candy lollipop bride wedding gum
23|8|Horoscope meeting|Peter Griffin|Peter fails to heed his horoscope, and his work meeting falls apart as a result.||zodiac astrology scroll office stars
23|8|Charles Lindbergh|Chris Griffin|Charles Lindbergh faces an awkward bodily distraction while flying from New York to Paris.|Charles Lindbergh|spirit of st louis pilot atlantic history
23|9|Murder, She Wrote remix|Peter Griffin|Paul McCartney joins Angela Lansbury in an altered version of Murder, She Wrote.|Murder, She Wrote; Paul McCartney|beatles detective mystery jessica fletcher
23|9|Bill Burr on The Mandalorian|Stewie Griffin|Bill Burr visits the Star Wars galaxy without changing his usual personality at all.|The Mandalorian; Bill Burr|comedian boston accent space grogu
23|9|Quagmire takes Skyrizi|Glenn Quagmire|Quagmire imagines starring in a dreamy slow-motion drug ad.|Skyrizi|psoriasis medicine commercial prescription beach
23|9|William Wallace without makeup|Stewie Griffin|An actor in a William Wallace film will not let anyone paint his face.|Braveheart|scottish blue mel gibson movie set
23|9|Koala Peter|Peter Griffin|Peter pictures himself living the life of a koala.|Koalas|australia eucalyptus tree marsupial bear sleepy
23|9|Can't get off the ground|Glenn Quagmire|Quagmire's failure in the bedroom costs him the respect he once had as a pilot.||airline cockpit plane passengers mocked
23|11|Two roads in the woods|Stewie Griffin|Robert picks a forest path but changes his mind when he spots Mr. Thompson on it.|Robert Frost, "The Road Not Taken"|poem poet diverged walking fork
23|11|Phone MD|Stewie Griffin|Stewie has a counseling appointment with Dr. Scott by phone.||therapist telehealth video call psychiatrist
23|11|Jesus and the table|Stewie Griffin|A customer has a complaint to settle with Jesus about a table he made.|Jesus Christ|carpenter furniture woodworking wobbly bible
23|11|Too many men in China|Chinese Security Guard|The guard describes China as a nation where men greatly outnumber women.|China's one-child policy|population bachelors crowded country
23|11|Roe v. Wade world|Brian Griffin|Two women and a man have an uneasy exchange about the looks of a baby.|Roe v. Wade|ugly newborn supreme court stroller
23|11|Yellowstone, by people who never saw it||The show spoofs the ranch drama again and again while the writers admit that they are only guessing.|Yellowstone|cowboys kevin costner montana wikipedia
23|12|Invention of basketball|Lois Griffin|One of Peter's forefathers comes up with the game of basketball.|Basketball|ancestor peach basket naismith sports history
23|12|Hell freezes over|Glenn Quagmire|The underworld is covered in ice after the unthinkable finally happens.||devil satan cold snow frozen
23|14|Exact change at the supermarket|Lois Griffin|Lois insists on counting out the precise amount at the grocery checkout.||coins purse line cashier slow
23|14|The last couples' vacation|Peter Griffin|The death of Chewbacca actor Peter Mayhew ruins a getaway for Peter and Lois.|Peter Mayhew; Star Wars|sci-fi wookiee trip grief hotel
23|14|Health class videos|Lois Griffin|Lois remembers over-the-top school films warning students about private habits.||sex education fifties filmstrip scare classroom
23|14|Lois's montage|Lois Griffin|Lois's private moment is mixed with other footage, including a clip of a man stranded on an island.|Cast Away|tom hanks jimmy connors tennis
23|15|Meg's Christmas wish|Meg Griffin|Meg's request to Santa is a handicapped bathroom stall that bears her name.|Santa Claus|mall lap toilet holiday present
23|16|Very Greased Wheel of Fortune|Stewie Griffin|A heavily oiled wheel spins without end on a version of Wheel of Fortune.|Wheel of Fortune|game show pat sajak vanna slippery
23|16|Colleague after surgery|Stewie Griffin|Stewie gets trapped hearing about the operation his co-worker just had.||office small talk hospital details boring
23|16|My own boss|Peter Griffin|Peter daydreams about working for himself, with himself in charge.||manager self-employed job clone office
23|17|Kibble on September 11|Brian Griffin|News of the September 11 attacks keeps Peter and Lois from buying Brian's dog food.|September 11 attacks|television history hungry bowl store
23|17|Cleveland's cultural credentials|Cleveland Brown|Cleveland sets out to show he is still in touch with Black culture and falls short.||identity friends test awkward barbershop
23|17|Brian on Cameo|Stewie Griffin|Stewie foresees a washed-up Brian selling personal video greetings for five dollars.|Cameo|celebrity app has-been message birthday
23|17|Cleveland's barbecue daydream|Cleveland Brown|Asked what could be better than puzzles with sober friends, Cleveland pictures himself grilling with his family.||cookout grill jigsaw sober
23|18|Dating in the 1800s|Brian Griffin|Jules Verne meets Ashley for a blind date, and both are startled to find another man.|Jules Verne|author victorian restaurant name confusion
23|18|Volcanic Pilates|Brian Griffin|Two ancient people stay focused on Pilates and miss the volcano exploding behind them.|Mount Vesuvius; Pompeii|exercise eruption lava stretching workout
23|18|Prince Harry watches from the couch|Stewie Griffin|Prince Harry is at home watching the show when his marriage lands on a list of history's worst events. He groans that it is happening again, then asks the viewers whether their own wives are any better.|Prince Harry; Meghan Markle|royals duke sussex hitler crusades fourth wall sofa
24|0|Michael Jackson's monkey|Stewie Griffin|The show's version of Michael Jackson's pet chimp speaks about life at Neverland Ranch.|Michael Jackson; Bubbles|interview documentary pop star witness
24|0|Box sorting day|Lois Griffin|Delivery companies are matched up with the kinds of customers who will use them.|Harry Potter Sorting Hat|ups fedex usps packages mail shipping
24|0|Quagmire's Alexa|Glenn Quagmire|Quagmire tells his smart speaker a lie about heading to the game.|Amazon Alexa|amazon echo voice assistant jealous device
24|0|American Idol lies|Lois Griffin|Ryan Seacrest maps out a winner's future using past champions who quickly vanished.|American Idol; Ryan Seacrest|singing contest fame forgotten host
24|0|Ideal way to die|Peter Griffin|Peter's perfect ending is to pass away after finishing a gigantic steak.||restaurant challenge meat death eating
24|0|Abbott and Costello Elementary||A teacher tries to sort out students with confusing names, in the style of a classic baseball routine.|Abbott Elementary; Abbott and Costello|who's on first school classroom
24|0b|CEO sauna|Carter Pewterschmidt|Carter and fellow executives sweat in a sauna and mourn the loss of famous commentators.||steam towel corporate rich canceled hosts
24|1|Xylophone on a string|Peter Griffin|Peter has fun with a pull-along xylophone that belongs to Stewie.||toy music toddler dragging baby
24|1|Dad version of parenting class|Peter Griffin|Peter signs up for a web-based class on how to be a parent.||online course father lesson video
24|1|Meg at Beetlejuice|Stewie Griffin|In a joke about the news story, Meg sits near Lauren Boebert at a Beetlejuice performance.|Beetlejuice; Lauren Boebert|theater denver congresswoman musical scandal
24|1|Pill Cosby|Stewie Griffin|Stewie presents a dark joke about Bill Cosby and tampered drinks.|Bill Cosby|comedian pun sweater scandal pudding
24|2|The patriarchy|Meg Griffin|The men who run the patriarchy gather for a corporate-type meeting.||boardroom feminism sexism conference table
24|2|Lockdown lawn signs|Lois Griffin|Lois goes through the yard signs she chose to display during the pandemic.|COVID-19 pandemic|quarantine front political slogans virus
24|2|Bill Gates method|Lois Griffin|Bill Gates runs a workshop that teaches people to improve themselves.|Bill Gates|microsoft billionaire motivational speaker stage
24|2|Swimming through a latte|Meg Griffin|Meg's first pumpkin spice latte sends her and Lois swimming through a dream full of floating logos.|Virgin River; Goop; Temu|a thousand miles vanessa carlton coffee fall
24|3|Filming with Kevin Costner|Stewie Griffin|Kevin Costner puts as little work as possible into a scene.|Kevin Costner|yellowstone western movie lazy actor
24|3|Naming the log flume|Meg Griffin|Executives sit down to decide what log flume rides should be called.||water theme park splash boardroom
24|4|Eddie Murphy's intern|Peter Griffin|Peter takes a job as an intern working under Eddie Murphy.|Eddie Murphy|assistant comedian office coffee laugh
24|5|Catherine the Great's legend|Peter Griffin|Peter's story draws on the old myth linking Catherine the Great to a horse.|Catherine the Great|russia empress rumor queen bed
24|6|Hyper-specific tombstones|Peter Griffin|A frontier family looks over graves that Peter has labeled for a long line of dead Megs.|The Oregon Trail|pioneer cemetery wagon epitaph west
24|7|Spokesman Stewie|Stewie Griffin|Stewie describes the period when he spoke for a corporate branch.||advertising company commercial mascot business
24|7|Peter on a dolly|Meg Griffin|Peter gets hold of the rolling board that mechanics use under cars.||creeper garage auto shop wheels
24|8|Rob Base concert|Cleveland Brown|Cleveland tells what he is missing at a Rob Base show because of the plays, a gag used twice.|Rob Base|hip-hop rapper it takes two theater
24|8|Sir Mix-A-Lot guest appearance|Cleveland Brown|Cleveland adds that Sir Mix-A-Lot is a surprise performer at the Rob Base show.|Sir Mix-A-Lot|rapper baby got back concert stage
24|9|Shepherd's hangout|Peter Griffin|Peter and Lois spend a dull evening with Principal Shepherd and his girlfriend from Russia.||double date couples awkward dinner
24|9|Brian's revenge|Stewie Griffin|Brian attacks Cleveland and his home because of how he delivers the mail.||mailman dog house destroyed postal
24|10|Old West dancing|Peter Griffin|A gunman fires at the ground so that Peter and his date have to dance.|Western films|saloon cowboy pistol boots bullets
24|11|Peter's deathbed|Peter Griffin|Peter shares what he thinks a dying man should truly boast about.||hospital last words bragging family
24|13|Old, lonely Clintons|Stewie Griffin|The show's version of Bill and Hillary Clinton go through married life without affection.|Bill Clinton; Hillary Clinton|president couple elderly politics cold
24|13|PetSmart turtles|Peter Griffin|Two turtles in a store tank bicker over the food they are given.|PetSmart|pets reptiles lettuce shop aquarium
24|13|DoorDash training|Chris Griffin|Adam West High gives up its English classes in favor of teaching food delivery.|DoorDash|school app driver gig job
24|13|Swanson home video|Joe Swanson|Joe and Bonnie make a private bedroom video, but someone else plays Joe.||tape actor stand-in camera couple
24|14|Online college|Peter Griffin|Peter's advice for Meg leads into a commercial for an internet university.|University of Phoenix|ad degree laptop tuition student
24|14|Thanksgiving football|Lois Griffin|Peter wrecks a holiday game of football between the generations of the family.||backyard turkey tackle grandparents touch
24|14|Lazy mini-golf|Peter Griffin|Peter plays a round of miniature golf without being willing to walk the course.||putt putt cart windmill holes sitting
25|0|Lady Mobster in Hell||Hell plays an ad for an old Susan Lucci TV movie, and having to watch it is part of the punishment.|Lady Mobster|susan lucci 1988 devil halloween commercial
12|4|Stewie's Seussian cycle|Stewie Griffin|Stewie takes the term "menstrual cycle" literally and pictures a whimsical riding machine straight out of a children's book.|Dr. Seuss|bike contraption rhyme period meg ride
19|16|Cartoon rocket||Peter draws himself a rocket and flies it into space, then starves because he never drew any food.||draw pencil space astronaut hungry drawing
19|16|The Dutch family misses Chris|Lois Griffin|Lois claims that she and Peter stole Chris from a Dutch home. Later we visit it, where his mother pines for him and his father makes a wooden shoe pun.||netherlands holland clogs stolen baby parents
20|11|The exercise bike injury video|Dr. Hartman|Dr. Hartman plays a medical film in which Oliver Platt covers the workout troubles of heavy men, from jump rope tangles to "jog fog."|Oliver Platt|pedalton peloton health sock-skin foot push-up
20|11|In memory of unused gym gear||A mournful tribute set to a Bee Gees tune honors home workout machines that now only collect dust.|Bee Gees, "Tragedy"|exercise equipment memorial treadmill lois weight
20|14|Backstory Beach||As Chris runs along the shore, old clips play of his voice actor, Seth Green, in Dads, Can't Hardly Wait, and Greg the Bunny.|Big Little Lies|flashback jogging ocean memories montage
22|15|Brian's winning goal|Brian Griffin|One good scratch behind the ears has Brian imagining a game-winning goal at a FIFA match.|FIFA|soccer dog ear spot stadium fantasy
13|15|Don't Get Shot by a Bullet||A theater ad in the style of a cheery old snack bar promo gives some very basic safety advice.|Let's All Go to the Lobby|movie cinema gun popcorn 1950s jingle
14|5|A word about Vodka Beer||The episode opens with a commercial for a made-up drink called Vodka Beer.||fake ad alcohol brewery cold open sponsor
14|6|The Cosby Show, looking back||The Griffins watch the sitcom's opening redone in light of the charges against its star. He dances while his co-stars sit passed out.|The Cosby Show|bill cosby theme credits noid bea arthur nbc peacock
14|18|Male models on The Price Is Right||Drew Carey's game show brings in male models. A contestant takes one look at Ken beside the new car and says no thanks.|The Price Is Right|drew carey prize showcase handsome tv
15|9|How David Lynch Stole Christmas||Chris and Meg watch a holiday special in which director David Lynch comes down the chimney, hands a scared child a thumb, and wants black coffee.|David Lynch; How the Grinch Stole Christmas!|twin peaks santa confusing weird gift box
15|10|On Stephen Curry's lap|Peter Griffin|Peter meets Stephen Curry in San Francisco and gets to sit on his lap at a press conference, acting up like the player's little girl.|Stephen Curry and his daughter Riley|basketball golden state warriors nba interview
15|15|Arnold's new housekeeper||The guys watch a program at the bar in which Arnold Schwarzenegger is looking for a new housekeeper to romance.|Arnold Schwarzenegger|maid dating show tv clam affair
15|16|Brigitte Nielsen on the brain|Peter Griffin|Peter tries to do math, but all that floats through his head is Brigitte Nielsen, with a James Brown song playing.|Brigitte Nielsen; "Living in America"|rocky iv numbers thinking daydream
15|20|Fruit bouquet commercial||A TV ad sells bouquets made of fruit, to the same music as the old Ball in a Cup commercial.||edible arrangement gift birthday pineapple melon
16|1|Vedder Call Saul||The Griffins watch a legal drama that mixes the lawyer Saul Goodman with the singer of Pearl Jam.|Better Call Saul; Eddie Vedder|grunge attorney breaking bad mumble tv
16|18|Marvel's The Offenders||At the Clam, the guys watch a superhero team-up show whose cast is made up of famous men caught up in the #MeToo news, Harvey Weinstein and Bill Cosby among them.|The Avengers; #MeToo|matt lauer marvel heroes scandal tv bar
18|10|Lego Spotlight||The family watches the serious newspaper drama Spotlight remade in Lego, with "Yakety Sax" playing over it.|Spotlight; The Lego Movie|boston globe reporters church benny hill toy bricks
19|5|Predictions from February 2019||The show keeps bringing up forecasts it says were made in February 2019, all of them wildly wrong. One has Melania Trump deported to Slovenia.|Donald Trump, Melania Trump, Mike Pence, Chris Christie|future politics election white house running joke
19|9|The letters of H&R Block||The letters in the tax company's name get voices, and so do a couple of letters that are not in it.|H&R Block|taxes alphabet talking accountant
19|14|How the Muppet tune got stuck|Peter Griffin|Peter wonders why a Muppet song is in his head, then remembers it playing as his van dropped off a bridge.|Inception; The Muppet Show|dream slow motion fall water earworm
19|17|Hurt knee in another language||An African man does Peter's old knee-clutching routine, with a click in place of the groan.||shin pain trip fall ow translation language
20|1|Thom Yorke, by Casey Kasem|Dr. Hartman|Dr. Hartman puts on his Casey Kasem voice and insults the singer of Radiohead.|Casey Kasem; Radiohead's Thom Yorke|impression radio countdown top 40 doctor
20|6|The magic wand wedding gift||The Griffins give the Swansons a plain stick as a wedding present, and Peter swears that it is a magic wand.||joe bonnie cheap bible leviticus regift
20|7|The fitted sheet||In a scene made to look like a silent movie from the World War I era, Meg and Chris fail to fold a fitted sheet.|Silent movies|laundry bed black and white old film
20|8|Detention with Bart Simpson|Stewie Griffin|Stewie sits in detention while Bart fills the chalkboard with praise for Disney. When Stewie objects, Mickey Mouse's voice comes out of him.|The Simpsons; Mickey Mouse|school lines punishment boss company
20|13|West's Wonders||Mayor Wild West hosts a short trivia segment and claims that 40 percent of the ocean is fish urine.||sea water fact pee host education
20|13|Lobsters on disability|Stewie Griffin|Blaming Brian for spilling Percocet in the sea, Stewie pictures lazy lobsters cheating the disability system.||boat pills opioid painkiller fishing benefits
20|19|Joe counts sheep|Joe Swanson|Joe counts sheep to get to sleep, but his disabled one sues the farmer and ends up running the farm.|The Americans with Disabilities Act|bedtime insomnia wheelchair lawsuit fence ramp
20|20|Welcome to Atlantic City||The New Jersey resort is introduced as the place behind Bruce Springsteen's gloomiest song.|Bruce Springsteen's "Atlantic City"|casino boardwalk commercial ad gambling
21|3|Save Ellen's crew||A sad charity ad asks for help, but the poor mistreated creatures are the people who work on Ellen DeGeneres's talk show.|ASPCA ads; The Ellen DeGeneres Show|sarah mclachlan animals grip teamster sandwich eye contact
21|10|Shawn Mendes saves the day|Lois Griffin|When the Coffee Hut won't take Lois's payment, singer Shawn Mendes steps in to rescue her.|Shawn Mendes|pop star card cafe pay hero
21|10|The shiny keys show|Lois Griffin|Stewie refuses to put on his shoes until he is promised a show that is only keys being dangled.||baby distract jingle toddler tv
21|17|Five miles away||A woman five miles from the Griffins calls Lois "The Pelican," and her husband has no idea whom she means.||nickname airbnb couple neighbor bird
22|2|The WeWork Lunatic||A man known as the WeWork Lunatic takes the whole budget for the brewery's open office and pays it to himself as a holiday bonus.|WeWork|founder ceo money startup desk company
22|2|Peter the tap dancer|Peter Griffin|Peter pictures himself with a career in tap dancing, which would bring in three figures a month.||shoes stage dance job income juilliard
23|11|ER with Eastern medicine|Stewie Griffin|To make Rupert feel at home, Stewie records new lines over an old hospital drama and swaps in Eastern medicine.|ER|dub voice doctor china bear hospital
16|3|Top Gun with free songs||A cut-rate version of Top Gun swaps the rock hits for songs so old that nobody has to pay for them, like "She'll Be Coming 'Round the Mountain."|Top Gun|public domain music jets pilot movie clementine cheap soundtrack no copyright
16|7|Captain America: Civil Union||Peter is watching a movie in which two superheroes stop fighting and settle down. Then a visitor from Russia turns up.|Captain America: Civil War|marvel avengers iron man wedding superhero film pun
16|7|Russia's Weenie and the Butt||Russia has its own wacky morning radio team, and their names are the same joke as Weenie and the Butt, only more clinical.||dj radio hosts moscow translation shock jocks
16|7|Roger Goodell in Russia||The head of the NFL is caught in Russia, working out the results of games with Vladimir Putin.|Roger Goodell; Vladimir Putin|football commissioner rigged fixed games collusion patriots
16|18|Rod Serling signs off||Rod Serling steps in at the end and compares people who ignore a fire all around them to Fox's Tuesday night shows.|Rod Serling; The Twilight Zone|narrator ending restaurant burning phones creepy host
16|20|Aliens play Eric Trump||Aliens steer Eric Trump around like a character in a video game, with a green diamond over his head. They do the same with Peter.|Eric Trump; The Sims|controller simulation plumbob ufo president's son
17|1|Fox promos over the choking||Jess is choking, and ads for Fox shows keep popping up on the screen. Brian complains, then asks for one for Son of Zorn and gets a missing file.|9-1-1; Empire; Son of Zorn|restaurant commercial banner network interruption file not found canceled
17|5|The Vine loop||Lois tells Chris that he bought Vine and shut it down. Then the same few seconds play over and over, like a clip on the app.|Vine|repeat again looping video app six seconds
17|5|Handing off to Stan Smith|Peter Griffin|Peter tries to let Stan Smith wrap up the episode and finds out that American Dad! is no longer on Fox.|American Dad!|ending tbs moved network crossover left
17|9|Billy on the Street||Peter is a guest on Billy Eichner's street show and does not see why strangers have to be yelled at.|Billy on the Street|billy eichner new york shouting microphone game show sidewalk
18|4|Peter as BoJack Horseman|Peter Griffin|One of Peter's extra ideas for a reboot makes him a horse-headed actor in Hollywood.|BoJack Horseman|netflix horse sad cartoon hollywood sign pool
18|4|Lightning-round reboots|Peter Griffin|Peter races through more ways to redo the show, including Antiques Roadshow, the Olympics, and H. Jon Benjamin doing every voice.|Antiques Roadshow; The Olympics; H. Jon Benjamin|pitch ideas netflix bob's burgers montage quick versions
18|9|The Die Hard Christmas song||The school choir sings a new Christmas song about Die Hard, and the principal insists that it is a Christmas movie.|Die Hard|carol concert shepherd bruce willis argument holiday
18|19|The loudest channel||The motel TV is set to CBS, the loudest channel there is, and an NCIS recap knocks the whole family backward.|NCIS; CBS|volume blast television noise hotel blown away
19|1|Beatniks end the show||Chris and Peter break into the last scene dressed as beatniks and admit that nobody here remembers how to end an episode.||bongos beret poetry ending fourth wall snapping
19|6|Tiny arms on Wheel of Fortune||Peter goes on Wheel of Fortune while his arms are still tiny.|Wheel of Fortune|short little arms game show spin contestant pat sajak
19|11|Meg on German TV||Repeats of the show have a host in Germany, and it is Meg. She says good night on behalf of the Disney Corporation.|Disney|german language dubbed underwear dark socks sausage ending
20|4|Stewie's playground movie||Stewie sees a trailer for a movie of his jungle gym climb. Doug is played by Chris Pine, and Stewie gets Paul Giamatti.|Chris Pine; Paul Giamatti; Chris Hemsworth|film frisbee casting actor biopic preview
20|6|Bernie Sanders, summoned||Bernie Sanders turns up and explains that somebody at Coachella said his name three times.|Bernie Sanders; Beetlejuice|senator music festival vermont ghost appear
20|6|The postgame press conference||Peter takes questions about the episode like a coach after a game, and walks out when somebody brings up the later time slot.||sports interview reporters microphone storms off fourth wall ending
21|2|Euchre in Hell||Lois's explanation of euchre is too much for Peter, who shoots himself. In Hell, Satan starts explaining the same rules.|Euchre|card game devil dies boring instructions cabin
21|2|Chris's happy place||Chris calms down by picturing himself playing Fortnite while small children scream at him.|Fortnite|video game headset imagine relax online kids yelling
21|2|Stallone jumps off the cliff||On the Blockbuster trip, the show cuts away to Sylvester Stallone's famous cliff jump from First Blood.|First Blood|rambo action movie leap fall chase
21|10|A shortcut through Stoolbend||The guys' scooter rolls through Stoolbend, Virginia, and the old jingle plays. Quagmire lets Cleveland sleep through it.|The Cleveland Show|spinoff canceled town memory theme song ride
21|12|A plain photo of David Geffen|Peter Griffin|Peter says that they messed up like David Geffen, but all that appears is an ordinary picture of him. Peter tells a puzzled Joe that Geffen paid the show $10 million to be left alone.|David Geffen|billionaire record producer dreamworks bribe old west
21|15|Dream story or Titanic||Stewie is stuck in his high chair while Lois describes a dream. He takes himself and Brian to the sinking Titanic instead.|Sinking of the Titanic|return pad time travel escape ship iceberg boring breakfast
21|15|Cartoon dads at the burger counter||Peter hides from Lois's dream story at Bob's Burgers, next to Homer Simpson. He has no Emmys, so he gets black coffee and toast.|Bob's Burgers; The Simpsons|homer bob belcher diner restaurant awards crossover
21|16|The longest book reading||Brian reads his entire book aloud. By the time he is done, Chris is middle-aged and has twins who play volleyball.||years pass old future author boring bookstore chasing my tale
22|1|Peter's meth montage||Meg's pregnancy goes by in fast motion. While it does, Peter takes up meth, falls apart, and gets better, and all that he missed was Easter.||time-lapse drugs recovery addiction surrogate months
22|2|Peter's special place||Peter goes to his special place in his mind. It is a men's room at the airport in Boston.|Logan International Airport|happy place bathroom toilet imagine calm lois
22|4|Harold Goldfarb, Jetpack Lawyer||Peter is hooked on a legal show about a lawyer who flies to work, and it gives him ideas.|L.A. Law|attorney jet pack tv series court flying theme music
22|5|The lost cruise ship||A cruise ship has been stuck at sea since the pandemic. Peter jumps into the ocean, and his wave hits it during a ballroom party.|The Poseidon Adventure; COVID-19 pandemic|quarantine the morning after singer capsize iowa splash
22|8|A word from Jamie Lee Curtis||Right after the kids find out that Meg cannot cry anymore, Jamie Lee Curtis pops up as if she were in a commercial.|Jamie Lee Curtis|actress ad tears cookies halloween
22|8|Cats on The View||A few cats in a party dress sat in for Meghan McCain on The View, and hardly anybody noticed.|The View; Meghan McCain|talk show host daytime kittens disguise replaced
22|10|The opera gerbil||Peter looks up how to fix the cabin and ends up watching a gerbil sing opera instead.||youtube hamster repair tutorial corey distracted singing video
23|0b|Goldblum explains White Elephant|Preston Lloyd|Preston plays a video of Jeff Goldblum going over the rules of the gift swap. There are ten more hours of it on the brewery's website.|Jeff Goldblum|office party training christmas presents yankee swap instructions
23|1|Skydiving with Tiny Tom Cruise||The episode closes with Peter in the air beside Tiny Tom Cruise, praising how much money the real sequel made.|Tom Cruise; Top Gun: Maverick|parachute plane thank you box office small jump
23|10|In memory of streaming services|Peter Griffin|Peter hosts a weepy tribute to streaming services that did not make it, such as Quibi, Seeso, and CNN+.|Quibi; Seeso; CNN+|in memoriam hulu dead apps sarah mclachlan hbo go filmstruck
24|0b|Deleted scenes for blue states|Cleveland Brown|Just before the credits, Cleveland offers a few extra scenes that only viewers in Democratic states are supposed to see.||holiday movie politics bonus cut footage hallmark
24|3|Where memes go to die||The memes that are driven out of Stewie land in the middle of a convention for boring aunts and uncles.||old internet pictures facebook success kid exorcism relatives
24|4|Tom Brady reads an ad||Tom Brady stops in the middle of the story to read a commercial for Animal Control.|Animal Control; Tom Brady|fox sitcom sponsor plug football announcer promo
24|5|David Attenborough watches Peter||A nature narrator describes what Peter is up to in the yard, as if he were a wild animal.|David Attenborough|documentary wildlife planet earth british voice lawn
24|14|Joe's lawn mower dream|Joe Swanson|Joe dreams that he is returning a used, grassy mower at The Home Depot without a receipt. He wakes up before the clerk can answer.|The Home Depot|store refund bud sleep boring grass saxophone
`;
