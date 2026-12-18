
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel, Field

from backend.game import create_new_game, make_guess


app = FastAPI(title="Number Guessing Game API")


# Frontend directory location
BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIR = BASE_DIR / "frontend"


# Serve frontend files
app.mount(
    "/static",
    StaticFiles(directory=FRONTEND_DIR),
    name="static"
)


# Request data validation
class GuessRequest(BaseModel):
    guess: int = Field(ge=1, le=100)


# Serve the main webpage
@app.get("/")
def home():
    return FileResponse(FRONTEND_DIR / "index.html")


# Create a new game
@app.post("/api/game")
def start_game():
    game_id = create_new_game()

    return {
        "game_id": game_id,
        "attempts_remaining": 5
    }


# Submit a guess
@app.post("/api/game/{game_id}/guess")
def submit_guess(game_id: str, request: GuessRequest):

    try:
        result = make_guess(game_id, request.guess)
        return result

    except KeyError:
        raise HTTPException(
            status_code=404,
            detail="Game not found"
        )

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

