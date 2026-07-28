export interface WordHuntTarget {
  word: string;
  clue: string;
  definition: string;
}

export interface WordHuntBox {
  id: string;
  title: string;
  theme: string;
  emoji: string;
  description: string;
  size: number;
  durationSeconds: number;
  tiles: string[];
  targets: WordHuntTarget[];
  bonusWords: string[];
}

export interface WordHuntResult {
  boxId: string;
  score: number;
  stars: number;
  foundWords: string[];
  targetWordsFound: number;
  totalTargetWords: number;
  timeRemaining: number;
  completedAt: string;
}

export interface WordHuntProgress {
  totalWordsFound: number;
  bestScore: number;
  completedBoxIds: string[];
  results: WordHuntResult[];
}
