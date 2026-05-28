const secret = Math.floor(Math.random() * 100) + 1;
let guessesLeft = 7;
 
// Build the initial page content using DOM manipulation
const app = document.getElementById("app");
app.innerHTML = `
  <h1>Take A Guess</h1>
  <p>I'm thinking of a number between 1 and 100.</p>
  <p>Guesses left: <span id="guesses-left">7</span></p>
  <div id="message"></div>
  <button id="guess-btn">Make a Guess</button>
`;
 const img = document.createElement("img");
img.src = "jigsaw.jpg"; // if the image file is in the same folder
img.width = 300;
app.appendChild(img);
const guessesLeftEl = document.getElementById("guesses-left");
const messageEl = document.getElementById("message");
const guessBtn = document.getElementById("guess-btn");
 
guessBtn.addEventListener("click", function () {
  // setTimeout delays the prompt so the DOM can update before it blocks
  setTimeout(function () {
    const input = window.prompt("Guess a number between 1 and 100:");
    const guess = parseInt(input);
    
 
    if (isNaN(guess)) {
      window.alert("Please enter a valid number.");
      return;
    }
 
    guessesLeft--;
    guessesLeftEl.textContent = guessesLeft;
 
    if (guess === secret) {
      messageEl.textContent = "Correct! You win!";
      guessBtn.disabled = true;
    } else if (guessesLeft === 0) {
      messageEl.textContent = "Out of guesses! The number was " + secret + ".";
      guessBtn.disabled = true;
    } else if (guess < secret) {
      window.alert("Too low! Try again.");
    } else {
      window.alert("Too high! Try again.");
    }
  }, 50);
});