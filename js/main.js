/***************************************
 * FLOATING EMOJIS
 ***************************************/
const heartsContainer = document.querySelector(".hearts-container");
const emojis = ["❤️", "💖", "🌹", "💕", "💘"];

for (let i = 0; i < 80; i++) {
  const span = document.createElement("span");
  span.innerText = emojis[Math.floor(Math.random() * emojis.length)];
  span.style.left = Math.random() * 100 + "vw";
  span.style.fontSize = 18 + Math.random() * 22 + "px";
  span.style.animationDuration = 6 + Math.random() * 6 + "s";
  span.style.animationDelay = Math.random() * 5 + "s";
  heartsContainer.appendChild(span);
}

/***************************************
 * YES BUTTON
 ***************************************/
document.getElementById("yesBtn").onclick = () => {
  window.location.href = "celebration.html";
};

/***************************************
 * NO BUTTON – EDGE-HUGGING SHIELD
 ***************************************/
const noBtn = document.getElementById("noBtn");
noBtn.style.position = "absolute";

const SHIELD_GAP = 6;      // extremely close to button
const MOVE_STEP = 4;
const SCREEN_PADDING = 10;

let btnX = noBtn.offsetLeft;
let btnY = noBtn.offsetTop;
let mouseX = 0;
let mouseY = 0;

document.addEventListener("mousemove", e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function distanceToRect(px, py, rect) {
  const dx = Math.max(rect.left - px, 0, px - rect.right);
  const dy = Math.max(rect.top - py, 0, py - rect.bottom);
  return Math.sqrt(dx * dx + dy * dy);
}

function animate() {
  const rect = noBtn.getBoundingClientRect();
  const dist = distanceToRect(mouseX, mouseY, rect);

  if (dist < SHIELD_GAP) {
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = cx - mouseX;
    const dy = cy - mouseY;
    const len = Math.hypot(dx, dy) || 1;

    btnX += (dx / len) * MOVE_STEP;
    btnY += (dy / len) * MOVE_STEP;
  }

  btnX = Math.max(SCREEN_PADDING,
    Math.min(window.innerWidth - rect.width - SCREEN_PADDING, btnX));
  btnY = Math.max(SCREEN_PADDING,
    Math.min(window.innerHeight - rect.height - SCREEN_PADDING, btnY));

  noBtn.style.left = btnX + "px";
  noBtn.style.top = btnY + "px";

  requestAnimationFrame(animate);
}

animate();
