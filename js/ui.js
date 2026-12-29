export function renderProfile(user) {
  const result = document.querySelector("#profile-container");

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

export function renderAnalytics(analytics) {
  const container = document.querySelector("#analytics-container");
  container.innerHTML = "";

  // Statistics
  const stats = document.createElement("div");
  stats.className = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6";

  const statItems = [
    { label: "Total Stars", value: analytics.totalStars },
    { label: "Total Forks", value: analytics.totalForks },
    { label: "Original Repos", value: analytics.originalRepos },
    { label: "Forked Repos", value: analytics.forkedRepos },
  ];

  statItems.forEach((item) => {
    const card = document.createElement("div");
    card.className = "rounded-xl border bg-white p-5 shadow-sm";

    const label = document.createElement("p");
    label.className = "text-sm text-gray-500";
    label.textContent = item.label;

    const value = document.createElement("h3");
    value.className = "mt-2 text-2xl font-bold";
    value.textContent = item.value.toLocaleString();

    card.append(label, value);
    stats.append(card);
  });

  container.append(stats);

  // Top repositories heading
  const heading = document.createElement("h2");
  heading.className = "mt-8 mb-4 text-xl font-bold";
  heading.textContent = "Top Repositories";

  container.append(heading);

  // Repository cards
  const repoGrid = document.createElement("div");
  repoGrid.className = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4";

  analytics.topRepos.forEach((repo) => {
    const card = document.createElement("div");
    card.className = "rounded-xl border bg-white p-5 shadow-sm";

    const name = document.createElement("h3");
    name.className = "font-semibold text-lg";
    name.textContent = repo.name;

    const description = document.createElement("p");
    description.className = "mt-2 text-sm text-gray-600";
    description.textContent = repo.description || "No description available";

    const details = document.createElement("p");
    details.className = "mt-4 text-sm text-gray-500";
    details.textContent = `⭐ ${repo.stargazers_count}  |  Forks: ${repo.forks_count}  |  ${repo.language || "Unknown"}`;

    const link = document.createElement("a");
    link.href = repo.html_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "View Repository →";
    link.className = "mt-4 inline-block text-blue-600 hover:underline";

    card.append(name, description, details, link);
    repoGrid.append(card);
  });

  container.append(repoGrid);

  const chartContainer = document.createElement("div");
  chartContainer.className = "mt-8 max-w-xl rounded-xl border bg-white p-6";

  const chartHeading = document.createElement("h2");
  chartHeading.className = "mb-5 text-xl font-bold";
  chartHeading.textContent = "Programming Languages";

  const canvas = document.createElement("canvas");
  canvas.id = "languageChart";

  chartContainer.append(chartHeading, canvas);
  container.append(chartContainer);
  const languages = Object.keys(analytics.languageStats);
  const counts = Object.values(analytics.languageStats);

  Chart.getChart(canvas)?.destroy();

  if (languages.length === 0) {
    chartContainer.append("No language data available");
  } else {
    new Chart(canvas, {
      type: "doughnut",

      data: {
        labels: languages,

        datasets: [
          {
            label: "Repositories",
            data: counts,
            borderWidth: 2,
            hoverOffset: 8,
          },
        ],
      },

      options: {
        responsive: true,
        plugins: {
          legend: {
            position: "bottom",
          },
        },
      },
    });
  }
}
