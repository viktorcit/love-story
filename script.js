// ===================
// ЭЛЕМЕНТЫ DOM
// ===================
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const subText = document.getElementById("subText");
const mainImage = document.getElementById("mainImage");
const buttonsBox = document.querySelector(".buttons");
const clickSound = document.getElementById("clickSound");
const boomSound = document.getElementById("boomSound");
const continueBtn = document.getElementById("continueBtn");

const storyStage = document.getElementById("storyStage");
const storyTextZone = document.querySelector(".story-text-zone");
const storyText = document.getElementById("storyText");
const nextTextBtn = document.getElementById("nextTextBtn");

const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

const finalHeart = document.getElementById("finalHeart");
const fade = document.getElementById("pageFade");


// ===================
// ПЕРЕМЕННЫЕ
// ===================
let noClickCount = 0;

// Для печатной машинки
let currentLine = 0;
let currentCharIndex = 0;
let isTyping = false;
let typingInterval = null;
let currentParagraph = null;
let storyStarted = false;
let musicStarted = false;

clickSound.volume = 0.2;
boomSound.volume = 0.1;


// ===================
// ДАННЫЕ
// ===================
const storyLines = [
    "Узнаёшь этот фон?",
    "Уверен, что да…",
    "А мелодию? Ты узнаёшь эту мелодию?",

    "Она — из той самой игры,",
    "которую я когда-то сделал для тебя.",

    "В той игре я признался тебе в чувствах.",
    "И вот… с того момента мы прошли уже такой немалый путь.",

    "Много всего произошло в нашей жизни.",
    "Мы стали ближе к моменту, когда съедемся.",
    "Мы строим планы на наш переезд.",
    "Мы любим друг друга.",
    "Мы ценим друг друга.",
    "И это бесценно.",

    "Я искренне рад,",
    "что когда-то решился сделать ту самую игру.",
    "Потому что теперь я могу",
    "засыпать и просыпаться с пониманием,",
    "что в моей жизни есть человек, которого я очень люблю.",
    "Человек, с которым я хочу прожить свою жизнь.",

    "Сегодня действительно важный день.",
    "Это не просто праздник.",
    "Мы впервые встречаем эту дату.",
    "Но я уверен —",
    "мы встретим её ещё множество раз.",

    "В этот важный день",
    "я хочу поблагодарить тебя.",

    "Поблагодарить за возможность быть рядом с тобой.",
    "Поблагодарить за искреннюю любовь и поддержку,",
    "которые так важны для меня.",
    "Поблагодарить за то, что несмотря ни на что",
    "ты, как и я, не сдаёшься",
    "и продолжаешь работать над нашими отношениями.",

    "Это очень ценно.",

    "Любимая, я счастлив с тобой.",
    "Правда счастлив.",

    "И я буду стараться дальше.",
    "Ради тебя.",
    "Ради нас.",

    "Я всегда буду рядом, что бы ни произошло.",
    "Я люблю тебя.",
    "Любимая, я очень сильно тебя люблю."
];

const noTexts = [
    "Как это...🥺",
    "Подумай ещё раз...",
    "Мне становится грустно😿",
    "Я начинаю злиться😾",
    "НЕ НАЖИМАЙ😼"
];

const catImages = [
    "assets/catsImage/cat_sad1.png",
    "assets/catsImage/cat_sad2.png",
    "assets/catsImage/cat_sad3.png",
    "assets/catsImage/cat_rage.png",
    "assets/catsImage/cat_warning.png"
];

const catHappy = "assets/catsImage/cat_happy.png";

// ===================
// ФУНКЦИИ
// ===================

// Проверка пересечения кнопки с другими элементами
function isOverlapping(rect1, rect2) {
    return !(
        rect1.right < rect2.left ||
        rect1.left > rect2.right ||
        rect1.bottom < rect2.top ||
        rect1.top > rect2.bottom
    );
}

