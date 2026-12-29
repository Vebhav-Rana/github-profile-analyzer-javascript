import { fetchUser } from "./api.js";
import { renderProfile } from "./ui.js";

const form = document.querySelector("#search-form");
const input = document.querySelector("#username");
const result = document.querySelector("#result");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const username = input.value.trim();

  if (!username) {
    result.textContent = "Please enter a username";
    return;
  }

  result.textContent = "Loading...";

  try {
    const user = await fetchUser(username);
    renderProfile(user);
  } catch (error) {
    result.textContent = error.message;
  }
});
