// The Lists: what fans look up, one list at a time, in our own words. Each row was checked against the story of its episode.
// # id|title|introduction|other words people search for|related pages (list:id, gag:address, arc:id, canon:id, page:address)
// season|episode|name|what happened
const LISTS_RAW = String.raw`
# peter-jobs|Every job Peter Griffin has had|Peter has worked at a toy factory, on a fishing boat, and at a brewery, with a long trail of side jobs in between. Here is where he worked and how it went.|peter's jobs peter griffin job career work employment list|list:clubs,list:businesses,list:bands,gag:peter-gets-a-new-job,arc:peter-jobs,canon:jobs
1|1|Toy factory safety inspector|Peter sleeps through his shift, dangerous toys get past him, and Mr. Weed fires him. By the end of the episode, he has the job back.
1|4|Basement bar owner|Stuck at home under house arrest, he builds a bar downstairs, and the whole neighborhood moves in.
2|18|President of Petoria|He declares his house a country and gives himself the top job.
3|3|President of the toy company|A cigarette company buys the factory and promotes Peter so that he will stop objecting.
3|9|Renaissance fair jouster|He finally gets to face the Black Knight, his hero from childhood.
3|10|Fisherman|He borrows $50,000 for a boat and sails off after a killer fish that turns out to be a robot.
3|12|Small-town lawman|While the FBI hides the family down South, Peter and Brian become the local law.
4|13|Brewery worker|He is so keen on the free beer that he is demoted on the spot, to a post under Opie.
4|20|Football player|The New England Patriots love how he blocks and hate how he celebrates, so he ends up on a team in London.
4|24|Novelist|His steamy books are a hit around town, with Betty White reading the audio versions.
4|28|TV ranter|Channel 5 gives him a segment just for listing the things that annoy him.
5|8|Police trainee|He joins up with Cleveland and Quagmire and finds out that police work is mostly sitting around.
5|14|Restaurant owner|He opens a place with Lois, then starts turning away guests who do not look cool enough.
5|16|Back scratcher salesman|He works the crowd at the ballpark to help pay for a private school.
7|8|Medical test subject|Deep in debt over a horse, he lets doctors try things on him for money.
7|10|Cartoon creator|Fox offers him full control of his duck cartoon, and he walks out over the shape of a nose.
8|9|Head of Pewterschmidt Industries|He takes over Carter's company and gives it back only after a good scare.
8|12|Psychic|One fake reading in the park goes so well that he believes in his own powers.
8|14|Celebrity photographer|He chases famous faces until Ollie Williams smashes his camera.
10|13|Hollywood agent|He signs Tom Tucker, then drops him for a bigger star, James Woods.
10|18|Children's TV host|Petey's Funhouse stars Peter and a scolding puppet that looks a lot like Lois.
11|20|Farmer|He sells the house online and buys a farm, which does not pay.
12|7|Folk singer|He and Quagmire tour the country until one dropped guitar pick ends the act.
12|9|Forklift driver|Angela trusts him with the brewery's forklift, and a beached whale pays the price.
12|15|Face of a campaign against smoking|He looks so bad after a few weeks of cigarettes that he becomes famous for it.
13|1|Newspaper cartoonist|His comic strip makes so many people angry that the family has to leave town.
13|2|Stand-in author|Joe wrote the children's book, but Peter reads it better, so he takes the bows.
13|3|Cookie shop owner|He opens Peter's Wife's Cookies with Lois's recipe and a loan from Cookie Monster.
13|11|Private detective|He and the guys open an agency, and their hidden camera catches Chris.
14|1|TV cook|Quagmire fires him from one cooking show, so he gets his own.
15|3|Quagmire's manager|Peter takes a cut when his neighbor starts dancing for money.
15|5|Ride driver|A stranger mistakes Brian's Prius for a hired car, and Peter goes along with it.
15|9|Mall Santa|He learns that people forgive anything in a red suit, until the real Santa arrives.
15|12|DJ|He drops his friends to go solo, then loses his hearing in the middle of the big show.
15|16|Food truck owner|Lois tells him to quit or get out, so he moves into the truck.
15|18|School principal|He takes over for Shepherd, mostly because Lois told him not to.
16|15|Bar manager|Jerome leaves him the Clam for a month, and Peter adds a live bull.
16|18|Millennial expert|He walks through a cloud of vape smoke and comes out ready to explain young people.
17|9|Brewery mascot|The new owners find him drinking in the restroom and make him the face of Pawtucket Patriot.
17|10|News anchor|His hair turns white from fright, and Tom Tucker decides that it belongs on the news.
17|11|White House press secretary|His gift for making things up gets the whole family moved to Washington.
17|12|Massage parlor worker|He takes the job so that he can buy Lois a comb.
18|14|Baseball manager|He runs Carter's minor-league team and trades his own daughter to another show.
19|5|Pretend mob boss|He acts like a man from the movies, and everybody is too scared to question it.
19|10|Volunteer nurse|With a flu outbreak in town, he helps at the hospital and saves his worst enemy.
20|7|Hotel keeper|He rents out Carter's mansion while the owner is away.
21|18|Night watchman|He guards the brewery by opening a secret bar inside it.
22|2|Grocery clerk|He picks the one store where Lois goes to be alone.
22|8|Talk show host|He and the guys film their chats at a bar table until fame goes to their heads.
22|14|Movie star|He coaches Brad Pitt on being heavy, and does it so well that he ends up with the part.
23|3|Brewery tour guide|One of his visitors is Brett Kavanaugh, and by morning Peter is wearing the judge's robe.
# stewie-inventions|All of Stewie's inventions and gadgets|Stewie cannot reach the kitchen counter, but he can build a time machine. These are the devices, robots, and bad ideas that we can place in an episode.|stewie's inventions machines gadgets weapons devices stewie griffin invention list|list:time-travel,list:rupert,gag:time-machine,gag:robots,arc:time-machine,arc:gadgets
1|1|Mind control device|Lois takes it away at dinner, and it later saves Peter from jail when Stewie points it at the judge.
1|2|Weather machine|He steals the family's satellite dish to wipe out broccoli and nearly drowns Quahog instead.
1|4|Time machine|The very first one, built so that he can skip the pain of teething.
2|19|Body control device|Tired of being small, he drives Chris around like a rental car.
3|2|TV hypnosis device|He gets onto a show about funny children so that he can hypnotize everybody watching.
3|11|Shrinking ship|He flies it into Peter's body, meets Bertram, and finds that they have a lot in common.
6|5|Simulator|He runs a test of killing Lois and ruling the world, and learns that he is not ready.
7|3|Time machine with a return pad|Mort takes it for a portable toilet and lands in Warsaw in 1939.
7|11|Transporter|He beams the whole cast of The Next Generation into his bedroom.
8|1|Multiverse remote|One button takes him and Brian from one version of Quahog to the next.
8|6|Clones|He makes a helper for himself and one for Brian, and both of them melt.
9|12|Evil machine|It is supposed to bring back his mean streak, and it makes a second Stewie who is nothing but mean.
9|16|Overloaded return pad|He blows it up to get home from outside of time, and that turns out to be the Big Bang.
10|17|Friendship simulation|He plugs the guys into it to find out whether Peter and Brian were always meant to be friends.
11|21|Teleporter|It is meant to beat flying to Las Vegas.
12|21|Rebuilt time machine|He uses it to go back three years and break up his own parents.
13|12|Pregnancy machine|He loads it with Brian's DNA because he thinks a baby will bring them closer.
14|3|Lyle, the robot friend|Lyle gets so clever that he finds Stewie dull and builds better friends of his own.
14|15|Dream machine|Brian rides it into Stewie's nightmare to fight the monster there.
16|17|Body swapper|He takes over Brian's body to fix his life, and soon nobody is in the right one.
17|3|Armed drone|It is aimed at Lois until a boy named Hudson says hello.
17|4|Shrink ray|He uses it to teach Brian a lesson and ends up tiny himself.
17|17|Super Big Wheel|Old laptops and margarita machines give it enough power to tow an island home.
18|15|DNA machine|He wants to protect his mind from growing up and turns himself into an ordinary baby.
19|13|Killer robot Peter|He only draws the plans, but the finished robot comes back from the future to get him.
23|0|Life machine|It brings Rupert to life, and the bear is not as sweet as he looks.
# brian-girlfriends|Everyone Brian has dated|Brian falls in love quickly and out of it even faster. This list covers the partners, the crushes, and the ones who got away, as far as we can show.|brian's girlfriends brian griffin dated dating relationships ex girlfriend love interests|list:brian-writing,canon:marriages,gag:jillian,gag:brian-the-dad,arc:brian-love
3|13|Seabreeze|He runs off with Carter's prize greyhound, sure that her puppies are his. They look like Ted Turner.
3|17|Pearl|He starts out running errands for her and ends up sharing a whole married life in virtual reality.
4|7|Brooke|She gives him the last rose on a dating show and leaves when the cameras stop.
4|11|Shauna|She makes him choose between her and Peter, and he chooses Peter.
4|12|Lois|With Peter thought dead, the two of them marry. He steps aside when Peter comes home.
5|5|Jillian|She is sweet and not very bright, and Stewie never lets him forget it.
6|11|Tracy|He visits an old girlfriend and learns that they have a teenage son, Dylan.
7|1|Carolyn|They meet over the same book. She decides that he only wants to be friends and starts seeing Cleveland.
7|14|Lauren Conrad|She turns out to be brilliant, and he is the one who cannot keep up.
8|4|Rita|The family will not stop joking about her age, so he proposes.
8|18|Ida|They spend a night together before he learns that she is Quagmire's parent.
9|14|Cheryl Tiegs|She was Quagmire's one true love, which is a big part of the appeal.
10|11|Kate|She is blind and hates dogs, so he hides what he is. The lie bothers her more than the fur.
10|14|Miss Emily|He overlooks everything wrong with Stewie's preschool teacher until he hears about her boyfriend.
11|12|All of his exes at once|Stewie invites them over to explain why Brian is single, and they end up chasing him down the street.
13|2|Chloe|He pretends to be a runner to meet her, then becomes such a serious one that he drops her.
13|9|Cassandra|He and Stewie both fall for her and spoil it for each other.
14|8|Tori|Her husband walks in, so Brian has to play the new family dog.
14|16|Bonnie|They run away together, and washing dishes at a diner ends it.
14|18|Shelby|He says that he is a millionaire. Being broke does not bother her, but the lie does.
14|20|Padma|He falls for a voice on a help line and follows it all the way to India.
16|7|Martha|She works beside him at the crisis hotline and turns him down.
16|10|Ellie|He wins a dog show to be with her, then gets stage fright.
17|1|Jess|He marries her because she is dying, and then the doctor says that she is cured.
18|2|Ida, again|They try to be a real couple this time, until Quagmire makes her choose.
19|11|Holly|She breaks up with him but lets him stay friends with her son, Kyle.
21|9|Amber|She dumps him, so he wins her back just to do it himself. Her uncle objects.
22|15|Emma|He pretends to be a Christian for her, then takes a time machine to do something about it.
24|9|Carmen|He wears a talking necklace to hide how he sounds, and squirrels chew through the wires.
# brian-writing|Everything Brian has written|He has been working on that novel for a long time. In the meantime, he has written plays, articles, scripts, and one terrible bestseller.|brian's writing novel books plays career brian griffin author faster than the speed of love|list:brian-girlfriends,gag:brian-the-writer,arc:novel,arc:brian-jobs
3|2|A Hollywood career|He moves to Los Angeles to write movies and ends up directing an adult one.
4|15|A costume contest story|The local paper prints it, and The New Yorker likes it enough to call.
6|10|A prize essay about Lois|She is touched by it. Most of it is copied from a movie.
7|12|His novel, in print at last|Carter gets it published as part of a deal, and it does not sell one copy.
8|8|An invitation for his novel|He goes to be honored as a "special" writer and learns that the word meant something else.
8|11|A magazine article about Meg|He sets out to describe a typical teenager and ends up calling her kinder than most.
8|15|What I Learned on Jefferson Street|CBS buys his serious drama and turns it into a silly sitcom with a chimpanzee.
9|6|Wish It, Want It, Do It|He writes a self-help book in a few hours as a joke, and it becomes a giant hit.
11|10|A Passing Fancy|His play packs the Quahog Playhouse. Then famous playwrights tell him what they think of it.
12|11|Scripts for a children's show|He gets hired through his son, Dylan, and writes scenes that no child should see.
14|1|Space Shire 7|His fantasy saga comes with a 2,000-page outline before it has a story.
18|20|A book about Stewie|He loses a lawsuit over Stewie's stories and gets even by writing his own.
19|8|News for the Hog|He goes looking for a scoop about Pawtucket Pat, the hero of the brewery.
21|16|A book he publishes himself|Stewie's signed copy turns up in a free library down the street.
22|2|A true crime book with Joe|The two dig into an old case and find a storage unit full of rival reporters.
23|17|Faster Than the Speed of Love, again|The old novel sells at last, to people Brian cannot stand.
23|18|Huckleberry Finn|He hands it in as his own to keep Mark Twain's work alive, and is expelled.
# lois-jobs|Every job Lois has had|The piano lessons come and go. In between, Lois has flown, boxed, modeled, delivered the mail, and run the whole town.|lois's jobs lois griffin job career work employment|list:lois-secrets,list:peter-jobs,arc:lois-war,arc:lois-jobs
2|7|Theater director|She stages The King and I until Peter pushes her out of the director's chair.
2|15|Flight attendant|Peter wants the free flights. Lois gets hijacked and comes home on a raft.
4|10|Model|She takes up the career that her father once forbade.
5|6|Health teacher|The parents want her to say less, and she loses the job for saying more.
5|15|Church organist|She makes the whole family come to church, which Stewie ruins.
5|17|Mayor of Quahog|She beats Adam West to clean up the lake, then learns how tempting the job can be.
7|10|Fox News reporter|She chases a story about Michael Moore and Rush Limbaugh that her own network buries.
9|5|Boxer|She rises to the top in Quahog by picturing Peter's face in every fight.
11|14|Phone line worker|The job agency likes her voice. The callers do too, and one of them is Peter.
12|9|Grocery store assistant manager|She earns the money while Peter tries to run the house.
14|17|Postal worker|Cleveland helps her get in, and she finds an old letter that Peter never meant her to see.
15|17|Baseball player|She fills in for one game and plays so well that Peter is the one who gets cut.
18|10|Music teacher|She replaces a bird at Chris's school, and Connie D'Amico makes her sorry.
21|17|Food delivery driver|She signs up on Nantucket just to win an argument over a bad review.
22|11|Substitute teacher|She uses her maiden name, a disguise, and no teaching degree at all.
23|4|Stand-up comedian|As Lois C.K., she jokes about life with Peter and is offered her own special.
# lois-secrets|All of Lois's secrets|For a woman who volunteers at school, Lois has a lot to hide. These are the things that came out, and the episodes that let them out.|lois's secrets lois griffin past dark secret crimes ex boyfriends|list:lois-jobs,list:arrests,canon:pewterschmidts,arc:lois-war,arc:lois-past
3|7|A black belt|One Tae Jitsu class shows that she is far more dangerous than she looks.
3|20|A famous ex|It turns out that she once dated Gene Simmons of KISS.
4|9|A shoplifting habit|She works her way up from small things to a famous painting for the dining room.
4|17|A hidden brother|Her parents locked Patrick away and never told her that he existed.
8|2|Her family's religion|Old medical records show that her mother is Jewish, so she is as well.
8|7|A past with Jerome|Peter's new friend turns out to be her old boyfriend.
9|5|How she won in the ring|She tells Peter whose face she saw every time she threw a punch.
9|9|A college film|She tells Joyce Kinney in private about an adult movie, and Joyce tells everybody.
18|12|A killing|Peter thinks that he is dying and confesses that Lois once took a life.
19|15|The coffee shop kidnapping|She wants to be customer of the week so badly that she locks up the competition.
19|16|Where Chris came from|She lets slip that she and Peter took him from a Dutch family.
20|1|Her eyesight|She can see again, but being blind has made her famous, so she keeps quiet.
21|17|The missing shampoo|She blames everyone else for a theft that got her banned from a rental app. She did it.
22|6|An egg donation|Stewie reads her mail and finds that he has a half brother in Boston.
24|2|The latte robberies|She and Meg hold up a coffee shop because the season for pumpkin spice is too short.
# chris-jobs|Every job Chris has had|Chris is better at working than anybody expects, including his boss, who is sometimes his dad. These are the jobs, businesses, and surprising talents that we found.|chris's jobs chris griffin job career talents work paper route|list:chris-girlfriends,list:businesses,list:peter-jobs,arc:chris-talent
2|11|Artist|A New York dealer dyes his hair green and renames him Christobel.
2|21|Golf course worker|Peter signs him up to learn responsibility, then gets distracted by Cleveland Jr.
3|12|Paper boy|He takes the route to buy a present for a girl, and it leads him to a robbery.
6|2|Mini-mart clerk|He and the boss, Carl, talk about movies all day, and it costs Meg her job.
9|13|Peter's replacement|Angela likes his work so much that she gives him his father's job for good.
15|1|Quagmire's assistant|He is wonderful at keeping the visitors moving. Lois pays him $1,100 to quit.
15|2|Baseball pitcher|His arm wins him a place on the team, and Peter starts taking bets on it.
17|8|Lawn mower|Peter teaches him the trade, then leaves him to do all of the work.
19|12|Memorabilia dealer|He and Peter sell junk with invented stories, and he moves on to fake treasures.
19|17|Pool chlorine and catamaran salesman|With his parents gone, he runs a business or two on the side.
23|6|Pizza maker|He and Stewie run a backyard restaurant out of an Easy-Bake Oven.
23|7|Chiropractor|He quits Brian and Stewie's front desk to open a clinic that really helps people.
23|11|Richard Gere|Locked up in China, he answers questions as the movie star because everybody believes it.
23|12|Speed walker|An urgent need for a bathroom shows that he has a gift.
# chris-girlfriends|All of Chris's girlfriends|He is shy, sweet, and now and then married by accident. Here are the girls he has liked, dated, or built.|chris's girlfriends chris griffin girlfriend dating crush love|list:chris-jobs,list:meg-boyfriends,canon:marriages,arc:chris-love
4|13|Loka|He leads a village dance in South America and learns that it made him the husband of the chief's daughter.
4|25|Alyssa|He joins the Young Republicans because she is in it.
6|12|Anna|She likes him because he is kind. Then he takes Peter's advice.
7|13|Connie D'Amico|She dates him to help her image and falls for him for real.
8|12|Ellen|He expects her to be sweet all the time, and she is bossy. He admits that he had her all wrong.
10|13|Lindsey|She looks exactly like Lois, and only Brian and Stewie can see it.
11|22|Amanda Barrington|Her family owns a country club. Peter quits it to help Carter, and that ends the romance.
12|18|Pam|She is Jerome's daughter, and both fathers make it harder than it needs to be.
13|11|Heather, the doll|He builds her out of stolen things and treats her better than Peter treats Lois.
15|5|Taylor Swift|She says yes to homecoming. He breaks her heart on purpose so that she will have a song to write.
15|19|Isabella|He looks after her twin baby boys when she is sent back to Mexico.
19|5|A bride in Italy|His second marriage ends right away, with a car bomb.
20|18|Jennifaire|She lives in Canada, so nobody believes in her, and Peter drives him up there to check.
20|20|Heather|She plays Juliet, so he tries out for Romeo. Stewie's directing drives her away.
# meg-boyfriends|All of Meg's boyfriends|Convicts, an Amish boy, a chicken, and Tom Brady have all had a turn. This is Meg's love life, crushes included.|meg's boyfriends meg griffin boyfriend dating crush husband love|list:meg-treatment,list:meg-jobs,list:chris-girlfriends,arc:meg,arc:meg-love
1|5|Kevin Swanson|The new boy next door barely sees her, even during a hostage crisis.
3|8|Neil Goldman|She thinks that they are about to die, so she lets him kiss her. It is all on tape.
3|18|Jeff|He is a nice boy from a family of nudists, and her parents greet him the same way.
6|7|Michael|She meets the kind medical student in the hospital, and Peter spies on their date.
8|11|Luke|He is her prison pen pal, and hiding him after he escapes sends her to jail too.
8|13|Anthony|He is so normal that nobody can believe it.
9|12|Joe Swanson|She takes one friendly chat in the car far too seriously.
10|7|Eli|An Amish boy makes a week without electricity worth it.
10|20|A prince in Paris|Her kidnapping ends on a yacht with a charming man who wants to marry her.
11|7|Kent|She thinks that it is a date. He is gay and likes her brother.
11|12|Her kidney thief|He steals a kidney from her on their date, falls for her, and gives it back.
12|5|Mario|She dates an Italian who comes back for her and carries her off through a video game.
13|15|Neil, again|He finally gets his date, and guilt over using Chris sends him running.
17|6|Kevin, again|She turns him down this time and feels wonderful about it.
18|1|Chad|Their cruise romance is cut short by a giant wave.
19|6|Bruce|He proposes, and she says yes before either of them has thought it through.
20|15|Seymour|They rob one place after another as a couple, though the whole thing turns out to be a game.
21|19|Ivan|He hacked Brian's account from Russia, and she stays there to be with him.
23|5|Nugget|She meets him on a dating show. He is a real chicken, and his father is Ernie.
24|4|Tom Brady|He wants her football brain. She gets him to propose at the Super Bowl.
# meg-treatment|The worst things the family has done to Meg|There are plenty more where these came from. We kept to the times when an episode shows exactly what happened to her.|meg's worst treatment mean to meg shut up meg abused bullied why does everyone hate meg|list:meg-boyfriends,list:meg-jobs,arc:meg,gag:shut-up-meg
1|2|She takes the blame for the cable|Peter wrecks the town's TV signal and promises her a car if she says that she did it.
2|12|They let TV replace her|She walks out on the family's reality show, and it hires a prettier Meg.
2|19|Peter swaps her article|She writes a real story about the mayor, and Peter puts his own in its place.
4|8|Peter trades her to the Goldmans|She is the payment for a $34,000 pharmacy bill.
4|26|She sleeps on the doorstep|The family gets the house back, and she is left outside instead of the haunted TV.
4|27|They stuff her in an air vent|She is sent to get help, and Peter calls to her over the loudspeaker so that the burglars hear.
5|3|Peter leaves her at the rink|He is there to pick her up, has a lovely time skating, and goes home alone.
5|10|She gets a little kid's party|Nobody remembers that she is turning 17, so there is a clown, and the clown is Peter.
6|7|Peter sends her into a flood|He wants a beer from the kitchen, which is underwater, and she ends up in a coma.
10|2|She finally tells them off|She goes around the room one by one, then takes it back because the family falls apart without a target.
12|4|Nobody will help with a bully|Mike Pulaski promises to beat her up on Friday, and even her friends step away.
18|14|Peter trades her to American Dad!|As a baseball manager, he sends his own daughter to another show.
18|18|Hardly anyone goes to her funeral|The news says that she is dead, and the town takes it very well.
18|19|They push her over|The slowest one has to pay for dinner, so the family makes sure that it is her.
21|14|Peter insults her for sport|She plays basketball best when he yells at her, so he comes to every game.
22|8|They sell her tears|Her brothers and Brian find out that sad cookies taste best and work to keep her crying.
# meg-jobs|All of Meg's jobs and hidden talents|She is an Olympic athlete, a gifted undertaker, and a natural on the saxophone, and nobody at home has noticed.|meg's jobs meg griffin job career talents skills|list:meg-treatment,list:meg-boyfriends,list:chris-jobs,arc:meg-fame
2|5|Pancake waitress|She claims that Stewie is her baby to get bigger tips, and child services takes him.
2|11|Bird caller|Peter gives up on Chris and takes her act to the park.
3|8|Channel 5 intern|She wants to be near Tom Tucker and gets Neil Goldman instead.
4|23|Mayor West's intern|Her boss is kind to her, and Brian tries to ruin him anyway.
5|3|Superstore boss|She is put in charge of Peter and quits rather than fire him.
6|2|Mini-mart clerk|She gets Chris hired and watches him take her promotion.
10|18|Hospital intern|She knows as much medicine as Dr. Hartman and saves Peter from a mauling.
11|19|Undertaker's helper|She walks in on an embalming and does not blink, so she gets a job offer.
13|1|Saxophone player|Lisa Simpson finds the talent and wishes that she had not.
13|13|Airport security guard|She fights off a jealous coworker with a homemade flamethrower.
15|16|Roller derby skater|The coach spots her at a birthday party and signs her up.
17|7|Olympic biathlete|She makes the United States team, then uses the skis and rifle to rescue her father.
17|19|Internet star|She is Refrigerator Meg, who eats whatever is in there on camera.
21|14|Basketball star|She gets noticed by shoving her way to the best slice in the lunch line.
22|13|Lifeguard|She saves Stewie at a marine park and finally has a job where nobody insults her.
23|7|Pitching coach|She has two days to fix a lifetime of Peter's bad throwing.
24|4|Tom Brady's football expert|She sells chowder at the stadium and knows the game better than he does.
# quagmire-family|Quagmire's family, wives, and great loves|He says that he is not the settling type. The record shows a few weddings, at least two daughters, and one giraffe.|quagmire's family wives wife marriages daughter sister parent glenn quagmire children relationships|gag:quagmires-cats,canon:marriages,canon:neighbors,arc:quagmire-family,gag:quagmires-kids
4|21|Joan, his first wife on the show|He proposes to the Griffins' maid in a hurry and soon wants out. She dies when she grabs Death's arm.
8|6|Anna Lee, his daughter|She is left in a basket on his doorstep, and he finds her a new home.
8|18|Ida, his parent|She comes to Quahog for surgery and tells him that she is a transgender woman.
9|14|Cheryl Tiegs, the one he lost|She is the only woman he truly loved, and Brian dates her in front of him.
10|3|Brenda, his sister|She is trapped with a cruel boyfriend, Jeff, until her brother stops him for good.
10|21|A giraffe|Quahog has no laws for a while, so he marries one.
11|11|Charmese|He wakes up married to her. She lets him go because he was kinder than most.
12|3|Sonja|She fixes his computer, then beats him and locks him in a trunk.
13|10|Crystal, his mother|She had a wild past and is now deeply religious, which he finds harder to forgive.
14|7|Lois|His phone calls Peter by accident while he is saying that he loves her.
14|10|Sujin|They starred together in a South Korean soap opera, and she still has his cat.
17|15|Courtney, another daughter|She says "Giggity" at a prom, and a DNA kit does the rest.
18|2|Ida, and Brian|He makes his parent choose between them, and she picks her son.
20|3|Carrie|He pretends to love dogs for her, right up to the engagement ring.
21|19|Stephanie|Lois is sure that his new girlfriend is her old school bully.
23|9|Elle Hitler|He keeps her name a secret for a very good reason.
# mayor-west|Mayor West's strangest decrees|Adam West ran Quahog on instinct, and his cousin Wild West took over from there. These are the orders, bans, and spending sprees that we can point to.|mayor west decrees laws adam west wild west mayor funniest moments quahog law ban|gag:mayor-west,canon:quahog,gag:mayor-wild-west,arc:west
2|18|The map with no Griffins|He shows Peter that the house is not on it, and Petoria is born.
2|19|The hunt for the water thief|He spends town money to find out who keeps taking the water that goes down his drain.
4|21|A coffin sealed in cement|He orders it for Quagmire, who is not dead.
4|25|A gold statue of a cereal frog|He pays for it with public money, then proposes a ban on gay marriage so that people will talk about that.
5|6|The cat crossbow|He goes after a pizza man with a weapon that fires cats.
5|8|Quahog's police, sent to Colombia|He sees Romancing the Stone and sends almost everyone to rescue a woman who is not real.
5|17|Oil in the lake, oil in the hair|He lets a company dump waste in return for hair oil. It costs him the job, for a while.
5|17|Making himself mayor again|He simply says that he is back. A few people object, and he shoots them.
7|12|Legal marijuana|A big musical number wins him over, and the town does very well until Carter steps in.
9|15|Ringing every doorbell|He plans to try each one in the city, and one of them leads him to his wife, Carol.
10|21|No government at all|Peter asks him over the phone to shut the whole thing down, and he agrees.
13|14|Peter's key to the city|He hands it over for an accidental rescue, and Joe takes it badly.
14|14|A drinking age of 50|He raises it after Peter floods the library, and lowers it when Carol comes to the door with some wine.
20|10|Christmas is canceled|Wild West calls it off when his carved baby Jesus is damaged.
20|19|The bear test|Wild West invites the guys to his ranch and attacks them in a bear suit to build them up.
23|6|Keys for two heroes|Wild West honors Brian and Quagmire for landing a plane.
24|12|A sentence for Brian|Wild West punishes him for attacking a kitten by calling him a bad boy six times.
# deaths|Everyone who died on Family Guy, for good|Death is not always final in Quahog, so this list is for characters who stayed gone, apart from ghosts, dreams, and flashbacks. It leaves out the hundreds of strangers.|family guy deaths characters who died who dies dead killed list death|list:came-back,canon:deaths-stuck,canon:deaths-undone,gag:funerals
2|1|Marguerite Pewterschmidt|Lois's great-aunt drops dead on the front step and leaves her a mansion.
2|16|Big Fat Paulie|He is about to call off a hit on Lois when rivals get to him first.
3|9|Mr. Weed|Peter's boss at the toy factory chokes on a roll that flew out of Brian's mouth.
3|17|Pearl|Brian gives her one day outdoors and a lifetime in virtual reality before she goes.
4|21|Joan|Quagmire's wife grabs Death by the arm, and one touch is enough.
5|10|Francis Griffin|Peter falls down the stairs on a unicycle and lands on him. His last words are an insult.
7|5|New Brian|Stewie finds out what he did to Rupert and puts him out with the trash.
9|1|Diane Simmons|She kills five people at a dinner party, and Stewie stops her from a distance.
9|1|Derek|Jillian's husband climbs up to call for help and is beaten with a Golden Globe.
9|1|Muriel Goldman|She is a suspect in the mansion murders until she becomes a victim.
9|16|Bertram|He goes back to Renaissance Italy to erase Stewie, who shoots him with a crossbow.
10|3|Jeff|Brenda's cruel boyfriend tries to kill Quagmire, who gets to him first with Peter's car.
11|5|Bobby Briggs|The man who put Joe in a wheelchair runs out of places to hide.
11|19|Horace|The owner of the Clam pitches to Jerome in a softball game, and the ball comes straight back.
12|12|Thelma Griffin|Peter goes looking for a new mother before the flowers have wilted.
17|2|Jess|She outlives her cancer and a bad marriage, and then dies during a commercial break.
17|9|Angela|Peter gives the eulogy for the boss he drove crazy for years. She swam too soon after eating.
17|20|Mayor Adam West|The town mourns him, names the high school after him, and has to find a new mayor.
20|7|Meredith|Lois and Carter go to the funeral of Lois's childhood nanny, and Lois learns why she left.
20|12|Georgie|A pizza delivery man asks to use the bathroom, and the family has to hide him from Lois.
21|16|Gonzo|Peter's 80-year-old macaw survives everything except a piece of matzo.
# came-back|Everyone who died and came back|Brian is the famous one, but he had plenty of company. Some of them were dead, some were only thought to be, and one came back with her legs on backward.|who came back to life family guy brian comes back returns from the dead alive again|list:deaths,canon:deaths-undone,arc:brian-dies,gag:faking-a-death
2|14|Lando Griffin|Peter's cool teenage self is reported killed at Deadman's Curve. He never existed.
4|12|Peter|He is lost at sea for months and walks back in to find Lois married to Brian.
6|4|Lois|Peter is on trial for killing her when she strolls into the courtroom.
8|8|Brian|Stewie fakes the death to cheer him up, and Brian lets the family cry for a while.
9|10|Peter|He dies driving drunk, sees two bad futures, and talks Death into another try.
10|6|Kevin Swanson|He was reported killed in Iraq. He knocks on the door at Thanksgiving with a story that does not add up.
10|13|James Woods|He was stabbed at his own dinner party, but celebrities get very good doctors.
12|8|Brian|Stewie borrows a return pad from his earlier self and pushes Brian out of the way of the car.
15|1|Olivia|Stewie last saw her in a burning playhouse, and she comes back to break up his band.
16|20|Peter|God gives him one day to prove himself, he wastes it, and admitting that saves him.
18|10|Connie D'Amico|She fakes a car crash to fool the police, and Lois goes to jail for it.
18|18|Meg|The news has the wrong girl, so she goes to her own funeral.
19|5|Brian, again and again|Each family member kills him like a scene from a mob movie, and he keeps turning up.
19|10|Ernie the Giant Chicken|His heart stops, and Peter pounds on it because life would be dull without him.
20|17|Lois|She is thrown off a cliff and drops into the middle of Peter's next wedding.
23|0b|Meg|Stewie's Christmas wish puts her back together, with her legs on backward.
# time-travel|Every trip through time and to another universe|Stewie's machine does most of the driving, though Death has been known to help. Stories that the family only tells or dreams are left out unless we say so.|time travel episodes family guy time machine multiverse parallel universe past future trips every|list:stewie-inventions,arc:time-machine,canon:time-travel,gag:time-machine,arc:what-ifs
1|4|Backward through one episode|Stewie runs time in reverse to hide his plans, which also undoes a fire.
4|30|30 years into the future|He hopes to find himself ruling the world and meets a shy man who sells electronics.
5|18|1984|Death gives Peter one night of being single, and he comes home to a wife named Molly Ringwald.
7|3|Warsaw, 1939|Stewie and Brian go after Mort and have to rob a laboratory in Berlin to get back.
8|1|The multiverse|They visit one Quahog after another, including one where dogs keep people as pets.
9|16|Before the universe, then Renaissance Italy|Stewie starts the Big Bang by accident and has to save Leonardo da Vinci to protect it.
10|5|January 31, 1999|They go back for a tennis ball and end up inside the very first episode.
10|23|All of history, during a fight|Peter and the Giant Chicken land on the machine and keep on punching.
11|4|Backward through the series|Brian winds the dial the wrong way, and Stewie has to stop himself from never being born.
11|12|The 1960s|Stewie kisses a sweet little girl and then learns that she is Lois.
12|8|The day that Brian died|Stewie goes back and changes how it ends.
12|21|Three years back, then England|He sets out to break up his parents and grows up in a different family.
13|7|A history tour with Chris|They tell him that he is dreaming, and he storms off to the Titanic.
17|18|The 1950s to the Stone Age|Lois throws out everything she owns, then falls into Stewie's machine.
21|15|The Titanic, again|Lois wants to tell everyone about her dream, and a sinking ship sounds better.
22|15|Ancient Israel|Brian goes to prevent a religion and helps Jesus into stand-up comedy.
23|8|Chris's bad day at school|Fixing his most embarrassing moment ruins Meg's face, so it has to be unfixed.
23|18|A tour of the great authors|Brian brings Mark Twain home, and Twain discovers the internet.
# road-trips|Every road trip and vacation|From a casino on the way to New York to a condo with a catch in Florida, no trip the Griffins take goes the way they planned it.|road trips vacation travel road to episodes trip griffins family vacation every|gag:road-to-trips,list:time-travel,list:lost-house,arc:vacations,arc:guys-trips
1|6|New York, by way of a casino|They set out for scout headquarters, and Lois gambles away the car.
2|13|Palm Springs to Quahog|Stewie and Brian lose their tickets and stop in Austin, where Brian looks for his mother.
3|20|Europe|Stewie runs away to join a children's show in England, and Brian follows.
3|22|Las Vegas|Peter sneaks Chris off for a quick bar mitzvah.
4|13|South America|Chris joins the Peace Corps to escape a paddling and becomes the star of a village.
4|16|Disney World|Peter loses Stewie in the crowd, and the park puts him to work.
4|29|San Francisco|Stewie sees a man with a head like his and goes to find out who he is.
5|9|Aspen, Colorado|Brian sells Rupert at a yard sale, so he and Stewie cross the country to get him back.
5|10|Ireland|Peter looks for his birth father and finds the town drunk.
7|4|The Grand Canyon, almost|They forget Stewie at home and have a hard time getting back to him.
8|19|Virginia, and then an island|The guys want to know who writes dirty jokes, and the answer has a temple.
9|7|The North Pole|Stewie wants to kill Santa. The real one is sick, so he and Brian take the sleigh.
9|17|Paris|Bonnie goes there to have an affair, and Lois comes along.
10|7|Ohio and Amish country|A roller coaster cannot lift Peter, and the car dies on the way home.
10|8|New Orleans, by way of a Georgia jail|A sheriff takes a dislike to Cleveland and plants drugs in the trunk.
11|1|Mount Everest|Peter cannot stand it when Lois's old boyfriend brags, so he takes the family up.
11|13|Canada|Stewie and Brian go to ask Anne Murray what one of her songs means.
12|5|Italy|Peter likes it so much that he burns the passports.
12|13|Greece, Jerusalem, India, and Heaven|The guys ask God to stop picking on the Patriots.
12|19|A college visit|Peter loses a bet and has to drive Meg to her interview.
13|1|Springfield|The car is stolen, and the Simpsons take the whole family in.
13|14|Niagara Falls|Joe quits the police and decides to live for thrills.
13|18|The Bahamas|The couples think that they are on vacation. It is marriage counseling.
14|10|South Korea|The guys fly there to find the last episode of Quagmire's soap opera.
14|13|Hawaii|An app books it by mistake, and Peter is allergic to most of it.
14|20|India|Brian drags Stewie along to meet a woman he knows from a help line.
16|11|A mountain in Vermont|Brian helps Stewie scatter Rupert's ashes.
17|7|The Olympics in South Korea|The family goes to watch Meg, and Peter ends up on the wrong side of the border.
18|1|A yacht rock cruise|They meet the singers they love, and then the wave comes.
21|2|Bend, Oregon|Peter wants to see the last Blockbuster on Earth.
21|7|Paris and Vermont|Stewie hides in Quagmire's suitcase while Lois tries to take a photo that everyone will like.
21|17|Nantucket|They feel closer than ever, and then they read their review.
22|4|Florida|Joe lends them a condo where the neighbors are interested in their organs.
22|7|A secret trip to the tropics|Lois spends her prize on Meg, and they are both kidnapped.
22|10|A cabin in Maine|Everyone comes along and everyone leaves angry, and then it turns out to be a dream.
23|11|Beijing|Stewie looks for Rupert's parents at the factory and leaves without Chris.
24|3|Fire Island|Peter wishes for a world with only men in it and thinks that he got one.
24|7|Florida, for nachos|Meg says that it is her last wish, and Brian drives.
# got-rich|Every time the Griffins got rich|Money finds this family often and never stays. Here is each time it showed up, and where it went.|griffins get rich rich money lottery win millionaires how did the griffins get rich every time|list:lost-house,list:peter-jobs,canon:pewterschmidts,arc:windfalls,gag:the-lottery
1|1|$150,000 from welfare|A slip of the decimal point pays for a moat, and the rest goes out of a blimp at the Super Bowl.
2|1|Cherrywood Manor|Lois inherits a mansion, and Peter does his best to act like a gentleman.
3|10|$50,000 from a fisherman|He pays Peter to keep quiet about a robot fish, which just covers the loan.
5|14|A $50,000 coin|It was under the carpet, and they spend it on opening a restaurant.
10|1|The lottery, twice|Peter buys 200,000 tickets and wins. They waste it all, win again, and waste that.
14|11|Stewie's TV ads|The family is nearly broke until he starts to work, and soon the house is full of gadgets.
17|8|Pip's fortune|Brian and Stewie wait to inherit from a rich widow and get her debts instead.
18|16|$1.5 million for a movie|One mistake after another keeps the donations coming, so they have to film something.
22|7|A $10,000 bottle cap|Lois wins it from a bottle of Snapple and spends it on a trip with Meg.
24|12|A $100,000 toy|A doctor finds it inside Peter. He swallows it again to keep his friends.
# lost-house|Every time the Griffins lost the house or moved|31 Spooner Street has burned, flooded, floated off to another world, and been sold online. This is every move we could trace.|griffins move moved lost their house new house moving 31 spooner street burned down episodes|list:got-rich,list:road-trips,canon:quahog,arc:house
2|1|To Newport|They move into Cherrywood Manor, and Peter sells their old home to pay for it.
2|11|To New York|Peter wants to be near Chris's career in the art world.
3|10|Sold by the bank|The bank is so sure that Peter will fail as a fisherman that it does not wait.
3|12|To the South|The FBI hides them in a small town until a robber is caught.
3|16|Gutted at Christmas|A fire starts while Brian is watching the turkey, and Lois keeps smiling for a while.
4|9|To Asiantown|They hide there after Peter breaks Lois out of prison.
4|26|Gone, with only a hole left|Peter upsets a spirit, and the whole house is sucked away until he makes it right.
5|15|To Texas|Quahog thinks that Stewie is possessed, so they move in with Lois's sister.
6|6|To the workers' quarters|Peter turns out to have no papers, and Carter gives him the hard chores.
6|9|Handed to James Woods|He finds Peter's wallet, and the law says that the house is his.
10|1|Lost after the lottery|They spend two fortunes, and Quagmire has to help them get the house back.
11|20|To a farm|Peter sells the house online after a robbery.
12|5|To Italy|They stay until the money runs out, then stow away on a cargo ship.
17|11|To Washington|Peter works for the president, and Meg gets a makeover.
18|3|To Carter's mansion|Stewie burns the house down while he is angry about awards.
19|17|To a trendy apartment|Peter and Lois pretend to be young and leave Meg and Chris behind.
20|7|To Carter's, after a flood|Peter tries to unclog a toilet with a pitching machine.
22|3|Nearly lost to a loan|Peter believes a Tom Selleck commercial and has to go and find the man.
# celebrities|Every celebrity who came to Quahog|These are famous people who are characters in the story, and an actor often does the voice. Everything here is the show's joke and not a fact about them.|celebrities celebrity guest famous people who appeared visited quahog real people family guy|gag:james-woods,gag:kiss,gag:presidents,list:road-trips
1|2|William Shatner|He goes to a festival with Peter and does not live through Meg's driving practice.
2|2|The Pope|Peter steals the Popemobile, with him in it, to settle a family fight.
2|19|Luke Perry|The actor is in town, and Peter prints a rumor about him.
3|6|Peter Frampton|Death brings him over to sing Lois her anniversary song.
3|19|Jennifer Love Hewitt|She dates Peter while he and Lois take a break.
4|11|James Woods|He moves in as Peter's new best friend and leaves in a crate.
4|19|Frank Sinatra Jr.|He invites Brian up to sing, and it cures his gloom.
5|4|Marilyn Manson|He comes to the house to tell Chris to listen to his parents.
5|13|Bill Clinton|Peter lifts his car, and they become friends until Lois meets him.
7|9|O.J. Simpson|Peter wins a round of golf with him and has not heard about the trial.
8|3|Chevy Chase and Dan Aykroyd|They move into Cleveland's old house as real spies.
8|5|Miley Cyrus|She turns out to be a robot built by Disney.
8|14|Richard Dreyfuss|Peter bothers him at a preschool play and sells the tape.
9|2|Rush Limbaugh|Brian goes to argue with him and ends up as his fan.
10|4|Ryan Reynolds|He rents a house across the street, and Peter thinks that it is love.
13|17|Liam Neeson|Peter brags that he could beat him up and has to try.
14|2|Tom Cruise|He is the same size as Stewie and will not stop following him.
14|8|Joe Biden|He helps Stewie and Chris to rescue Brian.
15|5|Taylor Swift|She goes to homecoming with Chris.
15|6|Sean Penn|He saves Stewie on a bridge and brings vaccine for the town.
15|11|Rob Gronkowski|He buys the house behind the Griffins and never stops partying.
16|7|Vladimir Putin|Peter writes him a rude letter, and he comes over to answer it.
17|3|Tony Robbins|He refuses to let Peter be his first failure and ends up living in the trunk of his car.
17|19|Mark Ruffalo|Brian drives on his lawn and finds out that he really is the Hulk.
19|12|Sully Sullenberger|He signs Quagmire's fake cap and keeps the secret.
22|9|Kevin James|He lost his last viewer and has nowhere else to go.
22|14|Brad Pitt|He comes to make a movie and learns to eat like Peter.
23|3|Brett Kavanaugh|He takes a brewery tour and trades lives with the guide.
23|6|Dave Portnoy|He reviews pizza that was baked in a toy oven.
23|16|Banksy|The street artist paints on Peter's face while he sleeps.
24|4|Tom Brady|He needs Meg's help in the announcers' booth.
# arrests|Every time a Griffin was arrested or went to jail|Joe lives next door, which saves the police some driving. This list covers the family, and Brian counts.|arrested arrest jail prison griffins crime police who went to jail list|list:lawsuits,list:lois-secrets,list:meg-treatment,gag:see-you-in-court
1|1|Peter and Lois|She stands by him in court, so the judge sends both of them to jail for his welfare fraud.
1|7|Brian|He attacks a man who insults him, and the sentence for a dog is death. Peter pays off the council.
3|4|Peter|He and the guys are blamed for burning down a British pub and share a jail with a killer Joe once caught.
3|10|Lois and Meg|Spring break goes too far, and they escape from the back of a police car.
3|17|Brian|Joe pulls him over for driving drunk, and his sentence is helping Pearl.
4|9|Lois|She is caught returning what she stole and gets three years, until Peter sneaks her out.
6|4|Peter|He is tried for killing Lois, and she walks in just before the verdict.
7|6|Peter|He gets a week for blowing up part of a children's hospital to please his boss.
7|12|Brian|He is caught with marijuana while helping Peter to hide a dead cat.
8|11|Meg|She hides an escaped prisoner and comes home three months later as the toughest Griffin.
9|10|Peter and Brian|They ruin a showing of The Sound of Music.
10|15|Peter|He calls Joe by accident and records himself talking about the fire at the pharmacy.
13|17|Peter|His plan to fight Liam Neeson lands him in jail, and Neeson pays the bail.
14|9|Peter|He shoots Cleveland Jr. in the arm by mistake, then makes peace so badly that he is arrested.
18|8|Peter|He gets himself locked up on purpose to skip Thanksgiving with Lois's family.
18|10|Lois|Everybody heard her threaten Connie D'Amico, so she is the first suspect.
19|14|Chris|He wears a wire at a stolen breakfast buffet, and he is the one who goes to prison.
19|15|Lois|A kidnapping over a coffee shop honor costs her six months.
19|16|Peter|He kicks two people in the head to get Brian back, and a jury of Patrick Swayzes lets him go.
20|10|Brian|He is locked up for wrecking the town's nativity scene.
21|3|Lois and Peter|Each does something foolish to feel wanted again, and they meet behind bars.
22|3|Peter|He goes to see Tom Selleck about a loan and is stopped at the door by a mustache.
23|8|Peter|Jealous of his friends' lottery luck, he steals tickets, and they pay to get him out.
24|2|Lois and Meg|They give themselves up for the latte robberies and are sentenced to community service.
# lawsuits|Every lawsuit and big trial|The Griffins have been to court over burgers, a falcon, a dog book, and a toy. Here is who took whom to court, and who won.|lawsuit lawsuits sued sue court trial judge lawyer episodes griffins legal|list:arrests,list:got-rich,gag:see-you-in-court
2|8|Sarah Bennett against Peter|She sues over a joke at work, and he is sent to a women's retreat.
2|19|Luke Perry against Meg|He sues over a story that Peter made up under her name, then drops it when she says sorry.
3|13|Carter against Brian|They fight over Seabreeze's puppies, and Peter defends Brian by telling family secrets.
6|8|Peter against a burger chain|He eats 30 burgers, has a stroke, and loses the case.
11|14|A motorcycle owner against Peter|Peter's falcon steals the bike, and the owner wins all of the family's money and the bird.
11|16|Quahog against Mayor West|He is tried for murder, and Brian talks eleven other jurors around.
13|1|Duff against Pawtucket Patriot|The beer is the same with a new label, and Judge Fred Flintstone says that both copied his.
13|10|Quagmire's trial|He is sentenced to 20 years, and his mother changes the judge's mind in her own way.
14|9|Quahog against Peter|His lawyer makes Cleveland Jr. sound like a criminal. Peter goes free, and it costs him a friend.
16|14|The guys against the truth|They pretend to be veterans, and a judge sends them to the Coast Guard.
18|20|Brian against Stewie|He sues over children's books about a very stupid dog, and he loses.
20|13|Peter against his neighbor|He hires a smooth lawyer and finds out in court that the lawyer is the neighbor.
24|12|The guys against Peter|They want a share of the toy found inside him, and Chris wins the case for his dad.
# businesses|Every business the Griffins and their friends opened|Quahog must have a generous small business office. These are the shops, bars, clinics, and schemes that opened, and how each one closed.|businesses business opened shop store restaurant quahog companies griffins company start|list:peter-jobs,list:chris-jobs,list:clubs,arc:guys-business
1|4|Peter's basement bar|Lois sings there, the wives march on it, and then Stewie turns back time.
4|14|PTV|Peter starts a TV station at home because the government cuts everything good.
5|14|The Griffins' restaurant|It does well until Peter decides that his guests are not cool.
7|6|pLace|Brian and Frank Sinatra Jr. buy the Cabana Club, and Stewie makes it trendy.
8|12|Peter's psychic business|It lasts until Joe needs him to find somebody for real.
10|21|A store with nothing to sell|Peter hangs up an "open" sign at home, and customers walk in.
13|3|Peter's Wife's Cookies|Hardly anyone comes, so Peter turns it into something that Lois never agreed to.
13|11|The detective agency|The guys solve one string of thefts, and the thief is in Peter's house.
15|2|An Italian restaurant|Frank Sinatra Jr. does not like to charge people, and Brian and Stewie burn it down.
15|11|Stewie and Brian's honey|Steroids make the bees work harder and also want revenge.
15|16|Peter's food truck|It is his business, and then it is his home.
15|18|Brian and Stewie's bed-and-breakfast|They wanted a quiet house. The guests had other plans.
18|5|Quagmire's cat cafe|He opens it next to Brian's favorite bar, and the cats end up at his house.
19|19|A home makeover show|Nobody will hire the guys, so they practice on the Griffins' wall.
20|7|The mansion hotel|Peter runs it at Carter's house, with the kids as his staff.
21|17|ChewAnon|Stewie and Brian cannot sell their taffy until they say that it cures something.
21|18|The brewery's secret bar|Peter and the guys sell all of the beer that he is paid to guard.
22|3|Stewie and Brian's antiques|One teapot starts it, and Bruce says that they are on his territory.
22|8|Meg Ahoy!|The secret ingredient in the cookies is Meg crying.
22|13|A coffee shop with a clever name|Stewie and Brian love the name so much that they forget to buy coffee.
23|6|Mount Ve-Stewvius|Stewie and Chris sell pizza from Lois's old Easy-Bake Oven.
23|7|BS Chiropractics|Brian and Stewie never cure anybody, because a cured patient does not come back.
24|2|The garage coffee bar|Lois and Meg serve pumpkin spice lattes made from stolen goods.
# disguises|Every disguise, alias, and fake identity|A wig, a new name, and a confident walk will fool anybody in Quahog. These are the best people the Griffins and their friends have pretended to be.|disguises disguise fake names alias false name identity pretended to be secret identity lando griffin|list:bands,gag:bad-disguises,gag:zac-sawyer,arc:new-peters
2|14|Lando Griffin|Peter goes back to high school in a leather jacket and becomes the coolest kid there.
4|1|Mel Gibson|Peter borrows the name to get into a hotel suite and leaves with a secret movie.
4|8|Mystique|Lois paints herself up to tempt Neil Goldman out of a contract.
4|30|Pablo|Stewie's grown-up self brings him to dinner under this name, and Lois is not fooled.
5|15|Stephanie|Stewie wears a dress to hide in Texas and wins the Little Miss Texas crown.
6|8|Zac Sawyer|Stewie becomes the most popular kid in high school to win a bet.
6|9|James Woods, played by Peter|Woods has stolen Peter's identity, so Peter ruins his.
7|3|A priest and three Nazis|Mort dresses as a priest, and then Stewie walks into a laboratory as Hitler and meets the real one.
7|14|Desiree|Stewie goes to a wedding as Brian's date to make Jillian jealous.
8|13|Karina|Stewie gets onto a children's show as a girl and falls for a castmate.
8|14|Reginald Knickerbocker|Peter dresses as an English gentleman to cheer up Angela.
10|11|A man in bandages|Brian says that he is a burn victim so that Kate's parents will not see a dog.
11|19|Mr. Dugan|Meg makes Chris lie in a coffin and play the dead man that he lost.
13|8|Meg, played by Brian|He takes her SAT and does so badly that it shakes his faith in himself.
14|2|Joe, played by Peter|He swaps places so that Joe's father will not find out about the wheelchair.
14|6|Maxi Paddy|Peter wrestles his own sister in a dress.
14|8|The family dog|Brian pretends to be an ordinary pet when Tori's husband comes home.
16|10|Arthur Valentine|Peter dresses as a holiday character he made up, hoping to wake Chris from a shock.
18|18|Natalee Hallway|Everyone thinks that Meg is dead, so she picks a new name and leaves town.
19|14|Two brothers from Sweden|Peter and Chris sneak into a hotel for the free breakfast.
20|12|Lois's husband, played by Quagmire|He is such a hit at her school reunion that nobody talks to her.
20|15|Thrash|Meg takes a new name for a life of crime.
22|7|The Snapple Babes|Lois and Meg act so rich that somebody kidnaps them.
22|11|Miss Pewterschmidt|Lois teaches at the high school under her maiden name.
23|4|Lois C.K.|This is the name she uses to tell jokes about Peter.
23|13|Desmond Voyage|Stewie has a whole personality just for traveling.
24|14|Joey Goodtimes|Joe's sleeping pills turn him into somebody whom everyone likes better.
# bands|Every band and act the Griffins have formed|There has been folk, rock, a string quartet, and one harmonica in the wrong place. Our songs page has the music itself.|bands band musical act group music peter's band griffins singing duo|list:clubs,page:songs,gag:kiss,gag:karaoke
3|18|Stewie and Olivia|The two toddlers team up as song-and-dance stars until fame gets in the way.
4|4|The guys' karaoke band|They book a prison show before they know a single song.
4|4|The Griffin family band|A producer signs them for Meg's new look, and Saturday Night Live ends it.
4|19|A new Rat Pack|Brian and Stewie join Frank Sinatra Jr. until Stewie comes home without an ear.
4|23|Peter and Lois, the folk duo|They think that they were brilliant at the talent show. Chris tells them the truth.
5|2|Dingo and the Baby|Brian wants a serious radio show, and Stewie brings sound effects.
8|3|Peter's improv group|He plays John Wayne in every scene, and Quagmire stops the show.
11|22|Peter and his harmonica|He sits on it in the bathtub and takes the act to television.
12|7|Peter and Quagmire, folk singers|They tour the country until they fall out on Conan O'Brien's stage.
14|10|A pop group in South Korea|The guys make a silly video to get Quagmire to come home.
15|1|Red Shirt, Blue Shirt|Brian and Stewie sing about baby problems until Olivia splits them up.
15|12|Peter the DJ|He starts out with his friends and finishes alone, with an audiobook.
15|13|The string quartet|Peter is fired for not practicing, and the lessons he takes are worse.
24|0|Stewie and Brian, songwriters|They set out to write a Halloween song because the radio has only one.
# clubs|Every club, church, and cause Peter started|He has founded a country, a religion, and a hideout in the attic. Most of them lasted about a week.|clubs club church religion cause group peter started founded organization petoria fonz|list:peter-jobs,list:bands,list:businesses,arc:religions
2|9|The worship of Peter|He says that he healed Chris, people believe it, and God sends plagues.
2|18|Petoria|He founds his own country at home and enjoys diplomatic immunity.
4|17|A rights group for fat people|The first meeting is a mess, and everyone is proud to be there.
4|18|The church of the Fonz|The pews are full until rival TV stars open churches of their own.
6|3|A club with no women|The men love it until the women walk in and start a party.
6|6|A group against immigrants|He starts it, then finds out that he was born in Mexico.
6|12|The pirates|He gets a parrot and a crew and attacks a man in a car.
10|21|Quahog's end of government|He joins the Tea Party over a license and ends up closing City Hall.
13|11|The boys' detective agency|A kid hires the guys right away, and they take it seriously.
14|9|The neighborhood watch|It begins with a missing couch and leads to Peter shooting Cleveland Jr. in the arm.
14|15|The Pete Pad|He turns the attic into a place to get away from his family.
21|20|Peter Club|He offers it to Chris, who still does not want to join.
# pets|Every pet and animal the Griffins have had|Brian has shared the house with goats, a dolphin, a murderous turtle, and two replacements for himself.|pets pet animals animal griffins cat bird turtle dog replaced brian vinny new brian|gag:quagmires-cats,list:rupert,arc:brian-dies,arc:pets
1|7|A vicious cat|Peter gets it when Brian moves out, and soon everybody wants Brian back.
3|17|Three baby swallows|They hatch in Peter's beard, and he raises them better than his own children.
6|12|Peter's parrot|He steals it from the vet and becomes a pirate to match.
7|5|New Brian|He is young, cheerful, and helpful, until he tells Stewie what he did to Rupert.
7|8|A racehorse|Peter goes out for groceries and comes home with a horse that has brain damage.
8|1|A prize pig|Stewie brings it from another universe and wins at the fair.
10|14|Billy the dolphin|Peter owes him a favor, so he moves in and will not leave.
11|6|Sheldon the turtle|Stewie takes him from a pond, and he plots murder until Super Mario stops him.
11|14|Xerxes the falcon|Peter trains it to fetch things, including other people's things.
12|6|Vinny|He joins the family after Brian's death and gives up his place to bring him back.
15|6|A bat|Peter names it after Matt Damon and hunts it with a drone.
15|12|A ferret|Stewie brings it in to get rid of Brian and then needs Brian to get rid of it.
16|3|A herd of goats|Peter does not want to mow the lawn.
19|3|A baby squirrel|Stewie and Chris nurse it back to health, and then Brian sees it.
19|19|Pouncy|Meg takes in a stray cat with a plan to make her lonely.
21|16|Gonzo|Peter's old macaw speaks German and turns out to be Jewish.
# rupert|Everything that has happened to Rupert|He has been shredded, sold, recalled, lost at sea, blown up, and brought to life. For a teddy bear, he has had a hard time.|rupert teddy bear stewie's bear what happened to rupert destroyed|list:stewie-inventions,list:stewie-loves,list:pets,arc:rupert,gag:rupert
5|1|Torn up by a dog|Lois fights the dog and sews him back together, and Stewie adores her for it.
5|7|Asked to run a wedding|He performs the ceremony when Stewie and Olivia marry in a playhouse.
5|9|Sold at a yard sale|Brian lets him go to a stranger who is about to move to Colorado.
7|5|Hurt by New Brian|Stewie gets revenge and then scrubs him in the shower.
8|15|Thrown into the basement|Stewie goes after him and finds Brian's old script.
11|6|His head comes in the mail|Sheldon the turtle sends it as a warning.
11|18|Recalled by the toy company|His eyes could come off, so Stewie has to pull him from the belt to a furnace.
12|3|Traded for a while|Stewie gives him to Brian and hates how he is treated.
13|6|Buys a necklace|Stewie thinks that it is his Christmas present, and he is wrong.
16|11|Ripped to shreds by Brian|The two of them carry his ashes up a mountain in Vermont.
19|2|Revealed as Skippy|Stewie learns that he belonged to Chris first, under another name.
20|13|Lost at sea|He falls off a boat in a storm, and Stewie dives in after him.
21|8|Blown to pieces|Angry fans put a bomb on Stewie's Big Wheel, and Brian stitches the bear back together.
23|0|Brought to life|He takes Stewie's complaints about Brian as an order.
23|11|Taken home to China|Stewie finds two factory workers and decides that they are his parents.
23|15|Tempted by a unicorn|Stewie brings home a doll named Made In, and it gets along with Rupert too well.
24|13|Engaged|Stewie says that Rupert proposed, and Brian only gets to carry the rings.
# stewie-loves|Every crush, friend, and bride of Stewie's|He is one year old and has been married more than once. These are innocent playground romances, and the friends who understood him.|stewie's friends crush crushes olivia fuller penelope friend wife stewie griffin love|list:rupert,list:stewie-inventions,arc:stewie-weds
2|15|Janet|She likes the cookies in his lunch more than she likes him.
3|18|Olivia Fuller|They are partners on stage long before they are anything else.
4|8|LaDawn|His babysitter has a boyfriend, so Stewie locks the boy in a trunk.
5|7|Olivia, again|They get married in a cardboard playhouse and argue like an old couple.
7|7|Susie Swanson|He falls for Joe and Bonnie's baby and writes her song after song.
8|13|Julie|She is his best friend on a TV show where everyone thinks that he is a girl.
10|12|Scotty Jennings|His friend is sick, and Lois goes too far to get him a doctor.
10|19|Penelope|She loves math, weapons, and chaos, and even he finds her a bit much.
14|3|Lyle|He builds his own best friend, who gets bored with him.
14|17|Chadley|Stewie borrows a mansion because he is ashamed of his house.
17|3|Hudson|One chat over a drone gives him a real friend, and he buries his weapons.
19|14|Zlata|He sends away for a bride and gets a job at a rental car counter.
# holidays|Every Christmas, Halloween, and holiday episode|Here is the whole calendar: Thanksgiving turkeys, haunted houses, valentines, and at least one Santa who should not have been bothered.|holiday episodes christmas halloween thanksgiving valentine's day easter list all holidays family guy|gag:christmas,gag:halloween,gag:thanksgiving,arc:christmas,arc:halloween
2|3|New Year's Eve, 1999|Peter believes a man in a chicken suit about the end of the world.
3|16|Christmas|Lois stays cheerful through everything until somebody mentions paper towels.
8|2|Passover and Easter|Lois plans a Seder, and Peter comes to dinner in a bunny suit.
8|16|April Fools' Day|Peter says what he thinks before the world ends, and then it does not.
9|4|Halloween|Stewie sees his first trick-or-treaters and opens fire.
9|7|Christmas|Stewie and Brian try to do Santa's job and spend more than an hour on the first house.
10|6|Thanksgiving|Kevin Swanson comes back from the dead in time for dinner.
11|8|Christmas|Peter tells the story of the first one, with himself as Joseph.
11|12|Valentine's Day|Everyone in Quahog has plans, and nobody's go well.
12|7|Thanksgiving|Peter picks a folk tour over dinner at home.
12|8|Christmas|Stewie has one wish, and it is Brian.
13|5|Thanksgiving|The turkey is gone, and Peter blames Brian for it.
13|6|Christmas|Jesus is still in town, and Peter and Lois run into him at the mall.
14|2|Father's Day|The guys bring Joe's father to town, and he did not know about the wheelchair.
14|6|Thanksgiving|Peter's sister comes to visit, and Meg finally understands him.
15|9|Christmas|Peter puts on the mall's Santa suit and goes too far.
16|9|Christmas|Patrick Swayze's ghost tries to fix Peter's attitude.
16|10|Valentine's Day|Brian falls for a show dog, and Chris waits for a man who does not exist.
18|8|Thanksgiving|Peter would rather be in jail, so he arranges it.
18|9|Christmas|Stewie is afraid of Santa, and Meg meets the real one.
19|9|Christmas|Lois quits the holiday and spies on her family from a motel.
20|3|Halloween|Quagmire meets the one, and somebody takes Stewie's candy.
20|10|Christmas|Wild West cancels it, and Brian is to blame.
20|11|Valentine's Day|Peter gives Lois an exercise bike, and she becomes stronger than he is.
21|6|Halloween|Peter buys a machine that can make a talking hologram of anyone.
21|12|Father's Day|Wild West's father comes back to say that he is sorry.
22|9|Christmas|Lois sells the TV, and Kevin James rings the doorbell.
23|0|Halloween|Peter climbs inside a giant pumpkin to help Joe win.
23|0b|Christmas|Stewie turns Meg to ash by accident and has to ask Santa for help.
24|0|Halloween|Brian and Stewie write a new song for the season.
24|0b|Christmas|Lois leaves the big city for a small town in a spoof of cozy movies.
25|0|Halloween|Stewie and Brian go to a party on a yacht and end up running Hell.
25|0b|Christmas|Peter and Cleveland both want to be Santa and get stuck in a chimney.
# peter-injuries|Everything Peter's body has been through|Doctors have regrown, reattached, and replaced most of him. This is the medical file, minus the parts Dr. Hartman lost.|peter's injuries coma surgery medical problems health peter griffin sick hurt accident|gag:giant-chicken-fights,canon:bodies,list:peter-jobs,arc:peter-body,gag:comas-and-lost-memories
1|2|A full-body cast|Meg runs him over while she is learning to drive.
2|17|Surgery for a new body|He goes in for Chris's sake and comes out slim and very vain.
4|3|Blindness|He eats nickels to set a record, and the metal takes his sight.
5|5|Four missing fingers|He makes one enormous firecracker out of a pile of small ones.
6|8|A stroke|It takes 30 free burgers to cause it and five minutes at a stem cell lab to fix it.
8|10|Memory loss|He hits his head on a game show, and a fight with the Giant Chicken puts it right.
9|8|Kidney failure|His homemade energy drink has kerosene in it.
12|2|A twin in his neck|Chip is tiny, cheerful, and more fun than Peter is.
15|12|Deafness|He has been putting pills in his ears.
16|20|A couch that will not come off|His skin grows into it after days of free TV.
17|10|White hair|He is frightened overnight, and everybody thinks that it makes him look wise.
18|17|A coma|He loses a race with the Giant Chicken because of a squirrel.
19|3|Growing and shrinking|Treatment for a sore elbow makes him a giant, and insults make him tiny.
19|6|Two lost arms|They are torn off at a swing concert and have to be grown again.
21|8|Loose skin|He loses the weight, keeps the skin, and flies like a kite.
22|10|A heart attack|He has it during an egg toss and dreams a whole vacation.
`;
