"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import {
  Puzzle,
  PuzzleAnswers,
  PuzzleAttempt,
  PuzzleResult,
} from "@/core/domain/puzzle";
import {
  buildPuzzleGrid,
  calculateResult,
  getIncorrectCells,
  isPuzzleComplete,
} from "@/core/services/puzzle-engine";
import { speak } from "@/core/services/speech";
import { CrosswordGrid } from "./CrosswordGrid";
import { CluePanel } from "./CluePanel";
import { LetterKeyboard } from "./LetterKeyboard";
import { Icon } from "@/shared/components/Icon";

interface PuzzleWorkspaceProps {
  puzzle: Puzzle;
  attempt?: PuzzleAttempt;
  soundEnabled: boolean;
  onBack: () => void;
  onAttemptChange: (attempt: PuzzleAttempt) => void;
  onComplete: (result: PuzzleResult, learnedWords: string[]) => void;
}

export function PuzzleWorkspace({
  puzzle,
  attempt,
  soundEnabled,
  onBack,
  onAttemptChange,
  onComplete,
}: PuzzleWorkspaceProps) {
  const grid = useMemo(() => buildPuzzleGrid(puzzle), [puzzle]);
  const firstEntry = puzzle.entries[0];
  const [answers, setAnswers] = useState<PuzzleAnswers>(
    () => attempt?.answers ?? {},
  );
  const [selectedEntryId, setSelectedEntryId] = useState(firstEntry.id);
  const [activeCellKey, setActiveCellKey] = useState(
    () => grid.entryCellKeys.get(firstEntry.id)?.[0] ?? "",
  );
  const [hintsUsed, setHintsUsed] = useState(attempt?.hintsUsed ?? 0);
  const [mistakes, setMistakes] = useState(attempt?.mistakes ?? 0);
  const [startedAt] = useState(attempt?.startedAt ?? new Date().toISOString());
  const [incorrectCells, setIncorrectCells] = useState<Set<string>>(new Set());
  const [feedback, setFeedback] = useState(
    "Choose a clue, then tap a square or type a letter.",
  );
  const [helpOpen, setHelpOpen] = useState(false);
  const [learningNote, setLearningNote] = useState("");
  const completedRef = useRef(false);

  const selectedEntry =
    puzzle.entries.find((entry) => entry.id === selectedEntryId) ?? firstEntry;
  const selectedKeys = useMemo(
    () => grid.entryCellKeys.get(selectedEntryId) ?? [],
    [grid, selectedEntryId],
  );

  const persistAttempt = useCallback(
    (
      nextAnswers: PuzzleAnswers,
      nextHints = hintsUsed,
      nextMistakes = mistakes,
      completedAt?: string,
    ) => {
      onAttemptChange({
        answers: nextAnswers,
        hintsUsed: nextHints,
        mistakes: nextMistakes,
        startedAt,
        completedAt,
      });
    },
    [hintsUsed, mistakes, onAttemptChange, startedAt],
  );

  const finishIfComplete = useCallback(
    (
      nextAnswers: PuzzleAnswers,
      nextHints = hintsUsed,
      nextMistakes = mistakes,
    ) => {
      if (!isPuzzleComplete(nextAnswers, grid) || completedRef.current) {
        return false;
      }

      completedRef.current = true;
      const result = calculateResult({
        puzzleId: puzzle.id,
        grid,
        answers: nextAnswers,
        hintsUsed: nextHints,
        mistakes: nextMistakes,
        startedAt,
      });
      persistAttempt(
        nextAnswers,
        nextHints,
        nextMistakes,
        result.completedAt,
      );
      onComplete(
        result,
        puzzle.entries.map((entry) => entry.answer),
      );
      return true;
    },
    [
      grid,
      hintsUsed,
      mistakes,
      onComplete,
      persistAttempt,
      puzzle,
      startedAt,
    ],
  );

  const moveWithinEntry = useCallback(
    (fromKey: string, direction: 1 | -1) => {
      const index = selectedKeys.indexOf(fromKey);
      const nextIndex = Math.min(
        selectedKeys.length - 1,
        Math.max(0, index + direction),
      );
      const nextKey = selectedKeys[nextIndex];
      if (nextKey) setActiveCellKey(nextKey);
    },
    [selectedKeys],
  );

  const enterLetter = useCallback(
    (letter: string) => {
      if (!activeCellKey || completedRef.current) return;
      const normalized = letter.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 1);
      if (!normalized) return;

      const nextAnswers = { ...answers, [activeCellKey]: normalized };
      setAnswers(nextAnswers);
      setIncorrectCells((current) => {
        const next = new Set(current);
        next.delete(activeCellKey);
        return next;
      });
      setFeedback("Nice! Keep following the word trail.");
      persistAttempt(nextAnswers);
      moveWithinEntry(activeCellKey, 1);
      finishIfComplete(nextAnswers);
    },
    [
      activeCellKey,
      answers,
      finishIfComplete,
      moveWithinEntry,
      persistAttempt,
    ],
  );

  const removeLetter = useCallback(() => {
    if (!activeCellKey || completedRef.current) return;

    if (answers[activeCellKey]) {
      const nextAnswers = { ...answers };
      delete nextAnswers[activeCellKey];
      setAnswers(nextAnswers);
      persistAttempt(nextAnswers);
      return;
    }

    moveWithinEntry(activeCellKey, -1);
  }, [activeCellKey, answers, moveWithinEntry, persistAttempt]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT"
      ) {
        return;
      }

      if (/^[a-zA-Z]$/.test(event.key)) {
        event.preventDefault();
        enterLetter(event.key);
      } else if (event.key === "Backspace" || event.key === "Delete") {
        event.preventDefault();
        removeLetter();
      } else if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        moveWithinEntry(activeCellKey, 1);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        moveWithinEntry(activeCellKey, -1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCellKey, enterLetter, moveWithinEntry, removeLetter]);

  const selectEntry = (entryId: string) => {
    setSelectedEntryId(entryId);
    const keys = grid.entryCellKeys.get(entryId) ?? [];
    const firstEmpty = keys.find((key) => !answers[key]) ?? keys[0];
    if (firstEmpty) setActiveCellKey(firstEmpty);
    setLearningNote("");
  };

  const selectCell = (key: string) => {
    const cell = grid.cells.get(key);
    if (!cell) return;

    if (key === activeCellKey && cell.entryIds.length > 1) {
      const selectedIndex = cell.entryIds.indexOf(selectedEntryId);
      const nextEntryId =
        cell.entryIds[(selectedIndex + 1) % cell.entryIds.length];
      setSelectedEntryId(nextEntryId);
    } else if (!cell.entryIds.includes(selectedEntryId)) {
      setSelectedEntryId(cell.entryIds[0]);
    }
    setActiveCellKey(key);
  };

  const revealLetter = () => {
    const targetKey =
      (activeCellKey && !answers[activeCellKey] ? activeCellKey : undefined) ??
      selectedKeys.find((key) => !answers[key]);
    if (!targetKey) {
      setFeedback("This word is already filled in.");
      return;
    }

    const nextHints = hintsUsed + 1;
    const nextAnswers = {
      ...answers,
      [targetKey]: grid.cells.get(targetKey)?.solution ?? "",
    };
    setHintsUsed(nextHints);
    setAnswers(nextAnswers);
    setActiveCellKey(targetKey);
    setFeedback("A letter has appeared. You can do the rest!");
    persistAttempt(nextAnswers, nextHints);
    finishIfComplete(nextAnswers, nextHints);
    setHelpOpen(false);
  };

  const checkAnswers = () => {
    const incorrect = getIncorrectCells(answers, grid);
    setIncorrectCells(incorrect);
    if (finishIfComplete(answers)) return;

    if (incorrect.size > 0) {
      const nextMistakes = mistakes + incorrect.size;
      setMistakes(nextMistakes);
      persistAttempt(answers, hintsUsed, nextMistakes);
      setFeedback(
        `${incorrect.size} ${
          incorrect.size === 1 ? "letter needs" : "letters need"
        } another look. Try the highlighted squares.`,
      );
    } else {
      const empty = grid.cells.size - Object.keys(answers).length;
      setFeedback(
        empty > 0
          ? `Everything filled so far is right. ${empty} ${
              empty === 1 ? "square" : "squares"
            } to go!`
          : "You are right at the finish line!",
      );
    }
  };

  const showLearningNote = (kind: "definition" | "fact") => {
    setLearningNote(
      kind === "definition" ? selectedEntry.definition : selectedEntry.funFact,
    );
    setHelpOpen(false);
  };

  return (
    <section className="puzzle-workspace">
      <header className="puzzle-topbar">
        <button type="button" className="back-button" onClick={onBack}>
          <Icon name="back" /> Back
        </button>
        <div className="puzzle-title-block">
          <span className="puzzle-theme">
            {puzzle.emoji} {puzzle.theme} trail
          </span>
          <h1>{puzzle.title}</h1>
        </div>
        <div className="puzzle-mini-stats">
          <span title="Hints used">
            <Icon name="hint" /> {hintsUsed}
          </span>
          <span title="Puzzle difficulty">{puzzle.difficulty}</span>
        </div>
      </header>

      <div className="puzzle-body">
        <div className="board-column">
          <div className="board-card" style={{ "--accent": puzzle.accent } as CSSProperties}>
            <div className="board-progress-row">
              <span>Today&apos;s learning trail</span>
              <div className="mini-progress">
                <span
                  style={{
                    width: `${
                      (Object.keys(answers).length / grid.cells.size) * 100
                    }%`,
                  }}
                />
              </div>
              <strong>
                {Object.keys(answers).length}/{grid.cells.size}
              </strong>
            </div>
            <CrosswordGrid
              puzzle={puzzle}
              grid={grid}
              answers={answers}
              activeCellKey={activeCellKey}
              selectedEntryId={selectedEntryId}
              incorrectCells={incorrectCells}
              onCellSelect={selectCell}
            />
          </div>

          <div className="feedback-bar" role="status" aria-live="polite">
            <span className="feedback-mascot">🦉</span>
            <p>{feedback}</p>
          </div>

          {learningNote ? (
            <div className="learning-note">
              <span>Word wisdom</span>
              <p>{learningNote}</p>
              <button
                type="button"
                className="text-button"
                onClick={() => setLearningNote("")}
              >
                Got it
              </button>
            </div>
          ) : null}

          <div className="puzzle-actions">
            <div className="hint-menu-wrap">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setHelpOpen((open) => !open)}
                aria-expanded={helpOpen}
              >
                <Icon name="hint" /> Help me
              </button>
              {helpOpen ? (
                <div className="hint-popover">
                  <button type="button" onClick={revealLetter}>
                    <b>Reveal a letter</b>
                    <span>Use one hint</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => showLearningNote("definition")}
                  >
                    <b>See the definition</b>
                    <span>Learn without giving away the word</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => showLearningNote("fact")}
                  >
                    <b>Get a fun fact</b>
                    <span>A little extra clue</span>
                  </button>
                </div>
              ) : null}
            </div>
            <button
              type="button"
              className="primary-button"
              onClick={checkAnswers}
            >
              <Icon name="check" /> Check my trail
            </button>
          </div>

          <LetterKeyboard onLetter={enterLetter} onBackspace={removeLetter} />
        </div>

        <CluePanel
          puzzle={puzzle}
          grid={grid}
          answers={answers}
          selectedEntryId={selectedEntryId}
          onSelectEntry={selectEntry}
          onSpeak={(text) => speak(text, soundEnabled)}
        />
      </div>
    </section>
  );
}
