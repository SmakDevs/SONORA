
const container = document.getElementById("container");
const searchBtn = document.getElementById("search-btn");
const input = document.getElementById("searchbar");

// music API
function searchMusic() {
    const searchTerm = input.value.trim() || "ost";
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(searchTerm)}&entity=song&limit=20`;
    container.innerHTML = "";
    fetch(url)
        .then(response => response.json())
        .then(data => {
            data.results.forEach(song => {
                // music cards
                const card = `
                    <div class="music-card">
                        <div class="album-art">
                            <img src="${song.artworkUrl100}" alt="${song.trackName}">
                            <button class="play-btn" type="button"
                                ${song.previewUrl ? "" : "disabled"}>
                                ${song.previewUrl ? "▶" : "—"}
                            </button>
                        </div>
                        <h3>${song.trackName}</h3>
                        <p>${song.artistName}</p>
                        <audio src="${song.previewUrl || ""}"></audio>
                    </div>
                `;
                container.insertAdjacentHTML("beforeend", card);
                // Audio Controls
                const musicCard = container.lastElementChild;
                const audio = musicCard.querySelector("audio");
                const playBtn = musicCard.querySelector(".play-btn");

                playBtn.addEventListener("click", () => {
                    if (audio.paused) {
                        audio.play()
                            .then(() => {
                                playBtn.textContent = "Ⅱ";
                            })
                            .catch(error => {
                                console.log(error);
                            });
                    } else {
                        audio.pause();
                        playBtn.textContent = "▶";
                    }
                });
                audio.addEventListener("ended", () => {
                    playBtn.textContent = "▶";
                });
                audio.addEventListener("pause", () => {
                    playBtn.textContent = "▶";
                });
            });
        })
        .catch(error => {
            console.log("Search error:", error);
        });
}

// search
searchBtn.addEventListener("click", searchMusic);

// recommendation
function loadRecommend() {
    const recommendation = [
        "Atif Aslam",
        "Maan Panu",
        "Coke Studio Pakistan",
        "Arijit Singh",
        "Kaifi Khalil",
        "AUR",
        "Rahat Fateh Ali Khan",
        "Ali Zafar",
        "Talha Anjum",
        "Hassan Raheem"
    ];

    container.innerHTML = "";
    recommendation.forEach(artist => {
        const url = `https://itunes.apple.com/search?term=${encodeURIComponent(artist)}&entity=song&limit=2`;
        fetch(url)
            .then(response => response.json())
            .then(data => {
                data.results.forEach(song => {
                    const card = `
                        <div class="music-card">
                            <div class="album-art">
                                <img src="${song.artworkUrl100}" alt="${song.trackName}">
                                <button class="play-btn" type="button"
                                    ${song.previewUrl ? "" : "disabled"}>
                                    ${song.previewUrl ? "▶" : "—"}
                                </button>
                            </div>
                            <h3>${song.trackName}</h3>
                            <p>${song.artistName}</p>
                            <audio src="${song.previewUrl || ""}"></audio>
                        </div>
                    `;
                    container.insertAdjacentHTML("beforeend", card);
                    // audio controls
                    const musicCard = container.lastElementChild;
                    const audio = musicCard.querySelector("audio");
                    const playBtn = musicCard.querySelector(".play-btn");

                    playBtn.addEventListener("click", () => {
                        if (audio.paused) {
                            audio.play()
                                .then(() => {
                                    playBtn.textContent = "Ⅱ";
                                })
                                .catch(error => console.log(error));
                        } else {
                            audio.pause();
                            playBtn.textContent = "▶";
                        }
                    });
                    audio.addEventListener("ended", () => {
                        playBtn.textContent = "▶";
                    });
                    audio.addEventListener("pause", () => {
                        playBtn.textContent = "▶";
                    });
                });
            })
            .catch(error => console.log("Recommendation error:", error));
    });
}
//recommendations in page
loadRecommend();
