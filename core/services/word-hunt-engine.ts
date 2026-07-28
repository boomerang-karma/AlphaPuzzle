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

export interface WordPathHint {
  word: string;
  path: number[];
}

export function findWordPath(
  tiles: string[],
  size: number,
  word: string,
): number[] | null {
  const normalized = word.toUpperCase();
  if (normalized.length < 3) return null;

  const trace = (tileIndex: number, offset: number, path: number[]): number[] | null => {
    if (tiles[tileIndex] !== normalized[offset]) return null;
    const nextPath = [...path, tileIndex];
    if (offset === normalized.length - 1) return nextPath;

    for (let nextIndex = 0; nextIndex < tiles.length; nextIndex += 1) {
      if (nextPath.includes(nextIndex)) continue;
      if (!isNeighbor(tileIndex, nextIndex, size)) continue;
      const foundPath = trace(nextIndex, offset + 1, nextPath);
      if (foundPath) return foundPath;
    }
    return null;
  };

  for (let startIndex = 0; startIndex < tiles.length; startIndex += 1) {
    const path = trace(startIndex, 0, []);
    if (path) return path;
  }
  return null;
}

export function findMissedWordHints({
  tiles,
  size,
  wordBank,
  foundWords,
  priorityWords = [],
  limit = 10,
}: {
  tiles: string[];
  size: number;
  wordBank: Iterable<string>;
  foundWords: string[];
  priorityWords?: string[];
  limit?: number;
}): WordPathHint[] {
  const foundSet = new Set(foundWords.map((word) => word.toUpperCase()));
  const candidates = [
    ...priorityWords,
    ...wordBank,
  ].map((word) => word.toUpperCase());
  const seen = new Set<string>();
  const hints: WordPathHint[] = [];

  for (const word of candidates) {
    if (word.length < 3 || word.length > 8 || foundSet.has(word) || seen.has(word)) {
      continue;
    }
    seen.add(word);
    const path = findWordPath(tiles, size, word);
    if (!path) continue;
    hints.push({ word, path });
    if (hints.length === limit) break;
  }

  return hints;
}

/**
 * Repositions a square board using rotations and reflections. These preserve
 * every neighboring path while making a familiar puzzle feel fresh each play.
 */
export function shuffleWordHuntPattern(
  tiles: string[],
  size: number,
  pattern: number,
): string[] {
  if (tiles.length !== size * size) return tiles;

  const normalizedPattern = ((pattern % 8) + 8) % 8;
  const shuffled = Array<string>(tiles.length);

  tiles.forEach((letter, sourceIndex) => {
    const row = Math.floor(sourceIndex / size);
    const col = sourceIndex % size;
    let nextRow = row;
    let nextCol = col;

    switch (normalizedPattern) {
      case 1:
        nextRow = col;
        nextCol = size - 1 - row;
        break;
      case 2:
        nextRow = size - 1 - row;
        nextCol = size - 1 - col;
        break;
      case 3:
        nextRow = size - 1 - col;
        nextCol = row;
        break;
      case 4:
        nextCol = size - 1 - col;
        break;
      case 5:
        nextRow = size - 1 - row;
        break;
      case 6:
        nextRow = col;
        nextCol = row;
        break;
      case 7:
        nextRow = size - 1 - col;
        nextCol = size - 1 - row;
        break;
    }

    shuffled[nextRow * size + nextCol] = letter;
  });

  return shuffled;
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
