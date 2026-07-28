export interface FreeFormBoard {
  id: string;
  title: string;
  theme: string;
  emoji: string;
  description: string;
  size: number;
  durationSeconds: number;
  tiles: string[];
  acceptedWords: string[];
  featuredWords: Array<{
    word: string;
    definition: string;
  }>;
}

export interface FreeFormResult {
  boardId: string;
  score: number;
  wordsFound: string[];
  timeRemaining: number;
  completedAt: string;
}

export interface FreeFormProgress {
  totalWordsFound: number;
  bestScore: number;
  completedBoardIds: string[];
  results: FreeFormResult[];
}
