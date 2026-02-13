const images = [
    "assets/album/photo1.jpg",
    "assets/album/photo2.jpg",
    "assets/album/photo3.jpg",
    "assets/album/photo4.jpg",
    "assets/album/photo5.jpg",
    "assets/album/photo6.jpg",
    "assets/album/photo7.jpg",
    "assets/album/photo8.jpg"
];

let currentIndex = 0;

const albumImage = document.getElementById("albumImage");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const downloadBtn = document.getElementById("downloadBtn");
const imageCounter = document.getElementById("imageCounter");
const clickSound = document.getElementById("clickSound");
const fade = document.getElementById("pageFade");
const albumMusic = document.getElementById("albumMusic");

window.addEventListener("load", () => {
    albumMusic.volume = 0;
    albumMusic.play();

    let fadeIn = setInterval(() => {
        if (albumMusic.volume < 0.2) {
            albumMusic.volume += 0.02;
        } else {
            clearInterval(fadeIn);
        }
    }, 100);
});

clickSound.volume = 0.2;

function updateImage() {
    albumImage.style.opacity = 0;
    albumImage.style.transform = "scale(0.95)";

    setTimeout(() => {
        albumImage.src = images[currentIndex];
        albumImage.style.opacity = 1;
        albumImage.style.transform = "scale(1)";
        imageCounter.textContent = `${currentIndex + 1} / ${images.length}`;
    }, 200);
}

nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % images.length;
    updateImage();
});

prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateImage();
});

downloadBtn.addEventListener("click", () => {
    const link = document.createElement("a");
    link.href = images[currentIndex];
    link.download = images[currentIndex].split("/").pop();
    link.click();
});

imageCounter.textContent = `1 / ${images.length}`;

document.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
        clickSound.currentTime = 0;
        clickSound.play();
    });
});

window.addEventListener("load", () => {
    albumMusic.volume = 0;
    albumMusic.play();

    let fadeIn = setInterval(() => {
        if (albumMusic.volume < 0.4) {
            albumMusic.volume += 0.03;
        } else {
            clearInterval(fadeIn);
        }
    }, 100);
});

albumMusicToggle.addEventListener("click", () => {

    if (albumMusic.muted) {
        albumMusic.muted = false;
        albumMusicToggle.textContent = "🔊";
    } else {
        albumMusic.muted = true;
        albumMusicToggle.textContent = "🔇";
    }

});

window.addEventListener("DOMContentLoaded", () => {
    const fade = document.getElementById("pageFade");

    setTimeout(() => {
        fade.classList.remove("active");
    }, 500);
});

function spawnHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = 12 + Math.random() * 20 + "px";
    heart.style.animationDuration = 4 + Math.random() * 4 + "s";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(spawnHeart, 500);