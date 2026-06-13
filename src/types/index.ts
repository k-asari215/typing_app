export type GameMode = 'timeattack' | 'practice' | 'combo';
export type GameState = 'home' | 'modeselect' | 'playing' | 'result' | 'stats' | 'settings';
export type Rank = 'S' | 'A' | 'B' | 'C' | 'D';

export interface CharState {
  char: string;
  status: 'pending' | 'correct' | 'wrong' | 'current';
}

export interface GameResult {
  wpm: number;
  kpm: number;
  accuracy: number;
  maxCombo: number;
  score: number;
  rank: Rank;
  timestamp: number;
  mode: GameMode;
}

export interface KeyStat {
  attempts: number;
  correct: number;
}

export interface UserStats {
  streak: number;
  lastPlayDate: string;
  xp: number;
  level: number;
  todayChars: number;
  todaySessions: number;
  bestResults: Record<GameMode, GameResult | null>;
  keyStats: Record<string, KeyStat>;
}

export interface Settings {
  soundEnabled: boolean;
  keyGuide: boolean;
  comboShield: boolean;
}

export interface DailyMission {
  id: string;
  description: string;
  target: number;
  current: number;
  completed: boolean;
}
