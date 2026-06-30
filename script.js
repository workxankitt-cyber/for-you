const countdown = document.getElementById("countdown");
const anniversaryInput = document.getElementById("anniversary");
const setDateBtn = document.getElementById("setDate");
const themeToggle = document.getElementById("toggleTheme");
const playPause = document.getElementById("playPause");
const openLetter = document.getElementById("openLetter");
const yesBtn = document.getElementById("yesBtn");
const maybeBtn = document.getElementById("maybeBtn");
const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");
const quoteText = document.getElementById("quoteText");

const anniversaryKey = "proposalAnniversary";
const themeKey = "proposalTheme";
let audioContext = null;
let musicTimer = null;
let isPlaying = false;
const quoteMessages = [
  "Love is the gentle art of making memories out of every heartbeat.",
  "Our love is a garden that grows sweeter with every sunrise.",
  "You are the rose in my heart and the sunshine in my soul.",
  "Together we bloom into a forever that feels like home."
];
let quoteIndex = 0;

function getSavedDate() {
  return localStorage.getItem(anniversaryKey) || "2022-06-30";
}

function saveDate(value) {
  localStorage.setItem(anniversaryKey, value);
}

function updateCountdown() {
  const anniversary = new Date(getSavedDate());
  const now = new Date();
  const elapsed = Math.max(0, now - anniversary);
  const seconds = Math.floor(elapsed / 1000);
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;
  countdown.textContent = `${days}d ${hours}h ${minutes}m ${remainingSeconds}s`;
}

function initializeCountdown() {
  anniversaryInput.value = getSavedDate();
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

function setTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem(themeKey, theme);
}

function initializeTheme() {
  const savedTheme = localStorage.getItem(themeKey) || "light";
  setTheme(savedTheme);
}

function setFadeInObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  document.querySelectorAll(".fade-item").forEach((item) => observer.observe(item));
}

function createFloatingHearts() {
  const container = document.querySelector(".hero");
  for (let i = 0; i < 28; i += 1) {
    const heart = document.createElement("span");
    heart.className = "heart-float";
    const size = 8 + Math.random() * 12;
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.bottom = `${-20 - Math.random() * 40}px`;
    heart.style.animation = `floatUp ${8 + Math.random() * 8}s ease-in forwards, drift ${4 + Math.random() * 4}s ease-in-out infinite`;
    heart.style.opacity = `${0.2 + Math.random() * 0.8}`;
    heart.style.animationDelay = `${Math.random() * 6}s`;
    container.appendChild(heart);
  }
}

function setupPetals() {
  const container = document.querySelector(".hero");
  for (let i = 0; i < 18; i += 1) {
    const petal = document.createElement("div");
    petal.className = "petal-floating";
    const size = 14 + Math.random() * 20;
    petal.style.width = `${size}px`;
    petal.style.height = `${size * 1.6}px`;
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.bottom = `${-20 - Math.random() * 50}px`;
    petal.style.background = `radial-gradient(circle at top, rgba(255, 230, 241, 0.98), rgba(255, 171, 204, 0.75))`;
    petal.style.borderRadius = `50% 35% 50% 35%`;
    petal.style.transform = `rotate(${Math.random() * 360}deg)`;
    petal.style.animation = `floatUp ${10 + Math.random() * 10}s linear forwards`;
    petal.style.animationDelay = `${Math.random() * 4}s`;
    container.appendChild(petal);
  }
}

function makeMusicNode(frequency, startTime, duration, gainValue) {
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  osc.type = "sine";
  osc.frequency.value = frequency;
  gain.gain.setValueAtTime(0, startTime);
  gain.gain.linearRampToValueAtTime(gainValue, startTime + 0.1);
  gain.gain.linearRampToValueAtTime(0, startTime + duration);
  osc.connect(gain).connect(audioContext.destination);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.2);
}

function scheduleMusic() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  const startTime = audioContext.currentTime + 0.1;
  const chord = [220, 277, 330, 440];
  chord.forEach((freq) => makeMusicNode(freq, startTime, 6.1, 0.04));
}

function startMusic() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioContext.state === "suspended") {
    audioContext.resume();
  }
  scheduleMusic();
  musicTimer = setInterval(scheduleMusic, 7200);
  isPlaying = true;
  playPause.textContent = "⏸️";
}

function stopMusic() {
  isPlaying = false;
  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
  playPause.textContent = "▶️";
}

function playPauseMusic() {
  if (isPlaying) {
    stopMusic();
  } else {
    startMusic();
  }
}

function smoothScrollTo(target) {
  document.querySelector(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function showPopup() {
  popup.classList.remove("hidden");
}

function hidePopup() {
  popup.classList.add("hidden");
}

function createConfetti() {
  const count = 60;
  const colors = ["#ff5c96", "#ffb0d4", "#ffe2ed", "#ff6f8c"];
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = `${2 + Math.random() * 1.5}s`;
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}

function celebrate() {
  createConfetti();
  showPopup();
  if (!isPlaying) {
    startMusic();
  }
}

function moveMaybeButton() {
  const parent = maybeBtn.parentElement;
  const parentRect = parent.getBoundingClientRect();
  const btnRect = maybeBtn.getBoundingClientRect();
  const maxX = parentRect.width - btnRect.width;
  const maxY = parentRect.height - btnRect.height;
  const x = Math.random() * Math.min(maxX, 120) - 30;
  const y = Math.random() * Math.min(maxY, 40) - 20;
  maybeBtn.style.transform = `translate(${x}px, ${y}px)`;
}

function animateQuote() {
  const message = quoteMessages[quoteIndex];
  quoteText.textContent = "";
  let index = 0;
  const interval = setInterval(() => {
    if (index < message.length) {
      quoteText.textContent += message[index];
      index += 1;
    } else {
      clearInterval(interval);
      quoteIndex = (quoteIndex + 1) % quoteMessages.length;
      setTimeout(animateQuote, 3200);
    }
  }, 65);
}

function initializeEvents() {
  setDateBtn.addEventListener("click", () => {
    if (anniversaryInput.value) {
      saveDate(anniversaryInput.value);
      updateCountdown();
    }
  });

  themeToggle.addEventListener("click", () => {
    setTheme(document.body.classList.contains("dark") ? "light" : "dark");
  });

  playPause.addEventListener("click", playPauseMusic);

  openLetter.addEventListener("click", () => smoothScrollTo("#letter"));
  yesBtn.addEventListener("click", celebrate);
  maybeBtn.addEventListener("mouseenter", moveMaybeButton);
  maybeBtn.addEventListener("click", moveMaybeButton);
  closePopup.addEventListener("click", hidePopup);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") hidePopup();
  });
}

function buildFloatingElements() {
  createFloatingHearts();
  setupPetals();
}

function hideLoader() {
  const loader = document.getElementById("loader");
  loader.classList.add("hidden");
  setTimeout(() => loader.remove(), 600);
}

window.addEventListener("load", () => {
  initializeTheme();
  initializeCountdown();
  setFadeInObserver();
  initializeEvents();
  animateQuote();
  buildFloatingElements();
  setTimeout(hideLoader, 1600);
});
