import assert from "node:assert/strict";
import test from "node:test";
import { PUZZLES } from "../core/content/puzzles.ts";
import { buildPuzzleGrid } from "../core/services/puzzle-engine.ts";

test("every shipped crossword has a valid in-bounds grid", () => {
  for (const puzzle of PUZZLES) {
    const grid = buildPuzzleGrid(puzzle);
    assert.ok(grid.cells.size > 0, `${puzzle.id} must have cells`);
    grid.cells.forEach((cell) => {
      assert.ok(cell.row >= 0 && cell.row < puzzle.rows, `${puzzle.id} row is in bounds`);
      assert.ok(cell.col >= 0 && cell.col < puzzle.cols, `${puzzle.id} column is in bounds`);
    });
  }
});
