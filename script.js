const letter = `Dear Jigglypuff ❤️,
First of all,Happy Birthday baby.I hope you are having an amazing day today.
Honestly..I don't know how to even start this letter ..because I have 
so much to say and I don't even know where to start from.
I hope you have liked this website so far...I made it for you 
with my whole heart.I have been wanting to do this for a long time
but I was scared that you might not like it kyuki honestly I am 
not good at coding and designing and neither I am goot at expressing my
feelings much but I have tried my best to make it look presentable.
Well..kaha se start karu yrr...tujhe pta h 09/09/2024...the first day of our college..
pta h jab mai yha aayi thi na mujhe sbne bola tha yha ki ladkiya aisi hoti h
waisi hoti h ..nd I was very scared ki koi merese dosti ni krega...I will
be left all alone nd mai jb aayi thi to baithi bhi akeli hi thi..but thanks
to ma'am jo unhone mujhe tere saath bitha diya aur that was honestly the best thing
that happened to me in college..I was very scared ki tu mujhse baat ni kregi
considering tere phle se dost bn gye the but you never left.....
jab mozzi introduced me with pokemon..I was honestly a bit envious about 
your and Hardik's friendship kyuki ek to missed Kaushik bht jyada dusra 
I felt like you were my friend ....but overtime our bond grew stronger nd I am so happy it did 
kyuki honestly I can't even imagine not having you in my life now...I have never met a person like you in my life
who is so caring ,loving ,funny and dramatic at the same time ...
I really really love you baby nd I hope we will be together for a long time and I will always be there for you no matter what happens.
I love you baby ❤️
Happy Birthday once again.
Yours Forever,
-J`;



let i = 0;

function typeWriter() {

    if (i < letter.length) {

        document.getElementById("typing").innerHTML += letter.charAt(i);

        i++;

        setTimeout(typeWriter, 35);

    }

}

window.onload = () => {

    setTimeout(typeWriter, 1500);

}
const gift = document.getElementById("gift");

gift.addEventListener("click", () => {

    document.getElementById("final-message").style.display = "block";

    gift.innerHTML = "💖";

    createConfetti();

});

function createConfetti() {

    for (let i = 0; i < 150; i++) {

        const confetti = document.createElement("div");

        confetti.innerHTML = ["💖", "✨", "🌸", "🎉"][Math.floor(Math.random() * 4)];

        confetti.style.position = "fixed";

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.top = "-20px";

        confetti.style.fontSize = (15 + Math.random() * 20) + "px";

        confetti.style.zIndex = "9999";

        confetti.style.transition = "4s linear";

        document.body.appendChild(confetti);

        setTimeout(() => {

            confetti.style.top = "110vh";
            confetti.style.transform = `rotate(${Math.random() * 720}deg)`;

        }, 50);

        setTimeout(() => {

            confetti.remove();

        }, 4000);

    }

}
document.getElementById("restart").addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
setInterval(() => {

    const petal = document.createElement("div");

    petal.className = "petal";

    petal.innerHTML = "🌸";

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.animationDuration = (6 + Math.random() * 4) + "s";

    document.querySelector(".petals").appendChild(petal);

    setTimeout(() => {

        petal.remove();

    }, 10000);

}, 500);
// ==========================
// PHOTO POPUP
// ==========================

const popup = document.getElementById("popup");
const popupImg = document.getElementById("popup-img");
const closeBtn = document.getElementById("close");

document.querySelectorAll(".photo img").forEach(img => {

    img.addEventListener("click", () => {

        popup.style.display = "flex";

        popupImg.src = img.src;

    });

});

closeBtn.addEventListener("click", () => {

    popup.style.display = "none";

});

popup.addEventListener("click", (e) => {

    if (e.target === popup) {

        popup.style.display = "none";

    }

});
// ==========================
// MUSIC
// ==========================

const musicBtn = document.getElementById("music-btn");
const music = document.getElementById("bg-music");

let isPlaying = false;

// Set music volume to 55%
music.volume = 0.55;

musicBtn.addEventListener("click", () => {

    if (!isPlaying) {

        music.play();

        musicBtn.innerHTML = "🎶";

        isPlaying = true;

    } else {

        music.pause();

        musicBtn.innerHTML = "🎵";

        isPlaying = false;

    }

});
// INTRO SCREEN
// ==========================

const unlockBtn = document.getElementById("unlock");

unlockBtn.addEventListener("click", () => {

    const name = document
        .getElementById("nickname")
        .value
        .trim()
        .toLowerCase();

    if (
        name === "jigglypuff" ||
        name === "jiglypuff"
    ) {

        document.getElementById("intro-screen").style.opacity = "0";

        setTimeout(() => {

            document.getElementById("intro-screen").style.display = "none";

        }, 800);

    }

    else {

        document.getElementById("hint").innerHTML =
            "❌ Wrong... Think what I always call you. 😂";

    }

});
document.getElementById("nickname").addEventListener("keypress", (e) => {

    if (e.key === "Enter") {

        unlockBtn.click();

    }

});
// ==========================
// LOADING TEXT
// ==========================

const loadingTexts = [
    "Collecting Memories... 📸",
    "Finding Jigglypuff... 🌸",
    "Wrapping Your Gift... 🎁",
    "Almost Ready... 💖"
];

let loadingIndex = 0;

const loadingText = document.getElementById("loading-text");

if (loadingText) {

    setInterval(() => {

        if (loadingIndex < loadingTexts.length) {

            loadingText.innerHTML = loadingTexts[loadingIndex];

            loadingIndex++;

        }

    }, 1200);

}
window.addEventListener("scroll", () => {

    const winScroll = document.documentElement.scrollTop;

    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    const scrolled = (winScroll / height) * 100;

    document.getElementById("progress-bar").style.width = scrolled + "%";

});
const topBtn = document.getElementById("top-btn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}); document.getElementById("secret-heart").addEventListener("click", () => {

    alert("P.S. Thank you for becoming my first college friend. I'll always treasure our friendship. 🌸❤️");

});
document.getElementById("begin").addEventListener("click", function () {

    document.getElementById("chapter1").scrollIntoView({
        behavior: "smooth"
    });

});
