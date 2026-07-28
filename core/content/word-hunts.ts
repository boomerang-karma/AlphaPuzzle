import type { WordHuntBox } from "@/core/domain/word-hunt";

export const WORD_HUNT_BOXES: WordHuntBox[] = [
  {
    id: "nature-puzzle-box",
    title: "Nature Puzzle Box",
    theme: "Nature",
    emoji: "🌿",
    description:
      "Swipe through neighboring tiles to uncover animals, sky words, and things that grow.",
    size: 5,
    durationSeconds: 90,
    tiles: [
      "F",
      "O",
      "X",
      "S",
      "T",
      "A",
      "C",
      "E",
      "A",
      "R",
      "R",
      "I",
      "V",
      "E",
      "R",
      "M",
      "O",
      "O",
      "N",
      "B",
      "L",
      "E",
      "A",
      "F",
      "S",
    ],
    targets: [
      {
        word: "FOX",
        clue: "A clever animal with a bushy tail",
        definition: "A small wild animal related to dogs.",
      },
      {
        word: "STAR",
        clue: "A bright light in the night sky",
        definition: "A huge glowing ball of hot gas in space.",
      },
      {
        word: "RIVER",
        clue: "Flowing water that travels toward a lake or sea",
        definition: "A natural stream of water that moves across land.",
      },
      {
        word: "MOON",
        clue: "Earth's bright neighbor in space",
        definition: "A natural object that travels around a planet.",
      },
      {
        word: "LEAF",
        clue: "A flat green part of a plant",
        definition: "The part of a plant that uses sunlight to make food.",
      },
      {
        word: "BEAR",
        clue: "A large furry mammal with strong paws",
        definition: "A powerful mammal found in forests and mountains.",
      },
      {
        word: "MICE",
        clue: "Small animals with whiskers and long tails",
        definition: "The plural form of mouse.",
      },
      {
        word: "FARM",
        clue: "A place where crops or animals are raised",
        definition: "Land used to grow food or care for animals.",
      },
    ],
    bonusWords: [
      "ACE",
      "CAR",
      "EAR",
      "EARN",
      "FAR",
      "FOE",
      "FORE",
      "OAR",
      "ROOF",
      "SEA",
      "SOAR",
      "TREE",
    ],
  },
];

export const getWordHuntBox = (id: string) =>
  WORD_HUNT_BOXES.find((box) => box.id === id) ?? WORD_HUNT_BOXES[0];
