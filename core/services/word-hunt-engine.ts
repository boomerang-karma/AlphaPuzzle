import type { WordHuntBox, WordHuntResult } from "@/core/domain/word-hunt";

export function isNeighbor(
  fromIndex: number,
  toIndex: number,
  size: number,
): boolean {
  if (fromIndex === toIndex) return false;

  const fromRow = Math.floor(fromIndex / size);
  const fromCol = fromIndex % size;
  const toRow = Math.floor(toIndex / size);
  const toCol = toIndex % size;

  return (
    Math.abs(fromRow - toRow) <= 1 && Math.abs(fromCol - toCol) <= 1
  );
}

export function canAddTile(
  path: number[],
  tileIndex: number,
  size: number,
): boolean {
  if (path.includes(tileIndex)) return false;
  if (path.length === 0) return true;
  return isNeighbor(path[path.length - 1], tileIndex, size);
}

export function pathToWord(tiles: string[], path: number[]): string {
  return path.map((index) => tiles[index] ?? "").join("");
}

export function classifyWord(
  box: WordHuntBox,
  word: string,
  foundWords: string[],
): "target" | "bonus" | "duplicate" | "invalid" {
  const normalized = word.toUpperCase();
  if (foundWords.includes(normalized)) return "duplicate";
  if (box.targets.some((target) => target.word === normalized)) return "target";
  if (box.bonusWords.includes(normalized)) return "bonus";
  return "invalid";
}

export function calculateWordScore(
  word: string,
  type: "target" | "bonus",
  timeRemaining: number,
) {
  const base = type === "target" ? 120 : 55;
  const lengthBonus = Math.max(0, word.length - 3) * 45;
  const paceBonus = type === "target" ? Math.round(timeRemaining / 3) : 0;
  return word.length * base + lengthBonus + paceBonus;
}

export function createWordHuntResult({
  box,
  score,
  foundWords,
  timeRemaining,
}: {
  box: WordHuntBox;
  score: number;
  foundWords: string[];
  timeRemaining: number;
}): WordHuntResult {
  const targetWords = new Set(box.targets.map((target) => target.word));
  const targetWordsFound = foundWords.filter((word) =>
    targetWords.has(word),
  ).length;
  const ratio = targetWordsFound / box.targets.length;

  return {
    boxId: box.id,
    score,
    stars: ratio === 1 ? 3 : ratio >= 0.625 ? 2 : 1,
    foundWords,
    targetWordsFound,
    totalTargetWords: box.targets.length,
    timeRemaining,
    completedAt: new Date().toISOString(),
  };
}