// Перемещение кнопки с ограничениями
function moveButtonWithRestriction(button) {

    const margin = 100;

    const btnRect = button.getBoundingClientRect();

    const forbiddenRects = [
        mainImage.getBoundingClientRect(),
        yesBtn.getBoundingClientRect(),
        document.getElementById("mainQuestion").getBoundingClientRect(),
        document.getElementById("subText").getBoundingClientRect()
    ];

    let randomX, randomY, newRect;
    let attempts = 0;

    do {
        const maxX = window.innerWidth - btnRect.width - margin;
        const maxY = window.innerHeight - btnRect.height - margin;

        randomX = margin + Math.random() * (maxX - margin);
        randomY = margin + Math.random() * (maxY - margin);

        newRect = {
            left: randomX,
            right: randomX + btnRect.width,
            top: randomY,
            bottom: randomY + btnRect.height
        };

        attempts++;
    } while (
        forbiddenRects.some(rect => isOverlapping(rect, newRect)) &&
        attempts < 100
    );

    button.style.left = randomX + "px";
    button.style.top = randomY + "px";
}

// Взрыв кнопки
function explodeNoButton() {
    boomSound.currentTime = 0;
    boomSound.play();

    subText.textContent = "Ну всё! Теперь у тебя только один выход😈";
    subText.classList.remove("fade");
    void subText.offsetWidth;
    subText.classList.add("fade");

    const btnRect = noBtn.getBoundingClientRect();

    const explosion = document.createElement("img");
    explosion.src = "assets/moreImage/button_explosion.png";
    explosion.className = "explosion";

    explosion.style.left = btnRect.left + btnRect.width / 2 - 60 + "px";
    explosion.style.top = btnRect.top + btnRect.height / 2 - 60 + "px";

    document.body.appendChild(explosion);

    noBtn.style.display = "none";

    setTimeout(() => {
        explosion.remove();
    }, 700);
}

// Взрыв главного изображения
function explodeMainImage() {
    const catWarning2 = "assets/catsImage/cat_warning2.png";

    mainImage.src = "assets/moreImage/explosion.png";
    mainImage.style.transform = "scale(1.3)";

    setTimeout(() => {
        mainImage.src = catWarning2;
        mainImage.style.transform = "scale(1)";
    }, 1000);
}

// Сердечки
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

// ===================
// ПЕЧАТЬ ТЕКСТА
// ===================
function typeLine(line) {
    isTyping = true;
    currentCharIndex = 0;

    currentParagraph = document.createElement("p");
    storyText.appendChild(currentParagraph);

    nextTextBtn.textContent = "Пропустить";

    typingInterval = setInterval(() => {
        currentParagraph.textContent += line[currentCharIndex];
        currentCharIndex++;

        currentParagraph.scrollIntoView({ behavior: "smooth", block: "end" });

        if (currentCharIndex >= line.length) {
            clearInterval(typingInterval);
            isTyping = false;
            nextTextBtn.textContent = "Далее";
        }
    }, 50);
}

// Обработка кнопки "Далее"/"Пропустить"
function handleNextText() {
    if (isTyping) {
        clearInterval(typingInterval);
        currentParagraph.textContent = storyLines[currentLine - 1];
        isTyping = false;
        nextTextBtn.textContent = "Далее";
    } else {
        if (currentLine < storyLines.length) {
            typeLine(storyLines[currentLine]);
            currentLine++;
        } else {
            nextTextBtn.style.display = "none";
        }
    }
}

// ===================
// КНОПКИ
// ===================

// Да
yesBtn.addEventListener("click", function () {
    clickSound.currentTime = 0;
    clickSound.play();

    subText.textContent = "Я так счастлив! Я тоже тебя очень люблю❤️";
    subText.classList.remove("fade");
    void subText.offsetWidth;
    subText.classList.add("fade");

    mainImage.src = catHappy;

    yesBtn.style.display = "none";
    noBtn.style.display = "none";

    setTimeout(() => {
        continueBtn.style.display = "block";
    }, 5000);
});

// Продолжить после Да
continueBtn.addEventListener("click", () => {
    document.querySelector(".container").style.display = "none";
    storyStage.classList.remove("hidden");

    // сброс истории
    storyText.innerHTML = "";
    currentLine = 0;
    storyStarted = false;

    // кнопка ждёт старта
    nextTextBtn.style.display = "block";
    nextTextBtn.textContent = "Начать";
});

