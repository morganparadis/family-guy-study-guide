// Show facts: question | right answer | three wrong answers separated by ;  | difficulty 1-3 | extra detail
const FACTS_RAW = String.raw`
Who created Family Guy?|Seth MacFarlane|Matt Groening; Mike Judge; Trey Parker|1|He also voices several of the main characters.
What city do the Griffins live in?|Quahog|Springfield; Langley Falls; Stoolbend|1|It is a fictional city in Rhode Island.
What state is Quahog in?|Rhode Island|Massachusetts; Connecticut; Maine|1|Wikipedia says it is modeled after Cranston, Rhode Island.
What street does Quagmire live on, as Peter's neighbor?|Spooner Street|Evergreen Terrace; Rainey Street; Cherry Street|1|Joe and Cleveland are neighbors there too.
What is Quagmire's catchphrase?|Giggity|Bazinga; Cowabunga; Excelsior|1|Its creator says a Jerry Lewis impression inspired it.
What is Quagmire's job?|Airline pilot|Police officer; Deli owner; News anchor|1|He is a commercial pilot.
What is Joe Swanson's job?|Police officer|Pharmacist; Mail carrier; Pilot|1|He is also married to Bonnie.
Who voices Lois?|Alex Borstein|Mila Kunis; Jennifer Tilly; Lori Alan|1|She also voices Tricia Takanawa and Loretta Brown.
Who voices Chris?|Seth Green|Seth MacFarlane; Mike Henry; Danny Smith|1|His audition was an impression of Buffalo Bill from The Silence of the Lambs.
Who has voiced Meg since season 2?|Mila Kunis|Lacey Chabert; Alex Borstein; Rachael MacFarlane|1|She took over after the first season.
Who voiced Meg in season 1?|Lacey Chabert|Mila Kunis; Tara Strong; Mae Whitman|2|She left because of schoolwork and her role on Party of Five.
Who voices Joe Swanson?|Patrick Warburton|Adam Carolla; Mike Henry; Phil LaMarr|1|
Who voices Bonnie Swanson?|Jennifer Tilly|Alex Borstein; Nicole Sullivan; Lori Alan|2|
Who originally voiced Cleveland?|Mike Henry|Arif Zahir; Kevin Michael Richardson; Phil LaMarr|2|He also voices Herbert, Bruce, and Consuela.
Who took over as the voice of Cleveland?|Arif Zahir|Mike Henry; Phil LaMarr; Danny Smith|2|The change was announced in September 2020.
Who voiced Mayor Adam West?|Adam West|Burt Ward; James Woods; Patrick Warburton|1|He played a fictional version of himself until his death in 2017.
Who voices Wild West?|Sam Elliott|Gerald McRaney; Bryan Cranston; Sam Neill|2|
Who voices Ernie the Giant Chicken?|Danny Smith|Seth MacFarlane; Mike Henry; Seth Green|3|The writer also voices the Evil Monkey.
Who voices Bertram, Stewie's half-brother?|Wallace Shawn|Seth Green; Tony Sirico; Danny Smith|3|
Who voiced Vinny, the dog adopted after Brian's death?|Tony Sirico|Danny Smith; Joe Pesci; Mike Henry|2|
What is Stewie's middle name?|Gilligan|Glenn; Francis; Carter|2|His full first name is Stewart.
What is Lois's maiden name?|Pewterschmidt|Swanson; Goldman; Takanawa|1|Her wealthy parents are Carter and Barbara.
What is Peter's middle name?|Löwenbräu|Pawtucket; Francis; Quincy|3|
What is Cleveland Brown's middle name?|Orenthal|Jerome; Lamar; Rallo|3|
What is Chris's middle name?|Cross|Carter; Milton; Gilligan|3|His full name is Christopher Cross Griffin.
What is the name of Stewie's teddy bear?|Rupert|Jasper; Bertram; Oscar|1|
Who is Lois's father?|Carter Pewterschmidt|Francis Griffin; Mort Goldman; Tom Tucker|1|
Who is Quahog's pharmacist?|Mort Goldman|Dr. Hartman; Horace; Bruce|1|His wife is Muriel and his son is Neil.
What lived in Chris's closet?|The Evil Monkey|The Giant Chicken; A greased-up man; Death|1|
What breed is Brian?|Labrador Retriever|Beagle; Poodle; Greyhound|1|He is white.
Which episode was the pilot?|Death Has a Shadow|I Never Met the Dead Man; Mind Over Murder; Da Boom|2|It first aired on January 31, 1999.
Family Guy premiered right after which event?|Super Bowl XXXIII|The 1999 Oscars; The Simpsons' 200th episode; New Year's Eve 1998|2|That was January 31, 1999.
Which MacFarlane student film led to Family Guy?|The Life of Larry|Frog Baseball; Bottle Rocket; The Spirit of Christmas|2|A second short, Larry & Steve, followed it.
In MacFarlane's early shorts, what was the talking dog called?|Steve|Larry; Milt; Brian|3|The man was Larry. They became Brian and Peter.
What spin-off followed Peter's neighbor to Virginia?|The Cleveland Show|American Dad!; Bordertown; Joe's World|1|It was set in Stoolbend.
In what year did Family Guy return after its cancellation?|2005|2002; 2003; 2007|2|Strong DVD sales and rerun ratings helped bring it back on May 1.
Which show was the last animated series before Family Guy nominated for the Outstanding Comedy Series Emmy?|The Flintstones|The Simpsons; King of the Hill; The Jetsons|3|Family Guy was nominated in 2009, and the earlier show in 1961.
In which episode is Brian killed by a car?|Life of Brian|Brian's a Bad Father; Dog Gone; Christmas Guy|2|It aired on November 24, 2013.
Who is Family Guy's news anchor alongside Diane Simmons?|Tom Tucker|Ollie Williams; Tricia Takanawa; Jake Tucker|1|
Who handles the Blaccu-Weather forecast?|Ollie Williams|Jerome; Tom Tucker; Bruce|1|He is voiced by Phil LaMarr.
Which actor was Meg and Chris's high school originally named after?|James Woods|Adam West; Patrick Warburton; Ryan Reynolds|2|The actor also plays himself on the show.
Where does Peter work now, after the toy factory?|Pawtucket Brewery|Happy-Go-Lucky Toys; Goldman's Pharmacy; Quahog Cable News|1|
Which "Road to" director left to co-create Phineas and Ferb?|Dan Povenmire|Greg Colton; Pete Michels; Dominic Polcino|3|He also directed the "Shipoopi" number.
Who has composed music for the show, and had a 1976 disco hit?|Walter Murphy|Ron Jones; Danny Elfman; Alan Silvestri|3|The hit was "A Fifth of Beethoven."
`;
