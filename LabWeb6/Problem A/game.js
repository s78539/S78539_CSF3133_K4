// Variables: game state
let started = false;       // has the game started?
let results = [];          // stores "Win", "Lose" or "Draw" for each round
let wins = 0, losses = 0, draws = 0;

// Start the game after checking the name
function startGame() {
  let name = document.getElementById("playerName").value.trim();
  if (name == "") {
    alert("Please enter your name.");
    return;
  }
  document.getElementById("welcome").innerHTML = "Welcome, " + name + "!";
  document.getElementById("startTime").innerHTML = "Started: " + new Date();
  started = true;
}

// Return a random choice from the array
function getComputerChoice() {
  let choices = ["rock", "paper", "scissors"];
  return choices[Math.floor(Math.random() * 3)];
}

// Play one round
function playRound(playerChoice) {
  if (!started) {
    alert("Click Start Game first.");
    return;
  }
  let computerChoice = getComputerChoice();
  let result;

  // Decide the winner
  if (playerChoice == computerChoice) {
    result = "Draw";
  } else if ((playerChoice == "rock" && computerChoice == "scissors") ||
             (playerChoice == "scissors" && computerChoice == "paper") ||
             (playerChoice == "paper" && computerChoice == "rock")) {
    result = "Win";
  } else {
    result = "Lose";
  }

  // Change the images
  document.getElementById("playerImg").src = playerChoice + ".png";
  document.getElementById("computerImg").src = computerChoice + ".png";

  // Show the result with colour
  let resultEl = document.getElementById("result");
  resultEl.innerHTML = "You " + result + "!";
  if (result == "Win") { resultEl.style.color = "green"; wins++; }
  else if (result == "Lose") { resultEl.style.color = "red"; losses++; }
  else { resultEl.style.color = "grey"; draws++; }

  // Update the scoreboard
  document.getElementById("wins").innerHTML = wins;
  document.getElementById("losses").innerHTML = losses;
  document.getElementById("draws").innerHTML = draws;

  // Store the result and add a history row
  results.push(result);
  document.getElementById("history").innerHTML +=
    "<tr><td>" + results.length + "</td><td>" + playerChoice +
    "</td><td>" + computerChoice + "</td><td>" + result + "</td></tr>";
}

// Show the summary using a for loop
function showSummary() {
  let winCount = 0;
  for (let i = 0; i < results.length; i++) {
    if (results[i] == "Win") winCount++;
  }
  let percent = results.length == 0 ? 0 : Math.round(winCount / results.length * 100);
  document.getElementById("summary").innerHTML =
    "You played " + results.length + " rounds and won " + percent + "%";
}

// Reset everything
function resetGame() {
  wins = 0; losses = 0; draws = 0;
  results = [];
  document.getElementById("wins").innerHTML = 0;
  document.getElementById("losses").innerHTML = 0;
  document.getElementById("draws").innerHTML = 0;
  document.getElementById("result").innerHTML = "";
  document.getElementById("summary").innerHTML = "";
  document.getElementById("history").innerHTML =
    "<tr><th>Round</th><th>You</th><th>Computer</th><th>Result</th></tr>";
}
