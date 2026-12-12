const artistFilter = document.querySelector("#artist-filter");
const favoritesOnly = document.querySelector("#favorites-only");
const songs = document.querySelectorAll(".song");
const songCount = document.querySelector("#song-count");
const emptyMessage = document.querySelector("#empty-message");
const storageNote = document.querySelector("#storage-note");
const storageKey = "iconic-voices-favorites";
let favorites = [];

function loadFavorites() {
    try {
        const saved = JSON.parse(localStorage.getItem(storageKey));
        favorites = Array.isArray(saved) ? saved : [];
    } catch {
        favorites = [];
    }
}

function saveFavorites() {
    try {
        localStorage.setItem(storageKey, JSON.stringify(favorites));
        storageNote.textContent = "";
    } catch {
        storageNote.textContent = "Your browser can keep these favorites only until you leave this page.";
    }
}

function updateSongs() {
    let count = 0;
    for (const song of songs) {
        const saved = favorites.includes(song.id);
        const matchesArtist = artistFilter.value === "all" || artistFilter.value === song.dataset.artist;
        song.hidden = !matchesArtist || (favoritesOnly.checked && !saved);

        const button = song.querySelector("button");
        const action = saved ? "Remove from favorites" : "Save to favorites";
        button.textContent = action;
        button.setAttribute("aria-label", action + ", " + song.querySelector("h2").textContent);
        button.classList.toggle("is-saved", saved);
        if (!song.hidden) {
            count++;
        }
    }

    const noun = count === 1 ? "song" : "songs";
    let message = count + (favoritesOnly.checked ? " favorite " : " ") + noun;
    if (artistFilter.value !== "all") {
        message += " featuring " + artistFilter.value;
    }
    songCount.textContent = message;
    emptyMessage.hidden = count > 0;
    if (count === 0) {
        emptyMessage.textContent = "No favorites in this selection. Turn off Favorites only to find a song to save, or choose another artist.";
    }
}

function toggleFavorite(song) {
    if (favorites.includes(song.id)) {
        favorites = favorites.filter(id => id !== song.id);
    } else {
        favorites.push(song.id);
    }
    saveFavorites();
    updateSongs();

    // The button disappears when a song is removed in the favorites view.
    if (song.hidden) {
        favoritesOnly.focus();
    }
}

loadFavorites();
for (const song of songs) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "favorite-button";
    button.addEventListener("click", () => toggleFavorite(song));
    song.querySelector(".text-link").after(button);
}
document.querySelector("#filter-control").hidden = false;
artistFilter.addEventListener("change", updateSongs);
favoritesOnly.addEventListener("change", updateSongs);
window.addEventListener("storage", event => {
    if (event.key === storageKey || event.key === null) {
        loadFavorites();
        updateSongs();
    }
});
window.addEventListener("pageshow", event => {
    if (event.persisted) {
        loadFavorites();
        updateSongs();
    }
});
updateSongs();
