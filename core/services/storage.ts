import { PersistedAppState } from "@/core/domain/puzzle";

const STORAGE_KEY = "word-trails-state-v1";

export const defaultAppState: PersistedAppState = {
  profile: {
    name: "Explorer",
    ageBand: "6-8",
    avatar: "🦊",
  },
  progress: {
    stars: 12,
    streak: 3,
    completedPuzzleIds: [],
    learnedWords: ["HABITAT", "PAWS", "ORBIT"],
    attempts: {},
    results: [],
    badges: ["First Steps"],
    wordHunt: {
      totalWordsFound: 0,
      bestScore: 0,
      completedBoxIds: [],
      results: [],
    },
    freeForm: {
      totalWordsFound: 0,
      bestScore: 0,
      completedBoardIds: [],
      results: [],
    },
  },
  settings: {
    largeText: false,
    highContrast: false,
    reducedMotion: false,
    soundEnabled: true,
  },
  parentPin: "2468",
  onboardingComplete: false,
};

export function loadAppState(): PersistedAppState {
  if (typeof window === "undefined") return defaultAppState;

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return defaultAppState;

    const parsed = JSON.parse(stored) as Partial<PersistedAppState>;
    return {
      ...defaultAppState,
      ...parsed,
      profile: { ...defaultAppState.profile, ...parsed.profile },
      progress: {
        ...defaultAppState.progress,
        ...parsed.progress,
        attempts: {
          ...defaultAppState.progress.attempts,
          ...parsed.progress?.attempts,
        },
        wordHunt: {
          ...defaultAppState.progress.wordHunt,
          ...parsed.progress?.wordHunt,
        },
        freeForm: {
          ...defaultAppState.progress.freeForm,
          ...parsed.progress?.freeForm,
        },
      },
      settings: { ...defaultAppState.settings, ...parsed.settings },
    };
  } catch {
    return defaultAppState;
  }
}

export function saveAppState(state: PersistedAppState) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function getTodayKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}
