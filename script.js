let songs = [
    {
        name: "My Heart Will Go On",
        file: "my_heart_will_go_on.mp3",
        artist: "Celine Dion",
        image: "my_heart_will_go_on.jpg"
    },
    {
        name: "Calm Down",
        file: "calm_down.mp3",
        artist: "Rema ft. Selena Gomez",
        image: "calm_down.jpg"
    },
    {
        name: "Saathiyaa",
        file: "saathiyaa.mp3",
        artist: "Shankar-Ehsaan-Loy",
        image: "saathiyaa.jpg"
    },
    {
        name: "Tere Naina",
        file: "tere_naina.mp3",
        artist: "Shafqat Amanat Ali",
        image: "tere_naina.jpg"
    },
    {
        name: "Tum Se Hi",
        file: "tum_se_hi.mp3",
        artist: "Mohit Chauhan",
        image: "tum_se_hi.jpg"
    }
];

let currentSongIndex = 0;
let audio = new Audio(`songs/${songs[0].file}`);
audio.volume = 0.6;
let progressBar = document.getElementById("progressBar");
let coverOuter = document.getElementById("coverOuter");

function loadSong(index) {
    let song = songs[index];
    audio.src = `songs/${song.file}`;
    document.getElementById("title").textContent = song.name;
    document.getElementById("artist").textContent = song.artist;
    document.getElementById("cover").src = `images/${song.image}`;
}

function togglePlay() {
    let playBtn = document.querySelector(".play-btn");

    if (audio.paused) {
        audio.play();
        playBtn.textContent = "⏸️";
        coverOuter.classList.add("playing");
    } else {
        audio.pause();
        playBtn.textContent = "▶️";
        coverOuter.classList.remove("playing");
    }
}

function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(currentSongIndex);
    audio.play();
}

function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadSong(currentSongIndex);
    audio.play();
}

audio.addEventListener("timeupdate", () => {
    progressBar.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
});

document.getElementById("volumeControl").addEventListener("input", (e) => {
    audio.volume = e.target.value;
});

document.querySelectorAll("#playlist li").forEach((item, i) => {
    item.addEventListener("click", () => {
        document.querySelectorAll("#playlist li").forEach(li => li.classList.remove("active"));
        item.classList.add("active");
        currentSongIndex = i;
        loadSong(i);
        audio.play();
        document.querySelector(".play-btn").textContent = "⏸️";
        coverOuter.classList.add("playing");
    });
});
