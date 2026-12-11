import React from 'react';
import { BookOpen, Cpu, Keyboard, Play, Trophy } from 'lucide-react';

interface RulesViewProps {
  onStartPlay: () => void;
}

export const RulesView: React.FC<RulesViewProps> = ({ onStartPlay }) => {
  return (
    <div className="max-w-4xl mx-auto py-8 sm:py-10 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            Rules &amp; Game Guide
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            Everything you need to master Tic Tac Toe Ultimate, from basic rules to AI
            difficulty tiers and keyboard shortcuts.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartPlay}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-sky-500 to-purple-600 hover:from-sky-400 hover:to-purple-500 transition-all whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <Play className="w-4 h-4 fill-current" />
          Open Game Arena
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/65 p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-500">
            <BookOpen className="w-5 h-5" />
          </div>
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            Core Objective
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Two players alternate placing X and O marks on a 3×3 grid. X always moves
            first. The first player to align three matching marks horizontally, vertically,
            or diagonally wins the round. If all 9 cells fill without a winner, the round
            is a draw.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/65 p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-500">
            <Cpu className="w-5 h-5" />
          </div>
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            AI Difficulty Levels
          </h2>
          <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-2 leading-relaxed">
            <li>
              <strong className="text-slate-900 dark:text-slate-200">Easy:</strong> Selects
              random valid squares—ideal for relaxed warmups.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-slate-200">Medium:</strong> Mixes
              tactical wins and blocks with occasional openings.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-slate-200">Hard:</strong> Uses
              depth-weighted Minimax with alpha-beta pruning for optimal play.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/65 p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-500">
            <Trophy className="w-5 h-5" />
          </div>
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            Series Formats
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Switch between Single Game, Best of 3 (first to 2 wins), and Best of 5 (first
            to 3 wins) in Match Settings. Drawn rounds do not award series points, so the
            series continues until a player reaches the target score.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/65 p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-500">
            <Keyboard className="w-5 h-5" />
          </div>
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            Keyboard Accessibility
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Press keys <span className="font-mono">1</span> through{' '}
            <span className="font-mono">9</span> to place your mark directly (1 = top-left,
            9 = bottom-right), or navigate cells with arrow keys and press{' '}
            <span className="font-mono">Enter</span> or{' '}
            <span className="font-mono">Space</span>.
          </p>
        </div>
      </div>
    </div>
  );
};
