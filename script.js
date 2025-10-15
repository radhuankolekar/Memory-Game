const gameContainer = document.getElementById('game-container');
const timerDisplay = document.getElementById('timer');
const scoreDisplay = document.getElementById('score');
const restartBtn = document.getElementById('restart-btn');

let cards = ['🍎', '🍌', '🍇', '🍓', '🍒', '🥝', '🍍', '🍉'];
let cardValues = [];
let firstCard = null;
let secondCard = null;
let score = 0;
let time = 0;
let timer;
let lockBoard = false;

// Duplicate and shuffle cards
function setupGame() {
  cardValues = [...cards, ...cards];
  cardValues.sort(() => 0.5 - Math.random());
  gameContainer.innerHTML = '';
  score = 0;
  scoreDisplay.textContent = score;
  time = 0;
  timerDisplay.textContent = time;

  cardValues.forEach(value => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">?</div>
        <div class="card-back">${value}</div>
      </div>
    `;
    card.addEventListener('click', () => flipCard(card, value));
    gameContainer.appendChild(card);
  });

  startTimer();
}

function flipCard(card, value) {
  if (lockBoard || card.classList.contains('flipped')) return;
  card.classList.add('flipped');

  if (!firstCard) {
    firstCard = { card, value };
  } else {
    secondCard = { card, value };
    checkMatch();
  }
}

function checkMatch() {
  lockBoard = true;
  if (firstCard.value === secondCard.value) {
    score += 10;
    scoreDisplay.textContent = score;
    resetFlip();
  } else {
    setTimeout(() => {
      firstCard.card.classList.remove('flipped');
      secondCard.card.classList.remove('flipped');
      resetFlip();
    }, 800);
  }
}

function resetFlip() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;

  // Check if all cards are matched
  if (document.querySelectorAll('.flipped').length === cardValues.length) {
    clearInterval(timer);
    alert(`🎉 You won! Score: ${score} | Time: ${time}s`);
  }
}

function startTimer() {
  clearInterval(timer);
  timer = setInterval(() => {
    time++;
    timerDisplay.textContent = time;
  }, 1000);
}

restartBtn.addEventListener('click', setupGame);

// Start the game on load
setupGame();
