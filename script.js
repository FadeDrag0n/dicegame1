let playerName = "";
do {
  playerName = prompt("Введіть своє ім’я:");
  if (playerName === null) playerName = "Гравець";
  playerName = playerName.trim();
} while (playerName === "");

document.getElementById("welcome").textContent = `Вітаю, ${playerName}!`;
document.getElementById("playerName").textContent = playerName;

const playerDice = document.getElementById("playerDice");
const computerDice = document.getElementById("computerDice");
const playBtn = document.getElementById("playBtn");
const restartBtn = document.getElementById("restartBtn");
const result = document.getElementById("result");
const playerScoreEl = document.getElementById("playerScore");
const computerScoreEl = document.getElementById("computerScore");


let playerScore = 0;
let computerScore = 0;

const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

function updateDiceVisual(diceElement, value) {
  diceElement.textContent = diceFaces[value - 1];
  diceElement.classList.add("roll");
  setTimeout(() => diceElement.classList.remove("roll"), 200);
}

playBtn.addEventListener("click", () => {
  if (playerScore >= 3 || computerScore >= 3) return;

  const playerNum = rollDice();
  const computerNum = rollDice();

  updateDiceVisual(playerDice, playerNum);
  updateDiceVisual(computerDice, computerNum);

  if (playerNum > computerNum) {
    playerScore++;
    result.textContent = `${playerName} отримує бал! (${playerNum} > ${computerNum})`;
    result.style.color = "green";
  } else if (playerNum < computerNum) {
    computerScore++;
    result.textContent = `Комп’ютер виграє раунд! (${playerNum} < ${computerNum})`;
    result.style.color = "red";
  } else {
    result.textContent = `Нічия! (${playerNum} = ${computerNum})`;
    result.style.color = "orange";
  }

  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;

  if (playerScore === 3 || computerScore === 3) {
    playBtn.disabled = true;
    restartBtn.style.display = "inline-block";
    if (playerScore === 3) {
      result.textContent += ` ${playerName} переміг гру!`;
    } else {
      result.textContent += ` Переміг комп’ютер.`;
    }
  }
});
restartBtn.addEventListener("click", () => {
  playerScore = 0;
  computerScore = 0;
  playerScoreEl.textContent = "0";
  computerScoreEl.textContent = "0";
  result.textContent = "";
  playBtn.disabled = false;
  restartBtn.style.display = "none";
  playerDice.textContent = "⚀";
  computerDice.textContent = "⚀";
});
