import { BoardState, Difficulty, PlayerSymbol } from '../types/game';
import { checkDraw, checkWinner, getAvailableMoves } from './gameLogic';

/**
 * Minimax algorithm with alpha-beta pruning and depth weighting.
 * Prefers faster wins (higher score at shallower depth) and slower losses.
 */
export function minimax(
  board: BoardState,
  depth: number,
  isMaximizing: boolean,
  aiSymbol: PlayerSymbol,
  humanSymbol: PlayerSymbol,
  alpha = -Infinity,
  beta = Infinity
): number {
  const winnerResult = checkWinner(board);
  if (winnerResult !== null) {
    return winnerResult.winner === aiSymbol ? 10 - depth : depth - 10;
  }

  if (checkDraw(board)) {
    return 0;
  }

  const availableMoves = getAvailableMoves(board);

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (const move of availableMoves) {
      board[move] = aiSymbol;
      const score = minimax(board, depth + 1, false, aiSymbol, humanSymbol, alpha, beta);
      board[move] = null;
      if (score > bestScore) {
        bestScore = score;
      }
      if (bestScore > alpha) {
        alpha = bestScore;
      }
      if (beta <= alpha) {
        break;
      }
    }
    return bestScore;
  }

  let bestScore = Infinity;
  for (const move of availableMoves) {
    board[move] = humanSymbol;
    const score = minimax(board, depth + 1, true, aiSymbol, humanSymbol, alpha, beta);
    board[move] = null;
    if (score < bestScore) {
      bestScore = score;
    }
    if (bestScore < beta) {
      beta = bestScore;
    }
    if (beta <= alpha) {
      break;
    }
  }
  return bestScore;
}

/**
 * Finds an immediate winning move for `symbol` if one exists.
 */
function findImmediateWinningMove(board: BoardState, symbol: PlayerSymbol): number | null {
  const availableMoves = getAvailableMoves(board);
  for (const move of availableMoves) {
    board[move] = symbol;
    const win = checkWinner(board);
    board[move] = null;
    if (win?.winner === symbol) {
      return move;
    }
  }
  return null;
}

/**
 * Calculates the AI opponent's next move based on difficulty level:
 * - easy: random legal move
 * - medium: mix of tactical wins/blocks and random moves
 * - hard: optimal Minimax decision (with randomized tie-breaking among equally optimal moves)
 */
export function calculateBestMove(
  board: BoardState,
  difficulty: Difficulty,
  aiSymbol: PlayerSymbol
): number | null {
  const availableMoves = getAvailableMoves(board);
  if (availableMoves.length === 0) {
    return null;
  }

  const humanSymbol: PlayerSymbol = aiSymbol === 'X' ? 'O' : 'X';

  // Easy: Pure random valid move
  if (difficulty === 'easy') {
    return availableMoves[Math.floor(Math.random() * availableMoves.length)];
  }

  // Medium: Always take an immediate win, usually block an immediate threat, otherwise mix strategy & randomness
  if (difficulty === 'medium') {
    const winningMove = findImmediateWinningMove([...board], aiSymbol);
    if (winningMove !== null) {
      return winningMove;
    }

    if (Math.random() < 0.7) {
      const blockingMove = findImmediateWinningMove([...board], humanSymbol);
      if (blockingMove !== null) {
        return blockingMove;
      }
    }

    if (Math.random() < 0.45) {
      return availableMoves[Math.floor(Math.random() * availableMoves.length)];
    }
    // Fall through to optimal move for the remaining cases
  }

  // Hard (or strategic branch of Medium): Full Minimax evaluation
  // Fast opening shortcut on completely empty board to keep first-move instant & varied
  if (availableMoves.length === 9) {
    const openings = [0, 2, 4, 6, 8];
    return openings[Math.floor(Math.random() * openings.length)];
  }

  const workingBoard = [...board];
  let bestScore = -Infinity;
  let bestMoves: number[] = [];

  for (const move of availableMoves) {
    workingBoard[move] = aiSymbol;
    const score = minimax(workingBoard, 0, false, aiSymbol, humanSymbol);
    workingBoard[move] = null;

    if (score > bestScore) {
      bestScore = score;
      bestMoves = [move];
    } else if (score === bestScore) {
      bestMoves.push(move);
    }
  }

  return bestMoves[Math.floor(Math.random() * bestMoves.length)];
}
