"use strict";

/*
  WEEK 5 / DAY 3 — TIC-TAC-TOE
  ============================================================
  OUR STRATEGY
  1. Store the board as an array containing nine values (null, "X", or "O").
  2. Use DOM event listeners to let the human click one of nine cells.
  3. After EVERY move, check the eight winning combinations using reduce().
  4. Easy AI chooses a random empty cell.
  5. Hard AI uses minimax: it looks ahead, blocks threats and takes wins.
  6. Re-render the DOM after each move; restart clears the board and timer.

  CHAPTER CONCEPTS
  - Array destructuring: [a, b, c] identifies positions in each win combo.
  - reduce(): checks the winning combinations and evaluates AI moves.
  - Arrow functions: short callbacks/functions throughout the exercise.
  - DOM manipulation: textContent, classList, and addEventListener.
*/

// All eight winning lines on a 3x3 board (3 rows, 3 columns, 2 diagonals).
const winCombos = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

const cells = [...document.querySelectorAll(".cell")];
const statusText = document.getElementById("status");
const turnIndicator = document.getElementById("turn-indicator");
const restartButton = document.getElementById("restart");
const symbolButtons = [...document.querySelectorAll("[data-symbol]")];
const difficultyButtons = [...document.querySelectorAll("[data-difficulty]")];

let board = Array(9).fill(null);
let humanSymbol = "X";
let computerSymbol = "O";
let difficulty = "easy";
let gameOver = false;
let computerThinking = false;
let computerTimer = null;
let winningLine = null;

// Why reduce()? It examines all 8 combinations and keeps the first winning line.
// Why [a, b, c]? Array destructuring names the 3 positions of each line.
const findWinningLine = (position) => winCombos.reduce((found, [a, b, c]) => {
  if (found !== null) return found;
  if (position[a] !== null && position[a] === position[b] && position[b] === position[c]) {
    return [a, b, c];
  }
  return null;
}, null);

// map + filter make a list of indexes that are still playable.
const emptyCells = (position) => position
  .map((value, index) => value === null ? index : null)
  .filter((index) => index !== null);

const isDraw = (position) => !findWinningLine(position) && emptyCells(position).length === 0;

// Put important squares first, so hard mode favors the center/corners in ties.
const priority = [4, 0, 2, 6, 8, 1, 3, 5, 7];
const orderedMoves = (position) => priority.filter((index) => position[index] === null);

/*
  MINIMAX (HARD MODE)
  A good AI move maximizes its score; a human move minimizes that score.
  - AI win: +10 minus depth (winning sooner is better)
  - Human win: -10 plus depth (losing later is less bad)
  - Draw: 0

  We temporarily put a symbol in the board, recursively score that future
  position, and UNDO the move. This is called backtracking.
*/
const minimax = (position, currentSymbol, depth) => {
  const line = findWinningLine(position);
  if (line) {
    return position[line[0]] === computerSymbol ? 10 - depth : depth - 10;
  }
  if (emptyCells(position).length === 0) return 0;

  const maximizing = currentSymbol === computerSymbol;
  const nextSymbol = maximizing ? humanSymbol : computerSymbol;
  const start = maximizing ? -Infinity : Infinity;

  // reduce() combines the scores of every possible next move into the best one.
  return orderedMoves(position).reduce((best, index) => {
    position[index] = currentSymbol;
    const score = minimax(position, nextSymbol, depth + 1);
    position[index] = null; // Undo before exploring the next possibility.
    return maximizing ? Math.max(best, score) : Math.min(best, score);
  }, start);
};

const chooseHardMove = () => {
  let bestMove = null;
  let bestScore = -Infinity;

  orderedMoves(board).forEach((index) => {
    board[index] = computerSymbol;
    const score = minimax(board, humanSymbol, 1);
    board[index] = null;
    if (score > bestScore) {
      bestScore = score;
      bestMove = index;
    }
  });
  return bestMove;
};

