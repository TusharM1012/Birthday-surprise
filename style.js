// ==========================================
// 1. CUSTOMIZE EVERYTHING HERE
// ==========================================
const CONFIG = {
  gfName: "Apurva",
  yourName: "Tushar",
  polaroidPhotos: [
    "assets/photo1.jpg",
    "assets/photo2.jpg",
    "assets/photo3.jpg",
    "assets/photo4.jpg",
    "assets/photo5.jpg",
    "assets/photo6.jpg"
  ],
  puzzlePhoto: "assets/photo2.jpg",
  letterParagraphs: [
    "Hey love ❤️",
    "I don't think I tell you this enough, but having you in my life has been one of the best things that's ever happened to me.",
    "Thank you for being patient with me, making me laugh, listening to my endless talks, and loving me even on the days I'm difficult.",
    "No matter how busy life gets, I hope you always remember one thing... you'll always be my favorite person.",
    "Happy Birthday! I love you more than words can ever explain. ❤️"
  ],
  promises: [
    "Always be your safe place",
    "Never stop making you laugh",
    "Always take your side first",
    "Keep showing up, even on hard days",
    "Make more memories like these with you"
  ]
};

// Apply Names & Content on Load
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".gf-name").forEach(el => el.textContent = CONFIG.gfName);

  // Render Letter
  const letterBox = document.getElementById("letter-content");
  CONFIG.letterParagraphs.forEach(text => {
    const p = document.createElement("p");
    p.textContent = text;
    letterBox.appendChild(p);
  });
  const sign = document.createElement("p");
  sign.className = "letter-sign";
  sign.textContent = `— ${CONFIG.yourName}`;
  letterBox.appendChild(sign);

  // Render Promises
  const promisesList = document.getElementById("promises-list");
  CONFIG.promises.forEach((promise, i) => {
    const label = document.createElement("label");
    label.className = "promise-item";
    label.innerHTML = `<input type="checkbox" checked> <span>${promise}</span>`;
    promisesList.appendChild(label);
  });
});

// ==========================================
// 2. NAVIGATION BETWEEN ROOMS
// ==========================================
function goToScreen(num) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(`screen-${num}`).classList.add("active");

  if (num === 2) startHeartTree();
  if (num === 4) showPolaroids();
  if (num === 6) initScratchCard();
  if (num === 7) initPuzzle();
}

// ==========================================
// 3. SCREEN 2: BLOOMING HEART TREE CANVAS
// ==========================================
function startHeartTree() {
  const canvas = document.getElementById("treeCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const startX = canvas.width > 600 ? canvas.width * 0.62 : canvas.width * 0.5;
  const startY = canvas.height * 0.88;

  // Draw Trunk & Branches recursively
  function drawBranch(x, y, len, angle, width, depth) {
    ctx.beginPath();
    ctx.save();
    ctx.strokeStyle = "#4a2511";
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.translate(x, y);
    ctx.rotate((angle * Math.PI) / 180);
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -len);
    ctx.stroke();

    if (depth <= 0) {
      ctx.restore();
      return;
    }

    setTimeout(() => {
      drawBranch(0, -len, len * 0.78, angle - 22, width * 0.7, depth - 1);
      drawBranch(0, -len, len * 0.78, angle + 22, width * 0.7, depth - 1);
    }, 180);
    ctx.restore();
  }

  drawBranch(startX, startY, canvas.height * 0.16, 0, 12, 6);

  // Bloom Heart Canopy
  setTimeout(() => {
    const colors = ["#ff4d6d", "#ff758f", "#ff8fa3", "#ffb3c1", "#f48fb1", "#f8bbd0"];
    let count = 0;
    const bloomInterval = setInterval(() => {
      for (let i = 0; i < 12; i++) {
        const t = Math.random() * Math.PI * 2;
        const r = Math.sqrt(Math.random()) * 11;
        // Parametric Heart Equation
        const hx = r * 16 * Math.pow(Math.sin(t), 3);
        const hy = -r * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

        drawHeart(
          ctx,
          startX + hx,
          startY - canvas.height * 0.36 + hy,
          6 + Math.random() * 6,
          colors[Math.floor(Math.random() * colors.length)]
        );
      }
      count++;
      if (count > 28) clearInterval(bloomInterval);
    }, 60);
  }, 1100);

  // Typewriter text on left
  typeText("tree-line-1", "made for you, by hand", 40, () => {
    typeText("tree-line-2", "I love you", 70, () => {
      typeText("tree-line-3", "and every ordinary day with you.", 40, () => {
        document.getElementById("tree-next-btn").classList.remove("hidden");
      });
    });
  });
}

