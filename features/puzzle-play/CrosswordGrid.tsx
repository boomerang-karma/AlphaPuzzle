import { Puzzle, PuzzleAnswers, PuzzleGrid } from "@/core/domain/puzzle";

interface CrosswordGridProps {
  puzzle: Puzzle;
  grid: PuzzleGrid;
  answers: PuzzleAnswers;
  activeCellKey: string;
  selectedEntryId: string;
  incorrectCells: Set<string>;
  onCellSelect: (cellKey: string) => void;
}

export function CrosswordGrid({
  puzzle,
  grid,
  answers,
  activeCellKey,
  selectedEntryId,
  incorrectCells,
  onCellSelect,
}: CrosswordGridProps) {
  const selectedKeys = new Set(grid.entryCellKeys.get(selectedEntryId) ?? []);
  const cells = Array.from({ length: puzzle.rows * puzzle.cols }, (_, index) => {
    const row = Math.floor(index / puzzle.cols);
    const col = index % puzzle.cols;
    return grid.cells.get(`${row}:${col}`);
  });

  return (
    <div
      className="crossword-grid"
      style={{
        gridTemplateColumns: `repeat(${puzzle.cols}, minmax(0, 1fr))`,
      }}
      role="grid"
      aria-label={`${puzzle.title} crossword grid`}
    >
      {cells.map((cell, index) => {
        if (!cell) {
          return (
            <span
              className="grid-blank"
              key={`blank-${index}`}
              aria-hidden="true"
            />
          );
        }

        const value = answers[cell.key] ?? "";
        const isActive = cell.key === activeCellKey;
        const isSelected = selectedKeys.has(cell.key);
        const isIncorrect = incorrectCells.has(cell.key);
        const isCorrect = value === cell.solution;

        return (
          <button
            type="button"
            role="gridcell"
            key={cell.key}
            className={[
              "grid-cell",
              isSelected ? "is-selected" : "",
              isActive ? "is-active" : "",
              isIncorrect ? "is-incorrect" : "",
              isCorrect ? "is-correct" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            onClick={() => onCellSelect(cell.key)}
            aria-label={`Row ${cell.row + 1}, column ${cell.col + 1}${
              value ? `, letter ${value}` : ", empty"
            }`}
            aria-selected={isActive}
          >
            {cell.number ? (
              <span className="cell-number">{cell.number}</span>
            ) : null}
            <span className="cell-letter">{value}</span>
          </button>
        );
      })}
    </div>
  );
}
