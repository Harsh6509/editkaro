const buttons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".video-card");

buttons.forEach((btn) => {
btn.addEventListener("click", () => {
const filter = btn.getAttribute("data-filter");

cards.forEach((card) => {
if (filter === "all" || card.dataset.category === filter) {
card.style.display = "block";
} else {
card.style.display = "none";
}
});
});
});

// Get the video and buttons by their IDs
const video = document.getElementById('Video');
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');

// Play video on click
playBtn.addEventListener('click', () => {
video.play();
});

// Pause video on click
pauseBtn.addEventListener('click', () => {
video.pause();
});
