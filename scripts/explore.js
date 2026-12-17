
import { getGames } from "./api.js";
import { getFavs, toggleFav } from "./storage.js";

const results = document.getElementById("results");
const status = document.getElementById("status");
const search = document.getElementById("search");
const genreFilter = document.getElementById("genre-filter");

let allGames = [];

function showGames(games) {
    results.innerHTML = "";

    if (games.length === 0) {
        status.textContent = "No games found. Try another search!";
        return;
    }

    status.textContent = `${games.length} games found`;

    const favourites = getFavs().map(String);

    games.forEach(game => {
        const card = document.createElement("article");
        card.className = "game-card";

        const image = document.createElement("img");
        image.src = game.thumbnail;
        image.alt = game.title;
        image.loading = "lazy";

        const content = document.createElement("div");
        content.className = "game-content";

        const title = document.createElement("h3");
        title.textContent = game.title;

        const genre = document.createElement("p");
        genre.textContent = "Genre: " + game.genre;

        const platform = document.createElement("p");
        platform.textContent = "Platform: " + game.platform;

        const favouriteButton = document.createElement("button");
        favouriteButton.className = "favorite-btn";

        function updateButton() {
            const saved = getFavs().map(String).includes(String(game.id));
            favouriteButton.textContent = saved
                ? "♥ Remove Favourite"
                : "♡ Add to Favourites";
        }

        updateButton();

        favouriteButton.addEventListener("click", () => {
            toggleFav(game.id);
            updateButton();
        });

        const playButton = document.createElement("button");
        playButton.textContent = "View Game";
        playButton.addEventListener("click", () => {
            window.open(game.game_url, "_blank", "noopener");
        });

        content.append(
            title,
            genre,
            platform,
            favouriteButton,
            playButton
        );

        card.append(image, content);
        results.appendChild(card);
    });
}

function filterGames() {
    const searchText = search.value.toLowerCase().trim();
    const selectedGenre = genreFilter.value;

    const filteredGames = allGames.filter(game => {
        const matchesName = game.title.toLowerCase().includes(searchText);
        const matchesGenre =
            !selectedGenre || game.genre === selectedGenre;

        return matchesName && matchesGenre;
    });

    showGames(filteredGames);
}

function loadGenres() {
    const genres = [...new Set(allGames.map(game => game.genre))]
        .filter(Boolean)
        .sort();

    genres.forEach(genre => {
        const option = document.createElement("option");
        option.value = genre;
        option.textContent = genre;
        genreFilter.appendChild(option);
    });
}

async function init() {
    try {
        status.textContent = "Loading games...";

        allGames = await getGames();

        loadGenres();
        showGames(allGames);

    } catch (error) {
        console.error(error);
        status.textContent =
            "Unable to load games. Please check your internet connection.";
    }
}

search.addEventListener("input", filterGames);
genreFilter.addEventListener("change", filterGames);

init();
