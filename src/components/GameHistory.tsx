import React from 'react';
import { Clock, Play, Trash2 } from 'lucide-react';
import { GameHistoryEntry } from '../types/game';

interface GameHistoryProps {
  history: GameHistoryEntry[];
  compact?: boolean;
  onRequestClear: () => void;
  onStartPlay?: () => void;
}

export const GameHistory: React.FC<GameHistoryProps> = ({
  history,
  compact = false,
  onRequestClear,
  onStartPlay,
}) => {
  const displayed = compact ? history.slice(0, 5) : history;

  const formatTime = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  return (
    <section
      aria-label="Game History"
      className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/65 backdrop-blur-xl p-5 sm:p-6 shadow-xl shadow-slate-900/5 dark:shadow-black/40 space-y-4"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white flex items-center gap-2">
          <Clock className="w-4 h-4 text-purple-500" />
          Match History
        </h2>

        {history.length > 0 && (
          <button
            type="button"
            onClick={onRequestClear}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline whitespace-nowrap shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear History
          </button>
        )}
      </div>

      {displayed.length === 0 ? (
        <div className="py-8 text-center space-y-3">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No completed rounds yet. Finish a round to record its board and result here.
          </p>
          {onStartPlay && (
            <button
              type="button"
              onClick={onStartPlay}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-sky-500 to-purple-600 hover:from-sky-400 hover:to-purple-500 transition-all"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Play First Match
            </button>
          )}
        </div>
      ) : (
        <div className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
          {displayed.map((entry) => (
            <div
              key={entry.id}
              className="py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                {/* Mini 3x3 Board Snapshot */}
                <div
                  aria-hidden="true"
                  className="grid grid-cols-3 gap-0.5 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0"
                >
                  {entry.board.map((cell, idx) => {
                    const inLine = entry.winningLine?.includes(idx) ?? false;
                    return (
                      <span
                        key={idx}
                        className={`w-3.5 h-3.5 rounded-[3px] flex items-center justify-center text-[9px] font-bold leading-none ${
                          inLine
                            ? cell === 'X'
                              ? 'bg-sky-500/25 text-sky-500'
                              : 'bg-purple-500/25 text-purple-400'
                            : 'bg-white/70 dark:bg-slate-900/70'
                        } ${
                          cell === 'X'
                            ? 'text-sky-500'
                            : cell === 'O'
                              ? 'text-purple-500'
                              : 'text-transparent'
                        }`}
                      >
                        {cell ?? '.'}
                      </span>
                    );
                  })}
                </div>

                <div className="min-w-0 space-y-0.5">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                    {entry.winner === 'draw'
                      ? `Draw · ${entry.playerXName} vs ${entry.playerOName}`
                      : `${entry.winnerName} (${entry.winner}) Won`}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {entry.mode === 'ai'
                      ? `vs Computer (${entry.difficulty ?? 'medium'})`
                      : 'Player vs Player'}{' '}
                    · {entry.movesCount} moves · {formatTime(entry.timestamp)}
                  </p>
                </div>
              </div>

              <span
                className={`text-xs font-mono font-bold shrink-0 ${
                  entry.winner === 'X'
                    ? 'text-sky-600 dark:text-sky-400'
                    : entry.winner === 'O'
                      ? 'text-purple-600 dark:text-purple-400'
                      : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {entry.winner === 'draw' ? 'DRAW' : `${entry.winner} WIN`}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
