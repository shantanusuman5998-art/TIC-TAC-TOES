import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Moon,
  PlusCircle,
  RotateCcw,
  SlidersHorizontal,
  Sun,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Confetti } from './components/Confetti';
import { ConfirmDialog } from './components/ConfirmDialog';
import { GameBoard } from './components/GameBoard';
import { GameHistory } from './components/GameHistory';
import { GameResult } from './components/GameResult';
import { GameSettings } from './components/GameSettings';
import { Home } from './components/Home';
import { Navbar } from './components/Navbar';
import { RulesView } from './components/RulesView';
import { ScoreBoard } from './components/ScoreBoard';
import {
  AppView,
  BoardState,
  Difficulty,
  GameHistoryEntry,
  GameMode,
  GamePreferences,
  PlayerSymbol,
  ScoreStats,
  SeriesProgress,
  WinnerResult,
} from './types/game';
import { calculateBestMove } from './utils/aiLogic';
import { handleCellClick as processCellMove, resetGame as createFreshGame } from './utils/gameLogic';
import { playClickSound, playDrawSound, playMoveSound, playWinSound } from './utils/sound';
import {
  appendGameHistory,
  clearGameHistory,
  loadGameHistory,
  loadPreferences,
  loadScores,
  resetScores as clearSavedScores,
  savePreferences,
  saveScores,
} from './utils/storage';

const INITIAL_SERIES: SeriesProgress = {
  round: 1,
  xScore: 0,
  oScore: 0,
  draws: 0,
  seriesWinner: null,
};

