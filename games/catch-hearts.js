const game = document.getElementById("game");
const basket = document.getElementById("basket");
const scoreEl = document.getElementById("score");
const livesEl = document.getElementById("lives");
const gameOverEl = document.getElementById("gameOver");
const finalScoreEl = document.getElementById("finalScore");
const retryBtn = document.getElementById("retryBtn");

let score, lives, gameRunning, heartInterval;

// Initialize / Restart game
function initGame() {
  score = 0;
  lives = 5;
  gameRunning = true;
  scoreEl.innerText = score;
  gameOverEl.style.display = "none";
  livesEl.innerHTML = "";

  // Create life boxes
  for (let i = 0; i < 5; i++) {
    const box = document.createElement("div");
    box.className = "life-box";
    box.innerText = "❤️";
    livesEl.appendChild(box);
  }

  // Remove leftover hearts
  document.querySelectorAll(".heart").forEach(h => h.remove());

  clearInterval(heartInterval);
  heartInterval = setInterval(createHeart, 900);
}

initGame();

// Basket movement
document.addEventListener("mousemove", e => {
  basket.style.left = e.clientX - basket.offsetWidth / 2 + "px";
});

// Falling hearts
function createHeart() {
  if (!gameRunning) return;

  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerText = "❤️";
  heart.style.left = Math.random() * (window.innerWidth - 30) + "px";
  heart.style.top = "-30px";
  game.appendChild(heart);

  const fall = setInterval(() => {
    heart.style.top = heart.offsetTop + 4 + "px";

    const heartRect = heart.getBoundingClientRect();
    const basketRect = basket.getBoundingClientRect();

    // Catch
    if (
      heartRect.bottom >= basketRect.top &&
      heartRect.left <= basketRect.right &&
      heartRect.right >= basketRect.left
    ) {
      score++;
      scoreEl.innerText = score;
      heart.remove();
      clearInterval(fall);
    }

    // Miss
    if (heart.offsetTop > window.innerHeight) {
      heart.remove();
      clearInterval(fall);
      loseLife();
    }
  }, 20);
}

function loseLife() {
  lives--;
  const lifeBoxes = document.querySelectorAll(".life-box");
  lifeBoxes[lives].classList.add("empty");

  if (lives === 0) endGame();
}

function endGame() {
  gameRunning = false;
  clearInterval(heartInterval);
  finalScoreEl.innerText = score;
  gameOverEl.style.display = "flex";
}

retryBtn.onclick = initGame;
