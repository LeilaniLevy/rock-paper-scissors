let humanScore = 0
let computerScore = 0


function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function getComputerChoice() {
    let randomNumber = getRandomInt(3)

    if (randomNumber == 0) {
        return "rock"
    }
    else if (randomNumber == 1) {
        return "paper"
    }
    else if (randomNumber == 2) {
        return "scissors"
    }
}

function getHumanChoice() {
    let choice = prompt("Rock, paper, or scissors?")

    if (choice.toLowerCase() === "rock")
        return "rock"
    else if (choice.toLowerCase() === "paper")
        return "paper"
    else if (choice.toLowerCase() === "scissors")
        return "scissors"
}



function playGame() {
    function playRound(humanChoice, computerChoice) {
        if (humanChoice == "rock" && computerChoice == "scissors") {
            console.log("Computer chose scissors.")
            console.log("You win! Rock beats scissors!")
            humanScore++
            console.log(`Human Score: ${humanScore}`)
            console.log(`Computer Score: ${computerScore}`)
        }
        else if (humanChoice == "paper" && computerChoice == "rock") {
            console.log("Computer chose rock.")
            console.log("You win! Paper beats rock!")
            humanScore++
            console.log(`Human Score: ${humanScore}`)
            console.log(`Computer Score: ${computerScore}`)
        }
        else if (humanChoice == "scissors" && computerChoice == "paper") {
            console.log("Computer chose paper.")
            console.log("You win! Scissors beats paper!")
            humanScore++
            console.log(`Human Score: ${humanScore}`)
            console.log(`Computer Score: ${computerScore}`)
        }
        else if (computerChoice == "rock" && humanChoice == "scissors") {
            console.log("Computer chose rock.")
            console.log("You lose! Rock beats scissors!")
            computerScore++
            console.log(`Human Score: ${humanScore}`)
            console.log(`Computer Score: ${computerScore}`)
        }
        else if (computerChoice == "paper" && humanChoice == "rock") {
            console.log("Computer chose paper.")
            console.log("You lose! Paper beats rock!")
            computerScore++
            console.log(`Human Score: ${humanScore}`)
            console.log(`Computer Score: ${computerScore}`)
        }
        else if (computerChoice == "scissors" && humanChoice == "paper") {
            console.log("Computer chose scissors.")
            console.log("You lose! Scissors beats paper!")
            computerScore++
            console.log(`Human Score: ${humanScore}`)
            console.log(`Computer Score: ${computerScore}`)
        }
        else {
            console.log(`Computer chose ${computerChoice}.`)
            console.log(`You chose ${humanChoice}.`)
            console.log("It's a tie!")
        }

    }

    const humanSelection = getHumanChoice()
    const computerSelection = getComputerChoice()

    playRound(humanSelection, computerSelection)
}

playGame()
playGame()
playGame()
playGame()
playGame()

