// Happy B'day Vimal C Luke · Birthday Edition
// Edit the birthday letter and personal details in index.html before sharing.

const PASSWORD = "2406";
const scenes = [...document.querySelectorAll(".scene")];

function showScene(id) {
  scenes.forEach(scene => scene.classList.toggle("active", scene.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function confetti(amount = 65) {
  const layer = document.getElementById("confettiLayer");
  const colors = ["#5aa9e6", "#a9dafa", "#ffffff", "#f5a9c5", "#7cc8bd"];
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("i");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = Math.random() * .8 + "s";
    piece.style.animationDuration = (2.2 + Math.random() * 1.8) + "s";
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    layer.appendChild(piece);
    setTimeout(() => piece.remove(), 4500);
  }
}

// Password gate
document.getElementById("passwordForm").addEventListener("submit", event => {
  event.preventDefault();
  const value = document.getElementById("passwordInput").value.trim();
  const message = document.getElementById("passwordMessage");
  if (value === PASSWORD) {
    message.textContent = "Correct! Messi is waiting for you... 🐐";
    startMusic();
    confetti(45);
    setTimeout(() => showScene("cake"), 850);
  } else {
    message.textContent = "Oops! Even Messi can't help you with that. Try again, bro! 😜";
    document.getElementById("passwordInput").value = "";
    document.getElementById("passwordInput").focus();
  }
});

// Messi asks if the birthday boy is excited before revealing the cake.
document.getElementById("cakeYes").addEventListener("click", () => {
  document.getElementById("cakeIntro").classList.add("hidden");
  document.getElementById("cakeCelebration").classList.remove("hidden");
  confetti(45);
});

// Cake interaction: tap the candle to blow it out.
const candle = document.getElementById("candle");
function blowCandle() {
  if (candle.classList.contains("blown")) return;
  candle.classList.add("blown");
  document.getElementById("cakeInstruction").textContent = "Wish made! Candle blown! Now cut that cake! 🎂";
  document.getElementById("cakeNext").disabled = false;
  confetti(75);
}
candle.addEventListener("click", blowCandle);
candle.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); blowCandle(); } });
document.getElementById("cakeNext").addEventListener("click", () => showScene("gift"));

// Gift YES / NO
document.querySelector(".answer-yes").addEventListener("click", () => {
  document.getElementById("giftNo").textContent = "";
  document.getElementById("giftReveal").classList.remove("hidden");
  confetti(55);
});
document.querySelector(".answer-no").addEventListener("click", () => {
  document.getElementById("giftNo").textContent = "HOW DARE YOU! Give it another thought, you idiot! 😂";
});
document.getElementById("giftNext").addEventListener("click", () => showScene("miss"));

// Do you miss her?
document.getElementById("missYes").addEventListener("click", () => {
  document.getElementById("missFeedback").textContent = "Awww! I knew you would! She's waiting for you. ❤️";
  confetti(45);
  setTimeout(() => showScene("letter"), 1100);
});
document.getElementById("missNo").addEventListener("click", () => {
  document.getElementById("missFeedback").textContent = "HOW DARE YOU, IDIOT! Go back and think again! 😂";
});

// Letter reveal
document.getElementById("openLetter").addEventListener("click", () => {
  document.getElementById("letterPaper").classList.remove("hidden");
  document.getElementById("openLetter").classList.add("hidden");
  document.getElementById("letterNext").classList.remove("hidden");
  confetti(25);
});
document.getElementById("letterNext").addEventListener("click", () => {
  showScene("finale");
  confetti(70);
});

// Virtual hug
document.getElementById("hugButton").addEventListener("click", () => {
  document.getElementById("hugMessage").textContent = "HUG DELIVERED! Sending you a million kisses too. 💋❤️";
  confetti(120);
});
document.getElementById("restart").addEventListener("click", () => {
  candle.classList.remove("blown");
  document.getElementById("cakeNext").disabled = true;
  document.getElementById("cakeInstruction").textContent = "Make a wish... then tap the candle to blow it out! 🕯️";
  document.getElementById("giftReveal").classList.add("hidden");
  document.getElementById("giftNo").textContent = "";
  document.getElementById("missFeedback").textContent = "";
  document.getElementById("letterPaper").classList.add("hidden");
  document.getElementById("openLetter").classList.remove("hidden");
  document.getElementById("letterNext").classList.add("hidden");
  document.getElementById("hugMessage").textContent = "";
  showScene("welcome");
});

// Original gentle ambient melody made with Web Audio API.
// It starts only after the visitor interacts, because mobile browsers block autoplay.
let audioContext = null, musicTimer = null, musicOn = false, noteIndex = 0;
const musicButton = document.getElementById("musicToggle");
const melody = [261.63, 329.63, 392.00, 329.63, 293.66, 349.23, 440.00, 349.23];
function playSoftNote(freq, startTime) {
  if (!audioContext) return;
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const filter = audioContext.createBiquadFilter();
  osc.type = "sine";
  osc.frequency.value = freq;
  filter.type = "lowpass";
  filter.frequency.value = 900;
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(0.035, startTime + 0.18);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 1.5);
  osc.connect(filter); filter.connect(gain); gain.connect(audioContext.destination);
  osc.start(startTime); osc.stop(startTime + 1.55);
}
function startMusic() {
  if (musicOn) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) { musicButton.querySelector("span").textContent = "Unavailable"; return; }
    audioContext = audioContext || new AudioCtx();
    audioContext.resume();
    musicOn = true;
    musicButton.classList.add("playing");
    musicButton.querySelector("span").textContent = "Music on";
    playSoftNote(melody[noteIndex++ % melody.length], audioContext.currentTime + .05);
    musicTimer = setInterval(() => {
      if (musicOn) playSoftNote(melody[noteIndex++ % melody.length], audioContext.currentTime + .03);
    }, 850);
  } catch (error) {
    musicButton.querySelector("span").textContent = "Unavailable";
  }
}
function stopMusic() {
  musicOn = false;
  clearInterval(musicTimer);
  musicButton.classList.remove("playing");
  musicButton.querySelector("span").textContent = "Music";
}
musicButton.addEventListener("click", () => musicOn ? stopMusic() : startMusic());
