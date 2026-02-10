const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const questionContainer = document.getElementById('question-container');
const celebrationContainer = document.getElementById('celebration-container');
const rejectionMessage = document.getElementById('rejection-message');
const heartsContainer = document.getElementById('hearts-container');

let noCount = 0;
let yesBtnSize = 1;

const rejectionMessages = [
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "Last chance!",
    "You're breaking my heart!"
];

noBtn.addEventListener('click', () => {
    noCount++;
    yesBtnSize += 0.5;
    yesBtn.style.transform = `scale(${yesBtnSize})`;

    if (noCount <= rejectionMessages.length) {
        rejectionMessage.textContent = rejectionMessages[noCount - 1];
    }

    if (noCount >= 5) {
        noBtn.classList.add('hidden');
        rejectionMessage.textContent = "I knew you'd say yes!";
    }
});

yesBtn.addEventListener('click', () => {
    questionContainer.classList.add('hidden');
    celebrationContainer.classList.remove('hidden');
    createHearts();
});

const heartColors = ['#ffc1cc', '#ff99aa', '#ff6688', '#ff3366', '#c2185b'];

function createHearts() {
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        const color = heartColors[Math.floor(Math.random() * heartColors.length)];
        heart.style.left = `${Math.random() * 100}vw`;
        heart.style.animationDuration = `${Math.random() * 2 + 8}s`; // 8-10s duration
        heart.style.setProperty('--heart-color', color);
        
        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 10000); // remove after 10s
    }, 300);
}
