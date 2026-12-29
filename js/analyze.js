export function getTotalStars(repos) {
  return repos.reduce((acc, repo) => acc + repo.stargazers_count, 0);
}

export function getTotalForks(repos) {
  return repos.reduce((acc, repo) => acc + repo.forks_count, 0);
}

export function getTopRepos(repos) {
  const topRepos = repos
    .toSorted((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 6);
  return topRepos;
}

export function getLanguageStats(repos) {
  const languageCount = {};
  for (const lang of repos) {
    if (lang.language === null || !lang.language) {
      continue;
    }
    languageCount[lang.language] = (languageCount[lang.language] || 0) + 1;
  }
  return languageCount;
}

export function getOriginalRepositories(repos) {
  return repos.filter((repo) => !repo.fork).length;
}

export function getForkedRepositories(repos) {
  return repos.filter((repo) => repo.fork).length;
}
