const WORD_ROOTS = `
ant ape badger bat bear bee beetle bird bison camel cat cobra cow crab crow
dog dolphin donkey duck eagle falcon ferret fox frog gecko goat hamster hawk horse
insect jaguar lizard llama mole monkey otter owl panda parrot pig pony puffin rabbit
raven robin seal shark snail snake tiger turtle walrus weasel whale wolf zebra
apple apricot bagel banana bean berry biscuit bread broccoli butter cake carrot cereal cheese
cherry cookie cracker donut grape honey juice lemon lettuce melon milk noodle olive onion orange
pancake pasta peach peanut pear pepper pickle pizza plum pretzel pudding radish rice salad sandwich
soup taco toast waffle yogurt muffin burger sausage cereal cupcake spinach cabbage celery squash pumpkin
acorn beach berry blossom branch brook bush cactus cave cedar cloud coast comet creek crystal
desert flower forest garden hill island jungle lake meadow moon mountain ocean pebble planet pond
rainbow river rock sand seed shell shore sky snow soil star storm stream sun thunder tree
valley wave wind wood waterfall volcano prairie meadow glacier canyon cliff marsh field trail
alarm album apron attic basket bed bell blanket book bottle box brush button candle carpet
chair chalk clock closet coat desk door drawer floor frame game glass glove jar key
lamp letter map mat mirror notebook page paper pencil pillow plate poster ruler shelf shirt
shoe sink sock spoon table towel toy vase window zipper ladder faucet cabinet cushion radio
ankle arm back belt boot cap cheek chin ear elbow eye face finger hand hat
head heel jacket knee leg lip mitten mouth nail neck nose palm scarf sleeve smile
thumb tie vest waist watch wrist braid curl freckle pocket ring sandal skirt sweater crown
airport bridge bus cabin car cart castle city farm ferry garage harbor hotel house lane
library market museum park path road school shop station store street tent tower town train
truck tunnel village wagon yard zoo boat bicycle subway scooter rocket ship tram taxi dock
porch plaza court camp harbor garden bakery clinic office factory theater stadium aquarium monument
ball bat bike block bounce cage card chase cheer chess clap climb dance dive doll draw
drum game goal hop jump kick kite laugh march race ride roll run sail skate skip
slide spin splash swing tag throw track trick walk whistle win yoga puzzle rope hoop
badge basket helmet jersey medal net paddle racket score ski surf tent whistle glove trophy
art band beat brush canvas chord color crayon craft flute glue guitar ink paint piano
poem rhythm song string tune voice camera clay comic costume glitter marker melody mural music
pattern photo picture puppet scene sketch stamp stage story theater violin yarn film mask easel
actor author baker builder captain chef doctor farmer firefighter gardener teacher pilot sailor singer
artist dancer driver explorer helper inventor judge leader nurse painter ranger reader scientist tailor
waiter writer coach dentist engineer librarian mechanic plumber poet reporter trader vet walker worker
ask bake build call care carry clean close color cook count cover crawl cross cry
drink drop enjoy explore finish follow help hike imagine learn listen look make move open
pack paint play point read rest save share smile start study swim thank travel visit
watch whisper work write gather grow guide hurry knock lift march measure mend notice
answer basket bottle candle choice circle dream engine family friend gift group habit idea
kindness laughter lesson magic moment music number party picnic planet promise question reason secret
shadow signal surprise treasure vacation wonder adventure balloon birthday blanket bridge button calendar castle
cloud costume country curtain diamond engine feather forest garden handle island jacket kingdom lantern
machine mailbox marble morning necklace orchard package rainbow ribbon sailor school season sunset village
window winter yellow zebra violet orange purple silver golden bright gentle happy clever funny
brave calm eager fair fresh kind lucky merry neat proud quiet ready safe silly smart
soft speedy strong sunny sweet tiny warm wild young active curious daring honest joyful patient
playful polite sleepy tidy useful wiggly brave cheerful dreamy friendly helpful peaceful thankful thoughtful
blue brown green red white black gray pink gold lime mint coral teal navy ivory beige
circle square triangle rectangle oval star heart line dot stripe spiral zigzag corner center
alphabet chapter comma letter number paragraph period question sentence sound word vowel consonant rhyme
addition answer balance count dozen fraction measure minus number pair pattern plus shape sum total
spring summer autumn winter monday tuesday wednesday thursday friday saturday sunday morning evening night
breakfast lunch dinner snack picnic party festival parade holiday season birthday weekend weekday journey
beachcomber beekeeper campfire cupcake daydream firefly goldfish ladybug moonlight snowflake sunflower toothbrush
backpack bookmark bookshelf breakfast butterfly calculator campsite classroom cupcake dinosaur dragonfly flashlight
friendship grocery homework lemonade marshmallow paintbrush playground popcorn raindrop sandbox spaceship suitcase
teamwork telephone thunderstorm treehouse watermelon windmill workbench wristband
`;

const EXTENDED_BLOCKLIST = new Set([
  "ANAL", "ARSE", "ASS", "BASTARD", "BITCH", "BLOODY", "BOOB", "BOOZE",
  "BREAST", "CIGAR", "CLIT", "COCK", "COVID", "CRAP", "CRUEL", "CRUELS",
  "DICK", "DRUG", "EVIL", "FELON", "FELONS", "GHOUL", "HATRED", "HOOCH",
  "KILL", "KILLCU", "MOLEST", "NAKED", "NUBILE", "OPIUM", "PISS", "PORN",
  "PUSSY", "RAPE", "RETARD", "SEXFID", "SLUT", "SODOMY", "STUPID", "TIT",
  "VODKA", "WHORE",
]);

