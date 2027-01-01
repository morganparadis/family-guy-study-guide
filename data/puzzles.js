// The "Sort it out" puzzles, all written for this site. A blank line starts a new puzzle: four groups of four, and only one way to sort them.
// Each line is a group: what the four have in common | words that prove it in our own data files ("/" means "or") | card; card; card; card
// After a card's name: ^2 it really fits group 2 as well, ?2 it only looks like it fits group 2, @slug whose picture to use (@- for none), ~words proof for just this card.
// A picture can also be @photo:a name in data/refpics.js, @place:a slug in data/spots.js, @ep:5x3 (a scene from that episode), @clip:a GIPHY id, or @yt:a video id/1 to 3 (a frame of it).
// With no @, a card looks for a character by that name, then a photo of that thing.
// A card with ___ is an episode title with something missing, and the group's label starts with the missing part in quotation marks.
// The first 304 are retired (puzzles.js says why). From 305 on, every group is about the show itself (at most one of real people or things), every card needs a picture, and only names a regular viewer knows may be on a card. Check them with: node scripts/check-puzzles.mjs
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

Bands|band/concert/music/song|KISS; AC/DC~guitarist Angus; Aerosmith; Queen~killed this band
US cities|.|Boston^1@photo:Boston~drunken night all over this city; New Orleans; San Francisco; Nashville
Peter's friends|friend/neighbor/pharmac|Cleveland^2; Quagmire; Joe; Mort
Sitcoms|sitcom/show/TV|Cheers; Full House; Seinfeld; Happy Days

Star Wars movie actors|.|Carrie Fisher; Harrison Ford?3; Billy Dee Williams; Samuel L. Jackson^2
Famous Jacksons|.|Michael Jackson; Reggie Jackson; Bo Jackson; Jesse Jackson
Cars|.|DeLorean DMC-12; Ferrari~casino winnings; Toyota Prius; Audi
Brian and Stewie took a "Road to" here|Road to|Germany@ep:7x3; India@ep:14x20; The North Pole@ep:9x7; Europe@ep:3x20

Actors who have played Batman|.|George Clooney^3; Ben Affleck; Christian Bale; Robert Pattinson
Famous Adams|.|Adam West^1~Batman is finally; Adam Sandler; Adam Levine; Adam Carolla
Famous Georges|.|George Washington; George Harrison; George Foreman; George Takei
Movies Family Guy has spoofed|.|Jaws; Star Wars; The Wizard of Oz; North by Northwest

Fairy tales|.|Jack and the Beanstalk^2; Little Red Riding Hood^3; Cinderella; Rumpelstiltskin
Jacks|.|Jack Nicholson; Jack Daniel's; Jack and Jill; Jack Be Nimble
There's a color in the name|.|Betty White; Jack Black^2; Red Bull; Blue Man Group
Famous dogs|.|Brian; Lassie; Scooby-Doo; Clifford the Big Red Dog^3

Rappers|.|Eminem?2; Kanye West; Jay-Z; Ice-T?4
Candy|.|M&M's; Baby Ruth?3; Snickers; Twizzlers
Baseball stars|.|Babe Ruth?2; David Ortiz; Wade Boggs; Derek Jeter
Soft drinks|.|Coca-Cola; Dr Pepper; 7 Up; Mountain Dew

___ Jackson|.|Michael@photo:Michael Jackson~Michael Jackson; Samuel L.@photo:Samuel L. Jackson~Samuel L\. Jackson; Bo@photo:Bo Jackson~Bo Jackson; La Toya@photo:La Toya Jackson~La Toya Jackson
___ Williams|.|Robin@photo:Robin Williams~Robin Williams; Ollie@ollie-williams~Ollie Williams; Ted@photo:Ted Williams~Ted Williams; Billy Dee@photo:Billy Dee Williams~Billy Dee Williams
___ Griffin|.|Peter^1; Meg; Chris; Kathy@photo:Kathy Griffin~Kathy Griffin
___ Smith|.|Will@photo:Will Smith~Will Smith; Maggie@photo:Maggie Smith~Maggie Smith; Kevin@photo:Kevin Smith~Kevin Smith; Kurtwood@photo:Kurtwood Smith~Kurtwood Smith

___ White|.|Betty@photo:Betty White~Betty White; Barry@photo:Barry White~Barry White; Vanna@photo:Vanna White~Vanna White; Snow@photo:Snow White and the Seven Dwarfs~Snow White
___ King|.|Stephen@photo:Stephen King~Stephen King; Don@photo:Don King~Don King; Burger@photo:Burger King~^Burger King: Peter wonders; Martin Luther@photo:Martin Luther King Jr.~keeps confusing him with other people called Martin
___ Stewart|.|Jon@photo:Jon Stewart~Brian uses Stewart as the point; Martha@photo:Martha Stewart~Martha Stewart; Rod@photo:Rod Stewart~Rod Stewart; Patrick^4@photo:Patrick Stewart~Patrick Stewart
___ Pewterschmidt|.|Carter; Barbara@barbara; Carol@carol-west; Lois

Al ___|.|Pacino@photo:Al Pacino~Al Pacino; Gore@photo:Al Gore~Al Gore; Capone@photo:Al Capone~Al Capone; Harrington@al-harrington~Al Harrington
Bill ___|.|Clinton^4@photo:Bill Clinton~Presidents: Bill Clinton parties; Gates@photo:Bill Gates~^Bill Gates: The Microsoft; Maher@photo:Bill Maher~Bill Maher; Belichick@photo:Bill Belichick~^Bill Belichick
Joe ___|.|Biden@photo:Joe Biden~^Joe Biden: The vice; Pesci@photo:Joe Pesci~Joe Pesci; Rogan@photo:Joe Rogan~Joe Rogan; Swanson@joe~Joe Swanson
George ___|.|Foreman@photo:George Foreman~George Foreman; Clooney@photo:George Clooney~George Clooney; Takei@photo:George Takei~George Takei; Washington@photo:George Washington~George Washington

Famous pairs|.|Simon & Garfunkel; Sonny & Cher; Abbott and Costello; Starsky & Hutch
Ice cream|.|Ben & Jerry's?1; Haagen-Dazs; Breyers; Baskin-Robbins?1
Magic and mind-reading acts|.|Siegfried & Roy^1; Harry Houdini; David Blaine; The Amazing Kreskin
Olympic athletes|.|Mark Spitz; Greg Louganis; Nancy Kerrigan; Tara Lipinski

Chris ___|.|Farley@photo:Chris Farley~Chris Farley; Pratt@photo:Chris Pratt~Chris Pratt; Griffin@chris~Chris Griffin; Daughtry@photo:Chris Daughtry~^Chris Daughtry:
Steve ___|.|Martin^1@photo:Steve Martin~Steve Martin; Harvey@photo:Steve Harvey~Steve Harvey; Buscemi@photo:Steve Buscemi~Steve Buscemi; Guttenberg@photo:Steve Guttenberg~Steve Guttenberg
Adam ___|.|West@mayor-west~Full name: Adam West; Sandler@photo:Adam Sandler~Adam Sandler; Levine@photo:Adam Levine~Adam Levine; Carolla@photo:Adam Carolla~Adam Carolla
Stores|.|Walmart; IKEA; Costco; Best Buy

Painters|.|Pablo Picasso; Vincent van Gogh; Banksy; Jackson Pollock
A US state is in the name|.|Georgia O'Keeffe^1; Virginia Woolf; Denzel Washington; Hannah Montana@ep:8x5
Pop stars|.|Britney Spears; Katy Perry; Lady Gaga; Miley Cyrus?2
Places in Quahog|.|The Drunken Clam@clip:3o6Zthlx9pWwOjCxbi; The brewery@clip:XbVxCz2et4iVQSOc0y; Goldman's Pharmacy@yt:PwT4QI_AJAI/1; Adam West High@yt:5RK8dxe6RYg/1

Jobs Peter tried|Peter|Nurse@yt:3eeEyUv1EvI/2; Firefighter@clip:l1J9FUbQcJvV9AuwU; Baseball coach@yt:V5TBrEGNqzM/2~Peter, a coach for; Supreme Court justice@yt:WPDfTusJjVI/2~lands on the Supreme Court
Jobs his friends and neighbors have|.|Airline pilot@quagmire~^Glenn Quagmire.*pilot; Police officer?1@joe~^Joe Swanson.*(police/cop); Mail carrier@cleveland~^Cleveland Brown.*mail; Pharmacist@mort~^Mort Goldman.*pharma
Classic toys|.|Barbie; Slinky; Mr. Potato Head; Etch A Sketch
More than human|.|God; Jesus; Death; The Devil

Last names of famous Toms|Tom|Tucker@tom-tucker; Selleck@photo:Tom Selleck; Cruise?3@photo:Tom Cruise; Brady^2@photo:Tom Brady~Tom Brady: Peter's
New England Patriots people|.|Rob Gronkowski; Julian Edelman; Bill Belichick; Robert Kraft
Vacation spots|.|Las Vegas; Disneyland; Niagara Falls; Cabo San Lucas
Snacks|.|Doritos; Cheetos; Oreo; Fritos

Country singers|.|Dolly Parton; Garth Brooks; Shania Twain; Conway Twitty
Share a word pilots say on the radio|.|Kenny Rogers^1; Fred Rogers; Will Rogers; Roger Moore
Has had a fight with Peter|fight/brawl/fought/punch|Giant Chicken@giant-chicken; Homer Simpson@clip:W2ROTka3VRXUv01iB3~Heard in the fight with Homer/fight.*Homer Simpson/Homer Simpson.*fight; Donald Trump; Liam Neeson
Sit-down restaurant chains|.|Olive Garden; Applebee's; Chili's; Denny's

Famous conflicts, one of them in space|.|Star Wars; World War I; Vietnam War; American Civil War^2
The USA is in the name|.|American Dad!; American Gothic; American Airlines; An American in Paris
Christmas favorites|.|Santa Claus; A Christmas Carol; Jingle Bells; It's a Wonderful Life~annoyed to learn
Episode titles that twist a movie title|.|Saving Private Brian?1@ep:5x4; Cool Hand Peter@ep:10x8; Passenger Fatty-Seven@ep:15x10; Grumpy Old Man@ep:10x9

Real TV news anchors|.|Anderson Cooper~Anderson Cooper spin; Dan Rather; Katie Couric; Peter Jennings
On the Quahog news|.|Tom Tucker?1; Tricia Takanawa; Ollie Williams?4; Diane Simmons
TV channels|.|CNN; HBO~^HBO:; Nickelodeon; PBS
Comedians|.|Robin Williams; Jerry Seinfeld; Chris Farley; Bob Hope

Movie directors|.|Michael Bay^2; Quentin Tarantino; Wes Anderson; Alfred Hitchcock
Famous Michaels|.|Michael Jackson; Michael Caine; Michael Bublé; Michael J. Fox^3
Foxes|.|Megan Fox; Redd Foxx; Fox News; 20th Century Fox fanfare
Movies Family Guy has spoofed|.|Rear Window; Jaws; Planet of the Apes; The Naked Gun

Start with a word for a cat or dog|.|Pet Shop Boys; Pet Sematary; PetSmart; Pet Rock^2
A word for a stone is in there|.|Kid Rock; Rock Band; Rocket Man; Rocky Balboa^3
Boxers|.|Muhammad Ali; Mike Tyson; George Foreman; Oscar De La Hoya
"Road to" trips by Brian and Stewie|Road to|Germany@ep:7x3~Road to Germany; India@ep:14x20~Road to India; The North Pole@ep:9x7~Road to the North Pole; The Multiverse@ep:8x1~Road to the Multiverse

Share the color of snow|.|Barry White; Betty White; Vanna White; The White House
Share the color of night|.|Jack Black; Back in Black; The Black Eyed Peas; Orange Is the New Black
Fairy tale and storybook characters|.|Snow White^1@photo:Snow White and the Seven Dwarfs; Pinocchio; Cinderella; The Little Mermaid
Found at the Pawtucket brewery|brewery/beer|Peter; Angela; Opie; Pawtucket Pat

Could all be called Taylor|.|Taylor Swift; James Taylor^2; Elizabeth Taylor; Taylor Hanson
Same first name|.|James Woods; James Franco; James Gandolfini; James Lipton
Board games|.|Yahtzee; Stratego; Trivial Pursuit; Hungry Hungry Hippos
Students at Adam West High|school|Chris; Meg; Neil Goldman; Connie D'Amico

Members of the Beatles|.|John Lennon; Paul McCartney; George Harrison?3; Ringo Starr@photo:Ringo Starr~Ringo writing
Cars|.|Volkswagen Beetle?1; Ferrari~^Ferrari:; Toyota Prius; DeLorean@photo:DeLorean DMC-12
Stars of the "Star Wars" movies|.|Harrison Ford?2; Carrie Fisher; Liam Neeson; Natalie Portman
US presidents|.|Abraham Lincoln?2; Richard Nixon; Barack Obama; John F. Kennedy

Classic cartoons|.|The Flintstones; The Jetsons; Popeye?3; Looney Tunes
Sitcoms|.|Cheers; Full House; Seinfeld; The Honeymooners
Mascots that sell something|.|Kool-Aid Man; The Michelin Man; Pillsbury Doughboy; Colonel Sanders
Lois and her side of the family|Lois|Lois; Carter; Barbara; Carol West

Kevin ___|.|Bacon^2@photo:Kevin Bacon~Kevin Bacon; Costner@photo:Kevin Costner~Kevin Costner; Federline@photo:Kevin Federline~Kevin Federline; Swanson@kevin-swanson~Kevin Swanson
Eaten for breakfast|.|Cheerios; Froot Loops; Lucky Charms; Eggo
Played Batman|.|Adam West@mayor-west~Full name: Adam West; George Clooney; Val Kilmer~former Batman; Christian Bale
Michael ___|.|Jackson@photo:Michael Jackson~Michael Jackson; Douglas@photo:Michael Douglas~Michael Douglas; Caine?3@photo:Michael Caine~Michael Caine; Bublé@photo:Michael Bublé~Michael Bublé

Famous pairs of people|.|Sonny & Cher; Bonnie and Clyde?4; Abbott and Costello; Simon & Garfunkel
Nursery rhymes|.|Humpty Dumpty; Little Boy Blue; Georgie Porgie; Jack and Jill^1
Ice cream brands|.|Ben & Jerry's^1; Baskin-Robbins^1; Haagen-Dazs; Breyers
The Swanson family|Swanson/Joe|Joe; Bonnie; Kevin@kevin-swanson; Susie

Rappers|.|Ice-T?2; Snoop Dogg?4; Eminem?3; Jay-Z
Things to drink|.|Twisted Tea; Dr Pepper; Gatorade; Ovaltine
Candy|.|M&M's; Snickers; Toblerone; Twizzlers
Famous dogs|.|Brian; Scooby-Doo; Lassie; Clifford@photo:Clifford the Big Red Dog

British bands|.|Queen?2~^Queen:; The Rolling Stones; Led Zeppelin; Coldplay
Real royals|.|Queen Elizabeth II; Princess Diana; Marie Antoinette; Louis XVI
All share the same word of praise|.|The Great Gatsby; Great Expectations; Great Wall of China; Catherine the Great^2
Jobs Lois has had|.|Mayor@ep:5x17~Lois.*(runs for|elected|becomes|wins).*mayor; Boxer@ep:9x5~stumbles into a boxing match; Teacher@clip:H6PshFEFI0l0CLuAAh~Lois.*(teach|substitute); Model@ep:4x10~becomes a fashion model

Goes before "West"|West|Adam@mayor-west~Longtime mayor of Quahog; Wild@wild-west; Kanye@photo:Kanye West; Carol?2@carol-west
Holidays|.|Halloween@ep:9x4; Thanksgiving@ep:10x6; Christmas@ep:12x8; Valentine's Day@ep:11x12
Beings from beyond this world|.|Death; God; Jesus?2; The Devil
Ways to get around|.|Uber; Amtrak; Segway; American Airlines

Star Trek actors|.|William Shatner; Leonard Nimoy; Patrick Stewart^2; George Takei
Famous Stewarts|.|Martha Stewart; Jon Stewart; Rod Stewart; French Stewart
Names that begin with "Star"|.|Star Wars; Starbucks; Star Trek; Starsky & Hutch
Things Stewie built|.|Time machine@yt:wpJm4mlDr5g/2~Stewie.*time machine; Shrink ray@yt:ZZcqCC5w5vg/2; Robot Brian@clip:52EZdbdYh0PKdPIWzd; Multiverse remote@yt:80iVkySt64M/1

Part of the movie "Titanic"|.|Leonardo DiCaprio; Kate Winslet; Celine Dion^2; Billy Zane
Famous Canadians|.|Justin Bieber; Shania Twain; Jim Carrey; Michael J. Fox
Movie monsters|.|It~^It:; Frankenstein; King Kong?4; Jaws
Video games|.|Donkey Kong?3; Tetris; Pong~^Pong:; Doom~^Doom:

US cities|.|Cleveland^3; Cincinnati; Nashville~guys track the country star to Nashville; Las Vegas
Famous explorers|.|Columbus^1@photo:Christopher Columbus~Christopher Columbus; Dora@photo:Dora the Explorer; Magellan@photo:Ferdinand Magellan; Ponce de León@photo:Juan Ponce de León
Cartoon cast of "The Cleveland Show"|Cleveland|Donna; Rallo; Cleveland Jr.; Loretta
Pizza|.|Domino's; Pizza Hut; Sbarro; DiGiorno

Composers|.|Ludwig van Beethoven; George Frideric Handel; Joseph Haydn; John Williams^2
Same last name|.|Robin Williams; Ted Williams; Roger Williams; Ollie Williams^3
Quahog 5 News|anchor/reporter|Tom Tucker; Diane Simmons; Tricia Takanawa; Joyce Kinney
Car makers|.|Ferrari; Audi; Kia; Fiat

Dr. ___|.|Hartman@hartman~^Dr\. Hartman; Seuss@photo:Dr. Seuss~Dr\. Seuss; Pepper@photo:Dr Pepper~Dr\.? Pepper; Oz?4@photo:Mehmet Oz~Dr\. Oz
Mr. ___|.|T@photo:Mr. T~Mr\. T\b; Rogers@photo:Fred Rogers~Mister Rogers|Mr\. Rogers; Potato Head@photo:Mr. Potato Head~Mr\. Potato Head; Weed@jonathan-weed~Mr\. Weed
Billy ___|.|Joel@photo:Billy Joel~^Billy Joel:; Crystal@photo:Billy Crystal~Billy Crystal; Zane@photo:Billy Zane~Billy Zane; Ray Cyrus@photo:Billy Ray Cyrus~Billy Ray Cyrus
Movie musicals|.|The Wizard of Oz?1; The Sound of Music; The Little Mermaid; Singin' in the Rain

Movie directors|.|Alfred Hitchcock; Quentin Tarantino; Martin Scorsese; Spike Lee
Martial arts movie stars|.|Chuck Norris; Jackie Chan; Steven Seagal; Jet Li
Champion boxers|.|Mike Tyson; Muhammad Ali; George Foreman; Oscar De La Hoya
Got into a fight with Peter|fight/fights/fought/brawl/punch/beats|Giant Chicken@giant-chicken; Liam Neeson?2; Homer Simpson@clip:W2ROTka3VRXUv01iB3~Homer have a fight; Vladimir Putin

Has a color for a last name|.|Betty White; Jack Black; CeeLo Green; Cleveland Brown
Plays by Shakespeare|.|Macbeth; Julius Caesar; Hamlet@yt:75nEr-akZwA/1; Much Ado@photo:Much Ado About Nothing
Has a fruit in the name|.|Orange Julius?1; Applebee's; Fig Newtons; The Cranberries
Voices of characters seen again and again|voice|Mila Kunis~Voiced by Mila Kunis; Jennifer Tilly; Carrie Fisher~Voiced by Carrie Fisher; James Woods

TV game show hosts|.|Bob Barker; Alex Trebek; Pat Sajak; Richard Dawson
Talk show hosts|.|Oprah Winfrey; Ellen DeGeneres^1; Kelly Ripa; Regis Philbin^1
Goes after "Road to"|.|Germany@ep:7x3; The Multiverse@ep:8x1; The North Pole@ep:9x7~Road to the North Pole:; Europe@ep:3x20
Games you play at a table|.|Trivial Pursuit; Stratego; Yahtzee; Hungry Hungry Hippos

The Beatles|.|John Lennon^2; Paul McCartney; George Harrison; Ringo Starr
Famous Johns|.|John Travolta; John Wayne; John Candy; John Goodman
Kinds of car|.|Volkswagen Beetle?1; Ferrari; DeLorean DMC-12; AMC Pacer
Episode titles that twist a movie title|.|Petergeist@ep:4x26~Poltergeist: Peter digs; North by North Quahog@ep:4x1~Beyond the title; Airport '07?3@ep:5x12~series of 1970s disaster; PeTerminator@ep:19x13~The Terminator: Peter arrives

Famous Chrises|.|Chris Pratt; Chris Hemsworth; Chris Farley^3; Chris Martin
They live in the Griffin house|.|Chris^1; Meg; Lois; Brian
Funny people|.|Kathy Griffin?2; Robin Williams; Jerry Seinfeld; Steve Martin
Lines you hear again and again|.|Giggity!@clip:Dz62ImmWRzAkw~^"Giggity"; Where's my money?@yt:QSajma3hlvg/2~over an unpaid bet; Freakin' sweet!@yt:mtpCuJGFGgs/2~freakin' sweet; Victory is mine!@clip:e66TEenrAnu51JqzMX~Victory shall be mine

Fast food|.|McDonald's; Taco Bell; Wendy's; Burger King^2
King is in the name|.|King Kong; King Midas; Stephen King; Don King
Places in Quahog|.|The Drunken Clam@clip:3o6Zthlx9pWwOjCxbi; Adam West High@clip:c5R3WDmKFmNMxStxUa; Pawtucket Brewery@clip:kaZMvLtEXs9kzqZVIG; Animal shelter@place:animal-shelter
Peter did this for a living|Peter|Fisherman@ep:4x12; Firefighter@clip:l1J9FUbQcJvV9AuwU; Food truck owner?1@yt:v71uyayrt1s/2~food truck; School principal@ep:15x18~fills in as principal

Scary books and movies|.|Pet Sematary; Frankenstein; It~^It:; Jaws?2
Animals the Griffins met|.|Talking dolphin@yt:ORAymXqGREY/2~Billy; The Evil Monkey@evil-monkey; Dead bullfrog@yt:x8SlgnIBNjU/2~^The dead frog; Baby squirrel@clip:KH8a5ZvncISVKcbq0B~squirrel
Characters kids love|.|Mickey Mouse?2; Winnie the Pooh; Kermit the Frog?2; Dora the Explorer
Snacks|.|Oreo; Doritos; Cheetos; Fritos

Same last name|.|Mayor West; Wild West; Carol West?3; Kanye West^2
Rappers|.|Eminem; Snoop Dogg; Nelly; Tupac Shakur
Come around every December|.|Santa Claus; Jingle Bells; A Christmas Carol; It's a Wonderful Life
Video games|.|Tetris; Pong; Donkey Kong; Grand Theft Auto

Famous duos|.|Sonny & Cher; Simon & Garfunkel; Siegfried & Roy; Abbott and Costello
Companies with "&" in the name|.|Ben & Jerry's?1; Johnson & Johnson; AT&T; H&R Block
Nursery rhymes|.|Jack and Jill?1; Humpty Dumpty; Little Boy Blue; Georgie Porgie
Voiced by Seth MacFarlane|Voiced by Seth MacFarlane|Peter; Stewie; Brian; Quagmire

Singers with just one name|.|Cher; Madonna^2; Beyoncé; Adele
From the Bible|.|God; Jesus; Moses@photo:Moses; The Devil
Toys|.|Barbie?1~Malibu Barbie; Mr. Potato Head; Furby; Slinky
Famous sights|.|Eiffel Tower; Great Wall of China; Colosseum; Niagara Falls

US presidents|.|Carter^2; Abraham Lincoln; Richard Nixon; George Washington
Pewterschmidts by birth or marriage|.|Lois; Barbara; Carol; Patrick Pewterschmidt
Candy|.|Snickers; Twizzlers; Tootsie Roll; M&M's
Shouted in a famous scene|.|Buttscratcher!@yt:Fbw5fpy-tPQ/2~sells them at the ballpark; No paper towels?!@yt:dWHuEGJMzOw/2~paper towels; Wacky tube man!@yt:NRIeesNf4sk/1~tube man; Giggity!@clip:Dz62ImmWRzAkw~^"Giggity"

Doctors, or at least "Dr."|.|Dr. Hartman; Dr. Seuss; Dr. Demento; Dr Pepper^2
Drinks|.|Coca-Cola; Mountain Dew; Red Bull; Gatorade
TV shows for little kids|.|Sesame Street; Mister Rogers' Neighborhood; Captain Kangaroo; Dora the Explorer
Hit TV dramas|.|ER?1~doctor on this hospital; Breaking Bad; Lost~island drama; 24

Same first name|.|Justin Timberlake; Justin Long; Justin Bieber^2; Justin Trudeau^2
From Canada|.|Celine Dion; Nickelback; Shania Twain; Jim Carrey
A sly animal is in the name|.|Michael J. Fox^2; Megan Fox; Redd Foxx; Fox News
Jobs Peter has had|job|Fisherman@ep:3x10; Farmer@ep:11x20~buys a farm; Principal@ep:15x18~fills in as principal; Mall Santa@ep:15x9

Famous Toms|.|Tom Cruise; Tom Hanks; Tom Brady^3; Tom Selleck
Quahog 5 newspeople|anchor/reporter/weather/news|Tom Tucker^1; Diane Simmons; Tricia Takanawa; Ollie Williams
Football stars|.|Rob Gronkowski; Eli Manning; O.J. Simpson; Colin Kaepernick
Famous Stewie bits|Stewie|Cool Whip; Where's my money?@yt:QSajma3hlvg/2~over an unpaid bet; Mom, Mum, Mommy@ep:5x1~Mum, Mummy; Victory is mine!@clip:e66TEenrAnu51JqzMX~Victory shall be mine

Road to ___|.|Rhode Island^2@photo:Providence, Rhode Island~Road to Rhode Island; Europe^4@ep:3x20~Road to Europe; Rupert@ep:5x9~Road to Rupert; Germany@ep:7x3~Road to Germany
US states|.|Florida; Hawaii; Vermont; North Dakota
Crooners|.|Frank Sinatra~^Frank Sinatra: The singer; Dean Martin; Sammy Davis Jr.; Bing Crosby?1
Rock bands|.|Queen~on a Queen album cover comes; Aerosmith; The Rolling Stones; Van Halen

Episode titles that twist a movie title|plays on|Saving Private Brian@ep:5x4; Airport '07^2@ep:5x12~^Airport .07:; Ocean's Three and a Half^2@ep:7x7~^Ocean.s Three and a Half:; Passenger Fatty-Seven^2@ep:15x10
There is a number in the name|.|60 Minutes; Blink-182; 7-Eleven; Maroon 5
Boxers|.|Muhammad Ali; Mike Tyson; Oscar De La Hoya; Rocky Balboa?1
Teenagers in Quahog|.|Meg; Chris; Connie D'Amico; Neil Goldman

