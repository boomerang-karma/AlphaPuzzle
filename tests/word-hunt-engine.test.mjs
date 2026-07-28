import assert from "node:assert/strict";
import test from "node:test";
import {
  calculateWordScore,
  canAddTile,
  classifyWord,
  createWordHuntResult,
  findMissedWordHints,
  isNeighbor,
  pathToWord,
  shuffleWordHuntPattern,
} from "../core/services/word-hunt-engine.ts";
import { WORD_HUNT_BOXES } from "../core/content/word-hunts.ts";
import { FREE_FORM_BOARDS } from "../core/content/free-form.ts";
import {
  KID_WORD_BANK,
  KID_WORD_BANK_SIZE,
  EXTENDED_WORD_BANK,
  COMMON_WORD_BANK,
} from "../core/content/kid-word-bank.ts";
import {
  awardWordWildsTime,
  getWordWildsVariationTime,
  WORD_WILDS_MAX_SECONDS,
} from "../core/services/free-form-timing.ts";

const box = {
  id: "test-box",
  title: "Test Box",
  theme: "Test",
  emoji: "▦",
  description: "Test",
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
    { word: "FOX", clue: "Animal", definition: "A fox." },
    { word: "STAR", clue: "Sky", definition: "A star." },
  ],
  bonusWords: ["ACE"],
};

test("allows only side or diagonal neighbors without row wrapping", () => {
  assert.equal(isNeighbor(0, 1, 5), true);
  assert.equal(isNeighbor(0, 5, 5), true);
  assert.equal(isNeighbor(0, 6, 5), true);
  assert.equal(isNeighbor(4, 5, 5), false);
  assert.equal(isNeighbor(0, 10, 5), false);
});

test("builds paths from neighboring tiles and prevents tile reuse", () => {
  assert.equal(canAddTile([], 0, 5), true);
  assert.equal(canAddTile([0], 1, 5), true);
  assert.equal(canAddTile([0, 1], 0, 5), false);
  assert.equal(canAddTile([0], 10, 5), false);
  assert.equal(pathToWord(box.tiles, [0, 1, 2]), "FOX");
});

test("classifies target, bonus, duplicate, and invalid words", () => {
  assert.equal(classifyWord(box, "FOX", []), "target");
  assert.equal(classifyWord(box, "ACE", []), "bonus");
  assert.equal(classifyWord(box, "FOX", ["FOX"]), "duplicate");
  assert.equal(classifyWord(box, "XYZ", []), "invalid");
  assert.ok(calculateWordScore("FOX", "target", 60) > 0);
});

test("awards three stars only when every target is found", () => {
  const complete = createWordHuntResult({
    box,
    score: 1200,
    foundWords: ["FOX", "STAR"],
    timeRemaining: 24,
  });
  const partial = createWordHuntResult({
    box,
    score: 400,
    foundWords: ["FOX"],
    timeRemaining: 0,
  });

  assert.equal(complete.stars, 3);
  assert.equal(complete.targetWordsFound, 2);
  assert.equal(partial.stars, 1);
  assert.equal(partial.targetWordsFound, 1);
});

function canTraceWord(board, word) {
  const normalized = word.toUpperCase();
  const search = (tileIndex, offset, used) => {
    if (board.tiles[tileIndex] !== normalized[offset]) return false;
    if (offset === normalized.length - 1) return true;

    const nextUsed = new Set(used).add(tileIndex);
    return board.tiles.some(
      (_, nextIndex) =>
        !nextUsed.has(nextIndex) &&
        isNeighbor(tileIndex, nextIndex, board.size) &&
        search(nextIndex, offset + 1, nextUsed),
    );
  };

  return board.tiles.some((_, index) => search(index, 0, new Set()));
}

test("every curated target can be traced through the shipped board", () => {
  for (const shippedBox of WORD_HUNT_BOXES) {
    for (const target of shippedBox.targets) {
      assert.equal(
        canTraceWord(shippedBox, target.word),
        true,
        `${shippedBox.id}: ${target.word} must be traceable`,
      );
    }
  }
});

test("all 20 puzzle-box variations keep targets solvable", () => {
  for (const shippedBox of WORD_HUNT_BOXES) {
    for (let variation = 0; variation < 20; variation += 1) {
      const shuffledBoard = {
        ...shippedBox,
        tiles: shuffleWordHuntPattern(
          shippedBox.tiles,
          shippedBox.size,
          variation % 8,
        ),
      };
      for (const target of shuffledBoard.targets) {
        assert.equal(
          canTraceWord(shuffledBoard, target.word),
          true,
          `${shuffledBoard.id} variation ${variation + 1}: ${target.word} must be traceable`,
        );
      }
    }
  }
});

test("every free-form word can be traced through its board", () => {
  for (const board of FREE_FORM_BOARDS) {
    for (const word of board.acceptedWords) {
      assert.equal(
        canTraceWord(board, word),
        true,
        `${board.id}: ${word} must be traceable`,
      );
    }
  }
});

test("all 20 free-form variations keep words traceable", () => {
  for (const board of FREE_FORM_BOARDS) {
    for (let variation = 0; variation < 20; variation += 1) {
      const shuffledBoard = {
        ...board,
        tiles: shuffleWordHuntPattern(
          board.tiles,
          board.size,
          variation % 8,
        ),
      };
      for (const word of shuffledBoard.acceptedWords) {
        assert.equal(
          canTraceWord(shuffledBoard, word),
          true,
          `${shuffledBoard.id} variation ${variation + 1}: ${word} must be traceable`,
        );
      }
    }
  }
});

test("the Word Wilds bank adds 4,500+ valid short entries", () => {
  assert.ok(KID_WORD_BANK_SIZE >= 5990);
  assert.ok(EXTENDED_WORD_BANK.length >= 1500);
  assert.ok(COMMON_WORD_BANK.length >= 3000);
  for (const word of EXTENDED_WORD_BANK) {
    assert.match(word, /^[A-Z]{3,6}$/);
  }
  for (const word of COMMON_WORD_BANK) {
    assert.match(word, /^[A-Z]{3,6}$/);
  }
});

test("Word Wilds can run for five minutes and awards time for every new word", () => {
  assert.equal(getWordWildsVariationTime(300, 0), WORD_WILDS_MAX_SECONDS);
  assert.equal(getWordWildsVariationTime(300, 2), 280);
  assert.equal(awardWordWildsTime(120), 125);
  assert.equal(awardWordWildsTime(WORD_WILDS_MAX_SECONDS), WORD_WILDS_MAX_SECONDS);
});

test("suggests up to ten missed words with traceable highlight paths", () => {
  const board = FREE_FORM_BOARDS[0];
  const hints = findMissedWordHints({
    tiles: board.tiles,
    size: board.size,
    wordBank: KID_WORD_BANK,
    foundWords: ["FLOWER"],
    priorityWords: board.featuredWords.map((item) => item.word),
    limit: 10,
  });

  assert.equal(hints.length, 10);
  assert.equal(hints.some((hint) => hint.word === "FLOWER"), false);
  assert.equal(new Set(hints.map((hint) => hint.word)).size, hints.length);
  for (const hint of hints) {
    assert.equal(pathToWord(board.tiles, hint.path), hint.word);
  }
});
