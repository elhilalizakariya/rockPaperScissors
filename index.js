function getComputerChoice(){
    let randomNum = Math.floor(Math.random() * 3)+1 ;
    switch(randomNum){
        case 1:
            return "Rock";
            break;
        case 2:
            return "Paper"
            break;
        case 3:
            return "Scissors"
            break;
    }
}

function getHumanChoice(){
    let choice = prompt("Rock Paper Scissors");
    return choice;
}


function playGame(){
    let humanScore = 0;
    let computerScore = 0;
    function playRound(humanChoice, computerChoice){
        humanChoice = humanChoice.toUpperCase();
        computerChoice = computerChoice.toUpperCase();

        if(humanChoice == computerChoice){
            console.log("Its a draw");
        }else if(humanChoice == "ROCK" && computerChoice == "SCISSORS"
            || humanChoice =="PAPER" && computerChoice =="ROCK"
            || humanChoice == "SCISSORS" && computerChoice == "PAPER"
        ){
            console.log(`You win! ${humanChoice} beats ${computerChoice}`);
            humanScore++;
        }else if(humanChoice == "ROCK" && computerChoice == "PAPER"
            || humanChoice =="PAPER" && computerChoice =="SCISSORS"
            || humanChoice == "SCISSORS" && computerChoice == "ROCK"
        ){
            console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
            computerScore++;
        }



    }
    let humanSelection;
    let computerSelection;

    for(let i=0;i<5;i++){
        humanSelection = getHumanChoice();
        computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

    if(humanScore == computerScore){
        console.log("The game is a draw");
    }else{
        console.log(humanScore>computerScore ? "You Win the game" : "You lose the game");
    }


}

playGame();