Voices of people in Quahog|.|Mila Kunis; Jennifer Tilly; Carrie Fisher^3; Patrick Stewart^2
Stars of "Star Trek"|.|William Shatner; Leonard Nimoy; George Takei; Scott Bakula
Stars of the "Star Wars" movies|.|Harrison Ford; Billy Dee Williams; Natalie Portman; Samuel L. Jackson
Toys|.|Barbie~^Barbie:; Slinky; Furby; LEGO

Hosts of "Tonight" or the "Late Show"|.|Jay Leno; David Letterman; Johnny Carson; Jimmy Fallon^2
Famous for "Saturday Night Live"|.|Chris Farley; Dan Aykroyd; John Belushi; Eddie Murphy
Game show hosts|.|Bob Barker; Alex Trebek; Pat Sajak; Drew Carey
Old TV cartoons|.|The Flintstones; The Jetsons; Scooby-Doo; Looney Tunes

Classic novels|.|Huckleberry Finn; Moby-Dick; Of Mice and Men; Jane Eyre
Things called great|.|Great Wall of China; Catherine the Great; The Great Gatsby^1; Great Expectations^1
Disney cartoon movies|.|The Little Mermaid; Beauty and the Beast; Pinocchio^1; Cinderella
They pop up for the same old joke|.|Evil Monkey; Kool-Aid Man; Conway Twitty; Greased-up Deaf Guy

They have powers nobody else has|.|God; Jesus; Death; Santa Claus?2
Holiday episodes|.|Halloween on Spooner Street@ep:9x4; Valentine's Day in Quahog@ep:11x12; Turkey Guys@ep:13x5; Christmas Guy@ep:12x8
Boxes of cereal|.|Cap'n Crunch; Cocoa Puffs; Rice Krispies~^Rice Krispies:; Frosted Flakes
Stores|.|Walmart; Costco; IKEA; Home Depot

Basketball stars|.|Larry Bird?2; Magic Johnson~hosts the training film; Stephen Curry; Shaquille O'Neal
Birds|.|Giant Chicken?4@giant-chicken; Darkwing Duck; Studio Ostrich@clip:xT9IgJusUZKF6tQkx2~studio ostrich; Peter's Parrot@yt:fposjxSqjHc/2~parrot
Rock bands|.|Eagles?2~top band; KISS; Van Halen; Led Zeppelin
Fast food|.|Chick-fil-A?2; McDonald's; Wendy's; Taco Bell

Movies the Griffins have acted out|.|The Godfather@clip:DvhTssazxErR8rOmu7; Forrest Gump@clip:PHQqR72SznyehZY0uw; Rocky@clip:ypLsHZDoixZE0XrFrO~Rocky: Training; Silence of the Lambs@clip:2XqwXVYPoqZsNlemLa
Famous dogs|.|Brian; Vinny; Old Yeller; Lassie
Candy|.|Baby Ruth?4; Snickers; M&M's; Toblerone
Baseball stars|.|Babe Ruth; Derek Jeter; Barry Bonds; Pete Rose

Movie monsters|.|King Kong^2; Frankenstein; Dracula; Jaws
Kings|.|Stephen King; Don King; King Arthur; Burger King
Queens|.|Queen; Queen Latifah; Queen Elizabeth II; The King of Queens^2
HBO shows|.|Game of Thrones?2@clip:YCTzdwbt1FGePr4ufh; Succession; The Wire; Real Time with Bill Maher

Famous Joes|.|Joe Biden; Joe Pesci; Joe Rogan; Joe Piscopo
The Swanson family|.|Joe^1; Bonnie?3; Kevin; Susie
Famous pairs|.|Bonnie and Clyde?2; Simon & Garfunkel; Sonny & Cher; Siegfried & Roy
Running gags|.|Falling bathtub@clip:JPV0IpH8MX33ZtoadC~^Cleveland's bathtub; Tube man@yt:NRIeesNf4sk/1; Cool Whip; Surfin' Bird

Has a planet in the name|.|Freddie Mercury; Thirty Seconds to Mars; Veronica Mars^2; Google Earth^3
They solve crimes|.|Sherlock Holmes; Scooby-Doo; Kojak; Starsky & Hutch
Found on the internet|.|Twitter; eBay; Etsy; Instagram
Voiced by Seth MacFarlane|Voiced by Seth MacFarlane|Peter; Stewie; Brian; Tom Tucker

Faces on US money|.|Lincoln@photo:Abraham Lincoln; Franklin@photo:Benjamin Franklin~Benjamin Franklin:; Washington@photo:George Washington~Honest like George Washington; Grant@photo:Ulysses S. Grant~Ulysses S. Grant:
Broadway musicals|.|Hamilton^1; The Wiz; The Music Man; Les Misérables
Toys|.|Lincoln Logs?1; Mr. Potato Head; Slinky; Barbie
Things Stewie built|Stewie/built|Time machine@yt:wpJm4mlDr5g/2; Shrink ray@yt:ZZcqCC5w5vg/2; Robot Brian@yt:BP8xV5LzqCM/1; Multiverse remote@yt:80iVkySt64M/1

Movie titles with a Family Guy twist|plays on|Peternormal Activity@ep:14x4; Brokeback Swanson?4@ep:14x8; Mister Act@ep:20x11; Twain's World@ep:23x18
Video games|.|Tetris; Pong~early video game; Donkey Kong; Grand Theft Auto
Sit-down restaurants|.|Olive Garden; IHOP; Denny's; The Cheesecake Factory
Wives of Peter and his pals, past or present|wife|Lois~^Lois Griffin: .*housewife; Bonnie~Joe's wife; Loretta; Donna

Tom ___|.|Tucker^4@tom-tucker~Tom Tucker; Cruise@photo:Tom Cruise~Tom Cruise; Hanks@photo:Tom Hanks~^Tom Hanks:; Brady^2@photo:Tom Brady~Patriots: Tom Brady sees
New England Patriots|.|Rob Gronkowski; Bill Belichick; Julian Edelman; Mac Jones
Classic sitcoms|.|Cheers; Happy Days; Full House; I Love Lucy
On the Quahog news|.|Diane Simmons; Joyce Kinney; Tricia Takanawa; Ollie Williams

Bands with a food in the name|.|Cake?3~^Cake: The group; Korn; The Cranberries; Sugar Ray?2~Sugar Ray
Champion boxers|.|Mike Tyson; Muhammad Ali; George Foreman?4; Riddick Bowe
Snacks|.|Oreo; Doritos; Cheetos; Fig Newtons
Famous for their food|.|Gordon Ramsay; Paula Deen; Martha Stewart; Colonel Sanders

Brian and Stewie took a "Road to" trip there|.|India^2@place:india~^Road to India:; Germany^2@ep:7x3~^Road to Germany:; The North Pole^3@place:north-pole~^Road to the North Pole:; Europe@ep:3x20~^Road to Europe:
Countries|.|Mexico; North Korea@photo:North Korea; Russia@place:russia; Cuba
Christmas things|.|Santa Claus; Jingle Bells; A Christmas Carol; It's a Wonderful Life
An animal, or a stuffed one|.|Brian; Rupert; The Evil Monkey@evil-monkey; The Giant Chicken@giant-chicken

Goes after "Dr."|Dr|Hartman@hartman; Seuss@photo:Dr. Seuss; Martens@photo:Dr. Martens~Doc Martens:; Pepper^3@photo:Dr Pepper
Goes with "King"|King|Kong@photo:King Kong; Arthur@photo:King Arthur; Midas@photo:King Midas; Burger@photo:Burger King
Soft drinks|.|Coca-Cola; Mountain Dew; 7 Up; Diet Coke
Members of the Griffin family|Griffin|Peter; Lois; Meg; Stewie

Famous Davids|.|David Letterman; David Spade; David Schwimmer; David Blaine
Rock stars|.|David Bowie^1; Freddie Mercury; Elton John; Ozzy Osbourne
Cartoons|.|The Jetsons; American Dad!; BoJack Horseman; Looney Tunes
Places in Quahog|.|The Drunken Clam@clip:HyHyk6Ny0NNAAvJAgk; Pawtucket Brewery@clip:XbVxCz2et4iVQSOc0y~Pawtucket.*Brewery; Adam West High@yt:5RK8dxe6RYg/1; Goldman's Pharmacy@yt:PwT4QI_AJAI/2~insurance fire

Songs the show has used|.|Surfin' Bird; Rocket Man; Billie Jean?2; Beat It
Men named Billy|.|Billy Joel; Billy Crystal; Billy Ray Cyrus; Billy Zane
Shows for little kids|.|Sesame Street; Mister Rogers@photo:Mister Rogers' Neighborhood; The Wiggles; Captain Kangaroo
Wives in Quahog|wife/married|Lois; Bonnie; Donna; Muriel

Pop stars|.|Taylor Swift; Justin Bieber; Katy Perry; Britney Spears
James ___|.|Taylor?1@photo:James Taylor~James Taylor; Woods@james-woods~^James Woods:; Franco@photo:James Franco~James Franco; Gandolfini@photo:James Gandolfini~James Gandolfini
Harry ___|.|Potter@photo:Harry Potter~Harry Potter; Styles^1@photo:Harry Styles~^Harry Styles: The store; Houdini@photo:Harry Houdini~Harry Houdini; Hamlin@photo:Harry Hamlin~Harry Hamlin
Dogs|.|Brian; Vinny; Lassie; Scooby-Doo

Stories for young readers|.|Harry Potter?2; Narnia; Winnie the Pooh; Pollyanna
Famous for real-life magic acts|.|Siegfried & Roy; David Blaine; Harry Houdini; The Amazing Kreskin
Sit-down restaurants|.|Applebee's; Denny's; Olive Garden; Chili's
Teenagers in Quahog|teen/school/daughter/son|Meg~Oldest child; Chris~Middle child, artist; Neil Goldman; Connie D'Amico

Singers who go by one name|.|Cher; Madonna; Adele; Beyoncé
First ladies|.|Hillary Clinton; Michelle Obama; Laura Bush; Barbara Bush
Country singers|.|Dolly Parton; Garth Brooks; Kenny Rogers; Shania Twain
A royal title in the name|.|Queen Latifah?1; Princess Diana~landmine walk; King Kong; Burger King

They got into a fight with Peter|.|The Giant Chicken@giant-chicken; Donald Trump~Peter and Trump.s fistfight; Vladimir Putin~brings this Russian president; Liam Neeson^3~He threatens Peter
Cartoon shows|.|The Flintstones; The Jetsons; Futurama; American Dad!
Action movie stars|.|Vin Diesel; Sylvester Stallone; Jean-Claude Van Damme; Arnold Schwarzenegger
Toys and playthings|.|LEGO; Furby; Silly Putty; Lincoln Logs

Broadway musicals|.|Hamilton^2; The Music Man; Hello, Dolly!; The Phantom of the Opera
Faces on US money|.|George Washington; Abraham Lincoln; Benjamin Franklin; Ulysses S. Grant
Candy|.|Baby Ruth; Tootsie Roll; Reese's Pieces; Snickers
Jobs Peter has had|job|DJ@clip:l3q2M6TZXzuVfX7J6; News anchor@ep:17x10~gets Peter a news desk; Football player@ep:4x20~signs him to the Patriots/spot on the New England; Folk singer@ep:12x7~hit folk duo

Goes before "Stewart"|Stewart|Martha@photo:Martha Stewart; Patrick@photo:Patrick Stewart; Rod@photo:Rod Stewart; Jon^2@photo:Jon Stewart~John Oliver: Brian is a fan
Late-night TV hosts|.|Johnny Carson; Jay Leno; David Letterman; Jimmy Fallon
Movie monsters|.|Dracula; Frankenstein; King Kong; Jaws
Cars|.|Fiat; Ford Mustang~rents a mustang; Toyota Prius; Volkswagen Beetle

Peter is a big fan|Peter|Surfin' Bird; Star Wars; KISS^3; Tom Brady~serious Tom Brady crush
Board games|.|Yahtzee; Stratego; Trivial Pursuit; Hungry Hungry Hippos
Rock bands|.|Queen~^We Will Rock You; Cake~1990s band; The Doors; Led Zeppelin
American cities|.|Cleveland; Las Vegas; Boston@photo:Boston~Boston, Massachusetts; New Orleans

Stewie built it|Stewie builds/built/Stewie's|Time machine@yt:wpJm4mlDr5g/2; Shrink ray@yt:ZZcqCC5w5vg/2; Robot Brian?2@clip:52EZdbdYh0PKdPIWzd; Multiverse remote@yt:80iVkySt64M/1~multiverse.*remote
Famous dogs from books and screens|.|Lassie; Scooby-Doo; Old Yeller; Clifford@photo:Clifford the Big Red Dog
Breakfast cereals|cereal/breakfast|Raisin Bran; Cheerios; Froot Loops; Lucky Charms
On the Quahog news|anchor/reporter/weather/news|Tom Tucker; Tricia Takanawa; Ollie Williams; Joyce Kinney

Starts with "Dr."|.|Dr. Hartman@hartman; Dr. Seuss; Dr. Martens~Doc Martens; Dr Pepper^2
Soft drinks|.|Coca-Cola; 7 Up; Mountain Dew; Diet Coke
Nursery rhymes|.|Humpty Dumpty?4; Jack and Jill?4; Little Boy Blue; Georgie Porgie
Running jokes on the show|.|Evil Monkey; Consuela; Conway Twitty; The Giant Chicken@giant-chicken

Boxers|.|Muhammad Ali; Mike Tyson; George Foreman; Rocky Balboa
Action movie stars|.|Sylvester Stallone?1; Arnold Schwarzenegger; Chuck Norris; Jean-Claude Van Damme
Cartoon dads|.|Peter Griffin; Homer Simpson@clip:W2ROTka3VRXUv01iB3; Fred Flintstone@clip:OFgIlzeatvJKqgfzkx; Bob Belcher@clip:iXuwAr2dD40j6II7A0
Broadway musicals|.|Hamilton; Les Misérables; The Phantom of the Opera; The Wiz

Hit shows that led to a spin-off|.|Cheers; Friends@clip:PkoZj3ejjrtR6Dudhx~this New York sitcom; All in the Family; Happy Days^2
Spin-offs of hit shows|.|Frasier; Joey?3@photo:Joey~the "Friends" spinoff; The Jeffersons; Mork & Mindy
Famous Joes|.|Joe Swanson; Joe Pesci; Joe Biden; Joe Rogan
Brian and Stewie took a "Road to" here|Road to|The multiverse@ep:8x1; Las Vegas@ep:11x21~two sets of Brian; India@ep:14x20; Germany@ep:7x3

Bands that sound like food|.|Korn; Cake~run of 1990s band names; The Cranberries^2; The Black Eyed Peas
A fruit is in the name|.|Fiona Apple; Orange Julius; Applebee's; Orange Is the New Black
Snacks from a bag or a box|.|Cheetos; Doritos; Oreo; Cheez-It
Running gags|.|Evil Monkey; Consuela; Buzz Killington; Greased-up Deaf Guy

There's a number in the name|.|7-Eleven; 60 Minutes; 8 Simple Rules; Blink-182
Hit TV dramas|.|24^1; Breaking Bad; The Wire; Stranger Things~Halloween costume is Robin
Sodas|.|7 Up^1; Coca-Cola; Dr Pepper; Mountain Dew
Black-and-white movie classics|.|12 Angry Men^1; Citizen Kane; It's a Wonderful Life~black-and-white scene; King Kong

Famous dogs|.|Brian; Scooby-Doo; Lassie; Old Yeller
Music acts with an animal in the name|.|Eagles~Peter declares the Eagles; Counting Crows; Snoop Dogg?1; Hootie & the Blowfish
Video games|.|Tetris; Doom~Doom: Stewie's tricycle; Donkey Kong; Grand Theft Auto
Candy|.|Snickers; Twizzlers; Toblerone; Tootsie Roll

US presidents|president|Carter~Jimmy Carter: This; Lincoln@photo:Abraham Lincoln; Nixon@photo:Richard Nixon; Grant@photo:Ulysses S. Grant~Ulysses S. Grant:
Drinks with Peter at the Clam|Clam|Cleveland^1~Don't Stop Believin'; Quagmire; Joe; Jerome
Breakfast cereals|.|Cheerios; Frosted Flakes; Froot Loops; Lucky Charms
Goes after "Road to"|.|Europe@ep:3x20; Germany@ep:7x3; India@ep:14x20~Road to India:; Rupert@ep:5x9~Road to Rupert:

Stars who play the piano|.|Elton John; Alicia Keys; Ray Charles; Billy Joel
Movies|.|Jaws; Star Wars; The Wizard of Oz; Singin' in the Rain
Sitcoms|.|Cheers; Seinfeld; Full House; Everybody Loves Raymond?1
Keep turning up in cutaways and gags|.|Conway Twitty; Kool-Aid Man; Greased-up Deaf Guy; Barbershop Quartet?1@barbershop-quartet

Rock bands|.|Queen?2~^Queen:; KISS; Aerosmith; Led Zeppelin
Kings, but only in name|.|King Kong; Stephen King; Don King; Burger King^3
Fast food chains|.|Wendy's; Chick-fil-A; Taco Bell; McDonald's
Quahog 5 News|anchor/reporter/weather|Tom Tucker; Diane Simmons; Tricia Takanawa; Ollie Williams

Stewie's inventions|Stewie|Time machine?2@yt:wpJm4mlDr5g/2; Multiverse remote@yt:80iVkySt64M/1~multiverse.*remote; Shrink ray@yt:ZZcqCC5w5vg/2; Robot best friend@yt:siygmQQegd0/2~robot to be a better best friend
Cars|.|DeLorean?1@photo:DeLorean DMC-12; Mini~^Mini:; Toyota Prius; Volkswagen Beetle
Famous Stewarts|.|Patrick Stewart; Martha Stewart^4; Rod Stewart; Jon Stewart^4~^John Oliver: Brian
Talk show hosts|.|Oprah Winfrey; David Letterman; Jay Leno; Jimmy Fallon

"Ford" is in the name|.|Harrison Ford; Ford Mustang~rents a mustang; Ford Model T~First Model T; Ford's Theatre?4
Inventors|.|Henry Ford^1; Thomas Edison; Alexander Graham Bell; Johannes Gutenberg
"Road to" trips|.|Las Vegas~^Roads to Vegas; The Multiverse@yt:sv9UZHKg9o0/2; Europe@ep:3x20~^Road to Europe:; Germany@ep:7x3~^Road to Germany:
Broadway musicals|.|Hamilton; The Sound of Music; The Music Man; The Wiz

Hit songs|.|Surfin' Bird; Baker Street?2; I Will Survive; Macarena
Kids' shows|.|Sesame Street; Scooby-Doo?4; Dora the Explorer; Mister Rogers@photo:Mister Rogers' Neighborhood~Mister Rogers
Basketball stars|.|Larry Bird?1; Magic Johnson; Shaquille O'Neal; Kobe Bryant
Quahog animals that can talk|.|Brian; Giant Chicken@giant-chicken; Evil Monkey; Vinny

Rock stars|.|Elvis Presley; Peter Frampton?3; John Lennon?2; Freddie Mercury
US presidents|.|George Washington; Abraham Lincoln; John F. Kennedy; Barack Obama
The Griffins|.|Peter; Lois; Chris; Meg
Breakfast cereals|.|Cheerios; Froot Loops; Rice Krispies~^Rice Krispies:; Lucky Charms

Salty snacks|.|Fritos; Cheetos; Cheez-It; Wheat Thins
Real TV news anchors|.|Dan Rather; Tom Brokaw~Tom Brokaws; Katie Couric; Anderson Cooper
"Brian" is missing|.|___ in Love@ep:2x4; ___ the Bachelor@ep:4x7; ___ Does Hollywood@ep:3x2; ___ Sings and Swings@ep:4x19
Sweet stuff|.|Cool Whip; Jell-O; Toblerone; Chips Ahoy!?1

Game show hosts|host/quiz/game show|Alex Trebek; Bob Barker; Richard Dawson; Drew Carey
Late-night talk show hosts|.|Johnny Carson^1~Tonight Show Starring Johnny; David Letterman; Jay Leno^1; Jimmy Fallon^1
Quahog 5 News|news/anchor/report/weather|Tom Tucker; Diane Simmons; Tricia Takanawa; Ollie Williams
Cartoons|.|The Simpsons; The Flintstones; Scooby-Doo; Futurama

Last names of famous Kevins|Kevin|Bacon^2@photo:Kevin Bacon; Costner@photo:Kevin Costner; Nealon@photo:Kevin Nealon; Swanson@kevin-swanson
Breakfast foods|.|Eggo; Cap'n Crunch; Raisin Bran; Frosted Flakes
Rock bands|.|KISS; Queen~Freddie Mercury: Quagmire; Blink-182; Led Zeppelin
Places in Quahog|.|The Drunken Clam@clip:3o6Zthlx9pWwOjCxbi; Goldman's Pharmacy@yt:PwT4QI_AJAI/1; Adam West High@yt:5RK8dxe6RYg/1; Quahog Post Office@place:post-office

Episodes that pun on a movie title|plays on|Saving Private Brian@ep:5x4; Dial Meg for Murder@ep:8x11; A Fistful of Meg@ep:12x4; Cool Hand Peter@ep:10x8
Famous movies|.|Star Wars; Jaws; The Wizard of Oz; Planet of the Apes
Stores|.|Walmart; Costco; Best Buy; Blockbuster?2
Animals that talk on the show|dog/monkey|Brian; Vinny; Jasper; Evil Monkey

Has a number in the name|.|60 Minutes?4; 12 Angry Men; 7 Up^2; Maroon 5^3
Sodas|.|Coca-Cola; Mountain Dew; Dr Pepper; Diet Coke
Music groups|.|Coldplay; Radiohead; Weezer; Aerosmith
News people in Quahog|anchor/report|Tom Tucker; Joyce Kinney; Tricia Takanawa; Ollie Williams

Peter fought them|.|Jimmy Fallon; Homer Simpson@ep:13x1~Peter and Homer.s enormous brawl; Donald Trump^2~Peter and Trump.s fistfight; The Giant Chicken@giant-chicken
US presidents|.|Bill Clinton; Ronald Reagan; Barack Obama; George W. Bush
Peter's drinking buddies|.|Quagmire; Joe; Jerome; Cleveland^2
Hit sitcoms|.|Cheers?3; Full House; Seinfeld; Frasier

There is a bird in the name|.|Rockin' Robin?3; Larry Bird^2; Eagles^3~top band; To Kill a Mockingbird
Basketball stars|.|Magic Johnson; Shaquille O'Neal; Kobe Bryant; Stephen Curry
Rock groups|.|The Beatles; The Rolling Stones; Radiohead; Van Halen~^Van Halen: The record
The show keeps coming back to these|.|Chicken fight^1@yt:xrziHnudx3g/2; Hurt knee@yt:LTE_2Cmx79A/2~^Peter hurts his knee; Falling bathtub@clip:JPV0IpH8MX33ZtoadC~^Cleveland's bathtub; Tube man@yt:NRIeesNf4sk/1

Music acts you could eat|.|Korn; Cake?3; The Cranberries; The Black Eyed Peas
Fairy tales|.|Cinderella; Pinocchio; Jack and the Beanstalk?1; Little Red Riding Hood
Fast-food chains|.|Burger King; Wendy's; Taco Bell; Arby's
On the Quahog 5 News team|anchor/report|Tom Tucker; Tricia Takanawa; Ollie Williams; Diane Simmons

They drop in when nobody expects them|.|Kool-Aid Man?2; Conway Twitty^3; Barbershop Quartet; Buzz Killington
Things to drink|.|Dr Pepper; Coca-Cola; Gatorade; Mountain Dew
Country music stars|.|Dolly Parton; Garth Brooks; Kenny Rogers; Carrie Underwood
Dogs|dog|Brian; Vinny; Lassie; Jasper

British singers|.|David Bowie?2; Harry Styles?2; Ozzy Osbourne; Ed Sheeran
Known for magic|.|Harry Houdini; Harry Potter; Siegfried & Roy; David Blaine
Talk show hosts|.|Jay Leno; David Letterman?2; Oprah Winfrey; Ellen DeGeneres
"Road to" trips by Brian and Stewie|Road to|Las Vegas@ep:11x21~Roads to Vegas; Europe@ep:3x20~Road to Europe; Rhode Island@photo:Providence, Rhode Island~Road to Rhode Island; India@ep:14x20~Road to India

Running jokes everybody quotes|.|Surfin' Bird^2@clip:ysnrvDaPIGXRK; Cool Whip@yt:nfVEvgWd4ek/2; Giggity@clip:Dz62ImmWRzAkw; Peter's hurt knee@clip:3o6ZtpRoYe9wbyfcBi~Peter hurts his knee
Something with feathers is in the name|.|Larry Bird; Robin Williams; Rockin' Robin; To Kill a Mockingbird
Places to stream shows|.|Peacock^2~breaking news.*Peacock/Peacock: Tom; Netflix; Hulu~Hulu: Peter thought; HBO~HBO: The opening
Rock groups|.|Eagles^2~Peter declares the Eagles; KISS; Aerosmith; The Rolling Stones

Fast food places|.|Wendy's; Arby's; Taco Bell; McDonald's
TV news anchors|.|Tom Tucker^3; Peter Jennings; Dan Rather; Katie Couric~Today with Katie
Famous Toms|.|Tom Hanks; Tom Cruise; Tom Brady; Tom Selleck
Musicals|.|The Sound of Music; Singin' in the Rain; The Music Man; The Wiz

Bands with a number in the name|.|Maroon 5; Blink-182; Sum 41; Twenty One Pilots
TV shows|.|60 Minutes?1; 24?1; Seinfeld; Cheers
Soft drinks|.|7 Up?1; Dr Pepper; Mountain Dew; Diet Coke
Live on Spooner Street|neighbor/Spooner/next door/across the street|Quagmire; Cleveland; Joe; Bonnie

Bands with food in the name|.|The Cranberries; Korn; The Black Eyed Peas~Black Eyed Peas; Bananarama
Breakfast cereals|.|Cheerios?3; Froot Loops; Lucky Charms; Cap'n Crunch
Sitcoms|sitcom/show/TV|Cheers; Frasier; The Honeymooners; Everybody Loves Raymond
Peter has fought them|.|The Giant Chicken?1@giant-chicken; Homer Simpson@clip:W2ROTka3VRXUv01iB3~Homer.*fight/Homer.*brawl; Vladimir Putin~Putin.*box/box.*Putin; Liam Neeson

