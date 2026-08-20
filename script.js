/* ================================================================
   CONFIG — swap your real content in here
   ================================================================ */
const HER_NAME = "[HER_NAME]"; // TODO: replace with her real name

const QUIZ_DATA = [
  {
    question: "What's the correct order of my priorities in the morning?",
    options: [
      { text: "Coffee, you, everything else", correct: false },
      { text: "You, coffee, everything else", correct: true },
      { text: "You, but only after the coffee kicks in", correct: false }
    ],
    wrongFeedback: "Bold guess, but incorrect.",
    correctFeedback: "Correct. Coffee is a close second."
  },
  {
    question: "What's my go-to move when I'm trying to be smooth around you?",
    options: [
      { text: "Pretend I meant to trip over nothing", correct: false },
      { text: "Laugh way too loud at my own joke", correct: false },
      { text: "Both. Simultaneously. Every time.", correct: true }
    ],
    wrongFeedback: "Nice try, but you're underestimating me.",
    correctFeedback: "Sadly, yes. You've witnessed it firsthand."
  },
  {
    question: `What do I think about most when I see ${HER_NAME}?`,
    options: [
      { text: '"Did she text back yet"', correct: false },
      { text: '"How did I get this lucky"', correct: true },
      { text: '"I wonder what she\'s eating right now"', correct: false }
    ],
    wrongFeedback: "Close, but that's not it.",
    correctFeedback: "Exactly right. Every single time."
  },
  {
    question: "What's my favorite thing to do with you?",
    options: [
      { text: "Watch you doomscroll for three hours", correct: false },
      { text: "Argue about where to eat and never decide", correct: false },
      { text: "Literally anything, as long as it's with you", correct: true }
    ],
    wrongFeedback: "Accurate, but not the answer I'm looking for.",
    correctFeedback: "There it is."
  },
  {
    question: "Why did I build an entire ridiculous website instead of just asking normally?",
    options: [
      { text: "Because I panicked and this felt easier", correct: false },
      { text: "Because I'm secretly a web developer now", correct: false },
      { text: "Because you deserve more than a normal ask", correct: true }
    ],
    wrongFeedback: "Partially true, but guess again.",
    correctFeedback: "Yeah. That's the real reason."
  }
];

const THIS_OR_THAT_PAIRS = [
  { left: "Morning cuddles", right: "Midnight snack runs" },
  { left: "Beach vacation", right: "Mountain cabin" },
  { left: "Dance in the kitchen", right: "Slow dance at a wedding" },
  { left: "Rewatch our favorite show", right: "Try something completely new" },
  { left: "Lazy Sunday, do nothing", right: "Spontaneous road trip" },
  { left: "Grow old in the city", right: "Grow old somewhere quiet" }
];
const TOT_CAPTIONS = ["same, honestly", "correct answer", "we're basically the same person", "no notes", "agreed, obviously", "this is why it works"];

const NO_BUTTON_MESSAGES = [
  "nice try",
  "not today",
  "getting warmer... to 'no' being impossible",
  "this button has commitment issues (it commits to running)",
  "you can't catch what doesn't want to be caught",
  "okay this is just funny now",
  "at this point just say yes"
];

/* ================================================================
   NAVIGATION
   ================================================================ */
const STEP_ORDER = ["step-0", "step-1", "step-2", "step-3", "step-4", "step-5", "step-6", "step-7", "step-8"];
const NEXT_MAP = {
  "step-0": "step-1",
  "transition-1": "step-2",
  "transition-2": "step-3",
  "step-3": "transition-3",
  "transition-3": "step-4",
  "step-4": "transition-4",
  "transition-4": "step-5",
  "transition-5": "step-6",
  "transition-6": "step-7",
  "step-7": "step-8"
};

function showScreen(id) {
  document.querySelectorAll(".step").forEach(el => el.classList.remove("active"));
  document.querySelectorAll(".transition-screen").forEach(el => el.classList.remove("active"));

  const target = document.getElementById(id);
  if (!target) return;
  target.classList.add("active");

  updateProgressDots(id);
  runStepEnterLogic(id);
}

function findContainerId(el) {
  const container = el.closest(".step, .transition-screen");
  return container ? container.id : null;
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-next]");
  if (!btn) return;
  const containerId = findContainerId(btn);
  const nextId = NEXT_MAP[containerId];
  if (nextId) showScreen(nextId);
});

/* ================================================================
   PROGRESS DOTS
   ================================================================ */
