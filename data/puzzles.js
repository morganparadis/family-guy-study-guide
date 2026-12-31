// The "Sort it out" puzzles, all written for this site. A blank line starts a new puzzle: four groups of four, and only one way to sort them.
// Each line is a group: what the four have in common | words that prove it in our own data files ("/" means "or") | card; card; card; card
// After a card's name: ^2 it really fits group 2 as well, ?2 it only looks like it fits group 2, @slug whose picture to use (@- for none), ~words proof for just this card.
// A card with ___ is an episode title with something missing, and the group's label starts with the missing part in quotation marks.
// Puzzles 127 and on are the easy ones for Monday to Wednesday, so only easy ones go at the end (puzzles.js has the order of the days). Check them with: node scripts/check-puzzles.mjs
const PUZZLES_RAW = String.raw`
Killed by Stewie|Stewie.*kill/Stewie shot/fired first|Diane Simmons^2; Bertram; New Brian; Prince Faisal
Quahog 5 News|anchor/reporter|Tom Tucker; Tricia Takanawa; Ollie Williams; Joyce Kinney
Works, or worked, at the brewery|brewery|Opie; Fouad; Stella; Angela
Quagmire's family|Quagmire/Glenn|Ida Davis; Brenda Quagmire; Crystal Quagmire; Gary

Dogs|dog|New Brian; Vinny?2; Jasper; Todd@-~Todd, the dog
Cats|cat|Principessa; Pouncy; Miss Tiggywinkles; Buttercup@-
Dated Brian|Brian|Jillian; Rita; Kate; Ellie^1
Passengers on the ship of the dead in Peter's coma|coma/cruise ship|Nigel Pinchley; Paddy Tanniger; Franz Gutentag; Mike Pulaski

Used to go by another name|born Glenn/original name/Bermudagrass/real name|Quagmire; Nate Griffin; Mr. Weed^3; Rupert^4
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

The show gave them a diagnosis|sclerosis/dyslexic/Hodgkin/scoliosis|Randy Fulcher; Dr. Hartman; Scotty Jennings^2; Stewie
Stewie's friends, for a while|Stewie|Hudson; Lyle the Robot; Chadley; Julie
Served in uniform, in peace or war|war/Navy/Iraq|Herbert; Carter; Franz Gutentag; Quagmire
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

The Griffins have lived there|Griffins/family|Bumblescum; London~stay in London; Italy~reluctant locals; New Quahog
On the Rhode Island map|Rhode Island/Providence/Block Island|Weekapaug; Narragansett Beach; Providence; Block Island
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
Where Brian and Stewie went the ordinary way|Brian/Road to|Aspen~travel by truck and helicopter to Aspen; The North Pole; India; Vermont
Where Peter went on his own business|Peter|Ireland~He heads to Ireland; Atlantic City; Chicago^2~business trip to Chicago; Kentucky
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
First names you rarely hear|.|Elmer~Full name: Dr. Elmer; Dignified; Jonathan^2~first name is Jonathan; Mortimer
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
It hurt Brian|Brian|A box of chocolates~whole box of Valentine; A hernia~Brian\'s hernia bursts; A passing bus^2~passing bus hits Brian; His own collar~with his own collar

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

Peter has passed himself off as one|.|Mel Gibson~impersonates Mel Gibson; Joe~Peter pretends to be Joe; A brave single father~brave single father; A war veteran~perks of posing as veterans
Brian has passed himself off as one|.|A millionaire~Brian pretends to be a millionaire; Just a very hairy man~simply a very hairy man; Another couple's pet dog~posing as the couple's new pet dog; A born-again Christian~so Brian pretended to be one too
Stewie has passed himself off as one|.|A girl named Karina~Stewie dresses as a girl named Karina; Brian's nurse~with Stewie as his nurse; A teen actor~undercover as a teen actor; Meg's troubled son~passes Stewie off as her
Quagmire has passed himself off as one|.|A dead man^2~homemade video of his death; Lois's husband^2~passes Quagmire off as her husband; A dog lover~Quagmire pretends to love dogs; A rich old husband~husband is Quagmire in disguise

Meg has had this job|.|Lifeguard~Meg finds peace as a lifeguard; Foot model?2~only her feet are wanted; Pancake house waitress~Meg waits tables at a pancake; Airport worker~Meg's job at the airport
Lois has had this job|.|Flight attendant~becomes a flight attendant; Mail carrier~Lois joins the postal service; Stand-up comic^3~Lois becomes a hit stand-up comic; Boxer~Lois stumbles into a boxing match
Brian has had this job|.|Cab driver~Brian becomes a cab driver; Real estate agent~slick real estate agent; Guide dog~Brian takes a job as Carter's guide dog; Radio host~Brian gets a radio show
Peter has had this job|.|Press secretary~Donald Trump's press secretary; Night watchman~new night watchman; Fisherman~becomes a fisherman; Supreme Court justice~lands on the Supreme Court

Lois was hooked on it|.|Painkillers~Lois gets hooked on the painkillers; Shoplifting~Lois gets hooked on shoplifting; A pumpkin spice latte~Hooked on a seasonal latte; Casino games~Lois is hooked on gambling
Peter was hooked on it|.|Energy drinks~Peter's energy drink habit; "Surfin' Bird"~Peter plays Surfin' Bird until; Van Halen~Hooked on Van Halen; Cigarettes^3~Peter takes up cigarettes himself
Stewie was hooked on it|.|Cough medicine~Stewie gets hooked on the cough medicine; Vaping~Chris and Stewie take up vaping; Memes~Stewie becomes so obsessed with memes; A tanning bed~tan-obsessed Stewie
Brian was hooked on it|.|Cocaine~Brian gets hooked on cocaine; Playing the stock market~Brian keeps chasing profits; ADHD pills^3~starts taking them to power through; Life on Garbage Island~lazy island life suits him

What somebody was called before|.|Skippy~called him Skippy; Shredder~his old name was Shredder; Joanna?2~librarian named Joanna; Montclair~given name is Montclair
Somebody's wife, real or not|wife/remarried|Lorraine@-~divorced three times, from Lorraine; Nicole; Rachel@-~remarried in New Orleans, to Rachel; Marian@-~his wife, Marian, who is imaginary
False names somebody has used|.|Karina?2@-~girl named Karina; Lando@-~teenager named Lando; Noah@-~calling himself Noah; Doug@-~calling himself Doug
Pets|cat/dog/rabbit|Jesse@-~Jesse, an elderly dog; James@-~His cat James; Steven@-~rabbit named Steven; Mittens@-~her cat Mittens

"Death" is missing from the title|.|___ Lives; ___ Has a Shadow; ___ Is a Bitch; Chitty Chitty ___ Bang
"Dog" is missing from the title|.|___ Gone; ___ Bites Bear; Dead ___ Walking; The Heartbreak ___
"Wife" is missing from the title|.|The Giggity ___; Take My ___?4; A ___-Changing Experience; Whistle While Your ___ Works
"Baby" is missing from the title|.|___ Not on Board; ___ Got Black; ___, You Knock Me Out; ___, It's Cold Inside

"Love" is missing from the title|.|Must ___ Dogs; ___ Thy Trophy; We ___ You, Conrad; Jungle ___
"Fat" is missing from the title|.|Into ___ Air; ___ Gun; The ___ Lotus; Saturated ___ Guy
"Old" is missing from the title|.|Grumpy ___ Man?2; ___ World Harm; No Country Club for ___ Men; Rich ___ Stewie?2
"Girl" is missing from the title|.|Call ___; ___, Internetted; ___friend, Eh?; Pumpkin Spice ___s

"Father" is missing from the title|.|Fore, ___; The ___, the Son, and the Holy Fonz; The Courtship of Stewie's ___; Brian's a Bad ___?4
"Chris" is missing from the title|.|No ___ Left Behind; ___ Cross; Run, ___, Run; Peter, ___ & Brian
"Quagmire" is missing from the title|.|I Take Thee ___; ___ and Meg?2; Meet the ___s; The Lois ___
"Big" is missing from the title|.|___ Man on Hippocampus; The ___ Bang Theory; ___fat; ___ Trouble in Little Quahog

"Guy" is missing from the title|.|German ___; Coma ___; Roasted ___; Love Story ___
"Family" is missing from the title|.|___ Gay; ___ Goy; ___ Cat; The Griffin ___ History
"Meg" is missing from the title|.|___ Stinks!?4; Martian ___?1; Better Off ___; ___ Goes to College
"Peter" is missing from the title|.|___ Problems?2; Tea ___; I Am ___, Hear Me Roar; The ___ Principal

"Christmas" is missing from the title|.|___ Guy; ___ Crime; ___ Is Coming; Don't Be a Dickens at ___
"Boy" is missing from the title|.|___s Do Cry; ___s & Squirrels; ___'s Best Friend; The ___s in the Band
"Adventure" is missing from the title|.|Island ___; Stu and Stewie's Excellent ___; Stewie, Chris, & Brian's Excellent ___; The New ___s of Old Tom
"Meg" is missing from the title|.|Hard Boiled ___; The Chicken or the ___; White ___ Can't Jump?2; Quagmire and ___

Famous, and lived with or near the Griffins|.|Rob Gronkowski~Gronkowski moves in behind the Griffins; Chevy Chase?3~New neighbors Chevy Chase and Dan Aykroyd; Dan Aykroyd~New neighbors Chevy Chase and Dan Aykroyd; O.J. Simpson~golf with O.J. Simpson and brings him home
Famous, and went out with a Griffin|.|Jennifer Love Hewitt~he dates Jennifer Love Hewitt; Taylor Swift~Taylor Swift accepts Chris's invitation; Lauren Conrad~wakes up beside reality star Lauren Conrad; Cheryl Tiegs~great love, Cheryl Tiegs
Famous, and got hurt by somebody from Quahog|.|Will Ferrell~Los Angeles to punch Will Ferrell; Justin Bieber~knocks out Justin Bieber; Homer Simpson^1~drives Peter and Homer into an epic brawl; William Shatner~run over William Shatner
Famous, and used to be president|.|Bill Clinton^2; Abraham Lincoln; George W. Bush; Ronald Reagan

How old somebody turned out to be|.|61~gives his age as 61; 35~shows him at 35 as an unremarkable; 52~He is 52 but told; 46~turned 46 at a party
Money the Griffins came into|.|$150,000~gets .150,000 thanks; $50,000~worth .50,000 to the Griffins; $10,000~win .10,000 from a bottle; $1.5 million~until .1.5 million pours in
Money somebody owed, or was asked to pay|.|$34,000~Unable to pay a .34,000; $18 million~ran up .18 million in debt; $100 million?2~bids .100 million; $600~Potato Head that costs .600
How many there were|.|113 messages~left 113 phone messages; 30 burgers~Thirty burgers in one sitting; 41 hot dogs~until Chris finished 41; 200,000 tickets~200,000 lottery tickets

Left behind by a death|widow/After Muriel's murder/late husband|Mort; Jillian; Evelyn; Lucy Stools
Divorced|divorce/ex-wife|Tom Tucker; Evil Monkey; Principal Shepherd; Donna~Donna divorced her first
Almost married a Griffin|marry/marri/wedding/altar/engagement|Prince Faisal@-~Prince Faisal planned to marry; Michael Milano; Alana Fitzgerald; Rita
Has killed somebody|kill/strangle|Mrs. Lockhart^1~She killed her husband herself; Penelope; Diane Simmons^1; Quagmire^12

Birds|chicken/ostrich/macaw|Ernie@giant-chicken; Eddie the Ostrich; Gonzo the Parrot; Nicole
Dogs|dog/greyhound/stray|Ellie; Seabreeze; Jasper; George Townsend
Cats|cat|Pouncy; Principessa; Mittens@-; Miss Tiggywinkles
Never alive, but somebody got attached|.|Rupert; Oscar the Bear; Heather; Eduardo?3~named it Eduardo and kept it

Cannot hear, or cannot see|deaf/blind/hearing|Stella^2; Gary^3@-~deaf brother named Gary; Greased-up Deaf Guy; Kate
Works, or worked, at the brewery|brewery|Opie; Fouad; Angela; Preston Lloyd
Quagmire's family|Quagmire/Glenn|Ida Davis; Brenda Quagmire; Crystal Quagmire; Courtney
Makes a living from the law|judge/lawyer/police|Joe; Nora; Judge Blackman; Brick Baker

Shared the womb with a twin|twin|Tom Tucker^4; Chris^3; Meg^23; Stewie
Was born with, or used to have, another name|.|Quagmire~born Glenn Quagglechek; Rallo~given name is Montclair; Elle Hitler~librarian named Joanna; Mr. Weed~was born a Bermudagrass
Goes to high school in Quahog|school|Neil; Connie; Ruth; Pam
Quahog 5 News|anchor/report|Joyce Kinney^2; Diane Simmons^2; Ollie Williams; Tricia Takanawa

Turned out to be a robot, or was built as one|robot|Miley Cyrus^2; Robot Brian; Lyle the Robot^4; Ted B.@-
Singers|sing/song/band|Conway Twitty; Frank Sinatra Jr.; Anne Murray; Taylor Swift
Nice at first, but had a secret plan|.|Alana Fitzgerald~schemes to replace her; Mahmoud~he was a terrorist using Peter; Pouncy~Her goal was to turn Meg; George Townsend~His real aim was payback
Stewie's friends, for a while|Stewie|Hudson; Scotty Jennings; Julie; Chadley

Peter and Chris did it together|.|Sold fake memorabilia~Peter and Chris start selling phony; Went to fat camp~gets him and Peter sent to fat camp; Raided hotel breakfasts~Peter and Chris sneak into hotel breakfast; Went bear hunting~takes Chris hunting
Peter and Meg did it together|.|Skipped a college interview~skip the interview; Won at basketball~but only when Peter is shouting insults; Made her an internet star~Peter pushes Meg toward web stardom; Learned to throw a ball~Meg gives him the push that he needs
Stewie and Chris did it together|.|Sold toy oven pizza~backyard pizzeria out of a toy oven; Raised a baby squirrel~Chris and Stewie nurse an orphaned baby squirrel; Took up vaping?1~Chris and Stewie take up vaping; Went to a lake house~lures his brother to a lake house
Stewie and Brian did it together|.|Sold bee honey~Brian's idea to sell the honey; Sold taffy as medicine~peddle it as a miracle cure; Ran a bed-and-breakfast~open a bed-and-breakfast; Posed as chiropractors~pose as chiropractors

Turned out to be worth real money|.|A coin under the carpet~rare old coin found under the carpet; A misprinted dollar~misprinted dollar worth a fortune; A toy found inside Peter~rare G.I. Joe inside Peter; A Banksy on Peter's face~Banksy painted on Peter's face
Peter took it|.|Lois's brooch~grabs Lois's childhood brooch; Jet fuel~steals jet fuel; A Mel Gibson sequel~steals an unwanted Passion; A chief's skull~digs up a Native American chief's skull
Stewie lost it, or had it taken|.|His tricycle^2~tosses out Stewie's tricycle; His Halloween candy^2~Stewie's Halloween candy keeps vanishing; His teddy bear~Brian accidentally sells Rupert; His monkey~gotten rid of Stewie's monkey
The whole town made a fuss over it|.|A treasure map~placemat is a genuine treasure map; A parade trophy~turn on one another when the trophy vanishes; A brewery founder's statue~fight over his statue; A nativity scene~cancels Christmas until the culprit

Voiced by Nicole Sullivan|Voiced by.*Nicole Sullivan|Muriel?4; Stacy; Joan; Amber
Voiced by John Viener|Voiced by.*John Viener|New Brian; Derek; Fjurg; Tomik and Bellgarde
Voiced by Danny Smith|Voiced by.*Danny Smith|Buzz Killington; The Salesman; Al Harrington; Ernie@giant-chicken
Voiced by Alex Borstein|Voiced by.*Alex Borstein|Pearl Burton; Elle Hitler; Aunt Marguerite; Nicole

Voiced by Seth MacFarlane|Voiced by.*Seth MacFarlane|Carter; Dr. Hartman; Seamus; Jake Tucker
Voiced by Mike Henry|Voiced by.*Mike Henry|Rallo^4; Consuela; Herbert; Greased-up Deaf Guy
Voiced by Alex Borstein|Voiced by.*Alex Borstein|Barbara; Tricia Takanawa; Loretta^4; Natalia
From Cleveland's side of the family|Cleveland|Donna; Roberta; Broderick@-; Cookie@-~his mother Cookie

TV shows the Griffins acted out|.|The Bear?3~The Bear, The Dropout; Succession~Game of Thrones, Succession; Game of Thrones~Game of Thrones, Succession; The Dropout~The Bear, The Dropout
Movies the Griffins acted out|.|The Silence of the Lambs~The Silence of the Lambs, with; American Beauty~American Beauty, and Forrest Gump; Forrest Gump~American Beauty, and Forrest Gump; Return of the Jedi~retelling Return of the Jedi
Fairy tales and school books, as told by Peter|.|Jack and the Beanstalk~Jack and the Beanstalk; Cinderella~roles: Cinderella; Of Mice and Men~classics.*Of Mice and Men; The Great Gatsby~classics.*Great Gatsby
Bible stories the Griffins acted out|.|Noah's Ark~tales: Noah's Ark; Adam and Eve~tales: Noah's Ark, Adam and Eve; The Last Supper~Last Supper; The Nativity~loose account of the Nativity

Plays put on in Quahog|.|Hamlet~triple bill is made up; The Odd Couple~triple bill is made up; To Kill a Mockingbird~triple bill is made up; The King and I~stages The King and I
Love stories, as acted out by Quahog|.|Romeo and Juliet^1~Romeo and Juliet, Helen; Helen of Troy~Helen of Troy; Fatal Attraction~Fatal Attraction; Dirty Dancing~Joe's story recasts this romance
History, as acted out by Quahog|.|The French Revolution~lead roles: the French; The Civil War~the Civil War, and World; World War II^4~Civil War, and World War II; The Oregon Trail~take the Oregon Trail
Brian and Stewie went there by time machine|.|The Titanic~aboard the Titanic; The Renaissance~travels to the Renaissance; Warsaw in 1939~Warsaw as the Nazis; The first episode~the day of the show's first episode

Sports did them in|swimming/ball/stunt/football|Horace; Stryker Foxx^2; Angela; Mr. Trampledon@-
Fell, or something fell on them|fell/fall|Francis; Franz Gutentag; Vivienne; Loretta
Shot|shot/fired/wound|Big Fat Paulie; Bobby Briggs~but the wound was fatal; Diane Simmons^2; Vern and Johnny
Choked, or had a heart attack or a stroke|heart/stroke/choked|Thelma; Charles Yamamoto; Dr. Pritchfield; Mr. Weed

"Hard" is missing from the title|.|Rock ___; ___ Boiled Meg; ___ Times at Adam West High?4; Breaking Out Is ___ to Do
"Back" is missing from the title|.|___ to the Pilot; ___ to the Woods; Welcome ___, Carter; Brian Goes ___ to College
"Not" is missing from the title|.|___ All Dogs Go to Heaven; Baby ___ on Board; Forget-Me-___; Believe It or ___, Joe's Walking on Air
"West" is missing from the title|.|Old ___; Wild Wild ___; Adam ___ High; A Few More Ways to Die in the ___

"Man" is missing from the title|.|Big ___ on Hippocampus; The Old ___ and the Big 'C'; ___-Fest Destiny; The Most Interesting ___ in the World
"Stewie" is missing from the title|.|Tall ___; Get ___; Chap ___?1; The Talented Mr. ___
"Brian" is missing from the title|.|___ & Stewie; ___'s Play; ___'s a Bad Father; The Former Life of ___
"Griffin" is missing from the title|.|___ Winter Games; The ___ Family History; Mr. ___ Goes to Washington; Encyclopedia ___

Played by a Griffin in the Star Wars specials|.|Luke Skywalker~Chris as Luke; Han Solo^4~Peter as Han Solo; Princess Leia~Lois is Princess Leia; Chewbacca~Brian as Chewbacca
Played by a neighbor in the Star Wars specials|.|Boba Fett~Ernie plays Boba Fett; Obi-Wan Kenobi~Herbert: He is Obi-Wan; C-3PO~Quagmire supplies the voice; The Emperor~Carter plays the Emperor
Star Trek crew|Trek/Kirk/Enterprise/crew|Captain Kirk; Picard; Spock; Ensign Ricky
Somebody Peter has been, for a while or in a story|.|Lando Griffin^2@-~cool new student Lando Griffin; Maverick~hotshot pilot Maverick; Mac Bookpro; Griffin Peterson~he was once Griffin Peterson

A regular's brother|brother|Lacrosse@-; Broderick@-; Tim@-; Gary@-
A regular's husband or wife|husband/wife/remarried|Rachel@-~remarried in New Orleans, to Rachel; Juan?4@-~husband named Juan; Wendell~husband named Wendell; Jeffrey~marrying Jeffrey
A regular's mother|mother/parents|Irene@-~mother, Irene; Thelma; Biscuit@-; Cookie@-~his mother Cookie
A regular's son|son|Rodrigo@-; Woody@-~a son named Woody; Nugget; Dylan

Stewie could not stand them|Stewie|Brad; Victor@-~Victor, Stewie's rival; Tyler@-; Doug?4
Stewie fell for them|Stewie|Olivia Fuller; Janet from Daycare; LaDawn; Susie^1
Has something of Stewie in them|Stewie|Bertram^1; Boston Stewie; Evil Stewie^1; Stu@-~his adult self, Stu
Stewie's friends, for a while|Stewie|Hudson; Chadley; Scotty Jennings; Lyle the Robot

Peter has fought them, or tried to|fight/fought/brawl/beat/match|Ernie@giant-chicken; Mr. Washee Washee; Kyle; Liam Neeson~he could beat this action star
Peter's best friend for a while|Peter|Stryker Foxx; Mahmoud; James Woods; Billy Finn
Peter was with them, in one story or another|Peter|Gretchen Mercer; Scott; Jennifer Love Hewitt; Molly Ringwald
Peter's family|Peter|Karen^1; Chip Griffin; Mickey; Thelma

Lois went out with them once|Lois|Ross Fishman; Gene Simmons; Jerome; Naomi and Dale~Naomi shared a room with Lois
Lois has had it in for them|Lois/She|Dottie; Deirdre Jackson; Stephanie the Bully; Connie~Lois got her expelled
Lois's family|Lois|Babs; Jacqueline@-; Carol; Patrick
Made Lois jealous|.|Heather@-~treated her so well that Lois; Kimi~made Lois so jealous; Tatum^3~Lois was sick with envy; Bonnie~photo that will out-like Bonnie

In Quagmire's family|Quagmire/Glenn/mother to|Ida Davis; Crystal Quagmire; Brenda Quagmire; Courtney?2
Quagmire fell in love with them|Quagmire|Cheryl Tiegs~He lost Cheryl Tiegs; Joan; Sonja; Sujin
Quagmire's cats|cat|Principessa; James@-~His cat James; Buttercup@-; A whole cafe's worth~take all the cats home
Belongs to Quagmire|Quagmire|Biplane; A trap for a couch~couch is a trap; An emergency DNA kit~DNA kit that Quagmire keeps; A ventriloquist's dummy~his old ventriloquist act

Cleveland has had this job|.|Auctioneer~fast-talking auctioneer; Mail carrier~found steadier work delivering mail; Therapist~Cleveland becomes a therapist; Deli owner~His deli was wiped out
It knocked out Cleveland's bathtub|bathtub/tub|A tank~Peter's tank blows open; A missile~sets off a missile; A stolen giraffe~giraffe that Peter stole; Brian, out a window~Peter throws Brian out a window
Married Cleveland, or went out with him|Cleveland|Loretta; Donna; Bernice?4; Carolyn
In Cleveland's family|Cleveland/Rallo|Broderick@-; Rallo; Roberta; Cookie@-~his mother Cookie

You would find it at Joe's|.|A home theater~home theater with its own; A room of clues~whole room at home filled with clues; The street's only paid cable~only person on Spooner Street who pays; A pool called Joehio?3~annexes Joe's pool
You would find it at Carter's|.|A Rancor in a pit~Rancor in a pit; A vault with an odd question~His vault has; A greyhound track star~prize greyhound; A copy of a childhood pond~copy of the pond
You would find it at the Griffins'|.|A panic room~Trapped in the panic room; A tunnel to the Clam~digs a tunnel to the Clam; A friendly closet monkey~Evil Monkey in his closet; An attic man cave~claims the attic
Mayor West's business|.|A life raft in his stomach~a life raft, and a magazine; A gold cereal frog~gold cereal frog; A hunt for a water thief~stealing his water; Graves sealed with cement~graves sealed

Meg fell for him|.|Eli~falls in love with a local boy named Eli; Kent~Kent, the boy she adores; Seymour~charming crook, Seymour; Tom Brady~Tom Brady hires Meg
Chris fell for her, or she fell for him|.|Mrs. Lockhart~Chris has a crush on new teacher Mrs; Lindsey~Chris dates Lindsey; Isabella~girlfriend Isabella; Anna~named Anna takes a liking to Chris
Brian fell for her|.|Jess~Brian falls for Jess; Carmen~food vendor Carmen; Ellie~show dog named Ellie; Rita~older woman, Rita
Stewie fell for her|.|Janet~girl named Janet; Liddane?3~babysitter Liddane; Olivia~child star Olivia; Penelope~Stewie meets Penelope

The guys went there together|.|South Korea~soap opera in South Korea; Fire Island~proves to be Fire Island; New Orleans^3~take off for New Orleans; San Francisco^2~San Francisco put the guys
Stewie and Brian went there|.|India~drags Stewie to India; Garbage Island~travel to Garbage Island; Russia~Stewie, and Meg to Russia; China~Stewie drags Brian there
The whole family ended up there|.|Italy~On vacation in Italy; Amish country~strands the Griffins in Amish; Oregon~plan to drive to Oregon; Springfield~land in Springfield
Lois went, and left Peter at home|.|Paris^2~trip to Paris; The tropics~run off to the tropics; Washington^3~class trip to Washington; A cruise~Lois goes on a cruise without

Peter opened it|.|A bar in the basement~opens a bar in his basement; A raunchy TV station~his own raunchy TV station; A food truck~launches a food truck; A detective agency~open a detective agency
Brian and Stewie ran it|.|A canceled coffee shop~inherit a coffee shop; An edgier kids' band~edgier kids' band; An improv duo~flailing improv duo; An Italian restaurant~open an Italian restaurant
Lois ran it|.|A cookie shop^1~open a cookie shop; A bootleg latte business^4~start a bootleg business; A local theater~takes over the local theater; A walking group~Lois's walking group
Meg or Chris ran it|.|A toy oven pizzeria?2~pizzeria out of a toy oven; A tear-powered bakery~tears make amazing cookies; Videos of sitting on food~videos of him sitting on food; A shady video business~shady video business

It happened to Peter|.|Lost his fingers~blows off Peter's fingers; Went blind?2~goes blind, yet; Got a high voice~ends up with a high voice; Hair turned white~hair turns white
It happened to Joe|.|Got a leg transplant~leg transplant gets Joe; Was paralyzed from the neck down~paralyzed from the neck down; Became a party animal~sleepwalking party animal; Got a glass eye~has a glass eye because
It happened to Brian|.|Lost his teeth~costs Brian his teeth; Broke his leg?1~Laid up with a broken leg, Brian; Woke up with a Cuban accent~Cuban accent; Found out he had a brain tumor~find a brain tumor
It happened to Stewie|.|Got scoliosis~diagnosed with scoliosis; Got a concussion~Stewie through a concussion; Caught cooties~fatal case of cooties; Had to live in a bubble~in a sterile bubble

Peter went through a phase as one|.|Redneck~Peter turns redneck; Pirate~become a pirate; Feminist~sensitive feminist; Millennial~full-blown millennial
Brian went through a phase as one|.|Republican~gung-ho Republican; Runner~throws himself into running; Right-wing hero~unwilling right-wing hero; Sought-after singer~sought-after singer
Stewie went through a phase as one|.|Muscle-bound bully^1~muscle-bound bully; Hardened convict~hardened convict; Ordinary baby~ordinary baby; English lord~grand English manor
Meg went through a phase as one|.|Basketball star~becomes a basketball star; Terrific homemaker~terrific homemaker; Olympic biathlete~Olympic biathlete; Roller derby player~roller derby team

An animal Peter got attached to|.|A pirate's parrot~pet parrot inspires; A dolphin~Billy, a dolphin; Birds in his beard~rare birds nest; Hitler's old macaw~ancient macaw
A creature Stewie got involved with|.|An evil turtle~turtle named Sheldon; A hive of bees~Stewie keeps bees; Water bears~tribe of water bears; A toy panda~new toy panda
An animal Brian had trouble with|.|A skunk~sprayed by a skunk; A shelter kitten?4~attacks a shelter kitten; A dog in the road~runs over a dog; A champion greyhound~champion greyhound
An animal Quagmire had to deal with|cat/kittens/feline|Principessa; Buttercup's kittens@-~kittens made Quagmire; A whole cafe of cats^3~opens a cat cafe; A singing army of cats^3~feline army

It went into Peter|.|A rare G.I. Joe~G.I. Joe inside Peter; Unlimited burgers~unlimited burgers; A whole Thanksgiving turkey~eats the turkey; Kerosene~homemade version with kerosene
It went into Stewie|.|Too much Communion wine~Communion wine; A grape~choking on a grape; Steroids~injected with steroids; Too much cough medicine~hooked on the cough medicine
It went into Brian|.|Magic mushrooms~magic mushrooms; ADHD pills^2~pills for ADHD; Tainted Play-Doh~tainted Play-Doh; Chocolate cake?1~chocolate cake caught
They sold it to the public|.|Saltwater taffy~saltwater taffy; Honey~sell the honey; Cookies made with tears~tears make amazing cookies; Bootleg lattes~start a bootleg business

Peter founded it, or made it|.|Petoria~founds Petoria; New Quahog~founds New Quahog; The church of Fonzie~church devoted to Fonzie; A chick flick~chick flick of his own
Stewie built it|.|A shrink ray~builds a shrink ray; A weather machine~builds a weather machine; A better best friend~builds himself a robot; A machine to enter his dreams~builds a machine that sends Brian
Brian wrote it|.|A novel that sold no copies~book sells no copies; A script that became a sitcom~Brian's serious script; A hit play~his hit play; A kind article about Meg~kind magazine article
Lois made it|.|A steamy old movie?1~once made an adult film; A folk duo^1~revive their folk duo; A comedy act~hit stand-up comic; A staging of The King and I~stages The King and I

Moved in with the Griffins|.|Principal Shepherd~Movin' In .Principal Shepherd; Kevin James~star Kevin James; Billy Finn; Dylan~Dylan, who is dropped off
Moved in down the street|.|Joe~new neighbor Joe; Rob Gronkowski~Rob Gronkowski moves in; Chevy Chase~neighbors Chevy Chase; Brick Baker~neighbor is Brick
Had a Griffin move in with them|.|Consuela~live with Consuela; Herbert~live with Herbert; Rush Limbaugh~moves in with his new idol; Jillian~moves in with Jillian
Took a Griffin's place for a while|.|Vinny^1~greyhound named Vinny; New Brian^1~called New Brian; James Woods~takes over his house; A hologram~hologram of his best self

Has been Peter's boss|.|Angela~his boss Angela; Preston Lloyd~his boss, Preston; Bert and Sheila~bosses Bert and Sheila; Mr. Weed
Worked beside Peter at the brewery|brewery|Opie; Fouad; Stella; Cleveland?3~outshines Peter at the brewery
In the business of making people better|psychiatrist/psychologist/paramedic/doctor|Dr. Hartman; Dr. Kaplan; Dr. Pritchfield; Stryker Foxx
In the business of teaching|teacher|Mr. Berler; Miss Emily; Lucy Stools; Mrs. Lockhart

What Peter did|.|Kidnapped the Pope~kidnaps the Pope; Burned down a pharmacy~burning it down for the insurance; Blew up a hospital wing~blown up a children's hospital; Got rich growing meth~meth pays better than crops
What Lois did|.|Stole the Christmas presents~steals the presents; Kidnapped the witnesses~kidnaps the witnesses; Went on a shoplifting spree~hooked on shoplifting; Robbed a coffee shop^3~rob the coffee shop
What Meg did|.|Hid a convict~hides her escaped convict; Stole from the elderly~stealing from the residents; Drove a getaway car~driving his getaway car; Ran over William Shatner~run over William Shatner
What Brian did|.|Took the mayor hostage~takes the mayor hostage; Hit a nativity scene~plows into Mayor West's nativity; Got busted for possession~Busted for possession; Helped fake a movie?1~never intend to make

Peter on the air|.|A children's program~children's program of his own; A talk show for men~talk show for men; Made-up news~makes up the news; An angry news segment~hit news segment
Stewie on the air|.|A peanut butter commercial~peanut butter commercial; A crude morning zoo~crude morning zoo; A part as Karina~girl named Karina to land; Field reports for Channel 5~reporting on location
Lois on the air|.|Fox News~Hired by Fox News; A slip on live TV~slips on live TV; A basement folk act^1~revive their folk duo; An exposed old film~Joyce broadcasts it
Meg on the air|.|Refrigerator Meg~Refrigerator Meg; A dating show~chicken suit on a dating show; A daytime talk show~daytime talk show; A live kiss with Neil~broadcasts their pity kiss

Peter's day in sports|.|Joining the Patriots~signs him to the Patriots; Jousting~dream of jousting; Wrestling his sister~meets her in the ring; A ceremonial first pitch?2~with the first pitch
Chris's day in sports|.|Pitching for real~gifted pitcher; Speed walking~brilliant speed walker; Winning an eating contest~victory in an eating contest; Working at a golf course~golf course job
Stewie's day in sports|.|Olympic gymnastics~Olympic gymnastics; A ski race~loses a ski race; Swim class~Outshone in swim class; A tennis tournament~tennis club tournament
Lois's day in sports|.|Boxing^1~natural, since she pictures; Bowling with the guys~sick Peter at bowling; Martial arts~learns martial arts; A Red Sox fantasy camp^1~Red Sox fantasy camp

Peter has been at the wheel of it|.|A tank~car money on a tank; A forklift~driving a forklift; A pickup truck~buys a pickup; A fishing boat~buys a boat, becomes
Stewie has been at the wheel of it|.|A tiny Range Rover~kid-size Range Rover; A tricycle~out Stewie's tricycle; A big wheel~Stewie's big wheel; A stolen car in Aspen~flees in a stolen car
Brian has been at the wheel of it|.|A Prius~wrecks his Prius; A loaner Hummer~loaner Hummer; A cab~becomes a cab driver; A boat he won?1~Brian wins a boat
Somebody else gets around in it|.|A Cadillac Escalade~drives a Cadillac Escalade; A purple motorcycle~purple motorcycle; High-wheeled bicycles~high-wheeled bicycles; A van full of Froot Loops~crushed Froot Loops

Famous, and got mixed up with Peter|.|Vladimir Putin~writes to Vladimir Putin; Ryan Reynolds~visiting star Ryan Reynolds; Brad Pitt~Peter protests when Brad Pitt; O.J. Simpson~golf with O.J. Simpson
Famous, and got mixed up with Meg|.|Luke Perry^1~actor Luke Perry; Tom Brady^1~Tom Brady hires Meg; Donald Trump^1~crosses a line with Meg; William Shatner~run over William Shatner
Famous, and got mixed up with Brian|.|Bill Maher~Bill Maher takes him apart; Rush Limbaugh~heckle Rush Limbaugh; George R. R. Martin~pitch George R. R. Martin; Mark Twain?4~Brian brings Mark Twain
Famous, and got mixed up with Stewie|.|Will Ferrell~punch Will Ferrell; Miley Cyrus~Stewie befriends Miley Cyrus; A tiny Tom Cruise~miniature Tom Cruise; Taylor Swift~Stewie grills Taylor Swift

Quagmire, on the side|.|Gigolo~working as a gigolo; Korean soap star~acted in a soap opera; Ventriloquist~old ventriloquist act; Folk singer^4~hit folk duo
Cleveland, on the side|.|Santa at the festival^4~job of Santa; Calendar model~saucy calendar; Therapist~becomes a therapist; Cuban baseball player~Cuban baseball defector
Joe, on the side|.|Children's author~Joe publish a children's; Extreme sports show-off~extreme sports show-off; Camp dance teacher~camp dance instructor; Decathlon athlete~enters him in a decathlon
Peter, on the side|.|Movie star~teach him about life as a big man; Talent agent~Tom Tucker's agent; DJ~try being a DJ; Private eye~private eye Mac Bookpro

Swansons, by blood or by marriage|Joe/Bonnie/Swanson|Bud; Kevin; Susie; Denise@-~sister Denise
Goldmans, by blood or by marriage|Mort/Neil|Muriel; Neil; Rachel@-~remarried in New Orleans, to Rachel; Jennifer Love Hewitt?4~His niece is actor Jennifer
On Lois's side of the family|Lois|Babs; Carol; Patrick; Aunt Marguerite
On Peter's side of the family|Peter|Karen; Mickey; Chip Griffin; Nate Griffin^3

A secret Peter had|.|Born in Mexico~he was born in Mexico; A wife before Lois~had a wife before Lois; A hidden credit card~secret credit card; Meals at Bonnie's house?2~sneaks off to enjoy Bonnie's
A secret Lois had|.|An adult film~once made an adult film; Jewish roots^4~Lois has Jewish roots; A brother in an institution^4~secret brother her parents hid; A husband who was not Peter~passes Quagmire off as her husband
A secret Quagmire had|.|No hair under there~living as a bald man; A soap opera past~once acted in a soap opera; Dating Elle Hitler~secret girlfriend is Elle; Working as a gigolo~working as a gigolo
A secret Carter had|.|A cure for cancer~hiding a cure for cancer; An affair with the nanny~had an affair with the woman; Toxic chemicals in the beer~toxic chemicals; A sunny side for an orphan~being a loving father

Stewie played the part|.|Darth Vader~pint-size Stewie as Darth; Hannibal Lecter~Stewie as Hannibal; Elton John~Stewie as Elton; Sherlock Holmes~Stewie plays Sherlock
Peter played the part|.|A Top Gun hotshot~hotshot pilot Maverick; Jim Morrison~Peter as Jim Morrison; A hefty James Bond~hefty James Bond; An Old West outlaw~outlaw Peter hunts
Quagmire played the part|.|A fading tennis star~fading tennis star; A castaway?2~Quagmire is a castaway; The inventor of aerobics~inventor of aerobics; A painful variety host~painful 1960s variety show
Lois played the part|.|Princess Leia~Lois as Leia; A big-city pie executive~pie executive Lois; A thieving schoolteacher~schoolteacher, Lois; A glamorous client~glamorous Lois to find

"Road" is missing from the title|.|___ to Rhode Island; ___ to Europe; ___ to Germany; ___ to India
"High" is missing from the title|.|___ School English; Adam West ___; Fast Times at Buddy Cianci Jr. ___; ___ School History
"Quahog" is missing from the title|.|Hell Comes to ___; April in ___; Big Trouble in Little ___; Candy, ___ Marshmallow?4
"White" is missing from the title|.|The Thin ___ Line; Single ___ Dad; ___ Meg Can't Jump; Gift of the ___ Guy

"World" is missing from the title|.|Twain's ___?4; Old ___ Harm; The Kiss Seen Around the ___; The Most Interesting Man in the ___
"Goes" is missing from the title|.|Mr. Griffin ___ to Washington; Brian ___ Back to College; Stewie ___ for a Drive; Meg ___ to College
"Take" is missing from the title|.|I ___ Thee Quagmire; ___ My Wife; ___ a Letter; ___ This Job and Love It
"Two" is missing from the title|.|One If by Clam, ___ If by Sea; Peter's ___ Dads; The Man with ___ Brians; Tiegs for ___

Meg's love life|Meg in love episodes|Amish Guy; Hard Boiled Meg; Friends Without Benefits; Meg's Wedding
Chris's love life|Chris in love episodes|Baby Got Black; Encyclopedia Griffin; Dearly Deported; Extra Large Medium
Brian's love life|Brian falls in love|Road to India; The Blind Side; We Love You, Conrad; Bri-Da
Stewie's love life|Stewie in love|Dammit Janet; Martian Meg?1; The Marrying Kind; Take a Letter

Meg gets a job|Meg gets a job|This Little Piggy; Lifeguard Meg; Save the Clam; Hell Comes to Quahog^4
Lois gets a job|Lois gets a job|Take a Letter; Fox-y Lady; Baby, You Knock Me Out; Peter Problems?4
Brian gets a job|Brian gets a job|Deep Throats; Brian the Closer; The Finer Strings; Mother Tucker
Peter gets a job|Peter gets a job|Trump Guy; Drunk with Power; A Fish Out of Water; How the Griffin Stole Christmas

Somebody should not be driving|Trouble behind the wheel|Boy's Best Friend; Girl, Internetted; I Never Met the Dead Man; Stewie B. Goode
A lot of it happens in the air|Up in the air|Airport '07; Space Cadet; Death Has a Shadow; Turban Cowboy
A lot of it happens at sea|Lost at sea|Lawyer Guy; Perfect Castaway?4; Stewie Kills Lois; Row v. Wade
Somebody leaves the country|Out of the country|Road to Germany; La Famiglia Guy; Scammed Yankees; Candy, Quahog Marshmallow

A Peter and Meg story|Peter and Meg|Meg Stinks!; White Meg Can't Jump; Trump Guy; Pitch Imperfect
A Peter and Chris story|Peter and Chris|Killer Queen; Girlfriend, Eh?; Fore, Father; Carny Knowledge
A Stewie and Chris story|Stewie and Chris|The Talented Mr. Stewie; Boys & Squirrels; Secondhand Spoke; Dog is My Co-Pilot?4
Brian and Stewie at war|Brian versus Stewie|Patriot Games; The Bird Reich?2; PeTerminator; Dog Bites Bear

Halloween episodes|Halloween episodes|Halloween on Spooner Street; Happy Holo-ween; Peter, Peter, Pumpkin Cheater; A Little Fright Music^2
Music episodes|Music episodes|Yacht Rocky^3; Wasted Talent; Into Harmony's Way; The Finer Strings
Vacation episodes|Vacation episodes|Boopa-dee Bappa-dee; Into Fat Air; Cabin Pressure; Old World Harm
Religion episodes|Religion episodes|Holy Crap; Family Goy; Livin' on a Prayer?2; Faith No More

A ghost or the Grim Reaper turns up|Ghosts and Death|Death Lives; 80's Guy; Petergeist; Don't Be a Dickens at Christmas
Some of it never really happened|None of it was real|April in Quahog; Rich Old Stewie; Da Boom; Cabin Pressure
The show knows it is a show|The show knows it is a show|Inside Family Guy; You Can't Handle the Booth!; Cutawayland; Disney's The Reboot?4
Somebody might be a killer|Murder mysteries|And Then There Were Fewer; V Is for Mystery; Killer Queen; 12 and a Half Angry Men

Somebody needs a surgeon|Under the knife|Believe It or Not, Joe's Walking on Air; American Gigg-olo; Unzipped Code; Get Stewie?2
Somebody grows, or shrinks|Bigger and smaller|Emission Impossible; Family Guy Viewer Mail #1; Big Trouble in Little Quahog; Boys & Squirrels
Somebody is under the weather|Hospital and sick day episodes|Herpe the Love Sore; Cootie & The Blowhard; Fecal Matters; Hot Shots
Somebody gets a whole new look|Makeover episodes|HTTPete; Short Cuts; Don't Make Me Over; Hefty Shades of Gray

Trouble for the Goldmans|The Goldmans|Burning Down the Bayit; Once Bitten; Road to Germany; The Unkindest Cut^2
Ida is in this one|The Ida list|Quagmire's Dad; Bri-Da; Hot Pocket-Dial; Trans-Fat
Carter is in the middle of it|The Carter list|Fresh Heir; Grumpy Old Man; Business Guy; Adoptation
A Mayor West is in the middle of it|The best of Mayor West|Wild Wild West; First Blood; Old West; Underage Peter

The chicken is back|Peter versus the chicken|Internal Affairs; Follow the Money; Fecal Matters; The Chicken or the Meg
Peter loses his job|Peter gets fired|Trading Places; Three Directors; The Birthday Bootlegger; Peter Problems
Fathers, sons, and hard feelings|Fathers and sons|Holy Crap; A House Full of Peters; Fat Gun; Papa Has a Rollin' Son
Brian takes a stand|Brian has a cause|420; Cat Fight?1; Dog Gone; Row v. Wade

Desserts|.|Pie; Cookies~^Cookies; Cake; Ice cream
Breakfast foods|.|Pancakes?1~^Pancakes and waffles; Waffles; Eggs; Cereal
Works, or worked, at the brewery|brewery|Peter?4; Opie; Angela; Fouad
The rest of the Griffins|Griffin|Lois; Chris; Meg; Stewie

Grandparents|father/mother/Lois/Peter|Francis; Thelma; Carter; Babs
Peter's friends|friend/neighbor/the guys|Quagmire; Cleveland; Joe; Mort
At the high school|school|Connie D'Amico; Neil Goldman?2; Principal Shepherd; Meg
Stewie's things|Stewie|Rupert; Time machine; Ray gun~Stewie.s ray guns; Tricycle

Video games|game/arcade|Pac-Man; Donkey Kong; Tetris~with a Tetris gag; Mario
People from long ago|.|Abraham Lincoln; George Washington; Shakespeare; Leonardo da Vinci
Works at Channel 5|anchor/reporter|Tom Tucker; Diane Simmons; Tricia Takanawa; Ollie Williams
Has been in a fight with Peter|Peter|Ernie@giant-chicken~drop everything for a long; Homer Simpson~Peter and Homer have a fight; Jimmy Fallon; Donald Trump?2~during Peter's fight with Trump

Lois has been one|Lois|Piano teacher?4; Boxer?2; Flight attendant; Mayor~Lois runs for mayor against Adam West
Dogs|dog/golden retriever|Brian; New Brian; Vinny; Scooby-Doo
Disney movies|.|Cinderella~from the 1950 film; The Lion King; The Little Mermaid; Aladdin
Part of teen life|school|Cheerleaders~the other cheerleaders; Detention~serves detention with Bart; Principal Shepherd; School dance~at the school dance/at a school dance

Voiced by Seth MacFarlane|Voiced by.*Seth MacFarlane|Peter; Stewie?3; Brian; Quagmire
Somebody's wife|wife/marr/husband|Lois; Bonnie; Muriel; Donna
Kids from other families|son/daughter/Cleveland/Joe/Mort|Rallo; Susie; Neil Goldman~Neil.s parents; Cleveland Jr.
Where a "Road to" trip went|Road to|Germany; The North Pole; Las Vegas; India

Songs from the show|sing/song/music|Surfin' Bird?2; Shipoopi; Can't Touch Me~music video that rewrites this MC Hammer; This House Is Freakin' Sweet~during .This House Is Freakin
Animals|dog/chicken/monkey|Ernie the Giant Chicken; Evil Monkey; New Brian; Seabreeze
Dads|father/dad/son/daughter|Peter; Joe; Cleveland; Carter
Countries the Griffins have been to|Griffin/Peter/Lois/Chris/Brian/Stewie/family|Mexico; England~stay in London; Germany~by time machine; Italy

Muppets|Muppet/Kermit/Sesame Street|Kermit; Miss Piggy; Big Bird; Cookie Monster?2
Scary movie monsters and killers|killer/monster/slasher|Freddy Krueger; Jason Voorhees; Frankenstein; Chucky
Lives at the Griffins' house|Griffin/Stewie|Stewie; Brian; Meg; Rupert
Social media|app/site/tweet/post/username|Facebook; Instagram; TikTok; Twitter

Famous songs on the show|song/sings/hit/favorite|Surfin' Bird; Don't Stop Believin'; Rock Lobster; Never Gonna Give You Up
From Heaven, Hell, and beyond|.|Death; Jesus; God; The Devil
Old sitcoms|sitcom|Cheers; Seinfeld; Happy Days; Full House
Animals that talk|dog/Peter/Brian/Chris|Brian; Ernie@giant-chicken; Evil Monkey?2; Vinny

Pops up out of nowhere for a laugh|.|Kool-Aid Man?3; Buzz Killington; Greased-up Deaf Guy; Ernie the Giant Chicken
Lives in the Griffin house|Griffin|Peter; Lois; Chris; Brian
Drinks|drink/.|Milk; Coffee; Beer~One beer and four straws; Wine
Sports|play/team/game/fight/box|Baseball~minor-league baseball player; Hockey; Boxing~Lois wins her first fight; Football~leads a whole football stadium

Movies they made fun of|.|Rocky~^Rocky:; Ghostbusters; Jurassic Park; Back to the Future
Songs on the show|song/sing/cover/number/tune|"Surfin' Bird"; "Rock Lobster"?4; "Shipoopi"; "U Can't Touch This"~^U Can.t Touch This
The Swanson family|Swanson/Joe|Joe; Bonnie; Kevin; Susie
Lives in the water|.|Squid; Sharks; Dolphins; Turtles

Reality and contest shows|show/contest/competition|Survivor; American Idol; America's Got Talent; Shark Tank?2
Animals of the sea|.|Dolphin; Octopus; Lobster; Whale
The Brown-Tubbs family|Cleveland|Cleveland Jr.; Donna; Rallo; Roberta
Presidents|president|Bill Clinton; Donald Trump; Ronald Reagan; George Washington~on a level with George Washington

Carter's family|Carter/Pewterschmidt/Griffin|Babs; Lois; Chris; Stewie
Neighbors on Spooner Street|neighbor/Spooner|Joe; Quagmire; Cleveland; Herbert
Sports|.|Football~leads a whole football stadium; Boxing~Lois wins her first fight; Bowling; Golf
Hit movies the show jokes about|.|Rocky?3~Training montages; Titanic~that sunset scene; The Terminator; Ghostbusters

Enemies of the Griffins|fight/kill/enemy/enemies/rival/identity thief/bully|James Woods; Bertram; Ernie the Giant Chicken; Connie D'Amico
A Griffin has played it|Peter/Meg/Lois/Chris|Piano; Guitar~on an old one from their folk act; Trombone; Drums~She could play drums
Star Wars characters|Star Wars|Darth Vader?1; Yoda; Princess Leia; Chewbacca
Husbands|wife/marr/husband|Peter~She met Peter while he was working; Joe; Mort; Francis~She left Francis, took up

Superheroes|hero/Superman/Batman|Batman; Superman; Spider-Man; Wonder Woman
Kids at the high school|school|Connie D'Amico; Neil Goldman; Jake Tucker~got Chris in trouble at a school dance; Patty~Meg's redheaded friend
Holidays|holiday/October/turkey/Day|Christmas; Halloween; Thanksgiving; Valentine's Day
Important jobs around town|mayor/principal/physician/judge|Mayor West?1; Principal Shepherd; Dr. Hartman; The Judge

Classic cartoon characters|cartoon/comic/Flintstone/Looney/gang|Popeye; Bugs Bunny; Scooby-Doo; Fred Flintstone
Weapons Stewie has used|Stewie|Crossbow; Ray gun; Flamethrower; Grenades
Things they always say|catchphrase/Meg/Swayze|Giggity; Victory is mine; Shut up, Meg@-; Road House?4
Rooms at the Griffins' house|.|Attic~Peter claims the attic; Basement~falling down the basement stairs; Kitchen~in the yellow kitchen; Living room

Disney cartoons|Disney|Aladdin; Bambi; Frozen; The Little Mermaid
Odd fellows around Quahog|neighbor/fisherman/many jobs/legend|Herbert; Bruce?4; Seamus; Greased-up Deaf Guy
Places in Quahog|.|The Drunken Clam; Goldman's Pharmacy; James Woods High@-; Pawtucket Brewery
Action movie stars|actor/star/action|Liam Neeson; Bruce Willis; Chuck Norris; Sylvester Stallone

Jobs Peter's friends have|Joe/Quagmire/Mort/Cleveland|Police officer; Airline pilot; Pharmacist; Mail carrier
Jobs Brian has had|Brian|Writer~on the staff of The New Yorker; Teacher~Brian.s stint in the job; Drug-sniffing dog?1~police drug dog; Car salesman~dealership that hired Brian
Women and girls of Quahog|She /her |Bonnie; Consuela; Tricia Takanawa; Connie D'Amico
Carter's things|Carter|Mansion~move into Carter.s mansion; Yacht~Peter and Carter won him over; Greyhound; Steel company~owns a steel company

Famous singers|sing/star/moves|Madonna; Cher; Elton John; Michael Jackson?3
Has a mustache|.|Cleveland@cleveland~Cleveland gets excited about a mustache museum; Tom Tucker~birthmark under his mustache; Wild West~He has had his mustache; Tom Selleck~Tom Selleck's mustache is alive
Monsters from the movies|monster/monkey/Godzilla/slasher|Jason Voorhees; Frankenstein; King Kong; Godzilla
Apps on your phone|app/site/service/Uber|Netflix; YouTube; Tinder; Uber

Quahog 5 News|anchor/report/news|Tom Tucker; Tricia Takanawa; Joyce Kinney; Diane Simmons
Dogs|dog|Brian; Vinny; New Brian; Jasper
Cartoon stars from other shows|.|Homer Simpson; Bugs Bunny; Fred Flintstone; SpongeBob
At the high school|school|Connie D'Amico; Neil Goldman; Principal Shepherd?2; Chris

Got into a fight with Peter|Peter|Giant Chicken; Homer Simpson~Peter and Homer have a fight; Donald Trump~Peter and Donald Trump fight; Liam Neeson
Breakfast cereals|cereal/bowl/scoops/NASA|Trix; Cocoa Puffs; Raisin Bran; Count Chocula?4
"Road to" trips for Brian and Stewie|Road to|Rhode Island; North Pole; Las Vegas; India
Monsters|.|Frankenstein~monster takes a job approving; Zombies; Vampires; Mummy~mummy costume

Comics from the newspaper|comic/Snoopy/Charlie Brown|Garfield; Popeye; The Family Circus; Peanuts?2
Desserts|.|Cookies; Cake; Pie; Ice cream
The guys at the Clam|Clam/guys|Peter~sing Journey at the Clam; Quagmire~Quagmire, and Joe sing this Journey; Joe~and Joe sing this Journey; Cleveland@cleveland~Peter, Cleveland, Quagmire, and Joe sing this
Famous vacation spots|.|The Grand Canyon; Niagara Falls; Mount Rushmore; Disney World

Instruments a Griffin has played|play|Piano; Drums?2; Saxophone; Violin~Peter plays the violin at an elegant
Rock bands|band/rock/Journey|KISS; The Beatles; Aerosmith; Journey?4~sing Journey at the Clam
The kids and the dog|Griffin|Stewie; Chris; Meg; Brian
Science fiction hits|.|Star Trek; Star Wars; E.T.; Back to the Future

Things the Griffin dad dreamed up|Peter|Petoria?2; Petercopter; Hindenpeter; Church of the Fonz~Fonz
Real countries on the show|Griffin/Peter/Lois/Chris/Brian/Stewie/family|Mexico; Ireland~Irish village; Italy; South Korea
Kids from other families|son/daughter/Cleveland/Joe/Mort|Susie; Kevin; Neil Goldman~Neil.s parents; Rallo
Somebody's wife|wife/marr/husband|Lois; Bonnie; Loretta; Babs

Brian's things|Brian|Martinis; Prius; Tennis balls; Novel~Brian the writer: Stewie grills him about the novel
Quagmire's things|Quagmire|"Giggity"; Airplane?4~owns both a monoplane; Wig; Persian cat~His Persian has
Stewie's things|Stewie|Teddy bear; Ray guns; Big Wheel; Time machine
Peter's things|Peter|"Surfin' Bird" record; Hindenpeter; Bad knee~Peter trips on the way home; Fishing boat~Peter buys a boat and hunts

Toys|.|Lego; Barbie; G.I. Joe; Mr. Potato Head
At church|church|Priest; Bible; Communion wine?3; The Pope~even the Pope approved
Drinks|.|Martini; Beer; Rum; Milk
Bad guys|.|Darth Vader; Evil Stewie; The Joker; Diane Simmons

Movies full of songs|.|Grease~"Summer Nights" from this musical; The Sound of Music; Mary Poppins; The Wizard of Oz
Babies and little kids|baby/Stewie/five|Stewie; Susie; Rallo; Bertram
Movie stars|star/actor|Tom Cruise; Tom Hanks; Will Smith; Kevin Bacon?4
Things to drink|drink/soda/beer/Kool-Aid|Red Bull; Diet Coke; Kool-Aid@-; Beer

Things Joe has|Joe|Wheelchair~along the bank in his wheelchair; Police car; Wheelchair ramp~ramp from Joe.s house; Police hat~borrows Joe.s hat
Things Brian has|Brian|Martini; Prius?1; Dog collar~Brian without his collar; Unfinished novel~His long-suffering novel
Neighbors on Spooner Street|neighbor/Spooner|Quagmire; Cleveland; Herbert; Bonnie
Griffins|Griffin|Peter; Lois; Meg; Chris

Robots|robot|Robot Brian; C-3PO; Terminator; Transformers
Video games|game|Pac-Man; Donkey Kong; Angry Birds?3; Punch-Out!!~Punch-Out!!
Birds|.|Parrot; Pigeon; Owl; Ostrich
Jobs Peter has had|Peter|Paparazzo; School principal~Peter fills in as principal; Press secretary; Club DJ

Cars|.|Prius; Hummer; DeLorean?4; Cadillac Escalade
On the Enterprise|Star Trek|Captain Kirk; Spock; Picard; Worf
Older folks|elderly/father/mother|Herbert; Carter; Babs@barbara; Thelma
Movie heroes|movie/film/boxer/wizard|Indiana Jones; James Bond; Rocky; Harry Potter

Pop stars|.|Britney Spears; Taylor Swift; Miley Cyrus; Justin Bieber
Where a "Road to" trip went|Road to|Germany; The North Pole?3; India; Rhode Island
Comes to the house in December|Christmas/Santa/elves|Santa Claus; Reindeer; Christmas tree~town.s giant Christmas tree; Presents
Peter's friends|friend/neighbor/the guys|Quagmire; Cleveland; Joe; Seamus

Movies the show has spoofed|movie/film/.|Star Wars; Jaws; Back to the Future; Raiders of the Lost Ark
Things Stewie has built|Stewie|Time machine?1; Weather machine; Mind control device; Shrink ray~builds a shrink ray
The Brown family|Cleveland|Loretta; Donna; Rallo; Cleveland Jr.
Regulars at the Clam|Clam/bar|Peter~Peter gives up work to sit in the Clam; Quagmire~Quagmire shares a table at the Drunken Clam; Joe~Joe turns up at the Clam; Mort~Peter admits at the Clam that he paid Mort

Cartoons|.|The Flintstones; The Jetsons; Scooby-Doo; Peanuts?3
Sea creatures|.|Lobsters?3; Squid; Sharks; Dolphins
Good for a quick dinner|.|Pizza; Tacos; Sandwiches; Hot dogs
Covers the news in Quahog|anchor/reporter/weather|Tom Tucker; Tricia Takanawa; Ollie Williams; Joyce Kinney

Cities somebody visited|.|London; Paris; New Orleans; New York City
Famous American sights|.|Mount Rushmore; Grand Canyon; Niagara Falls?1; The White House
Around Quahog|Quahog/Clam/brewery/Griffin|Drunken Clam; Spooner Street; James Woods High; Pawtucket Brewery
Not from this world|.|Jesus; God; Death; The Devil

Game shows|game show/contest/show|Jeopardy!; Wheel of Fortune; The Price Is Right; Family Feud?3
Presidents|president|Bill Clinton; George W. Bush; Barack Obama; Abraham Lincoln
The rich side of the family|Lois/Pewterschmidt|Lois; Carter Pewterschmidt; Babs@barbara; Patrick@patrick-pewterschmidt
Sports|.|Football; Golf; Tennis; Bowling

Songs they sing or play|song/hit/number|Shipoopi; Baby Got Back; Surfin' Bird; Sweet Caroline?3~singing along to this Neil Diamond
Famous bad guys|villain/killer/Vader/Lecter/Krueger|Darth Vader; Hannibal Lecter; Freddy Krueger; Lex Luthor
Teenagers|teen/school/son/daughter|Chris; Meg; Neil Goldman; Connie D'Amico
Fast food places|chain/fast food/KFC|McDonald's; Subway; KFC; Taco Bell

Goes with Stewie|Stewie|Rupert; Time machine?4; Ray gun; Tricycle
Goes with Brian|Brian|Prius; Martini; Novel; Collar
Game show hosts|host|Alex Trebek; Pat Sajak; Bob Barker; Regis Philbin
Science fiction hits|.|Star Trek; The Matrix; Transformers; Back to the Future?1

Body parts that caused trouble|.|Knee~Peter hurts his knee; Kidney; Teeth; Legs~Joe gets his legs back
Fairy tales|.|Little Red Riding Hood; Cinderella; Jack and the Beanstalk; Three Little Pigs?3
Farm animals|.|Cows; Goats; Horses; Ducks
On the job around Quahog|doctor/Mini-Mart/pharmacist/owner|Mort Goldman; Carl; Dr. Hartman; Jerome

Has it in for a Griffin|.|James Woods; Diane Simmons; Evil Monkey?2; Connie D'Amico
Mascots from ads|mascot/cereal|Kool-Aid Man; Tony the Tiger; Toucan Sam; Count Chocula
Other cartoon shows|cartoon/family/Hank|The Flintstones; The Jetsons; The Simpsons; South Park?4
Cities the family has seen|.|New York City; San Francisco; Las Vegas; Paris

Scary movies they spoofed|.|The Shining; Jaws; Poltergeist; The Silence of the Lambs
What people in Quahog do for a living|pilot/police/pharmacist/maid|Pilot~Airline pilot; Police officer~Police officer and neighbor; Pharmacist; Maid~Maid and union leader
Funny TV shows|sitcom/comedy/show|The Office?2; Scrubs; Saturday Night Live; How I Met Your Mother
Famous toys|toy|G.I. Joe; LEGO; Slinky; Etch A Sketch

Superheroes|.|Superman; Batman; Spider-Man; The Hulk
TV comedies|.|Seinfeld; The Office; Cheers?3; Saved by the Bell
Places in Quahog|Quahog/Clam/brewery/Mort/Cleveland|Drunken Clam; Goldman's Pharmacy; Pawtucket Brewery; Cleveland's Deli
Strange ones who keep popping up|.|Kool-Aid Man?1; Evil Monkey; Greased-up Deaf Guy; Consuela

Died and stayed dead|die/dead/kill/death/murder|Diane Simmons; Muriel; Francis; Loretta
Cartoon stars from other shows|.|Homer Simpson?3; Bugs Bunny; Popeye; Scooby-Doo
Regulars at the Clam|Clam/bar/drink|Peter~Peter gives up work to sit in the Clam; Quagmire~Quagmire shares a table at the Drunken Clam; Cleveland~Cleveland is jumpy at the Clam; Joe~Joe turns up at the Clam
Places in Quahog|.|Hospital~hospital pranks; Church~organist at the local church; Police station; High school~name the high school after him

Real stars who turn up in Quahog|actor/Quahog/homecoming/moving in|James Woods; Ryan Reynolds; Taylor Swift; Rob Gronkowski?2
Sports|.|Football; Boxing; Hockey; Basketball
Snacks|snack/cookies/chips|Twinkies; Oreo; Doritos; Pringles
Married to one of the guys|wife/Lois|Lois; Bonnie; Donna; Loretta

Presidents|president|Bill Clinton; Donald Trump; Ronald Reagan; George W. Bush
Known for a job in town|mayor/doctor/principal/anchor|Mayor West?1; Dr. Hartman; Principal Shepherd; Tom Tucker
Griffins|Griffin|Lois; Meg; Chris; Stewie
Parts of the Griffin house|Griffin/Peter/Chris/Stewie/Brian|Kitchen~Peter turns the kitchen floor; Basement~bar in his basement; Attic~secret tea party in the attic; Closet~Former resident of Chris

Things they always say|.|"Giggity"; "Road House"; "Shut up, Meg"; "Whaaa?"~"Whaaa\?"
Space stories|.|Star Wars; Star Trek; E.T.; Lost in Space
Musicals|musical/Broadway/number/fiddler|The Sound of Music; Hamilton; Fiddler on the Roof; Cats
Stewie's gadgets|Stewie/teleporter|Time machine; Teleporter?2; Mind control device; Ray gun

Shows for little kids|children/preschool/cartoon/puppet|Sesame Street; SpongeBob SquarePants; Caillou; Peppa Pig?2
Farm animals|.|Cow; Horse; Goat; Pig
Movie stars|actor/movie/comedian|Robin Williams; Patrick Swayze; Drew Barrymore~Voiced by Drew Barrymore; Tom Selleck
Women of Quahog|.|Consuela; Tricia Takanawa; Bonnie; Angela

The Swanson family|Joe/Bonnie/Swanson|Joe; Bonnie; Susie; Kevin
Quahog 5 News|anchor/report/weather|Tom Tucker; Tricia Takanawa; Ollie Williams; Diane Simmons
Animals|dog/chicken/monkey|Brian; Evil Monkey; Ernie the Giant Chicken; Vinny
Places in Quahog|bar/pharmacist/store/brewery/high school|The Drunken Clam?3; Goldman's Pharmacy; Pawtucket Brewery; Adam West High~James Woods High became Adam West High

Businesses Peter started|Peter/bar in/restaurant|Restaurant~pays for a restaurant; Food truck; Detective agency; Basement bar~runs a bar in his basement
Big chain stores|.|IKEA; Blockbuster; Starbucks?1; Walmart
Apps and streaming|.|Netflix; Hulu; Instagram; Twitter
Neighborhood kids|son/daughter/baby/kid|Cleveland Jr.; Jake Tucker; Neil Goldman~School newspaper editor; Susie Swanson

Weapons Stewie has had|Stewie|Crossbow; Rocket launcher; Time bomb; Ray gun
Sports teams|.|Patriots; Red Sox; Mighty Ducks?3; Yankees~roots against the New York Yankees
Birds|.|Chicken; Owl; Falcon; Pigeon
From the Pawtucket Brewery|brewery|Opie; Angela; Fouad; Pawtucket Pat

TV comedies|.|The Office?2; The Brady Bunch; Three's Company; The Golden Girls
Buildings in town|.|Post office?1; Animal shelter; Bank~^The bank:; Bus station
Odd ones who keep popping up|.|The Phony Guy; Buzz Killington; Evil Monkey; Greased-up Deaf Guy
Instruments|.|Piano; Violin; Guitar; Drums

Somebody dressed up as one|dress/suit/costume/goes as/goes out/disguise|Banana; Waffle?2~as a waffle; Horse?3~Peter goes as a horse; Santa Claus~Brian goes as Santa
Breakfast foods|.|Pancakes~^Pancakes and waffles; Eggs; Cereal; Toast
Zoo animals|.|Giraffes; Elephants; Bears; Penguins
Lois's rich family|Pewterschmidt|Carter; Babs; Carol; Patrick

The Griffin dad's rides|Peter|Petercopter; Hindenpeter; Fishing boat~Peter buys a boat and hunts; Pickup truck~Peter imagines his pickup
Built by the baby in the family|Stewie|Time machine?1~Stewie builds the first one; Mind control device; Weather machine~Stewie builds a weather m; Robot Brian~Stewie's mechanical copy
Neighbors of the Griffins|neighbor|Quagmire; Cleveland~calmest man on Spooner; Joe; Bonnie~Bonnie Swanson: Joe.s wife
Fast food places|.|McDonald's; Arby's; Taco Bell; Pizza Hut

Husbands|wife/marr/husband|Peter~She met Peter while he was working; Joe; Mort; Cleveland
Enemies of the Griffins|fight/kill/enemy/enemies/rival/identity thief|Ernie the Giant Chicken; James Woods; Bertram; Diane Simmons~He shot Diane Simmons from a distance
Star Wars characters|Star Wars|Darth Vader?2; Han Solo; Chewbacca; Luke Skywalker
Holidays|Quahog/Griffin/episodes/Peter/Stewie|Christmas; Halloween; Thanksgiving~Quahog Thanksgiving Day Parade; Valentine's Day~Valentine.s Day in Quahog

Other TV shows|.|The Simpsons; Cheers?2; Star Trek; Bob's Burgers?2
Places to eat or drink|bar/food/restaurant/pancake/burger|The Drunken Clam; McDonald's; Burger King; Flappy Jack's
Voiced by Seth MacFarlane|Voiced by.*Seth MacFarlane|Peter; Brian; Quagmire; Carter
Moms|mother/mom/son/daughter|Loretta~Cleveland and Loretta.s son; Bonnie; Babs; Muriel~Neil.s parents

Jobs Peter has had|Peter|Fisherman~commercial fishing boat; Towel boy; Toy factory worker~Peter lost his job at the toy factory; Mall Santa
Jobs Peter's friends have|Joe/Quagmire/Mort/Cleveland|Police officer; Airline pilot; Pharmacist; Deli owner
Jobs Lois has had|Lois|Piano teacher; Flight attendant?2; Boxer; Mayor~so Lois runs for mayor
Songs from the show|sing/song/music|Shipoopi; Surfin' Bird; Rock Lobster~Peter sings .Rock Lobster; You've Got a Lot to See

Singers|sing/song/music|Michael Jackson; Billy Joel; Kenny Loggins; Barry Manilow
Has a mustache|mustache|Cleveland~Peter erases Cleveland; Tom Tucker; Tom Selleck~mustache is alive; Wild West
Soda|.|RC Cola; Tab~Stewie sips a Tab; Crystal Pepsi; Dr Pepper?4
Doctors, real or made up|.|Dr. Hartman; Dr. Seuss; Dr. Frankenstein; Doctor Who

Teenagers|school/teen/son|Chris~Chris borrows the time machine to undo; Kevin; Cleveland Jr.; Connie D'Amico
Not of this world|.|God; Jesus; Death; The Devil
Stewie's things|Stewie|Rupert?4; Time machine; Ray gun~Stewie.s ray guns; Overalls
Famous puppets|Muppet/Sesame/Kermit|Kermit; Miss Piggy; Big Bird; Cookie Monster

The Brown family|Cleveland|Donna; Rallo; Cleveland Jr.; Roberta
The Griffin kids and their pet|Griffin|Meg; Chris; Stewie; Brian
Real famous people|.|James Woods; Bill Clinton; Conway Twitty; Ryan Reynolds
Quagmire's things|Quagmire|Airplane~owns both a monoplane; Cat?2~Quagmire.s pampered Persian cat; Wig; Hawaiian shirt~Hawaiian shirts

Wars|.|Civil War; World War II; Iraq War; Vietnam War
Movies|.|Star Wars?1; Harry Potter; Indiana Jones; The Wizard of Oz
The kids' grandparents|Griffin/Pewterschmidt|Carter; Babs; Thelma; Francis
On the road|.|Taxi; School bus~as a school bus driver whom moms; Motorcycle; Ambulance

Scares or bothers Stewie|Stewie|Santa Claus?2~Stewie is terrified of him; Tooth Fairy; Broccoli; Queen album?3~robot on a Queen album
Part of Christmas|.|Presents~sells the television to pay for presents; Nativity scene; Reindeer; Christmas tree
Bands|.|KISS; The Beatles; Aerosmith; The Rolling Stones
Quahog wives|wife/marr|Lois; Bonnie; Donna; Muriel

"Road to" trips|Road to|Rhode Island; North Pole; Las Vegas; Germany
Sports|.|Football?3; Golf~^Golf:; Hockey; Bowling
Teens at the high school|high school/James Woods High/Meg|Meg~principal, and Meg; Chris~trombone at Chris; Connie D'Amico~Head cheerleader and; Neil Goldman~School newspaper editor
Ways to get around|.|Hot-air balloon; Bicycle; Helicopter; Taxi~^Taxis

Real famous men on the show|.|James Woods; Adam West~mayor named Adam West; Liam Neeson; Conway Twitty?3
Disasters that hit the town|Quahog/town/hurricane|Hurricane~sold the bar after a hurricane; Flood~after a flood struck; Fire~^Up in flames; Y2K
Instruments|.|Tuba; Bagpipes; Accordion; Banjo
Lives near the Griffins|neighbor|Quagmire; Cleveland~calmest man on Spooner; Joe; Herbert

Movie stars|actor/star/movie|James Woods; Ryan Reynolds; Mel Gibson; Brad Pitt
Where people in Quahog go|bar/pharmacist/store/brewery/high school|James Woods High?1; The Drunken Clam; Goldman's Pharmacy; Pawtucket Brewery
The Swanson family|Joe/Bonnie/Swanson|Joe; Bonnie; Susie; Bud
Things Brian has|Brian|Martini; Prius; Tennis ball; Dog collar~Brian without his collar

The Griffins|Griffin|Peter; Lois; Meg; Chris
Works at Channel 5|anchor/reporter|Tom Tucker; Tricia Takanawa; Ollie Williams; Joyce Kinney
Movies they spoofed|.|Jaws; Titanic~Jack bobs in the icy water; Home Alone; Ghostbusters
Board games|game|Monopoly; Operation; Trivial Pursuit; Twister?3

Late-night hosts|talk show/host/comedian|Conan O'Brien; Jay Leno; Jimmy Fallon; David Letterman
Places Brian and Stewie went together|Road to/Brian and Stewie/Stewie and Brian|Las Vegas; Germany; India; The North Pole?4
Jobs Peter has had|Peter|Fisherman~becomes a fisherman; Uber driver~drives for Uber; Principal~Peter fills in as principal; Football player~spot on the New England Patriots
Christmas characters|Christmas/Santa/holiday|Santa Claus; The Grinch; Frosty@-~Frosty the Snowman; Rudolph@-~Rudolph the Red-Nosed

Fantasy stories|.|Harry Potter; The Lord of the Rings; Game of Thrones; The Chronicles of Narnia
Goes with Quagmire|Quagmire|Giggity; Cats; Wig; Airplane?3
Action movies|.|Top Gun; Die Hard; The Matrix; Raiders of the Lost Ark
Foods|.|Pizza; Tacos; Pancakes; Hot dogs

Movies the show has spoofed|.|Star Wars; The Wizard of Oz; Jaws; The Godfather?2
Dads|father/dad/son/daughter|Peter; Francis; Cleveland~Cleveland and Loretta.s son; Joe~Joe and Bonnie.s son
Pops up out of nowhere for a laugh|.|Greased-up Deaf Guy; Kool-Aid Man; Conway Twitty; Buzz Killington
Things Stewie has built|Stewie|Time machine; Mind control device; Teleporter; Clones

Superheroes|hero/super/.|Superman; Batman; Spider-Man; Wonder Woman
Known for a job in town|mayor/doctor/maid/pharmac|Mayor West?1; Dr. Hartman; Consuela; Mort
Ways people get around|drive/ride/car/rolls/Petercopter|Prius; Police car; Petercopter; Tricycle
Dogs|dog/greyhound|Brian; Vinny; New Brian; Seabreeze

Board games|.|Monopoly; Stratego; Sorry!~play Sorry!; Operation
Game shows|.|Jeopardy!~Jeopardy!; Wheel of Fortune; Family Feud; The Price Is Right
Candy|candy|Butterfingers; Reese's Pieces; Tootsie Roll; Blow Pop~Blow Pop
Things they always say|.|"Giggity"; "Road House"; "Cool Whip"?3; "Shut up, Meg"

Presidents|.|Abraham Lincoln?2; Bill Clinton; Ronald Reagan; George W. Bush
Geniuses from history|.|Albert Einstein; Shakespeare~^Shakespeare; Mozart; Leonardo da Vinci
Drinks|.|Martini; Beer; Milk; Soda
Women of Quahog|.|Lois; Bonnie; Consuela; Tricia Takanawa

The Simpsons|Simpson|Homer?3; Bart; Marge; Lisa
Pop stars|singer/star|Britney Spears; Taylor Swift; Justin Bieber; Lady Gaga
Peter's buddies|Peter/guys|Quagmire; Cleveland@cleveland; Joe; Mort
Fast food places|chain/fast food/restaurant|McDonald's; Burger King; Taco Bell; Arby's

Has had a fight with Peter|Peter|Ernie the Giant Chicken; Homer Simpson~Peter and Homer have a fight; Donald Trump~Peter and Donald Trump fight; Liam Neeson~Peter brags that he could beat up Liam
Singers|sing/song/concert/pop|Barry Manilow; Conway Twitty; Frank Sinatra Jr.; Britney Spears
Famous puppets|Muppet/Sesame/Kermit|Kermit; Big Bird?1; Oscar the Grouch; Cookie Monster
Lois's parents and kids|Lois/Griffin/Pewterschmidt|Carter; Babs; Meg; Stewie

Fairy tales and storybooks|fairy tale/fly/queen|Cinderella; Snow White; Three Little Pigs; Peter Pan?2
The Griffins|Griffin|Lois; Chris; Stewie; Brian
Big stores|store/retailer/Shop/chain|Walmart; IKEA; Costco; Home Depot
Big TV dramas|drama/series/dragons|Breaking Bad; Game of Thrones; Law & Order; The Walking Dead

Famous athletes|boxer/quarterback/football/golf/court|Tom Brady; Rob Gronkowski; Mike Tyson; O.J. Simpson
The Brown-Tubbs family|Cleveland|Cleveland@cleveland; Donna; Rallo; Cleveland Jr.
Peter took it for a ride|Peter|Petercopter; Hindenpeter; Popemobile; Pickup truck
Famous toys|toy/dolls/puzzle/tricycle|Barbie; Rubik's Cube; Mr. Potato Head; Big Wheel?3

The Griffin dad's rides|Peter|Hindenpeter; Petercopter; Fishing boat; Station wagon~Peter.s car is a station wagon
Carter's things|Carter|Yacht?1~Peter and Carter won him over; Mansion~move into Carter.s mansion; Steel company~owns a steel company; CNN
Teenagers|school/teen/son|Meg~queen bee of Meg.s high school; Kevin; Neil Goldman; Connie D'Amico
Little kids|baby/kid/child/boy/girl|Stewie; Susie; Rallo; Olivia

From heaven, hell, or the North Pole|.|God; Jesus; The Devil; Santa Claus
A Griffin has played it|Peter/Meg/Lois/Chris|Piano?4; Violin; Drums~She could play drums; Saxophone
Moms|mother/mom/son/daughter|Lois; Bonnie; Babs; Donna
Found in a bar|bar/table/Clam/beer|Beer~One beer and four straws; Jukebox~on the jukebox at the Clam; Darts~Andy Capp at darts; Pool table

From Star Wars|Star Wars|Darth Vader; Han Solo; Chewbacca; Yoda
The Swansons|Swanson|Joe; Bonnie; Kevin; Susie
Breakfast cereals|cereal|Trix; Lucky Charms; Cocoa Puffs; Count Chocula
Stewie's inventions and weapons|Stewie|Time machine; Weather machine; Mind control device; Ray gun?1

Jobs Peter has had|Peter|Fisherman; Mall Santa?4; Uber driver~Peter drives for Uber; Farmer~Peter buys a farm
On the Quahog 5 news|anchor/reporter/weather|Tom Tucker; Tricia Takanawa; Ollie Williams; Diane Simmons
Movies they made fun of|.|Star Wars; Jaws; E.T.; Titanic~^Titanic:
Holidays|.|Halloween?3; Thanksgiving; Valentine's Day~they spent one Valentine; Christmas

Rooms in the Griffin house|.|Attic~tea party in the attic; Basement~a bar in his basement; Kitchen~Peter turns the kitchen floor; Living room
Movies|.|Jaws; Twister?3~this film was in production; Ghostbusters; Titanic~^Titanic:
Bad weather|.|Tornado; Blizzard; Sandstorm; Hurricane
The guys at the Drunken Clam|Clam|Peter~Peter responds to the news that the Drunken Clam; Quagmire~shares a table at the Drunken Clam; Cleveland~Cleveland is jumpy at the Clam; Joe~Joe turns up at the Clam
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

