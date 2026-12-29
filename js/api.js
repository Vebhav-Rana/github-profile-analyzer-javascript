
export async function fetchUser(username){
    const url = `https://api.github.com/users/${encodeURIComponent(username)}`;
    try {
        const response = await fetch(url)
        if (!response.ok) {
            throw new Error("Cant Fetch The User");
        }
        const responseJson = await response.json()
        return responseJson
    } 
    catch (error) {
        throw new Error("User Not Found");
    }
}



export async function fetchRepos(username) {
  const repos = [];
  let page = 1;

  while (true) {
    const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&page=${page}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }

    const data = await response.json();

    repos.push(...data);

    if (data.length < 100) {
      break;
    }

    page++;
  }

  return repos;
}