export default function App() {
  const [preferences, setPreferences] = useState<GamePreferences>(() => loadPreferences());
  const [scores, setScores] = useState<ScoreStats>(() => loadScores());
  const [history, setHistory] = useState<GameHistoryEntry[]>(() => loadGameHistory());

  const [view, setView] = useState<AppView>('home');
  const [board, setBoard] = useState<BoardState>(() => createFreshGame().board);
  const [currentPlayer, setCurrentPlayer] = useState<PlayerSymbol>('X');
  const [winnerResult, setWinnerResult] = useState<WinnerResult | null>(null);
  const [isDraw, setIsDraw] = useState(false);
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [seriesProgress, setSeriesProgress] = useState<SeriesProgress>(INITIAL_SERIES);

  const [showResultModal, setShowResultModal] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [confirmAction, setConfirmAction] = useState<'scores' | 'history' | null>(null);

  // Sync Tailwind dark class with preferences.theme and persist preferences
  useEffect(() => {
    document.documentElement.classList.toggle('dark', preferences.theme === 'dark');
    savePreferences(preferences);
  }, [preferences]);

  const aiSymbol: PlayerSymbol = preferences.humanSymbol === 'X' ? 'O' : 'X';

  const { playerXName, playerOName } = useMemo(() => {
    if (preferences.mode === 'ai') {
      const humanName =
        preferences.humanSymbol === 'X'
          ? preferences.playerNames.playerX || 'You'
          : preferences.playerNames.playerO || 'You';
      const customAiName =
        preferences.humanSymbol === 'X'
          ? preferences.playerNames.playerO
          : preferences.playerNames.playerX;
      const aiDisplayName =
        customAiName && customAiName !== 'Player 1' && customAiName !== 'Player 2'
          ? customAiName
          : 'Computer';

      return preferences.humanSymbol === 'X'
        ? { playerXName: humanName, playerOName: aiDisplayName }
        : { playerXName: aiDisplayName, playerOName: humanName };
    }

    return {
      playerXName: preferences.playerNames.playerX || 'Player 1',
      playerOName: preferences.playerNames.playerO || 'Player 2',
    };
  }, [preferences]);

  const currentPlayerName = currentPlayer === 'X' ? playerXName : playerOName;

  const startFreshBoard = useCallback((resetSeries: boolean) => {
    const fresh = createFreshGame();
    setBoard(fresh.board);
    setCurrentPlayer(fresh.currentPlayer);
    setWinnerResult(null);
    setIsDraw(false);
    setIsAiThinking(false);
    setShowResultModal(false);
    setShowConfetti(false);
    if (resetSeries) {
      setSeriesProgress(INITIAL_SERIES);
    }
  }, []);

  const recordRoundOutcome = useCallback(
    (
      finalBoard: BoardState,
      win: WinnerResult | null,
      draw: boolean
    ) => {
      const movesCount = finalBoard.filter((c) => c !== null).length;

      // Update lifetime scores & streak
      setScores((prev) => {
        const next: ScoreStats = { ...prev, totalGames: prev.totalGames + 1 };

        if (win) {
          if (win.winner === 'X') {
            next.xWins += 1;
          } else {
            next.oWins += 1;
          }

          if (prev.streakHolder === win.winner) {
            next.currentStreak = prev.currentStreak + 1;
          } else {
            next.currentStreak = 1;
            next.streakHolder = win.winner;
          }
          next.bestStreak = Math.max(prev.bestStreak, next.currentStreak);
        } else if (draw) {
          next.draws += 1;
          next.currentStreak = 0;
          next.streakHolder = null;
        }

        saveScores(next);
        return next;
      });

      // Update series progress
      const targetWins = Math.ceil(preferences.seriesFormat / 2);
      setSeriesProgress((prev) => {
        const nextX = win?.winner === 'X' ? prev.xScore + 1 : prev.xScore;
        const nextO = win?.winner === 'O' ? prev.oScore + 1 : prev.oScore;
        const nextDraws = draw ? prev.draws + 1 : prev.draws;
        let seriesWinner: PlayerSymbol | null = null;
        if (nextX >= targetWins) seriesWinner = 'X';
        if (nextO >= targetWins) seriesWinner = 'O';

        return {
          ...prev,
          xScore: nextX,
          oScore: nextO,
          draws: nextDraws,
          seriesWinner,
        };
      });

      // Append to match history
      const entry: GameHistoryEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: new Date().toISOString(),
        mode: preferences.mode,
        difficulty: preferences.mode === 'ai' ? preferences.difficulty : undefined,
        winner: win ? win.winner : 'draw',
        winnerName: win
          ? win.winner === 'X'
            ? playerXName
            : playerOName
          : 'Draw',
        playerXName,
        playerOName,
        movesCount,
        board: [...finalBoard],
        winningLine: win ? win.line : null,
        seriesFormat: preferences.seriesFormat,
      };
      const updatedHistory = appendGameHistory(entry);
      setHistory(updatedHistory);
    },
    [playerOName, playerXName, preferences.difficulty, preferences.mode, preferences.seriesFormat]
  );

  const executeMove = useCallback(
    (index: number, actingPlayer: PlayerSymbol) => {
      const outcome = processCellMove(board, index, actingPlayer);
      if (!outcome) return;

      setBoard(outcome.nextBoard);
      playMoveSound(actingPlayer, preferences.soundEnabled);

      if (outcome.winnerResult) {
        setWinnerResult(outcome.winnerResult);
        setShowConfetti(true);
        playWinSound(preferences.soundEnabled);
        recordRoundOutcome(outcome.nextBoard, outcome.winnerResult, false);
        setShowResultModal(true);
      } else if (outcome.isDraw) {
        setIsDraw(true);
        playDrawSound(preferences.soundEnabled);
        recordRoundOutcome(outcome.nextBoard, null, true);
        setShowResultModal(true);
      } else {
        setCurrentPlayer(outcome.nextPlayer);
      }
    },
    [board, preferences.soundEnabled, recordRoundOutcome]
  );

  const handleUserCellClick = useCallback(
    (index: number) => {
      if (isAiThinking || winnerResult !== null || isDraw) {
        return;
      }
      if (preferences.mode === 'ai' && currentPlayer === aiSymbol) {
        return;
      }
      executeMove(index, currentPlayer);
    },
    [aiSymbol, currentPlayer, executeMove, isAiThinking, isDraw, preferences.mode, winnerResult]
  );

  // Trigger AI move automatically when it is Computer's turn in Play view
  useEffect(() => {
    const isAiTurn =
      view === 'play' &&
      preferences.mode === 'ai' &&
      winnerResult === null &&
      !isDraw &&
      currentPlayer === aiSymbol;

    if (!isAiTurn) {
      setIsAiThinking(false);
      return;
    }

    setIsAiThinking(true);
    const delayMs = preferences.difficulty === 'hard' ? 420 : 380;

    const timer = window.setTimeout(() => {
      const move = calculateBestMove(board, preferences.difficulty, aiSymbol);
      setIsAiThinking(false);
      if (move !== null) {
        executeMove(move, aiSymbol);
      }
    }, delayMs);

    return () => {
      window.clearTimeout(timer);
    };
  }, [
    aiSymbol,
    board,
    currentPlayer,
    executeMove,
    isDraw,
    preferences.difficulty,
    preferences.mode,
    view,
    winnerResult,
  ]);

  const handleStartMode = (
    mode: GameMode,
    options?: { difficulty?: Difficulty; humanSymbol?: PlayerSymbol }
  ) => {
    playClickSound(preferences.soundEnabled);
    setPreferences((prev) => ({
      ...prev,
      mode,
      difficulty: options?.difficulty ?? prev.difficulty,
      humanSymbol: options?.humanSymbol ?? prev.humanSymbol,
    }));
    startFreshBoard(true);
    setView('play');
  };

  const handleApplySettings = (updated: GamePreferences) => {
    playClickSound(updated.soundEnabled);
    setPreferences(updated);
    startFreshBoard(true);
    setView('play');
  };

  const handlePlayNextRound = () => {
    playClickSound(preferences.soundEnabled);
    const isSeriesComplete =
      preferences.seriesFormat === 1 || seriesProgress.seriesWinner !== null;

    if (isSeriesComplete) {
      startFreshBoard(true);
    } else {
      setSeriesProgress((prev) => ({ ...prev, round: prev.round + 1 }));
      startFreshBoard(false);
    }
  };

  const handleToggleTheme = () => {
    playClickSound(preferences.soundEnabled);
    setPreferences((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  };

  const handleToggleSound = () => {
    const nextSound = !preferences.soundEnabled;
    if (nextSound) {
      playClickSound(true);
    }
    setPreferences((prev) => ({ ...prev, soundEnabled: nextSound }));
  };

  const handleConfirmReset = () => {
    playClickSound(preferences.soundEnabled);
    if (confirmAction === 'scores') {
      setScores(clearSavedScores());
    } else if (confirmAction === 'history') {
      setHistory(clearGameHistory());
    }
    setConfirmAction(null);
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden bg-slate-50 dark:bg-[#070B14] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Subtle Ambient Background Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      >
        <div className="absolute -top-40 -left-32 w-[480px] h-[480px] rounded-full bg-sky-500/10 dark:bg-sky-500/12 blur-3xl" />
        <div className="absolute top-1/3 -right-32 w-[440px] h-[440px] rounded-full bg-purple-500/10 dark:bg-purple-500/12 blur-3xl" />
      </div>

      <Navbar
        currentView={view}
        onNavigate={(nextView) => {
          playClickSound(preferences.soundEnabled);
          setView(nextView);
        }}
        onPrimaryAction={() => {
          playClickSound(preferences.soundEnabled);
          if (view === 'play') {
            startFreshBoard(true);
          } else {
            startFreshBoard(true);
            setView('play');
          }
        }}
      />

      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {view === 'home' && (
          <Home
            preferences={preferences}
            scores={scores}
            onStartMode={handleStartMode}
            onNavigate={(nextView) => {
              playClickSound(preferences.soundEnabled);
              setView(nextView);
            }}
            onToggleTheme={handleToggleTheme}
            onToggleSound={handleToggleSound}
            onUpdatePreferences={(partial) =>
              setPreferences((prev) => ({ ...prev, ...partial }))
            }
          />
        )}

        {view === 'play' && (
          <div className="space-y-6">
            {/* Arena Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/65 backdrop-blur-lg px-4 py-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playClickSound(preferences.soundEnabled);
                    setView('home');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Home
                </button>

                <span className="hidden sm:inline text-xs text-slate-400" aria-hidden="true">
                  |
                </span>

                <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  {preferences.mode === 'ai'
                    ? `Player vs Computer · ${preferences.difficulty} AI`
                    : 'Player vs Player'}{' '}
                  ·{' '}
                  {preferences.seriesFormat === 1
                    ? 'Single Game'
                    : `Best of ${preferences.seriesFormat}`}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playClickSound(preferences.soundEnabled);
                    startFreshBoard(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Restart Board
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playClickSound(preferences.soundEnabled);
                    startFreshBoard(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 transition-colors whitespace-nowrap shrink-0"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  New Game
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playClickSound(preferences.soundEnabled);
                    setShowSettingsModal(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-purple-500/50 transition-colors whitespace-nowrap shrink-0"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Change Mode
                </button>

                <button
                  type="button"
                  onClick={handleToggleSound}
                  aria-label={preferences.soundEnabled ? 'Mute sound' : 'Enable sound'}
                  className="p-2 rounded-xl text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-sky-500/50 transition-colors"
                >
                  {preferences.soundEnabled ? (
                    <Volume2 className="w-4 h-4 text-sky-500" />
                  ) : (
                    <VolumeX className="w-4 h-4 text-slate-400" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleToggleTheme}
                  aria-label={
                    preferences.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
                  }
                  className="p-2 rounded-xl text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-purple-500/50 transition-colors"
                >
                  {preferences.theme === 'dark' ? (
                    <Sun className="w-4 h-4 text-amber-400" />
                  ) : (
                    <Moon className="w-4 h-4 text-purple-600" />
                  )}
                </button>
              </div>
            </div>

            {/* Main Play Layout: Board Left, Scoreboard + History Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-6">
                <GameBoard
                  board={board}
                  currentPlayer={currentPlayer}
                  currentPlayerName={currentPlayerName}
                  winnerResult={winnerResult}
                  isDraw={isDraw}
                  isAiThinking={isAiThinking}
                  seriesFormat={preferences.seriesFormat}
                  seriesProgress={seriesProgress}
                  playerXName={playerXName}
                  playerOName={playerOName}
                  onCellClick={handleUserCellClick}
                />

                {/* Post-round quick bar if user dismissed modal to inspect board */}
                {(winnerResult || isDraw) && !showResultModal && (
                  <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/65 px-5 py-3.5">
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      {winnerResult
                        ? `${winnerResult.winner === 'X' ? playerXName : playerOName} won this round`
                        : 'Round ended in a draw'}
                    </span>
                    <button
                      type="button"
                      onClick={handlePlayNextRound}
                      className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-sky-500 to-purple-600 hover:from-sky-400 hover:to-purple-500 transition-all whitespace-nowrap shrink-0"
                    >
                      {preferences.seriesFormat > 1 && !seriesProgress.seriesWinner
                        ? 'Next Round'
                        : 'Play Again'}
                    </button>
                  </div>
                )}
              </div>

              <div className="lg:col-span-6 space-y-6">
                <ScoreBoard
                  scores={scores}
                  playerXName={playerXName}
                  playerOName={playerOName}
                />

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setConfirmAction('scores')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 border border-rose-500/25 hover:bg-rose-500/10 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Reset Scores
                  </button>
                </div>

                <GameHistory
                  history={history}
                  compact
                  onRequestClear={() => setConfirmAction('history')}
                />
              </div>
            </div>
          </div>
        )}

        {view === 'history' && (
          <div className="max-w-4xl mx-auto space-y-6 py-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-3xl font-extrabold text-slate-950 dark:text-white">
                  Stats &amp; Match History
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  All lifetime wins, streaks, and recent board outcomes stored locally.
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setConfirmAction('scores')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 border border-rose-500/25 hover:bg-rose-500/10 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Reset Scores
                </button>
              </div>
            </div>

            <ScoreBoard
              scores={scores}
              playerXName={playerXName}
              playerOName={playerOName}
            />

            <GameHistory
              history={history}
              onRequestClear={() => setConfirmAction('history')}
              onStartPlay={() => {
                startFreshBoard(true);
                setView('play');
              }}
            />
          </div>
        )}

        {view === 'rules' && (
          <RulesView
            onStartPlay={() => {
              startFreshBoard(true);
              setView('play');
            }}
          />
        )}
      </main>

      {/* Modals & Effects */}
      <Confetti active={showConfetti} />

      <GameResult
        isOpen={showResultModal}
        winnerResult={winnerResult}
        isDraw={isDraw}
        playerXName={playerXName}
        playerOName={playerOName}
        seriesFormat={preferences.seriesFormat}
        seriesProgress={seriesProgress}
        onPlayNext={handlePlayNextRound}
        onChangeMode={() => {
          setShowResultModal(false);
          setShowSettingsModal(true);
        }}
        onBackHome={() => {
          setShowResultModal(false);
          setView('home');
        }}
        onDismiss={() => setShowResultModal(false)}
      />

      <GameSettings
        isOpen={showSettingsModal}
        preferences={preferences}
        onClose={() => setShowSettingsModal(false)}
        onApplySettings={handleApplySettings}
      />

      <ConfirmDialog
        isOpen={confirmAction !== null}
        title={confirmAction === 'scores' ? 'Reset All Scores?' : 'Clear Match History?'}
        message={
          confirmAction === 'scores'
            ? 'This will reset Player X wins, Player O wins, draws, total games, and winning streaks back to zero.'
            : 'This will permanently remove all recorded rounds from your browser history.'
        }
        confirmLabel={confirmAction === 'scores' ? 'Reset Scores' : 'Clear History'}
        onConfirm={handleConfirmReset}
        onCancel={() => setConfirmAction(null)}
      />
    </div>
  );
}
