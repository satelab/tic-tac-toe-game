# Tic-Tac-Toe Debugging Game

A browser-based Tic-Tac-Toe web application built with HTML, CSS, and vanilla JavaScript, supporting both **Player vs Player** (`pvp`) and **Player vs Computer** (`pvc`) modes.

## Screenshots

### Game Interface & Mode Selection
![Tic-Tac-Toe game board and mode dropdown](screenshots/mode-select.png)
<img width="954" height="477" alt="image" src="https://github.com/user-attachments/assets/106ab8d2-932a-4a74-8b54-770746e20ef3" />

### Active Board & Controls
![Tic-Tac-Toe active grid with Restart Game and Reset Board buttons](screenshots/active-board.png)
<img width="251" height="420" alt="image" src="https://github.com/user-attachments/assets/6bdf6526-b768-428f-a6b4-6d7d21623254" />

## Features

- **Two Game Modes:** Switch between *Player vs Player* and *Player vs Computer* using the mode selector (`#game-mode`).

<img width="910" height="512" alt="image" src="https://github.com/user-attachments/assets/b515d283-8977-4865-b791-0f8626a1b3d9" />

- **Computer Opponent:** In `pvc` mode, player `O` selects an available cell at random after a 500 ms delay (`computerMove()`).
<img width="779" height="506" alt="image" src="https://github.com/user-attachments/assets/1198bad8-bfbb-485b-8a82-f6f8877a4599" />

  
- **Win and Draw Detection:** Checks all eight horizontal, vertical, and diagonal winning lines (`winningCombinations`) and detects full-board draws (`checkDraw()`).
<img width="771" height="513" alt="image" src="https://github.com/user-attachments/assets/358d57b6-747f-47b3-942d-a383141ce895" />


- **Game Controls:** Includes **Restart Game** (`#restart-btn`) and **Reset Board** (`#reset-btn`) buttons, plus responsive layout adjustments below `450px`.
<img width="818" height="514" alt="image" src="https://github.com/user-attachments/assets/04dccce1-f303-45e1-922d-63a53314f142" />

## Project Structure

```text
.
├── screenshots/ # Optional folder for README preview images
├── index.html   # Game markup, mode selector, 3x3 board cells, and action buttons
├── styles.css   # Card layout, CSS grid board, hover/disabled states, and mobile media query
└── script.js    # Game state, turn handling, win/draw logic, and random AI move
