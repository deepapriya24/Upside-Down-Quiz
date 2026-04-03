// ═══════════════════════════════════════════
//  THE UPSIDE DOWN QUIZ — script.js
// ═══════════════════════════════════════════

// ─── Question Bank ───────────────────────────
const QUESTION_BANK = {
  "stranger-things": {
    name: "Stranger Things",
    icon: "🔦",
    color: "#cc1212",
    questions: [
      { q: "What is the name of the parallel dimension in Stranger Things?", opts: ["The Shadow Realm", "The Upside Down", "The Dark Mirror", "The Void"], ans: 1 },
      { q: "Which government lab conducts experiments in Hawkins, Indiana?", opts: ["Hawkins National Lab", "Hawkins Lab", "Hawkins Energy Lab", "Hawkins Research Center"], ans: 1 },
      { q: "What is Eleven's real first name?", opts: ["Emma", "Jane", "Sara", "Lily"], ans: 1 },
      { q: "What is the name of the creature in Season 1?", opts: ["The Shadow Monster", "The Mind Flayer", "The Demogorgon", "The Demodog"], ans: 2 },
      { q: "Which character is known for his love of D&D and sci-fi?", opts: ["Mike", "Lucas", "Dustin", "Will"], ans: 2 },
      { q: "What song does Max use to escape the Mind Flayer in Season 4?", opts: ["Running Up That Hill", "Wuthering Heights", "Under Pressure", "Don't You Forget About Me"], ans: 0 },
      { q: "Who plays Eleven in Stranger Things?", opts: ["Sadie Sink", "Millie Bobby Brown", "Finn Wolfhard", "Caleb McLaughlin"], ans: 1 },
      { q: "What is the name of the Russian prison where Hopper is held in Season 4?", opts: ["Camp 36", "Gulag Beta", "The Russian Base", "Kamchatka"], ans: 3 },
      { q: "Which character works at Hawkins Lab and helps the kids?", opts: ["Dr. Owens", "Dr. Brenner", "Agent Stinson", "Dr. Clarke"], ans: 1 },
      { q: "What year is Stranger Things Season 1 set in?", opts: ["1980", "1983", "1985", "1988"], ans: 1 },
    ]
  },
  "80s-culture": {
    name: "80s Pop Culture",
    icon: "📼",
    color: "#f5c518",
    questions: [
      { q: "Which 1982 film features a friendly alien left behind on Earth?", opts: ["Gremlins", "E.T. The Extra-Terrestrial", "Batteries Not Included", "Flight of the Navigator"], ans: 1 },
      { q: "What was the best-selling video game console of the 1980s?", opts: ["Atari 2600", "Commodore 64", "Nintendo Entertainment System", "Sega Master System"], ans: 2 },
      { q: "Which band sang 'Don't You (Forget About Me)' for The Breakfast Club?", opts: ["Duran Duran", "Tears for Fears", "Simple Minds", "The Cure"], ans: 2 },
      { q: "Which toy was the most wanted Christmas gift of 1983?", opts: ["He-Man", "Transformers", "Cabbage Patch Kids", "My Little Pony"], ans: 2 },
      { q: "What movie features the line 'Life moves pretty fast. If you don't stop and look around once in a while, you could miss it'?", opts: ["Sixteen Candles", "Ferris Bueller's Day Off", "The Breakfast Club", "Pretty in Pink"], ans: 1 },
      { q: "Which Michael Jackson album sold over 66 million copies, becoming the best-selling album of all time?", opts: ["Off the Wall", "Bad", "Thriller", "Dangerous"], ans: 2 },
      { q: "Which 1984 film starred Arnold Schwarzenegger as a machine sent from the future?", opts: ["Predator", "Total Recall", "RoboCop", "The Terminator"], ans: 3 },
      { q: "What was the name of the hit 1980 arcade game featuring a yellow character eating dots?", opts: ["Donkey Kong", "Space Invaders", "Pac-Man", "Frogger"], ans: 2 },
      { q: "Which TV show set in the 1980s features a Miami vice cop duo?", opts: ["Magnum P.I.", "Miami Vice", "Simon & Simon", "Knight Rider"], ans: 1 },
      { q: "What iconic toy allowed kids to twist and align colored squares in the 1980s?", opts: ["Simon", "Rubik's Cube", "Spirograph", "Etch A Sketch"], ans: 1 },
    ]
  },
  "science": {
    name: "Science & Space",
    icon: "🔬",
    color: "#00c9b1",
    questions: [
      { q: "What is the speed of light in a vacuum?", opts: ["200,000 km/s", "299,792 km/s", "310,000 km/s", "150,000 km/s"], ans: 1 },
      { q: "What is the powerhouse of the cell?", opts: ["Nucleus", "Ribosome", "Golgi apparatus", "Mitochondria"], ans: 3 },
      { q: "Which planet has the most moons in our solar system?", opts: ["Jupiter", "Saturn", "Uranus", "Neptune"], ans: 1 },
      { q: "What is the chemical symbol for gold?", opts: ["Go", "Gd", "Au", "Ag"], ans: 2 },
      { q: "What force keeps planets in orbit around the sun?", opts: ["Magnetism", "Electromagnetism", "Gravity", "Nuclear force"], ans: 2 },
      { q: "How many bones are in the adult human body?", opts: ["196", "206", "216", "226"], ans: 1 },
      { q: "What is the hardest natural substance on Earth?", opts: ["Quartz", "Titanium", "Diamond", "Graphene"], ans: 2 },
      { q: "Which scientist proposed the theory of general relativity?", opts: ["Isaac Newton", "Niels Bohr", "Albert Einstein", "Max Planck"], ans: 2 },
      { q: "What is the largest organ in the human body?", opts: ["Liver", "Lungs", "Brain", "Skin"], ans: 3 },
      { q: "What is the most abundant gas in Earth's atmosphere?", opts: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"], ans: 2 },
    ]
  },
  "horror": {
    name: "Horror Movies",
    icon: "👁️",
    color: "#8b00ff",
    questions: [
      { q: "In 'The Shining', what does Jack Torrance type repeatedly?", opts: ["I am coming for you", "All work and no play makes Jack a dull boy", "Here's Johnny", "Redrum"], ans: 1 },
      { q: "What is the name of the killer in the Friday the 13th franchise?", opts: ["Michael Myers", "Freddy Krueger", "Jason Voorhees", "Leatherface"], ans: 2 },
      { q: "In 'It', what form does Pennywise frequently take besides a clown?", opts: ["Spider", "Snake", "Mummy", "Werewolf"], ans: 0 },
      { q: "Which 1968 Romero film is credited with defining the modern zombie genre?", opts: ["Dawn of the Dead", "Night of the Living Dead", "Day of the Dead", "The Crazies"], ans: 1 },
      { q: "In 'A Nightmare on Elm Street', what is Freddy Krueger's weapon of choice?", opts: ["Chainsaw", "Machete", "Razor-blade glove", "Sledgehammer"], ans: 2 },
      { q: "What possessed object terrorizes the family in 'Annabelle'?", opts: ["A clown doll", "A music box", "A porcelain doll", "A puppet"], ans: 2 },
      { q: "In 'Get Out', what is the name of the procedure that replaces the victim's consciousness?", opts: ["The Grafting", "The Sunken Place", "The Coagula", "The Transfer"], ans: 2 },
      { q: "Which actress starred in both the original 'Halloween' and 'Halloween' (2018)?", opts: ["Neve Campbell", "Sigourney Weaver", "Jamie Lee Curtis", "Heather Langenkamp"], ans: 2 },
      { q: "In 'The Conjuring', which real-life paranormal investigators are portrayed?", opts: ["The Warrens", "The Ghostbusters", "The Lutzs", "The Perrons"], ans: 0 },
      { q: "What creature is the main antagonist in 'Alien' (1979)?", opts: ["The Predator", "The Thing", "The Xenomorph", "The Cloverfield Monster"], ans: 2 },
    ]
  }
};

const LETTERS = ["A", "B", "C", "D"];
const TIMER_SECS = 15;
const TIMER_CIRC = 163.36; // 2π × 26

// ─── State ───────────────────────────────────
let state = {
  category:    null,
  questions:   [],
  current:     0,
  score:       0,
  results:     [],   // 'correct' | 'wrong' | 'timeout'
  timer:       null,
  timeLeft:    TIMER_SECS,
  answered:    false,
};

// ─── DOM refs ────────────────────────────────
const screenHome    = document.getElementById("screenHome");
const screenQuiz    = document.getElementById("screenQuiz");
const screenResults = document.getElementById("screenResults");

const categoryGrid  = document.getElementById("categoryGrid");
const btnStartHome  = document.getElementById("btnStartHome");
const pickHint      = document.getElementById("pickHint");

const catBadge      = document.getElementById("catBadge");
const qCounter      = document.getElementById("qCounter");
const scorePill     = document.getElementById("scorePill");
const progressFill  = document.getElementById("progressFill");
const progressGhost = document.getElementById("progressGhost");
const timerNum      = document.getElementById("timerNum");
const ringFill      = document.getElementById("ringFill");
const qCard         = document.getElementById("qCard");
const qTag          = document.getElementById("qTag");
const qText         = document.getElementById("qText");
const optionsGrid   = document.getElementById("optionsGrid");
const feedbackBar   = document.getElementById("feedbackBar");
const feedbackIcon  = document.getElementById("feedbackIcon");
const feedbackMsg   = document.getElementById("feedbackMsg");

const resultsEmoji  = document.getElementById("resultsEmoji");
const resultsTitle  = document.getElementById("resultsTitle");
const resultsSub    = document.getElementById("resultsSub");
const scoreBig      = document.getElementById("scoreBig");
const scoreDenom    = document.getElementById("scoreDenom");
const scoreBreakdown= document.getElementById("scoreBreakdown");
const statCorrect   = document.getElementById("statCorrect");
const statWrong     = document.getElementById("statWrong");
const statPct       = document.getElementById("statPct");
const btnRestart    = document.getElementById("btnRestart");
const btnChangeCategory = document.getElementById("btnChangeCategory");

// ─── Screen switching ────────────────────────
function showScreen(id) {
  [screenHome, screenQuiz, screenResults].forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ─── Build Christmas lights ──────────────────
(function buildLights() {
  const strip = document.getElementById("lightsStrip");
  const colors = ["#ff2222","#22c55e","#3b82f6","#f5c518","#a855f7","#f97316","#ec4899","#00c9b1"];
  const count  = Math.floor(window.innerWidth / 38);
  for (let i = 0; i < count; i++) {
    const item = document.createElement("div");
    item.className = "light-item";
    const wire = document.createElement("div");
    wire.className = "light-wire";
    const bulb = document.createElement("div");
    bulb.className = "light-bulb";
    const c = colors[i % colors.length];
    bulb.style.background = c;
    bulb.style.boxShadow  = `0 0 6px ${c}, 0 0 14px ${c}`;
    bulb.style.animationDelay = `${Math.random() * 5}s`;
    bulb.style.animationDuration = `${2 + Math.random() * 4}s`;
    item.appendChild(wire);
    item.appendChild(bulb);
    strip.appendChild(item);
  }
})();

// ─── Particle canvas ─────────────────────────
(function initParticles() {
  const canvas = document.getElementById("particles");
  const ctx    = canvas.getContext("2d");
  let W, H, dots = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < 60; i++) {
    dots.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.1,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    dots.forEach(d => {
      d.x += d.vx; d.y += d.vy;
      if (d.x < 0) d.x = W; if (d.x > W) d.x = 0;
      if (d.y < 0) d.y = H; if (d.y > H) d.y = 0;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(204,18,18,${d.alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

// ─── Build category cards ────────────────────
(function buildCategories() {
  Object.entries(QUESTION_BANK).forEach(([key, cat]) => {
    const card = document.createElement("div");
    card.className = "cat-card";
    card.dataset.key = key;
    card.innerHTML = `
      <span class="cat-icon">${cat.icon}</span>
      <div class="cat-name">${cat.name}</div>
      <div class="cat-count">${cat.questions.length} questions</div>
    `;
    card.addEventListener("click", () => selectCategory(key));
    categoryGrid.appendChild(card);
  });
})();

function selectCategory(key) {
  state.category = key;
  document.querySelectorAll(".cat-card").forEach(c => c.classList.toggle("selected", c.dataset.key === key));
  btnStartHome.disabled = false;
  pickHint.classList.add("hidden");
}

btnStartHome.addEventListener("click", startQuiz);

// ─── Quiz start ──────────────────────────────
function startQuiz() {
  if (!state.category) return;
  const pool   = QUESTION_BANK[state.category];
  const shuffled = [...pool.questions].sort(() => Math.random() - 0.5).slice(0, 10);
  state.questions   = shuffled;
  state.current     = 0;
  state.score       = 0;
  state.results     = [];
  state.answered    = false;

  catBadge.textContent = pool.name.toUpperCase();
  scorePill.textContent = "⚡ 0";
  showScreen("screenQuiz");
  loadQuestion();
}

// ─── Load question ────────────────────────────
function loadQuestion() {
  const idx = state.current;
  const total = state.questions.length;
  const q   = state.questions[idx];
  state.answered = false;

  // topbar
  qCounter.textContent = `Q ${idx + 1} / ${total}`;

  // progress
  const pct = (idx / total) * 100;
  progressFill.style.width  = pct + "%";
  progressGhost.style.width = pct + "%";

  // question text
  qTag.textContent  = QUESTION_BANK[state.category].name.toUpperCase();
  qText.textContent = q.q;

  // hide feedback
  feedbackBar.className = "feedback-bar";

  // build options
  optionsGrid.innerHTML = "";
  q.opts.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "opt-btn";
    btn.innerHTML = `<span class="opt-letter">${LETTERS[i]}.</span> ${opt}`;
    btn.addEventListener("click", () => selectAnswer(i));
    optionsGrid.appendChild(btn);
  });

  // animate card in
  qCard.style.opacity = "0";
  qCard.style.transform = "translateY(12px)";
  requestAnimationFrame(() => {
    qCard.style.transition = "opacity 0.3s, transform 0.3s";
    qCard.style.opacity = "1";
    qCard.style.transform = "translateY(0)";
  });

  startTimer();
}

// ─── Timer ────────────────────────────────────
function startTimer() {
  clearInterval(state.timer);
  state.timeLeft = TIMER_SECS;
  updateTimerUI(state.timeLeft);

  state.timer = setInterval(() => {
    state.timeLeft--;
    updateTimerUI(state.timeLeft);

    if (state.timeLeft <= 0) {
      clearInterval(state.timer);
      if (!state.answered) timeoutAnswer();
    }
  }, 1000);
}

function updateTimerUI(t) {
  timerNum.textContent = t;
  const offset = TIMER_CIRC * (1 - t / TIMER_SECS);
  ringFill.style.strokeDashoffset = offset;

  ringFill.classList.remove("warn", "danger");
  if (t <= 5) ringFill.classList.add("danger");
  else if (t <= 8) ringFill.classList.add("warn");
}

function stopTimer() { clearInterval(state.timer); }

// ─── Answer selection ─────────────────────────
function selectAnswer(idx) {
  if (state.answered) return;
  state.answered = true;
  stopTimer();

  const q       = state.questions[state.current];
  const correct = q.ans;
  const btns    = optionsGrid.querySelectorAll(".opt-btn");

  btns.forEach(b => b.disabled = true);

  if (idx === correct) {
    btns[idx].classList.add("correct");
    state.score++;
    state.results.push("correct");
    showFeedback("correct", "✅", "CORRECT! The Party would be proud.");
    animateScore();
  } else {
    btns[idx].classList.add("wrong");
    btns[correct].classList.add("correct");
    state.results.push("wrong");
    showFeedback("wrong", "❌", `WRONG! Correct: ${LETTERS[correct]}. ${q.opts[correct]}`);
  }

  // advance after delay
  setTimeout(nextQuestion, 1800);
}

function timeoutAnswer() {
  state.answered = true;
  const q = state.questions[state.current];
  const btns = optionsGrid.querySelectorAll(".opt-btn");
  btns.forEach(b => b.disabled = true);
  btns[q.ans].classList.add("correct");
  state.results.push("timeout");
  showFeedback("timeout", "⏰", `TIME'S UP! Answer was: ${q.opts[q.ans]}`);
  setTimeout(nextQuestion, 1800);
}

// ─── Feedback bar ─────────────────────────────
function showFeedback(type, icon, msg) {
  feedbackBar.className = `feedback-bar show ${type === "correct" ? "correct-fb" : type === "wrong" ? "wrong-fb" : "timeout-fb"}`;
  feedbackIcon.textContent = icon;
  feedbackMsg.textContent  = msg;
}

// ─── Score animation ──────────────────────────
function animateScore() {
  scorePill.textContent = `⚡ ${state.score}`;
  scorePill.classList.remove("bump");
  void scorePill.offsetWidth;
  scorePill.classList.add("bump");
}

// ─── Next question ────────────────────────────
function nextQuestion() {
  state.current++;
  if (state.current >= state.questions.length) {
    showResults();
  } else {
    // tick progress ghost
    const pct = (state.current / state.questions.length) * 100;
    progressGhost.style.width = pct + "%";
    loadQuestion();
  }
}

// ─── Results ─────────────────────────────────
function showResults() {
  const total   = state.questions.length;
  const correct = state.results.filter(r => r === "correct").length;
  const wrong   = state.results.filter(r => r === "wrong").length;
  const timeout = state.results.filter(r => r === "timeout").length;
  const pct     = Math.round((correct / total) * 100);

  // emoji + title based on score
  const tiers = [
    { min:90, emoji:"🏆", title:"LEGENDARY",    sub:"You belong in Hawkins Lab." },
    { min:70, emoji:"⚡", title:"SURVIVED!",    sub:"The Mind Flayer couldn't break you." },
    { min:50, emoji:"🔦", title:"MADE IT OUT",  sub:"Barely escaped the Upside Down…" },
    { min:30, emoji:"😰", title:"CLOSE CALL",   sub:"The Demogorgon got your snacks." },
    { min:0,  emoji:"💀", title:"DEVOURED",     sub:"The Upside Down claims another soul." },
  ];
  const tier = tiers.find(t => pct >= t.min);

  resultsEmoji.textContent = tier.emoji;
  resultsTitle.textContent = tier.title;
  resultsSub.textContent   = tier.sub;
  scoreBig.textContent     = correct;
  scoreDenom.textContent   = `/ ${total}`;
  statCorrect.textContent  = correct;
  statWrong.textContent    = wrong + timeout;
  statPct.textContent      = pct + "%";

  // per-question dots
  scoreBreakdown.innerHTML = "";
  state.results.forEach(r => {
    const dot = document.createElement("div");
    dot.className = `breakdown-dot ${r === "correct" ? "c" : r === "wrong" ? "w" : "t"}`;
    scoreBreakdown.appendChild(dot);
  });

  showScreen("screenResults");
}

// ─── Restart ──────────────────────────────────
btnRestart.addEventListener("click", () => {
  startQuiz();
});

btnChangeCategory.addEventListener("click", () => {
  showScreen("screenHome");
  state.category = null;
  document.querySelectorAll(".cat-card").forEach(c => c.classList.remove("selected"));
  btnStartHome.disabled = true;
  pickHint.classList.remove("hidden");
});
