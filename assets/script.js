
const card = document.getElementById('greeting-card');
const video = document.getElementById('rakhi-video');
const playOverlay = document.getElementById('play-overlay');
const confettiContainer = document.getElementById('confetti-container');
const bgElementsContainer = document.getElementById('background-elements');
let isCardOpen = false;

playOverlay.addEventListener('click', () => {
    playOverlay.style.opacity = '0';
    video.play().catch(error => {
        console.error("Video play failed:", error);
        playOverlay.style.opacity = '1';
    });
});

video.addEventListener('ended', () => {
    if (isCardOpen) return;
    card.classList.add('is-flipped');
    isCardOpen = true;
    createConfettiBlast();
});

function createConfettiBlast() {
    const confettiEmojis = ['🌸', '🎉', '✨', '💖', '🎊', '🌹'];
    const numberOfConfetti = 60;

    for (let i = 0; i < numberOfConfetti; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.innerText = confettiEmojis[Math.floor(Math.random() * confettiEmojis.length)];

        const startX = Math.random() * window.innerWidth;
        const startY = Math.random() * window.innerHeight * 0.8;
        const size = Math.random() * 1.5 + 1;
        const animationDuration = Math.random() * 2 + 3;
        const animationDelay = Math.random() * 0.2;

        confetti.style.left = `${startX}px`;
        confetti.style.top = `${startY}px`;
        confetti.style.fontSize = `${size}rem`;
        confetti.style.animationDuration = `${animationDuration}s`;
        confetti.style.animationDelay = `${animationDelay}s`;

        confettiContainer.appendChild(confetti);
        setTimeout(() => confetti.remove(), (animationDuration + animationDelay) * 1000);
    }
}

function createBackgroundElements() {
    const elements = ['🪔', '🎁', '😍🦋', '🦋', '✨', '🎀'];
    const numberOfElements = 25;

    for (let i = 0; i < numberOfElements; i++) {
        const el = document.createElement('div');
        el.classList.add('bg-element');
        el.innerText = elements[Math.floor(Math.random() * elements.length)];

        const size = Math.random() * 2 + 1;
        const horizontalStart = Math.random() * 100;
        const animationDuration = Math.random() * 15 + 10;
        const animationDelay = Math.random() * 25;
        const drift = (Math.random() - 0.5) * 200;

        el.style.fontSize = `${size}rem`;
        el.style.left = `${horizontalStart}vw`;
        el.style.animationDuration = `${animationDuration}s`;
        el.style.animationDelay = `-${animationDelay}s`;
        el.style.setProperty('--drift-x', `${drift}px`);

        bgElementsContainer.appendChild(el);
    }
}

window.onload = function () {
    createBackgroundElements();
};
