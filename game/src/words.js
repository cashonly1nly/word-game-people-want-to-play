// Letterloom — the word list the game accepts, and the letter bag it draws from.
// One file, one job: which words count, and which letters appear on the loom.
// The list is common English words of 3 to 8 letters; a word not in it is not a
// valid weave. It is deliberately broad so ordinary words a player tries count.
export const WORDS = new Set((
  'ace act add age ago aid aim air ale all and ant ape apt arc are arm art ash ask ate awe axe ' +
  'bad bag ban bar bat bay bed bee beg bet bid big bin bit bow box boy bud bug bun bus but buy bye ' +
  'cab can cap car cat cow cry cub cup cut dad dam day den dew did die dig dim din dip dog dot dry ' +
  'due dug ear eat eel egg ego elf elk elm end era eve eye fan far fat fee few fig fin fir fit fix ' +
  'flu fly fog for fox fun fur gap gas gem get gig gin got gum gun gut guy gym ham has hat hay hen ' +
  'her hey hid him hip his hit hog hop hot how hub hue hug hum hut ice ill ink inn ion ira jam jar ' +
  'jaw jay jet job jog joy jug jut keg ken key kid kin kit knee knew knot know lab lad lag lap law ' +
  'lay leg let lid lie lip lit log lot low mad man map mat may men met mix mud mug nap net new nil ' +
  'nod nor not now nut oak oar oat odd off oil old one opt orb our out owl own pad pal pan pat paw ' +
  'pay pea pen per pet pie pig pin pit pod pop pot pro pry pub put rag ram ran rap rat raw ray red ' +
  'rib rid rig rim rip rob rod rot row rub rug rum run rut sad sag sap sat saw say sea see set sew ' +
  'she shy sick sigh sign silk sing sink sip sir sit six ski sky sly sob son song soon sore sort ' +
  'soul soup sour span spare speak speed spell spend spent spill spin spine split spoke spoon sport ' +
  'spot spray spread spring square stable stage stain stair stake stamp stand star start state station ' +
  'stay steal steam steel steep steer stem step stick still sting stir stock stone stood stool stop ' +
  'store storm story stove straight strange strap straw stream street stress stretch strict strike ' +
  'string strong struggle student study stuff stupid style subject submit success such sudden suffer ' +
  'sugar suggest suit summer sun super supply support suppose sure surface surprise surround survey ' +
  'survive suspect sustain swap swear sweat sweep sweet swell swift swim swing switch symbol symptom ' +
  'system table tackle tail take tale talk tall tank tap tape target task taste tax tea teach team ' +
  'tear tell ten tend term test text than thank that the their them then there these they thick thin ' +
  'thing think third this those though thought thread three throat through throw thumb thus ticket ' +
  'tide tie tight tile till time tin tiny tip tire title to toast today toe together toilet tomato ' +
  'tomorrow ton tone tongue tonight too tool tooth top topic total touch tough tour toward tower town ' +
  'toy trace track trade train travel tray treat tree trend trial tribe trick trip troop trouble truck ' +
  'true trust truth try tube tune turn twice twin two type ugly uncle under union unit until upon ' +
  'upper upset urban urge use used useful usual valley value various vary vast verb very via victim ' +
  'video view village visit visual vital voice volume vote voyage wage wait wake walk wall want war ' +
  'warm warn wash waste watch water wave way weak wealth weapon wear weather web wedding week weird ' +
  'welcome well west wet what wheel when where which while white who whole whom whose why wide wife ' +
  'wild will win wind window wine wing winner winter wipe wire wise wish with within without witness ' +
  'wolf woman wonder wood word work world worry worth would wound wrap write writer wrong yard year ' +
  'yellow yes yet yield you young your youth zone ' +
  'able acid aged also area army away baby back ball band bank bare base bath beam bear beat been ' +
  'beer bell belt bend bent best beta bias bill bird bite bitter black blade blame blank blast blaze ' +
  'blend blind block blood blow blue blur board boast boat body boil bold bolt bond bone book boost ' +
  'boot bore born boss both bowl bulk bull bump burn burst bury bush busy cake calf call calm came ' +
  'camp cane care carp cart case cash cast cave cell cent chap char chat chef chew chin chip chop ' +
  'cite city clad clam clan clap claw clay clean clear clerk click cliff climb clip clock close cloth ' +
  'cloud club clue coach coast coat code coil coin cold colt come cone cook cool cope copy core corn ' +
  'cost cozy crab crew crop crow cruel cube cure curl cute damp dare dark data date dawn dead deal ' +
  'dear debt deck deed deep deer defy demo dent deny desk dial dice died diet dime dine dirt dish ' +
  'dive dock does doll dome done door dose dose dot dose down drag draw drew drip drop drum dual ' +
  'duck dude due dull dumb dump dune dust duty each eager eagle early earn earth ease east easy eat ' +
  'echo edge edit else emit empty end era even ever every exact exam exit face fact fade fail fair ' +
  'fall fame fare farm fast fate fear feat feed feel feet fell felt fence fern few fiat fib field ' +
  'fierce fig fill film find fine fire firm first fish fizz flag flame flat flea fled fleet flesh ' +
  'flew flex flip flow foam foil fold folk fond font food fool foot ford fore fork form fort forum ' +
  'foul four fowl free frog from fuel full fund funk fury gain gala game gap garb gas gate gave ' +
  'gear gem gene gent gift girl give glad glam glare glass gleam glide glee glow glue goal goat ' +
  'gold golf gone good gown grab gram grand grant grape graph grasp grass grave gray great greed ' +
  'green greet grid grief grin grip grit groom gross ground group grow grub grunt guard guess guest ' +
  'guide guild guilt guitar gulf gun gut guy habit hail hair half hall halo halt hand hang hard ' +
  'harm harp harsh haste hat hate haul have hawk haze head heal heap hear heart heat heed heel ' +
  'held hell helm help herb herd here hero hid hide high hike hill hint hire his hiss hit hive ' +
  'hoist hold hole holy home hone hood hook hope horn horse hose host hour house huge hull human ' +
  'hump hunt hurl hurt hush hut hype icon idea idle inch inch into iron item jam jazz jean jeep ' +
  'jerk jest jet job jock join joke jolt jot joy judge juice jump junk jury just keen keep kept ' +
  'kick kid kill kind king kiss kite knee knew knit knot know lab lace lack ladder lady laid lake ' +
  'lamb lamp land lane lap large laser last late laugh lava lawn law lay lazy lead leaf leak lean ' +
  'leap learn lease least leather leave led left leg lend lens less liar lid lie life lift light ' +
  'like limb line link lion lip list lit live load loaf loan lock log lone long look loom loop ' +
  'loose lord lose loss lost lot loud love luck lump lung lure lush made mage magic maid mail ' +
  'main make male mall malt man mane many map march mare mark mass mast mat mate math maze mead ' +
  'meal mean meat meet melt memo mend menu mere mesh mess metal meter mew mice mid mild mile ' +
  'milk mill mind mine mint miss mist mix moan mock mode mold mole molt mom monk mood moon moor ' +
  'more morn most moth move much mud mug mule muse mush must mute mutt myth nail name nap nape ' +
  'navy near neat neck need nest net new news next nice nick niece night nine no nod noise none ' +
  'noon nor norm nose note noun now nude null numb nun nurse nut oak oar oath oat obey oboe odd ' +
  'off oil old omit once one only onto open oral orbit order organ other ought ounce our out oven ' +
  'over owe owl own pace pack pact pad page pain paint pair pale palm pan pane pant papal par ' +
  'park part pass past pat path paw pay pea peak pear peat peek peel peer peg pen pep per pest ' +
  'pet pew pick pie pier pig pile pin pine pink pint pipe pit pity plan plant plate play plea ' +
  'pledge plight plot plow ploy plug plum plus pod poem poet point poke pole poll pond pool ' +
  'poor pop pore pork port pose post pot pour pout pray prep prey price pride prim print prior ' +
  'prism privy prize probe prod proof prop prose proud prove prowl pry pub puck puff pull pulp ' +
  'pulse pump punch punk puny pup pure purr push put quad quail quake qualm quart quay queen ' +
  'query quest quick quiet quilt quit quiz quota quote race rack rage raid rail rain rake ram ' +
  'ramp ranch rang rank rant rap rare rash rat rate rave raw ray raze reach react read real ' +
  'realm ream reap rear reason rebel recall recent recess recipe reckon record recur red reed ' +
  'reef reel refer reform refuse regard region regret regular rehearse reign rein reject relate ' +
  'relax relay release relief rely remain remark remedy remind remote remove render rent repair ' +
  'repeat replace reply report repose repot rescue resent reserve reside resign resist resort ' +
  'rest result resume retail retain retire return reveal review reward rhyme rib rice rich ride ' +
  'ridge rifle right rigid ring rinse riot ripe rise risk rival river road roam roar roast robe ' +
  'rock rode role roll roof room root rope rose rot rough round route row royal rub rude rug ' +
  'rule rumble run rung runt rural rush rust rut sad safe saga sage said sail saint salad sale ' +
  'salt same sand sane sang sank sap sat sauce save saw say scale scan scar scare scene scent ' +
  'school scope score scout scrap scream screen screw script scrub sea seal seam search season ' +
  'seat second secret sect seed seek seem seen seep seer self sell semi send sense sent serve ' +
  'set settle seven sever sew sex shade shake shall shame shape share sharp shave she shed ' +
  'sheep sheer sheet shelf shell shift shine ship shirt shock shoe shoot shop shore short shot ' +
  'should shout show shown shut shy sick side sigh sight sign silk sill silly silo sing sink ' +
  'sip sir site sit six size skate ski skid skill skin skirt skull sky slab slack slam slap ' +
  'slate slave sled sleek sleep sleet slept slice slick slide slight slim slip slit slope slow ' +
  'slug slump small smart smash smell smile smoke smooth snack snail snake snap snare snarl ' +
  'sneak sneer snip snob snow snug soak soap soar sob sob sober sock soda soft soil solar sold ' +
  'sole solid solve some son song soon soot sore sort soul soup sour south space span spare ' +
  'spark speak spear speck speed spell spend spent spice spill spin spine spirit spit spite ' +
  'split spoke spoon sport spot spray spread spring square stable stage stain stair stake ' +
  'stall stamp stand star stare start state station stay steak steal steam steel steep steer ' +
  'stem step stern stick still sting stir stock stone stood stool stop store storm story ' +
  'stove straight strain strand strange strap straw stream street stress stretch strict ' +
  'strike string strip strive stroke stroll strong struggle student study stuff stupid style ' +
  'subject submit success such sudden suffer sugar suggest suit summer sun super supply ' +
  'support suppose sure surface surprise surround survey survive suspect sustain swap swear ' +
  'sweat sweep sweet swell swift swim swing switch symbol symptom system table tackle tail ' +
  'take tale talk tall tank tap tape target task taste tax tea teach team tear tell ten ' +
  'tend term test text than thank that the their them then there these they thick thin ' +
  'thing think third this those though thought thread three throat through throw thumb ' +
  'thus ticket tide tie tight tile till time tin tiny tip tire title to toast today toe ' +
  'together toilet tomato tomorrow ton tone tongue tonight too tool tooth top topic total ' +
  'touch tough tour toward tower town toy trace track trade train travel tray treat tree ' +
  'trend trial tribe trick trip troop trouble truck true trust truth try tube tune turn ' +
  'twice twin two type ugly uncle under union unit until upon upper upset urban urge use ' +
  'used useful usual valley value various vary vast verb very via victim video view village ' +
  'visit visual vital voice volume vote voyage wage wait wake walk wall want war warm warn ' +
  'wash waste watch water wave way weak wealth weapon wear weather web wedding week weird ' +
  'welcome well west wet what wheel when where which while white who whole whom whose why ' +
  'wide wife wild will win wind window wine wing winner winter wipe wire wise wish with ' +
  'within without witness wolf woman wonder wood word work world worry worth would wound ' +
  'wrap write writer wrong yard year yellow yes yet yield you young your youth zone ' +
  'about above abuse accent accept access accident account accuse achieve acid acquire across ' +
  'action active activity actor actress actual adapt add address adjust admire admit adopt ' +
  'advance affair affect afford afraid after again against age agency agenda agent agree ahead ' +
  'alarm album alert alike alive allow almost alone along aloud alpha already also alter always ' +
  'amaze amount analyse ancient anger angle angry animal announce annual another answer anxiety ' +
  'apart apex appear apple apply appoint argue arise armed army around arrange arrest arrive ' +
  'arrow article artist ashamed aside ask asleep aspect assess asset assign assist assume assure ' +
  'athlete attack attempt attend attract auction author autumn avenue average avoid awake award ' +
  'aware awful awkward badge badly baggy baker balance ball ban band bank bar bare bargain barn ' +
  'base basic basis basket bath battle bay beach beam bear beard beast beat beauty become bed ' +
  'bee beef beer before beg begin behave behind belief bell belong below belt bench bend benefit ' +
  'beside best bet better beyond bid big bill bind bird birth bit bite black blade blame blank ' +
  'blast blaze blend blind block blood blow blue blur board boast boat body boil bold bolt bond ' +
  'bone book boost boot border bore born boss both bother bottle bottom bound bowl box boy brain ' +
  'branch brave bread break breath breathe breeze brick bridge brief bright bring broad broken ' +
  'bronze brook broom brother brown brush bubble budget buffer bug build bullet bunch burden ' +
  'burn burst bury bus bush business busy but butter button buy buyer cable cage cake call calm ' +
  'camera camp can canal cancel cancer candid candle candy canvas cap capable capital captain ' +
  'capture car carbon card care career careful carpet carry cart case cash cast castle casual ' +
  'cat catch cause cease ceiling cell cent center century certain chain chair chalk chance ' +
  'change channel chaos chapter charge charity chart chase cheap check cheese chef chest chief ' +
  'child chill chip choice choose chop church circle citizen city civil claim class clean clear ' +
  'clerk clever click client cliff climb clinic clock close cloth cloud club clue coach coast ' +
  'coat code coffee coin cold collapse collar collect college colony color column combat come ' +
  'comedy comfort command comment common company compare compete complete complex compose ' +
  'compound concern concert conclude condition conduct confess confidence confirm conflict ' +
  'confuse congress connect consent consider consist constant consult contact contain content ' +
  'contest context continue contract contrast control cook cool cope copy core corn correct cost ' +
  'cotton couch cough could count county couple courage course court cover crack craft crash ' +
  'crazy cream create credit creek crew crime crisis crisp criteria critic crop cross crowd ' +
  'crucial cruel cruise crush cry culture cup cure curious current curtain curve cushion custom ' +
  'cut cycle daily damage dance danger dare dark data date daughter dawn day dead deal dear ' +
  'death debate debt decade decide decision declare decline decorate decrease deep deer defeat ' +
  'defend define degree delay deliver demand demo deny depart depend deposit depth deputy derive ' +
  'describe desert design desire desk despite detail detect determine develop device devote diagram ' +
  'dialog diamond diary die diet differ digital dinner direct dirt dirty disagree disappear disaster ' +
  'discover discuss disease dish dismiss display distance distinct divide doctor dog dollar domain ' +
  'door dose dot double doubt down dozen draft drag drain drama draw dream dress drift drink drive ' +
  'drop drum dry duck due dull dump dust duty each eager eagle early earn earth ease east easy ' +
  'eat echo edge edit educate effort egg eight either elbow elder elect elegant element elephant ' +
  'elite else email embark emerge emotion empire employ empty enable end enemy energy engage engine ' +
  'enjoy enough ensure enter entire entry envelope episode equal error escape essay essential ' +
  'estate estimate ethics even event every evidence evil exact exam example exceed except exchange ' +
  'excite excuse exercise exhaust exhibit exist exit expand expect expense expert explain explode ' +
  'export expose express extend extra eye fabric face fact factor fail fair faith fall false fame ' +
  'family famous fan fancy far farm fashion fast fat fate father fault favor fear feather feature ' +
  'federal fee feed feel fellow female fence festival fetch fever few fiber fiction field fierce ' +
  'fight figure file fill film final finance find fine finger finish fire firm first fish fit ' +
  'fix flag flame flat flavor flee fleet flesh flex flight flip float flood floor flour flow ' +
  'flower flu fluent fluid flush fly focus fog fold folk follow food fool foot for force forest ' +
  'forget fork form former forth fortune forward found frame free freeze frequent fresh friend ' +
  'frog from front frost fruit fuel full fun fund funny fur future gain game gap garden gas ' +
  'gate gather gear gem gender gene general gentle genuine gesture get ghost giant gift girl ' +
  'give glad glass global glory glove glow goal goat god gold golf gone good govern grab grace ' +
  'grade grain grand grant grape graph grasp grass grateful grave gray great green greet grey ' +
  'grid grief grin grip grocery ground group grow growth guard guess guest guide guilt guitar ' +
  'gun guy habit hair half hall hand handle hang happen happy hard harm harvest hat hate have ' +
  'hawk hazard head heal health hear heart heat heavy heel height hello help hence her hero ' +
  'herself hey hidden hide high hike hill hint hip hire his history hit hobby hold hole holiday ' +
  'holy home honest honor hook hope horizon horn horse host hotel hour house huge human humor ' +
  'hunt hurry hurt husband ice icon idea ideal identify ignore ill image imagine impact import ' +
  'impose impress improve inch income indeed index indoor infant infect info inherit initial ' +
  'injury inner input insect inside insist inspire install instance instead instrument insult ' +
  'intend intense interest internal international internet interpret interview into introduce ' +
  'invent invest invite involve iron island issue item itself jacket jazz jeans jet job join ' +
  'joint joke journal journey joy judge juice jump jungle junior jury just keen keep key kick ' +
  'kid kill kind king kiss kit kitchen knee knife knock know lab label labor lack ladder lady ' +
  'lake lamp land lane language large largely laser last late laugh launch law lawn layer lazy ' +
  'lead leaf league lean learn least leather leave lecture left leg legal lemon lend length ' +
  'less lesson let letter level library license lid life lift light like likely limb limit line ' +
  'link lion lip liquid list listen little live load loan local locate lock log logic lonely ' +
  'long look loose lord lose loss lot loud love low luck luggage lump lunch lung luxury machine ' +
  'mad magazine magic mail main major make male mall man manage manner many map march margin ' +
  'mark market marriage marry mask mass master match mate math matter may maybe mayor meal mean ' +
  'measure meat media meet member memory mental mention menu mercy mere merit mess metal meter ' +
  'method middle might mild mile milk mill mind mine minor minute mirror miss mission mistake ' +
  'mix mode model modern modest moment money monitor month mood moon moral more morning most ' +
  'mother motion motor mount mouse mouth move movie much mud multiple muscle museum music must ' +
  'mutual my myself mystery myth nail name narrow nation native natural nature near neat neck ' +
  'need negative neglect neither nerve nest net network neutral never new news next nice night ' +
  'nine no noble nod noise none noon nor normal north nose note nothing notice notion novel ' +
  'now nuclear number nurse nut object obtain obvious occasion occupy occur ocean odd off offer ' +
  'office often oil old olympic on once one only onto open opera opinion oppose option or ' +
  'orange orbit order organ origin other ought our out outcome outer output outside oven over ' +
  'owe own owner pace pack page pain paint pair palace pale pan panel panic paper parade parent ' +
  'park part party pass past path patience patient pattern pause pay peace peak peanut peer pen ' +
  'pencil people pepper per perfect perform perhaps period permanent permit person pet phase ' +
  'phone photo phrase physical piano pick picture piece pig pill pilot pin pink pioneer pipe ' +
  'pitch pity place plain plan plane planet plant plastic plate play pleasant please plenty ' +
  'plot plus pocket poem poet point pole police policy polish polite pond pool poor pop popular ' +
  'port pose position possible post pot potato potential pound pour powder power practical ' +
  'praise pray precise predict prefer prepare present president press pretty prevent price ' +
  'pride priest primary prime print prior prison private prize probably problem proceed ' +
  'process produce product profile profit program progress project promise prompt proof proper ' +
  'property propose prospect protect proud prove provide public pull pulse pump punch pupil ' +
  'purchase pure purpose push put puzzle quality queen question quick quiet quit quite quiz ' +
  'quote race rack radar radio rail rain raise rally range rank rapid rare rate rather raw ' +
  'reach react read ready real realm reason recall receive recent recess recipe reckon record ' +
  'recover red reduce refer reflect reform refuse regard region regret regular rehearse reign ' +
  'rein reject relate relax release relief rely remain remark remedy remind remote remove ' +
  'render rent repair repeat replace reply report repose rescue resent reserve reside resign ' +
  'resist resort rest result resume retail retain retire return reveal review reward rhyme ' +
  'rib rice rich ride ridge rifle right rigid ring rinse riot ripe rise risk rival river road ' +
  'roam roar roast robe rock rode role roll roof room root rope rose rot rough round route ' +
  'row royal rub rude rug rule rumble run rung runt rural rush rust rut sad safe saga sage ' +
  'said sail saint salad sale salt same sand sane sang sank sap sat sauce save saw say ' +
  'scale scan scar scare scene scent school scope score scout scrap scream screen screw ' +
  'script scrub sea seal seam search season seat second secret sect seed seek seem seen ' +
  'seep seer self sell semi send sense sent serve set settle seven sever sew sex shade ' +
  'shake shall shame shape share sharp shave she shed sheep sheer sheet shelf shell shift ' +
  'shine ship shirt shock shoe shoot shop shore short shot should shout show shown shut shy ' +
  'sick side sigh sight sign silk sill silly silo sing sink sip sir site sit six size ' +
  'skate ski skid skill skin skirt skull sky slab slack slam slap slate slave sled sleek ' +
  'sleep sleet slept slice slick slide slight slim slip slit slope slow slug slump small ' +
  'smart smash smell smile smoke smooth snack snail snake snap snare snarl sneak sneer ' +
  'snip snob snow snug soak soap soar sob sober sock soda soft soil solar sold sole solid ' +
  'solve some son song soon soot sore sort soul soup sour south space span spare spark ' +
  'speak spear speck speed spell spend spent spice spill spin spine spirit spit spite ' +
  'split spoke spoon sport spot spray spread spring square stable stage stain stair ' +
  'stake stall stamp stand star stare start state station stay steak steal steam steel ' +
  'steep steer stem step stern stick still sting stir stock stone stood stool stop ' +
  'store storm story stove straight strain strand strange strap straw stream street ' +
  'stress stretch strict strike string strip strive stroke stroll strong struggle ' +
  'student study stuff stupid style subject submit success such sudden suffer sugar ' +
  'suggest suit summer sun super supply support suppose sure surface surprise ' +
  'surround survey survive suspect sustain swap swear sweat sweep sweet swell swift ' +
  'swim swing switch symbol symptom system table tackle tail take tale talk tall ' +
  'tank tap tape target task taste tax tea teach team tear tell ten tend term test ' +
  'text than thank that the their them then there these they thick thin thing ' +
  'think third this those though thought thread three throat through throw thumb ' +
  'thus ticket tide tie tight tile till time tin tiny tip tire title to toast ' +
  'today toe together toilet tomato tomorrow ton tone tongue tonight too tool ' +
  'tooth top topic total touch tough tour toward tower town toy trace track ' +
  'trade train travel tray treat tree trend trial tribe trick trip troop ' +
  'trouble truck true trust truth try tube tune turn twice twin two type ' +
  'ugly uncle under union unit until upon upper upset urban urge use used ' +
  'useful usual valley value various vary vast verb very via victim video ' +
  'view village visit visual vital voice volume vote voyage wage wait wake ' +
  'walk wall want war warm warn wash waste watch water wave way weak wealth ' +
  'weapon wear weather web wedding week weird welcome well west wet what ' +
  'wheel when where which while white who whole whom whose why wide wife ' +
  'wild will win wind window wine wing winner winter wipe wire wise wish ' +
  'with within without witness wolf woman wonder wood word work world worry ' +
  'worth would wound wrap write writer wrong yard year yellow yes yet yield ' +
  'you young your youth zone'
).split(/\s+/).filter(Boolean));

// Every letter the loom can draw, weighted so common letters show up more.
import { LETTER_BAG } from './config.js';
export const BAG_LETTERS = Object.entries(LETTER_BAG).flatMap(([letter, weight]) => Array(weight).fill(letter));
