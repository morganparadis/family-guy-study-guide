// Who knows whom, reworded from the Family Guy Wiki and Wikipedia (CC BY-SA).
// slug|slug|kind (family, love, friends, work, enemies, knows)|how they know each other|episode, or blank
const TIES_RAW = String.raw`
peter|lois|love|They met while Peter was a towel boy working for Lois's great-aunt, Marguerite. Carter offered him a million dollars not to marry her.|3x6
peter|chris|family|Father and son.|1x1
peter|meg|family|Father and daughter. He picks on her the way his own sister once picked on him.|14x6
peter|stewie|family|Father and son, although one old film hints that somebody else could be the father.|9x9
peter|brian|friends|Brian was a stray washing windshields when Peter took him in. They are best friends.|1x7
peter|quagmire|friends|They met in the Navy, though a later trip to the 1980s shows them already acquainted.|3x6
peter|cleveland|friends|They met in the 1970s, when Cleveland gave Peter a ride in his van after a breakup.|3x6
peter|joe|friends|Joe was a new neighbor when Peter recruited him for the company softball team.|1x5
peter|carter|enemies|Carter offered Peter a million dollars not to marry Lois and still cannot stand his son-in-law.|3x6
peter|barbara|family|His mother-in-law, who puts up with him far better than Carter does.|3x22
peter|francis|family|Francis raised Peter, who learned only as an adult that they were not related by blood.|5x10
peter|thelma|family|Mother and son. She gave birth to him in Mexico and never filed the paperwork.|6x6
peter|mickey-mcfinnigan|family|Peter tracked down his biological father in Ireland and proved himself in a drinking contest.|5x10
peter|karen-griffin|family|Karen is his sister. She tormented him when they were children and picks up again at Thanksgiving.|14x6
peter|nate-griffin|family|Peter found this ancestor in the library's records.|3x14
peter|patrick-pewterschmidt|family|Brothers-in-law. Patrick nearly killed him, and later the two worked together to solve a string of murders.|10x16
peter|giant-chicken|enemies|Their feud began over an expired coupon.|2x3
peter|james-woods|enemies|They became best friends while Brian was busy dating. After it soured, Woods returned to steal Peter's identity.|4x11
peter|mort|friends|Mort runs the neighborhood pharmacy. He and Peter once planned an arson together for the insurance money.|10x15
peter|jerome|friends|Jerome was a fellow bar patron who won a place in Peter's group with his skill at darts.|8x7
peter|horace|friends|Horace tended bar at the Clam, and Peter once pulled him out of a fire there.|4x3
peter|angela|work|She was his boss at the brewery. He saved her life, and she once fired and rehired him.|8x14
peter|opie|work|They work together in the brewery's shipping department, where Opie was promoted ahead of him.|4x13
peter|fouad|work|A brewery coworker whom Peter credits with teaching him about sarcasm.|5x7
peter|hartman|knows|Hartman is Peter's doctor. Peter once sued him, and Hartman later gave him a kidney.|9x8
peter|bruce|knows|Bruce was the therapist who uncovered the truth about Peter's father, and later served as his defense lawyer.|6x4
peter|randy-fulcher|enemies|Randy bullied him at school. Peter went looking for revenge as an adult and found Randy seriously ill.|5x11
peter|death|knows|Death sprained an ankle chasing Peter and recovered on the Griffins' couch.|2x6
peter|jesus|friends|Peter recognized him working as a clerk in a record store and befriended him.|7x2
peter|tom-tucker|friends|Tom dated Peter's mother, and Peter later managed his Hollywood comeback.|10x13
peter|mayor-west|family|They became brothers-in-law when the mayor married Lois's sister Carol.|9x15
peter|wild-west|knows|Peter talked him into running for mayor, then tried to frame him out of jealousy.|19x7
peter|connie-damico|enemies|Peter dumped her at a school dance while undercover as a student named Lando.|2x14
peter|principal-shepherd|knows|Shepherd let Peter pose as a student to stop a toad-licking craze.|2x14
peter|jillian|friends|They became friends while she was dating Brian, and Peter later walked her down the aisle.|7x14
peter|buzz-killington|knows|Buzz deflated a drinking party that Peter attended, then tried out for his circle of friends.|5x5
peter|conway-twitty|knows|Peter introduces the singer's old footage when he needs a distraction.|7x9
peter|kool-aid-man|knows|He crashed into the courtroom during Peter's first trial.|1x1
peter|carl|knows|Carl gave Peter unlimited free gas to avoid a lawsuit.|7x4
peter|jasper|knows|Peter once brought Jasper home as a replacement family dog.|2x18
peter|new-brian|knows|Peter got him because he thought the first Brian was growing old.|7x5
peter|vinny|knows|The family found Vinny at a pet shop after Brian's death, and Peter made him a drinking buddy.|12x6
peter|cleveland-jr|knows|Peter shot him by mistake while he was climbing into his own house.|14x9
peter|tricia-takanawa|knows|Peter gave her the story about Carter's toxic beer cans, and for a while she mothered him.|15x8
peter|ollie-williams|enemies|Ollie hit Peter and broke his camera during Peter's stint as a paparazzo.|8x14
lois|chris|family|Mother and son.|1x1
lois|meg|family|Mother and daughter. Being pregnant with Meg ended Lois's Olympic diving hopes.|4x28
lois|stewie|family|Mother and son. He long plotted to kill her, yet he shot Diane Simmons to save her.|9x1
lois|brian|love|He has long been in love with her. They were briefly married while Peter was believed lost at sea.|4x12
lois|carter|family|Father and daughter. He tried to pay Peter not to marry her.|2x14
lois|barbara|family|Mother and daughter. Barbara's hidden Jewish background makes Lois Jewish by descent.|8x2
lois|carol-west|family|Sisters. Lois helped with the birth of Carol's baby after her husband walked out.|3x11
lois|patrick-pewterschmidt|family|Siblings. He was hidden in an asylum, and she went about 30 years without knowing of him.|4x17
lois|francis|enemies|Her father-in-law, who disliked her for being a Protestant and insulted her on her wedding day.|2x2
lois|bonnie|friends|Next-door neighbors and friends. Bonnie went with her to Paris looking for an affair.|9x17
lois|loretta|friends|Neighbors who looked into the Clam's destruction together, along with Bonnie.|3x4
lois|quagmire|knows|He lives nearby and has never hidden his interest in her.|
lois|jerome|love|They dated more than 20 years before he became friends with Peter.|8x7
lois|joyce-kinney|enemies|Lois humiliated Joyce in high school. Joyce later befriended her in order to expose her secrets on television.|9x9
lois|diane-simmons|enemies|Diane was about to shoot Lois after the mansion murders when Stewie fired first.|9x1
lois|brenda-quagmire|knows|Lois saw Brenda's black eye and urged her to leave her abusive boyfriend.|10x3
lois|consuela|work|Lois hired her to clean the house, and then the family could not make her leave.|8x8
lois|seamus|love|A flashback to his younger days shows him courting Lois.|18x6
lois|connie-damico|enemies|Lois was her music teacher and got her expelled. Connie then faked her own death.|18x10
lois|giant-chicken|friends|The two are on good terms, which bothers Peter.|16x4
lois|wild-west|knows|Lois became smitten with him, which turned Peter against him.|19x7
lois|mayor-west|enemies|Lois ran against him for mayor.|5x17
lois|joe|knows|Neighbors. Joe is also the officer who arrested her for shoplifting.|4x9
chris|meg|family|Brother and sister.|1x1
chris|stewie|family|Brothers.|1x1
chris|brian|family|They share a home, and Chris has never been shy about his grudges against the dog.|6x2
chris|carter|family|Grandfather and grandson. Carter named him sole heir to the Pewterschmidt fortune.|12x14
chris|francis|family|Grandfather and grandson. Francis shamed him over something Chris had not even done.|2x2
chris|evil-monkey|friends|The monkey lived in his closet for years. Chris finally caught him and learned that he was kind.|8x5
chris|herbert|knows|Herbert is an elderly neighbor who once tried to warn Chris about a former Nazi.|9x11
chris|connie-damico|love|She dated him as a popularity project and lost her own standing.|7x13
chris|neil-goldman|knows|Schoolmates and fellow outcasts. Neil used Chris to win a date with Meg, then felt guilty about it.|13x15
chris|carl|work|Meg helped Chris get a job at the Mini-Mart, where he and Carl bonded over movies.|6x2
chris|principal-shepherd|knows|His principal, who once expelled him for having the lowest intelligence in the school.|5x16
chris|new-brian|knows|New Brian tutored him during his short time with the family.|7x5
chris|quagmire|knows|Quagmire became a stand-in father while Peter was busy training Cleveland Jr.|2x21
chris|randy-fulcher|knows|Chris knocked Peter down to protect Randy from him.|5x11
meg|stewie|family|Brother and sister. He killed the prince she was going to marry while trying to rescue her.|10x20
meg|brian|family|They share a home. He once testified in court that Peter was not her real father.|3x13
meg|neil-goldman|love|A schoolmate with a long, mostly one-sided crush. She kissed him when she feared she was about to die.|3x8
meg|connie-damico|enemies|Connie bullied her at school until Meg came back from prison and settled the score.|8x11
meg|kevin-swanson|love|The boy next door was an early crush. Years later she went on one date with him and dumped him.|17x6
meg|jake-tucker|knows|She passed him off as her boyfriend to make Neil jealous.|4x8
meg|bruce|knows|He proposed to her under pressure from his parents, then came out and married Jeffrey instead.|19x6
meg|hartman|work|She served an internship with him at the hospital.|10x18
meg|carl|work|He hired her at the Mini-Mart, then fired her because they did not get along.|6x2
meg|bonnie|work|Bonnie hired her to look after Susie and Joe while she was out of town.|
meg|joe|knows|Neighbors. Meg looked after him and Susie while Bonnie was away.|
meg|giant-chicken|enemies|Meg dated his son Nugget, and it ended with her killing Ernie.|23x5
meg|karen-griffin|family|Aunt and niece. Meg put her in a coma with a chair during a wrestling match.|14x6
meg|tom-tucker|knows|She had a crush on him and took an internship at his station.|3x8
meg|tricia-takanawa|knows|Tricia gave Meg the free makeover that made her popular.|4x4
stewie|brian|friends|They share a home and many adventures. Stewie has called Brian his only friend.|8x17
stewie|rupert|friends|Rupert is the teddy bear he confides in. The bear once belonged to Chris.|19x2
stewie|bertram|enemies|His half brother, born after a sperm bank mix-up. They went to war over a playground.|4x22
stewie|penelope|love|He met her at the park when she took revenge on a boy who had pushed him.|10x19
stewie|doug|enemies|Preschool rivals who compete over everything, from big wheels to the title of Snack Captain.|21x10
stewie|susie-swanson|love|He fell for his neighbor's newborn right after her birth and was over it by the end of the episode.|7x7
stewie|jillian|friends|She was Brian's girlfriend, and Stewie quietly covered the rent while the couple lived together.|6x2
stewie|consuela|enemies|She tried to keep him as her own child, and he shot her in the foot.|10x4
stewie|new-brian|enemies|Stewie killed him over his treatment of Rupert and left a fake suicide note.|7x5
stewie|vinny|friends|Stewie resented Brian's replacement until he learned that Vinny was grieving as well.|12x6
stewie|diane-simmons|enemies|He shot her from a distance before she could kill Lois.|9x1
stewie|dylan-flannigan|friends|Dylan is Brian's son. Stewie posed as a teen actor to help repair their relationship.|12x11
stewie|vern-and-johnny|enemies|He shot the pair and promised the audience that they were gone for good.|5x4
stewie|connie-damico|knows|He tricked her into dating him, and then she discovered that he was a baby.|6x8
stewie|francis|family|Grandfather and grandson. Francis baptized him with tainted holy water.|4x18
stewie|principal-shepherd|knows|Stewie played matchmaker for the principal and paired him with Dr. Hartman's mother.|20x7
stewie|jasper|knows|Jasper is Brian's cousin, and Stewie finds him irritating.|
stewie|jake-tucker|enemies|Stewie and Brian planted drugs on Jake.|4x1
brian|jasper|family|Cousins. Jasper lent Brian his Los Angeles apartment and later told the Griffins about his film career.|3x2
brian|jillian|love|She was his longest relationship. After they split, she married Derek.|7x14
brian|quagmire|enemies|Neighbors. Quagmire finally told Brian, point by point, everything he dislikes about him.|8x7
brian|dylan-flannigan|family|Father and son. Brian left before he was born, and Dylan was a teenager when they found common ground.|6x11
brian|ida-davis|love|They met at a hotel after she argued with Glenn, and spent the night together.|8x18
brian|pearl-burton|love|He met her through community service after a drunk driving arrest and fell in love.|3x17
brian|loretta|knows|He and Stewie lured her back by claiming that Cleveland wanted to reconcile.|7x1
brian|cleveland|knows|Neighbors. Cleveland dated Carolyn after she had been Brian's girlfriend.|7x1
brian|bonnie|love|They kissed at her birthday party and tried to run off together.|14x16
brian|james-woods|enemies|Woods turned Brian's serious television drama into a sitcom with a chimpanzee.|8x15
brian|carl|friends|Brian is a regular at the Mini-Mart, and Carl helped him play a fake lottery ticket prank on Stewie.|10x16
brian|carter|work|Carter bribed Brian to oppose legal marijuana, and Brian's novel was published as a result.|7x12
brian|new-brian|enemies|Brian moved out when this cheerful replacement arrived.|7x5
brian|vinny|knows|Vinny took his place after his death, then helped Stewie undo it.|12x8
brian|principal-shepherd|knows|Brian spied on him and suspected him of murdering his wife.|16x8
brian|mayor-west|enemies|Brian took drastic measures to make the mayor drop a ban on same-sex marriage.|4x25
brian|rupert|enemies|Brian destroyed the bear out of jealousy, then helped Stewie carry the ashes up a mountain.|16x11
brian|francis|knows|Francis disliked Brian's atheism, but they teamed up against Peter's church of the Fonz.|4x18
brian|carol-west|knows|After Mayor West's death she suggested that Brian run for the job.|17x20
brian|penelope|enemies|She ordered Stewie to kill Brian, then tried to do it herself.|10x19
brian|kool-aid-man|knows|He and Stewie, traveling in time, made him miss his courtroom entrance.|10x5
brian|ricardo|knows|Ricardo married Brian's cousin Jasper, and Brian fought the city to let the wedding happen.|4x25
brian|wild-west|knows|Brian drunkenly wrecked the mayor's hand-carved nativity scene.|20x10
quagmire|cleveland|friends|Close friends whose bond was tested when Quagmire had an affair with Cleveland's wife.|4x5
quagmire|joe|friends|Neighbors and drinking buddies. Joe forged a letter to help cover up a killing for him.|10x3
quagmire|loretta|love|They had an affair while she was married to Cleveland. She turned him down the second time.|4x5
quagmire|ida-davis|family|Ida is his parent. He struggled when she came out as a woman but chose to support her.|8x18
quagmire|brenda-quagmire|family|Brother and sister. He killed her abusive boyfriend.|10x3
quagmire|quagmires-kids|family|He has several children, including a baby left on his doorstep whom he gave up for adoption.|8x6
quagmire|jerome|friends|Quagmire was in the group of friends that brought Jerome in after Cleveland left town.|8x7
quagmire|mort|friends|He joined Mort and Peter in the plan to burn down the pharmacy.|10x15
quagmire|consuela|love|He took her on a date to the Quahog Playhouse.|11x10
quagmire|jillian|love|He dated her only to get back at Brian for seeing Cheryl Tiegs.|9x14
cleveland|loretta|love|They were married until her affair with Quagmire ended it.|4x5
cleveland|cleveland-jr|family|Father and son.|2x5
cleveland|joe|friends|Neighbors who drink together and were once shipwrecked on the same fishing trip.|4x12
cleveland|death|knows|Death told him in person that his spinoff had been canceled.|12x13
joe|bonnie|love|Husband and wife. They met when she was working as a stripper.|10x23
joe|kevin-swanson|family|Father and son. Joe started to arrest him for desertion, then relented.|10x6
joe|susie-swanson|family|Father and daughter.|7x7
joe|hartman|knows|Hartman left a phone inside him during surgery, which paralyzed his whole body.|14x8
joe|jerome|friends|Joe helped pick Jerome as the group's fourth member after Cleveland moved away.|8x7
joe|mort|knows|Joe let Mort and his partners go after the pharmacy arson.|10x15
bonnie|kevin-swanson|family|Mother and son.|10x6
bonnie|susie-swanson|family|Mother and daughter, after a pregnancy that ran for 116 episodes.|7x7
kevin-swanson|susie-swanson|family|Brother and sister who first met when he came home at Thanksgiving.|10x6
kevin-swanson|ida-davis|knows|She rebuked him at Thanksgiving for abandoning his duties.|10x6
mort|muriel-goldman|love|Husband and wife who met through a dating service.|3x8
mort|neil-goldman|family|Father and son.|3x8
mort|greased-up-deaf-guy|enemies|Mort cannot stand having him in the pharmacy.|
muriel-goldman|neil-goldman|family|Mother and son. He later raged at her memorial bench.|16x4
muriel-goldman|james-woods|knows|Woods persuaded her to sell him drugs, so she briefly looked like a murder suspect.|9x1
muriel-goldman|diane-simmons|enemies|Muriel caught Diane planting evidence and was killed for it.|9x1
carter|barbara|love|Husband and wife who split when he lost his money and later remarried.|4x24
carter|carol-west|family|Father and daughter.|9x15
carter|patrick-pewterschmidt|family|Father and son. Carter put him in an asylum and kept it from Lois.|4x17
carter|tricia-takanawa|love|She confronted him over toxic beer cans, then began an affair to expose him.|15x8
carter|death|knows|Carter caused the car accident that killed Death.|10x9
carter|nate-griffin|knows|Carter's ancestors enslaved Nate, and Peter collected reparations for it from Carter.|3x14
barbara|carol-west|family|Mother and daughter.|3x11
barbara|patrick-pewterschmidt|family|Mother and son. He broke down as a boy after catching her with Jackie Gleason.|4x17
carol-west|mayor-west|love|He came by to ring the Griffins' doorbell while she was visiting. They hit it off and married.|9x15
mayor-west|wild-west|family|Cousins. Wild West later took over the job that Adam had held.|19x7
mayor-west|jillian|love|He dated her after Brian did and moved into her old apartment.|6x2
tom-tucker|diane-simmons|enemies|News co-anchors who insulted each other on air. She later framed him for murder.|9x1
tom-tucker|joyce-kinney|work|She became his co-anchor after Diane.|9x2
tom-tucker|jake-tucker|family|Father and son.|1x7
tom-tucker|thelma|love|They dated after she left Francis, and then she left him too.|5x2
tom-tucker|tricia-takanawa|work|Colleagues at Quahog 5. He and Diane ate her during the Y2K disaster.|2x3
tom-tucker|ollie-williams|work|Colleagues at Quahog 5, where Ollie handles the weather.|6x5
tom-tucker|evil-monkey|knows|After leaving Chris, the monkey set out to help Tom and his son get along.|8x5
diane-simmons|james-woods|enemies|They had dated until he ended it. She planned to kill him at his mansion.|9x1
diane-simmons|tricia-takanawa|work|Colleagues at Quahog 5. Tricia became dinner for Diane and Tom during the Y2K disaster.|2x3
tricia-takanawa|ollie-williams|work|News colleagues who once swapped bodies when Stewie's machine malfunctioned.|16x17
jake-tucker|evil-monkey|knows|The monkey moved into Jake's closet after leaving Chris.|8x5
francis|thelma|love|They were husband and wife until she walked out on him.|5x2
francis|karen-griffin|family|Father and daughter. Karen's parents let her bully Peter.|14x6
thelma|karen-griffin|family|Mother and daughter. Karen came for Thanksgiving after Thelma had died.|14x6
thelma|mickey-mcfinnigan|love|They had a fling while she was in Ireland, and Peter was the result.|5x10
hartman|giant-chicken|knows|Hartman created the bird while trying to clone a chicken.|9x8
hartman|principal-shepherd|enemies|Rivals for librarian Elle Hitler, who picked Hartman for his money.|20x7
seamus|james-woods|enemies|Seamus tells two stories in which Woods is to blame for his wooden limbs.|9x1
herbert|james-woods|enemies|Woods once swapped Herbert's medication for methamphetamine.|9x1
herbert|giant-chicken|knows|Ernie took Herbert's ice cream truck to try to run Peter down.|10x23
jerome|horace|knows|A ball that Jerome hit killed Horace. Jerome apologized at the funeral and bought the bar.|11x19
angela|opie|work|Opie works in the brewery shipping department that Angela managed.|4x13
horace|death|knows|Death came to check on Horace after he fell from a ladder.|5x18
horace|god|knows|God accidentally started the fire that trapped Horace at the Clam.|4x3
jasper|ricardo|love|They met through Club Med and married in the Griffins' backyard.|4x25
jesus|god|family|Son and father. Jesus stays in Quahog partly to avoid tension at home.|13x6
greased-up-deaf-guy|jake-tucker|knows|He supplied the drugs that Brian and Stewie planted on Jake.|4x1
dylan-flannigan|evil-monkey|enemies|Dylan beat him up, which let Chris finally see inside the closet.|6x11
rupert|new-brian|enemies|New Brian's treatment of the bear is what got him killed.|7x5
jonathan-weed|peter|work|Weed was Peter's boss at the toy factory.|1x1
jonathan-weed|lois|knows|She hosted the dinner at the Griffin home where he choked to death.|3x9
paddy-tanniger|brian|work|Paddy worked at the Hummer dealership that took Brian on.|4x12
paddy-tanniger|stewie|enemies|Stewie, with Brian, ran him over with a tank.|5x3
donna-tubbs-brown|cleveland|love|Donna is Cleveland's second wife.|8x19
donna-tubbs-brown|lois|friends|She joins Lois and the other women for nights out.|10x8
donna-tubbs-brown|rallo-tubbs|family|Mother and son.|8x19
donna-tubbs-brown|roberta-tubbs|family|Mother and daughter.|12x20
donna-tubbs-brown|cleveland-jr|family|Donna is his stepmother.|
rallo-tubbs|cleveland|family|Stepson and stepfather.|8x19
rallo-tubbs|cleveland-jr|family|Stepbrothers.|
rallo-tubbs|roberta-tubbs|family|Younger brother and older sister.|
roberta-tubbs|cleveland|family|Cleveland is her stepfather.|12x20
roberta-tubbs|quagmire|knows|Quagmire volunteered to house her during repairs at the Browns' place.|12x20
olivia-fuller|stewie|love|Duet partners, then rivals, then a brief pretend marriage.|5x7
olivia-fuller|brian|work|She talked Brian into replacing Stewie with her in his music act.|15x1
olivia-fuller|vinny|work|She hired Vinny as her new singing dog.|15x1
stacy-tucker|tom-tucker|love|Formerly husband and wife.|5x2
stacy-tucker|jake-tucker|family|She raised Jake, though one episode hints she is not his biological mother.|2x4
stacy-tucker|diane-simmons|knows|Diane brought up Tom's wife on the air.|1x2
judge-blackman|peter|knows|The judge has presided over Peter's cases since the welfare fraud trial.|1x1
judge-blackman|brian|knows|He has ruled on Brian's custody fight and drunk driving charge.|3x13
judge-blackman|mayor-west|knows|He presided over Mayor West's murder trial.|11x16
al-harrington|peter|knows|Peter has tracked him down over a joke and shaken him down for protection money.|8x19
al-harrington|quagmire|knows|Quagmire joined the hunt for the source of a dirty joke and ended at Al's door.|8x19
al-harrington|joe|knows|Joe also went along to confront Al about the joke.|8x19
marguerite-pewterschmidt|lois|family|Marguerite's favorite niece inherited her Newport mansion.|2x1
marguerite-pewterschmidt|carter|family|She was Carter's aunt.|
marguerite-pewterschmidt|peter|work|Peter was her towel boy, and she did not care for him.|
ruth-cochamer|meg|friends|School friends.|
ruth-cochamer|connie-damico|knows|Ruth went to Connie's Halloween party with Meg.|9x4
ruth-cochamer|principal-shepherd|knows|He introduced her and mangled her last name.|15x13
ruth-cochamer|patty|friends|Both belong to Meg's circle.|
patty|meg|friends|School friends.|
gina|connie-damico|friends|Gina is one of Connie's loyal followers.|2x14
gina|meg|enemies|Gina bullies Meg, alone or with the group.|2x14
miss-tammy|stewie|knows|She is his preschool teacher.|13x9
miss-tammy|lois|knows|She recruited Lois as a classroom aide and leaned on her heavily.|13x17
jeff-fecalman|brenda-quagmire|love|An abusive relationship that the guys set out to end.|10x3
jeff-fecalman|quagmire|enemies|Quagmire killed him after Jeff tried to strangle him.|10x3
jeff-fecalman|joe|enemies|Joe went along on the fatal hunting trip and was knocked out by Jeff.|10x3
jess-schlotz|brian|love|He married her expecting it to be brief, and then she was cured.|17x1
jess-schlotz|peter|knows|Peter saved Brian after she left him at the pound.|17x2
nicole-chicken|giant-chicken|love|Husband and wife until she left him.|19x10
nicole-chicken|lois|enemies|They slap-fought after Nicole found Ernie having coffee with Lois.|16x4
nicole-chicken|peter|knows|She and Ernie took Peter out to dinner to make peace.|5x16
james-bottomtooth|brian|work|Colleagues at The New Yorker.|4x15
james-bottomtooth|chris|knows|Bottomtooth's son is Chris's schoolmate at Morningwood Academy.|5x16
james-bottomtooth|quagmire|knows|He attended Quagmire's class on picking up women.|9x14
santos-and-pasquel|peter|work|They were his crew when he worked as a fisherman.|
santos-and-pasquel|joe|knows|They saved Joe's life.|4x5
santos-and-pasquel|stewie|knows|They offered to babysit him and were turned down.|4x8
bert-and-sheila|peter|work|His bosses at the brewery, who made him the company mascot.|17x9
bert-and-sheila|brian|work|They hired Brian to play Hops the dog.|17x9
bert-and-sheila|angela|knows|They were hired to replace her after her death.|17x9
preston-lloyd|peter|work|Preston is Peter's demanding boss at the brewery.|20x8
preston-lloyd|stella|work|He applied his strict bereavement policy to her.|21x16
preston-lloyd|bert-and-sheila|knows|He succeeded them as brewery manager.|20x8
jim-kaplan|peter|knows|Peter is his most dependable customer and victim.|2x8
jim-kaplan|meg|knows|A car-buying trip for Meg ended with Peter buying a tank from him.|5x3
tomik-and-bellgarde|peter|knows|They attend the same Alcoholics Anonymous meetings.|9x10
tomik-and-bellgarde|joe|knows|Joe told them to keep it down at the next booth.|12x17
stella|peter|work|Coworkers at the brewery.|10x11
stella|opie|work|She temporarily filled his spot at the brewery.|10x11
stella|angela|work|Angela was her boss and once made her face the wall for privacy.|12x9
mr-washee-washee|peter|enemies|He banned Peter, beat him up, and later taught him violin.|9x14
mr-washee-washee|lois|knows|Lois used his dry cleaning service for ten years.|9x14
lana-lockhart|chris|knows|His English teacher, who exploited his crush to plot a murder.|4x2
lana-lockhart|brian|work|She succeeded Brian as the English class teacher.|4x2
derek-wilcox|jillian|love|Husband and wife.|7x14
derek-wilcox|brian|knows|Brian is Jillian's envious ex.|7x14
derek-wilcox|diane-simmons|enemies|Diane killed him to stop him from calling the police.|9x1
phineas-and-barnaby|stewie|knows|They found him in a trash can.|2x17
phineas-and-barnaby|joe|knows|They share the Quahog Gym with Joe during his training.|3x15
phineas-and-barnaby|peter|knows|They work out at the gym where Peter trains.|3x15
chip-griffin|peter|family|Twin brothers who were once attached at the neck.|12x2
chip-griffin|hartman|knows|Hartman found him and performed the separation.|12x2
chip-griffin|lois|family|She took him in as Peter's brother and defended his right to live actively.|12x2
big-fat-paulie|peter|knows|Peter had to entertain him to repay a mob favor.|2x16
big-fat-paulie|lois|enemies|Paulie put a hit out on her over a misunderstanding.|2x16
principessa|quagmire|family|His beloved cat.|11x5
principessa|brian|enemies|Brian envied her and eventually arranged a hit on her.|11x21
principessa|lois|knows|Lois cat-sat her while Quagmire was away.|11x5
nigel-pinchley|lois|knows|He tried to court her.|3x4
nigel-pinchley|horace|knows|Nigel took over the Clam, where Horace works.|3x4
nigel-pinchley|stewie|knows|Stewie tried to teach his daughter to speak properly.|3x4
jeffrey|bruce|love|Longtime partners who married after Meg stepped aside at the altar.|19x6
jeffrey|meg|friends|Meg gave birth to the daughter he and Bruce wanted.|22x1
jeffrey|peter|knows|Peter filled in as officiant at his wedding.|19x6
elle-hitler|wild-west|knows|They ran against each other for mayor, and he saved her from a fire.|19x7
elle-hitler|quagmire|love|They dated in secret until the guys found out.|23x9
elle-hitler|lois|friends|Lois backed her for mayor and went to a concert with her.|19x7
elle-hitler|stewie|knows|Stewie has tried to find her a boyfriend more than once.|20x7
fjurg-van-der-ploeg|peter|knows|He beat Peter in a match of schpupel.|
fjurg-van-der-ploeg|stewie|knows|He spilled pie on Stewie at his bakery.|7x1
fjurg-van-der-ploeg|seamus|knows|Seamus came in second to him at a pie contest.|18x3
holden-caulfield|peter|enemies|He hounded Peter for faking a keyboard performance.|3x8
holden-caulfield|neil-goldman|enemies|He called Neil out after the fake rooftop drama.|3x8
eddie-the-ostrich|fouad|knows|The two swapped bodies.|16x17
eddie-the-ostrich|peter|knows|Peter tested a joke on him and got silence.|23x2
barbershop-quartet|peter|work|Peter has joined them for a hospital number and been their audience.|4x5
barbershop-quartet|stewie|knows|Stewie's reversed time makes them pass by going backward.|11x4
pawtucket-pat|peter|knows|He gave Peter a brewery tour and then had him thrown out.|2x20
pawtucket-pat|joe|knows|Joe won a tour too but could not get his wheelchair inside.|2x20
pawtucket-pat|brian|knows|Brian was ejected with Peter for tasting an unfinished beer.|2x20
mr-berler|meg|knows|He teaches Meg and once told her she was awful.|4x19
mr-berler|neil-goldman|knows|They disagree over which Star Trek captain is better.|3x8
esther|meg|friends|Part of Meg's regular lunch table.|4x4
esther|patty|friends|They belong to the same small group around Meg.|4x4
esther|ruth-cochamer|friends|Both joined the show as friends of Meg's.|4x4
beth|meg|friends|One of the earliest friends Meg had.|2x12
beth|patty|friends|They hung out together with Meg.|5x10
beth|esther|friends|They were both in Meg's group during the early seasons.|5x10
lou-spinazola|brian|knows|Brian's landlord while he lived away from the Griffins.|16x6
lou-spinazola|jess-schlotz|knows|He rented an apartment to Jess and Brian as newlyweds.|17x1
crystal-quagmire|quagmire|family|Mother and son, with a lot of old anger between them.|13x10
crystal-quagmire|ida-davis|love|Formerly married, and the parents of three children.|14x7
crystal-quagmire|brenda-quagmire|family|Mother and daughter.|14x7
crystal-quagmire|judge-blackman|knows|She talked the judge out of her son's sentence, in her own way.|13x10
anna-lee-quagmire|quagmire|family|Father and daughter, until he let a better home adopt her.|8x6
anna-lee-quagmire|joe|knows|Joe talked Quagmire into finding her a new family.|8x6
joan-quagmire|quagmire|love|His first wife, after a very short courtship.|4x21
joan-quagmire|peter|work|She cleaned his house for a week, and he made it as hard as possible.|4x21
joan-quagmire|death|knows|One touch of Death ended her life.|4x21
bud-swanson|joe|family|Father and son who reconciled after years apart.|14x2
bud-swanson|peter|friends|Bud believed Peter was his son and adored him.|14x2
bud-swanson|bonnie|family|Her father-in-law, who took Peter for her husband.|14x2
boston-stewie|stewie|family|Half brothers who look alike and share little else.|22x6
boston-stewie|lois|family|He came from an egg she donated.|22x6
evil-stewie|stewie|enemies|Stewie created him by accident and then had to fight him.|9x12
evil-stewie|brian|enemies|He nearly killed Brian and cut off his tail.|9x12
doug-the-pimple|chris|enemies|He lived on Chris's face and ran his life.|4x7
doug-the-pimple|mort|enemies|He was behind the destruction of Mort's acne medicine.|4x7
doug-the-pimple|lois|enemies|He taught Chris to talk back to her.|4x7
brooke-roberts|brian|love|He won her television show and lost her when it ended.|4x7
brooke-roberts|quagmire|love|He was the other finalist on her season.|4x7
brooke-roberts|doug-the-pimple|enemies|He told Chris to humiliate her at dinner.|4x7
carolyn|brian|love|She dated Brian until his patience confused her.|7x1
carolyn|cleveland|love|Cleveland wanted to marry her before she cheated on him.|7x1
carolyn|quagmire|love|Cleveland found the two of them together.|7x1
rita|brian|love|They were engaged until he cheated on her.|8x4
rita|lois|knows|Lois hosted the dinner where Rita was pressed about her age.|8x4
kate|brian|love|She dated him without knowing that he was a dog.|10x11
kate|stewie|knows|She met him as Brian's supposed nurse.|10x11
tracy-flannigan|brian|love|Old flames with a son he never knew about.|6x11
tracy-flannigan|dylan-flannigan|family|Mother and son.|6x11
tracy-flannigan|peter|knows|Peter lobbied her to take Dylan home.|6x11
miss-emily|stewie|enemies|She taught his preschool class and injured his arm.|10x14
miss-emily|brian|love|He dated her and then turned her in.|10x14
ellie|brian|love|He won a dog show for the right to be with her.|16x10
ellie|stewie|knows|Stewie helped Brian compete for her.|16x10
seabreeze|carter|family|His prized racing dog until he cast her out.|3x13
seabreeze|brian|love|Brian ran off with her when she was expecting.|3x13
alana-fitzgerald|lois|enemies|A pupil who tried to have Lois killed and take her place.|20x17
alana-fitzgerald|peter|love|She came close to marrying him in Lois's absence.|20x17
alana-fitzgerald|joe|knows|Joe took her into custody at the church.|20x17
old-west|wild-west|family|Father and son with a yearly gunfight.|21x12
old-west|peter|friends|Peter coached him as a dad and sprang him from jail.|21x12
old-west|mayor-west|family|Uncle and nephew.|
nugget|meg|love|They paired off on a dating show and kept seeing each other.|23x5
nugget|giant-chicken|family|Son and father.|23x5
nugget|peter|enemies|Peter could not accept his rival's son dating Meg.|23x5
brick-baker|peter|enemies|Backyard neighbors who met in court over a sprinkler.|20x13
brick-baker|cleveland|friends|He sided with Cleveland over the ping-pong table.|20x16
billy-finn|peter|friends|A favor owed at sea turned into a very long visit.|10x14
billy-finn|lois|knows|He was an extended guest in her house.|10x14
cecil-pritchfield|stewie|knows|He counseled Stewie, who then let him die.|16x12
cecil-pritchfield|miss-tammy|work|Both work with the children at Stewie's preschool.|
franz-gutentag|herbert|enemies|Prisoner and camp commander, reunited decades later.|9x11
franz-gutentag|chris|friends|They bonded over puppets before Chris learned who he was.|9x11
franz-gutentag|peter|enemies|He locked Peter in the basement along with Chris.|9x11
bobby-briggs|joe|enemies|He shot Joe, who hunted him for years.|11x5
bobby-briggs|quagmire|enemies|Quagmire helped chase him all the way to the border.|11x5
griffin-peterson|peter|knows|Peter was told that this was him in a former life.|7x16
griffin-peterson|quagmire|friends|He crossed the sea with a fellow exile who is Quagmire's double.|7x16
gretchen-mercer|peter|love|An old girlfriend who blackmailed him with a letter.|14x17
gretchen-mercer|lois|enemies|She pulled a gun on Lois at the post office.|14x17
evelyn|thelma|friends|Thelma's best friend.|12x12
evelyn|peter|friends|He saw a second mother, and she saw something else.|12x12
max-weinstein|peter|friends|He recovered Peter's money and showed him his faith.|3x22
max-weinstein|jim-kaplan|enemies|He made Kaplan return what he had swindled.|3x22
priscilla|james-woods|love|Girlfriend and boyfriend, though she was being paid.|9x1
priscilla|diane-simmons|enemies|Diane hired her for the scheme and later killed her.|9x1
stryker-foxx|peter|friends|Peter dropped everyone else for him.|16x2
stryker-foxx|quagmire|knows|Quagmire and the guys lost Peter to him for a while.|16x2
mr-fargus|peter|friends|His favorite teacher. Peter ran for the school board to save his job.|2x10
mr-fargus|lois|knows|Lois wanted the same school board seat that Peter was chasing for his old teacher's sake.|2x10
charmese|quagmire|love|They married by accident during a drunken outing, and she kindly let him go.|11x11
charmese|peter|knows|Peter played Quagmire's boyfriend to convince her that the marriage was hopeless.|11x11
sonja|quagmire|love|They shared the same tastes, right up until she took him prisoner.|12x3
sonja|ida-davis|love|She brought Quagmire's parent into the affair, to his lasting horror.|12x3
sonja|joe|enemies|She tried to shoot Joe with his own gun, but it had no bullets.|12x3
sonja|peter|enemies|Peter broke the computer that led Quagmire to her, then helped search for him.|12x3
mahmoud|peter|friends|They met while Peter was in the hospital, and Mahmoud then drew him into a bomb plot.|11x15
mahmoud|joe|enemies|Joe suspected him and sent Peter in with a hidden microphone.|11x15
mahmoud|quagmire|knows|Quagmire was not won over by a man who came to the Clam and would not drink.|11x15
eli-amish|meg|love|He sneaked out of Amish country to be with her, then went home without her.|10x7
eli-amish|peter|knows|His running away with the Griffins started a feud between his family and Peter.|10x7
deirdre-jackson|lois|enemies|She promised that Lois would die in round six, and that is the round she lost.|9x5
deirdre-jackson|peter|enemies|She humiliated Peter, which is what finally got Lois to fight her.|9x5
ross-fishman|lois|love|He is a former boyfriend whom Lois ran into again.|3x19
ross-fishman|peter|enemies|Peter tried to beat him to the top of Mount Everest and lost.|11x1
muddy-drawers|jerome|knows|Jerome tells his story and plays the part himself.|20x2
muddy-drawers|chris|knows|Chris is the silent sound engineer in the same set of musical tales.|20x2
george-townsend|brian|enemies|An old friend from Brian's stray days who wanted revenge for being left behind.|18x11
george-townsend|stewie|enemies|Stewie found the truth in his book and stopped the operation halfway through.|18x11
miss-tiggywinkles|doug|enemies|Doug wanted her gone and traded crimes with Stewie to get it done.|20x5
miss-tiggywinkles|brian|enemies|Brian took the job of getting rid of her and was clawed badly.|20x5
miss-tiggywinkles|stewie|enemies|Stewie agreed to remove her when he thought that she was a stuffed animal.|20x5
kitt-and-dog-holloway|brian|knows|Brian is half of the duo in the Old West spoof.|24x10
kitt-and-dog-holloway|stewie|knows|Stewie shares the stage with Brian as part of this act.|24x10
hudson|stewie|friends|Stewie buried his weapons so that the two of them could keep playing together.|17x3
hudson|brian|knows|Brian was jealous of him and threw away his party invitation to Stewie.|17x3
hudson|lois|knows|He walked up during a drone attack on Lois and saved her life without knowing it.|17x3
pouncy|meg|love|Meg took her in and adored her, just as the cat had planned.|19x19
pouncy|brian|enemies|Brian never trusted her, and he ended up fighting a whole pack of cats.|19x19
pouncy|quagmire|knows|Quagmire gave himself to the cats so that Meg could go free.|19x19
isabella|chris|love|They met at a water park, and he cared for her twins after she was deported.|15x19
isabella|consuela|family|Consuela is her aunt.|15x19
isabella|lois|knows|Lois insisted on taking the twins to Mexico so that Chris would stay in school.|15x19
courtney|quagmire|family|Father and daughter. They met at the prom, and a DNA kit confirmed it.|17x15
courtney|meg|knows|They went on a camping trip together with their fathers.|17x15
courtney|peter|knows|Peter came along with Quagmire on the father-daughter camping trip.|17x15
sujin|quagmire|love|They starred in a Korean soap together, and he fell for her again years later.|14x10
sujin|peter|knows|Peter thought that she and Quagmire went together like the Pac-Man couple.|14x10
kimi|quagmire|love|He met her online and brought her on a trip meant for couples.|13x18
kimi|peter|knows|A counselor paired them up, and her phone got them both caught.|13x18
lindsey|chris|love|She was his girlfriend, and she looked exactly like his mother.|10x13
lindsey|lois|knows|She could be Lois's double. Lois found out that she was seeing other boys.|10x13
lindsey|quagmire|knows|Quagmire bought her an outfit like Lois's once she and Chris split up.|10x13
charles-yamamoto|chris|enemies|Chris beat him in a hot dog contest, so he tried to kill him.|10x16
charles-yamamoto|stewie|enemies|Stewie saved Chris by scaring him to death with a Queen album.|10x16
charles-yamamoto|patrick-pewterschmidt|enemies|He let Patrick out so that Patrick would take the blame for his murders.|10x16
chadley|stewie|friends|Stewie pretended to be rich to impress him at school.|14x17
chadley|brian|knows|Brian helped Stewie borrow a mansion for his visit.|14x17
mac-bookpro|peter|knows|Peter plays him in a 1940s detective spoof.|20x9
mac-bookpro|lois|work|Lois plays the client who hires him to find her daughter.|20x9
mac-bookpro|stewie|enemies|Stewie plays the vengeful secretary at the end of his trail.|20x9
georgie-pizza-man|meg|knows|She climbed into his clothes to help hide that he was dead.|20x12
georgie-pizza-man|joe|friends|Joe ranks him fourth among his best friends.|20x12
georgie-pizza-man|chris|knows|Chris had a terrible plan for explaining away his death.|20x12
ivan-hacker|brian|enemies|He took over Brian's account to enjoy Brian's life from Russia.|21x19
ivan-hacker|meg|love|They married in Russia, but he was only after a green card.|21x20
joey-goodtimes|joe|knows|He is the party animal Joe turns into on sleeping pills, and they once traded places.|24x14
joey-goodtimes|bonnie|love|He got romantic with her in the kitchen, though it was partly with a raw chicken.|24x14
natalia-nanny|stewie|friends|She read him grim bedtime stories and protected him in a shootout.|16x3
natalia-nanny|barbara|work|Barbara hired her to look after the grandchildren.|16x3
natalia-nanny|lois|work|She gave Lois and Peter more free time together than they could stand.|16x3
antonio-monatti|chris|work|He made Chris an art star named Christobel, until every painting was of Peter.|2x11
antonio-monatti|peter|enemies|He bought a painting from Peter, then told Chris to stay away from him.|2x11
antonio-monatti|brian|knows|Brian says that they met in the 1970s.|2x11
arthur-valentine|chris|knows|Chris believed in him completely and was crushed when he died.|16x10
arthur-valentine|lois|knows|Lois tells Chris how he started Valentine's Day, though she and Peter invented him.|16x10
arthur-valentine|peter|knows|Peter helped to fake his death and then dressed up as him.|16x10
robot-brian|brian|enemies|Brian romanced this copy of himself, then could not stand it.|17x12
robot-brian|stewie|work|Stewie built him to show Brian how dull he is.|17x12
tatum-orphan|carter|family|Carter adopted her for the publicity and turned into a loving father.|21x15
tatum-orphan|lois|enemies|Lois was jealous of her, but went into the gorilla enclosure to rescue her.|21x15
tatum-orphan|barbara|family|Carter's adoption made Barbara her mother, at one end of a very long dinner table.|21x15
hammer-millennial|peter|work|He tried to make Peter cool enough for millennials, and Peter got his job when he died.|16x18
hammer-millennial|mayor-west|knows|The mayor read from a gossip blog at his funeral.|16x18
heather-mannequin|chris|love|Chris built her himself and sent her flowers.|13x11
heather-mannequin|lois|enemies|Lois was jealous of her, stabbed her, and buried her in the woods.|13x11
heather-mannequin|peter|knows|Peter's detective agency solved its first case by finding her.|13x11
sheldon-turtle|stewie|enemies|Stewie took him in as a pet, and he turned out to be evil.|11x6
sheldon-turtle|meg|knows|He saved her life by accident when he switched her pills.|11x6
lyle-robot|stewie|friends|Stewie built him to replace Brian, then was told that he was not smart enough.|14x3
lyle-robot|brian|enemies|Brian turned a hose on him and his two robot friends.|14x3
lyle-robot|herbert|knows|Herbert found the broken robots on a mattress and thought that it was a trap.|14x3
scotty-jennings|stewie|friends|They met at a library sing-along and stayed friends until he got better.|10x12
scotty-jennings|lois|knows|Lois took him from his parents to get him treated.|10x12
scotty-jennings|hartman|knows|Dr. Hartman diagnosed his illness and said that it needed quick treatment.|10x12
janet-daycare|stewie|love|Stewie loved her, and she loved his cookies.|2x15
janet-daycare|brian|knows|Brian teased Stewie about his crush on her.|2x15
kent-lastname|meg|love|Meg adored him, but he was not interested in girls.|11x7
kent-lastname|chris|knows|He liked Chris, and Meg tried to set them up.|11x7
kent-lastname|stewie|knows|Stewie was convinced that he was the brother Kent liked.|11x7
oscar-bear|stewie|love|He was Stewie's first teddy bear.|12x3
oscar-bear|rupert|enemies|His return from storage made Stewie question his loyalty to Rupert.|12x3
stephanie-bully|lois|enemies|Lois thought that she was a bully, but she had always been a fan.|21x19
stephanie-bully|quagmire|love|They met on Tinder, and he brought her along on a double date with the Griffins.|21x19
stephanie-bully|peter|knows|She was playing catch with Peter when she knocked Lois into a pool.|21x19
bertram|peter|family|Bertram exists because Peter knocked over a rack of donated samples and put them back himself.|4x22
buzz-killington|joe|knows|He tried out for Joe's spot in the group after Joe got new legs and moved on.|6x3
kool-aid-man|judge-blackman|knows|He smashed through a wall into the Judge's courtroom during Peter's fraud trial.|1x1
kool-aid-man|evil-stewie|enemies|The evil clone lured him in for his usual entrance, then smashed him and drank the spill.|9x12
kool-aid-man|stewie|knows|A time-traveling Stewie met him outside the courtroom and ruined his big entrance.|10x5
conway-twitty|lois|knows|Peter tried to calm her down with one of his very long songs. It did not work.|7x9
conway-twitty|meg|knows|He was the entertainment when Meg's groom left her standing at the altar.|6x7
conway-twitty|god|knows|God passed along his request that Peter quit using him as a gag.|12x13
god|peter|knows|God stepped in to tell Peter that Conway Twitty wanted the gags to stop.|12x13
god|meg|knows|Meg begged to be struck down, and God was about to oblige when his phone rang.|2x12
jesus|lois|knows|He came to dinner at her house and performed a miracle on her figure.|7x2
jesus|brian|knows|Brian met him in person and still was not ready to believe.|7x2
judge-blackman|stewie|knows|Stewie used a mind control device on him to save Peter from prison.|1x1
judge-blackman|lois|knows|Lois pleaded with him to spare Peter after the welfare fraud verdict.|1x1
judge-blackman|joe|knows|Joe was sentenced for posing as a veteran, and the Judge let him serve in the Coast Guard.|16x14
judge-blackman|cleveland|knows|He let Cleveland trade the Marines for the Coast Guard after the fake veteran scandal.|16x14
greased-up-deaf-guy|brian|knows|Brian and Stewie got their drugs from him when they set up Jake Tucker.|4x1
greased-up-deaf-guy|stewie|knows|He was the supplier behind Stewie's plot against a classmate of Chris's.|4x1
greased-up-deaf-guy|jonathan-weed|knows|Catching him was the big contest at the picnic for Mr. Weed's toy factory.|3x1
greased-up-deaf-guy|peter|knows|Chasing him was the challenge at the toy factory picnic, and Peter won a paid vacation there.|3x1
jake-tucker|brian|enemies|Brian helped plant drugs in his locker after Jake's liquor got Chris in trouble.|4x1
derek-wilcox|james-woods|knows|Derek was a guest at Woods's mansion and never left it alive.|9x1
derek-wilcox|tom-tucker|knows|The award that killed Derek was planted in Tom's bedroom to make Tom look guilty.|9x1
derek-wilcox|peter|knows|One trick photo on Derek's phone had Peter convinced that he was a god.|9x1
priscilla|tom-tucker|knows|She was an intern at his station, and her body turned up in his room.|9x1
diane-simmons|joyce-kinney|enemies|Joyce got the anchor chair that Diane was being pushed out of for someone younger.|9x2
diane-simmons|jillian|enemies|Diane murdered Jillian's husband, Derek, to keep her scheme going.|9x1
tom-tucker|james-woods|enemies|Peter was managing Tom's film comeback until he dropped him to represent Woods.|10x13
jillian|olivia-fuller|knows|They sat across from each other on a painful double date with Brian and Stewie.|5x7
olivia-fuller|rupert|knows|Rupert was the officiant when she married Stewie.|5x7
rupert|chris|knows|Rupert was Chris's bear first, and back then his name was Skippy.|19x2
rupert|miss-tammy|knows|She lets Stewie use the last name Griffin-Suarez at preschool out of respect for the bear.|20x8
consuela|joe|knows|The Griffins got rid of her by knocking her out and dropping her on his porch.|8x8
consuela|penelope|work|She was the maid at Penelope's house and dusted her weapon collection.|10x19
consuela|peter|work|Peter's family hired her as a maid and found that firing her was much harder.|8x8
consuela|tom-tucker|knows|He had to break it to her that Quahog's space program does not serve cheese.|23x15
consuela|chris|knows|She is his ex-girlfriend's aunt, and her hidden trackers led her to him in the desert.|15x19
seamus|peter|friends|Seamus lent him a boat for an anniversary dinner on the water.|22x5
seamus|meg|knows|They competed for a place on the Mars rocket, and his wooden limbs cost him the job.|23x15
seamus|jake-tucker|knows|They were rivals for the organist job at the Griffins' church.|5x15
fjurg-van-der-ploeg|mort|knows|The baker beat Mort in a pie contest and took first place.|18x3
bruce|francis|knows|A hypnosis session with Bruce uncovered that Francis was not Peter's real father.|5x10
bruce|tatum-orphan|knows|Bruce volunteered at the orphanage where Carter found her.|21x15
bruce|scotty-jennings|knows|Scotty was at the library sing-along that Bruce was leading for the kids.|10x12
scotty-jennings|mayor-west|knows|The mayor had Scotty's face put on a fancy electronic milk carton while he was missing.|10x12
scotty-jennings|joe|work|Joe and his officers caught up with him at the hospital after Lois kidnapped him to get him treated.|10x12
loretta|cleveland-jr|family|Mother and son. Her will left him everything and barred him from spending any of it on his father.|2x5
loretta|peter|knows|Peter once called Cleveland in her voice and claimed that her death was a tax dodge.|12x18
loretta|donna-tubbs-brown|knows|Cleveland's first wife and his second. Donna became stepmother to Loretta's son.|
loretta|carolyn|knows|Brian lured Loretta back to town to break up Cleveland and Carolyn.|7x1
herbert|peter|knows|Herbert saw him from behind in shorts, took him for a teenager, and paid to have him mow the lawn.|17x8
rallo-tubbs|peter|knows|Peter made a remark at dinner, and Rallo came straight back with a crack about his weight.|8x19
rallo-tubbs|stewie|friends|Rallo turned out to support Stewie when his peanut butter ad premiered.|14x11
roberta-tubbs|peter|knows|Peter was confused enough to ask Cleveland if she was his wife.|15x16
roberta-tubbs|cleveland-jr|family|Stepsister and stepbrother since her mother married his father.|
donna-tubbs-brown|peter|knows|Peter threatened to tell her about the stripper at Cleveland's bachelor party.|13x13
mickey-mcfinnigan|francis|knows|Francis brought up a son who was really Mickey's.|5x10
karen-griffin|lois|family|Sisters-in-law. Karen came to stay with Lois's family for Thanksgiving.|14x6
thelma|lois|family|Lois is her daughter-in-law and lives with an escape pod built for Thelma's visits.|2x2
marguerite-pewterschmidt|barbara|family|Barbara married into the family. Marguerite was the aunt of her husband, Carter.|2x1
carol-west|peter|family|His sister-in-law. Peter had to deliver her baby when the doctor passed out.|3x11
ida-davis|mayor-west|knows|Stationery from the hotel where she met Brian helped prove that the mayor was innocent.|11x16
patrick-pewterschmidt|chris|family|Uncle and nephew. Patrick worked out that the killer at Chris's camp was after the boy.|10x16
patrick-pewterschmidt|joe|enemies|Joe rushed to arrest him for the camp murders and later faked a fight to explain his escape.|10x16
barbara|tricia-takanawa|enemies|Tricia had an affair with Barbara's husband while Barbara was shut away in a hospital.|15x8
carter|joe|enemies|Carter would not help with the debt from Susie's birth, so Joe nearly helped to rob his vault.|7x7
carl|mayor-west|knows|Carl sat on the jury at his murder trial and tried to hide that he cannot read.|11x16
carl|stewie|knows|Carl was in on Brian's plan to scare him with a Queen album.|10x16
jerome|chris|knows|Chris fell for his daughter, Pam, and Jerome forbade her to see him.|12x18
evil-monkey|peter|friends|The monkey helped Peter and Chris become close again before he moved out.|8x5
susie-swanson|peter|knows|Her one visible move before she was born was a kick, and Peter took it.|3x7
elle-hitler|brian|love|Stewie tried to fix the two of them up.|6x2
elle-hitler|hartman|love|Stewie played matchmaker, and she picked the doctor for his money.|20x7
elle-hitler|principal-shepherd|love|He was the suitor she passed over at the mansion hotel.|20x7
elle-hitler|peter|knows|Peter was backing her for mayor when he set fire to her library with her inside.|19x7
hartman|brian|knows|He looked over Brian's kidneys as a donation for Peter and decided that they were no good.|9x8
hartman|lois|knows|He told her that he was getting married and changing his name to Dr. Ramirez.|17x10
stella|quagmire|knows|Meeting her gave him the idea for a ladies' night for women with disabilities.|10x11
kate|quagmire|knows|She met Brian at a ladies' night that Quagmire had organized.|10x11
angela|lois|knows|Angela was the ring girl when Lois fought for the title.|9x5
angela|deirdre-jackson|knows|Angela carried the round cards at Deirdre's fight with Lois.|9x5
preston-lloyd|lois|knows|Lois and Peter cheated in an egg toss to win five nights at his cabin in Maine.|22x10
max-weinstein|lois|knows|He recovered the rainy day money that Peter had blown on volcano insurance.|3x22
gina|chris|enemies|She told him that he smelled like Fred Flintstone's backside.|7x13
beth|quagmire|knows|She was there when he brought a shopper back to life with CPR.|4x3
esther|kent-lastname|knows|Esther was the friend who pushed Meg to ask him out.|11x7
lou-spinazola|principal-shepherd|knows|Neighbors. The principal's home faces the building that Lou manages.|16x8
joan-quagmire|lois|work|Peter won a game show, and Lois's house came with Joan as a maid for a week.|4x21
eddie-the-ostrich|chris|knows|The bird provided the laughter when Chris turned into Sheldon Cooper.|16x1
billy-finn|principessa|knows|The dolphin and the cat share a cowboy song with the show's other animals.|19x7
bud-swanson|susie-swanson|family|Grandfather and granddaughter, through his son Joe.|14x2
doug-the-pimple|brian|enemies|The pimple had Chris wreck Brian's dinner with his Bachelorette date.|4x7
doug-the-pimple|joe|enemies|Joe's porch got a burning bag because the pimple told Chris to leave it there.|4x7
brooke-roberts|chris|knows|She came to dinner, and Chris humiliated her on orders from his own pimple.|4x7
brooke-roberts|stewie|knows|Stewie invited her back years later to tell Brian where he went wrong.|11x12
carolyn|stewie|knows|Stewie told Brian to go slowly with her, and that advice lost her.|7x1
rita|stewie|knows|He put her on the guest list when he gathered the women from Brian's past.|11x12
tracy-flannigan|stewie|knows|Stewie brought her in to help explain what is wrong with Brian's love life.|11x12
alana-fitzgerald|stewie|enemies|She won over nearly every Griffin but admitted that she had never liked him.|20x17
alana-fitzgerald|brian|knows|Brian confronted her for Lois, and she easily threw him off the subject.|20x17
old-west|chris|friends|He practiced being a good father on Chris while camping behind the Griffins' house.|21x12
brick-baker|joe|friends|Brick won Joe over with show tickets, and then heard about nothing but Peter.|20x13
brick-baker|quagmire|friends|Quagmire spent a day on Brick's slip and slide while Peter was left out.|20x13
griffin-peterson|lois|love|Peterson's lost bride, Lady Redbush, is the image of Lois.|7x16
griffin-peterson|stewie|enemies|Stewie's royal double, King Stewart, stole Peterson's bride and shipped him overseas.|7x16
griffin-peterson|meg|love|Peterson's colonial wife is a double of Meg. He shot her when his true love came back.|7x16
griffin-peterson|joe|friends|Peterson befriended a man just like Joe on the ship to America.|7x16
gretchen-mercer|meg|knows|Meg was the one who worked out what Gretchen's text to Peter really meant.|14x17
george-townsend|peter|knows|He held a grudge because Brian abandoned him to go and live with Peter.|18x11
pouncy|peter|friends|Peter let the cat introduce a cutaway herself.|19x19
isabella|quagmire|knows|Quagmire flew a plane to Mexico to get her family out, and crooked police stole it.|15x19
isabella|stewie|knows|Stewie talked Chris into asking her on a date.|15x19
lindsey|mort|knows|Quagmire sent Mort home in his Lois outfit once Lindsey was there to wear one.|10x13
chadley|lois|knows|Lois took a mail job to afford the school that he and Stewie attended.|14x17
georgie-pizza-man|peter|knows|He died in Peter's bathroom, so Peter's family finished his route to cover it up.|20x12
joey-goodtimes|quagmire|knows|Joey shows up whenever Joe takes one of Quagmire's old Navy sleeping pills.|24x14
oscar-bear|lois|knows|Lois dug him out of storage and brought him back into Stewie's life.|12x3
jeffrey|lois|knows|Lois tossed a cheesecake into the sea in Bermuda, and it drew the sharks that killed him.|23x13
jeffrey|quagmire|knows|Quagmire helped to dump the cheesecake that brought the sharks to Jeffrey.|23x13
courtney|anna-lee-quagmire|family|Half sisters. Quagmire is the father of both.|17x15
pam-jerome|chris|love|She kissed him by a lobster tank, and they ran off to a motel together.|12x18
pam-jerome|jerome|family|Her father, who banned her from seeing Chris and later gave in.|12x18
pam-jerome|meg|knows|Classmates. Meg found the note about her escape with Chris.|12x18
pam-jerome|lois|knows|Lois was so nervous on meeting her that she brought up voting for Barack Obama.|12x18
mike-pulaski|meg|enemies|She spilled lunch on him, and he scheduled a fight.|12x4
mike-pulaski|neil-goldman|enemies|Meg watched him rough up Neil before he turned on her.|12x4
mike-pulaski|quagmire|enemies|Quagmire trained Meg to beat him because he had once been bullied too.|12x4
julie-jolly-farm|stewie|love|Stewie adored her, but she only knew him as a girl named Karina.|8x13
julie-jolly-farm|brian|knows|Brian took Stewie to the audition that led to meeting her, and heard all about the crush.|8x13
anthony-boyfriend|meg|love|Her boyfriend, until her mother took an interest in him.|8x13
anthony-boyfriend|lois|enemies|Lois sent Meg away on an errand so that she could kiss him.|8x13
anthony-boyfriend|hartman|knows|Dr. Hartman examined him and found him perfectly normal.|8x13
kyle-paperboy|chris|enemies|He took over a paper route customer from Chris and pushed him down.|5x11
kyle-paperboy|peter|enemies|Peter beat him up for being rude, then had to apologize.|5x11
kyle-paperboy|herbert|knows|Herbert picked him as the new paperboy.|5x11
michael-milano|meg|love|She met him when she came out of a coma, and they nearly got married.|6x7
michael-milano|peter|enemies|Peter spied on his dates and later came after him with a shotgun.|6x7
michael-milano|lois|knows|Lois urged Peter to get to know him instead of scaring him away.|6x7
scott-boyfriend|peter|love|Peter left Lois to be with him until a medical experiment wore off.|7x8
scott-boyfriend|lois|knows|Lois gave Peter up and sent him back to Scott.|7x8
scott-boyfriend|brian|knows|Brian had to tell him where Peter had been taken.|7x8
sam-southern|chris|love|Best friends, then a kiss, and then Chris found out that Sam was a girl.|3x12
sam-southern|peter|knows|Peter insulted a Civil War show, so her father ended her friendship with Chris.|3x12
sam-southern|brian|knows|Brian overheard Chris writing about her in his journal and gave him advice.|3x12
nora-police|joe|love|His police partner, whose kiss nearly cost him his marriage.|10x23
nora-police|bonnie|enemies|Bonnie was ready to divorce Joe when she found out about her.|10x23
nora-police|quagmire|knows|Quagmire and Peter pushed Joe to have a fling with her.|10x23
amanda-barrington|chris|love|Dating her got his whole family into her club.|11x22
amanda-barrington|reginald-barrington|family|They belong to the family that owns the Barrington Country Club.|11x22
amanda-barrington|peter|knows|Peter got thrown out of her family's club, and that ended her romance with Chris.|11x22
reginald-barrington|carter|knows|Carter tried so hard to be his friend that he lost his membership.|11x22
reginald-barrington|peter|knows|He gave Peter the place in the club that had been Carter's.|11x22
liza-baby|bruce|family|One of her two fathers.|22x1
liza-baby|jeffrey|family|Her other father, who flicks the lights to help her sleep.|22x1
liza-baby|meg|knows|Meg gave birth to her as a surrogate and had trouble letting her go.|22x1
liza-baby|hartman|knows|He delivered her with a bag from Panda Express.|22x1
seymour-crook|meg|love|Her getaway partner, who turned out to be all in her head.|20x15
seymour-crook|chris|knows|Chris had to explain to his sister that Seymour was never there.|20x15
gonzo-parrot|peter|friends|Peter adopted him as an old bird and loved him right up to the matzo.|21x16
gonzo-parrot|joe|knows|Joe found out that he used to belong to Hitler.|21x16
gonzo-parrot|lois|knows|Lois called Animal Control to have him taken away.|21x16
dottie-airbnb|lois|enemies|Lois stole her shampoo and then blackmailed her into changing a bad review.|21x17
dottie-airbnb|bonnie|knows|Bonnie teased Lois about the bad review from Dottie.|21x17
becky-widow|peter|love|They met at the park, and he let her think that Lois was dead.|21x13
becky-widow|stewie|knows|He was brought along on playdates with her son, T.J.|21x13
becky-widow|lois|knows|She mistook Lois for Peter's mother. Lois told her that she could do better than Peter.|21x13
becky-widow|brian|knows|One round of petting was enough to win Brian over.|21x13
holly-and-kyle|brian|love|He dated Holly, helped Kyle build a race car, and stayed on as the babysitter.|19x11
holly-and-kyle|chris|knows|Brian first met Holly while Chris was shopping for shoes.|19x11
holly-and-kyle|stewie|knows|Stewie talked Brian into going to Kyle's derby after the breakup.|19x11
brad-swimmer|stewie|enemies|Stewie could not outswim him, so he tried to blow him up.|4x28
lady-redbush|griffin-peterson|love|A king kept them apart until she crossed the ocean to find him.|7x16
lady-redbush|king-stewart|enemies|He lied to her about Griffin's death so that he could marry her.|7x16
king-stewart|griffin-peterson|enemies|He exiled Griffin, stole his bride, and lost her again in a talent show.|7x16
shellie-barnes|principal-shepherd|love|They split up over adding a Pizza Hut to their Taco Bell.|23x2
shellie-barnes|lois|knows|Lois found her on Facebook and talked Shepherd into visiting.|23x2
heddy-toothbrace|mac-bookpro|love|She hired him to find her daughter, and they ended up engaged.|20x9
heddy-toothbrace|lois|knows|Lois plays her in the detective story.|20x9
blofella|stewie|knows|Stewie plays him in the spy spoof.|22x12
blofella|lois|enemies|Lois plays Agent Alice, whom he holds captive on a hotel roof.|22x12
amber-carny|peter|enemies|She stole his family's mail to get back at Brian.|21x9
frances-waitress|peter|knows|He had a crush on her and claimed that he had no wife.|24x5
frances-waitress|lois|enemies|Lois helped kidnap her and dump her in Denver.|24x5
frances-waitress|bonnie|enemies|Bonnie was in on the plan to drive her out of Quahog.|24x5
frances-waitress|donna-tubbs-brown|enemies|Donna joined Lois and Bonnie in carting her off to Denver.|24x5
frances-waitress|jerome|work|She waited tables for him, and he told the guys that she was gone.|24x5
carmen-perez|brian|love|His new Cuban accent wrecked the romance at her cousin's wedding.|24x9
carmen-perez|stewie|knows|Stewie gave Brian a voice gadget to wear around her.|24x9
amber-carny|brian|love|They got together at a carnival, and she left him because they had nothing in common.|21x9
ladawn-babysitter|stewie|knows|He fell for his babysitter, got her fired, and regretted it.|4x8
ladawn-babysitter|lois|work|Lois hired her and fired her over a party that never happened.|4x8
ladawn-babysitter|meg|knows|She was hired because Meg was tired of babysitting Stewie.|4x8
naomi-and-dale|lois|friends|Naomi was her college roommate, and the couple asked her to be their surrogate.|8x0
naomi-and-dale|peter|knows|Peter hoped that their visit would be a very different kind of evening.|8x0
naomi-and-dale|meg|knows|Meg offered to carry their baby in place of her mother.|8x0
tori-and-vic|brian|love|He had an affair with Tori and posed as a pet to fool Vic.|14x8
tori-and-vic|stewie|knows|Stewie ran into Vic walking Brian on a leash and later led the rescue.|14x8
tori-and-vic|chris|knows|Chris was on the team that freed Brian from their yard.|14x8
hendersons|brian|family|They owned him before the Griffins, and a microchip proved it.|19x16
hendersons|peter|enemies|Peter broke into their home and kicked them to get Brian back.|19x16
hendersons|joe|knows|Joe arrested Peter for the attack on them.|19x16
emma-vet-nurse|brian|love|She put in his tracking chip, and he faked being religious to date her.|22x15
emma-vet-nurse|stewie|knows|The chip she gave Brian let Stewie track him through time.|22x15
padma-tech-support|brian|love|He flew to India for her, and she decided against marrying him.|14x20
padma-tech-support|stewie|knows|Stewie went along to India to help Brian find her.|14x20
miles-musket|griffin-peterson|knows|Two rival stories name each of them as the founder of Quahog.|7x16
miles-musket|peter|knows|Peter played the clam in his legend and later went hunting for his treasure.|12x1
miles-musket|stewie|knows|A waiter gave Stewie a placemat said to be his treasure map.|12x1
quiet-burp|lucy-stools|love|He fell for the very thief he was chasing.|24x10
quiet-burp|vivienne-tycoon|work|Burp's gang was paid to protect his money and lost it.|24x10
quiet-burp|kitt-and-dog-holloway|knows|Their gold blast crushed the gang that was chasing him.|24x10
lucy-stools|vivienne-tycoon|enemies|She robbed him to help the people his bone saws had hurt.|24x10
lucy-stools|kitt-and-dog-holloway|knows|They turned her old schoolhouse into a nightclub.|24x10
vivienne-tycoon|kitt-and-dog-holloway|knows|He was flattened by the rocks they blew loose.|24x10
guillermo-softball|jonathan-weed|work|Mr. Weed hired him to win a softball game.|1x5
guillermo-softball|peter|work|Peter injured him in practice and had to replace him.|1x5
guillermo-softball|joe|knows|Joe took his spot on the softball team.|1x5
dr-kaplan|brian|knows|The psychiatrist who told Brian that he was in love with Lois.|2x4
dr-kaplan|lois|knows|She turned out to be the answer to his toughest case.|2x4
meredith-nanny|lois|knows|She raised Lois until Carter sent her away.|20x7
meredith-nanny|carter|love|He had an affair with her and then fired her.|20x7
meredith-nanny|barbara|enemies|She lost her job because Barbara found out about the affair.|20x7
bertram|brian|enemies|Brian followed him to the Renaissance to keep him from erasing Stewie.|9x16
sheldon-turtle|rupert|enemies|The turtle left Rupert's head in a box for Stewie to find.|11x6
fouad|angela|work|She was his boss at the brewery.|
fouad|opie|work|Coworkers at the brewery.|
fouad|vern-and-johnny|knows|They sat together on a bench of retired characters in one of Stewie's dreams.|14x15
vern-and-johnny|jim-kaplan|knows|Stewie dreamed about them all on a bench for characters the show had dropped.|14x15
ricardo|mayor-west|enemies|The mayor tried to ban same-sex marriage just before his wedding.|4x25
quagmires-kids|anna-lee-quagmire|family|She is one of the many, left on his doorstep as a baby.|8x6
quagmires-kids|courtney|family|She is another of his children, found years later.|17x15
doug|lois|knows|She hit him with her car outside the preschool.|20x1
doug|peter|knows|Peter helped build him a treehouse to avoid a lawsuit.|20x1
doug|brian|knows|Brian got roped into the chores that Doug invented to have company.|20x1
paddy-tanniger|big-fat-paulie|knows|Fellow passengers on the ship of dead characters in Peter's coma.|18x17
cecil-pritchfield|ross-fishman|knows|Both of them sail on the cruise for the dead that Peter imagines.|18x17
holden-caulfield|meg|knows|He appeared the moment she pulled the beard off a mall Santa.|18x9
miss-emily|jillian|knows|Stewie invited them both to a gathering of Brian's old flames.|11x12
seabreeze|stewie|knows|He had her over with the rest of Brian's exes.|11x12
seabreeze|peter|knows|Brian's fling with her cost Peter his new friendship with Carter.|3x13
kimi|lois|knows|Lois got jealous when a counselor paired Kimi with Peter.|13x18
charmese|joan-quagmire|knows|Both of them were married to Quagmire.|11x11
evelyn|quagmire|knows|She made him and the others so uneasy at the Clam that they walked out.|12x12
ivan-hacker|stewie|enemies|Stewie went to Russia with Brian to track him down.|21x19
buzz-killington|quagmire|knows|He tried out for the group of friends after Joe could walk again.|6x3
bonnie|donna-tubbs-brown|friends|They stay home with Lois and get silly while their husbands sit in a jail down south.|10x8
donna-tubbs-brown|quagmire|friends|They go jogging together once a week, and it is on the calendar.|21x3
donna-tubbs-brown|joe|knows|A couples counselor swapped everybody around, and they ended up paired together.|13x18
bonnie|quagmire|knows|A couples counselor made them partners for part of a very bad trip.|13x18
cleveland|lois|knows|A couples counselor traded the partners around and put the two of them together.|13x18
cleveland|jerome|friends|Jerome bought him a beer after the other guys left him with the check.|14x19
jerome|mort|knows|Mort signed him up to help the pharmacy's softball team beat the Clam.|11x19
jerome|vinny|enemies|Vinny said something to him that was so rude that even the DVD bleeps it.|12x6
hartman|ida-davis|knows|He performed her surgery, which is not one of his usual three or four specialties.|8x18
hartman|susie-swanson|knows|He delivered her, because he does every job in that hospital.|7x7
hartman|cleveland-jr|knows|Somebody tried to rob him, and Cleveland Jr. was the one who fired the shot.|16x4
hartman|tom-tucker|knows|Tom was holding up their jury's decision until he put Tom in his place.|11x16
hartman|james-woods|enemies|Woods mixed up the bones of his office skeleton, and his anatomy has not been the same since.|9x1
hartman|mayor-west|knows|One strange checkup made him wonder about the mayor.|11x16
hartman|carter|knows|They sound exactly the same, and it took Peter to point it out to them.|6x3
hartman|stewie|knows|He read Stewie's chart wrong and told him that he would always be short.|14x2
hartman|chris|knows|He stopped by while Chris was recovering in the hospital, hoping that his heart was available.|19x2
hartman|bruce|knows|He was there when Bruce's baby was born, and he was hurt that nobody brought him a gift.|22x1
joyce-kinney|tricia-takanawa|work|Tricia promoted a book about throwing things out on Joyce's talk show.|17x18
neil-goldman|tom-tucker|work|Neil was an intern at the station and got his kiss with Meg on the news.|3x8
neil-goldman|jake-tucker|knows|Meg brought Jake along to make him jealous, and Jake came for the presents.|4x8
neil-goldman|ruth-cochamer|knows|A moody reboot has them working out who killed Meg.|18x4
jasper|mayor-west|enemies|West banned gay marriage just as he was planning his own wedding.|4x25
brian|bruce|enemies|He and Stewie went to war with Bruce over sales at the flea market.|22x3
bruce|stewie|friends|Bruce and his friends liked him so much on vacation that they took him up a volcano.|23x13
jeffrey|stewie|friends|He spent a whole vacation with Jeffrey and Bruce and was invited on their hike.|23x13
bruce|lois|friends|She did not think that he was right for Meg until she had dinner with his parents.|19x6
mayor-west|quagmire|knows|He ran for the late mayor's job only to spoil it for Brian.|17x20
mayor-west|principal-shepherd|knows|The school that Shepherd runs is named for him.|17x20
james-woods|mayor-west|knows|The town took Woods's name off the high school and gave it to the late mayor.|17x20
james-woods|principal-shepherd|knows|Shepherd ran the school that was named after him for years.|18x20
mayor-west|seamus|knows|He took the late mayor's place in the opening song.|18x1
mayor-west|deirdre-jackson|knows|She crashed the party that he threw for Lois, looking for a fight.|9x5
mayor-west|stewie|enemies|He and Brian chased the mayor to Russia, because the mayor was a sleeper agent.|8x3
mayor-west|cleveland|knows|He was the mayor's therapist for one session, and he did not enjoy what he learned.|13x13
wild-west|joe|friends|He came to the rescue when a scooter trip with the guys went wrong.|21x10
wild-west|cleveland|friends|He toughened up Cleveland and the others at his ranch, and then a bear came.|20x19
wild-west|meg|knows|His campaign ad describes her as though she were a pickup truck.|19x7
wild-west|bruce|knows|Bruce got a little faint watching him coil up a garden hose.|19x7
old-west|joe|knows|He listens to Joe's podcast, and he has the same trouble with the discount code.|21x12
fouad|brian|knows|Brian heard him laughing off screen and was surprised that he still lived in town.|21x10
fouad|doug|knows|He could be heard off screen, reacting to Doug's wordplay.|21x10
brian|consuela|knows|He ran into her car and suddenly needed a lot of money.|16x15
herbert|meg|knows|She offered him a free concert ticket, and even he said no.|23x15
jillian|james-woods|enemies|Her husband was murdered at his dinner party.|9x1
muriel-goldman|peter|knows|She shows up in his imagination to say that they could have had a fling.|20x13
stacy-tucker|thelma|knows|Thelma started to date Tom after Stacy's marriage to him was over.|5x2
jake-tucker|thelma|knows|She dated his father for a while, after his parents had split up.|5x2
jake-tucker|peter|knows|His father dated Peter's mother, so for a while they had a dad in common.|5x2
greased-up-deaf-guy|donna-tubbs-brown|knows|She has talked about him, but she gets his name a little wrong.|9x8
nigel-pinchley|peter|enemies|He burned down his own bar, and Peter went to jail for it.|3x4
griffin-peterson|seamus|knows|A man who looks just like Seamus sailed with him to found Quahog.|7x16
boston-stewie|meg|knows|He turns up at her house while she runs an online business with Chris.|22x6
boston-stewie|chris|knows|He comes to stay while Chris is busy sitting on food for money.|22x6
mort|meg|friends|He threw a smoke bomb and sent her and Lois to the returns department.|22x7
mort|lois|friends|She had something to return, and his returns department turned out to be an empty field.|22x7
mort|stewie|knows|He got lost in Stewie's time machine and had to be brought home from 1939.|7x3
mort|brian|enemies|He and Stewie went after the $10,000 reward on Mort's head.|16x19
tom-tucker|stewie|knows|Tom used the baby's bad behavior against Peter to get him fired.|4x28
tom-tucker|seamus|knows|They sang an Alanis Morissette song together to win Lois over.|18x6
joe|principal-shepherd|knows|He rode along on a tour that Shepherd gave with a pedal bus and a headset.|21x12
joe|brian|friends|He got Brian a job finding drugs for the police, and then he had to deal with the results.|3x1
connie-damico|joe|enemies|He worked out that her murder was a trick and that Lois was innocent.|18x10
ricardo|stewie|knows|They meet at the wedding in a scene that was cut, and Stewie answers him in Tagalog.|4x25
kevin-swanson|quagmire|knows|They were teammates on a kids' team that neither one of them should have been on.|18x2
meg|principal-shepherd|work|He coaches her basketball team, and he is not having a good year.|21x14
meg|susie-swanson|knows|She babysat while Bonnie was away, and mostly paid attention to Joe.|9x12
meg|diane-simmons|work|She worked as an intern at the station where Diane read the news.|3x8
chris|cleveland-jr|knows|Peter coached Cleveland Jr. at golf and left his own son out of it.|2x21
chris|angela|work|She liked his work at the brewery so much that she fired his father.|9x13
angela|mort|knows|Peter secretly paid him to take his place with her.|8x14
angela|carter|work|He bought the brewery, which made him her boss.|15x8
quagmire|stewie|friends|Stewie hid in his suitcase and ended up in Paris, and they got along very well.|21x7
quagmire|meg|knows|She was turning into a cat lady, and he gave himself up to the cats to save her.|19x19
cleveland|stewie|friends|They have talked about fashion together, so he must understand every word.|17x12
joe|stewie|friends|He and Cleveland chatted with him about clothes as if it were perfectly normal.|17x12
barbara|chris|family|She is his grandmother, and she asks Lois whether he has diabetes.|21x15
barbara|stewie|family|She is his grandmother, and he and the family lived with her after he burned the house down.|18x3
carter|stewie|family|He is Stewie's grandfather, and Stewie was slow to work that out.|11x3
francis|meg|family|He raised her father, and he died at her birthday party.|5x10
carol-west|patrick-pewterschmidt|family|They are brother and sister, and Lois is the third.|4x17
carol-west|stewie|family|She is his aunt, and she keeps getting married.|9x15
marguerite-pewterschmidt|stewie|family|She was his mother's great-aunt, and she left the family a mansion.|2x1
stu-griffin|stewie|family|They are the same person, about 30 years apart.|4x30
stu-griffin|lois|family|She is still his mother in the future.|4x30
francois|bonnie|love|He courted her in Paris, but a call to Joe brought her home.|9x17
francois|joe|enemies|He tried to win Joe's wife while Joe was home in Quahog.|9x17
francois|lois|knows|She walked in and found him with Bonnie.|9x17
daggermouth|peter|enemies|Peter hunted it for the reward and found out that it was a robot.|3x10
daggermouth|salty|work|Salty built it to sell merchandise.|3x10
daggermouth|seamus|knows|Seamus warned Peter about it.|3x10
salty|peter|knows|He paid Peter $50,000 to keep quiet about the robot fish.|3x10
hennessey|peter|enemies|He tormented Peter and gave him bad directions on purpose.|3x10
black-knight|peter|enemies|Peter's childhood hero became his rival, and Peter beat him in a joust.|3x9
black-knight|mort|enemies|Mort ran from their joust and then had his car towed.|3x9
dallas-portland|tom-tucker|enemies|He took Tom's job at the news desk.|14x18
shelby-jeweler|brian|love|He pretended to be rich to date her, and the lie bothered her most.|14x18
shelby-jeweler|chris|knows|He swallowed the $10,000 ring that Brian bought at her store.|14x18
gloria-ironbachs|peter|enemies|She sent him off to learn how to treat women.|2x8
gloria-ironbachs|lois|enemies|They fought at a charity dinner after she insulted Lois's family.|2x8
gloria-ironbachs|sarah-bennett|work|She was Sarah's lawyer in the case over Peter's joke.|2x8
sarah-bennett|peter|enemies|She sued because of a joke he told at work.|2x8
sarah-bennett|jonathan-weed|work|They both worked with Peter at the toy factory.|2x8
boothbishop|peter|enemies|Pirate Peter attacked his car and stole his cargo.|6x12
anna-vet-intern|chris|love|They dated until he followed Peter's advice and treated her badly.|6x12
anna-vet-intern|peter|knows|His advice to Chris is what ended the romance.|6x12
adrien-beaky|peter|friends|Peter stole him and became a pirate to match.|6x12
jamie-handyman|lois|love|She had a crush on him and fought Meg for his attention.|20x18
jamie-handyman|meg|knows|Meg went as far as stilts to impress him.|20x18
jamie-handyman|stewie|knows|Stewie hid in the luggage of his twin brother.|20x18
chase-stuntman|brian|enemies|He used Brian as Rover IV in stunts that had killed three earlier dogs.|21x18
chase-stuntman|stewie|enemies|Stewie tried to trick him out of reward money.|21x18
dennis-boyfriend|bruce|love|They met in Bermuda, and Bruce married him after Jeffrey's death.|25x0b
dennis-boyfriend|jeffrey|knows|He met Jeffrey on the trip where Jeffrey was killed by sharks.|23x13
bj-bruce-jeffrey|bruce|family|Bruce is his father.|25x0b
bj-bruce-jeffrey|liza-baby|family|She is his sister.|25x0b
bj-bruce-jeffrey|jeffrey|family|He is named in honor of Bruce's late husband.|25x0b
the-devil|stewie|enemies|Stewie complained so much that he quit running Hell.|25x0
the-devil|brian|enemies|He handed Hell over to Brian and Stewie when he quit.|25x0
steve-bellows|joe|enemies|Joe jailed him, and he wanted revenge when Joe landed in the same prison.|3x4
steve-bellows|peter|enemies|He planned to kill Peter along with the rest of Joe's friends.|3x4
eliza-pinchley|nigel-pinchley|family|He is her father.|3x4
eliza-pinchley|stewie|friends|Stewie taught her proper speech to win a bet.|3x4
eliza-pinchley|brian|knows|Brian bet against Stewie's speech lessons for her.|3x4
amanda-rebecca|peter|knows|Peter could not stop watching her counseling tapes.|2x13
amanda-rebecca|lois|enemies|Lois had to put herself on tape to win Peter back from her.|2x13
luke-inmate|meg|love|They fell for each other by letter, and she went to jail for hiding him.|8x11
luke-inmate|joe|enemies|Joe came after him when Peter gave him the tip.|8x11
luke-inmate|peter|enemies|Peter turned him in.|8x11
martha-hotline|brian|enemies|She turned him down, and he let his landlord frame her.|16x7
martha-hotline|lou-spinazola|enemies|He hid drugs in her desk to help Brian.|16x7
toby-kidney|meg|knows|He stole her kidney, and she made him finish the date anyway.|11x12
mr-cow|peter|friends|Peter broke him out of the burger plant to be his star witness.|6x8
mother-maggie|peter|friends|Peter adored her show and was heartbroken when it was canceled.|10x18
mother-maggie|stewie|work|Stewie joined her cast while he was disguised as a girl.|8x13
mother-maggie|julie-jolly-farm|work|Julie was one of the young actors on her show.|8x13
randall-jolly-farm|julie-jolly-farm|love|He was her boyfriend, and he treated her badly.|8x13
randall-jolly-farm|stewie|enemies|He made Stewie's time on the show miserable.|8x13
prince-faisal|meg|love|He asked her to marry him, and she said yes.|10x20
prince-faisal|stewie|enemies|Stewie shot him while trying to rescue Meg.|10x20
mr-stone|peter|work|He hired Peter to warn people about smoking.|12x15
mrs-wilson|peter|work|She was his third grade teacher twice, as a boy and as a grown man.|7x6
omar-speller|peter|enemies|Peter beat him in the third grade spelling bee.|7x6
omar-speller|mrs-wilson|work|He was in her class.|7x6
flappy|meg|work|He gave her a job and believed her sad story.|2x5
flappy|stewie|knows|He thought that Stewie was Meg's baby.|2x5
leonard-cornfeathers|peter|enemies|He sent Peter on a made-up vision quest to test his story.|1x6
leonard-cornfeathers|lois|knows|She lost the family car at his casino.|1x6
snuffles|brian|knows|Brian mistook a photo of Snuffles for one of himself.|19x2
snuffles|peter|family|Snuffles was one of the family dogs.|19x2
rufus-griffin|peter|family|They are cousins.|2x9
ulysses-griffin|peter|family|He is one of Peter's ancestors, and Peter tells his story.|2x18
griffin-ancestors|peter|family|They are the relatives Peter brings up whenever he needs a good example.|2x8
griffin-ancestors|ulysses-griffin|family|He is one more Griffin from the history books.|2x18
james-the-cat|quagmire|friends|He was Quagmire's cat.|7x12
james-the-cat|peter|enemies|Peter killed him by accident during a prank and then went after the reward.|7x12
loka|chris|love|They were married by local custom because he danced with her.|4x13
carrie-dog-lover|quagmire|love|They were engaged until he admitted that he hates dogs.|20x3
carrie-dog-lover|brian|knows|Brian posed as Quagmire's pet and gave her the ring.|20x3
dr-snelling|peter|work|He had Peter write a letter to Francis.|24x5
dr-snelling|lois|work|He was her therapist, and he sent her some very unprofessional texts.|24x5
commander-bensinger|meg|work|He picked her for a trip to Mars.|23x15
commander-bensinger|seamus|knows|Seamus lost the Mars seat because of his wooden limbs.|23x15
widow-lloyd|preston-lloyd|family|She is his mother.|23x0b
widow-lloyd|peter|enemies|Peter broke in to steal back a brooch that had ended up with her.|23x0b
widow-lloyd|lois|knows|She wound up with Lois's childhood brooch.|23x0b
peter-hologram|peter|enemies|It took over his family and shut him in the basement.|21x6
peter-hologram|lois|knows|It tried to take Peter's place as her husband.|21x6
terminator-peter|stewie|enemies|Stewie designed it, and it came back to kill him.|19x13
terminator-peter|brian|knows|An older Brian sent it, so it would not hurt him.|19x13
terminator-peter|peter|friends|It wears his clothes and sings karaoke with him.|19x13
terminator-peter|giant-chicken|enemies|It shot him and rode away on his motorcycle.|19x13
baby-squirrel|chris|family|Chris raised it with Stewie.|19x3
baby-squirrel|stewie|family|He and Chris were its parents for a little while.|19x3
baby-squirrel|brian|enemies|Brian killed it.|19x3
baby-squirrel|peter|enemies|Peter took a chainsaw to its home.|19x3
zac-sawyer|stewie|family|He is Stewie in disguise.|6x8
zac-sawyer|connie-damico|knows|She was fooled by the disguise.|6x8
zac-sawyer|brian|friends|He delivered an apology for Brian, who was banned from the studio.|12x11
lando-griffin|peter|family|He is Peter in disguise.|2x14
lando-griffin|meg|friends|He dumped her for Connie and then made it up to her at the dance.|2x14
lando-griffin|connie-damico|knows|He took her to the dance and embarrassed her there.|2x14
no-trash-cougar|peter|family|He is Peter in a cougar suit.|4x3
phil-and-candy-straight|bruce|family|He is their son.|19x6
phil-and-candy-straight|meg|knows|She almost became their daughter-in-law.|19x6
phil-and-candy-straight|lois|friends|Dinner with them changed her mind about the wedding.|19x6
phil-and-candy-straight|jeffrey|family|He married their son at a wedding planned for somebody else.|19x6
lonely-exterminator|peter|knows|He dreamed of a night out with Peter.|17x4
lonely-exterminator|lois|knows|She and Peter were stuck with him because he would not leave.|17x4
vernon-water-bear|stewie|friends|He took Stewie in, and Stewie drowned his village by mistake.|17x4
vernon-water-bear|brian|friends|He helped Brian while Brian was too small to see.|17x4
allen-stepfather|wild-west|family|He is Wild West's stepfather and carries his juice box.|21x12
allen-stepfather|old-west|knows|He offered margaritas, and Old West said no.|21x12
pope|peter|knows|Peter kidnapped him to win over Francis, and he took Peter's side.|2x2
pope|francis|work|He gave Francis a job on his security team.|2x2
santa-claus|stewie|enemies|Stewie went north to settle a score and ended up doing his job.|9x7
santa-claus|brian|work|Brian helped to deliver his presents for one night.|9x7
santa-claus|peter|enemies|He came to stop Peter's drunken run as a mall Santa.|15x9
santa-claus|meg|friends|She searched the malls for him after meeting him once.|18x9
cult-leader|meg|enemies|She nearly fell victim to his cult.|1x3
cult-leader|stewie|enemies|Stewie mistook him for the Man in White and defeated him.|1x3
cult-leader|jennifer-cult|work|She mixed the punch for his group.|1x3
jennifer-cult|meg|friends|She is the friend who came with a deadly cult.|1x3
human-brian|brian|knows|They are the same character from two different universes.|8x1
human-brian|stewie|knows|Stewie met him on a tour of parallel worlds.|8x1
happy-asking-panda|stewie|enemies|It was his new toy, and it was spying on the house.|20x10
happy-asking-panda|peter|knows|Peter's tiny savings helped to put it out of business.|20x10
shauna|brian|love|They dated while he campaigned to rename her school.|4x11
shauna|peter|enemies|Peter fought the renaming that Brian had taken on for her.|4x11
rabbi-goldberg|peter|knows|They crossed paths when Peter tried to make Chris Jewish.|3x22
rabbi-goldberg|max-weinstein|knows|They both appear in the same two episodes about faith.|8x2
seamus-son-woody|seamus|family|Seamus is his father, right down to the wooden limbs.|18x9
sheila|stewie|knows|Stewie told her story to make a point about Meg.|11x7
muddy-drawers|peter|knows|Jerome told Peter his story to set him straight about rock history.|20x2
sujin|joe|knows|Joe came to Korea with the guys to see how her soap opera ended.|14x10
sujin|cleveland|knows|Cleveland helped to sing the pop song that got Quagmire to leave her.|14x10
dottie-airbnb|brian|knows|Brian and the kids played cornhole in the yard of her rental.|21x17
lady-redbush|peter|knows|A psychic told Peter her story as part of his own past life.|7x16
king-stewart|peter|knows|He is in the story a psychic told Peter about a past life.|7x16
dr-kaplan|peter|knows|Peter helped to send Brian to him, and a water fight with Lois solved the case.|2x4
charles-yamamoto|peter|knows|Peter was at the fat camp too, because he weighed even more than Chris.|10x16
heddy-toothbrace|peter|knows|Peter plays Mac, the detective she hires.|20x9
emma-vet-nurse|jesus|knows|Brian went back in time to change her religion by talking Jesus into comedy.|22x15
amanda-barrington|carter|knows|Carter tried so hard to please her family that their club threw him out.|11x22
ellie|peter|knows|Peter and the family saw Brian enter a dog show just to win her.|16x10
anthony-boyfriend|peter|knows|Peter was so amazed that Meg had a boyfriend that he helped to show him off.|8x13
frank-sinatra-jr|brian|friends|They sang together at a nightclub, bought a club, and opened a restaurant.|4x19
frank-sinatra-jr|stewie|friends|Stewie joined the act and made it a trio.|4x19
cheryl-tiegs|quagmire|love|She is the love of his life, and his jealousy drove her away.|9x14
cheryl-tiegs|brian|love|Brian dated her where Quagmire could see it.|9x14
cheryl-tiegs|james-woods|knows|Quagmire says that James Woods took her from him.|9x1
moses-watchman|peter|work|Peter took over his night shift, and Moses refilled the vats to save him.|21x18
michael-eisner|brian|knows|Brian washed his car in Hollywood and later got a very expensive goodbye gift.|3x2
michael-eisner|peter|enemies|He was the villain at the end of a chase through the rides.|4x16
michael-eisner|carter|knows|He played poker at Carter's house with the other rich guests.|3x13
karina|stewie|family|She is Stewie in a wig.|8x13
karina|julie-jolly-farm|friends|They became best friends at a sleepover, and Julie wished that Karina were a boy.|8x13
karina|randall-jolly-farm|enemies|He worked on the same show and did not like her.|8x13
karina|brian|knows|Brian made a pass at her before he knew who she was.|8x13
made-in|stewie|love|Stewie fell for the unicorn in a shop and later had it destroyed.|23x15
made-in|rupert|friends|They got along so well that Stewie became jealous.|23x15
made-in|brian|enemies|Brian heard that it squeaked and tore it apart.|23x15
biscuit|brian|family|Mother and son. He came back to find her and gave her a proper burial.|2x13
biscuit|stewie|knows|Stewie gave the eulogy when they buried her.|2x13
hops|brian|family|He is a character that Brian played.|17x9
hops|peter|enemies|Peter ended up as his sidekick and attacked his balloon.|17x9
hops|bert-and-sheila|work|They put him in the brewery's ads.|17x9
stewies-clones|stewie|family|Stewie made them to do the chores.|8x6
stewies-clones|brian|knows|Brian asked for a copy of himself, and it was even dumber than the first.|8x6
irene-takanawa|tricia-takanawa|family|Mother and daughter. Nothing that Tricia does is good enough.|15x8
irene-takanawa|peter|knows|Seeing how she treats Tricia made him give up a cruel prank.|15x8
pip-heiress|quagmire|love|He posed as her elderly husband and waited for her to die.|17x8
pip-heiress|brian|enemies|Brian was after her money and got her debts.|17x8
pip-heiress|stewie|enemies|Stewie joined Brian's plan to live off her money.|17x8
pip-heiress|meg|family|She peels off her face, and Meg is underneath.|17x8
horatio|lois|friends|She took him to a stable to spend time with horses.|17x14
horatio|brian|knows|Brian was sure that he was having an affair with Lois.|17x14
landon|stewie|enemies|Stewie was jealous of him and tried to get rid of him with a grape.|13x17
landon|lois|knows|Lois fussed over him while she helped at the preschool.|13x17
chloe-runner|brian|love|He took up running to impress her and then dropped her to train.|13x2
corey|peter|knows|Peter challenged him to make Meg famous.|17x19
corey|meg|knows|Her time as an internet star started with a dare to him.|17x19
patrick-mccloskey|joe|enemies|He has beaten Joe at growing giant pumpkins year after year.|23x0
patrick-mccloskey|peter|enemies|He caught Peter hiding inside Joe's pumpkin.|23x0
scottish-brute|stewie|enemies|Stewie plays Sherlock Holmes, who catches him.|16x13
scottish-brute|brian|enemies|Brian plays Dr. Watson, who helps to put him in prison.|16x13
jerry-kirkwood|lois|enemies|He replaced her as a teacher, and she took over his assembly.|5x6
jerry-kirkwood|meg|knows|She believed everything he said.|5x6
jerry-kirkwood|peter|knows|His message led Peter to put on a chastity belt.|5x6
victor-playmate|olivia-fuller|friends|He is the friend who came between her and Stewie.|5x7
victor-playmate|stewie|enemies|Stewie found him playing with Olivia and ended the pretend marriage.|5x7
alyssa|chris|love|He joined a club and burned a petition to impress her.|4x25
alyssa|brian|enemies|She got Chris to destroy the petition that he had worked on.|4x25
wework-lunatic|preston-lloyd|work|Preston forgave him for taking the whole budget because he liked his hair.|22x2
wework-lunatic|peter|knows|His remodeling plan cost Peter two months of pay.|22x2
kathy-ireland-cutout|peter|love|Peter fell for her and later buried her in the yard.|8x2
kathy-ireland-cutout|chris|knows|Peter found her in his room.|8x2
sydney-and-odette|stewie|love|Sydney liked him when he was tall.|24x11
sydney-and-odette|brian|love|They took him out while he was on stilts.|24x11
rachel-goldman|mort|love|They got married in New Orleans.|19x14
desmond-voyage|stewie|family|He is the character that Stewie plays on trips.|23x13
desmond-voyage|dennis-boyfriend|friends|They met on vacation in Bermuda.|23x13
desmond-voyage|bruce|friends|They spent a vacation together in Bermuda.|23x13
patty|brian|love|Brian decided that she was pretty and asked her out with a stuffed bear.|14x12
connie-damico|brian|enemies|She insulted Meg at the prom, and a drunken Brian told her off.|5x8
chase-stuntman|chris|enemies|Chris tackled him while he was flying Brian over the ocean.|21x18
allen-stepfather|joe|knows|He and the guys fooled Joe with a Trojan horse to get a man out of jail.|21x12
preston-lloyd|cleveland|work|Preston hired him to run deliveries and would have promoted him.|21x5
francois|quagmire|enemies|Quagmire hid behind Joe and moved his legs to help win Bonnie back.|9x17
eliza-pinchley|lois|enemies|She wrote from an orphanage and promised to kill Lois if she got out.|3x4
bj-bruce-jeffrey|dennis-boyfriend|family|Dennis is married to his father.|25x0b
carol-west|quagmire|knows|He was flying her plane when Peter tricked him into turning it around.|9x15
angela|chip-griffin|love|She had a fling with Peter's tiny twin.|12x2
angela|quagmire|knows|He pleaded with her to give Peter his job back.|12x9
cult-leader|peter|knows|Peter walked into his meeting to take Meg home.|1x3
luke-inmate|brian|knows|Brian found him hiding in Meg's room.|8x11
snuffles|stewie|knows|Stewie told Brian who was in the photo and what had happened.|19x2
natalia-nanny|peter|work|She gave him and Lois more time alone than they could stand.|16x3
mr-stone|lois|knows|His campaign kept Peter smoking while Lois looked on in horror.|12x15
scotty-jennings|peter|knows|Peter helped to take him to the doctor and nearly carried off his father.|10x12
mr-cow|brian|knows|Brian and Peter sneaked into the plant and got him out.|6x8
steve-bellows|quagmire|enemies|He planned to kill Joe's friends, too.|3x4
`;
// Episodes each character appears in, mostly from the wiki's cast lists. * means nearly every episode.
// Plain mentions and scenes only on the DVD are left out, and the lists have gaps.
const SEEN_RAW = String.raw`
peter|*
lois|*
chris|*
meg|*
stewie|*
brian|*
quagmire|1x1,1x2,1x4,2x3,2x4,2x5,2x6,2x7,2x8,2x10,2x12,2x18,2x20,2x21,3x1,3x4,3x5,3x6,3x7,3x10,3x11,3x12,3x13,3x15,3x16,3x17,3x18,3x19,3x21,3x22,4x3,4x4,4x5,4x6,4x7,4x9,4x10,4x11,4x12,4x13,4x14,4x15,4x16,4x17,4x18,4x19,4x20,4x21,4x22,4x23,4x24,4x26,4x28,4x29,5x1,5x2,5x3,5x5,5x6,5x7,5x8,5x9,5x10,5x11,5x12,5x14,5x15,5x16,5x17,5x18,6x1,6x2,6x3,6x4,6x5,6x6,6x7,6x9,6x10,6x11,6x12,7x1,7x3,7x4,7x5,7x6,7x7,7x8,7x9,7x12,7x13,7x14,7x15,7x16,8x1,8x2,8x3,8x5,8x6,8x7,8x8,8x9,8x10,8x12,8x13,8x14,8x15,8x16,8x18,8x19,8x20,8x0,9x1,9x3,9x4,9x5,9x7,9x8,9x9,9x11,9x12,9x14,9x15,9x17,10x1,10x3,10x5,10x6,10x7,10x8,10x9,10x10,10x11,10x12,10x13,10x14,10x15,10x17,10x19,10x21,10x23,11x1,11x2,11x3,11x4,11x5,11x6,11x7,11x10,11x11,11x12,11x14,11x15,11x16,11x17,11x18,11x19,11x20,11x21,12x1,12x2,12x3,12x4,12x6,12x7,12x9,12x10,12x11,12x12,12x13,12x14,12x15,12x16,12x17,12x18,12x20,12x21,13x1,13x2,13x3,13x4,13x5,13x6,13x9,13x10,13x11,13x12,13x13,13x14,13x15,13x16,13x17,13x18,14x1,14x2,14x3,14x4,14x5,14x6,14x7,14x8,14x9,14x10,14x11,14x13,14x14,14x15,14x16,14x18,14x19,15x1,15x2,15x3,15x4,15x5,15x6,15x7,15x8,15x9,15x10,15x11,15x12,15x13,15x14,15x16,15x17,15x19,15x20,16x1,16x2,16x4,16x5,16x6,16x7,16x8,16x10,16x11,16x13,16x14,16x15,16x17,16x18,16x19,16x20,17x1,17x2,17x3,17x5,17x8,17x9,17x10,17x12,17x13,17x14,17x15,17x16,17x17,17x18,17x20,18x1,18x2,18x3,18x4,18x5,18x6,18x7,18x8,18x11,18x12,18x13,18x14,18x15,18x17,18x19,19x1,19x3,19x5,19x6,19x7,19x8,19x9,19x10,19x11,19x12,19x13,19x14,19x15,19x18,19x19,19x20,20x2,20x3,20x5,20x8,20x9,20x10,20x12,20x13,20x14,20x15,20x16,20x17,20x18,20x19,20x20,21x1,21x3,21x4,21x5,21x6,21x7,21x10,21x11,21x12,21x13,21x14,21x15,21x16,21x17,21x18,21x19,22x1,22x2,22x3,22x4,22x5,22x8,22x9,22x10,22x11,22x12,22x13,22x14,22x15,23x0,23x0b,23x1,23x2,23x3,23x5,23x6,23x7,23x8,23x9,23x10,23x12,23x13,23x14,23x15,23x16,23x17,24x0,24x0b,24x1,24x2,24x3,24x4,24x5,24x6,24x8,24x9,24x10,24x11,24x12,24x14,24x15,25x0b
cleveland|1x1,1x4,2x3,2x4,2x5,2x6,2x7,2x8,2x10,2x12,2x16,2x17,2x18,2x20,2x21,3x1,3x4,3x6,3x7,3x11,3x13,3x15,3x16,3x17,3x19,3x22,4x3,4x4,4x5,4x6,4x7,4x10,4x12,4x13,4x14,4x15,4x16,4x17,4x18,4x20,4x21,4x22,4x23,4x24,4x26,4x28,5x1,5x2,5x3,5x5,5x6,5x7,5x8,5x9,5x10,5x11,5x12,5x14,5x17,5x18,6x1,6x3,6x4,6x5,6x6,6x7,6x9,6x10,6x11,6x12,7x1,7x2,7x3,7x4,7x5,7x6,7x7,7x8,7x9,7x12,7x13,7x15,7x16,8x1,8x3,8x13,8x17,8x19,8x20,9x7,9x16,10x5,10x8,11x4,11x12,12x6,12x10,12x13,12x16,12x18,12x20,13x1,13x2,13x3,13x4,13x5,13x6,13x10,13x11,13x12,13x13,13x14,13x15,13x16,13x17,13x18,14x1,14x2,14x3,14x4,14x5,14x6,14x7,14x8,14x9,14x11,14x13,14x14,14x15,14x16,14x17,14x18,14x19,15x2,15x3,15x4,15x5,15x6,15x7,15x9,15x10,15x11,15x12,15x13,15x14,15x16,15x17,15x20,16x1,16x2,16x3,16x4,16x5,16x6,16x7,16x9,16x10,16x11,16x13,16x14,16x15,16x17,16x18,16x19,16x20,17x2,17x4,17x5,17x7,17x8,17x9,17x10,17x12,17x13,17x14,17x15,17x16,17x17,17x18,17x19,17x20,18x1,18x2,18x3,18x4,18x5,18x6,18x7,18x8,18x10,18x11,18x12,18x13,18x14,18x15,18x17,18x19,19x1,19x3,19x5,19x6,19x7,19x8,19x11,19x12,19x13,19x14,19x17,19x18,19x19,19x20,20x1,20x2,20x3,20x5,20x8,20x9,20x10,20x13,20x14,20x15,20x16,20x17,20x18,20x19,20x20,21x1,21x2,21x3,21x5,21x6,21x9,21x10,21x11,21x12,21x13,21x14,21x15,21x16,21x18,22x1,22x2,22x3,22x4,22x5,22x8,22x9,22x10,22x12,22x13,22x14,22x15,23x0,23x0b,23x1,23x2,23x3,23x4,23x5,23x6,23x7,23x8,23x9,23x10,23x12,23x13,23x14,23x16,23x17,24x0,24x0b,24x1,24x2,24x3,24x4,24x5,24x8,24x9,24x10,24x11,24x12,24x14,24x15,25x0b
joe|1x5,2x3,2x5,2x7,2x8,2x12,2x18,2x20,2x21,3x1,3x4,3x5,3x7,3x11,3x13,3x15,3x16,3x17,3x19,4x3,4x4,4x6,4x7,4x9,4x10,4x12,4x13,4x15,4x16,4x17,4x18,4x19,4x20,4x21,4x22,4x24,4x26,4x28,5x1,5x3,5x5,5x7,5x8,5x9,5x10,5x11,5x12,5x14,5x17,5x18,6x1,6x3,6x4,6x5,6x6,6x7,6x9,6x11,6x12,7x1,7x3,7x4,7x5,7x7,7x8,7x9,7x12,7x13,7x15,7x16,8x1,8x2,8x3,8x4,8x6,8x7,8x8,8x9,8x10,8x11,8x12,8x13,8x14,8x15,8x16,8x18,8x19,8x20,8x0,9x1,9x3,9x4,9x5,9x7,9x8,9x9,9x12,9x14,9x17,10x1,10x3,10x5,10x6,10x7,10x8,10x9,10x11,10x12,10x14,10x15,10x16,10x17,10x21,10x23,11x2,11x3,11x4,11x5,11x6,11x7,11x10,11x11,11x12,11x14,11x15,11x16,11x17,11x18,11x19,11x21,12x1,12x2,12x3,12x4,12x5,12x6,12x9,12x10,12x11,12x12,12x13,12x14,12x15,12x16,12x17,12x18,12x19,12x20,12x21,13x1,13x2,13x3,13x4,13x5,13x6,13x9,13x10,13x11,13x12,13x13,13x14,13x15,13x16,13x17,13x18,14x1,14x2,14x3,14x4,14x5,14x6,14x7,14x8,14x9,14x11,14x12,14x13,14x14,14x15,14x16,14x18,14x19,14x20,15x2,15x3,15x4,15x5,15x6,15x7,15x8,15x9,15x10,15x11,15x12,15x13,15x14,15x15,15x16,15x17,15x20,16x1,16x2,16x3,16x4,16x5,16x6,16x7,16x8,16x10,16x11,16x14,16x15,16x17,16x18,16x19,16x20,17x5,17x8,17x9,17x10,17x12,17x13,17x14,17x15,17x16,17x17,17x18,17x19,17x20,18x1,18x2,18x3,18x4,18x5,18x6,18x7,18x8,18x10,18x11,18x12,18x14,18x15,18x17,18x18,18x19,19x1,19x3,19x4,19x5,19x6,19x7,19x8,19x11,19x12,19x13,19x14,19x15,19x16,19x18,19x19,19x20,20x2,20x3,20x4,20x5,20x6,20x8,20x9,20x10,20x11,20x12,20x13,20x14,20x15,20x16,20x17,20x18,20x19,20x20,21x1,21x3,21x5,21x6,21x9,21x10,21x11,21x12,21x13,21x14,21x15,21x16,21x17,21x18,21x19,22x1,22x2,22x3,22x4,22x5,22x8,22x9,22x10,22x11,22x12,22x13,22x14,22x15,23x0,23x0b,23x1,23x2,23x3,23x5,23x6,23x7,23x8,23x9,23x10,23x12,23x13,23x14,23x16,23x17,23x18,24x0,24x0b,24x1,24x2,24x3,24x4,24x5,24x6,24x8,24x9,24x10,24x11,24x12,24x13,24x14,24x15,25x0b
bonnie|1x5,2x3,2x5,2x8,2x12,2x16,2x18,2x20,3x1,3x4,3x5,3x7,3x15,3x16,4x3,4x5,4x6,4x7,4x9,4x12,4x18,4x19,4x21,4x26,4x29,5x7,5x10,5x17,6x3,6x4,6x12,7x3,7x7,7x9,7x10,7x13,8x6,8x8,8x13,8x15,8x18,8x19,9x1,9x5,9x7,9x9,9x12,9x14,9x17,10x3,10x6,10x7,10x8,10x9,10x11,10x13,10x15,10x17,10x21,10x23,11x2,11x3,11x4,11x5,11x6,11x10,11x12,11x14,11x15,11x18,11x19,11x21,12x6,12x12,12x13,12x16,12x17,12x19,12x20,12x21,13x1,13x2,13x4,13x5,13x10,13x12,13x14,13x16,13x17,13x18,14x1,14x2,14x6,14x7,14x8,14x11,14x16,14x17,14x18,15x4,15x5,15x7,15x9,15x10,15x14,15x15,15x18,15x20,16x1,16x3,16x4,16x10,16x14,16x18,16x19,16x20,17x1,17x5,17x8,17x9,17x13,17x14,17x15,17x18,17x19,18x1,18x2,18x6,18x7,18x8,18x9,18x14,18x15,18x16,18x17,18x18,19x1,19x3,19x5,19x6,19x7,19x11,19x14,20x3,20x5,20x6,20x10,20x11,20x14,20x15,20x16,20x17,20x19,21x3,21x4,21x5,21x6,21x7,21x9,21x10,21x13,21x16,21x17,21x19,22x2,22x8,22x9,22x10,22x14,23x0,23x1,23x2,23x4,23x7,23x12,23x13,23x14,23x15,23x17,24x0,24x0b,24x1,24x2,24x5,24x8,24x13,24x14,24x15,25x0b
mort|3x8,3x9,3x13,3x15,3x19,3x21,4x3,4x4,4x6,4x7,4x8,4x10,4x24,4x25,4x26,5x3,5x7,5x8,5x9,5x14,5x17,6x1,6x4,6x12,7x3,7x7,7x8,7x9,7x16,8x1,8x2,8x3,8x8,8x9,8x11,8x13,8x14,8x16,8x20,9x1,9x4,9x5,9x7,9x13,9x14,9x18,10x1,10x6,10x10,10x13,10x15,10x16,10x19,10x21,10x23,11x2,11x4,11x6,11x8,11x12,11x14,11x16,11x18,11x19,11x21,12x1,12x6,12x7,12x10,12x13,12x16,12x18,12x20,12x21,13x1,13x3,13x10,13x15,13x16,14x7,14x10,14x14,14x15,14x16,14x18,15x1,15x5,15x7,15x11,15x14,16x3,16x4,16x5,16x19,17x5,17x15,18x7,18x11,18x16,18x19,19x5,19x7,19x9,19x14,20x2,20x6,20x9,20x10,20x16,20x19,21x9,21x12,21x16,22x7,22x15,23x1,23x5,23x15,24x2,24x7,24x8,24x10
carter|2x1,2x13,2x14,3x6,3x13,3x14,3x21,4x10,4x17,4x24,4x25,5x13,5x16,6x1,6x3,6x4,6x6,7x7,7x12,7x15,7x16,8x2,8x9,8x10,8x12,8x13,8x20,9x3,9x5,9x7,9x9,9x13,9x15,10x1,10x6,10x9,10x10,10x14,10x21,11x2,11x3,11x4,11x6,11x8,11x10,11x12,11x16,11x21,11x22,12x6,12x8,12x10,12x14,13x1,13x5,13x14,13x16,13x18,14x7,14x9,14x12,14x15,14x17,15x1,15x5,15x8,15x13,16x3,16x4,16x5,16x7,16x9,16x13,16x15,17x5,17x10,17x12,17x15,18x3,18x6,18x7,18x8,18x9,18x13,18x14,18x19,19x6,19x15,20x6,20x7,20x9,20x14,20x16,21x3,21x4,21x15,21x16,22x2,22x8,22x9,22x12,23x10,23x16,24x0b,24x6,24x8,24x10,24x14
barbara|2x1,2x13,2x14,3x13,3x14,3x21,4x10,4x17,4x24,4x25,5x13,6x1,6x6,7x7,8x2,8x9,8x12,9x3,9x5,9x7,9x9,9x15,10x6,10x9,11x3,11x4,11x6,11x10,11x12,11x21,12x2,12x6,12x10,12x14,13x1,13x5,13x14,13x16,13x18,14x12,15x5,15x13,16x3,16x7,16x9,16x15,17x5,17x15,18x3,18x7,18x8,18x9,19x6,20x6,21x3,21x4,21x15,21x16,23x2,23x16
herbert|3x12,3x18,4x1,4x6,4x7,4x12,4x16,4x25,4x26,5x3,5x4,5x5,5x6,5x8,5x9,5x10,5x11,5x12,5x13,5x14,5x15,5x16,5x17,6x1,6x2,6x3,6x4,6x6,6x10,6x11,7x8,7x9,7x12,8x1,8x5,8x10,8x11,8x13,8x16,8x17,8x19,8x20,9x1,9x5,9x7,9x11,9x12,9x13,10x4,10x9,10x16,10x21,10x23,11x2,11x4,11x10,11x12,11x13,11x16,11x17,12x1,12x6,12x10,12x13,13x1,13x16,14x3,14x13,14x15,14x17,14x19,15x2,15x4,15x19,16x5,16x7,16x13,16x17,17x5,17x8,17x15,17x16,18x3,18x7,18x13,18x19,19x3,19x11,19x13,19x14,20x1,20x9,20x15,20x16,21x1,23x0,23x6,23x9,23x12,23x15,23x18,24x5,24x6
tom-tucker|1x1,1x2,1x5,1x7,2x2,2x3,2x4,2x5,2x6,2x7,2x9,2x10,2x14,2x15,2x18,2x20,2x21,3x2,3x4,3x6,3x7,3x8,3x9,3x10,3x12,3x13,3x14,3x15,3x17,3x21,4x1,4x2,4x3,4x4,4x6,4x7,4x9,4x12,4x14,4x16,4x17,4x18,4x20,4x23,4x25,4x26,4x27,4x28,5x1,5x2,5x3,5x6,5x8,5x12,5x15,5x17,5x18,6x1,6x4,6x5,6x6,6x7,6x8,6x9,6x11,7x2,7x6,7x9,7x11,7x12,7x16,8x1,8x5,8x8,8x11,8x12,8x13,8x14,8x16,8x17,8x19,8x0,9x1,9x2,9x5,9x6,9x7,9x8,9x9,9x10,9x13,9x14,9x17,10x1,10x2,10x5,10x6,10x7,10x9,10x12,10x13,10x14,10x15,10x16,10x19,10x21,10x23,11x2,11x3,11x5,11x6,11x9,11x10,11x12,11x16,11x17,11x18,11x19,11x20,12x1,12x5,12x6,12x10,12x11,12x18,13x1,13x2,13x3,13x12,13x16,13x17,13x18,14x1,14x5,14x9,14x10,14x11,14x12,14x13,14x14,14x15,14x18,15x2,15x3,15x5,15x8,15x10,15x11,15x14,15x15,15x16,16x4,16x5,16x8,16x10,16x13,16x15,16x17,16x19,17x1,17x8,17x9,17x10,17x12,17x13,17x15,17x16,17x18,17x19,17x20,18x3,18x5,18x6,18x7,18x10,18x11,18x12,18x13,18x14,18x16,18x18,18x19,19x7,19x8,19x9,19x10,19x14,19x15,19x20,20x5,20x7,20x10,20x14,20x15,21x1,21x8,21x9,21x15,22x8,22x13,22x14,22x15,23x0,23x1,23x3,23x5,23x6,23x7,23x15,23x16,23x18,24x0b,24x2,24x3,24x4,24x6,24x8,24x13
diane-simmons|1x1,1x2,1x7,2x2,2x3,2x4,2x5,2x6,2x7,2x9,2x10,2x12,2x14,2x15,2x18,2x20,3x4,3x6,3x7,3x8,3x9,3x12,3x15,3x17,3x21,4x1,4x2,4x3,4x4,4x6,4x9,4x14,4x16,4x18,4x20,4x23,4x25,4x26,4x27,4x28,5x1,5x3,5x6,5x8,5x12,5x15,5x17,6x1,6x5,6x6,6x7,6x8,6x9,7x6,7x9,7x11,7x12,8x8,8x11,8x12,8x13,8x16,8x17,9x1,16x17,18x17
joyce-kinney|9x2,9x8,9x9,10x1,10x5,10x6,10x7,10x9,10x13,10x14,10x15,10x16,10x21,10x23,11x12,11x16,11x19,11x20,12x6,13x1,13x16,14x14,15x8,15x14,16x4,17x15,17x18,19x14,23x1
tricia-takanawa|2x3,2x4,2x5,2x6,2x7,2x10,2x17,2x18,2x20,3x4,3x9,3x12,3x13,3x15,4x1,4x4,4x6,4x28,5x1,5x8,5x17,6x5,6x7,7x9,8x13,8x16,9x1,9x7,10x1,10x9,10x12,10x14,11x2,11x6,11x12,11x16,11x20,12x1,12x5,12x10,13x1,13x16,14x9,14x14,14x15,15x8,15x16,16x1,16x4,16x5,16x17,17x5,17x9,17x15,17x18,18x4,18x5,18x7,18x13,19x14,20x14
ollie-williams|3x9,4x1,4x12,4x16,4x28,5x2,5x3,5x8,5x12,6x1,6x5,7x9,7x12,8x14,9x2,9x9,9x10,9x13,10x21,13x16,14x15,15x8,16x4,16x9,16x17,17x16,18x6,18x7,19x14,24x8
hartman|2x6,2x7,2x16,2x17,2x21,3x8,3x11,3x15,3x17,3x21,4x3,4x5,4x7,4x17,4x22,4x25,5x1,5x6,5x10,5x11,5x14,5x17,6x3,6x7,6x8,7x7,7x9,7x11,7x15,8x2,8x10,8x13,8x18,8x19,8x20,8x0,9x1,9x5,9x7,9x8,9x10,9x13,10x3,10x6,10x12,10x15,10x18,10x19,10x21,11x2,11x3,11x4,11x7,11x8,11x10,11x11,11x12,11x16,11x18,11x19,11x22,12x1,12x2,12x4,12x6,12x9,12x15,13x1,13x3,13x8,13x9,13x10,13x12,13x15,13x16,14x1,14x2,14x8,14x9,14x15,14x19,15x4,15x6,15x12,15x13,15x14,15x16,16x1,16x4,16x5,16x15,16x19,16x20,17x2,17x5,17x6,17x10,17x13,17x15,17x19,18x1,18x6,18x7,18x17,18x19,18x20,19x2,19x3,19x6,19x9,19x10,19x12,19x14,19x15,20x1,20x2,20x7,20x9,20x11,20x14,20x15,20x17,21x8,21x11,21x14,21x19,22x1,22x3,22x4,22x9,22x14,23x1,23x9,24x7,24x8,24x9,24x10,24x12,24x13,24x14,25x0b
seamus|3x10,4x10,4x12,4x22,4x23,5x1,5x13,5x15,6x2,6x3,7x7,7x9,7x10,7x12,7x15,7x16,8x10,9x1,9x5,9x7,9x8,9x9,9x13,9x14,10x8,10x11,10x14,10x21,11x2,11x4,11x10,11x12,11x13,11x16,11x17,11x18,11x19,12x1,12x10,12x12,12x16,13x1,13x6,13x15,13x16,14x14,14x15,14x16,14x17,15x5,15x14,16x4,16x5,16x6,16x19,17x5,17x8,17x12,17x15,17x19,18x3,18x6,18x7,18x9,18x13,18x16,18x19,19x14,19x15,20x3,20x5,20x9,20x13,20x14,20x16,20x19,21x1,21x9,21x16,22x5,23x4,23x6,23x15,24x8,24x10,24x15
bruce|1x3,2x7,3x9,4x5,4x11,4x19,4x23,4x25,4x26,4x27,5x8,5x10,5x15,5x16,6x1,6x4,6x5,6x8,7x4,7x6,7x9,7x10,7x14,8x1,8x8,8x12,8x13,8x19,8x20,9x5,9x7,9x10,9x13,10x1,10x12,10x17,10x18,10x21,11x2,11x8,11x12,11x16,11x19,12x1,12x10,12x20,12x21,13x1,13x16,14x3,14x4,14x14,15x2,15x16,16x5,16x13,16x17,17x1,17x2,17x3,17x15,17x17,18x5,18x7,18x16,18x18,18x19,19x2,19x3,19x5,19x6,19x7,19x14,20x6,20x7,20x8,20x14,20x15,20x16,21x1,21x10,21x14,21x15,21x17,22x1,22x3,22x9,23x1,23x3,23x5,23x9,23x10,23x13,23x17,23x18,24x0,24x0b,24x2,24x10,24x14,24x15,25x0b
loretta|1x4,2x3,2x5,2x7,2x8,2x12,3x1,3x4,3x6,3x8,3x15,3x19,4x3,4x5,4x25,7x1,18x17
jerome|8x7,11x19,12x1,12x6,12x11,12x15,12x18,13x1,13x4,13x6,13x14,13x16,14x1,14x14,14x15,14x18,14x19,15x11,15x14,16x1,16x4,16x6,16x8,16x15,16x17,17x9,17x13,17x15,18x4,18x7,18x10,18x14,18x15,18x16,19x7,19x8,19x14,19x18,19x20,20x2,20x6,20x9,20x14,20x16,20x17,20x18,21x5,21x10,21x16,22x2,22x8,23x1,23x3,23x8,23x16,24x4,24x5,24x7,24x8,24x10,24x14
francis|2x2,4x12,4x18,4x25,4x30,5x10,8x2,18x17,23x7
thelma|2x2,3x5,4x12,4x25,5x2,5x10,6x6,9x9,11x21,12x12,16x9,18x17,24x14
mickey-mcfinnigan|5x10,8x17
karen-griffin|14x6
carol-west|3x11,9x15,10x6,11x6,11x12,11x16,11x21,12x6,12x12,12x20,13x14,13x16,14x14,17x20,20x6
patrick-pewterschmidt|4x17,10x16
neil-goldman|2x14,2x19,3x5,3x8,3x17,3x19,4x8,4x13,4x19,6x7,7x13,8x17,9x7,10x18,11x7,11x21,12x1,12x4,12x15,12x20,13x1,13x8,13x15,13x16,14x7,14x13,14x19,15x5,15x16,15x18,16x4,17x6,17x15,18x4,18x7,19x14,19x17,20x16,21x9,23x2,24x8
connie-damico|2x14,3x5,3x8,3x10,4x4,4x6,5x8,6x7,6x8,7x9,7x13,8x11,9x4,9x13,10x20,15x18,16x4,17x15,18x10,23x2,23x14
kevin-swanson|1x5,2x5,2x12,2x20,2x21,3x5,3x7,3x15,4x12,4x14,4x18,5x10,10x6,10x23,11x5,11x18,11x21,12x11,12x14,12x16,12x20,13x2,13x5,13x14,13x16,14x16,17x6,17x9,17x15,18x2,18x7,18x15,19x1,19x5,20x6,20x16,20x17,23x1
susie-swanson|7x7,7x13,9x7,9x12,10x6,10x23,11x5,11x18,11x21,12x11,12x20,13x5,13x10,13x12,13x16,14x6,14x8,14x11,15x9,15x10,17x5,17x9,19x1,19x5,20x10,20x14,21x3,21x4,21x19,24x1
jillian|5x5,5x6,5x7,5x8,5x15,6x2,7x9,7x14,9x1,9x7,9x14,11x12,12x6,16x4,21x4
rupert|1x7,2x1,2x4,2x10,2x12,2x13,2x15,2x18,2x21,3x1,3x4,3x9,3x11,3x16,3x18,3x20,4x1,4x8,4x9,4x10,4x12,4x13,4x18,4x20,4x21,4x23,4x25,4x26,4x28,4x29,4x30,5x1,5x6,5x7,5x9,5x10,5x11,5x16,6x4,6x5,6x8,7x4,7x5,7x13,7x15,8x8,8x10,8x11,8x13,8x15,9x2,9x4,9x6,9x7,9x9,9x13,9x15,10x2,10x4,10x5,10x16,10x19,11x3,11x5,11x6,11x7,11x10,11x11,11x12,11x13,11x17,11x18,11x21,12x3,12x5,12x6,12x7,12x12,12x16,12x19,12x21,13x1,13x3,13x4,13x6,13x7,13x8,13x11,13x12,13x15,14x1,14x3,14x4,14x11,14x15,15x2,15x3,15x5,15x6,15x9,15x13,15x14,15x15,15x17,15x19,16x1,16x8,16x10,16x11,16x12,16x13,16x15,17x3,17x5,17x8,17x10,17x12,17x16,17x19,18x9,18x15,19x2,19x3,19x8,19x17,20x3,20x5,20x6,20x8,20x10,20x11,20x13,20x18,20x19,21x2,21x3,21x4,21x8,21x10,21x11,21x16,21x20,22x4,22x6,22x12,23x0,23x0b,23x1,23x5,23x6,23x11,23x13,23x15,23x16,24x0b,24x1,24x4,24x13
principal-shepherd|2x14,3x8,3x10,5x6,5x16,5x17,7x13,8x19,9x8,9x13,9x17,10x21,11x9,12x4,12x6,12x15,12x19,13x1,13x7,13x8,13x15,13x16,14x13,14x16,14x19,15x2,15x5,15x13,15x18,16x5,16x8,17x6,17x13,17x15,17x19,17x20,18x5,18x7,18x9,18x10,18x16,18x18,18x19,18x20,19x1,19x4,19x6,19x7,19x14,19x18,19x19,20x7,20x12,20x14,20x16,20x20,21x1,21x2,21x3,21x8,21x12,21x14,21x16,21x18,21x20,22x8,22x11,22x13,22x14,23x2,23x5,23x8,23x10,23x12,23x14,23x15,23x16,23x17,24x0b,24x5,24x7,24x8,24x9,24x12,24x13,24x15
angela|4x13,4x16,5x3,5x5,5x17,6x6,7x6,8x13,8x14,8x19,9x5,9x7,9x10,9x13,10x1,10x11,10x21,12x2,12x6,12x7,12x9,12x10,12x12,12x15,12x17,13x1,13x16,14x10,14x15,14x20,15x8,15x17,16x5,16x9,16x18,17x9,17x15,18x17
horace|2x18,2x20,3x4,3x7,3x8,3x15,4x3,4x4,4x10,4x12,4x15,4x28,5x1,5x18,8x2,8x7,8x13,8x14,9x8,9x11,9x13,10x1,10x11,10x23,11x2,11x11,11x18,11x19,18x17
opie|4x13,4x16,5x3,5x5,5x8,6x1,7x9,7x12,8x13,8x19,9x18,10x11,10x21,13x1,14x14,14x15,16x5,16x9,16x13,17x9,17x15,18x1,18x7,18x19,19x14,20x8,21x1,23x0b,23x3,24x8
fouad|5x7,6x1,6x6,14x15,16x4,16x17,21x10,23x0b
carl|4x23,5x2,6x2,7x4,8x13,8x20,9x1,9x7,9x10,9x13,9x14,9x18,10x16,10x21,11x13,11x16,12x6,13x1,13x5,13x10,13x16,14x3,15x14,15x15,15x16,16x4,16x7,17x1,17x15,18x7,18x16,19x14,20x16,23x8
jake-tucker|1x7,2x4,2x7,3x2,3x10,3x14,4x1,4x8,5x2,5x15,5x17,6x1,7x16,8x5,8x13,14x11
jasper|2x18,3x1,3x2,4x14,4x25,11x10,12x6,17x15,19x15
ricardo|3x2,4x14,4x25,12x6
bertram|3x11,4x22,9x16
vinny|12x6,12x8,15x1
new-brian|7x5
nate-griffin|3x14,4x27
buzz-killington|5x5,6x3,7x5
pearl-burton|3x17,8x17,18x17
randy-fulcher|5x11
quagmires-kids|4x11,7x6,8x6,10x21
sheila|11x7
mayor-west|2x12,2x18,2x19,2x20,3x8,3x11,3x17,3x21,4x3,4x4,4x6,4x11,4x13,4x14,4x19,4x21,4x23,4x25,4x26,5x1,5x4,5x6,5x7,5x8,5x9,5x12,5x15,5x17,6x1,6x2,6x3,6x5,6x12,7x2,7x9,7x12,7x15,8x1,8x3,8x4,8x8,8x11,8x12,8x13,8x14,8x16,8x17,8x18,8x19,9x1,9x4,9x5,9x6,9x7,9x13,9x14,9x15,10x1,10x6,10x8,10x9,10x12,10x16,10x21,11x2,11x5,11x6,11x7,11x10,11x12,11x13,11x16,11x18,11x19,11x21,12x1,12x3,12x6,12x10,12x12,12x16,12x19,12x20,12x21,13x1,13x3,13x5,13x6,13x10,13x11,13x12,13x13,13x16,14x2,14x4,14x11,14x14,14x15,14x16,14x17,15x2,15x4,15x9,15x11,15x14,15x18,15x19,16x1,16x4,16x5,16x17,16x18,17x7,17x15,17x20,18x5,18x17,18x18
evil-monkey|2x15,2x21,3x11,3x15,4x1,4x7,4x10,4x13,5x1,5x6,5x17,6x1,6x10,6x11,7x12,8x5,8x20,19x2,19x7
consuela|6x3,6x5,7x7,8x8,8x11,8x19,8x20,9x1,9x7,9x9,9x18,10x4,10x9,10x19,10x21,10x22,10x23,11x9,11x10,11x12,11x16,11x17,12x6,13x1,13x16,14x3,14x15,14x20,15x19,16x1,16x5,16x15,17x2,17x10,17x19,18x16,19x3,19x14,23x10,24x12
death|2x6,2x20,3x6,3x9,3x21,4x6,4x12,4x21,5x18,9x10,10x9,11x17,12x13
giant-chicken|2x3,4x3,5x16,5x18,7x9,8x10,8x13,8x20,9x13,9x18,10x23,11x4,11x12,14x15,15x4,16x4,17x11,18x17,18x19,19x7,19x10,19x13,20x9,21x12,23x5,24x6,24x10,24x15
james-woods|4x11,6x9,8x15,8x20,9x1,10x13,13x1,15x4
jesus|1x3,2x2,3x13,4x1,4x3,4x16,5x1,5x15,7x2,8x2,8x13,8x16,9x17,11x1,12x6,12x13,13x6,15x8,15x9,15x14,16x4,16x14,17x16,18x19,19x14,20x11,22x15,23x0b,23x11,23x14,25x0b
god|1x1,2x7,2x9,2x12,3x8,4x3,4x10,4x16,4x27,6x4,7x2,7x11,8x5,8x13,8x0,10x13,11x1,11x8,11x11,12x13,12x15,13x6,13x7,16x17,16x18,16x20,18x19,19x5,19x15,22x15,24x6
greased-up-deaf-guy|3x1,4x1,4x2,4x10,4x29,9x8,11x4,15x4,19x9
ida-davis|8x18,10x6,11x12,12x3,12x6,13x16,14x2,14x7,15x10,16x4,16x14,16x17,16x19,17x13,18x2,18x8,19x7,19x14,19x15,20x3,20x5,20x15,21x5,24x8
brenda-quagmire|8x7,10x3,14x7,18x17
muriel-goldman|3x8,3x19,4x6,4x26,5x17,6x3,7x3,7x9,9x1,16x17,17x15,18x17,20x13
cleveland-jr|2x5,2x7,2x21,8x19,12x20,13x2,13x5,13x16,14x6,14x7,14x9,14x11,15x9,15x10,16x3,16x4,16x14,16x19,17x15,18x2,18x6,18x7,18x12,18x15,19x1,20x10,20x16,20x19,21x2,21x9,21x12,22x10,22x12,22x14,23x12,23x17
dylan-flannigan|6x11,12x11
kool-aid-man|1x1,4x24,5x6,6x4,9x12,10x5,11x12,13x1,15x4,16x17,18x17,18x18,19x6,19x15,20x2
wild-west|19x7,19x14,20x3,20x7,20x10,20x13,20x14,20x16,20x19,21x1,21x2,21x8,21x10,21x12,22x3,22x15,23x0,23x6,23x8,24x1,24x2,24x10,24x11,24x12,24x13,24x15
doug|17x17,18x20,19x5,19x14,19x17,19x18,20x1,20x4,20x5,20x6,20x8,21x4,21x8,21x10
vern-and-johnny|2x2,4x3,4x12,4x18,4x23,5x4,6x9,14x15,18x17
penelope|10x19
conway-twitty|5x13,6x7,7x9,9x18,11x6
jonathan-weed|1x1,1x5,2x2,2x7,2x8,2x18,3x1,3x3,3x9,18x17
paddy-tanniger|2x21,4x12,5x3,18x17
donna-tubbs-brown|8x19,10x8,12x6,12x18,12x20,13x5,13x10,13x14,13x16,13x17,13x18,14x1,14x6,14x7,14x9,14x11,14x16,14x18,15x5,15x9,15x10,15x14,15x20,16x1,16x3,16x4,16x9,16x10,16x14,16x16,16x19,17x1,17x5,17x8,17x14,17x15,17x18,18x1,18x2,18x6,18x7,18x8,18x9,18x10,18x12,18x15,18x17,19x1,19x3,19x6,19x7,19x14,20x3,20x10,20x14,20x16,20x17,20x19,21x1,21x2,21x3,21x4,21x5,21x9,21x10,21x11,21x16,21x19,22x8,22x9,22x10,22x12,22x14,23x4,23x7,23x8,23x10,23x12,23x13,23x14,23x15,23x16,23x17,24x0,24x5,24x8,24x13
rallo-tubbs|8x19,9x18,12x5,12x20,13x5,14x6,14x7,14x9,14x11,15x5,15x9,15x10,16x9,16x14,16x19,17x15,18x6,18x7,18x9,18x12,18x15,20x14,20x19,21x2,22x10,22x12
roberta-tubbs|12x20,13x5,13x16,14x6,14x7,14x9,14x11,14x16,15x9,15x10,16x9,16x14,16x19,17x15,18x2,18x6,18x7,18x12,18x15,20x16,21x2,21x6,22x10,22x12,23x10
olivia-fuller|3x18,5x7,15x1
stacy-tucker|2x7,4x1
judge-blackman|1x1,2x7,3x13,3x17,4x6,4x9,5x1,6x4,6x8,7x6,8x16,9x10,10x5,11x16,12x6,16x14,18x17
al-harrington|4x29,6x1,6x11,7x9,7x10,8x19,10x21,13x1,13x2,13x16,15x14,17x15,19x5,19x14
marguerite-pewterschmidt|2x1
ruth-cochamer|4x4,4x6,5x8,5x10,6x7,9x4,10x20,11x7,12x4,13x8,14x12,15x13,15x16,15x18,16x4,16x8,17x19,18x4,19x6,20x16,24x7
patty|4x4,4x6,4x13,5x8,5x10,6x7,9x4,11x7,12x4,13x8,14x12,15x13,15x16,15x18,16x4,16x8,17x19,18x4,19x6,20x16,21x8,24x7
gina|2x14,3x5,3x10,4x4,4x6,6x7,6x8,7x13,8x11,9x13,18x10
miss-tammy|13x9,13x17,14x1,14x2,14x15,15x6,15x14,17x3,20x4,20x8,21x10,24x1
jeff-fecalman|8x7,10x3
jess-schlotz|17x1,17x2,18x17
nicole-chicken|5x16,16x4,19x10,23x5
james-bottomtooth|4x15,4x25,5x16,7x9,7x12,9x14,23x16
santos-and-pasquel|3x18,4x5,4x8,4x12,6x6
bert-and-sheila|17x9,17x13,17x14,18x1,18x2,18x4,18x7,18x16,19x14
preston-lloyd|20x8,20x20,21x5,21x6,21x16,21x18,22x2,22x10,23x0,23x3,24x8
jim-kaplan|2x8,2x12,2x16,3x10,3x15,3x22,4x10,4x29,5x3,5x14,7x9,9x13,14x15
tomik-and-bellgarde|6x11,8x9,8x12,8x13,9x7,9x10,10x22,12x17,13x16,16x4,24x10
stella|10x11,12x9,12x15,12x17,13x16,15x12,16x9,16x18,18x1,19x9,20x8,21x16
mr-washee-washee|9x14,15x13,16x4
lana-lockhart|4x2,4x6
derek-wilcox|7x14,9x1,18x17
phineas-and-barnaby|2x17,3x15,5x13,11x17,14x15,16x5
chip-griffin|12x2,19x15
big-fat-paulie|2x16,18x17
principessa|11x5,11x18,11x21,19x7,20x15
nigel-pinchley|3x4,18x17
jeffrey|12x1,13x16,14x14,19x6,20x7,20x16,22x1,23x13
elle-hitler|4x26,6x2,18x5,18x11,19x7,19x14,19x19,20x7,21x4,21x5,21x16,22x9,22x14,23x4,23x5,23x9,24x12,24x13,25x0b
fjurg-van-der-ploeg|7x1,7x6,7x7,18x3,24x15
holden-caulfield|3x8,3x19,8x20,17x15,18x9,19x8
eddie-the-ostrich|7x7,9x18,15x4,15x20,16x1,16x4,16x17,17x15,19x7,23x2
barbershop-quartet|4x5,4x22,8x1,11x4
pawtucket-pat|2x20,23x3
mr-berler|2x14,3x5,3x8,4x6,4x19,13x1
esther|4x4,4x6,5x8,5x10,6x7,9x4,11x7,12x4,13x8,14x12,15x16,15x18,16x4,16x8,17x19,19x6,24x7,24x15
beth|2x12,3x15,4x3,4x6,4x13,5x8,5x10,6x7
lou-spinazola|16x6,16x7,16x8,17x1
crystal-quagmire|2x21,13x10,14x7
anna-lee-quagmire|8x6
joan-quagmire|4x21,18x17
bud-swanson|14x2
boston-stewie|22x6
evil-stewie|9x12
doug-the-pimple|4x7
brooke-roberts|4x7,11x12
carolyn|7x1,11x12
rita|8x4,11x12
kate|10x11,11x12
tracy-flannigan|6x11,11x12,16x4
miss-emily|10x14,11x12,14x1
ellie|16x10
seabreeze|3x13,11x12
alana-fitzgerald|20x17
old-west|21x12
nugget|23x5
brick-baker|20x13,20x16,24x8,24x12
billy-finn|10x14,17x15,19x7
cecil-pritchfield|16x12,18x17
franz-gutentag|9x11,18x17
bobby-briggs|11x5
griffin-peterson|7x16
gretchen-mercer|14x17
evelyn|12x12
max-weinstein|3x22,8x2
priscilla|9x1,18x17
stryker-foxx|16x2
mr-fargus|2x7,2x10
charmese|11x11
sonja|12x3
mahmoud|11x15
eli-amish|10x7
deirdre-jackson|9x5
ross-fishman|3x19,11x1,18x17
muddy-drawers|20x2
george-townsend|18x11
miss-tiggywinkles|20x5
kitt-and-dog-holloway|24x10
hudson|17x3
pouncy|19x19
isabella|15x19
courtney|17x15
sujin|14x10
kimi|13x18,18x6
lindsey|10x13
charles-yamamoto|10x16
chadley|14x17
mac-bookpro|20x9
georgie-pizza-man|20x12
ivan-hacker|21x19,21x20
joey-goodtimes|24x14
natalia-nanny|16x3
antonio-monatti|2x11,11x13
arthur-valentine|16x10,17x18
robot-brian|4x29,17x12
tatum-orphan|21x15
hammer-millennial|16x18
heather-mannequin|13x11
sheldon-turtle|11x6
lyle-robot|14x3
scotty-jennings|10x12
janet-daycare|2x15
kent-lastname|11x7
oscar-bear|12x3
stephanie-bully|21x19
pam-jerome|12x18,13x16
mike-pulaski|12x4,18x17
julie-jolly-farm|8x13
anthony-boyfriend|8x13
kyle-paperboy|5x11
michael-milano|6x7
scott-boyfriend|7x8
sam-southern|3x12
nora-police|10x23
amanda-barrington|11x22
reginald-barrington|11x22
liza-baby|22x1
seymour-crook|20x15
gonzo-parrot|21x16
dottie-airbnb|21x17
becky-widow|21x13
holly-and-kyle|19x11
brad-swimmer|4x28
lady-redbush|7x16
king-stewart|7x16
shellie-barnes|23x2
heddy-toothbrace|20x9
frances-waitress|24x5
blofella|22x12
carmen-perez|24x9
amber-carny|21x9
ladawn-babysitter|4x8
naomi-and-dale|8x0,9x9,10x21
tori-and-vic|14x8
hendersons|19x16
emma-vet-nurse|22x15
padma-tech-support|14x20
miles-musket|2x12,12x1
quiet-burp|24x10
lucy-stools|24x10
vivienne-tycoon|24x10
guillermo-softball|1x5,2x7,2x12
dr-kaplan|2x4,2x13,3x1
meredith-nanny|20x7
stu-griffin|4x29,4x30
francois|9x17
daggermouth|3x10
salty|3x10
hennessey|3x10
black-knight|3x9
dallas-portland|14x18
shelby-jeweler|14x18
gloria-ironbachs|2x8
sarah-bennett|2x8
boothbishop|6x12,17x8
anna-vet-intern|6x12
adrien-beaky|6x12,19x7
jamie-handyman|20x18
chase-stuntman|21x18
dennis-boyfriend|23x13,24x2,25x0b
bj-bruce-jeffrey|25x0b
the-devil|25x0
steve-bellows|3x4
eliza-pinchley|3x4
amanda-rebecca|2x13,4x14
luke-inmate|8x11
martha-hotline|16x7
toby-kidney|11x12
mr-cow|6x8
mother-maggie|3x20,8x13,10x18
randall-jolly-farm|8x13
prince-faisal|10x20
mr-stone|12x15
mrs-wilson|7x6,18x17
omar-speller|7x6
flappy|2x5
leonard-cornfeathers|1x6
snuffles|19x2
rufus-griffin|2x9
ulysses-griffin|2x18
griffin-ancestors|2x8,2x4,2x17,3x14,4x13,4x28,10x7,14x11
james-the-cat|7x12
loka|4x13
carrie-dog-lover|20x3
dr-snelling|24x5
commander-bensinger|23x15
widow-lloyd|23x0b
peter-hologram|21x6
terminator-peter|19x13
baby-squirrel|19x3
zac-sawyer|6x8,12x11,18x4
lando-griffin|2x14
no-trash-cougar|4x3,15x4,17x18
phil-and-candy-straight|19x6
lonely-exterminator|17x4
vernon-water-bear|17x4
allen-stepfather|21x12
pope|2x2,3x20
santa-claus|3x16,9x7,7x13,15x9,18x9,23x0b
cult-leader|1x3
jennifer-cult|1x3
human-brian|8x1
happy-asking-panda|20x10
shauna|4x11
rabbi-goldberg|3x22,8x2
seamus-son-woody|18x9
frank-sinatra-jr|4x19,7x6,15x2
cheryl-tiegs|9x14,11x12
moses-watchman|21x18
michael-eisner|3x2,3x13,3x21,4x7,4x16
karina|8x13
made-in|23x15
biscuit|2x13
hops|17x9
stewies-clones|8x6
irene-takanawa|11x16,15x8
pip-heiress|17x8
horatio|17x14
landon|13x17
chloe-runner|13x2
corey|17x4,17x8,17x19,22x10
patrick-mccloskey|23x0
scottish-brute|16x13
jerry-kirkwood|5x6
victor-playmate|5x7
alyssa|4x25
wework-lunatic|22x2
kathy-ireland-cutout|8x2,17x18
sydney-and-odette|24x11
rachel-goldman|19x14
desmond-voyage|23x13
`;