function drawHeart(ctx, x, y, size, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x - size / 2, y - size / 2, x - size, y + size / 3, x, y + size);
  ctx.bezierCurveTo(x + size, y + size / 3, x + size / 2, y - size / 2, x, y);
  ctx.fill();
  ctx.restore();
}

function typeText(id, text, speed, callback) {
  const el = document.getElementById(id);
  el.textContent = "";
  let i = 0;
  const timer = setInterval(() => {
    el.textContent += text[i];
    i++;
    if (i >= text.length) {
      clearInterval(timer);
      if (callback) callback();
    }
  }, speed);
}

// ==========================================
// 4. SCREEN 3: GIFT BOX + ROSE BURST
// ==========================================
function openGiftBox() {
  const overlay = document.getElementById("rose-overlay");
  overlay.innerHTML = "";
  const roses = ["🌹", "🌸", "🌺", "🌷", "💐"];

  for (let i = 0; i < 65; i++) {
    const span = document.createElement("span");
    span.className = "floating-rose";
    span.textContent = roses[Math.floor(Math.random() * roses.length)];
    span.style.left = Math.random() * 95 + "vw";
    span.style.top = Math.random() * 95 + "vh";
    span.style.animationDelay = Math.random() * 0.5 + "s";
    overlay.appendChild(span);
  }

  setTimeout(() => {
    goToScreen(4);
    setTimeout(() => (overlay.innerHTML = ""), 1000);
  }, 1500);
}

// ==========================================
// 5. SCREEN 4: POLAROID COLLAGE
// ==========================================
function showPolaroids() {
  const grid = document.getElementById("polaroid-grid");
  grid.innerHTML = "";
  const rotations = ["-4deg", "3deg", "-2deg", "4deg", "-3deg", "2deg"];

  CONFIG.polaroidPhotos.forEach((src, index) => {
    const card = document.createElement("div");
    card.className = "polaroid";
    card.style.setProperty("--rot", rotations[index % rotations.length]);
    card.innerHTML = `<img src="${src}" alt="Memory ${index + 1}">`;
    grid.appendChild(card);

    setTimeout(() => {
      card.classList.add("show");
      if (index === CONFIG.polaroidPhotos.length - 1) {
        document.getElementById("collage-next-btn").classList.remove("hidden");
      }
    }, 350 * (index + 1));
  });
}

// ==========================================
// 6. SCREEN 5: 3D DOOR
// ==========================================
function openDoor() {
  document.querySelector(".door-frame").classList.add("open");
  setTimeout(() => goToScreen(6), 1300);
}

