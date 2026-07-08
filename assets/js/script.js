const weddingDate = new Date(2024, 6, 7, 0, 0, 0); 
function updateCounter() {
    const now = new Date(); const difference = now - weddingDate;
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);
    document.getElementById("days").innerText = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;
}
setInterval(updateCounter, 1000); updateCounter();

function switchGallery(posId) {
    document.querySelectorAll('.gallery-content').forEach(content => content.classList.remove('active'));
    document.querySelectorAll('.trail-node').forEach(node => node.classList.remove('active'));
    document.getElementById(posId).classList.add('active');
    const activeNode = document.querySelector(`[data-target="${posId}"]`);
    if(activeNode) activeNode.classList.add('active');
}

const emojis = ["🌲", "🌲", "☕", "☕", "🏍️", "🏍️", "🍕", "🍕", "🖼️", "🖼️", "📸", "📸"];
let hasFlippedCard = false, lockBoard = false;
let firstCard, secondCard, moves = 0, matchedPairs = 0;
const totalPairs = emojis.length / 2;

function createGameBoard() {
    const gameContainer = document.getElementById('memory-game'); gameContainer.innerHTML = '';
    const shuffledEmojis = [...emojis].sort(() => 0.5 - Math.random());
    shuffledEmojis.forEach((emoji) => {
        const card = document.createElement('div'); card.classList.add('memory-card'); card.dataset.emoji = emoji;
        card.innerHTML = `<div class="card-front">${emoji}</div><div class="card-back"></div>`;
        card.addEventListener('click', flipCard); gameContainer.appendChild(card);
    });
}

function flipCard() {
    if (lockBoard || this === firstCard) return;
    this.classList.add('flip');
    if (!hasFlippedCard) { hasFlippedCard = true; firstCard = this; return; }
    secondCard = this; moves++; document.getElementById('game-moves').innerText = moves;
    firstCard.dataset.emoji === secondCard.dataset.emoji ? disableCards() : unflipCards();
}

function disableCards() {
    firstCard.removeEventListener('click', flipCard); secondCard.removeEventListener('click', flipCard);
    matchedPairs++; if(matchedPairs === totalPairs) handleGameWin(); resetBoardData();
}

function unflipCards() {
    lockBoard = true;
    setTimeout(() => { firstCard.classList.remove('flip'); secondCard.classList.remove('flip'); resetBoardData(); }, 1000);
}

function resetBoardData() { [hasFlippedCard, lockBoard] = [false, false]; [firstCard, secondCard] = [null, null]; }

function handleGameWin() {
    document.getElementById('game-status').innerText = "Hore! Kamu Menang 🎉";
    const lockOverlay = document.getElementById('letters-lock');
    if (lockOverlay) { lockOverlay.style.opacity = '0'; setTimeout(() => { lockOverlay.style.display = 'none'; }, 500); }
    const lettersWrapper = document.getElementById('letters-content-wrapper');
    if (lettersWrapper) { lettersWrapper.style.opacity = '1'; lettersWrapper.style.pointerEvents = 'auto'; }
}

function resetGame() {
    moves = 0; matchedPairs = 0; resetBoardData();
    document.getElementById('game-moves').innerText = '0'; document.getElementById('game-status').innerText = 'Menunggu Dimulai...';
    createGameBoard();
}

// Logika Tab navigasi Surat
function openLetter(evt, letterId) {
    document.querySelectorAll('.letter-inner').forEach(letter => letter.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(letterId).classList.add('active'); evt.currentTarget.classList.add('active');
}
window.onload = function() { createGameBoard(); };