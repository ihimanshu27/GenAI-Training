const board = Array(9).fill("");
const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
const scoreStorageKey = "tictactoe-wins";

let currentPlayer = "X";
let gameActive = true;
let scores = {
  X: 0,
  O: 0,
};

const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetButton = document.getElementById("reset");
const exitButton = document.getElementById("exit");
const scoreXText = document.getElementById("score-x");
const scoreOText = document.getElementById("score-o");

function loadScores() {
  const stored = localStorage.getItem(scoreStorageKey);
  if (!stored) {
    return;
  }

  try {
    const parsed = JSON.parse(stored);
    if (typeof parsed.X === "number" && typeof parsed.O === "number") {
      scores = parsed;
    }
  } catch {
    scores = { X: 0, O: 0 };
  }
}

function saveScores() {
  localStorage.setItem(scoreStorageKey, JSON.stringify(scores));
}

function updateScoreboard() {
  scoreXText.textContent = `Player X: ${scores.X}`;
  scoreOText.textContent = `Player O: ${scores.O}`;
}

function updateStatus(message) {
  statusText.textContent = message;
}

function checkWinner() {
  for (const [a, b, c] of winPatterns) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

function checkTie() {
  return board.every((cell) => cell !== "");
}

function endGame(message) {
  gameActive = false;
  updateStatus(message);
  cells.forEach((cell) => {
    cell.disabled = true;
  });
}

function handleCellClick(event) {
  const index = Number(event.target.dataset.index);

  if (!gameActive || board[index]) {
    return;
  }

  board[index] = currentPlayer;
  event.target.textContent = currentPlayer;
  event.target.disabled = true;

  const winner = checkWinner();
  if (winner) {
    scores[winner] += 1;
    saveScores();
    updateScoreboard();
    endGame(`Player ${winner} wins!`);
    return;
  }

  if (checkTie()) {
    endGame("It's a tie!");
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateStatus(`Player ${currentPlayer}'s turn`);
}

function resetGame() {
  board.fill("");
  currentPlayer = "X";
  gameActive = true;

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.disabled = false;
  });

  updateStatus("Player X's turn");
}

function exitGame() {
  window.close();

  if (!window.closed) {
    document.body.innerHTML = "<main class='game-shell'><header class='game-header'><h1>TicTacToe</h1><p class='status'>Game closed. You can close this tab now.</p></header></main>";
  }
}

loadScores();
updateScoreboard();

cells.forEach((cell) => {
  cell.addEventListener("click", handleCellClick);
});

resetButton.addEventListener("click", resetGame);
exitButton.addEventListener("click", exitGame);
