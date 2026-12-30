// 1. Select the HTML elements
const heading = document.getElementById("greeting");
const button = document.getElementById("change-btn");

// 2. Listen for a click event
button.addEventListener("click", () => {
  heading.textContent = "JavaScript is working!";
  heading.style.color = "#007bff";
});