Jobs Brian has had|.|Substitute teacher?2@brian~^Buddy Cianci Junior High: Brian; Real estate agent@ep:13x4~^Brian the Closer: A fire; Resort manager@yt:Ui5cBfz4mNA/1~^The Bermuda resort: Brian; TV writer@ep:12x11~^Brian's a Bad Father: Brian's
Stewie's preschool days|.|Busy Bee award@yt:eGZwwRYPNm4/1~^The Busy Bee award; Eating clay@clip:M2uVZ6hb3d42euoVWV~^Eating Play-Doh; Jungle gym race@yt:cYSp5dj5ggo/1~^Doug: He races; Detention@yt:PXPTjTbDXYs~^The Simpsons: Stewie finds Bart
What the guys did together|.|Coast Guard duty@clip:3K0DTxvROCvo1h5d7x~he let them join the Coast Guard; Yacht rock cruise@yt:YHoDGCn5IH8/1~^The Yacht Rock Cruise: Dr; Ghost hunt@yt:d3IIE_RWfPM/2~^White hair from; Prom chaperoning@yt:kA01U6y45n4/1~where the guys had offered
Scenes everybody quotes|.|Waving tube man@yt:NRIeesNf4sk~^Wacky inflatable tube man; Grinds my gears@yt:ZvLIov6RyJQ/3~That slot becomes; "Where's my money?"@yt:QSajma3hlvg/1~^Patriot Games: Tom Brady; No paper towels@yt:4nfLSMqjYkw/1~^Out of paper towels

Brian has dated them|.|Jillian@clip:SYv4Pr3U6izOHJ6yPh~^Jillian: Brian's sweet; Jess@clip:ZyvyAPmhfckShBU1iT~^Jess Schlotz:; Blind Kate@yt:t7pnjp2Y8_Q/2~Brian's blind girlfriend Kate raves; Ellie the show dog@clip:3o751S2F0RAuSS0qHe~^Boy \(Dog\) Meets Girl \(Dog\): Smitten
All about Quagmire|.|"Giggity"@clip:Dz62ImmWRzAkw~^"Giggity": Quagmire's; Pilot's cap@clip:GDLx0DenxoeVFtUlcb~and Quagmire is the pilot; A house of cats@clip:iBmSFEkarklhrLfAFA~^Quagmire's cats: He cannot; Ida^1@ida-davis~His father transitioned
Rooms in the Griffin house|.|Kitchen@clip:a4g52Rf0Tq3O5nEKCp~turns the kitchen floor; Basement@clip:9rwiBjGL8hl8eB67x2~locked Peter in the basement; Living room@clip:lMcs0xFI3WczVses6I~^The great redecoration; Garage@yt:mXxnWiG-Cd4/1~while cleaning out the garage
Holidays with the Griffins|.|Halloween@ep:9x4~^Halloween: Peter and Joe; Thanksgiving@yt:ks-b1zjx8q0/1~He told the Thanksgiving table; Christmas@clip:l3mZf2NFEITDZnOOA~^Christmas: The Griffins try; Valentine's Day@clip:l0HUeWQhvTRplAC6A~^Valentine's Day in Quahog: Valentine's

Places in Quahog|.|The Drunken Clam@clip:3o6Zthlx9pWwOjCxbi; Goldman's Pharmacy@yt:PwT4QI_AJAI/2~next-door neighbor is Goldman; The brewery@clip:XbVxCz2et4iVQSOc0y; Bowling alley@clip:YpYuedJn8AedIWmnoG~Quahog lanes
Jobs Brian has had|Brian|Police dog@yt:C6N0VY803AU/2~drug-sniffing; Real estate agent@ep:13x4~^Brian the Closer: A fire; Hotline worker@clip:3osBLeRI8yWprnheVO~^Martha: Brian's co-worker; Resort manager@yt:Ui5cBfz4mNA/2~resort.s manager
They wanted to be mayor|mayor|Lois@lois~pushes Lois to run; Wild West; Brian?2@brian~suggested that Brian run; Quagmire@quagmire~becomes a candidate
What Peter has driven or flown|Peter|Petercopter@peter~leaves in the Petercopter; Army tank@yt:F5SmUNYF-c8~goes for a car and comes home; Party bus@clip:2wWBF5MGbtgNcGYf4E~^Petes headphones; Tiny Fiat@clip:jaeVvDWhvKphnRcIAD~^Driving a Fiat

New looks Peter has tried|.|Mustache@yt:XQVwMp2-Vp8/2~^Mustaches: Peter grows; Hipster@clip:feg0zgyb4QiFAdvwbn~^How Peter turns millennial; White hair@clip:3gS1Vor9pVRn5b7cZB~^White hair from a ghost hunt; Fake nails@yt:l37VYhyfaXU~^Peter's acrylic nails
The Pewterschmidt side of the family|Pewterschmidt|Carter; Barbara; Carol; Patrick@patrick-pewterschmidt
What has happened to Brian|.|Shaved bald?1@yt:kZqYA0DZZho/1~^Shaving was Stewie; Bark collar@yt:GupZLdPz380/1~^An artist interrupted; New teeth?1@ep:13x4~^Brian the Closer: A fire; Hit by a car@ep:12x6~^Life of Brian: (?!On our list/The title)
Family trips|.|Italy@yt:IdaOv5rF3Pk/2~^Boopa-dee Bappa-dee: On vacation; Mount Everest@yt:eBr733gywHk/2~^Into Fat Air: .*Everest; Florida@clip:TArNJHf7c9AYxmCwVE~^Old World Harm: (?!On our list/The title); San Francisco@ep:15x10~^Passenger Fatty-Seven: (?!On our list/The title)

Peter cannot get enough of it|.|Surfin' Bird^3@clip:ysnrvDaPIGXRK~^Surfin' Bird: Peter's favorite; KISS~^KISS: Peter worships; Bacon@clip:fxefWqPgx5EzmPZcb5~^Peter stands up for bacon; Road House@yt:QoKwAa84SpY/2~^Road House: After watching
Quahog folks who died|.|Diane Simmons~^Diane Simmons: .*(shot.killed)/Stewie shoots Diane; Loretta~^Loretta Brown: She died; Mayor West@mayor-west~^Mayor Adam West is dead; Giant Chicken@giant-chicken~^Meg kills Ernie
Songs performed on the show|.|Shipoopi@yt:YgyDKyjQ_NI/2~^Shipoopi: Peter leads; Toad song@yt:SQEhBai711o/2~You're the One That I Want; Freakin' Sweet song@yt:mtpCuJGFGgs/2~^Hawking keeps; Vaudeville's Dead?2@yt:1fDIusI1tLg/2~^Vern and Johnny: Quahog's leading
What Peter's friends do for a living|.|Airline pilot@clip:YoZrV6a8gJ996mJnk1~^Glenn Quagmire: Airline pilot; Mail carrier@clip:jO1oHMtmybDKAeqrO6~^Cleveland Brown: Mail carrier; Police officer@clip:RJb1WZP1EnokyiKy4u~^Joe Swanson: Police officer; Pharmacist@yt:PwT4QI_AJAI/1~^Mort Goldman: Pharmacist

Things Carter owns|.|Cash vault@ep:7x7~His vault has a combination; Racing dog?2@ep:3x13~prize racing greyhound; Baseball team?2@ep:18x14~He owns a baseball team; Pet Rancor@carter~keeps a Rancor in a pit
Contests in Quahog|.|Hot dog eating@yt:rWGfdldxt7g~^Forty-one hot dogs; Ipecac drinking@yt:x7sqj7Hlf0I~drink ipecac to see; Science fair@clip:ZMrP79DAZpKxrYxT65~^An unpaid science fair; Talent show@yt:tfkRLGC5RYI~rap for the school talent show
Disasters people in Quahog have survived|.|Hurricane@clip:dzPJQk88M57DcTKhbK~Stuck in a motel during a hurricane; Tunnel cave-in@clip:TH6OZA9BRgMo8f4XMY~a cave-in traps him; Measles@yt:i4h4PHrmUjg~measles outbreak; House fire@yt:Zb93oxYBPxU~Stewie burns down the house over a medal
Stars who voice somebody in Quahog|.|Mila Kunis~Voiced by Mila Kunis; Jennifer Tilly~Voiced by Jennifer Tilly; Carrie Fisher~Voiced by Carrie Fisher; Sam Elliott~Voiced by Sam Elliott

Parts Stewie has played|.|Sherlock Holmes@clip:35Uz4gDNJLgCAsjEfb~^Sherlock Holmes: Stewie plays; Elton John@clip:6vtXVKTV6bzHcUQnLj~^Elton John: Stewie imagines; Juliet@clip:gHhkibbXty8LJSNoxU~He steps in as Juliet; Little Miss Texas@ep:5x15~He is Stephanie in Texas
Peter's medical chart|.|Stroke@ep:6x8~Thirty burgers in one; Coma@ep:18x17~^Coma Guy: Hooked; New kidney@ep:9x8~One of his kidneys; Tumble down the stairs@yt:QDT1s5yB-M0~^One splinter starts
Episode titles that twist a movie title|.|Cool Hand Peter@ep:10x8~^Cool Hand Peter: The title; Love, Blactually@ep:7x1~^Love, Blactually: The title; Dial Meg for Murder@ep:8x11~^Dial Meg for Murder: The title; Mr. and Mrs. Stewie?1@ep:10x19~^Mr. and Mrs. Stewie: The title
At the Pawtucket Brewery|.|Opie; Angela; Pawtucket Pat; Hops the dog@yt:shxq5fQTcvc~^Hops:

Businesses Peter has started|.|Mansion hotel^4@yt:v19o6ceQg68/2~^Peterschmidt Manor: Peter; Secret bar^4@yt:qUFfWXzZp20/2~^Peter's second secret bar; TV station^4@ep:4x14~^PTV: After; Family restaurant^4@ep:5x14~^Big Pete's House of Munch: Peter's
All about Joe|.|Wheelchair@clip:9JlKghQaknl6N4fHUP~^Joe Swanson: .*(wheelchair/paraly); New legs@yt:XK2KYkMrHfc~^Believe It or Not, Joe.*: (?!On our list/The title); Cat allergy@clip:eHjbgISSEAIVGbiPur~^Joe's cat allergy; Sleepwalking@yt:z1tlHxQB2SA/1~^Let the Goodtimes Walk: A
Cleveland and his family|Cleveland|Cleveland~^Cleveland Brown: Mail; Donna; Rallo; Cleveland Jr.
Places around Quahog|.|Post office@place:post-office~^The Quahog Post Office: Cleve; Adam West High@yt:5RK8dxe6RYg/1~^The high school that took two; Bowling alley?1@clip:YpYuedJn8AedIWmnoG~^Bowling: The Quahog lanes; Community center@place:community-center~^Quahog Community Center: Lois

Things they always say|.|"Giggity"@clip:Dz62ImmWRzAkw; "Road House"@yt:QoKwAa84SpY/2~says its title; "Buttscratcher!"@yt:Fbw5fpy-tPQ/2; "Shut up, Meg"@clip:kd3hIxD3ifEVU2tcPQ
Peter is crazy about it|Peter|"Surfin' Bird"?1@clip:ysnrvDaPIGXRK~Peter is instantly obsessed; KISS~Peter worships the band; Pawtucket beer@yt:-1IHWQBIa5Y/2~^Peter.s favorite beer; The Fonz@ep:4x18~Peter.s church of the Fonz
Animals that have lived with the Griffins|.|Evil Monkey@evil-monkey~haunts a Griffin closet; Pouncy the cat@clip:aZg6DWV1NCHDC41Pjz~^Pouncy: Meg; Baby squirrel@clip:lA38Dsk7FeAOdGkq9h~^The Baby Squirrel: Orphan; Billy the dolphin@yt:ORAymXqGREY/1~^Billy Finn: Dolphin
What Meg has been through|Meg|Prison@yt:Qcenh4L4u_M/2~went to prison for hiding; Mars training@yt:JXVpph8LUMw/3~trains for a mission; Life in Russia@yt:sjYe8XtnzyY/2~^Ivan the Hacker: Meg; Her own funeral@clip:WoRrpJwI5ZZ0yNccVS~faked her own death

From the show's Star Wars trilogy|Star Wars|Darth Vader@ep:8x20; Han Solo@ep:6x1~Peter as Han; Luke and Leia@clip:26gJAJQ2OVynPuTYY~Chris as Luke; Death Star@yt:Y5dC9WeDEYg/2~^Getting the Death
Not from this world|.|God@god~^God: ; Jesus; Death; The Devil
Big school events|.|Science fair@clip:ZMrP79DAZpKxrYxT65~science fair; Talent show@yt:tfkRLGC5RYI/2~school talent show; Prom@clip:z4CAgfIILQ51ORrtup~high school prom; School play?1@yt:MDMGF36Lupk/2~directs Chris in the school
They should not have eaten it|.|Edibles@yt:nPiCM5u-72A/2~^Lois has tried; Ipecac@yt:x7sqj7Hlf0I/2~ipecac to see; Modeling clay@clip:M2uVZ6hb3d42euoVWV~^Eating Play; Hospital sushi@yt:LxDcdXex6tc/2~^Hospital sushi

Stewie behind the wheel (or the sail)|.|Kid-size Range Rover@clip:W5ztuQgWDi5W734BcI~Stewie's fancy new car; Sailboat@clip:JpGRxsk1AGKysrVTpP~^Garbage Island: Stewie sets sail; Tricycle@yt:D5aHMvSnYRU/2~^Stewie's tricycle: Three; Brian's Prius@yt:Ta_-UPND0_M/2~^Stewie Goes for a Drive: Stewie
Kids who matter to Stewie|.|Olivia@olivia-fuller~^Olivia Fuller:; Doug@yt:2Bb3m60EBGM/1~^Doug: Stewie's preschool; Bertram; Hudson@clip:tKae9WtKYKVxrVWjvP~A boy named Hudson
How Peter got off the ground|.|Wingsuit@clip:3ohhwDHYYQ5Q2xsmGc~He took Peter out to try flying; Human kite@clip:szGgaszyqg9j4a8cNJ~^Get Stewie: Stewie posts; Hot air balloon?1@clip:bSNAD93I1ih5cJ5LAL~a ride in a gassy hot air; Luck dragon@clip:9JkbfoedhTLpaaHkdw~Hammer has him ride Falkor
Lois tries something new|.|Boxing@ep:9x5~As a boxer she; Teaching@clip:H6PshFEFI0l0CLuAAh~Lois goes undercover as; Stand-up comedy@yt:2bbyjlmK1M4~Lois's stand-up act; Shoplifting@yt:L4ppmF9iG-0~Her brief shoplifting

They got into a fight with Peter|Peter|Giant Chicken@giant-chicken~Peter.s archenemy; Vladimir Putin@clip:3osBLfwEI4YWzzJaow~box Vladimir Putin; Homer Simpson@ep:13x1~fight about eight minutes; His own hologram@yt:jp2oXE3h8rk/2~takes a beating
Medical troubles in Quahog|.|Hiccups@yt:aTfSUpi1IE4/2~unstoppable hiccups; Scoliosis@yt:AUo28iWeJE8/2~diagnosed with scoliosis; Blindness@clip:sTvvMTtGjZzDNLfnAg~leaves Lois blind; Measles@yt:i4h4PHrmUjg/2~measles epidemic
Everybody knows their job in town|.|Dr. Hartman?2; Mort?2~The town pharmacist; Consuela~Maid; Principal Shepherd~principal
Big musical numbers from the show|.|"Shipoopi"@yt:YgyDKyjQ_NI/2~Peter leads a whole stadium; "Freakin' Sweet"@yt:mtpCuJGFGgs/2~^Hawking keeps; "Give Up the Toad"@yt:SQEhBai711o/2~^Grease: The anti; "The FCC Song"@ep:4x14~^The FCC song.s

Moments with Rupert|.|Tea for two?2@clip:bW5H91P9vfDRMLDMQB~^Rupert: Confidant; A bedtime read@clip:GnLDgMMWc8vlJyvtKt~the great love of Stewie's life; An engagement@rupert~^Rupert: He and Stewie get engaged; Meeting his parents@yt:r07xcWrVp3E/1~Stewie finds a label on Rupert
Peter goes through a phase|.|Tea Party member@yt:unB6lnHzdrc/3~^Tea Peter: When; Hipster@clip:feg0zgyb4QiFAdvwbn~^How Peter turns millennial; Jouster@ep:3x9~chases his dream of jousting; 1980s superfan@yt:8JbYddlqOXs/3~^80's Guy: Peter
They pop in for one joke|.|Buzz Killington; Kool-Aid Man; Conway Twitty; Greased-up Deaf Guy
Mayors of Quahog and people who ran|.|Mayor West@mayor-west~^Mayor West:; Wild West@wild-west~^Wild West: Peter persuaded; Lois@lois~^Lois was mayor; Quagmire@quagmire~^Adam West High: Brian

Who Peter has passed himself off as|.|War veteran@yt:FprrWfKKM4o/2~^Veteran Guy: Peter; Jehovah's Witness@yt:Zi8v-4rZefY/2~^Jehovah's Witnesses: Peter; Mafia godfather?3@clip:L7VC4c8iCfo2eLKecf~^La Famiglia Guy: Asked; High school kid@ep:2x14~^Lando Griffin: Peter's teen
Very Brian things|.|Prius@yt:YK7UP8GVuMg~^Brian's Prius: ; Martini@clip:l0HlFRdxWu5bZKKgE~^Brian Griffin: Dog, unpub; Unfinished novel@clip:3o6Zt7Yq2gzB0detqw~^Brian the writer: ; Tennis balls@yt:e22sx_bYOB0/2~^Tennis: Brian poses
Meg and Chris's grandparents|.|Francis@francis; Thelma@thelma; Carter; Barbara
Countries a Griffin has visited|.|Russia@yt:qIePb_mC18g/2~^From Russia with Love: (?!On our list/The title); North Korea@yt:jQpmie71OHc/2~^Griffin Winter Games: (?!On our list/The title); Ireland@ep:5x10~^Peter's Two Dads: (?!On our list/The title); Canada@ep:20x18~^Girlfriend, Eh.: (?!On our list/The title)

Jobs Brian has had|.|Police dog^3@yt:C6N0VY803AU~^The Thin White Line: Joe; Beer mascot^2@yt:shxq5fQTcvc~^Pawtucket Pete: After; Hotline worker@yt:j7zFYpMBS-4/1~^Petey IV: Peter writes; Cab driver@brian~^Deep Throats: Brian becomes
Jobs Peter has had|.|Uber driver?1@ep:15x5~Peter drives for Uber; News anchor@clip:xT9IguV1GEtqJYBsLS~White hair gets Peter; Nurse@yt:3eeEyUv1EvI/2~volunteers as a nurse; Supreme Court judge@yt:WPDfTusJjVI/2~trades places with Justice Brett
Animals that talk|.|The Giant Chicken@giant-chicken~^Ernie the Giant Chicken:; The Evil Monkey@evil-monkey~^Evil Monkey:; Vinny; Jasper
Food and drink that caused a scene|.|Cool Whip@yt:nfVEvgWd4ek/2~^Cool Whip:; Syrup of ipecac@yt:x7sqj7Hlf0I/1~^The ipecac contest: One family; Pumpkin spice lattes@yt:Mgp0jZafoc4/1~^Pumpkin Spice Girls: Hooked; A pile of quiches@clip:FMFSJIGbULhQVw9kvk~quiche

Classics the show has retold|.|Romeo and Juliet@clip:d83QrX6sEqmQYgKNtQ~^Romeo and Juliet: One of the three; The Great Gatsby@yt:lgHRQQYsQUQ~^The Great Gatsby: The first; Hamlet@yt:75nEr-akZwA/2~^Hamlet: One of three; A Christmas Carol@clip:26xivbNl4oC2XAPPa~^A Christmas Carol: Peter loses
New looks Peter has tried|.|Mustache@yt:OctRL5j5uSk~^Mustaches: Peter grows one; White hair@clip:3gS1Vor9pVRn5b7cZB~because of his white hair; Hipster clothes@clip:feg0zgyb4QiFAdvwbn~^HTTPete: To sell beer; Loose skin@yt:-A37PsUReN8~leaves Peter with so much loose skin
On the Quahog 5 news|anchor/reporter/weather|Tom Tucker?2; Diane Simmons; Tricia Takanawa; Ollie Williams
Memorable moments from the show|.|Where's my money?@yt:QSajma3hlvg/2~over an unpaid bet; Chicken fight@clip:3o6Ztk40j40PSgCyf6~^Giant chicken fights:; Ipecac contest@yt:x7sqj7Hlf0I/1~^Vomiting: Peter, Brian; Inflatable tube man@yt:NRIeesNf4sk~Inflatable tube man tycoon

What people on Spooner Street drive|.|Police car@clip:RJb1WZP1EnokyiKy4u~Joe never locks his cruiser; Toyota Prius@yt:YK7UP8GVuMg~^Brian's Prius: Brian drives; Petercopter@peter~leaves in the Petercopter; Tiny Range Rover@clip:W5ztuQgWDi5W734BcI~Stewie gets a k
Jobs Meg has had|.|Lifeguard@yt:_sfEeEuOjB4~Meg finds peace as a lifeguard; Getaway driver?1@yt:XMletdJHECA~driving his getaway car; Mayor's intern@meg~He hires Meg as an intern; Stadium vendor@yt:18JtCb9uI7c~^Meg's stadium job
Things Peter should not be holding|.|Bazooka@clip:0tDgiPVG0UK1UNBgw5~points a bazooka; Chainsaw@clip:m2VmRBdA93GYjEx5Q8~cut down its tree with a chainsaw; Magic wand@clip:mCgEK4GWpoZb1tp2Ve~^The magic wand wedding gift; Sledgehammer@clip:qD9ZiRYO3wy2yOIz3o~^Peter wants more doors
They have kissed or dated Brian|.|Jillian; Ida Davis; Lois~she married Brian; Bonnie~shared a passionate kiss with Brian

Things Peter has bought|.|Racehorse?3@yt:uL37RDS2Qiw/1~racehorse; Jet ski@clip:DBxYzqqyYBxmN1aIof~^Lake Havasu; Tank@yt:F5SmUNYF-c8~comes home with a tank; Pet frog@yt:x8SlgnIBNjU/2~^The dead frog
Titles that sneak in his name|.|Petergeist@ep:4x26~^Petergeist: (?!On our list/The title); Cool Hand Peter@ep:10x8~^Cool Hand Peter: (?!On our list/The title); PeTerminator@ep:19x13~^PeTerminator: (?!On our list/The title); Long John Peter@ep:6x12~^Long John Peter: (?!On our list/The title)
Quahog contests|.|Dog show@clip:3o751ZuSk2zghvzN04~^Boy .Dog. Meets.*: (?!On our list/The title); Talent show@yt:tfkRLGC5RYI~^Quahog's talent shows: Peter wins; Science fair@clip:ZMrP79DAZpKxrYxT65~science fair; Bingo night@yt:NsusQClwfgU/2~^The bingo hall: Joe asks
Enemies of the Griffins|.|James Woods; Connie D'Amico; Bertram; Giant Chicken@giant-chicken

Quagmire's bad luck|.|Shark attack@yt:XpB4mhP-f6c~^A shark attack at sea; Coyote ambush@yt:yOrdRpbxhJI~Brian saves Quagmire by drawing the coyotes; Endless hiccups@yt:aTfSUpi1IE4~unstoppable hiccups; Lost catchphrase@yt:6dUFiSTKGTs~^Quagmire loses his catchphrase
Work Lois has done|.|Flight attendant?3@lois~^Airplanes: Lois becomes; Post office worker@ep:14x17~Lois became a mail carrier; Mayor of Quahog@ep:5x17~^Lois was mayor; Music teacher@clip:gJuSJMOQAX31xJ3Yuu~She had Lois as a music teacher
Where the Griffins went on a trip|.|Florida@clip:TArNJHf7c9AYxmCwVE~sends Peter and Lois here for a vacation; Amish country@ep:10x7~broke down in Amish country; Mount Everest@ep:11x1~climbing Mount Everest; The Grand Canyon@yt:t8zDl3mFElw/2~The Griffins set off for the canyon
Ways Stewie's body has changed|.|Pregnant@yt:pX6Wxh2BNrc~make himself pregnant; Very tall@yt:6n84JS8Q5sM/2~the boots make him tall; Full of muscle@yt:qH7vDbTZ5gY/2~turns into a wall of muscle; Pikachu look-alike@clip:ftMHcA5tn3hD3e9eGB~looks like Pikachu

Voiced by Seth MacFarlane|Voiced by [^.]*Seth MacFarlane|Peter; Stewie; Brian; Quagmire
Peter has been up in the air on it|Peter|Hot-air balloon@clip:bSNAD93I1ih5cJ5LAL~^Pancake ER; Wingsuit@clip:3ohhwDHYYQ5Q2xsmGc~^Stryker Foxx: He took; Jet pack@yt:mbQhr4FC3Zw/2~^Jetpack Peter; Human kite@clip:szGgaszyqg9j4a8cNJ~loose skin
Around town in Quahog|.|Post office@place:post-office; Shopping mall@clip:LMWFwHjPlWxcdSyxmE~Quahog Mall; Church@clip:loVkVaMkY1q1M63xIa~Griffins. church; Animal shelter@yt:fncMM0LbUGY/2
Seen at Christmas in Quahog|Christmas|Lois as the Grinch@clip:THZymst6Lo3sdrKezP~A jealous Lois; Zombie carolers@clip:l3mZpffFhSkIWp7mU~^Zombie carolers; Mall Santa?3@yt:VnBMw3Ys_F0/2~The real Santa takes; Christmas tree@clip:k9c7jIAOTsRvI0okeV~An ember and a turkey

TV shows the show has spoofed|.|Homeland@clip:3o7aCZf7y6xGC2LU0U; Succession@clip:aTTfLlFwMOunBWGkJM; Ted Lasso@clip:GlzMk92SsiBvX91gSV~^Ted Lasso: Wild; The Price Is Right@yt:40YJ4zSPrLs~^The Price Is Right: Stewie
Musicians who played themselves on the show|.|KISS~^KISS: The band rescues; Peter Frampton~^Peter Frampton: The rocker; Carly Simon~^Carly Simon plays; Gene Simmons~^Music people as themselves
Businesses the Griffins have started|.|Food truck@place:food-truck~^Peter's food truck: He; Bed and breakfast@place:bed-and-breakfast~Stewie points out that he is; Cookie company?4@yt:oe1YAXi2OcA/1~^Cookies: The kids sell; Mansion hotel@yt:v19o6ceQg68/2~^Peterschmidt Manor: (?!On our|The title)
Someone on the show gobbled it up|.|Play-Doh@clip:M2uVZ6hb3d42euoVWV~^Eating Play-Doh; Thanksgiving turkey@clip:efqatzs0Zgvtw7mSha~^Thanksgiving: Peter eats; New York pizza@clip:5vT8w2L4YNsfZtxzY9~^Pizza with a New Yorker; Box of chocolates@clip:3o6Zt73hAbpbqLNNo4~^Chocolate is bad for dogs

