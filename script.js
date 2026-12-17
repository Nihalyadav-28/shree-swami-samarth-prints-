const stayButton = document.getElementById("stayButton");
const message = document.getElementById("message");

stayButton.addEventListener("click", () => {
  message.textContent = "Thank you for your support. Launching soon!";
});
