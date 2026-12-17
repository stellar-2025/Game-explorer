
const API_URL = "https://www.freetogame.com/api/games?limit=8";

export async function getGames() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to load games: " + response.status);
    }

    const games = await response.json();
    return games;
}
