/* =========================
   DARK / LIGHT THEME TOGGLE
========================= */

const toggleBtn = document.getElementById("theme-toggle");

if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("light");

        if (document.body.classList.contains("light")) {
            toggleBtn.innerHTML = "🌙";
        } else {
            toggleBtn.innerHTML = "☀️";
        }
    });
}

/* =========================
   TYPING ANIMATION (SMOOTH)
========================= */

const typingElement = document.getElementById("typing-text");

const text = "Java Full Stack Developer";
let index = 0;

function typeEffect() {
    if (!typingElement) return;

    typingElement.innerHTML = text.substring(0, index);

    index++;

    if (index > text.length) {
        index = 0;
    }
}

setInterval(typeEffect, 120);

/* =========================
   SMOOTH SCROLL NAVIGATION
========================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

/* =========================
   SCROLL REVEAL ANIMATION
========================= */

window.addEventListener("scroll", () => {
    const sections = document.querySelectorAll(".section");

    const scrollTop = window.scrollY;

    sections.forEach(sec => {
        const offset = sec.offsetTop - 400;

        if (scrollTop > offset) {
            sec.style.opacity = "1";
            sec.style.transform = "translateY(0)";
            sec.style.transition = "0.6s ease";
        } else {
            sec.style.opacity = "0.6";
            sec.style.transform = "translateY(30px)";
        }
    });
});