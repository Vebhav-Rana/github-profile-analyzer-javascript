async function handleResponse(response) {
  if (response.ok) {
    return response.json();
  }

  if (response.status === 404) {
    throw new Error("GitHub user not found. Check the username.");
  }

  if (response.status === 403 || response.status === 429) {
    throw new Error("GitHub API rate limit reached. Try again later.");
  }

  if (response.status >= 500) {
    throw new Error("GitHub is having server issues. Try again later.");
  }

  throw new Error(`Something went wrong. Error code: ${response.status}`);
}

export async function fetchUser(username) {
  const url = `https://api.github.com/users/${encodeURIComponent(username)}`;

  try {
    const response = await fetch(url);
    return await handleResponse(response);
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error("Network error. Check your internet connection.");
    }

    throw error;
  }
}

export async function fetchRepos(username) {
  const repos = [];
  let page = 1;

  try {
    while (true) {
      const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&page=${page}`;

      const response = await fetch(url);
      const data = await handleResponse(response);

      repos.push(...data);

      if (data.length < 100) break;

      page++;
    }

    return repos;
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error("Network error. Check your internet connection.");
    }

    throw error;
  }
}
