export function renderProfile(user) {
  const result = document.querySelector("#result");

  // Clear previous results
  result.innerHTML = "";

  // Create profile card
  const card = document.createElement("div");
  card.className =
    "mt-8 max-w-2xl rounded-2xl border border-gray-200 bg-white p-6 shadow-sm";

  // Profile image
  const avatar = document.createElement("img");
  avatar.src = user.avatar_url;
  avatar.alt = `${user.login}'s profile picture`;
  avatar.className = "h-24 w-24 rounded-full";

  // Name
  const name = document.createElement("h2");
  name.textContent = user.name || user.login;
  name.className = "mt-4 text-2xl font-bold text-gray-900";

  // Username
  const username = document.createElement("p");
  username.textContent = `@${user.login}`;
  username.className = "text-gray-500";

  // Bio
  const bio = document.createElement("p");
  bio.textContent = user.bio || "No bio available";
  bio.className = "mt-3 text-gray-700";

  // Statistics
  const stats = document.createElement("div");
  stats.className = "mt-5 flex flex-wrap gap-6 text-sm text-gray-700";

  stats.textContent = `Followers: ${user.followers} | Following: ${user.following} | Repositories: ${user.public_repos}`;

  // GitHub link
  const link = document.createElement("a");
  link.href = user.html_url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "View GitHub Profile →";
  link.className = "mt-5 inline-block text-blue-600 hover:underline";

  // Assemble card
  card.append(avatar, name, username, bio, stats, link);
  result.append(card);
}
