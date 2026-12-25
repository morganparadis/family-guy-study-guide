// Clue sets for "Five clues," written by hand from this site's own data files.
// "# kind|id|answer|other answers that count, separated by ;" and then five clues, hardest first: clue|episode it comes from, blank if the files name none.
// kind: who (a slug in characters.js), town (a slug in places.js), gag (a gag's name in gags.js), ep (an episode code). scripts/check-clues.mjs checks all of it.
const CLUES_RAW = String.raw`
# who|peter|Peter Griffin
Studied trombone at junior college.|4x2
Absorbed a twin before birth, and finds out about it over a new shirt.|12x2
Was born in Mexico, and nobody ever filed the papers.|6x6
Can play the piano beautifully, but only while drunk.|2x20
Went from a toy factory to a fishing boat to the brewery, and married Lois.|4x13
# who|lois|Lois Griffin|Lois Pewterschmidt
Learned Klingon because of some suspicious talk at a nail salon.|18x12
Made an Olympic diving team, but a pregnancy ended that plan.|4x28
Was the top-ranked boxer in Rhode Island for a while.|9x5
Has a brother who was hidden away in an asylum for about 30 years.|4x17
Gave up a family fortune to marry a towel boy named Peter.|2x14
# who|chris|Chris Griffin
Was the only one in the family to pick up the local slang in London.|4x20
Was once named the only heir to the whole Pewterschmidt fortune.|12x14
Accidentally married a chief's daughter in South America.|4x13
Nearly became an art star in New York City.|2x11
Shared a bedroom with the Evil Monkey in the closet.|8x5
# who|meg|Meg Griffin|Megatron Griffin
Cannot taste salt, and nobody has ever followed up on it.|1x5
Could play the drums at age one.|1x3
Ran up $18 million in debt as an heiress and faked a death to get out of it.|17x8
Went to prison for hiding an escaped convict and came home very tough.|8x11
Has a legal first name that Peter changed to Megatron.|12x4
# who|stewie|Stewie Griffin|Stewart Griffin
Wants to be a racecar driver, according to two different episodes.|8x9
Counts Leonardo da Vinci as an ancestor.|9x16
Is technically almost 500 years old, thanks to being frozen.|9x16
Accidentally set off the Big Bang.|9x16
Built a time machine to skip teething, before turning two.|1x4
# who|brian|Brian Griffin
Turned out to be 1 percent cat on a genetic test.|19x10
Was one of five born on a farm in Austin, Texas.|2x13
Lost a job at The New Yorker over an unfinished degree.|4x15
Has a teenage son named Dylan.|6x11
Is the martini drinker with the unfinished novel and the tail.|7x12
# who|quagmire|Glenn Quagmire|Glenn Quagglechek
Has taken three improv classes and is touchy about it.|8x3
Has been bald for years under a wig.|11x3
Had a cat named James, who did not survive a prank by the guys.|7x12
Gives an age of 61 on a driver's license and credits carrots.|7x10
Flies planes for a living and says "giggity."|5x2
# who|cleveland|Cleveland Brown|Cleveland Brown Sr.
Lost a kidney on Valentine's Day and was mostly amused.|11x12
Was once president of the Quahog Chamber of Commerce.|3x16
Used to be a fast-talking auctioneer, until a totem pole got in the way.|4x3
Ran a deli, and later delivered the mail.|14x17
Left for a show of his own, then came home to a house that keeps losing its bathtub.|12x20
# who|joe|Joe Swanson
Was an octopus in a past life.|7x16
Has a glass eye because of Peter.|10x1
Is the only person on Spooner Street who pays for cable.|2x5
Told everybody that a fight with the Grinch caused an old injury.|1x5
Is the neighbor who uses a wheelchair and wears a badge.|1x5
# who|bonnie|Bonnie Swanson
Was called Debbie by mistake in one early scene.|2x5
Went to Paris with Lois, planning to have an affair.|9x17
Has a sister named Denise who came for Thanksgiving.|18x8
Shared a kiss with Brian at a 46th birthday party.|14x16
Was pregnant for 116 episodes, and is married to Joe.|7x7
# who|mort|Mort Goldman
Ran a record label in the 1970s until allergies and olives ended it.|12x7
Bowled a perfect game by rolling the ball very, very slowly.|4x3
Joined a Renaissance fair to get over a fear of swords.|3x9
Took a time machine for a restroom and ended up in Warsaw.|7x3
Runs the pharmacy, and was married to Muriel.|10x15
# who|carter|Carter Pewterschmidt
Sounds exactly like Dr. Hartman, and Peter finally points it out.|6x3
Has owned CNN twice, once thanks to a poker game.|3x13
Keeps a Rancor in a pit under the house.|4x24
Raced a prize greyhound named Seabreeze.|3x13
Offered Peter a million dollars not to marry his daughter Lois.|2x14
# who|barbara|Barbara Pewterschmidt|Babs Pewterschmidt;Babs
Grew up modestly in Weekapaug, Rhode Island.|18x3
Was once engaged to a man named Roginald.|9x3
Had an affair with Jackie Gleason.|4x17
Left a broke husband and married Ted Turner for a while.|4x24
Is Lois's mother.|8x2
# who|herbert|Herbert|John Herbert
Was first imagined as a school bus driver.|
Is the oldest living member of the Skull and Bones society.|
Rescued Chris from a man-eating tree.|4x26
Fought an old war enemy in a very slow battle with breaks for pills.|9x11
Uses a walker, whistles when he talks, and has an elderly dog named Jesse.|5x5
# who|tom-tucker|Tom Tucker
Played Michael Myers in the fourth Halloween movie.|10x13
Has a twin brother named Tim who reads the news in Washington, D.C.|17x11
Dated Peter's mother for a while.|5x2
Had a mustache that turned out to belong to the station.|4x28
Reads the news on Quahog 5, and has a son with an upside-down face.|5x2
# who|diane-simmons|Diane Simmons
Hosted a daytime talk show that aired the Griffins' secrets.|2x12
Has a gravestone that says 1970 to 2010.|16x17
Was born with the last name Seidelman.|2x7
Shared a news desk for years with a man she later framed.|9x1
Turned out to be the killer at James Woods's mansion.|9x1
# who|joyce-kinney|Joyce Kinney
Once read the news from bed, surrounded by stuffed animals.|11x16
Has a real last name that belongs to one of the show's writers.|9x9
Hosts a talk show called The Flow.|16x4
Held a grudge against Lois from high school and paid it back on TV.|9x9
Took over the anchor chair from Diane Simmons.|9x1
# who|tricia-takanawa|Tricia Takanawa
Has a boyfriend named Tyrone.|10x12
Gave Meg the makeover that led to the family's short pop career.|4x4
Had an affair with Carter to get a story.|15x8
Fell to pieces after meeting David Bowie.|4x28
Reports from the field for Quahog 5, whatever the weather or the plague.|2x3
# who|ollie-williams|Ollie Williams
Had an ancestor named Ali who was a news reporter too.|
Punched Peter and smashed his camera.|8x14
Traded bodies with a coworker when one of Stewie's machines went wrong.|16x17
Used to speak in full sentences, before the drinking.|9x10
Gives the whole weather forecast in about one second.|7x12
# who|hartman|Dr. Hartman|Elmer Hartman;Doctor Hartman
Has a brother in prison, and nobody will say what for.|10x18
Tried to clone a chicken, with terrible results for Peter.|9x8
Gave Peter one of his own kidneys.|9x8
Left a cell phone inside Joe during an operation.|14x8
Is the lowest-rated doctor at the hospital, and still the Griffins' doctor.|11x2
# who|seamus|Seamus|Seamus Levine
Tried out to play the organ at the Griffins' church.|5x15
Has a map of Middle-earth rolled up inside one arm.|5x1
Introduced a son named Woody, who was promised to be a regular.|18x9
Once explained that his father was a tree.|3x10
Is a fisherman with four wooden limbs.|3x10
# who|bruce|Bruce
Has a pet rabbit named Steven.|8x19
Was Peter's defense lawyer when Lois was believed to be dead.|6x4
Hypnotized Peter and turned up a family secret.|5x10
Nearly married Meg to please his parents.|19x6
Works nearly every counter in town, and married Jeffrey.|19x6
# who|loretta|Loretta Brown
Was written out mostly because the voice was hard on the actor's throat.|
Left an estate to a son, as long as none of it went to his father.|
Was tricked into a visit by Brian and Stewie.|7x1
Had an affair with Quagmire.|4x5
Was Cleveland's first wife.|4x5
# who|jerome|Jerome
Won a bronze medal in track and field.|19x20
Made money playing lacrosse, and has a brother named Lacrosse.|11x19
Has a daughter named Pam who dated Chris.|12x18
Went out with Lois 20 years before Peter met him.|8x7
Took over the Drunken Clam after a ball he hit killed Horace.|11x19
# who|francis|Francis Griffin
Taped an insult to the back of a getaway car at a wedding.|2x2
Was once hired as a special assistant to the Pope.|2x2
Came back as a ghost to complain about a change of religion.|8x2
Died after Peter fell on him from a unicycle.|5x10
Raised Peter, but was not his biological father.|5x10
# who|thelma|Thelma Griffin
Asked to be buried with a cat named Mittens.|12x12
Had a big gambling habit in Las Vegas.|2x2
Dated Tom Tucker.|5x2
Had a fling in Ireland and kept it quiet for more than 40 years.|5x10
Is Peter's mother.|6x6
# who|mickey-mcfinnigan|Mickey McFinnigan
Is the reason a whole set of family portraits makes no sense.|
Came up by name again nine seasons after his big episode.|14x2
Goes around with a talking sheep.|5x10
Only believed a visitor's story after losing a drinking contest.|5x10
Is the Irishman who turned out to be Peter's real father.|5x10
# who|karen-griffin|Karen Griffin|Heavy Flo
Told a table of friends about an old stutter.|14x6
Won a friendly football game with a finishing move.|14x6
Was knocked into a coma by Meg, with a chair.|14x6
Has a stage name that sounds like a plumbing problem.|14x6
Is Peter's wrestling sister.|14x6
# who|carol-west|Carol West|Carol Pewterschmidt
Is the only one of three siblings without red hair.|
Was on a ninth honeymoon when the Griffins hid out in her Texas home.|5x15
Had a baby who was never seen again.|3x11
Has been married at least ten times.|9x15
Is Lois's sister, and married Quahog's mayor.|9x15
# who|patrick-pewterschmidt|Patrick Pewterschmidt|Fat Guy Strangler
Has been played by Robert Downey Jr.|4x17
Has a wife named Marian, whom nobody else can see.|4x17
Was let out by a hot dog eating champion who needed somebody to blame.|10x16
Saw something with Jackie Gleason as a boy and never got over it.|4x17
Is the brother Lois never knew she had.|4x17
# who|neil-goldman|Neil Goldman
Has a deep, velvety voice without a retainer.|2x19
Told a memorial bench to buy itself something in Hell.|16x4
Shares a name with one of the show's early writers.|
Printed one kiss on T-shirts for the whole school.|3x8
Is Mort's son, and has a crush on Meg that will not quit.|3x8
# who|connie-damico|Connie D'Amico|Connie
Was going to have the last name Resedes.|
Faked a death with a pig in a blonde wig.|18x10
Was dumped at a dance by a new student named Lando.|2x14
Took Chris on as a popularity project, and it worked too well.|7x13
Is the head cheerleader who makes Meg miserable.|8x11
# who|kevin-swanson|Kevin Swanson
Lived with a foster family for a while after winning a contest.|3x5
Ran into his father and undid a medical miracle.|3x5
Was Meg's first big crush, and she later dumped him.|17x6
Was said to have died in Iraq, in one flat sentence.|7x13
Walked back in at Thanksgiving, to the surprise of Joe and Bonnie.|10x6
# who|susie-swanson|Susie Swanson
Kicked Peter before ever meeting him.|3x7
Had a first birthday party ruined by a fight between Lois and Donna.|12x20
Has inner thoughts voiced by Patrick Stewart.|7x7
Beat up Stewie with a Barbie doll.|7x13
Is Joe and Bonnie's baby.|7x7
# who|jillian|Jillian|Jillian Russell;Jillian Wilcox;Jillian Russell-Wilcox
Went to work as a barista years later.|16x4
Went out with Mayor West after a breakup.|6x2
Was walked down the aisle by Peter, who was also the DJ.|7x14
Thought that the capital of Rhode Island was Rhode Island City.|5x5
Was Brian's sweet, clueless girlfriend, and married Derek.|7x14
# who|rupert|Rupert|Jerry Suarez
Once belonged to Chris, who used the name Skippy.|19x2
Was the subject of a manufacturer's recall.|11x18
Was sold by accident at a yard sale and ended up in Aspen.|5x9
Performed a wedding ceremony without saying a word.|5x7
Is Stewie's teddy bear.|16x11
# who|principal-shepherd|Principal Shepherd|John Shepherd;Shepherd
Keeps dolls in his apartment.|16x8
Has been divorced from Lorraine, Fiona, and Felicia.|16x8
Carried a leaking bag that made Brian suspect murder.|16x8
Expelled Chris for having the lowest scores in the building.|5x16
Runs Meg and Chris's high school.|2x14
# who|angela|Angela
Was the ring girl at Lois's title fight.|9x5
Had not been on a date in ten years.|8x14
Accepted coupons good for one rehire and one hug.|12x9
Had a cockfight held in the living room, because of a rumor about liking animals.|4x16
Was Peter's boss at the brewery, and was voiced by Carrie Fisher.|4x13
# who|horace|Horace
Lost a knife fight to his own mother.|3x4
Moved to Florida and had a bad time with an alligator.|3x4
Fell off a ladder, which brought Death to the bar.|5x18
Was pulled out of a fire by Peter, who was blind at the time.|4x3
Tended bar at the Drunken Clam before Jerome.|11x19
# who|opie|Opie
Was replaced for a while by a deaf woman named Stella.|10x11
Plays Santa at home and pretends to know nothing about it.|16x9
Speaks perfectly well when sober.|14x14
Has been employee of the month at least 20 times.|
Is the coworker at the brewery that nobody can understand.|4x13
# who|fouad|Fouad
Plays a prison officer in the first Star Wars special.|6x1
Was drawn with a beard at first.|5x7
Once traded bodies with an ostrich.|16x17
Got credit from Peter for explaining sarcasm.|5x7
Works at the brewery and laughs loudly while explaining every joke.|5x7
# who|carl|Carl
Cannot read, and hid it while serving on a jury.|11x16
Sounds just like Bob Belcher.|14x3
Gave Peter free gas to stay out of court.|7x4
Fired Meg and kept Chris.|6x2
Manages the Mini-Mart and will talk your ear off about movies.|9x10
# who|jake-tucker|Jake Tucker
Plays piano, and tried out for church organist.|5x15
Got 200 hours of community service after being framed by a dog and a baby.|4x1
Briefly looked normal after a swim in toxic waste.|5x17
Took in the Evil Monkey when Chris was done with him.|8x5
Is the news anchor's son with the upside-down face.|3x14
# who|jasper|Jasper
Taught dance at Club Med.|3x2
Sang "Hot Hot Hot" for a crowd.|3x1
Was once brought home to be the Griffins' new dog.|2x18
Lent out an apartment in Los Angeles.|3x2
Is Brian's cousin, who married Ricardo in the Griffins' backyard.|4x25
# who|bertram|Bertram
Was in a dogfight before being born.|3x11
Was born to a gym teacher after a mix-up.|4x22
Went back in time to get rid of Leonardo da Vinci.|9x16
Went to war over a playground, and lost.|4x22
Is Stewie's evil half brother with the same kind of head.|4x22
# who|vinny|Vinny
Claims to be one-sixteenth cat.|12x6
Turned up later in a children's music act.|15x1
Came from a pet shop.|12x6
Helped to undo his own adoption, and knew it.|12x8
Is the dog the Griffins got after Brian was killed.|12x6
# who|new-brian|New Brian
Sang "Summer Nights" with Lois.|7x5
Played the flute every morning.|7x5
Tutored Chris and wrote Peter a song.|7x5
Was polite, helpful, and gone by the end of the episode.|7x5
Made a very familiar dog move out, then upset Stewie over Rupert.|7x5
# who|nate-griffin|Nate Griffin
Gave Peter advice from a bathroom mirror.|3x14
Founded the Department of Motor Vehicles out of spite.|4x27
Turned up in the records at the library.|3x14
Eloped with a Pewterschmidt daughter.|4x27
Is the ancestor whose story got Peter reparations from Carter.|3x14
# who|buzz-killington|Buzz Killington
Holds third place on Quahog's comedy leaderboard.|23x4
Tried out to take Joe's place in the group.|6x3
Was a guest star's favorite cutaway in the episode.|5x5
Brings inkblots to a drinking party.|5x5
Is the Victorian gentleman who ends all fun.|5x5
# who|pearl-burton|Pearl Burton
Sang at Carnegie Hall and got requests for commercials.|3x17
Hid indoors for decades.|3x17
Saw a whole life in a virtual reality helmet.|3x17
Went outside at last and was hit by a truck.|3x17
Is the old jingle singer Brian fell for during community service.|3x17
# who|mayor-west|Mayor West|Adam West;Mayor Adam West
Stores a board game, a life raft, and a magazine in his stomach.|
Had graves sealed with cement, just in case.|4x21
Turned out to be a KGB sleeper agent.|8x3
Spent $100,000 hunting for whoever was stealing his water.|2x19
Ran Quahog for years, and shared a name with the man who voiced him.|17x20
# who|evil-monkey|Evil Monkey|The Evil Monkey
Spent some time as a Jehovah's Witness.|5x17
Shakes because of a copper deficiency.|8x5
Lost his wife, his job, and his home, in that order.|8x5
Has a counterpart in Iraq.|5x4
Lived in Chris's closet and pointed at him.|8x5
# who|consuela|Consuela
Once worked for Superman.|6x5
Helped Mexico beat Canada at curling.|11x17
Has a husband named Juan and a son named Rodrigo.|11x12
Tried to keep Stewie and call him Ernesto.|10x4
Is the maid who always needs more Lemon Pledge.|6x3
# who|death|Death|The Grim Reaper;Grim Reaper
Dated a pet store clerk named Amy.|3x6
Opens bottles with an eye socket.|2x20
Sprained an ankle and spent some time on the Griffins' couch.|2x6
Took Peter back to 1984.|5x18
Lives with his mother, and comes to collect the dead.|2x6
# who|giant-chicken|Ernie the Giant Chicken|Giant Chicken;Ernie
Is on friendly terms with Lois.|16x4
Has a son named Nugget who dated Meg.|23x5
Once argued over a dinner check, after everybody had made up.|5x16
Handed over an expired coupon and started something big.|2x3
Has wrecked half the town in fistfights with Peter, feathers and all.|4x3
# who|james-woods|James Woods
Turned Brian's serious TV drama into a sitcom with a chimp.|8x15
Was brought back to life at a Hollywood hospital.|10x13
Stole Peter's identity.|6x9
Can be caught, twice, with a trail of candy.|4x11
Is the actor who had Quahog's high school named after him.|17x20
# who|jesus|Jesus
Is shorter than people expect.|5x1
Drives a Cadillac Escalade.|4x3
Spent a birthday out with Peter and the guys.|13x6
Reminded the Griffins that he is Jewish.|8x2
Was found working at a record store, and is usually known for the New Testament.|7x2
# who|greased-up-deaf-guy|Greased-up Deaf Guy
Says he used to be a lawyer.|4x1
Lost a suit in a truck explosion on the way to a meeting.|11x4
Closed the show's comeback episode by saying it was good to be back.|4x1
Was first a contest at the toy factory picnic.|3x1
Is very slippery, and nobody has ever caught him.|3x1
# who|ida-davis|Ida Davis
Grew up in Football, Texas.|17x13
Wrote on hotel stationery that later helped Mayor West's case.|11x16
Has Crohn's disease.|16x19
Is a decorated Navy veteran and pilot.|8x18
Is Quagmire's parent, and once spent a night with Brian.|8x18
# who|brenda-quagmire|Brenda Quagmire
Shows up among the dead in a coma dream, though still alive.|18x17
Woke somebody from a coma-like state with a nursery rhyme.|10x3
Sat through an intervention on Spooner Street.|10x3
Was engaged to Jeff.|10x3
Is Quagmire's younger sister.|10x3
# who|muriel-goldman|Muriel Goldman
Has a gravestone that says 1968 to 2010.|16x17
Met her husband through a dating service.|3x8
Liked to play a Hotel California record over old movies.|3x19
Knew exactly how to overcharge customers.|10x15
Was Mort's wife, and never left James Woods's mansion.|9x1
# who|cleveland-jr|Cleveland Jr.|Cleveland Junior;Cleveland Brown Jr.
Was shot by mistake while climbing in a window of his own house.|14x9
Accepted an apology, then took it back in private with a laugh.|14x9
Was called a secret agent in a spinoff episode.|
Was a golf prodigy when Peter became his coach.|2x21
Came back from Virginia much bigger and calmer, and is Loretta's son.|
# who|dylan-flannigan|Dylan Flannigan|Dylan
Once scared off the Evil Monkey.|6x11
Starred in a Disney Channel show called Parent Boppers.|12x11
Got a writer hired, then watched him get fired.|12x11
Was raised by his mother, Tracy.|6x11
Is Brian's human son.|6x11
# who|kool-aid-man|Kool-Aid Man
Has a girlfriend who is a bottle of chocolate drink.|11x12
Was tricked and broken by an evil clone.|9x12
Had a car crash through his own living room.|4x24
Missed his big cue in 1999 because of two time travelers.|10x5
Comes through the wall whenever people say "Oh no!"|6x4
# who|wild-west|Wild West|Mayor Wild West
Makes peace with a basket of baby mustaches.|19x7
Carves his own nativity scenes.|20x10
Saved a librarian from a burning library.|19x7
Has an outlaw father and an annual Father's Day standoff.|21x12
Is the cowboy who became mayor after his cousin Adam.|19x7
# who|vern-and-johnny|Vern and Johnny
Were ghosts in two different places.|6x9
Played the local talent show.|4x23
Were retired by the writers for being used too often.|
Were shot by Stewie, who promised they would not be back.|5x4
Are the old vaudeville singer and the pianist who never talks.|4x3
# who|penelope|Penelope
Kept a room full of weapons that needed dusting.|10x19
Used taffy and superglue on a playground bully.|10x19
Finished off her own mother.|10x19
Told Stewie to kill Brian.|10x19
Is the evil little girl Stewie met and fell for.|10x19
# who|jonathan-weed|Mr. Weed|Jonathan Weed;Weed
Had a grandfather who arrived in America as a Bermudagrass.|3x9
Kept a broken piece of a famous statue and named it Eduardo.|1x1
Is a loyal Boston Red Sox fan.|3x3
Choked on a dinner roll at the Griffins' table.|3x9
Ran the Happy-Go-Lucky Toy Factory.|1x1
# who|donna-tubbs-brown|Donna Tubbs-Brown|Donna Tubbs;Donna Brown;Donna
Has worked for a high school principal in Stoolbend.|
Cut loose with Lois while the men were on a road trip.|10x8
Is still waiting for a real wedding gift from the neighbors.|8x19
Has two children named Roberta and Rallo.|
Is Cleveland's second wife.|
# who|rallo-tubbs|Rallo Tubbs|Rallo
Came to the premiere of Stewie's peanut butter commercial.|14x11
Plays a copilot in the third Star Wars special.|9x18
Was given the name Montclair.|
Answered Peter's remark about a drawing with a fat joke.|8x19
Is Cleveland's five-year-old stepson.|
# who|olivia-fuller|Olivia Fuller|Olivia
Hired a singing dog when the first one quit.|15x1
Left one playmate for another named Victor.|5x7
Sang "You Do" in a very successful duet.|3x18
Had a wedding in a playhouse and a very fiery divorce.|5x7
Is the toddler actress who was once married to Stewie.|5x7
# who|judge-blackman|The Judge|Judge Blackman;Dignified Q. Blackman;Judge
Has a soft spot for a magazine called Grape Soda Today.|6x8
Has a first name that means having self-respect.|16x14
Went after Peter in person when jury duty went badly.|8x16
Once sent Brian to do community service.|3x17
Sits on the bench for nearly every trial in Quahog.|1x1
# who|al-harrington|Al Harrington
Ran the auction when a castle-themed restaurant closed.|15x14
Was stuck with a load of plywood folk art after a lawsuit.|6x11
Does business off Route 2 in Weekapaug.|
Appeared as a hologram selling droids.|6x1
Sells wacky waving inflatable arm-flailing tube men.|4x29
# who|marguerite-pewterschmidt|Aunt Marguerite|Marguerite Pewterschmidt;Marguerite
Never made it through the Griffins' front door.|2x1
Left a will on video.|2x1
Once had Peter working as a towel boy.|
Lived in Newport and was very, very rich.|2x1
Is the aunt who left Lois a mansion called Cherrywood Manor.|2x1
# who|miss-tammy|Miss Tammy
Said that a measles outbreak was going around.|15x6
Gave out a move from the green room to the purple room.|13x9
Bought cigarettes from a man on Craigslist during class.|13x17
Put Lois to work as a classroom aide for a week.|13x17
Is Stewie's preschool teacher, voiced by Rachael MacFarlane.|13x9
# who|jess-schlotz|Jess Schlotz|Jess
Had a mother named Helen and a lot of cats.|17x1
Choked on nachos, then got better.|17x1
Had a bucket list and some help with it.|17x1
Got good news from a doctor right after the vows.|17x1
Is the woman Brian married because she was dying.|17x1
# who|james-bottomtooth|Bottomtooth|James Bottomtooth;James William Bottomtooth III
Caught a bag of marijuana without using his hands.|7x12
Sat in on Quagmire's class about picking up women.|9x14
Sang "Amazing Grace" when asked to sign a petition.|4x25
Worked at The New Yorker with Brian.|4x15
Has an enormous lower jaw and cannot be understood.|4x15
# who|santos-and-pasquel|Santos and Pasquel
Once saved Joe's life.|4x5
Include one man who used to be a cardiologist.|
Were not allowed to babysit Stewie, on his orders.|4x8
Swam away when their boss could no longer pay them.|4x12
Were the two Portuguese men on Peter's fishing boat.|
# who|bert-and-sheila|Bert and Sheila|Sheila and Bert
Got the job because of a song called "Ebony and Ivory."|17x9
Suggested going by Beila and Shurt.|17x9
Made Peter a mascot after seeing him with a beer in a restroom.|17x9
Took over when Angela died.|17x9
Are the married brewery bosses who trade off word by word.|17x9
# who|preston-lloyd|Preston Lloyd
Spent a trip to New Jersey visiting the four Monopoly railroads.|20x20
Banned birthday parties at the office.|20x8
Fired Peter over an underground party.|20x8
Finally tried the product, and hated it.|20x20
Is the strict brewery boss who came after Bert and Sheila.|20x8
# who|stella|Stella
Got six weeks off after a cat died.|21x16
Missed a trip to Chicago because of the Deaf Games.|12x17
Is the reason Peter started smoking.|12x15
Filled in at the brewery for Opie.|10x11
Is Peter's coworker who reads lips.|10x11
# who|lana-lockhart|Mrs. Lockhart|Lana Lockhart;Lockhart
Was voiced by Drew Barrymore, years after she played somebody else.|4x2
Was last seen at a motel, and not alone.|4x2
Thought a divorce was too much trouble.|4x2
Put a bear in the oatmeal.|4x2
Is the English teacher who asked Chris to kill her husband.|4x2
# who|derek-wilcox|Derek Wilcox|Derek
Speaks French and Mandarin.|7x14
Can catch three falling wine glasses at once.|7x14
Has a photo that convinced Peter he was a god.|9x1
Got a phone signal on a balcony, for all the good it did.|9x1
Married Brian's old girlfriend Jillian.|7x14
# who|chip-griffin|Chip Griffin|Chip
Ended up as the kid on The Middle.|12x2
Nearly became lunch for a dingo.|12x2
Left town by balloon.|12x2
Set Peter's broken leg and dragged him up the stairs.|12x2
Is the twin who was found in Peter's neck.|12x2
# who|big-fat-paulie|Big Fat Paulie|Paulie
Has a grave that turns up in the family's movie.|
Was shot before he could make an important phone call.|2x16
Wanted to spend every minute with Peter.|2x16
Was the price of a favor from the mob.|2x16
Put a hit out on Lois by mistake.|2x16
# who|principessa|Principessa
Cured a terrible case of hiccups.|20x15
Came with exact written care instructions for Lois.|11x5
Was the target of a hit that Brian paid for in Las Vegas.|11x21
Made Brian jealous enough to act like a cat.|11x5
Is Quagmire's Persian cat.|11x5
# who|nigel-pinchley|Nigel Pinchley
Was hanged back home for insurance fraud.|3x4
Went after Lois.|3x4
Had a daughter named Eliza, who got lessons from Stewie.|3x4
Burned down a bar for five million dollars.|3x4
Is the Englishman who bought the Drunken Clam.|3x4
# who|jeffrey|Jeffrey
Crossed to Block Island by sailboard.|12x1
Lost a hat in Bermuda and went in after it.|23x13
Has a daughter named Liza Judy Barbra.|22x1
Was a groom at a wedding that was supposed to be Meg's.|19x6
Is married to Bruce.|19x6
# who|elle-hitler|Elle Hitler
Started out under the name Joanna.|4x26
Was Quagmire's secret girlfriend for a while.|23x9
Lost an election to a cowboy.|19x7
Was rescued from a burning workplace.|19x7
Is the town librarian who swears there is no relation.|19x7
# who|holden-caulfield|The Phony Guy|Holden Caulfield;Phony Guy;Big fat phony guy
Plays Admiral Ozzel in the second Star Wars special.|8x20
Joined a crowd arguing about a statue.|19x8
Pulled into a fight over a mall Santa's beard.|18x9
First went after Peter for a fake keyboard solo.|3x8
Yells that people are big fat phonies.|3x8
# who|eddie-the-ostrich|Eddie the Ostrich|Live Studio Ostrich;Eddie;Ostrich
Rides on Jabba the Hutt's barge in a parody.|9x18
Did not laugh at Peter's joke, which hurt.|23x2
Traded bodies with Fouad.|16x17
Was the entire audience for Two and a Half Men.|7x7
Is the one-bird studio audience.|7x7
# who|barbershop-quartet|The Barbershop Quartet|Barbershop Quartet
Became bees in a Disney version of Quahog.|8x1
Can be seen walking backward during a time machine accident.|11x4
Brought up some old charges from the toy factory.|4x22
Helped explain a vasectomy to Peter.|4x22
Deliver bad news in four-part harmony.|4x5
# who|pawtucket-pat|Pawtucket Pat
Never put in a wheelchair ramp, so Joe missed the tour.|2x20
Shares a name with a man on a statue, and nobody explains it.|19x8
Has a staff of small workers who sing.|2x20
Hid silver scrolls in bottles.|2x20
Owned the brewery and ran it like a candy factory.|2x20
# who|brooke-roberts|Brooke|Brooke Roberts
Was named after an assistant on the writing staff.|4x7
Loves jazz, especially John Coltrane.|4x7
Was embarrassed at dinner by Chris and his pimple.|4x7
Threw a phone machine at Brian.|4x7
Is the Bachelorette who gave Brian the last rose.|4x7
# who|doug-the-pimple|Doug the Pimple|Doug
Wrote about John Mayer on a wall, with some help.|4x7
Sent a burning bag to the Swansons' porch.|4x7
Destroyed the pharmacy's supply of skin cream.|4x7
Lost a standoff to a shot of cortisone.|4x7
Was a talking zit on Chris's face.|4x7
# who|cecil-pritchfield|Dr. Pritchfield|Cecil Pritchfield;Pritchfield
Was orphaned in Britain during World War II.|16x12
Had a vacation photo that gave away his marriage.|16x12
Heard no British accent at all.|16x12
Learned Stewie's biggest secret and took it to the grave.|16x12
Is the school psychologist voiced by Ian McKellen.|16x12
# who|griffin-peterson|Griffin Peterson
Married a woman who looks like Meg, but not for love.|7x16
Settled a royal feud with a talent show.|7x16
Was engaged to Lady Redbush.|7x16
Was put on a ship to America by a jealous king.|7x16
Founded Quahog, and looks just like Peter.|7x16
# who|max-weinstein|Max Weinstein
Got back money that had been spent on volcano insurance.|3x22
Came back seasons later for a Passover story.|8x2
Had a car that broke down in exactly the right place.|3x22
Took the Griffins to a synagogue.|3x22
Is the accountant who gave Peter ideas about Chris's future.|3x22
# who|billy-finn|Billy Finn
Was voiced by Ricky Gervais.|10x14
Paid for a longer stay with a second hood ornament.|10x14
Got back together with an ex-wife, with Peter's help.|10x14
Sang a cowboy song with the show's other animals.|19x7
Is the dolphin who moved in with the Griffins.|10x14
# who|stryker-foxx|Stryker Foxx
Took Peter out in a wingsuit.|16x2
Had a ringtone of his own, "Pump Up the Jam."|16x2
Met Peter after a fall in a women's restroom.|16x2
Died doing a stunt that Peter later did by accident.|16x2
Is the paramedic Peter dropped his friends for.|16x2
# who|pouncy|Pouncy
Got in through a hole left by a renovation show.|19x19
Got to set up a cutaway.|19x19
Did a number with Meg at the school talent show.|19x19
Lost a plan because Quagmire volunteered.|19x19
Is the stray who tried to turn Meg into a cat lady.|19x19
# town|clam|The Drunken Clam|Drunken Clam;The Clam
God burned it down once with a lightning bolt.|4x3
It was a stuffy British pub for a while.|3x4
A drunk Stewie drove a car into it.|4x28
Horace ran it, and then Jerome did.|11x19
The guys have a regular booth and a beer here.|
# town|brewery|Pawtucket Brewery|The brewery;Pawtucket Patriot Brewery
Lois once took over a shift here after an accident with a firecracker.|5x5
Angela ran it until a married couple took over.|17x9
Silver scrolls once got people a tour.|2x20
Opie keeps getting promoted here.|4x13
Peter has worked here since season 4, and the product is beer.|4x13
# town|toy|Happy-Go-Lucky Toy Factory|The toy factory;Toy factory
A tobacco company bought it and put Peter in charge.|3x3
Its picnic had a contest to catch a slippery man.|3x1
It was torn down because of a videotaped will.|3x9
A joke told here got Peter sent to a women's retreat.|2x8
Peter worked here for Mr. Weed.|1x1
# town|pharmacy|Goldman's Pharmacy|The pharmacy;Goldman Pharmacy
A talking pimple had it broken into.|4x7
The Griffins once ran up a bill of $34,000 here.|4x8
Three men burned it down for the insurance money.|10x15
Muriel used to handle the prices.|10x15
Mort runs it.|
# town|burger|McBurgertown
Stewie got a job here and lost it for stealing food.|7x4
Peter once ordered 6,000 chicken fajitas at the drive-through.|1x1
Peter saved the owner from a fire.|6x8
Peter and a talking cow escaped from its plant.|6x8
Thirty burgers here gave Peter a stroke.|6x8
# town|superstore|Superstore USA
It had air conditioning, which was enough to win Peter over.|5x3
It drained the whole town's power.|5x3
Meg and Peter both got jobs here.|5x3
It put Cleveland's deli out of business.|5x3
Brian and Stewie drove a tank through it.|5x3
# town|cheesie|Cheesie Charlie's
It turned up again 14 seasons after its big scene.|15x1
Peter made up a wild story about why he left.|1x3
It spoofs a real pizza chain with a mouse.|1x3
It lost a reservation, or Peter did.|1x3
Stewie's first birthday party was supposed to be here.|1x3
# town|minimart|Quahog Mini-Mart|Mini-Mart;The Mini-Mart
Chris saw a robbery here and had to leave town.|3x12
Peter and an employee were held hostage here, and Joe went in alone.|15x15
The guys found a Russian copy of Rocky IV in a bin here.|16x7
Meg was fired from it and Chris was not.|6x2
Carl works the counter.|11x16
# town|mansion|The Pewterschmidt mansion|Pewterschmidt mansion;Carter's mansion
A vault here has a lock that asks a question.|7x7
Something from Star Wars lives in a pit below it.|4x24
A greyhound here caused a custody fight.|3x13
Lois grew up here.|
It belongs to Carter and Barbara.|
# town|records|The record store|Record store
In Utero and The Dark Side of the Moon both came up here.|7x2
Peter came looking for one old song.|7x2
The song he wanted was by the Trashmen.|7x2
The clerk was trying to live a quiet life.|7x2
Peter found Jesus here, working the counter.|7x2
# town|retire|The retirement home|Retirement home;Nursing home
Meg did community service at one of these.|14x16
Carter came for one day and stayed for half a year.|10x9
Peter swears he will never end up here.|10x9
Peter's mother moved in.|10x9
It is where older people in Quahog go to live.|10x9
# town|school|The high school|High school;James Woods High;Adam West High;James Woods Regional High
Peter became the most popular student here for a while.|2x14
Brian got into a fight over what to call it.|4x11
Toads were a big problem here once.|2x14
It changed its name in season 17.|17x20
Principal Shepherd runs it, and Meg is not happy here.|2x14
# gag|Cool Whip|Cool Whip|The Cool Whip gag
It worked with the word "wheat" on Patrick Stewart.|7x11
It once worked with the word "ruined."|7x1
It got into a Little Red Riding Hood story.|12x10
It started with a question about pie.|5x8
Stewie says an extra "h," and Brian cannot stand it.|5x8
# gag|Surfin' Bird|Surfin' Bird|The bird;Bird is the word;The bird is the word
Peter turned it into a ballad once.|9x3
It got Peter out of jury duty.|8x16
It got Peter hit with a bag of nickels.|15x4
With no memory, Peter heard it as if for the first time.|8x10
Everybody has heard about it, thanks to a record by the Trashmen.|7x2
# gag|Road House|Road House
Homer Simpson stole it from Peter.|13x1
It became "Toast House" once.|12x21
Peter's British double says "Row House."|10x22
It comes from a Patrick Swayze movie.|8x4
Peter kicks something and says the title.|8x4
# gag|Conway Twitty|Conway Twitty
God asked Peter to stop doing this one.|12x13
A helmet from Star Wars was added once.|9x18
Quagmire said he would not miss this gag.|8x2
Peter used it to distract an angry Lois.|7x9
The show cuts to a real country singer performing.|5x13
# gag|Cleveland's bathtub|Cleveland's bathtub|The bathtub gag;Bathtub
A giraffe set it off once.|5x8
Dan Aykroyd set it off with a missile.|8x3
It ran backward with Peter as a human cannonball.|11x4
R2-D2 had a turn at it.|8x20
A house loses its front wall, and out slides a man in a tub.|5x3
# gag|Peter hurts his knee|Peter hurts his knee|Peter's knee;Knee
A giant walking tank did it once.|8x20
It was put into a spoof of the A-Team opening.|4x15
Lois had a turn at it.|7x10
It began on the way home with a winning scroll.|2x20
Somebody falls, holds on, and hisses in pain for far too long.|2x20
# gag|"Giggity"|"Giggity"|Giggity;Giggity goo
A court reporter had to be corrected about the spelling.|20x13
It was mistaken for the hiccups once.|20x15
A new relationship made it against the rules.|23x9
It was the first clue in finding a long-lost daughter.|17x15
It is Quagmire's favorite thing to say.|2x12
# gag|"Road to" trips|"Road to" trips|Road to;Road trips;The Road to episodes
One of these won a real Emmy for sound mixing.|9x7
One of these went to the multiverse.|8x1
One of these was about getting a teddy bear back.|5x9
The first one went to Rhode Island.|2x13
Brian and Stewie travel and sing, like Bing Crosby and Bob Hope.|2x13
# gag|Wilhelm scream|Wilhelm scream|The Wilhelm scream
It was used when a news helicopter hit a water-skier.|8x11
A stormtrooper does it when a wall blows.|6x1
It was in a pirate duel.|6x12
It came from old movies.|4x1
It is a famous stock sound of somebody yelling.|4x1
# gag|"Shut up, Meg"|"Shut up, Meg"|Shut up Meg
It came up in a phone call in Russian.|8x3
Being trapped behind a tiny window did not stop it.|9x11
Peter yelled it from the bleachers at a basketball game.|21x14
It goes back to how Peter's own sister treated him.|14x6
It is what the family says when the oldest child talks.|8x20
# ep|1x1|Death Has a Shadow
Somebody pours money out over a sports event.
A decimal point is in the wrong place.
A baby helps change a judge's mind.
Peter lands in court over a welfare check for $150,000.
It is the very first episode.
# ep|1x5|A Hero Sits Next Door
A robbery turns a jealous man into a hostage.
A company softball team needs a ringer.
Somebody new has just moved to Spooner Street.
Peter finds out that his star player uses a wheelchair.
Joe Swanson is seen for the first time.
# ep|1x7|Brian: Portrait of a Dog|Portrait of a Dog
It happens during a heat wave.
A dog show goes badly.
A speech flops, so $20 per councilman has to do.
Somebody is sentenced to death for not being a person.
Brian walks out on the Griffins in season 1.
# ep|2x1|Peter, Peter, Caviar Eater
Photos of an old brothel save the day.
Somebody bids $100 million that he does not have.
Lois inherits something from an aunt.
The Griffins move to Newport.
The title plays on a nursery rhyme about a pumpkin eater.
# ep|2x3|Da Boom
The warning comes from a man in a chicken suit.
The Griffins go looking for a Twinkie factory.
A baby grows tentacles.
Peter founds a town called New Quahog.
Y2K really does end the world, or so it seems.
# ep|2x6|Death Is a Bitch
It starts with a form and a hospital bill.
An ankle injury changes everything.
Nobody on Earth can die for a while.
Peter does somebody else's job in a black robe.
The Grim Reaper stays with the Griffins.
# ep|2x14|Let's Go to the Hop
Toads are the problem.
Connie D'Amico gets a date that Meg wanted.
A cool new student arrives at school.
The new student is a lot older than he says.
Peter goes undercover as Lando Griffin.
# ep|2x18|E. Peterbus Unum
Something is missing from a map.
A swimming pool gets a new name and a new owner.
The U.S. military surrounds a house.
Joe's pool becomes Joehio.
Peter starts his own country, Petoria.
# ep|2x20|Wasted Talent
A piano lesson needs a lot of beer.
Lois wants to beat a rival at a talent show.
There is a prize hidden in some bottles.
Peter tours Pawtucket Pat's brewery.
Peter turns out to play piano well, but only when drunk.
# ep|3x4|One If by Clam, Two If by Sea
A little girl gets speech lessons.
The guys go to jail for something they did not do.
Lois gets a confession.
An insurance plan burns down a bar.
An Englishman turns the Drunken Clam into a pub.
# ep|3x9|Mr. Saturday Knight
A dinner roll changes a lot of lives.
A man meets his boyhood hero and has to fight him.
There is a very odd video will.
Peter loses his job at the toy factory for good.
Peter takes up jousting.
# ep|3x22|When You Wish Upon a Weinstein
Volcano insurance was a bad buy.
A car breaks down right after a prayer.
A mother races to a ceremony to stop it.
Peter has a plan to make Chris successful.
An accountant named Max helps the Griffins.
# ep|4x1|North by North Quahog
A second honeymoon needs a better hotel room.
Jake Tucker is framed.
Somebody pretends to be Mel Gibson.
There is a chase across Mount Rushmore.
It is the episode that brought the show back in season 4.
# ep|4x6|Petarded
Peter insists on taking a test.
Somebody uses a diagnosis as an excuse for everything.
There is an accident with Lois in the kitchen.
The state takes Meg, Chris, and Stewie away.
Peter wants to prove he is a genius and finds out otherwise.
# ep|4x12|Perfect Castaway
The Hummer dealership has a new salesman.
A fishing trip goes wrong in a storm.
Quagmire, Joe, and Cleveland are gone for months too.
Lois has to pick between two husbands.
Peter comes home from a desert island and finds Lois married to Brian.
# ep|4x14|PTV
An awards show has a wardrobe problem.
A new TV station opens on Spooner Street.
The government starts censoring real life.
The Griffins go to Congress about it.
Peter fights the FCC.
# ep|4x18|The Father, the Son, and the Holy Fonz
Holy water makes a baby sick.
Stewie has to live in a bubble.
Peter shops around for something to believe in.
Francis and Brian team up to stop it.
Peter starts a church about a character from Happy Days.
# ep|5x3|Hell Comes to Quahog
Meg does not get the car she was promised.
The town keeps losing power.
Small shops start to close.
Peter buys a tank.
Superstore USA opens in town.
# ep|5x18|Meet the Quagmires
A missed movie causes a lot of trouble.
Peter comes home to a wife named Molly Ringwald.
Death does somebody a favor.
A night in 1984 changes the present.
Lois ends up married to Glenn.
# ep|6x1|Blue Harvest
It starts with a blackout.
Chris is a farm boy.
Brian does not get to talk much, because he is Chewbacca.
Stewie is a very small Darth Vader.
It is the first of the three Star Wars specials.
# ep|6x4|Stewie Kills Lois
A dare from Brian goes too far.
A cruise ship is the scene of the crime.
Peter is put on trial.
Somebody comes back in the middle of a trial.
The title names a baby and what he did to his mother.
# ep|6x6|Padre de Familia
Carter gets a new worker on the grounds.
Peter gets very, very patriotic.
He starts a group and then learns he belongs on the other side.
A mother forgot some paperwork.
Peter finds out that he was born in Mexico.
# ep|7x2|I Dream of Jesus
A record gets smashed in secret.
A store clerk has a famous name.
Sudden fame ends with an arrest.
Somebody comes back, in a way that Christians have waited for.
Peter cannot stop playing Surfin' Bird.
# ep|7x3|Road to Germany
Somebody needed a bathroom.
A pharmacist goes to a family wedding by accident.
Uranium is needed for the ride home.
Stewie poses as Hitler.
Brian, Stewie, and Mort are stuck in 1939.
# ep|7x5|The Man with Two Brians
There is a flute at breakfast.
Somebody moves in with Cleveland and then with Quagmire.
Peter is worried that a friend is getting old.
Rupert is insulted, and it does not go unpunished.
The Griffins get a second dog with a very familiar name.
`;

