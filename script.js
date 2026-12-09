const cells = document.querySelectorAll(".cell");

const statusDisplay = document.getElementById("game-status");

const modeSelect = document.getElementById("game-mode");

const restartButton = document.getElementById("restart-btn");

const resetButton = document.getElementById("reset-btn");

let board = Array(9).fill("");

let currentPlayer = "X";

let gameOver = false;

let gameMode = "pvp";

const winningCombinations = [

    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]

];

function renderBoard() {

    cells.forEach((cell, index) => {

        cell.textContent = board[index];

        cell.disabled = board[index] !== "" || gameOver;

    });

}

function checkWinner() {

    for (let combination of winningCombinations) {

        const [a, b, c] = combination;

        if (
            board[a] &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {

            return board[a];

        }

    }

    return null;

}

function checkDraw() {

    return board.every(cell => cell !== "");

}

function updateStatus() {

    const winner = checkWinner();

    if (winner) {

        statusDisplay.textContent = `Player ${winner} wins!`;

        gameOver = true;

    }

    else if (checkDraw()) {

        statusDisplay.textContent = "Game ended in a draw!";

        gameOver = true;

    }

    else {

        statusDisplay.textContent = `Player ${currentPlayer}'s turn`;

    }

    renderBoard();

}

function makeMove(index, isComputer = false) {

    if (gameOver || board[index] !== "") {

        return;

    }

    board[index] = currentPlayer;

    renderBoard();

    if (checkWinner()) {

        updateStatus();

        return;

    }

    if (checkDraw()) {

        updateStatus();

        return;

    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    updateStatus();

    if (gameMode === "pvc" && currentPlayer === "O" && !gameOver) {

        setTimeout(computerMove, 500);

    }

}

function computerMove() {

    const availableMoves = board

        .map((value, index) => value === "" ? index : null)

        .filter(index => index !== null);

    if (availableMoves.length === 0) {

        return;

    }

    const randomIndex = Math.floor(
        Math.random() * availableMoves.length
    );

    const computerChoice = availableMoves[randomIndex];

    makeMove(computerChoice);

}

function restartGame() {

    board = Array(9).fill("");

    currentPlayer = "X";

    gameOver = false;

    statusDisplay.textContent = "Player X's turn";

    renderBoard();

}

function resetBoard() {

    board = Array(9).fill("");

    currentPlayer = "O";

    gameOver = false;

    renderBoard();

    updateStatus();

}

cells.forEach(cell => {

    cell.addEventListener("click", function() {

        const index = Number(cell.dataset.index);

        makeMove(index);

    });

});

modeSelect.addEventListener("change", function() {

    gameMode = modeSelect.value;

    restartGame();

});

restartButton.addEventListener("click", restartGame);

resetButton.addEventListener("click", resetBoard);

renderBoard();