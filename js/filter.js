const artistFilter = document.querySelector("#artist-filter");
const songs = document.querySelectorAll(".song");
const songCount = document.querySelector("#song-count");

function filterSongs() {
    const artist = artistFilter.value;
    let count = 0;

    for (const song of songs) {
        const matches = artist === "all" || song.dataset.artist === artist;
        song.hidden = !matches;
        if (matches) {
            count++;
        }
    }

    let message = count + " songs";
    if (artist !== "all") {
        message += " by " + artist;
    }
    songCount.textContent = message;
}

// All six songs are readable even if JavaScript is turned off.
document.querySelector("#filter-control").hidden = false;
artistFilter.addEventListener("change", filterSongs);
filterSongs();
