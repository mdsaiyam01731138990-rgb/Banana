function createFloatingBananas() {
    const container = document.getElementById('banana-container');
    const bananaEmojis = ['🍌', '🍌', '🍌', '🌴', '🐵'];

    for (let i = 0; i < 15; i++) {
        const banana = document.createElement('div');
        banana.className = 'floating-banana';
        banana.textContent = bananaEmojis[Math.floor(Math.random() * bananaEmojis.length)];
        banana.style.left = Math.random() * 100 + '%';
        banana.style.animationDuration = (Math.random() * 10 + 10) + 's';
        banana.style.animationDelay = Math.random() * 5 + 's';
        banana.style.fontSize = (Math.random() * 2 + 1) + 'rem';
        container.appendChild(banana);
    }
}

let bananaCount = 0;
let countElement = document.getElementById('banana-count');

function collectBanana() {
    bananaCount++;
    countElement.textContent = bananaCount;

    const banana = document.createElement('div');
    banana.className = 'banana-pop';
    banana.textContent = '🍌';
    banana.style.left = Math.random() * window.innerWidth + 'px';
    banana.style.top = Math.random() * window.innerHeight + 'px';
    document.body.appendChild(banana);

    setTimeout(() => banana.remove(), 1000);

    localStorage.setItem('bananaCount', bananaCount);
}

window.addEventListener('load', () => {
    const saved = localStorage.getItem('bananaCount');
    if (saved) {
        bananaCount = parseInt(saved);
        countElement.textContent = bananaCount;
    }
    createFloatingBananas();
    document.getElementById('year').textContent = new Date().getFullYear();
});

function flipCard(card) {
    card.classList.toggle('flipped');
}

let gameRunning = false;
let score = 0;
let playerX = 50;
let bananaY = -50;
let bananaX = 50;
let speed = 2;

function startGame() {
    if (gameRunning) return;
    gameRunning = true;
    score = 0;
    document.getElementById('score').textContent = 'Score: 0';
    document.querySelector('.game-btn').textContent = 'Playing...';

    const gameArea = document.getElementById('game-area');
    const player = document.getElementById('player');
    const banana = document.getElementById('falling-banana');

    banana.style.display = 'block';
    bananaX = Math.random() * 80 + 10;
    banana.style.left = bananaX + '%';

    document.addEventListener('keydown', movePlayer);

    gameArea.addEventListener('touchstart', (e) => {
        const touchX = e.touches[0].clientX;
        const rect = gameArea.getBoundingClientRect();
        const relativeX = (touchX - rect.left) / rect.width * 100;
        playerX = Math.max(10, Math.min(90, relativeX));
        player.style.left = playerX + '%';
    });

    function gameLoop() {
        if (!gameRunning) return;

        bananaY += speed;
        banana.style.top = bananaY + 'px';

        const playerRect = player.getBoundingClientRect();
        const bananaRect = banana.getBoundingClientRect();

        if (
            bananaRect.bottom >= playerRect.top &&
            bananaRect.top <= playerRect.bottom &&
            bananaRect.left < playerRect.right &&
            bananaRect.right > playerRect.left
        ) {
            score++;
            document.getElementById('score').textContent = 'Score: ' + score;
            bananaY = -50;
            bananaX = Math.random() * 80 + 10;
            banana.style.left = bananaX + '%';
            speed += 0.2;

            player.style.transform = 'translateX(-50%) scale(1.3)';
            setTimeout(() => player.style.transform = 'translateX(-50%) scale(1)', 200);
        }

        if (bananaY > 400) {
            bananaY = -50;
            bananaX = Math.random() * 80 + 10;
            banana.style.left = bananaX + '%';
        }

        requestAnimationFrame(gameLoop);
    }

    gameLoop();

    setTimeout(() => {
        gameRunning = false;
        banana.style.display = 'none';
        document.querySelector('.game-btn').textContent = 'Play Again';
        alert('Game Over! You caught ' + score + ' bananas! 🍌');
        document.removeEventListener('keydown', movePlayer);
    }, 30000);
}

function movePlayer(e) {
    const player = document.getElementById('player');
    if (e.key === 'ArrowLeft') {
        playerX = Math.max(10, playerX - 5);
    } else if (e.key === 'ArrowRight') {
        playerX = Math.min(90, playerX + 5);
    }
    player.style.left = playerX + '%';
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

document.querySelector('.hamburger').addEventListener('click', () => {
    const nav = document.querySelector('.nav-links');
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    nav.style.position = 'absolute';
    nav.style.top = '100%';
    nav.style.left = '0';
    nav.style.right = '0';
    nav.style.flexDirection = 'column';
    nav.style.background = 'var(--banana-yellow)';
    nav.style.padding = '1rem';
});