// Guest stars: people from outside the regular cast who really took part in an episode, from the project's own notes,
// Wikipedia's guest star list and season articles, cast pages, and network announcements. Reworded, professional credits only.
// season|episode|name|role|role or self|short note (may be empty)
// The regular cast, its long-time extra voices, and the writers are not listed for their usual parts.
const GUESTS_RAW = String.raw`
1|2|Erik Estrada|Ponch|role|He repeats his highway patrol part from "CHiPs."
1|2|Frank Welker|Fred Jones|role|He has been Fred since "Scooby-Doo" began, and here he gets a very un-Fred-like line.
1|3|John O'Hurley|The cult leader|role|
1|3|Waylon Jennings|Themselves|self|The singer narrates a fight the way he narrated "The Dukes of Hazzard."
1|4|Leslie Uggams|Themselves|self|Peter mixes her up with Lola Falana.
1|4|Alex Rocco|Soccer parent|role|
1|5|Michelle Kwan|Themselves|self|The figure skater was an early sports guest.
1|6|Bobby Slayton|Leonard Cornfeathers|role|The stand-up comedian runs into the Griffins at the casino.
1|7|Dick Van Patten|Tom Bradford|role|He is back as the father from "Eight Is Enough."
2|1|Gregory Jbara|Jonathan|role|
2|1|Robin Leach|Themselves|self|
2|2|Charles Durning|Francis Griffin|role|His first time as the man who raised Peter.
2|2|Florence Stanley|Thelma Griffin|role|Phyllis Diller later took over the part.
2|2|Dwight Schultz|The Pope|role|
2|2|Olivia Hack|Cindy Brady|role|She had played Cindy in the "Brady Bunch" movies.
2|3|Patrick Duffy|Bobby Ewing|role|He filmed the live-action ending that copies "Dallas."
2|3|Victoria Principal|Pamela Ewing|role|She filmed the live-action ending beside Patrick Duffy.
2|3|Jack Perkins|Themselves|self|
2|4|Sam Waterston|Dr. Kaplan|role|
2|5|Debra Wilson|Mrs. Kraner and Sandy Belford|role|
2|6|Norm Macdonald|Death|role|He was the first voice of Death, and he was not credited.
2|6|Karen Black|Themselves|self|She has to land a plane, as she did in "Airport 1975."
2|8|Candice Bergen|Gloria Ironbachs|role|
2|8|Faith Ford|Sarah Bennett|role|
2|9|Martin Mull|Mr. Harris|role|A later joke in "Lethal Weapons" names him.
2|10|James Carville|Themselves|self|The political adviser was not credited.
2|10|Lee Majors|Themselves|self|
2|10|Dwight Schultz|Randall Fargus|role|
2|10|Jack Sheldon|Train conductor|role|The "Schoolhouse Rock!" singer was not credited.
2|11|Candice Bergen|Murphy Brown|role|Four stars of "Murphy Brown" came back for one gag.
2|11|Faith Ford|Corky Sherwood|role|
2|11|Charles Kimbrough|Jim Dial|role|
2|11|Joe Regalbuto|Frank Fontana|role|
2|13|Victoria Principal|Dr. Amanda Rebecca|role|This time she is a cartoon.
2|13|Brian Doyle-Murray|Luke|role|
2|14|Gregg Allman|Themselves|self|
2|14|Fairuza Balk|Connie D'Amico|role|Lisa Wilhoit later took over as Connie.
2|15|Tara Strong|Janet|role|She was credited as Tara Charendoff.
2|15|Haley Joel Osment|Leonard|role|
2|15|Camryn Manheim|Brad|role|
2|15|Mo Collins|Daycare teacher and flight attendant|role|
2|16|Michael Chiklis|Big Fat Paulie|role|
2|16|Alan King|The Don|role|
2|16|Jon Cryer|Kevin|role|
2|16|Robert Costanzo|Biff and Louie|role|
2|17|Jay Mohr|Logan|role|
2|18|Shawn Pyfrom|Oliver|role|
2|19|Luke Perry|Themselves|self|Meg prints a false rumor about him.
2|20|Michael McKean|Pawtucket Pat|role|He sings in the beer factory.
2|20|Adam Carolla|Death|role|His first time in the robe. He kept the part.
2|20|Julia Sweeney|Woman in a bar|role|
2|21|Jim Cummings|Winnie the Pooh|role|
3|1|June Foray|Rocky the flying squirrel|role|She was Rocky's original voice.
3|1|Haley Joel Osment|Kid in a bathroom|role|
3|1|Leif Garrett|Themselves|self|
3|2|Ray Liotta|Zack|role|
3|2|Jenna Jameson|Themselves|self|
3|2|Ron Jeremy|Themselves|self|
3|3|Alyssa Milano|Themselves|self|She filmed a live-action reply to one of Peter's remarks.
3|3|Jack Sheldon|The Bill|role|He sang the original "I'm Just a Bill."
3|4|Ed Asner|Steve Bellows|role|
3|4|Hugh Laurie|Pub customer|role|This was three years before "House."
3|5|Patrick Duffy|Jack, a salesman, and a teacher|role|He covers three parts.
3|6|Peter Frampton|Themselves|self|He plays Peter and Lois's song.
3|6|Adam Carolla|Death|role|
3|6|Estelle Harris|Death's mother|role|
3|6|Laura Silverman|Amy|role|
3|7|Michael Chiklis|Man from the Bronx|role|
3|7|Peter Gallagher|Jared|role|
3|8|Hugh Downs|Themselves|self|
3|8|Abe Vigoda|Themselves|self|
3|8|Josh Peck|Charlie|role|He was not credited.
3|9|Will Ferrell|The Black Knight|role|
3|9|R. Lee Ermey|Coach|role|
3|9|Jimmy Kimmel|Death's dog and two others|role|His "Man Show" partner, Adam Carolla, is the dog's owner.
3|9|Adam Carolla|Death|role|
3|10|Michael Chiklis|Hennessey|role|His third episode in two seasons.
3|10|Brian Doyle-Murray|Salty|role|
3|11|Wallace Shawn|Bertram|role|
3|11|Carol Kane|Carol|role|Julie Hagerty later took over as Lois's sister.
3|11|Majel Barrett|Ship's computer|role|She was the computer all through "Star Trek."
3|12|Waylon Jennings|Themselves|self|
3|12|Dakota Fanning|Little girl|role|
3|12|Kathleen Wilhoite|Sam|role|
3|13|Bob Barker|Themselves|self|
3|13|Don LaFontaine|Fox announcer|role|He was the best-known voice in movie trailers.
3|14|Meredith Scott Lynn|Brenda|role|
3|15|Tony Danza|Themselves|self|He plays an actor cast as Joe in a TV movie.
3|15|Valerie Bertinelli|Themselves|self|She plays an actor cast as Bonnie in a TV movie.
3|15|Alex Rocco|Bea Arthur|role|The joke is that Bea Arthur has been cast as Peter.
3|16|KISS|Themselves|self|All four members of the band took part.
3|17|Adria Firestone|Guest voice|role|She is an opera singer by trade.
3|18|Fred Willard|Dave Campbell|role|
3|18|Jane Lynch|Dotty Campbell|role|
3|19|Jennifer Love Hewitt|Themselves|self|
3|20|KISS|Themselves|self|
3|20|Andy Dick|Themselves|self|
3|20|Jon Favreau|Donny Sciberra|role|He also sells things at a bazaar.
3|20|Lauren Graham|Mother Maggie|role|
3|20|Michael McKean|Pengrove Pig|role|He is also the show's Andy Rooney here.
3|20|Fred Willard|Dave Campbell|role|
3|20|Jane Lynch|Dotty Campbell|role|
3|21|Kelly Ripa|Themselves|self|She turns out to be an alien.
3|21|Regis Philbin|Themselves|self|
3|21|Michael Winslow|Themselves|self|He makes sound effects inside a haunted house.
3|21|Bill Goldberg|Man on the bus|role|
3|21|Adam Carolla|Death|role|
3|22|Mark Hamill|Luke Skywalker|role|He covers Obi-Wan Kenobi, too.
3|22|Peter Riegert|Max Weinstein|role|
3|22|Ben Stein|Rabbi Goldberg|role|
3|22|Ed McMahon|Themselves|self|
4|1|Bill Ratner|Flint|role|He was Flint in the original "G.I. Joe" cartoon.
4|1|Don LaFontaine|Themselves|self|
4|2|Drew Barrymore|Mrs. Lockhart|role|This was before she became Jillian.
4|2|Hugh Laurie|TV presenter|role|
4|2|Steven Zirnkilton|Themselves|self|He reads the openings of "Law & Order."
4|3|Judd Hirsch|Themselves|self|He is building a missile under the bowling lanes.
4|3|Gina Gershon|Policewoman|role|
4|4|Gene Simmons|Themselves|self|He plays a prisoner as well.
4|4|Jimmy Iovine|Themselves|self|
4|5|Jane Carr|Endora|role|
4|5|Miriam Flynn|Samantha|role|
4|6|Cloris Leachman|Themselves|self|Peter dreams of making her juggle beanbags.
4|6|LeVar Burton|Vern|role|
4|6|Michael York|British man|role|
4|7|Jessica Biel|Brooke|role|
4|7|John Erwin|He-Man|role|It was his last turn as He-Man, and his last voice credit.
4|7|Drew Pinsky|Skin doctor|role|
4|7|Nancy Cartwright|Casey Kelp and Daffney|role|She is the voice of Bart Simpson.
4|8|Joanna García|Liddane|role|
4|9|Brian Tochi|Helicopter pilot|role|
4|9|Dat Phan|Guest voice|role|
4|11|James Woods|Themselves|self|His first visit to Quahog, by way of a trail of candy.
4|11|Patrick Stewart|Jean-Luc Picard|role|He repeats his "Star Trek" part.
4|11|Jonathan Frakes|William Riker|role|
4|11|Michael Dorn|Worf|role|
4|11|Gabrielle Union|Shauna Parks|role|
4|12|Adam Carolla|Death|role|
4|12|Jenna von Oy|Rory|role|She stands in for Rory in a "Gilmore Girls" spoof.
4|13|Carrie Fisher|Angela|role|Her first time as Peter's boss at the brewery.
4|13|Mía Maestro|Loka|role|
4|17|Robert Downey Jr.|Patrick Pewterschmidt|role|He called the show to offer his help because his son was a fan.
4|17|Bob Barker|Themselves|self|
4|17|Will Sasso|Todd|role|
4|18|Paula Abdul|Themselves|self|She sang "Opposites Attract" again so that Peter could join in.
4|18|Tom Bosley|Howard Cunningham|role|He repeats his "Happy Days" part.
4|18|Marion Ross|Marion Cunningham|role|She repeats her "Happy Days" part.
4|18|Sherman Hemsley|Themselves|self|
4|19|Frank Sinatra Jr.|Themselves|self|His first of three visits.
4|19|Don LaFontaine|Trailer announcer|role|
4|19|Mark Borchardt|Themselves|self|He came from the documentary "American Movie."
4|19|Mike Schank|Themselves|self|He came from the documentary "American Movie."
4|20|Tom Brady|Themselves|self|The real quarterback. Another actor is Brady in season 24.
4|20|Troy Brown|Themselves|self|
4|20|Carol Channing|Themselves|self|She boxes Mike Tyson.
4|20|Bob Costas|Themselves|self|
4|20|Jay Leno|Themselves|self|
4|20|Alexander Siddig|One of the Silly Nannies|role|
4|21|Bryan Cranston|Hal|role|He is back as the dad from "Malcolm in the Middle."
4|21|Alex Trebek|Themselves|self|
4|21|Adam Carolla|Death|role|
4|21|Christy Carlson Romano|One of Quagmire's dates|role|
4|22|Wallace Shawn|Bertram|role|
4|22|Chris Wedge|Scrat|role|He directed "Ice Age" and is the squirrel's own voice.
4|23|Kate Jackson|Mrs. King|role|She repeats her part from "Scarecrow and Mrs. King."
4|23|Frank Welker|Kermit the Frog and Fred Jones|role|
4|24|Betty White|Themselves|self|She reads Peter's novel as an audiobook.
4|24|Tamera Mowry|Book customer|role|
4|25|The Proclaimers|Guest voices|role|Twins Craig and Charlie Reid.
4|25|Michael Clarke Duncan|Guest voice|role|
4|25|Stark Sands|Justin Hackeysack|role|
4|26|Carrot Top|Themselves|self|
4|26|Bob Costas|Themselves|self|
4|27|Judith Light|Themselves|self|
4|28|Drew Barrymore|Themselves|self|
4|28|Noel Blanc|Elmer Fudd|role|His father, Mel Blanc, was the voice of Bugs Bunny.
4|28|Ron Livingston|Video store clerk|role|
4|29|Tori Spelling|Donna Martin|role|Back in the Peach Pit from "Beverly Hills, 90210."
4|29|Jennie Garth|Kelly Taylor|role|
4|29|Jason Priestley|Brandon Walsh|role|
4|29|René Auberjonois|Odo|role|
4|29|Larry Kenney|Lion-O|role|He was Lion-O in the original "ThunderCats."
4|29|Lynne Lipton|Cheetara|role|She was Cheetara in the original "ThunderCats."
4|30|Joy Behar|Themselves|self|
4|30|Michael Clarke Duncan|The stork|role|
4|30|Kiefer Sutherland|"24" narrator|role|He opens the TV version in the style of his own series.
5|1|Ellen Albertini Dow|Older woman|role|
5|2|Phyllis Diller|Thelma Griffin|role|
5|2|Gore Vidal|Themselves|self|
5|2|Tamera Mowry|Esther|role|
5|2|Gedde Watanabe|Guest voice|role|
5|3|Carrie Fisher|Guest voice|role|
5|4|Louis Gossett Jr.|Themselves|self|
5|4|Samm Levine|Joey|role|
5|5|Drew Barrymore|Jillian|role|Her first time as Brian's girlfriend.
5|5|Carrie Fisher|Angela|role|
5|6|Drew Barrymore|Jillian|role|
5|6|David Cross|Jerry Kirkwood|role|
5|6|Lauren Conrad|Guest voice|role|
5|6|Mindy Cohn|Guest voice|role|
5|7|Drew Barrymore|Jillian|role|
5|7|Lizzy Caplan|Guest voice|role|
5|8|Drew Barrymore|Jillian|role|
5|8|Garrett Morris|Headmaster|role|He filmed the scene, repeating a "Saturday Night Live" bit.
5|8|Tamera Mowry|Esther|role|
5|9|George Wendt|Norm Peterson|role|He is the only real voice from "Cheers" in the scene.
5|9|Rob Lowe|Stanford Cordray|role|
5|9|Connor Trinneer|Unlucky man in a cutaway|role|
5|9|Ted McGinley|Guest voice|role|
5|10|Phyllis Diller|Thelma Griffin|role|
5|10|Charles Durning|Francis Griffin|role|Francis dies in this one, but Durning came back.
5|10|Tamera Mowry|Waitress|role|
5|11|Michael Clarke Duncan|Fozzie Bear|role|The joke is how deep the bear's voice has become.
5|11|Keir Gilchrist|Kyle|role|
5|12|Hugh Hefner|Themselves|self|He recorded at home, and the crew matched the echo.
5|13|Roy Scheider|Themselves|self|He hosts a toilet training video.
5|14|Patrick Stewart|Peter with Stewart's voice|role|
5|14|Ben Stiller|Themselves|self|He is not in the credits.
5|15|Bill Engvall|Duke Dillon|role|
5|15|Gilbert Gottfried|A horse|role|
5|15|Drew Barrymore|Jillian|role|
5|16|Neil Patrick Harris|Barney Stinson|role|He repeats his "How I Met Your Mother" part.
5|16|Josh Radnor|Ted Mosby|role|He repeats his "How I Met Your Mother" part.
5|17|Keith Olbermann|Bob Grossbeard|role|
5|17|Carrie Fisher|Angela|role|
5|17|Don Most|Themselves|self|
5|17|Gary Newman|Man at a press conference|role|The studio president asked for a line.
5|18|Adam Carolla|Death|role|He sends Peter back to 1984.
6|1|Chevy Chase|Clark Griswold|role|He repeats his "Vacation" part.
6|1|Beverly D'Angelo|Ellen Griswold|role|She repeats her "Vacation" part.
6|1|Rush Limbaugh|Themselves|self|He hosts talk radio in a galaxy far away.
6|1|Mick Hucknall|Themselves|self|
6|1|Helen Reddy|Themselves|self|
6|2|Drew Barrymore|Jillian|role|
6|3|Jamie Farr|Themselves|self|
6|4|Patrick Stewart|Guest voice|role|
6|5|Patrick Stewart|Avery Bullock|role|He brings over his boss from "American Dad!"
6|5|Simon Cowell|Themselves|self|
6|5|Randy Jackson|Themselves|self|
6|5|Paula Abdul|Themselves|self|
6|6|Phyllis Diller|Thelma Griffin|role|Her last time as Peter's mother.
6|6|Carrie Fisher|Angela|role|
6|6|Gabriel Iglesias|Mexican man|role|
6|8|Ricardo Montalban|Mr. Cow|role|
6|8|Ted McGinley|Guest voice|role|
6|9|James Woods|Themselves|self|He steals Peter's identity.
6|9|Barry Manilow|Themselves|self|
6|11|Harvey Fierstein|Tracy Flannigan|role|
6|11|Chace Crawford|Guest voice|role|
6|12|Amanda Bynes|Anna|role|
6|12|Bryan Cranston|Guest voice|role|
6|12|Mae Whitman|Guest voice|role|
7|1|Kat Foster|Carolyn|role|
7|2|Paris Hilton|Guest voice|role|
7|2|Perez Hilton|Guest voice|role|
7|2|Niecy Nash|Guest voice|role|
7|3|Brian Blessed|Prince Vultan|role|He played the same hawkman in "Flash Gordon."
7|3|Gregory Jbara|Nazi guard, general, and a priest|role|
7|4|Joe Flaherty|Guest voice|role|
7|5|Johnny Knoxville|Themselves|self|The stunt goes badly.
7|6|Frank Sinatra Jr.|Themselves|self|
7|6|Debbie Reynolds|Mrs. Wilson|role|Her daughter, Carrie Fisher, is in the same episode.
7|6|Carrie Fisher|Angela|role|
7|6|Andy Dick|Themselves|self|
7|6|Bob Barker|Themselves|self|
7|6|Sinbad|Themselves|self|
7|6|Elisha Cuthbert|New Bedford|role|
7|6|Chace Crawford|Omar|role|
7|6|Kaylee DeFer|Dakota|role|
7|7|Don LaFontaine|Themselves|self|The episode aired months after he died.
7|7|Frank Welker|Megatron|role|He was the robot in the original "Transformers" cartoon.
7|7|J. P. Manoux|Alan Harper|role|
7|8|Seth Rogen|Peter with the Rogen gene|role|
7|8|Meredith Baxter|Themselves|self|
7|10|Fred Savage|Themselves|self|He is the actor behind Rush Limbaugh and many others.
7|10|Daniel Stern|Fred Savage's inner voice|role|The narrator of "The Wonder Years" answers back on the DVD.
7|10|Seth Rogen|Themselves|self|
7|10|Meredith Baxter|Themselves|self|
7|10|John Moschitta Jr.|Themselves|self|
7|10|Peter Chernin|Themselves|self|He ran the Fox Entertainment Group then.
7|11|Patrick Stewart|Themselves|self|All nine main actors of "The Next Generation" took part.
7|11|Jonathan Frakes|Themselves|self|
7|11|Brent Spiner|Themselves|self|
7|11|LeVar Burton|Themselves|self|
7|11|Michael Dorn|Themselves|self|
7|11|Marina Sirtis|Themselves|self|
7|11|Gates McFadden|Themselves|self|
7|11|Denise Crosby|Themselves|self|
7|11|Wil Wheaton|Themselves|self|
7|11|Rob Lowe|Themselves|self|He is in the live-action ending with Adam West.
7|13|Meredith Baxter|Elyse Keaton|role|She repeats her "Family Ties" part.
7|13|Chace Crawford|Jock, popular kid, and trainer|role|
7|13|Wentworth Miller|Jock and popular kid|role|
7|13|Camille Guaty|Gina|role|
7|13|Scott Grimes|Kevin Swanson|role|He is the third voice of Joe's son.
7|14|Lauren Conrad|Themselves|self|She is both a cartoon and live action.
7|14|Audrina Patridge|Themselves|self|She is both a cartoon and live action.
7|14|Jay Leno|Themselves|self|He filmed a live-action bit from his own show.
7|14|Jimmy Fallon|Themselves|self|He filmed a live-action bit from his own show.
7|14|Craig Ferguson|Themselves|self|He filmed a live-action bit from his own show.
7|14|Drew Barrymore|Jillian|role|
7|15|Richard Dreyfuss|Narrator|role|He repeats his job from "Stand by Me."
7|15|Roy Scheider|Themselves|self|Recorded shortly before he died. It was his last work on television.
7|15|George Wendt|Norm Peterson|role|
7|16|Eminem|Themselves|self|A cartoon of him hosted Fox's lineup with Stewie that night.
8|2|Charles Durning|Francis Griffin|role|
8|2|Ben Stein|Rabbi Goldberg|role|
8|2|William Woodson|Super Friends announcer|role|
8|3|Dan Aykroyd|Themselves|self|He and Chevy Chase turn out to be real spies.
8|3|Chevy Chase|Themselves|self|
8|3|James Lipton|Themselves|self|He appears in live action to say one word, "improv."
8|4|Nana Visitor|Rita|role|
8|6|Mae Whitman|Anna Lee|role|
8|6|Thomas F. Wilson|First Step|role|He was Biff in "Back to the Future."
8|6|Brittany Snow|Candy|role|
8|6|John Bunnell|Guest voice|role|
8|6|Rich Little|Themselves|self|Peter thinks he is the ghost of Ronald Reagan.
8|7|Nana Visitor|Brenda|role|Kaitlin Olson later took over as Quagmire's sister.
8|8|Chris Matthews|Themselves|self|
8|8|Nathan Gunn|Opera singer|role|
8|9|Hugh Laurie|Dr. Gregory House|role|
8|9|Jim Parsons|Sheldon Cooper|role|
8|9|Johnny Galecki|Leonard Hofstadter|role|
8|10|Dwayne Johnson|Themselves|self|He acts out a banned scene with dolls, in live action.
8|11|Allison Janney|"Teen People" editor|role|
8|11|Chace Crawford|Luke|role|
8|11|Camille Guaty|Gina|role|
8|12|Andrea Fay Friedman|Ellen|role|It was her first voice part.
8|13|Anne Hathaway|Mother Maggie|role|
8|13|Mae Whitman|Julie|role|
8|13|Lucas Grabeel|Anthony|role|
8|13|Colin Ford|Randall|role|
8|13|Stephen Bishop|Themselves|self|He recorded "It Might Be You" again for the show.
8|14|Carrie Fisher|Angela|role|Her biggest episode.
8|14|Richard Dreyfuss|Themselves|self|Peter films him by accident in a bathroom.
8|14|Harvey Levin|Themselves|self|He runs "TMZ."
8|15|James Woods|Themselves|self|
8|15|Elijah Wood|Themselves|self|
8|15|Charlie Sheen|Themselves|self|
8|15|Danielle Panabaker|James Woods's daughter|role|She had been his daughter on the drama "Shark," too.
8|16|Anne Hathaway|Themselves|self|
8|16|Jason Mraz|Guy with a hat|role|
8|19|David Lynch|Gus the bartender|role|Gus came over from "The Cleveland Show."
8|19|Sanaa Lathan|Donna|role|
8|19|Marc Alaimo|The Dean|role|
8|19|Ioan Gruffudd|Guest voice|role|
8|20|James Woods|Themselves|self|
8|20|James Caan|Themselves|self|
8|20|John Bunnell|Themselves|self|
8|20|Joe Flaherty|Western Union man|role|He repeats his part from "Back to the Future Part II."
8|0|Julia Sweeney|Naomi Robinson|role|
8|0|Michael York|Nature narrator|role|
8|0|Wil Wheaton|Protester|role|
9|1|James Woods|Themselves|self|It is his party, and he is the first suspect.
9|1|Drew Barrymore|Jillian|role|
9|1|Ashley Tisdale|Priscilla|role|
9|1|Patrick Stewart|The cat|role|The cat is a professor, a nod to his "X-Men" part.
9|2|Rush Limbaugh|Themselves|self|
9|2|Rainn Wilson|Dwight Schrute|role|He repeats his part from "The Office."
9|2|Shelley Long|Carol Brady|role|She repeats her part from "The Brady Bunch Movie."
9|4|Christina Milian|Esther|role|
9|4|Patrick Stewart|Dick Pump|role|
9|4|Nana Visitor|Justin's mother|role|
9|5|Carrie Fisher|Angela|role|
9|6|Bill Maher|Themselves|self|Filmed in live action on his real set.
9|6|Arianna Huffington|Themselves|self|She sits on the panel in live action.
9|6|Dana Gould|Themselves|self|He sits on the panel in live action.
9|6|Ashley Tisdale|Kelly|role|
9|7|Ron MacFarlane|The narrator|role|Seth MacFarlane's father, in live action.
9|7|David Boreanaz|Themselves|self|
9|7|Bruce McGill|Santa Claus|role|
9|7|Drew Barrymore|Jillian|role|
9|7|Carrie Fisher|Angela|role|
9|7|Will Ryan|Winnie the Pooh|role|
9|7|Nana Visitor|A mother|role|
9|8|Drew Carey|Themselves|self|
9|8|Yvette Nicole Brown|Woman|role|
9|9|Helen Reddy|Themselves|self|
9|10|Adam Carolla|Death|role|
9|10|Carrie Fisher|Angela|role|
9|10|Jessica Stroup|Crowd member|role|
9|10|Laura Vandervoort|Support group member|role|
9|11|Alan Tudyk|German pilot|role|
9|12|Patrick Stewart|Susie Swanson|role|He is what goes on in the baby's head.
9|12|Colin Ford|Kid|role|
9|13|Carrie Fisher|Angela|role|
9|13|Nina Dobrev|Gina|role|
9|13|Laura Vandervoort|Bully|role|
9|14|Cheryl Tiegs|Themselves|self|She is Quagmire's lost love.
9|14|Drew Barrymore|Jillian|role|
9|14|Jessica Stroup|Denise|role|
9|14|Frank Welker|Megatron|role|
9|15|Robert Loggia|Themselves|self|In live action.
9|15|Julie Hagerty|Carol|role|
9|15|Michael Gross|Steven Keaton|role|He repeats his "Family Ties" part.
9|15|Meredith Baxter|Elyse Keaton|role|
9|15|Sarah Ramos|Teenage girl|role|
9|16|Wallace Shawn|Bertram|role|
9|16|Joe Flaherty|Vatican worker|role|
9|18|Carrie Fisher|Angela|role|She was Princess Leia in the films, but here she is Mon Mothma.
9|18|Patrick Stewart|Jean-Luc Picard|role|
9|18|Michael Dorn|Worf|role|
9|18|Rush Limbaugh|The rancor|role|
9|18|Anne Hathaway|Blonde woman|role|
9|18|Mary Hart|Themselves|self|
10|1|Judy Greer|Dancer|role|
10|1|Chris O'Dowd|Guest voice|role|
10|3|Kaitlin Olson|Brenda|role|
10|4|Ryan Reynolds|Themselves|self|He moves in across the street.
10|6|Patrick Stewart|Susie Swanson|role|
10|6|Scott Grimes|Kevin Swanson|role|
10|6|Julie Hagerty|Carol|role|
10|7|Ari Graynor|Woman|role|
10|7|Missi Pyle|Woman|role|
10|8|Bob Gunton|The warden|role|He was the warden in "The Shawshank Redemption."
10|9|R. Lee Ermey|Drill sergeant|role|A nod to his part in "Full Metal Jacket."
10|9|Adam Carolla|Death|role|
10|9|Joel David Moore|Old man watching "Avatar"|role|He was in "Avatar."
10|9|Jack Carter|Old man|role|
10|11|Marlee Matlin|Stella|role|
10|11|Sara Fletcher|Kate|role|
10|11|Nana Visitor|Kate's mother|role|
10|11|Jessica Barth|Sookie Stackhouse|role|
10|12|Rob Corddry|Ben|role|
10|12|Judy Greer|Hope|role|
10|12|Nicole Sullivan|Louise Sawyer|role|
10|13|Elliot Page|Lindsey|role|
10|13|James Woods|Themselves|self|
10|13|Mark Harmon|Leroy Jethro Gibbs|role|He repeats his "NCIS" part.
10|13|Sanaa Lathan|Clair Huxtable|role|
10|14|Ricky Gervais|Billy Finn|role|
10|14|Lucy Davis|Joanne Finn|role|She worked with Ricky Gervais on the British version of "The Office."
10|15|Scott Bakula|Themselves|self|In live action.
10|16|Eddie Kaye Thomas|Barry Robinson|role|He is Barry on "American Dad!"
10|16|Robert Wu|Charles Yamamoto|role|
10|18|Katharine McPhee|Mother Maggie|role|
10|19|Cate Blanchett|Penelope|role|
10|20|Omid Abtahi|Prince Faisal|role|
10|21|Alexa Ray Joel|Young girl|role|
10|22|Jeff Ross|Themselves|self|
10|23|Anna Kendrick|Nora|role|
11|1|Elizabeth Banks|Pam Fishman|role|
11|1|Martin Spanjers|Ben Fishman|role|
11|2|Dan Castellaneta|Homer Simpson|role|His first time as Homer on this show.
11|2|Jon Hamm|Themselves|self|
11|2|J. J. Abrams|Themselves|self|
11|2|Sandra Bernhard|Themselves|self|
11|2|Dick Wolf|Themselves|self|
11|2|Mark Burnett|Themselves|self|
11|2|Billy Gardell|Mike Biggs|role|He repeats his "Mike & Molly" part.
11|2|Michael Clarke Duncan|Co-worker in cowboy boots|role|Recorded in May 2012. He died before it aired.
11|3|John de Lancie|Pewterschmidt executive|role|
11|4|Lacey Chabert|Meg|role|She is credited with the part she left after season 1.
11|5|Patrick Stewart|Susie Swanson|role|
11|5|Will Sasso|Bobby Briggs|role|
11|5|Jim Parsons|Hijacker|role|
11|6|Johnny Depp|Edward Scissorhands|role|He came back to his 1990 movie part for one gag.
11|7|Christina Milian|Esther|role|
11|7|Emily Osment|One of Quagmire's dates|role|
11|8|Ryan Reynolds|Overweight man|role|
11|8|Ellen Albertini Dow|Aunt Helen|role|
11|9|Brian Williams|Themselves|self|
11|10|Alan Bennett|Themselves|self|The playwright recorded his part in London.
11|11|Sofía Vergara|Flower seller|role|
11|11|Megan Hilty|Helen Keller's teacher|role|
11|12|Drew Barrymore|Jillian|role|
11|12|Jessica Biel|Brooke|role|
11|12|Kat Foster|Carolyn|role|
11|12|Cheryl Tiegs|Themselves|self|
11|12|Nana Visitor|Rita|role|
11|12|Jessica Stroup|Denise|role|
11|12|Keir Gilchrist|Toby|role|
11|13|Anne Murray|Themselves|self|Stewie and Brian cannot stop listening to her.
11|14|Giovanni Ribisi|Randy|role|
11|14|Christine Baranski|Themselves|self|
11|14|Robert Loggia|Themselves|self|In live action.
11|15|Omid Abtahi|Mahmoud|role|
11|15|Bob Costas|Themselves|self|
11|16|Padma Lakshmi|Themselves|self|
11|17|Mike Judge|Hank Hill|role|He created "King of the Hill."
11|17|Bill Maher|Themselves|self|
11|17|Wendy Schaal|Francine Smith|role|She is Francine on "American Dad!"
11|17|Scott Grimes|Steve Smith|role|He is Steve on "American Dad!"
11|18|Carly Simon|Themselves|self|
11|19|Tim Gunn|Themselves|self|
11|22|Hank Azaria|Reginald Barrington|role|
11|22|Emma Roberts|Amanda Barrington|role|
11|22|Tom Hiddleston|Statue of Peter's ancestor|role|
11|22|Sean Bean|Portrait of Peter's ancestor|role|
11|22|Nick Cannon|Themselves|self|
11|22|Sharon Osbourne|Themselves|self|
11|22|Howie Mandel|Themselves|self|He is only in the uncensored version.
12|1|Lea Thompson|Lorraine McFly|role|She repeats her "Back to the Future" part.
12|1|Yvette Nicole Brown|Treasure|role|
12|2|Carrie Fisher|Angela|role|
12|2|Patrick Stewart|Narrator|role|
12|3|Adam Levine|Themselves|self|
12|4|Jeff Daniels|Themselves|self|
12|4|Christina Milian|Esther|role|
12|4|Scott Grimes|Mike Pulaski|role|
12|5|Michelle Dockery|British woman|role|
12|6|Tony Sirico|Vinny|role|The dog was written to suit his voice.
12|6|Yvette Nicole Brown|Mourner|role|
12|7|Tony Sirico|Vinny|role|
12|7|Conan O'Brien|Themselves|self|Peter and Quagmire's act breaks up on his show.
12|7|Nick Kroll|Ricky|role|
12|8|Tony Sirico|Vinny|role|
12|9|Carrie Fisher|Angela|role|
12|9|Marlee Matlin|Stella|role|
12|11|Liam Neeson|Themselves|self|
12|11|Ashley Benson|Dakota|role|
12|11|Emily Osment|Cheyenne|role|
12|11|Lucas Grabeel|Cameron|role|
12|12|Lauren Bacall|Evelyn|role|She did no television work after it.
12|12|Ariana Grande|Italian daughter|role|
12|13|Adam Carolla|Death|role|
12|13|C.J. Spiller|Themselves|self|He was a Buffalo Bill at the time.
12|13|Mario Williams|Themselves|self|He was a Buffalo Bill at the time.
12|13|Emily Osment|Carrie Underwood|role|
12|15|Cary Elwes|Dr. Watson|role|
12|15|Carrie Fisher|Angela|role|
12|15|Marlee Matlin|Stella|role|
12|16|Bryan Cranston|Themselves|self|In live action.
12|16|Patrick Stewart|Cutaway narrator|role|
12|16|Freddy Rodríguez|Handy Manny|role|
12|17|Dennis Farina|Themselves|self|It was his last television role.
12|18|Keke Palmer|Pam|role|
12|18|Cedric Yarbrough|Lobster|role|
12|20|Sanaa Lathan|Donna|role|
12|21|Isaac Hempstead-Wright|Aidan|role|
12|21|David Thewlis|British father|role|
12|21|Rick Springfield|Themselves|self|He sings a new version of "Jessie's Girl."
13|1|Dan Castellaneta|Homer Simpson and others|role|Most of the "Simpsons" cast came along for the crossover.
13|1|Julie Kavner|Marge Simpson|role|
13|1|Nancy Cartwright|Bart Simpson and others|role|
13|1|Yeardley Smith|Lisa Simpson|role|
13|1|Hank Azaria|Moe, Chief Wiggum, and others|role|
13|1|H. Jon Benjamin|Bob Belcher|role|He brings Bob over from his own show.
13|1|Julie Bowen|Claire Dunphy|role|
13|1|James Woods|Themselves|self|
13|2|Glenn Howerton|Blake Walker|role|
13|2|Maya Rudolph|JoAnne Shalit|role|
13|2|Mason Cook|Boy in a wheelchair|role|
13|3|Connie Britton|Themselves|self|Peter eats her hair.
13|3|Ana Ortiz|Cinnamon|role|
13|3|Carl Lumbly|Loan officer|role|
13|3|Emily Osment|Girl on TV|role|
13|4|Yvette Nicole Brown|Jerome's mother|role|
13|6|Jeff Garlin|Themselves|self|
13|6|Glenn Howerton|Massage chair guy|role|
13|6|Emily Osment|Carrie Underwood|role|She is also a girl in a Santa hat.
13|6|Ana Gasteyer|Speed dater|role|
13|7|Tony Sirico|Themselves|self|He turns up in two live-action gags.
13|7|Hank Azaria|Nigel Harpington|role|
13|8|Emily Osment|Ruth|role|
13|8|Bruce McGill|Member of Lincoln's cabinet|role|
13|8|Glenn Howerton|Member of Lincoln's cabinet|role|
13|8|DJ Qualls|Centipede|role|
13|10|Allison Janney|Crystal Quagmire|role|
13|10|Emily Osment|Kira|role|
13|11|Nat Faxon|Villain in a Jet Li scene|role|
13|12|Harvey Fierstein|Buster Keaton|role|
13|14|Lea Thompson|Lorraine McFly|role|
13|15|Chris Hardwick|Johnny Lawrence|role|
13|16|Cristin Milioti|Karen and Andrea|role|
13|16|T.J. Miller|Volcano|role|
13|17|Liam Neeson|Themselves|self|Peter wants to fight him.
13|18|Mae Whitman|Kimi|role|
13|18|Michael Bublé|Bublé Wrap|role|
13|18|Sanaa Lathan|Donna|role|
14|1|Sanaa Lathan|Donna|role|
14|2|Ed O'Neill|Bud Swanson|role|
14|2|Cary Elwes|Charles Dickens|role|
14|4|John Mellencamp|Themselves|self|
14|4|Emily Osment|Hiker in a movie|role|
14|6|Kate McKinnon|Karen Griffin|role|
14|6|Belita Moreno|Rosario Vargas|role|
14|8|Joe Buck|Sports announcer|role|
14|10|Margaret Cho|Sujin|role|
14|10|Ashton Kutcher|Themselves|self|In live action.
14|10|Sung Kang|Soap opera actor|role|
14|10|C.S. Lee|Soap opera actor|role|
14|10|Carrie Fisher|Angela|role|
14|12|Neil deGrasse Tyson|Themselves|self|
14|12|Chad L. Coleman|Gunman|role|
14|12|Martha MacIsaac|Patty|role|
14|12|Christina Milian|Esther|role|
14|13|Carl Reiner|Old man|role|
14|13|Kate McKinnon|Philippa|role|
14|13|Tia Carrere|Hawaiian woman|role|
14|14|Jay Leno|Mayor Jay Leno|role|It is a different man with the same name.
14|14|Julie Hagerty|Carol|role|
14|14|Cary Elwes|Edison's assistant|role|
14|15|Glenn Close|Themselves|self|She asked for a smaller chin and nose on the drawing.
14|16|Katharine Ross|Mrs. Abbott|role|Her husband, Sam Elliott, later became the mayor of Quahog.
14|16|Mary Kay Place|Woman in the car|role|
14|17|Paget Brewster|Gretchen Mercer|role|The press release had named a different actor.
14|18|Ken Marino|Dallas Portland|role|
14|19|Liam Payne|Themselves|self|
14|19|Louis Tomlinson|Themselves|self|
14|19|Simon Cowell|Themselves|self|
14|20|Sheetal Sheth|Padma|role|She is also a tapeworm.
14|20|Anil Kapoor|Themselves|self|
14|20|Barkhad Abdi|Abduwali Muse|role|He repeats his "Captain Phillips" part.
14|20|Russell Peters|Padma's father|role|
14|20|Rob Huebel|Leader of a meeting|role|
15|1|Amy Schumer|Crew leader|role|She was in three animated Fox shows on one night.
15|1|Tony Sirico|Vinny|role|His last time as the dog.
15|1|Nolan North|The Turtlenecks|role|
15|1|Nicole Byer|Airport security worker|role|
15|1|Jenna Lamia|Mrs. Wong|role|
15|2|Kyle Chandler|Coach Doyle|role|
15|2|Frank Sinatra Jr.|Themselves|self|His last visit. It aired after he died.
15|4|David Tennant|The Doctor|role|
15|4|Gary Newman|Themselves|self|He ran Fox's television business.
15|4|Dana Walden|Themselves|self|She ran Fox's television business.
15|4|James Woods|Themselves|self|
15|5|Mark-Paul Gosselaar|Zack Morris|role|He repeats his "Saved by the Bell" part.
15|6|Sean Penn|Themselves|self|
15|7|Heléne Yorke|Waitress|role|
15|8|Carrie Fisher|Angela|role|
15|9|David Lynch|Themselves|self|
15|9|Kate McKinnon|Farmer's date|role|
15|9|Ty Simpkins|The Little Drummer Boy|role|
15|10|Stephen Curry|Themselves|self|
15|10|Sanaa Lathan|Donna|role|
15|11|Rob Gronkowski|Themselves|self|He moves in behind the Griffins.
15|11|Chris Gronkowski|Themselves|self|
15|11|Dan Gronkowski|Themselves|self|
15|11|Glenn Gronkowski|Themselves|self|
15|11|Gordon Gronkowski|Themselves|self|He is the father of the football brothers.
15|12|Flea|Themselves|self|
15|12|Marlee Matlin|Stella|role|
15|13|Carrot Top|Themselves|self|
15|13|Ed Westwick|Football player and wedding officiant|role|
15|13|Robert Wu|Mr. Washee Washee|role|
15|13|Colin Ford|Football player|role|
15|13|Martha MacIsaac|Patty|role|
15|14|Christina Pickles|Queen Elizabeth II|role|
15|14|Heléne Yorke|Sandra|role|
15|15|Nat Faxon|Coach Herrera|role|
15|15|Ana Ortiz|Maid|role|
15|15|Heléne Yorke|Woman on a date|role|
15|15|Will Sasso|Doctor|role|
15|15|Mae Whitman|Jingle singers and a kidnapped woman|role|
15|16|Neil Brown Jr.|Athlete with too much money|role|
15|16|Martha MacIsaac|Patty|role|
15|16|Christina Milian|Esther|role|
15|17|Carl Reiner|Fantasy baseball coach|role|
15|17|Wade Boggs|Themselves|self|
15|17|Lenny Clarke|Fantasy baseball coach|role|
15|17|Carrie Fisher|Angela|role|
15|18|Kiernan Shipka|Meg's bully|role|She sings as a cheerleader, too.
15|18|Anders Holm|Superintendent|role|
15|18|Jermaine Fowler|Kid|role|
15|18|Colin Ford|Kid|role|
15|18|Wendy Schaal|Secretary|role|
15|18|Martha MacIsaac|Patty|role|
15|18|Christina Milian|Esther|role|
15|19|Aimee Garcia|Isabella|role|
15|20|Portia de Rossi|Bonnie's prank call voice|role|Bonnie only sounds like this on the phone.
15|20|Olesya Rulin|Russian Meg|role|She was born in Moscow.
15|20|Sanaa Lathan|Donna|role|
16|1|Bill Maher|Themselves|self|
16|1|Louis C.K.|Themselves|self|
16|1|Ty Burrell|Themselves|self|In live action.
16|1|Julie Bowen|Themselves|self|
16|1|Sofía Vergara|Themselves|self|
16|1|Christina Pickles|Maggie Smith's left eye|role|Each eye has its own actor.
16|1|Miriam Margolyes|Maggie Smith's right eye|role|Each eye has its own actor.
16|1|Asa Akira|Themselves|self|In live action.
16|2|Chris Diamantopoulos|Stryker Foxx|role|
16|2|Kathleen Turner|Peter with Turner's voice|role|
16|3|Chris Diamantopoulos|Fievel|role|
16|3|Robert Wu|Waiter at Wu's Chinese Restaurant|role|
16|3|Sanaa Lathan|Donna|role|
16|4|Ryan Reynolds|Themselves|self|
16|5|Carrie Fisher|Angela|role|
16|7|Kristen Bell|Martha|role|
16|7|Iwan Rheon|John Lennon and George Harrison|role|He is the ring announcer, too.
16|7|Jeff Probst|Themselves|self|He recaps Brian's life as if it were "Survivor."
16|9|Carrie Fisher|Angela|role|Her last performance as Angela.
16|9|Norm Macdonald|Themselves|self|He had been the first voice of Death.
16|9|Jay Pharoah|Kanye Canes|role|
16|9|David Mazouz|Peter's co-worker|role|
16|10|Amanda Seyfried|Ellie|role|
16|11|Danny Trejo|Themselves|self|In live action.
16|11|Dikembe Mutombo|Themselves|self|
16|12|Ian McKellen|Dr. Cecil Pritchfield|role|He is Stewie's therapist for nearly the whole episode.
16|13|Tom Ellis|Oscar Wilde|role|
16|13|Tom Hollander|Distinguished man|role|
16|14|Kenny Loggins|Themselves|self|
16|14|Eric Dane|Themselves|self|
16|16|Sanaa Lathan|Donna|role|
16|18|Chris Diamantopoulos|Parker Stanton|role|
17|1|Casey Wilson|Jess|role|
17|2|Casey Wilson|Jess|role|
17|4|Kyrie Irving|Vernon the water bear|role|He was playing for the Boston Celtics.
17|4|Patrick Stewart|Patrick the water bear|role|
17|4|Gilbert Gottfried|Dog whistle|role|
17|6|Scott Grimes|Kevin Swanson|role|
17|7|Tara Lipinski|Themselves|self|
17|8|Christine Baranski|Newport heiress|role|
17|8|Christina Pickles|Newport heiress|role|
17|8|Wendy Schaal|Newport heiress|role|
17|8|Sanaa Lathan|Donna|role|
17|9|Bryan Cranston|Bert|role|He took over the brewery after Angela.
17|9|Niecy Nash|Sheila|role|She took over the brewery beside Bert.
17|9|Billy Eichner|Themselves|self|
17|9|Sanaa Lathan|Fan|role|
17|9|Tara Strong|Fan|role|
17|12|Charlet Chung|Brittany hologram|role|
17|13|H. Jon Benjamin|Bob Belcher|role|
17|13|Bryan Cranston|Bert|role|
17|13|Niecy Nash|Sheila|role|
17|14|Bryan Cranston|Bert|role|
17|14|Niecy Nash|Sheila|role|
17|14|Sanaa Lathan|Donna|role|
17|14|Ross Marquand|Slinky|role|
17|15|Mandy Moore|Courtney|role|
17|15|Casey Wilson|Gymnast's mother|role|
17|16|Sarah Paulson|Themselves|self|She is also prosecutor Marcia Clark, her Emmy-winning part.
17|17|Judy Greer|Luna Bar lover|role|
17|18|Sanaa Lathan|Donna|role|
17|19|Sam Elliott|Themselves|self|He narrates parts of Brian's Hummer story.
17|19|Denis Leary|Car mechanic|role|
17|20|Julie Hagerty|Carol|role|
18|1|Kenny Loggins|Themselves|self|
18|1|Alan Parsons|Themselves|self|
18|1|Nick Viall|Themselves|self|
18|1|Lucas Grabeel|Chad|role|
18|1|Bryan Cranston|Bert|role|
18|1|Niecy Nash|Sheila|role|
18|1|Sanaa Lathan|Donna|role|
18|2|Robert Herjavec|Themselves|self|
18|2|Bryan Cranston|Bert|role|
18|2|Scott Grimes|Kevin Swanson|role|
18|2|Carlos Alazraqui|Chef|role|He was Mr. Weed until season 3.
18|4|Judy Greer|Themselves|self|
18|4|Gary Newman|Themselves|self|
18|4|Dana Walden|Themselves|self|
18|4|Bryan Cranston|Bert|role|
18|4|Emily Osment|Ruth|role|
18|4|Martha MacIsaac|Patty|role|
18|6|Mike Judge|Beavis and Butt-Head|role|He created the pair and does both voices.
18|6|Daisy Fuentes|Themselves|self|
18|8|Danny Trejo|Clint Beltran|role|
18|8|Hank Azaria|Superintendent Chalmers|role|He is Chalmers on "The Simpsons."
18|8|Nat Faxon|Neo-Nazi|role|
18|8|Carlos Alazraqui|Warden|role|
18|9|Jimmy Connors|Themselves|self|
18|11|Christopher Meloni|George Townsend|role|
18|14|Kevin Nealon|Themselves|self|
18|14|Dan Castellaneta|Homer Simpson|role|
18|14|Alex Pettyfer|Troy|role|
18|14|Khary Payton|King and baseball player|role|
18|15|Judy Greer|Bozo's client and an assistant|role|
18|15|Brett Gelman|Escape room guy|role|
18|15|Robert Wu|Korean general|role|
18|16|Bryan Cranston|Bert|role|He is also a judge.
18|16|Khary Payton|Father|role|
18|16|Ross Marquand|Indiana Jones|role|
18|16|Martha MacIsaac|Airport announcer|role|
18|17|Alfred Molina|Panamanian man|role|
18|17|Dan Castellaneta|Homer Simpson|role|
18|18|Lucas Grabeel|Student|role|
18|19|Stephanie Beatriz|Restaurant hostess|role|
18|19|Liam McIntyre|Wombat|role|
18|19|Edie McClurg|Themselves|self|
19|7|Sam Elliott|Wild West|role|Quahog's new mayor, and he stayed in office.
19|8|Lou Diamond Phillips|Narragansett leader|role|
19|16|Cary Elwes|Mr. Henderson|role|
19|16|Judy Greer|Mrs. Henderson|role|
19|17|Richard Marx|Themselves|self|He plays "Right Here Waiting."
19|19|Tracie Thoms|Pouncy|role|
20|1|H. Jon Benjamin|Doug's Sterling Archer impression|role|Doug's own voice, Chris Parnell, is his castmate on "Archer."
20|3|Haley Tju|Party guest|role|
20|5|Patton Oswalt|Tyler|role|
20|8|Peter Macon|Preston Lloyd|role|
20|8|Leslie Uggams|Themselves|self|The Griffins join in on the closing song.
20|13|Jay Pharoah|Brick Baker|role|
20|13|Wendie Malick|Judge|role|The publicity spelled her first name wrong.
20|15|Zachary Levi|Seymour|role|
20|15|Jay Pharoah|Reverend Lucius|role|
20|17|Elizabeth Gillies|Alana Fitzgerald|role|
20|17|Mike Judge|Hank Hill|role|He created "King of the Hill."
20|18|Justin Hartley|Jamie|role|He is Jamie's identical twin, too.
21|1|Mario Lopez|Themselves|self|A gag asks for an answering machine message in his voice.
21|2|Haley Joel Osment|Blockbuster employee|role|His first visit since he was a child actor.
21|4|Naomi Ekperigin|Therapist|role|
21|7|Toks Olagundoye|Auctioneer|role|
21|8|Emmy Raver-Lampman|Mary Elizabeth Becca Ryan|role|
21|9|Nicole Sullivan|Amber|role|
21|12|Sam Elliott|Wild West|role|
21|12|Gerald McRaney|Old West|role|
21|12|Tony Hale|Allen|role|
21|13|Jay Pharoah|Timothy Q. Mouse|role|
21|14|Gilbert Gottfried|One of Stewie's personalities|role|It aired after he died, and the episode is dedicated to him.
21|16|Richard Kind|Rabbi Goldstein|role|
21|17|Casey Wilson|Dottie|role|
21|18|Karan Brar|Chase|role|
21|18|Jay Pharoah|Moses Beauford|role|
21|19|Martha Plimpton|Stephanie|role|
22|2|Jay Pharoah|Store manager|role|
22|4|Henry Winkler|Leader of the retirees|role|
22|5|Chris Daughtry|Themselves|self|Lois had been a fan since season 15.
22|6|Casey Wilson|One of Mark Wahlberg's sisters|role|
22|10|Patton Oswalt|Employee|role|
22|11|Jack Quaid|Popular student|role|
22|11|Jimmy Tatro|Popular student|role|
23|0|Glen Powell|Patrick McCloskey|role|
23|0|Derek Jacobi|Rupert|role|Stewie's teddy bear finally talks.
23|0b|Debra Wilson|Widow Lloyd|role|
23|2|Casey Wilson|Shellie Barnes|role|
23|4|Sir Mix-a-Lot|Themselves|self|
23|5|Amir Talai|Nugget|role|
23|6|Pete Davidson|Themselves|self|
23|10|Patton Oswalt|Remy|role|He repeats his "Ratatouille" part.
23|10|Sanaa Lathan|Donna|role|
23|15|Keith David|Commander Bensinger|role|
23|16|Kyle Chandler|Coach Taylor|role|
23|18|Stephen Root|Professor O'Callaghan|role|
24|0|Sanaa Lathan|Donna|role|
24|0b|Lainey Wilson|Street performer|role|Her song opens the story.
24|5|Alfred Molina|Dr. Snelling|role|
24|6|Chris Diamantopoulos|Sauron|role|
24|6|Allison Munn|Nurse|role|She is in a sketch on Quagmire's variety show.
24|9|Melissa Fumero|Carmen Perez|role|
24|9|Alfred Molina|Carmen's father|role|
24|9|Alanna Ubach|Carmen's mother|role|
24|9|Carlos Alazraqui|Brian with a Cuban accent|role|He was once the voice of Mr. Weed.
24|11|Sydney Sweeney|Sydney|role|
24|11|Alana Haim|Odette|role|
25|0|Kieran Culkin|The Devil|role|
`;
// Real people who were only imitated, or who appear only in old footage or recordings. None of them took part in that episode.
// season|episode|who|imitated or old footage|who did the voice (empty for old footage)|short note (may be empty)
const NOT_GUESTS_RAW = String.raw`
1|2|William Shatner|imitated|Seth MacFarlane|The show's Captain Kirk is an impression.
1|7|Ann Landers|imitated|Mary Scheer|
2|3|Randy Newman|imitated|Will Sasso|He had been doing the impression on "MADtv."
2|11|Kate Moss|imitated|Rachael MacFarlane|
3|2|Joan Rivers|imitated|Louise DuArt|
3|2|Melissa Rivers|imitated|Olivia Hack|
3|15|Bea Arthur|imitated|Alex Rocco|She is cast as Peter in the TV movie about Joe.
3|20|Andy Rooney|imitated|Michael McKean|
4|1|Mel Gibson|imitated|André Sogliuzzo|
4|1|Chris Tucker|imitated|André Sogliuzzo|
4|5|Randy Savage|imitated|Fred Tatasciore|
4|18|Lindsay Lohan|imitated|Sarah Utterback|
4|21|Jane Kaczmarek|imitated|Beth Littleford|She turned the scene down, though Bryan Cranston said yes.
5|9|Gene Kelly|old footage||Stewie dances with him in a scene from "Anchors Aweigh."
5|9|Tom Kenny|old footage||SpongeBob's lines are old recordings.
5|9|Bill Fagerbakke|old footage||Patrick Star's lines are old recordings.
5|9|Woody Harrelson|imitated|Dave Wittenberg|George Wendt came back for the same "Cheers" scene, but he did not.
5|13|Bill Clinton|imitated|Seth MacFarlane|The producers asked the real one first.
5|13|Conway Twitty|old footage||His first concert clip on the show.
6|1|Leslie Nielsen|old footage||His lines from "Airplane!" are a recording.
6|7|Conway Twitty|old footage||
6|9|David Letterman|imitated|David Van Dam|
7|2|Dane Cook|imitated|Ike Barinholtz|
7|2|Star Jones|imitated|Debra Wilson|
7|9|Conway Twitty|old footage||
7|10|Al Gore|imitated|Ed Helms|
7|14|Heidi Montag|imitated|Kate Todd|
7|14|Lindsay Lohan|imitated|Sarah Utterback|Her second time doing the part.
8|4|Bruce Willis|old footage||The scene comes straight from "Die Hard."
8|4|Reginald VelJohnson|old footage||The scene comes straight from "Die Hard."
8|4|Hart Bochner|old footage||The scene comes straight from "Die Hard."
8|4|Paul Gleason|old footage||The scene comes straight from "Die Hard."
8|4|Bobby Brown|imitated|Tico Wells|
8|5|Miley Cyrus|imitated|Candace Marie|She won the part at an audition.
8|10|Tiffani Thiessen|imitated|Adrianne Palicki|
8|12|Estelle Harris|imitated|Michele Lee|The real one had been Death's mother in season 3.
8|20|Tom Selleck|old footage||The clip is from "Her Alibi."
8|20|Dolph Lundgren|old footage||The clip is from "Rocky IV."
8|20|Brigitte Nielsen|old footage||The clip is from "Rocky IV."
9|2|Nancy Pelosi|imitated|Nana Visitor|
9|17|David Bowie|old footage||The whole "Dancing in the Street" video plays.
9|17|Mick Jagger|old footage||The whole "Dancing in the Street" video plays.
9|18|John Williams|imitated|Bruce McGill|
9|18|Conway Twitty|old footage||
10|5|Lacey Chabert|old footage||Her lines are reused from the first episode, and she was credited.
10|13|David Strathairn|imitated|David Herman|
11|6|Justin Bieber|imitated|Hunter Gomez|
11|14|Kelly Ripa|imitated|Jill Talley|The real one had been a guest in season 3.
11|19|Kathleen Turner|imitated|Fred Tatasciore|The real one came to the show in season 16.
11|19|Archie Manning|imitated|Fred Tatasciore|
12|11|Joe Pesci|imitated|Jim Breuer|He was known for the impression on "Saturday Night Live."
12|13|Carrie Underwood|imitated|Emily Osment|
13|10|Al Jarreau|imitated|Kevin Michael Richardson|
13|12|Buster Keaton|imitated|Harvey Fierstein|The joke is what a silent star might have sounded like.
14|1|Javier Bardem|imitated|Jon Daly|
14|14|Oliver Platt|imitated|Jon Daly|
14|20|Chris Martin|imitated|Cary Elwes|
14|20|Jeb Bush|imitated|Dan Nainan|
15|3|Billy Bush|old footage||
16|1|Shonda Rhimes|imitated|Frances Callier|The character says a white actor is doing the voice, which is not true.
16|1|Alec Baldwin|imitated|Jonathan Kite|
16|2|Jonathan Goldsmith|imitated|Ignacio Serricchio|
16|9|Patrick Swayze|imitated|Don Swayze|The voice belongs to his brother.
16|15|Tom Cochrane|old footage||The footage comes with "Life Is a Highway."
16|19|Pitbull|imitated|Ignacio Serricchio|
17|1|Kanye West|imitated|Jay Pharoah|He did the same impression on "Saturday Night Live."
17|3|Eddie Murphy|imitated|Aries Spears|
17|5|Shaquille O'Neal|imitated|Aries Spears|
17|7|Garth Brooks|imitated|Ross Marquand|
17|7|Ron Howard|imitated|Jim Meskimen|
17|11|Donald Trump|imitated|Josh Robert Thompson|
17|11|Justin Trudeau|imitated|Josh Robert Thompson|
17|11|Ivanka Trump|imitated|Mae Whitman|
17|11|Mike Pence|imitated|Dee Bradley Baker|
17|11|George H. W. Bush|imitated|Ross Marquand|
17|11|Johnny Depp|imitated|Ross Marquand|The real one was a guest in season 11.
17|13|Conan O'Brien|imitated|Maurice LaMarche|The real one was a guest in season 12.
18|16|Jesse Eisenberg|imitated|Ross Marquand|
18|18|John Roberts|imitated|Carlos Alazraqui|
22|3|Tom Selleck|imitated|Josh Robert Thompson|
22|9|Kevin James|imitated|Josh Robert Thompson|
22|14|Brad Pitt|imitated|Damien Fahey|
23|3|Ketanji Brown Jackson|imitated|Toks Olagundoye|
23|3|Samuel Alito|imitated|Josh Robert Thompson|
23|3|Sonia Sotomayor|imitated|Alanna Ubach|
23|3|Brett Kavanaugh|imitated|Chris Cox|
23|5|Brittney Griner|imitated|Debra Wilson|
24|4|Tom Brady|imitated|Josh Robert Thompson|The real one was a guest in season 4.
`;
// Everybody by name, with the picture of the character they played when this project has one. byCode turns "8x0b" into an episode.
// Pictures picked by hand, each one looked at: the character on screen, or the guest as themselves. 'episode|guest': ['video id/frame' or 'GIPHY id', across %, down %, zoom], or the character file whose portrait it is
const GUEST_SHOTS = {
  '3x8|Josh Peck': ['D5aHMvSnYRU/hqdefault', 51, 41, 3.0],
  '4x11|Gabrielle Union': 'shauna',
  '4x13|Mía Maestro': 'loka',
  '4x20|Tom Brady': ['YgyDKyjQ_NI/hq1', 51, 27, 2.8],
  '5x2|Tamera Mowry': 'esther',
  '7x3|Gregory Jbara': ['CNeA6gLbIzs/hq3', 24, 33, 3.3],
  '8x12|Andrea Fay Friedman': ['qVH8Td4IHyA/hq2', 78, 32, 2.5],
  '9x2|Rush Limbaugh': ['MMqlKk0yuaQ/hq1', 23, 31, 2.6],
  '11x1|Elizabeth Banks': ['eBr733gywHk/hq2', 15, 42, 3.3],
  '11x1|Martin Spanjers': ['eBr733gywHk/hq2', 88, 42, 3.3],
  '11x2|J. J. Abrams': ['fXE5ExoXijY/hq3', 83, 54, 2.8],
  '14x15|Glenn Close': ['DK5QWLzm0Sw/hq2', 45, 40, 1.4],
  '14x16|Katharine Ross': ['r-y44nKc3mc/hq1', 75, 38, 3],
  '14x20|Rob Huebel': ['kzALbr-EoyQ/hq2', 44, 43, 3.6],
  '14x19|Liam Payne': ['xT4uQvhZtqAY45sNyg', 87, 62, 1.1],
  '14x19|Louis Tomlinson': ['xT4uQvhZtqAY45sNyg', 87, 62, 1.1],
  '15x2|Kyle Chandler': ['vYMiwdCHMfo/hq2', 71, 25, 3.3],
  '15x2|Frank Sinatra Jr.': ['lFMgNRPoY6s/hqdefault', 58, 31, 2.8],
  '15x6|Sean Penn': ['i4h4PHrmUjg/hq1', 57, 31, 2.8],
  '15x20|Portia de Rossi': ['Kxkle4kGS1A/hq2', 48, 37, 2.8],
  '16x1|Sofía Vergara': ['ZWS62Lv19fI/hq2', 59, 33, 2.8],
  '16x1|Louis C.K.': ['Wgkf7H3fchc/hq1', 72, 34, 3.3],
  '17x7|Tara Lipinski': ['rqD8u0bE2lE/hq2', 81, 46, 3.6],
  '17x13|H. Jon Benjamin': ['efXqznwMdRI/maxres2', 85, 29, 4.5],
  '17x19|Denis Leary': ['YK7UP8GVuMg/hq2', 24, 26, 3.3],
  '18x4|Gary Newman': ['qMKWwnxLwyI/hq1', 41, 37, 2.8],
  '18x4|Dana Walden': ['qMKWwnxLwyI/hq1', 83, 28, 2.6],
  '18x4|Judy Greer': ['ZZkKNoMCUwlFbT2xiD', 86, 32, 2.1],
  '19x16|Cary Elwes': 'hendersons',
  '20x13|Wendie Malick': ['BcK-becbNEc/hq2', 57, 33, 2.8],
  '22x5|Chris Daughtry': ['b3ATDhoEDxA/hqdefault', 50, 30, 2.8],
  '22x11|Jack Quaid': ['z7VbpCJB7Gc/hq2', 17, 42, 1.6],
  '22x11|Jimmy Tatro': ['z7VbpCJB7Gc/hq2', 17, 42, 1.6],
  '24x9|Carlos Alazraqui': ['z5KjVlQVnTk/hq1', 67, 63, 2.8],
};
// the picture for a guest, or for one appearance: the character's portrait, else a picked shot, else a clip; or null
const guestPic = (g, pics) => {
  const l = g.all || [g]; for (const x of g.who ? [g, ...l] : l) { const p = x.who && pics.who(x.who.slug); if (p) return p; }
  const q = l.find(x => x.shot); if (!q) return g.clip ? pics.clip(g.clip) : null;
  const [id, x, y, z] = q.shot; return { src: id.includes('/') ? `https://i.ytimg.com/vi/${id}.jpg` : `https://media.giphy.com/media/${id}/480w_s.jpg`, alt: q.self ? `${q.name} on the show` : q.role, tag: q.self ? '' : q.role, x, y, z };
};
const readGuests = ({ byCode, people, clips }) => {
  const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g, ''), slug = s => plain(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const words = s => plain(s).split(/[^a-z0-9]+/).filter(w => w.length > 2 && !['the', 'and', 'mrs'].includes(w));
  // a character counts only if the file names this voice, or names nobody and has exactly this name
  const whoPlayed = x => people.find(p => plain(p.voice || '').includes(plain(x.name)) && (x.self ? p.name === x.name : words(x.role).some(w => words(p.name).includes(w)))) || (x.self ? null : people.find(p => !p.voice && p.name === x.role));
  const lines = s => s.trim().split(/\r?\n/).map(l => l.split('|')), by = new Map(), inEp = new Map(), at = ep => inEp.get(ep) || inEp.set(ep, { real: [], not: [] }).get(ep);
  for (const [s, e, name, role, kind, note = ''] of lines(GUESTS_RAW)) {
    const x = { s: +s, ep: byCode(s + 'x' + e), name, self: kind === 'self', role, note }; const pick = GUEST_SHOTS[`${s}x${e}|${name}`]; x.who = typeof pick === 'string' ? people.find(p => p.slug === pick) : whoPlayed(x); x.shot = Array.isArray(pick) ? pick : null;
    x.clip = x.who ? null : clips.find(c => c[3] === x.ep.s + 'x' + x.ep.e && plain(c[2]).includes(plain(x.self ? name : role)) && words(x.self ? name : role).length > 1) || null;
    if (!by.has(name)) by.set(name, { name, slug: slug(name), all: [] }); by.get(name).all.push(x); at(x.ep).real.push(x);
  }
  const all = [...by.values()]; for (const g of all) { const own = g.all.find(x => x.self && x.shot); if (own) for (const x of g.all) if (x.self) x.shot ||= own.shot; const l = g.all.filter(x => x.who).map(x => x.who), n = p => l.filter(q => q === p).length; g.who = [...new Set(l)].sort((a, b) => n(b) - n(a))[0]; g.clip = g.who ? null : g.all.find(x => x.clip)?.clip; g.eps = new Set(g.all.map(x => x.ep)).size; g.hay = plain([g.name, ...g.all.flatMap(x => [x.role, x.note, x.ep.title])].join(' ')); }
  const not = lines(NOT_GUESTS_RAW).map(([s, e, name, kind, voice, note = '']) => { const x = { s: +s, ep: byCode(s + 'x' + e), name, old: kind === 'old footage', voice, note, real: by.get(name) }; x.hay = plain([name, voice, note, x.ep.title].join(' ')); at(x.ep).not.push(x); return x; });
  return { all, not, inEp, plain, bySlug: new Map(all.map(g => [g.slug, g])), credits: all.reduce((n, g) => n + g.all.length, 0) };
};
