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
    if (humanChoice === computerChoice) {
        console.log("Tie both play de same");
        return;
    }
    if ((humanChoice === "rock" && computerChoice == "scissors") ||
        (humanChoice === "scissors" && computerChoice == "paper") ||
        (humanChoice === "paper" && computerChoice == "rock")) {
            console.log(`Player win! ${humanChoice} beats ${computerChoice}`)
            return "win"
        }
    console.log(`You lose! ${computerChoice} beats ${humanChoice}`)
    return "lose"
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    console.log({humanScore, computerScore})
    for (let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice()
        const computerSelection = getComputerChoice()
        const result = playRound(humanSelection, computerSelection)
        if (result === "win") humanScore++;
        else if (result === "lose") computerScore++
        console.log({humanScore, computerScore})
    }
    if (humanScore > computerScore) console.log("user win")
    else if (humanScore < computerScore) console.log("computer win")
    else console.log("both get tie")
}

playGame()