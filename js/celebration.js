/***************************************
 * CONFETTI (existing logic can stay)
 ***************************************/
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
for (let i = 0; i < 250; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 6 + 2,
    d: Math.random() * 4 + 2,
    color: `hsl(${Math.random() * 360},100%,70%)`
  });
}

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
    p.y += p.d;
    if (p.y > canvas.height) p.y = 0;
  });
  requestAnimationFrame(drawConfetti);
}
drawConfetti();

/***************************************
 * VALENTINE COUNTDOWN
 ***************************************/
function updateCountdown() {
  const now = new Date();
  const year = now.getFullYear();
  const valentines = new Date(`${year}-02-14T00:00:00`);

  if (now > valentines) {
    valentines.setFullYear(year + 1);
  }

  const diff = valentines - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);

  document.getElementById("days").innerText = days;
  document.getElementById("hours").innerText = hours;
  document.getElementById("minutes").innerText = minutes;
}

setInterval(updateCountdown, 1000);
updateCountdown();

/***************************************
 * GAME NAVIGATION
 ***************************************/
function openGame(path) {
  window.location.href = path;
}
