// DOM Elements
const gameBoard = document.getElementById('game-board');
const player1ScoreElem = document.getElementById('player1-score');
const player2ScoreElem = document.getElementById('player2-score');
const turnDisplayElem = document.getElementById('turn-display');
const gameResultElem = document.getElementById('game-result');
const resetButton = document.getElementById('reset-button');

// Game constants and state variables
const cards = ['1', '1', '2', '2', '3', '3', '4', '4', '5', '5', '6', '6', '7', '7', '8', '8'];
let flippedCards = [];
let matchedCards = [];
let isChecking = false; // Prevents clicking more than 2 cards at once
let currentPlayer = 1;
let scores = { player1: 0, player2: 0 };

// Fisher-Yates shuffle algorithm
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Create and display the game board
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

// Reset the game to its initial state
function resetGame() {
    // Clear the board
    gameBoard.innerHTML = '';

    // Reset state variables
    flippedCards = [];
    matchedCards = [];
    isChecking = false;
    currentPlayer = 1;
    scores = { player1: 0, player2: 0 };

    // Reset displays
    gameResultElem.textContent = '';
    updateDisplay();

    // Recreate the board
    createGameBoard();
}

// Update score and turn displays
function updateDisplay() {
    player1ScoreElem.textContent = scores.player1;
    player2ScoreElem.textContent = scores.player2;
    turnDisplayElem.textContent = `Player ${currentPlayer}'s Turn`;
}

// Switch turns between players
function switchTurn() {
    currentPlayer = currentPlayer === 1 ? 2 : 1;
    updateDisplay();
}

// Handle card flipping logic
function flipCard() {
    // Guard clauses: prevent action if checking, card is already flipped, or already matched
    if (isChecking || this.classList.contains('flipped') || this.classList.contains('matched')) {
        return;
    }

    if (flippedCards.length < 2) {
        // Flip the card
        this.classList.add('flipped');
        this.textContent = this.dataset.value;
        flippedCards.push(this);

        // If two cards are flipped, check for a match
        if (flippedCards.length === 2) {
            isChecking = true;
            setTimeout(checkForMatch, 1200); // Increased delay to see the cards
        }
    }
}

// Check if the two flipped cards are a match
function checkForMatch() {
    const [card1, card2] = flippedCards;

    if (card1.dataset.value === card2.dataset.value) {
        // It's a match
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedCards.push(card1, card2);

        // Update score for the current player
        if (currentPlayer === 1) {
            scores.player1++;
        } else {
            scores.player2++;
        }

        updateDisplay();

        // Check for game over
        if (matchedCards.length === cards.length) {
            endGame();
        }

    } else {
        // Not a match, flip them back
        card1.classList.remove('flipped');
        card1.textContent = '';
        card2.classList.remove('flipped');
        card2.textContent = '';
        // Switch to the next player
        switchTurn();
    }

    // Reset for the next turn
    flippedCards = [];
    isChecking = false;
}

// End the game and display the winner
function endGame() {
    if (scores.player1 > scores.player2) {
        gameResultElem.textContent = 'Player 1 Wins!';
    } else if (scores.player2 > scores.player1) {
        gameResultElem.textContent = 'Player 2 Wins!';
    } else {
        gameResultElem.textContent = "It's a Draw!";
    }
}

// Initial setup
resetButton.addEventListener('click', resetGame);
createGameBoard();
updateDisplay();