// Далее/Пропустить/начать
nextTextBtn.addEventListener("click", () => {

    if (!storyStarted) {
        storyStarted = true;

        if (!musicStarted) {
            musicStarted = true;
            bgMusic.volume = 0;

            const playPromise = bgMusic.play();
            if (playPromise !== undefined) {
                playPromise.then(() => {

                    let vol = 0;
                    const targetVolume = 0.15;
                    const fadeStep = 0.01;
                    const intervalTime = 850;

                    const fadeIn = setInterval(() => {
                        vol += fadeStep;
                        if (vol >= targetVolume) {
                            vol = targetVolume;
                            clearInterval(fadeIn);
                        }
                        bgMusic.volume = vol;
                        console.log("Громкость музыки:", vol.toFixed(3));
                    }, intervalTime);

                });
            }
        }

        typeLine(storyLines[currentLine]);
        currentLine++;
        return;
    }

    if (isTyping) {
        clearInterval(typingInterval);
        currentParagraph.textContent = storyLines[currentLine - 1];
        isTyping = false;
        nextTextBtn.textContent = "Далее";
        return;
    }

    if (currentLine < storyLines.length) {
        typeLine(storyLines[currentLine]);
        currentLine++;
    } else {
        nextTextBtn.textContent = "Обнять❤️";
        nextTextBtn.onclick = explodeText;
    }
});

// Нет
noBtn.addEventListener("click", function () {

    clickSound.currentTime = 0;
    clickSound.play();
    console.log("no click count:" + noClickCount);

    if (noClickCount === noTexts.length) {
        boomSound.play();
    }

    if (noClickCount < noTexts.length) {
        subText.textContent = noTexts[noClickCount];
        subText.classList.remove("fade");
        void subText.offsetWidth;
        subText.classList.add("fade");

        mainImage.src = catImages[noClickCount];

        moveButtonWithRestriction(noBtn);

        noClickCount++;
    } else {
        explodeNoButton();
        explodeMainImage();
    }
});

function explodeText() {

    const paragraphs = storyText.querySelectorAll("p");

    paragraphs.forEach(p => {

        const text = p.textContent;
        p.innerHTML = "";

        [...text].forEach(char => {

            const span = document.createElement("span");
            span.textContent = char;
            span.classList.add("letter");

            // случайное направление
            const randomX = (Math.random() - 0.5) * 600 + "px";
            const randomY = (Math.random() - 0.5) * 600 + "px";
            const randomRotate = (Math.random() - 0.5) * 720 + "deg";

            span.style.setProperty("--x", randomX);
            span.style.setProperty("--y", randomY);
            span.style.setProperty("--r", randomRotate);

            p.appendChild(span);

           document.getElementById("storyText").style.overflowY = "hidden";

            // задержка для красивого эффекта
            setTimeout(() => {
                span.classList.add("explode");
            }, 50);

            setTimeout(() => {
                document.getElementById("finalHeart").classList.add("show");
                document.getElementById("heartHint").classList.add("show");
            }, 800);
        });
    });

    nextTextBtn.style.display = "none";
}

finalHeart.addEventListener("click", () => {

    const fadeDuration = 2000;
    const startVolume = bgMusic.volume;
    const startTime = performance.now();

    function fadeAudio(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / fadeDuration, 1);

        bgMusic.volume = startVolume * (1 - progress);
        console.log("Громкость " + bgMusic.volume);

        if (progress < 1) {
            requestAnimationFrame(fadeAudio);
        } else {
            bgMusic.volume = 0;
            fade.classList.add("active");

            setTimeout(() => {
                window.location.href = "album.html";
            }, 2000);
        }
    }

    requestAnimationFrame(fadeAudio);
});


function createHeartParticle() {
    const finalHeart = document.getElementById("finalHeart");

    if (!finalHeart.classList.contains("show")) return;

    const particle = document.createElement("div");
    particle.classList.add("particle");
    particle.textContent = "✨";

    const angle = Math.random() * 2 * Math.PI;
    const distance = 60 + Math.random() * 60;

    const x = Math.cos(angle) * distance + "px";
    const y = Math.sin(angle) * distance + "px";

    particle.style.setProperty("--x", x);
    particle.style.setProperty("--y", y);

    finalHeart.parentElement.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 1200);
}

document.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
        clickSound.currentTime = 0;
        clickSound.play();
    });
});

musicToggle.addEventListener("click", () => {

    if (bgMusic.muted) {
        bgMusic.muted = false;
        musicToggle.textContent = "🔊";
    } else {
        bgMusic.muted = true;
        musicToggle.textContent = "🔇";
    }

});


// ===================
// ИНИЦИАЛИЗАЦИЯ
// ===================
setInterval(createHeartParticle, 300);
setInterval(spawnHeart, 500);