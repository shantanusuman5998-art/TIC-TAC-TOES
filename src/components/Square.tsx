import React from 'react';
import { CellValue, PlayerSymbol } from '../types/game';

interface SquareProps {
  index: number;
  value: CellValue;
  currentPlayer: PlayerSymbol;
  isWinningCell: boolean;
  isDisabled: boolean;
  onSelect: (index: number) => void;
  onArrowNavigate: (index: number, key: string) => void;
  buttonRef: (el: HTMLButtonElement | null) => void;
}

export const Square: React.FC<SquareProps> = ({
  index,
  value,
  currentPlayer,
  isWinningCell,
  isDisabled,
  onSelect,
  onArrowNavigate,
  buttonRef,
}) => {
  const row = Math.floor(index / 3) + 1;
  const col = (index % 3) + 1;

  const ariaLabel = value
    ? `Row ${row}, Column ${col}, ${value}`
    : `Row ${row}, Column ${col}, empty`;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (
      e.key === 'ArrowUp' ||
      e.key === 'ArrowDown' ||
      e.key === 'ArrowLeft' ||
      e.key === 'ArrowRight'
    ) {
      e.preventDefault();
      onArrowNavigate(index, e.key);
    }
  };

  const winningStyle = isWinningCell
    ? value === 'X'
      ? 'bg-sky-500/15 dark:bg-sky-500/20 border-sky-500 dark:border-sky-400 shadow-lg shadow-sky-500/20 animate-win-cell'
      : 'bg-purple-500/15 dark:bg-purple-500/20 border-purple-500 dark:border-purple-400 shadow-lg shadow-purple-500/20 animate-win-cell'
    : 'bg-white/90 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700/80 hover:border-sky-400/70 dark:hover:border-sky-500/60';

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={() => onSelect(index)}
      onKeyDown={handleKeyDown}
      disabled={isDisabled || value !== null}
      aria-label={ariaLabel}
      className={`group relative aspect-square w-full min-h-[84px] sm:min-h-[104px] rounded-2xl border flex items-center justify-center transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 ${winningStyle} ${
        !isDisabled && value === null
          ? 'cursor-pointer active:scale-[0.96] hover:bg-slate-50 dark:hover:bg-slate-800'
          : 'cursor-default'
      }`}
    >
      {/* Placed X */}
      {value === 'X' && (
        <svg
          viewBox="0 0 64 64"
          className="w-11 h-11 sm:w-14 sm:h-14 drop-shadow-[0_0_10px_rgba(56,189,248,0.4)]"
          aria-hidden="true"
        >
          <line
            x1="15"
            y1="15"
            x2="49"
            y2="49"
            className="stroke-sky-500 dark:stroke-sky-400 animate-draw-stroke"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <line
            x1="49"
            y1="15"
            x2="15"
            y2="49"
            className="stroke-sky-500 dark:stroke-sky-400 animate-draw-stroke"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>
      )}

      {/* Placed O */}
      {value === 'O' && (
        <svg
          viewBox="0 0 64 64"
          className="w-11 h-11 sm:w-14 sm:h-14 drop-shadow-[0_0_10px_rgba(168,85,247,0.4)]"
          aria-hidden="true"
        >
          <circle
            cx="32"
            cy="32"
            r="18"
            fill="none"
            className="stroke-purple-600 dark:stroke-purple-400 animate-draw-stroke"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>
      )}

      {/* Subtle hover ghost preview on empty playable squares */}
      {value === null && !isDisabled && (
        <span
          aria-hidden="true"
          className="opacity-0 group-hover:opacity-25 transition-opacity duration-150 pointer-events-none"
        >
          {currentPlayer === 'X' ? (
            <svg viewBox="0 0 64 64" className="w-10 h-10 sm:w-12 sm:h-12">
              <line
                x1="16"
                y1="16"
                x2="48"
                y2="48"
                className="stroke-sky-500"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <line
                x1="48"
                y1="16"
                x2="16"
                y2="48"
                className="stroke-sky-500"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 64 64" className="w-10 h-10 sm:w-12 sm:h-12">
              <circle
                cx="32"
                cy="32"
                r="17"
                fill="none"
                className="stroke-purple-500"
                strokeWidth="6"
              />
            </svg>
          )}
        </span>
      )}
    </button>
  );
};