export const EXTENDED_WORD_BANK = `
aal abasia abbot abider abler aboma abret abulia acana accoil acetum achtel acloud acopic acrite actual adat addle adieux adman adorn adular aecial aerify affair aflat after agaty aghast agnel agouta agrope ahem ahush aimer airway aka akin alaite alb alclad alee alexia algoid aliso alkoxy allose almuce alogy alpha altho alvar amamau ambar ambush amhar amil ammer amomum amply amused amyous anana ancony anerly angry anilid ankee annex anoli ansate antlia anyone apar apheta apiole apoise appete ara ararao archer ardu areola argot ariose armet arnica arpent arrish arsyl arui asaron ase ashpan askip asor assart assis asteam astute atap athort atmo atop attack atule audio auklet aumrie aurin author avener avick avower aware awest awless axenic axman ayllu azonic baba babul backie bae baggit bahoo baith baking baldy balled balu bancal bandog banked banzai bardic baria barky barrad barvel basify bassie bate batman bauble bawl bayok beaky bearm beback becap becurl bedder bedman bedumb beeish befame befret beget begoud behelp beisa belady belfry belong bemail bemoil bend beno bepart berate beroll beset besom bester betide betwit bewig bezzo biabo bick bieldy bigeye bikh bilk bimeby binh biosis birken bisect bitt blab blamer blashy bleaky blende bliss bloody blown bluing boar bobcat bodge bogey bohawn bokom boller bonaci bonify boodle boomy booze border borish boryl bosser bott bound bow bowler boyang braced brairo brass braza breech breve bridge brink brog bronco brosy bruin bruzz buchu budge buggy bulbed bullit bumper bungle bunya burel burion burnt burst busk bustle butty bygo bysen cabaho cabman cacur cadi caffle cahot calaba calix calor camb campus cand canine canroy canyon capman captor carder carga carney carpos carve cascol casiri casual cativo caudle causse cavity cebell cedre cella cento cercal cern cesser chacma chaise champ chapah chark chati cheap cheet chende cheve chicle chile chinin chirm cho choker chop chough chubby chunga chyak cigar cinque cista citrin clag claque clatty clayer cleeky clevis clinch clit cloddy closen cloven clung coaita coax cobia cock coddle coelia cogger cohosh coker colin colors comal comfit compel coner conn cony coolie cooter copped cor cordy corker corol cortin cosmic coth cotty could course covid cowpea coyo cradge crane crass crazed creed crepon cric cripes croci croppa croute cruels cruor ctene cuboid cuff cully cumbre cunjer cupule curfew curr cururo cuspal cutlet cyanol cymba cystal dabber daddy dagga daimon daler damier danaid danton dargah daroga dashy datum davoch daylit dealer debark debut decene decoct deed defend degerm deify delf demand demure dent depend dere desand despot detune devoid dewret dhauri diact dibble dictum dier digram dillue dimmet dingle dioecy dipsey dis disk dita divel dizen dobby docmac doe dogie dokhma dolmen domn donkey dool doper dorn dosage doter doucin dow downy drably drama drawly dregs drip drone drouk drummy duad ducape dudine dufter dukker dumdum dunger duole durax duryl duvet dyeing earbob ease eave eche ectype edict efface egg egress ekaha elator elench elleck eluder ember embusk emoloa enage encave endere eneuch engine enigma enmesh enrank ense entail enurny eonism ephyra epural erbium erizo erth escoba essang eta ethnos euge evacue evil exact excyst exit expect extent eyebar eyre facial fade fager fairly fally fanal fantod farish fass fatter fauve fealty fed feil felon fender ferash ferrum fetid few fibrin fidge fifty filch filmy finely finnac firker fisher fitty fizzy flamb flash flawy fleech flex flip flocky floret flu flump fly focus fogged foist folk fonly foots forced forgo formel forthy fotmal foute foy franc fray freety fretum frill frizer frosh frozen fucous fugle fulvid fun funis furify furze fussy fuze gaby gaet gain galany galled galyak gamin gandum gansey gaping gare garrot gaskin gather gaum gavial gazabo geat geggee gem geneat genom genus gerbil gervao geyan ghoul giber giftie gilder gimel ginny girse gizz glaked glaze gleek glink glome glower glumly gnarly goaf gobbet godkin gogga goldy gon goober goon gorer gorse gouge gowk grad grama graph gravic greedy griece grimy gristy groomy grot grovy grue grush guanyl gudge guglet guily gulgul gummer gunne gurjun guss guy gympie gyri habit haddie hagdon hail hak halfer halsen hamfat hanced hanker haply hare harrow hassel hatred hause hawkie hazen heap heaume hedger hegari helium hemad hempen hep here hernia heuau hexine hiccup higgle hilus hint hiro hitchy hob hodden hoggin hold hollow homish hooch hookup hoovey horme hosed hotter hovel howlet hubby huge hulver humin hundi hureek hurtle hustle hyetal hyne iambic ich ide idler ignore iliac illth imbark immask impall impi imshi incase incuse indite inface infilm ingot inken inleak inone insack inspan intine invade inwood iodoxy ireful iroko ism issue itself izote jacent jagat jalap jangly jarble jass jawed jehup jerker jet jibbah jiggly jingly jiti jockey johnin jolt jostle jowari joyous jugate jumba junk jurist kabel kahau kaki kamao kaneh karaka karroo katar kayak ked keep kelek kemp kep kersey ketupa khajur khirka kiblah kieye killcu kinch kipage kishon kithe klepht knark knick knot koa koft koklas konak korari kotal krait kronen kugel kumrah kusti kyl labile lacer lactid lading laggar laird lama lamiid lance langur lapel large larry lasset laten latomy laund law laxist lazy league lear leban ledgy leg legman lemony lensed lerp lete levee ley libral lied life liin lim limey limpin linea linin linsey lipin lisk lite litz llama loath lobule locky log logo lokiec longly looney loppet lorica lot louk love lownly lucid luge lumine lung lupis lush luteo lydite lyse macao macron madman maggle maholi maimon makluk malic malo manage manes mania mannan mantes many maral margin marler marry masha massel matara matlow matzos mavis maypop mead measly medimn meeten mela mellit memoir mense merely merman meshy messet meter meute mica mide mighty mildew millet mimer minery minnow mirach misaim miss miswed mixen mobby modist mohr moke molest mome money monte mooned mooth moral morgen morong mosey motey motyka moup mover mowth mucin mud muffle mulch muller munch mura murmur muse musily mustee mutist myall myopia myrtol myxoid nacre nagman naio name nanny napped narr nasty nattle navew neap nebula needy negro nephew net neume newcal ngapi nickel nidor nighly nimbus nipa niton nobber noddle noggin nomial nondo nonpar nopal nosed note novate nowise nubile nuggar nummi nursy nymil oarage oaten obispo obsess ochavo octant octroy odel oecus oftens ogler oilcan okapi oleate olived omelet oncin onium onymal oolite opal opium oracle orblet oread orient ornis ory osmose otary ough outask outen outlaw outrow oval ovey owght owser oxeate oxland oyer pace padle pahi paisa palely palli palped pan panel pannum panung papess paquet parchy parial parley parrot pasang pasted patchy patio patty pavan pawnee payong pean pecan peda peed peeve peiser pelmet pencel pennet peony peract perky pertly peste petre pewit phasis phiz phone phrasy phytyl picary picoid piecer piety pignon pilage pill pilum pinda pinite pinny pip pippy pirr pistol pitted plack planch plat pleach plew ploat plow plumet pneuma poddle poesie poilu pol polk poly pommee pondus pontin pooli popeye porch porose porus post poteen potted pour poyou prater precut press pricky primus pritch profit proo prote prune psiloi puan pudder puffin pukeko pullen pulvil pung punnet pupelo purfly purre put pyal pylic pyrope quacky qualmy quasi quean query quilt quinyl quitch quotee rabid racket radix ragged rahdar raj ralph ramie ran randle rankle rapic rarish raspy rathe ratton ravens razee reagin reason rebase rebind rebud recant rechip recook recur redd redip reduce reeker reeve refix refuge regill regur rehood reject relast relier reluct remedy remora renk reown repel replum repump rerise resay reset resink respan result retard retill retrim reuse revest rewarn rewove rhesus rhymy ribbon ricker rider rift rilawa rimpi ringle ripely rise rita rixy robalo rochet rodlet roi rolley rone roomy ropish rosel rot rotten rouncy rove roxy rubine ruddle ruffle ruiner rummer rung runty rushy rusty ryal sabe sachem sadden safely sagum saimy sal salina saloon salute samekh samshu sane sansei sapo sarif sarsen satara sauf sauve saw sawyer scaff scan scarp scavel schemy schuss scoad scoot scote scrabe scraze scrime scrout scudi scurdy scyphi seamy seax secque sedum seen seidel seldor semeed senate senso sepsis seral serin serta setae seugh sexfid shabby shaikh shama shanty sharps shawl shed shelfy shevri shift shiner shita shoder shook shorts showy shrift shrunk shy sick sidle sife signal silent silt simlin sin singe sinus sire sirupy sitao sixain skag skeen skemp skey skim skite skun slad slant slaved sleepy slice slimy sliver sloom sloted slue slurp smalm smeeth smiris smooch smurr snaily snarly snee sniffy snob snoove snowk snurp soary socker sodomy soggy solar soler solute sonant sontag sope sorda sorrel soso sough sourly sower space spale sparid spaver specks spence sphery spigot spined spital splurt spook sposh spray sproat spug sputa squary squirm stacte stair stand starn statue steady steeve stemmy sterin stey stilly stiped stoach stogy stonen stope stour stradl strata street stride stroil stroup strych stuggy stupid stylo subaid submit sucker suede suint sulky summed sundek sunlit superb surety suslik svelte swami swarm swayed swelly swim swirly sword sylph sypher tabby tabour tact tagger taich taipo takyr talent tallit tamas tampin tanger tanier tansy tapen tapper tardle tarnal tarrow tasajo tassie tatou taupou tavert taws taxy teach tean teaty ted teer teil teli temp tendon tent teras terma terron tester tetric thakur thats thee themis thetic thill this thone thort thrash thring thrust thurm thyrse tical tidal tierce tight tiling timbal tin tinged tinner tipiti tirade titar titre tmesis tocome toft toil tole tombac tompon tonish tool toozoo topman torcel torous tory tote toug tout town toxone track trainy traps trebly trest tricar trigon trinol trisul trode trona trotty truce trun trypan tuarn tube tucum tugrik tulsi tumult tunist tupman turfen turned tururi tussle tutty twangy tweel twick twirl tyg typhia tyt ugly ulitis uloid umbral unaged unbank unbid unbred uncase unclip uncork undate undig undue unevil unfilm unfull unglad ungull unheal unholy unidle united unkink unlaw unlimp unmad unmiry unoily unpen unquit unrid unruly unseam unshut unsole unstep untax untire untz unwax unwind uparch upbray upcut upfly uphasp uplake uploom upplow uproad upslip uptide upway uramil urceus uresis urled ursine usance usnic utas utum uvver vadose vaire vall vamp vapory vary vault veep velal vend venose verdet vermin vert vet vial vidual vijao vina vint vire virtue visne vivax vodka vol volute voting vulgus wabe wadi wag wahahe waist waking wallet wamp wangan wapp warish warped warty waspy wauble waved waxy wean webber weeble weepy wejack welted wergil weve whan whatna wheem whenas whidah whin whisk whom whun wicky wieldy wiggly willed win winful winrow wirer wisha witch witted woak woibe wombed wont wool worble wormer wot woy wreck writ wrox wunna wuzu wyve xyla xysti yade yakman yanky yare yat yawp yeast yelp yerga yetlin yinst yodel yokel yor youse yuan yurt zafree zapupe zechin zephyr zig zingel zodiac zonar zoonal zygal
`
  .trim()
  .split(/\s+/)
  .map((word) => word.toUpperCase())
  .filter((word) => !EXTENDED_BLOCKLIST.has(word));

