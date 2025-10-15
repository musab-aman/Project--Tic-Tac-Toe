const GameBoard = (() => {
     let board = ["", "", "", "", "", "", "", "", ""]; 
    return {board};
})();





const player1 = (() => {
    let name = prompt("Player number 1 Enter your name:");
    let marker = "x";
    return {name, marker};
})();

const player2 = (() => {
    let name = prompt("Player number 2 Enter your name:");
    let marker = "O";
    return {name, marker};
})();



function checkturn() {
        if (turn === player1) {
            turn = player2;
        }else{
            turn = player1;
        }
    }

   let turn = player1


const dialog = document.querySelector("dialog");
const close = document.querySelector("#closeBtn");

const reset = () => board.fill("");

const board = GameBoard.board; 



function checkWinner() {
    if (
        (board[0] !== "" && board[0] === board[1] && board[1] === board[2]) || 
        (board[3] !== "" && board[3] === board[4] && board[4] === board[5]) || 
        (board[6] !== "" && board[6] === board[7] && board[7] === board[8]) || 
        (board[0] !== "" && board[0] === board[3] && board[3] === board[6]) || 
        (board[1] !== "" && board[1] === board[4] && board[4] === board[7]) || 
        (board[2] !== "" && board[2] === board[5] && board[5] === board[8]) || 
        (board[0] !== "" && board[0] === board[4] && board[4] === board[8]) || 
        (board[2] !== "" && board[2] === board[4] && board[4] === board[6])
    ) {
       
        board.fill("");
        dialog.showModal();
        close.addEventListener("click", () => {
            dialog.close();
        });
    }
}


const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const index = button.dataset.index;
        board[index] = turn.marker;
        button.textContent = board[index];
        checkturn();
        checkWinner();
        
    })
})