// True statements for "Two truths and a lie," in our own words. "# who|slug" or "# ep|code", then statement|episode it comes from (who only, blank if the files name none).
const TRUTHS_RAW = String.raw`
# who|peter
Was born in Mexico.|6x6
Plays piano beautifully, but only while drunk.|2x20
Once got a kidney from a doctor.|9x8
# who|lois
Made an Olympic diving team.|4x28
Learned Klingon.|18x12
Has a black belt.|3x7
# who|chris
Turned down fame as an artist in New York City.|2x11
Got married in South America.|4x13
Once took orders from a talking pimple.|4x7
# who|meg
Cannot taste salt.|1x5
Has gone to prison for hiding an escaped convict.|8x11
Is good at bowling.|18x18
# who|stewie
Set off the Big Bang.|9x16
Dreams of driving race cars.|8x9
Is related to Leonardo da Vinci.|9x16
# who|brian
Was born on a farm in Texas.|2x13
Went to Brown University.|4x15
Once directed adult films in Los Angeles.|3x2
# who|quagmire
Has been bald for years.|11x3
Has taken three improv classes.|8x3
Owned a cat named James.|7x12
# who|cleveland
Used to be an auctioneer.|4x3
Was once a talented minor-league baseball player.|3x6
Has worked as a therapist.|13x13
# who|joe
Has a glass eye.|10x1
Was an octopus in a past life.|7x16
Once blamed an injury on the Grinch.|1x5
# who|bonnie
Was pregnant for 116 episodes.|7x7
Went to Paris hoping to have an affair.|9x17
Picked a house that was tilting toward a cliff.|13x4
# who|mort
Ran a record label in the 1970s.|12x7
Bowled a perfect game.|4x3
Flew away from a mob on a menorah.|11x2
# who|carter
Keeps a Rancor in a pit.|4x24
Has owned CNN twice.|3x13
Calls a grandmother in Brazil every Christmas.|16x9
# who|barbara
Was once engaged to a man named Roginald.|9x3
Married Ted Turner for a while.|4x24
Grew up in Weekapaug, Rhode Island.|18x3
# who|herbert
Belongs to the Skull and Bones society.|
Was a prisoner of war in Germany.|9x11
Fought off a man-eating tree.|4x26
# who|tom-tucker
Played Michael Myers in a Halloween movie.|10x13
Has a twin brother named Tim.|17x11
Went out with Peter's mother.|5x2
# who|diane-simmons
Had a daytime talk show.|2x12
Changed a last name from Seidelman.|2x7
Killed people at a mansion and framed a coworker.|9x1
# who|joyce-kinney
Once read the news from bed.|11x16
Went to high school with Lois.|9x9
Hosts a show called The Flow.|16x4
# who|tricia-takanawa
Had an affair with Carter.|15x8
Lost all control after meeting David Bowie.|4x28
Was eaten by two coworkers after Y2K.|2x3
# who|ollie-williams
Punched Peter and broke his camera.|8x14
Traded bodies with a coworker.|16x17
Stopped speaking in full sentences because of drinking.|9x10
# who|hartman
Created a giant chicken by accident.|9x8
Lost a cell phone inside a patient.|14x8
Has a brother in prison.|10x18
# who|seamus
Tried out to be a church organist.|5x15
Keeps a map of Middle-earth in one arm.|5x1
Has a son named Woody.|18x9
# who|bruce
Has a pet rabbit named Steven.|8x19
Nearly married Meg.|19x6
Defended Peter at a murder trial.|6x4
# who|jerome
Won a bronze medal in track and field.|19x20
Has a deep voice that helium cannot change.|17x9
Has a brother named Lacrosse.|11x19
# who|francis
Went to work for the Pope.|2x2
Came back once as a ghost.|8x2
Died at Meg's birthday party.|5x10
# who|thelma
Was buried with a cat named Mittens.|12x12
Went to Las Vegas and gambled far too much.|2x2
Had a fling in Ireland.|5x10
# who|karen-griffin
Wrestles for a living.|14x6
Was put in a coma by Meg.|14x6
Bullied Peter as a child.|14x6
# who|carol-west
Has been married at least ten times.|9x15
Once hid the Griffins in Texas.|5x15
Told Brian that he should run for mayor.|17x20
# who|patrick-pewterschmidt
Has an imaginary wife named Marian.|4x17
Spent about 30 years as a family secret.|4x17
Was blamed for murders at a fat camp.|10x16
# who|neil-goldman
Sounds very smooth without a retainer.|2x19
Printed a kiss on T-shirts.|3x8
Went out with a girl named Cicillia.|4x8
# who|connie-damico
Faked a death with a pig in a wig.|18x10
Tried to make Chris popular, and it worked.|7x13
Was dumped by Peter at a school dance.|2x14
# who|kevin-swanson
Faked a death in Iraq.|10x6
Lived with a foster family for a time.|3x5
Went on one real date with Meg.|17x6
# who|jillian
Thought Hitler was still alive.|5x5
Dated Mayor West.|6x2
Became a barista.|16x4
# who|rupert
Was once recalled by the manufacturer.|11x18
Used to be called Skippy.|19x2
Was sold at a yard sale.|5x9
# who|principal-shepherd
Has been divorced three times.|21x14
Keeps dolls at home.|16x8
Stole food from the school cafeteria.|16x8
# who|angela
Was a ring girl at a boxing match.|9x5
Went ten years without a date.|8x14
Once had a cockfight in the living room.|4x16
# who|horace
Lost a knife fight to a parent.|3x4
Moved to Florida after a hurricane.|3x4
Was killed by a ball at a game.|11x19
# who|opie
Plays Santa for the kids at home.|16x9
Has been employee of the month at least 20 times.|
Lost a job for a while to a deaf woman named Stella.|10x11
# who|carl
Cannot read.|11x16
Gave Peter free gas to avoid a lawsuit.|7x4
Sounds exactly like Bob Belcher.|14x3
# who|jake-tucker
Plays piano.|5x15
Did 200 hours of community service.|4x1
Shares a closet with the Evil Monkey.|8x5
# who|jasper
Taught dance at Club Med.|3x2
Was married in the Griffins' backyard.|4x25
Was once brought home as the family's new dog.|2x18
# who|bertram
Killed Leonardo da Vinci.|9x16
Lost a war over a playground.|4x22
Fought in a battle before being born.|3x11
# who|vinny
Claims to be one-sixteenth cat.|12x6
Was bought at a pet shop.|12x6
Later joined a children's music act.|15x1
# who|new-brian
Played the flute every morning.|7x5
Sang a duet from Grease with Lois.|7x5
Tutored Chris.|7x5
# who|mayor-west
Turned out to be a KGB sleeper agent.|8x3
Keeps a life raft inside a stomach.|
Spent $100,000 looking for a water thief.|2x19
# who|evil-monkey
Was once a Jehovah's Witness.|5x17
Does not get enough copper.|8x5
Found a wife with somebody else.|3x15
# who|consuela
Worked for Superman.|6x5
Is good at curling.|11x17
Has a son in prison.|8x11
# who|death
Went out with a pet store clerk.|3x6
Uses an eye socket to open bottles.|2x20
Was reborn as a girl in China.|10x9
# who|giant-chicken
Is friendly with Lois.|16x4
Has a son named Nugget.|23x5
Started a feud over an expired coupon.|2x3
# who|james-woods
Stole Peter's identity.|6x9
Falls for a trail of candy every time.|6x9
Had a high school named after him.|17x20
# who|jesus
Drives a Cadillac Escalade.|4x3
Worked in a record store.|7x2
Is shorter than people expect.|5x1
# who|ida-davis
Grew up in Football, Texas.|17x13
Is a decorated Navy veteran.|8x18
Has Crohn's disease.|16x19
# who|kool-aid-man
Dated a bottle of chocolate drink.|11x12
Had a car come through the living room wall.|4x24
Was broken by a clone of Stewie.|9x12
# who|wild-west
Won an election after saving a librarian.|19x7
Carved a nativity scene.|20x10
Gave Peter a basket of baby mustaches.|19x7
# who|penelope
Used superglue in some taffy.|10x19
Wanted Stewie to kill Brian.|10x19
Lost a big fight and left with a kiss.|10x19
# who|jonathan-weed
Choked to death on a dinner roll.|3x9
Named a piece of a statue Eduardo.|1x1
Roots for the Boston Red Sox.|3x3
# who|olivia-fuller
Sang "You Do" in a duet with Stewie.|3x18
Left Stewie for a boy named Victor.|5x7
Hired a singing dog.|15x1
# who|judge-blackman
Has a soft spot for grape soda.|6x8
Told Brian that he had to be neutered.|3x13
Once took three children away from Peter.|4x6
# who|al-harrington
Sells inflatable tube men.|4x29
Had to get rid of a load of plywood folk art.|6x11
Ran an auction at a castle-themed restaurant.|15x14
# who|james-bottomtooth
Worked at The New Yorker.|4x15
Drinks brandy out of a lower jaw.|4x15
Caught a bag of marijuana without using hands.|7x12
# who|preston-lloyd
Banned birthday parties at work.|20x8
Loves trains.|20x20
Thinks Pawtucket ale tastes disgusting.|20x20
# who|stella
Reads lips.|10x11
Got six weeks off after losing a cat.|21x16
Skipped a trip to Chicago for the Deaf Games.|12x17
# who|chip-griffin
Left Quahog in a balloon.|12x2
Ended up on the sitcom The Middle.|12x2
Was found in Peter's neck.|12x2
# who|principessa
Cured the hiccups with a scratch.|20x15
Was the target of a hit planned in Las Vegas.|11x21
Came with exact care instructions.|11x5
# ep|1x1
Peter drops money on the Super Bowl from a blimp.
Peter gets a welfare check for $150,000.
Stewie changes a judge's mind.
# ep|1x2
Peter wears a cardboard TV frame.
Stewie builds a weather machine.
Peter crashes into the town's cable transmitter.
# ep|1x5
Joe helps Peter's team win a softball game.
Peter ends up as a hostage in a robbery.
A new neighbor moves in.
# ep|2x1
Peter bids $100 million.
The Griffins inherit a mansion.
Old photos prove that a mansion was a brothel.
# ep|2x3
Stewie turns into an octopus.
Peter founds New Quahog.
The Griffins search for a Twinkie factory.
# ep|2x6
Peter fakes his own death on a form.
Nobody on Earth can die for a while.
Peter fills in for the Grim Reaper.
# ep|2x14
Peter pretends to be a student named Lando.
Kids at school are licking toads.
Peter picks Connie D'Amico over Meg.
# ep|2x18
Peter starts a country called Petoria.
Joe's pool gets a new name.
The U.S. military surrounds the Griffins.
# ep|3x4
Lois charms a confession out of somebody.
Stewie teaches a girl proper English.
The Drunken Clam becomes a British pub.
# ep|3x9
Mr. Weed dies at the dinner table.
Peter takes up jousting.
The toy factory is torn down.
# ep|3x19
Brian and Stewie are glued together.
Peter dates Jennifer Love Hewitt.
Peter and Lois try living apart.
# ep|3x20
Stewie runs away to join Jolly Farm.
Peter and Lois go to a Kiss concert.
Lois turns out to know nothing about a famous band.
# ep|4x1
Peter pretends to be Mel Gibson.
There is a chase across Mount Rushmore.
Brian and Stewie frame Jake Tucker.
# ep|4x12
Peter is stuck on a desert island.
Lois marries Brian.
A storm ruins a fishing trip.
# ep|4x14
Peter starts his own TV station.
The government starts censoring real life.
The Griffins argue with Congress and win.
# ep|4x17
Lois meets a brother she never knew about.
Peter starts a movement for fat people.
Somebody is strangling overweight men.
# ep|4x18
Peter starts a church about the Fonz.
Stewie has to live in a bubble.
Stewie gets sick from holy water.
# ep|4x20
Peter plays football for the Patriots.
Stewie beats up Brian over a bet.
The Griffins move to London.
# ep|5x3
Peter buys a tank.
Superstore USA comes to town.
Brian and Stewie wreck a giant store.
# ep|5x9
Rupert is sold at a yard sale.
Stewie loses a ski race.
Brian and Stewie end up in Aspen.
# ep|5x18
Peter goes back to 1984 for a night.
Peter is married to Molly Ringwald.
Lois is married to Quagmire.
# ep|6x4
Lois goes missing on a cruise.
Peter is accused of murder.
Brian dares Stewie to go through with his threats.
# ep|6x8
Peter gets free burgers and has a stroke.
Peter escapes from a plant with a talking cow.
Peter's mustache gets him mistaken for a fireman.
# ep|7x2
Peter finds Jesus in a record store.
Brian and Stewie smash a record.
Peter plays one song until nobody can stand it.
# ep|7x3
Mort takes a time machine for a bathroom.
Stewie and Brian steal uranium.
Brian and Stewie are stuck in 1939.
# ep|7x5
Peter brings home a younger dog.
Brian moves out of the house.
Stewie gets rid of somebody who insulted Rupert.
# ep|8x5
Chris catches the Evil Monkey.
Stewie finds out that Miley Cyrus is a robot.
The Evil Monkey turns out to be a good friend.
# ep|8x17
Brian and Stewie are locked in a bank vault.
Stewie learns why Brian owns a gun.
Stewie tells Brian that he loves him.
# ep|11x1
The Griffins climb Mount Everest.
A family eats somebody to stay alive.
Lois's old boyfriend gets to the top first.
`;