Jobs Peter has had|.|Club DJ@clip:l3q2M6TZXzuVfX7J6~turns Peter into a club DJ; Beer mascot@yt:2HPU1hZD8Wo~^Hired in the restroom; Coast Guard crew@clip:3K0DTxvROCvo1h5d7x~sentenced to serve in this branch; Food truck cook@yt:v71uyayrt1s/2~^Saturated Fat Guy: Rebelling
Stewie's inventions|.|Time machine@yt:wpJm4mlDr5g/2~^Time machine: Stewie builds the first; Shrink ray@yt:ZZcqCC5w5vg/2~Stewie builds a shrink ray; Robot Brian@yt:BP8xV5LzqCM/1~Stewie's mechanical copy; Multiverse remote@yt:80iVkySt64M/1~multiverse.*remote
The Swanson family|Swanson|Joe; Bonnie; Kevin@kevin-swanson; Susie@susie-swanson
Lines the show made famous|.|Victory is mine!@clip:e66TEenrAnu51JqzMX~^Victory shall be mine; Shut up, Meg!@clip:JuxKkUPP5zDTg3PJMC~^"Shut up, Meg": Meg opens; Buttscratcher!?1@yt:Fbw5fpy-tPQ/2~^"Buttscratcher!": Peter sells; Road House!@yt:QoKwAa84SpY/2~^Road House: After

Peter has gotten stuck there|.|A toilet?2@clip:xT0xeBz5EYvrNj6P8A~^High-powered toilet; The couch@yt:XT8iuDlv87w/2~^Stuck to the couch; A doorway@yt:PDhECPxeKpw~^Another couch in the doorway; A tunnel@clip:JRaXqoo2Yj0dqBzDwR~^A tunnel to the Drunken Clam
Peter's medical troubles|.|Stroke@peter~^McStroke: Peter; Arms torn off?3@clip:TATCP3a1diYKm1LPH1~^How Peter loses his arms; Kidney failure@ep:9x8~^New Kidney in Town: Peter; Coma@ep:18x17~^Coma Guy: .*coma
New looks Peter has tried|.|Mustache@yt:OctRL5j5uSk~^Mustaches: Peter grows one; White hair?2@clip:3gS1Vor9pVRn5b7cZB~because of his white hair; Hipster clothes@clip:feg0zgyb4QiFAdvwbn~^HTTPete: To sell beer; Loose skin?2@yt:-A37PsUReN8~leaves Peter with so much loose skin
Peter should not be holding this|.|Chainsaw@clip:eMRmnt6MIhfcJsMexH~as stubborn as his chainsaw; Magic wand@clip:g6FfuzgqpIqSQ6PXu7~^The magic wand wedding gift; Bazooka@clip:0tDgiPVG0UK1UNBgw5~^Peter hunts the gopher; Sledgehammer@clip:qD9ZiRYO3wy2yOIz3o~^Peter wants more doors

Jobs Peter has had|.|Firefighter@clip:l1J9FUbQcJvV9AuwU~^Up the pole: Peter's first days; Zookeeper@yt:9Ztr4OC5JRo/2~^Muscular zookeeper; Nurse?3@yt:3eeEyUv1EvI/2~volunteer nurse; Mall Santa@yt:VnBMw3Ys_F0/2~mall Santa can get away
Jobs Brian has had|.|Police dog@yt:C6N0VY803AU~^The Thin White Line: Joe; Cab driver?1@brian~^Deep Throats: Brian; Hotline worker@clip:3osBLeRI8yWprnheVO~^Martha: Brian's co-worker; Resort manager?1@yt:Ui5cBfz4mNA/1~^The Bermuda resort: Brian
Jobs Lois has had|.|Boxer@ep:9x5~stumbles into a boxing match; Fashion model@ep:4x10~becomes a fashion model; Teacher^2@clip:H6PshFEFI0l0CLuAAh~Lois.*(substitute teacher|teaching job); Stand-up comic@yt:2bbyjlmK1M4/2~hit stand-up comic
Jobs Meg has had|.|Lifeguard@yt:_sfEeEuOjB4~Meg finds peace as a lifeguard; Getaway driver?2@yt:XMletdJHECA~driving his getaway car; Mayor's intern@meg~He hires Meg as an intern; Stadium vendor@yt:18JtCb9uI7c~^Meg's stadium job

Things Stewie built|.|Robot Brian?2@clip:52EZdbdYh0PKdPIWzd~^Robot Brian: Stewie's mechanical; Time machine@yt:3YbRnZfGqiQ~^Time machine; Shrink ray@yt:ZZcqCC5w5vg/2~^A shrink ray born; Multiverse remote@yt:80iVkySt64M/1~^The multiverse remote is
Who Stewie has dressed up as|Stewie|Sherlock Holmes@clip:35Uz4gDNJLgCAsjEfb~As Sherlock Holmes and; Hannibal Lecter@clip:2XqwXVYPoqZsNlemLa~Stewie as Hannibal Lecter; Darth Vader@ep:8x20~Stewie.s Darth Vader; Juliet?3@ep:20x20~ends up as Juliet
What Stewie has turned into|Stewie|Muscleman@yt:qH7vDbTZ5gY/2~muscle-bound bully; Pregnant mom@yt:pX6Wxh2BNrc/2~make himself pregnant; Pikachu?2@clip:ftMHcA5tn3hD3e9eGB~looks like Pikachu; Rich old man?2@clip:JQudNcpwtvyBCyjdXD~a wealthy elderly Stewie
Stewie's health scares|.|Cooties@yt:ox_cnPA5x3U/1~^Cootie & The Blowhard: Told; Scoliosis@yt:AUo28iWeJE8/1~When Stewie was diagnosed; Choking on a grape@yt:101B3HkAZLc/1~Meg saves Stewie from choking; Jellyfish sting@yt:UJinq_ZTEyw/2~^Stewie fakes a jellyfish

They caught fire|.|Family cabin?2@yt:ivREWphuHK0/2~takes part of the cabin; Goldman's Pharmacy@yt:PwT4QI_AJAI/2~burn down Goldman; Peter's mustache@yt:XQVwMp2-Vp8/2~^The mustache dies; Quahog's library@clip:Y4NP8uqcngvdmEe2ta~Peter burns down the library
Lois's rich family|Pewterschmidt|Carter; Barbara; Patrick@patrick-pewterschmidt; Carol
What Stewie has turned into|Stewie|Muscleman@yt:qH7vDbTZ5gY/2~muscle-bound bully; Pregnant mom@yt:pX6Wxh2BNrc/2~make himself pregnant; Pikachu@clip:ftMHcA5tn3hD3e9eGB~looks like Pikachu; Rich old man@clip:JQudNcpwtvyBCyjdXD~a wealthy elderly Stewie
These get the better of Brian|Brian|Chocolate@yt:NQFWotfDqtg/2~ate chocolate; Bark collar@yt:GupZLdPz380/1~^The bark that; Tennis balls@yt:e22sx_bYOB0/2~six tennis balls; Vacuum cleaners@yt:6jemvbLzJX0/2~vacuum phobia

Holidays the Griffins celebrate|.|Thanksgiving@yt:ks-b1zjx8q0/1; Halloween@yt:FaxQAN9fzbI/2; Christmas@clip:JfNo8EqBZ7A2rH8Yix; Valentine's Day@ep:11x12~^Valentine.s Day in Quahog: V
Students at Adam West High|school/Meg|Meg; Chris~voted homecoming king; Neil Goldman; Connie D'Amico
Trouble that hit the Griffin house|.|Flood@clip:vqUi1XLanCiyeb8R6P~Peter floods the house; Hurricane@clip:dzPJQk88M57DcTKhbK~Bored during a hurricane; The flu@yt:WPn9VJvN0VE/2~only Griffin to escape the flu; House fire@yt:Zb93oxYBPxU~^Stewie burns the house
Goes with Quagmire|Quagmire|Cats?3@clip:iBmSFEkarklhrLfAFA~^Quagmire.s cats: He; "Giggity"@clip:Dz62ImmWRzAkw; Pilot's cap@clip:GDLx0DenxoeVFtUlcb~Airline pilot, neighbor; Daughter Courtney@clip:3rZOOiFrspwonuJnAs~long-lost daughter

Stars who voice somebody in Quahog|.|Mila Kunis?3~^Meg Griffin: Voiced; Jennifer Tilly~^Bonnie Swanson: Voiced; Carrie Fisher~^Angela: Voiced; Sam Elliott~^Wild West: Voiced
Songs Peter has performed|.|Surfin' Bird@clip:ysnrvDaPIGXRK; Rock Lobster@ep:4x5~^Rock Lobster: Peter; Barbie Girl@ep:13x14~The guys invent a friendship; Baker Street@ep:10x9~^Baker Street: The tune
Bad things that have happened to Meg|.|Declared dead@clip:TKRBf5r1ezq18P29hQ~^Better Off Meg: (?!On our|The title); Kidnapped in Paris@yt:zPHlrnBdDnY~^Paris: Meg and Ruth; Sent to prison@yt:Qcenh4L4u_M/2~went to prison for hiding; Traded away@yt:cCtwIYjOETM/2~^Meg is traded
More than human|.|God; Jesus; Death; The Devil

Peter's new looks|Peter|Mustache@yt:XQVwMp2-Vp8/2~^The mustache dies; Hipster@clip:feg0zgyb4QiFAdvwbn~into a hipster; Skinny?2@yt:-A37PsUReN8/2~Weight-loss surgery; Handsome hunk@ep:2x17~becomes a gorgeous
Peter somehow got this job|Peter|Club DJ@clip:l3q2M6TZXzuVfX7J6~into a club DJ; Beer mascot@yt:2HPU1hZD8Wo/2~company mascot; School principal@ep:15x18~fills in as principal; Supreme Court judge@yt:WPDfTusJjVI/2~swaps lives with Brett
Lines fans still quote|.|"Where's my money?"@yt:FIxhRbN4rLE/2~^The beating divided; "Grinds my gears"@yt:ZvLIov6RyJQ/3~grinds my gears; "Bird is the word"@yt:uSlB4eznXoA/2~^Surfin. Bird: ; "It insists upon itself"@yt:8g9RmEhKjUE/2
Quahog wives|wife/marr|Lois; Bonnie; Donna; Muriel@muriel-goldman

Lois at her worst|.|Stole Christmas@clip:O14dmBSaTZukmbIaia~^Christmas: Lois quits; Ran a wood chipper@clip:Me20JATlMeIpjyqteH~^Winter woods; Shoplifted@yt:L4ppmF9iG-0/2~brief shoplifting career; Faked being blind?4@clip:sTvvMTtGjZzDNLfnAg~^LASIK Instinct: (?!On our list/The title)
Bad things that have happened to Meg|.|Declared dead@clip:TKRBf5r1ezq18P29hQ~^Better Off Meg: (?!On our|The title); Kidnapped in Paris@yt:zPHlrnBdDnY~^Paris: Meg and Ruth; Sent to prison?1@yt:Qcenh4L4u_M/2~went to prison for hiding; Traded away@yt:cCtwIYjOETM/2~^Meg is traded
What has happened to Brian|.|Shaved bald@yt:kZqYA0DZZho/1~^Shaving was Stewie; Bark collar?2@yt:GupZLdPz380/1~^An artist interrupted; New teeth@ep:13x4~^Brian the Closer: A fire; Hit by a car@ep:12x6~^Life of Brian: (?!On our list/The title)
What Stewie has been through|.|Shrinking to a speck@yt:dMPjQTWV8ZI/2~^Big Trouble in Little Quahog: Mocked; Steroids@yt:qH7vDbTZ5gY/2~^Stew-Roids: After; Therapy?3@yt:IPBvDzLtSDw/2~^Send in Stewie, Please: ; Snack captain race@clip:x8ZObwAkXIWe9yXVka~^The Candidate: (?!On our list/The title)

Villains in the Star Wars specials|.|Stewie~^Stewie plays Darth Vader; Carter~^Carter plays the Emperor; Giant Chicken@giant-chicken~plays Boba Fett; Joe~Joe's three Star Wars roles
TV shows the Griffins made their own version of|.|Game of Thrones@clip:x3MIQJTJgoSkvZEJVp~^HBO-No: (?!On our|The title); Friends@clip:Q61SKyQU3b7wwnZnz2~entire episode spoofs the sitcom; Survivor?3@clip:3ohs7H97PS7hcOCw1i~opens with a recap by Jeff Probst; Shark Tank@yt:oe1YAXi2OcA/1~^Long-Hallway Shark Tank
Games and sports played in Quahog|.|Basketball@clip:kmtChNTo4ILMBRqUtL~^White Meg Can't Jump: Meg becomes; Tennis@clip:l46C4xCduX4iqywMg~convinces Brian to play tennis; Ping-pong@yt:11cm7ob-cD0/2~spectators at a ping pong; Karate@clip:LSQtTtijT9DC5bS1U5~^Dirty karate fighter
Peter should not be holding this|.|Chainsaw@clip:eMRmnt6MIhfcJsMexH~as stubborn as his chainsaw; Magic wand@clip:g6FfuzgqpIqSQ6PXu7~^The magic wand wedding gift; Bazooka@clip:0tDgiPVG0UK1UNBgw5~^Peter hunts the gopher; Sledgehammer@clip:qD9ZiRYO3wy2yOIz3o~^Peter wants more doors

Movies the show remade with its own cast|.|The Godfather@clip:DvhTssazxErR8rOmu7~^La Famiglia Guy: .*[Gg]odfather; Forrest Gump@clip:PHQqR72SznyehZY0uw~^Forrest Gump: One of three; Fatal Attraction?2@clip:Q7cMpJMSydfB8hU5i5~^Fatal Attraction: One of the three; The Silence of the Lambs@clip:2XqwXVYPoqZsNlemLa~Stewie is Lecter
TV shows the Griffins made their own version of|.|Game of Thrones@clip:x3MIQJTJgoSkvZEJVp~^HBO-No: (?!On our|The title); Friends@clip:Q61SKyQU3b7wwnZnz2~entire episode spoofs the sitcom; Survivor?1@clip:3ohs7H97PS7hcOCw1i~opens with a recap by Jeff Probst; Shark Tank@yt:oe1YAXi2OcA/1~^Long-Hallway Shark Tank
Classics the show has retold|.|Romeo and Juliet@clip:d83QrX6sEqmQYgKNtQ~^Romeo and Juliet: One of the three; The Great Gatsby?1@yt:lgHRQQYsQUQ~^The Great Gatsby: The first; Hamlet@yt:75nEr-akZwA/2~^Hamlet: One of three; A Christmas Carol?4@clip:26xivbNl4oC2XAPPa~^A Christmas Carol: Peter loses
Bible stories acted out by the show's cast|.|Noah's Ark@clip:kgCf3wLPIhGw2bfdjl~^Noah's Ark: One of three; Adam and Eve@clip:eJuJxdjAp5aoFm2Icr~^Adam and Eve: One of three; The Last Supper@clip:ekdFIoKKOahbxc6rj7~^The Last Supper: One of three; The first Christmas@yt:A1t9MubDR4M~^Jesus, Mary and Joseph!: (?!On our|The title)

How Peter got off the ground|.|Wingsuit@clip:3ohhwDHYYQ5Q2xsmGc~He took Peter out to try flying; Human kite@clip:szGgaszyqg9j4a8cNJ~^Get Stewie: Stewie posts; Hot air balloon?3@clip:bSNAD93I1ih5cJ5LAL~a ride in a gassy hot air; Luck dragon@clip:9JkbfoedhTLpaaHkdw~Hammer has him ride Falkor
What Chris has been|Chris|Star pitcher@clip:3oz8xJZBKvBRCLFvAA~gifted pitcher; Hot dog champion@yt:rWGfdldxt7g/2~wins a hot dog; Homecoming king@ep:14x19~^School dances: Chris is voted; Famous artist@ep:2x11~art star
Reached with Stewie's time machine|.|The Titanic@ep:21x15~Brian and Stewie visit the Titanic; The Big Bang@ep:9x16~He set off the Big Bang; Mark Twain@yt:57om1HEPMFI~brings Mark Twain to the present, where; Jesus's lifetime@yt:HOF3S26b1K8~Brian tries to stop Christianity
They drop in for one quick gag|.|Buzz Killington; Conway Twitty; Kool-Aid Man; Greased-Up Deaf Guy@greased-up-deaf-guy

Roles Peter has taken on|.|Romeo@yt:rvl5stN6YlU/2~^Heart Burn: For; James Bond@yt:lAGU_3KWWX4~^James Bond: Peter becomes; Han Solo@ep:6x1~^Blue Harvest: During; Adam@clip:eJuJxdjAp5aoFm2Icr~^Adam and Eve
Real stars the Griffins have met|.|Tom Brady~^Bringing Up Brady: Tom; Rob Gronkowski~^Gronkowsbees: Foot; Tom Selleck~Peter and Wild West come to confront; Brad Pitt?1~^Fat Actor: Peter
Quahog's little kids|.|Susie@susie-swanson; Olivia@olivia-fuller; Bertram; Rallo?4
All about Cleveland|.|Breakdancing@clip:z4CAgfIILQ51ORrtup~^Apache: Cleve; Falling bathtub@clip:JPV0IpH8MX33ZtoadC~^Cleveland's bathtub: Some; Mail route@clip:jO1oHMtmybDKAeqrO6~steadier work delivering mail; TV judge@clip:XTI2qQaxm4sdwluSjm~^Lois ends up in Cleveland's court

Lois's old flames and near misses|.|Gene Simmons~once dated Gene Simmons; Jerome~^Lois tells Peter about Jerome; Tom Tucker~engaged to Tom Tucker; Brian~she married Brian
Things Brian has written|.|Self-help bestseller@ep:9x6~^Brian Writes a Bestseller: [^O]; Taft musical@yt:iyLvqmHlsn8~writes one about President Taft; Holy book@clip:Lp9lbVINXHy1yR24zd~He starts his own holy book; Children's book@clip:hTToA4Xa8z9Uy5470q~Brian sues Stewie over
Places in Quahog|.|Drunken Clam@clip:3o6Zthlx9pWwOjCxbi~moves to close the Drunken Clam; Goldman's Pharmacy@yt:PwT4QI_AJAI~smelling illness at Goldman's Pharmacy; Pawtucket Brewery@clip:XbVxCz2et4iVQSOc0y~becomes a shipping clerk; Adam West High?4@yt:5RK8dxe6RYg/1~^Adam West High
Gone but not forgotten|.|Mayor West~high school for him after his death; Horace?3~^Horace was killed; Mr. Weed@jonathan-weed~^Mr\. Weed choked; Thelma Griffin@thelma~^Thelma Griffin dies

Brian gives it a try|.|Tennis@clip:3o6Zt7eZH0wG3HG5Tq~The booze at the racquet; Karate@clip:LSQtTtijT9DC5bS1U5~prepares to face a boy who fights dirty; Landing a plane@yt:bEWN2PVKTYE/1~Brian lands the plane for; Running for mayor@yt:LnA4WCjWlTA/1~she suggested that Brian run
Away from home with the Griffins|.|San Francisco@place:san-francisco~Stewie and Brian drive across the country; Paris@yt:zPHlrnBdDnY/2~Meg and Ruth come; Bermuda@place:bermuda~^The Fat Lotus: In; London@place:london~^London: Peter
Episode titles that twist a movie title|.|Saving Private Brian?1@ep:5x4~^Saving Private Brian: The title; Peternormal Activity@ep:14x4~^Peternormal Activity: The title; Grumpy Old Man@ep:10x9~^Grumpy Old Man: The title; Hell Comes to Quahog@ep:5x3~^Hell Comes to Quahog: The title
Stewie's health scares|.|Cooties@yt:ox_cnPA5x3U/1~^Cootie & The Blowhard: Told; Scoliosis@yt:AUo28iWeJE8/1~When Stewie was diagnosed; Choking on a grape@yt:101B3HkAZLc/1~Meg saves Stewie from choking; Jellyfish sting@yt:UJinq_ZTEyw/2~^Stewie fakes a jellyfish

All about Joe|.|Wheelchair@clip:9JlKghQaknl6N4fHUP~^Joe Swanson: .*(wheelchair/paraly); New legs@yt:XK2KYkMrHfc~^Believe It or Not, Joe.*: (?!On our list/The title); Cat allergy?2@clip:eHjbgISSEAIVGbiPur~^Joe's cat allergy; Sleepwalking@joe~^Let the Goodtimes Walk: A
All about Quagmire|.|Shark attack@yt:XpB4mhP-f6c~^A shark attack at sea; Coyote ambush@yt:yOrdRpbxhJI~Brian saves Quagmire by drawing the coyotes; Endless hiccups?1@yt:aTfSUpi1IE4~unstoppable hiccups; Lost catchphrase@yt:6dUFiSTKGTs~^Quagmire loses his catchphrase
All about Cleveland|.|Breakdancing?1@clip:z4CAgfIILQ51ORrtup~^Apache: Cleve; Falling bathtub@clip:JPV0IpH8MX33ZtoadC~^Cleveland's bathtub: Some; Mail route@clip:jO1oHMtmybDKAeqrO6~steadier work delivering mail; TV judge@clip:XTI2qQaxm4sdwluSjm~^Lois ends up in Cleveland's court
All about Mayor Wild West|.|Dude ranch@clip:NMwgwFHgtE1klI7cBy~He runs a dude ranch; Bear costume@wild-west~He also has a bear costume; Levitating@clip:Y4NP8uqcngvdmEe2ta~^West really can levitate; Kindness camp@clip:GlzMk92SsiBvX91gSV~six summers at a kindness camp

Big musical numbers|.|The FCC song?2@yt:BsJwgwqF_YM/1; Shipoopi@ep:4x20; Gotta Give Up the Toad@yt:SQEhBai711o~^Grease: The anti-drug; This House Is Freakin' Sweet@yt:mtpCuJGFGgs~^Hawking keeps the beat
Peter has fought them|.|Giant Chicken@giant-chicken~^Giant chicken fights:; Homer Simpson@clip:W2ROTka3VRXUv01iB3~Peter and Homer have a fight; Vladimir Putin@clip:3osBLfwEI4YWzzJaow~^Vladimir Putin: Peter's angry; Liam Neeson~^Liam Neeson: Peter brags
Disasters that hit the family or friends|.|Flood@clip:vqUi1XLanCiyeb8R6P~^Floods: Meg is sent; Hurricane@clip:dzPJQk88M57DcTKhbK~^Hurricanes: The Griffins read; House fire@clip:M90fN81I1NyH6nwd8c~^Stewie burns the house down; Tunnel cave-in@clip:TH6OZA9BRgMo8f4XMY~^A tunnel to the Drunken Clam
Cleveland's wives and kids|Cleveland|Donna; Loretta; Rallo; Cleveland Jr.

"Road to" trips by Brian and Stewie|.|India@ep:14x20~^Road to India: (?!On our|The title); Germany?4@ep:7x3~^Road to Germany: (?!On our|The title); The North Pole@ep:9x7~^Road to the North Pole: (?!On our|The title); Las Vegas@ep:11x21~^Roads to Vegas: (?!On our|The title)
Where the Griffins have traveled|.|Italy?3@yt:IdaOv5rF3Pk/2~Peter hated it until; Mount Everest@yt:eBr733gywHk/2~Griffins got to the top; Florida@clip:TArNJHf7c9AYxmCwVE~sends Peter and Lois here for a vacation; London@place:london~sent to the London Silly
Meg leaves home for a while|.|Prison@yt:Qcenh4L4u_M/2~She went to prison for; Space program@yt:JXVpph8LUMw/1~^Martian Meg: Tired; Russia?1@yt:sjYe8XtnzyY/1~Meg is admired here; Amish country?2@yt:bp6sQgBnQvg/2~He met Meg when the Griffins
Time machine stops for Stewie|.|The Titanic@ep:13x7~^Time machine: Brian and Stewie visit; The Super Bowl@yt:4c6btYNmVKE/2~get only as far as this game; The Big Bang@ep:9x16~^Stewie caused the Big Bang; Bible times@yt:HOF3S26b1K8/1~^Faith No More: Frustrated

Episodes that are one long movie spoof|.|Blue Harvest@ep:6x1; It's a Trap!@ep:9x18; Fat Gun@ep:23x1; The Fatman Always Rings Twice@ep:20x9
Everyday stops in Quahog|.|Goldman's Pharmacy@yt:PwT4QI_AJAI/1~^Mort Goldman:.*(pharmacy|pharmacist); The bank@place:quahog-bank; Animal shelter@place:animal-shelter~^The animal shelter:; Bowling alley?3@clip:YpYuedJn8AedIWmnoG~counter at the bowling alley
Sports somebody in Quahog has tried|.|Baseball@clip:3oz8xJZBKvBRCLFvAA~gifted pitcher; Boxing@ep:9x5~stumbles into a boxing match; Golf@yt:5MXv46sKJLw/2~^Laundry and golf; Football@clip:YQBo9qKXmjH1VtQwVt~spot on the New England
The usual booth at the Drunken Clam|Clam|Peter~^Peter's stand at the Clam; Quagmire; Cleveland; Joe

Famous parts Peter has played|.|Noah?4@clip:kgCf3wLPIhGw2bfdjl~Peter fills his Noah story; Forrest Gump@clip:PHQqR72SznyehZY0uw~^Oscars Guy: Peter honors; Jim Morrison@clip:7ADWgYlD4XkkTBMCOm~^The Doors: Peter imagines; Rocky@peter~Peter casts himself as an Italian boxer
Stewie dressed up as them|.|Sherlock Holmes@clip:35Uz4gDNJLgCAsjEfb~Stewie plays Sherlock Holmes; Elton John@clip:6vtXVKTV6bzHcUQnLj~Stewie as Elton John; Hannibal Lecter@clip:OMbbMViPO4PLCXSXf2~with Stewie as Hannibal; Cindy Lou Who?3@yt:PLwO4R9Ucvo/2~^Cindy Lou Stewie
Brian in costume|.|Beer mascot?1@yt:shxq5fQTcvc~^Pawtucket Pete: After; Santa Claus@clip:H7ArEO5hvMvRRD3Emv~Brian goes as Santa; The Pink Panther@yt:_DZX64ZXNyo/2~A fellow animal asks; Snoopy@brian~^Two Snoopys
Lois in costume|.|Marge Simpson@clip:NdYrsZ261wR2PCfgHB~Lois dresses as Marge; Princess Leia@lois~^Lois plays Princess Leia; FBI trainee@clip:e7cIHYp8lZdUY4JLLt~Lois is the FBI trainee and Stewie; Eve in the garden@clip:UUmVMLSdt2r69WZfh5~^Adam and Eve

Peter got stuck in it|.|Couch@yt:XT8iuDlv87w/2~^Stuck to the couch; Tunnel@clip:JRaXqoo2Yj0dqBzDwR~^A tunnel to the Drunken Clam; Toilet@clip:xT0xeBz5EYvrNj6P8A~^High-powered toilet; Pumpkin@yt:ANwiypCCuJc/3~Peter hides inside a replacement
They have died on the show|.|Angela~Peter's eulogy says she died; Mr. Weed@jonathan-weed~He choked to death; Francis@francis~unicycle, and he dies; Muriel@muriel-goldman~^Muriel Goldman was killed
"Road to" trips Brian and Stewie took|.|Germany@ep:7x3~^Road to Germany: (?!On our list/The title); India@ep:14x20~^Road to India: (?!On our list/The title); The North Pole@ep:9x7~^Road to the North Pole: (?!On our list/The title); The multiverse@ep:8x1~^Road to the Multiverse: (?!On our list/The title)
Where life has taken Meg|.|Prison?1@yt:Qcenh4L4u_M/2~She went to prison for hiding; Mars training?3@yt:JXVpph8LUMw/3~^Martian Meg: Tired; Ballet stage@clip:42vkviMEAmN4EdZWsU~^Meg's ballet recital; Lifeguard chair@yt:YYizP_IKbJg/1~^Lifeguard Meg: Meg

