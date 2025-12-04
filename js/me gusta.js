const likedList = document.getElementById("likedList");


const audioPlayer = document.getElementById("audioPlayer");
const currentSong = document.getElementById("currentSong");
const currentArtist = document.getElementById("currentArtist");
const playerCover = document.getElementById("playerCover");
const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
const repeatBtn = document.getElementById("repeatBtn");
const progressBar = document.getElementById("progressBar");
const currentTimeEl = document.getElementById("currentTime");
const totalTimeEl = document.getElementById("totalTime");
const volumeControl = document.getElementById("volumeControl");

let likedSongs = [];
let currentIndex = 0;
let isPlaying = false;
let shuffle = false;
let repeatMode = 0; 


function loadLikedSongs() {
    likedSongs = JSON.parse(localStorage.getItem("likedSongs")) || [];

    if (likedSongs.length === 0) {
        likedList.innerHTML = `<p class="empty">Aún no agregas canciones a 💛 Me Gusta</p>`;
        return;
    }

    likedList.innerHTML = likedSongs.map(song => `
        <div class="song-card" data-id="${song.id}" onclick="playSong(${song.id})">
            <img src="${song.cover || '/img/default.png'}" class="song-img">
            <div class="song-info">
                <h3>${song.title}</h3>
                <p>${song.artist}</p>
            </div>
            <div class="song-actions">
                <button class="play-btn" onclick="playSong(${song.id}); event.stopPropagation();">▶</button>
                <button class="remove-btn" onclick="removeFromLikes(${song.id}); event.stopPropagation();">❌</button>
            </div>
        </div>
    `).join("");
}


function playSong(id) {
    let song = likedSongs.find(s => s.id === id);
    if (!song) return;

    currentIndex = likedSongs.indexOf(song);

    audioPlayer.src = song.audio || song.url;
    audioPlayer.play();

    currentSong.textContent = song.title;
    currentArtist.textContent = song.artist;
    playerCover.src = song.cover || '/img/default.png';

    isPlaying = true;
    playBtn.textContent = "⏸";
}


function togglePlay() {
    if (!audioPlayer.src) return;
    if (audioPlayer.paused) {
        audioPlayer.play();
        isPlaying = true;
        playBtn.textContent = "⏸";
    } else {
        audioPlayer.pause();
        isPlaying = false;
        playBtn.textContent = "▶";
    }
}


function nextTrack() {
    if (shuffle) {
        currentIndex = Math.floor(Math.random() * likedSongs.length);
    } else {
        currentIndex = (currentIndex + 1) % likedSongs.length;
    }
    playSong(likedSongs[currentIndex].id);
}

function prevTrack() {
    if (audioPlayer.currentTime > 3) {
        audioPlayer.currentTime = 0;
    } else {
        currentIndex = (currentIndex - 1 + likedSongs.length) % likedSongs.length;
        playSong(likedSongs[currentIndex].id);
    }
}


function removeFromLikes(id) {
    likedSongs = likedSongs.filter(song => song.id !== id);
    localStorage.setItem("likedSongs", JSON.stringify(likedSongs));
    loadLikedSongs();
}


function addToLikes(song) {
    if (!likedSongs.some(s => s.id === song.id)) {
        likedSongs.push({
            id: song.id,
            title: song.title,
            artist: song.artist,
            audio: song.audio,
            cover: song.img || song.cover
        });
        localStorage.setItem("likedSongs", JSON.stringify(likedSongs));
        loadLikedSongs();
        playSong(song.id);
    }
}


audioPlayer.addEventListener("loadedmetadata", () => {
    totalTimeEl.textContent = formatTime(audioPlayer.duration);
});

audioPlayer.addEventListener("timeupdate", () => {
    if (!isNaN(audioPlayer.duration) && audioPlayer.duration > 0) {
        const pct = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        progressBar.value = pct;
        currentTimeEl.textContent = formatTime(audioPlayer.currentTime);

        progressBar.style.background = `linear-gradient(to right, var(--gold) ${pct}%, #ccc ${pct}%)`;
    }
});

progressBar.addEventListener("input", (e) => {
    if (!isNaN(audioPlayer.duration) && audioPlayer.duration > 0) {
        const pct = parseFloat(e.target.value);
        audioPlayer.currentTime = (pct / 100) * audioPlayer.duration;
    }
});


volumeControl.addEventListener("input", (e) => {
    audioPlayer.volume = e.target.value;
});


shuffleBtn.addEventListener("click", () => {
    shuffle = !shuffle;
    shuffleBtn.style.opacity = shuffle ? "1" : "0.6";
});

repeatBtn.addEventListener("click", () => {
    repeatMode = (repeatMode + 1) % 3;
    if (repeatMode === 0) {
        repeatBtn.textContent = "🔁";
    } else if (repeatMode === 1) {
        repeatBtn.textContent = "🔁⤴";
    } else {
        repeatBtn.textContent = "🔂";
    }
});


audioPlayer.addEventListener("ended", () => {
    if (repeatMode === 2) {
        playSong(likedSongs[currentIndex].id);
    } else if (shuffle) {
        currentIndex = Math.floor(Math.random() * likedSongs.length);
        playSong(likedSongs[currentIndex].id);
    } else if (repeatMode === 1) {
        currentIndex = (currentIndex + 1) % likedSongs.length;
        playSong(likedSongs[currentIndex].id);
    } else {
        isPlaying = false;
        playBtn.textContent = "▶";
    }
});


function formatTime(sec) {
    if (sec == null || isNaN(sec)) return "0:00";
    const s = Math.floor(sec % 60);
    const m = Math.floor(sec / 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
}


playBtn.addEventListener("click", togglePlay);
nextBtn.addEventListener("click", nextTrack);
prevBtn.addEventListener("click", prevTrack);


loadLikedSongs();