/**
 * A frequency-ordered expansion of familiar English words for open Word Wilds.
 * This intentionally stays separate from the curated hint bank below: hints
 * should remain age-targeted, while the game can recognize a broader vocabulary.
 */
const COMMON_WORD_BLOCKLIST = new Set(`ANAL ARSE ASS BASTARD BITCH BLOODY BOOB BOOZE BRA BREAST BUTT BUTTS CIGAR CLIT COCK COVID CRACK CRAP CRUEL DICK DICKS DILDOS DRUG DRUGS EVIL FELON FETISH GHOUL GUN GUNS HATE HATRED HELL HOOCH HORNY INCEST KILL LIQUOR MOLEST NAKED NAZI NUDE NUBILE OPIUM PISS PORN PUSSY RAPE RETARD SEX SEXUAL SEXY SLUT SODOMY STUPID TIT VODKA WHORE ABORT ABUSE ADDICT ADULT ADULTS AFFAIR ALCOHOL AMMO ARMED ARREST ATTACK AWFUL BATTLE BEER BOMB BULLY CANCER CASINO CHEAT COCAINE COMBAT CRIME CRIMINAL CRIMINALS DEAD DEATH DEMON DEMONS DIE DIED DIES DRUNK DUMB FIGHT FIGHTING FIRED GANG GANGS HARM HORROR JAIL KNIFE MURDER PAIN POLICE PRISON RACIST RIOT RISK SHOOT SHOOTING SMOKING STOLEN TERROR THREAT TOBACCO TOXIC TRUMP VIRUS WAR WEAPON WEED WHISKEY WINE WINES WOUND XXX`.split(/\s+/));

