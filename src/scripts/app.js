let countdown = 3; // Set the countdown to 3 seconds

// Set the initial background color to orange on page load
document.body.style.backgroundColor = "orange";

function changeBackgroundColor() {
  const colors = ["orange", "white"];
  const randomIndex = Math.floor(Math.random() * colors.length);
  const randomColor = colors[randomIndex];
  document.body.style.backgroundColor = randomColor;

  // Set high-contrast text color based on the background
  const countdownElement = document.getElementById("countdown");
  const textColor = randomColor === "white" ? "black" : "white"; // High contrast logic
  countdownElement.style.color = textColor;

  // Display the name of the color
  countdownElement.textContent = randomColor;

  countdown = 3; // Reset countdown after color change
}

function updateCountdown() {
  const countdownElement = document.getElementById("countdown");
  countdownElement.textContent = `${countdown}`;
  countdown--;

  if (countdown < 0) {
    changeBackgroundColor();
  }
}

// Start the countdown and color change
setInterval(updateCountdown, 1000);
