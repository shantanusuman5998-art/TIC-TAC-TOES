import React, { useEffect } from 'react';
import { Award, Handshake, Home, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { PlayerSymbol, SeriesFormat, SeriesProgress, WinnerResult } from '../types/game';

interface GameResultProps {
  isOpen: boolean;
  winnerResult: WinnerResult | null;
  isDraw: boolean;
  playerXName: string;
  playerOName: string;
  seriesFormat: SeriesFormat;
  seriesProgress: SeriesProgress;
  onPlayNext: () => void;
  onChangeMode: () => void;
  onBackHome: () => void;
  onDismiss: () => void;
}

export const GameResult: React.FC<GameResultProps> = ({
  isOpen,
  winnerResult,
  isDraw,
  playerXName,
  playerOName,
  seriesFormat,
  seriesProgress,
  onPlayNext,
  onChangeMode,
  onBackHome,
  onDismiss,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onDismiss();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onDismiss]);

  if (!isOpen || (!winnerResult && !isDraw)) return null;

  const roundWinnerSymbol: PlayerSymbol | null = winnerResult?.winner ?? null;
  const roundWinnerName =
    roundWinnerSymbol === 'X'
      ? playerXName
      : roundWinnerSymbol === 'O'
        ? playerOName
        : null;

  const isSeriesComplete =
    seriesFormat === 1 || seriesProgress.seriesWinner !== null;

  const seriesWinnerName =
    seriesProgress.seriesWinner === 'X'
      ? playerXName
      : seriesProgress.seriesWinner === 'O'
        ? playerOName
        : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm animate-pop-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="game-result-title"
    >
      <div className="relative w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-2xl text-center space-y-5">
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Inspect finished board"
          className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Outcome Icon */}
        <div className="mx-auto w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br from-sky-500/15 to-purple-500/15 border border-sky-500/30">
          {roundWinnerSymbol ? (
            <Award
              className={`w-8 h-8 ${
                roundWinnerSymbol === 'X' ? 'text-sky-500' : 'text-purple-500'
              }`}
            />
          ) : (
            <Handshake className="w-8 h-8 text-slate-500 dark:text-slate-300" />
          )}
        </div>

        {/* Title & Subtitle */}
        <div className="space-y-2">
          <h2
            id="game-result-title"
            className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white"
          >
            {seriesProgress.seriesWinner
              ? `${seriesWinnerName} Wins the Series`
              : roundWinnerName
                ? `${roundWinnerName} Wins!`
                : "It's a Draw"}
          </h2>

          <p className="text-sm text-slate-600 dark:text-slate-400">
            {seriesFormat > 1 ? (
              seriesProgress.seriesWinner ? (
                <>
                  Final Best-of-{seriesFormat} Score: {playerXName}{' '}
                  <span className="font-mono font-bold">{seriesProgress.xScore}</span> –{' '}
                  <span className="font-mono font-bold">{seriesProgress.oScore}</span>{' '}
                  {playerOName}
                </>
              ) : (
                <>
                  Round {seriesProgress.round} complete · Series Score:{' '}
                  <span className="font-mono font-semibold">
                    {seriesProgress.xScore}–{seriesProgress.oScore}
                  </span>
                </>
              )
            ) : roundWinnerSymbol ? (
              `Symbol ${roundWinnerSymbol} completed three in a row.`
            ) : (
              'Every square is filled with no winning line.'
            )}
          </p>
        </div>

        {/* Actions */}
        <div className="space-y-2.5 pt-2">
          <button
            type="button"
            onClick={onPlayNext}
            className="w-full py-3 px-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-sky-500 to-purple-600 hover:from-sky-400 hover:to-purple-500 transition-all shadow-md shadow-sky-500/20 flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            {isSeriesComplete ? 'Play Again' : 'Next Round'}
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onChangeMode}
              className="py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-1.5"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Change Mode
            </button>

            <button
              type="button"
              onClick={onBackHome}
              className="py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-1.5"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
