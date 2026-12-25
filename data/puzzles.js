// The "Sort it out" puzzles, all written for this site. A blank line starts a new puzzle: four groups of four, and only one way to sort them.
// Each line is a group: what the four have in common | words that prove it in our own data files ("/" means "or") | card; card; card; card
// After a card's name: ^2 it really fits group 2 as well, ?2 it only looks like it fits group 2, @slug whose picture to use (@- for none), ~words proof for just this card.
// A card with ___ is an episode title with something missing, and the group's label starts with the missing part in quotation marks.
// Add new puzzles at the end, so the daily order of the old ones stays put. Check them with: node scripts/check-puzzles.mjs
const PUZZLES_RAW = String.raw`
Killed by Stewie|Stewie.*kill/Stewie shot/fired first|Diane Simmons^2; Bertram; New Brian; Prince Faisal
Quahog 5 News|anchor/reporter|Tom Tucker; Tricia Takanawa; Ollie Williams; Joyce Kinney
Works, or worked, at the brewery|brewery|Opie; Fouad; Stella; Angela
Quagmire's family|Quagmire/Glenn|Ida Davis; Brenda Quagmire; Crystal Quagmire; Gary

Dogs|dog|New Brian; Vinny?2; Jasper; Todd@-~Todd, the dog
Cats|cat|Principessa; Pouncy; Miss Tiggywinkles; Buttercup@-
Dated Brian|Brian|Jillian; Rita; Kate; Ellie^1
Passengers on the ship of the dead in Peter's coma|coma/cruise ship|Nigel Pinchley; Paddy Tanniger; Franz Gutentag; Mike Pulaski

Used to go by another name|born Glenn/stage name/Bermudagrass/real name|Quagmire; Joyce Kinney^2; Mr. Weed^3; Rupert^4
Quahog 5 News|anchor/report|Tom Tucker; Tricia Takanawa; Ollie Williams; Dallas Portland
Has been over Peter at the brewery|boss/manager/management/working under|Angela; Preston Lloyd; Bert and Sheila; Opie
Stewie has fallen for them|Stewie|Olivia Fuller; Susie Swanson; Janet from Daycare; LaDawn

A "Road to" trip|Road to|Germany?3; India; The North Pole; The multiverse
Other names the Clam has had|Clam/crowd drinks|Clam's Head Pub; St. Elmo's Clam; Ye Soused Mackerel; Sunken Clam
Where somebody was born or grew up|born/grew up|Mexico; Austin, Texas; Football, Texas; Weekapaug
Places to eat in Quahog|.|Proietto's; House of Brews; Flappy Jack's; Cleveland's Deli

Quahog people cast in the Star Wars specials|Star Wars/Tusken/Ozzel|Opie; Fouad; Rallo; The Phony Guy
Music acts|sing/song/pianist/singer|Vern and Johnny; Barbershop Quartet; Conway Twitty^1; Pearl Burton
Works behind a counter in Quahog|store/pharmacist/Mini-Mart|Mort Goldman; Jesus; Holly; Carl^1
Quagmire's wives and daughters|Quagmire|Joan; Charmese; Anna Lee; Courtney

Peter has flown one|Peter|Petercopter; Hindenpeter; Pterodactyl; Giant boomerang
Stewie's gadgets|Stewie/teleporter|Time machine; Weather machine; Mind control device; Teleporter
Griffins from history|.|Nate Griffin; Huck Griffin; Ulysses S. Griffin; Jabba the Griffin
Somebody's ride on the ground|.|Prius; Cadillac Escalade; High-wheeled bicycles; Hoverboard?1

Dated Brian|Brian|Tracy Flannigan; Brooke; Miss Emily; Ida Davis^3
Dated or married Cleveland|Cleveland|Loretta; Donna; Bernice; Carolyn^1
Born a Quagmire, or married one|Quagmire/Glenn|Brenda Quagmire@brenda-quagmire; Crystal Quagmire; Gary; Joan
Briefly in love with Meg|Meg|Eli; Nugget; Michael Milano; Anthony

Jobs Peter has tried|Peter|Paparazzo; Uber driver~drives for Uber; Mall Santa~mall Santa can; Farmer~Peter buys a farm
Jobs Bruce has had|Bruce/He was the therapist/his first known job|Therapist^3~He was the therapist whose; Defense lawyer; Performance artist; Shoe counter clerk~the shoe counter at the bowling
Jobs Cleveland has had|Cleveland|Auctioneer; Mail carrier; Deli owner; Brewery worker^1~at the brewery he was promoted
Jobs Brian has had|Brian|Police drug dog; English teacher~Brian.s stint in the job; New Yorker writer~on the staff of The New Yorker; Hummer salesman~Hummer dealership that hired Brian

Lost a kidney, or gave one up|kidney|Peter Griffin^2; Meg^2; Cleveland; Dr. Hartman^4
Locked up or arrested|prison/arrest|Alana Fitzgerald; Rodrigo; Bobby Briggs; Miss Emily
Has a part that is not the original|wig/glass eye/wooden/fake|Quagmire^2; Joe^2; Seamus; Tom Tucker^2
In the medical line of work|psychiatrist/psychologist/paramedic/medical student|Dr. Kaplan; Dr. Pritchfield; Stryker Foxx; Michael Milano

The show gave them a diagnosis|sclerosis/Crohn/Hodgkin/scoliosis|Randy Fulcher; Ida Davis^3; Scotty Jennings^2; Stewie
Stewie's friends, for a while|Stewie|Hudson; Lyle the Robot; Chadley; Julie
Served in uniform, in peace or war|war/Navy/Iraq|Herbert; Carter; Kevin Swanson; Quagmire
Burned|burn/fire|Goldman's Pharmacy~burn down his own store; The library~burned down the library; Frank's Restaurant, Jr.; The Medieval Castle

Peter started it|Peter|Petoria; Big Pete's House of Munch; Peter's Wife's Cookies; New Quahog
Schools|school/Academy/High|Buddy Cianci Junior High; Martin Mull Elementary; Morningwood Academy; Adam West High?3
The West family|West|Old West; Carol West; Wild West; Mayor West
Hotels|hotel/resort|Park Barrington; Grey Sands; Newport Shores; Vista Del Vista

Voiced by Mike Henry|Voiced by.*Mike Henry|Herbert; Consuela; Bruce; Jeffrey
Voiced by Alex Borstein|Voiced by.*Alex Borstein|Lois; Loretta; Tricia Takanawa; Natalia
Voiced by Danny Smith|Voiced by.*Danny Smith|Evil Monkey; Buzz Killington; Ernie@giant-chicken; Al Harrington^4
Will sell you something|bakery/store/pharmacist/Mini-Mart|Mort Goldman; Carl; Fjurg; Franz Gutentag

Quagmire's|Quagmire/Glenn|Principessa; Biplane?2; Wig; Buttercup@-
Peter's|Peter|Petercopter; Gonzo the Parrot; Hindenpeter; Volcano insurance
Carter's|Carter|Rancor; Seabreeze; CNN; Vault
Stewie's|Stewie|Rupert; Oscar the Bear; Sheldon the Turtle; Time machine

Ran for mayor of Quahog|mayor|Lois~so Lois runs for mayor; Elle Hitler; Quagmire~so Quagmire runs too; Wild West
Married a Pewterschmidt|marr/elope|Peter; Nate Griffin; Ted Turner; Brian^1
Lois's brothers and sisters|Lois/Carter's adopted|Patrick; Carol; Tatum; Jacqueline
Household help|nanny/maid|Meredith; Natalia; Consuela; Joan

Killed by something with wheels|truck/bus/car|Pearl Burton~where she was hit by a truck; Naomi and Dale~A car crash killed them; Jeff Fecalman~ran him down with a car; Hammer^4
Peter had a hand in the death|Peter|Francis~fell on him from a unicycle; Evelyn~where a hug from Peter; Loretta; Mittens
Killed by Diane Simmons|Diane/Her first victim|Stephanie@-~Stephanie, died by accident; Muriel; Derek; Priscilla
Works, or worked, at the brewery|brewery|Opie; Stella; Fouad; Preston Lloyd

Animals that talk|talk/speak/told/conversation|Billy Finn?2~Peter liked his jokes; Ernie@giant-chicken~once forgot why they were fighting; O'Brian; Evil Monkey
Pets that need looking after|pet/turtle/cat/rabbit/greyhound|Seabreeze~prize racing greyhound; Sheldon the Turtle; Principessa; Steven~rabbit named Steven
Not alive, but somebody loves it|teddy/bear/girlfriend/kept it|Rupert; Oscar the Bear; Heather; Eduardo
Only real in somebody's head, or in a story|imaginary/made-up/tall tale/Nobody had been|Marian; Seymour; Arthur Valentine; Muddy Drawers

Died in the mansion murders|mansion/Diane/victim|Priscilla; Derek; Muriel; Stephanie@-~Stephanie, died by accident
From the story of how Quahog was founded|Quahog/Griffin/ king/past|Griffin Peterson?3; Lady Redbush; King Stewart III; Madame Claude
Griffins from history|.|Nate Griffin; Huck Griffin; Tiny Juarez Griffin; Ponce de León Griffin
From "A Few More Ways to Die in the West"|.|Quiet Burp; Lucy Stools; Vivienne; Kitt and Dog Holloway

Somebody is afraid of it|fear/terrified|Swords?2; Vampires; A Queen album~robot on a Queen album; Santa Claus
It killed somebody|kill/dinosaur|Crossbow; A bear in the oatmeal~hiding a bear; Golden Globe; Dinosaur skeleton
Meg is good at it|Meg/She could play/bowler|Drums; Cello; Saxophone; Bowling~serious bowler
Turned up inside somebody|inside/hollow arms|A cell phone~cell phone inside Joe; A map of Europe~map of Europe; A map of Middle-earth~map of Middle-earth; A board game~board game

Plays the piano|piano|Peter^2; Lois^2; Alana Fitzgerald; Vern and Johnny~the pianist, has never spoken
Competitors|box/wrestl/hot dog/swim|Deirdre Jackson; Karen Griffin; Charles Yamamoto; Brad
The Swanson side|Joe/Bonnie/Swanson|Kevin; Susie; Bud; Denise
The Tucker family|Tucker/Tom|Stacy; Tim; Tom Sr.~Tom Tucker Sr; Jake^1

Titles that play on a movie|title plays on.*\(Movies\)|Cool Hand Peter; Dial Meg for Murder; Brokeback Swanson; Mister Act
Titles that play on a TV show|title plays on.*\(TV\)|Baking Bad; I Dream of Jesus; The Jersey Bore; Married... with Cancer
Titles that play on a book|title plays on.*\(Books|Into Fat Air; Encyclopedia Griffin; Karenheit 451; Guy, Robot?1
Episodes that tell three stories|Three-in-one episodes|Grimm Job; Holly Bibble; Viewer DMs; Heart Burn

Titles that play on a movie|title plays on.*\(Movies\)|Big Trouble in Little Quahog; Single White Dad; Grumpy Old Man; A Fistful of Meg
Titles that play on a TV show|title plays on.*\(TV\)|Baking Sad; The New Adventures of Old Tom; The D in Apartment 23; Believe It or Not, Joe's Walking on Air
Christmas episodes|Christmas episodes|The 2000-Year-Old Virgin^1; The First No L; Road to the North Pole^1; Jesus, Mary and Joseph!
Wedding episodes|Wedding episodes|I Take Thee Quagmire; Chick Cancer; The Giggity Wife; Friend's Best Man

Titles that play on a book or a play|title plays on.*\(Books|Tales of a Third Grade Nothing; Pal Stewie; The Old Man and the Big 'C'; How the Griffin Stole Christmas^4
Titles that play on a movie|title plays on.*\(Movies\)|Turban Cowboy; Passenger Fatty-Seven; Regarding Carter; Life of Brian^3
Time travel episodes|Time travel episodes|Back to the Pilot; Yug Ylimaf; Mind Over Murder; Chap Stewie
Peter gets a job|Peter gets a job|Business Guy; Trump Guy; Supermarket Pete; Fat Actor

"Brian" is missing from the title|.|___ in Love; ___ Does Hollywood; ___ Writes a Bestseller; ___ the Closer
"Stewie" is missing from the title|.|___ Loves Lois; ___ Kills Lois; ___ Is Enceinte; ___ Goes for a Drive?1
"Road to" is missing from the title|.|___ Rupert; ___ Germany; ___ India; ___ Rhode Island
"Peter's" is missing from the title|.|___ Two Dads; ___ Daughter; ___ Lost Youth; ___ Got Woods

"Quagmire's" is missing from the title|.|___ Baby; ___ Dad; ___ Mom; ___ Quagmire
"Peter's" is missing from the title|.|___ Progress; ___ Sister?1; ___ Def Jam; ___ Two Dads?1
"Brian" is missing from the title|.|___ Goes Back to College; ___ Sings and Swings; ___ the Bachelor; ___ Wallows and Peter's Swallows
"Guy" is missing from the title|.|Amish ___; Farmer ___; Lawyer ___; Ratings ___

Cutaways Meg sets up|set up by Meg|Meg's phone job; Kill me now; Chris's dark side?2; Peter's anniversary gift
Cutaways Chris sets up|set up by Chris|Chris does mushrooms; Evil Monkey's new faith; Back-to-school shopping; James Woods advises Meg?1
Cutaways Quagmire sets up|set up by Glenn|Single-guy fridge; Quagmire's plug-in playmate; Divorced guy apartment; Joe's spare room?4
Cutaways Joe sets up|set up by Joe|When Joe met Bonnie; Prank calls; Cops in jail; Kevin becomes a man

Cutaways Carter sets up|set up by Carter|Healthy as a horse?3; CEO sauna; Brooks Brothers ad; Babs' rap video
Cutaways Tom Tucker sets up|set up by Tom Tucker|Freak boy; Unfortunate birthmark; Born to be a newsman; Quahog 5 bloopers
Cutaways Dr. Hartman sets up|set up by Dr. Hartman|Dr. Hartman's skeleton; Mario Kart with Carter?1; Mayor West's strange exam?4; Take your cat to work day
Cutaways Mayor West sets up|set up by Mayor West|Mayor-O-Matic 5000; Four-piece suit; Mayor West's job swap; Dry cleaner or dance club

Faked a death|fak/homemade video|Kevin Swanson; Connie D'Amico; Meg; Quagmire~Quagmire's fake funeral
Died, and then was back|back to life/undo the death/erased the accident/back at work/reborn|James Woods; Brian; Tricia Takanawa; Death
Has been a ghost|ghost/spirit|Francis; Mayor West; Patrick Swayze~His ghost shows Peter; Ronald Reagan~Reagan.s ghost
Killed by Stewie|Stewie.*kill/Stewie shot/fired first|New Brian; Bertram; Diane Simmons; Vern and Johnny^3

Hard to follow when they talk|garbling/understand/bursts/accent|Opie^2; Bottomtooth; Ollie Williams^3; Fjurg
Works, or worked, at the brewery|brewery|Stella; Preston Lloyd; Fouad; Angela
Quahog 5 News|anchor/report|Tom Tucker; Tricia Takanawa; Joyce Kinney; Dallas Portland
Spent time at sea|fisher/Navy|Seamus; Santos and Pasquel; Ida Davis; Quagmire

Stayed with the Griffins for a while|Griffin/moved in with Peter/look after him|Jerome^2; Billy Finn; Death; Doug
Has run the Clam, or worked there|bar/Clam/pub|Horace; Nigel Pinchley; Frances; Santos and Pasquel
Principal Shepherd's wives and lost loves|Shepherd|Lorraine; Fiona; Felicia; Shellie Barnes
Neighbors of the Griffins|neighbor/Spooner/behind the Griffins|Joe; Quagmire; Herbert; Brick Baker

The son of a regular|son|Rodrigo; Woody~a son named Woody; Nugget; Dylan
The daughter of a regular|daughter/baby/child|Courtney; Roberta; Susie; Pam^3
Goes to school with Meg|school/student/friend|Connie; Gina; Ruth; Mike Pulaski
From Stewie's preschool days|Stewie|Doug; Chadley; Tyler; Miss Tammy

Has a past with Lois|Lois|Jerome; Ross Fishman; Gene Simmons^2; Bill Clinton^3
Singers who have dropped in|.|Conway Twitty; David Bowie; Miley Cyrus?4; Frank Sinatra Jr.
Presidents|.|Abraham Lincoln; George W. Bush; Ronald Reagan?4; Barack Obama
Actors who have dropped in|.|Randy Quaid; Brad Pitt; James Woods; Mel Gibson

Shows that exist only in Family Guy|series/show/soap/Revue|Jolly Farm Revue; Parent Boppers; The Flow; Winter Summer
Sung on the show|sang/duet/song|You Do; Somethin' Stupid; Hot Hot Hot; Summer Nights?1
Patrick Swayze movies|Swayze/1984 film|Road House; Ghost; Dirty Dancing; Red Dawn^4
Seen or sung as a stage show|stage/Broadway/theater/Hair/Hamilton|Hair~one-woman Hair; Hamilton; The King and I; Starlight Express

Cereal mascots|.|Toucan Sam; Cap'n Crunch; Count Chocula?2; Franken Berry
Muppets and Sesame Street|.|Kermit; Cookie Monster?1; Miss Piggy; Oscar the Grouch
McDonald's mascots|.|Ronald McDonald; Grimace?2; Hamburglar; Mayor McCheese
Looney Tunes|.|Foghorn Leghorn; Elmer Fudd; Yosemite Sam; Bugs Bunny

Has worked at a school|teach/class|Mr. Fargus; Mrs. Lockhart; Miss Tammy; Mr. Berler
Has run a place to eat or drink|deli/restaurant/cafe/coffee|Cleveland^3; Frank Sinatra Jr.; Principal Shepherd^1~inherits the coffee shop; Peter^3~Big Pete.s House of Munch: Peter decides
Athletes|softball/wrestl/box/swim|Guillermo; Karen Griffin; Deirdre Jackson; Brad
Has acted on screen|actress/played Michael Myers/star of/acted|Olivia Fuller; Tom Tucker; Dylan; Julie

Written by Brian|Brian|Faster Than the Speed of Love; Wish It, Want It, Do It; A Passing Fancy^3; Chasing My Tale
Shows that exist only in Family Guy|series/show/Revue|Sex Farm; Parent Boppers; The Flow; Jolly Farm Revue
Put on in a Quahog theater|play/theater/premiere/King and I|Hamlet; The Odd Couple; To Kill a Mockingbird; The King and I
Songs heard on the show|song/sang/soundtrack/hit/chimed|Hot Hot Hot; Uptown Girl; Pump Up the Jam; Carol of the Bells

The Griffins have lived there|Griffins/family|Bumblescum; London~stay in London; Farmton^2; New Quahog
On the Rhode Island map|Rhode Island/Providence/Block Island|Weekapaug; Newport; Providence; Block Island
Hotels|hotel/motel|Grey Sands; Newport Shores?2; Park Barrington; Quahog Motel
Colleges|college/university|Brown University; Green Mountain College; Boston University; Skidmore College

Shot, and lived|shot|Cleveland Jr.; Joe; Consuela; Wild West
Has been in a coma|coma|Peter^1; Karen; Quagmire; Carter^1~while Carter is in a coma
Hit by something with wheels|truck/bus/car|Pearl Burton~where she was hit by a truck; Hammer; Doug; Jeff Fecalman~ran him down with a car
Swapped bodies when Stewie's machine broke|bodies/trades bodies/traded|Ollie Williams; Tricia Takanawa; Fouad; Eddie the Ostrich

On the jury at Mayor West's trial|jurors are|Mort; Consuela^2; Carl; Seamus^3
Worked as a maid, nanny, or housekeeper|maid/nanny/housekeeper|Natalia; Meredith; Joan; Alana Fitzgerald
Liked Meg, at least for a while|Meg|Neil; Kevin; Nugget; Eli
On the town payroll|judge/principal/librarian/police|Judge Blackman~Judge Dignified; Principal Shepherd; Elle Hitler; Nora

Where Stewie's time machine has gone|Stewie/Mort/time|The Titanic; Warsaw; The Renaissance; 1994~goes back to 1994
Where Brian and Stewie went the ordinary way|Brian/Road to|Las Vegas^3; The North Pole; India; Vermont
Where Peter went on his own business|Peter|Ireland~He heads to Ireland; Atlantic City; Chicago~business trip to Chicago; Kentucky
Where Meg's troubles took her, or nearly did|Meg|Paris; Amish country; Mars; Russia^2~Meg.s Russian husband/From Russia with Love.*Meg

Not a face or body you forget|jaw/upside-down/glass eye/wooden|Jake Tucker^2; Bottomtooth; Joe; Seamus
The Tucker family|Tucker/Tom|Stacy; Tim; Tom Sr.~Tom Tucker Sr; Thelma?3~dated Peter.s mother, Thelma
Lois's side of the family|Lois/Carter|Barbara; Aunt Marguerite; Patrick; Carol
Known for a mustache|mustache|Tom Tucker^2; Wild West; Cleveland; Tom Selleck

Could be mistaken for Lois|Lois|Lindsey^2; Lady Redbush; Alana Fitzgerald; Heddy Toothbrace~client who looks like Lois
Dated Chris|Chris|Pam; Isabella; Amanda Barrington; Connie
In love with Quagmire, or the other way around|Quagmire/He lost|Sujin; Sonja; Charmese; Cheryl Tiegs
Meg's friends|Meg|Ruth; Patty; Esther; Beth

Old money|wealthy/heir/rich/country club|Aunt Marguerite; Amanda Barrington; Chadley; The Hendersons
Crooks and swindlers|swindler/insurance fraud/broke into/heroin|The Salesman; Nigel Pinchley; Ivan the Hacker; Bobby Briggs
Has held somebody captive|captive/locked/gunpoint/abducts|Franz Gutentag; Sonja; Gretchen Mercer; Lois^1~and Donna had kidnapped her
Spies and detectives|spy/secret agent/detective/private eye/assassin/undercover|Mac Bookpro; Natalia; Lap Band; Nora?2~Joe.s admiring police partner

Around since season 1|First seen in 1x|Loretta^23; Bruce; Jake Tucker^4; Joe
Came from The Cleveland Show family|Cleveland|Donna; Rallo^4; Roberta^4; Cookie~Cookie Brown
Died on the show|died/killed/murder/dies|Horace; Muriel; Angela; Thelma
Kids and teenagers|son/daughter/school/rival|Neil; Pam; Dylan; Doug

Food that did somebody harm|chok/stroke|Dinner roll; Matzo; Nachos; Thirty burgers
Bait, or part of a trap|bait/trail/laced/shaken|Marzipan; A trail of candy~trail of candy; Taffy^1~taffy laced; A shaken soda~shaken soda
Cereals|cereal|Jeremy Irons Cereal; Raisin Bran; Froot Loops; Cocoa Puffs
Fast food|.|McDonald's; Arby's; Taco Bell; KFC

Middle names of the Griffins|Griffin|Löwenbräu; Patrice; Gilligan; Harvey Oswald~^Meg.*middle names are Harvey
Last names left behind|born/real surname|Quagglechek; Seidelman; Chevapravatdumrong; Bermudagrass
First names you rarely hear|.|Elmer~Full name: Dr. Elmer; Dignified; Jonathan^2~born Jonathan Bermudagrass; Mortimer
False names somebody has used|as a teenager named/calling/calling him/knew him as|Lando; Noah~calling himself Noah; Ernesto?3; American Johnny

Lois has done it|Lois/She|Learned Klingon~learned Klingon; Tae-Jitsu; Olympic diving~Olympic diving; Mandolin?2
Peter has done it|Peter/He plays/he studied/Violin/joust|Piano^1~plays piano beautifully; Trombone; Violin; Jousting
Meg has done it|Meg/She|Bowling^1~serious bowler; Cello?2; Saxophone?2; Biathlon~U.S. biathlete
Quagmire has done it|Quagmire/He/South Korea|Tennis~tennis prodigy; Improv classes~improv classes; Ventriloquism; A soap opera~soap opera from South Korea

Has a cat, or had one|cat|Thelma^4; Elle Hitler^3; Stella^2; Doug~Doug.s problem cat
Works, or worked, at the brewery|brewery|Opie; Fouad; Angela; Preston Lloyd
Has been in Quagmire's love life|Quagmire/He lost|Cheryl Tiegs; Joan; Sonja; Charmese
Peter's family|Peter|Francis; Karen; Mickey; Chip Griffin

Has fought Peter|fight/beat/beating/feud/flattened|Ernie@giant-chicken; Mr. Washee Washee^2; Karen^3; Kyle~a terrible beating
Has a business in Quahog|own/pharmacist/bakery/tycoon/bought the|Mort; Al Harrington; Fjurg; Jerome
Peter's family|Peter|Thelma; Francis; Chip Griffin; Nate Griffin
Meg's friends|Meg|Ruth; Patty; Esther; Beth

Star Wars parts taken by people from Quahog|plays/casts/He is a|Greedo; Yoda; Boba Fett; Admiral Ozzel
Star Trek names|Trek/Kirk|Captain Kirk?1; Picard; Mr. Sulu?1; Ensign Ricky
Super heroes the show has teased|.|Aquaman; Superman; Spider-Man; Batman
Movie monsters|.|Michael Myers; Freddy Krueger; Pennywise; Jason Voorhees

Somebody ate at least part of them|ate/eating/tacos|Tricia Takanawa^2; Seamus^4; Hammer^3; Ross Fishman's son?4@-~eating his frozen son
Quahog 5 News|anchor/report|Tom Tucker; Ollie Williams; Joyce Kinney; Diane Simmons
Works, or worked, at the brewery|brewery|Opie; Fouad; Stella; Angela
Has a past with Lois|Lois|Jerome; Ross Fishman; Gene Simmons; Bill Clinton

"Quahog" is missing from the title|.|Hell Comes to ___; April in ___; Big Trouble in Little ___; Valentine's Day in ___
"Griffin" is missing from the title|.|The ___ Family History; How the ___ Stole Christmas; Encyclopedia ___; Mr. ___ Goes to Washington
"Meg" is missing from the title|.|A Fistful of ___; Dial ___ for Murder; Lifeguard ___; Stand by ___?4
"Stewie" is missing from the title|.|Pal ___?1; Rich Old ___; Boston ___; Send in ___, Please

"Peter" is missing from the title|.|Underage ___; Long John ___; Vestigial ___; Are You There God? It's Me, ___
"Lois" is missing from the title|.|Stewie Loves ___; Stewie Kills ___; The ___ Quagmire; Cool Hand ___^1
"Brian" is missing from the title|.|Our Idiot ___; Life of ___; Play It Again, ___; Saving Private ___
"Joe" is missing from the title|.|___'s Revenge; The Book of ___; Believe It or Not, ___'s Walking on Air; Lower G.I. ___

How Joe got to stand up again|Joe|Leg transplant; Sleeping pill; Quagmire strapped to him?3~Quagmire secretly strapped; Cleveland's legs~settles for Cleveland
Who somebody was in a past life|past life/past-life/former life/founder|Griffin Peterson?4; Jack the Ripper; An octopus~he was an octopus; Lady Redbush~looks exactly like Lois
Quagmire's belongings|Quagmire/He owns/wig|Biplane; Wig~bald for years under a wig; Cabin; Buttercup@-
Griffins from history|.|Nate Griffin; Huck Griffin; Jabba the Griffin; Tiny Juarez Griffin

Christmas episodes|Christmas episodes|Christmas Is Coming; The First No L; Jesus, Mary and Joseph!; How the Griffin Stole Christmas
Thanksgiving episodes|Thanksgiving episodes|Turkey Guys; Peter's Sister; Shanksgiving^3; Thanksgiving
Jail and courtroom episodes|Jail and courtroom episodes|Cool Hand Peter; Lawyer Guy; Breaking Out Is Hard to Do; 12 and a Half Angry Men
Sports episodes|Sports episodes|Patriot Games; Gronkowsbees; Griffin Winter Games?1; The Juice Is Loose

Joe episodes|Joe episodes|A Hero Sits Next Door; #JOLO; Papa Has a Rollin' Son; Internal Affairs
Quagmire episodes|Quagmire episodes|Airport '07; Cat Fight; No Giggity, No Doubt; The Unkindest Cut
Meg episodes|Meg's best episodes|Amish Guy; Barely Legal?2; Seahorse Seashell Party; Leggo My Meg-O
Chris episodes|Chris's best episodes|Jungle Love; Hannah Banana; Space Cadet; Dearly Deported

Murder mysteries|Murder mysteries|And Then There Were Fewer; Killer Queen^2; Connie's Celica; V Is for Mystery
Food episodes|Food episodes|No Meals on Wheels; Baking Bad; McStroke; Dog is My Co-Pilot
Time travel episodes|Time travel episodes|Meet the Quagmires; The Big Bang Theory; Twain's World; Back to the Pilot
Politics episodes|Politics episodes|Running Mates; E. Peterbus Unum; Tea Peter; Padre de Familia

Babies|baby/born/newborn/daughter|Anna Lee^2; Susie^3; Bertram; Baby Liza
Born a Quagmire|Quagmire/Glenn|Courtney; Gary; Brenda; Ida Davis
The Swansons|Joe/Bonnie/Swanson|Kevin^4; Bonnie; Bud; Joe
Liked Meg, at least for a while|Meg|Nugget; Eli; Neil; Anthony

Married Meg, or came close|marry/propose/husband/wedding|Prince Faisal; Michael Milano; Ivan the Hacker; Bruce^3
Secretly an agent|agent/assassin|Natalia; Mayor West; Lap Band; Cleveland Jr.
On the jury at Mayor West's trial|jurors are|Mort; Carl; Herbert; Seamus
Dated Brian|Brian|Carmen Perez; Emma; Padma; Amber

Titles that play on a movie|title plays on.*\(Movies\)|Love, Blactually; Hell Comes to Quahog; American Gigg-olo; LASIK Instinct
Episodes about animals other than Brian|Animals that are not Brian|Long John Peter; Boys & Squirrels; The Bird Reich; Gronkowsbees
School episodes|School episodes|No Chris Left Behind; The Peter Principal; Adam West High; Teacher's Heavy Pet?2
Show business episodes|Show business episodes|PTV; Fox-y Lady; Stewie B. Goode; Fat Actor

It killed somebody|died/choked/killed|A unicycle~from a unicycle; A hug~a hug from Peter; A dinner roll~dinner roll; A porch step~single porch step
It hurt Peter|Peter/him|An energy drink~homemade energy drink; Thirty burgers; Skydiving; The basement stairs?1~basement stairs
It knocked out Cleveland's bathtub|bathtub/tub|A stolen giraffe~giraffe that Peter stole; A giant balloon~giant balloon inside; A missile~sets off a missile; A moving truck~with the moving truck
It hurt Brian|Brian|A box of chocolates~whole box of Valentine; A hernia~Brian gets a hernia; A passing bus^2~passing bus hits Brian; His own collar~with his own collar

Brian has worked there, or owned a share|Brian|Mega Hardware; Sunny Side Cup; Quahog Cabana Club; Frank's Restaurant, Jr.^3
Peter has worked there, or started it|Peter|Happy-Go-Lucky Toy Factory; Pawtucket Brewery; Big Pete's House of Munch; Peter's Wife's Cookies
Burned|burn/fire|Ye Old Pube^2; Goldman's Pharmacy~burn down his own store; The Medieval Castle; The library~burned down the library
Schools|school/college/academy|Martin Mull Elementary; Morningwood Academy; Green Mountain College; Buddy Cianci Junior High

Chris has fallen for them|Chris/his second marriage|Loka; Tammy@-~second marriage, to Tammy; Heather; Connie^2
Bullies|bully/bullies/bullied/psychopath|Kyle~Paperboy who bullied; Randy Fulcher; Mike Pulaski; Gina
Meg's friends|Meg|Ruth; Patty; Esther; Beth
Has worked at a school|teach/class/principal|Principal Shepherd; Mr. Berler; Mrs. Lockhart^1; Mr. Fargus

Peter's best friend for a while|Peter|Stryker Foxx; Mahmoud; Billy Finn; Big Fat Paulie^2
Nearly killed one of the Griffins|Lois/Peter/Chris|Gretchen Mercer~held Lois at gunpoint; Patrick^3~nearly added Peter; Charles Yamamoto~trying to strangle Chris; Diane Simmons~about to shoot Lois
Related to a Griffin by blood or marriage|Peter|Chip Griffin; Karen; Thelma; Mickey
Dated Chris|Chris|Pam; Isabella; Amanda Barrington; Lindsey
`;
// Every fact in the data files as { name, text, ep }, so a card can show why it belongs. The site passes what it has already read; the check script reads the files.
const puzzleFacts = ({ characters, spots, gags, cutaways, notes, lore, episodes, summaries, references, guides, canon }) => {
  const out = [], add = (name, text, ep = '') => out.push({ name, text, ep: ep.split(',')[0], hay: name + ': ' + text }), lines = s => (s || '').trim().split('\n').filter(Boolean);
  const codes = []; for (const e of episodes) { const c = e[0] + 'x' + e[1]; codes.push(codes.includes(c) ? c + 'b' : c); } const title = new Map(episodes.map((e, i) => [codes[i], e[2]])); let at = '';
  for (const l of lines(characters)) { const x = l.slice(2).split('|'); if (l[0] === '#') { at = x[1]; add(at, x[3] + '.', x[5]); if (x[4]) add(at, `Voiced by ${x[4]}.`, x[5]); if (x[5]) add(at, `First seen in ${x[5]}.`, x[5]); if (x[2] !== at) add(at, `Full name: ${x[2]}.`, x[5]); } else if (l[0] === '-') add(at, x[0], x[1]); else add(at, l.slice(2)); }
  for (const l of lines(spots)) { const x = l.slice(2).split('|'); if (l[0] === '#') { at = x[1]; add(at, `${x[2]}, ${x[3]}.`, x[4]); } else if (l[0] === '-') add(at, x[0], x[1]); else if (l[0] === '>') add(at, l.slice(2)); }
  for (const l of lines(gags)) { const x = l.replace(/^# /, '').split('|'); if (l[0] === '#') { at = x[0]; add(at, x[2]); } else add(at, x[1] + '.', x[0]); }
  for (const l of lines(references)) { const x = l.split('|'); if (x[3] === 'title') add(title.get(x[0] + 'x' + x[1]), `The title plays on "${x[4]}" (${x[2]}).`, x[0] + 'x' + x[1]); else add(x[4], x[5], x[0] + 'x' + x[1]); }
  for (const g of (guides || '').trim().split('\n# ')) { const [h, l] = g.split('\n'); if (l) for (const c of l.split(',')) add(title.get(c.trim()) || '', `On our list "${h.split('|')[1]}."`, c.trim()); }
  lines(summaries).forEach((l, i) => add(episodes[i][2], l.split('|')[0], codes[i]));
  for (const l of lines(cutaways)) { const x = l.split('|'); add(x[2], `${x[4]} (A cutaway set up by ${x[3] || 'nobody'}.)`, x[0] + 'x' + x[1]); }
  for (const l of lines(canon)) { const x = l.split('|'); if (x.length > 2 && l[0] !== '#') add(x[0], x[1], x[2]); }
  for (const l of lines(lore)) { const x = l.split('|'); add(x[1], x[2], x[3]); }
  for (const l of lines(notes)) { const x = l.split('|'); add(x[4], x[5], x[0] + 'x' + x[1]); }
  return out;
};
const readPuzzles = () => {
  const re = s => new RegExp(s.replace(/\//g, '|'), 'i'), safe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return PUZZLES_RAW.trim().split(/\r?\n\s*\r?\n/).map((p, n) => p.split(/\r?\n/).map((l, g) => {
    const [label, key, ...rest] = l.split('|'), gap = (label.match(/^"([^"]+)" is missing/) || [])[1];
    return { label, cards: rest.join('|').split(/; /).map(c => {
      const [, name, also, trap, pic, why] = c.trim().match(/^(.*?)(\^\d+)?(\?\d+)?(@[\w-]*)?(~.*)?$/), full = gap && name.replace('___', gap), whole = `(^|[^\\p{L}\\p{N}])${safe(name)}(?![\\p{L}\\p{N}])`;
      return { n, g, name, full, also: also ? [...also.slice(1)].map(x => x - 1) : [], trap: trap ? trap.slice(1) - 1 : -1, pic: pic ? pic.slice(1) : null, why: why && re(why.slice(1)), is: gap ? new RegExp(`^${safe(full)}:`) : new RegExp(whole, 'iu'), key: re(key) };
    }) };
  }));
};
// the best line for a card: one filed under the card's own name first, then any that names it
const puzzleProof = (facts, c, key = c.key) => {
  if (c.why && key === c.key) return facts.find(f => c.why.test(f.hay)); if (c.full) return facts.find(f => c.is.test(f.hay));
  let spare = null; for (const f of facts) { if (!c.is.test(f.hay) || !key.test(f.hay)) continue; if (c.is.test(f.name)) return f; spare ||= f; } return spare;
};
// "What came first?": things that happen in one episode, out of the character facts and the storylines, told so that each one makes sense without the rest.
// people: [{ slug, name, facts: [{ text, eps }] }], arcs: ARCS. Gives back [{ ep, text, who }].
const orderEvents = (people, arcs) => {
  const VAGUE = /\b(again|later|still|returns?|returned|back|another|once more|finally|next|also|too|same|years|months|seasons?|episodes?|show|this|that story|these|earlier|first|old|every|always|never|times?|now|anymore|before|since|until|other|line|voiced?|played|plays|viewers|script|debut|kept|keeps?|used to|once|usually|often|there|instead|by then|previous|appears?|appeared|mentioned|said|says|believed|thought|considered|continuity|cutaway|joke|named|called|naked|stripper|pulled up her|that (crush|wife|night)|those|the (letter|voyage|fight|group|spot|check|novel|two of them|new boy|banned one))\b/i;
  const DID = /^(\w+ly )?(was (killed|shot|hit|fired|arrested|cleared|elected|adopted|sentenced|crushed|kidnapped|deported|expelled|hanged|caught)|\w{2,}ed|won|lost|got|took|gave|made|met|ran|left|found|fell|broke|built|bought|sold|stole|shot|fought|beat|went|became|came|threw|taught|wrote|sang|hid|held|led|let|paid|put|set|sent|told|tore|woke|drove|ate|bit|blew|chose|cut|dug|drew|spent|struck)\b/, LOOSE = /\b(him|her|hers|them|they|he|she|his|their|it|its|so they|where it)\b/i;
  const known = [...new Set(people.map(p => p.name.replace(/^The /, '').split(' ')[0]))].filter(n => n.length > 2).join('|'), named = new RegExp(`\\b(${known})\\b`);
  // a "him" or "her" that is not the person the line starts with needs a name in front of it
  const lost = (t, she) => [...t.matchAll(/\b(him|he|his|her|she|hers|them|they|their)\b/gi)].some(m => { const w = m[0].toLowerCase(), object = w === 'him' || (w === 'her' && /^her(?=[.,;]|$| (and|to|so|at|out|from|in|for|when|while|mixed|with|up)\b)/.test(t.slice(m.index))), own = she ? /^(she|her|hers)$/.test(w) : /^(he|his|him)$/.test(w); return own && !object ? false : !named.test(t.slice(0, m.index)); });
  const out = [], put = (ep, text, who) => { if (ep && text.length > 34 && text.length < 125 && !out.some(x => x.text === text)) out.push({ ep, text, who }); };
  for (const p of people) for (const f of p.facts) {
    const [, he, rest] = f.text.match(/^(He|She) (.*)$/) || []; if (!rest || f.eps.length !== 1 || /[.!?] /.test(rest) || !DID.test(rest) || VAGUE.test(rest) || /"/.test(rest) || lost(rest, he === 'She')) continue; put(f.eps[0], `${p.name} ${rest}`, p.slug);
  }
  const names = new Map(people.filter(p => !/^The /.test(p.name)).flatMap(p => [[p.name.split(' ')[0], p.slug], [p.name, p.slug]]).reverse());
  for (const a of arcs) for (const b of a.beats) { const s = b.say.split(/(?<=[.!?]) /)[0], who = names.get(s.split(/'s |[ ,]/)[0]); if (who && !VAGUE.test(s) && !LOOSE.test(s)) put(b.ep, s, who); }
  return out;
};