Heroes in the Star Wars specials|.|Peter~^Peter plays Han Solo; Lois~^Lois plays Princess Leia; Chris~^Chris plays Luke; Cleveland~^Cleveland plays R2-D2
Holidays with episodes of their own|.|Christmas@clip:OQXW8aNZfmhHVb3KJ2~^The First No L: (?!On our|The title); Halloween@clip:0ldgUHOFgeoYdR5z5D~^Halloween on Spooner Street: (?!On our|The title); Thanksgiving@clip:huOJNAdLFvy4AitETO~big holiday meal is interrupted; Valentine's Day@clip:l0HUeWQhvTRplAC6A~^Valentine's Day in Quahog: (?!On our|The title)
Animals that have moved in with the Griffins|.|Gray cat@clip:aZg6DWV1NCHDC41Pjz~^Pouncy: Meg's scheming cat; Baby squirrel@clip:KH8a5ZvncISVKcbq0B~Orphan raised by Chris and Stewie; Old parrot@yt:ehC4qphk8sM~^Gonzo the Parrot: Peter wanted; Evil Monkey?4~closet
Gags fans never forget|.|Cool Whip@yt:nfVEvgWd4ek/2~^Cool Whip: Stewie leans; Buttscratcher!@yt:Fbw5fpy-tPQ~^"Buttscratcher!": Somewhere; Shut up, Meg!@clip:JuxKkUPP5zDTg3PJMC~^"Shut up, Meg": Meg opens; Peter's hurt knee@clip:3o6ZtpRoYe9wbyfcBi~^Peter hurts his knee: Someone

Businesses Peter has started|.|Mansion hotel?2@yt:v19o6ceQg68/2~^Peterschmidt Manor: Peter; Secret bar@yt:qUFfWXzZp20/2~^Peter's second secret bar; TV station@ep:4x14~^PTV: After; Family restaurant@ep:5x14~^Big Pete's House of Munch: Peter's
Things Peter has bought|.|Racehorse@yt:uL37RDS2Qiw/1~racehorse; Jet ski?3@clip:DBxYzqqyYBxmN1aIof~^Lake Havasu; Tank?3@yt:F5SmUNYF-c8~comes home with a tank; Pet frog@yt:x8SlgnIBNjU/2~^The dead frog
Peter has been up in the air on it|Peter|Hot-air balloon@clip:bSNAD93I1ih5cJ5LAL~^Pancake ER; Wingsuit@clip:3ohhwDHYYQ5Q2xsmGc~^Stryker Foxx: He took; Jet pack?2@yt:mbQhr4FC3Zw/2~^Jetpack Peter; Human kite@clip:szGgaszyqg9j4a8cNJ~loose skin
Short-lived careers for Peter|.|Mall Santa@yt:VnBMw3Ys_F0~a mall Santa can get away; School principal@ep:15x18~Peter fills in as principal; Zookeeper@yt:9Ztr4OC5JRo~^Muscular zookeeper; Beer mascot?1@yt:2HPU1hZD8Wo~made Peter the company mascot

Who Peter has dressed up as|Peter|Noah@clip:kgCf3wLPIhGw2bfdjl~^Noah.s Ark; Jim Morrison@clip:7ADWgYlD4XkkTBMCOm~imagines himself as Jim; The Terminator@yt:5ptR8hc5ZF4/2~look like the Terminator; The Godfather@clip:L7VC4c8iCfo2eLKecf~wrong kind of godfather|the wrong way
Brian's romances|Brian|Jillian; Ida; Jess@clip:ZyvyAPmhfckShBU1iT~^Jess Schlotz: Brian; Ellie@clip:3o751ZuSk2zghvzN04~^Ellie: Show
Businesses that somebody opened|.|Cat cafe@clip:h1orkUrUMAcF5ApcKO~^The Barista-Cats: Quag; Mansion hotel@yt:v19o6ceQg68/2~turns it into a hotel; Bed and breakfast?4@place:bed-and-breakfast~describing an inn; Church of the Fonz@place:church-of-the-fonz~^First United Church
In Stewie's room|Stewie|Crib@clip:3o6ZtaiPZNzrmRQ6YM~rug beside Stewie; Rupert; Hidden weapons@clip:e66TEenrAnu51JqzMX~weapons cache; Time machine@yt:LDyXdAf3LR0/2~first time machine existed

Jobs Lois has had|.|Boxer@ep:9x5~^Rocky III: Lois takes up boxing; Substitute teacher@yt:z7VbpCJB7Gc~^Ms\. Pewterschmidt:; Stand-up comic@yt:2bbyjlmK1M4/2~^Lois C\.K\.: Lois becomes; TV news reporter?3@ep:7x10~Lois runs home with her Fox News
The Swanson family|.|Joe; Bonnie; Susie@susie-swanson; Kevin@kevin-swanson
On the Channel 5 news team|.|Tom Tucker; Diane Simmons; Tricia Takanawa; Ollie Williams
Animals the Griffins have taken in|.|Dolphin@yt:ORAymXqGREY/1~^Dolphins and whales: Billy; Herd of goats@yt:-NGxg9Fsu60/1~^Goats instead of a lawn mower; Baby squirrel@clip:KH8a5ZvncISVKcbq0B~^The Baby Squirrel: Chris and Stewie took; Racehorse@yt:uL37RDS2Qiw/1~Peter's racehorse needs

Changes Stewie has been through|.|Huge muscles@yt:qH7vDbTZ5gY/2~turns into a wall of muscle; Old age@clip:m9YCeWqj4c7LSxXq2Q~^Rich Old Stewie: In the future; Looking like Pikachu@clip:ftMHcA5tn3hD3e9eGB~^Pokemon: One of Stewie's; Stilts@yt:6n84JS8Q5sM/2~^Tall Stewie: Boots
Bad days for Brian|.|Shaved bare?1@yt:kZqYA0DZZho/1~^Haircuts: Brian gets shaved; Replaced by a new dog@yt:33M6UpNkKxM/1~^New Brian: The dog; Hit by a car@ep:12x6~^Brian Griffin: He was killed by a car; Shock collar@yt:GupZLdPz380/1~Forced to wear a shock collar
Faces at Meg's school|.|Principal Shepherd; Connie@connie-damico~^Connie D'Amico:; Neil@neil-goldman~^Neil Goldman: School; Jake Tucker
Not of this world|.|Death; God; Jesus; The Devil

Peter's medical troubles|.|Stroke@peter~^McStroke: Peter; Arms torn off@clip:TATCP3a1diYKm1LPH1~^How Peter loses his arms; Kidney failure@ep:9x8~^New Kidney in Town: Peter; Coma@ep:18x17~^Coma Guy: .*coma
Movies the gang has acted out|.|Lethal Weapon@yt:71qUwmQ26pI/3~^Take This Job and Love It: (?!On our list/The title); When Harry Met Sally@clip:iDaxgDyOPRO6rkSoFD~^When Harry Met Sally: Peter falls; Top Gun@ep:23x1~^Fat Gun: (?!On our list/The title); Rear Window@clip:3o6fIZkwz88ccrtsOI~^Rear Window: 
Peter's drinking buddies|Clam/Drunken|Quagmire; Cleveland; Joe; Jerome
Bits fans love to quote|.|Hurt knee?1@yt:LTE_2Cmx79A/2~^Peter hurts his knee; Where's my money?@yt:QSajma3hlvg/2~unpaid bet; Grinds my gears@yt:ZvLIov6RyJQ/3~Really Grinds My Gears; Chicken fight@yt:xrziHnudx3g/2~^The first chicken fight

Bible stories acted out by the show's cast|.|Noah's Ark@clip:kgCf3wLPIhGw2bfdjl~^Noah's Ark: One of three; Adam and Eve@clip:eJuJxdjAp5aoFm2Icr~^Adam and Eve: One of three; The Last Supper@clip:ekdFIoKKOahbxc6rj7~^The Last Supper: One of three; The first Christmas@yt:A1t9MubDR4M~^Jesus, Mary and Joseph!: (?!On our|The title)
Visitors from other cartoons|.|Homer Simpson@clip:YONEYePhZ9ZwgfW8kO~^Into the hedge with Homer; Bob Belcher@clip:iXuwAr2dD40j6II7A0~^Bob's Burgers: Bob Belcher joins; Stan Smith@yt:cCtwIYjOETM/2~^Meg is traded to another; Trix rabbit@yt:jv5LEK_3HoE~^Peter beats the Trix rabbit
Peter's many jobs|.|Mall Santa?1@yt:VnBMw3Ys_F0/2~on the job as a mall Santa; DJ@clip:l3q2M6TZXzuVfX7J6~turns Peter into a club DJ; Coast Guard sailor@clip:3K0DTxvROCvo1h5d7x~join the Coast Guard; Supreme Court justice@yt:WPDfTusJjVI/2~lands on the Supreme Court
Lois's rich family|Lois|Carter; Barbara; Carol West; Patrick Pewterschmidt

Characters built around one joke|.|Evil Monkey?4@evil-monkey~pointing; Consuela; Al Harrington; Jake Tucker
Stops on Stewie's time machine|.|The Titanic@ep:13x7~^The Titanic: Stewie; The first episode@yt:hiQPRQfVcyY/2~revisit the first; Wartime Poland@yt:LDyXdAf3LR0/2~^Warsaw, 1939: Mort; The Big Bang@ep:9x16~set off the Big Bang
Episode titles that twist a movie title|title plays on|LASIK Instinct@ep:20x1; Dead Dog Walking@ep:17x2; Brokeback Swanson@ep:14x8; Saving Private Brian@ep:5x4
What Chris has been|Chris|Star pitcher@clip:3oz8xJZBKvBRCLFvAA~gifted pitcher; Hot dog champion@yt:rWGfdldxt7g/2~wins a hot dog; Homecoming king@ep:14x19~^School dances: Chris is voted; Famous artist@ep:2x11~art star

"Road to" trips for Brian and Stewie|Road to|Germany@ep:7x3; The North Pole@ep:9x7; India@ep:14x20; The multiverse@ep:8x1~^Road to the Multiverse
The Brown family|Cleveland|Cleveland; Donna; Rallo; Cleveland Jr.
Where Peter and the guys got stuck|.|Desert island@ep:4x12~the guys wash up; Caved-in tunnel@clip:TH6OZA9BRgMo8f4XMY~^A tunnel to; Prison cell@clip:kGc59fTpVt0JhBX0Km~picked jail over; Fire Island?1@yt:_avLMgS-cP8/2~strands Peter
Where Quahog goes to eat|.|Founding Father@place:founding-father~^The Founding Father; House of Chung@place:house-of-chung~^The House of Chung; Peter's food truck@yt:v71uyayrt1s/2; Sunny Side Cup@place:sunny-side

Awful things that happened to Meg|.|Kidnapped in Paris@yt:zPHlrnBdDnY~^Kidnappings: Meg is taken in Paris; Sent to prison@yt:Qcenh4L4u_M~went to prison for hiding; Traded to another show@yt:cCtwIYjOETM~^Meg is traded to another show; Reported dead@clip:TKRBf5r1ezq18P29hQ~^Meg learns of her death
Episode titles that twist a movie title|.|PeTerminator@ep:19x13; Petergeist@ep:4x26; Saving Private Brian@ep:5x4; White Meg Can't Jump?1@ep:21x14
Parts of the Griffin house|.|Living room@clip:lMcs0xFI3WczVses6I~^The great redecoration; Basement bar@ep:1x4~basement bar|bar in his basement; Stewie's room@clip:bW5H91P9vfDRMLDMQB~^Night at the opera: One; Chris's closet?4@clip:l0HluVRlGyuCOYQhi~The Evil Monkey in his closet
Animals who can talk|.|Brian; Vinny; Evil Monkey@yt:RxtmJCyROVc~^Evil Monkey:; Jasper

Famous gags|.|Falling bathtub@clip:JPV0IpH8MX33ZtoadC~^Cleveland's bathtub; Ipecac contest@yt:x7sqj7Hlf0I/2~^Vomiting: Peter, Brian; Tube man@yt:NRIeesNf4sk~^Wacky inflatable tube man: Al; Cool Whip@yt:nfVEvgWd4ek/2
Stewie's weapons|.|Machine gun@clip:e66TEenrAnu51JqzMX~shoots it to pieces with a submachine gun; Flamethrower@clip:M90fN81I1NyH6nwd8c~turns a flamethrower; Rocket launcher@yt:FaxQAN9fzbI~aims a rocket launcher at candy; Armed drone@stewie~about to kill Lois with a drone
Jobs Peter has had|.|Firefighter@clip:l1J9FUbQcJvV9AuwU~^Rookie firefighter; Food truck cook@yt:v71uyayrt1s~selling sandwiches out of the window; News anchor@clip:xT9IguV1GEtqJYBsLS~gets Peter a news desk; Fisherman@ep:3x10~^Peter became a fisherman
Where the Griffins have moved|.|Newport mansion@place:cherrywood~^Cherrywood Manor: Home; Farm?3@ep:11x20~Peter buys a farm here; Italy@ep:12x5~^Italy: After about a month; Carter's house@ep:18x3~takes in the Griffins

Animals Peter has had trouble with|Peter|Racehorse@yt:uL37RDS2Qiw/1~Peter.s racehorse needs; Old parrot@yt:ehC4qphk8sM~^Gonzo the Parrot: Peter wanted; Dead frog@yt:x8SlgnIBNjU/2~^The dead frog; Giant Chicken?3@giant-chicken~Peter.s archenemy
Regulars at the Drunken Clam|Clam/bar|Quagmire~shares a table at; Cleveland~is jumpy at the Clam; Joe~turns up at the Clam; Jerome
Cartoon stars who met the Griffins|.|Homer Simpson@clip:YONEYePhZ9ZwgfW8kO; Bob Belcher@clip:iXuwAr2dD40j6II7A0; Fred Flintstone@clip:OFgIlzeatvJKqgfzkx; Stan Smith@yt:cCtwIYjOETM/2
What Lois has tried|Lois|Boxing@ep:9x5~top fighter; Shoplifting@yt:L4ppmF9iG-0/2~shoplifting career; Stand-up comedy@yt:2bbyjlmK1M4/2~^Lois starts out; Modeling@ep:4x10~becomes a fashion model

Hit movies the show has acted out|.|Cast Away@clip:u5l6B8mAvenbOEuSOt~^Cast Away: Quagmire plays; Dirty Dancing@clip:AGwQK2fIyn6R7G9Ow6~^Dirty Dancing: Joe's; Rocky@clip:ypLsHZDoixZE0XrFrO~^Rocky: Peter casts; Fargo@clip:Me20JATlMeIpjyqteH~^Fargo: Lois puts
Stewie has become one of these|.|Hannibal Lecter?1@clip:rWZeLOb32Lu6Yn3Rcf~with Stewie as Hannibal; Elton John@clip:6vtXVKTV6bzHcUQnLj~^Elton John: Stewie imagines; Sherlock Holmes@clip:35Uz4gDNJLgCAsjEfb~^Sherlock Holmes: Stewie plays; Pikachu@clip:ftMHcA5tn3hD3e9eGB~accidental forms looks like Pikachu
Seen in the halls of Adam West High|school|Principal Shepherd; Connie D'Amico; Neil Goldman; Meg
Rides by land, sea, and air|.|Speedboat@clip:8A70W7b4TtrPrNneHC~^Speedboat crash; Hummer@clip:idMENCEWhbmbExa6bc~falls for a loaner Hummer; Range Rover@clip:W5ztuQgWDi5W734BcI~^Range Rover: Carter; Flying dragon@clip:9JkbfoedhTLpaaHkdw~sent Peter off on Falkor

Worlds Brian and Stewie visited|.|Dogs own people@yt:n-6klnxZ6Rc/1~Dogs keep people as pets; Disney cartoon world@place:disney-universe~drawn like an old Disney; Flying-car Quahog@place:advanced-universe~science is far ahead of ours; Two heads each@place:multiverse-stops~everybody has two heads
Famous people who came to Quahog|.|Rob Gronkowski@photo:Rob Gronkowski~^Gronkowsbees: Football; Kevin James@yt:ePAtnwEGbJs/1~unemployed sitcom star Kevin James; Vladimir Putin?3@clip:3ohs83TzdFlBF0Koa4~^Vladimir Putin: Peter's angry; James Woods~^James Woods: The actor
Meg leaves home for a while|.|Prison@yt:Qcenh4L4u_M/2~She went to prison for; Space program@yt:JXVpph8LUMw/1~^Martian Meg: Tired; Russia@yt:sjYe8XtnzyY/1~Meg is admired here; Amish country@yt:bp6sQgBnQvg/2~He met Meg when the Griffins
Businesses Peter has run|.|Food truck@yt:v71uyayrt1s/1~^Peter's food truck: It starts; Mansion hotel@yt:v19o6ceQg68/1~^The mansion becomes a hotel; Restaurant@ep:5x14~His new restaurant; Bar in the basement@ep:1x4~Peter runs a bar in his

Movies the show remade with its own cast|.|The Godfather@clip:DvhTssazxErR8rOmu7~^La Famiglia Guy: .*[Gg]odfather; Forrest Gump@clip:PHQqR72SznyehZY0uw~^Forrest Gump: One of three; Fatal Attraction@clip:Q7cMpJMSydfB8hU5i5~^Fatal Attraction: One of the three; The Silence of the Lambs@clip:2XqwXVYPoqZsNlemLa~Stewie is Lecter
The Swanson family|Swanson|Joe; Bonnie; Kevin@kevin-swanson; Susie
Jobs Peter has had|.|Firefighter@clip:l1J9FUbQcJvV9AuwU~^Up the pole: Peter's first days; Zookeeper@yt:9Ztr4OC5JRo/2~^Muscular zookeeper; Nurse@yt:3eeEyUv1EvI/2~volunteer nurse; News anchor@clip:9LZq35ovxmzej2RVhd~^Peter gets a new job: White hair
Places around Quahog|.|The brewery?3@clip:XbVxCz2et4iVQSOc0y; The Drunken Clam@clip:3o6Zthlx9pWwOjCxbi; Adam West High@clip:c5R3WDmKFmNMxStxUa~^Adam West High: Brian gets; The post office@place:post-office~^The Quahog Post Office: Cleveland carries

Boys Meg has fallen for|.|Amish boy@yt:bp6sQgBnQvg~^Eli the Amish Boy: Meg's; Getaway robber@clip:JbW3lIxfnKRUKMJKq1~Meg falls for a charming crook; Bruce@clip:7VxTTRZoKHC4Fi0P33~propose to Meg; Ernie's son Nugget?4@yt:v-65a1SLEgo~Meg dated his son Nugget
Machines Stewie has built|.|Time machine@yt:wpJm4mlDr5g/2~Stewie builds the first one; Shrink ray@yt:ZZcqCC5w5vg/2~^A shrink ray born; Multiverse remote@yt:80iVkySt64M/1~^Road to the Multiverse: Stewie's remote; Robot friend@ep:14x3~homemade best friend
Holidays the Griffins have ruined|.|Halloween@ep:9x4; Thanksgiving@ep:10x6; Christmas@ep:3x16; Valentine's Day@clip:l0HUeWQhvTRplAC6A~^Valentine's Day in Quahog:
They have had a fight with Peter|.|Giant Chicken@giant-chicken~^Giant chicken fights:; Homer Simpson@clip:W2ROTka3VRXUv01iB3~Peter and Homer have a fight; Vladimir Putin@clip:3osBLfwEI4YWzzJaow~box Vladimir Putin; Liam Neeson@photo:Liam Neeson~could beat up Liam Neeson

Jobs Chris has had|.|Paper boy@chris~held the paper route; New York artist@ep:2x11~art star in New York; Quagmire's helper@yt:EK0CH1GTI5Q~^Quagmire hires an assistant; Star pitcher@clip:3o7TKACyxhDD1Biekg~Chris turns out to be a gifted pitcher
The Brown household|.|Cleveland; Donna@donna-tubbs-brown; Rallo@rallo-tubbs; Cleveland Jr.@cleveland-jr~^Cleveland Jr\.: Cleveland's son
Stories retold with a Griffin cast|.|Star Wars@ep:6x1~^Star Wars:; The Great Gatsby@yt:lgHRQQYsQUQ/2~In the Gatsby story; Romeo and Juliet@clip:gHhkibbXty8LJSNoxU~take the leads in the family's own; Silence of the Lambs?4@clip:2XqwXVYPoqZsNlemLa~Stewie as Hannibal Lecter
Unusual pets of the Griffins|.|Pirate parrot@yt:fposjxSqjHc~Having a parrot on his shoulder; Prize pig@clip:l0HlNan4mSrmr7ltK~A special pig; Baby squirrel@clip:KH8a5ZvncISVKcbq0B~^The Baby Squirrel: Chris and Stewie took; Scheming cat@clip:aZg6DWV1NCHDC41Pjz~^Pouncy: Meg's scheming cat

Jobs Cleveland has had|.|Mail carrier@clip:jO1oHMtmybDKAeqrO6~Mail carrier, former deli; Deli owner@cleveland~His deli was wiped out; Taxi driver@yt:prAz653KdyA~Cleveland drives one in Havana; TV judge@clip:XTI2qQaxm4sdwluSjm~^Lois ends up in Cleveland's court
Where a "Road to" trip has gone|.|Europe@ep:3x20~^Road to Europe:; Germany@ep:7x3~^Road to Germany:; India@ep:14x20~^Road to India:; The North Pole@ep:9x7~^Road to the North Pole:
Gags the show keeps bringing back|.|Chicken fight@yt:xrziHnudx3g/2~^Giant chicken fights:; Hurt knee@yt:LTE_2Cmx79A/2~^Peter hurts his knee:; Cool Whip@yt:nfVEvgWd4ek~^Cool Whip:; Falling bathtub?1@clip:JPV0IpH8MX33ZtoadC~^Cleveland's bathtub:
Lois's side of the family|.|Carter; Barbara; Patrick@patrick-pewterschmidt; Carol@carol-west

Animals Peter has bothered|.|Rooster@clip:1aezufMPloWKT8f3hd~^Waking a rooster; Bullfrog@yt:x8SlgnIBNjU/2~^The dead frog and the shoebox; Hyenas@yt:Z85F7v3WoBI/2~^A tough crowd of hyenas; Dinosaur@yt:Qo8cWE-pTMA~^Dinosaur walker
Peter's odd jobs|.|Firefighter@clip:l1J9FUbQcJvV9AuwU~^Up the pole; Zookeeper?1@yt:9Ztr4OC5JRo/2~^Muscular zookeeper; Nurse@yt:3eeEyUv1EvI/2~^Fecal Matters: The; Supreme Court judge@yt:WPDfTusJjVI/2~^Drunk with Power: (?!On our list/The title)
They have more than human powers|.|God; Jesus; Death; The Devil
What Stewie has been through|.|Shrinking to a speck@yt:dMPjQTWV8ZI/2~^Big Trouble in Little Quahog: Mocked; Steroids@yt:qH7vDbTZ5gY/2~^Stew-Roids: After; Therapy@yt:IPBvDzLtSDw/2~^Send in Stewie, Please: ; Snack captain race@clip:x8ZObwAkXIWe9yXVka~^The Candidate: (?!On our list/The title)

Peter has starred as him|.|The Terminator@yt:5ptR8hc5ZF4/2~^The Terminator: Peter arrives; Chris Christie@yt:JzNCpZ7vFIM/2~^Fat Actor: Peter protests; BoJack Horseman@clip:QUGTcKYNnzeN1vew3D~^Peter as BoJack; The Godfather@clip:ED57qQRJ97BQ8a5uzs~^La Famiglia Guy: Asked
Quagmire's favorite things|.|Giggity!^3@clip:Dz62ImmWRzAkw~^"Giggity"; Flying planes@clip:vTgpgLBraMFjKy4WtL~^Glenn Quagmire: Airline pilot; His cat cafe@clip:h1orkUrUMAcF5ApcKO~^The Barista-Cats: Quagmire's; His lake cabin@place:quagmires-cabin~^Quagmire's Cabin: A quiet
Lines fans know by heart|.|Freakin' sweet!@yt:mtpCuJGFGgs~freakin' sweet; Shut up, Meg!@clip:JuxKkUPP5zDTg3PJMC~^"Shut up, Meg": Meg opens; Victory is mine!@clip:e66TEenrAnu51JqzMX~Victory shall be mine; Where's my money?@yt:FIxhRbN4rLE~over an unpaid bet
Boys from other Quahog families|.|Kevin Swanson; Jake Tucker; Neil Goldman; Cleveland Jr.

Quahog wives|wife/marr|Lois; Bonnie; Donna; Muriel@muriel-goldman
Stops on Brian and Stewie's travels|.|Las Vegas~^Roads to Vegas: (?!On our); Rhode Island@photo:Providence, Rhode Island~^Road to Rhode Island:; A world of dogs@yt:n-6klnxZ6Rc/1~^The universe run by dogs: Dogs keep; Aspen@place:aspen~^Aspen:
Food that caused trouble at home|.|Meg's cupcakes@clip:ArAHCqxK80ir2O776m~^Meg's cupcakes for one; Costco quiches@clip:FMFSJIGbULhQVw9kvk~dry quiches; Weed gummies@yt:nPiCM5u-72A~weed gummies for candy; Stewie's mud pie@yt:k6IUaqw7fNs~The first pies are failures
On the payroll at the brewery|.|Peter; Angela?1; Opie; Cleveland~at the brewery he was promoted

Famous parts Peter has played|.|Noah@clip:kgCf3wLPIhGw2bfdjl~Peter fills his Noah story; Forrest Gump@clip:PHQqR72SznyehZY0uw~^Oscars Guy: Peter honors; Jim Morrison@clip:7ADWgYlD4XkkTBMCOm~^The Doors: Peter imagines; Rocky@peter~Peter casts himself as an Italian boxer
The Quahog 5 News team|anchor/reporter/weather|Tom Tucker; Diane Simmons; Tricia Takanawa; Ollie Williams
All about Quagmire|.|Airline pilot@clip:YoZrV6a8gJ996mJnk1~^Glenn Quagmire: Airline pilot; Shark attack@yt:XpB4mhP-f6c/2~^A shark attack at sea; Pet cats@clip:o0WNV4zJT6wXA63id1~^Glenn Quagmire: Behind the catchphrase is a cat; Giggity@clip:Dz62ImmWRzAkw~^"Giggity"
Places in Quahog|.|The Drunken Clam@clip:HyHyk6Ny0NNAAvJAgk~Drunken Clam; Pawtucket Brewery@clip:XbVxCz2et4iVQSOc0y~Pawtucket.*Brewery; Goldman's Pharmacy@yt:PwT4QI_AJAI/1~Goldman's Pharmacy; Cat cafe^3@clip:h1orkUrUMAcF5ApcKO~^The Barista-Cats: Quagmire's

