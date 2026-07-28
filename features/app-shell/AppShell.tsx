"use client";

import { useEffect, useMemo, useState } from "react";
import { getDailyPuzzle, getPuzzleById, PUZZLES } from "@/core/content/puzzles";
import {
  FREE_FORM_BOARDS,
  getDailyFreeFormBoard,
} from "@/core/content/free-form";
import {
  getDailyWordHuntBox,
  WORD_HUNT_BOXES,
} from "@/core/content/word-hunts";
import {
  AccessibilitySettings,
  LearnerProfile,
  Puzzle,
  PuzzleAttempt,
  PuzzleResult,
} from "@/core/domain/puzzle";
import { WordHuntBox, WordHuntResult } from "@/core/domain/word-hunt";
import { FreeFormBoard, FreeFormResult } from "@/core/domain/free-form";
import { getTodayKey } from "@/core/services/storage";
import { Icon } from "@/shared/components/Icon";
import { CompletionModal } from "@/features/rewards/CompletionModal";
import { ExploreLibrary } from "@/features/explore/ExploreLibrary";
import { HomeDashboard } from "@/features/home/HomeDashboard";
import { OnboardingModal } from "@/features/onboarding/OnboardingModal";
import { ParentHub } from "@/features/parent/ParentHub";
import { ProgressDashboard } from "@/features/progress/ProgressDashboard";
import { PuzzleWorkspace } from "@/features/puzzle-play/PuzzleWorkspace";
import { WordHuntGame } from "@/features/word-hunt/WordHuntGame";
import { FreeFormGame } from "@/features/free-form/FreeFormGame";
import { useAppStore } from "./use-app-store";

type AppView = "play" | "explore" | "progress" | "grownups";

const NAV_ITEMS: Array<{ id: AppView; label: string; icon: "play" | "explore" | "progress" | "grownups" }> = [
  { id: "play", label: "Play", icon: "play" },
  { id: "explore", label: "Explore", icon: "explore" },
  { id: "progress", label: "My progress", icon: "progress" },
  { id: "grownups", label: "Grown-ups", icon: "grownups" },
];

