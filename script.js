//step 2 of rock paper scissors game
function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}
console.log(getComputerChoice());

//step 3 of rock paper scissors game
function getHumanChoice() {
    let choice = prompt("Enter rock, paper, or scissors:").toLowerCase();
   
   //optional validation to prevent wrong inputs
    while (!['rock', 'paper', 'scissors'].includes(choice)) {
        choice = prompt("Invalid choice. Please enter rock, paper, or scissors:").toLowerCase();
    }
    return choice;
}
console.log(getHumanChoice());

//step 6 of rock paper scissors game
function playGame() {

//step 4 of rock paper scissors game
let humanScore = 0;
let computerScore = 0;

//STEP 5 of rock paper scissors game
function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase(); // Ensure case insensitivity
    
    if (humanChoice === computerChoice) {
        console.log("It's a tie! ${humanChoice}");
        return;
    }
    if ((humanChoice === 'rock' && computerChoice === 'scissors') ||
        (humanChoice === 'paper' && computerChoice === 'rock') ||
        (humanChoice === 'scissors' && computerChoice === 'paper')) {
        console.log(`You win! ${humanChoice} beats ${computerChoice}`);
        humanScore++;
    } else {
        console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
        computerScore++;
    }}

    //play 5 rounds
    for (let i = 1; i <= 5; i++) {
        console.log(`Round ${i}:`);
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
        }

    //final scores
    console.log("Final Scores:");
    console.log(`Human: ${humanScore}`);
    console.log(`Computer: ${computerScore}`);

    if (humanScore > computerScore) {
        console.log("Congratulations! You are the overall winner!");
    } else if (computerScore > humanScore) {
        console.log("The computer wins overall! Better luck next time.");
    } else {
        console.log("It's an overall tie!");
    }
    } //the entire step 4 and 5 are inside playGame function step6.

    //start the game
    playGame();