function buildProgressDots() {
  const wrap = document.getElementById("progressDots");
  STEP_ORDER.forEach(() => {
    const dot = document.createElement("span");
    dot.className = "dot";
    wrap.appendChild(dot);
  });
}
function updateProgressDots(currentId) {
  const idx = STEP_ORDER.indexOf(currentId);
  if (idx === -1) return; // transition screens don't move dots
  const dots = document.querySelectorAll("#progressDots .dot");
  dots.forEach((d, i) => d.classList.toggle("filled", i <= idx));
}

/* ================================================================
   AMBIENT FLOATING HEARTS
   ================================================================ */
function spawnHearts() {
  const field = document.getElementById("heartsField");
  const symbols = ["💗", "💕", "💖", "💓"];
  for (let i = 0; i < 16; i++) {
    const heart = document.createElement("span");
    heart.className = "heart-particle";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = 14 + Math.random() * 18 + "px";
    heart.style.animationDuration = 9 + Math.random() * 10 + "s";
    heart.style.animationDelay = Math.random() * 12 + "s";
    field.appendChild(heart);
  }
}

/* ================================================================
   MUSIC — starts on the first tap anywhere (browsers block true
   autoplay-with-sound, so this is the closest legal equivalent:
   it plays automatically the instant she interacts with the page
   at all, not just when she taps the music icon)
   ================================================================ */
function setupMusic() {
  const audio = document.getElementById("bgMusic");
  const btn = document.getElementById("musicToggle");
  const icon = document.getElementById("musicIcon");
  let playing = false;

  function startMusic() {
    if (playing) return;
    audio.play().then(() => {
      playing = true;
      icon.textContent = "🔊";
    }).catch(() => {
      // autoplay blocked — she can still start it manually via the toggle
    });
  }

  // one-time listener: first tap/click ANYWHERE on the page starts the music
  document.addEventListener("click", function firstInteraction(e) {
    if (e.target.closest("#musicToggle")) return; // let the toggle's own handler manage that click
    startMusic();
  }, { once: true });

  btn.addEventListener("click", () => {
    if (playing) {
      audio.pause();
      icon.textContent = "🔇";
      playing = false;
    } else {
      startMusic();
    }
  });
}

/* ================================================================
   STEP 1 — DODGE BUTTON
   (fixed: previously used separate mouseenter + click + touchstart
   listeners, which could double-fire or chain-react if the button
   randomly relocated under the cursor, sometimes skipping the
   dodge animation entirely. Now uses a single pointer-based flow
   with a short cooldown so each interaction only dodges once.)
   ================================================================ */
function setupDodgeButton() {
  const zone = document.getElementById("dodgeZone");
  const btn = document.getElementById("dodgeBtn");
  const hint = document.getElementById("dodgeHint");
  const MAX_DODGES = 5;
  let dodgeCount = 0;
  let cooling = false;

  function moveButton() {
    const zoneRect = zone.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const maxX = Math.max(zoneRect.width - btnRect.width, 20);
    const maxY = Math.max(zoneRect.height - btnRect.height, 20);
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;
    btn.style.left = x + btnRect.width / 2 + "px";
    btn.style.top = y + btnRect.height / 2 + "px";
  }

  function dodge() {
    if (cooling) return;
    cooling = true;
    dodgeCount++;
    moveButton();
    if (dodgeCount >= MAX_DODGES) {
      hint.textContent = "okay fine, one more tap and it's yours";
    } else {
      hint.textContent = "so close! (" + dodgeCount + "/" + MAX_DODGES + ")";
    }
    setTimeout(() => { cooling = false; }, 300);
  }

  // mouse users: button runs away as the cursor approaches, with a
  // cooldown so it can't chain-dodge itself into completion instantly
  btn.addEventListener("pointerenter", (e) => {
    if (e.pointerType !== "mouse") return;
    if (dodgeCount < MAX_DODGES) dodge();
  });

  // unified tap/click for mouse, touch, and pen — this is the one
  // event that actually advances the step once dodges are used up
  btn.addEventListener("pointerdown", (e) => {
    if (dodgeCount < MAX_DODGES) {
      e.preventDefault();
      dodge();
    } else {
      showScreen("transition-1");
    }
  });
}

/* ================================================================
   STEP 2 — FAKE LOADING BAR
   ================================================================ */
