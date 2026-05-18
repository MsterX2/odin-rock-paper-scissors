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
        result.textContent = "Tie both play de same";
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
const uiHumanScore = document.querySelector("#human-score")
let computerScore = 0;
const uiComputerScore = document.querySelector("#computer-score")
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
    if (result === "win") {
        humanScore++;
        uiHumanScore.textContent = `human: ${humanScore}`
        if (humanScore === 5) endGame("human")
    }
    else if (result === "lose") {
        computerScore++
        uiComputerScore.textContent = `computer: ${computerScore}`

        if (computerScore === 5) endGame("computer")
    }
}

function endGame(winner) {
    ui = document.querySelector("#game")
    const winnerText = document.createElement("p")
    const resetButton = document.createElement("button")
    resetButton.textContent = "reset"
    resetButton.addEventListener("click", () => {
        location.reload()
    })
    winnerText.textContent = `The winner is ${winner}`
    ui.replaceChildren(winnerText, resetButton)
}