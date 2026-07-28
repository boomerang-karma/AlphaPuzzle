import type {
  GridCell,
  Puzzle,
  PuzzleAnswers,
  PuzzleGrid,
} from "@/core/domain/puzzle";

export const cellKey = (row: number, col: number) => `${row}:${col}`;

export function buildPuzzleGrid(puzzle: Puzzle): PuzzleGrid {
  const cells = new Map<string, GridCell>();
  const entryCellKeys = new Map<string, string[]>();

  for (const entry of puzzle.entries) {
    const keys: string[] = [];

    entry.answer.split("").forEach((letter, index) => {
      const row = entry.row + (entry.direction === "down" ? index : 0);
      const col = entry.col + (entry.direction === "across" ? index : 0);
      const key = cellKey(row, col);
      const existing = cells.get(key);

      if (existing && existing.solution !== letter) {
        throw new Error(
          `Puzzle "${puzzle.id}" has conflicting letters at ${key}.`,
        );
      }

      cells.set(key, {
        key,
        row,
        col,
        solution: letter,
        entryIds: existing ? [...existing.entryIds, entry.id] : [entry.id],
        number:
          index === 0
            ? existing?.number
              ? Math.min(existing.number, entry.number)
              : entry.number
            : existing?.number,
      });
      keys.push(key);
    });

    entryCellKeys.set(entry.id, keys);
  }

  return { cells, entryCellKeys };
}

export function getEntryAnswer(
  entryId: string,
  answers: PuzzleAnswers,
  grid: PuzzleGrid,
) {
  return (grid.entryCellKeys.get(entryId) ?? [])
    .map((key) => answers[key] ?? "")
    .join("");
}

export function getIncorrectCells(
  answers: PuzzleAnswers,
  grid: PuzzleGrid,
): Set<string> {
  const incorrect = new Set<string>();

  grid.cells.forEach((cell, key) => {
    const answer = answers[key];
    if (answer && answer !== cell.solution) incorrect.add(key);
  });

  return incorrect;
}

export function isPuzzleComplete(
  answers: PuzzleAnswers,
  grid: PuzzleGrid,
): boolean {
  return [...grid.cells.entries()].every(
    ([key, cell]) => answers[key] === cell.solution,
  );
}

export function calculateResult({
  puzzleId,
  grid,
  answers,
  hintsUsed,
  mistakes,
  startedAt,
}: {
  puzzleId: string;
  grid: PuzzleGrid;
  answers: PuzzleAnswers;
  hintsUsed: number;
  mistakes: number;
  startedAt: string;
}) {
  const correct = [...grid.cells.entries()].filter(
    ([key, cell]) => answers[key] === cell.solution,
  ).length;
  const accuracy = Math.max(
    0,
    Math.round((correct / Math.max(grid.cells.size + mistakes, 1)) * 100),
  );
  const elapsedSeconds = Math.max(
    1,
    Math.round((Date.now() - new Date(startedAt).getTime()) / 1000),
  );
  const score = Math.max(
    100,
    grid.cells.size * 70 - hintsUsed * 90 - mistakes * 25,
  );
  const stars = accuracy >= 95 && hintsUsed <= 1 ? 3 : accuracy >= 80 ? 2 : 1;

  return {
    puzzleId,
    score,
    stars,
    accuracy,
    elapsedSeconds,
    completedAt: new Date().toISOString(),
    hintsUsed,
    mistakes,
  };
}
