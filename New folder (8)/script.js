const lines = [
  "Hey beautiful 💖",
  "You make every moment shine ✨",
  "Your smile means the world to me 😊",
  "I made this just to make you smile 💕",
  "Every heartbeat whispers your name 💞",
  "And I just want to ask..."
];

let i = 0;
const t = document.getElementById("text");
const waiting = document.getElementById("waiting");

document.getElementById("start").onclick = () => {
  document.getElementById("start").style.display = "none";
  showNext();
};

function showNext() {
  if (i < lines.length) {
    t.textContent = lines[i++];
    setTimeout(showNext, 4000);
  } else showEnd();
}

function showEnd() {
  hearts();
  t.innerHTML = `Do you like me Mubeena? 💞<div class="yesno">
  <button id="yes">Yes 😍</button>
  <button id="no">No 😅</button></div>`;

  document.getElementById("yes").onclick = startGameFlow;

  const no = document.getElementById("no");
  no.onmouseover = () => {
    no.style.position = "absolute";
    no.style.left = Math.random() * 80 + "%";
    no.style.top = Math.random() * 80 + "%";
  };
}

function startGameFlow() {
  waiting.style.display = "block";
  waiting.textContent = "So why are you waiting for it Mubeena? 💘";

  setTimeout(() => {
    waiting.style.display = "none";
    t.innerHTML = `<p style="font-size:22px;">Catch the 💖 hearts!</p>
    <p id="score">Score: 0</p>`;

    startGame();
  }, 2000);
}

// Mini-game
function startGame() {
  let score = 0;

  const game = setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart-game";
    heart.textContent = "💖";
    heart.style.left = Math.random() * 90 + "%";
    heart.style.top = Math.random() * 80 + "%";
    document.body.appendChild(heart);

    heart.onclick = () => {
      score++;
      document.getElementById("score").textContent = "Score: " + score;
      heart.remove();
    };

    setTimeout(() => heart.remove(), 1500);
  }, 700);

  // Game duration = 20 seconds
  setTimeout(() => {
    clearInterval(game);
    document.querySelectorAll(".heart-game").forEach(h => h.remove());
    t.innerHTML = "";

    // Show final messages one by one with fade-in
    const messages = [
      `Game over Mubeena! 💘 Your score: ${score}`,
      "I have a feeling for you Mubeena… that I really 💞",
      "I love you Mubeena ❤️"
    ];

    messages.forEach((msg, index) => {
      setTimeout(() => {
        const p = document.createElement("p");
        p.className = "fade-in";
        p.style.fontSize = index === 0 ? "24px" : index === 1 ? "22px" : "28px";
        p.style.marginBottom = "10px";
        if(index === 2) p.style.color = "#ffb3da";
        p.textContent = msg;
        t.appendChild(p);
        hearts();
      }, index * 4000); // 4s delay between messages
    });

  }, 20000);
}

// Floating hearts
function hearts() {
  const heart = document.createElement("div");
  heart.textContent = "💖";
  heart.style.position = "absolute";
  heart.style.left = Math.random() * 100 + "%";
  heart.style.top = "100%";
  heart.style.fontSize = Math.random() * 25 + 20 + "px";
  heart.style.animation = "floatUp 3s linear forwards";
  document.getElementById("hearts").appendChild(heart);
  setTimeout(() => heart.remove(), 3000);
}