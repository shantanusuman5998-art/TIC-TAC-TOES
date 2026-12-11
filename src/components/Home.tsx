import React from 'react';
import {
  Bot,
  ChevronRight,
  Cpu,
  Moon,
  Play,
  Sun,
  Trophy,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  AppView,
  Difficulty,
  GameMode,
  GamePreferences,
  PlayerSymbol,
  ScoreStats,
} from '../types/game';

interface HomeProps {
  preferences: GamePreferences;
  scores: ScoreStats;
  onStartMode: (
    mode: GameMode,
    options?: { difficulty?: Difficulty; humanSymbol?: PlayerSymbol }
  ) => void;
  onNavigate: (view: AppView) => void;
  onToggleTheme: () => void;
  onToggleSound: () => void;
  onUpdatePreferences: (partial: Partial<GamePreferences>) => void;
}

export const Home: React.FC<HomeProps> = ({
  preferences,
  scores,
  onStartMode,
  onNavigate,
  onToggleTheme,
  onToggleSound,
  onUpdatePreferences,
}) => {
  const previewBoard: Array<'X' | 'O' | null> = ['X', 'O', 'X', null, 'X', 'O', 'O', null, 'X'];

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="flex items-center gap-3 text-xs font-medium text-slate-600 dark:text-slate-400">
              <span>Player vs Player</span>
              <span aria-hidden="true">·</span>
              <span>Minimax AI</span>
              <span aria-hidden="true">·</span>
              <span>Best of 3 &amp; 5</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.08] [text-wrap:balance]">
              Precision strategy on a{' '}
              <span className="bg-gradient-to-r from-sky-500 to-purple-500 bg-clip-text text-transparent">
                neon-lit grid.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              Challenge a friend on the same screen or test your instincts against an
              adaptive AI powered by the Minimax algorithm. Track streaks, customize
              series rules, and review every finished match.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onStartMode(preferences.mode)}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-sky-500 to-purple-600 hover:from-sky-400 hover:to-purple-500 shadow-lg shadow-sky-500/20 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Play className="w-4 h-4 fill-current" />
                Play Now
              </button>

              <button
                type="button"
                onClick={() => onNavigate('rules')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                How to Play
              </button>

              <div className="flex items-center gap-2 sm:ml-2">
                <button
                  type="button"
                  onClick={onToggleSound}
                  aria-label={preferences.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
                  className="inline-flex items-center gap-2 px-3.5 py-3.5 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 hover:border-sky-500/40 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  {preferences.soundEnabled ? (
                    <Volume2 className="w-4 h-4 text-sky-500" />
                  ) : (
                    <VolumeX className="w-4 h-4 text-slate-400" />
                  )}
                  <span>{preferences.soundEnabled ? 'Sound On' : 'Muted'}</span>
                </button>

                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={
                    preferences.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
                  }
                  className="inline-flex items-center gap-2 px-3.5 py-3.5 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 hover:border-purple-500/40 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
                >
                  {preferences.theme === 'dark' ? (
                    <Sun className="w-4 h-4 text-amber-400" />
                  ) : (
                    <Moon className="w-4 h-4 text-purple-600" />
                  )}
                  <span>{preferences.theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Visual Anchor: Glassmorphism Interactive Board Preview */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/80 dark:bg-slate-900/65 backdrop-blur-xl p-6 sm:p-8 flex flex-col justify-between shadow-xl shadow-slate-900/5 dark:shadow-black/40">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pb-4 border-b border-slate-200/70 dark:border-slate-800/70">
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  Diagonal Victory Preview
                </span>
                <span className="font-mono">3 × 3 Grid</span>
              </div>

              <div className="my-6 grid grid-cols-3 gap-3 max-w-[260px] w-full mx-auto">
                {previewBoard.map((cell, idx) => {
                  const isWinCell = idx === 0 || idx === 4 || idx === 8;
                  return (
                    <div
                      key={idx}
                      className={`aspect-square rounded-xl flex items-center justify-center border transition-transform duration-200 ${
                        isWinCell
                          ? 'bg-sky-500/15 border-sky-400/60 shadow-sm shadow-sky-500/20'
                          : 'bg-slate-100/80 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/70'
                      }`}
                    >
                      {cell === 'X' && (
                        <svg viewBox="0 0 64 64" className="w-9 h-9" aria-hidden="true">
                          <line
                            x1="16"
                            y1="16"
                            x2="48"
                            y2="48"
                            stroke="#38BDF8"
                            strokeWidth="7"
                            strokeLinecap="round"
                          />
                          <line
                            x1="48"
                            y1="16"
                            x2="16"
                            y2="48"
                            stroke="#38BDF8"
                            strokeWidth="7"
                            strokeLinecap="round"
                          />
                        </svg>
                      )}
                      {cell === 'O' && (
                        <svg viewBox="0 0 64 64" className="w-9 h-9" aria-hidden="true">
                          <circle
                            cx="32"
                            cy="32"
                            r="17"
                            fill="none"
                            stroke="#A855F7"
                            strokeWidth="7"
                          />
                        </svg>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 pt-4 border-t border-slate-200/70 dark:border-slate-800/70">
                <span>X Wins Diagonal</span>
                <button
                  type="button"
                  onClick={() => onStartMode('ai', { difficulty: 'hard' })}
                  className="inline-flex items-center gap-1 font-semibold text-sky-600 dark:text-sky-400 hover:underline whitespace-nowrap shrink-0"
                >
                  Try Hard AI <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Select Game Mode Section */}
      <section aria-labelledby="mode-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2
              id="mode-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white"
            >
              Select Game Mode
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1">
              Choose local head-to-head play or configure your AI opponent below.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Player vs Player */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 backdrop-blur-lg p-6 sm:p-7 flex flex-col justify-between space-y-6 hover:border-sky-500/50 transition-colors">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-500">
                <Users className="w-6 h-6" />
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                  Player vs Player
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Two players compete on the same device. Player 1 plays as neon blue X and
                  Player 2 plays as purple O with automatic turn switching.
                </p>
              </div>

              <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <span>Local Pass &amp; Play</span>
                <span aria-hidden="true">·</span>
                <span>Custom Names</span>
                <span aria-hidden="true">·</span>
                <span>Best-of-1 / 3 / 5</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onStartMode('pvp')}
              className="w-full py-3 px-4 rounded-xl text-sm font-semibold text-white bg-sky-600 hover:bg-sky-500 transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Users className="w-4 h-4" />
              Start 2-Player Match
            </button>
          </div>

          {/* Card 2: Player vs Computer */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 backdrop-blur-lg p-6 sm:p-7 flex flex-col justify-between space-y-6 hover:border-purple-500/50 transition-colors">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-500">
                <Bot className="w-6 h-6" />
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                  Player vs Computer
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Face an intelligent bot across three difficulty tiers—from casual random
                  moves to an unbeatable Minimax engine.
                </p>
              </div>

              {/* Quick Difficulty & Symbol Selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="space-y-1.5">
                  <span className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                    Difficulty
                  </span>
                  <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800/80">
                    {(['easy', 'medium', 'hard'] as Difficulty[]).map((level) => {
                      const active = preferences.difficulty === level;
                      return (
                        <button
                          key={level}
                          type="button"
                          onClick={() => onUpdatePreferences({ difficulty: level })}
                          className={`py-1.5 px-2 text-xs font-semibold rounded-md capitalize transition-colors whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-white dark:bg-slate-950 text-purple-600 dark:text-purple-400 shadow-sm'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {level}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                    Play As
                  </span>
                  <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800/80">
                    {(['X', 'O'] as PlayerSymbol[]).map((sym) => {
                      const active = preferences.humanSymbol === sym;
                      return (
                        <button
                          key={sym}
                          type="button"
                          onClick={() => onUpdatePreferences({ humanSymbol: sym })}
                          className={`py-1.5 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-white dark:bg-slate-950 text-sky-600 dark:text-sky-400 shadow-sm'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {sym === 'X' ? 'X (1st)' : 'O (2nd)'}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onStartMode('ai', {
                  difficulty: preferences.difficulty,
                  humanSymbol: preferences.humanSymbol,
                })
              }
              className="w-full py-3 px-4 rounded-xl text-sm font-semibold text-white bg-purple-600 hover:bg-purple-500 transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              <Cpu className="w-4 h-4" />
              Challenge Computer ({preferences.difficulty})
            </button>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Game Statistics Strip */}
      <section aria-labelledby="stats-heading" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2
            id="stats-heading"
            className="font-display text-xl font-bold text-slate-950 dark:text-white flex items-center gap-2"
          >
            <Trophy className="w-5 h-5 text-sky-500" />
            Your Lifetime Statistics
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('history')}
            className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline whitespace-nowrap shrink-0"
          >
            View Match History
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/75 dark:bg-slate-900/55 p-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Games Played
            </p>
            <p className="font-mono text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white mt-1">
              {scores.totalGames}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/75 dark:bg-slate-900/55 p-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Player X Wins
            </p>
            <p className="font-mono text-2xl sm:text-3xl font-bold text-sky-600 dark:text-sky-400 mt-1">
              {scores.xWins}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/75 dark:bg-slate-900/55 p-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Player O Wins
            </p>
            <p className="font-mono text-2xl sm:text-3xl font-bold text-purple-600 dark:text-purple-400 mt-1">
              {scores.oWins}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/75 dark:bg-slate-900/55 p-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Draws · Best Streak
            </p>
            <p className="font-mono text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white mt-1">
              {scores.draws}{' '}
              <span className="text-base font-normal text-slate-400">/ {scores.bestStreak}</span>
            </p>
          </div>
        </div>
      </section>

      {/* How to Play Section */}
      <section aria-labelledby="how-to-play-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2
              id="how-to-play-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white"
            >
              How to Play
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Simple rules, deep tactical patterns, and full keyboard or touch control.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/75 dark:bg-slate-900/55 p-6 space-y-2.5">
            <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
              01. Claim Three in a Row
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Players take turns placing X and O on empty squares. Align three matching
              symbols horizontally, vertically, or diagonally to win the round.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/75 dark:bg-slate-900/55 p-6 space-y-2.5">
            <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
              02. Series &amp; AI Tiers
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Play single rounds or Best-of-3 and Best-of-5 series. Easy AI plays casually,
              Medium blocks threats, and Hard uses optimal Minimax search.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/75 dark:bg-slate-900/55 p-6 space-y-2.5">
            <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
              03. Keyboard &amp; Touch Ready
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Tap any square on mobile, or use number keys <span className="font-mono">1–9</span>{' '}
              and arrow keys with <span className="font-mono">Enter</span> on desktop.
            </p>
          </div>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
        <p>© 2026 Tic Tac Toe Ultimate. Scores and preferences saved locally in your browser.</p>
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate('play')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Play Arena
          </button>
          <button
            type="button"
            onClick={() => onNavigate('rules')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Rules
          </button>
          <button
            type="button"
            onClick={() => onNavigate('history')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            History
          </button>
        </div>
      </footer>
    </div>
  );
};
