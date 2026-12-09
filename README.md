# Tic-Tac-Toe Debugging Game

A browser-based Tic-Tac-Toe web application built with HTML, CSS, and vanilla JavaScript, supporting both **Player vs Player** (`pvp`) and **Player vs Computer** (`pvc`) modes.

## Screenshots

### Game Interface & Mode Selection
![Tic-Tac-Toe game board and mode dropdown](screenshots/mode-select.png)

### Active Board & Controls
![Tic-Tac-Toe active grid with Restart Game and Reset Board buttons](screenshots/active-board.png)

> **Tip:** Place your screenshot image files in a `screenshots/` directory (or update the image paths above to match your filenames, such as `./image.png`) so they render properly in `README.md`.

## Features

- **Two Game Modes:** Switch between *Player vs Player* and *Player vs Computer* using the mode selector (`#game-mode`).
- **Computer Opponent:** In `pvc` mode, player `O` selects an available cell at random after a 500 ms delay (`computerMove()`).
- **Win and Draw Detection:** Checks all eight horizontal, vertical, and diagonal winning lines (`winningCombinations`) and detects full-board draws (`checkDraw()`).
- **Game Controls:** Includes **Restart Game** (`#restart-btn`) and **Reset Board** (`#reset-btn`) buttons, plus responsive layout adjustments below `450px`.

## Project Structure

```text
.
├── screenshots/ # Optional folder for README preview images
├── index.html   # Game markup, mode selector, 3x3 board cells, and action buttons
├── styles.css   # Card layout, CSS grid board, hover/disabled states, and mobile media query
└── script.js    # Game state, turn handling, win/draw logic, and random AI move