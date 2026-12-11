import React from 'react';
import { Flame, Handshake, Hash, Trophy } from 'lucide-react';
import { ScoreStats } from '../types/game';

interface ScoreBoardProps {
  scores: ScoreStats;
  playerXName: string;
  playerOName: string;
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({
  scores,
  playerXName,
  playerOName,
}) => {
  return (
    <section
      aria-label="Scoreboard"
      className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/65 backdrop-blur-xl p-5 sm:p-6 shadow-xl shadow-slate-900/5 dark:shadow-black/40 space-y-5"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white flex items-center gap-2">
          <Trophy className="w-4 h-4 text-sky-500" />
          Scoreboard
        </h2>
        <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
          {scores.totalGames} {scores.totalGames === 1 ? 'Game' : 'Games'}
        </span>
      </div>

      {/* X Wins, Draws, O Wins */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-2xl border border-sky-500/25 bg-sky-500/5 dark:bg-sky-500/10 p-3.5 text-center">
          <p className="text-xs font-semibold text-sky-700 dark:text-sky-300 truncate">
            {playerXName} (X)
          </p>
          <p className="font-mono text-2xl sm:text-3xl font-bold text-sky-600 dark:text-sky-400 mt-1">
            {scores.xWins}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-slate-100/80 dark:bg-slate-800/50 p-3.5 text-center">
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 flex items-center justify-center gap-1">
            <Handshake className="w-3.5 h-3.5" />
            Draws
          </p>
          <p className="font-mono text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            {scores.draws}
          </p>
        </div>

        <div className="rounded-2xl border border-purple-500/25 bg-purple-500/5 dark:bg-purple-500/10 p-3.5 text-center">
          <p className="text-xs font-semibold text-purple-700 dark:text-purple-300 truncate">
            {playerOName} (O)
          </p>
          <p className="font-mono text-2xl sm:text-3xl font-bold text-purple-600 dark:text-purple-400 mt-1">
            {scores.oWins}
          </p>
        </div>
      </div>

      {/* Total Games & Winning Streak */}
      <div className="grid grid-cols-2 gap-3 pt-1">
        <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 px-4 py-3 flex items-center justify-between">
          <span className="text-xs font-medium text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
            <Hash className="w-3.5 h-3.5 text-slate-400" />
            Total Played
          </span>
          <span className="font-mono text-sm font-bold text-slate-950 dark:text-white">
            {scores.totalGames}
          </span>
        </div>

        <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 px-4 py-3 flex items-center justify-between">
          <span className="text-xs font-medium text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            Win Streak
          </span>
          <span className="font-mono text-sm font-bold text-slate-950 dark:text-white">
            {scores.currentStreak}
            {scores.streakHolder ? ` (${scores.streakHolder})` : ''}
          </span>
        </div>
      </div>
    </section>
  );
};
