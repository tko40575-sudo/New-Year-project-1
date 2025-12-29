// Countdown to January 1, 2026
const countdownDate = new Date("Jan 1, 2026 00:00:00").getTime();
const bgMusic = document.getElementById('bgMusic');
const finalMusic = document.getElementById('finalMusic');
const volumeSlider = document.getElementById('volumeControl');

const countdown = setInterval(() => {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;

    // Play final music when countdown reaches 1:22
    if (minutes === 1 && seconds === 22 && finalMusic.paused) {
        finalMusic.play();
        bgMusic.pause(); // optional: stop normal background music
    }

    if (distance < 0) {
        clearInterval(countdown);
        document.getElementById("countdown").innerText = "🎉 Happy New Year! 🎉";
        bgMusic.pause();
        finalMusic.pause();
    }
});

// Music control functions
function playMusic() {
    bgMusic.play();
}

function pauseMusic() {
    bgMusic.pause();
}

function muteMusic() {
    bgMusic.muted = !bgMusic.muted;
}

// Volume control
volumeSlider.addEventListener('input', function() {
    bgMusic.volume = this.value;
});