// The sets. "target true true | owner false": the numbers count statements above, and the false one is true of its owner and not of the target.
const LIES_RAW = String.raw`
peter 1 2 | tom-tucker 1
peter 1 3 | quagmire 2
peter 2 3 | carl 1
lois 1 2 | bonnie 3
lois 1 3 | joyce-kinney 3
lois 2 3 | barbara 2
chris 1 2 | meg 1
chris 1 3 | jake-tucker 2
chris 2 3 | neil-goldman 3
meg 1 2 | lois 2
meg 1 3 | connie-damico 1
meg 2 3 | jillian 3
stewie 1 2 | penelope 1
stewie 2 3 | bertram 2
stewie 1 3 | new-brian 1
brian 1 2 | vinny 1
brian 1 3 | jasper 1
brian 2 3 | jerome 1
quagmire 1 2 | joe 2
quagmire 1 3 | cleveland 2
quagmire 2 3 | jerome 1
cleveland 1 2 | mort 1
cleveland 1 3 | jerome 3
cleveland 2 3 | seamus 1
joe 1 2 | quagmire 1
joe 1 3 | carl 2
joe 2 3 | mort 2
bonnie 1 2 | lois 3
bonnie 1 3 | angela 1
bonnie 2 3 | barbara 1
mort 1 2 | bruce 1
mort 1 3 | carter 2
mort 2 3 | herbert 1
carter 1 2 | francis 2
carter 1 3 | francis 1
carter 2 3 | tom-tucker 2
barbara 1 2 | thelma 2
barbara 1 3 | carol-west 1
barbara 2 3 | tricia-takanawa 2
herbert 1 2 | joe 1
herbert 1 3 | cleveland 1
herbert 2 3 | seamus 2
tom-tucker 1 2 | joyce-kinney 3
tom-tucker 1 3 | peter 3
tom-tucker 2 3 | hartman 3
diane-simmons 1 2 | joyce-kinney 1
diane-simmons 1 3 | tricia-takanawa 1
diane-simmons 2 3 | carol-west 2
joyce-kinney 1 2 | diane-simmons 2
joyce-kinney 1 3 | tricia-takanawa 3
joyce-kinney 2 3 | angela 2
tricia-takanawa 1 2 | diane-simmons 2
tricia-takanawa 2 3 | jillian 2
ollie-williams 1 2 | tom-tucker 3
ollie-williams 2 3 | jerome 2
hartman 1 2 | principal-shepherd 1
hartman 1 3 | seamus 3
hartman 2 3 | mayor-west 3
seamus 1 2 | herbert 3
seamus 1 3 | horace 1
seamus 2 3 | mayor-west 1
bruce 1 2 | principal-shepherd 2
bruce 1 3 | consuela 1
bruce 2 3 | jerome 1
jerome 1 2 | horace 2
jerome 1 3 | joe 3
jerome 2 3 | mort 3
francis 1 2 | horace 3
francis 1 3 | karen-griffin 1
francis 2 3 | mayor-west 2
thelma 1 2 | barbara 3
thelma 1 3 | bonnie 2
thelma 2 3 | carter 3
karen-griffin 1 2 | connie-damico 3
karen-griffin 1 3 | lois 1
carol-west 1 2 | thelma 1
carol-west 2 3 | principal-shepherd 3
patrick-pewterschmidt 1 2 | kevin-swanson 1
patrick-pewterschmidt 1 3 | james-woods 1
neil-goldman 1 2 | kevin-swanson 3
neil-goldman 1 3 | chris 3
connie-damico 1 2 | meg 3
connie-damico 1 3 | neil-goldman 2
kevin-swanson 1 2 | patrick-pewterschmidt 3
kevin-swanson 2 3 | chris 2
jillian 1 2 | tricia-takanawa 2
jillian 1 3 | connie-damico 2
rupert 1 2 | vinny 2
rupert 1 3 | new-brian 3
principal-shepherd 1 2 | opie 1
principal-shepherd 2 3 | bruce 1
angela 1 2 | stella 2
angela 1 3 | preston-lloyd 1
horace 1 2 | jerome 2
horace 2 3 | james-woods 3
opie 1 2 | angela 2
opie 2 3 | preston-lloyd 2
carl 1 2 | opie 2
carl 1 3 | wild-west 2
jake-tucker 1 2 | rupert 2
jake-tucker 1 3 | chris 1
jasper 1 2 | brian 2
jasper 1 3 | vinny 3
bertram 1 2 | stewie 2
bertram 1 3 | olivia-fuller 2
vinny 1 2 | brian 1
vinny 1 3 | jasper 2
new-brian 1 2 | brian 3
new-brian 1 3 | vinny 1
mayor-west 1 2 | wild-west 1
mayor-west 1 3 | carter 1
evil-monkey 1 2 | consuela 2
evil-monkey 2 3 | kool-aid-man 2
consuela 1 2 | stella 3
consuela 1 3 | jillian 1
death 1 2 | jesus 1
death 1 3 | kool-aid-man 1
giant-chicken 1 2 | evil-monkey 1
giant-chicken 1 3 | death 3
james-woods 1 2 | al-harrington 3
james-woods 2 3 | mayor-west 1
jesus 1 2 | death 2
jesus 1 3 | evil-monkey 1
ida-davis 1 2 | herbert 1
ida-davis 1 3 | mort 1
kool-aid-man 1 2 | principessa 1
kool-aid-man 1 3 | james-woods 2
wild-west 1 2 | jesus 3
wild-west 1 3 | al-harrington 2
penelope 1 2 | consuela 2
penelope 2 3 | bertram 1
jonathan-weed 1 2 | al-harrington 1
jonathan-weed 1 3 | james-bottomtooth 1
olivia-fuller 1 2 | penelope 3
olivia-fuller 1 3 | meg 1
judge-blackman 1 2 | carol-west 3
judge-blackman 1 3 | james-bottomtooth 3
al-harrington 1 2 | mort 2
al-harrington 1 3 | jesus 2
james-bottomtooth 1 2 | brian 3
james-bottomtooth 1 3 | jonathan-weed 2
preston-lloyd 1 2 | angela 3
preston-lloyd 1 3 | judge-blackman 1
stella 1 2 | angela 2
stella 1 3 | opie 1
chip-griffin 1 2 | kevin-swanson 2
chip-griffin 1 3 | tom-tucker 2
principessa 1 2 | rupert 1
principessa 1 3 | consuela 3
1x1 1 2 | 2x1 1
1x1 1 3 | 2x18 3
1x2 1 2 | 4x14 1
1x2 2 3 | 2x3 1
1x5 1 2 | 2x18 2
1x5 2 3 | 4x20 2
2x1 1 2 | 1x1 2
2x1 2 3 | 4x1 1
2x3 1 2 | 1x2 2
2x3 1 3 | 2x18 1
2x6 1 2 | 6x8 1
2x6 1 3 | 5x18 1
2x14 1 2 | 4x20 1
2x14 1 3 | 3x9 2
2x18 1 2 | 4x14 2
2x18 1 3 | 2x3 2
3x4 1 2 | 4x20 3
3x4 1 3 | 3x20 1
3x9 1 2 | 3x19 2
3x9 1 3 | 1x1 1
3x19 1 2 | 8x17 1
3x19 2 3 | 3x20 2
3x20 1 2 | 4x18 2
3x20 1 3 | 5x9 1
4x1 1 2 | 3x9 1
4x1 2 3 | 5x9 2
4x12 1 2 | 3x19 2
4x12 1 3 | 6x4 2
4x14 1 2 | 4x18 1
4x14 1 3 | 1x2 1
4x17 1 2 | 6x8 3
4x17 1 3 | 11x1 1
4x18 1 2 | 7x2 1
4x18 1 3 | 4x17 2
4x20 1 2 | 2x14 1
4x20 1 3 | 3x4 3
5x3 1 2 | 7x2 2
5x3 1 3 | 3x9 3
5x9 1 2 | 3x19 1
5x9 2 3 | 7x3 2
5x18 1 2 | 4x12 2
5x18 1 3 | 2x6 3
6x4 1 2 | 4x12 1
6x4 1 3 | 8x17 2
6x8 1 2 | 7x2 3
7x2 1 2 | 5x3 1
7x2 1 3 | 2x14 2
7x3 1 2 | 5x9 3
7x3 1 3 | 6x4 3
7x5 1 2 | 8x5 1
7x5 1 3 | 4x12 2
8x5 1 2 | 7x5 1
8x5 1 3 | 8x17 3
8x17 1 2 | 3x20 1
8x17 2 3 | 5x3 3
11x1 1 2 | 4x1 2
11x1 1 3 | 3x19 3
`;
