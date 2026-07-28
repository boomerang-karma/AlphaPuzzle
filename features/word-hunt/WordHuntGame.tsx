"use client";

import {
  PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { WordHuntBox, WordHuntResult } from "@/core/domain/word-hunt";
import {
  calculateWordScore,
  canAddTile,
  classifyWord,
  createWordHuntResult,
  pathToWord,
  shuffleWordHuntPattern,
} from "@/core/services/word-hunt-engine";
import { Icon } from "@/shared/components/Icon";

type GameStatus = "ready" | "playing" | "finished";

interface WordHuntGameProps {
  box: WordHuntBox;
  reducedMotion: boolean;
  onBack: () => void;
  onComplete: (result: WordHuntResult) => void;
  onFindAnother: () => void;
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(seconds % 60).padStart(2, "0")}`;
}

const VARIATION_COUNT = 20;

function createVariation(durationSeconds: number) {
  const index = Math.floor(Math.random() * VARIATION_COUNT);
  return {
    index,
    timeLimit: Math.max(60, durationSeconds - (index % 3) * 10),
  };
}

function shuffleTargets<T>(targets: T[], variation: number) {
  const shuffled = [...targets];
  let seed = (variation + 1) * 1103515245;

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const nextIndex = seed % (index + 1);
    [shuffled[index], shuffled[nextIndex]] = [
      shuffled[nextIndex],
      shuffled[index],
    ];
  }

  return shuffled;
}

export function WordHuntGame({
  box,
  reducedMotion,
  onBack,
  onComplete,
  onFindAnother,
}: WordHuntGameProps) {
  const [status, setStatus] = useState<GameStatus>("ready");
  const [variation, setVariation] = useState(() =>
    createVariation(box.durationSeconds),
  );
  const [timeRemaining, setTimeRemaining] = useState(variation.timeLimit);
  const [path, setPath] = useState<number[]>([]);
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(
    "Swipe across neighboring tiles, or tap them one by one.",
  );
  const [celebratedPath, setCelebratedPath] = useState<number[]>([]);
  const [result, setResult] = useState<WordHuntResult | null>(null);
  const pathRef = useRef<number[]>([]);
  const foundWordsRef = useRef<string[]>([]);
  const scoreRef = useRef(0);
  const draggingRef = useRef(false);
  const draggedRef = useRef(false);
  const pathBeforePointerRef = useRef<number[]>([]);
  const suppressClickRef = useRef(false);
  const completedRef = useRef(false);
  const celebrationTimerRef = useRef<number | null>(null);

  const targetSet = useMemo(
    () => new Set(box.targets.map((target) => target.word)),
    [box.targets],
  );
  const boardTiles = useMemo(
    () => shuffleWordHuntPattern(box.tiles, box.size, variation.index % 8),
    [box.size, box.tiles, variation.index],
  );
  const displayTargets = useMemo(
    () => shuffleTargets(box.targets, variation.index),
    [box.targets, variation.index],
  );
  const currentWord = pathToWord(boardTiles, path);
  const targetWordsFound = foundWords.filter((word) =>
    targetSet.has(word),
  ).length;

  const updatePath = useCallback((nextPath: number[]) => {
    pathRef.current = nextPath;
    setPath(nextPath);
  }, []);

  const beginIfNeeded = useCallback(() => {
    setStatus((current) => (current === "ready" ? "playing" : current));
  }, []);

  const finishGame = useCallback(
    (
      finalWords = foundWordsRef.current,
      finalScore = scoreRef.current,
      finalTime = timeRemaining,
    ) => {
      if (completedRef.current) return;
      completedRef.current = true;
      const nextResult = createWordHuntResult({
        box,
        score: finalScore,
        foundWords: finalWords,
        timeRemaining: finalTime,
      });
      setStatus("finished");
      setResult(nextResult);
      updatePath([]);
      onComplete(nextResult);
    },
    [box, onComplete, timeRemaining, updatePath],
  );

  useEffect(() => {
    if (status !== "playing") return;
    const timer = window.setInterval(() => {
      setTimeRemaining((current) => Math.max(0, current - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [status]);

  useEffect(() => {
    if (status === "playing" && timeRemaining === 0) finishGame();
  }, [finishGame, status, timeRemaining]);

  useEffect(
    () => () => {
      if (celebrationTimerRef.current) {
        window.clearTimeout(celebrationTimerRef.current);
      }
    },
    [],
  );

  const appendTile = useCallback(
    (tileIndex: number) => {
      const current = pathRef.current;
      if (current[current.length - 2] === tileIndex) {
        updatePath(current.slice(0, -1));
        return true;
      }
      if (!canAddTile(current, tileIndex, box.size)) return false;
      updatePath([...current, tileIndex]);
      return true;
    },
    [box.size, updatePath],
  );

  const submitPath = useCallback(
    (submittedPath = pathRef.current) => {
      const word = pathToWord(boardTiles, submittedPath);
      if (word.length < 3) {
        setFeedback("Keep going—words need at least three letters.");
        return;
      }

      const wordType = classifyWord(box, word, foundWordsRef.current);
      if (wordType === "duplicate") {
        setFeedback(`${word} is already safely tucked in your word box.`);
        updatePath([]);
        return;
      }
      if (wordType === "invalid") {
        setFeedback(`${word} is not hiding in this box. Try another path.`);
        updatePath([]);
        return;
      }

      const nextWords = [...foundWordsRef.current, word];
      const points = calculateWordScore(word, wordType, timeRemaining);
      const nextScore = scoreRef.current + points;
      foundWordsRef.current = nextWords;
      scoreRef.current = nextScore;
      setFoundWords(nextWords);
      setScore(nextScore);
      setCelebratedPath(submittedPath);
      setFeedback(
        wordType === "target"
          ? `Found ${word}! +${points} points`
          : `Bonus word ${word}! +${points} points`,
      );
      updatePath([]);

      if (celebrationTimerRef.current) {
        window.clearTimeout(celebrationTimerRef.current);
      }
      celebrationTimerRef.current = window.setTimeout(
        () => setCelebratedPath([]),
        reducedMotion ? 10 : 650,
      );

      const allTargetsFound = box.targets.every((target) =>
        nextWords.includes(target.word),
      );
      if (allTargetsFound) {
        window.setTimeout(
          () => finishGame(nextWords, nextScore, timeRemaining),
          reducedMotion ? 10 : 520,
        );
      }
    },
    [
      boardTiles,
      box,
      finishGame,
      reducedMotion,
      timeRemaining,
      updatePath,
    ],
  );

  const tileIndexFromPoint = (clientX: number, clientY: number) => {
    const element = document
      .elementFromPoint(clientX, clientY)
      ?.closest<HTMLElement>("[data-word-hunt-tile]");
    const value = element?.dataset.wordHuntTile;
    return value === undefined ? null : Number(value);
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (status === "finished") return;
    const tile = (event.target as HTMLElement).closest<HTMLElement>(
      "[data-word-hunt-tile]",
    );
    if (!tile) return;
    const tileIndex = Number(tile.dataset.wordHuntTile);
    if (!Number.isInteger(tileIndex)) return;

    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    draggingRef.current = true;
    draggedRef.current = false;
    pathBeforePointerRef.current = pathRef.current;
    beginIfNeeded();
    updatePath([tileIndex]);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const tileIndex = tileIndexFromPoint(event.clientX, event.clientY);
    if (tileIndex === null || pathRef.current.at(-1) === tileIndex) return;
    if (appendTile(tileIndex)) draggedRef.current = true;
  };

  const onPointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    const wasDragged = draggedRef.current;
    suppressClickRef.current = wasDragged;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (wasDragged && pathRef.current.length > 1) {
      submitPath(pathRef.current);
    } else if (!wasDragged) {
      updatePath(pathBeforePointerRef.current);
    }
  };

  const onTileClick = (tileIndex: number) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    if (status === "finished") return;
    beginIfNeeded();

    const current = pathRef.current;
    if (current.length === 0) {
      updatePath([tileIndex]);
      return;
    }
    if (current.at(-1) === tileIndex && current.length > 1) {
      submitPath(current);
      return;
    }
    if (!appendTile(tileIndex)) {
      updatePath([tileIndex]);
      setFeedback("That tile is not a neighbor, so a new path has started.");
    }
  };

  const resetGame = () => {
    completedRef.current = false;
    foundWordsRef.current = [];
    scoreRef.current = 0;
    setStatus("ready");
    const nextVariation = createVariation(box.durationSeconds);
    setVariation(nextVariation);
    setTimeRemaining(nextVariation.timeLimit);
    setFoundWords([]);
    setScore(0);
    setResult(null);
    setFeedback("Swipe across neighboring tiles, or tap them one by one.");
    setCelebratedPath([]);
    updatePath([]);
  };

  return (
    <section
      className={`word-hunt-workspace ${reducedMotion ? "reduced-motion" : ""}`}
    >
      <header className="puzzle-topbar word-hunt-topbar">
        <button type="button" className="back-button" onClick={onBack}>
          <Icon name="back" /> Back
        </button>
        <div className="puzzle-title-block">
          <span className="puzzle-theme">
            {box.emoji} {box.theme} challenge
          </span>
          <h1>Puzzle Box</h1>
        </div>
        <div className="puzzle-mini-stats">
          <span title="Words found">
            <Icon name="box" /> {foundWords.length}
          </span>
          <span>Variation {variation.index + 1}/{VARIATION_COUNT}</span>
        </div>
      </header>

      <div className="word-hunt-layout">
        <div className="word-hunt-board-card">
          <div className="word-hunt-score-row">
            <span className="word-hunt-timer" aria-label={`${timeRemaining} seconds remaining`}>
              <Icon name="clock" /> {formatTime(timeRemaining)}
            </span>
            <span className="word-hunt-score">
              <small>Score</small>
              <b>{score.toLocaleString()}</b>
            </span>
          </div>

          <div className="word-hunt-current" aria-live="polite">
            <small>{status === "ready" ? "Choose your first tile" : "Current path"}</small>
            <strong>{currentWord || "• • •"}</strong>
          </div>

          <div
            className="word-hunt-grid"
            style={{ gridTemplateColumns: `repeat(${box.size}, 1fr)` }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
            role="grid"
            aria-label={`${box.title} letter grid. Choose neighboring letters to make words.`}
          >
            {boardTiles.map((letter, tileIndex) => {
              const selectionIndex = path.indexOf(tileIndex);
              const selected = selectionIndex >= 0;
              const celebrated = celebratedPath.includes(tileIndex);
              return (
                <button
                  type="button"
                  role="gridcell"
                  className={[
                    "word-hunt-tile",
                    selected ? "is-selected" : "",
                    celebrated ? "is-celebrated" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  data-word-hunt-tile={tileIndex}
                  aria-selected={selected}
                  aria-label={`Tile ${tileIndex + 1}, letter ${letter}${
                    selected ? `, selection ${selectionIndex + 1}` : ""
                  }`}
                  key={`${letter}-${tileIndex}`}
                  onClick={() => onTileClick(tileIndex)}
                >
                  <span>{letter}</span>
                  {selected ? (
                    <i className="word-hunt-order">{selectionIndex + 1}</i>
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="word-hunt-feedback" role="status" aria-live="polite">
            <span>🦊</span>
            <p>{feedback}</p>
          </div>

          <div className="word-hunt-controls">
            <button
              type="button"
              className="secondary-button"
              disabled={path.length === 0}
              onClick={() => updatePath([])}
            >
              Clear path
            </button>
            <button
              type="button"
              className="primary-button"
              disabled={path.length < 2}
              onClick={() => submitPath()}
            >
              Add word <Icon name="forward" />
            </button>
          </div>
        </div>

        <aside className="word-hunt-guide" aria-label="Words to find">
          <div className="word-hunt-guide-heading">
            <div>
              <span className="eyebrow">Words to find</span>
              <h2>
                {targetWordsFound}/{box.targets.length} discovered
              </h2>
            </div>
            <span className="word-hunt-box-icon" aria-hidden="true">
              ▦
            </span>
          </div>

          <div className="word-hunt-targets">
            {displayTargets.map((target) => {
              const found = foundWords.includes(target.word);
              return (
                <article
                  className={`word-hunt-target ${found ? "is-found" : ""}`}
                  key={target.word}
                >
                  <span className="target-check">{found ? "✓" : target.word.length}</span>
                  <div>
                    <b>
                      {found
                        ? target.word
                        : target.word
                            .split("")
                            .map(() => "_")
                            .join(" ")}
                    </b>
                    <small>{found ? target.definition : target.clue}</small>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="neighbor-rule">
            <span aria-hidden="true">↗</span>
            <p>
              Move up, down, sideways, or diagonally. Patterns and clue order
              change every round, and each tile can be used only once in a word.
            </p>
          </div>
          <p className="bonus-rule">
            Hidden bonus words earn extra points even when they are not on the
            clue list.
          </p>
        </aside>
      </div>

      {result ? (
        <div className="modal-scrim word-hunt-result-scrim">
          <section
            className="word-hunt-result"
            role="dialog"
            aria-modal="true"
            aria-labelledby="word-hunt-result-title"
          >
            <span className="result-box-mark" aria-hidden="true">
              ▦
            </span>
            <span className="eyebrow">
              {result.targetWordsFound === result.totalTargetWords
                ? "Puzzle box opened"
                : "Time for a trail break"}
            </span>
            <h1 id="word-hunt-result-title">
              {result.targetWordsFound === result.totalTargetWords
                ? "Every target word found!"
                : `${result.targetWordsFound} words discovered`}
            </h1>
            <p>
              You traced {result.foundWords.length} valid{" "}
              {result.foundWords.length === 1 ? "word" : "words"} through
              neighboring tiles.
            </p>
            <div className="star-row" aria-label={`${result.stars} stars earned`}>
              {[1, 2, 3].map((star) => (
                <span
                  className={star <= result.stars ? "is-earned" : ""}
                  key={star}
                >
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
                <strong>
                  {result.targetWordsFound}/{result.totalTargetWords}
                </strong>
                <span>targets</span>
              </div>
              <div>
                <strong>{formatTime(result.timeRemaining)}</strong>
                <span>left</span>
              </div>
            </div>
            <div className="result-word-list">
              {result.foundWords.length ? (
                result.foundWords.map((word) => <span key={word}>{word}</span>)
              ) : (
                <span>Try another round to fill your box.</span>
              )}
            </div>
            <div className="completion-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={resetGame}
              >
                Play again
              </button>
              <button
                type="button"
                className="primary-button"
                onClick={onFindAnother}
              >
                Find another game <Icon name="forward" />
              </button>
            </div>
          </section>
        </div>
      ) : null}
    </section>
  );
}
