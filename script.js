let humanScore = 0;
let computerScore = 0;
let rounds = 0;

/* DOM Manipulation */
const div = document.createElement("div");
const body = document.querySelector("body");
body.appendChild(div);

let curr_score = document.createElement("div");
let hChoice = document.createElement("div");
let cChoice = document.createElement("div");
let winner = document.createElement("div");
div.appendChild(curr_score);
div.appendChild(hChoice);
div.appendChild(cChoice);
div.appendChild(winner);
const input = document.querySelector("#input");

input.addEventListener("click",(event) => {
    if (rounds<5){
    humanChoice = event.target.textContent.toLowerCase();
    playRound(humanChoice);
    }
    else{
        declareWinner();
    }
})

function getComputerChoice(){
    let choice = Math.random();
    if (choice < 0.33){
        return "rock";
    } else if (choice>=0.33 && choice<0.66){
        return "paper"
    }
    else{
        return "scissors"
    }
}
function playRound(humanChoice){
    rounds++;
    let computerChoice = getComputerChoice();

    hChoice.textContent = `Human played ${humanChoice}`
    cChoice.textContent = `Computer played ${computerChoice}`

    if (humanChoice == "rock" && computerChoice == "scissors"){
        humanScore++;
        curr_score.textContent = `Human - ${humanScore} and Computer - ${computerScore} `
    }
    else if (humanChoice == "rock" && computerChoice == "paper"){
        computerScore++;
    }
    else if (humanChoice == "paper" && computerChoice == "rock"){
        humanScore++;
    }
    else if (humanChoice == "paper" && computerChoice == "scissors"){
        computerScore++;
    }
    else if (humanChoice == "scissors" && computerChoice == "paper"){
        humanScore++;
    }
    else if (humanChoice == "scissors" && computerChoice == "rock"){
        computerScore++;
    }
    curr_score.textContent = `Human - ${humanScore} and Computer - ${computerScore} `
}

function declareWinner(){
    if (humanScore>computerScore){
        winner.textContent = `Human wins with score ${humanScore}!!`;
    }
    else if (humanScore<computerScore){
        winner.textContent = `Computer wins with scores ${computerScore} and ${humanScore}`;
    }
    else{
        winner.textContent = "Draw!!";
    }
}