Brian in costume|.|Dr. Watson@clip:35Uz4gDNJLgCAsjEfb~^V Is for Mystery: In; Santa Claus?2@clip:H7ArEO5hvMvRRD3Emv~Brian goes as Santa; The Pink Panther@yt:_DZX64ZXNyo/2~A fellow animal asks; Snoopy@brian~^Two Snoopys
Lois's wilder moments|.|Stealing Christmas@clip:M8TUmAi0QiYfwpxQOl~A jealous Lois sneaks; Fashion modeling@ep:4x10~to end her modeling career; Fake-dating Quagmire@clip:fQQB7gqkTdulWrkgaD~Lois asks Quagmire to play; Robbing a coffee shop@yt:Mgp0jZafoc4/1~^Pumpkin Spice Girls: Hooked
Stars who voice somebody in Quahog|Voiced by|Mila Kunis; Carrie Fisher; Jennifer Tilly; Sam Elliott
What Peter has fought|.|A giant chicken@giant-chicken~^Giant chicken fights: The first fight; The stairs@yt:QDT1s5yB-M0~^One splinter starts; Homer Simpson@clip:W2ROTka3VRXUv01iB3~^Springfield: Peter and Homer have; Vladimir Putin@clip:3osBLfwEI4YWzzJaow~where the two fight

Worlds Brian and Stewie have visited|universe|Disney world@place:disney-universe~^The Disney universe: Every; World run by dogs@yt:n-6klnxZ6Rc/1~^The universe run by dogs; Robot Chicken world@place:multiverse-stops~stop-motion toys; Flying-car Quahog@place:advanced-universe~Centuries ahead of us
Meg has dated him|Meg|Giant Chicken's son@yt:v-65a1SLEgo/2~^Nugget: Ernie; Bruce@clip:7VxTTRZoKHC4Fi0P33~accidental first date; Seymour@clip:JbW3lIxfnKRUKMJKq1~partner in crime; Amish boy Eli@yt:bp6sQgBnQvg/2~^Eli the Amish Boy: Meg
The Swanson family|Swanson|Joe; Bonnie; Susie; Kevin^2
Cities the Griffins have visited|.|San Francisco@place:san-francisco~Stewie and Brian drive across the country; Paris@yt:zPHlrnBdDnY/2~Meg and Ruth come; London@place:london~^London: Peter; Las Vegas@ep:11x21~^Roads to Vegas: (?!On our|The title)

Ways Peter has gone for a ride|.|Tiny Fiat@clip:jaeVvDWhvKphnRcIAD~^Driving a Fiat; Jetpack@yt:mbQhr4FC3Zw/2~Peter's failing jetpack; Hot air balloon@clip:bSNAD93I1ih5cJ5LAL~^Pancake ER; Wingsuit@clip:3ohhwDHYYQ5Q2xsmGc~^Stryker's last stunt
Animals that talk|.|Brian; Vinny; Jasper; Evil Monkey?4
Stewie dressed up as them|.|Sherlock Holmes@clip:35Uz4gDNJLgCAsjEfb~Stewie plays Sherlock Holmes; Elton John@clip:6vtXVKTV6bzHcUQnLj~Stewie as Elton John; Hannibal Lecter@clip:OMbbMViPO4PLCXSXf2~with Stewie as Hannibal; Cindy Lou Who?4@yt:PLwO4R9Ucvo/2~^Cindy Lou Stewie
Holidays the Griffins celebrate|.|Christmas@clip:elOMuVnMl4UbQgQ9ui~^Christmas: ; Thanksgiving@clip:3o6ZtnFvw6GLtml4ti~^Thanksgiving: ; Halloween@clip:0ldgUHOFgeoYdR5z5D~^Halloween: ; Valentine's Day@clip:l0HUeWQhvTRplAC6A~^Valentine's Day in Quahog: (?!On our list/The title)

All about Mayor Wild West|.|Dude ranch@clip:NMwgwFHgtE1klI7cBy~He runs a dude ranch; Bear costume@wild-west~He also has a bear costume; Levitating@clip:Y4NP8uqcngvdmEe2ta~^West really can levitate; Kindness camp@clip:GlzMk92SsiBvX91gSV~six summers at a kindness camp
Peter's drinking buddies and neighbors|.|Quagmire; Cleveland; Joe; Mort
Lines the show made famous|.|"Giggity"?2@clip:Dz62ImmWRzAkw~^"Giggity":; "Shut up, Meg"@clip:JuxKkUPP5zDTg3PJMC~^"Shut up, Meg":; "Road House!"@yt:QoKwAa84SpY~^Road House: After; "Where's my money?"@yt:QSajma3hlvg~savagely over an unpaid bet
Movie roles Peter has taken over|.|Rocky@clip:ypLsHZDoixZE0XrFrO~Peter as a Rocky-style boxer; The Terminator@yt:5ptR8hc5ZF4~^The Terminator: Peter arrives; Forrest Gump@clip:PHQqR72SznyehZY0uw~^Forrest Gump: One of three; Han Solo@ep:6x1~Peter as Han Solo

Where Stewie's time machine has gone|.|The Big Bang@yt:yZtbwLx1YVY~set off the Big Bang during; The first episode@yt:hiQPRQfVcyY~^Back to the Pilot: (?!On our|The title); Bible times@yt:HOF3S26b1K8/2~^Jesus: Brian went back; The Titanic?4@ep:13x7~take Chris back in time
Jobs Lois has had|.|Boxer@ep:9x5~stumbles into a boxing match; Fashion model@ep:4x10~becomes a fashion model; Teacher@clip:H6PshFEFI0l0CLuAAh~Lois.*(substitute teacher|teaching job); Stand-up comic@yt:2bbyjlmK1M4/2~hit stand-up comic
Stewie's friends and rivals|Stewie|Rupert; Olivia Fuller; Susie; Bertram
Faraway places they have traveled|.|Mount Everest@place:everest; India@place:india~comes here with Stewie to find; Russia@place:russia; London@place:london

Animals Peter has tangled with|.|Gopher@clip:0tDgiPVG0UK1UNBgw5~^Peter hunts the gopher; Dolphin@yt:ORAymXqGREY/1~^Be Careful What You Fish For: Salv; Parrot@yt:ehC4qphk8sM~^Gonzo the Parrot: ; Goat@yt:-NGxg9Fsu60/1~^Goats and sheep: Peter tries
Quahog teenagers|teen/school/daughter/son|Meg~Oldest child; Connie D'Amico; Neil Goldman; Jake Tucker
Famous gags|.|Falling bathtub@clip:JPV0IpH8MX33ZtoadC~^Cleveland's bathtub; Ipecac contest?4@yt:x7sqj7Hlf0I/2~^Vomiting: Peter, Brian; Tube man@yt:NRIeesNf4sk/1~^Wacky inflatable tube man: Al; Cool Whip@yt:nfVEvgWd4ek/2
Stewie's health scares|.|Cooties@yt:ox_cnPA5x3U/2~^Doug delivers the diagnosis; Scoliosis@yt:AUo28iWeJE8/2~^The Dating Game: Quag; Bad sunburn@clip:3o6Zt9jaIlgVHWUZ1e~^The Tan Aquatic.*burn; Choking on a grape@yt:101B3HkAZLc/2~^Stand by Meg: Meg

Sports Peter has played|.|Boxing@clip:xUOxflHpUS3AqnN4s0~^Boxing: Peter and Putin; Karate@clip:tIFfjVkGs9TfjwLoIV~^Socks-on karate; Ping-Pong@yt:11cm7ob-cD0/2~^Prescription Heroine: (?!On our list/The title); Football@clip:YQBo9qKXmjH1VtQwVt~spot on the New England
Meg turned out to be good at it|.|Bowling^1@clip:jrhwfLE0j9bI675mmc~^Bowling: Meg turns; Basketball^1@clip:kmtChNTo4ILMBRqUtL~^White Meg Can't Jump: Meg; Roller derby?1@meg~^Saturated Fat Guy: Reb; Getaway driving@yt:XMletdJHECA/2~^Hard Boiled Meg: Meg
Goes after "Road to"|.|Rhode Island@photo:Providence, Rhode Island~^Road to Rhode Island: (?!On our list/The title); Europe@ep:3x20~^Road to Europe: (?!On our list/The title); Rupert@ep:5x9~^Road to Rupert: (?!On our list/The title); Vegas@ep:11x21~^Roads to Vegas: (?!On our list/The title)
They interrupt the show for a gag|.|Conway Twitty; Greased-up Deaf Guy; Barbershop Quartet; Al Harrington

Time machine stops for Stewie|.|The Titanic?3@ep:13x7~^Time machine: Brian and Stewie visit; The Super Bowl@yt:4c6btYNmVKE/2~get only as far as this game; The Big Bang@ep:9x16~^Stewie caused the Big Bang; Bible times@yt:HOF3S26b1K8/1~^Faith No More: Frustrated
Lois's side of the family|.|Carter; Babs@barbara~^Barbara Pewterschmidt:/^Babs Pewterschmidt:; Carol@carol-west~^Carol West:; Patrick@patrick-pewterschmidt~^Patrick Pewterschmidt:
Hits the Griffins have acted out|.|The Great Gatsby@yt:lgHRQQYsQUQ/2~^The Great Gatsby: The first; Game of Thrones@yt:6_mXCZvlcXw/1~Stewie is the heir until; Star Wars@ep:6x1~^Blue Harvest: During; Fatal Attraction@clip:Q7cMpJMSydfB8hU5i5~^Heart Burn: For
Damage done to the Griffin house|.|Kool-Aid Man@kool-aid-man~^Kool-Aid Man:; Flood@clip:vqUi1XLanCiyeb8R6P~Peter floods the house; Fire@yt:Zb93oxYBPxU~^Stewie burns the house down; Hole in the wall@clip:qD9ZiRYO3wy2yOIz3o~left a hole in the wall

Holiday episodes|.|The First No L@ep:19x9~^The First No L: (?!On our|The title); Turkey Guys@ep:13x5~^Turkey Guys: (?!On our|The title); Road to the North Pole@ep:9x7~^Road to the North Pole: (?!On our|The title); Jesus, Mary and Joseph!@ep:11x8~^Jesus, Mary and Joseph!: (?!On our|The title)
Famous titles with Meg squeezed in|.|A Fistful of Meg@ep:12x4; Dial Meg for Murder@ep:8x11; White Meg Can't Jump@ep:21x14; Stand by Meg@ep:17x6
Things Stewie built|.|Robot Brian?4@clip:52EZdbdYh0PKdPIWzd~^Robot Brian: Stewie's mechanical; Time machine@yt:3YbRnZfGqiQ~^Time machine; Shrink ray@yt:ZZcqCC5w5vg/2~^A shrink ray born; Multiverse remote@yt:80iVkySt64M/1~^The multiverse remote is
Animals that can talk|.|Brian~^Brian Griffin: Dog; Vinny; Evil Monkey; Giant Chicken@giant-chicken

Places the road took Brian and Stewie|.|Europe@ep:3x20~^Road to Europe: Obsessed; Germany@ep:7x3~^Road to Germany: Mort; India@ep:14x20~^Road to India: Brian; The North Pole@yt:_d9lk4TfSFI/1~^Road to the North Pole: Snubbed
Jobs Peter has had|.|Club DJ@clip:l3q2M6TZXzuVfX7J6~turns Peter into a club DJ; Mall Santa?1@yt:VnBMw3Ys_F0/2~mall Santa can get away; Principal@yt:mbjIGqJztD4/2~Peter fills in as principal; Farmer@ep:11x20~Peter buys a farm
On the news at Channel 5|.|Tom Tucker; Tricia Takanawa; Ollie Williams; Joyce Kinney
Jokes the show keeps coming back to|.|The chicken fight@yt:xrziHnudx3g/2~^Giant chicken fights: Peter and Ernie; Peter's hurt knee@yt:LTE_2Cmx79A/1~^Peter hurts his knee: Someone; "Surfin' Bird"@clip:ysnrvDaPIGXRK~^Surfin' Bird: Peter's favorite; "Shut up, Meg"@clip:JuxKkUPP5zDTg3PJMC~^"Shut up, Meg":

They got into a fight with Peter|.|Vladimir Putin@clip:3osBLfwEI4YWzzJaow~box Vladimir Putin; Homer Simpson@clip:W2ROTka3VRXUv01iB3~Peter and Homer have a fight; Liam Neeson~^Fighting Irish: Peter; Giant Chicken^3@giant-chicken~^Giant chicken fights: Peter and Ernie
What Lois has been|.|Boxer?1@ep:9x5~^Boxing: Lois wins; Mayor@ep:5x17~^It Takes a Village Idiot.*: (?!On our list/The title); Stand-up comic@yt:2bbyjlmK1M4~^Lois C.K.: Lois becomes; Substitute teacher@clip:H6PshFEFI0l0CLuAAh~Lois goes undercover as a substitute
They pop up for the same old joke|.|Kool-Aid Man; Buzz Killington; Evil Monkey; Consuela
Movies the show has remade|.|Star Wars@ep:6x1~^Blue Harvest: During; Silence of the Lambs@clip:2XqwXVYPoqZsNlemLa~^The Silence of the Lambs: Chris got; Cast Away@clip:u5l6B8mAvenbOEuSOt~^Cast Away: Quagmire plays; Fatal Attraction@clip:Q7cMpJMSydfB8hU5i5~^Fatal Attraction: One of

Jokes that keep coming back|.|Chicken fights@yt:xrziHnudx3g/2~^Giant chicken fights; Falling bathtub@clip:JPV0IpH8MX33ZtoadC~^Cleveland.s bathtub; Cool Whip@yt:nfVEvgWd4ek/2~leans on the; Peter's hurt knee@yt:LTE_2Cmx79A/2~^Peter hurts his knee
Pawtucket Brewery people|brewery/shipping|Peter?4@clip:RJKMCZeh5vCu9lo84c~Peter starts at the brewery; Angela; Opie; Pawtucket Pat
Who Stewie spends time with|Stewie|Rupert; Doug@yt:2Bb3m60EBGM/2~preschool rival; Hudson@clip:tKae9WtKYKVxrVWjvP~boy who made Stewie nice; Boston Stewie@yt:q8qtjpp8AMo/1~enjoyed having him around
Sports they have played|.|Ping-pong@yt:11cm7ob-cD0/2~The ping-pong showdown; Tennis@clip:l46C4xCduX4iqywMg~^Tennis: Stewie threat; Baseball@clip:3o7TKACyxhDD1Biekg~gifted pitcher; Boxing?1@clip:xUOxflHpUS3AqnN4s0~box Vladimir Putin

Pops up out of nowhere for a laugh|.|Kool-Aid Man; Greased-up Deaf Guy; Conway Twitty; Buzz Killington
What Meg is surprisingly good at|Meg|Bowling@clip:jrhwfLE0j9bI675mmc~Meg turns out to be very good; Basketball@clip:kmtChNTo4ILMBRqUtL~Meg can really play; Getaway driving@clip:JbW3lIxfnKRUKMJKq1~Their robberies began; Roller derby@meg~^Meg.s friends: Ruth.s birthday
Where the Griffins have traveled|.|Italy@yt:IdaOv5rF3Pk/2~Peter hated it until; Mount Everest@yt:eBr733gywHk/2~Griffins got to the top; Florida?2@clip:TArNJHf7c9AYxmCwVE~sends Peter and Lois here for a vacation; London@place:london~sent to the London Silly
Who Stewie has dressed up as|Stewie|Sherlock Holmes?3@clip:35Uz4gDNJLgCAsjEfb~As Sherlock Holmes and; Hannibal Lecter@clip:2XqwXVYPoqZsNlemLa~Stewie as Hannibal Lecter; Darth Vader@ep:8x20~Stewie.s Darth Vader; Juliet@ep:20x20~ends up as Juliet

Things Stewie has built|.|Weather machine@stewie~^I Never Met the Dead Man: TV; Teleporter?2@ep:11x21~^The Las Vegas trip was not; Dream machine@ep:14x15~^A Lot Going on Upstairs: Stewie's; Robot best friend@ep:14x3~^Lyle the Robot: Stewie built
"Road to" trips|.|Las Vegas@photo:Las Vegas~^Roads to Vegas: A teleporter; The multiverse@yt:80iVkySt64M/1~^Road to the Multiverse: Stewie's; Rhode Island@photo:Providence, Rhode Island~^Road to Rhode Island: Brian; Finding Rupert@ep:5x9~^Road to Rupert: Brian
Famous roles Peter has stepped into|.|The Godfather@clip:L7VC4c8iCfo2eLKecf~Peter hears "the Godfather"; A Rocky-style boxer@clip:ypLsHZDoixZE0XrFrO~Peter casts himself as an Italian boxer; Romeo@yt:rvl5stN6YlU/2~^Heart Burn: For; Homer Simpson@clip:YCYGAUOTRpcIisqdKJ~Peter turns into Homer in
How Peter has gotten around|.|Jetpack@yt:mbQhr4FC3Zw/2~Peter's failing jetpack; Jet ski@clip:DBxYzqqyYBxmN1aIof~^Lake Havasu; Party bus@clip:2wWBF5MGbtgNcGYf4E~gets the guys hooked on party buses; Tiny Fiat@clip:jaeVvDWhvKphnRcIAD~^Driving a Fiat

Things Stewie has built|.|Time machine@yt:wpJm4mlDr5g/2~^Time machine: Stewie builds it; Shrink ray@yt:ZZcqCC5w5vg/2~builds a shrink ray; Robot Brian@clip:2aSqQG4tQnERyjNu0u~^Robot Brian: Stewie's mechanical; Body swapper@yt:0EF5ve_NkkA/1~^Switch the Flip: Stewie
Meg gives it a try|.|Roller derby@meg~^Meg takes up roller derby; Basketball@clip:kmtChNTo4ILMBRqUtL~while Meg plays basketball; Getaway driving@yt:XMletdJHECA/2~^Hard Boiled Meg: Meg; Lifeguarding@yt:YYizP_IKbJg/1~^Lifeguard Meg: Meg finds
Famous roles Peter has stepped into|.|Noah@clip:kgCf3wLPIhGw2bfdjl~^Noah's Ark: One of three; Adam with Eve@clip:eJuJxdjAp5aoFm2Icr~^Holly Bibble: Stuck; Jim Morrison@clip:7ADWgYlD4XkkTBMCOm~^The Doors: Peter imagines; The Terminator?1@yt:5ptR8hc5ZF4/2~A killer robot that looks like Peter
Cleveland's family|.|Donna@donna-tubbs-brown~^Donna Tubbs-Brown:; Cleveland Jr.@cleveland-jr~^Cleveland Jr\.:; Rallo@rallo-tubbs~^Rallo:; Loretta@loretta~^Loretta Brown: Cleveland's

"Road to" trips by Brian and Stewie|.|India?3@ep:14x20~^Road to India: (?!On our|The title); Germany@ep:7x3~^Road to Germany: (?!On our|The title); The North Pole@ep:9x7~^Road to the North Pole: (?!On our|The title); Las Vegas@ep:11x21~^Roads to Vegas: (?!On our|The title)
Episode titles that hide Peter's name|.|Petergeist@ep:4x26; PeTerminator@ep:19x13; HTTPete@ep:16x18; Peternormal Activity@ep:14x4
Ways Peter has gotten around|.|Hot air balloon?1@clip:bSNAD93I1ih5cJ5LAL~^Pancake ER; Jet ski@clip:DBxYzqqyYBxmN1aIof~^Jet skiing with Chris; Party bus@clip:2wWBF5MGbtgNcGYf4E~gets the guys hooked on party buses; Wingsuit@clip:3ohhwDHYYQ5Q2xsmGc~took Peter out to try flying
They drop in for a joke again and again|.|Consuela; Kool-Aid Man; Greased-up Deaf Guy; Buzz Killington

Movie titles rewritten for the family dog|.|Life of Brian@ep:12x6; Saving Private Brian@ep:5x4; Our Idiot Brian@ep:13x8; Play It Again, Brian@ep:6x10
Animals Peter has spent time with|.|Snow monkeys@clip:igUg57ElvDG0bWEzM5~^Jigokudani; Talking dolphin@yt:ORAymXqGREY/1~^Billy Finn: Dolphin; Racehorse@yt:uL37RDS2Qiw/1~^Horses: Peter's racehorse; Bullfrog@yt:x8SlgnIBNjU/2~^The dead frog
Peter has gotten stuck there|.|A toilet@clip:xT0xeBz5EYvrNj6P8A~^High-powered toilet; The couch@yt:XT8iuDlv87w/2~^Stuck to the couch; A doorway@yt:PDhECPxeKpw~^Another couch in the doorway; A tunnel@clip:JRaXqoo2Yj0dqBzDwR~^A tunnel to the Drunken Clam
Characters who show up again and again|.|Giant Chicken^2@giant-chicken; Conway Twitty; Evil Monkey; Death

Peter has turned into or played him|.|Fred Flintstone@clip:OFgIlzeatvJKqgfzkx~flickers into Homer; Homer Simpson?2@clip:YCYGAUOTRpcIisqdKJ~Peter comes through a hedge as Homer; Jim Morrison@clip:7ADWgYlD4XkkTBMCOm~^The Doors: Peter imagines; Noah@clip:kgCf3wLPIhGw2bfdjl~^Noah's Ark:
Stars who played themselves on the show|.|Rob Gronkowski~^Rob Gronkowski: This; Glenn Close~^Glenn Close: Brian meets; Sean Penn~^Sean Penn is really; Stephen Curry~^Stephen Curry plays himself
Rooms in the Griffin house|.|Living room@clip:lMcs0xFI3WczVses6I; Kitchen@clip:a4g52Rf0Tq3O5nEKCp~sunken kitchen; Basement@clip:qE5KYUTdWgkQa6OSWX~putting a bar in the basement; Bathroom@clip:2ZwylZb5m3lUD3Zz6D~^Toilet trouble: The most
Part of life at the Pawtucket brewery|brewery/beer|Angela; Opie; Pawtucket Pat; Beer barrels@clip:XbVxCz2et4iVQSOc0y~^The brewery job began

Written by Brian|.|A self-help book@ep:9x6~A quick self-help book; A stage play@ep:11x10~His play is a hit; A TV comedy@yt:VF-ANkCKYco/2~^Brian Griffin's House of Payne: Brian's; His own holy book@clip:Lp9lbVINXHy1yR24zd~He starts his own holy book
Trips Peter has taken|.|Italy@yt:IdaOv5rF3Pk/1~Peter loves it so much; Mount Everest@yt:eBr733gywHk/2~pushed the Griffins into climbing; North Korea@yt:jQpmie71OHc/1~^North Korea: Peter ends up; Fire Island@yt:_avLMgS-cP8/1~A storm strands Peter
The Swanson family|Swanson|Joe^4; Bonnie; Susie; Kevin@kevin-swanson
Found at the Drunken Clam|.|Quagmire~^Quagmire tolerates Brian; Cleveland~^Don't Stop Believin': Peter; Jerome~^Jerome: .*Clam; Horace~^Horace:

So very Brian|.|Writing a novel@clip:3o6Zt7Yq2gzB0detqw~^Brian the writer: Brian is always; Driving a Prius@yt:YK7UP8GVuMg~^Brian's Prius: The hybrid; Protesting@brian~^The Barista Cats: Quagmire; Ordering a martini@clip:l0HlFRdxWu5bZKKgE~^Brian's habits: Brian reaches
Stewie is in charge|.|Horse ride empire?4@yt:uLtES69oo5g/1~^Stewie's horse ride empire; Snack captain race@clip:x8ZObwAkXIWe9yXVka~^The Candidate: Stewie; Trendy nightclub@yt:5SMFyVURrkI/2~let Stewie turn it into; School play@clip:PtxKUCskWsPFVmeJv3~^Shakespeare: Stewie directs
Places in Quahog|.|The bank@place:quahog-bank; The post office@place:post-office~^The Quahog Post Office: Cleveland; Animal shelter@place:animal-shelter~^The animal shelter:; Coffee shop@place:sunny-side~^Sunny Side Cup:
Animals that gave Peter trouble|.|Parrot@yt:ehC4qphk8sM~^Gonzo the Parrot: Peter wanted; Goats@yt:-NGxg9Fsu60/1~Peter tries to milk the male goats; Dolphin@yt:ORAymXqGREY/1~^Billy Finn: Dolphin; Racehorse@yt:uL37RDS2Qiw/1~Peter's racehorse needs

Joe's medical history|.|Leg transplant@yt:XK2KYkMrHfc~A leg transplant has Joe; Cat allergy@clip:eHjbgISSEAIVGbiPur~^Joe's cat allergy:; Glass eye@joe~He has a glass eye; Sleepwalking@yt:z1tlHxQB2SA/1~Joe's sleepwalking party side
How Lois got in trouble with the law|.|Shoplifting@yt:L4ppmF9iG-0~shoplifting career ended; Latte robbery@yt:Mgp0jZafoc4~Lois and Meg rob the coffee shop; Taking hostages@ep:19x15~then kidnaps the witnesses; Murder suspect@clip:LnEh8hh0vnuhKysn1m~^Lois becomes a murder suspect
Jobs Brian has had|.|Police dog?1@yt:C6N0VY803AU~drug-sniffing police dog; Cab driver@brian~Brian becomes a cab driver; Hotline worker@clip:3osBLvlJd7AzggTRWo~co-worker at the hotline; Resort manager@yt:Ui5cBfz4mNA~^The Bermuda resort: Brian
Not exactly human, but Peter knows them|.|God; Jesus; Death; Santa Claus@santa-claus

Things Meg is good at|.|Basketball@yt:D9cBWCIn1zo~plays basketball; Bowling@clip:jrhwfLE0j9bI675mmc~serious bowler; Roller derby@meg~^Meg takes up roller derby; Getaway driving@yt:XMletdJHECA/2~^Hard Boiled Meg: Meg
What Quagmire has been|.|Airline pilot@clip:YoZrV6a8gJ996mJnk1~Airline pilot, neighbor; Cat cafe owner@clip:h1orkUrUMAcF5ApcKO~new cat cafe closes; Castaway?3@clip:u5l6B8mAvenbOEuSOt~^Cast Away: Quagmire; Mayoral candidate@quagmire~Quagmire runs out of spite
Peter playing somebody famous|.|Noah@clip:kgCf3wLPIhGw2bfdjl~^Noah's Ark:; Jim Morrison@clip:7ADWgYlD4XkkTBMCOm~Peter imagines himself as Jim; The Godfather@clip:DvhTssazxErR8rOmu7~hears "the Godfather"; Adam@clip:eJuJxdjAp5aoFm2Icr~^Adam and Eve
Characters who died on the show|.|Muriel Goldman@muriel-goldman~Muriel.* is killed; Francis Griffin@francis~Francis.*died|killed.*Francis; Angela~after Angela died; Diane Simmons~sending her over a cliff

