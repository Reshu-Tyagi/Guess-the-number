let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

window.checkGuess = function () {
  const input = document.getElementById("guessInput");
  const message = document.getElementById("message");
  const attemptsText = document.getElementById("attempts");

  const guess = Number(input.value);

  if (input.value.trim() === "") {
    message.textContent = "⚠️ Please enter a number!";
    return;
  }

  attempts++;

  if (guess === randomNumber) {
    message.textContent = "🎉 Correct! You guessed it!";
    message.className = "mt-4 font-semibold text-green-600";
  } else if (guess > randomNumber) {
    message.textContent = "📉 Too high!";
    message.className = "mt-4 font-semibold text-yellow-600";
  } else {
    message.textContent = "📈 Too low!";
    message.className = "mt-4 font-semibold text-yellow-600";
  }

  attemptsText.textContent = "Attempts: " + attempts;
  input.value = "";
};

window.restartGame = function () {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;

  document.getElementById("message").textContent = "";
  document.getElementById("attempts").textContent = "";
  document.getElementById("guessInput").value = "";
};