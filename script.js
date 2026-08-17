/*==================================================
            TIC TAC TOE PRO
            SCRIPT.JS
            PART 1
==================================================*/

/* ===============================
   DOM ELEMENTS
================================= */

const cells = document.querySelectorAll(".cell");

const turn = document.getElementById("turn");

const popup = document.getElementById("popup");

const popupTitle = document.getElementById("popupTitle");

const playAgainBtn = document.getElementById("playAgain");

const restartBtn = document.getElementById("restartBtn");

const newGameBtn = document.getElementById("newGameBtn");

const pvpBtn = document.getElementById("pvpBtn");

const aiBtn = document.getElementById("aiBtn");

const themeBtn = document.getElementById("themeBtn");

const scoreX = document.getElementById("scoreX");

const scoreO = document.getElementById("scoreO");

const drawScore = document.getElementById("drawScore");


/* ===============================
   GAME VARIABLES
================================= */

let board = ["","","","","","","","",""];

let currentPlayer = "X";

let gameRunning = true;

let aiMode = false;

let xWins = 0;

let oWins = 0;

let draws = 0;


/* ===============================
   WINNING PATTERNS
================================= */

const winningPatterns = [

    [0,1,2],

    [3,4,5],

    [6,7,8],

    [0,3,6],

    [1,4,7],

    [2,5,8],

    [0,4,8],

    [2,4,6]

];


/* ===============================
   INITIALIZE GAME
================================= */

function initializeGame(){

    board = ["","","","","","","","",""];

    currentPlayer = "X";

    gameRunning = true;

    turn.textContent = currentPlayer;

    cells.forEach(cell=>{

        cell.textContent = "";

        cell.classList.remove("x");

        cell.classList.remove("o");

        cell.classList.remove("win");

    });

}

initializeGame();


/* ===============================
   LOAD SAVED SCORES
================================= */

function loadScores(){

    xWins = Number(localStorage.getItem("tic_x")) || 0;

    oWins = Number(localStorage.getItem("tic_o")) || 0;

    draws = Number(localStorage.getItem("tic_draw")) || 0;

    scoreX.textContent = xWins;

    scoreO.textContent = oWins;

    drawScore.textContent = draws;

}

loadScores();


/* ===============================
   SAVE SCORES
================================= */

function saveScores(){

    localStorage.setItem("tic_x",xWins);

    localStorage.setItem("tic_o",oWins);

    localStorage.setItem("tic_draw",draws);

}


/* ===============================
   EVENT LISTENERS
================================= */

cells.forEach(cell=>{

    cell.addEventListener("click",handleCellClick);

});

restartBtn.addEventListener("click",restartGame);

newGameBtn.addEventListener("click",newGame);

playAgainBtn.addEventListener("click",playAgain);

themeBtn.addEventListener("click",toggleTheme);

pvpBtn.addEventListener("click",()=>{

    aiMode = false;

    pvpBtn.classList.add("active");

    aiBtn.classList.remove("active");

    newGame();

});

aiBtn.addEventListener("click",()=>{

    aiMode = true;

    aiBtn.classList.add("active");

    pvpBtn.classList.remove("active");

    newGame();

});


/* ===============================
   PLACEHOLDER FUNCTIONS
================================= */

function handleCellClick(){

    // Part 2

}

function restartGame(){

    initializeGame();

}

function newGame(){

    initializeGame();

    popup.classList.add("hidden");

}

function playAgain(){

    popup.classList.add("hidden");

    initializeGame();

}

function toggleTheme(){

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){

        localStorage.setItem("theme","light");

    }

    else{

        localStorage.setItem("theme","dark");

    }

}

if(localStorage.getItem("theme")==="light"){

    document.body.classList.add("light");

}
/*==================================================
            PART 2
            GAME LOGIC
==================================================*/

/* ===============================
   HANDLE CELL CLICK
================================= */

