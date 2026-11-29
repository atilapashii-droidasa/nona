const photos = document.querySelectorAll('.gallery img');

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close');

photos.forEach(photo => {
    photo.addEventListener('click', () => {
        lightboxImg.src = photo.src;
        lightbox.classList.add('active');
    });
});

closeBtn.addEventListener('click', () => {
    lightbox.classList.remove('active');
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        lightbox.classList.remove('active');
    }
});
document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector("#loginBtn");
    const password = document.querySelector("#passwordInput");

    if (!button || !password) return;

    button.addEventListener("click", () => {
        if (password.value === "nona2026") {
            document.querySelector("#loginScreen").style.display = "none";
            document.querySelector("#mainContent").style.display = "block";
        } else {
            alert("Password is incorrect!");
        }
    });
});
document.addEventListener("DOMContentLoaded", function () {
    const music = document.getElementById("bgMusic");
    const btn = document.getElementById("musicBtn");

    btn.onclick = function () {
        if (music.paused) {
            music.play().then(() => {
                btn.textContent = "♫ Pause Music";
            }).catch(() => {
                alert("Music file not found!");
            });
        } else {
            music.pause();
            btn.textContent = "♫ Play Music";
        }
    };
});
setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.innerHTML = "♥";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}, 500);