export function AppShell() {
  const { state, updateState, hydrated } = useAppStore();
  const [view, setView] = useState<AppView>("play");
  const [activePuzzle, setActivePuzzle] = useState<Puzzle>(() => getDailyPuzzle());
  const [inPuzzle, setInPuzzle] = useState(false);
  const [inWordHunt, setInWordHunt] = useState(false);
  const [inFreeForm, setInFreeForm] = useState(false);
  const [activeWordHuntBox, setActiveWordHuntBox] = useState<WordHuntBox>(
    () => getDailyWordHuntBox(),
  );
  const [activeFreeFormBoard, setActiveFreeFormBoard] = useState<FreeFormBoard>(
    () => getDailyFreeFormBoard(),
  );
  const [completion, setCompletion] = useState<PuzzleResult | null>(null);

  const dailyPuzzle = useMemo(() => getDailyPuzzle(), []);
  const activeAttempt = state.progress.attempts[activePuzzle.id];

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      "serviceWorker" in navigator &&
      window.location.hostname !== "localhost"
    ) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }
  }, []);

  const startPuzzle = (puzzle: Puzzle) => {
    setActivePuzzle(puzzle);
    setInPuzzle(true);
  };

  const startWordHunt = (box: WordHuntBox = getDailyWordHuntBox()) => {
    setActiveWordHuntBox(box);
    setInWordHunt(true);
  };

  const startFreeForm = (board: FreeFormBoard = getDailyFreeFormBoard()) => {
    setActiveFreeFormBoard(board);
    setInFreeForm(true);
  };

  const updateAttempt = (puzzleId: string, attempt: PuzzleAttempt) => {
    updateState((current) => ({
      ...current,
      progress: {
        ...current.progress,
        attempts: {
          ...current.progress.attempts,
          [puzzleId]: attempt,
        },
      },
    }));
  };

  const completePuzzle = (result: PuzzleResult, learnedWords: string[]) => {
    updateState((current) => {
      const today = getTodayKey();
      const yesterday = getTodayKey(
        new Date(Date.now() - 24 * 60 * 60 * 1000),
      );
      const alreadyCompleted = current.progress.completedPuzzleIds.includes(
        result.puzzleId,
      );
      const nextStreak =
        current.progress.lastPlayedDate === today
          ? current.progress.streak
          : current.progress.lastPlayedDate === yesterday
            ? current.progress.streak + 1
            : 1;
      const nextBadges = [...current.progress.badges];
      if (!nextBadges.includes("Trail Starter")) nextBadges.push("Trail Starter");
      if (
        current.progress.completedPuzzleIds.length + (alreadyCompleted ? 0 : 1) >=
          3 &&
        !nextBadges.includes("World Walker")
      ) {
        nextBadges.push("World Walker");
      }

      return {
        ...current,
        progress: {
          ...current.progress,
          stars: current.progress.stars + (alreadyCompleted ? 0 : result.stars),
          streak: nextStreak,
          lastPlayedDate: today,
          completedPuzzleIds: alreadyCompleted
            ? current.progress.completedPuzzleIds
            : [...current.progress.completedPuzzleIds, result.puzzleId],
          learnedWords: [...new Set([...current.progress.learnedWords, ...learnedWords])],
          results: alreadyCompleted
            ? current.progress.results
            : [...current.progress.results, result],
          badges: nextBadges,
        },
      };
    });
    setCompletion(result);
  };

  const completeWordHunt = (result: WordHuntResult) => {
    updateState((current) => {
      const today = getTodayKey();
      const yesterday = getTodayKey(
        new Date(Date.now() - 24 * 60 * 60 * 1000),
      );
      const alreadyCompleted =
        current.progress.wordHunt.completedBoxIds.includes(result.boxId);
      const boxCompleted =
        result.targetWordsFound === result.totalTargetWords;
      const nextBadges = [...current.progress.badges];
      if (
        result.targetWordsFound > 0 &&
        !nextBadges.includes("Puzzle Box Finder")
      ) {
        nextBadges.push("Puzzle Box Finder");
      }
      if (
        boxCompleted &&
        result.timeRemaining >= 20 &&
        !nextBadges.includes("Quick Thinker")
      ) {
        nextBadges.push("Quick Thinker");
      }
      const nextStreak =
        current.progress.lastPlayedDate === today
          ? current.progress.streak
          : current.progress.lastPlayedDate === yesterday
            ? current.progress.streak + 1
            : 1;

      return {
        ...current,
        progress: {
          ...current.progress,
          stars:
            current.progress.stars +
            (boxCompleted && !alreadyCompleted ? result.stars : 0),
          streak: nextStreak,
          lastPlayedDate: today,
          learnedWords: [
            ...new Set([...current.progress.learnedWords, ...result.foundWords]),
          ],
          badges: nextBadges,
          wordHunt: {
            totalWordsFound:
              current.progress.wordHunt.totalWordsFound +
              result.foundWords.length,
            bestScore: Math.max(
              current.progress.wordHunt.bestScore,
              result.score,
            ),
            completedBoxIds:
              boxCompleted && !alreadyCompleted
                ? [
                    ...current.progress.wordHunt.completedBoxIds,
                    result.boxId,
                  ]
                : current.progress.wordHunt.completedBoxIds,
            results: [...current.progress.wordHunt.results, result],
          },
        },
      };
    });
  };

  const completeFreeForm = (result: FreeFormResult) => {
    updateState((current) => {
      const today = getTodayKey();
      const yesterday = getTodayKey(new Date(Date.now() - 24 * 60 * 60 * 1000));
      const alreadyCompleted = current.progress.freeForm.completedBoardIds.includes(
        result.boardId,
      );
      const nextBadges = [...current.progress.badges];
      if (result.wordsFound.length >= 5 && !nextBadges.includes("Word Wilds Wonder")) {
        nextBadges.push("Word Wilds Wonder");
      }
      const nextStreak =
        current.progress.lastPlayedDate === today
          ? current.progress.streak
          : current.progress.lastPlayedDate === yesterday
            ? current.progress.streak + 1
            : 1;

      return {
        ...current,
        progress: {
          ...current.progress,
          stars: current.progress.stars + (!alreadyCompleted && result.wordsFound.length >= 3 ? 2 : 0),
          streak: nextStreak,
          lastPlayedDate: today,
          learnedWords: [...new Set([...current.progress.learnedWords, ...result.wordsFound])],
          badges: nextBadges,
          freeForm: {
            totalWordsFound: current.progress.freeForm.totalWordsFound + result.wordsFound.length,
            bestScore: Math.max(current.progress.freeForm.bestScore, result.score),
            completedBoardIds:
              !alreadyCompleted && result.wordsFound.length >= 3
                ? [...current.progress.freeForm.completedBoardIds, result.boardId]
                : current.progress.freeForm.completedBoardIds,
            results: [...current.progress.freeForm.results, result],
          },
        },
      };
    });
  };

  const finishOnboarding = (profile: LearnerProfile) => {
    updateState((current) => ({
      ...current,
      profile,
      onboardingComplete: true,
    }));
  };

  const setSettings = (settings: AccessibilitySettings) => {
    updateState({ settings });
  };

  const navigate = (nextView: AppView) => {
    setInPuzzle(false);
    setInWordHunt(false);
    setInFreeForm(false);
    setView(nextView);
  };

  if (!hydrated) {
    return (
      <div className="app-loading" role="status">
        <span className="loading-mark">✦</span>
        <p>Warming up your word trail…</p>
      </div>
    );
  }

  const appClasses = [
    "app-shell",
    state.settings.largeText ? "large-text" : "",
    state.settings.highContrast ? "high-contrast" : "",
    state.settings.reducedMotion ? "reduced-motion" : "",
  ]
    .filter(Boolean)
    .join(" ");

  if (inPuzzle) {
    return (
      <div className={appClasses}>
        <PuzzleWorkspace
          puzzle={activePuzzle}
          attempt={activeAttempt}
          soundEnabled={state.settings.soundEnabled}
          onBack={() => setInPuzzle(false)}
          onAttemptChange={(attempt) => updateAttempt(activePuzzle.id, attempt)}
          onComplete={completePuzzle}
        />
        {completion ? (
          <CompletionModal
            puzzle={getPuzzleById(completion.puzzleId)}
            result={completion}
            reducedMotion={state.settings.reducedMotion}
            onReview={() => {
              setCompletion(null);
              setInPuzzle(false);
              setView("progress");
            }}
            onContinue={() => {
              setCompletion(null);
              setInPuzzle(false);
              setView("explore");
            }}
          />
        ) : null}
      </div>
    );
  }

  if (inWordHunt) {
    return (
      <div className={appClasses}>
        <WordHuntGame
          box={activeWordHuntBox}
          reducedMotion={state.settings.reducedMotion}
          onBack={() => setInWordHunt(false)}
          onComplete={completeWordHunt}
          onFindAnother={() => {
            setInWordHunt(false);
            setView("explore");
          }}
        />
      </div>
    );
  }

  if (inFreeForm) {
    return (
      <div className={appClasses}>
        <FreeFormGame
          board={activeFreeFormBoard}
          reducedMotion={state.settings.reducedMotion}
          onBack={() => setInFreeForm(false)}
          onComplete={completeFreeForm}
          onFindAnother={() => {
            setInFreeForm(false);
            setView("explore");
          }}
        />
      </div>
    );
  }

  return (
    <div className={appClasses}>
      <aside className="desktop-sidebar">
        <div className="brand-lockup">
          <span className="brand-mark">✦</span>
          <span>
            <b>word</b> trails
          </span>
        </div>
        <div className="sidebar-profile">
          <span className="profile-avatar">{state.profile.avatar}</span>
          <span>
            <b>{state.profile.name}</b>
            <small>Age trail {state.profile.ageBand}</small>
          </span>
          <span className="online-dot" title="Saved on this device" />
        </div>
        <nav className="sidebar-nav" aria-label="Main navigation">
          <span className="nav-section-label">Your trail</span>
          {NAV_ITEMS.map((item) => (
            <button
              type="button"
              className={view === item.id ? "is-active" : ""}
              onClick={() => navigate(item.id)}
              key={item.id}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
              {item.id === "play" ? <i className="nav-dot" /> : null}
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="streak-chip">
            <span>🔥</span>
            <div>
              <b>{state.progress.streak} day streak</b>
              <small>Keep the spark going</small>
            </div>
          </div>
          <div className="offline-chip">
            <span className="offline-dot" />
            Works offline
          </div>
        </div>
      </aside>

      <main className="main-stage">
        <header className="mobile-topbar">
          <div className="brand-lockup">
            <span className="brand-mark">✦</span>
            <span>
              <b>word</b> trails
            </span>
          </div>
          <span className="mobile-stars">
            <Icon name="star" /> {state.progress.stars}
          </span>
        </header>
        <div className="desktop-topbar">
          <span className="save-state">
            <span className="online-dot" /> Saved on this device
          </span>
          <div className="topbar-actions">
            <span className="topbar-stat">
              <Icon name="flame" /> {state.progress.streak}
            </span>
            <span className="topbar-stat star-stat">
              <Icon name="star" /> {state.progress.stars}
            </span>
            <button
              type="button"
              className="top-avatar"
              onClick={() => navigate("grownups")}
              aria-label="Open grown-ups corner"
            >
              {state.profile.avatar}
            </button>
          </div>
        </div>

        {view === "play" ? (
          <HomeDashboard
            name={state.profile.name}
            avatar={state.profile.avatar}
            progress={state.progress}
            dailyPuzzle={dailyPuzzle}
            dailyCompleted={state.progress.completedPuzzleIds.includes(
              dailyPuzzle.id,
            )}
            onStartDaily={() => startPuzzle(dailyPuzzle)}
            wordHuntBox={activeWordHuntBox}
            onStartWordHunt={() => startWordHunt()}
            onStartFreeForm={() => startFreeForm()}
            onExplore={() => setView("explore")}
          />
        ) : null}
        {view === "explore" ? (
          <ExploreLibrary
            puzzles={PUZZLES}
            progress={state.progress}
            onPlay={startPuzzle}
            wordHuntBoxes={WORD_HUNT_BOXES}
            onPlayWordHunt={startWordHunt}
            freeFormBoards={FREE_FORM_BOARDS}
            onPlayFreeForm={startFreeForm}
          />
        ) : null}
        {view === "progress" ? (
          <ProgressDashboard
            profile={state.profile}
            progress={state.progress}
            puzzles={PUZZLES}
          />
        ) : null}
        {view === "grownups" ? (
          <ParentHub
            profile={state.profile}
            progress={state.progress}
            settings={state.settings}
            parentPin={state.parentPin}
            onSettingsChange={setSettings}
            onPinChange={(parentPin) => updateState({ parentPin })}
          />
        ) : null}
      </main>

      <nav className="mobile-nav" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => (
          <button
            type="button"
            className={view === item.id ? "is-active" : ""}
            onClick={() => navigate(item.id)}
            key={item.id}
          >
            <Icon name={item.icon} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {!state.onboardingComplete ? (
        <OnboardingModal
          profile={state.profile}
          onComplete={finishOnboarding}
        />
      ) : null}
    </div>
  );
}