function handleCellClick(event){

    if(!gameRunning) return;

    const cell = event.target;

    const index = Number(cell.dataset.index);

    if(board[index] !== "") return;

    makeMove(index,currentPlayer);

    if(checkWinner(currentPlayer)){

        endGame(currentPlayer);

        return;

    }

    if(checkDraw()){

        popupTitle.textContent = "It's a Draw! 🤝";

        popup.classList.remove("hidden");

        draws++;

        drawScore.textContent = draws;

        saveScores();

        gameRunning = false;

        return;

    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    turn.textContent = currentPlayer;

    if(aiMode && currentPlayer === "O"){

        setTimeout(aiMove,500);

    }

}


/* ===============================
   MAKE MOVE
================================= */

function makeMove(index,player){

    board[index] = player;

    cells[index].textContent = player;

    cells[index].classList.add(player.toLowerCase());

}


/* ===============================
   CHECK WINNER
================================= */

function checkWinner(player){

    for(const pattern of winningPatterns){

        const [a,b,c] = pattern;

        if(

            board[a] === player &&

            board[b] === player &&

            board[c] === player

        ){

            cells[a].classList.add("win");

            cells[b].classList.add("win");

            cells[c].classList.add("win");

            return true;

        }

    }

    return false;

}


/* ===============================
   CHECK DRAW
================================= */

function checkDraw(){

    return board.every(cell => cell !== "");

}


/* ===============================
   END GAME
================================= */

function endGame(player){

    gameRunning = false;

    popupTitle.textContent = `Player ${player} Wins! 🏆`;

    popup.classList.remove("hidden");

    if(player === "X"){

        xWins++;

        scoreX.textContent = xWins;

    }

    else{

        oWins++;

        scoreO.textContent = oWins;

    }

    saveScores();

}


/* ===============================
   SIMPLE AI
================================= */

function aiMove(){

    if(!gameRunning) return;

    let empty = [];

    board.forEach((value,index)=>{

        if(value === ""){

            empty.push(index);

        }

    });

    if(empty.length === 0) return;

    const randomIndex =

        empty[Math.floor(Math.random()*empty.length)];

    makeMove(randomIndex,"O");

    if(checkWinner("O")){

        gameRunning = false;

        popupTitle.textContent = "Computer Wins! 🤖";

        popup.classList.remove("hidden");

        oWins++;

        scoreO.textContent = oWins;

        saveScores();

        return;

    }

    if(checkDraw()){

        gameRunning = false;

        popupTitle.textContent = "It's a Draw! 🤝";

        popup.classList.remove("hidden");

        draws++;

        drawScore.textContent = draws;

        saveScores();

        return;

    }

    currentPlayer = "X";

    turn.textContent = currentPlayer;

}
/*==================================================
            PART 3
            FINAL FEATURES
==================================================*/


/* ===============================
   RESTART GAME
================================= */

function restartGame(){

    initializeGame();

}


/* ===============================
   NEW GAME
================================= */

function newGame(){

    initializeGame();

    popup.classList.add("hidden");

}


/* ===============================
   PLAY AGAIN
================================= */

function playAgain(){

    popup.classList.add("hidden");

    initializeGame();

}


/* ===============================
   KEYBOARD SHORTCUTS
================================= */

document.addEventListener("keydown",(event)=>{

    const key = event.key.toLowerCase();

    if(key === "r"){

        restartGame();

    }

    if(key === "n"){

        newGame();

    }

});


/* ===============================
   THEME ICON
================================= */

function updateThemeIcon(){

    if(document.body.classList.contains("light")){

        themeBtn.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

    }

    else{

        themeBtn.innerHTML =
        '<i class="fa-solid fa-moon"></i>';

    }

}

updateThemeIcon();


/* ===============================
   THEME TOGGLE
================================= */

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){

        localStorage.setItem("theme","light");

    }

    else{

        localStorage.setItem("theme","dark");

    }

    updateThemeIcon();

});


if(localStorage.getItem("theme")==="light"){

    document.body.classList.add("light");

}

updateThemeIcon();


/* ===============================
   RESET SCORES
================================= */

function resetScores(){

    xWins = 0;

    oWins = 0;

    draws = 0;

    scoreX.textContent = xWins;

    scoreO.textContent = oWins;

    drawScore.textContent = draws;

    saveScores();

}


/* ===============================
   DOUBLE CLICK SCOREBOARD
================================= */

document.querySelector(".score-card")
.addEventListener("dblclick",()=>{

    if(confirm("Reset all scores?")){

        resetScores();

    }

});


/* ===============================
   POPUP CLOSE ON OUTSIDE CLICK
================================= */

popup.addEventListener("click",(event)=>{

    if(event.target === popup){

        popup.classList.add("hidden");

    }

});


/* ===============================
   HOVER EFFECT
================================= */

cells.forEach(cell=>{

    cell.addEventListener("mouseenter",()=>{

        if(gameRunning && cell.textContent===""){

            cell.style.transform="scale(1.05)";

        }

    });

    cell.addEventListener("mouseleave",()=>{

        cell.style.transform="scale(1)";

    });

});


/* ===============================
   CONSOLE MESSAGE
================================= */

console.log("🎮 Tic Tac Toe Pro Loaded Successfully!");

console.log("Keyboard Shortcuts");

console.log("R = Restart");

console.log("N = New Game");

console.log("Double Click Scoreboard = Reset Scores");


/* ===============================
   END OF SCRIPT
================================= */