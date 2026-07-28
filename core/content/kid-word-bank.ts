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
]);

export const KID_WORD_BANK_SIZE = KID_WORD_BANK.size;
