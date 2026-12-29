const form = document.querySelector("#search-form");
const input = document.querySelector("#username");
const result = document.querySelector("#result");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  result.textContent = `You typed: ${input.value.trim()}`;
});
