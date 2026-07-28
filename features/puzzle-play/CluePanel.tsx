import { Puzzle, PuzzleAnswers, PuzzleGrid } from "@/core/domain/puzzle";
import { getEntryAnswer } from "@/core/services/puzzle-engine";
import { Icon } from "@/shared/components/Icon";

interface CluePanelProps {
  puzzle: Puzzle;
  grid: PuzzleGrid;
  answers: PuzzleAnswers;
  selectedEntryId: string;
  onSelectEntry: (entryId: string) => void;
  onSpeak: (text: string) => void;
}

export function CluePanel({
  puzzle,
  grid,
  answers,
  selectedEntryId,
  onSelectEntry,
  onSpeak,
}: CluePanelProps) {
  const selectedEntry =
    puzzle.entries.find((entry) => entry.id === selectedEntryId) ??
    puzzle.entries[0];
  const completedWords = puzzle.entries.filter(
    (entry) => getEntryAnswer(entry.id, answers, grid) === entry.answer,
  ).length;

  return (
    <aside className="clue-panel" aria-label="Crossword clues">
      <div className="clue-panel-heading">
        <div>
          <span className="eyebrow">Clue trail</span>
          <h2>
            {selectedEntry.number} {selectedEntry.direction}
          </h2>
        </div>
        <span className="clue-count">
          {completedWords}/{puzzle.entries.length} words
        </span>
      </div>

      <div className="active-clue-card">
        <div className="active-clue-topline">
          <span>
            {selectedEntry.number}{" "}
            {selectedEntry.direction === "across" ? "Across" : "Down"}
          </span>
          <button
            type="button"
            className="icon-button"
            onClick={() => onSpeak(selectedEntry.clue)}
            aria-label="Read clue aloud"
          >
            <Icon name="sound" />
          </button>
        </div>
        <p>{selectedEntry.clue}</p>
        <div className="answer-dashes" aria-hidden="true">
          {selectedEntry.answer.split("").map((letter, index) => {
            const key = grid.entryCellKeys.get(selectedEntry.id)?.[index];
            return (
              <span key={`${selectedEntry.id}-${index}`}>
                {key ? answers[key] : ""}
              </span>
            );
          })}
        </div>
      </div>

      <div className="clue-list" role="list">
        {puzzle.entries.map((entry) => {
          const isComplete =
            getEntryAnswer(entry.id, answers, grid) === entry.answer;
          return (
            <button
              type="button"
              key={entry.id}
              className={`clue-list-item ${
                entry.id === selectedEntryId ? "is-current" : ""
              }`}
              onClick={() => onSelectEntry(entry.id)}
              role="listitem"
            >
              <span className="clue-number">{entry.number}</span>
              <span>
                <b>{entry.direction === "across" ? "Across" : "Down"}</b>
                <small>{entry.clue}</small>
              </span>
              <span
                className={`clue-status ${isComplete ? "is-done" : ""}`}
                aria-label={isComplete ? "Complete" : "Not complete"}
              >
                {isComplete ? "✓" : ""}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
