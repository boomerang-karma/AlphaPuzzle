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
]);

export const KID_FRIENDLY_WORD_BANK = new Set([
  ...roots,
  ...roots.map(pluralize),
]);

export const KID_WORD_BANK_SIZE = KID_WORD_BANK.size;
