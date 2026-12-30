const url = "https://itunes.apple.com/search?term=the+weeknd&entity=song&limit=5";

fetch(url)
    .then(response => response.json())
    .then(data => {
        const container = document.getElementById("container")
        data.results.forEach(song => {
            const card = (`
                <div class="music-card">
                <img src="${song.artworkUrl100}" alt="${song.trackName}">
                <h3>${song.trackName}</h3>
                 <p>${song.artistName}</p>
                </div>
             `)
             container.innerHTML += card;
            console.log(song.trackName);
            console.log(song.artistName);
            console.log(song.artworkUrl100);
        });
    });