let loadingStarted = false;
function startFakeLoading() {
  if (loadingStarted) return;
  loadingStarted = true;

  const fill = document.getElementById("loadingFill");
  const status = document.getElementById("loadingStatus");

  const sequence = [
    { pct: 12, msg: "gathering evidence..." },
    { pct: 34, msg: "cross-referencing inside jokes..." },
    { pct: 58, msg: "measuring how much you laugh at my texts..." },
    { pct: 41, msg: "wait, recalculating..." },
    { pct: 70, msg: "accounting for how good you look today..." },
    { pct: 88, msg: "almost there..." },
    { pct: 76, msg: "hold on, one more variable..." },
    { pct: 100, msg: "compatibility: dangerously high" }
  ];

  let i = 0;
  function step() {
    if (i >= sequence.length) {
      setTimeout(() => showScreen("transition-2"), 900);
      return;
    }
    fill.style.width = sequence[i].pct + "%";
    status.textContent = sequence[i].msg;
    i++;
    setTimeout(step, 750);
  }
  step();
}

/* ================================================================
   STEP 3 — LETTER
   (flowers removed; envelope bug fixed so the letter stays hidden
   until it's actually tapped open)
   ================================================================ */
function setupLetter() {
  const envelope = document.getElementById("envelope");
  const letter = document.getElementById("letterPaper");
  const envelopePrompt = document.getElementById("envelopePrompt");
  const letterGifWrap = document.getElementById("letterGifWrap");
  const nextBtn = document.getElementById("letterNextBtn");

  let opened = false;

  envelope.addEventListener("click", () => {
    if (opened) return;
    opened = true;
    envelope.classList.add("opened");
    envelopePrompt.textContent = "";
    setTimeout(() => {
      letter.hidden = false;
      letterGifWrap.hidden = false;
      nextBtn.disabled = false;
    }, 350);
  });
}

/* ================================================================
   STEP 4 — REASONS WHY (flip cards)
   ================================================================ */
function setupReasonsWhy() {
  const cards = document.querySelectorAll(".reason-card");
  const nextBtn = document.getElementById("reasonsNextBtn");
  const flipped = new Set();

  cards.forEach(card => {
    card.addEventListener("click", () => {
      card.classList.toggle("flipped");
      flipped.add(card.dataset.reason);
      if (flipped.size >= cards.length) {
        nextBtn.disabled = false;
      }
    });
  });
}

/* ================================================================
   STEP 5 — THIS OR THAT
   ================================================================ */
let totIndex = 0;
let totStarted = false;

function startThisOrThat() {
  if (totStarted) return;
  totStarted = true;
  renderTotPair();
}

function renderTotPair() {
  const counter = document.getElementById("totCounter");
  const leftBtn = document.getElementById("totLeft");
  const rightBtn = document.getElementById("totRight");
  const feedback = document.getElementById("totFeedback");

  if (totIndex >= THIS_OR_THAT_PAIRS.length) {
    showScreen("transition-5");
    return;
  }

  const pair = THIS_OR_THAT_PAIRS[totIndex];
  counter.textContent = `pair ${totIndex + 1} of ${THIS_OR_THAT_PAIRS.length}`;
  leftBtn.textContent = pair.left;
  rightBtn.textContent = pair.right;
  leftBtn.classList.remove("picked");
  rightBtn.classList.remove("picked");
  leftBtn.disabled = false;
  rightBtn.disabled = false;
  feedback.textContent = "\u00A0";

  function pick(btn) {
    btn.classList.add("picked");
    leftBtn.disabled = true;
    rightBtn.disabled = true;
    feedback.textContent = TOT_CAPTIONS[totIndex % TOT_CAPTIONS.length];
    setTimeout(() => {
      totIndex++;
      renderTotPair();
    }, 900);
  }

  leftBtn.onclick = () => pick(leftBtn);
  rightBtn.onclick = () => pick(rightBtn);
}

/* ================================================================
   STEP 6 — QUIZ
   ================================================================ */
let quizIndex = 0;
let quizStarted = false;

function startQuiz() {
  if (quizStarted) return;
  quizStarted = true;
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const container = document.getElementById("quizContainer");
  container.innerHTML = "";

  if (quizIndex >= QUIZ_DATA.length) {
    const done = document.createElement("div");
    done.innerHTML = `<p class="lede">You know me too well.</p>`;
    const btn = document.createElement("button");
    btn.className = "btn btn-primary";
    btn.textContent = "Continue →";
    btn.addEventListener("click", () => showScreen("transition-6"));
    done.appendChild(btn);
    container.appendChild(done);
    return;
  }

  const q = QUIZ_DATA[quizIndex];

  const progress = document.createElement("p");
  progress.className = "quiz-progress";
  progress.textContent = `Question ${quizIndex + 1} of ${QUIZ_DATA.length}`;
  container.appendChild(progress);

  const qEl = document.createElement("p");
  qEl.className = "quiz-question";
  qEl.textContent = q.question;
  container.appendChild(qEl);

  const optsWrap = document.createElement("div");
  optsWrap.className = "quiz-options";

  const feedback = document.createElement("p");
  feedback.className = "quiz-feedback";

  q.options.forEach(opt => {
    const optBtn = document.createElement("button");
    optBtn.className = "quiz-option";
    optBtn.textContent = opt.text;
    optBtn.addEventListener("click", () => {
      if (opt.correct) {
        optBtn.classList.add("correct");
        feedback.textContent = q.correctFeedback;
        optsWrap.querySelectorAll(".quiz-option").forEach(b => b.disabled = true);
        setTimeout(() => {
          quizIndex++;
          renderQuizQuestion();
        }, 1100);
      } else {
        optBtn.classList.add("wrong");
        feedback.textContent = q.wrongFeedback;
        setTimeout(() => optBtn.classList.remove("wrong"), 400);
      }
    });
    optsWrap.appendChild(optBtn);
  });

  container.appendChild(optsWrap);
  container.appendChild(feedback);
}

