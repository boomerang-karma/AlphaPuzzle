import type { CSSProperties } from "react";
import { LearnerProgress, Puzzle } from "@/core/domain/puzzle";
import { WordHuntBox } from "@/core/domain/word-hunt";
import { FreeFormBoard } from "@/core/domain/free-form";
import { Icon } from "@/shared/components/Icon";

interface ExploreLibraryProps {
  puzzles: Puzzle[];
  progress: LearnerProgress;
  onPlay: (puzzle: Puzzle) => void;
  wordHuntBoxes: WordHuntBox[];
  onPlayWordHunt: (box: WordHuntBox) => void;
  freeFormBoards: FreeFormBoard[];
  onPlayFreeForm: (board: FreeFormBoard) => void;
}

export function ExploreLibrary({
  puzzles,
  progress,
  onPlay,
  wordHuntBoxes,
  onPlayWordHunt,
  freeFormBoards,
  onPlayFreeForm,
}: ExploreLibraryProps) {
  return (
    <section className="content-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Puzzle library</span>
          <h1>Pick a world. Learn its words.</h1>
          <p>
            Every trail mixes spelling, vocabulary, definitions, and a little
            surprise.
          </p>
        </div>
        <div className="library-count">
          <strong>{puzzles.length + wordHuntBoxes.length + freeFormBoards.length}</strong>
          <span>learning games</span>
        </div>
      </div>

      <div className="library-section-title">
        <div>
          <span className="eyebrow">Open-ended play</span>
          <h2>Word Wilds</h2>
        </div>
        <p>Find any word your eyes can trace.</p>
      </div>
      <div className="free-form-library-list">
        {freeFormBoards.map((board) => {
          const completed = progress.freeForm.completedBoardIds.includes(board.id);
          return (
            <article className="free-form-library-card" key={board.id}>
              <div className="free-form-library-visual" aria-hidden="true">
                <span>{board.emoji}</span>
                <i>ANY<br />WORD</i>
              </div>
              <div className="library-card-content">
                <div className="library-meta">
                  <span>{board.theme}</span>
                  <span>Free play</span>
                  {completed ? <span className="complete-pill">✓ Explored</span> : null}
                </div>
                <span className="word-hunt-new-label">New mode</span>
                <h2>{board.title}</h2>
                <p>{board.description}</p>
                <div className="library-footer">
                  <span>3+ letters · Side or diagonal neighbors</span>
                  <button type="button" className="small-primary-button" onClick={() => onPlayFreeForm(board)}>
                    Explore wilds <Icon name="forward" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="library-section-title compact">
        <div>
          <span className="eyebrow">Timed challenge</span>
          <h2>Puzzle Boxes</h2>
        </div>
      </div>
      <div className="word-hunt-library-list">
        {wordHuntBoxes.map((wordHuntBox) => {
          const wordHuntCompleted =
            progress.wordHunt.completedBoxIds.includes(wordHuntBox.id);

          return (
            <article className="word-hunt-library-card" key={wordHuntBox.id}>
              <div className="word-hunt-library-visual" aria-hidden="true">
                <span className="library-timer">
                  <Icon name="clock" />{" "}
                  {Math.floor(wordHuntBox.durationSeconds / 60)}:
                  {String(wordHuntBox.durationSeconds % 60).padStart(2, "0")}
                </span>
                <span className="library-letter-grid">
                  {wordHuntBox.tiles.map((letter, index) => (
                    <i
                      className={index < 3 ? "is-selected" : ""}
                      key={`${wordHuntBox.id}-${letter}-${index}`}
                    >
                      {letter}
                    </i>
                  ))}
                </span>
              </div>
              <div className="library-card-content">
                <div className="library-meta">
                  <span>
                    {wordHuntBox.emoji} {wordHuntBox.theme}
                  </span>
                  <span>Swipe game</span>
                  {wordHuntCompleted ? (
                    <span className="complete-pill">✓ Opened</span>
                  ) : null}
                </div>
                <span className="word-hunt-new-label">New mode</span>
                <h2>{wordHuntBox.title}</h2>
                <p>{wordHuntBox.description}</p>
                <div className="library-footer">
                  <span>
                    {wordHuntBox.targets.length} targets · Side or diagonal
                    neighbors
                  </span>
                  <button
                    type="button"
                    className="small-primary-button"
                    onClick={() => onPlayWordHunt(wordHuntBox)}
                  >
                    Open the box <Icon name="forward" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="library-section-title compact">
        <div>
          <span className="eyebrow">Crossword trails</span>
          <h2>Clue adventures</h2>
        </div>
      </div>
      <div className="puzzle-library">
        {puzzles.map((puzzle, index) => {
          const completed = progress.completedPuzzleIds.includes(puzzle.id);
          const locked =
            index > 1 &&
            progress.completedPuzzleIds.length === 0 &&
            !completed;
          const attempt = progress.attempts[puzzle.id];
          const filled = attempt ? Object.keys(attempt.answers).length : 0;

          return (
            <article
              className={`library-card ${locked ? "is-locked" : ""}`}
              style={{ "--accent": puzzle.accent } as CSSProperties}
              key={puzzle.id}
            >
              <div className="library-visual" aria-hidden="true">
                <span className="library-emoji">{puzzle.emoji}</span>
                <span className="mini-crossword">
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((tile) => (
                    <i key={tile}>{tile % 3 === 1 ? "?" : ""}</i>
                  ))}
                </span>
              </div>
              <div className="library-card-content">
                <div className="library-meta">
                  <span>{puzzle.difficulty}</span>
                  <span>Ages {puzzle.ageBand}</span>
                  {completed ? <span className="complete-pill">✓ Complete</span> : null}
                </div>
                <h2>{puzzle.title}</h2>
                <p>{puzzle.description}</p>
                <div className="library-footer">
                  <span>{puzzle.entries.length} clues</span>
                  <button
                    type="button"
                    className={locked ? "locked-button" : "small-primary-button"}
                    disabled={locked}
                    onClick={() => onPlay(puzzle)}
                  >
                    {locked ? (
                      <>
                        <Icon name="lock" /> Finish one trail
                      </>
                    ) : filled > 0 && !completed ? (
                      <>
                        Continue <Icon name="forward" />
                      </>
                    ) : (
                      <>
                        Play trail <Icon name="forward" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
