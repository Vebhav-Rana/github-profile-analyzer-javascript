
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

