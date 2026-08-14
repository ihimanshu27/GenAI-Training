# Number Guessing Game

## Overview
This is a small browser-based number guessing game built with plain HTML, CSS, and JavaScript. The app generates a random number from 1 to 100 and guides the player with higher-or-lower hints until the correct number is guessed.

## Features
- Generates a random target number between 1 and 100 for each game.
- Accepts guesses through a numeric input and submit button.
- Shows feedback after each valid guess.
- Tracks the number of attempts.
- Displays a success message when the correct number is guessed.
- Lets the player restart the game with the Play Again button.
- Rejects guesses outside the allowed range without counting them as attempts.

## Project Files
- `index.html`: Page structure and game UI.
- `style.css`: Visual styling and responsive layout.
- `script.js`: Game logic, validation, feedback, and restart behavior.
- `requirements.md`: Original assignment requirements.

## How To Run
1. Open the `SDLC/NumberGuessing` folder.
2. Open `index.html` in any modern web browser.
3. Enter a whole number from 1 to 100.
4. Click Submit to receive feedback.

No build step, package installation, or external dependency is required.

## How The Game Works
1. The app creates a random number from 1 to 100 when the page loads.
2. Each valid guess increases the attempt counter.
3. If the guess is too high, the app says the number is less than the guess.
4. If the guess is too low, the app says the number is greater than the guess.
5. If the guess is correct, the app shows a congratulatory message with the number of attempts and stops the round.
6. Clicking Play Again resets the state and generates a new target number.

## Validation Rules
- Only whole numbers from 1 to 100 are accepted.
- Invalid guesses do not increase the attempt count.
- Feedback is shown in the message panel so the user always sees the current game state.

## Browser Support
The app is designed to run in modern browsers without any libraries or frameworks.