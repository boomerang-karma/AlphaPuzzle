import { Puzzle, PuzzleResult } from "@/core/domain/puzzle";
import { Icon } from "@/shared/components/Icon";

interface CompletionModalProps {
  puzzle: Puzzle;
  result: PuzzleResult;
  reducedMotion: boolean;
  onContinue: () => void;
  onReview: () => void;
}

export function CompletionModal({
  puzzle,
  result,
  reducedMotion,
  onContinue,
  onReview,
}: CompletionModalProps) {
  const minutes = Math.max(1, Math.ceil(result.elapsedSeconds / 60));
  const words = puzzle.entries.slice(0, 3);

  return (
    <div className={`modal-scrim completion-scrim ${reducedMotion ? "reduced-motion" : ""}`}>
      <section
        className="completion-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="completion-title"
      >
        <div className="confetti-layer" aria-hidden="true">
          {["✦", "✧", "•", "★", "✦", "•", "✧"].map((mark, index) => (
            <span className={`confetti c-${index}`} key={`${mark}-${index}`}>
              {mark}
            </span>
          ))}
        </div>
        <div className="completion-badge" aria-hidden="true">
          <span>✓</span>
        </div>
        <span className="eyebrow">Trail complete</span>
        <h1 id="completion-title">You made it all the way through!</h1>
        <p className="completion-subtitle">
          {puzzle.emoji} {puzzle.title} is now part of your word map.
        </p>
        <div className="star-row" aria-label={`${result.stars} stars earned`}>
          {[1, 2, 3].map((star) => (
            <span className={star <= result.stars ? "is-earned" : ""} key={star}>
              ★
            </span>
          ))}
        </div>
        <div className="result-metrics">
          <div>
            <strong>{result.score.toLocaleString()}</strong>
            <span>points</span>
          </div>
          <div>
            <strong>{result.accuracy}%</strong>
            <span>accuracy</span>
          </div>
          <div>
            <strong>{minutes}m</strong>
            <span>trail time</span>
          </div>
        </div>
        <div className="word-learned-row">
          <span className="eyebrow">Words you met</span>
          <div>
            {words.map((entry) => (
              <span key={entry.id}>
                {entry.answer} <Icon name="check" />
              </span>
            ))}
          </div>
        </div>
        <div className="completion-actions">
          <button type="button" className="secondary-button" onClick={onReview}>
            Review words
          </button>
          <button type="button" className="primary-button" onClick={onContinue}>
            Find another trail <Icon name="forward" />
          </button>
        </div>
      </section>
    </div>
  );
}
