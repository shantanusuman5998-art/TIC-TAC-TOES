import React, { useEffect, useRef } from 'react';
import {
  BoardState,
  PlayerSymbol,
  SeriesFormat,
  SeriesProgress,
  WinnerResult,
} from '../types/game';
import { Square } from './Square';

interface GameBoardProps {
  board: BoardState;
  currentPlayer: PlayerSymbol;
  currentPlayerName: string;
  winnerResult: WinnerResult | null;
  isDraw: boolean;
  isAiThinking: boolean;
  seriesFormat: SeriesFormat;
  seriesProgress: SeriesProgress;
  playerXName: string;
  playerOName: string;
  onCellClick: (index: number) => void;
}

/**
 * Maps each of the 8 winning lines to normalized SVG coordinates (0-300 viewBox)
 * for drawing a crisp strike-through line across winning squares.
 */
function getStrikeLineCoords(line: [number, number, number]): {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
} {
  const centers = [50, 150, 250];
  const startRow = Math.floor(line[0] / 3);
  const startCol = line[0] % 3;
  const endRow = Math.floor(line[2] / 3);
  const endCol = line[2] % 3;

  return {
    x1: centers[startCol],
    y1: centers[startRow],
    x2: centers[endCol],
    y2: centers[endRow],
  };
}

export const GameBoard: React.FC<GameBoardProps> = ({
  board,
  currentPlayer,
  currentPlayerName,
  winnerResult,
  isDraw,
  isAiThinking,
  seriesFormat,
  seriesProgress,
  playerXName,
  playerOName,
  onCellClick,
}) => {
  const squareRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const isGameOver = winnerResult !== null || isDraw;
  const isBoardLocked = isGameOver || isAiThinking;

  const handleArrowNavigate = (index: number, key: string) => {
    const row = Math.floor(index / 3);
    const col = index % 3;
    let nextRow = row;
    let nextCol = col;

    if (key === 'ArrowUp') nextRow = (row + 2) % 3;
    if (key === 'ArrowDown') nextRow = (row + 1) % 3;
    if (key === 'ArrowLeft') nextCol = (col + 2) % 3;
    if (key === 'ArrowRight') nextCol = (col + 1) % 3;

    const nextIndex = nextRow * 3 + nextCol;
    squareRefs.current[nextIndex]?.focus();
  };

  // Number keys 1-9 shortcut support when no modal or input is focused
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key >= '1' && e.key <= '9' && !isBoardLocked) {
        const idx = Number(e.key) - 1;
        if (board[idx] === null) {
          onCellClick(idx);
        }
      }
    };

    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [board, isBoardLocked, onCellClick]);

  const strikeCoords = winnerResult ? getStrikeLineCoords(winnerResult.line) : null;

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/65 backdrop-blur-xl p-5 sm:p-7 shadow-xl shadow-slate-900/5 dark:shadow-black/40 space-y-5">
      {/* Series Header when Best-of-3 or Best-of-5 is active */}
      {seriesFormat > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200/80 dark:border-slate-800/80 text-xs">
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            Best of {seriesFormat} · Round {seriesProgress.round}
          </span>
          <div className="flex items-center gap-3 font-mono text-slate-600 dark:text-slate-400">
            <span className="text-sky-600 dark:text-sky-400 font-semibold">
              {playerXName} (X): {seriesProgress.xScore}
            </span>
            <span aria-hidden="true">/</span>
            <span className="text-purple-600 dark:text-purple-400 font-semibold">
              {playerOName} (O): {seriesProgress.oScore}
            </span>
          </div>
        </div>
      )}

      {/* Turn / Outcome Banner */}
      <div className="flex items-center justify-between gap-4">
        {winnerResult ? (
          <div className="flex items-center gap-2.5">
            <span
              className={`font-display text-lg sm:text-xl font-bold ${
                winnerResult.winner === 'X'
                  ? 'text-sky-600 dark:text-sky-400'
                  : 'text-purple-600 dark:text-purple-400'
              }`}
            >
              {winnerResult.winner === 'X' ? playerXName : playerOName} ({winnerResult.winner}) Wins
            </span>
          </div>
        ) : isDraw ? (
          <span className="font-display text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-200">
            Round Ended in a Draw
          </span>
        ) : (
          <div className="flex items-center gap-2.5">
            <span
              className={`inline-flex items-center justify-center w-7 h-7 rounded-lg font-display font-bold text-sm text-white ${
                currentPlayer === 'X' ? 'bg-sky-500' : 'bg-purple-600'
              }`}
            >
              {currentPlayer}
            </span>
            <div>
              <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-tight">
                {isAiThinking ? `${currentPlayerName} is thinking...` : `${currentPlayerName}'s Turn`}
              </p>
            </div>
          </div>
        )}

        <span className="text-xs font-mono text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
          Keys 1–9
        </span>
      </div>

      {/* 3x3 Interactive Grid */}
      <div className="relative max-w-[360px] w-full mx-auto">
        <div
          role="grid"
          aria-label="Tic Tac Toe 3 by 3 board"
          className="grid grid-cols-3 gap-3 sm:gap-3.5"
        >
          {board.map((cell, index) => {
            const isWinningCell = winnerResult ? winnerResult.line.includes(index) : false;
            return (
              <Square
                key={index}
                index={index}
                value={cell}
                currentPlayer={currentPlayer}
                isWinningCell={isWinningCell}
                isDisabled={isBoardLocked}
                onSelect={onCellClick}
                onArrowNavigate={handleArrowNavigate}
                buttonRef={(el) => {
                  squareRefs.current[index] = el;
                }}
              />
            );
          })}
        </div>

        {/* Animated Strike-through Line Overlay */}
        {strikeCoords && winnerResult && (
          <svg
            viewBox="0 0 300 300"
            className="pointer-events-none absolute inset-0 w-full h-full"
            aria-hidden="true"
          >
            <line
              x1={strikeCoords.x1}
              y1={strikeCoords.y1}
              x2={strikeCoords.x2}
              y2={strikeCoords.y2}
              stroke={winnerResult.winner === 'X' ? '#38BDF8' : '#A855F7'}
              strokeWidth="8"
              strokeLinecap="round"
              className="opacity-85 animate-draw-stroke"
            />
          </svg>
        )}
      </div>
    </div>
  );
};