// Easy mode has no strategy: any free square has equal chance.
const chooseEasyMove = () => {
  const available = emptyCells(board);
  return available[Math.floor(Math.random() * available.length)] ?? null;
};

const render = () => {
  cells.forEach((cell, index) => {
    const symbol = board[index];
    cell.textContent = symbol ?? ""; // Safer than injecting HTML.
    cell.classList.toggle("x", symbol === "X");
    cell.classList.toggle("o", symbol === "O");
    cell.classList.toggle("winning", winningLine?.includes(index) ?? false);
    const row = Math.floor(index / 3) + 1;
    const col = index % 3 + 1;
    cell.setAttribute("aria-label", `Row ${row}, column ${col}, ${symbol ?? "empty"}`);
    cell.setAttribute("aria-disabled", String(symbol !== null || gameOver || computerThinking));
    cell.tabIndex = (symbol === null && !gameOver && !computerThinking) ? 0 : -1;
  });
};

const finishIfGameOver = () => {
  winningLine = findWinningLine(board);
  if (winningLine) {
    gameOver = true;
    const winner = board[winningLine[0]];
    statusText.textContent = winner === humanSymbol ? "You win! Great job." : "Computer wins. Try again!";
    turnIndicator.textContent = "GAME OVER";
    render();
    return true;
  }
  if (isDraw(board)) {
    gameOver = true;
    statusText.textContent = "It's a draw! Nobody wins this round.";
    turnIndicator.textContent = "DRAW";
    render();
    return true;
  }
  return false;
};

const computerMove = () => {
  computerTimer = null;
  if (gameOver) return;
  const index = difficulty === "hard" ? chooseHardMove() : chooseEasyMove();
  if (index === null) return;
  board[index] = computerSymbol;
  computerThinking = false;
  if (!finishIfGameOver()) {
    statusText.textContent = `Your turn — place ${humanSymbol}.`;
    turnIndicator.textContent = "YOU";
    render();
  }
};

const queueComputerMove = () => {
  computerThinking = true; // Stops the player clicking while the AI thinks.
  statusText.textContent = `Computer's turn — placing ${computerSymbol}…`;
  turnIndicator.textContent = "AI";
  render();
  computerTimer = setTimeout(computerMove, 280);
};

const humanMove = (index) => {
  // Guard clauses prevent overwriting squares or moving after the game ends.
  if (gameOver || computerThinking || board[index] !== null) return;
  board[index] = humanSymbol;
  if (!finishIfGameOver()) queueComputerMove();
};

const restartGame = () => {
  // Clear pending AI move so restarting cannot affect the new round.
  if (computerTimer !== null) clearTimeout(computerTimer);
  computerTimer = null;
  board = Array(9).fill(null);
  winningLine = null;
  gameOver = false;
  computerThinking = false;
  statusText.textContent = `Your turn — place ${humanSymbol}.`;
  turnIndicator.textContent = "YOU";
  render();
  // X always goes first in Tic-Tac-Toe.
  if (computerSymbol === "X") queueComputerMove();
};

// DOM: click or Enter/Space triggers the exact same handler.
cells.forEach((cell, index) => {
  cell.addEventListener("click", () => humanMove(index));
  cell.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      humanMove(index);
    }
  });
});

// Choosing a symbol / difficulty starts a fresh game and updates button styling.
symbolButtons.forEach((button) => button.addEventListener("click", () => {
  humanSymbol = button.dataset.symbol;
  computerSymbol = humanSymbol === "X" ? "O" : "X";
  symbolButtons.forEach((item) => {
    const selected = item === button;
    item.classList.toggle("active", selected);
    item.setAttribute("aria-pressed", String(selected));
  });
  restartGame();
}));

difficultyButtons.forEach((button) => button.addEventListener("click", () => {
  difficulty = button.dataset.difficulty;
  difficultyButtons.forEach((item) => {
    const selected = item === button;
    item.classList.toggle("active", selected);
    item.setAttribute("aria-pressed", String(selected));
  });
  restartGame();
}));

restartButton.addEventListener("click", restartGame);
restartGame(); // Initialize on page load.