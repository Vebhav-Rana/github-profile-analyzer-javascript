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
const container = document.querySelector("#analytics-container");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
    result.innerHTML = ""
    container.innerHTML = ""

  const username = input.value.trim();

  if (!username) {
    result.textContent = "Please enter a username";
    return;
  }

  result.innerHTML = `
    <div class="flex flex-col items-center justify-center py-16">
        <div class="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600"></div>
        <p class="mt-4 text-gray-500">Analyzing GitHub profile...</p>
    </div>
`;

  try {
    const [user, repositories] = await Promise.all([
      fetchUser(username),
      fetchRepos(username),
    ]);
    const analytics = {
      totalStars: getTotalStars(repositories),
      totalForks: getTotalForks(repositories),
      topRepos: getTopRepos(repositories),
      languageStats: getLanguageStats(repositories),
      originalRepos: getOriginalRepositories(repositories),
      forkedRepos: getForkedRepositories(repositories),
    };
    if (!repositories || repositories.length === 0) {
        container.textContent = "The user has no public repositories"
    }
    else{

        renderAnalytics(analytics);
    }
    renderProfile(user);
  } catch (error) {
    result.textContent = error.message;
  }
});
