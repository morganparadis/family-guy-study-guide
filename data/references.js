// One reference per line:  season | episode | type | how | target | clue
// type: Movies, TV, Music, Books & stage, History & news, Brands & games
// how:  title (the episode name), plot (the whole story), scene (a gag or moment)
// Never put the target's name in the clue: clues double as flashcards.
// scripts/check.mjs verifies the format and looks each target up in the source notes.
const REFERENCES_RAW = String.raw`
1|1|Books & stage|scene|David|Flush with welfare money, Peter rents this famous Michelangelo statue for the house.
1|2|TV|scene|Star Trek|Peter skips teaching Meg to drive so he can keep watching this show, and its captain talks to him from the screen.
1|2|TV|scene|Road Runner|Peter hits a desert bird with his car while giving a coyote a lift, then worries he has run over an ostrich.
1|2|TV|scene|The Wonder Years|Meg's thoughtful inner narration at school, as she nearly confesses who crashed the car.
1|2|Movies|scene|The Wizard of Oz|Peter's TV-withdrawal nightmare is built like this film, with sitcom characters filling the roles.
1|2|TV|scene|Sesame Street|Stewie blasts a toy telephone from this children's show three times when it asks him to count to three.
1|3|Movies|scene|Star Wars|Stewie remembers his own conception as a dogfight between tiny ships.
1|3|Brands & games|scene|Chuck E. Cheese|Cheesie Charlie's, the restaurant where Lois plans Stewie's birthday party, spoofs this chain.
1|3|Movies|scene|Home Alone|Peter gets hit in the head by a paint can swinging on a string.
1|3|Books & stage|scene|Three Little Pigs|Hunting for petting-zoo animals, Peter knocks down a house of straw and a house of sticks.
1|3|People|scene|Paul Reiser|The cult's poisoned punch calls for cyanide, arsenic, rat poison, and one last ingredient: a book by this sitcom star.
1|4|Books & stage|scene|The Chronicles of Narnia|Peter climbs into the washing machine after a lost sock and comes out in a snowy land, face to face with a faun.
1|4|TV|scene|Sesame Street|Two puppet roommates turn up in a gritty murder-police drama.
1|4|Brands & games|scene|Mentos|A cheerful candy commercial stars John Wilkes Booth on his way to see President Lincoln.
1|5|TV|scene|Super Friends|Peter recalls a game of strip poker at the Hall of Justice.
1|6|TV|scene|Happy Days|Peter goes looking for a spirit guide and gets a leather-jacketed sitcom legend.
1|6|TV|scene|Speed Racer|An anime driver and his dad line up at the Soap Box Derby.
1|6|Music|scene|Cat's in the Cradle|The Harry Chapin song that the talking trees sing.
1|6|TV|scene|The More You Know|The episode closes by spoofing this series of public service announcements.
1|7|History & news|scene|Plessy v. Ferguson|Brian starts to cite this Supreme Court case to the city council and is cut off.
1|7|TV|scene|MacGyver|Peter writes to this resourceful TV hero asking him to break Brian out of jail.
1|7|Movies|scene|All That Jazz|Before the dog show Brian uses eye drops, does jazz hands, and says "Showtime."
2|1|TV|scene|Lifestyles of the Rich and Famous|Aunt Marguerite's video will copies this show, and its real host narrates.
2|1|Movies|scene|The Shining|Exploring the mansion, Stewie meets twins who want him to play with them forever.
2|1|Books & stage|scene|My Fair Lady|Brian's attempt to turn Peter into a gentleman follows the plot of this musical.
2|1|Movies|scene|Star Wars|To bring a newly snobbish Peter back to earth, Brian compares him to Lando Calrissian.
2|3|TV|scene|Dallas|The live-action ending restages this soap's famous shower scene, revealing it was all a dream.
2|3|History & news|plot|Y2K|The whole plot plays on the real-world panic about what computers would do at midnight, January 1.
2|3|Movies|scene|Aliens|Stewie shouts "Game over, man!"
2|3|Brands & games|scene|Trix|Peter ambushes a cartoon rabbit and takes the cereal for himself.
2|3|Brands & games|scene|Carvel|After the snack cake factory is lost, the Griffins set off for one belonging to this ice cream company.
2|11|People|scene|Art Garfunkel|While Peter and Meg collect tips in Washington Square Park, this folk singer can be spotted playing guitar.
2|16|Brands & games|scene|Volkswagen Beetle|The family's new car looks like this little German classic when everyone comes out to see it, then turns into a blue sedan.
2|18|Music|scene|U Can't Touch This|Peter celebrates his new diplomatic immunity with a music video that rewrites this MC Hammer hit.
3|10|TV|scene|Superman|Peter gives a police-auction boat a very long name, boasting that it is stronger than this hero and three others put together.
3|20|Movies|title|Road to|The Brian and Stewie travel episodes, this one included, are named for a run of Bing Crosby and Bob Hope comedies.
3|20|Music|scene|Rock and Roll All Nite|At the Kiss concert, the band plays this song and Lois does not know the words.
3|20|TV|scene|Peanuts|Brian and Stewie each say the other looks like a character from this comic strip.
3|20|Places|scene|Stonehenge|Brian and Stewie pass this ring of ancient stones in the opening titles of their trip.
3|22|Music|title|When You Wish Upon a Star|The episode's name, and Peter's big musical number, both riff on this Disney song.
3|22|Movies|scene|The Graduate|Lois bursts in to stop the bar mitzvah the way this film's hero bursts in on a wedding.
4|1|TV|scene|Firefly|One of the 29 shows Peter lists that Fox had to make room for after canceling Family Guy.
4|1|Movies|scene|Wilhelm scream|A piano player at the mall lets out this stock yell while leaping clear of Mel Gibson's priests.
4|3|Brands & games|scene|Keebler|Cookie-baking elves in a tree plot to wipe out a trio of cereal mascots.
4|3|Movies|scene|Speed 2: Cruise Control|A ship plows straight through the buildings of Quahog.
4|3|TV|scene|Scrubs|Peter chats with Horace about this hospital comedy, which two Family Guy writers had worked on.
4|3|TV|scene|Lex Luthor|Peter barges in on a superhero meeting about how to stop this villain.
4|3|History & news|scene|world records|Peter goes blind from eating a huge pile of nickels in a bid to set one of these.
4|6|Movies|plot|Mask|Peter compares himself to Rocky Dennis, the young man at the center of this 1985 film.
4|6|Music|scene|Rock Me Amadeus|Lois's stress tumor performs its own version of this Falco hit.
4|6|History & news|scene|MacArthur Fellows Program|Sure that he is a genius, Peter takes the test for this famous grant and gets a very different result.
4|7|TV|plot|The Bachelorette|Brian becomes a contestant on this dating show and falls for the star.
4|7|Books & stage|scene|Little Shop of Horrors|Chris's demanding, talking pimple is modeled on this musical's plant.
4|7|Movies|scene|Fast Times at Ridgemont High|Peter and Lois at the vandalized pharmacy, interrupted by a surfer type coming out of the restroom.
4|8|People|scene|Patricia Heaton|Ray calls his wife by this actress's first name instead of the name of the character she played.
4|9|Music|scene|Take On Me|Chris reaches for milk and gets pulled into a pencil-sketch music video.
4|9|Books & stage|scene|The Neverending Story|Peter rides Falkor the luckdragon.
4|9|Movies|scene|Raiders of the Lost Ark|Joe is dragged behind the car by a garden hose and pulls himself underneath it.
4|11|Movies|scene|E.T.|Peter lures James Woods out with a trail of Reese's Pieces.
4|11|Movies|scene|Raiders of the Lost Ark|James Woods is boxed up in a crate while Peter keeps repeating "top men."
4|11|Books & stage|scene|The Da Vinci Code|The thriller that Stewie is seen reading.
4|11|Movies|scene|Videodrome|James Woods's idea of fun is pointing out his own scenes in this film.
4|13|Movies|scene|Dazed and Confused|Chris's hazing at school copies this film's paddling scene, right down to the Alice Cooper song.
4|13|Movies|scene|Bewitched|Stewie takes violent revenge on Will Ferrell over this film.
4|14|TV|scene|Bobby's World|Stewie's tricycle ride through movies and games nods to this cartoon's opening, along with The Naked Gun.
4|14|Brands & games|scene|Doom|Stewie's tricycle rolls through real footage of this video game.
4|14|TV|scene|The Honeymooners|The FCC censors Ralph Kramden's threats in this classic sitcom.
4|14|TV|scene|Interludes After Midnight|Quagmire hosts a late show in nothing but a gold medallion, the same outfit as the host of this New York cable access program.
4|14|Books & stage|scene|Godspell|Meg's school play, which Peter has to sit through instead of the Emmys, resembles this musical.
4|14|People|scene|Steven Wright|The censors who follow Peter around cover his bodily noises with this deadpan comedian's jokes.
4|14|Places|scene|The Pentagon|Peter beats the censors by pointing out that Washington landmarks, this one included, look like body parts.
4|15|TV|scene|The A-Team|Peter and his friends drive around solving problems as this 1980s squad.
4|15|Movies|scene|Rocky IV|Stewie trains Brian in the snow until Brian shouts from a mountaintop.
4|15|History & news|scene|Brown v. Board of Education|The names of the two football teams add up to this 1954 court case.
4|16|Movies|scene|Indiana Jones and the Temple of Doom|Peter's showdown with Michael Eisner follows this film's climax.
4|16|Brands & games|scene|It's a Small World|Stewie is put to work inside a theme park boat ride called It's a Tiny World.
4|16|Movies|scene|Back to the Future Part II|The flying car gag.
4|16|Movies|scene|Dumbo|Peter meets the crows from this film and comments on the stereotyping.
4|16|Sports|scene|Little League World Series|Herbert and his old dog mope at home until this youth baseball tournament comes on.
4|17|Movies|plot|Shadow of a Doubt|A charming visiting uncle turns out to be a strangler, much as in this Hitchcock film.
4|17|Movies|scene|Sling Blade|The film Stewie alludes to while visiting the mental hospital.
4|18|TV|plot|Happy Days|Peter founds a religion around this sitcom's coolest character.
4|18|TV|scene|Sesame Street|Stewie, sealed in a plastic bubble, becomes the ball in a counting cartoon.
4|18|Music|scene|Opposites Attract|Peter, dressed as a cat, dances with Paula Abdul.
4|18|TV|scene|Quantum Leap|Peter's description of Jesus sounds a lot like the premise of this show.
4|18|People|scene|Marcia Cross|Stewie sends viewers to another channel for five seconds so that they can check on this Desperate Housewives star's face.
4|18|TV|scene|The Jeffersons|Sherman Hemsley steals part of Peter's congregation by starting a church for the hero of this sitcom.
4|18|TV|scene|The Love Boat|Gavin MacLeod draws worshippers away with a church devoted to Captain Stubing from this cruise ship series.
4|18|History & news|scene|Jehovah's Witnesses|Peter tries out their door-to-door preaching, then finds a willing listener and has nothing to teach.
4|19|Music|scene|Elvira|The Oak Ridge Boys song that Meg's new friends sing to welcome her.
4|19|Movies|scene|Panic Room|Gene Shalit works this Jodie Foster thriller's title into a threat while robbing Peter.
4|19|Movies|scene|Pay It Forward|This drama about passing along good deeds is one of the titles that a punning film critic uses to mug Peter.
4|19|Movies|scene|Tango & Cash|The mugger who speaks in movie titles slips in this Sylvester Stallone and Kurt Russell cop film.
4|19|Movies|scene|Happy Gilmore|An Adam Sandler golf comedy lends its title to a pun in Peter's mugging.
4|20|Books & stage|scene|The Music Man|Peter leads a whole football stadium in "Shipoopi."
4|20|History & news|scene|John 3:16|A sign with this Bible verse, a familiar sight at sports events, hangs on the stadium wall.
4|21|TV|scene|Wheel of Fortune|The game show where Peter wins the family a maid, hosted by the real hosts.
4|21|TV|scene|Jeopardy!|Mayor West spells the host's name backward and banishes him to another dimension.
4|22|Movies|scene|Gladiator|Before fighting Bertram, Stewie says, "On my signal, unleash hell."
4|22|Movies|scene|Ice Age|A frantic prehistoric squirrel goes after Peter's nuts.
4|22|Movies|scene|The Blues Brothers|Stewie asks a man whether he brought the Cheez Whiz.
4|23|History & news|title|Watergate|Brian meets a secret informant in a parking garage, and it turns out to be Kermit the Frog.
4|23|Music|scene|Carol of the Bells|Peter's fast-food jingle "Ding Fries Are Done" is set to this Christmas tune.
4|23|Music|scene|Black or White|Cleveland smashes a cab with a crowbar, then slinks away as a panther.
4|23|Brands & games|scene|Domino's|The Noid, this company's old ad villain, comes after Mayor West's pizza.
4|24|Movies|scene|Return of the Jedi|Carter drops a lawyer into a pit to fight a rancor.
4|24|Movies|scene|Singin' in the Rain|Quagmire breaks into "Make 'Em Laugh" in an adult store.
4|24|Books & stage|scene|Brave New World|Shaved New World, on the adult bookstore shelf, spoofs this novel.
4|24|Books & stage|scene|Much Ado About Nothing|Much Ado About Humping, the book Peter buys, spoofs this play.
4|24|People|scene|Ted Turner|When Carter goes broke, Barbara leaves him for this cable news mogul, then comes home with half of a second fortune.
4|25|Music|scene|I'm Gonna Be (500 Miles)|Peter joins The Proclaimers in the recording studio.
4|25|TV|scene|Popeye|Dr. Hartman tells a sailor that his huge forearms are tumors and his speech is from a stroke.
4|25|Music|scene|Amazing Grace|Asked to sign Brian's petition, James William Bottomtooth III responds with this hymn.
4|26|Movies|plot|Poltergeist|Peter digs up a skull in the backyard and the house becomes haunted.
4|26|TV|scene|King of the Hill|Peter claws at his face and finds Hank Hill underneath.
4|26|TV|scene|Jackass|Stewie cheers himself up by imagining he is on this stunt show.
4|27|Movies|plot|Panic Room|The family hides from burglars in a sealed room, which sets up the whole episode.
4|27|Movies|scene|Swingers|Brian tells Peter's caveman ancestor that he is "so money."
4|27|TV|scene|Roots|The story of Nate Griffin borrows from this 1977 miniseries.
4|27|Music|scene|1999|A caveman suggests partying "like it's 9," after this Prince song.
4|28|People|scene|David Bowie|The singer is one of the celebrities at the movie premiere that opens this three-part story.
4|28|People|scene|Vince Vaughn|A fake trailer pairs this actor with Susan Sarandon in a film about people who look as if they never sleep.
4|28|People|scene|Randy Newman|A made-up Disney film about a very small rabbit boasts songs by this composer.
4|30|People|scene|Vincent van Gogh|Stewie learns that Brian is now in Heaven with this painter, Ernest Hemingway, and Kurt Cobain.
4|30|Music|scene|If I Could Turn Back Time|Meg says that she entertained the Navy with this Cher number, and the crew sank their own ship to escape.
4|30|Sports|scene|Iditarod Trail Sled Dog Race|Brian tells of entering this Alaskan event, only to get tired and lose.
4|30|TV|scene|The West Wing|Chris talks about the guest spot he landed on this White House drama.
5|1|TV|scene|Batman|Robin turns up to save people in a teetering car and is told he will not be much use.
5|1|Movies|scene|The Accused|Peter's courtroom flashback about Dr. Hartman, shot in grainy black and white.
5|2|Movies|scene|The Ring|Peter plays the cursed videotape, but it is the 1987 comedy Mannequin.
5|3|Movies|title|Hell Comes to Frogtown|The episode is named for this 1988 cult film.
5|3|Movies|scene|Red Dawn|Peter once starred in a Broadway musical of this 1984 film.
5|3|TV|scene|Captain Kangaroo|A knock-knock joke from Mr. Moose brings down a storm of ping-pong balls.
5|3|Music|scene|A Fifth of Beethoven|This disco hit plays at the roller rink; its performer is one of Family Guy's composers.
5|4|Movies|title|Saving Private Ryan|The episode's name swaps Brian into this Spielberg war film.
5|4|Movies|scene|Full Metal Jacket|A drill sergeant finds contraband food and makes a scene.
5|4|Movies|scene|An Officer and a Gentleman|Brian's grueling round of army training tasks.
5|4|Books & stage|scene|West Side Story|Marching recruits suddenly start to sing and dance.
5|5|TV|scene|Wings|While swimming in a beer tank, the guys discuss this sitcom. Quagmire is the expert, being a pilot.
5|5|TV|scene|Get Smart|Peter's trip to his secret stash copies this spy comedy's opening.
5|6|TV|scene|Knight Rider|Lois's dramatic "Oh, no!" cuts to a sports car driving down the road to familiar music.
5|6|TV|scene|SpongeBob SquarePants|One of the toys in Stewie's trap for the tooth fairy.
5|7|Movies|scene|Annie Hall|Stewie and Olivia people-watch in the park, as in this Woody Allen film.
5|7|Movies|scene|Manhattan|Stewie and Olivia sit by a bridge while Gershwin plays.
5|7|Movies|scene|Good Will Hunting|After the breakup, Brian keeps telling Stewie it is not his fault.
5|7|Brands & games|scene|Q*bert|Stewie remembers an easier roommate, who lived on a pyramid of cubes.
5|8|Movies|scene|Fatal Attraction|Meg flicks a lamp on and off to opera and tells Brian she will not be ignored.
5|8|Movies|scene|The King of Comedy|Meg's attempt to seduce a tied-up Brian in a hotel comes from this film.
5|8|Movies|scene|Police Academy|The music and logo as Peter, Quagmire, and Cleveland arrive for training.
5|9|Movies|scene|Star Trek II: The Wrath of Khan|Stewie pictures Rupert's funeral as Spock's, with Brian on bagpipes.
5|9|Movies|scene|Ghostbusters|Lois opens the refrigerator and Peter says, "There is no Peter, only Zuul."
5|9|TV|scene|Family Ties|The opening titles of "My Black Son" borrow from this sitcom about former hippies and their conservative teenager.
5|9|TV|scene|Who's the Boss?|Part of the "My Black Son" opening comes from this sitcom in which Tony Danza keeps house.
5|9|TV|scene|Three's Company|The "My Black Son" titles also lift from this sitcom about a man sharing an apartment with two women.
5|9|TV|scene|Bosom Buddies|This early Tom Hanks sitcom is one of eight old shows stitched into the opening of "My Black Son."
5|9|People|scene|Evel Knievel|Peter buys gloves linked to this daredevil at his own yard sale, then fails to jump the family car over a row of others.
5|10|Movies|scene|Pet Sematary|Peter buries Francis in a cursed plot, then thinks better of it.
5|10|Movies|scene|Babe|Meg says she loves her father and he answers, "That'll do, pig."
5|10|TV|scene|Wonder Woman|Peter spins into this superhero after learning who his father isn't.
5|11|Movies|title|The Life Aquatic with Steve Zissou|The episode's name adds a sunburn to this Wes Anderson film.
5|11|Movies|scene|Ferris Bueller's Day Off|Brian grants Stewie a visit to the Art Institute of Chicago.
5|11|Books & stage|scene|Tuesdays with Morrie|Stewie, sure he is dying, reads Brian a poem.
5|12|Movies|scene|Airplane!|Hugh Hefner gives Quagmire a pep talk so he can help land the plane.
5|12|Movies|scene|Top Gun|Peter imagines his pickup flying alongside fighter jets.
5|12|TV|scene|Will & Grace|A fake sitcom opening follows Peter and Lois's talk about Quagmire.
5|13|Movies|title|Bill & Ted's Bogus Journey|Peter and a former president fill in for this film's two heroes.
5|13|Brands & games|scene|Dance Dance Revolution|Peter and Bill Clinton play this arcade game to "Barbie Girl."
5|14|TV|scene|America's Next Top Model|The host loses her temper and a giant iguana comes out of her mouth.
5|14|People|scene|Amelia Earhart|This lost pilot is one of the heroines added to the never-ending "Maude" theme song.
5|14|People|scene|Marie Curie|The endless "Maude" theme calls this pioneer of radioactivity "Madame" and adds her to its list of great women.
5|14|People|scene|Cleopatra|A queen of ancient Egypt joins the roll call when the "Maude" theme refuses to end.
5|14|People|scene|Babe Zaharias|This champion golfer and Olympian is one of the women added to the stretched "Maude" theme.
5|15|People|scene|Gilbert Gottfried|Peter's horse has this comedian's unmistakable voice when it gets him out of an electric chair.
5|16|TV|scene|How I Met Your Mother|A TV show with "Father" in its name has Ted and Barney end up kissing.
5|16|Movies|scene|The Living Daylights|The electric carving knife in Peter's fight with the Giant Chicken comes from this Bond film.
5|16|TV|scene|Mister Rogers' Neighborhood|In a live-action puppet bit, Stewie becomes King Friday XIII.
5|17|Movies|scene|Amadeus|Stewie plays harpsichord in a powdered wig while Peter fumes as Salieri.
5|17|TV|scene|The Price Is Right|Peter remembers the family's trip through the Cliff Hangers game.
5|18|Movies|plot|Back to the Future|Peter goes back to his youth and has to repair the changes he makes.
5|18|Movies|scene|Hellraiser|Pinhead pranks a diner by loosening the top of a salt shaker.
5|18|Movies|scene|Caddyshack|Young Lois's entrance at the swimming pool.
5|18|People|scene|George Clooney|In the changed present, this movie star heads the guest list on Chevy Chase's talk show.
5|18|People|scene|Judd Nelson|In the timeline where Peter married Molly Ringwald, this Brat Pack star sleeps at their house a couple of nights a week.
6|1|Movies|plot|Star Wars|During a power outage Peter tells the family this story, casting them all in it.
6|1|Movies|title|Return of the Jedi|"Blue Harvest" was the fake working title used while making this film.
6|1|People|scene|Red Buttons|This comedian joins the Rebel pilots because every call sign has to include a color.
6|1|Brands & games|scene|Big Red|A talking pack of this cinnamon gum flies with the Rebel squadron.
6|3|TV|title|The Greatest American Hero|The episode's name comes from this superhero show's theme song.
6|3|Movies|scene|Singin' in the Rain|Joe gets the guys to perform "Good Morning."
6|3|TV|scene|Scrubs|Peter snaps out of a daydream and blames a fantasy moment from this show.
6|4|TV|scene|Star Trek: The Next Generation|The cliffhanger ending pays tribute to "The Best of Both Worlds."
6|4|Movies|scene|Titanic|Watching the sunset at sea, Lois compares herself to Kate Winslet's character.
6|5|Music|scene|Lost in Your Eyes|Stewie sings this Debbie Gibson ballad for the "American Idol" judges, and all three turn him down.
6|5|TV|scene|Green Acres|After he and Lois trade bodies, Peter hums the theme from this city-folks-on-a-farm sitcom.
6|5|Books & stage|scene|The Mikado|In the DVD version, Stewie the dictator sings his own take on the list song from this comic opera.
6|5|Movies|scene|Lethal Weapon 2|Peter shoots Stewie with a one-liner from this cop sequel, and Brian says that it does not fit the moment.
6|5|People|scene|Rob Schneider|Tied up in the house, Peter invents a wild rumor about this comedian to spread later.
6|5|Movies|scene|Rambo III|Lois fights Stewie in the combat outfit that Sylvester Stallone wears in this sequel.
6|8|Movies|scene|The Shawshank Redemption|The Monopoly man does time in a very familiar prison.
6|8|Brands & games|scene|McDonald's|McBurgertown, the chain Peter takes on, spoofs this company.
6|8|Music|scene|It's the End of the World as We Know It|The R.E.M. song that Peter sings.
6|10|Movies|title|Play It Again, Sam|The episode's name and several scenes come from this Woody Allen story.
6|10|Movies|scene|Roman Holiday|Lois and Brian watch this film together.
6|11|TV|scene|The Jerry Springer Show|Stewie chants the host's name when Brian finds out he has a son.
6|11|Brands & games|scene|Count Chocula|Peter's rude vampire costume spoofs this cereal mascot.
6|11|Movies|scene|The Wizard of Oz|A girl from Kansas says her goodbyes to her three traveling companions.
7|1|Movies|title|Love Actually|The episode's name plays on this British romantic comedy.
7|1|Movies|scene|Hot Rod|Brian and Stewie's back-and-forth over pronouncing a hard H sound comes from this film.
7|1|Books & stage|scene|Horton Hears a Who!|Stewie finds a very dark sequel to this children's book.
7|1|TV|scene|Peanuts|Brian and Stewie both arrive at the costume party dressed as the same beagle.
7|2|TV|title|I Dream of Jeannie|The episode's name swaps a genie for the son of God.
7|2|Movies|scene|Office Space|Brian and Stewie destroy Peter's "Surfin' Bird" record in a field, gangsta rap and all.
7|2|People|scene|James Dean|A waiter at the 1950s restaurant is dressed as this rebel movie star.
7|2|People|scene|Marilyn Monroe|One of the servers at the 1950s diner is made up as this blonde film star.
7|2|People|scene|Mary-Kate Olsen|After too much fame, a confused Jesus is found in this former child star's apartment.
7|3|Movies|scene|Back to the Future|Chased through Warsaw, Stewie escapes on a makeshift skateboard and the Nazis hit a manure truck.
7|3|Movies|scene|Duck Soup|Stewie, in uniform, meets Hitler and mimics him like a mirror.
7|3|Movies|scene|U-571|Stewie empties the submarine's trash to fool the U-boat chasing them.
7|4|Movies|plot|Home Alone|The family leaves on a trip and forgets Stewie.
7|4|Movies|scene|Ghost|Patrick Swayze and Demi Moore give Peter a massage at the spa.
7|4|Movies|scene|Planes, Trains and Automobiles|Scolded by Lois, Peter gives John Candy's hurt speech nearly word for word.
7|4|Books & stage|scene|The Lord of the Rings|Chris asks why the heroes walked to Mordor when they could have flown on an eagle.
7|5|TV|scene|Jackass|This show inspires Peter and the guys to try dangerous stunts, and its star drops by.
7|5|TV|scene|The Greatest American Hero|Launched off a ramp, Peter wears this hero's suit and sings the theme.
7|6|Books & stage|title|Tales of a Fourth Grade Nothing|The episode sends Peter back to school under a name borrowed from Judy Blume.
7|6|Movies|scene|Jurassic Park|The executive bathroom is so grand it has a helicopter, an island, and John Hammond.
7|7|Movies|scene|Terminator Salvation|Peter's voice is cut into the real recording of Christian Bale yelling on this film's set.
7|7|Brands & games|scene|Zune|Carter mocks Bill Gates over this MP3 player.
7|8|Brands & games|scene|Dragon's Lair|The 1983 arcade game Peter plays at the start.
7|8|Movies|scene|Blazing Saddles|Peter and other men dance to "The French Mistake."
7|10|Movies|scene|Willy Wonka & the Chocolate Factory|Lois runs home with her Fox News contract like a boy with a golden ticket.
7|11|People|scene|Rob Lowe|The live-action ending puts this actor in a bedroom with Adam West, where the lampshade holds the show's whole universe.
7|12|Books & stage|scene|Chitty Chitty Bang Bang|"A Bag o' Weed" is set to the tune of "Me Ol' Bamboo" from this musical.
7|12|TV|scene|Scooby-Doo|A shaggy, always hungry mystery-solver joins the crowd in the marijuana number.
7|13|Movies|scene|The Silence of the Lambs|Chris's nude dance; his voice also began as an impression of this film's villain.
7|14|TV|scene|The Hills|Brian dates one of the stars of this reality show.
7|14|Movies|scene|Planet of the Apes|Spencer Pratt is drawn as an orangutan from this film.
7|16|Books & stage|title|The Pilgrim's Progress|The episode's name puts Peter in this Christian allegory.
7|16|Movies|scene|Revenge of the Nerds|Griffin Peterson wins over the crowd with this film's homecoming act.
8|1|History & news|scene|Sistine Chapel|In a world without Christianity, its ceiling is covered in photos of Jodie Foster.
8|2|TV|scene|Super Friends|The opening recasts the Griffins as this superhero team, minus Meg.
8|2|Movies|scene|Schindler's List|Peter takes a sniper's position at the window and hits the mailbox.
8|3|Movies|plot|Spies Like Us|Chevy Chase and Dan Aykroyd move in next door and turn out to be real spies.
8|3|Movies|plot|Telefon|This 1977 thriller supplied the idea of sleeper agents woken by a code phrase.
8|5|TV|plot|Hannah Montana|Stewie sneaks backstage to meet this show's star, who turns out to be an android.
8|7|TV|scene|The Muppets|Without Cleveland, Peter says the group is like Statler with no Waldorf.
8|7|Brands & games|scene|Beltway sniper attacks|Jerome's list of things to do with a nephew recalls this 2002 crime near Washington, D.C.
8|8|TV|scene|The Family Circus|Brian argues at the bar with the dad from this gentle newspaper comic.
8|9|Brands & games|scene|Hamburger Helper|Peter gets advice from a four-fingered talking glove.
8|9|Music|scene|Movin' Out|Carter describes his heart attack in the words of this Billy Joel song.
8|10|TV|scene|Family Feud|The Griffins compete on this show's original 1976 set, kissing host included.
8|11|Movies|title|Dial M for Murder|Meg falls for a prison inmate in an episode that takes its name from this Hitchcock thriller.
8|12|Movies|scene|Back to School|"Thornton Melon" is Stewie's guessing-game answer, from this Rodney Dangerfield film.
8|12|TV|scene|Crossing Over|Peter's new career as a psychic mocks John Edward and this series.
8|12|History & news|scene|Dewey Defeats Truman|Stewie imagines a newspaper headline with his own name in this famous mistake.
8|13|Movies|plot|Tootsie|Stewie disguises himself as a girl to land a role on a children's show.
8|15|Movies|scene|Jaws|Peter pitches a sequel where the shark teams up with the men who hunted it.
8|15|Music|scene|Rocket Man|In his space battle, Stewie paraphrases this Elton John song.
8|16|History & news|scene|Stephen Hawking|A famous physicist gets out of his wheelchair, says it was an act, and goes surfing.
8|16|Brands & games|scene|Xbox 360|After a heartfelt apology fails, Peter wins back his children by buying this game console, then keeps it to himself.
8|17|TV|plot|All in the Family|Two characters locked in a room, drinking and confessing: inspired by an episode of this sitcom.
8|17|TV|scene|The Twilight Zone|The bank vault setup nods to "Time Enough at Last."
8|17|TV|scene|Dog Whisperer|Brian and Stewie discuss Cesar Millan, whose ideas about how dogs live in the moment inspire Brian.
8|18|Music|scene|These Boots Are Made for Walkin'|Quagmire's father dances down the stairs to this song.
8|19|Movies|scene|A Nightmare on Elm Street|Quagmire hires a dream-stalking killer to tell Peter a joke.
8|19|TV|scene|Futurama|The hunt for a dirty joke's author leads the gang to a robot named Bender.
8|20|Movies|plot|The Empire Strikes Back|The second chapter of the family's space trilogy retells this film.
8|20|Movies|scene|Wilhelm scream|Listen for this well-worn stock sound effect when a Rebel soldier is hit during the snow battle.
8|20|Brands & games|scene|Zima|Yoda's soup is made from this clear malt drink of the 1990s.
8|0|People|scene|Shelley Duvall|Dr. Hartman shows Lois a photo of the baby this actress might have had with singer James Blunt.
8|0|People|scene|Tina Fey|One of Dr. Hartman's imaginary celebrity babies belongs to this comedian and Joaquin Phoenix.
9|1|Books & stage|plot|And Then There Were None|Guests at James Woods's mansion are killed one by one, as in this Agatha Christie novel.
9|1|Movies|plot|Clue|This 1985 comedy is one of two murder-mystery spoofs the episode borrows from.
9|1|Movies|scene|The Shining|The opening drive to the mansion echoes the start of this Kubrick film.
9|2|Movies|scene|The Karate Kid|Rush Limbaugh rescues Brian almost shot for shot like Mr. Miyagi.
9|2|TV|scene|American Dad!|Stan Smith, from Seth MacFarlane's second show, makes a quick appearance.
9|2|People|scene|Jimmy Carter|This peanut-farming president is one of five or six former and current leaders who appear on screen.
9|2|Movies|scene|The Grapes of Wrath|Rush Limbaugh leaves with a promise to be around wherever conservatives need help, borrowing Tom Joad's farewell.
9|4|TV|scene|The Pink Panther|A fellow animal asks Brian if it is his first day being pink, then says, "Welcome to hell."
9|4|Movies|scene|Raiders of the Lost Ark|Stewie aims a rocket launcher at candy-stealing bullies and calls out "hello."
9|5|Movies|plot|Rocky III|Lois takes up boxing and faces an opponent modeled on Clubber Lang.
9|7|Movies|title|Road to|The title pattern comes from seven Crosby and Hope comedies released from 1940 to 1962.
9|7|People|scene|Nick Jonas|Herbert wishes for a drummer boy while he looks at this pop singer's picture.
9|8|Music|scene|Ray of Light|Peter, wired on Red Bull, races through a sped-up version of this Madonna video.
9|9|TV|scene|The Incredible Hulk|The usual opening is replaced by this 1977 show's, with Stewie as Banner and Peter as the monster.
9|10|Movies|scene|Robin and the 7 Hoods|Peter's support group performs "Mister Booze" from this 1964 film.
9|10|History & news|title|Alcoholics Anonymous|The episode's name plays on the way members of this group discreetly identify each other.
9|11|Books & stage|plot|Apt Pupil|Chris befriends an elderly man who is secretly a Nazi, as in this Stephen King novella.
9|11|Movies|scene|Jurassic Park|Peter stammers that life finds a way.
9|12|Movies|title|The Hand That Rocks the Cradle|Meg becomes obsessed with Joe while helping him at home.
9|12|TV|scene|Star Trek|An evil duplicate appears in Stewie's machine, lit like the episode "The Enemy Within."
9|12|Music|scene|Thriller|Evil Stewie's yellow eyes and the Vincent Price laugh.
9|13|Movies|title|Trading Places|The parents and children swap roles in an episode named for this Eddie Murphy comedy.
9|13|Books & stage|scene|Lord of the Flies|Chris compares his high school's pecking order to this novel.
9|15|Movies|scene|Ransom|Peter shouts "Give me back my son!" into a phone.
9|15|Movies|scene|Beetlejuice|Mayor West comes close to saying one name three times at dinner.
9|18|Movies|plot|Return of the Jedi|Peter finishes the family's space trilogy by retelling this film.
9|18|Movies|scene|Jabba the Hutt|Joe plays this crime lord, who catches Lois's Leia when she sneaks into the palace to free Han.
9|18|Movies|scene|Star Wars prequels|Meg asks who will spoof these films, and Peter suggests leaving them to "The Cleveland Show."
10|1|TV|scene|DuckTales|Peter dives into a room full of gold coins.
10|1|People|scene|Anna Paquin|Joe brings over a "True Blood" season to show Peter this star, and Peter is not impressed.
10|1|Brands & games|scene|Popsicle|Peter makes Quagmire take one huge, painful bite of this frozen treat, one of the humiliating tasks he sets for his friends.
10|2|TV|scene|G.I. Joe|"G.I. José" spoofs this cartoon's closing safety lessons.
10|4|TV|scene|Glee|After singing along to Carrie Underwood, Stewie decides he belongs on this Fox series.
10|4|People|scene|Adolf Hitler|Ryan Reynolds has come to town to star in "Hotler," an invented movie about a good-looking version of this dictator.
10|5|Music|scene|Peanut Butter Jelly Time|In the crowd of time-traveling Brians and Stewies, one pair wears the banana costumes from this internet song.
10|6|Movies|scene|The Hurt Locker|Joe mentions this war film to Kevin, who dislikes it despite supposedly having been in a coma.
10|7|Movies|scene|Wilhelm scream|Hollywood's favorite stock yell can be heard when Peter's weight brings down a roller coaster.
10|7|Movies|scene|Footloose|Peter carries a boom box into the Amish village to win people over to rock, a stunt with roots in this 1984 dance film.
10|8|Movies|title|Cool Hand Luke|The guys land in a Southern prison in an episode named for this Paul Newman film.
10|8|TV|scene|The Simpsons|The jury in Peter's trial is made up of characters from this show.
10|9|Movies|title|Grumpy Old Men|Carter is sent to a retirement home in an episode whose name makes this comedy singular.
10|9|Music|scene|Baker Street|The tune Peter plays when he and Lois have "phone sax."
10|12|People|scene|Catherine, Princess of Wales|Peter tests the power of thought by picturing himself as this bride at the 2011 royal wedding.
10|12|People|scene|Elizabeth II|Imagining himself at a royal wedding, Peter asks the groom when this grandmother is going to die.
10|13|People|scene|Nora Ephron|James Woods throws a teenager at this romantic comedy writer and blames her for making Jack Nicholson go soft.
10|13|People|scene|Jack Nicholson|James Woods is upset that romantic comedies have turned this actor soft.
10|13|Movies|scene|The Flintstones in Viva Rock Vegas|Peter names this prehistoric prequel as his favorite period piece.
10|15|Brands & games|scene|Flintstones Vitamins|Stewie tells how he took one of these chewable tablets and went off to a rave for babies.
10|15|History & news|scene|Miranda warning|Joe reads Mort an altered version of this speech that police give to people they arrest.
10|19|Movies|title|Mr. & Mrs. Smith|The episode's name puts Stewie into this 2005 spy film.
10|20|Movies|plot|Taken|Meg is kidnapped in Europe, and Brian and Stewie go after her.
10|20|Brands & games|title|Eggo|The episode's name plays on this waffle brand's slogan.
10|20|Movies|scene|Men in Black|Stewie wipes Meg's memory with a small flashing device.
10|20|Movies|scene|The Passion of the Christ|Ruth dances to music from "Crucify This," the show's made-up sequel to this Mel Gibson film.
10|22|People|scene|Charles III|In the British version of the show, Stewie yells at this heir to the throne.
11|1|Books & stage|title|Into Thin Air|The family climbs Mount Everest in an episode named for this book about a deadly climb there.
11|2|TV|plot|Nielsen ratings|Peter gets the power to decide what stays on television, and abuses it.
11|3|Books & stage|title|The Old Man and the Sea|The episode's name turns this Hemingway novel into a story about Carter and a cancer cure.
11|4|Music|scene|The Alphabet Song|Stewie remembers forgetting everything after G and bluffing his way to the end of this children's tune.
11|9|TV|scene|Monty Python's Flying Circus|The episode opens with a version of this sketch show's titles.
11|9|TV|scene|Bob's Burgers|A picture Chris claims he drew is clearly this cartoon's restaurant owner.
11|9|Brands & games|scene|Konami Code|"Up, up, down, down, left, right, left, right, B, A, Start."
11|9|Music|scene|Hooked on a Feeling|Peter and Lois sing this Blue Swede hit while mounted on a wall like novelty fish.
11|9|TV|scene|Breaking Bad|One of two acclaimed dramas that Peter's television hypnotizes him into talking about nonstop.
11|10|Books & stage|scene|Little Shop of Horrors|The musical that "Suddenly Seymour," sung in this episode, comes from.
11|12|Movies|scene|Gremlins|Gizmo from this film sits among Brian's ex-girlfriends at Stewie's gathering.
11|12|People|scene|Madonna|Meg's twin's kidney thief boyfriend gives hers back because he has stolen another one for this pop star.
11|14|Brands & games|scene|Bowflex|After a bird of prey attacks Chris's songbirds, a joke suggests it is just an ordinary bird that bought this home gym.
11|15|Movies|title|Urban Cowboy|Drop one letter from this episode's name and you get this John Travolta film.
11|15|Movies|scene|Star Wars|Peter's life flashes before his eyes, and he decides that the show has done far too much with this saga.
11|16|Movies|plot|12 Angry Men|Brian holds out against the rest of the jury at Mayor West's murder trial.
11|16|Brands & games|scene|Marriott|Stationery from this hotel chain turns into the clue that helps clear Mayor West.
11|17|TV|scene|King of the Hill|A dream brings in Hank Hill along with a family from another Seth MacFarlane show.
11|17|TV|scene|South Park|Peter has always wanted to see Montreal, but he says this cartoon already did a Canada trip.
11|17|Movies|scene|Predator|This alien hunter has been watching the lost men in the woods and confirms that Peter has run off.
11|17|Movies|scene|Star Trek III: The Search for Spock|Peter gets his speech back and tells Lois that her name is Jim, copying the end of this film.
11|17|Music|scene|War|Stewie sings this Edwin Starr protest hit while the wild Peter supplies the grunts.
11|17|Music|scene|Baby Got Back|Peter grunts along with Stewie to this Sir Mix-A-Lot hit.
11|17|People|scene|Charlotte Rae|Peter is shocked to find the woman who played Mrs. Garrett working at a Montreal strip club.
11|18|TV|scene|Modern Family|The opening credits copy this ABC sitcom's.
11|18|Movies|scene|Toy Story 3|Stewie saves Rupert from an incinerator.
11|18|People|scene|Scarlett Johansson|Joining the guys' talk at the bar, Lois names this actress as somebody she would sleep with.
11|22|Movies|title|No Country for Old Men|One extra word turns this Coen brothers film into an episode about Carter's social set.
11|22|TV|scene|America's Got Talent|Peter performs the Sanford and Son theme on this contest.
11|22|TV|scene|Looney Tunes|Carter tries to buddy up to Mr. Barrington the way little Chester bounces around Spike the bulldog in these cartoons.
11|22|Music|scene|Losing My Religion|Carter quotes this R.E.M. song for a joke, which is out of character for him.
11|22|People|scene|Michael Stipe|The head of the Barrington family tries to shoot this R.E.M. singer.
12|1|Movies|plot|National Treasure|The town's rush to find a founder's hidden riches spoofs this Nicolas Cage adventure.
12|1|TV|scene|Planet Earth|Peter tries his hand at a nature film in the style of this BBC wildlife series.
12|1|Music|scene|Minnie the Moocher|Peter sings along with this Cab Calloway number.
12|1|People|scene|Cab Calloway|Peter sings along with this bandleader's recording of "Minnie the Moocher."
12|2|TV|scene|The Middle|Peter's twin, Chip, floats away on a balloon and becomes the kid on this ABC sitcom.
12|4|Movies|title|A Fistful of Dollars|Meg faces a school bully in an episode named like this Clint Eastwood western.
12|5|Music|scene|Volare|Dean Martin leaves Peter's side on a flying piece of rigatoni while singing this Italian standard.
12|6|Movies|title|Monty Python's Life of Brian|The episode where the family dog dies shares its name with this 1979 comedy.
12|7|Music|plot|Simon & Garfunkel|Peter and Quagmire become a harmonizing folk duo, then start feuding.
12|10|Books & stage|plot|Jack and the Beanstalk|One of the three fairy tales Peter tells Stewie at bedtime. This one involves magic beans.
12|10|Books & stage|plot|Cinderella|One of the three fairy tales Peter tells Stewie at bedtime. This one involves a ball.
12|10|Books & stage|plot|Little Red Riding Hood|One of the three fairy tales Peter tells Stewie at bedtime. This one involves a wolf.
12|10|Music|scene|These Dreams|Jack brings in the band Heart to explain the magic beans to his wife with a reworded version of this ballad.
12|10|Books & stage|scene|The Goose That Laid the Golden Eggs|Stewie plays this valuable bird, which Jack finds in the giant's castle.
12|10|Books & stage|scene|There Was an Old Woman Who Lived in a Shoe|Consuela plays this nursery rhyme tenant, whose landlord wants the place tidied up.
12|10|Books & stage|scene|Goldilocks and the Three Bears|The old woman is warned to tidy up her shoe or lose it to this fairy tale girl and her trio of housemates.
12|10|Brands & games|scene|Coors|Red Riding Hood wonders why Grandma needs a party ball from this beer company in the basket.
12|11|TV|scene|The Love Boat|A pretend episode of this cruise ship series has pirates come aboard to save a fading marriage.
12|11|Brands & games|scene|Diet Coke|After he is fired, Brian leaves the TV set with a whole case of this soda.
12|11|Brands & games|scene|Toyota Prius|Brian packs a studio's whole snack table into this hybrid car when he loses his writing job.
12|12|Movies|scene|Academy Awards|A cutaway makes fun of how the audience claps during this ceremony's tribute to people who died that year.
12|13|Places|scene|Mount Olympus|The guys look for God among the Greek ones here, and Chronos hands them a gift basket and the current time.
12|13|People|scene|Aziz Ansari|In India, a theater where this comedian is performing helps convince the guys that God would not live there.
12|13|People|scene|Conway Twitty|God tells Peter that this country singer wants him to do a joke instead of a cutaway.
12|15|Movies|scene|Emperor Palpatine|Peter notices that a haze of cigarette smoke makes everybody look like this Star Wars villain.
12|17|People|scene|Honoré de Balzac|Newly cultured, Peter tests whether the kids can hear this French novelist's last name without laughing.
12|18|Music|title|Baby Got Back|This Sir Mix-a-Lot hit loses its last word in the name of an episode about Chris and Jerome's daughter.
12|18|Brands & games|scene|Halo|The guys hear about a kid who stayed awake for 51 hours playing this video game.
12|19|People|scene|Bethenny Frankel|Stewie and Chris watch a makeover show devoted to this reality star, driving Brian outside to read.
12|20|TV|plot|The Cleveland Show|This spin-off's cancellation brings an old neighbor home.
12|21|TV|plot|Downton Abbey|Stewie changes history and is born into a grand British household.
13|1|TV|plot|The Simpsons|The Griffins end up in Springfield in this full crossover.
13|1|Movies|scene|Wilhelm scream|This famous stock sound effect plays when Peter and Homer plunge into a vat of chemicals.
13|3|TV|title|Breaking Bad|Peter and Lois open a cookie shop in an episode named like this drug drama.
13|4|Books & stage|scene|The Lord of the Rings|Craving a rope toy, Peter shrivels into Gollum.
13|4|Movies|scene|Friday the 13th|Brian sells Jason Voorhees a house overlooking a camp.
13|5|History & news|scene|Macy's Thanksgiving Day Parade|The show opens with a cheaper version of this holiday event, put on by J. C. Penney.
13|6|Movies|title|The 40-Year-Old Virgin|This comedy's name gets a much bigger number for an episode about Jesus.
13|7|Movies|title|Bill & Ted's Excellent Adventure|Stewie and Brian take Chris through time so he can pass history, as in this film.
13|7|History & news|scene|Titanic|The time travelers get stuck in 1912, aboard this ship.
13|7|History & news|scene|Washington's crossing of the Delaware River|The boys see the general make this 1776 trip in inflatable arm floats.
13|7|Books & stage|scene|Pride and Prejudice|The boys pass gas in Jane Austen's room, and the smell inspires this novel.
13|7|People|scene|Charlie Chaplin|Stewie gives money to a boy he takes for this silent film star, but it is the young Hitler.
13|7|People|scene|Edward Smith|Stewie dines at the captain's table with the man in command of the Titanic.
13|7|Brands & games|scene|Wikipedia|A closing note says that the episode's history came from quick glances at this website.
13|7|Brands & games|scene|Yahoo! Answers|A closing card sends viewers who want to learn more history to this unreliable question site.
13|8|Movies|title|Our Idiot Brother|Brian does badly on the SAT in an episode one word away from this comedy.
13|8|People|scene|Kenny Chesney|Stewie lures the dumber Brian to the opera and yoga by promising a concert by this country star.
13|11|Books & stage|title|Encyclopedia Brown|The guys start a detective agency in an episode named for this boy sleuth.
13|16|TV|plot|Dean Martin|Peter wants friends to insult him the way this entertainer's celebrity roasts did.
13|17|Movies|plot|Liam Neeson|Peter brags that he could beat this action star in a fight, and then he shows up.
13|18|Movies|scene|Captain Phillips|The leader of the staged rebels hates being mistaken for "the guy" from this film.
14|1|Books & stage|scene|George R. R. Martin|Brian writes a book proposal for this fantasy author while on Stewie's pills.
14|1|People|scene|Jodi Arias|Peter searches the internet for photos of this convicted murderer, and real searches jumped after the episode aired.
14|2|Movies|scene|Tom Cruise|Told he will grow up to be short, Stewie befriends a tiny version of this star.
14|3|Books & stage|title|I, Robot|Stewie builds a new friend in an episode named like this Isaac Asimov book.
14|4|Movies|title|Paranormal Activity|The guys try to make a better horror movie in an episode named like this one.
14|7|Music|scene|(How Much Is) That Doggie in the Window?|Carter wakes up with this old Patti Page novelty song stuck in his head.
14|8|Movies|title|Brokeback Mountain|Joe is badly hurt running with the bulls in an episode named like this Ang Lee film.
14|8|Movies|scene|Stand by Me|Peter ends his story like this film's narrator, then fights with his two boys.
14|14|People|scene|Kate Winslet|As the guys keep drinking, a picture of Rebel Wilson turns into this "Titanic" star.
14|14|People|scene|Jennifer Lawrence|The third face in the drinking gag belongs to this star of "The Hunger Games."
14|18|TV|title|The New Adventures of Old Christine|The episode's name swaps a news anchor into this Julia Louis-Dreyfus sitcom.
14|19|Brands & games|scene|Tecmo Super Bowl|The guys give up on winning Cleveland back and play this old football video game at Peter's house.
14|20|Movies|scene|The Darjeeling Limited|A local asks why Wes Anderson came to India to make this film.
15|1|Books & stage|title|The Boys in the Band|The season 15 opener shares its name with this 1968 play.
15|3|Movies|title|American Gigolo|An extra pair of letters turns this Richard Gere film into a Quagmire joke.
15|4|People|scene|Liam Neeson|A photo in Lois's dressing room shows her hugging this action star and past guest.
15|4|Music|scene|Surfin' Bird|Peter starts singing this old favorite at the bar and gets hit with a bag of nickels.
15|7|Books & stage|plot|The Great Gatsby|The first of three classics Peter works through while he is locked in a stranger's library.
15|7|Books & stage|plot|Huckleberry Finn|The second of three classics Peter works through while he is locked in a stranger's library.
15|7|Books & stage|plot|Of Mice and Men|The third of three classics Peter works through, as he is being arrested.
15|9|Books & stage|title|How the Grinch Stole Christmas|The episode's name puts Peter in the place of this Dr. Seuss character.
15|9|Brands & games|scene|GoPro|The family wears these small head cameras for a sled ride on an antique table, so the crash plays out in six frames at once.
15|10|Movies|title|Passenger 57|The episode's name puts a weight joke into this Wesley Snipes film.
15|15|Movies|title|Cop and a Half|Peter helps Joe solve cases in an episode named like this Burt Reynolds comedy.
15|17|Music|scene|Centerfield|Walter Murphy's score for the baseball story is meant to put viewers in mind of this John Fogerty song.
15|17|Brands & games|scene|Discman|Joe hands over this portable CD player, which Peter once blackmailed him to get.
15|18|Books & stage|title|The Peter Principle|This business book says people get promoted until they are bad at the job.
16|1|TV|scene|The Big Bang Theory|Chasing an Emmy, the show has Chris stand in for Sheldon.
16|1|TV|scene|Modern Family|Chasing an Emmy, Brian and Stewie imitate this mockumentary sitcom.
16|1|TV|scene|Cheers|Chasing an Emmy, the guys riff on this bar sitcom.
16|1|TV|scene|How I Met Your Mother|Dr. Hartman's surprise surgery on Peter ends with narration that puns on this sitcom's title.
16|1|TV|scene|House of Cards|This Washington drama is one of the prestige series that Peter copies to win a drama Emmy.
16|1|People|scene|Aaron Sorkin|The writer of "The West Wing" joins the Emmy winners who list this show's faults for Peter.
16|2|TV|scene|House of Cards|Peter watches this political drama on the toilet until his legs fall asleep.
16|3|Brands & games|scene|Toyota Tercel|A phone alert says that Stewie was last seen with a goat in one of these small cars, heading north on I-95.
16|5|Movies|plot|Quentin Tarantino|One of three directors whose style retells how Peter got fired. This one made Pulp Fiction.
16|5|Movies|plot|Wes Anderson|One of three directors whose style retells how Peter got fired. This one loves symmetry.
16|5|Movies|plot|Michael Bay|One of three directors whose style retells how Peter got fired. This one loves explosions.
16|6|TV|title|Apartment 23|The episode's name shortens the name of this ABC sitcom about a terrible roommate.
16|7|Movies|plot|Rocky IV|Peter complains to Vladimir Putin about a bootleg of this film in which the Russian wins.
16|7|TV|scene|Survivor|The episode opens with a recap by Jeff Probst.
16|8|Movies|plot|Rear Window|Stuck at home with a leg injury, Brian suspects Principal Shepherd of murder.
16|8|Movies|title|Crimes and Misdemeanors|The episode's name hides Meg inside this Woody Allen film.
16|9|Movies|scene|zombie movies|A mob of Christmas carolers swarms the Drunken Clam like the monsters in these films.
16|11|Movies|scene|The Fast and the Furious|Stewie settles in for a marathon of these car movies and will not stop talking.
16|12|Books & stage|scene|Hamilton|Stewie sings a number from this Broadway hit while fighting hiccups.
16|12|Books & stage|scene|Romeo and Juliet|Dr. Pritchfield recites lines from this tragedy to a photo of Michael as he dies.
16|13|Books & stage|plot|Sherlock Holmes|Stewie plays a brilliant detective with Brian as his doctor friend.
16|13|History & news|scene|British Empire|Holmes proudly names country after country, each of which will soon break away.
16|14|TV|scene|The Last Ship|Eric Dane notices that the guys' caps show the made-up ship from this series.
16|16|TV|scene|South Park|Peter's invented show history includes nineteen cancellations, two assassination attempts, and some teasing from this cartoon.
16|16|People|scene|Doodles Weaver|In the 1956 version of the show, Brian's real name turns out to belong to this comedian from Spike Jones's band.
16|18|Music|scene|Coachella|Hammer teaches Peter about this desert music festival as part of his lessons in being young.
16|20|Books & stage|title|Are You There God? It's Me, Margaret|The episode's name puts Peter into this Judy Blume novel.
17|1|TV|title|Married... with Children|The season 17 opener makes this Fox sitcom's name much darker.
17|2|Movies|title|Dead Man Walking|Brian lets himself go in an episode named like this death row drama.
17|3|Books & stage|title|Pal Joey|The episode's name puts Stewie into this Rodgers and Hart musical.
17|4|Movies|title|Big Trouble in Little China|Stewie and Brian shrink to microscopic size in an episode named like this Kurt Russell film.
17|5|Movies|title|Regarding Henry|The episode's name puts Lois's father into this Harrison Ford film.
17|7|Brands & games|scene|GoldenEye 007|Meg and Peter escape a firing squad in the style of this shooter.
17|8|Movies|scene|Guardians of the Galaxy|Herbert is regrown from a small piece of himself, like this film's tree creature.
17|9|Music|scene|Ebony and Ivory|A piano-playing pair gets hired only because a shareholder loves this Paul McCartney and Stevie Wonder duet.
17|9|TV|scene|Friends|Peter works the opening song from this New York sitcom into his eulogy for Angela.
17|9|TV|scene|Billy on the Street|Peter turns up as a guest on this Eichner street show and objects to all the yelling at strangers.
17|11|History & news|plot|Donald Trump|Peter moves the family to Washington to work as this president's press secretary.
17|11|TV|scene|Jeopardy!|The family gets home in time to see Peter on this quiz show.
17|11|Brands & games|scene|Diet Coke|A button on Donald Trump's desk is based on the real one that he pressed to order this drink.
17|11|People|scene|Nancy Pelosi|Peter and Trump's fistfight rolls through Congress, where this leader of the House Democrats is among the faces in the room.
17|11|People|scene|Bernie Sanders|This Vermont senator is one of the lawmakers on hand when the big fight crashes through Congress.
17|15|TV|scene|Seinfeld|Peter closes the episode with a stand-up routine about pillows.
17|16|Movies|title|A Few Good Men|The episode's name bends this courtroom drama's most famous line.
17|18|People|scene|Kathy Ireland|The cardboard cutout of this model that Peter once fell for is still in his storage unit.
17|19|Movies|title|Girl, Interrupted|Meg becomes an internet celebrity in an episode named like this Winona Ryder film.
17|19|Movies|scene|The Shining|Joe and Chris discover they share a psychic gift from this film.
18|1|Movies|plot|The Poseidon Adventure|A rogue wave flips a cruise ship, and the survivors climb toward the hull, as in this 1972 disaster film.
18|2|TV|scene|Shark Tank|The guys drunkenly pitch an idea on this show and do not remember it.
18|2|Movies|scene|Night at the Museum|Quagmire and Ida laugh together over this Ben Stiller film.
18|4|TV|scene|BoJack Horseman|Peter's extra reboot ideas include a parody of this animated Netflix show.
18|6|Places|scene|World Trade Center|This New York landmark appears in shots labeled Florida and Boston, mocking the way "Friends" kept reusing old footage.
18|7|Books & stage|plot|Romeo and Juliet|One of the three love stories the Griffins act out for an anniversary.
18|7|Movies|plot|Fatal Attraction|One of the three love stories, and the only one that began as a 1987 thriller.
18|7|Books & stage|plot|Helen of Troy|One of the three love stories the Griffins act out, and the oldest.
18|7|Movies|scene|American Pie|Chris acts out his favorite love story with a chicken pot pie.
18|7|Movies|scene|Eyes Wide Shut|Peter sets a masked party on fire.
18|8|TV|scene|The Simpsons|The guys are arrested by the twin brother of a superintendent from this show.
18|9|TV|scene|Better Call Saul|One of the malls that Meg passes on her search has a name that puns on this lawyer drama.
18|9|TV|scene|Super Friends|A punning mall name turns this cartoon's superhero headquarters into a place to shop.
18|10|TV|scene|Peppa Pig|Connie fakes her death using this preschool star and a blonde wig.
18|14|TV|scene|American Dad!|Peter trades Meg to this other Seth MacFarlane series.
18|15|Brands & games|scene|Rubik's Cube|A home video shows baby Chris solving this puzzle, but played the other way it shows him eating it.
18|17|Books & stage|plot|1984|Lois tells Peter to read this novel, and he comes home with a Van Halen album.
18|19|Books & stage|plot|Noah's Ark|One of three motel Bible stories. This one has a boat.
18|19|Books & stage|plot|Adam and Eve|One of three motel Bible stories. This one starts at the very beginning.
18|19|Books & stage|plot|The Last Supper|One of three motel Bible stories. This one is a dinner party.
18|20|Music|title|Movin' Out|Principal Shepherd becomes a houseguest in an episode named for this Billy Joel song.
19|1|TV|scene|Caillou|Lois suspects television of teaching Stewie to swear, but this is all he watches.
19|5|Movies|plot|The Godfather|Asked to do an honor for Joe's daughter, Peter starts acting like a mob boss.
19|5|Movies|scene|Fargo|Lois puts Brian into a wood chipper.
19|5|Movies|scene|Apollonia Vitelli|Chris's bride has a name and a fate that echo those of Michael's doomed first wife in "The Godfather."
19|6|TV|scene|Wheel of Fortune|One of the jokes about Peter's tiny arms makes him a contestant on this game show.
19|8|Movies|scene|Metropolis|A spooky clerk pops up behind the couch to recommend this Fritz Lang film.
19|9|Books & stage|scene|How the Grinch Stole Christmas|A jealous Lois sneaks home on Christmas Eve to steal the presents and the tree.
19|11|Movies|scene|Fast Times at Ridgemont High|The guys finish wrecking a borrowed sports car the way this film did.
19|11|Brands & games|scene|Disney|Meg closes the German scene by wishing everyone good night on behalf of this company.
19|13|Movies|plot|The Terminator|Peter arrives without clothes outside the Clam, sent from the future.
19|13|TV|scene|Rick and Morty|Stewie and Brian borrow this show's portal device to reach 2060.
19|14|TV|scene|The Muppets|The theme song from this variety show is used in the episode about Stewie's bride.
19|16|Movies|scene|Road House|Peter breaks in and delivers a signature kick to the head.
19|17|Movies|title|The Parent Trap|Peter and Lois pose as millennials in an episode named like this twin comedy.
19|17|Music|scene|Coachella|Quachella is the local version of this music festival.
19|18|Brands & games|scene|Facebook|Donna saw an unflattering photo of Cleveland on this site, and now she lets him wear only black.
19|19|Books & stage|scene|Cats|Quagmire gives himself up to the felines with this musical's closing number.
19|20|Movies|plot|Rocky|Peter says he was once an Italian boxer from Philadelphia.
19|20|Sports|scene|Toronto Blue Jays|In Cleveland's tale, he defects from Cuba to play for this team and takes the cold weather badly.
20|1|Movies|title|Basic Instinct|Lois gets eye surgery in an episode named like this Sharon Stone thriller.
20|2|Movies|plot|Green Book|Jerome pictures himself as Muddy Waters in a story that spoofs this film.
20|2|Music|plot|The Doors|Peter imagines himself as Jim Morrison.
20|2|Music|plot|Elton John|Stewie imagines himself as this piano-playing star.
20|2|Music|scene|Surfin' Bird|Peter's tribute to four lads from 1962 turns out not to be about The Beatles.
20|2|People|scene|Ray Manzarek|Peter's Jim Morrison starts a band with this keyboard player.
20|4|Movies|scene|John Hughes|The ghost of this 1980s director talks Peter through letting the decade go.
20|4|Movies|scene|Caddyshack|Peter's love of the 1980s is shaken when he kills this film's gopher.
20|4|Movies|scene|Uncle Buck|Peter wants to know whether heaven has this film's giant pancakes.
20|9|Movies|title|The Postman Always Rings Twice|Peter plays a 1940s private eye in an episode named like this noir.
20|11|Movies|title|Sister Act|Peter's high new voice lands him in the choir, in an episode named like this Whoopi Goldberg film.
20|11|Movies|scene|The Karate Kid|Jesus trains Peter for a fight that ends with a crane kick.
20|14|TV|plot|Game of Thrones|One of three HBO spoofs: Stewie is named heir until Peter turns up to claim the crown.
20|14|TV|plot|Succession|One of three HBO spoofs: Peter decides which relative gets his corporation.
20|14|TV|plot|Big Little Lies|One of three HBO spoofs, this one with the men playing the women.
20|15|Music|scene|Suddenly Seymour|The Little Shop of Horrors duet that fits the name of Meg's criminal crush.
20|15|TV|scene|Bob's Burgers|The virtual reality customer enjoys the Family Guy game so much that he picks this Fox cartoon next.
20|15|Movies|scene|Captain America|A shadowy figure in the virtual reality scene is drawn to suggest this Marvel hero without showing him.
20|15|Movies|scene|Captain Marvel|This hero from space is one of several Marvel silhouettes in the background of the virtual reality scene.
20|17|Books & stage|scene|Juilliard School|Alana cleans for the Griffins to earn her tuition for this performing arts school.
20|20|TV|title|Jersey Shore|The episode's name swaps the coast for someone dull in this reality show.
20|20|Books & stage|scene|Romeo and Juliet|Chris takes over the lead in this play to get close to the new girl.
21|1|Movies|plot|The Silence of the Lambs|Lois is the FBI trainee and Stewie is her imprisoned adviser.
21|1|Movies|plot|American Beauty|One of three Oscar winners retold: Peter becomes infatuated with his daughter's cheerleader friend.
21|1|Movies|plot|Forrest Gump|One of three Oscar winners retold: Peter goes from football to Vietnam to the squid business.
21|2|People|scene|Jeff Bezos|This Amazon founder listens in through the family's speaker while Lois sets off to buy an old VCR cable.
21|2|Places|plot|Bend, Oregon|The family drives here because it has the last Blockbuster store in existence.
21|3|Brands & games|scene|Big Wheel|Stewie is so busy envying a boy on this plastic tricycle that he crashes his car into a pole.
21|4|Movies|title|The Manchurian Candidate|Lois tries hypnosis on Peter in an episode named like this brainwashing thriller.
21|4|TV|scene|Extra|Peter's hypnotic trigger turns out to be this entertainment show's theme.
21|4|Brands & games|scene|Costco|Stewie force-feeds Brian and Chris dry quiches from this warehouse store.
21|8|Brands & games|scene|Big Wheel|Angry music fans hide a bomb on Stewie's plastic tricycle, and Rupert is blown to pieces.
21|9|Brands & games|scene|Taco Bell|Amber does her bathing in the restroom of one of these fast food restaurants.
21|11|Movies|plot|Cast Away|Quagmire plays a stranded FedEx man with a volleyball for company.
21|11|Movies|plot|When Harry Met Sally|Peter falls for Meg Ryan while watching this in 1989.
21|11|Movies|scene|Captain Phillips|Pirates from this film attack Quagmire's raft as he tries to leave the island.
21|12|TV|scene|America's Got Talent|Old West tried to go straight, but a failed audition for this show sent him back to crime.
21|13|Brands & games|scene|Donkey Kong|Chris and Peter build this game's levels on the front of the house.
21|13|Movies|title|Single White Female|Peter is mistaken for a lone parent in an episode named like this thriller.
21|13|Brands & games|scene|Chick-fil-A|With Peter in charge of meals, Stewie has eaten nothing but this chain's food.
21|14|Brands & games|scene|Xanax|Principal Shepherd leans on this anxiety drug while he coaches the basketball team.
21|16|People|scene|Adolf Hitler|Joe digs into the history of Peter's new bird and learns who its first owner was.
21|17|Brands & games|scene|iPad|Lois leaves the flashlight on this tablet running for the whole story, and Stewie keeps bringing it up.
22|2|People|scene|Sarah Koenig|This "Serial" host is one of the reporters who ambush the amateur detectives at a storage unit.
22|2|People|scene|Keith Morrison|This "Dateline" reporter jumps out at a storage unit, hoping to take credit for solving the case.
22|2|People|scene|Chris Hansen|The "To Catch a Predator" host is among the journalists fighting over the case at the storage unit.
22|3|TV|scene|Blue Bloods|Extras on this police drama get close to Tom Selleck.
22|4|History & news|scene|Moon landing|A retiree who missed this 1969 event refuses to miss Lois biting an apple with real teeth.
22|5|Movies|scene|The Shining|The closing shot of Stewie frozen solid copies the last image of Jack Torrance in this horror film.
22|5|Brands & games|scene|Venmo|Peter's payment to Chris Daughtry through this app fails, so they talk over other ways to settle up.
22|6|People|scene|Mark Wahlberg|This Boston actor's seven sisters adopt the Stewie with the thick local accent.
22|6|Brands & games|scene|OnlyFans|Chris and Meg earn money on a website that flips this one's name, with videos of him sitting on food.
22|7|Brands & games|plot|Snapple|Lois wins $10,000 from this drink, and kidnappers mistake her and Meg for heiresses to its fortune.
22|8|TV|title|Breaking Bad|The second Family Guy episode name to put an oven into this drama.
22|9|TV|title|The King of Queens|The Christmas episode joins this Kevin James sitcom to a Tolkien book.
22|9|TV|scene|Frosty the Snowman|Peter sits down for this holiday special and finds the TV missing.
22|9|History & news|scene|The Nativity|Peter puts a fading Kevin in the town's Christmas play, with Meg as Mary.
22|9|People|scene|Les Moonves|This network boss walks out of a cornfield with other executives and offers Kevin James new work.
22|12|Movies|plot|James Bond|Peter becomes Agent 555, Lap Band, and faces Stewie as Blofella.
22|12|Movies|scene|Miss Moneypenny|Meg's character in the spy spoof has a punning name taken from this loyal secretary.
23|1|Movies|plot|Top Gun|Peter is Maverick and Joe is Goose.
23|1|Movies|scene|Tom Cruise|Peter spends 35 years of grief acting in this star's other movies.
23|9|People|scene|Caitlyn Jenner|Moments after Brian lets Stewie off his leash, this Olympic champion runs him over.
23|10|TV|plot|Only Murders in the Building|Stewie, Brian, and Meg make a podcast about their neighbor's death.
23|10|TV|plot|The Dropout|One of three Hulu spoofs: Lois plays Elizabeth Holmes.
23|10|TV|plot|The Bear|One of three Hulu spoofs: Peter goes home to Chicago to run a beef sandwich shop.
23|13|TV|plot|The White Lotus|A resort vacation in Bermuda opens with a casket being loaded onto a plane.
23|16|TV|scene|The Price Is Right|Stewie persuades Brian to be a contestant when this show comes to New York.
23|17|Books & stage|title|Fahrenheit 451|Lois's group edits children's books in an episode named like this Ray Bradbury novel.
23|17|Books & stage|scene|Charlie and the Chocolate Factory|The heavily edited book that tips Brian off to Lois's group.
23|18|Movies|title|Wayne's World|The episode's name turns this Mike Myers comedy into one about a great American author.
23|18|Books & stage|plot|Huckleberry Finn|Brian publishes this novel under his own name and gets canceled.
23|18|People|scene|Charles Dickens|The time travelers drop in on this English novelist before they meet Mark Twain.
23|18|People|scene|Ernest Hemingway|This American novelist is another stop on Brian and Stewie's tour of great writers.
23|18|People|scene|Luke the Evangelist|A Gospel author is the earliest writer that Brian and Stewie visit in the time machine.
24|0|People|scene|Andie MacDowell|This romantic comedy star tells Lois that her career matters less than she thinks.
24|3|History & news|scene|Fleet Week|The Clam fills up with sailors because the town is holding its own version of this Navy event.
24|3|People|scene|Bowen Yang|The big joke in the drag show's song is this comedian's name.
24|3|History & news|scene|Success Kid|The child from this internet picture is one of the familiar faces that show up once Stewie falls for memes.
24|4|People|scene|Matt Lauer|When the missing dinner guests turn up locked in storage, suspicion falls on this former morning show host.
24|6|Books & stage|plot|The Lord of the Rings|A quest to destroy Chris's old earring in the fires of a volcano.
24|8|Books & stage|plot|To Kill a Mockingbird|The first of three stage productions, performed sloppily by the cast.
24|8|Books & stage|plot|The Odd Couple|One of three stage productions: Felix moves in with Oscar.
24|8|Books & stage|plot|Hamlet|One of three stage productions: a prince is upset about his mother's remarriage.
24|10|Movies|title|A Million Ways to Die in the West|This western spoof's name nods to Seth MacFarlane's own 2014 comedy.
24|10|Movies|plot|Western films|Peter leads a band of gunslingers guarding a rich man's train journey in an episode-long spoof of this genre.
24|12|Brands & games|scene|G.I. Joe|Dr. Hartman finds a childhood action figure somewhere surprising.
24|12|People|scene|Chris Christie|Peter takes his unusual find to an auction house owned by this former New Jersey governor.
24|12|Music|scene|Torn|Joe has this 1990s ballad on a very specific playlist, and it later scores the fantasy that helps Peter save his friendships.
24|12|People|scene|Natalie Imbruglia|Joe's playlist for bathroom emergencies includes this singer's biggest hit.
24|12|People|scene|Sarah McLachlan|Brian brings up this singer while he is at the animal shelter.
24|12|Music|scene|Milkshake|Stewie borrows a line from this Kelis hit of the early 2000s.
24|14|People|scene|Alex Guerrero|Tom Brady's health guru explains why Joe's sleep medicine gives him a second personality.
24|15|History & news|plot|French Revolution|Chris is the king and Meg is his queen in one of Brian's history lessons.
24|15|Movies|scene|Moulin Rouge!|The royal parties borrow their music from this Baz Luhrmann film.
24|15|People|scene|J. K. Rowling|This author is among those sent to the guillotine during the French Revolution story.
25|0|People|scene|Mother Teresa|The Devil still remembers how Stewie once left this humanitarian nun to die.
25|0|Music|scene|Jingle Bells|Chris opens the group's caroling with the schoolyard Batman version of this holiday song.
`;
