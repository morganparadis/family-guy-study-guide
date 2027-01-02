// Songs on the show: numbers written for it, parodies, covers, and well-known records that play in a scene.
// One line each: season|episode|title|kind|who performs it|what happens|based on|search words
// kind: original (written for the show), parody (new words or a spoof of a known piece), cover (characters sing or play a real song),
//       played (the real recording, or a well-known tune, plays in the scene). Episode 0 or 0b is a special.
// Never write lyrics here, not even one line. scripts/check-songs.mjs checks this file.
const SONGS_RAW = String.raw`
1|1|Theme from "Family Guy"|original|The Griffins|Lois and Peter start at the piano, then the whole family steps onto a stage with a chorus line. Walter Murphy, Seth MacFarlane, and David Zuckerman shared an Annie nomination for it in 1999.|The big finish of an old stage musical|theme song opening credits intro piano dancers open beginning start every episode
1|4|You'll Never Know|cover|Lois Griffin|Lois sings this wartime standard for the men in the basement bar, just before the place catches fire. It comes from the first episode with musical numbers by the cast.|The 1943 standard made famous by Alice Faye|nightclub basement bar singer fire
1|6|Cat's in the Cradle|cover|Singing trees|A stand of talking trees performs this father and son song while Peter is on a journey to understand Chris.|Harry Chapin|trees spirit quest father folk
1|7|Anything Goes|cover|Lois Griffin|Lois is halfway through this show tune when Brian climbs out of the car.|Cole Porter's musical "Anything Goes"|car ride show tune
2|1|This House Is Freakin' Sweet|original|The mansion staff and the Griffins|The servants welcome the Griffins to their inherited mansion with a full production number. The writers chose a new tune over a straight parody so it could be up for an Emmy, and it was nominated in 2000.|"I Think I'm Gonna Like It Here" from "Annie"|cherrywood manor butler maids servants Emmy
2|1|Do You Love Me|played|The Contours|The Motown hit is on when Peter and Lois have their first dance.||first dance flashback young
2|1|For the Love of Money|cover|Brian Griffin|Brian sings a bit of this soul song about what people will do for cash.|The O'Jays|cash greed soul
2|3|Randy Newman's play-by-play|parody|Randy Newman's stand-in|After the world ends, a songwriter at a piano turns everything he sees into a song, and the hungry Griffins decide to walk on.|Randy Newman's plain-spoken style|apocalypse piano y2k apple
2|3|Left foot, right foot|original|Chris Griffin|Chris makes up a walking song about his feet and gets the wrong one on every step.||walking apocalypse feet
2|4|All Out of Love|played|Air Supply|The soft rock ballad plays under Brian's "Logan's Run" dream.||dream soft rock ballad
2|6|I Don't Want to Wait|played|Paula Cole|The "Dawson's Creek" theme plays as Peter thinks about that show's cast.||dawsons creek theme death
2|7|If Ever I Would Leave You|cover|Brian Griffin|Brian auditions for the Quahog Players with this romantic ballad.|"Camelot"|audition theater tryout
2|7|Land of the Lost theme|cover|Peter Griffin|Sure that he already has the part, Peter auditions with an off-key kids' show theme.|The 1970s series "Land of the Lost"|audition theater tryout dinosaur
2|10|I've Grown Accustomed to Her Face|cover|Stewie Griffin|Stewie sings the best-known number of Rex Harrison, the actor his voice was modeled on.|"My Fair Lady"|rex harrison henry higgins
2|11|Peter's New York number|parody|Peter and Meg Griffin|Peter promises to make the family name famous through Meg, and the two of them sing their way across New York City.|"Everything's Coming Up Roses" from "Gypsy"|art new york city broadway talent
2|13|Road to Rhode Island|parody|Brian and Stewie Griffin|Brian and Stewie sing their way home and sum up their friendship. The duet began the "Road to" tradition.|"(We're Off on the) Road to Morocco," sung by Bob Hope and Bing Crosby|duet travel buddy bing crosby bob hope
2|13|On the Good Ship Lollipop|cover|Stewie Griffin|Stewie sings and dances so that airport security will not notice his bag of weapons.|The Shirley Temple song|airport security weapons suitcase
2|13|Do You Really Want to Hurt Me|played|Culture Club|The song is on the stolen car's radio, and Stewie will not let Brian change it.||car radio stolen
2|14|Gotta Give Up the Toad|parody|Peter Griffin|Undercover as a cool student, Peter talks the school out of licking toads with a dance number. It works.|"You're the One That I Want" from "Grease"|toad licking drugs school lando griffin
2|14|Get Outta My Dreams, Get into My Car|played|Billy Ocean|The hit is playing at the school dance.||school dance 1980s
2|15|You Make Me Feel So Young|cover|Stewie Griffin|Stewie finally admits he is in love with Janet from day care and bursts into this number. The episode's score earned Walter Murphy an Annie nomination.|Frank Sinatra's recording|day care crush cookie love
2|15|Another One Bites the Dust|cover|Stewie Griffin|Stewie sings it on his way out of the Forgotten Children Club.|Queen|exit walk rock
2|18|Can't Touch Me|parody|Peter Griffin|Peter's yard is now its own country, so he shows off his immunity to the police in a music video.|MC Hammer's "U Can't Touch This"|petoria hammer pants rap immunity
2|18|Peter's travel song|original|Peter Griffin|Peter boasts of being a man of the world, though the list of places runs only from Hartford to Boston.||hartford back bay worldly
2|20|The Chumbawumbas' song|parody|The Chumbawumbas|The small brewery workers sing during Pawtucket Pat's tour, just as the workers do in the film it copies.|The Oompa-Loompa songs in "Willy Wonka & the Chocolate Factory"|brewery beer pawtucket pat wonka
2|21|Honeycomb jingle|cover|Cleveland Jr.|Hyperactive Cleveland Jr. breaks into a breakfast cereal ad.|The Honeycomb cereal commercial|cereal ad golf
3|1|Hot Hot Hot|cover|Jasper|Brian's cousin Jasper leads the party at Club Med with this 1987 hit.|Buster Poindexter's recording|club med vacation cousin
3|1|I'm the Greatest Captain|parody|Stewie Griffin|Stewie pictures life at sea and leads his crew in a boastful number about himself.|"My Gallant Crew" from "H.M.S. Pinafore"|sailor ship navy cruise crew
3|2|Looks Like We Made It|played|Barry Manilow|Peter hears the ballad while he is on the phone with the phone company.||on hold phone
3|3|The Bill on the Capitol steps|parody|A singing bill|A cartoon bill explains itself on the steps of the Capitol. Jack Sheldon, who sang the 1970s original, came in to voice it.|"I'm Just a Bill" from "Schoolhouse Rock!"|congress law cartoon washington jack sheldon
3|3|Peter's "That Guy" number|parody|Peter Griffin|On the way to Washington, Peter dreams up his own sunny sitcom opening.|The opening of "That Girl"|sitcom opening kite city
3|4|What I Did for Love|cover|Peter Griffin|While the hurricane rages, Peter plays this show tune on a set of water glasses.|"A Chorus Line"|hurricane glasses instrumental
3|4|Every Breath You Take|played|An instrumental version|The Police song plays inside the Drunken Clam in a flashback to 1984.|The Police|clam flashback 1984
3|5|Electric Avenue|cover|The school marching band|The marching band gives this 1983 reggae hit the halftime treatment.|Eddy Grant|marching band football school
3|6|Baby, I Love Your Way|played|Peter Frampton|The rocker plays himself and sings Peter and Lois's song to save their anniversary. He turned down MacFarlane's request to change the words.||anniversary death guest star guitar
3|7|The Griffins go a cappella|parody|The Griffins|Brian's pills send the family into close harmony singing.|Ladysmith Black Mambazo|pills harmony south africa
3|9|So Long, Farewell|cover|Meg, Chris, and Stewie Griffin|The kids charm Peter's boss with this goodnight song. The composers' estate would not approve it until an unrelated joke was cut from the script.|"The Sound of Music"|dinner boss mr weed goodnight
3|9|Medieval "Family Guy" theme|parody|Instrumental|The end credits play the show's own theme as if it came from the Middle Ages.|The "Family Guy" theme|end credits renaissance fair knight
3|11|Up Where We Belong|cover|Stewie Griffin and Bertram|The two rivals call a truce and sing a love duet to make Peter cry. It works at once.|Joe Cocker and Jennifer Warnes, from "An Officer and a Gentleman"|sperm rival duet love
3|11|Lost in Love|played|Air Supply|Stewie plays it aboard his tiny ship.||ship sperm soft rock
3|11|Peter's guitar song|original|Peter Griffin|Peter plays Lois a song on the guitar from their old folk act, Handful of Peter.||guitar folk romance baby
3|12|Mrs. Robinson|parody|Peter with Simon and Garfunkel|Peter remembers being the third member of the folk duo and trying to rename the lady in the song.|Simon & Garfunkel|folk duo fleckenstein
3|12|Scarborough Fair|parody|Peter with Simon and Garfunkel|In the same memory, Peter wants to swap an herb in the ballad for a brand of seasoning salt.|Simon & Garfunkel|folk herbs lawrys salt
3|14|Rap version of the theme|parody|Peter Griffin|The show's opening song comes back over the credits as hip-hop.|The "Family Guy" theme|end credits rap remix
3|15|I Got a Name|cover|Mort Goldman|Mort sings to himself while Peter sneaks around the pharmacy stealing steroids.|Jim Croce|pharmacy steal steroids
3|17|You've Got a Lot to See|original|Brian Griffin|Brian tours Pearl through everything she missed while she stayed indoors, and she finally opens her front door. Walter Murphy and Seth MacFarlane won the 2002 Emmy for music and lyrics.|Classic Broadway list songs|pearl burton emmy decades history shut in
3|17|Habanera|cover|Pearl Burton|Brian tells shut-in Pearl that he has never heard a more beautiful version of this aria.|Georges Bizet's "Carmen"|opera pearl burton carnegie hall
3|17|One|played|Three Dog Night|The song plays during the laser show.||laser show lonely
3|18|You Do|parody|Stewie Griffin and Olivia Fuller|About to be cut from acting class, the two rivals throw together a duet and become a hit.|Old song-and-dance duets|acting class child star duet
3|18|Bond Street|played|Burt Bacharach|This instrumental is the music of Stewie's sexy parties.||sexy party underwear dancing
3|19|National Emblem|cover|Glenn Quagmire|Once Quagmire learns that everyone can hear what he is thinking, he hums a march to hide it.|E. E. Bagley's march|hum thoughts march
3|20|Road to Europe|parody|Brian and Stewie Griffin|The travelers sing about their long way home from the Middle East, dropping names from Ricky Martin to Phylicia Rashad.|"(We're Off on the) Road to Morocco"|duet camel travel desert
3|20|Rock and Roll All Nite|played|KISS|KISS plays its anthem in concert, and Lois is caught not knowing the words.||kiss concert forum lois peter
3|20|Chattanooga Choo Choo|cover|Peter Criss and Ace Frehley|With the rest of KISS gone from the stage, the two who are left play a big band oldie.|The Glenn Miller hit|kiss concert swing
3|22|I Need a Jew|parody|Peter Griffin|Peter wishes on a star for help with the family's money, and the joke is on his own ignorance. The owner of the Disney song sued, and a judge ruled in 2009 that the parody was allowed.|"When You Wish Upon a Star" from "Pinocchio"|money lawsuit court disney wish banned
4|1|North by Northwest score|played|Walter Murphy and orchestra|For the show's return, the orchestra recorded its own arrangement of a famous suspense score.|Bernard Herrmann's music for "North by Northwest"|hitchcock comeback score
4|2|Romeo and Juliet rap|parody|Brian Griffin|Teaching a class of tough students, Brian raps his way into Shakespeare.|William Shakespeare's "Romeo and Juliet"|school teacher hip-hop
4|4|Don't Stop Believin'|cover|Peter, Cleveland, Quagmire, and Joe|The guys sing Journey on karaoke night, and the customers come back to the Clam.|Journey|karaoke clam bar rock
4|4|The Morning After|cover|Mort Goldman|Mort takes his turn at the microphone with this disaster movie ballad.|Maureen McGovern|karaoke clam
4|4|The Devil Went Down to Georgia|played|Charlie Daniels Band|The guys dance along the bar to it when the Clam copies "Coyote Ugly."||coyote ugly bar dance
4|4|Meg's pop songs|original|The Griffins|A family band forms around Meg's makeover, and a producer sells her new image. Tara Strong did Meg's singing because Mila Kunis asked not to.|Teen pop of the 2000s|dr diddy makeover saturday night live tara strong
4|5|Rock Lobster|cover|Peter Griffin|Peter grabs a guitar to cheer up Cleveland after his marriage falls apart. The number came back years later as "Iraq Lobster."|The B-52's|guitar cleveland divorce sad
4|5|You Have AIDS|original|Peter and a barbershop quartet|Peter gives a patient terrible news in cheerful harmony. AIDS groups objected, and Peter himself says he regrets the number in season 19.|Barbershop harmony|hospital diagnosis disease sick man quartet controversy
4|5|Eye of the Tiger|played|Survivor|The anthem starts as Cleveland and Quagmire's boxing match leads into the credits.||boxing ring fight
4|6|Rock Me Amadeus|parody|Lois's tumor|Lois bottles up so much stress that she grows a tumor, and it sings to her.|Falco|tumor falco stress
4|6|The Warrior|played|Scandal|Stewie dances in silhouette in a spoof of a music player ad.||ipod commercial silhouette
4|6|The song about Peter's diagnosis|original|The people of Quahog|The town was to spread the news about Peter in song, with Death singing backup. The orchestra recorded it, but censors would not allow it on TV.|The telephone gossip number in "Bye Bye Birdie"|deleted cut dvd censors
4|7|At This Moment|cover|Brian Griffin|In a dating show confession scene, Brian sings part of this heartbreak ballad.|Billy Vera and the Beaters|bachelorette dating show
4|9|Take On Me|played|a-ha|Chris reaches for milk and is pulled into a pencil-sketch music video. The artists drew their own copy although the real footage had been cleared.||milk store pencil sketch music video grocery
4|9|He's Quagmire|original|Studio singers|An announcer and a chorus introduce Quagmire like a sitcom star while he ruins a solemn moment. The singers also perform at events such as the Academy Awards.|Old sitcom theme songs|quagmire jingle who else announcer
4|10|Eine kleine Nachtmusik|cover|The Four Peters|Four copies of Peter perform Mozart using only his laugh.|Wolfgang Amadeus Mozart|laugh quartet classical
4|10|Slow Ride|played|Foghat|The Evil Monkey relaxes to it while the family is away.||evil monkey closet
4|11|You Two|parody|Peter Griffin and James Woods|Peter and his new best friend sing about how well they get along.|"You Two" from "Chitty Chitty Bang Bang"|friendship james woods duet
4|11|Sighing Softly to the River|cover|Peter Griffin|Peter reminds Brian of a favor he once did, set around this operetta tune.|"The Pirates of Penzance"|gilbert sullivan operetta favor
4|12|Dueling Banjos|parody|Peter Griffin and Michael Moore|Peter and the filmmaker hold a gas contest timed to a bluegrass classic.|The instrumental from "Deliverance"|fart gas contest
4|12|Galloping Gertie|cover|Vern and Johnny|The vaudeville duo plays its usual exit music.|Vaudeville piano|vaudeville piano exit
4|12|The Entertainer|cover|Herbert|Herbert hums this rag while he asks Brian about buying something like an ice cream truck.|Scott Joplin|ice cream car dealer hum
4|13|My Left Foot: the musical|original|Stewie Griffin|Stewie tours Europe with a song-and-dance version of a serious film drama.|The 1989 film "My Left Foot"|europe tour stage christy brown
4|13|No More Mr. Nice Guy|played|Alice Cooper|The song plays while new students are paddled, just as in the film being copied.|"Dazed and Confused"|hazing school paddle freshman
4|13|Wake Me Up Before You Go-Go|played|Wham!|The 1984 pop hit is used in the episode.||wham 1980s
4|14|The Freakin' FCC|parody|The Griffins and most of Quahog|The family lists everything the censors will not allow, ending in a fast run of the show's own risky moments. A rewritten version opened the 2007 Emmy Awards.|"Take Me Along," from the 1959 musical|censorship television ptv emmys clean dirty
4|15|Heart's on Fire|played|John Cafferty|Brian trains as if he were Rocky. The singer is from Rhode Island.|"Rocky IV"|training montage college snow
4|15|Stewie at Woodstock|original|Stewie Griffin|Stewie tells the 1969 crowd not to smoke and sings in praise of the establishment.|1960s protest songs|hippies festival guitar
4|16|Somewhere That's Green|parody|Herbert|Herbert daydreams about a tidy home life. MacFarlane praised the feeling that Mike Henry put into the performance.|"Little Shop of Horrors"|dream home herbert mike henry
4|16|Peanut Butter Jelly Time|cover|Brian Griffin|Brian puts on a banana suit and dances to cheer up Peter. Stewie steals the routine in a later time travel story.|The early web cartoon|banana costume dance maracas
4|17|The Longest Time|cover|Cavemen|Cavemen invent singing with a nursery tune, then slide right into perfect harmony.|Billy Joel|cavemen harmony invention a cappella
4|17|The NAAFP anthem|original|Peter's group|Peter's group of proud overweight men sings at a funeral. The scene was cut from TV for time and is only on DVD.|Club anthems|deleted funeral dvd overweight
4|18|Opposites Attract|cover|Paula Abdul and Peter Griffin|Peter takes the place of the cartoon cat in the music video. Abdul came in and sang her song again to make it possible.|Paula Abdul|cat dance music video mc skat kat
4|18|Rock Around the Clock|played|Bill Haley and His Comets|The first "Happy Days" theme plays over credits lettered like that show's.|"Happy Days"|end credits fonzie
4|19|High Time|cover|Brian Griffin and Frank Sinatra Jr.|Brian gets his singing career back on stage beside Frank Sinatra Jr. The script was rewritten many times to fit the songs in.|A song written for the 1960 film "High Time"|swing nightclub crooner duet
4|19|Big band "Family Guy" theme|cover|Frank Sinatra Jr.|The closing credits play a swing arrangement of the show's own theme.|The "Family Guy" theme|end credits swing
4|19|Elvira|cover|Meg's new friends|Meg's new friends sing this bouncy country hit to welcome her.|The Oak Ridge Boys|country friends welcome
4|20|Shipoopi|cover|Peter Griffin and a football stadium|Peter celebrates a touchdown by leading the whole crowd in a dance number. The Television Academy says that the title was the most searched word online the next day.|"The Music Man"|football touchdown patriots stadium dance
4|20|The Silly Nannies' maypole song|cover|The London Silly Nannies|Peter's terrible new football team prances around a maypole.|Gilbert and Sullivan's "The Sorcerer"|london england football team
4|21|The Great Space Coaster theme|played|Instrumental and chorus|Peter loses control of the flying coaster from a children's show.||space coaster kids show
4|22|The vasectomy song|original|The barbershop quartet|The quartet returns to walk Peter through a medical procedure. Alec Sulkin and Alex Borstein wrote it.|Barbershop harmony|hospital doctor quartet
4|22|Milkshake|cover|Peter Griffin|A cutaway shows Peter performing the chorus for his fellow prisoners.|Kelis|prison inmates strip
4|23|Ding! Fries Are Done|parody|Peter Griffin|Peter sings on the job at a fast-food counter. Two more verses are on the DVD.|"Carol of the Bells," by way of a novelty song played by Dr. Demento|fast food burger king paper hat
4|23|Handful of Peter's God song|original|Peter and Lois Griffin|A flashback shows the couple's old folk act with its racy number about God. Alec Sulkin and Patrick Meighan wrote it.|1970s folk duos|folk flashback talent show guitar
4|23|Mr. Belvedere theme|cover|Stewie Griffin|Stewie belts it out so that nobody can talk over his show.|"Mr. Belvedere"|sitcom theme sing over tv
4|23|The Phantom's song|parody|The Phantom|Peter goes to the theater mostly to see the other half of the Phantom's face.|"The Music of the Night" from "The Phantom of the Opera"|mask broadway
4|24|Make 'Em Laugh|cover|Glenn Quagmire|Quagmire sings a bit of it while he browses in the adult bookstore.|"Singin' in the Rain"|bookstore shopping
4|24|Sabre Dance|played|Instrumental|Peter wobbles along on a unicycle to this frantic ballet music.|Aram Khachaturian|unicycle circus
4|24|Rondo alla Turca|played|Instrumental|Stewie performs a gymnastics floor routine to a lively piece of Mozart.|Wolfgang Amadeus Mozart|gymnastics floor
4|24|I Don't Want to Wait|parody|Uncredited singer|The soapy show "Quahog Creek" opens with this song, sung with misheard words.|Paula Cole|quahog creek teen drama
4|25|I'm Gonna Be (500 Miles)|cover|The Proclaimers and Peter Griffin|Peter is in the studio with the Scottish duo as they record their biggest hit.|The Proclaimers|scotland studio recording walk
4|25|Amazing Grace|cover|James William Bottomtooth III|Asked to sign Brian's petition, the polite neighbor sings a hymn instead.|The traditional hymn|petition teeth hymn
4|26|In the Air Tonight|cover|Stewie Griffin|Stuck behind the television screen, Stewie sings with the same hazy echo as the record.|Phil Collins|poltergeist tv ghost
4|28|I Have Confidence|cover|Stewie Griffin|Stewie makes up his mind and marches off singing as if he were a governess.|"The Sound of Music"|march maria decision
4|28|Suicide Is Painless|cover|Stewie Griffin|A drunken Stewie sings this TV theme at the Clam.|The theme from "M*A*S*H"|drunk bar mash
4|28|Fine and Dandy|cover|Jesus|Jesus hums it while he shows off weak magic tricks.|The 1930 standard|magic tricks hum
4|29|Spider-Man to the wrong tune|parody|Peter Griffin|Peter acts out one superhero but sings to another hero's music.|The 1960s "Batman" theme|superhero web batman
4|30|No More Tears (Enough Is Enough)|cover|Stewie Griffin and Stu|Stewie and his grown-up self share a disco number.|Barbra Streisand and Donna Summer|future disco duet
4|30|H.M.S. Pinafore|cover|Stewie Griffin|Stewie uses an operetta number to teach Stu about rhythm before a big date.|Gilbert and Sullivan|date rhythm lesson
5|1|I'm Free (Heaven Helps the Man)|played|Kenny Loggins|Peter takes off on a joyful run after passing his college exam.|"Footloose"|college exam dance celebrate
5|2|Give Me the Simple Life|played|June Christy|The song plays over Peter's happy times with Tom Tucker and Thelma.||montage family tom tucker
5|2|Nothing's Gonna Stop Us Now|played|Starship|It is heard when Peter puts on "Mannequin."|"Mannequin"|movie 1980s
5|3|Red Dawn: the musical|original|Peter Griffin and cast|Peter recalls starring in a cheerful Broadway version of a grim war film.|The 1984 film "Red Dawn"|broadway war soldiers wolverines
5|3|A Fifth of Beethoven|played|Walter Murphy|The disco record at the roller rink is by the show's own composer.|Beethoven's Fifth Symphony|roller rink disco beethoven
5|4|Pour Some Sugar on Me|parody|Instrumental|The army's flashy recruiting video uses music that sounds a lot like this one.|Def Leppard|army recruiting video
5|4|The marching song|original|Brian, Stewie, and the recruits|Boot camp turns into a musical, with a chant about which shows are good and which are overrated.|"West Side Story" and army marching chants|army boot camp broadway cadence
5|4|Chris's Evil Monkey song|original|Chris Griffin|In his metal phase, Chris writes a song about the monkey in his closet.|Marilyn Manson-style metal|metal goth closet
5|5|There's a Hole in the Bottom of the Sea|cover|Stewie Griffin|Stewie leads a sing-along for retirees each Thursday. Seth MacFarlane's father, who sang it to him in childhood, plays the guitar.|The traditional song|retirement home seniors guitar
5|5|U.G.L.Y.|cover|Stewie Griffin|Stewie performs it to mock Brian over his girlfriend Jillian.|Daphne and Celeste|jillian tease cheer
5|5|Cars|parody|Stewie Griffin|Stewie records his own words over this synthesizer hit for a mix tape.|Gary Numan|mixtape tape synth
5|7|Someone to Watch Over Me|played|George and Ira Gershwin|The standard plays as Stewie and Olivia sit beneath a bridge.||date bridge olivia
5|7|Ain't No Mountain High Enough|played|Marvin Gaye and Tammi Terrell|It plays in "Autumn's Piano," the tearjerker that Lois makes Peter watch.||movie theater tearjerker
5|7|Tom Sawyer|played|Rush|It blares while Chester Cheetah gets carried away with his snacks.||cheetos chester cheetah
5|8|Brand New Day|cover|The people of Quahog|Residents parade in the streets when they hear that most of the police are gone.|"The Wiz"|police new orleans parade
5|9|The Campfire Song Song|played|SpongeBob SquarePants|Peter drives while watching a real SpongeBob number. The episode's director, Dan Povenmire, had written it for that show.|"SpongeBob SquarePants"|dvd car campfire povenmire
5|9|Country Road|cover|Brian Griffin|Brian sings while he and Stewie try to catch a ride.|James Taylor|hitchhike road trip
5|9|The dance with Gene Kelly|cover|Stewie Griffin|Stewie takes Jerry Mouse's place in the real film footage.|"Anchors Aweigh"|gene kelly dance jerry mouse
5|9|I'm into Something Good|played|Herman's Hermits|Meg drives Peter around town, and for once the two of them bond.||driving license meg
5|10|My Drunken Irish Dad|original|Peter Griffin and Mickey McFinnigan|Peter and his newfound father sing with a pub full of people about being proud of each other. Walter Murphy and Danny Smith were nominated for an Emmy in 2007.|Irish pub songs|ireland pub father mickey emmy
5|10|Sixteen Going on Seventeen|cover|Lois Griffin|A flashback has Lois serenading Meg on an earlier birthday.|"The Sound of Music"|birthday meg
5|10|Friends and Lovers|cover|Chris Griffin and Herbert|The two take the microphone at Meg's birthday party.|Gloria Loring and Carl Anderson|party duet
5|10|Stewie's "I Want It Now!"|parody|Stewie Griffin|Stewie was to sing his own version of Veruca Salt's demand. It was cut for time and has never been released because of licensing.|"Willy Wonka & the Chocolate Factory"|deleted wonka veruca
5|11|The Lonely Goatherd|cover|Peter Griffin|Peter the bully hangs Joe from ropes and works him like a puppet.|"The Sound of Music"|bully puppet yodel
5|11|Kokomo|cover|Stewie Griffin|Stewie relaxes in his tanning bed with a beach song.|The Beach Boys|tan sun
5|11|Cheek to Cheek|played|Instrumental|Brian gives Stewie a ballroom dancing lesson.|Irving Berlin|dance lesson
5|12|Prom Night Dumpster Baby|original|A chorus of babies|A line of cartoon infants sings and dances in a very dark joke. Danny Smith pitched it, and Walter Murphy recorded it with a 40-piece orchestra.|Old song-and-dance routines|prom dark dance trash
5|12|He's Quagmire, second round|original|Studio singers|The chorus returns to praise Quagmire as the only man for the job.|Old sitcom theme songs|quagmire jingle airport
5|13|Barbie Girl|played|Aqua|Peter and Bill Clinton pick it for a dance video game.||dance dance revolution clinton
5|13|Steak and Eggs|original|Phineas and Barnaby|Two old-time strongmen perform a number about breakfast food. Lois plays the same tune in a later season.|"Alley Cat"|vaudeville old-time breakfast
5|13|Conway Twitty, part one|played|Conway Twitty|A farmer introduces the country star, and real concert footage takes over the show. It is the start of a running gag.|Real television footage|country interruption hee haw
5|14|M.C. Escher's rap video|parody|M.C. Escher|The artist raps while walking up, down, and sideways inside his own picture.|MC Hammer's "U Can't Touch This" and the print "Relativity"|stairs artist hip-hop art
5|14|The endless "Maude" theme|parody|Uncredited singers|The sitcom's opening song goes on and on, adding one famous woman from history after another.|The theme from "Maude"|sitcom theme women history
5|14|I Guess That's Why They Call It the Blues|played|Elton John|The song plays as Peter struggles to get around in a wheelchair.||wheelchair montage
5|17|Peter's cowboy song|original|Peter Griffin|Peter strums a guitar and sings about life on the range.|Singing cowboy movies|guitar cowboy western
5|17|Peter as Salieri|parody|Peter Griffin|Peter plays the jealous composer who cannot keep up.|"Amadeus"|mozart harpsichord composer
5|18|Never Gonna Give You Up|cover|Brian Griffin|At a 1984 dance, Brian sings the hit years early, and Rick Astley hears it over the phone. Nobody seems to have written it.|Rick Astley, and the dance in "Back to the Future"|time travel 1984 dance rickroll
5|18|Earth Angel|played|The band at the dance|It plays as young Peter kisses Lois and history is repaired.|The Penguins, by way of "Back to the Future"|time travel dance kiss
5|18|Axel F|played|Harold Faltermeyer|Peter dances to it at a bar in 1984.|"Beverly Hills Cop"|1984 bar synth
6|1|(I've Had) The Time of My Life|cover|Herbert as Obi-Wan|Obi-Wan says a tender goodbye to Luke with a song, in case they never meet again.|"Dirty Dancing"|star wars goodbye herbert
6|1|The cantina song|played|The cantina band|The bandleader asks for requests, then plays the same tune again.|"Star Wars"|star wars bar band jazz
6|1|Elevator version of the Imperial March|parody|Instrumental|Darth Vader's theme becomes light jazz inside a Death Star elevator.|John Williams|star wars muzak vader
6|1|The sunset music|played|John Williams and an orchestra|Luke turns from the sunset to thank the composer, who is conducting right there in the desert.|"Star Wars"|star wars orchestra desert
6|1|It Might Be You|played|Stephen Bishop|Peter, as Han Solo, puts on headphones and starts a record.|"Tootsie"|star wars headphones
6|3|Good Morning|cover|Joe, Peter, Quagmire, and Stewie|Joe has new legs and leads everyone in a dance number.|"Singin' in the Rain"|legs transplant tap dance walking
6|3|Y.M.C.A.|cover|Herbert|Herbert sings a little of it at his club stand.|The Village People|club stand
6|3|I Will Survive|played|Gloria Gaynor|The women put it on the jukebox at the Clam.||jukebox ladies night
6|4|Ringo's song|original|Ringo Starr|A cutaway imagines the drummer proudly showing the other Beatles a song of his own.|The Beatles|songwriting cruise tickets
6|5|Lost in Your Eyes|cover|Stewie Griffin|Stewie sings a teen ballad for the "American Idol" judges, and all three turn him down.|Debbie Gibson|american idol audition judges
6|5|Green Acres theme|cover|Peter Griffin|Peter hums the tune after he and Lois trade bodies.|"Green Acres"|hum sitcom body swap
6|5|Stewie's speech in song|original|Stewie Griffin|Stewie's address as ruler of the world was going to be a full musical number. It was cut for time and is only on the DVD.||deleted world domination president dvd
6|6|God Bless the USA|cover|Herbert|Herbert performs at the Veterans Day event, and Peter's patriotic phase begins.|Lee Greenwood|veterans day army flag children
6|6|I Love a Rainy Night|played|Eddie Rabbitt|This is what plays inside Quagmire's head.||thoughts country
6|7|Hello Darlin'|played|Conway Twitty|Meg's groom runs out on her, and Peter introduces real footage of the singer.|Real television footage|country interruption wedding
6|7|Turning Japanese|cover|Tom Tucker|The anchor sings the end of a sentence just before he hands over to Tricia Takanawa.|The Vapors|news anchor
6|8|It's the End of the World as We Know It|cover|Peter Griffin|Peter tries to sing along with a very fast song, and his stroke turns it to mush.|R.E.M.|stroke car radio
6|8|Will Smith's nice clean rap|parody|Will Smith|A cutaway plays a family-friendly rap that is all good advice.|Will Smith's early hits|hip-hop polite homework
6|8|Pleasant Valley Sunday|played|The Monkees|The song plays over a chase in and out of hallway doors.|"Scooby-Doo" chases|doors hallway chase
6|10|As Time Goes By|cover|Brian Griffin|Seth MacFarlane sings the standard as Brian, who is in love with his best friend's wife.|"Casablanca," by way of "Play It Again, Sam"|piano lois love
6|10|Spirit of Massachusetts|cover|Peter Griffin|Peter sings an old state tourism ad in a cutaway, and he sings it again at the end.|The 1980s tourism commercial|cape cod tourism vacation
6|10|Herbert's lost number|original|Herbert|Mike Henry recorded a song as the babysitting Herbert. TV cut it for time, but the DVD has it.||deleted babysitter dvd
6|12|Crazy for You|cover|Chris Griffin|Chris breaks into this ballad the first time he sees Anna.|Madonna, from "Vision Quest"|vet intern crush
7|2|Surfin' Bird|cover|Peter Griffin|Peter hears an old single at a diner and will not stop playing it, singing it, and dancing to it until Brian and Stewie smash the record. The original entered the UK charts afterward. The writers had first wanted "The Streak."|The Trashmen|bird is the word everybody everyone knows record jukebox diner annoying
7|2|Still|played|Geto Boys|Brian and Stewie destroy Peter's record in a field to this track.|The printer scene in "Office Space"|smash field bat record
7|2|O Little Town of Bethlehem|played|The "Tonight Show" band|The band plays a carol to welcome its guest, Jesus.||jesus talk show
7|3|Road to Germany, interrupted|original|Brian and Stewie Griffin|The two are just starting their usual travel number when Mort stops them.|The "Road to" songs|mort time machine nazi
7|3|Wishing Well|played|Submarine sonar|The pings on a submarine turn into a 1980s hit.|Terence Trent D'Arby|submarine sonar
7|4|The Rose|cover|The Griffins|The family sings this ballad on the drive to the Grand Canyon, not noticing that Stewie is still at home.|Bette Midler|car road trip
7|4|Somewhere in My Memory|played|Instrumental|The film music plays when the family gets back to Stewie.|John Williams, from "Home Alone"|home alone reunion
7|5|New Brian's song for Peter|original|New Brian|The perfect new dog writes Peter a silly novelty song. Staff writer Alec Sulkin came up with it.||guitar dog novelty
7|5|Summer Nights|cover|Lois Griffin and New Brian|The two sing a duet on karaoke night.|"Grease"|karaoke duet dog
7|5|Everybody Hurts|cover|Peter Griffin|Peter picks a very sad song for karaoke night.|R.E.M.|karaoke sad
7|5|Morning Mood|cover|New Brian|New Brian wakes Peter and Lois each day with a flute.|Edvard Grieg's "Peer Gynt"|flute morning
7|5|The Greatest American Hero theme|cover|Peter Griffin|Peter sings it as he flies off a ramp in the hero's suit.|"The Greatest American Hero"|ramp superhero
7|6|Take Me Out to Place Tonight|parody|Brian Griffin and Frank Sinatra Jr.|The singing partners close the show at their nightclub.|"On the Road to Mandalay," as arranged by Billy May for Frank Sinatra|nightclub swing cabana club
7|7|The Safety Dance|cover|Peter Griffin and Glenn Quagmire|The two perform to distract Carter's guests while the heist goes on.|Men Without Hats|party heist distraction
7|7|(Everything I Do) I Do It for You|cover|Stewie Griffin|Stewie makes a dramatic music video for Joe and Bonnie's new baby, Susie.|Bryan Adams, from "Robin Hood: Prince of Thieves"|susie swanson love video
7|7|Stewie's song for Susie|original|Stewie Griffin|Stewie struggles to write a love song while Brian lists dozens of hits named for women.||guitar susie swanson names songwriting
7|8|The French Mistake|cover|Peter Griffin and dancers|Peter and a group of men break into song and dance.|"Blazing Saddles"|dance gay chorus
7|8|Seasons of Love|parody|Peter's doctor|An office visit slips into a nod to the show's best-known song.|"Rent"|doctor broadway
7|9|I See the Want To in Your Eyes|played|Conway Twitty|Peter needs to calm Lois down, so the show plays about three minutes of the country singer.|Real television footage|country interruption long
7|9|Dust in the Wind|played|Kansas|Peter wanders around town worrying about a day with O.J. Simpson.||walk worry
7|11|Flash's Theme|played|Queen|God rides a rocket sled to the band's film theme.|"Flash Gordon"|god rocket queen
7|12|A Bag o' Weed|parody|Brian and Stewie Griffin|Brian and Stewie win over the whole town, and the mayor makes marijuana legal. Critics picked it as the best part of the episode.|"Me Ol' Bamboo" from "Chitty Chitty Bang Bang"|marijuana legal 420 dance protest
7|12|Peter's siren song|cover|Peter Griffin|Peter once lured sailors to their doom by singing on the rocks.|"The Rockford Files" theme and "The Odyssey"|ship mermaid greek
7|13|Feels So Good|parody|A very loud trumpet|A film called "Distracting Trumpet" is ruined by a horn that settles into this hit.|Chuck Mangione|horn movie loud
7|13|Your Body Is a Wonderland|cover|Stewie Griffin|Newly muscular Stewie admires himself and copies the singer's drawn-out delivery.|John Mayer|muscles gym steroids
7|15|T.V. Medley|cover|Peter and Cleveland|Four boys walk the train tracks while singing old TV themes. Brian and Stewie performed the medley on the "Live in Vegas" album.|Classic TV themes and "Stand by Me"|train tracks theme songs
7|15|Hollaback Girl|played|Gwen Stefani|Peter plays it over the prison speakers instead of opera.|"The Shawshank Redemption"|prison warden loudspeaker
7|15|I'll Be There for You|played|The Rembrandts|Peter breaks a sewer pipe in time with the claps in the "Friends" theme.|"Friends" and "The Shawshank Redemption"|friends clap pipe escape
7|16|Attack on Old Quahog|parody|Chorus|The king's men attack the town to a rewritten Western ballad.|"The Ballad of Rock Ridge" from "Blazing Saddles"|king western town
8|1|It's a Wonderful Day for Pie|original|The cast of the Disney universe|Everyone in a storybook version of Quahog sings about baking, until Mort walks in and the mood turns ugly.|Classic Disney fairy tales|multiverse disney pie baking animals birds
8|2|Suddenly|cover|Peter Griffin|Peter falls for a cardboard cutout of Kathy Ireland at first sight.|Billy Ocean|cardboard crush model
8|3|(Keep Feeling) Fascination|played|The Human League|A year wins a prize for being awesome, and everyone starts to dance.||1980s 1985 award dance
8|5|Miley's concert song|original|The show's version of Miley Cyrus|The pop star performs a song that Cherry Chevapravatdumrong and Walter Murphy wrote for the show.|"Hannah Montana"|hannah montana pop concert
8|5|Stewie's song for Miley|original|Stewie Griffin|Stewie tries out as a songwriter while Chris and the Evil Monkey become friends.||hannah montana evil monkey montage
8|6|Don't Go Breakin' My Heart|cover|The cast|The duet is one of the musical moments in the story of Quagmire's baby.|Elton John and Kiki Dee|duet baby
8|6|Real Maps Have Mountain Bumps|original|The cast|This number about maps was removed from the episode.||deleted geography cut
8|7|The Rat Pack's worst songs|parody|The Rat Pack|An infomercial sells old crooner numbers whose words nobody should have recorded.|Rat Pack standards|infomercial frank sinatra dean martin sammy davis
8|8|The song about many ovens|original|A Spanish-language singer|A brassy tune gets on Peter's nerves. Its Spanish words are really about ovens.|Mariachi music|spanish horns brass mariachi
8|9|Blues in Hoss' Flat|played|Count Basie|Peter was to act out a wordless routine to this record. The scene was cut and shown later.|Jerry Lewis in "The Errand Boy"|deleted mime boardroom business
8|10|Surfin' Bird returns|cover|Peter Griffin|Peter loses his memory and finds his favorite song all over again.|The Trashmen|amnesia bird is the word
8|10|Feels Like the First Time|played|Foreigner|With no memory, Peter thinks he and Lois are together for the first time.||amnesia romance
8|11|The Ballad of Billy the Kid|played|Billy Joel|It scores Peter's memories of cowboy life.||cowboy western outlaw
8|12|Down's Syndrome Girl|original|Stewie Griffin|Stewie coaches Chris for his date with Ellen in a big old-fashioned number. It was nominated for a 2010 Emmy, and MacFarlane sang it live at Comic-Con.|Classic Broadway charm songs|ellen date chris emmy comic-con
8|12|Starlight Express|parody|Peter Griffin|Peter says that he once starred in a musical on roller skates.|The Andrew Lloyd Webber musical|roller skates train broadway
8|13|Go, Stewie, Go!|parody|Uncredited singer|Stewie, dressed as Karina, poses for photos while the film's song is sung with his name.|"Go, Tootsie, Go" from "Tootsie"|karina photo shoot costume
8|13|It Might Be You|played|Stephen Bishop|The love song ends the episode. Bishop made a new recording just for the show.|"Tootsie"|karina ending olivia
8|13|The Jolly Farm nursery rhyme|parody|The Jolly Farm cast|A cheerful children's tune turns out to be about a real disaster.|British children's television|jolly farm nursery rhyme plane
8|14|Terri Schiavo: The Musical|original|Stewie's preschool class|Tiny performers stage an upbeat show about a painful court case. Schiavo's family protested.|School plays|preschool play controversy plug hospital
8|15|Mickey's Monkey|played|Smokey Robinson and the Miracles|It ends the "Class Holes!" pilot.||class holes pilot television
8|16|Surfin' Bird for the judge|cover|Peter Griffin|Peter sings at the courthouse in the hope of being sent home from jury duty.|The Trashmen|jury duty bird is the word
8|18|Walking on Sunshine|cover|Peter Griffin|Peter greets Ida after surgery with a cheery song, since he wants the moment to feel like a movie montage.|Katrina and the Waves|surgery hospital montage
8|18|These Boots Are Made for Walkin'|played|Nancy Sinatra|Quagmire's parent makes a grand entrance down the stairs.||stairs entrance navy
8|19|Take It on the Run|played|REO Speedwagon|Peter's friends trace a dirty joke back from person to person until the trail reaches the band.||rumor gossip joke
8|20|Where Have All the Cowboys Gone?|played|Paula Cole|Darth Vader uses it to torture Han Solo.|"The Empire Strikes Back"|star wars torture
8|20|Turn the Beat Around|parody|Leia|The order to reverse course becomes a disco song about the plot.|Vicki Sue Robinson|star wars disco ship
8|20|Wonder Woman theme|cover|Darth Vader|Vader sings it while he blocks laser shots with his gloves.|"Wonder Woman"|star wars bracelets stewie
8|20|Juicy Fruit jingle|cover|Peter as Han Solo|The rescue in the snow turns into an old gum ad. The writers had saved the idea since "Road to Rupert."|1980s Juicy Fruit commercials|star wars gum ski snow commercial
9|2|Republican Town|parody|Rush Limbaugh and a cast of Republicans|Brian is welcomed to his new party by a parade of famous faces. Limbaugh found the recording sessions a real challenge.|"The Company Way" from "How to Succeed in Business Without Really Trying"|politics conservative rush limbaugh brian
9|3|Surfin' Bird as a ballad|cover|Peter Griffin|Peter slows his favorite song all the way down.|The Trashmen|bird is the word slow romantic
9|3|Begin the Beguine|played|Cole Porter|It plays under a ballroom scene from Carter and Barbara's past.||ballroom carter babs
9|3|Jeepers Creepers|played|A vintage recording|Carter sends it to Barbara in his campaign to win her back.||carter babs romance
9|4|The Pink Panther Theme|played|Henry Mancini|The cartoon cat welcomes a freshly painted Brian to hell.||halloween pink paint hell
9|5|MMMBop|cover|Cleveland Brown|An audio birthday card catches Cleveland singing with the radio.|Hanson|birthday card car radio
9|5|Eye of the Tiger, ringside|cover|Peter Griffin|Peter gets so lost in the song that he forgets to watch Lois fight.|Survivor|boxing lois ring
9|7|All I Really Want for Christmas|original|The people of Quahog|Everybody sings a wish list, from a pink car to a set of Tinkertoys, and the scene ends inside an advent calendar. The team wrote it years earlier with other words, and it is the first time Mila Kunis properly sings as Meg.|Holiday television specials|christmas wish list advent calendar presents
9|7|Christmastime Is Killing Us|original|Santa Claus and the elves|A worn-out Santa and his sick elves show Brian and Stewie what the holiday has done to the North Pole. It was nominated for an Emmy and a Grammy, with credit to Seth MacFarlane, Ron Jones, and Danny Smith.|Broadway villain numbers|north pole santa elves workshop grammy emmy
9|7|Road to the North Pole|parody|Brian and Stewie Griffin|The travelers sing their way toward Santa. This was the first "Road to" trip with more than one big number.|"(We're Off on the) Road to Morocco"|christmas travel duet snow
9|8|Honestly Sincere|cover|Barack Obama|The president turns a school visit into a teen idol's dance number.|"Bye Bye Birdie"|president school elvis swoon
9|8|Ray of Light|parody|Peter Griffin|Peter speeds through his day in a sped-up music video after too many energy drinks.|Madonna's video|red bull energy drink fast
9|10|Mister Booze|cover|Peter's recovery group|To fool Joe, a room full of drinkers turns the community center into a church and breaks into a sermon in song.|"Robin and the 7 Hoods"|alcoholics anonymous church drunk gospel police
9|10|CatDog theme|cover|Peter Griffin|A mention of cats sets Peter off on a cartoon theme.|"CatDog"|cartoon nickelodeon cats
9|10|Hushabye Mountain|played|Radio|A gentle lullaby plays just before Peter's drunk-driving crash.|"Chitty Chitty Bang Bang"|crash car death
9|11|Der Kommissar|cover|Franz|Chris's new friend performs with a puppet made to look like Chris.|Falco|puppet german basement
9|11|ThunderCats theme|parody|Peter Griffin|Peter rewrites a cartoon theme as a mean message for Meg.|"ThunderCats"|cartoon meg insult
9|16|Peanut Butter Jelly Time, stolen|cover|Stewie Griffin|Stewie goes back in time, takes Brian's banana suit, and performs for Peter first.|The web cartoon and "The Courtship of Stewie's Father"|time travel banana costume
9|17|Dancing in the Street|played|David Bowie and Mick Jagger|Peter runs through history and stops to show off a very flamboyant music video.||history music video 1980s
9|18|The Fresh Prince of Bel-Air theme|parody|C-3PO|The droid tells the Ewoks a gripping tale that turns out to be a sitcom theme.|"The Fresh Prince of Bel-Air"|star wars ewoks rap story
9|18|Lady Marmalade|parody|Jabba the Hutt|Jabba's last gasps turn into the words of a disco hit.|Labelle|star wars choke joe
9|18|Entertainment Tonight theme|played|John Williams|Luke asks for the music from "E.T." and gets the wrong E.T.|"Entertainment Tonight"|star wars orchestra bicycle
9|18|Conway Twitty in the helmet|played|Conway Twitty|The country singer interrupts "Star Wars" in a Darth Vader helmet.|Real television footage|star wars country interruption
10|1|Trololo|cover|A waiter|Peter's favorite waiter performs the wordless song that made Eduard Khil an online star.|Eduard Khil|russian waiter restaurant meme
10|3|Iraq Lobster|parody|Peter Griffin|Peter brings back his old guitar number with a desert twist.|"Rock Lobster" by the B-52's|guitar sequel soldier
10|3|Brenda's childhood rhyme|original|Brenda Quagmire|Brenda wakes her brother in the hospital by singing something from when they were small.|Nursery rhymes|hospital coma sister lullaby
10|4|Before He Cheats|cover|Stewie Griffin|Stewie stays in the car just to finish the song, and decides that he belongs on "Glee."|Carrie Underwood|car sing along glee
10|4|Thank You|played|Dido|The song closes Stewie's video about running away.||runaway video sad
10|9|You Can Call Me Al|cover|Lois Griffin|Peter calls with a saxophone, and Lois answers on her own.|Paul Simon|saxophone phone duet
10|9|Baker Street|cover|Peter Griffin|Peter opens a romantic phone call with this famous sax riff.|Gerry Rafferty|saxophone phone
10|9|You're Never Fully Dressed Without a Smile|played|Cast of "Annie"|Carter tries on one robe after another.|"Annie"|robe shopping montage
10|9|Criminal|parody|Joe Swanson|Joe makes a moody tribute video to a singer he likes.|Fiona Apple|music video tribute
10|14|Reunited|parody|Peter Griffin|Peter claims to have written the song on bringing couples back together.|Peaches & Herb|couple makeup songwriter
10|16|Peter's patter song|parody|Peter Griffin|Peter takes on a very fast operetta number and holds up the whole production.|"The Pirates of Penzance"|gilbert sullivan modern major general fast
10|16|America|cover|Peter Griffin|Lois does not like his fast-talking style of singing, so he gives her a sample.||patter singing
10|16|Killer Queen|played|Queen|The song that gives the episode its name plays over the credits.||end credits album robot
10|17|My Name Is Earl theme|played|Instrumental|With his memory gone, Peter guesses that his name is Earl and sets off a sitcom opening.|"My Name Is Earl"|amnesia sitcom
10|17|Surfin' Bird, unplugged|played|The Trashmen|With his memory gone, Peter finds his favorite song annoying and pulls the jukebox plug.||amnesia jukebox bird is the word
10|18|The Kentucky song|original|The station's singers|A puma attack takes the kids' show off the air, and the station fills in with a song that says Kentucky is a state.|Educational children's songs|puma attack peteys funhouse state
10|19|Sharing the Night Together|played|Dr. Hook|Peter and Quagmire settle in to sleep side by side.||sleep bed friends mellow
10|20|California Gurls|played|Katy Perry|Stewie dances in disguise when he is put up for bidding.||auction disguise dance
10|22|Yakety Sax|played|Boots Randolph|British police chase Neville and his son through London.|"The Benny Hill Show"|chase england london sax
11|1|September|played|Earth, Wind & Fire|Stewie, freezing on a mountain, imagines himself somewhere warm.||cold everest warm vacation
11|4|The alphabet song|parody|Stewie Griffin|Stewie remembers forgetting every letter after G and bluffing his way to the end.|The traditional children's song|abc letters preschool
11|5|Semi-Charmed Life|played|Third Eye Blind|It opens Joe's flashback to 1996, although the song did not come out until 1997.||1990s flashback mistake
11|6|It's Only Make Believe|cover|Conway Bieber|A singer who is half Conway Twitty and half Justin Bieber takes over the show.|Conway Twitty|country justin bieber interruption mashup
11|8|Don't Bring Me Down|played|Electric Light Orchestra|The rock song plays in the show's Bethlehem movie spoof.||christmas chariot nativity
11|9|Hooked on a Feeling|cover|Peter and Lois Griffin|A grown-up Chris claps, and his parents sing to him from the wall like novelty fish.|Blue Swede and Big Mouth Billy Bass|singing fish wall clap
11|10|Suddenly, Seymour|cover|Stage performers|The number is performed on stage in the episode about Brian's play.|"Little Shop of Horrors"|theater plant musical play
11|11|25 or 6 to 4|played|Chicago|The guys party their way across Boston.||boston party brass
11|11|Uptown Girl|played|Billy Joel|Charmese goes on a shopping spree.||shopping giggity wife
11|12|I Gotta Feeling|played|The Black Eyed Peas|A party anthem takes the place of the usual opening theme.||valentines opening credits
11|12|Let's Fall in Love|played|Frank Sinatra|It plays during Meg's Valentine's Day date.||valentines date
11|12|L-O-V-E|played|Nat King Cole|The song closes the episode as Quahog winds down from Valentine's Day.||valentines ending
11|13|I Just Fall in Love Again|played|Anne Murray|Stewie hears it on the radio, and an obsession begins.||radio fan canada
11|13|You Needed Me|cover|Stewie Griffin|Stewie's own performance turns Brian into an Anne Murray fan too. Even Buzz Lightyear misses it.|Anne Murray|fan canada buzz lightyear
11|13|Snowbird|cover|Anne Murray|Furious to learn that she did not write it, Stewie ties up the singer and makes her perform with her mouth covered.|Anne Murray's 1970 hit|guest star kidnapped gag canada
11|14|Theme song with swear words|parody|Stewie Griffin|The uncensored cut swaps out one gag so that Stewie can sing the show's opening his own way.|The "Family Guy" theme|dvd uncensored curse
11|17|Let's go to Montreal|parody|Glenn Quagmire|Quagmire sells his friends on a trip north with a big number about Canadian strip clubs.|"The Merry Old Land of Oz" from "The Wizard of Oz"|canada trip plane strip club
11|17|Girls, Girls, Girls|played|Mötley Crüe|The song is on at the second strip club.||montreal canada club
11|18|You're So Vain|played|Carly Simon|Carly Simon pictures the man in her song, and he is Don Knotts.||mystery secret don knotts
11|19|I Will Remember You|played|Sarah McLachlan|The sad ballad plays over a video in memory of Horace.||funeral bartender clam tribute
11|19|Only You|played|Yazoo|Peter thinks back to the bar in the 1980s.||flashback clam 1980s
11|20|Round and Round|played|Ratt|Benjamin the pigeon steals the drug money and goes jet skiing. Van Halen's "Panama" was the first choice but cost too much.||bird jet ski money farm
11|20|You're My Best Friend|played|Queen|It plays over the story of Peter's friendship with Larry.||montage friend
11|21|Luck Be a Lady|played|Frank Sinatra|The lucky copies of Brian and Stewie win their way around Las Vegas.||gambling casino las vegas teleport
11|22|Carter's fruit hat song|parody|Carter Pewterschmidt|Carter piles fruit on his head and sings about a movie star of the 1940s.|Carmen Miranda|fruit hat country club
12|1|Peter's digging song|parody|Peter Griffin|Peter sings while he digs for buried treasure.|"Little Bunny Foo Foo"|treasure map shovel
12|1|Sailing|played|Christopher Cross|Bruce and Jeffrey sailboard their way to Block Island.||boat bruce jeffrey treasure
12|1|Minnie the Moocher|cover|Peter Griffin|Peter sings along with the bandleader's famous recording.|Cab Calloway|treasure sing along jazz blues brothers
12|2|I Hate Myself for Loving You|played|Joan Jett and the Blackhearts|Dr. Hartman rocks out on his break.||doctor break guitar
12|5|I Will Always Love You|cover|Chris Griffin|Chris thinks that this love ballad is the national anthem.|Dolly Parton and Whitney Houston|national anthem mistake
12|6|Girls Just Want to Have Fun|played|Cyndi Lauper|The song arrives about 60 years early in a gag about the election of 1920.||women vote history
12|7|The Pop-Tart song|original|Peter Griffin and Glenn Quagmire|A bee scares the two into perfect harmony, and they turn it into a folk act with songs about things such as buttering a toaster pastry.|Simon & Garfunkel|folk duo guitar harmony toaster breakfast
12|9|Back in Black|played|AC/DC|Peter drives a forklift around the brewery like a rock star.||forklift work accident
12|9|Debussy|played|Claude Debussy|Peter daydreams about adding to his collection of classical records.||classical record money
12|10|Waltz version of the theme|parody|Orchestra|The guests at Cinderella's ball dance to the show's own theme.|The "Family Guy" theme|cinderella ball waltz fairy tale
12|11|Here I Go Again|played|Whitesnake|An actor storms out of the television studio.||tv teen show exit
12|12|Devil Woman|played|Cliff Richard|It plays as Evelyn makes an unwanted move on Peter.||evelyn grief
12|13|Shine on Me|played|Vanessa Bell Armstrong|Cleveland makes a grand entrance at church.|The theme from "Amen"|church entrance sitcom
12|16|Whip It|played|Devo|Peter cracks Quagmire's bullwhip at the crowd during a concert.||bullwhip concert
12|16|Up Where We Belong|played|Joe Cocker and Jennifer Warnes|Joe is carried off to spend the night on a couch as if he were in a movie.|"An Officer and a Gentleman"|carried couch love
12|16|The Stars and Stripes Forever|played|John Philip Sousa|The crowd at the Clam lifts three soldiers onto its shoulders.||march soldiers patriotic
12|17|I've Been Everywhere|played|Johnny Cash|Peter's travels around the country are set to a long list of places.||travel montage interesting
12|18|Thank the Whites|parody|The cast|The show mocks people who want credit for progress they did not make.|"Pass Me By," as recorded by Frank Sinatra|race satire jerome chris
12|18|Never|parody|Peter Griffin|Peter works out his anger with a furious solo dance.|"Footloose," with the song by Moving Pictures|warehouse dance angry
12|19|Night Moves|played|Bob Seger|It is one of Peter's favorites. Meg finds it on a diner jukebox, and it returns when she drives off without him.||road trip meg jukebox diner
12|19|Bob Seger's secret subject|parody|Bob Seger|Peter believes that every song in the rocker's catalog is about the bathroom.|Bob Seger|toilet rock
12|19|Love in an Elevator|played|Aerosmith|A spider lures flies with free concert tickets.||spider web flies
12|20|Slow Ride, with flushing|played|Foghat|Bored Peter times the toilet to the beat.||toilet flush bored
12|21|Jessie's Girl|parody|Rick Springfield|The singer plays himself, sweeping a floor and singing new words to his old hit.|Rick Springfield|guest star janitor broom
12|21|'Tis Twelve, I Think|original|Orchestra and singers|The proper British period drama that Stewie loves gets a tune that is used again between scenes.|British period dramas|cadwalliders downton england
13|1|Pour Some Sugar on Me, at the car wash|played|Def Leppard|Homer and Peter wash cars to a hair metal hit.||simpsons homer car wash
13|2|Runnin' Down a Dream|played|Tom Petty and the Heartbreakers|Brian feels his first runner's high.||running jog
13|2|Sirius|played|The Alan Parsons Project|A children's book gets a basketball-style laser show.||book reading squirrel basketball
13|4|When You're Smiling|played|Frank Sinatra|Brian gets new teeth and shows them to everyone.||teeth montage real estate
13|4|You Sexy Thing|played|Hot Chocolate|A newly confident Brian parks his car.||teeth car confident
13|5|Too-Ra-Loo-Ra-Loo-Ral|cover|Chris Griffin|Chris has too much to drink and sings an old lullaby.|The Irish-American standard|drunk irish thanksgiving
13|5|The Stars and Stripes Forever, on tuba|cover|Peter Griffin|Peter plays the famous march on a very large horn.|John Philip Sousa|tuba march brass
13|6|Both Sides Now|played|Joni Mitchell|Stewie listens to it as the episode closes.||ending thoughtful
13|6|There She Goes|played|Sixpence None the Richer|Lois comes down the stairs in a makeover scene.||stairs
13|7|King of Wishful Thinking|played|Go West|The gang travels back to the 1990s.||time travel 1990s
13|8|Carmen returns|played|Georges Bizet|Music from the opera comes back, years after Pearl Burton sang it.|"Carmen"|opera
13|8|Cotton Eye Joe|played|Rednex|It scores a run of foolish stunts.||stunts montage
13|9|Faithfully|played|Journey|Peter and Lois share a dance.||dance couple
13|9|The Baptist choir on a road trip|original|Quahog's Baptist choir|Stewie and Brian drive across the country with a carload of singers.|Gospel music|church road car
13|10|Peter's karaoke phase|cover|Peter Griffin|Lois remembers a time when Peter could not put the microphone down.||karaoke hobby
13|11|Joe's voicemail greeting|parody|Joe Swanson|Callers have to sit through Joe's cheerful musical message. He updates it with new words in season 19.|"Your Love" by the Outfield|voicemail phone vacation answering machine
13|11|The Hampster Dance|cover|Chris Griffin|Chris suddenly bursts into an early web craze.|The 1990s hamster web page|hamster internet meme
13|11|Songbird|cover|Peter Griffin|Peter plays smooth jazz on Cleveland's saxophone.|Kenny G|saxophone jazz
13|12|(You're) Having My Baby|played|Paul Anka|It accompanies photos of Stewie's pregnancy.||pregnant photos brian
13|12|Hey There Delilah|played|Plain White T's|It is the soundtrack to Peter's viral video.||viral video internet
13|14|The friendship song|original|Peter, Joe, Cleveland, and Quagmire|The guys invent a tune about being pals. Peter then wipes it from their heads with something catchier.||lottery friends road trip
13|14|Barbie Girl|cover|Peter Griffin|Peter sings it so that nobody can remember the friendship song.|Aqua|earworm friends catchy
13|14|Grandma Got Run Over by a Reindeer|played|Elmo & Patsy|Peter imagines his own funeral.||funeral christmas
13|15|Ode to Joy|played|Ludwig van Beethoven|Brian is retrained to a very grand piece of music.|"A Clockwork Orange"|training dog classical
13|15|Sweet Georgia Brown|played|Brother Bones|It introduces a Polish version of the Harlem Globetrotters.|The Harlem Globetrotters|basketball poland
13|18|Babs's rap video|parody|Barbara Pewterschmidt|Carter's wife has a busy job as the prim old woman in a hip-hop video.|1990s rap videos|hip-hop carter grandma
13|18|The Tide Is High|played|Blondie|The couples trade partners in a montage.||couples swap vacation
14|1|Pump Up the Jam|played|Technotronic|It is the music for Peter's cooking show.||cooking show dance
14|1|Thunder in Your Heart|played|Stan Bush|It drives a cooking montage as if it were a sports movie.||cooking show montage
14|2|Mr. Big Stuff|played|Jean Knight|Stewie spends time with Tom Cruise.||tom cruise friends
14|3|Gloria|played|Laura Branigan|A robot dances to it.||robot dance friend
14|3|La Copa de la Vida|played|Ricky Martin|Another robot friend shows off.||robot dance
14|3|Blueberry Hill|played|Fats Domino|Peter visits the hill in the song and finds what the singer said he would.||thrill hill
14|5|It's Only Make Believe, on tape|cover|Young Peter Griffin|Teenage Peter starts a Conway Twitty song on video, and his grown-up self shuts it off.|Conway Twitty|tape youth country
14|5|Danger Zone|played|Kenny Loggins|Teenage Peter swings a set of nunchucks.||nunchucks tape youth
14|6|Celebration|played|Kool & the Gang|The happiest of party songs plays over Meg's memories of being picked on.||meg bully montage
14|7|How Much Is That Doggie in the Window|cover|Carter Pewterschmidt|Carter wakes up with an old novelty song stuck in his head.|Patti Page|dog earworm
14|7|You're Hideous|original|Uncredited performers|A number from a made-up vintage musical is all insults that pretend to be nice.|Old Hollywood musicals|insult musical film
14|10|Candy, Quahog Marshmallow|parody|Peter, Joe, and Cleveland|The guys make a bright K-pop video to coax Quagmire home from South Korea, and he later sings it back to them.|"Bubble Pop!" by Hyuna, with looks from "Gangnam Style" and others|korea kpop music video marshmallow
14|11|Alley Cat|cover|Lois Griffin|Lois plays the piano tune that the show had used before for "Steak and Eggs."|Bent Fabric|piano
14|11|The great-aunt's burlesque song|parody|Peter's great-aunt|A stage star of long ago sings new words about what men did before modern entertainment.|"The Stripper" by David Rose|burlesque history aunt vaudeville
14|12|Carter's shopping song|parody|Carter Pewterschmidt|Carter sings about his wife's trip to the store in a moody music video of his own.|Jamiroquai's "Virtual Insanity" video|babs shopping music video
14|12|All Star|played|Smash Mouth|Brian picks up Patty from school.||school car
14|13|Around the World|played|Daft Punk|The guys argue over the name of a song until Cleveland's phone settles it.||shazam phone app clam
14|14|Brass Monkey|played|Beastie Boys|The guys go on a drinking spree.||drinking beer law
14|14|The Heat Is On|played|Glenn Frey|1980s-style agents burst in on Chris's hacking.||fbi hacking computer
14|15|The Dovells in Stewie's dream|played|The Dovells|The vocal group performs inside one of Stewie's dreams.||dream nightmare doo-wop
14|15|Theme song nightmare|parody|The Griffins|Stewie dreams that he forgets his line in the show's own opening.|The "Family Guy" theme|dream opening credits fourth wall
14|16|Everybody Hurts, on the lazy river|played|R.E.M.|A slow ride down a water park river gets a very sad soundtrack.||water park river float
14|16|The Ragtime Dance|played|Scott Joplin|It accompanies a gag about racy silent films.||silent movie piano
14|16|Joe's birthday song|cover|Joe Swanson and waiters|Joe leads a restaurant birthday song. It nods to another role of actor Patrick Warburton, and it was cut from the episode.|"The Emperor's New Groove"|deleted kronk restaurant waiters
14|17|Oh Yeah|cover|Stewie Griffin|Stewie does the famous deep-voiced hook when he spots an easy target.|Yello, from "Ferris Bueller's Day Off"|wallet office
14|18|Peter on "The Voice"|cover|Peter Griffin|Peter's determination carries him onto the contest with the spinning chairs.|"The Voice"|singing contest chairs
14|18|Shirt.gov jingle|original|Uncredited singers|An ad for a website that nobody needs interrupts the show.|Website commercials|shirt commercial website
14|18|The Loco-Motion|played|Little Eva|The cheerful dance hit plays behind a list of train accidents.||train crash
14|18|Sabotage|played|Beastie Boys|It is the soundtrack to a skateboarding video.||skateboard school
14|20|The Bollywood finale|original|The Griffins and Padma's family|The trip to India ends in bright clothes and a huge group dance.|Bollywood films|india dance padma road to
15|1|Songs about real baby problems|original|Brian and Stewie Griffin|Tired of silly children's music, Stewie writes honest songs for babies, and the act becomes a hit at parties.|The Wiggles and other children's groups|band kids guitar saxophone turtlenecks olivia
15|1|Brian and Olivia's act|original|Brian Griffin and Olivia Fuller|Brian performs one of Stewie's songs with a new partner, then sees Stewie crying in the crowd and stops.||bobs funland duet
15|1|Tubthumping|played|Chumbawamba|Chris races to the airport.||airport run
15|2|At Frank Sinatra's Restaurant (Jr.)|original|Frank Sinatra Jr., Brian, and Stewie|The partners open an Italian restaurant and sing the menu, with jokes about record labels and "The Godfather." It was Frank Sinatra Jr.'s last musical visit to the show.|Frank Sinatra swing numbers|italian food restaurant swing nightclub
15|2|Centerfield|played|John Fogerty|Chris pitches for his baseball team.||baseball pitcher
15|3|Workin' for a Livin'|played|Huey Lewis and the News|Quagmire works one paid date after another.||gigolo job montage
15|4|Surfin' Bird at the bar|cover|Peter Griffin|Peter starts his favorite song and gets hit with a bag of nickels.|The Trashmen|outtake bird is the word clam
15|5|Taylor's breakup song|original|The show's version of Taylor Swift|Taylor ends things with Chris on purpose so that she will have something to write about. Fans boo when she tries a kind song.|Taylor Swift|homecoming concert breakup chris
15|5|You Belong with Me|parody|Stewie Griffin|Stewie makes a video to win Taylor over for Chris.|Taylor Swift's video|homecoming video
15|5|Bagels and lox|original|Two elderly songwriters|Taylor's writing team pitches a song about breakfast, and she swaps the food for boys.|Old Tin Pan Alley songwriting teams|songwriter jewish breakfast piano
15|6|Peter's lounge act|original|Peter Griffin|Peter recalls a nightclub act in which every line has far too many words or far too few.|Lounge singers|nightclub singer words
15|7|Tom Sawyer|played|Rush|Huck finds Tom in town for a rock concert, since the band wrote a song about him.||mark twain concert huck finn
15|8|Dream Weaver|played|A Japanese version|Carter falls for Tricia Takanawa.|Gary Wright|love japan
15|9|Farmersonly.com jingle|played|Baraka May|The dating site's ad appears in the Christmas episode.||commercial dating farm
15|10|The Golden Girls theme|parody|The Clam wives|The wives picture their lives without their husbands, and Stewie is horrified.|"The Golden Girls"|old age wives sitcom
15|12|The mix from the Drunken Clam|original|DJ Peter|Peter bumps into some gear and makes a dance mix by accident. It starts with "The Gambler," and the version over the credits uses words from the show's theme.|Electronic dance music|dj remix club edm kenny rogers
15|13|Wedding March|cover|The guys' string quartet|Peter and his friends turn out to be fine classical players and work at weddings.|Felix Mendelssohn|violin cello quartet wedding
15|13|Meg and Ruth's talent show rap|parody|Meg Griffin and Ruth|The two friends rap for the school.|"Nuthin' but a 'G' Thang" by Dr. Dre and Snoop Dogg|talent show hip-hop dr ruth
15|13|The Yankee Doodle Boy|cover|Peter Griffin|Young Peter takes the stage at his school talent show.|George M. Cohan|talent show babies patriotic tap
15|13|The Money Song|played|Dean Martin|Brian gets used to living like Carter.||rich money
15|14|Tinder Is Gross|original|Quagmire's dates|The people Quagmire met on a dating app come back to sing about it.|Broadway group numbers|dating app phone stds
15|14|Every Morning|cover|Lois Griffin|Lois insists on singing it in the car, and Stewie cannot stand it.|Sugar Ray|car sing along
15|15|Tootsie Roll jingle|cover|Stewie's thoughts|Chris wonders what goes on in Stewie's head, and it is a candy ad.|The Tootsie Roll commercial|candy mind commercial
15|16|La Cucaracha|played|A truck horn|Peter's food truck announces itself with a folk tune about a cockroach.|The Mexican folk song|food truck horn
15|16|Mad World|played|Michael Andrews and Gary Jules|Peter tries to do math, and his mind wanders to Billy Corgan.||math thought bubble
15|18|Uptown Funk|played|Mark Ronson and Bruno Mars|The high school films a lip dub video.||school lip sync video
15|19|The floor-sweeping song|original|Uncredited singers|A number about passing a ball and sweeping a floor was cut from the finished episode.||deleted sports
15|20|The five-note greeting|parody|Peter and his grown children|Peter and his many sons and daughters pass gas in the tune used to speak with aliens.|"Close Encounters of the Third Kind"|fart aliens john williams
16|2|Pump Up the Jam, on the phone|played|Technotronic|Peter has it playing when he takes a call from Stryker.||phone dance
16|3|Public domain "Top Gun"|parody|Old recordings|Peter watches a cheap cut of the film that uses only free songs, such as "She'll Be Coming 'Round the Mountain."|"Top Gun"|movie folk songs clementine free music
16|3|So Far Away|played|Carole King|Peter and Lois drive home.||car quiet
16|4|(Sittin' On) The Dock of the Bay|cover|The Screaming Black Dolphins|An unusual vocal group performs some of this soul classic.|Otis Redding|soul dolphins
16|4|Sister Christian|played|Night Ranger|It plays where Dr. Hartman gets his drugs.|"Boogie Nights"|doctor drugs rock
16|5|Little Green Bag|played|George Baker Selection|Peter sets out for revenge in the Quentin Tarantino version of a story.|"Reservoir Dogs"|tarantino directors walk
16|5|I Got You Babe, in German|played|A German version|It ends the section made in the style of Wes Anderson.|Sonny & Cher|wes anderson directors
16|5|Get Up (I Feel Like Being a) Sex Machine|played|James Brown|Peter fights a crowd of Tricia Takanawas.|"Kill Bill"|tarantino directors fight
16|6|Pac-Man Fever|played|Buckner & Garcia|Brian packs and moves out of the Griffin house.||moving apartment arcade
16|6|Runaway Train|cover|Brian Griffin|Brian hums and sings a little at the pharmacy.|Soul Asylum|pharmacy hum
16|6|I Love Trash|cover|Meg Griffin|Meg sings it in her solo stage show, and Peter watches in a trash bag cape.|Oscar the Grouch on "Sesame Street"|one-woman show garbage muppet
16|7|Say You, Say Me|cover|Peter Griffin and Vladimir Putin|A vision of Lois stops the boxing match, and two bruised fighters sing together.|Lionel Richie|boxing russia rocky ballad
16|8|Party All the Time|played|Eddie Murphy|Peter and Meg go out drinking together.||bar montage
16|9|Zombie carolers|cover|A mob of carolers|Christmas singers swarm the Drunken Clam as if they were the living dead.|Zombie movies|christmas carol clam zombies
16|9|Working for the Weekend|played|Loverboy|Peter shares one last dance with the ghost of Patrick Swayze.|The Chippendales sketch on "Saturday Night Live"|christmas ghost patrick swayze dance
16|10|We Didn't Write an Ending|parody|Billy Joel and the cast|The story has no good finish, so Billy Joel arrives and sings one, and everybody joins in.|Billy Joel's "We Didn't Start the Fire"|guest star finale list ending
16|11|It's So Hard to Say Goodbye to Yesterday|played|Boyz II Men|The recording plays the episode out.||ending goodbye
16|12|Alexander Hamilton|cover|Stewie Griffin|In a therapist's office, Stewie performs the opening number while his nose runs. Director Joe Vaux turned one short line of the script into a showpiece.|"Hamilton"|therapy crying snot broadway hiccups
16|14|Danger Zone, on sunglasses|played|Kenny Loggins|Peter hands out sunglasses that play "Top Gun" songs, and Loggins guest stars as himself.|"Top Gun"|sunglasses guest star
16|14|Playing with the Boys|played|Kenny Loggins|Quagmire's pair plays the other Loggins song from the film.|"Top Gun"|sunglasses volleyball
16|15|Life Is a Highway|played|Tom Cochrane|The music video keeps showing up at strange moments, and Cochrane guest stars. Joe has loved the song ever since.||joe car guest star running gag
16|16|1969 theme song|parody|The Griffins|The opening is remade as a groovy family band's title sequence.|"The Partridge Family"|1960s opening credits animated bus
16|16|Fortunate Son|played|Creedence Clearwater Revival|Every one of Quagmire's Vietnam flashbacks has the same soundtrack.||vietnam war flashback
16|16|A Fifth of Beethoven, at the Clam|played|Walter Murphy|The guys walk into a disco version of the Clam to a hit by the show's own composer.|"Saturday Night Fever"|disco 1970s
16|16|The Flesh Failures (Let the Sunshine In)|parody|The cast|The 1973 story ends like the film of a hippie musical.|"Hair"|vietnam 1970s hippies
16|17|Peter's mirror dance|parody|Peter Griffin|Peter performs what he calls a traditional dance in front of the mirror.|Kesha's "Take It Off," which uses "The Streets of Cairo"|naked mirror dance shower
16|20|The rock choir's R.E.M. number|cover|Chris Griffin's school choir|The choir regrets choosing a song with so many fast words.|"It's the End of the World as We Know It"|school choir fast
16|20|Peter's Russian album|parody|Peter Griffin|Peter records a language album with a song about vodka.|"Tequila" by the Champs|russia vodka album
17|1|Safari Song|played|Greta Van Fleet|Brian and Jess work through her list of things to do.||bucket list montage cancer
17|2|Hello! Ma Baby|parody|Brian Griffin|Brian does a high-kicking song and dance like a certain cartoon frog.|"One Froggy Evening"|frog looney tunes top hat cane
17|2|Stuck in the Middle with You|played|Stealers Wheel|It plays over a montage of looking after Brian.||montage marriage jess
17|3|Victory shall be mine|original|Stewie Griffin|Stewie says his old catchphrase and sets off a musical break at home.|Golden age musicals|catchphrase dance
17|6|The Farmer and the Cowman|cover|Meg Griffin|Meg sings a show tune.|"Oklahoma!"|musical western
17|6|Meg's one-woman "Hair"|cover|Meg Griffin|Stewie announces Meg as the whole cast of a big hippie musical.|"Hair"|stage solo
17|6|Then He Kissed Me|played|The Crystals|The camera glides through a vocational school in one long shot.|"Goodfellas"|school long shot
17|7|Dominick the Donkey|played|Lou Monte|Peter spoils a night at "La La Land" with a very different song.|"La La Land"|christmas movie theater
17|8|Herbert's number about Chris|original|Herbert|Herbert remembers his years on Spooner Street over clips from old episodes.||clips heiress memories
17|8|Conga|cover|Herbert|Herbert sings a bit of the dance hit and gives it a try.|Miami Sound Machine|dance hips
17|9|Ebony and Ivory|cover|A piano-playing duo|The performers are hired because a shareholder loves this one song.|Paul McCartney and Stevie Wonder|vern johnny brewery piano
17|10|I'm Alright|played|Kenny Loggins|The guys watch "Caddyshack."|"Caddyshack"|golf movie gopher
17|11|Pressure|played|Billy Joel|Peter falls apart at a concert, and he has the wrong song in mind besides.||concert panic uptown girl
17|12|Carol of the Bells|parody|Robot Brian|Every part of the robot has a sensor, and together they chime a Christmas tune on Stewie's phone.|The Ukrainian carol|robot phone sensors
17|13|Queen Bitch|played|David Bowie|Peter shops at a store called Hairy Styles.||shopping clothes
17|14|Faith|cover|Peter Griffin|Peter misses the famous silent pause and embarrasses himself.|George Michael|pause silence car
17|14|The theme song on the stairs|cover|Peter Griffin|Out of breath, Peter sings the show's opening one step at a time.|The "Family Guy" theme|stairs climb tired
17|15|Apache|played|The Sugarhill Gang|Cleveland shows off his breakdancing in the middle of a prom.||breakdance prom dance
17|15|One Week|cover|Joe Swanson|Joe tries to keep up with a very fast song and cannot.|Barenaked Ladies|fast words sing along
17|15|Oye Como Va|parody|Petes headphones|The cutaway about Peter's own brand of headphones gets its own version of a Latin rock hit.|Santana|headphones latin rock
17|16|Halfway Down the Stairs|cover|Uncredited singer|A gentle song about sitting on a step appears in the fake DVD commentary episode.|Robin the Frog on "The Muppet Show," from a poem by A. A. Milne|muppets stairs commentary
17|17|Thunder Island|played|Jay Ferguson|Stewie hauls an island of garbage home to Quahog.||island garbage sea
17|18|Theme from "Taft"|parody|Brian Griffin, with Donna and backup singers|Brian hopes to have the next history hit with a funk musical about a large president.|Isaac Hayes's "Theme from Shaft" and "Hamilton"|president funk broadway william howard taft
17|19|Carpool karaoke with Paul McCartney|parody|The show's version of Paul McCartney|The former Beatle sings everything except Beatles songs, because the show cannot pay for them.|"Carpool Karaoke"|beatles car james corden license
17|19|Lick It Up|played|KISS|It is on every station in Brian's loaner Hummer.||hummer car radio
17|20|Right Here Waiting|played|Richard Marx|It plays over old clips in memory of Mayor West.||adam west tribute memorial
18|1|Sailing, the peacekeeper|played|Christopher Cross|The guys start fighting on the yacht rock cruise, and this ballad calms them all down.||yacht rock cruise fight
18|1|Rosanna|played|Toto|The band plays aboard the ship, with the real recording.||yacht rock cruise concert
18|1|Summer Breeze|played|Seals and Crofts|It is the first sample of yacht rock that Peter plays for his friends.||yacht rock soft rock
18|1|Sentimental Lady|played|Bob Welch|It returns every time somebody says the singer's name.||yacht rock running joke
18|1|I'm Alright, the argument|cover|Kenny Loggins|Loggins offers Joe his "Caddyshack" song, and Joe insists that the gopher sings it.|Kenny Loggins|yacht rock gopher guest star
18|3|Memory|cover|Grizabella|A faded stage cat wanders in and performs her big ballad.|"Cats"|broadway cat wedding
18|3|The couple from "Grease"|parody|Danny and Sandy|A wedding is announced for a pair whose last names are nonsense syllables.|"We Go Together" from "Grease"|wedding nonsense babs carter
18|4|Pennsylvania 6-5000|parody|Joe Swanson|Joe sings over a big band tune to close the episode.|Glenn Miller|reboot swing ending
18|5|Fernando|played|ABBA|It goes with a gag about a moose head.||moose head
18|5|We Built This City|cover|Tom Tucker|The anchor tries his best to get the song stuck in viewers' heads.|Starship|earworm news
18|6|Ironic|cover|Tom Tucker, Dr. Hartman, Seamus, and Billy Zane|Four men who hope to marry Lois sing for her.|Alanis Morissette|1990s suitors wedding
18|6|The Band Played On|cover|Carter Pewterschmidt|Asked for a song from the '90s, Carter picks the 1890s.|The 1895 waltz|1990s mistake old
18|7|The Facts of Life, as a dance mix|parody|Dance singers|A sitcom theme becomes club music.|"The Facts of Life"|sitcom dance ancient greece
18|7|Vesti la giubba|played|Ruggero Leoncavallo|An aria plays in a scene with a lamp and again in one with a rabbit.|"Fatal Attraction"|opera lamp rabbit
18|7|Dancing Queen|played|ABBA|It plays at the wedding of Paris and Helen.||greece troy wedding
18|8|At Last|played|Etta James|Stewie marries a fellow inmate.||prison wedding
18|9|The "Die Hard" Christmas song|original|The high school choir|Chris and Meg's recital argues that an action film set at an office party belongs with the holiday classics.|"Die Hard"|christmas recital choir school bruce willis
18|9|Road to Ohio|parody|Stewie Griffin|Stewie promises Meg a trip of her own and gives her a taste of the travel song.|The "Road to" songs|christmas meg travel
18|10|I Wish|parody|Skee-Lo|Peter warns Chris with the tale of a rapper who wasted his wishes.|Skee-Lo|wishes rap basketball tall
18|10|Lois's piano medley|cover|Lois Griffin|Lois plays pieces from Edvard Grieg to John Philip Sousa.|Classical standards|piano morning mood march
18|11|The Hava Nagila party song|parody|Party guests|A Jewish celebration gets new words over a folk tune.|"Hava Nagila"|jewish party dance
18|12|When the Night Comes|played|Joe Cocker|Peter is rescued from the tunnel and runs to Lois.||tunnel rescue
18|13|Surfin' Bird, slower|cover|Peter Griffin|An elderly Peter asks for a gentle version, and his family helps him dance.|The Trashmen|old age bird is the word
18|14|The Hampsterdance national anthem|cover|Peter Griffin|Peter wants to trade the national anthem for a web novelty about hamsters.|Hampton the Hamster|baseball kneel hamster stadium
18|15|Graduation (Friends Forever)|cover|Stewie Griffin|Stewie sings as he starts to change into a real baby.|Vitamin C|magic baby goodbye
18|17|Panama|played|Van Halen|Ernie the Giant Chicken teases Peter during a coma.||coma chicken canal
18|17|On and On|played|Stephen Bishop|The chicken has a second song ready to annoy Peter.||coma chicken
18|18|Kiss from a Rose|played|Seal|It is on Meg's playlist of songs with seals in them.||playlist seal zoo
18|19|The birthday song at the next table|played|Restaurant staff|Jesus tries to share bread and wine with his friends, but a birthday keeps getting in the way.||bible last supper birthday restaurant
19|1|Ac-Cent-Tchu-Ate the Positive|played|Johnny Mercer|It welcomes Lois to a resort.||resort vacation spa
19|3|I Love L.A.|played|Randy Newman|Chris and Stewie choose it for a video of an injured squirrel's first steps.||squirrel walking video
19|4|Cutaway Joe|parody|Joe Swanson|Peter calls for help from inside a cutaway and has to sit through Joe's latest voicemail song.|"Cotton-Eyed Joe"|voicemail phone cutawayland
19|4|The Wreck of the Edmund Fitzgerald|played|Gordon Lightfoot|Joe's directions to the first cutaway are set to a shipwreck ballad.||cutawayland directions
19|4|Carefree Highway|played|Gordon Lightfoot|Lois explains the rules of Cutawayland.||cutawayland rules
19|6|Music Box Dancer|cover|Peter Griffin|Peter plays this gentle piano hit.|Frank Mills, by way of Richard Clayderman|piano instrumental
19|6|Macarena|cover|Peter Griffin|Peter does the dance as one more joke about short arms.|Los Del Rio|dance arms
19|7|Blue Shadows on the Trail|cover|Wild West and the show's animals|Adam West's cowboy cousin sits by a campfire and sings with nearly every animal the show has had, from the Evil Monkey to Ernie the Giant Chicken.|"Three Amigos"|cowboy campfire animals mayor
19|9|The new Grinch song|parody|Seth MacFarlane|A deep voice lists everything wrong with Lois as she steals Christmas.|"You're a Mean One, Mr. Grinch"|christmas lois grinch villain
19|10|Where Have All the Cowboys Gone?, at the store|played|Paula Cole|Peter hears it in the grocery store and looks it up on his phone.||grocery phone app
19|10|Sail|played|Awolnation|Brian leaps from the roof.||roof jump video
19|11|Somethin' Stupid|cover|Brian Griffin and Holly|Brian and his girlfriend sing a duet made famous by a father and daughter.|Frank and Nancy Sinatra|duet romance clam
19|11|Joe's jukebox|parody|Vintage-style singers|Joe's old records include "Thirteen Candles" and other jokes about how odd early rock could be.|"Sixteen Candles" by the Crests and other 1950s hits|jukebox 1950s doo-wop classic car
19|13|Surfin' Bird, Terminator version|parody|Terminator Peter|The robot arrives to a hard rock take on Peter's favorite song.|"Bad to the Bone" by George Thorogood|robot terminator bird is the word
19|13|Here Comes the Hotstepper|cover|Peter Griffin and Terminator Peter|A man and his robot double share a karaoke number.|Ini Kamoze|karaoke robot duet
19|13|Well, Did You Evah!|cover|Brian Griffin and Future Brian|Two Brians trade jokes in a cocktail party duet.|Cole Porter, from "High Society"|time travel duet party
19|14|The Muppet Show theme|cover|Peter Griffin|Peter wonders how the tune got into his head, and the answer copies a famous falling van.|"The Muppet Show" and "Inception"|muppets earworm van bridge
19|15|Black Betty|cover|Brian Griffin|Brian bursts into song while Lois grooms him.|Ram Jam|dog grooming
19|16|Aqualung|played|Jethro Tull|The guitar riff announces longhaired Peter each time he walks in.||long hair riff
19|17|Moving in Stereo|played|The Cars|Peter climbs out of a swimming pool in slow motion.|"Fast Times at Ridgemont High"|pool slow motion
19|17|Right Here Waiting, in person|played|Richard Marx|A bit of the ballad plays when the singer himself turns up.||guest star clay horse
19|17|Glory Days|played|Bruce Springsteen|Chris gives a speech to a convention of nurses.||speech nurses
19|18|Old Town Road|cover|Stewie Griffin|Stewie repeats the song all day while he turns Meg's room into a gym.|Lil Nas X|gym bedroom exercise
19|18|Love Is a Battlefield, in Russian|cover|Meg Griffin|Meg performs in Russian, the first language that Mila Kunis spoke.|Pat Benatar|russian spy college
19|19|Everybody Everybody|cover|Meg Griffin and Pouncy|Meg and her cat perform at the school talent show.|Black Box|cat dance talent show
19|19|Memory, sung by Quagmire|cover|Glenn Quagmire|Quagmire gives himself to the cats to save Meg from becoming a cat lady.|"Cats"|cat sacrifice broadway
19|20|Life Is a Highway, Cleveland's version|parody|Cleveland Brown|Cleveland's dream of America is staged as the music video.|Tom Cochrane|dream video boxing sports
19|20|Baby Shark for a boxer|played|Pinkfong|A children's tune takes the place of the usual training music.|"Rocky"|boxing training shark
19|20|We Will Rock You|cover|Glenn Quagmire|Quagmire bounces a tennis ball to the beat in honor of Freddie Mercury.|Queen|tennis ball beat
20|1|Venus|played|Bananarama|Peter takes an orangutan to a concert because he thinks it is about bananas.||concert orangutan monkey
20|2|Muddy Waters's one-line song|parody|Jerome|Jerome plays a bluesman with one string and one line, until his driver, Elvis, runs off with the songs.|Muddy Waters|blues elvis record rock hard
20|2|The Doors story|parody|Peter Griffin|Peter pictures himself as a shirtless rock poet.|The Doors and Jim Morrison|rock hard biopic
20|2|The Elton John story|parody|Stewie Griffin|Stewie pictures himself as the piano star in the big glasses.|Elton John and "Rocketman"|rock hard piano biopic glasses
20|2|Surfin' Bird, the origin|parody|Peter Griffin and band|A black-and-white salute to four lads from 1962 is not about the band you expect.|The Trashmen|rock hard beatles bird
20|4|I'm Alright, in the hot tub|played|Kenny Loggins|The singer says that every time the show uses his music, he buys another hot tub.|"Caddyshack"|guest star royalties golf
20|4|Nobody's Fool|played|Kenny Loggins|Stewie beats everyone to the frisbee.|"Caddyshack II"|frisbee park
20|5|Surfin' Bird, in flight|played|The Trashmen|Quagmire plays it for his passengers over the airplane speakers.||airplane pilot bird is the word
20|5|The Teddy Bears' Picnic|played|Henry Hall|Doug sneaks in to do away with a stuffed toy.||doug toy bear murder
20|5|Roundabout|played|Yes|Stewie attacks Brian, and the story stops on a cliffhanger.|The "To Be Continued" web joke|meme cliffhanger
20|6|Black Betty instead|cover|Peter Griffin|Peter starts a soft ballad, hears what it costs, and switches to a rock song.|Ram Jam|license cost ballad
20|8|June Is Bustin' Out All Over|cover|Leslie Uggams and the Griffins|Chris tells Peter that he does not need a birthday to put on a show, so everyone ends with a tune about summer.|"Carousel"|birthday finale guest star june
20|10|O Come, All Ye Faithful|cover|The Griffins|The family sings a carol as Brian finds that he loves Christmas after all.|The traditional carol|christmas carol brian
20|11|Peter's first church solo|parody|Peter Griffin|An exercise bike injury gives Peter a very high voice, and he becomes the star of the choir.|"Tragedy" by the Bee Gees|choir church high voice falsetto
20|11|Peter's second church solo|parody|Peter Griffin|The new choir star gives an oldie a religious twist.|"The Lion Sleeps Tonight" by the Tokens|choir church high voice
20|11|In memory of unused gym gear|parody|Uncredited singers|A sad salute honors home exercise machines that only gather dust.|"Tragedy" by the Bee Gees|treadmill exercise tribute
20|13|Surfin' Bird: An American Musical|parody|Stage cast|Peter's favorite song is now a night at the theater, and Brick Baker treats the guys to it.|"Hamilton: An American Musical"|broadway tickets bird is the word
20|15|Edge of Seventeen|played|Stevie Nicks|Peter needs room to twirl at a concert.||concert twirl shawl
20|15|Bill Belichick's Christmas album|parody|Bill Belichick|The grumpy football coach records holiday songs, and there is a B-side too.|Celebrity Christmas albums|football coach patriots
20|15|Aloha 'Oe|played|Instrumental|A Hawaiian farewell takes the place of taps at Quagmire's imagined funeral.||funeral hawaii
20|16|I Still Believe|played|Tim Cappello|Peter and Cleveland play an epic game of table tennis.|"The Lost Boys"|ping pong saxophone
20|16|Crimson and Clover|cover|Lois Griffin|Lois plays the wobbly guitar song to show what being high is like.|Tommy James and the Shondells|guitar drugs
20|17|Loving You and Ain't We Got Fun|cover|Brian Griffin and Alana|Brian sings a two-song medley with the gifted student who is quietly taking over Lois's life.|"She's Working Her Way Through College"|duet piano student medley
20|17|Alana learns the theme|cover|Alana|Nobody notices that Alana is at the piano practicing Lois's first lines from the show's opening.|The "Family Guy" theme|piano opening credits all about eve
20|18|Brand New Key|played|Melanie|Peter gives Chris the talk about where babies come from.||sex talk father son
20|19|If You Leave|played|Orchestral Manoeuvres in the Dark|It is the music for the dance scenes.|"Pretty in Pink"|dance block party
21|1|What Is Love|played|Haddaway|A killer switches his night vision goggles to a party setting.|"The Silence of the Lambs"|oscars night vision club
21|1|Two Princes|played|Spin Doctors|The song comes back in every part of the episode.||oscars running gag
21|2|Sweet Caroline|cover|The Griffins|The family sings along in the car as Peter bursts out of a store.|Neil Diamond|car sing along robbery
21|2|Let It Snow! Let It Snow! Let It Snow!|played|Vaughn Monroe|Lois tells the delivery drones to stop spying, so they play a song.||drones delivery
21|3|Turning Japanese, over a shoe|parody|Lois Griffin|Lois sings while she cleans up after a dog.|The Vapors|shoes cleaning
21|4|Eat It|played|"Weird Al" Yankovic|A parody about food is on during the drive home.|Michael Jackson's "Beat It"|car food
21|5|Turn Off the Lights|played|Teddy Pendergrass|Cleveland and Donna celebrate his new job, and both end up hurt.||romance injury job
21|6|I Got Rhythm|cover|Brian Griffin|Brian starts a standard but does not know all the words.|George and Ira Gershwin|forget words
21|6|Camptown Races|cover|Brian Griffin|Brian tries an older song and gets lost again.|Stephen Foster|forget words folk
21|7|The theme song on accordion|cover|A Paris street performer|The show's own theme can be heard on a street in France.|The "Family Guy" theme|paris france accordion
21|8|The Surprisingly Filthy Face Chair|original|MEBR|Stewie's favorite pop star started her career with this single.|Modern pop stars|concert pop star fans
21|8|Boombastic|cover|Stewie Griffin|Stewie posts an apology video to a pop star's angry fans, and it makes things worse.|Shaggy|apology video fans internet
21|8|At Last, with loose skin|cover|Dr. Hartman|The doctor sings as Peter wears his extra skin like a bridal veil.|Etta James|surgery weight loss veil
21|10|Holiday Road|played|Lindsey Buckingham|The guys take a very long scooter ride.|"National Lampoon's Vacation"|scooter road trip
21|10|The Cleveland Show jingle|played|Instrumental|The scooter passes through Stoolbend, and Quagmire lets Cleveland sleep through it.|"The Cleveland Show"|spinoff stoolbend scooter
21|12|The Glam Guys at karaoke|cover|Peter and the guys|The guys take a stage name and perform at the Clam, with a song by Wilson Phillips in the act.|Wilson Phillips|karaoke clam
21|12|Wrecking Ball|played|Miley Cyrus|Wild West and his father, Old West, finally have a real talk.||father mayor cowboy
21|13|Holding Out for a Hero|played|Bonnie Tyler|Peter changes a diaper, and it looks like the bravest thing in the world.||diaper single father
21|13|Kiss Me|played|Sixpence None the Richer|It starts every time Peter gazes out of the window.||window single father
21|16|Every Morning, on bagpipes|cover|Chris Griffin|Chris follows a poetry reading with a rock hit on the bagpipes.|Sugar Ray|bagpipes poetry school
21|16|Meg's school musical|cover|Meg's class|The class puts on a famous stage show about a singing family.|"The Sound of Music"|school play
21|17|The Nantucket welcome song|parody|James Taylor|The singer greets everyone who lands on the island, sings again when a store closes for the season, and has a ballad about a cafe.|James Taylor's "Fire and Rain"|guest star island cafe bottle
21|18|Walkin' on the Sun|played|Smash Mouth|Joe says that no robbery can work without this song, so he starts it on his phone.||heist robbery phone
21|18|Keith's office guitar|original|Keith from accounting|Keith gives every song a long introduction once somebody finally asks him to play.|Coffee shop singers|office guitar accounting work
21|19|Meg's Russia song|original|Meg Griffin|Meg finds out that she is a great beauty in Russia and sings about it. Rachael MacFarlane, who played Meg in the first pitch for the show, did her singing in this two-part story.|Broadway "I want" songs|russia beauty
21|19|Everybody Have Fun Tonight|played|Wang Chung|The song is used twice in one episode.||party
21|19|The wrong song for the sad animals|parody|A charity ad|A commercial meant to make people cry picks completely unsuitable music.|ASPCA commercials|dogs charity commercial sarah mclachlan
22|1|The Final Countdown|played|Europe|Stewie and William meet in a bowling duel.||bowling duel
22|1|Take a Chance on Me|cover|Meg Griffin|Meg sings as she hands over baby Liza, until the new fathers stop her.|ABBA|baby surrogate bruce jeffrey
22|2|I Will Remember You, for groceries|played|Sarah McLachlan|A sad reel honors products that are gone at an awards night for supermarkets.||supermarket oscars memorial
22|3|I'm a Little Teapot|cover|Stewie Griffin|Stewie sings to test a teapot at Bruce's stall.|The nursery rhyme|teapot market bruce
22|4|Tie a Yellow Ribbon Round the Ole Oak Tree|cover|A keyboard player|Lois opens a door marked "Organ Room" and finds a musician playing this hit.|Tony Orlando and Dawn|organ keyboard bathroom
22|4|The Wreck of the Edmund Fitzgerald, in the tub|played|Gordon Lightfoot|Stewie swims to the bottom of the bathtub.||bath swim
22|5|Brandy (You're a Fine Girl)|cover|Seamus|Seamus offers to row beside Peter and Lois with an accordion, and they say no.|Looking Glass|accordion boat sailor
22|5|The Morning After, at the ball|played|Maureen McGovern|Guests in masks listen just as disaster hits their ship.|"The Poseidon Adventure"|ship disaster ball
22|6|The Boys Are Back in Town|played|Thin Lizzy|It plays over a list of embarrassing Harvard graduates.||harvard boston college
22|7|Brian and Stewie's therapy songs|original|Stewie and Brian Griffin|A therapist has the friends write songs for each other. Stewie brings a guitar and real effort, and Brian does not.|"Louie Louie," for Brian's half|therapy guitar friendship homework
22|8|Bar Table Talk theme|parody|Peter and the guys|The guys start a talk show and shout one word over somebody else's hit.|Cyndi Lauper's "Girls Just Want to Have Fun"|talk show clam guys
22|8|Crying|played|Roy Orbison|The family tries everything to bring Meg to tears.||meg tears
22|10|The gerbil opera|parody|A gerbil|Peter needs a repair video and ends up watching a rodent sing.|Opera|internet video opera
22|11|Good Riddance (Time of Your Life)|played|Green Day|Chris takes on a sniper.||sniper game school
22|12|Spy spoof title song|original|Randy Newman|The songwriter performs the opening theme of a secret agent story.|James Bond title songs|spy opening credits guest star lap band
22|13|Yakety Sax for Meg|played|Boots Randolph|Meg walks in glamorous slow motion to the least glamorous tune there is.|"The Benny Hill Show"|lifeguard pool slow motion
22|13|Rupert|original|Stewie's playlist|Nearly every song on Stewie's playlist is a man's name, and one is a ballad about his bear.|Ballads named for people|teddy bear playlist coffee
22|14|I'm Gonna Be (500 Miles), at the movies|played|The Proclaimers|It ends "Christie," the film that Peter stars in.||movie chris christie
22|15|Hymns in church|cover|Brian and Stewie Griffin|After trying to erase a religion from history, Brian ends up singing in its church.|Traditional hymns|church faith time travel
23|2|Santeria|cover|Principal Shepherd|The principal takes his turn at karaoke.|Sublime|karaoke school
23|2|You Needed Me, on the bus|played|Anne Murray|A favorite of Stewie and Brian's comes back on a bus radio.||bus radio
23|4|Lady Kneecaps|parody|Sir Mix-A-Lot|The rapper changes the body part in his most famous song at a nostalgia show.|Sir Mix-A-Lot's "Baby Got Back"|rap concert knees nostalgia
23|10|I Will Remember You, for streaming|played|Sarah McLachlan|Peter says goodbye to streaming services that are gone.||hulu tribute television
23|12|Axel F returns|played|Harold Faltermeyer|The synthesizer theme plays for a second time in the series.|"Beverly Hills Cop"|synth
23|15|Life on Mars?|played|David Bowie|Meg lines up with others who hope to go to Mars.||space rocket meg
24|0|Stewie's Spooky Quahog Nightmare Dance|original|Stewie, Brian, and the Griffins|Sick of the same old tunes each October, Stewie and Brian set out to write a new Halloween classic. Danny Smith wrote the words, and the recording had to be trimmed.|"Monster Mash" and "Thriller"|halloween songwriting party dance
24|0|The candy list song|parody|Stewie and Brian Griffin|One early attempt at a Halloween hit just lists candy.|Billy Joel's "We Didn't Start the Fire"|halloween candy songwriting
24|0|Auld Lang Syne|cover|Lois Griffin|Friends make up, and Lois starts a song for the wrong holiday.|The Scottish standard|new year halloween
24|0b|Peter and Lois's pageant duet|cover|Peter and Lois Griffin|The two sing back to back so that they will not distract each other. Peter had kept forgetting the words.|"Let It Snow! Let It Snow! Let It Snow!"|christmas pageant duet holiday movie
24|0b|The street singer's song|original|Lainey Wilson|The country star plays a street performer whose song opens a holiday movie spoof.|Hallmark holiday movies|christmas city guest star country
24|1|The Wheels on the Bus|parody|Uncredited singers|A creepy version of a nursery song goes with Stewie's strange trip.|The traditional children's song|edible drug trip
24|2|A Thousand Miles|played|Vanessa Carlton|Meg slips into a dream after her first sip of a pumpkin drink.||coffee pumpkin spice dream
24|3|The island musical number|parody|Cleveland, Joe, and Quagmire|The guys perform as Bette Midler, Dolly Parton, and Liza Minnelli.|Great stage divas|drag costume island stage
24|5|Don't Sit Under the Apple Tree|played|The Andrews Sisters|Herbert plays Chris a favorite from the 1940s.||wartime herbert record
24|6|The Glenn Quagmire variety hour|parody|Glenn Quagmire|Quagmire flubs the opening number of a lost 1960s show and reads the rest from cue cards.|"The Dean Martin Show" and "Windy" by the Association|variety show 1960s giggity cue cards
24|6|Holiday Road, in a fantasy world|played|Lindsey Buckingham|The wrong song keeps turning up in a serious quest.|"The Lord of the Rings"|fantasy hobbit travel
24|6|Kokomo, at the volcano|played|The Beach Boys|Gollum complains that this is no music to die to.|"The Lord of the Rings"|fantasy gollum volcano
24|7|She Bangs|played|Ricky Martin|It is on the radio as Meg and Brian plan her list, and returns for their trip.||bucket list travel
24|12|You Oughta Know|cover|Dr. Hartman|The doctor sings an angry breakup song in a music video game.|Alanis Morissette|rock band video game
24|12|Torn|played|Natalie Imbruglia|It is on Joe's playlist for bathroom emergencies, and it plays through the daydream that helps Peter keep his friends.||joe playlist nineties friendship
24|13|As Gentle as Silence|cover|Elle|Elle seems to be playing this hymn on the harp at Stewie and Rupert's wedding.|The modern hymn|harp wedding elle hitler
24|14|Careless Whisper|cover|Peter Griffin|Peter shops for a used saxophone and tries the solo.|George Michael|saxophone store
24|15|Lady Marmalade at the French court|played|Labelle|The nobles dance to a disco hit.||history france dance
25|0b|Brian's Christmas party singing|cover|Brian Griffin|Lois and Bonnie plan parties for the same day, so Lois books Brian. His rich new voice comes from chocolate cake stuck in his throat.|Holiday standards|christmas party cake crooner lois bonnie
25|0b|Jingle Bells, Batman version|parody|Chris Griffin|Chris starts his caroling with the playground words.|"Jingle Bells"|christmas carol batman kids
`;
// The official video or clip that shows the very moment, by episode and title. A song that is not here gets no picture of its own.
const SONG_SHOTS = {
  '18x7|Vesti la giubba': 'keyWMuTGshuWK0fQXu',
  '18x7|Dancing Queen': 'J52rgRaDS_M',
  '2x1|This House Is Freakin\' Sweet': 'mtpCuJGFGgs',
  '2x14|Gotta Give Up the Toad': 'SQEhBai711o',
  '4x11|You Two': '2uwztHVg5RI',
  '4x20|Shipoopi': 'YgyDKyjQ_NI',
  '4x24|Rondo alla Turca': 'W7E90eMM8Qg',
  '6x8|Will Smith\'s nice clean rap': '0Wjsvpxh7mw',
  '7x2|Surfin\' Bird': 'ysnrvDaPIGXRK',
  '7x7|(Everything I Do) I Do It for You': 'TMf6V5ct29I',
  '7x7|Stewie\'s song for Susie': '_U7IaueOy_g',
  '8x12|Down\'s Syndrome Girl': 'qVH8Td4IHyA',
  '9x2|Republican Town': 'MMqlKk0yuaQ',
  '9x5|MMMBop': 'UGD4nff5INw',
  '9x7|All I Really Want for Christmas': 'g3nu_dn2JCc',
  '9x7|Christmastime Is Killing Us': '_d9lk4TfSFI',
  '14x1|Pump Up the Jam': 'l0O9xrEzGgSdx9II0',
  '14x13|Around the World': 'HQ-vhfYlB2M',
  '15x1|Songs about real baby problems': '9OCiHTe91mM',
  '15x2|At Frank Sinatra\'s Restaurant (Jr.)': 'lFMgNRPoY6s',
  '15x2|Centerfield': '3o7TKACyxhDD1Biekg',
  '15x3|Workin\' for a Livin\'': 'zXucjuAlSbs',
  '15x13|The Yankee Doodle Boy': 'Iqyi8dL6t9o',
  '15x13|Meg and Ruth\'s talent show rap': 'tfkRLGC5RYI',
  '15x13|The Money Song': 'r7PUr4apgN0',
  '16x2|Pump Up the Jam, on the phone': 'l1J9FhrHkLByjwHYs',
  '16x5|Get Up (I Feel Like Being a) Sex Machine': 'b-wlhXmW32o',
  '16x9|Zombie carolers': 'Sq3cn1HGOeA',
  '16x16|1969 theme song': '8RmOKQFgr54',
  '17x1|Safari Song': 'n0ah4SqoDWQ',
  '17x2|Hello! Ma Baby': '8FD50Lb1zSEk0JWbvS',
  '17x14|The theme song on the stairs': 'n7y61NOl5P0',
  '17x15|Apache': 'z4CAgfIILQ51ORrtup',
  '17x18|Theme from "Taft"': 'iyLvqmHlsn8',
  '17x20|Right Here Waiting': '8pNb4tVU7Lk',
  '18x1|Sentimental Lady': 'qxzt1oaUsIo',
  '18x9|The "Die Hard" Christmas song': '1YbZH57Y5Hc',
  '19x9|The new Grinch song': 'd1e31I7CxJY',
  '19x17|Moving in Stereo': 'ViQBlrEaTL8WedB6xb',
  '19x19|Memory, sung by Quagmire': 'o0WNV4zJT6wXA63id1',
  '20x2|Muddy Waters\'s one-line song': 'z1JfG2FfyOaJmt7xBy',
  '20x2|The Doors story': '7ADWgYlD4XkkTBMCOm',
  '20x2|The Elton John story': '6vtXVKTV6bzHcUQnLj',
  '20x2|Surfin\' Bird, the origin': 'i3ETvnGV8QUCrMKp9U',
  '20x4|Nobody\'s Fool': 'xe0eiiFcUt8',
  '20x16|I Still Believe': '11cm7ob-cD0',
  '21x1|What Is Love': 'Nk2VUUGhgtI',
  '21x19|Meg\'s Russia song': 'qIePb_mC18g',
  '22x7|Brian and Stewie\'s therapy songs': 'U-NnvYXSFZY',
  '24x0|Stewie\'s Spooky Quahog Nightmare Dance': 'sMvQS5WAg0U',
  '24x13|As Gentle as Silence': 'EHYObMGKYVk',
  '25x0b|Brian\'s Christmas party singing': 'vaReqSQQvYk',
};
// videos whose cover shows something else: the frame (1 to 3) that shows the song
const SONG_FRAMES = { '0Wjsvpxh7mw': 3, qVH8Td4IHyA: 2, MMqlKk0yuaQ: 2, J52rgRaDS_M: 2 };
