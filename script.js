let humanScore = 0;
let computerScore = 0;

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

function getHumanChoice(){
    const ch = prompt("Enter your choice! (rock,paper or scissors)");
    return ch;
}

function playRound(){
    let humanChoice = getHumanChoice();
    let computerChoice = getComputerChoice();
    console.log(`Human played ${humanChoice}`)
    console.log(`Computer played ${computerChoice}`)
    humanChoice.toLowerCase()
    if (humanChoice == "rock" && computerChoice == "scissors"){
        humanScore++;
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
}

function playGame(){
    for (let i=0;i<5;i++){
        console.log(`Round ${i+1}!!`)
        playRound()
    }
    if (humanScore>computerScore){
        console.log(`Human wins with score ${humanScore}!!`);
    }
    else if (humanScore<computerScore){
        console.log(`Computer wins with scores ${computerScore} and ${humanScore}`)
    }
    else{
        console.log("Draw!!")
    }
}
playGame();
