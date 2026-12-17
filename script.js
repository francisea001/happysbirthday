// ========================================
// 1. SELECT WEBSITE ELEMENTS
// ========================================

const openingPage = document.getElementById("opening-page");
const surprisePage = document.getElementById("surprise-page");
const surpriseButton = document.getElementById("open-surprise");
const music = document.getElementById("birthday-music");
const decorations = document.getElementById("decorations");

// ========================================
// 2. BACKGROUND MUSIC
// ========================================

music.volume = 0.5;

function playBirthdayMusic() {
music.play().catch(() => {
// Browsers may block autoplay until the visitor interacts.
console.log("Music will start after visitor interaction.");
});
}

// Attempt autoplay when the website loads.
playBirthdayMusic();

// Try again when the visitor first interacts with the page.
document.addEventListener("click", function startMusicAfterInteraction() {
if (music.paused) {
playBirthdayMusic();
}


if (!music.paused) {
    document.removeEventListener(
        "click",
        startMusicAfterInteraction
    );
}


});

// ========================================
// 3. OPEN THE BIRTHDAY SURPRISE
// ========================================

surpriseButton.addEventListener("click", function () {
openingPage.hidden = true;
surprisePage.hidden = false;


// Allow the birthday page to start from the top.
window.scrollTo({
    top: 0,
    behavior: "smooth"
});

// Make sure the music starts after the button click.
playBirthdayMusic();

// Change the button text to show it has been opened.
surpriseButton.textContent = "Surprise Opened! 💖";
surpriseButton.disabled = true;


});

// ========================================
// 4. FLOATING HEARTS AND SPARKLES
// ========================================

const decorationSymbols = [
"💕",
"♡",
"✨",
"💗",
"✧",
"🎀"
];

function createDecoration() {
const decoration = document.createElement("span");


decoration.classList.add("decoration");

decoration.textContent =
    decorationSymbols[
        Math.floor(Math.random() * decorationSymbols.length)
    ];

decoration.style.left = Math.random() * 100 + "vw";
decoration.style.fontSize = Math.random() * 18 + 14 + "px";

const duration = Math.random() * 6 + 7;
decoration.style.animationDuration = duration + "s";

decorations.appendChild(decoration);

setTimeout(function () {
    decoration.remove();
}, duration * 1000);


}


// Create decorations periodically.
setInterval(createDecoration, 500);

// ========================================
// 5. AUTOMATIC BIRTHDAY COUNTDOWN
// ========================================

function getNextBirthday() {
const now = new Date();
const currentYear = now.getFullYear();


// December 23 at midnight in the visitor's local time.
let nextBirthday = new Date(
    currentYear,
    11,
    23,
    0,
    0,
    0
);

// If this year's birthday has passed, target next year.
if (now >= nextBirthday) {
    nextBirthday = new Date(
        currentYear + 1,
        11,
        23,
        0,
        0,
        0
    );
}

return nextBirthday;


}

function updateCountdown() {
const now = new Date();
const nextBirthday = getNextBirthday();


const difference = nextBirthday.getTime() - now.getTime();

const days = Math.floor(
    difference / (1000 * 60 * 60 * 24)
);

const hours = Math.floor(
    (difference / (1000 * 60 * 60)) % 24
);

const minutes = Math.floor(
    (difference / (1000 * 60)) % 60
);

const seconds = Math.floor(
    (difference / 1000) % 60
);

document.getElementById("days").textContent = days;

document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");


}

// Display the countdown immediately.
updateCountdown();

// Refresh the countdown every second.
setInterval(updateCountdown, 1000);
