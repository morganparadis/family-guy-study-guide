// The "Sort it out" puzzles, all written for this site. A blank line starts a new puzzle: four groups of four, and only one way to sort them.
// Each line is a group: what the four have in common | words that prove it in our own data files ("/" means "or") | card; card; card; card
// After a card's name: ^2 it really fits group 2 as well, ?2 it only looks like it fits group 2, @slug whose picture to use (@- for none), ~words proof for just this card.
// A picture can also be @photo:a name in data/refpics.js, @place:a slug in data/spots.js, @ep:5x3 (a scene from that episode), @clip:a GIPHY id, or @yt:a video id/1 to 3 (a frame of it).
// With no @, a card looks for a character by that name, then a photo of that thing.
// A card with ___ is an episode title with something missing, and the group's label starts with the missing part in quotation marks.
// The first 204 are retired (puzzles.js says why). From 205 on, every card needs a picture, every puzzle mixes kinds of things, and only names a regular viewer knows may be on a card. Check them with: node scripts/check-puzzles.mjs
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

