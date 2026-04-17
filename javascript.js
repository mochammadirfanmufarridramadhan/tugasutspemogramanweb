const music = document.getElementById("bg-music");
const btn = document.getElementById("music-btn");
const mIcon = document.getElementById("m-icon");
const mText = document.getElementById("m-text");

function toggleMusic() {
    if (music.paused) {
        music.play();
        mIcon.innerText = "⏸️";
        mText.innerText = "Pause Music";
    } else {
        music.pause();
        mIcon.innerText = "🎵";
        mText.innerText = "Play Music";
    }
}

// Interaksi pertama untuk memutar musik
document.body.addEventListener('click', () => {
    if (music.paused) {
        music.play();
        mIcon.innerText = "⏸️";
        mText.innerText = "Pause Music";
    }
}, { once: true });