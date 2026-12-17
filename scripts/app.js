
import { getGames } from "./api.js";
import { getFavs, toggleFav } from "./storage.js";
import { setupValidation } from "./validation.js";

const results = document.getElementById("results");
const statusMsg = document.getElementById("status");
const searchBox = document.getElementById("search");
const genreFilter = document.getElementById("genre-filter");

let allGames = [];

function renderGames(games) {
    results.innerHTML = "";

    if (games.length === 0) {
        results.textContent = "No games found.";
        return;
    }

    const favourites = getFavs();

    games.forEach(game => {
        const card = document.createElement("article");
        card.className = "game-card";

        const image = document.createElement("img");
        image.src = game.thumbnail || "";
        image.alt = game.title + " game image";
        image.loading = "lazy";

        const info = document.createElement("div");
        info.className = "game-info";

        const title = document.createElement("h3");
        title.textContent = game.title;

        const genre = document.createElement("p");
        genre.textContent = "Genre: " + (game.genre || "Not available");

        const description = document.createElement("p");
        description.textContent = game.short_description || "";

        const platform = document.createElement("p");
        platform.textContent = "Platform: " + (game.platform || "Not available");

        const favouriteButton = document.createElement("button");
        favouriteButton.className = "btn";
        favouriteButton.dataset.id = game.id;

        favouriteButton.textContent = favourites.includes(game.id)
            ? "Remove Favourite"
            : "Add to Favourites";

        info.append(title, genre, description, platform, favouriteButton);
        card.append(image, info);
        results.append(card);
    });
}

function populateGenres(games) {
    const genres = [...new Set(games.map(game => game.genre).filter(Boolean))];

    genres.sort().forEach(genre => {
        const option = document.createElement("option");
        option.value = genre;
        option.textContent = genre;
        genreFilter.append(option);
    });
}

function filterGames() {
    const searchTerm = searchBox.value.trim().toLowerCase();
    const selectedGenre = genreFilter.value;

    const filteredGames = allGames.filter(game => {
        const matchesName = game.title.toLowerCase().includes(searchTerm);
        const matchesGenre = !selectedGenre || game.genre === selectedGenre;

        return matchesName && matchesGenre;
    });

    renderGames(filteredGames);
}

async function init() {
    try {
        statusMsg.textContent = "Loading games...";

        allGames = await getGames();

        populateGenres(allGames);
        renderGames(allGames);

        statusMsg.textContent = "Games loaded successfully!";
    } catch (error) {
        console.error(error);
        statusMsg.textContent =
            "Unable to load games. Please try again later.";
    }
}

searchBox.addEventListener("input", filterGames);
genreFilter.addEventListener("change", filterGames);

results.addEventListener("click", event => {
    const button = event.target.closest("button[data-id]");

    if (!button) return;

    const gameId = Number(button.dataset.id);
    const updatedFavourites = toggleFav(gameId);

    button.textContent = updatedFavourites.includes(gameId)
        ? "Remove Favourite"
        : "Add to Favourites";
});

setupValidation();

init();