export const COMMON_WORD_BANK = `
THE AND FOR THAT WITH YOU NOT ARE FROM YOUR ALL HAVE NEW MORE WAS WILL
HOME CAN ABOUT HAS SEARCH FREE BUT OUR ONE OTHER TIME THEY SITE MAY WHAT WHICH
THEIR NEWS OUT USE ANY THERE SEE ONLY HIS WHEN WHO WEB ALSO NOW GET VIEW
ONLINE FIRST BEEN WOULD HOW WERE SOME THESE CLICK ITS LIKE THAN FIND PRICE DATE TOP
PEOPLE HAD LIST JUST OVER STATE YEAR DAY INTO EMAIL TWO HEALTH WORLD NEXT USED LAST
MOST BUY DATA THEM SHOULD SYSTEM HER ADD POLICY SUCH PLEASE BEST THEN JAN GOOD VIDEO
WELL WHERE INFO RIGHTS PUBLIC HIGH EACH LINKS SHE REVIEW YEARS ORDER VERY ITEMS NEED USER
SAID DOES SET UNDER MAIL FULL KNOW WAY DAYS PART GREAT REAL ITEM EBAY MUST MADE
REPORT OFF MEMBER TERMS BEFORE DID SEND RIGHT TYPE LOCAL THOSE USING DESIGN TAKE POSTED WITHIN
STATES AREA WANT DVD FORUM LONG BASED CODE SHOW EVEN CHECK PRICES INDEX BEING WOMEN MUCH
SIGN FILE LINK TODAY SOUTH CASE SAME OWN FOUND SPORTS BOTH COUNTY POWER WHILE DOWN THREE
PLACE END HIM PER ACCESS THINK NORTH POSTS BIG MEDIA WATER SIZE SINCE BOARD CHANGE TEXT
SMALL RATING RATE DURING USA RETURN TIMES SITES LEVEL FORM EVENTS OLD JOHN MAIN HOURS IMAGE
TITLE NON WHY SHALL CLASS STILL EVERY LITTLE TOOLS LOW REPLY MOVIES VALUE YORK MAN JOBS
FOOD SOURCE SALE AROUND PRINT JOB CANADA TEEN ROOM STOCK TOO CREDIT JOIN MEN WEST SALES
LEFT TEAM ESTATE SELECT GAY THREAD WEEK LIVE JUNE REALLY ACTION SERIES MODEL AIR PLAN HUMAN
YES SECOND HOT COST MOVIE FORUMS BETTER SAY JULY YAHOO GOING TEST COME DEC SERVER STAFF
SAN AGAIN ISSUES APRIL NEVER USERS TOPIC THINGS TAX PERSON BELOW MOBILE LESS GOT BLOG LOGIN
LET OFFERS LEGAL ABOVE RECENT SIDE ACT GIVE MEMORY SOCIAL AUGUST QUOTE SELL RATES CREATE BODY
EAST SINGLE AGE CLUB GIRLS LATEST HARD TEXAS OCT PAY FOUR POKER STATUS BROWSE RANGE SELLER
ALWAYS LIGHT NOV OFFER EASY GIVEN FILES EVENT FAX CHINA MAKING NEEDS MIGHT YET MONTH MAJOR
AREAS FUTURE LONDON RSS BECOME CHILD ENTER ADDED LISTED BABY ENERGY TERM TRY IMAGES GOD UNTIL
CELL SELF AWAY ONCE OTHERS FORMAT LEAST MONTHS SAFETY SURE FAQ TRADE TELL ABLE HAVING DAVID
COMMON DRIVE FEB LIVING SEP CALLED SHORT MEANS DAILY PAST DUE FIVE UPON SAYS MAR LAND
DONE FRANCE PRO REGION RECORD DIRECT COSTS STYLE URL FRONT UPDATE PARTS AUG EVER EARLY MILES
EITHER AGO BILL APR TALK RULES FINAL THING CENTRE VIA KIDS TRUE ELSE MARK THIRD EUROPE
TOPICS BAD TIPS AUTO EDIT VIDEOS FAST FACT UNIT GLOBAL TECH MEET FAR PLAYER LYRICS OFTEN
AMOUNT FEEL THOUGH BANK DEALS LINUX JUL JAMES WEIGHT CHOOSE ERROR JUN GIRL CLEAR GOLF DOMAIN
LOAN WIDE BEAUTY INDIA TAKEN SORT MODELS KNOWN HALF CASES STEP SIMPLE QUICK NONE PAUL WHOLE
ANNUAL LATER BASIC SONY SHOWS GOOGLE CHURCH METHOD FIGURE FIRE CHAT ENOUGH ALONG AMONG SPEED HTML
LOSS BRAND HIGHER OIL BIT BASE NEAR STUFF FRENCH JAPAN DOING LOANS ENTRY STAY NATURE ORDERS
AFRICA TURN MEAN GROWTH NOTES AGENCY KING COPY PICS INCOME FORCE CASH BAY PORT STOP BAR
VIEWS PLANS DOUBLE SCREEN TYPES SOON ACROSS NEEDED APPLY HELD EFFECT ASKED EUR MIND PDF LOST
TOUR MENU VOLUME HOPE WISH INSIDE MATURE ROLE RATHER WEEKS CAME SUPPLY USR LOWER UNION MON
COM FINE NAMES ROBERT HOUR GAS SKILLS SIX ADVICE CAREER RENTAL LEAVE TEENS PRE SAT WOMAN
ZIP BID MIDDLE CABLE TAKING VALUES COMING OBJECT LENGTH NICE CLIENT SAMPLE SENT SHOWN LEAD GEORGE
WENT FRI LEVELS MODE PHONES FUND ALLOW DEGREE WED HOMES SUPER MALE MATTER CUSTOM ALMOST TOOK
ASIAN EDITOR INN CAUSE CNET LTD LOS LATE FALL ROOMS FEMALE INC THOMAS COMES DEAL FORMS
TUE SMITH WANTED UNIQUE SURVEY PRIOR SPORT FEED ANIMAL MEXICO SECURE SIMPLY ROUND PAYPAL OPTION MASTER
THU SEA BUILT BLOOD CUT HALL LARGER ANTI EARTH NOKIA IMPACT TEL GROUND OWNERS PAID ITALY
HAIR KIT BASIS AWARD PETER ENSURE THUS WALL EXTRA BUDGET RATED QUITE BOY AMAZON VOTE LISTS
OWNER RETAIL WAYS EST SON RULE MAC TAKES III GMT BRING MAX TRYING MOTHER TOLD XML
JOINED INPUT FEET AGENT VALID BIN MODERN SENIOR EXPO GRAND TRIAL CHARGE UNITS COOL NORMAL WROTE
ENTIRE METAL ASIA USES OUTPUT FUNDS LIKELY JAVA GUEST SEEMS PASS TRUST VAN MULTI FEES SKIN
INDIAN PREV ADS MARY GRADE DATING POP FILTER LONGER INT BEHIND GERMAN BUYING MATCH IRAQ BOYS
DEEP ALLOWS PLANT HIT POOL MINI BOARDS FISH SENSE GOODS BORN UNLESS TARGET EXCEPT USB MAYBE
MOVING BRANDS PLACES PHP PRETTY SPAIN ETC YOUTH BOSTON TWIST DEBT MEDIUM CORE BREAK SETS MSN
AWARDS FEE STUDIO DEVICE RENT LAS REMOTE DARK MIN THEORY REMOVE AID VISUAL HOST ISBN MARTIN
MANUAL AGENTS REPAIR CIVIL STEEL FIXED WRONG PARIS OHIO GETS SECTOR FAT FULLY FATHER QUOTES MIKE
TRIP PST WORTH POOR PEACE TOM LORD GRANT SUB AGREE HEAR BEYOND GOES LED FAN BLOGS
WIFE FORMER TEN HITS ZONE JACK FLAT FLOW PARENT SCALE CHIEF GIVES BOTTOM DETAIL LAWS PET
HEARD BEGIN ROYAL SWITCH TITLES BIBLE DEV CUP WEEKLY SUITE VEGAS CHRIS DIET ARMY GEAR LEE
NATION LOTS PIECE SHEET FIRM SEVEN OLDER CELLS MODULE RESORT RANDOM DVDS MOTION WHOSE COUPLE GIVING
CHANCE VISION ENDING ACCEPT SOLD LOWEST HIGHLY APPEAR LIVES MILF STONE BOB FIT TESTS MET XBOX
COFFEE WWW CUM BUYER STEVE EASILY ORAL FORD EDGE ROOT CLOSED ICE SHOT LABEL SCOTT LLC
SEC CANON WASTE MINUTE COLD EFFORT PHASE BAG MOTOR FOOT MASS IBM CLAIM PATCH HEAT KANSAS
TASK NOR ENABLE BUG SANTA MID ISRAEL ALONE JONES FLIGHT FUEL FUCK WAIT SAINT ROSE JIM
JOINT FACTOR PICK DATES SIGNED UPPER PRIME LIMIT BEGAN LOUIS STEPS ERRORS DEL WORKED URBAN SORTED
MYSELF TOURS LOAD LABOR ADMIN HEAVY JOE GUYS EXPERT SOLID CDS BECAME THEME RICH MARINE IPOD
SAYING SPIRIT CLAIMS PORNO SEEM TOUCH HIRE SERVE MOUNT GAVE ONES LATIN TITS AVOID RANK OREGON
BIRTH DEFINE RACING FACTS KONG COLUMN PLANTS FAITH CHAIN AVENUE BURIED MOVED REACH MENTAL VIEWED INCH
SORRY DAMAGE LAB CVS GAMMA PLACED TRUTH DOLLAR DES NATIVE FILL OWNED DRAFT CHART PLAYED JESUS
CLUBS LCD EQUAL AVE RUSSIA GONE CODES TEAMS FORT FORCES GENE TRIED DISC HENTAI NAMED LASER
ICON HARRY ENDS DELETE TAXES MOUSE ISSUED BRAIN NEWBIE FALSE CAST FELT PASSED FALLS PIC SOUL
AIDS STATED STATS HAWAII FLAG HELLO RANKS CLIPS ATOM BRIEF ENDED EIGHT IRON SCRIPT SERVED WANTS
VOID DINING ALERT DAKOTA MIX QUEEN VHS FIX PUBMED DAVE DIEGO HONG VICE RAY VOTES DUTY
LOOKED SIGNS LACK DEPTH IOWA LOGGED LAPTOP DRY SPA NEARLY FORGOT ORIGIN KNEW GAMING FEEDS FASTER
DALLAS BOUGHT CON UPS ROUTE BROKEN FRANK ALASKA ZOOM BLOW ANIME SPEAK CLIP EQUITY SPEECH WIRE
RURAL SHARED TAPE SPAM ACID BYTES CENT HEIGHT NULL ZERO FILED OBTAIN REMAIN FAILED KOREA BANKS
BATH KELLY LEADS AUSTIN ANDREW VAR FONT ASSETS INJURY JOSEPH LAWYER PORTAL BETA FAIL GRATIS BRIAN
TOWARD WON ASSIST JAZZ BAGS MIAMI DOC POSTAL WEAR WALES MINOR NOTED MOM RARE SPENT DAVIS
DANIEL BARS ROW CYCLE DUAL USD SLEEP BRAZIL STATIC HUNTER LADY FAMOUS FANS GENDER EAT DELL
SEAT COLOUR VENDOR INTEL AIM BIDS JUNIOR TOLL LES CAPE ANN TIP MINE LADIES HENRY TICKET
GUESS AGREED SOCCER MATH IMPORT CHRIST DAN AHEAD SCHEME MANNER MATRIX DEVEL TURKEY PROPER DELTA FEAR
INCHES VOYEUR WARS CISCO KEPT APPEAL CRUISE BONUS HEY DISNEY ADOBE BBC DRIVES TEA AVG DRESS
UTAH NEARBY ROM HAPPEN HIDE REFER MILLER CAUSED LUXURY BABES VIAGRA INDEED LAYER SLOW EASIER SRC
HIP FAQS NINE ADDING MOSTLY ERIC SPOT TAYLOR PRINTS SPEND HIV SUITES HIDDEN SERIAL RELIEF RATIO
PDA RAIN ONTO DSL COPIES RECIPE ZUM PERMIT SEEING PROOF DNA DIFF TENNIS BASS EMPTY HOLE
PETS TIM BUREAU MAINE SQL IDEAL SPECS DON PIECES SYDNEY STRESS CREAM TRENDS YEAH SEXO FOURTH
WILSON IRISH GPS ACC FIRMS EURO USAGE CHARTS MIXED CENSUS PEAK EXIST WHEEL SALT POETRY LIGHTS
ANGEL WIDTH NOISE FORGET ARRAY PIN GREEK SISTER RAW NEWEST GNU JEFF SHARP BEN AOL EXPORT
SWEDEN OCCUR KNOWS BACKUP SPREAD KEVIN EXPAND JORDAN AGES PLUG AFFECT VIRGIN RAISED PERL LIB BLONDE
UTC DER LOSE SEEK CHEATS GUESTS HOSTED TONY NEVADA KITS AGENDA ANYWAY CAM LOGIC PRINCE GRANTS
WET EDWARD RAM MATT SIZES PLAIN IRAN LAUNCH COSTA HOLY ACTS MESH SYMBOL BUDDY DEAN SETUP
POLL FISCAL STYLES DENVER UNIX FILLED BOND NOTIFY PUB SCOPE CABLES COTTON DENTAL KILLED DEBATE CAUSES
OPENED CRAZY COMEDY WEBLOG LINEAR JEAN EDITED VISA JEWISH LINKED PURE DENY FRUIT BEGINS REFORM LENS
ALERTS MYSQL ASSUME LEWIS HOWARD LEAVES SUCK BABE CHECKS SAFARI SUGAR CREW SAM STICK ALLEN PDT
GENRE TESTED REAR NODE FORMAL LOCK HOCKEY MICRO MILE SHOWED MENS BOWL REF TANK KID CANCEL
LIMITS DELAY OUTLET CZECH NOVEL ULTRA WINNER IDAHO POTTER DISH MODIFY OXFORD ADAM TRULY PATENT SLOT
PSP EATING LODGE KERNEL BOOBS STOCKS BUYERS BROAD TAIWAN UND CHOSEN DEMO GREECE SWISS SARAH CLARK
LABOUR BEHALF LIQUID LOOP SALARY FOODS GUARD SAVING NFL EMPIRE RESUME TWENTY NEWLY RAISE AVATAR GARY
ROME ARAB HELPED DECIDE DILDO AUDIT PUSH GUINEA MUSCLE ISO POLLS YOURS MISC ATTEND SHOWER ALAN
JASON DEAR HOLDEM OAK VAT TRIO SEEMED JOSE CATCH JANE SIR DOUBT EARN FINDER UNABLE TASKS
KIM CONST TWIN FORTH INSERT DONT ALUMNI SPY BRUCE SPLIT THEMES POWERS HEAVEN BITS TWICE EGYPT
NORWAY ASKING SUIT CHIP RES SIT BODIES WOW SIMON MARKS LOVED CHAR SAVED PAYING SHOTS MOORE
CARBON CRISIS TREAT HEADER FORMED ECHO QUE GRID SHEETS PUERTO PLASMA VOIP RISKS BANNER FIG PORTS
STANDS RAPID PULL HAIRY LATINA NASA WHEELS SEXCAM DUTCH TAB HOLDS ROUTER POLAND FOLDER WOMENS CSS
UPLOAD PULSE METRO STRIP PEARL NICK PLOT QTY REGARD PUMP EXISTS SMOOTH STRIKE NARROW PENIS ANNE
MISSED LABELS BIO ACTING STORED EXAM LOGOS MILFS RYAN PCS GREY HONDA BILLS BOLD STABLE OPERA
VON CINEMA ASSET BLANK SEVERE DELUXE HUMOR AGED LIVED BULK SCI FABRIC EDT PMID FLYING BERLIN
CUTE PARA MEANT POUNDS PLANE DESIRE MEETS PEER CAUGHT MARKED DRIVEN RUBBER TAMPA MEAT LEGEND GRACE
SUSAN ING ADAMS PYTHON ALEX BANG VILLA BONE BUGS FTP INNER MED ENTITY GATE HOLDER ROMAN
DUTIES EROTIC TONE ETHICS DRAGON BUSY BRINGS WING ABC STEREO TASTE COMMIT RAIL JAY TRIPS GAP
SIDES TURNS CACHE LEASE EXCESS GIANT SEATS BIZ USUAL ANGLE ROB VINYL MINING WORST ERA THONGS
GCC MORGAN HONOR ASP PANTS PRAYER LUCK DIAL PAR MAKER CUBE PICKS RUGS SMOKE APACHE APART
FELLOW BLIND LOUNGE MAD SEMI COINS ANDY GROSS CAFE HILTON KEN EXP DEBIAN TILL PEN EPSON
JOY CPU MAINLY ETHNIC FINDS FIFTH PRIZE OCCURS JON LIES PIPE LAYOUT ILL LBS LAY LOL
DIRTY DECK WAYNE DONATE TAUGHT ALIVE TEMPLE PROVE WINGS BREAKS WATERS THIN PREFER RIDGE MODEM HARRIS
MPH DOSE BET TOYOTA VECTOR SHAVED BUFFER DEF LETS MUTUAL SYNTAX SKILL TREND SIERRA OLDEST RHODE
NBA BUSTY STEVEN GREG WORSE SUMMIT EPA SPACES ESCAPE CIALIS GLANCE ARCADE RON TELLS FIBER TALKS
FILING FOSTER TRIALS TISSUE BONDS ORG FRAUD OKAY ROGER ASPECT PRICED HIST CRASH INTER CLOSER RIDING
LISA GROVE KOREAN MALL PACKET DAD FUNDED EXTEND PAT DUBLIN FELL NELSON COCKS MAYOR SEAN YIELD
GRADES DIGEST REG TION DUST HENCE WIKI RADAR RESCUE LOSSES FATE PENNY DIARY KINGS KENT ADDS
NSW FLAGS PCI SHOCK WALLS ABROAD EBONY WARD DRAWN ARTHUR IAN ROOF KISS BEAST DODGE GORDON
MOD BMW RUSH MPEG SERVES RICO PHIL JOKES CST HTTP CEO TWIKI PALACE GLAD VERIFY GLOBE
COPPER RACK REP DICKE KERRY NOBODY GHOST MIT BOSS PRIDE KEITH CLOUDY LINDA ROSS ANNA PLENTY
SOLO THROAT MARIA WEALTH TALL VACUUM PDAS QUEST SRI TOE TRANS NOVA API BOOTY ACRES VENUE
ESSAYS VITAL CONFIG EXCEL MODES WAKE URW LAN ENEMY RISING WELLS SMS SHIT LATTER THICK REPEAT
NEC IRAQI VISTA CHIPS TERRY FLOOD FOTO ORGY ARENA PUPILS TABS GROWN POLISH LOVELY EXTRAS JERRY
CLAUSE LANDS TROOPS INDOOR BROKER PINE TEND GULF RICK LAURA TOKYO PARTLY NIKON CANDY PILLS DONALD
FOLKS SENSOR HUNT ANGELS DEPUTY SEALED THAI LOADED FRED BOOST MILL ICONS TRANNY DEN AUD KEEPS
POUND LOCATE BURN ROSES LABS WOODEN MOTORS TOUGH GONNA LIE CRM CHEST BILLY CRAIG SOLVE AMP
JOHNNY SOLE FACING NANCY TONES SIGHT LAID WEAK REFUND USC TREMBL BLVD AMD WISE EMAILS CYPRUS
ODDS MAKERS WORRY EVE CARTER LEGACY MARC DANGER WIDELY PHRASE HYBRID ROLES SONS LEAF PAD GLORY
BIGGER DIESEL VERSUS EXCEED ROD SAUDI FAULT CUBA HRS SILK KATE BABIES KAREN ALBERT JIMMY GRAHAM
COMPAQ SAD SLOWLY RUGBY CAL INFANT SAMUEL FLUID FITS MEAL HURT UNLIKE POT WRIGHT IMG BARRY
PROVEN CACHED WARREN SLIP RPM DEVIL GRASS COMPLY MARIE KENYA WEBCAM CUTS NUTTEN PEE QUEBEC DENNIS
MARS TVS SIZED MANGA SOCKET MHZ THEFT LAT META HUMANS ANALOG DATED SEEKER WISDOM OFFSET PAYDAY
PHILIP ELITE ROBOT SUR POWDER ASSESS WASH STONES GNOME ROOTS LOSING NOBLE REV GOSPEL LOVES KNIGHT
LOOSE AIMS EARNED IEEE PARKER CORP SOAP TRIPLE COOPER NYC JAM SLOTS TITANS AXIS SOUGHT GENES
MEDIAN ROBUST HEREIN ALIAS RIO HERO BASICS STRUCT LENSES BINARY PUNK DUKE WALTER WAGE ARC HOSTS
ATLAS DAWN FEELS CARL MRS RICA WARNER APP INKJET WIZARD CORPS LIVER LIABLE MORRIS EMINEM RECALL
PICKED BELIEF BIKINI DECOR LOOKUP TEXTS ROY ION OTTAWA PERU REFINE BIDDER EVANS HERALD FAILS AGING
NIKE PLUGIN DIVING INVITE ALICE REED THIRTY MICE BAN INTRO ZUS CLERK VAST MILLS JEANS FONTS
ENT ODD WRAP REFERS MOOD FAVOR QUIZ SIGMA XHTML VICTIM EXT BEAM ARRIVE TOPS FRAMED ASIDE
ESSAY AMY AARON TRACE SHUT NCAA THOU PHD INFORM COAL MURRAY INTENT SPOKE ARROW ROUGH WEIRD
TEE LION HOLES BLADE OXYGEN MEALS GOTO METERS PASSES DURHAM MUSLIM NEIL BEEF STROKE CAD STRAP
SHARON CROWD TCP DIR HOOK CORD SKIING VALVE VAL FLICKR TIMING LIKED ADOPT DENIED FOTOS FUCKED
OUTER CROP DEATHS TALES ISLAM NODES CITED GHZ HUB SKYPE TWELVE DECADE TIRED TITTEN ENG STEAM
ACE ACUTE STOOD SING TONS CAROL ALBANY STACK SUE HANG GBP CURVE AMBER CODING TRUNK HIKING
NEWER PIERRE HOOD CHI ARABIA SAUCE FAME PANAMA RFC ATHENS SEO ISP WALKED NISSAN INS EGGS
AFRAID JPG NORTON LOCKED FUSION RUBY BEADS PARISH FLOWS MINS FEWER COUPON SSL STEM PROXY LANKA
OPT DREW MLB TAGGED VOTED KILLER GATES RAP BISHOP PULLED CORN SHAPED PUTS GREW SLAVE TREK
OEM HEROES LYCOS ZDNET FLORAL RAT SPEARS SPICE BRAD COMBO WORLDS GUILTY HAVEN TABLET JURY DOS
TAIL CHARM LAWN BASIN RANCH CRIMES BYTE TONER LATEX OCLC DELHI ALIEN PLC BROKE NEPAL JUAN
MSG COD MOSCOW THESIS THRU JEWS NYLON DISCS ROCKY TRIM PIXELS GEN ESPN FLEET BUNCH AFFORD
NHL QUIT TURNER CENTS GEL TODD SPOKEN OMEGA STAYED CIVIC DOUG SEES SAVER GRILL REDEEM ROGERS
GRAIN AAA REGIME WANNA WISHES BULL DIFFER MONICA BREATH COLE MART TALE LYNN STD SEEKS HERBAL
LOVING DOCS GAINS VID DEEMED SPOTS HACKER MADRID COIN BBW SOLELY FAKE SALON NORMAN FDA TURBO
HEADED VOTERS CURE ARCH MURPHY THINKS HDTV ASIN AIMED JUSTIN THY PANELS SPARE DEER KODAK TONGUE
TRI DANISH PAL INVEST LOVERS ATOMIC APPROX ARABIC GAUGE FACED RACHEL OVEN CHAINS SIXTH ENGAGE NOON
QUOTED BRONZE SANDY MACRO SENDER GYM KDE SPOUSE EXOTIC VIEWER SIGNUP CAMS JOEL PITCH AUTOS PERRY
PROVED TEETH CLOTH LOTUS SALMON PROC CARGO TAN SALEM MATE LIKES BURDEN TAPES ZONES ISLE SLIM
MAPLE LUKE DEPOT COMP ALT PIE BLEND JULIE CBS PETE SPEC FINEST REALTY JANET PENN PHPBB
PROBE MIDI TOILET RANKED ROUTES PACKED HELEN TIED LOPEZ TIMELY TALKED DEBUG CHUCK HON DALE VILLAS
EBOOK PEEING NEWTON OILS SEPT BINGO WHILST UNTO PROMPT MINDS ATM XANAX PAYS COX EBOOKS LEEDS
LANG STUD FOLD BLAIR HOPES CMS MASON BURNS PUMPS VIC VICTOR MARIO POS ATTACH UTILS SPIDER
PHYS RANGES HUDSON DIVINE CHOSE DIALOG VENUES BLAST POLE SHIELD PRAGUE PICKUP NASCAR MEGA MOMS SACRED
CHROME TOMMY BRAKE OLIVER CONGO GLEN NAV DELAYS CYBER SCORED CLONE COOLER LAMBDA RELAY TEARS OASIS
CAB IST LOVER ESCORT BARNES MALTA DAM CNN LIL DAS OMAHA TIRE CHAD LOADS MOTEL UNIONS
SYS JOSH SCALES RALLY STRAIN DRAG ICQ RIPE YAMAHA RELY HEBREW GAINED DYING STUCK STOPS ADJUST
SCSI SOVIET TREATY VOCAL ORGAN DNS PTY NUTS VIENNA SPAN SOX JOKE CHAPEL LAYERS GUIDED POWELL
BENCH UNIV TUB RADIUS PADS TRASH INNS BOBBY SHEEP TIER HARDER CUPS ASH STUART ALI MONROE
TENDER FOAM PASTE TFT JVC EASTER PRAISE JEREMY VENICE KATIE CGI RELAX HARDLY ABSENT SELLS HOPING
PIXEL FLOAT BIAS BUBBLE POR VESSEL ACIDS DAIRY ADMIT MEM FANCY SAMOA TAP LAUREN SQUAD ASHLEY
SCROLL RELATE WAGES SUFFER NANO MALES RETAIN GENRES CHAOS WHEAT BEAVER KIJIJI BASES VII UNITY LOUD
BRIDE RATS BEGUN CFR ANCHOR STAT ESSEX CRUZ HIRING BIOS FEVER PMC SURELY RUTH PRAY STYLUS
POPE ARNOLD JEEP CHICKS BARE HUNG CATTLE MBA ROVER RELOAD FLAME TANKS PIT MONO TILE SPELL
KUWAIT EMILY STRUCK APPS BRIDAL MAG GSM TRIBAL REBATE MEETUP SUDAN DDR REC CYCLES DETECT SLUTS
CIAO PREP CHEM BUTLER TON HINTS TWINKS GIF PROS TECHNO WIRED ELVIS IMMUNE LATVIA CANT RARELY
GPL MARTHA ARGUE METALS ARISE CELTIC IRC JAMIE ADVISE BOXING SARA MANOR HUGHES OSCAR MENUS JOAN
REVEAL CANAL AMINO PHI HERBS MLS WATSON LYING STRICT SADDAM DRILL BRYAN CET HOBBY TRIES FIJI
INLINE AUDI RAID PPC TIMBER VOLT DIV RULING DIRT MYERS WIDER SCREW HOURLY BLAME GENEVA ACER
DIST HANDED INTAKE TUCSON ONS GEEK UNCLE XNXX ASSURE JACOB SODIUM RANDY BRICK GRIP NAVAL AVI
WATT THEHUN DECENT DAYTON PINS CARLOS RENO DONNA BDSM POLO VALIUM RPG HORN EDDIE UGANDA PROT
TRIVIA ADIDAS PERTH SYRIA KLEIN HARVEY TIRES LOGS TGP HAZARD RETRO LEO ANGER DIY SUITS SNAP
ARG GLENN FRUITS GEO JPEG SUZUKI ATI WAL HANDY SWAP EXEMPT CROPS ABS GUILD SIM DISHES
RNA REFUSE TRIBE TRADES BUZZ NUKE RID BOOM SPEAKS BURTON COPIED SCOTIA GIBSON FORK TROY ROLLER
BATCH ALTER NICOLE LATINO GHANA EDGES MIXING FITTED ASTHMA TWINS RIP ZOPE AMEND REWARD ZAMBIA GMBH
BUF SPRINT CHICK SIMS TRAY INPUTS GENOME THONG SUCKS SOL SAGE KNIVES ECO HONORS BOOTH INDIE
BONES BREED POLAR FALLEN SUSSEX MSGID SAP SUSE BACKED ALFRED CAREY MOTELS DANNY SLIGHT MSGSTR ADIPEX
DEEPLY ICT MARINA PRIZES BOSNIA LLOYD OPTICS PURSUE EYED GRAB ELLIS OOPS NIPPLE PLAINS SKU TRAP
LONELY FOOL HEREBY JULIA KARL COLLAR RACIAL AMANDA KELKOO BREEDS PTS NOVELS RRP OUGHT FINITE KIDNEY
FIXES SENDS MAZDA ALLIED ROSTER NASDAQ OOO TIMER TUNING GOTTEN TYLER VERSE HIGHS IPAQ COMM ELLEN
NHS AYE BULLET RACKS LACE STE TUMOR WATTS DUNCAN HART MENT FORTY TUBES COL PRIEST FLOYD
RONALD QUEUE TRANCE LOCALE BIOL BUNDLE HAMMER RUNNER ROWS NOTION SKINS MAILED ARCTIC EXAMS TREO GODS
UNE WELSH BELLY TEX CIA HAITI DOD FIST NEO MERE AGREES CONS ELDER SONIC DIG NAT
ZONING HOLMES DPI GIS GALAXY CARING LOC WORN
`
  .trim()
  .split(/\s+/)
  .map((word) => word.toUpperCase())
  .filter((word) => !COMMON_WORD_BLOCKLIST.has(word));

function pluralize(word: string) {
  if (/(ch|sh|s|x|z)$/i.test(word)) return `${word}ES`;
  if (/[^aeiou]y$/i.test(word)) return `${word.slice(0, -1)}IES`;
  return `${word}S`;
}

const roots = WORD_ROOTS.trim().split(/\s+/).map((word) => word.toUpperCase());

/** A device-local vocabulary bank for Word Wilds. */
export const KID_WORD_BANK = new Set([
  ...roots,
  ...roots.map(pluralize),
  ...EXTENDED_WORD_BANK,
  ...COMMON_WORD_BANK,
]);

export const KID_FRIENDLY_WORD_BANK = new Set([
  ...roots,
  ...roots.map(pluralize),
]);

export const KID_WORD_BANK_SIZE = KID_WORD_BANK.size;
