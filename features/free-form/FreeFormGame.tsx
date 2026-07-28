"use client";

import {
  PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { FreeFormBoard, FreeFormResult } from "@/core/domain/free-form";
import {
  KID_WORD_BANK,
  KID_WORD_BANK_SIZE,
  KID_FRIENDLY_WORD_BANK,
} from "@/core/content/kid-word-bank";
import {
  canAddTile,
  findMissedWordHints,
  pathToWord,
  shuffleWordHuntPattern,
  WordPathHint,
} from "@/core/services/word-hunt-engine";
import {
  awardWordWildsTime,
  getWordWildsVariationTime,
  WORD_WILDS_CORRECT_WORD_BONUS_SECONDS,
  WORD_WILDS_MAX_SECONDS,
} from "@/core/services/free-form-timing";
import { Icon } from "@/shared/components/Icon";

type GameStatus = "ready" | "playing" | "finished";

interface FreeFormGameProps {
  board: FreeFormBoard;
  reducedMotion: boolean;
  onBack: () => void;
  onComplete: (result: FreeFormResult) => void;
  onFindAnother: () => void;
}

function formatTime(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

function scoreForWord(word: string, timeRemaining: number) {
  return word.length * 65 + Math.max(0, word.length - 3) * 40 + Math.round(timeRemaining / 8);
}

const VARIATION_COUNT = 20;

function createVariation(durationSeconds: number) {
  const index = Math.floor(Math.random() * VARIATION_COUNT);
  return {
    index,
    timeLimit: getWordWildsVariationTime(durationSeconds, index),
  };
}

export function FreeFormGame({
  board,
  reducedMotion,
  onBack,
  onComplete,
  onFindAnother,
}: FreeFormGameProps) {
  const [status, setStatus] = useState<GameStatus>("ready");
  const [variation, setVariation] = useState(() =>
    createVariation(board.durationSeconds),
  );
  const [timeRemaining, setTimeRemaining] = useState(variation.timeLimit);
  const [path, setPath] = useState<number[]>([]);
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("Trace any three-letter word you can find.");
  const [celebratedPath, setCelebratedPath] = useState<number[]>([]);
  const [result, setResult] = useState<FreeFormResult | null>(null);
  const [missedHints, setMissedHints] = useState<WordPathHint[]>([]);
  const [activeHintIndex, setActiveHintIndex] = useState(0);
  const pathRef = useRef<number[]>([]);
  const foundWordsRef = useRef<string[]>([]);
  const scoreRef = useRef(0);
  const draggingRef = useRef(false);
  const draggedRef = useRef(false);
  const pathBeforePointerRef = useRef<number[]>([]);
  const suppressClickRef = useRef(false);
  const completedRef = useRef(false);
  const celebrationTimerRef = useRef<number | null>(null);
  const acceptedWords = useMemo(
    () =>
      new Set([
        ...KID_WORD_BANK,
        ...board.acceptedWords.map((word) => word.toUpperCase()),
      ]),
    [board.acceptedWords],
  );
  const boardTiles = useMemo(
    () => shuffleWordHuntPattern(board.tiles, board.size, variation.index % 8),
    [board.size, board.tiles, variation.index],
  );
  const currentWord = pathToWord(boardTiles, path);
  const activeHint = result ? missedHints[activeHintIndex] : null;
  const featuredDefinition = activeHint
    ? board.featuredWords.find((item) => item.word === activeHint.word)
        ?.definition
    : undefined;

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
      const nextResult: FreeFormResult = {
        boardId: board.id,
        score: finalScore,
        wordsFound: finalWords,
        timeRemaining: finalTime,
        completedAt: new Date().toISOString(),
      };
      const nextHints = findMissedWordHints({
        tiles: boardTiles,
        size: board.size,
        wordBank: KID_FRIENDLY_WORD_BANK,
        foundWords: finalWords,
        priorityWords: [
          ...board.featuredWords.map((item) => item.word),
          ...board.acceptedWords,
        ],
        limit: 10,
      });
      setStatus("finished");
      setResult(nextResult);
      setMissedHints(nextHints);
      setActiveHintIndex(0);
      updatePath([]);
      onComplete(nextResult);
    },
    [
      board.acceptedWords,
      board.featuredWords,
      board.id,
      board.size,
      boardTiles,
      onComplete,
      timeRemaining,
      updatePath,
    ],
  );

  useEffect(() => {
    if (status !== "playing") return;
    const timer = window.setInterval(
      () => setTimeRemaining((current) => Math.max(0, current - 1)),
      1000,
    );
    return () => window.clearInterval(timer);
  }, [status]);

  useEffect(() => {
    if (status === "playing" && timeRemaining === 0) finishGame();
  }, [finishGame, status, timeRemaining]);

  useEffect(
    () => () => {
      if (celebrationTimerRef.current) window.clearTimeout(celebrationTimerRef.current);
    },
    [],
  );

  useEffect(() => {
    if (!result || missedHints.length < 2) return;
    const hintTimer = window.setInterval(
      () =>
        setActiveHintIndex((current) => (current + 1) % missedHints.length),
      3000,
    );
    return () => window.clearInterval(hintTimer);
  }, [missedHints.length, result]);

  const appendTile = useCallback(
    (tileIndex: number) => {
      const current = pathRef.current;
      if (current[current.length - 2] === tileIndex) {
        updatePath(current.slice(0, -1));
        return true;
      }
      if (!canAddTile(current, tileIndex, board.size)) return false;
      updatePath([...current, tileIndex]);
      return true;
    },
    [board.size, updatePath],
  );

  const submitPath = useCallback(
    (submittedPath = pathRef.current) => {
      const word = pathToWord(boardTiles, submittedPath).toUpperCase();
      if (word.length < 3) {
        setFeedback("Keep going—free-form words need at least three letters.");
        return;
      }
      if (foundWordsRef.current.includes(word)) {
        setFeedback(`${word} is already in your word collection.`);
        updatePath([]);
        return;
      }
      if (!acceptedWords.has(word)) {
        setFeedback(`${word} is not in this board's word bank. Try another trail.`);
        updatePath([]);
        return;
      }

      const points = scoreForWord(word, timeRemaining);
      const awardedSeconds = Math.max(
        0,
        Math.min(WORD_WILDS_CORRECT_WORD_BONUS_SECONDS, WORD_WILDS_MAX_SECONDS - timeRemaining),
      );
      const nextWords = [...foundWordsRef.current, word];
      const nextScore = scoreRef.current + points;
      foundWordsRef.current = nextWords;
      scoreRef.current = nextScore;
      setFoundWords(nextWords);
      setScore(nextScore);
      setTimeRemaining((current) => awardWordWildsTime(current));
      setCelebratedPath(submittedPath);
      setFeedback(
        `${word}! +${points} points${awardedSeconds ? ` and +${awardedSeconds} seconds` : ""} — keep exploring.`,
      );
      updatePath([]);
      if (celebrationTimerRef.current) window.clearTimeout(celebrationTimerRef.current);
      celebrationTimerRef.current = window.setTimeout(
        () => setCelebratedPath([]),
        reducedMotion ? 10 : 650,
      );
    },
    [acceptedWords, boardTiles, reducedMotion, timeRemaining, updatePath],
  );

  const tileIndexFromPoint = (clientX: number, clientY: number) => {
    const element = document
      .elementFromPoint(clientX, clientY)
      ?.closest<HTMLElement>("[data-free-form-tile]");
    const value = element?.dataset.freeFormTile;
    return value === undefined ? null : Number(value);
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (status === "finished") return;
    const tile = (event.target as HTMLElement).closest<HTMLElement>("[data-free-form-tile]");
    if (!tile) return;
    const tileIndex = Number(tile.dataset.freeFormTile);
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
    if (wasDragged && pathRef.current.length > 1) submitPath(pathRef.current);
    else if (!wasDragged) updatePath(pathBeforePointerRef.current);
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
      setFeedback("That tile is not a neighbor, so a new word has started.");
    }
  };

  const resetGame = () => {
    completedRef.current = false;
    foundWordsRef.current = [];
    scoreRef.current = 0;
    setStatus("ready");
    const nextVariation = createVariation(board.durationSeconds);
    setVariation(nextVariation);
    setTimeRemaining(nextVariation.timeLimit);
    setFoundWords([]);
    setScore(0);
    setResult(null);
    setMissedHints([]);
    setActiveHintIndex(0);
    setFeedback("Trace any three-letter word you can find.");
    setCelebratedPath([]);
    updatePath([]);
  };

  return (
    <section className={`word-hunt-workspace free-form-workspace ${reducedMotion ? "reduced-motion" : ""}`}>
      <header className="puzzle-topbar word-hunt-topbar">
        <button type="button" className="back-button" onClick={onBack}>
          <Icon name="back" /> Back
        </button>
        <div className="puzzle-title-block">
          <span className="puzzle-theme">{board.emoji} {board.theme} free play</span>
          <h1>Word Wilds</h1>
        </div>
        <div className="puzzle-mini-stats">
          <span title="Words found"><Icon name="book" /> {foundWords.length}</span>
          <span>Variation {variation.index + 1}/{VARIATION_COUNT}</span>
        </div>
      </header>

      <div className="word-hunt-layout">
        <div className="word-hunt-board-card free-form-board-card">
          <div className="word-hunt-score-row">
            <span className="word-hunt-timer" aria-label={`${timeRemaining} seconds remaining`}>
              <Icon name="clock" /> {formatTime(timeRemaining)}
            </span>
            <span className="word-hunt-score"><small>Score</small><b>{score.toLocaleString()}</b></span>
          </div>
          <div className="word-hunt-current" aria-live="polite">
            <small>{status === "ready" ? "Make your first word" : "Current word"}</small>
            <strong>{currentWord || "• • •"}</strong>
          </div>
          <div
            className="word-hunt-grid"
            style={{ gridTemplateColumns: `repeat(${board.size}, 1fr)` }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
            role="grid"
            aria-label={`${board.title} letter grid. Choose neighboring letters to make any word.`}
          >
            {boardTiles.map((letter, tileIndex) => {
              const selectionIndex = path.indexOf(tileIndex);
              const selected = selectionIndex >= 0;
              const celebrated = celebratedPath.includes(tileIndex);
              const suggested = activeHint?.path.includes(tileIndex) ?? false;
              return (
                <button
                  type="button"
                  role="gridcell"
                  className={["word-hunt-tile", selected ? "is-selected" : "", celebrated ? "is-celebrated" : "", suggested ? "is-suggested" : ""].filter(Boolean).join(" ")}
                  data-free-form-tile={tileIndex}
                  aria-selected={selected}
                  aria-label={`Tile ${tileIndex + 1}, letter ${letter}${selected ? `, selection ${selectionIndex + 1}` : ""}`}
                  key={`${letter}-${tileIndex}`}
                  onClick={() => onTileClick(tileIndex)}
                >
                  <span>{letter}</span>
                  {selected ? <i className="word-hunt-order">{selectionIndex + 1}</i> : null}
                </button>
              );
            })}
          </div>
          <div className="word-hunt-feedback" role="status" aria-live="polite"><span>🌟</span><p>{feedback}</p></div>
          <div className="word-hunt-controls">
            <button type="button" className="secondary-button" disabled={path.length === 0} onClick={() => updatePath([])}>Clear path</button>
            <button type="button" className="primary-button" disabled={path.length < 2} onClick={() => submitPath()}>Add word <Icon name="forward" /></button>
          </div>
        </div>

        <aside className="word-hunt-guide free-form-guide" aria-label="Free-form word guide">
          <div className="word-hunt-guide-heading">
            <div><span className="eyebrow">Your collection</span><h2>{foundWords.length} words found</h2></div>
            <span className="word-hunt-box-icon" aria-hidden="true">✦</span>
          </div>
          <div className="free-form-rule-card">
            <b>Every word is your choice</b>
            <p>Trace any word with 3 or more letters. You can begin with up to 5:00, and each new word adds 5 seconds. Move sideways, up, down, or diagonally without using a tile twice.</p>
          </div>
          <p className="free-form-bank-count">
            Checking {KID_WORD_BANK_SIZE.toLocaleString()} short dictionary words
          </p>
          <div className="free-form-found-list" aria-live="polite">
            {foundWords.length ? foundWords.map((word) => <span key={word}>{word}</span>) : <p>Words you discover will collect here.</p>}
          </div>
          <div className="free-form-featured">
            <span className="eyebrow">Word sparks</span>
            {board.featuredWords.map((item) => <p key={item.word}><b>{item.word}</b> — {item.definition}</p>)}
          </div>
          <button type="button" className="finish-free-form-button" onClick={() => finishGame()} disabled={status === "ready"}>Finish this round</button>
        </aside>
      </div>

      {result ? (
        <div className="modal-scrim word-hunt-result-scrim">
          <section className="word-hunt-result" role="dialog" aria-modal="true" aria-labelledby="free-form-result-title">
            <span className="result-box-mark" aria-hidden="true">✦</span>
            <span className="eyebrow">Word Wilds round complete</span>
            <h1 id="free-form-result-title">{result.wordsFound.length ? `${result.wordsFound.length} words discovered!` : "A fresh word trail awaits"}</h1>
            <p>You chose every path yourself. Try another board to grow a new word collection.</p>
            <div className="result-metrics">
              <div><strong>{result.score.toLocaleString()}</strong><span>points</span></div>
              <div><strong>{result.wordsFound.length}</strong><span>words</span></div>
              <div><strong>{formatTime(result.timeRemaining)}</strong><span>left</span></div>
            </div>
            <div className="result-word-list">{result.wordsFound.length ? result.wordsFound.map((word) => <span key={word}>{word}</span>) : <span>Start with a short three-letter word.</span>}</div>
            {activeHint ? (
              <div className="missed-word-replay" aria-live="polite">
                <span className="eyebrow">
                  You could also make · {activeHintIndex + 1}/{missedHints.length}
                </span>
                <h2>{activeHint.word}</h2>
                <p>{featuredDefinition ?? "Follow the glowing tiles to trace this word."}</p>
                <div
                  className="missed-word-mini-grid"
                  style={{ gridTemplateColumns: `repeat(${board.size}, 1fr)` }}
                  aria-label={`Highlighted path for ${activeHint.word}`}
                >
                  {boardTiles.map((letter, index) => (
                    <i
                      className={activeHint.path.includes(index) ? "is-highlighted" : ""}
                      key={`${letter}-${index}`}
                    >
                      {letter}
                    </i>
                  ))}
                </div>
                <small>Next missed-word trail appears in about 3 seconds.</small>
              </div>
            ) : null}
            <div className="completion-actions">
              <button type="button" className="secondary-button" onClick={resetGame}>Play again</button>
              <button type="button" className="primary-button" onClick={onFindAnother}>Find another game <Icon name="forward" /></button>
            </div>
          </section>
        </div>
      ) : null}
    </section>
  );
}
