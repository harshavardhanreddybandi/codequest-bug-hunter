/* =====================================================================
   CodeQuest: Bug Hunter — Enhanced Developer Platform Engine
   Difficulty + Language + Smart Hints + Streaks + Categories +
   Achievements + Full Answer Review + Local Persistence
   ===================================================================== */

(() => {
  "use strict";

  const POINTS_PER_CORRECT = 10;
  const RESULTS_RING_CIRCUMFERENCE = 2 * Math.PI * 68;
  const OPTION_LETTERS = ["A", "B", "C", "D"];

  const STORAGE_KEY_BEST_MAP = "codequest_bh_best_v4";
  const STORAGE_KEY_PROGRESS = "codequest_bh_progress_v4";
  const STORAGE_KEY_SOUND = "codequest_bh_sound";

  const DIFFICULTY_CONFIG = {
    beginner: {
      label: "Beginner",
      timePerQuestion: 30,
      description: "Foundational syntax, variable names, loops, and basic type checks."
    },
    intermediate: {
      label: "Intermediate",
      timePerQuestion: 25,
      description: "Indentation, operator mistakes, off-by-one loops, and null/index errors."
    },
    advanced: {
      label: "Advanced",
      timePerQuestion: 20,
      description: "Subtle scope, mutable defaults, post-increment, and iteration pitfalls."
    }
  };

  const ACHIEVEMENTS = [
    {
      id: "first_bug",
      name: "First Bug Fixed",
      desc: "Correctly diagnose at least 1 bug.",
      target: 1,
      icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
      getProgress: (p) => Math.min(1, p.totalFixed)
    },
    {
      id: "perfect_debugger",
      name: "Perfect Debugger",
      desc: "Complete a session with 100% accuracy.",
      target: 1,
      icon: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
      getProgress: (p) => Math.min(1, p.perfectRuns)
    },
    {
      id: "python_explorer",
      name: "Python Explorer",
      desc: "Fix 2 Python bugs.",
      target: 2,
      icon: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
      getProgress: (p) => Math.min(2, p.pythonFixed)
    },
    {
      id: "java_specialist",
      name: "Java Specialist",
      desc: "Fix 2 Java bugs.",
      target: 2,
      icon: '<path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>',
      getProgress: (p) => Math.min(2, p.javaFixed)
    }
  ];

  const state = {
    currentScreen: "welcome",
    difficulty: "beginner",
    language: "mixed",
    questionCount: 5,
    timePerQuestion: 30,
    sessionQuestions: [],
    currentIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    hintUsedThisQuestion: false,
    timeLeft: 30,
    timerId: null,
    isLocked: false,
    answers: [],
    bestScores: loadJson(STORAGE_KEY_BEST_MAP, {}),
    progress: normalizeProgress(loadJson(STORAGE_KEY_PROGRESS, null)),
    soundEnabled: loadSoundPreference(),
    reviewsExpanded: false
  };

  const el = {
    welcomeScreen: document.getElementById("welcome-screen"),
    gameScreen: document.getElementById("game-screen"),
    resultsScreen: document.getElementById("results-screen"),

    brandHomeBtn: document.getElementById("brand-home-btn"),
    headerBadgeCount: document.getElementById("header-badge-count"),
    headerBestScore: document.getElementById("header-best-score"),
    headerMaxScore: document.getElementById("header-max-score"),
    soundToggleBtn: document.getElementById("sound-toggle-btn"),
    soundOnIcon: document.getElementById("sound-on-icon"),
    soundOffIcon: document.getElementById("sound-off-icon"),

    difficultyGroup: document.getElementById("difficulty-group"),
    difficultyMeta: document.getElementById("difficulty-meta"),
    difficultyDesc: document.getElementById("difficulty-desc"),
    languageGroup: document.getElementById("language-group"),
    countGroup: document.getElementById("count-group"),
    setupSummary: document.getElementById("setup-summary"),
    startGameBtn: document.getElementById("start-game-btn"),
    welcomeBestScore: document.getElementById("welcome-best-score"),
    welcomeMaxScore: document.getElementById("welcome-max-score"),
    welcomeAchievementsStrip: document.getElementById("welcome-achievements-strip"),

    questionCounter: document.getElementById("question-counter"),
    questionProgressPct: document.getElementById("question-progress-pct"),
    progressSegments: document.getElementById("progress-segments"),
    timerContainer: document.getElementById("timer-container"),
    timerDisplay: document.getElementById("timer-display"),
    timerBarFill: document.getElementById("timer-bar-fill"),
    scoreDisplay: document.getElementById("score-display"),
    scoreMaxInline: document.getElementById("score-max-inline"),
    streakPill: document.getElementById("streak-pill"),
    streakDisplay: document.getElementById("streak-display"),
    restartGameBtn: document.getElementById("restart-game-btn"),

    fileLangDot: document.getElementById("file-lang-dot"),
    codeFilename: document.getElementById("code-filename"),
    langBadge: document.getElementById("lang-badge"),
    categoryBadge: document.getElementById("category-badge"),
    codeDisplay: document.getElementById("code-display"),
    codeStatusText: document.getElementById("code-status-text"),
    editorEnvMeta: document.getElementById("editor-env-meta"),

    challengeKicker: document.getElementById("challenge-kicker"),
    hintBtn: document.getElementById("hint-btn"),
    hintBtnLabel: document.getElementById("hint-btn-label"),
    hintBox: document.getElementById("hint-box"),
    hintText: document.getElementById("hint-text"),
    questionPrompt: document.getElementById("question-prompt"),
    optionsList: document.getElementById("options-list"),

    feedbackCard: document.getElementById("feedback-card"),
    feedbackIcon: document.getElementById("feedback-icon"),
    feedbackTitle: document.getElementById("feedback-title"),
    feedbackSubtitle: document.getElementById("feedback-subtitle"),
    correctAnswerCallout: document.getElementById("correct-answer-callout"),
    correctAnswerText: document.getElementById("correct-answer-text"),
    feedbackExplanation: document.getElementById("feedback-explanation"),
    fixLabel: document.getElementById("fix-label"),
    buggyCode: document.getElementById("buggy-code"),
    fixCode: document.getElementById("fix-code"),
    nextQuestionBtn: document.getElementById("next-question-btn"),
    nextBtnLabel: document.getElementById("next-btn-label"),

    newBestBanner: document.getElementById("new-best-banner"),
    accuracyRingFg: document.getElementById("accuracy-ring-fg"),
    resultsAccuracy: document.getElementById("results-accuracy"),
    resultsRank: document.getElementById("results-rank"),
    resultsTitle: document.getElementById("results-title"),
    resultsMessage: document.getElementById("results-message"),
    resultsScore: document.getElementById("results-score"),
    resultsCorrect: document.getElementById("results-correct"),
    resultsIncorrect: document.getElementById("results-incorrect"),
    resultsStreak: document.getElementById("results-streak"),
    playAgainBtn: document.getElementById("play-again-btn"),
    backHomeBtn: document.getElementById("back-home-btn"),
    achievementsSummary: document.getElementById("achievements-summary"),
    achievementsGrid: document.getElementById("achievements-grid"),
    toggleAllReviewsBtn: document.getElementById("toggle-all-reviews-btn"),
    reviewList: document.getElementById("review-list")
  };

  /* ==================== Persistence ==================== */
  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage errors
    }
  }

  function normalizeProgress(raw) {
    return {
      totalFixed: Number(raw?.totalFixed) || 0,
      pythonFixed: Number(raw?.pythonFixed) || 0,
      javaFixed: Number(raw?.javaFixed) || 0,
      perfectRuns: Number(raw?.perfectRuns) || 0
    };
  }

  function loadSoundPreference() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_SOUND);
      return raw === null ? true : raw === "true";
    } catch {
      return true;
    }
  }

  function saveSoundPreference(enabled) {
    try {
      localStorage.setItem(STORAGE_KEY_SOUND, String(enabled));
    } catch {
      // Ignore
    }
  }

  function getModeKey() {
    return `${state.difficulty}:${state.language}:${state.questionCount}`;
  }

  function getCurrentBestScore() {
    const val = Number.parseInt(state.bestScores[getModeKey()], 10);
    return Number.isFinite(val) && val >= 0 ? val : 0;
  }

  function getUnlockedSet(progress = state.progress) {
    const unlocked = new Set();
    for (const ach of ACHIEVEMENTS) {
      if (ach.getProgress(progress) >= ach.target) unlocked.add(ach.id);
    }
    return unlocked;
  }

  function getAvailableQuestions(difficulty, language) {
    return QUESTIONS.filter((q) => {
      if (q.difficulty !== difficulty) return false;
      if (language !== "mixed" && q.language !== language) return false;
      return true;
    });
  }

  function shuffleArray(items) {
    const arr = items.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  /* ==================== UI Sync ==================== */
  function syncSetupUI() {
    const availableCount = getAvailableQuestions(state.difficulty, state.language).length;
    if (state.questionCount > availableCount) {
      state.questionCount = availableCount;
    }

    const cfg = DIFFICULTY_CONFIG[state.difficulty];
    state.timePerQuestion = cfg.timePerQuestion;

    el.difficultyMeta.textContent = `${cfg.timePerQuestion}s / bug`;
    el.difficultyDesc.textContent = cfg.description;

    el.difficultyGroup.querySelectorAll(".seg-btn").forEach((btn) => {
      const active = btn.dataset.difficulty === state.difficulty;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-checked", String(active));
    });

    el.languageGroup.querySelectorAll(".seg-btn").forEach((btn) => {
      const active = btn.dataset.language === state.language;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-checked", String(active));
    });

    el.countGroup.querySelectorAll(".seg-btn").forEach((btn) => {
      const count = Number.parseInt(btn.dataset.count, 10);
      const disabled = count > availableCount;
      const active = count === state.questionCount;
      btn.disabled = disabled;
      btn.title = disabled ? `Only ${availableCount} questions available for this mode` : "";
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-checked", String(active));
    });

    const langLabel = state.language === "mixed" ? "Mixed" : state.language;
    const maxScore = state.questionCount * POINTS_PER_CORRECT;
    el.setupSummary.innerHTML =
      `<strong>${cfg.label}</strong> · <strong>${langLabel}</strong> · <strong>${state.questionCount}</strong> bugs · Max <strong>${maxScore} pts</strong>`;

    syncHeaderAndBestUI();
    renderWelcomeAchievementsStrip();
  }

  function syncHeaderAndBestUI() {
    const maxScore = state.questionCount * POINTS_PER_CORRECT;
    const bestForMode = getCurrentBestScore();
    const unlockedCount = getUnlockedSet().size;

    el.headerBadgeCount.textContent = `${unlockedCount} / ${ACHIEVEMENTS.length}`;
    el.headerBestScore.textContent = String(bestForMode);
    el.headerMaxScore.textContent = String(maxScore);
    el.welcomeBestScore.textContent = String(bestForMode);
    el.welcomeMaxScore.textContent = `/ ${maxScore}`;
    el.scoreMaxInline.textContent = `/ ${maxScore}`;
  }

  function renderWelcomeAchievementsStrip() {
    const unlocked = getUnlockedSet();
    el.welcomeAchievementsStrip.innerHTML = ACHIEVEMENTS.map((ach) => {
      const isDone = unlocked.has(ach.id);
      return `<div class="ach-mini ${isDone ? "unlocked" : ""}"><span class="ach-mini-dot"></span><span>${escapeHtml(ach.name)}</span></div>`;
    }).join("");
  }

  function syncSoundUI() {
    el.soundToggleBtn.setAttribute("aria-pressed", String(state.soundEnabled));
    el.soundOnIcon.classList.toggle("hidden", !state.soundEnabled);
    el.soundOffIcon.classList.toggle("hidden", state.soundEnabled);
  }

  /* ==================== Subtle Audio ==================== */
  let audioCtx = null;

  function playTone(freq, duration, type = "triangle", volume = 0.05, delay = 0) {
    if (!state.soundEnabled) return;
    if (!audioCtx) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) return;
      audioCtx = new Ctor();
    }
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  const sfx = {
    start() { playTone(440, 0.08, "triangle", 0.045, 0); playTone(554.37, 0.1, "triangle", 0.045, 0.06); },
    correct() { playTone(523.25, 0.1, "triangle", 0.06, 0); playTone(659.25, 0.16, "sine", 0.06, 0.07); },
    wrong() { playTone(230, 0.13, "triangle", 0.05, 0); playTone(185, 0.2, "triangle", 0.05, 0.09); },
    timeout() { playTone(280, 0.12, "triangle", 0.045, 0); playTone(200, 0.22, "triangle", 0.045, 0.12); },
    hint() { playTone(587.33, 0.09, "sine", 0.045, 0); },
    victory() {
      playTone(523.25, 0.12, "triangle", 0.055, 0);
      playTone(659.25, 0.12, "triangle", 0.055, 0.08);
      playTone(783.99, 0.26, "sine", 0.065, 0.16);
    }
  };

  /* ==================== Screen Navigation ==================== */
  function showScreen(name) {
    state.currentScreen = name;
    el.welcomeScreen.classList.toggle("active", name === "welcome");
    el.gameScreen.classList.toggle("active", name === "game");
    el.resultsScreen.classList.toggle("active", name === "results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ==================== Timer ==================== */
  function stopTimer() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function updateTimerUI() {
    const ratio = Math.max(0, state.timeLeft / state.timePerQuestion);
    el.timerDisplay.textContent = `${state.timeLeft}s`;
    el.timerBarFill.style.width = `${ratio * 100}%`;

    el.timerContainer.classList.remove("timer-warn", "timer-danger");
    if (state.timeLeft <= 5) {
      el.timerContainer.classList.add("timer-danger");
    } else if (state.timeLeft <= Math.min(12, Math.floor(state.timePerQuestion * 0.4))) {
      el.timerContainer.classList.add("timer-warn");
    }
  }

  function startTimer() {
    stopTimer();
    state.timeLeft = state.timePerQuestion;
    updateTimerUI();

    state.timerId = setInterval(() => {
      if (state.isLocked) {
        stopTimer();
        return;
      }
      state.timeLeft -= 1;
      updateTimerUI();
      if (state.timeLeft <= 0) {
        stopTimer();
        handleAnswerSelection(-1, true);
      }
    }, 1000);
  }

  /* ==================== Progress Segments ==================== */
  function renderProgressSegments() {
    const total = state.sessionQuestions.length;
    el.progressSegments.innerHTML = "";
    for (let i = 0; i < total; i++) {
      const seg = document.createElement("span");
      seg.className = "prog-seg";
      const rec = state.answers[i];
      if (rec) {
        seg.classList.add(rec.isCorrect ? "correct" : "wrong");
      } else if (i === state.currentIndex) {
        seg.classList.add("current");
      }
      el.progressSegments.appendChild(seg);
    }
    const pct = total > 0 ? Math.round(((state.currentIndex + 1) / total) * 100) : 0;
    el.questionProgressPct.textContent = `${pct}%`;
  }

  /* ==================== Game Lifecycle ==================== */
  function startNewGame() {
    stopTimer();
    const pool = shuffleArray(getAvailableQuestions(state.difficulty, state.language));
    state.sessionQuestions = pool.slice(0, state.questionCount);
    state.timePerQuestion = DIFFICULTY_CONFIG[state.difficulty].timePerQuestion;

    state.currentIndex = 0;
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.isLocked = false;
    state.hintUsedThisQuestion = false;
    state.answers = [];
    state.reviewsExpanded = false;

    el.scoreDisplay.textContent = "0";
    el.streakDisplay.textContent = "0×";
    el.streakPill.classList.remove("hot");
    syncHeaderAndBestUI();

    showScreen("game");
    sfx.start();
    renderQuestion();
  }

  function goHome() {
    stopTimer();
    state.isLocked = false;
    syncSetupUI();
    showScreen("welcome");
  }

  function renderQuestion() {
    const q = state.sessionQuestions[state.currentIndex];
    if (!q) {
      showResults();
      return;
    }

    state.isLocked = false;
    state.hintUsedThisQuestion = false;

    const isPython = q.language === "Python";
    const diffLabel = DIFFICULTY_CONFIG[q.difficulty].label;

    el.questionCounter.textContent = `Question ${state.currentIndex + 1} / ${state.sessionQuestions.length}`;
    renderProgressSegments();

    // IDE Editor
    el.fileLangDot.className = `file-dot ${isPython ? "dot-py" : "dot-java"}`;
    el.codeFilename.textContent = q.filename;
    el.langBadge.textContent = q.language;
    el.langBadge.className = `lang-chip ${isPython ? "lang-python" : "lang-java"}`;
    el.categoryBadge.textContent = q.category;
    el.editorEnvMeta.textContent = isPython ? "Python 3.12 · 4 spaces" : "Java 21 · UTF-8";

    el.codeDisplay.innerHTML = q.code
      .map((line, idx) => {
        const lineNum = idx + 1;
        return `
          <div class="code-line" data-line="${lineNum}">
            <span class="line-num">${lineNum}</span>
            <span class="line-content">${highlightCodeLine(line, q.language)}</span>
          </div>
        `;
      })
      .join("");

    el.codeStatusText.innerHTML =
      '<span class="sb-dot sb-warn"></span><span>1 issue detected — inspect the snippet</span>';

    // Question + Hint
    el.challengeKicker.textContent = `Bug #${state.currentIndex + 1} · ${diffLabel}`;
    el.questionPrompt.textContent = q.prompt;

    el.hintBtn.disabled = false;
    el.hintBtn.classList.remove("hidden");
    el.hintBtnLabel.textContent = "Hint";
    el.hintBox.classList.add("hidden");
    el.hintText.textContent = q.hint;

    // Options
    el.optionsList.innerHTML = "";
    q.options.forEach((optionText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.index = String(idx);

      const keyBadge = document.createElement("span");
      keyBadge.className = "option-key";
      keyBadge.textContent = OPTION_LETTERS[idx];

      const textSpan = document.createElement("span");
      textSpan.className = "option-text";
      textSpan.textContent = optionText;

      const markerSpan = document.createElement("span");
      markerSpan.className = "option-marker";
      markerSpan.setAttribute("aria-hidden", "true");

      btn.append(keyBadge, textSpan, markerSpan);
      btn.addEventListener("click", () => handleAnswerSelection(idx, false));
      el.optionsList.appendChild(btn);
    });

    // Reset feedback panel
    el.feedbackCard.classList.add("hidden");
    el.feedbackCard.classList.remove("is-correct", "is-wrong");
    el.correctAnswerCallout.classList.add("hidden");

    startTimer();
  }

  function revealHint() {
    if (state.isLocked || state.hintUsedThisQuestion) return;
    state.hintUsedThisQuestion = true;
    el.hintBox.classList.remove("hidden");
    el.hintBtn.disabled = true;
    el.hintBtnLabel.textContent = "Hint Shown";
    sfx.hint();
  }

  function handleAnswerSelection(selectedIndex, timedOut = false) {
    if (state.isLocked) return;
    state.isLocked = true;
    stopTimer();

    const q = state.sessionQuestions[state.currentIndex];
    const isCorrect = !timedOut && selectedIndex === q.correctIndex;
    const maxScore = state.sessionQuestions.length * POINTS_PER_CORRECT;

    if (isCorrect) {
      state.score += POINTS_PER_CORRECT;
      state.streak += 1;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;

      el.scoreDisplay.textContent = String(state.score);
      el.scoreDisplay.classList.remove("bump");
      void el.scoreDisplay.offsetWidth;
      el.scoreDisplay.classList.add("bump");
    } else {
      state.streak = 0;
    }

    el.streakDisplay.textContent = `${state.streak}×`;
    el.streakPill.classList.toggle("hot", state.streak >= 2);

    state.answers[state.currentIndex] = {
      questionId: q.id,
      selectedIndex,
      isCorrect,
      timedOut,
      usedHint: state.hintUsedThisQuestion
    };

    renderProgressSegments();
    el.hintBtn.disabled = true;

    // Highlight exact buggy line
    const bugLineEl = el.codeDisplay.querySelector(`[data-line="${q.bugLine}"]`);
    if (bugLineEl) {
      bugLineEl.classList.add(isCorrect ? "bug-fixed-glow" : "bug-highlight");
    }

    el.codeStatusText.innerHTML = isCorrect
      ? `<span class="sb-dot sb-ok"></span><span>Bug resolved on <strong>line ${q.bugLine}</strong> (${escapeHtml(q.category)})</span>`
      : `<span class="sb-dot sb-err"></span><span>Error on <strong>line ${q.bugLine}</strong> · ${escapeHtml(q.category)}</span>`;

    // Lock options
    el.optionsList.querySelectorAll(".option-btn").forEach((btn, idx) => {
      btn.disabled = true;
      const marker = btn.querySelector(".option-marker");
      if (idx === q.correctIndex) {
        btn.classList.add("state-correct");
        marker.textContent = "✓";
      } else if (!timedOut && idx === selectedIndex) {
        btn.classList.add("state-wrong");
        marker.textContent = "✕";
      } else {
        btn.classList.add("state-dimmed");
      }
    });

    // Show explanation & diff
    el.feedbackCard.classList.remove("hidden", "is-correct", "is-wrong");
    el.feedbackCard.classList.add(isCorrect ? "is-correct" : "is-wrong");

    if (isCorrect) {
      el.feedbackIcon.innerHTML =
        '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
      el.feedbackTitle.textContent = state.streak >= 2 ? `Correct · ${state.streak}× Streak` : "Correct";
      el.feedbackSubtitle.textContent = `+${POINTS_PER_CORRECT} pts · Score ${state.score} / ${maxScore}`;
      el.correctAnswerCallout.classList.add("hidden");
      sfx.correct();
    } else {
      el.feedbackIcon.innerHTML = timedOut
        ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'
        : '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
      el.feedbackTitle.textContent = timedOut ? "Time Expired" : "Incorrect";
      el.feedbackSubtitle.textContent = `0 pts · Streak reset to 0×`;
      el.correctAnswerText.textContent = `${OPTION_LETTERS[q.correctIndex]} — ${q.options[q.correctIndex]}`;
      el.correctAnswerCallout.classList.remove("hidden");
      if (timedOut) sfx.timeout();
      else sfx.wrong();
    }

    el.feedbackExplanation.textContent = q.explanation;

    el.fixLabel.textContent = `LINE ${q.bugLine} CORRECTION`;
    el.buggyCode.textContent = q.code[q.bugLine - 1] ?? "";
    el.fixCode.textContent = q.fixedLine;

    el.nextBtnLabel.textContent =
      state.currentIndex === state.sessionQuestions.length - 1 ? "View Results" : "Next Question";
  }

  function advanceQuestion() {
    if (!state.isLocked) return;
    if (state.currentIndex < state.sessionQuestions.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
    } else {
      showResults();
    }
  }

  /* ==================== Results Dashboard & Achievements ==================== */
  function getPerformanceTier(accuracy) {
    if (accuracy === 100) {
      return {
        rank: "Perfect Debugger",
        title: "Flawless Diagnostics",
        message: "Every bug caught accurately. Your debugging instincts across these challenges are sharp."
      };
    }
    if (accuracy >= 80) {
      return {
        rank: "Senior Debugger",
        title: "Strong Performance",
        message: "You diagnosed nearly every issue cleanly under time pressure. Review any missed diffs below."
      };
    }
    if (accuracy >= 60) {
      return {
        rank: "Bug Analyst",
        title: "Solid Progress",
        message: "Good pattern recognition! Check the Review Answers section below and try the next difficulty level."
      };
    }
    return {
      rank: "Apprentice Hunter",
      title: "Good Warm-Up",
      message: "Spotting bugs takes practice. Walk through every corrected snippet below and run another session."
    };
  }

  function showResults() {
    stopTimer();
    const total = state.sessionQuestions.length;
    const correctCount = state.answers.filter((a) => a && a.isCorrect).length;
    const incorrectCount = total - correctCount;
    const accuracy = Math.round((correctCount / total) * 100);
    const maxScore = total * POINTS_PER_CORRECT;

    // Update cumulative achievement progress
    const prevUnlocked = getUnlockedSet(state.progress);
    const pySessionCorrect = state.sessionQuestions.reduce((sum, q, idx) => {
      return sum + (state.answers[idx]?.isCorrect && q.language === "Python" ? 1 : 0);
    }, 0);
    const javaSessionCorrect = state.sessionQuestions.reduce((sum, q, idx) => {
      return sum + (state.answers[idx]?.isCorrect && q.language === "Java" ? 1 : 0);
    }, 0);

    state.progress.totalFixed += correctCount;
    state.progress.pythonFixed += pySessionCorrect;
    state.progress.javaFixed += javaSessionCorrect;
    if (accuracy === 100) state.progress.perfectRuns += 1;
    saveJson(STORAGE_KEY_PROGRESS, state.progress);

    const nowUnlocked = getUnlockedSet(state.progress);

    // Update best score for this mode
    const prevBest = getCurrentBestScore();
    const isNewBest = state.score > prevBest && state.score > 0;
    if (isNewBest) {
      state.bestScores[getModeKey()] = state.score;
      saveJson(STORAGE_KEY_BEST_MAP, state.bestScores);
    }
    syncHeaderAndBestUI();

    const cfg = DIFFICULTY_CONFIG[state.difficulty];
    const langLabel = state.language === "mixed" ? "Mixed" : state.language;
    const tier = getPerformanceTier(accuracy);

    el.newBestBanner.classList.toggle("hidden", !isNewBest);
    el.resultsRank.textContent = `${tier.rank} · ${cfg.label} · ${langLabel}`;
    el.resultsTitle.textContent = tier.title;
    el.resultsMessage.textContent = tier.message;
    el.resultsScore.textContent = `${state.score} / ${maxScore}`;
    el.resultsCorrect.textContent = String(correctCount);
    el.resultsIncorrect.textContent = String(incorrectCount);
    el.resultsStreak.textContent = `${state.bestStreak}×`;

    // Render Achievement Badges
    el.achievementsSummary.textContent = `${nowUnlocked.size} of ${ACHIEVEMENTS.length} unlocked`;
    el.achievementsGrid.innerHTML = ACHIEVEMENTS.map((ach) => {
      const current = ach.getProgress(state.progress);
      const isUnlocked = nowUnlocked.has(ach.id);
      const justUnlocked = isUnlocked && !prevUnlocked.has(ach.id);
      const pct = Math.min(100, Math.round((current / ach.target) * 100));

      return `
        <div class="badge-card ${isUnlocked ? "unlocked" : ""} ${justUnlocked ? "just-unlocked" : ""}">
          <div class="badge-top">
            <span class="badge-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ach.icon}</svg>
            </span>
            <span class="badge-state">${justUnlocked ? "New!" : isUnlocked ? "Unlocked" : "Locked"}</span>
          </div>
          <h4 class="badge-name">${escapeHtml(ach.name)}</h4>
          <p class="badge-desc">${escapeHtml(ach.desc)}</p>
          <div class="badge-progress">
            <div class="badge-progress-track"><div class="badge-progress-fill" style="width:${pct}%"></div></div>
            <span class="badge-progress-text">${current} / ${ach.target}</span>
          </div>
        </div>
      `;
    }).join("");

    // Render Complete Review Answers Section
    state.reviewsExpanded = false;
    el.toggleAllReviewsBtn.textContent = "Expand All";
    el.reviewList.innerHTML = "";

    state.sessionQuestions.forEach((q, idx) => {
      const rec = state.answers[idx] || { isCorrect: false, timedOut: true, selectedIndex: -1 };
      const details = document.createElement("details");
      details.className = "review-item";

      const summary = document.createElement("summary");
      const dot = document.createElement("span");
      dot.className = `review-status-dot ${rec.isCorrect ? "ok" : "miss"}`;
      dot.textContent = rec.isCorrect ? "✓" : "✕";

      const meta = document.createElement("div");
      meta.className = "review-meta";
      meta.innerHTML = `
        <span class="review-qnum">Q${idx + 1}</span>
        <span class="file-dot ${q.language === "Python" ? "dot-py" : "dot-java"}"></span>
        <span class="review-file">${escapeHtml(q.filename)}</span>
        <span class="lang-chip ${q.language === "Python" ? "lang-python" : "lang-java"}">${escapeHtml(q.language)}</span>
        <span class="cat-badge">${escapeHtml(q.category)}</span>
      `;

      const pts = document.createElement("span");
      pts.className = `review-pts ${rec.isCorrect ? "ok" : "miss"}`;
      pts.textContent = rec.isCorrect ? `+${POINTS_PER_CORRECT} pts` : rec.timedOut ? "Timeout" : "0 pts";

      const chevron = document.createElement("span");
      chevron.className = "review-chevron";
      chevron.innerHTML =
        '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>';

      summary.append(dot, meta, pts, chevron);

      const codeHtml = q.code
        .map((line, i) => {
          const ln = i + 1;
          const cls = ln === q.bugLine ? (rec.isCorrect ? "bug-fixed-glow" : "bug-highlight") : "";
          return `<div class="code-line ${cls}"><span class="line-num">${ln}</span><span class="line-content">${highlightCodeLine(line, q.language)}</span></div>`;
        })
        .join("");

      const userAnsText = rec.timedOut
        ? "Timed out (no answer selected)"
        : `${OPTION_LETTERS[rec.selectedIndex]} — ${q.options[rec.selectedIndex]}`;
      const rightAnsText = `${OPTION_LETTERS[q.correctIndex]} — ${q.options[q.correctIndex]}`;
      const originalLine = q.code[q.bugLine - 1] ?? "";

      const body = document.createElement("div");
      body.className = "review-body";
      body.innerHTML = `
        <p class="review-question-title">${escapeHtml(q.prompt)}</p>
        <div class="review-code-box">${codeHtml}</div>
        <div class="review-answer-grid">
          <div class="review-ans-box ${rec.isCorrect ? "is-right" : "is-wrong"}">
            <span class="meta-label">Your Answer</span>
            <div>${escapeHtml(userAnsText)}</div>
          </div>
          <div class="review-ans-box is-right">
            <span class="meta-label">Correct Answer</span>
            <div>${escapeHtml(rightAnsText)}</div>
          </div>
        </div>
        <p class="review-explanation">${escapeHtml(q.explanation)}</p>
        <div class="review-fix">
          <div class="diff-preview-head">LINE ${q.bugLine} CORRECTED CODE</div>
          <div class="diff-preview-row is-del"><span class="diff-sign">-</span><code>${escapeHtml(originalLine)}</code></div>
          <div class="diff-preview-row is-add"><span class="diff-sign">+</span><code>${escapeHtml(q.fixedLine)}</code></div>
        </div>
      `;

      details.append(summary, body);
      el.reviewList.appendChild(details);
    });

    el.accuracyRingFg.style.strokeDashoffset = String(RESULTS_RING_CIRCUMFERENCE);
    el.resultsAccuracy.textContent = "0%";

    showScreen("results");
    sfx.victory();

    requestAnimationFrame(() => {
      setTimeout(() => {
        const offset = RESULTS_RING_CIRCUMFERENCE * (1 - accuracy / 100);
        el.accuracyRingFg.style.strokeDashoffset = String(offset);
        animateNumber(el.resultsAccuracy, 0, accuracy, 750, "%");
      }, 100);
    });
  }

  function animateNumber(targetEl, start, end, duration, suffix = "") {
    const startTime = performance.now();
    function tick(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      targetEl.textContent = `${Math.round(start + (end - start) * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ==================== Event Bindings ==================== */
  el.difficultyGroup.addEventListener("click", (event) => {
    const btn = event.target.closest(".seg-btn");
    if (!btn) return;
    state.difficulty = btn.dataset.difficulty;
    syncSetupUI();
  });

  el.languageGroup.addEventListener("click", (event) => {
    const btn = event.target.closest(".seg-btn");
    if (!btn) return;
    state.language = btn.dataset.language;
    syncSetupUI();
  });

  el.countGroup.addEventListener("click", (event) => {
    const btn = event.target.closest(".seg-btn");
    if (!btn || btn.disabled) return;
    state.questionCount = Number.parseInt(btn.dataset.count, 10);
    syncSetupUI();
  });

  el.startGameBtn.addEventListener("click", startNewGame);
  el.playAgainBtn.addEventListener("click", startNewGame);
  el.restartGameBtn.addEventListener("click", startNewGame);
  el.backHomeBtn.addEventListener("click", goHome);
  el.brandHomeBtn.addEventListener("click", goHome);
  el.hintBtn.addEventListener("click", revealHint);
  el.nextQuestionBtn.addEventListener("click", advanceQuestion);

  el.toggleAllReviewsBtn.addEventListener("click", () => {
    state.reviewsExpanded = !state.reviewsExpanded;
    el.reviewList.querySelectorAll(".review-item").forEach((item) => {
      item.open = state.reviewsExpanded;
    });
    el.toggleAllReviewsBtn.textContent = state.reviewsExpanded ? "Collapse All" : "Expand All";
  });

  el.soundToggleBtn.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    saveSoundPreference(state.soundEnabled);
    syncSoundUI();
    if (state.soundEnabled) playTone(587.33, 0.08, "triangle", 0.045);
  });

  document.addEventListener("keydown", (event) => {
    if (state.currentScreen !== "game") return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    const key = event.key.toLowerCase();
    if (!state.isLocked) {
      if (key === "h") {
        event.preventDefault();
        revealHint();
        return;
      }
      const indexMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
      if (Object.prototype.hasOwnProperty.call(indexMap, key)) {
        event.preventDefault();
        handleAnswerSelection(indexMap[key], false);
      }
    } else if (key === "enter" && document.activeElement !== el.nextQuestionBtn) {
      event.preventDefault();
      advanceQuestion();
    }
  });

  /* ==================== Init ==================== */
  syncSetupUI();
  syncSoundUI();
})();
