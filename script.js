let humanScore = 0;
let computerScore = 0;

//step 2 of rock paper scissors game
function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase(); // Ensure case insensitivity
    
    if (humanChoice === computerChoice) {
        console.log("It's a tie! ${humanChoice}");
        return;
    }
   else if ((humanChoice === 'rock' && computerChoice === 'scissors') ||
        (humanChoice === 'paper' && computerChoice === 'rock') ||
        (humanChoice === 'scissors' && computerChoice === 'paper')) {
        humanScore++; result = `You win! ${humanChoice} beats ${computerChoice}`;
    } else {
        computerScore++; result = `You lose! ${computerChoice} beats ${humanChoice}`;
    }
          updateDisplay(result);
          checkWinner();

    }

    //update scoreboard and round result in the dom
function updateDisplay(roundMeasage) {
    document.getElementById('round-result').textContent = roundMeasage;
    document.getElementById('score').textContent = `Player: ${humanScore} - Computer: ${computerScore}`;
}
   
//check if someone reached 5 points
function checkWinner() {
    if (humanScore === 5) {
        document.getElementById('winner').textContent = "Congratulations! You won the game!";
        disableButtons();
    }
}

//Disable buttons when game ends
function disableButtons() {
    const buttons = document.querySelectorAll('button');
    buttons.forEach(btn => btn.disabled = true);
}

// Event listeners for buttons
const buttons = document.querySelectorAll('button');
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const humanChoice = button.getAttribute('data-choice');
        playRound(humanChoice, getComputerChoice());
    });
});