
const startButton = document.getElementById("start-button");
const guessForm = document.getElementById("guess-form");
const guessInput = document.getElementById("guess-input");
const guessButton = document.getElementById("guess-button");

const gamePanel = document.getElementById("game-panel");
const attemptsDisplay = document.getElementById("attempts-remaining");
const statusMessage = document.getElementById("status-message");


// Stores the current game's ID in the browser.
let currentGameId = null;


// Display a message
function showMessage(message) {
    statusMessage.textContent = message;
}


// Create a new game
async function startGame() {

    startButton.disabled = true;

    try {

        const response = await fetch("/api/game", {
            method: "POST"
        });

        if (!response.ok) {
            throw new Error("Unable to start the game");
        }

        const data = await response.json();

        currentGameId = data.game_id;

        attemptsDisplay.textContent = data.attempts_remaining;

        guessInput.value = "";
        guessInput.disabled = false;
        guessButton.disabled = false;

        gamePanel.classList.remove("hidden");

        showMessage("Game started! Make your first guess.");

        guessInput.focus();

    } catch (error) {

        showMessage(error.message);

    } finally {

        startButton.disabled = false;

    }
}


// Submit a guess
async function submitGuess(event) {

    event.preventDefault();

    if (!currentGameId) {
        showMessage("Please start a new game first.");
        return;
    }

    const guess = Number(guessInput.value);

    if (!Number.isInteger(guess) || guess < 1 || guess > 100) {
        showMessage("Enter a whole number between 1 and 100.");
        return;
    }

    guessButton.disabled = true;

    try {

        const response = await fetch(
            `/api/game/${currentGameId}/guess`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    guess: guess
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "Something went wrong");
        }

        attemptsDisplay.textContent = data.attempts_remaining;

        // Handle game results
        switch (data.result) {

            case "correct":
                showMessage("Congratulations! You guessed correctly. You won!");
                break;

            case "too_high":
                showMessage("Too high! Try a lower number.");
                break;

            case "too_low":
                showMessage("Too low! Try a higher number.");
                break;

            case "lost":
                showMessage(
                    `Game over! The secret number was ${data.secret_number}.`
                );
                break;

        }

        // Stop accepting guesses after the game ends.
        if (data.is_over) {

            guessInput.disabled = true;
            guessButton.disabled = true;

        } else {

            guessInput.value = "";
            guessInput.focus();

            guessButton.disabled = false;

        }

    } catch (error) {

        showMessage(error.message);
        guessButton.disabled = false;

    }

}


// Event listeners
startButton.addEventListener("click", startGame);

guessForm.addEventListener("submit", submitGuess);

