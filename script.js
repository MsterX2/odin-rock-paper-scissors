function getComputerChoice () {
    let randomNumber = Math.floor(Math.random() * 3);
    let computerChoice;
    if (randomNumber === 0) computerChoice = "rock";
    if (randomNumber === 1) computerChoice = "paper";
    if (randomNumber === 2) computerChoice = "scissors";
    return computerChoice;
}

function getHumanChoice() {
    let humanChoice = prompt("Rock Paper Scissors? ");
    return humanChoice.toLowerCase();
}

function playRound(humanChoice, computerChoice) {
    const result = document.querySelector("#result")
    if (humanChoice === computerChoice) {
        console.log("Tie both play de same");
        return;
    }
    if ((humanChoice === "rock" && computerChoice == "scissors") ||
        (humanChoice === "scissors" && computerChoice == "paper") ||
        (humanChoice === "paper" && computerChoice == "rock")) {
            result.textContent = `Player win! ${humanChoice} beats ${computerChoice}`;
            return "win"
        }
    result.textContent =  `You lose! ${computerChoice} beats ${humanChoice}`;
    return "lose"
}
let humanScore = 0;
let computerScore = 0;

const scissorsButton= document.querySelector("#scissors");
const paperButton = document.querySelector("#paper");
const rockButton = document.querySelector("#rock");

scissorsButton.addEventListener("click", playGame)
paperButton.addEventListener("click", playGame)
rockButton.addEventListener("click", playGame)


function playGame(event) {
    const humanSelection = event.target.id
    const computerSelection = getComputerChoice()
    const result = playRound(humanSelection, computerSelection)
    if (humanScore === 5) endGame("human")
    if (computerScore === 5) endGame("computer")
    // score.textContent = `human score: ${humanScore}
    // computer score: ${computerScore})`
    // for (let i = 0; i < 5; i++) {
    //     const humanSelection = getHumanChoice()
    //     const computerSelection = getComputerChoice()
    //     const result = playRound(humanSelection, computerSelection)
    //     if (result === "win") humanScore++;
    //     else if (result === "lose") computerScore++
    //     console.log({humanScore, computerScore})
    // }
    // if (humanScore > computerScore) console.log("user win")
    // else if (humanScore < computerScore) console.log("computer win")
    // else console.log("both get tie")
}

function endGame(winner) {
    const ui = document.querySelector("#game")
    const winnerText = document.createElement("p")
    winnerText.textContent = `The winner is ${winner}`
    ui = winnerText
}