/* ================================================================
   STEP 7 — CONFESSION REVEAL
   ================================================================ */
let confessionStarted = false;
function startConfession() {
  if (confessionStarted) return;
  confessionStarted = true;

  const paragraphs = document.querySelectorAll("#confessionText p");
  const nextBtn = document.getElementById("confessionNextBtn");

  paragraphs.forEach((p, i) => {
    setTimeout(() => {
      p.classList.add("revealed");
      if (i === paragraphs.length - 1) {
        setTimeout(() => { nextBtn.style.display = "inline-block"; }, 600);
      }
    }, i * 1100);
  });
}

/* ================================================================
   STEP 8 — PROPOSAL (undoggeable "No")
   ================================================================ */
function setupProposal() {
  const wrap = document.querySelector(".proposal-buttons");
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const noHint = document.getElementById("noHint");
  let dodgeCount = 0;
  let positioned = false;

  function escapeNo() {
    const wrapRect = wrap.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    const maxX = Math.max(wrapRect.width - btnRect.width, 10);
    const maxY = Math.max(wrapRect.height - btnRect.height, 10);
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    if (!positioned) {
      noBtn.style.position = "absolute";
      positioned = true;
    }
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    dodgeCount++;
    noHint.textContent = NO_BUTTON_MESSAGES[Math.min(dodgeCount - 1, NO_BUTTON_MESSAGES.length - 1)];

    // the "no" button gets shier the more you chase it
    const scale = Math.max(1 - dodgeCount * 0.05, 0.6);
    noBtn.style.transform = `scale(${scale})`;
    if (dodgeCount > 8) {
      noBtn.style.opacity = Math.max(1 - (dodgeCount - 8) * 0.1, 0.15);
    }
  }

  ["mouseenter", "touchstart", "click", "pointerdown"].forEach(evt => {
    noBtn.addEventListener(evt, (e) => {
      e.preventDefault();
      escapeNo();
    }, { passive: false });
  });

  yesBtn.addEventListener("click", () => {
    showScreen("step-finale");
    launchConfetti();
    const audio = document.getElementById("bgMusic");
    audio.play().catch(() => {});
    document.getElementById("musicIcon").textContent = "🔊";
  });
}

/* ================================================================
   CONFETTI
   ================================================================ */
function launchConfetti() {
  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#ffd6e8", "#e6d9f2", "#d4af61", "#ff9ec4", "#fff8f0"];
  const particles = [];
  for (let i = 0; i < 140; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.5,
      size: 6 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: 2 + Math.random() * 3,
      speedX: (Math.random() - 0.5) * 2,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 8
    });
  }

  let frame = 0;
  const maxFrames = 420;

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.y += p.speedY;
      p.x += p.speedX;
      p.rotation += p.rotationSpeed;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
      if (p.y > canvas.height + 20) {
        p.y = -20;
        p.x = Math.random() * canvas.width;
      }
    });
    frame++;
    if (frame < maxFrames) {
      requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  tick();
}

window.addEventListener("resize", () => {
  const canvas = document.getElementById("confettiCanvas");
  if (canvas) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
});

/* ================================================================
   PER-STEP ENTER LOGIC
   ================================================================ */
function runStepEnterLogic(id) {
  if (id === "step-2") startFakeLoading();
  if (id === "step-5") startThisOrThat();
  if (id === "step-6") startQuiz();
  if (id === "step-7") startConfession();
}

/* ================================================================
   INIT
   ================================================================ */
document.addEventListener("DOMContentLoaded", () => {
  buildProgressDots();
  spawnHearts();
  setupMusic();
  setupDodgeButton();
  setupLetter();
  setupReasonsWhy();
  setupProposal();
  updateProgressDots("step-0");
});