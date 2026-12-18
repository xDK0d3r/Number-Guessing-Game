
import random
import uuid


MAX_ATTEMPTS = 5

# Stores all active games in memory.
games = {}


def create_game():
    """Creates the initial state of a game."""
    return {
        "secret_number": random.randint(1, 100),
        "attempts": 0,
        "is_over": False,
        "has_won": False
    }


def create_new_game():
    """Creates a game and registers it using a unique ID."""
    game_id = str(uuid.uuid4())

    games[game_id] = create_game()

    return game_id


def make_guess(game_id, guess):
    """Evaluates a guess and updates the game state."""

    if game_id not in games:
        raise KeyError("Game not found")

    game = games[game_id]

    if game["is_over"]:
        raise ValueError("This game has already ended")

    game["attempts"] += 1

    secret_number = game["secret_number"]
    attempts_remaining = MAX_ATTEMPTS - game["attempts"]

    if guess == secret_number:
        game["is_over"] = True
        game["has_won"] = True
        result = "correct"

    elif attempts_remaining == 0:
        game["is_over"] = True
        result = "lost"

    elif guess > secret_number:
        result = "too_high"

    else:
        result = "too_low"

    response = {
        "result": result,
        "attempts_used": game["attempts"],
        "attempts_remaining": attempts_remaining,
        "is_over": game["is_over"],
        "has_won": game["has_won"]
    }

    # Reveal the secret number only after losing.
    if result == "lost":
        response["secret_number"] = secret_number

    return response

