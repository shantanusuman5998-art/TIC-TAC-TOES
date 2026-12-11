import { GameHistoryEntry, GamePreferences, ScoreStats } from '../types/game';

const SCORES_KEY = 'ttt_ultimate_scores_v1';
const HISTORY_KEY = 'ttt_ultimate_history_v1';
const PREFS_KEY = 'ttt_ultimate_prefs_v1';
const MAX_HISTORY_ENTRIES = 50;

export const DEFAULT_SCORES: ScoreStats = {
  xWins: 0,
  oWins: 0,
  draws: 0,
  totalGames: 0,
  currentStreak: 0,
  streakHolder: null,
  bestStreak: 0,
};

export const DEFAULT_PREFERENCES: GamePreferences = {
  mode: 'ai',
  difficulty: 'medium',
  humanSymbol: 'X',
  seriesFormat: 1,
  soundEnabled: true,
  theme: 'dark',
  playerNames: {
    playerX: 'Player 1',
    playerO: 'Player 2',
  },
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return fallback;
    }
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private browsing errors gracefully
  }
}

export function loadScores(): ScoreStats {
  const parsed = safeRead<Partial<ScoreStats>>(SCORES_KEY, {});
  return {
    ...DEFAULT_SCORES,
    ...parsed,
  };
}

export function saveScores(scores: ScoreStats): void {
  safeWrite(SCORES_KEY, scores);
}

export function resetScores(): ScoreStats {
  const fresh = { ...DEFAULT_SCORES };
  saveScores(fresh);
  return fresh;
}

export function loadGameHistory(): GameHistoryEntry[] {
  const parsed = safeRead<GameHistoryEntry[]>(HISTORY_KEY, []);
  return Array.isArray(parsed) ? parsed : [];
}

export function saveGameHistory(history: GameHistoryEntry[]): void {
  safeWrite(HISTORY_KEY, history.slice(0, MAX_HISTORY_ENTRIES));
}

export function appendGameHistory(entry: GameHistoryEntry): GameHistoryEntry[] {
  const current = loadGameHistory();
  const updated = [entry, ...current].slice(0, MAX_HISTORY_ENTRIES);
  saveGameHistory(updated);
  return updated;
}

export function clearGameHistory(): GameHistoryEntry[] {
  saveGameHistory([]);
  return [];
}

export function loadPreferences(): GamePreferences {
  const parsed = safeRead<Partial<GamePreferences>>(PREFS_KEY, {});
  return {
    ...DEFAULT_PREFERENCES,
    ...parsed,
    playerNames: {
      ...DEFAULT_PREFERENCES.playerNames,
      ...(parsed.playerNames ?? {}),
    },
  };
}

export function savePreferences(preferences: GamePreferences): void {
  safeWrite(PREFS_KEY, preferences);
}