Rooms in the Griffin house|.|Kitchen@clip:a4g52Rf0Tq3O5nEKCp~^New kitchen tiles; Basement@clip:9rwiBjGL8hl8eB67x2~putting a bar in the basement; Bathroom@clip:3o7aCYjUx4vvpBis2Q~died in the Griffins. bathroom; Nursery@clip:l0HlNcircjaT2VT2M~rug beside Stewie.s crib
On the Quahog 5 news|anchor/reporter/weather|Tom Tucker; Tricia Takanawa; Ollie Williams; Joyce Kinney
Jobs Peter has had|Peter|Firefighter@clip:l1J9FUbQcJvV9AuwU~^Up the pole; News anchor^2@clip:xT9IguV1GEtqJYBsLS~first hit as an anchor; Hospital nurse@yt:3eeEyUv1EvI/2~^Peter the volunteer nurse; Fisherman@ep:3x10~^Peter became a fisherman
Things Stewie has built|Stewie|Time machine@yt:wpJm4mlDr5g/2~first time machine existed; Robot Brian@clip:52EZdbdYh0PKdPIWzd~^Robot Brian: Stewie.s; Shrink ray@yt:ZZcqCC5w5vg/2~builds a shrink ray; Weather machine@stewie~^What the weather machine

Peter should not be holding this|.|Bazooka@clip:0tDgiPVG0UK1UNBgw5~with a bazooka; Chainsaw@clip:TpCql2eRfPwqes1rVG~^How the squirrel is orphaned; Magic wand@clip:g6FfuzgqpIqSQ6PXu7~^The magic wand wedding; Armed drone@yt:ROkg_4_UxrQ/2~^Peter arms a drone
Lois at her worst|.|Stole Christmas@clip:O14dmBSaTZukmbIaia~^Christmas: Lois quits; Ran a wood chipper?1@clip:Me20JATlMeIpjyqteH~^Winter woods; Shoplifted@yt:L4ppmF9iG-0/2~brief shoplifting career; Faked being blind@clip:sTvvMTtGjZzDNLfnAg~^LASIK Instinct: (?!On our list/The title)
Jobs Brian has had|.|Police dog@yt:C6N0VY803AU~^The Thin White Line: Joe; Cab driver@brian~^Deep Throats: Brian; Hotline worker@clip:3osBLeRI8yWprnheVO~^Martha: Brian's co-worker; Resort manager@yt:Ui5cBfz4mNA/1~^The Bermuda resort: Brian
Stars who voice somebody in Quahog|Voiced by|Mila Kunis; Jennifer Tilly; Carrie Fisher; Sam Elliott

Lois in costume|.|Marge Simpson@clip:NdYrsZ261wR2PCfgHB~Lois dresses as Marge; Santa suit?3@clip:OQXW8aNZfmhHVb3KJ2~sneaks home like the Grinch; FBI trainee@clip:e7cIHYp8lZdUY4JLLt~Lois is the FBI trainee and Stewie; Eve in the garden@clip:UUmVMLSdt2r69WZfh5~^Adam and Eve
What Peter's body has been through|.|Stuck to the couch@yt:XT8iuDlv87w~^Stuck to the couch:; Arms torn off@clip:TATCP3a1diYKm1LPH1~^How Peter loses his arms; Burger stroke@peter~Thirty burgers in one sitting; White hair@clip:3gS1Vor9pVRn5b7cZB~because of his white hair
Short-lived careers for Peter|.|Mall Santa@yt:VnBMw3Ys_F0~a mall Santa can get away; School principal?4@ep:15x18~Peter fills in as principal; Zookeeper@yt:9Ztr4OC5JRo~^Muscular zookeeper; Beer mascot@yt:2HPU1hZD8Wo~made Peter the company mascot
Seen in the halls of Quahog's high school|.|Principal Shepherd; Connie D'Amico; Neil Goldman; Jake Tucker

Peter added it to the house|.|Basement bar@ep:1x4~^Why the basement bar exists; Attic man cave@ep:14x15~^A Lot Going on Upstairs: Stewie; Tunnel to the bar@yt:pJxFL-8Z3X4/2~^A tunnel to the Drunken Clam; Backyard movie screen@ep:4x26~^Petergeist: Building
Lois could not quit it|.|Gambling@ep:1x6~Lois is hooked on gambling; Shoplifting@yt:L4ppmF9iG-0/2~^Breaking Out Is Hard to Do: Lois gets hooked; Pain pills@yt:_YFQWE69L_4/2~^Prescription Heroine: Lois gets hooked; Pumpkin lattes^3@yt:JNVIf7xqE6E/2~^Pumpkin Spice Girls: Hooked
Food and drinks the Griffins have sold|.|Cookies@ep:13x3~^Peter's Wife's Cookies: Lois bakes; Backyard pizza@ep:23x6~^The Griffins sell food: Stewie and Chris make pizza; Honey@ep:15x11~^Gronkowsbees: .*honey; Saltwater taffy@yt:wNbo6LcOBXM/2~^A Bottle Episode: .*taffy
Love stories Peter and Lois acted out|.|Adam and Eve@clip:eJuJxdjAp5aoFm2Icr~^Adam and Eve: One of three; Romeo and Juliet@yt:rvl5stN6YlU/2~^Romeo and Juliet: One of the three; Helen of Troy@yt:_A9BtSp3NGg/2~^Helen of Troy: One of the three; Han and Leia@yt:hjN8zyQy4-Y/2~^Blue Harvest: During a blackout

Dances on the show|.|Ballet@clip:42vkviMEAmN4EdZWsU~^Meg's ballet recital; Tap@yt:VfTEkzQx7ac/2~^Peter the tap dancer; Breakdancing@clip:z4CAgfIILQ51ORrtup~^Apache: Cleveland dances; A lift in the lake?2@clip:AGwQK2fIyn6R7G9Ow6~Joe is the dance teacher
Out on the water|.|Sailboat@clip:JpGRxsk1AGKysrVTpP~^Garbage Island: Stewie sets sail; Speedboat@clip:8A70W7b4TtrPrNneHC~^Speedboat crash video; Cruise ship@clip:UuYwihkHeDptzuEkrG~^The Yacht Rock Cruise: A giant wave; A raft of Megs@yt:58GmS2_u7oo/1~^The raft made of Megs
Peter and Chris did it together|.|Raiding buffets@clip:A8WVwS4EooUb9zzndd~start sneaking into buffets; Donkey Kong@clip:X3YLvzq7MWiBgVQrs3~^Donkey Kong: Chris and Peter; Mowing lawns@yt:bx6wzet7Bcw/2~Peter mows lawns with Chris; Jet skiing^2@clip:DBxYzqqyYBxmN1aIof~^Jet skiing with Chris
Brian has worn it|.|Dad shorts@clip:lcMbrQPJMmnCcnI5S9~^Brian lets himself go; Neck brace@clip:Z6B3GtxTkrZdG5enHM~^Brian does not land on his feet; Shock collar@yt:GupZLdPz380/2~Chris proves to be .*Forced to wear a shock collar; Santa suit@clip:H7ArEO5hvMvRRD3Emv~dressed as Santa to cure

They live on Spooner Street|.|Quagmire~^Spooner Street has a homeowners; Joe~^Joe Swanson: Police officer and neighbor; Cleveland~^Cleveland Brown: The calmest man on Spooner; Herbert~^Herbert: The whistling old man at 35
Stewie put it in his mouth|.|Modeling clay@clip:M2uVZ6hb3d42euoVWV~^Eating Play-Doh; Weed gummies@yt:nPiCM5u-72A/1~^The Edible Arrangement: Stewie; Whole grape@yt:101B3HkAZLc/1~^Stewie and the grape; Wine in Paris@clip:aja8wPWJZGvR60G26l~^Blame the wine
Somebody lived a lie as this|.|New kid at school@yt:SQEhBai711o/3~^Let's Go to the Hop: To; Joe, for a day?1@ep:14x2~^Papa Has a Rollin' Son: The; First-time parents@yt:cctD65aXin4/1~^Young Parent Trap; Substitute teacher@clip:H6PshFEFI0l0CLuAAh~^Teacher's Heavy Pet: Lois
At a fair or a carnival|.|Prize pig@clip:l0HlNan4mSrmr7ltK~^They never see the pig farm; Giant pumpkin?2@yt:ANwiypCCuJc/3~^Joe's pumpkin wish; Better Peter machine@clip:m3uoCMogqNgc1Eqknu~^Peter's Hologram: It came; Birthday guesser@clip:QxqvTP0C57WsLv8L3f~^Meg gets a birth date

Somebody ran for this|.|Mayor@yt:Rm3d43HLyTI/2~^It Takes a Village Idiot, and I Married One: A polluted; School board president@ep:2x10~^Running Mates: Peter runs; Snack captain@yt:HOCrUF4TC7s/2~^The Candidate: Stewie runs; Homecoming king@ep:14x19~^Run, Chris, Run: Chris is voted
Relatives who showed up out of the blue|.|Peter's sister?4@ep:14x6~^Peter's Sister: Peter's sister; Joe's father@ep:14x2~^Papa Has a Rollin' Son: The guys; Quagmire's daughter@yt:D3MdOzKUVpw/2~^Quagmire's Daughter Courtney: Quagmire's long-lost; Brian's son@yt:OWwK8T2w634/2~^Dylan Flannigan: Brian's human son
They got stolen|.|Halloween candy@yt:FaxQAN9fzbI/2~^Justin the Candy Thief: He and two friends; Christmas presents@yt:d1e31I7CxJY/2~^How the Grinch Stole Christmas: A jealous Lois; Stewie's tricycle@yt:D5aHMvSnYRU/2~^Stewie's tricycle: It is stolen; Jet fuel@ep:5x12~^Airport '07: Peter turns
A Griffin turned out to be great at it|.|Baseball pitching@yt:vYMiwdCHMfo/2~^Bookie of the Year: Chris turns out; Boxing@ep:9x5~^Baby, You Knock Me Out: Lois stumbles; Basketball@yt:D9cBWCIn1zo/2~^White Meg Can't Jump: Meg becomes; Piano, when drunk@ep:2x20~^Peter Griffin: He plays piano beautifully

Chris gives it a try|.|Pitching@clip:3o7TKACyxhDD1Biekg~pitching with his other hand; Hot dog eating@yt:rWGfdldxt7g/2~^Forty-one hot dogs; Playing Romeo@yt:MDMGF36Lupk/1~Chris takes over the lead; Speed walking@yt:m-Xi2iUHg0g/1~Chris proves to be a brilliant speed walker
What went wrong at Christmas|.|No paper towels@yt:dWHuEGJMzOw/1~^Out of paper towels; Santa got sick@yt:_d9lk4TfSFI/2~found him sick and worn out; The toy was a spy@yt:WZiTUr6-ZNQ/2~It is really a spy; Lois turned Grinch@clip:M8TUmAi0QiYfwpxQOl~Lois steals Christmas
Peter has worn it|.|Tiger shirt@clip:l1J9FhrHkLByjwHYs~^Peter's tiger shirt; Clown suit@clip:l2QEfHzkB01r9wOfC~in a fast-food clown suit; Wingsuit@clip:3ohhwDHYYQ5Q2xsmGc~^Stryker's last stunt; A giant pumpkin@yt:ANwiypCCuJc/3~caught Joe cheating with Peter hidden inside a pumpkin
Sweets and desserts on the show|.|Meg's cupcakes@clip:ArAHCqxK80ir2O776m~^Meg's cupcakes for one; Peter's beloved pie@yt:4In8wOZreGQ/2~^Pie: Peter nearly married; Brian's chocolates?2@yt:NQFWotfDqtg/2~^A box of chocolates; Ice cream statue@yt:kZXhNwTUHCg/1~^Magic Shell

They got married|.|Brian and Jess@yt:2x6G7w-pkWw/2~^Brian and Jess did get married; Carol and Mayor West@ep:9x15~^Carol West: She meets Mayor West and marries; Quagmire and Charmese@ep:11x11~^The Giggity Wife: A drunken; Meg and Ivan?2@ep:21x20~^Meg married Ivan in Russia
They dated but never married|.|Meg and Quagmire@yt:o1BX0QjV7kY/2~^Quagmire and Meg: The moment; Brian and Ida@yt:Mtyp5r-pl_s/2~^Brian and Ida try a relationship; Lois and Jerome@ep:8x7~^Jerome: He dated Lois; Thelma and Tom Tucker@ep:5x2~^Thelma Griffin: She leaves Francis and dates
Somebody wrecked it|.|Joe's prize pumpkin@yt:ANwiypCCuJc/2~^Peter, Peter, Pumpkin Cheater: Peter and the guys; A nativity scene@ep:20x10~^Christmas: Brian drunkenly drives into; Brian's Prius@yt:YK7UP8GVuMg/2~^Brian wrecks the Prius; His boss's cabin@yt:ivREWphuHK0/2~^Cabin Pressure: The Griffins win
Peter signed up for it|.|The Tea Party@yt:unB6lnHzdrc/2~^Tea Peter: When the city; The Coast Guard@yt:dnZtBkYgK3U/2~^United States Coast Guard: Peter, Joe; The Patriots@yt:YgyDKyjQ_NI/2~^Patriot Games: Tom Brady; A string quartet@ep:15x13~^Peter is cut from the quartet

Seen up in the sky|.|Delivery drones@clip:RjGXC9HbvSsNzCWoJJ~^Drones: A swarm; Levitating mayor@clip:Y4NP8uqcngvdmEe2ta~^West really can levitate; Human kite@clip:szGgaszyqg9j4a8cNJ~^Get Stewie: Stewie posts; Hot-air balloon@clip:bSNAD93I1ih5cJ5LAL~^Pancake ER: Peter
Brian cannot forget that he is a dog|.|Shock collar@yt:GupZLdPz380/1~^One Foot in Front; Getting neutered@clip:KeWZzFxeUJSq2cviV8~^Short Cuts: Lois; Dog show@clip:3o751ZuSk2zghvzN04~^The prize at the dog show; Visit to the shelter@yt:fncMM0LbUGY/2~^Brian retells his origin
They showed up at the Griffins' door|.|Vladimir Putin@clip:3ohs83TzdFlBF0Koa4~^Vladimir Putin: Peter's; Sheep shearer?2@clip:SkedTVO61qh1HkSBdO~^Goats and sheep: Lois; Young Herbert@clip:1AIOTzup8ICzjS5iAH~^Herbert insists he is not; Kevin James@yt:ePAtnwEGbJs/1~^The Return of the King .of Queens.: When Lois
Peter lost it|.|His Christmas spirit@clip:26xivbNl4oC2XAPPa~^A Christmas Carol: Peter loses; His brewery job@clip:RJKMCZeh5vCu9lo84c~^Peter is not really fired; His TV@yt:CmVwIYihTmo/2~^Frosty the Snowman: Peter; Holiday turkey@yt:EUvytHghe9Y/3~^Turkey Guys: Peter

They stayed on with the Griffins|.|Kevin James@yt:ePAtnwEGbJs/2~^The Return of the King.*: When Lois sells; Principal Shepherd@clip:YOvHmUX74zwySM4GSh~^How Shepherd ended up on the couch; Jerome@jerome~^Jerome: He moved in with; A piano student@yt:x8Xf4Pk-J7o/2~^Alana Fitzgerald: She moved in
What Carter has done|.|Hid a cancer cure@ep:11x3~^Carter has had a cure; Bought the brewery@yt:xFV2Wn58WWY/2~^Carter buys the brewery; Adopted an orphan@yt:P2ynuHsb1Lk/2~^Tatum the Orphan: Carter took her in; Fell for an email scam@ep:14x12~^An email scam sends them
Gifts that caused trouble|.|An exercise bike@yt:0vr7_nYyWRo/2~^Mister Act: Peter gives Lois; A gun?2@ep:17x5~^A gun for Lois's birthday; A misprinted dollar?2@yt:XkepBCCLoBk/2~^A misprinted dollar from Carter; A nosy toy panda@yt:WZiTUr6-ZNQ/2~^The Happy Asking Panda: It is really a spy
It was all an act|.|Lois's blindness@clip:sTvvMTtGjZzDNLfnAg~^LASIK Instinct: Botched; Connie's murder@ep:18x10~^Connie faked her own murder; Chris's last wish@ep:2x9~^If I'm Dyin', I'm Lyin': To get; Stewie's accent@yt:OGwOH5KYARM/2~^Stewie's accent is an act

Copies and look-alikes|.|Robot Brian@clip:52EZdbdYh0PKdPIWzd~mechanical copy of Brian; Human Brian@yt:ztt7-Mlfytk/2~^Human Brian: Brian as a man; Peter's hologram@clip:m3uoCMogqNgc1Eqknu~^Peter's Hologram: The better; Boston Stewie@clip:S6yPRRHR8OPRITvR3H~tough half brother
They have put on the Santa suit|.|Peter@yt:VnBMw3Ys_F0/2~finds Peter in the suit; Brian?1@clip:H7ArEO5hvMvRRD3Emv~dressed as Santa to cure; Cleveland@yt:iLkusnAwqbA/2~beats Peter for the job of Santa; Lois@clip:OQXW8aNZfmhHVb3KJ2~Lois steals Christmas
They got wrecked|.|Brian's Prius@yt:YK7UP8GVuMg/2~^Brian wrecks the Prius; Campaign bus@clip:Zdlptb7xcz21HT3Sjp~^The campaign bus on the cliff; Rented boat@yt:Ail6MC317Lk/2~^A VCR sinks the boat; Rocket to Mars@yt:JXVpph8LUMw/3~It falls into the sea
Cats are in on it|.|Lois's eye surgery@clip:NgD5nDiyUMPJUQN4DD~^Take your cat to work day; A mayor's salute@clip:kewwyB0P2DdZUVN06E~^The 21-cat salute; Quagmire's cafe@clip:h1orkUrUMAcF5ApcKO~^The Barista-Cats: Quagmire; The mayor's crossbow@clip:3o6ZtmgeOyQ6e29lp6~a crossbow that fires cats

Somebody in Quahog under another name|.|Joey Goodtimes@yt:-Qeby5CMN2E/2~^Joey Goodtimes: Joe's sleepwalking; Refrigerator Meg@clip:QuOYFvmvFBPaK03DLY~^Refrigerator Meg: After; Lando Griffin?2@ep:2x14~^Lando Griffin: Peter's teenage; Karina@ep:8x13~^Karina: The Jolly Farm star
Another version of a Griffin|.|Robot Brian@yt:BP8xV5LzqCM/2~^Robot Brian: Stewie's mechanical; Hologram Peter@yt:jp2oXE3h8rk/2~^Peter's Hologram: Peter had a copy; Human Brian@yt:ztt7-Mlfytk/2~^Human Brian: Brian as a man; Evil Stewie@ep:9x12~^Evil Stewie: Clone
A Griffin sold it|.|Meg@ep:4x8~^8 Simple Rules for Buying My Teenage Daughter: Unable; Rupert@ep:5x9~^Road to Rupert: Brian accidentally sells; The living room TV@yt:vQnvw5wFaK4/2~^The Return of the King.*: When Lois sells; Chris's painting@ep:2x11~^A Picture Is Worth 1,000 Bucks: Worried
Banned in Quahog for a while|.|Drinking under 50@ep:14x14~^The drinking age goes to 50; Christmas@yt:i1hsRhPpdkg/2~^Christmas Crime: Soured; Office birthdays@yt:yx__4x9J4-0/2~^The Birthday Bootlegger: Peter's lavish; Same-sex weddings@ep:4x25~^Mayor West: He bans gay marriage

Animals that attacked somebody|.|Shark@yt:XpB4mhP-f6c/1~^A shark attack at sea; Coyotes@yt:yOrdRpbxhJI/1~^Brian's shock tactics; Giant chicken@giant-chicken~^Ernie the Giant Chicken: He hit Peter; Bull@clip:25pY4eDhGbuCULwNvD~^Edgar the Bull: Bull who
Good excuses for a party|.|High school prom@clip:2wWBF5MGbtgNcGYf4E~^Prom chaperones; Brian turns ten@clip:8QJoQMI899m7fwBrXL~^Brian celebrates turning ten; Bar mitzvah@clip:RMwOLuBR8X5bhp2Oyo~^Meaningless event; Engagement@yt:UL84KXnQPoI/1~^Carrie: Quagmire said
Home projects on Spooner Street|.|Secret tunnel@clip:TH6OZA9BRgMo8f4XMY~^A tunnel to the Drunken Clam; Extra doors@clip:qD9ZiRYO3wy2yOIz3o~^Peter wants more doors; Barrel ramps@clip:zfKYdPKXdRStVI7nuC~^Pac-Man and Donkey Kong: Peter builds; Home office@clip:MZ3oc7TAxn7yiWQMUd~^Peter gives up working
They have moved in with the Griffins|.|Principal Shepherd~^How Shepherd ended up; Jerome~^Jerome: He moved in; Billy the dolphin?1@yt:ORAymXqGREY/1~^Billy Finn: Dolphin who moved; Kevin James@yt:ePAtnwEGbJs/1~^The Return of the King .of Queens.: When Lois

Peter and the gang set out to find it|.|The last Blockbuster@yt:iRjrJ9SaFMM/2~^The last Blockbuster: Peter drives; God@clip:uUTnJvVgk9NOCsUJ5C~^3 Acts of God: Sick; A joke's author@ep:8x19~^The Splendid Source: After Chris; Buried treasure@ep:12x1~^Finders Keepers: Peter decides
Peter founded it|.|Petoria@ep:2x18~^Petoria: He declares; PTV@yt:UWo5AqUaEFg/2~^PTV: After an awards; Church of the Fonz?1@ep:4x18~^First United Church of the Fonz: Peter founds; New Quahog@yt:qg54tcgvRb8/2~^New Quahog: Peter founds
Hair that made news|.|A beard full of birds@ep:3x17~^Birds: Rare birds move into; Brian's shaved coat@yt:kZqYA0DZZho/1~Brian gets shaved again; Quagmire's toupee@ep:11x3~^Wigs and toupees: Quagmire's flies; Stewie's first haircut@clip:fDq2opnI6PBZGR9uSD~^Baby's first haircut
Nobody expected it to talk|.|The monkey in the closet@evil-monkey~^How the monkey turned evil; Meg's gray cat@clip:aZg6DWV1NCHDC41Pjz~^Family Cat: Meg adopts; Rupert@rupert~^Derek Jacobi: Rupert gets a voice; A toy panda@yt:WZiTUr6-ZNQ/2~^The Happy Asking Panda: The toy that asks

Brian and Stewie fell out over it|.|An unpaid bet?3@yt:QSajma3hlvg/2~unpaid bet; An Instagram comment@clip:brgwuR09vQ8TwLZAbT~An Instagram comment ended/after an Instagram comment; A better play@yt:jHUlE_0Qf58/2~^Brian's Play: Brian is riding; A picture book@clip:l43Jyhk5IhDeTgdyW9~^Stewie wins the book lawsuit
Brian and Stewie were trapped there|.|Bank vault@ep:8x17~locked in a bank vault; Vacuum cleaner@yt:6jemvbLzJX0/2~sucked into a vacuum; Garbage island@clip:JpGRxsk1AGKysrVTpP~^A VCR sinks the boat/strands him with Stewie; A dog-run world@yt:n-6klnxZ6Rc/2~^Human Brian: In a world run
TV shows they got on|.|The Price Is Right@yt:40YJ4zSPrLs/2~Stewie persuades Brian; Shark Tank@yt:oe1YAXi2OcA/2~^Long-Hallway Shark Tank; The Bachelorette@ep:4x7~Brian becomes a contestant; Carson's cooking show@clip:l0O9xrEzGgSdx9II0~raunchy cooking show
Figures from history who turned up|.|Mark Twain@yt:57om1HEPMFI/2~brings Mark Twain to the present; Leonardo da Vinci@ep:9x16~stop Bertram from killing Leonardo; Abraham Lincoln@photo:Abraham Lincoln~^Abraham Lincoln: John; Marie Antoinette@photo:Marie Antoinette~beheading of Marie Antoinette

Instruments the Griffins have played|.|Saxophone@ep:24x14~^Instruments nobody asked for: Peter buys a used; Violin@ep:15x13~^Instruments nobody asked for: Violin lessons; Piano@ep:2x20~^Peter Griffin: He plays piano beautifully; Guitar@clip:3o6ZsYuVInbzlsBLJC~^Brian forgets Stewie plays guitar
How the Griffins came into money|.|A lottery ticket@yt:7NtSNFUyPes/2~^The lottery: Peter buys 200,000; A welfare mistake@ep:1x1~^Death Has a Shadow: Out of work; A rare coin@ep:5x14~^No Meals on Wheels: A rare old coin; An aunt's mansion@ep:2x1~^Cherrywood Manor: Lois inherits
Somebody got thrown out of it|.|The Youth Scouts@ep:1x6~^The Son Also Draws: Chris is thrown; A tennis club@clip:3o6Zt7eZH0wG3HG5Tq~^Thrown out of the tennis club; A country club@ep:11x22~^Amanda Barrington: Carter overdid; A string quartet?1@yt:zXucjuAlSbs/2~^Peter is cut from the quartet
Peter and Chris did it together|.|Stole candy@clip:03KYIFDOzhhXFwGhNe~^Must Love Dogs: Quagmire; Sold fake souvenirs@clip:FgMvRdap5pSgNRBIPk~^It starts with one baseball; Raided hotel buffets@clip:A8WVwS4EooUb9zzndd~^Why the buffet raids start; Went to fat camp@ep:10x16~^Why Chris goes to fat camp

Ways somebody took to the air|.|Wingsuit@clip:3ohhwDHYYQ5Q2xsmGc~^Stryker Foxx: He took; Hot-air balloon@clip:bSNAD93I1ih5cJ5LAL~^Pancake ER; Space rocket@yt:JXVpph8LUMw/3~^Outer space: Lois climbs; Emergency landing?4@yt:bEWN2PVKTYE/3~^Airplanes: Brian lands
Cleveland has been this|.|Mail carrier@clip:jO1oHMtmybDKAeqrO6~^Cleveland Brown: Mail carrier; Ballplayer@clip:nmoa9Vl5a06ibzVCHU~^Cleveland the Cuban; Festival Santa@yt:iLkusnAwqbA/1~^Cleveland beats Peter; Breakdancer@clip:9VgyS6Al5lr1khyuFv~^Apache: Cleveland
Trouble that cats are part of|.|Joe's allergies@clip:eHjbgISSEAIVGbiPur~^Joe's cat allergy; Hole-in-the-wall guest@clip:aZg6DWV1NCHDC41Pjz~^A hole in the wall lets; Shelter mix-up@yt:r9bUdgokv7M/2~^Lower G.I. Joe: A; Roof jump@clip:Z6B3GtxTkrZdG5enHM~^Brian does not land on his feet
Quagmire has had to deal with it|.|Desert island@clip:u5l6B8mAvenbOEuSOt~^Cast Away: Quagmire; Endless hiccups@yt:aTfSUpi1IE4/1~^Principessa: When; Shark bite@yt:XpB4mhP-f6c/1~^A shark attack at sea; A surprise daughter@clip:3rZOOiFrspwonuJnAs~^Prom chaperones

