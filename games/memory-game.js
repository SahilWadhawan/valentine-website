const emojis = [
  "❤️","❤️","🌹","🌹","🧸","🧸","💖","💖",
  "💕","💕","💘","💘","🐻","🐻","🎁","🎁"
];

const board = document.getElementById("board");
const messageEl = document.getElementById("message");
const bigHeart = document.getElementById("bigHeart");

let flipped = [];
let matched = 0;
let lock = false;

// Shuffle cards
emojis.sort(() => Math.random() - 0.5);

emojis.forEach(symbol => {
  const card = document.createElement("div");
  card.className = "card";
  card.dataset.symbol = symbol;

  card.onclick = () => {
    if (lock || card.classList.contains("flipped")) return;

    card.classList.add("flipped");
    card.innerText = symbol;
    flipped.push(card);

    if (flipped.length === 2) {
      lock = true;
      setTimeout(checkMatch, 700);
    }
  };

  board.appendChild(card);
});

function checkMatch() {
  if (flipped[0].dataset.symbol === flipped[1].dataset.symbol) {
    matched += 2;
  } else {
    flipped.forEach(c => {
      c.classList.remove("flipped");
      c.innerText = "";
    });
  }

  flipped = [];
  lock = false;

  // WIN CONDITION
  if (matched === emojis.length) {
    messageEl.innerText = "You found Sahil’s Heart 💖";

    // ❤️ Show big beating heart
    bigHeart.classList.add("show");
  }
}
