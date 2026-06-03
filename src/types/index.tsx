export type ColorOption = {
  name: string;
  code: string;
};

export type Stimulus = {
  id: number;
  word: string;
  colorCode: string;
  isCongruent: boolean;
};

export type Answer = {
  stimulusId: number;
  isCorrect: boolean;
  reactionTimeMs: number | null;
};

export type Difficulty = 'easy' | 'medium' | 'hard';

export type AppState = {
  screen: 'setup' | 'testing' | 'results';
  difficulty: Difficulty | null;
  stimuli: Stimulus[];
  answers: Answer[];
  currentStimulusIndex: number;
  waitingForNext: boolean;
  colorsCount: number;
  congruentRatio: number;
  timeLimitMs: number;
  totalStimuliCount: number;
};

export type Action =
  | { type: 'START_TEST'; payload: { difficulty: Difficulty; colorsCount: number; congruentRatio: number; timeLimitMs: number; stimuli: Stimulus[] } }
  | { type: 'ANSWER'; payload: { selectedColorCode: string; reactionTimeMs: number } }
  | { type: 'TIMEOUT' }
  | { type: 'NEXT_STIMULUS' }
  | { type: 'SET_WAITING'; payload: boolean }
  | { type: 'RESET' };