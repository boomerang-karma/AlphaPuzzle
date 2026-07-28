import type { FreeFormBoard } from "@/core/domain/free-form";

export const FREE_FORM_BOARDS: FreeFormBoard[] = [
  {
    id: "free-form-garden",
    title: "Garden Mix",
    theme: "Garden",
    emoji: "🌼",
    description: "Make any word you can spot in a sunny garden.",
    size: 5,
    durationSeconds: 300,
    tiles: [
      "F", "L", "O", "W", "E",
      "D", "E", "E", "E", "R",
      "B", "E", "A", "R", "S",
      "L", "E", "A", "F", "T",
      "T", "R", "E", "E", "D",
    ],
    acceptedWords: [
      "FLOWER", "FLOWERS", "BEAR", "LEAF", "TREE",
    ],
    featuredWords: [
      { word: "FLOWER", definition: "The colorful part of a plant that can make seeds." },
      { word: "BEAR", definition: "A large animal that can live near forest clearings." },
      { word: "TREE", definition: "A tall plant with a trunk, branches, and leaves." },
    ],
  },
  {
    id: "free-form-weather",
    title: "Weather Watch",
    theme: "Weather",
    emoji: "⛅",
    description: "Build your own word list from a changing sky.",
    size: 5,
    durationSeconds: 300,
    tiles: [
      "C", "L", "O", "U", "D",
      "R", "A", "I", "N", "Y",
      "S", "N", "O", "W", "S",
      "W", "I", "N", "D", "Y",
      "S", "U", "N", "N", "Y",
    ],
    acceptedWords: [
      "CLOUD", "RAIN", "RAINY", "SNOW", "SNOWS", "WIND", "WINDY", "SUN", "SUNNY",
    ],
    featuredWords: [
      { word: "CLOUD", definition: "A soft-looking group of water drops in the sky." },
      { word: "WIND", definition: "Air moving from one place to another." },
      { word: "SUNNY", definition: "Bright weather with plenty of sunlight." },
    ],
  },
];

export const getFreeFormBoard = (id: string) =>
  FREE_FORM_BOARDS.find((board) => board.id === id) ?? FREE_FORM_BOARDS[0];

export function getDailyFreeFormBoard(date = new Date()) {
  const seed = Number(date.toISOString().slice(0, 10).replaceAll("-", ""));
  return FREE_FORM_BOARDS[seed % FREE_FORM_BOARDS.length];
}
