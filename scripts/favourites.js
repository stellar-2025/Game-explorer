
import { getGames } from "./api.js";
import { getFavs, toggleFav } from "./storage.js";

const results = document.getElementById("results");
const status = document.getElementById("status");

function renderFavourites(games) {
    const favouriteIds = getFavs().map(String);

    const favouriteGames = games.filter(game =>
        favouriteIds.includes(String(game.id))
    );

    results.innerHTML = "";

    if (favouriteGames.length === 0) {
        status.textContent = "You haven't saved any favourite games yet!";
        return;
    }

    status.textContent = `You have ${favouriteGames.length} favourite games.`;

    favouriteGames.forEach(game => {
        const card = document.createElement("article");
        card.className = "game-card";

        const image = document.createElement("img");
        image.src = game.thumbnail;
        image.alt = game.title;

        const content = document.createElement("div");
        content.className = "game-content";

        const title = document.createElement("h3");
        title.textContent = game.title;

        const genre = document.createElement("p");
        genre.textContent = "Genre: " + game.genre;

        const platform = document.createElement("p");
        platform.textContent = "Platform: " + game.platform;

        const removeButton = document.createElement("button");
        removeButton.textContent = "♥ Remove Favourite";
        removeButton.className = "favorite-btn";

        removeButton.addEventListener("click", () => {
            toggleFav(game.id);
            renderFavourites(games);
        });

        content.append(title, genre, platform, removeButton);
        card.append(image, content);
        results.appendChild(card);
    });
}

async function loadFavourites() {
    try {
        status.textContent = "Loading your favourite games...";

        const games = await getGames();

        renderFavourites(games);
    } catch (error) {
        status.textContent = "Unable to load favourite games. Please try again.";
        console.error(error);
    }
}

loadFavourites();
