# Number Guessing Game

![Project Status](https://img.shields.io/badge/Project%20Status-Completed-brightgreen)
![Python](https://img.shields.io/badge/Python-Backend-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-API-009688)
![License](https://img.shields.io/badge/License-MIT-yellow)

A browser-based number guessing game built with **Python, FastAPI, HTML, Tailwind CSS, and JavaScript**.

## Project Status

> [!NOTE]
> **Project Completed**
>
> The application implementation is complete. Core game functionality, frontend-backend communication, and API behavior have been manually tested.

## Live Demo

**[Play Number Guessing Game](https://number-guessing-game-4ufa.onrender.com)**

## Screenshot

![Number Guessing Game Screenshot](assets/images/number-guessing-game.png)

## Features

- Random number generation between 1 and 100.
- Five attempts per game.
- Higher and lower hints.
- Win and lose conditions.
- Reveals the secret number when the player loses.
- Independent game sessions using unique UUIDs.
- Original CLI version preserved.

## Tech Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| FastAPI | REST API |
| Uvicorn | ASGI server |
| HTML | Webpage structure |
| Tailwind CSS | Styling |
| JavaScript | Frontend interactions |


## Project Structure

```text
Number-Guessing-Game/
├── assets/
│   └── # Project screenshots and assets
├── backend/
│   ├── main.py
│   └── game.py
├── cli/
│   └── main.py
├── frontend/
│   ├── assets/
│   │   └── favicon.png
│   ├── css/
│   │   └── output.css
│   ├── src/
│   │   └── input.css
│   ├── js/
│   │   └── app.js
│   └── index.html
├── .gitignore
├── LICENSE
├── package.json
├── package-lock.json
├── README.md
└── requirements.txt
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/xDK0d3r/Number-Guessing-Game.git
cd Number-Guessing-Game
```

### 2. Create a virtual environment

```bash
python -m venv .venv
```

### 3. Activate the virtual environment

**Linux / macOS**

```bash
source .venv/bin/activate
```

**Windows**

```bash
.venv\Scripts\activate
```

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

### 5. Run the application

```bash
uvicorn backend.main:app --reload
```

Open the application in your browser:

- Game: http://127.0.0.1:8000/
- API Documentation: http://127.0.0.1:8000/docs

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/game` | Create a new game |
| POST | `/api/game/{game_id}/guess` | Submit a guess |

## Architecture

The application follows a simple frontend-backend architecture.

- **Frontend:** Handles user interactions and displays game results.
- **Backend:** Manages game logic, secret numbers, attempts, and game state.
- **API:** Connects the frontend and backend through HTTP requests and JSON responses.
- **Game State:** Stored in an in-memory Python dictionary, with UUIDs identifying individual games.

## Testing

The application was manually tested through:

- Frontend gameplay.
- API requests using FastAPI Swagger UI.
- Input validation.
- Game outcomes and attempt limits.
- API error responses.

## Current Limitations

- Game state is stored in memory and resets when the backend restarts.
- No database or persistent game history.
- No user authentication or accounts.
- No leaderboard or multiplayer functionality.

## Original CLI Version

The original command-line version is preserved in the `cli/` directory.

Run it using:

```bash
python3 cli/main.py
```

## License

This project is licensed under the [MIT License](LICENSE).

---

**Built by [Dhanush K | xDK0d3r](https://github.com/xDK0d3r)**
