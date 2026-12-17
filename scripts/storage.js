
const KEY = "gameExplorerFavourites";

export function getFavs() {
    return JSON.parse(localStorage.getItem(KEY)) || [];
}

export function toggleFav(id) {
    let favourites = getFavs();

    if (favourites.includes(id)) {
        favourites = favourites.filter(gameId => gameId !== id);
    } else {
        favourites = [...favourites, id];
    }

    localStorage.setItem(KEY, JSON.stringify(favourites));

    return favourites;
}
