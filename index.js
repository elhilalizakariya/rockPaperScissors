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




let humanScore = 0;
let computerScore = 0;
let score = document.querySelector("#score");
let results = document.querySelector("#results");

function playRound(humanChoice, computerChoice){
     if (humanScore === 5 || computerScore === 5) {
        return;
    }
    humanChoice = humanChoice.toUpperCase();
    computerChoice = computerChoice.toUpperCase();

    if(humanChoice == computerChoice){
        score.textContent = "Its a draw";
    }else if(humanChoice == "ROCK" && computerChoice == "SCISSORS"
        || humanChoice =="PAPER" && computerChoice =="ROCK"
        || humanChoice == "SCISSORS" && computerChoice == "PAPER"
    ){
        score.textContent = `You win! ${humanChoice} beats ${computerChoice}`;
        humanScore++;
    }else if(humanChoice == "ROCK" && computerChoice == "PAPER"
        || humanChoice =="PAPER" && computerChoice =="SCISSORS"
        || humanChoice == "SCISSORS" && computerChoice == "ROCK"
    ){
        score.textContent = `You lose! ${computerChoice} beats ${humanChoice}`;
        computerScore++;
    }

    if(humanScore == 5 || computerScore == 5){
        if(humanScore == computerScore){
                results.textContent = "The game is a draw";

            }else{
                results.textContent = humanScore>computerScore ? "You Win the game" : "You lose the game";
            }

    }



}


const buttons = document.querySelectorAll("button");
buttons.forEach((button)=> button.addEventListener("click",(e)=>playRound(e.target.value,getComputerChoice())));


    














