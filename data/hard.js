// Hard show facts: question | right answer | three wrong answers separated by ;  | difficulty 4-5 | extra detail
// Level 5 asks players to type the answer, so other spellings to accept go after ~ in the answer column.
const HARD_RAW = String.raw`
What is Lois's middle name?|Patrice|Marguerite; Barbara; Carol|4|It is on the resume in "Call Girl."
What is Brian's middle name?|Edward|Austin; Seth; Oscar|4|Brian says so in "The Bird Reich."
What first name is on Peter's original birth records?|Justin|Francis; Patrick; Mickey|4|It turns up in "Quagmire's Mom."
What is Mort Goldman's full first name?|Mortimer|Morton; Mordecai; Morris|4|His middle name is Schuel.
What was Jillian's last name before she married?|Russell~Jillian Russell|Wilcox; Roberts; Fuller|4|It comes up in "We Love You, Conrad."
What is the last name of Olivia, Stewie's show business partner?|Fuller~Olivia Fuller|Roberts; Russell; Campbell|4|It is revealed in "Chick Cancer."
What is the last name of Seamus, the sailor with wooden limbs?|Levine~Seamus Levine|O'Brian; McFinnigan; Fitzgerald|4|It is revealed in "Valentine's Day in Quahog."
What is the name of Tom Tucker's twin brother?|Tim~Tim Tucker|Mike; Jake; Todd|4|He anchors the news in Washington in "Trump Guy."
What is Principal Shepherd's first name?|John|Carl; Randy; Bruce|4|It is revealed in "Crimes and Meg's Demeanor."
What is the name of Cleveland's mother?|Cookie~Cookie Brown|Loretta; Donna; Pearl|4|
Who is Neil Goldman's stepmother?|Rachel~Rachel Goldman|Muriel; Ruth; Irene|4|Mort marries again in "The Marrying Kind."
Which real actress is Mort Goldman's niece?|Jennifer Love Hewitt~Love Hewitt|Sarah Michelle Gellar; Neve Campbell; Winona Ryder|4|It is revealed in "Stuck Together, Torn Apart."
What is the name of Peter's biological father?|Mickey McFinnigan~Mickey~McFinnigan|Francis Griffin; Seamus Levine; Nate Griffin|4|Peter meets him in "Peter's Two Dads."
What city was Brian born in?|Austin~Austin, Texas~Austin Texas|Dallas; Providence; Nashville|4|He was born on a farm there, in a litter of five.
What cartoon character does Brian have a tattoo of?|Ziggy|Garfield; Snoopy; Marmaduke|4|It is revealed in "It Takes a Village Idiot, and I Married One."
What is the name of Carter's prize racing greyhound?|Seabreeze|Biscuit; Lightning; Duchess|4|Brian causes trouble with this dog in "Screwed the Pooch."
What food is Meg allergic to?|Peanuts~Peanut|Shellfish; Strawberries; Eggs|4|It is revealed in "The Kiss Seen Around the World."
In "Boston Stewie," Peter is allergic to cocaine and what food?|Bacon|Clams; Cheese; Peanuts|4|
What did Peter first want to call Petoria?|Peterland|Griffinland; Peteropolis; New Quahog|4|A local gay bar already had the name.
Who really founded Quahog, according to "Peter's Progress"?|Griffin Peterson|Miles Musket; Nate Griffin; Huck Griffin|4|A king exiled him to America.
What did Cleveland do for a living before a head injury slowed his speech?|Auctioneer|Disc jockey; Sportscaster; Lawyer|4|It is revealed in "Blind Ambition."
What hit Cleveland on the head and slowed his speech?|Totem pole~A totem pole|Bowling ball; Chandelier; Church bell|4|It is from "Blind Ambition."
In what year did Peter start at the toy factory?|1977|1969; 1984; 1991|4|"One if by Clam, Two if by Sea" says so, though later ages would make him 11.
Which rented movie did Peter tape over, getting him banned from the video store?|Citizen Kane|Casablanca; The Godfather; Gone with the Wind|4|It is mentioned in "Screwed the Pooch."
Which canceled show does Peter fight to save in "If I'm Dyin', I'm Lyin'"?|Gumbel 2 Gumbel~Gumbel 2 Gumbel: Beach Justice~Gumbel to Gumbel|Three's Company; Charles in Charge; Coach|4|The full title adds "Beach Justice."
What alias does Peter use to pose as a high school student?|Lando Griffin~Lando|Zack Sawyer; Huck Griffin; Justin Peterson|4|It is from "Let's Go to the Hop."
Who did the guys dress as to win a costume contest at an '80s TV convention?|The A-Team~A Team|The Dukes of Hazzard; CHiPs; Miami Vice|4|It is from "Brian Goes Back to College."
What does Lois call Gene Simmons, whom she used to date?|Chaim Witz~Chaim|Stanley Eisen; Paul Frehley; Gene Klein|4|It is Simmons's birth name, used in "Road to Europe."
What phone number does Stewie think is his in "Road to Rhode Island"?|867-5309~8675309|555-0112; 555-2368; 555-0183|4|He has it from a Tommy Tutone hit.
What name does Bonnie say Joe can call her in private?|Bonald|Bonjour; Barney; Swanny|4|Brian overhears it in "The Heartbreak Dog."
Which mash-up of a crime drama and a kids' show appears in "Mind Over Murder"?|Homicide: Life on Sesame Street~Life on Sesame Street|NYPD Blue's Clues; Law & Order: Special Muppets Unit; Barney Miller and Friends|4|Peter is complaining about shows running together.
What book does Stewie write that makes Brian look like an idiot?|Flunky the Dumb White Dog~Flunky|Swishy the Football Baby; Wish It, Want It, Do It; The Holy Brible|4|It comes back up in "Movin' In (Principal Shepherd's Song)."
What is the name of the mean elderly shut-in Brian is assigned to help?|Pearl Burton~Pearl|Thelma Harris; Babs Weed; Marguerite Simmons|4|It is from "Brian Wallows and Peter's Swallows."
How much was Peter's late fee for Ladyhawke?|$32,419~32419~32,419 dollars|$867; $5,309; $75,000|4|It is the start of the trouble in "Bend or Blockbuster."
How much does Lois charge for a piano lesson in "All About Alana"?|$7~7~seven~7 dollars~seven dollars|$20; $35; $87|4|The family spends it on sandwiches.
Which episode has Quagmire's first "giggity"?|Fifteen Minutes of Shame~15 Minutes of Shame|Love Thy Trophy; Death Has a Shadow; Holy Crap|4|It is also Mayor West's first episode.
Which was the first episode without Meg?|Believe It or Not, Joe's Walking on Air|Road to Rhode Island; Airport '07; Brian & Stewie|4|
Which was the first Family Guy episode to air in HD?|And Then There Were Fewer|It's a Trap!; Road to the Multiverse; Back to the Pilot|4|"It's a Trap!" was made in HD first but aired later.
Which was the first episode with no female characters at all?|Brian & Stewie~Brian and Stewie|Road to Rhode Island; Stewie B. Goode; Life of Brian|4|The two are locked in a bank vault.
Which episode was originally titled "Road to Quahog"?|Road to Rhode Island|Road to Europe; Brian in Love; North by North Quahog|4|It was also once called "Brian and Stewie."
What day is Quagmire's birthday?|February 29~Feb 29~February 29th~2/29~leap day|February 14; June 9; October 31|4|Peter mentions it in "Quagmire's Mom."
What is Mort's computer password?|butilostthereceipt~but i lost the receipt|kosherdeli1; showmethemoney; neilsdad|5|It is from "The Unkindest Cut."
What is the Griffins' Wi-Fi password, not counting its 22 exclamation points?|ChickensAreScum~chickens are scum|ErnieMustDie; BirdIsTheWord; ShutUpMeg|5|It is from "The Chicken or the Meg."
What is the backup voice password for Stewie's time machine?|Yaas queen~yas queen~yass queen|Cool whip; Victory is mine; Damn you all|5|It is from "Hard Times at Adam West High."
What is Diane Simmons's maiden name?|Seidelman~Diane Seidelman|Kinney; Schlechtnacht; Rosenblatt|5|It is revealed in "The King Is Dead."
What was Quagmire's original last name?|Quagglechek~Quaglechek~Quagglecheck|Quagmeyer; Quagliano; Quagowski|5|"Tiegs for Two" reveals that he is half Polish.
What is the judge's full name?|Dignified Q. Blackman~Blackman~Dignified Blackman~Judge Blackman~Judge Dignified Q. Blackman|Maynard T. Justice; Horatio B. Law; Reginald Barrington|5|It is revealed in "Veteran Guy."
What is Karen Griffin's pro wrestling name?|Heavy Flo~Heavy Flow|Karen the Crusher; Big Red; The Griffinator|5|Peter's sister visits in "Peter's Sister."
What was Stewie's twin brother called in "Chris Cross"?|Dave~Dave Griffin|Bertram; Kyle; Glenn|5|
What day is Meg's birthday?|March 23~March 23rd~3/23~Mar 23|February 8; July 17; November 30|5|It is set in "Better Off Meg."
What day is Chris's birthday?|February 8~February 8th~2/8~Feb 8|March 23; October 31; July 4|5|Seth Green has the same one. It is from "German Guy."
What street did Peter live on before he got married?|Grove Avenue~Grove~South Grove Avenue~S. Grove Ave~Grove Ave~1111 S. Grove Ave|Forker Lane; Spooner Hill Road; Patriot Road|5|It was 1111 S. Grove Ave., according to "Take a Letter."
In "Lawyer Guy," what street crosses Spooner Street?|Forker Lane~Forker|Knifely Court; Ladle Drive; Grove Avenue|5|It is in a neighborhood called Cutlery Estates.
What house number is on Peter's letter to MacGyver, before the show settled on 31?|725~725 Spooner Street|1111; 42; 293|5|It is from "Brian: Portrait of a Dog."
What elementary school does Peter go back to?|Martin Mull Elementary~Martin Mull~Martin Mull Elementary School|Buddy Cianci Elementary; Adam West Elementary; Roger Williams Elementary|5|It is from "Tales of a Third Grade Nothing."
In the popular myth, which colonist founded Quahog with a magical clam?|Miles Musket~Miles "Chatterbox" Musket~Chatterbox Musket~Miles Chatterbox Musket|Griffin Peterson; Nate Griffin; Silas Barrington|5|His nickname was Chatterbox.
What last name does Dr. Hartman plan to take when he marries?|Ramirez|Mendoza; Levine; Goldman|5|It is from "Hefty Shades of Gray."
What is the first name of Tricia Takanawa's mother?|Irene~Irene Takanawa|Ruth; Mei; Joyce|5|It is revealed in "Carter and Tricia."
What was the name of Brian's mother?|Biscuit|Coco; Duchess; Seabreeze|5|She is in "Road to Rhode Island."
What is the name of Brian's father?|Coco|Biscuit; Duke; Jasper|5|Brian blames him in "Don't Make Me Over."
What are the station letters of Quahog's Channel 5?|WQHG|WPTV; WQRI; WCLM|5|The radio station in "Mother Tucker" uses them too.
What was Nate Griffin's real name?|Richard Bachman|Griffin Peterson; Levar Brown; Silas Griffin|5|It is also a pen name Stephen King used.
Who bullied Peter when he was a kid?|Randy Fulcher~Randy~Fulcher|Kyle Weed; Doug Harris; Craig Hoffman|5|
What was news anchor Joyce Kinney's original last name?|Chevapravatdumrong|Seidelman; Takanawa; Quagglechek|5|It is the real last name of a Family Guy writer.
What does Patrick Pewterschmidt's license plate say?|PUMP KING~pumpking|FAT GUY; KILLER1; PEW TER|5|It is from "Peter, Peter, Pumpkin Cheater."
What is Franz Gutentag's real last name?|Schlechtnacht|Schadenfreude; Gutenberg; Himmelfarb|5|It means "bad night." It is from "German Guy."
What name does Stewie use for his construction worker persona?|Bobby Beccarino~Beccarino|Zack Sawyer; Lando Griffin; Vinny Fuller|5|It is from "Vat Man and Rob 'Em."
What alias does Stewie use to pass as a high school student in "McStroke"?|Zack Sawyer~Zach Sawyer|Lando Griffin; Bobby Beccarino; Chad Fuller|5|
James Woods promised to introduce Diane to Dan Rather. Who did she get instead?|Danny Bonaduce~Bonaduce|Danny DeVito; Regis Philbin; Rob Schneider|5|It is part of the motive in "And Then There Were Fewer."
What is the name of the softball ringer Mr. Weed hires in "A Hero Sits Next Door"?|Guillermo|Hideo; Santos; Ricardo|5|Peter injures him, so the team needs Joe.
What is the name of Quagmire's deaf brother?|Gary~Gary Quagmire|Greg; Gus; Dan|5|
What acronym names Preston Lloyd's way of finding the least valuable employee?|DEADWEIGHT~dead weight|LAYOFF; CUTBACK; PINKSLIP|5|It is from "The Jersey Bore."
What was the title of the play Brian wrote in "Brian's Play"?|A Passing Fancy~Passing Fancy|An American Marriage; The Dog Days; Faster Than the Speed of Love|5|It is a hit until Stewie writes a better one.
Which book does Brian publish under the name "Griffin Brian"?|Swishy the Football Baby~Swishy|Flunky the Dumb White Dog; Stinky the Diaper Boy; Goodnight, Goon|5|It is payback for Stewie's book about him.
Which episode was originally titled "The Butterfly Erect"?|Hard Times at Adam West High|Back to the Pilot; Chap Stewie; Twain's World|5|It is a time travel story.
Which episode was originally titled "A Very Brady Divorce"?|Dog Is My Co-Pilot~Dog is My Copilot|Bringing Up Brady; The Marrying Kind; Peter, Peter, Pumpkin Cheater|5|
Which episode had the first cutaway inside a cutaway?|It Takes a Village Idiot, and I Married One~It Takes a Village Idiot|Airport '07; Blind Ambition; Family Guy Viewer Mail #1|5|
In which episode do we first learn Quagmire's first name?|Love Thy Trophy|Fifteen Minutes of Shame; Blind Ambition; A Hero Sits Next Door|5|
What does the license plate on Jesus's car say in the Passion sequel trailer?|WWID|WWJD; HOLY 1; 3 DAYS|5|It stands for "What Would I Do?" It is from "North by North Quahog."
`;
