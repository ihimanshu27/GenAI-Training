const minNumber = 1;
const maxNumber = 500;

// Start each round with a fresh target inside the allowed range.
let targetNumber = generateTargetNumber();
let attempts = 0;
let gameFinished = false;

const guessForm = document.getElementById("guess-form");
const guessInput = document.getElementById("guess-input");
const attemptsText = document.getElementById("attempts");
const messageText = document.getElementById("message");
const lastGuessText = document.getElementById("last-guess");
const restartButton = document.getElementById("restart");

function generateTargetNumber() {
  return Math.floor(Math.random() * maxNumber) + minNumber;
}

function updateAttempts() {
  attemptsText.textContent = String(attempts);
}

function setMessage(text, state = "default") {
  messageText.textContent = text;
  messageText.className = "message";

  // Add an optional state class so success and warning messages can be styled differently.
  if (state !== "default") {
    messageText.classList.add(state);
  }
}

function finishGame() {
  gameFinished = true;
  guessInput.disabled = true;
}

function resetGame() {
  // Reset both the hidden number and the visible game state for a new round.
  targetNumber = generateTargetNumber();
  attempts = 0;
  gameFinished = false;
  guessInput.disabled = false;
  guessInput.value = "";
  updateAttempts();
  setMessage("Start guessing to reveal a clue.");
  lastGuessText.textContent = "No guesses yet.";
  guessInput.focus();
}

function handleGuessSubmission(event) {
  event.preventDefault();

  if (gameFinished) {
    return;
  }

  const guessedNumber = Number(guessInput.value);

  // Ignore empty, non-integer, or out-of-range input without counting an attempt.
  if (!Number.isInteger(guessedNumber) || guessedNumber < minNumber || guessedNumber > maxNumber) {
    setMessage(`Enter a whole number between ${minNumber} and ${maxNumber}.`, "warning");
    lastGuessText.textContent = "That guess was not counted.";
    guessInput.focus();
    return;
  }

  attempts += 1;
  updateAttempts();
  lastGuessText.textContent = `Your last guess was ${guessedNumber}.`;

  // Give a directional hint unless the player found the exact number.
  if (guessedNumber > targetNumber) {
    setMessage(`The number is less than ${guessedNumber}.`, "warning");
  } else if (guessedNumber < targetNumber) {
    setMessage(`The number is greater than ${guessedNumber}.`, "warning");
  } else {
    setMessage(`Congratulations! You guessed the number in ${attempts} attempts.`, "success");
    finishGame();
  }

  guessInput.select();
}

guessForm.addEventListener("submit", handleGuessSubmission);
restartButton.addEventListener("click", resetGame);

updateAttempts();
guessInput.focus();