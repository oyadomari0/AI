const gameBoard = document.getElementById('game-board');
const cards = ['A', 'A', 'B', 'B', 'C', 'C', 'D', 'D', 'E', 'E', 'F', 'F', 'G', 'G', 'H', 'H'];
let flippedCards = [];
let matchedCards = [];
let isChecking = false;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function createGameBoard() {
    shuffle(cards);
    for (let i = 0; i < cards.length; i++) {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.value = cards[i];
        card.addEventListener('click', flipCard);
        gameBoard.appendChild(card);
    }
}

function resetGame() {
    gameBoard.innerHTML = '';
    flippedCards = [];
    matchedCards = [];
    isChecking = false;
    createGameBoard();
}

function flipCard() {
    if (isChecking || this.classList.contains('flipped')) {
        return;
    }

    if (flippedCards.length < 2) {
        this.classList.add('flipped');
        this.textContent = this.dataset.value;
        flippedCards.push(this);

        if (flippedCards.length === 2) {
            isChecking = true;
            setTimeout(checkForMatch, 1000);
        }
    }
}

function checkForMatch() {
    const [card1, card2] = flippedCards;
    if (card1.dataset.value === card2.dataset.value) {
        matchedCards.push(card1, card2);
        card1.removeEventListener('click', flipCard);
        card2.removeEventListener('click', flipCard);
        if (matchedCards.length === cards.length) {
            alert('You win!');
        }
    } else {
        card1.classList.remove('flipped');
        card1.textContent = '';
        card2.classList.remove('flipped');
        card2.textContent = '';
    }
    flippedCards = [];
    isChecking = false;
}

createGameBoard();

document.querySelector('button').addEventListener('click', resetGame);
