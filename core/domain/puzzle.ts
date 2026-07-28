import type { WordHuntProgress } from "@/core/domain/word-hunt";
import type { FreeFormProgress } from "@/core/domain/free-form";

export type Direction = "across" | "down";

export type Difficulty = "Sprout" | "Explorer" | "Trailblazer";

export interface PuzzleEntry {
  id: string;
  number: number;
  answer: string;
  clue: string;
  definition: string;
  funFact: string;
  direction: Direction;
  row: number;
  col: number;
}

export interface Puzzle {
  id: string;
  title: string;
  theme: "Animals" | "Ocean" | "Space";
  emoji: string;
  description: string;
  difficulty: Difficulty;
  ageBand: string;
  accent: string;
  rows: number;
  cols: number;
  entries: PuzzleEntry[];
}

export interface GridCell {
  key: string;
  row: number;
  col: number;
  solution: string;
  entryIds: string[];
  number?: number;
}

export interface PuzzleGrid {
  cells: Map<string, GridCell>;
  entryCellKeys: Map<string, string[]>;
}

export type PuzzleAnswers = Record<string, string>;

export interface PuzzleAttempt {
  answers: PuzzleAnswers;
  hintsUsed: number;
  mistakes: number;
  startedAt: string;
  completedAt?: string;
}

export interface PuzzleResult {
  puzzleId: string;
  score: number;
  stars: number;
  accuracy: number;
  elapsedSeconds: number;
  completedAt: string;
  hintsUsed: number;
  mistakes: number;
}

export interface LearnerProfile {
  name: string;
  ageBand: "6-8" | "9-10" | "11-12";
  avatar: string;
}

export interface AccessibilitySettings {
  largeText: boolean;
  highContrast: boolean;
  reducedMotion: boolean;
  soundEnabled: boolean;
}

export interface LearnerProgress {
  stars: number;
  streak: number;
  lastPlayedDate?: string;
  completedPuzzleIds: string[];
  learnedWords: string[];
  attempts: Record<string, PuzzleAttempt>;
  results: PuzzleResult[];
  badges: string[];
  wordHunt: WordHuntProgress;
  freeForm: FreeFormProgress;
}

export interface PersistedAppState {
  profile: LearnerProfile;
  progress: LearnerProgress;
  settings: AccessibilitySettings;
  parentPin: string;
  onboardingComplete: boolean;
}
