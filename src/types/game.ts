export type PlayerSymbol = 'X' | 'O';
export type CellValue = PlayerSymbol | null;
export type BoardState = CellValue[];

export type GameMode = 'pvp' | 'ai';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type SeriesFormat = 1 | 3 | 5;
export type ThemeMode = 'dark' | 'light';
export type AppView = 'home' | 'play' | 'history' | 'rules';

export interface WinnerResult {
  winner: PlayerSymbol;
  line: [number, number, number];
}

export interface ScoreStats {
  xWins: number;
  oWins: number;
  draws: number;
  totalGames: number;
  currentStreak: number;
  streakHolder: PlayerSymbol | null;
  bestStreak: number;
}

export interface PlayerNames {
  playerX: string;
  playerO: string;
}

export interface GamePreferences {
  mode: GameMode;
  difficulty: Difficulty;
  humanSymbol: PlayerSymbol;
  seriesFormat: SeriesFormat;
  soundEnabled: boolean;
  theme: ThemeMode;
  playerNames: PlayerNames;
}

export interface GameHistoryEntry {
  id: string;
  timestamp: string;
  mode: GameMode;
  difficulty?: Difficulty;
  winner: PlayerSymbol | 'draw';
  winnerName: string;
  playerXName: string;
  playerOName: string;
  movesCount: number;
  board: BoardState;
  winningLine: [number, number, number] | null;
  seriesFormat: SeriesFormat;
}

export interface SeriesProgress {
  round: number;
  xScore: number;
  oScore: number;
  draws: number;
  seriesWinner: PlayerSymbol | null;
}
