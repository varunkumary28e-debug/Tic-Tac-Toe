
let cells = document.querySelectorAll(".cell");
let status = document.querySelector("#status");
let reset = document.querySelector("#reset");

let turn = "X";
let gameOver = false;

let winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

cells.forEach((cell) => {
    cell.addEventListener("click", () => {

        if (cell.innerText !== "" || gameOver) {
            return;
        }

        cell.innerText = turn;

        checkWinner();

        if (!gameOver) {
            turn = turn === "X" ? "O" : "X";
            status.innerText = `Player ${turn}'s Turn`;
        }
    });
});

function checkWinner() {

    for (let pattern of winningPatterns) {

        let a = cells[pattern[0]].innerText;
        let b = cells[pattern[1]].innerText;
        let c = cells[pattern[2]].innerText;

        if (a !== "" && a === b && b === c) {
            status.innerText = `Player ${a} Wins!`;
            gameOver = true;
            return;
        }
    }

    let isDraw = [...cells].every(cell => cell.innerText !== "");

    if (isDraw) {
        status.innerText = "Match Draw!";
        gameOver = true;
    }
}

reset.addEventListener("click", () => {

    cells.forEach(cell => {
        cell.innerText = "";
    });

    turn = "X";
    gameOver = false;
    status.innerText = "Player X's Turn";
});
