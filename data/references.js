// One reference per line:  season | episode | type | how | target | clue
// type: Movies, TV, Music, Books & stage, History & news, Brands & games
// how:  title (the episode name), plot (the whole story), scene (a gag or moment)
// Never put the target's name in the clue: clues double as flashcards.
// scripts/check.mjs verifies the format and looks each target up in the source notes.
const REFERENCES_RAW = String.raw`
1|2|TV|scene|Star Trek|Peter skips teaching Meg to drive so he can keep watching this show, and its captain talks to him from the screen.
1|2|TV|scene|Road Runner|Peter hits a desert bird with his car while giving a coyote a lift, then worries he has run over an ostrich.
1|2|TV|scene|The Wonder Years|Meg's thoughtful inner narration at school, as she nearly confesses who crashed the car.
1|2|Movies|scene|The Wizard of Oz|Peter's TV-withdrawal nightmare is built like this film, with sitcom characters filling the roles.
1|3|Movies|scene|Star Wars|Stewie remembers his own conception as a dogfight between tiny ships.
1|3|Brands & games|scene|Chuck E. Cheese|Cheesie Charlie's, the restaurant where Lois plans Stewie's birthday party, spoofs this chain.
1|3|Movies|scene|Home Alone|Peter gets hit in the head by a paint can swinging on a string.
1|3|Books & stage|scene|Three Little Pigs|Hunting for petting-zoo animals, Peter knocks down a house of straw and a house of sticks.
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
2|3|TV|scene|Dallas|The live-action ending restages this soap's famous shower scene, revealing it was all a dream.
2|3|History & news|plot|Y2K|The whole plot plays on the real-world panic about what computers would do at midnight, January 1.
2|3|Movies|scene|Aliens|Stewie shouts "Game over, man!"
2|3|Brands & games|scene|Trix|Peter ambushes a cartoon rabbit and takes the cereal for himself.
3|20|Movies|title|Road to|The Brian and Stewie travel episodes, this one included, are named for a run of Bing Crosby and Bob Hope comedies.
3|20|Music|scene|Rock and Roll All Nite|At the Kiss concert, the band plays this song and Lois does not know the words.
3|20|TV|scene|Peanuts|Brian and Stewie each say the other looks like a character from this comic strip.
3|22|Music|title|When You Wish Upon a Star|The episode's name, and Peter's big musical number, both riff on this Disney song.
3|22|Movies|scene|The Graduate|Lois bursts in to stop the bar mitzvah the way this film's hero bursts in on a wedding.
4|1|TV|scene|Firefly|One of the 29 shows Peter lists that Fox had to make room for after canceling Family Guy.
4|3|Brands & games|scene|Keebler|Cookie-baking elves in a tree plot to wipe out a trio of cereal mascots.
4|3|Movies|scene|Speed 2: Cruise Control|A ship plows straight through the buildings of Quahog.
4|3|TV|scene|Scrubs|Peter chats with Horace about this hospital comedy, which two Family Guy writers had worked on.
4|6|Movies|plot|Mask|The episode is based on this 1985 film about Roy L. Dennis.
4|6|Music|scene|Rock Me Amadeus|Lois's stress tumor performs its own version of this Falco hit.
4|7|TV|plot|The Bachelorette|Brian becomes a contestant on this dating show and falls for the star.
4|7|Books & stage|scene|Little Shop of Horrors|Chris's demanding, talking pimple is modeled on this musical's plant.
4|7|Movies|scene|Fast Times at Ridgemont High|Peter and Lois at the vandalized pharmacy, interrupted by a surfer type coming out of the restroom.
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
4|15|TV|scene|The A-Team|Peter and his friends drive around solving problems as this 1980s squad.
4|15|Movies|scene|Rocky IV|Stewie trains Brian in the snow until Brian shouts from a mountaintop.
4|15|History & news|scene|Brown v. Board of Education|The names of the two football teams add up to this 1954 court case.
4|16|Movies|scene|Indiana Jones and the Temple of Doom|Peter's showdown with Michael Eisner follows this film's climax.
4|16|Brands & games|scene|It's a Small World|Stewie is put to work inside a theme park boat ride called It's a Tiny World.
4|16|Movies|scene|Back to the Future Part II|The flying car gag.
4|16|Movies|scene|Dumbo|Peter meets the crows from this film and comments on the stereotyping.
4|17|Movies|plot|Shadow of a Doubt|A charming visiting uncle turns out to be a strangler, much as in this Hitchcock film.
4|17|Movies|scene|Sling Blade|The film Stewie alludes to while visiting the mental hospital.
4|18|TV|plot|Happy Days|Peter founds a religion around this sitcom's coolest character.
4|18|TV|scene|Sesame Street|Stewie, sealed in a plastic bubble, becomes the ball in a counting cartoon.
4|18|Music|scene|Opposites Attract|Peter, dressed as a cat, dances with Paula Abdul.
4|18|TV|scene|Quantum Leap|Peter's description of Jesus sounds a lot like the premise of this show.
4|19|Music|scene|Elvira|The Oak Ridge Boys song that Meg's new friends sing to welcome her.
4|20|Books & stage|scene|The Music Man|Peter leads a whole football stadium in "Shipoopi."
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
4|25|Music|scene|I'm Gonna Be (500 Miles)|Peter joins The Proclaimers in the recording studio.
4|25|TV|scene|Popeye|Dr. Hartman tells a sailor that his huge forearms are tumors and his speech is from a stroke.
4|26|Movies|plot|Poltergeist|Peter digs up a skull in the backyard and the house becomes haunted.
4|26|TV|scene|King of the Hill|Peter claws at his face and finds Hank Hill underneath.
4|26|TV|scene|Jackass|Stewie cheers himself up by imagining he is on this stunt show.
4|27|Movies|plot|Panic Room|The family hides from burglars in a sealed room, which sets up the whole episode.
4|27|Movies|scene|Swingers|Brian tells Peter's caveman ancestor that he is "so money."
4|27|TV|scene|Roots|The story of Nate Griffin borrows from this 1977 miniseries.
4|27|Music|scene|1999|A caveman suggests partying "like it's 9," after this Prince song.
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
5|16|TV|scene|How I Met Your Mother|A TV show with "Father" in its name has Ted and Barney end up kissing.
5|16|Movies|scene|The Living Daylights|The electric carving knife in Peter's fight with the Giant Chicken comes from this Bond film.
5|16|TV|scene|Mister Rogers' Neighborhood|In a live-action puppet bit, Stewie becomes King Friday XIII.
5|17|Movies|scene|Amadeus|Stewie plays harpsichord in a powdered wig while Peter fumes as Salieri.
5|17|TV|scene|The Price Is Right|Peter remembers the family's trip through the Cliff Hangers game.
5|18|Movies|plot|Back to the Future|Peter goes back to his youth and has to repair the changes he makes.
5|18|Movies|scene|Hellraiser|Pinhead pranks a diner by loosening the top of a salt shaker.
5|18|Movies|scene|Caddyshack|Young Lois's entrance at the swimming pool.
6|1|Movies|plot|Star Wars|During a power outage Peter tells the family this story, casting them all in it.
6|1|Movies|title|Return of the Jedi|"Blue Harvest" was the fake working title used while making this film.
6|3|TV|title|The Greatest American Hero|The episode's name comes from this superhero show's theme song.
6|3|Movies|scene|Singin' in the Rain|Joe gets the guys to perform "Good Morning."
6|3|TV|scene|Scrubs|Peter snaps out of a daydream and blames a fantasy moment from this show.
6|4|TV|scene|Star Trek: The Next Generation|The cliffhanger ending pays tribute to "The Best of Both Worlds."
6|4|Movies|scene|Titanic|Watching the sunset at sea, Lois compares herself to Kate Winslet's character.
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
8|17|TV|plot|All in the Family|Two characters locked in a room, drinking and confessing: inspired by an episode of this sitcom.
8|17|TV|scene|The Twilight Zone|The bank vault setup nods to "Time Enough at Last."
8|18|Music|scene|These Boots Are Made for Walkin'|Quagmire's father dances down the stairs to this song.
8|19|Movies|scene|A Nightmare on Elm Street|Quagmire hires a dream-stalking killer to tell Peter a joke.
8|19|TV|scene|Futurama|The hunt for a dirty joke's author leads the gang to a robot named Bender.
8|20|Movies|plot|The Empire Strikes Back|The second chapter of the family's space trilogy retells this film.
9|1|Books & stage|plot|And Then There Were None|Guests at James Woods's mansion are killed one by one, as in this Agatha Christie novel.
9|1|Movies|plot|Clue|This 1985 comedy is one of two murder-mystery spoofs the episode borrows from.
9|1|Movies|scene|The Shining|The opening drive to the mansion echoes the start of this Kubrick film.
9|2|Movies|scene|The Karate Kid|Rush Limbaugh rescues Brian almost shot for shot like Mr. Miyagi.
9|2|TV|scene|American Dad!|Stan Smith, from Seth MacFarlane's second show, makes a quick appearance.
9|4|TV|scene|The Pink Panther|A fellow animal asks Brian if it is his first day being pink, then says, "Welcome to hell."
9|4|Movies|scene|Raiders of the Lost Ark|Stewie aims a rocket launcher at candy-stealing bullies and calls out "hello."
9|5|Movies|plot|Rocky III|Lois takes up boxing and faces an opponent modeled on Clubber Lang.
9|7|Movies|title|Road to|The title pattern comes from seven Crosby and Hope comedies released from 1940 to 1962.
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
10|1|TV|scene|DuckTales|Peter dives into a room full of gold coins.
10|2|TV|scene|G.I. Joe|"G.I. José" spoofs this cartoon's closing safety lessons.
10|4|TV|scene|Glee|After singing along to Carrie Underwood, Stewie decides he belongs on this Fox series.
10|6|Movies|scene|The Hurt Locker|Joe mentions this war film to Kevin, who dislikes it despite supposedly having been in a coma.
10|8|Movies|title|Cool Hand Luke|The guys land in a Southern prison in an episode named for this Paul Newman film.
10|8|TV|scene|The Simpsons|The jury in Peter's trial is made up of characters from this show.
10|9|Movies|title|Grumpy Old Men|Carter is sent to a retirement home in an episode whose name makes this comedy singular.
10|9|Music|scene|Baker Street|The tune Peter plays when he and Lois have "phone sax."
10|19|Movies|title|Mr. & Mrs. Smith|The episode's name puts Stewie into this 2005 spy film.
10|20|Movies|plot|Taken|Meg is kidnapped in Europe, and Brian and Stewie go after her.
10|20|Brands & games|title|Eggo|The episode's name plays on this waffle brand's slogan.
10|20|Movies|scene|Men in Black|Stewie wipes Meg's memory with a small flashing device.
11|9|TV|scene|Monty Python's Flying Circus|The episode opens with a version of this sketch show's titles.
11|9|TV|scene|Bob's Burgers|A picture Chris claims he drew is clearly this cartoon's restaurant owner.
11|9|Brands & games|scene|Konami Code|"Up, up, down, down, left, right, left, right, B, A, Start."
11|16|Movies|plot|12 Angry Men|Brian holds out against the rest of the jury at Mayor West's murder trial.
11|18|TV|scene|Modern Family|The opening credits copy this ABC sitcom's.
11|18|Movies|scene|Toy Story 3|Stewie saves Rupert from an incinerator.
13|1|TV|plot|The Simpsons|The Griffins end up in Springfield in this full crossover.
13|4|Books & stage|scene|The Lord of the Rings|Craving a rope toy, Peter shrivels into Gollum.
13|4|Movies|scene|Friday the 13th|Brian sells Jason Voorhees a house overlooking a camp.
13|18|Movies|scene|Captain Phillips|The leader of the staged rebels hates being mistaken for "the guy" from this film.
14|20|Movies|scene|The Darjeeling Limited|A local asks why Wes Anderson came to India to make this film.
16|7|Movies|plot|Rocky IV|Peter complains to Vladimir Putin about a bootleg of this film in which the Russian wins.
16|8|Movies|plot|Rear Window|Stuck at home with a leg injury, Brian suspects Principal Shepherd of murder.
16|13|Books & stage|plot|Sherlock Holmes|Stewie plays a brilliant detective with Brian as his doctor friend.
18|7|Books & stage|plot|Romeo and Juliet|One of the three love stories the Griffins act out for an anniversary.
18|7|Movies|plot|Fatal Attraction|One of the three love stories, and the only one that began as a 1987 thriller.
20|2|Movies|plot|Green Book|Jerome pictures himself as Muddy Waters in a story that spoofs this film.
20|14|TV|plot|Game of Thrones|One of three HBO spoofs: Stewie is named heir until Peter turns up to claim the crown.
20|14|TV|plot|Succession|One of three HBO spoofs: Peter decides which relative gets his corporation.
21|1|Movies|plot|The Silence of the Lambs|Lois is the FBI trainee and Stewie is her imprisoned adviser.
21|11|Movies|plot|Cast Away|Quagmire plays a stranded FedEx man with a volleyball for company.
22|12|Movies|plot|James Bond|Peter becomes Agent 555, Lap Band, and faces Stewie as Blofella.
23|1|Movies|plot|Top Gun|Peter is Maverick and Joe is Goose.
23|10|TV|plot|Only Murders in the Building|Stewie, Brian, and Meg make a podcast about their neighbor's death.
23|13|TV|plot|The White Lotus|A resort vacation in Bermuda opens with a casket being loaded onto a plane.
24|6|Books & stage|plot|The Lord of the Rings|A quest to destroy Chris's old earring in the fires of a volcano.
`;
