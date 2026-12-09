let slideIndex = 0;

function showSlides() {
    const slides = document.getElementsByClassName("slide");
    if (slides.length === 0) {
        return;
    }

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3000);
}

showSlides();

// Progress bar extension: percentage text, Reset button, full state, and button lock at 100%
let progress = 0;
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset-btn");
const bar = document.getElementById("bar");
const progressStatus = document.getElementById("progress-status");

function renderProgress() {
    bar.style.width = progress + "%";
    bar.textContent = progress + "%";

    if (progress >= 100) {
        progress = 100;
        bar.style.width = "100%";
        bar.textContent = "100%";
        progressStatus.textContent = "Registration full!";
        joinBtn.disabled = true;
    } else {
        progressStatus.textContent = progress + "% registered";
        joinBtn.disabled = false;
    }
}

joinBtn.addEventListener("click", function () {
    if (progress < 100) {
        progress = Math.min(100, progress + 10);
        renderProgress();
    }
});

resetBtn.addEventListener("click", function () {
    progress = 0;
    renderProgress();
});

// FAQ extension

const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(function (button) {
    button.addEventListener("click", function () {
        const panel = button.nextElementSibling;
        if (!panel || !panel.classList.contains("content")) {
            return;
        }

        const isOpen = panel.style.display === "block";
        panel.style.display = isOpen ? "none" : "block";
    });
});