It had people protesting|.|A cat cafe@yt:wC9kRIq-4P8/2~^Quagmire's cats: His new cat cafe; Vaccines@yt:JIoXH9o1q6U/2~^Hot Shots: Peter and Lois; A brewery statue@clip:N0jWOx5cCdNR6MqbaV~^Statues: The town fights; Brad Pitt's casting@yt:Cl-A5DYqSSc/2~^Fat Actor: Peter protests
They got under Lois's skin|.|Connie D'Amico@connie-damico~^Connie's Celica: Substitute; A piano student@yt:x8Xf4Pk-J7o/2~^All About Alana: Lois invites; An Airbnb host@yt:EfYxxXDjPyE/2~^Dottie: Airbnb host; Carter's new daughter@yt:ZFy326BSuwI/2~^Adoptation: After
Found on or inside Peter|.|A nest of birds@ep:3x17~^Peter is a better bird dad; A rare G.I. Joe@yt:oz3Hu4MQpjU/2~^Dr. Hartman: He finds a G.I. Joe; A tiny twin brother@ep:12x2~^Chip Griffin: He was discovered; A Banksy painting?1@yt:C-fD3au7PRY/2~^Peter almost sells for millions
Where a runaway Griffin ended up|.|Herbert's house@ep:11x13~^Chris Cross: Caught; Consuela's home@ep:10x4~^Consuela: She takes Stewie home; Garbage Island@clip:JpGRxsk1AGKysrVTpP~^Garbage Island: Brian likes it; Russia@yt:sjYe8XtnzyY/2~^From Russia with Love: Brian's hacked

How Stewie has made money|.|Selling a teapot@clip:Xs5DszGQJGykrtuYc7~resells a teapot; Delivering crepes@yt:jXMl_MhrpwA/2~^Discretecrepe.com: Stewie; Running a coffee shop@yt:S1xM79wJOa4/2~^Sunny Side Cup: The first; Writing kids' books@clip:hTToA4Xa8z9Uy5470q~Stewie writes children's books
Why somebody faced a judge|.|Faking Army service?4@yt:dnZtBkYgK3U/2~Faced with Peter, Joe; Harming a kitten@yt:l48Ad8hyHkc/2~Brian attacks a shelter kitten on; Shoplifting@yt:L4ppmF9iG-0/2~hooked on shoplifting and goes to prison; A sprinkler@yt:BcK-becbNEc/2~to sue a neighbor over a sprinkler
It has strange powers|.|Shrinking machine@yt:6jemvbLzJX0/2~Stewie builds a shrink ray; Magic 8-Ball@yt:BrvOFxNthms/1~^Magic 8-Ball; A wedding-gift wand@clip:mCgEK4GWpoZb1tp2Ve~^The magic wand wedding gift; Golden ark@clip:3o6fJ060XwDav6tdlu~carrying the Ark of the Covenant
What Quagmire has tried|.|Opening a cat cafe@clip:h1orkUrUMAcF5ApcKO~^The Barista.Cats: Quagmire; Running for mayor@yt:A4vaDIl5Ok4/2~^Quagmire runs out of spite; Flying a hijacked jet@yt:bEWN2PVKTYE/3~Quagmire is the pilot; Posing as a husband@clip:qfdyUm2eK5L1CA1foO~Lois asks Quagmire to play her husband

Wrongly thought to be dead|.|Kevin Swanson~^Kevin Swanson: He came home alive; James Woods~^MacFarlane said the dead; Connie D'Amico~^How Connie faked her death; Brian@ep:8x8~^Dog Gone: Brian runs
They have been pregnant|.|Bonnie~^Bonnie Swanson: She was pregnant; Stewie@yt:pX6Wxh2BNrc/2~^Stewie Is Enceinte: To keep; Meg^1@yt:0jReDaK4JBc/2~^Baby Liza: Meg carried; Lois^1@lois~^Lois Griffin: She made an Olympic
Plays put on in Quahog|.|Hamlet@yt:75nEr-akZwA/2~^Hamlet: One of three stage; To Kill a Mockingbird@yt:DHUUVJRg56s/2~^To Kill a Mockingbird: The first of three; The King and I@ep:2x7~^The King Is Dead: Lois; Romeo and Juliet@yt:MDMGF36Lupk/2~^Romeo and Juliet: Chris takes over
Somebody crashed into it or smashed it up|.|A cable TV tower@ep:1x2~^I Never Met the Dead Man: TV; The Drunken Clam@ep:4x28~^Stewie B. Goode: Outshone; Joe's sports car@clip:IA75dWNBtTTDPJBucn~^An inheritance with a condition; An electronics store@ep:18x16~^A keyboard return wrecks the store

Surprising friends Peter has made|.|God@clip:vyazidSe0clreFF4xy~^God: Peter met; Vladimir Putin@clip:3ohs83TzdFlBF0Koa4~^Vladimir Putin: Peter's; Wild West?3@clip:cH8T4J1U7gHzmzwVPF~^Wild West: He made peace; A daredevil@clip:3ohhwBsqA5ZTAbLbZm~^Stryker Foxx: He took
Shows and movies they made themselves|.|Home makeover show@clip:qD9ZiRYO3wy2yOIz3o~^HGTV: Peter; Cooking show@clip:l0O9xrEzGgSdx9II0~^Quagmire fires Peter first; Murder podcast@yt:qtLKnMwa3Do/2~^Only Murders in the Building: Stewie; Hockey movie@clip:UTSk5rQHlXTgnla9bd~^Hockey: Brian
Quahog said goodbye to them|.|Angela@yt:DC_4YtMio2g/1~^Friends: Peter works; Meg@clip:WoRrpJwI5ZZ0yNccVS~^Better Off Meg: Forgotten; Mayor West~^A mayor's farewell; Muriel@muriel-goldman~^Mort Goldman: His wife
It was hard to give up|.|Painkillers@yt:weDUKssqFI4/2~^Prescription Heroine: Lois; Beer?1@clip:3o6Zthlx9pWwOjCxbi~^Tears before beer; A borrowed Hummer@clip:idMENCEWhbmbExa6bc~^Brian wrecks the Prius; Internet memes@yt:u9WT-yYpzMA/2~^Man-Fest Destiny: Searching

Brian has lost it|.|His ear@yt:1fjawd7uF4U/2~^Brian loses an ear; His health insurance@yt:jONjcAzZX3A/2~loses his health insurance; His fur@yt:kZqYA0DZZho/1~Brian gets shaved again; His name tag?3@yt:sSUFqkHPDH0/2~^Brian's tag disappears
They have been behind bars|.|Meg@yt:Qcenh4L4u_M/2~She went to prison for hiding; Lois@clip:GKblRGIz3jmYwZ2xbl~gets hooked on shoplifting and goes to prison; Peter@clip:cjJX2UMRPFsdtZ7dFu~^Peter's early release; Joe@yt:41HS3vihqBY/2~^Cool Hand Peter: Fed up
Worn on somebody's head|.|Pilot's cap@clip:GDLx0DenxoeVFtUlcb~^Where Sully's hat; Sombrero@clip:CllzRBR7odrwCQz51t~a poncho and sombrero; Tall blue wig@clip:NdYrsZ261wR2PCfgHB~Lois wears a Marge Simpson; Pink beanie@meg~Meg's gift is a beanie
A night or day on the town|.|Opera house@clip:Q5iGgSp2HCvrHSUQZm~^Quahog Opera House: The Griffins get; Bowling alley@clip:jrhwfLE0j9bI675mmc~^Bowling: The Quahog lanes; Comedy club@yt:2bbyjlmK1M4/2~^Chuckle Bucket Comedy Club: Two; Ballpark@clip:FgMvRdap5pSgNRBIPk~^Fenway Park: Home

Secrets that got out|.|Quagmire loves Lois@ep:14x7~^Hot Pocket-Dial: Quagmire; Carter's affair@yt:E3QFwSLFCk8/2~^Babs Pewterschmidt: She learns; Lois's college movie@ep:9x9~^Lois made an adult film; Peter's first wife@yt:q5wLz0gfX7I/2~^You Can't Handle the Booth!: The Griffins
It cost Peter his job|.|A forklift crash@ep:12x9~^Peter Problems: Fired; Secret office parties@yt:yx__4x9J4-0/2~^The Birthday Bootlegger: Peter's lavish; Saying no to Angela@ep:8x14~^Peter-assment: When; Stewie's drunk driving@ep:4x28~^Stewie B. Goode: Outshone
None of it really happened|.|The Y2K disaster@yt:HSo_Muz9dJo/2~^It was all a dream: A woman from Dallas; Cutawayland@ep:19x4~^Cutawayland: It was all a dream; Peter's stunt career?2@clip:l1J9GJQyIC4G6TgdO~^It was all a dream: Peter's career; Stewie's old age@clip:jPMXMZrhNxOK59b5rp~^It was a costume shop daydream
Peter and Chris did it together|.|Hunted in the woods@ep:3x5~^Chris passes the test Peter set; Mowed lawns@yt:bx6wzet7Bcw/2~^Herbert picks the wrong Griffin; Flew a human kite@clip:szGgaszyqg9j4a8cNJ~^Get Stewie: Stewie posts; Drove to Canada@ep:20x18~^Girlfriend, Eh.: Peter doubts

Somebody was faking it|.|Stewie's accent@yt:OGwOH5KYARM/2~^Why Stewie fakes; Brian's religion@yt:G-tix4i0grE/2~^Brian fakes being a Christian; The guys' war record@yt:FprrWfKKM4o/2~fake military service; Lois's husband?3@clip:qfdyUm2eK5L1CA1foO~asks Quagmire to play her husband
Brian to the rescue|.|Landing a plane@yt:bEWN2PVKTYE/2~Brian lands the plane and; Stopping a robber@yt:WvR0CgT5Gx0/2~^An accidental hero: Brian; Chasing off coyotes@yt:yOrdRpbxhJI/2~Chris proves to be .*Brian still rescues; Singing at a party@yt:vaReqSQQvYk/2~keeps her guests by making Brian sing
Weddings that never happened|.|Meg and Bruce@clip:7VxTTRZoKHC4Fi0P33~led him to propose to Meg; Stewie and Rupert@yt:EHYObMGKYVk/2~^Rupert: He and Stewie get engaged; Lois and Tom Tucker@yt:VIiBjF5jf60/2~^Tom Tucker was Carter's choice; Brian and Rita@ep:8x4~She called off the engagement
Who or what Peter has fought|.|Vladimir Putin@clip:3osBLfwEI4YWzzJaow~leads Peter to box Vladimir Putin; The Giant Chicken@clip:3o6Ztk40j40PSgCyf6~^Ernie the Giant Chicken: Peter's archenemy; A karate opponent@clip:tIFfjVkGs9TfjwLoIV~^Socks-on karate; Santa Claus@yt:7OIXknGTux8/2~^The war of pranks

Surprising couples|.|Meg and Bruce@clip:CpQzkt47QB1XSh2Osx~^Meg's Wedding: Meg gets engaged; Lois and Bonnie@ep:23x14~^The news about Lois and Bonnie; Carter and Tricia?3@ep:15x8~^Carter Pewterschmidt: He dates Tricia; Chris and Taylor Swift@ep:15x5~^Pop stars: Taylor Swift goes to homecoming
Somebody traveled to track them down|.|Tom Selleck@yt:GPPCqvUHkfE/2~^A 'Stache from the Past: A Tom; Santa@ep:9x7~^Santa Claus: Stewie went to the North Pole; The man who shot Joe@ep:11x5~^Joe's Revenge: Bobby; Rupert's family@yt:r07xcWrVp3E/2~^China Doll: Learning
What Carter has been through|.|A coma@ep:8x9~^Business Guy: A belated; A divorce fight@yt:E3QFwSLFCk8/2~^Welcome Back, Carter: Peter; A retirement village@yt:CXgV-EFBdsk/2~^Grumpy Old Man: After Carter; A shooting accident@ep:17x5~^Regarding Carter: Carter gives
Stewie was terrified of it|.|The mall Santa?2@yt:rNXI8pThfZY/2~^Christmas Is Coming: Meg becomes; The shower@yt:oJRUkSTy6K8/2~^Old World Harm: Peter and Lois vacation; Death@ep:12x12~^Mom's the Word: After; A robot album cover@ep:10x16~^Killer Queen: Chris's victory

Other versions of Stewie|.|Muscle-bound@yt:qH7vDbTZ5gY/2~^Stew-Roids: After; Rich and old@clip:JQudNcpwtvyBCyjdXD~^Weenie and the Butt: They; From Boston@clip:S6yPRRHR8OPRITvR3H~^Boston Stewie's life story; Shrunken@yt:dMPjQTWV8ZI/1~^A vacuum makes
Weapons somebody in Quahog has used|.|Cat crossbow@clip:3o6ZtmgeOyQ6e29lp6~^Mayor West: He chases; Bazooka@clip:0tDgiPVG0UK1UNBgw5~^Peter hunts the gopher; Flamethrower?1@clip:M90fN81I1NyH6nwd8c~^The flag goes up in flames; Magic sword@clip:l2QEfHzkB01r9wOfC~^ThunderCats: Peter goes
They have been Peter's boss|.|Mr. Weed@jonathan-weed~^Mr. Weed: He owns; Angela~^Angela: Peter's boss; Jerome~^Edgar the Bull: Peter brought; Carter~^Carter enjoys being
Shows put on in Quahog|.|Ballet recital@clip:42vkviMEAmN4EdZWsU~^Meg's ballet recital; Hamlet@yt:75nEr-akZwA/1~^"Whaaa."; School play@yt:MDMGF36Lupk/2~^Shakespeare: Stewie directs; To Kill a Mockingbird@yt:DHUUVJRg56s/1~^The Quahog Playhouse: The triple

Peter went to great lengths to skip it|.|Thanksgiving dinner@yt:uJrUnrTwH8E/2~^Shanksgiving: To dodge; A hospital bill@ep:2x6~^Death Is a Bitch: Peter fakes; His anniversary@ep:3x6~^Death Lives: Peter ditches; His chores@yt:jp2oXE3h8rk/2~^Happy Holo-ween: Peter makes
Stewie could not get enough of it|.|Tanning@clip:3o6Zt9jaIlgVHWUZ1e~^The Tan Aquatic with Steve Zissou: A tan; Internet memes@yt:-XkNayRuVlg/2~^Man-Fest Destiny: Searching; Hide-and-seek?1@yt:MM-i3kUideA/2~^The Stewaway: A hide; Jolly Farm@ep:3x20~^Road to Europe: Obsessed
Married, but not for long|.|Lois and Brian@ep:4x12~^Brian and Lois were briefly married; Chris and Loka@ep:4x13~^Loka: Chris's accidental; Stewie and Olivia@ep:5x7~^Chick Cancer: Stewie; Peter and a movie star@ep:5x18~^Meet the Quagmires: Death
It turned up in the Griffins' yard|.|A gopher@clip:0tDgiPVG0UK1UNBgw5~^Caddyshack: Peter kills the gopher; An old skull@ep:4x26~^Petergeist: Building; A forgotten pool@ep:20x17~^A swimming pool nobody noticed; A stolen circus@ep:1x3~^Chitty Chitty Death Bang: After

Stars of the kennel|.|Jasper; Vinny; New Brian@yt:33M6UpNkKxM/2~^New Brian: ; Ellie@clip:3o751S2F0RAuSS0qHe~^Ellie: Show dog
A horse is in on it|.|Couch gamers@clip:QeMpydcSsZkjjxEx2x~^The horses are gaming; Horse-headed actor@clip:QUGTcKYNnzeN1vew3D~^Peter as BoJack; Joe's borrowed legs?4@ep:14x2~as a pair of legs for Joe; Peter's bargain buy@yt:T-7tqcLup08/2~He came home with a horse
Toys|.|Mini Range Rover@clip:W5ztuQgWDi5W734BcI~^The anniversary car is a toy; Magic 8-Ball@yt:BrvOFxNthms/1~^Magic 8-Ball; G.I. Joe@yt:oz3Hu4MQpjU/1~finds a G.I. Joe figure; Talking panda@yt:WZiTUr6-ZNQ/2~It was the toy that every child
Peter had trouble with this body part|.|Knee@yt:LTE_2Cmx79A/2~^Peter's hurt knee; Arms@clip:TATCP3a1diYKm1LPH1~^Magicians: A magician's; Kidney@ep:9x8~One of his kidneys; Hair@clip:3gS1Vor9pVRn5b7cZB~^White hair from a ghost hunt

Peter got jealous of them|.|Wild West~^Wild Wild West: Lois backs; Jerome~^Jerome Is the New Black: With; Opie~^Opie: He beat Peter for Employee; Joe?4~^A Hero Sits Next Door: Peter needs
Lois was in charge of it|.|A theater group@ep:2x7~^The King Is Dead: Lois; A walking club@yt:ehT-9bf5IMs/2~^One Foot in Front of the Mother: Chris; Moms who edit books@yt:Q5m0cZx5jwE/2~^Karenheit 451: Lois leads; The city of Quahog?1@yt:Rm3d43HLyTI/2~^It Takes a Village Idiot, and I Married One: A polluted
Peter got hooked on it|.|Energy drinks@ep:9x8~^Red Bull: Peter tries; Cigarettes@ep:12x15~^Secondhand Spoke: Hired; Yacht rock@yt:YHoDGCn5IH8/2~^The Yacht Rock Cruise: Dr. Hartman tells; Party buses@clip:4H1INmsOHc7Yvfk46n~^The first party bus
The guys played at being this|.|Detectives@ep:13x11~^Peter's detective agency: Peter and the guys; War veterans@yt:FprrWfKKM4o/2~^Veteran Guy: Peter; Mobsters@clip:ED57qQRJ97BQ8a5uzs~^La Famiglia Guy: Asked; Trainee cops@ep:5x8~^Barely Legal: Brian takes

Dads in Quahog|.|Joe~his son Kevin; Mort?4~saved it for Neil's birthday; Tom Tucker~the mother of his son Jake; Carter~committed his son Patrick
Who Brian has played|.|Chewbacca@ep:6x1~^Brian Griffin: As Chewbacca; Dr. Watson@clip:8clNKf9J56SB11cg7u~Brian as Dr. Watson; Jay Gatsby@yt:N9FERS73ERg/2~^Brian as Gatsby; Santa Claus@clip:H7ArEO5hvMvRRD3Emv~^Brian's Santa plan
It caught fire|.|Jerome's house@jerome~Peter burns down Jerome's house; The Griffin house@clip:M90fN81I1NyH6nwd8c~Stewie burns down the house over a medal; Goldman's Pharmacy@yt:PwT4QI_AJAI/1~He has his own store burned down; Preston's cabin@yt:ivREWphuHK0/1~takes part of the cabin with it
They have been kidnapped|.|The Pope@ep:2x2~Peter takes the Pope; Lois@lois~kidnap Lois; Rupert@rupert~somebody has taken Rupert; Brian@brian~Stewie holds Brian

Relatives who showed up out of the blue|.|Peter's real father@ep:5x10~^Mickey McFinnigan: Peter's biological; Lois's brother@patrick-pewterschmidt~^Patrick Pewterschmidt: Lois was thrilled; Stewie's half brother@bertram~^Bertram: Stewie's half brother; Peter's tiny twin@ep:12x2~^Chip Griffin: Peter's long-lost
They got stolen|.|Joe's giant pumpkin@yt:ANwiypCCuJc/2~^A pumpkin heist; A movie sequel@ep:4x1~^North by North Quahog: On a second; An old couch@ep:14x9~^The stolen couch; Pumpkin spice?4@yt:Mgp0jZafoc4/2~^The Griffins sell food: Lois and Meg run
There was a funeral for them|.|Horace~^Brian left in the car: Stewie is shocked; Meg@clip:Lp9lbVINXHy1yR24zd~^Funeral holograms; A parrot@yt:ehC4qphk8sM/2~^Funerals: Chris reads a poem; A baby squirrel@clip:lA38Dsk7FeAOdGkq9h~^Funerals: Chris and Stewie bury
The Griffins opened a food business with it|.|A truck full of snacks@yt:v71uyayrt1s/2~^The Griffins sell food: Peter opens a food truck; Cookies made of tears@ep:22x8~^The Griffins sell food: Meg's cookies; Free Italian dinners@yt:lFMgNRPoY6s/2~^Free meals sink the restaurant; Toy oven pizza@ep:23x6~^The Griffins sell food: Stewie and Chris make pizza

Took the place of a Griffin|.|Vinny~^Vinny: The Griffins bought him; New Brian@yt:33M6UpNkKxM/2~^New Brian: Peter brought; A barrel in a hat@clip:eJElHdo9noLYnkqfY9~^A barrel in a Meg hat; A piano student@yt:x8Xf4Pk-J7o/2~^Alana Fitzgerald: Piano student who stole
Peter lost it for a while|.|His hearing@ep:15x12~^Peter's Def Jam: A failed; His memory@ep:8x10~^Big Man on Hippocampus: A fight; His eyesight@ep:4x3~^Blind Ambition: Quagmire; His bones@ep:3x21~^Family Guy Viewer Mail #1: Three
It made somebody act loopy|.|Weed gummies@yt:nPiCM5u-72A/2~^Candy that was not candy; Mushrooms@yt:1fjawd7uF4U/2~^Brian's habits: Brian takes mushrooms; Licking a toad@ep:2x14~^Frogs and toads: Toad licking; Cough medicine@ep:13x3~^Arthur: Stewie puts on
A Griffin tried living there|.|An IKEA showroom@yt:3Kc13CX5ZyU/2~^IKEA: Stewie goes to the store; Carter's mansion@yt:Y2xMPLuPSYE/2~^Peterschmidt Manor: Peter floods; A hip apartment@yt:cctD65aXin4/2~^Young Parent Trap: Mistaken; A retirement village?1@yt:FS7vlk1Qs5Q/2~^Old World Harm: Peter and Lois vacation

It ended up in court|.|A dog picture book@clip:l43Jyhk5IhDeTgdyW9~^See you in court: Brian sues Stewie; A lawn sprinkler@yt:BcK-becbNEc/2~^See you in court: Peter sues his neighbor; A rare G.I. Joe@yt:oz3Hu4MQpjU/2~^See you in court: The guys sue; A school news story@ep:2x19~^See you in court: Luke Perry sues
A Griffin had a real gift for it|.|Speed walking@yt:m-Xi2iUHg0g/2~^One Foot in Front of the Mother: Chris; Stand-up comedy@yt:2bbyjlmK1M4/2~^Lois C.K.: Lois becomes; Bowling@clip:jrhwfLE0j9bI675mmc~^Bowling: Meg turns out; Solving crimes?1@ep:15x15~^Cop and a Half-wit: Peter
Kidnapped on the show|.|The Pope@ep:2x2~^The Pope: Peter kidnapped; Meg@yt:zPHlrnBdDnY/2~^Kidnappings: Meg is taken; Quagmire@ep:12x3~^Kidnappings: Quagmire is held; Lois@ep:4x10~^Kidnappings: Peter and Carter take
It blew up|.|A farmhouse@ep:11x20~^The farmhouse explodes; A bridge@ep:11x15~^Peter blows up the bridge; A brand-new car@ep:2x16~^The warning comes late; A house full of gas@clip:jPMXMZrhNxOK59b5rp~^Stewie saw it coming
`;
// Every fact in the data files as { name, text, ep }, so a card can show why it belongs. The site passes what it has already read; the check script reads the files.
const puzzleFacts = ({ characters, spots, gags, cutaways, notes, lore, episodes, summaries, references, guides, canon }) => {
  const out = [], add = (name, text, ep = '') => out.push({ name, text, ep: ep.split(',')[0], hay: name + ': ' + text }), lines = s => (s || '').trim().split('\n').filter(Boolean);
  const codes = []; for (const e of episodes) { const c = e[0] + 'x' + e[1]; codes.push(codes.includes(c) ? c + 'b' : c); } const title = new Map(episodes.map((e, i) => [codes[i], e[2]])); let at = '';
  for (const l of lines(characters)) { const x = l.slice(2).split('|'); if (l[0] === '#') { at = x[1]; add(at, x[3] + '.', x[5]); if (x[4]) add(at, `Voiced by ${x[4]}.`, x[5]); if (x[5]) add(at, `First seen in ${x[5]}.`, x[5]); if (x[2] !== at) add(at, `Full name: ${x[2]}.`, x[5]); } else if (l[0] === '-') add(at, x[0], x[1]); else add(at, l.slice(2)); }
  for (const l of lines(spots)) { const x = l.slice(2).split('|'); if (l[0] === '#') { at = x[1]; add(at, `${x[2]}, ${x[3]}.`.replace('..', '.'), x[4]); } else if (l[0] === '-') add(at, x[0], x[1]); else if (l[0] === '>') add(at, l.slice(2)); }
  for (const l of lines(gags)) { const x = l.replace(/^# /, '').split('|'); if (l[0] === '#') { at = x[0]; add(at, x[2]); } else add(at, x[1] + '.', x[0]); }
  for (const l of lines(references)) { const x = l.split('|'); if (x[3] === 'title') add(title.get(x[0] + 'x' + x[1]), `The title plays on "${x[4]}" (${x[2]}).`, x[0] + 'x' + x[1]); else add(x[4], x[5], x[0] + 'x' + x[1]); }
  for (const g of (guides || '').trim().split('\n# ')) { const [h, l] = g.split('\n'); if (l) for (const c of l.split(',')) add(title.get(c.trim()) || '', `On our list "${h.split('|')[1]}."`, c.trim()); }
  lines(summaries).forEach((l, i) => add(episodes[i][2], l.split('|')[0], codes[i]));
  for (const l of lines(cutaways)) { const x = l.split('|'); add(x[2], `${x[4]} (A cutaway${x[3] ? ` set up by ${x[3]}` : ''}.)`, x[0] + 'x' + x[1]); }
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
      const [, name, also, trap, pic, why] = c.trim().match(/^(.*?)(\^\d+)?(\?\d+)?(@[^~]*)?(~.*)?$/), full = gap && name.replace('___', gap), whole = `(^|[^\\p{L}\\p{N}])${safe(name)}(?![\\p{L}\\p{N}])`;
      return { n, g, name, full, also: also ? [...also.slice(1)].map(x => x - 1) : [], trap: trap ? trap.slice(1) - 1 : -1, pic: pic ? pic.slice(1) : null, why: why && re(why.slice(1)), is: gap ? new RegExp(`^${safe(full)}:`) : new RegExp(whole, 'iu'), key: re(key) };
    }) };
  }));
};
// The picture on a card, or null. who(name) finds a character's slug, and spot(slug) finds a place.
const puzzlePic = (c, { pics, byCode, who, spot }) => {
  const [, kind, id] = (c.pic || '').match(/^(photo|place|ep|clip|yt):(.+)$/) || [];
  if (kind === 'photo') return pics.ref(id); if (kind === 'place') return spot(id) && pics.place(spot(id)); if (kind === 'ep') return pics.scene(byCode(id));
  if (kind === 'clip') return pics.clip(['', id, c.name]); if (kind === 'yt') { const [v, n] = id.split('/'); return { src: `https://i.ytimg.com/vi/${v}/hq${n || 'default'}.jpg`, alt: c.name, x: 50, y: 50, z: 1.12 }; }
  if (c.pic === '-' || c.full) return null; const s = c.pic || who(c.name); return s && pics.who(s) || (c.pic ? null : pics.ref(c.name));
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

