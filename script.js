const GameBoard = (() => {
     let board = ["", "", "", "", "", "", "", "", ""]; 
    return {board};
})


let win = 0;



const player1 = (() => {
    let name = prompt("Player number 1 Enter your name:");
    let marker = "x";
    return {name, marker};
})();

const player2 = (() => {
    let name = prompt("Player number 1 Enter your name:");
    let marker = "x";
    return {name, marker};
})();

function checkturn() {
    
    
        if (turn = player1) {
            turn = player2;
        }else{
            turn = player1;
        }
    }

console.log(player1);
console.log(player2);




const board = GameBoard.board; 

const winner = document.querySelector(".winner");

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
    win = 1
    winner.textContent = "We have a winner";
}

const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const index = button.dataset.index;
        board[index] = turn.marker;
        button.textContent = board[index];
    })
})