// ==========================================
// 7. SCREEN 6: SCRATCH CARD
// ==========================================
function initScratchCard() {
  const canvas = document.getElementById("scratch-canvas");
  const ctx = canvas.getContext("2d");

  // Gold foil cover
  const grad = ctx.createLinearGradient(0, 0, 300, 300);
  grad.addColorStop(0, "#d4af37");
  grad.addColorStop(0.5, "#f3e5ab");
  grad.addColorStop(1, "#c5a028");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 300, 300);

  ctx.fillStyle = "#6e5210";
  ctx.font = "600 18px Poppins";
  ctx.textAlign = "center";
  ctx.fillText("Scratch Here ✨", 150, 155);

  let isDrawing = false;

  function scratch(e) {
    if (!isDrawing) return;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
  }

  canvas.addEventListener("mousedown", () => (isDrawing = true));
  canvas.addEventListener("mouseup", () => (isDrawing = false));
  canvas.addEventListener("mousemove", scratch);

  canvas.addEventListener("touchstart", () => (isDrawing = true));
  canvas.addEventListener("touchend", () => (isDrawing = false));
  canvas.addEventListener("touchmove", e => {
    e.preventDefault();
    scratch(e);
  });
}

// ==========================================
// 8. SCREEN 7: 3x3 SWAP PUZZLE
// ==========================================
let puzzleOrder = [0, 1, 2, 3, 4, 5, 6, 7, 8];
let selectedTileIndex = null;

function initPuzzle() {
  // Shuffle tiles
  do {
    puzzleOrder.sort(() => Math.random() - 0.5);
  } while (puzzleOrder.every((val, idx) => val === idx));

  renderPuzzle();
}

function renderPuzzle() {
  const board = document.getElementById("puzzle-board");
  board.innerHTML = "";

  puzzleOrder.forEach((pieceIdx, boardPos) => {
    const tile = document.createElement("div");
    tile.className = "puzzle-tile";
    if (selectedTileIndex === boardPos) tile.classList.add("selected");

    const row = Math.floor(pieceIdx / 3);
    const col = pieceIdx % 3;
    tile.style.backgroundImage = `url('${CONFIG.puzzlePhoto}')`;
    tile.style.backgroundPosition = `-${col * 90}px -${row * 90}px`;

    tile.onclick = () => handleTileClick(boardPos);
    board.appendChild(tile);
  });
}

function handleTileClick(pos) {
  if (selectedTileIndex === null) {
    selectedTileIndex = pos;
    renderPuzzle();
  } else {
    // Swap tiles
    [puzzleOrder[selectedTileIndex], puzzleOrder[pos]] = [puzzleOrder[pos], puzzleOrder[selectedTileIndex]];
    selectedTileIndex = null;
    renderPuzzle();

    // Check Win
    if (puzzleOrder.every((val, idx) => val === idx)) {
      document.getElementById("puzzle-status").textContent = "Complete! Just like us ❤️";
      document.getElementById("puzzle-next-btn").classList.remove("hidden");
      confetti({ particleCount: 60, spread: 60, origin: { y: 0.7 } });
    }
  }
}

// ==========================================
// 9. SCREEN 8 & 9: ENVELOPE & VOICE NOTE
// ==========================================
function openEnvelope() {
  document.getElementById("envelope").classList.add("opened");
  setTimeout(() => goToScreen(9), 700);
}

function toggleVoice() {
  const audio = document.getElementById("voice-audio");
  const btn = document.getElementById("play-voice-btn");
  const wave = document.getElementById("waveform");

  if (audio.paused) {
    audio.play();
    btn.textContent = "⏸";
    wave.classList.add("playing");
  } else {
    audio.pause();
    btn.textContent = "▶";
    wave.classList.remove("playing");
  }

  audio.ontimeupdate = () => {
    const mins = Math.floor(audio.currentTime / 60);
    const secs = Math.floor(audio.currentTime % 60).toString().padStart(2, "0");
    document.getElementById("voice-time").textContent = `${mins}:${secs}`;
  };

  audio.onended = () => {
    btn.textContent = "▶";
    wave.classList.remove("playing");
  };
}

// ==========================================
// 10. SCREEN 10: SEAL PROMISES
// ==========================================
function sealPromises() {
  document.getElementById("sealed-stamp").classList.add("stamped");
  document.getElementById("seal-btn").textContent = "Happy Birthday, My Love! 🎉";
  confetti({
    particleCount: 120,
    spread: 80,
    origin: { y: 0.6 }
  });
}