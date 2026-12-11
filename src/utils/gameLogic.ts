import { BoardState, PlayerSymbol, WinnerResult } from '../types/game';

/**
 * All 8 possible winning combinations on a 3x3 Tic Tac Toe board:
 * 3 rows, 3 columns, and 2 diagonals.
 */
export const WINNING_COMBINATIONS: ReadonlyArray<[number, number, number]> = [
  [0, 1, 2], // Top row
  [3, 4, 5], // Middle row
  [6, 7, 8], // Bottom row
  [0, 3, 6], // Left column
  [1, 4, 7], // Middle column
  [2, 5, 8], // Right column
  [0, 4, 8], // Main diagonal
  [2, 4, 6], // Anti-diagonal
];

export function createEmptyBoard(): BoardState {
  return Array<null>(9).fill(null);
}

/**
 * Checks all 8 winning lines and returns the winning symbol and indices,
 * or null if there is no winner yet.
 */
export function checkWinner(board: BoardState): WinnerResult | null {
  for (const line of WINNING_COMBINATIONS) {
    const [a, b, c] = line;
    const first = board[a];
    if (first && first === board[b] && first === board[c]) {
      return {
        winner: first,
        line: [a, b, c],
      };
    }
  }
  return null;
}

/**
 * Returns true if all 9 squares are filled and no player has won.
 */
export function checkDraw(board: BoardState): boolean {
  if (checkWinner(board) !== null) {
    return false;
  }
  return board.every((cell) => cell !== null);
}

/**
 * Returns an array of board indices (0-8) that are currently empty.
 */
export function getAvailableMoves(board: BoardState): number[] {
  const moves: number[] = [];
  for (let i = 0; i < board.length; i += 1) {
    if (board[i] === null) {
      moves.push(i);
    }
  }
  return moves;
}

export interface CellClickOutcome {
  nextBoard: BoardState;
  nextPlayer: PlayerSymbol;
  winnerResult: WinnerResult | null;
  isDraw: boolean;
}

/**
 * Pure move validator & state transition helper.
 * Returns null if the move is invalid (out of bounds, occupied cell, or game already finished).
 */
export function handleCellClick(
  board: BoardState,
  index: number,
  currentPlayer: PlayerSymbol
): CellClickOutcome | null {
  if (index < 0 || index >= 9) {
    return null;
  }
  if (board[index] !== null) {
    return null;
  }
  if (checkWinner(board) !== null || checkDraw(board)) {
    return null;
  }

  const nextBoard = [...board];
  nextBoard[index] = currentPlayer;

  const winnerResult = checkWinner(nextBoard);
  const isDraw = winnerResult === null && checkDraw(nextBoard);
  const nextPlayer: PlayerSymbol = currentPlayer === 'X' ? 'O' : 'X';

  return {
    nextBoard,
    nextPlayer,
    winnerResult,
    isDraw,
  };
}

/**
 * Returns a fresh board and starting turn ('X').
 */
export function resetGame(): { board: BoardState; currentPlayer: PlayerSymbol } {
  return {
    board: createEmptyBoard(),
    currentPlayer: 'X',
  };
}
