import { fetchUser, fetchRepos } from "./api.js";
import { renderProfile, renderAnalytics } from "./ui.js";
import {
  getTotalForks,
  getTotalStars,
  getTopRepos,
  getLanguageStats,
  getOriginalRepositories,
  getForkedRepositories,
} from "./analyze.js";

const form = document.querySelector("#search-form");
const input = document.querySelector("#username");
const result = document.querySelector("#profile-container");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const username = input.value.trim();

  if (!username) {
    result.textContent = "Please enter a username";
    return;
  }

  result.textContent = "Loading...";

  try {
    const [user, repositories] = await Promise.all([
      fetchUser(username),
      fetchRepos(username),
    ]);
    renderProfile(user);

    const analytics = {
      totalStars: getTotalStars(repositories),
      totalForks: getTotalForks(repositories),
      topRepos: getTopRepos(repositories),
      languageStats: getLanguageStats(repositories),
      originalRepos: getOriginalRepositories(repositories),
      forkedRepos: getForkedRepositories(repositories),
    };
    renderAnalytics(analytics)
  } catch (error) {
    result.textContent = error.message;
  }
});
