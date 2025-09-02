let playerScore = 0;
let computerScore = 0;
let roundCount = 0;
const totalRounds = 5;

const playerScoreSpan = document.getElementById("player-score");
const computerScoreSpan = document.getElementById("computer-score");
const roundInfo = document.getElementById("round-info");
const resultMessage = document.getElementById("result-message");
const playAgainBtn = document.getElementById("play-again");

const choices = document.querySelectorAll(".choice");

// Computer randomly picks
function getComputerChoice() {
  const options = ["rock", "paper", "scissors"];
  return options[Math.floor(Math.random() * options.length)];
}

// Decide winner of a round
function playRound(playerChoice, computerChoice) {
  if (playerChoice === computerChoice) return "tie";

  if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
  ) {
    return "player";
  } else {
    return "computer";
  }
}

// Update game state
function handleChoice(e) {
  if (roundCount >= totalRounds) return;

  const playerChoice = e.target.dataset.choice;
  const computerChoice = getComputerChoice();
  const winner = playRound(playerChoice, computerChoice);

  roundCount++;

  if (winner === "player") {
    playerScore++;
    resultMessage.textContent = `You win! ${playerChoice} beats ${computerChoice}`;
  } else if (winner === "computer") {
    computerScore++;
    resultMessage.textContent = `You lose! ${computerChoice} beats ${playerChoice}`;
  } else {
    resultMessage.textContent = `It's a tie! You both chose ${playerChoice}`;
  }

  updateUI();

  if (roundCount === totalRounds) {
    declareFinalWinner();
  }
}

function updateUI() {
  playerScoreSpan.textContent = playerScore;
  computerScoreSpan.textContent = computerScore;
  roundInfo.textContent = `Round: ${roundCount} / ${totalRounds}`;
}

function declareFinalWinner() {
  if (playerScore > computerScore) {
    resultMessage.textContent = "🎉 Congratulations! You Won The Game!";
  } else if (computerScore > playerScore) {
    resultMessage.textContent = "💻 Game Over! Computer Wins The Game!";
  } else {
    resultMessage.textContent = "🤝 It's a Tie Game! Try Again!";
  }
  playAgainBtn.classList.remove("hidden");
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  roundCount = 0;
  updateUI();
  resultMessage.textContent = "";
  playAgainBtn.classList.add("hidden");
}

// Event Listeners
choices.forEach(choice => choice.addEventListener("click", handleChoice));
playAgainBtn.addEventListener("click", resetGame);
