/* =========================================================
   NEW HABITS APP — app.js (v26.1)
   FULL FILE REPLACEMENT (NO STUBS)

   Change in this version:
   - Craving Screen: replaces existing craving copy with a 4-step guided flow (scrollable),
     including step navigation and gentle action options.

   IMPORTANT:
   - No deletions outside the craving screen logic.
   - Storage key unchanged: new-habits-v22
   - No em dashes in UI strings created by JS.
   ========================================================= */

const STORAGE_KEY = "new-habits-v22";
const HISTORY_CAP = 120;

// You will add this image file later into your project folder.
// Recommended filename: emotional-wheel.jpg
const EMOTIONAL_WHEEL_SRC = "emotional-wheel.jpg";
const SHOW_EMOTIONAL_WHEEL = false;


/* ===== Quotes (placeholder; edit later) ===== */
const DAILY_QUOTES = [
  "Today is about direction, not force.",
  "You don’t need intensity. You need steadiness.",
  "One clean day builds a clean system.",
  "The work is small. The effect is not.",
  "You are practicing trust in yourself.",
  "Nothing to prove. Just show up.",
  "Discipline is kindness to your future self.",
  "This is how momentum is built.",
  "Calm effort beats urgency.",
  "You are learning to respond, not react.",
  "Small choices, repeated, change identity.",
  "You’re not fixing yourself. You’re training yourself.",
  "Patience is a form of strength.",
  "Today counts even if it’s imperfect.",
  "Consistency is already happening.",
  "You’re building stability, not control.",
  "Awareness is progress.",
  "You don’t rush growth.",
  "Finish the day with respect for yourself.",
  "This path works because it’s sustainable.",
  "You are practicing restraint, not deprivation.",
  "Progress feels quiet at first.",
  "The system is working even on hard days.",
  "You’re allowed to go slowly.",
  "Trust the process you committed to.",
  "You are becoming reliable to yourself.",
  "No drama. Just direction.",
  "Each day reinforces the next.",
  "This is how habits actually change.",
  "Start clean. Stay calm."
];

/* ===== Clean Habits (placeholder list; edit later) ===== */
const CLEAN_HABITS = [
  "Walk 10 minutes",
  "Gym / training (any amount counts)",
  "Stretch 5 minutes",
  "30 reps total (any mix)",
  "Breath reset 3 minutes",
  "Sit 5 minutes (no phone)",
  "Music + breathing 5 minutes",
  "Cold splash / cool rinse (optional)",
  "Tidy one surface 3 minutes",
  "Make bed",
  "Reset space 5 minutes (trash + dishes)",
  "Prep an easy meal/snack",
  "Journal 3 lines",
  "Read 5 minutes",
  "Message someone supportive",
  "Plan 1 win for today"
];

/* ===== DOM ===== */
const stageLabel = document.getElementById("stageLabel");

const screens = {
  intro: document.getElementById("screenIntro"),
  about: document.getElementById("screenAbout"),
  aw1: document.getElementById("screenAw1"),
  aw2: document.getElementById("screenAw2"),
  baseline: document.getElementById("screenBaseline"),
  program: document.getElementById("screenProgram"),
  journal: document.getElementById("screenJournal"),
  resources: document.getElementById("screenResources"),
  supplements: document.getElementById("screenSupplements"),
  history: document.getElementById("screenHistory"),
  connect: document.getElementById("screenConnect"),

  // New (created if missing)
  craving: document.getElementById("screenCraving"),
  completion: document.getElementById("screenCompletion"),
};

const btnStartAwareness = document.getElementById("btnStartAwareness");
const btnContinue = document.getElementById("btnContinue");
const btnResetAll = document.getElementById("btnResetAll");
const btnOpenResourcesHome = document.getElementById("btnOpenResourcesHome");



/* About */
const btnOpenAboutHome = document.getElementById("btnOpenAboutHome");
const btnOpenAboutResources = document.getElementById("btnOpenAboutResources");
const btnAboutBack = document.getElementById("btnAboutBack");

/* Awareness */
const day1Date = document.getElementById("day1Date");
const day2Date = document.getElementById("day2Date");
const aw1SubName = document.getElementById("aw1SubName");
const aw2SubName = document.getElementById("aw2SubName");
const aw1AddSub = document.getElementById("aw1AddSub");
const aw2AddSub = document.getElementById("aw2AddSub");
const aw1Subs = document.getElementById("aw1Subs");
const aw2Subs = document.getElementById("aw2Subs");
const aw1Complete = document.getElementById("aw1Complete");
const aw2Complete = document.getElementById("aw2Complete");

/* Baseline */
const baselineList = document.getElementById("baselineList");
const btnStartProgram = document.getElementById("btnStartProgram");
const btnBackHome1 = document.getElementById("btnBackHome1");

/* Program */
const btnBackHome2 = document.getElementById("btnBackHome2");
const programDayNumber = document.getElementById("programDayNumber");
const programPercent = document.getElementById("programPercent");
const programProgressFill = document.getElementById("programProgressFill");
const programSnapshot = document.getElementById("programSnapshot");
const programTargets = document.getElementById("programTargets");
const programLog = document.getElementById("programLog");
const programEncouragement = document.getElementById("programEncouragement");
const btnProgramPrevDay = document.getElementById("btnProgramPrevDay");
const btnProgramNextDay = document.getElementById("btnProgramNextDay");
const btnOpenJournal = document.getElementById("btnOpenJournal");
const btnOpenResourcesProgram = document.getElementById("btnOpenResourcesProgram");

/* Journal */
const journalTitle = document.getElementById("journalTitle");
const journalText = document.getElementById("journalText");
const btnSaveJournal = document.getElementById("btnSaveJournal");
const btnBackToProgram = document.getElementById("btnBackToProgram");
const journalSavedHint = document.getElementById("journalSavedHint");

/* Resources */
const btnResourcesBack = document.getElementById("btnResourcesBack");
const btnOpenSupplements = document.getElementById("btnOpenSupplements");

/* Supplements Back */
const btnSuppBack = document.getElementById("btnSuppBack");

/* Optional History */
const btnOpenHistory = document.getElementById("btnOpenHistory");
const btnHistoryBack = document.getElementById("btnHistoryBack");
const historyList = document.getElementById("historyList");

/* Connect */
const btnOpenConnect = document.getElementById("btnOpenConnect");
const btnConnectBack = document.getElementById("btnConnectBack");
const btnOpenInstagram = document.getElementById("btnOpenInstagram");
const btnCopyEmail = document.getElementById("btnCopyEmail");
const emailValue = document.getElementById("emailValue");
const emailCopiedHint = document.getElementById("emailCopiedHint");

/* ===== STATE ===== */
let state = loadState();

/* Always boot to intro */
state.phase = "intro";
saveState();

ensureExtraScreensExist();
render();

/* =========================================================
   EVENTS
   ========================================================= */
btnStartAwareness.onclick = () => {
  state.phase = "aw1";
  if (!state.day1Date) state.day1Date = todayKey();
  if (!state.day2Date) state.day2Date = addDays(state.day1Date, 1);
  saveState();
  render();
};

btnContinue.onclick = () => {
  if (state.program?.completed?.done) state.phase = "completion";
  else if (state.program?.started) state.phase = "program";
  else if (state.baseline && Object.keys(state.baseline).length) state.phase = "baseline";
  else if (hasAnyCompleteDose("day1")) state.phase = "aw2";
  else state.phase = "aw1";
  saveState();
  render();
};

btnResetAll.onclick = () => {
  if (!confirm("Reset all local data?")) return;
  localStorage.removeItem(STORAGE_KEY);
  state = freshState();
  saveState();
  ensureExtraScreensExist();
  render();
};

const btnRestartProgram = document.getElementById("btnRestartProgram");

if (btnRestartProgram) {
  btnRestartProgram.onclick = () => {
    if (!confirm("Restart the program? History will be kept.")) return;

    state.program = {
      started: false,
      currentDay: 1,
      viewDay: 1,
      logs: {},
      journal: {},
      daily: {},
      completedDays: {},
      lastFinishSummary: null,
      completed: null
    };

    state.phase = "baseline";
    saveState();
    render();
  };
}


/* ===== ABOUT NAV (Home + Resources) ===== */
function openAbout(fromPhase) {
  state.aboutReturnPhase = fromPhase || "intro";
  state.phase = "about";
  saveState();
  render();
}

if (btnOpenAboutHome) btnOpenAboutHome.onclick = () => openAbout("intro");
if (btnOpenAboutResources) btnOpenAboutResources.onclick = () => openAbout("resources");

if (btnAboutBack) {
  btnAboutBack.onclick = () => {
    const backTo = state.aboutReturnPhase || "intro";
    state.aboutReturnPhase = null;
    state.phase = backTo;
    saveState();
    render();
  };
}

/* ===== RESOURCES NAV ===== */
btnOpenResourcesHome.onclick = () => {
  state.phase = "resources";
  saveState();
  render();
};

btnBackHome1.onclick = btnBackHome2.onclick = () => {
  snapshotIfLeavingProgram("home");
  state.phase = "intro";
  saveState();
  render();
};

btnResourcesBack.onclick = () => {
  snapshotIfLeavingProgram("resourcesBack");
  state.phase = state.program?.completed?.done ? "completion" : (state.program?.started ? "program" : "intro");
  saveState();
  render();
};

btnOpenSupplements.onclick = () => {
  snapshotIfLeavingProgram("toSupplements");
  state.phase = "supplements";
  saveState();
  render();
};

/* Supplements Back -> Resources */
if (btnSuppBack) {
  btnSuppBack.onclick = () => {
    state.phase = "resources";
    saveState();
    render();
  };
}

/* ===== OPTIONAL HISTORY NAV ===== */
if (btnOpenHistory) {
  btnOpenHistory.onclick = () => {
    state.phase = "history";
    saveState();
    render();
  };
}
if (btnHistoryBack) {
  btnHistoryBack.onclick = () => {
    state.phase = "resources";
    saveState();
    render();
  };
}

/* ===== CONNECT NAV ===== */
if (btnOpenConnect) {
  btnOpenConnect.onclick = () => {
    state.phase = "connect";
    saveState();
    render();
  };
}

if (btnConnectBack) {
  btnConnectBack.onclick = () => {
    state.phase = "resources";
    saveState();
    render();
  };
}

if (btnOpenInstagram) {
  btnOpenInstagram.onclick = () => {
    window.open("https://instagram.com/shineyd1111", "_blank", "noopener,noreferrer");
  };
}

if (btnCopyEmail) {
  btnCopyEmail.onclick = async () => {
    const email = (emailValue?.textContent || "shineyd1111@gmail.com").trim();
    const ok = await copyToClipboard(email);
    if (ok) flashCopied();
  };
}

/* Awareness add substance */
aw1AddSub.onclick = () => addSub("day1");
aw2AddSub.onclick = () => addSub("day2");

aw1Complete.onclick = () => {
  state.phase = "aw2";
  saveState();
  render();
};

aw2Complete.onclick = () => {
  if (!hasAtLeastOneCompleteDose("day1") || !hasAtLeastOneCompleteDose("day2")) {
    alert("Each day needs at least one dose with time + amount.");
    return;
  }
  state.baseline = computeBaseline();
  Object.keys(state.baseline || {}).forEach(k => { state.baseline[k].hasLoggedOnce = false; });
  state.phase = "baseline";
  saveState();
  render();
};

btnStartProgram.onclick = () => {
  ensureProgramState();
  ensureBaselineForProgram();
  state.program.started = true;

  if (!isFinite(state.program.currentDay)) state.program.currentDay = 1;
  if (!isFinite(state.program.viewDay)) state.program.viewDay = state.program.currentDay;

  state.phase = "program";
  saveState();
  render();
};

/* Program nav (VIEW ONLY) */
btnProgramPrevDay.onclick = () => {
  ensureProgramState();
  state.program.viewDay = Math.max(1, (state.program.viewDay || state.program.currentDay || 1) - 1);
  saveState();
  render();
};

btnProgramNextDay.onclick = () => {
  ensureProgramState();
  const current = state.program.currentDay || 1;
  const view = state.program.viewDay || current;

  if (view < current) {
    state.program.viewDay = Math.min(current, view + 1);
    saveState();
    render();
  }
};

btnOpenJournal.onclick = () => {
  state.phase = "journal";
  saveState();
  render();
};

btnBackToProgram.onclick = () => {
  state.phase = state.program?.completed?.done ? "completion" : "program";
  saveState();
  render();
};

btnSaveJournal.onclick = () => {
  ensureProgramState();
  const day = getViewDay();
  const k = String(day);
  state.program.journal[k] = journalText.value;
  saveState();
  flashSaved();
};

btnOpenResourcesProgram.onclick = () => {
  snapshotIfLeavingProgram("toResources");
  state.phase = "resources";
  saveState();
  render();
};

/* =========================================================
   RENDER
   ========================================================= */
function render() {
  ensureExtraScreensExist();

  Object.values(screens).forEach(s => s && s.classList.add("hidden"));

  if (btnContinue) {
    btnContinue.classList.toggle(
      "hidden",
      !(
        (state.baseline && Object.keys(state.baseline).length) ||
        hasAnyCompleteDose("day1") ||
        state.program?.started ||
        state.program?.completed?.done
      )
    );
  }

  // Resources: hide History button until it exists
  if (btnOpenHistory) {
    btnOpenHistory.classList.toggle("hidden", !hasAnyHistory());
  }

  updateStageLabel();

  if (state.phase === "intro") return screens.intro.classList.remove("hidden");
  if (state.phase === "about") return screens.about.classList.remove("hidden");

  if (state.phase === "aw1") {
    screens.aw1.classList.remove("hidden");
    if (day1Date) day1Date.value = state.day1Date || todayKey();
    renderSubs("day1", aw1Subs);
    return;
  }

  if (state.phase === "aw2") {
    screens.aw2.classList.remove("hidden");
    if (day2Date) day2Date.value = state.day2Date || addDays(todayKey(), 1);
    renderSubs("day2", aw2Subs);
    return;
  }

  if (state.phase === "baseline") {
    screens.baseline.classList.remove("hidden");
    renderBaseline();
    return;
  }

  if (state.phase === "program") {
    screens.program.classList.remove("hidden");
    renderProgram();
    return;
  }

  if (state.phase === "journal") {
    screens.journal.classList.remove("hidden");
    renderJournal();
    return;
  }

  if (state.phase === "resources") {
    screens.resources.classList.remove("hidden");
    ensureResourcesExtras();
    return;
  }

  if (state.phase === "supplements") return screens.supplements.classList.remove("hidden");

  if (state.phase === "history" && screens.history) {
    screens.history.classList.remove("hidden");
    renderHistory();
    return;
  }

  if (state.phase === "connect" && screens.connect) {
    screens.connect.classList.remove("hidden");
    return;
  }

  if (state.phase === "craving" && screens.craving) {
    screens.craving.classList.remove("hidden");
    renderCravingScreen();
    return;
  }

  if (state.phase === "completion" && screens.completion) {
    screens.completion.classList.remove("hidden");
    renderCompletionScreen();
    return;
  }

  // Fallback
  state.phase = "intro";
  saveState();
  screens.intro.classList.remove("hidden");
}

/* =========================================================
   STAGE LABEL
   ========================================================= */
function updateStageLabel() {
  if (!stageLabel) return;

  if (state.phase === "intro") stageLabel.textContent = "Welcome";
  else if (state.phase === "about") stageLabel.textContent = "About";
  else if (state.phase === "aw1") stageLabel.textContent = "Awareness Day 1";
  else if (state.phase === "aw2") stageLabel.textContent = "Awareness Day 2";
  else if (state.phase === "baseline") stageLabel.textContent = "Baseline";
  else if (state.phase === "program") stageLabel.textContent = `Program Day ${getViewDay()}`;
  else if (state.phase === "journal") stageLabel.textContent = `Journal Day ${getViewDay()}`;
  else if (state.phase === "resources") stageLabel.textContent = "Resources";
  else if (state.phase === "supplements") stageLabel.textContent = "Supplements";
  else if (state.phase === "history") stageLabel.textContent = "History";
  else if (state.phase === "connect") stageLabel.textContent = "Connect";
  else if (state.phase === "craving") stageLabel.textContent = "Craving";
  else if (state.phase === "completion") stageLabel.textContent = "Completed";
  else stageLabel.textContent = "New Habits";
}

/* =========================================================
   PROGRAM (manual advance + view browsing)
   ========================================================= */
function ensureProgramState() {
  if (!state.program) state.program = { started: false, currentDay: 1, viewDay: 1, logs: {}, journal: {}, daily: {}, completedDays: {}, lastFinishSummary: null, completed: null };
  if (!state.program.logs) state.program.logs = {};
  if (!state.program.journal) state.program.journal = {};
  if (!state.program.daily) state.program.daily = {};
  if (!state.program.completedDays) state.program.completedDays = {};
  if (state.program.lastFinishSummary == null) state.program.lastFinishSummary = null;
  if (state.program.completed == null) state.program.completed = null;

  // Migration support from older builds that used program.day
  if (isFinite(state.program.day) && (!isFinite(state.program.currentDay) || !isFinite(state.program.viewDay))) {
    const d = Math.max(1, Math.min(30, Number(state.program.day)));
    state.program.currentDay = d;
    state.program.viewDay = d;
  }

  if (!isFinite(state.program.currentDay)) state.program.currentDay = 1;
  if (!isFinite(state.program.viewDay)) state.program.viewDay = state.program.currentDay;

  state.program.currentDay = Math.max(1, Math.min(30, Number(state.program.currentDay)));
  state.program.viewDay = Math.max(1, Math.min(state.program.currentDay, Number(state.program.viewDay)));
}

function ensureBaselineForProgram() {
  const hasBaseline = state.baseline && Object.keys(state.baseline).length > 0;
  if (hasBaseline) return;

  if (hasAtLeastOneCompleteDose("day1") && hasAtLeastOneCompleteDose("day2")) {
    state.baseline = computeBaseline();
    Object.keys(state.baseline || {}).forEach(k => { state.baseline[k].hasLoggedOnce = false; });
    saveState();
  }
}

function getViewDay() {
  ensureProgramState();
  return state.program.viewDay || state.program.currentDay || 1;
}

function getCurrentDay() {
  ensureProgramState();
  return state.program.currentDay || 1;
}

function ensureDailyState(day) {
  ensureProgramState();
  const k = String(day);
  if (!state.program.daily[k]) state.program.daily[k] = { morningDone: false, cleanHabits: [] };
  if (state.program.daily[k].morningDone == null) state.program.daily[k].morningDone = false;
  if (!Array.isArray(state.program.daily[k].cleanHabits)) state.program.daily[k].cleanHabits = [];
  return state.program.daily[k];
}

function renderProgram() {
  ensureProgramState();
  ensureBaselineForProgram();

  const viewDay = getViewDay();
  const currentDay = getCurrentDay();
  const isActiveDay = viewDay === currentDay;

  if (programDayNumber) programDayNumber.textContent = viewDay;

  if (programPercent) programPercent.textContent = `${Math.round(((currentDay - 1) / 30) * 100)}%`;
  if (programProgressFill) programProgressFill.style.width = `${((currentDay - 1) / 30) * 100}%`;

  if (programEncouragement) {
    programEncouragement.textContent =
      currentDay === 14 ? "Day 14. You’re already about halfway through. Keep it calm."
      : currentDay === 21 ? "Day 21. This is real momentum. No perfection needed."
      : "Progress over perfection. Even messy days count.";
  }

  if (btnProgramPrevDay) btnProgramPrevDay.classList.toggle("hidden", viewDay <= 1);
  if (btnProgramNextDay) btnProgramNextDay.classList.toggle("hidden", !(viewDay < currentDay));

  const targets = computeTargetsForDay(state.baseline, viewDay);
  renderSnapshot(viewDay, targets);
  renderTargets(targets);
  renderProgramLog(viewDay, targets);

  // Craving button (Program)
  ensureCravingButtonInProgram();

  // Daily Anchor + Clean Habits CTAs (per VIEW day)
  ensurePracticeCTAs(viewDay);

  // Finish Day CTA: only on active day (and gated by Daily Anchor)
  ensureFinishDayCTA(isActiveDay, currentDay);
}

function ensureCravingButtonInProgram() {
  if (!screens.program) return;

  let wrap = document.getElementById("cravingBtnWrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.id = "cravingBtnWrap";
    wrap.style.marginTop = "12px";

    // Place above Optional logging header if possible
    const h3s = screens.program.querySelectorAll("h3");
    const optionalH3 = Array.from(h3s).find(x => (x.textContent || "").toLowerCase().includes("optional"));
    if (optionalH3 && optionalH3.parentNode === screens.program) {
      screens.program.insertBefore(wrap, optionalH3);
    } else {
      screens.program.appendChild(wrap);
    }
  }

  wrap.innerHTML = "";

  const btn = document.createElement("button");
  btn.className = "btn";
  btn.textContent = "Feeling a craving?";

  const hint = document.createElement("div");
  hint.className = "tiny muted";
  hint.style.marginTop = "6px";
  hint.textContent = "A calm check-in. No logging required.";

  btn.onclick = () => {
    state.cravingReturnPhase = "program";
    state.cravingStep = 0;
    saveState();
    state.phase = "craving";
    saveState();
    render();
  };

  wrap.appendChild(btn);
  wrap.appendChild(hint);
}

function ensurePracticeCTAs(day) {
  if (!screens.program) return;

  const daily = ensureDailyState(day);
  const anchorDone = !!daily.morningDone;
  const cleanCount = (daily.cleanHabits || []).length;

  let wrap = document.getElementById("practiceWrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.id = "practiceWrap";
    wrap.style.marginTop = "14px";
    wrap.style.display = "grid";
    wrap.style.gap = "10px";

    const finish = document.getElementById("finishDayWrap");
    if (finish && finish.parentNode === screens.program) {
      screens.program.insertBefore(wrap, finish);
    } else {
      screens.program.appendChild(wrap);
    }
  }

  wrap.innerHTML = "";

  const row = document.createElement("div");
  row.className = "row2";
  row.style.marginTop = "0";

  const btnAnchor = document.createElement("button");
  btnAnchor.className = "btn";
  btnAnchor.textContent = `Daily Anchor${anchorDone ? " ✅" : ""}`;

  const btnClean = document.createElement("button");
  btnClean.className = "btn";
  btnClean.textContent = cleanCount > 0 ? `Clean Habits ✅ x${cleanCount}` : "Clean Habits";

  btnAnchor.onclick = () => openDailyAnchorModal(day);
  btnClean.onclick = () => openCleanHabitsModal(day);

  row.appendChild(btnAnchor);
  row.appendChild(btnClean);

  const hint = document.createElement("div");
  hint.className = "tiny muted";
  hint.textContent = "Supportive actions. Best done in the morning, but any time counts.";

  wrap.appendChild(row);
  wrap.appendChild(hint);
}

function ensureFinishDayCTA(show, currentDay) {
  if (!screens.program) return;

  let wrap = document.getElementById("finishDayWrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.id = "finishDayWrap";
    wrap.style.marginTop = "14px";
    wrap.style.display = "grid";
    wrap.style.gap = "10px";
    screens.program.appendChild(wrap);
  }

  wrap.innerHTML = "";
  if (!show) return;

  const btnFinish = document.createElement("button");
  btnFinish.className = "btn primary";
  btnFinish.textContent = currentDay >= 30 ? "Finish Day 30" : "Finish Day";

  const sub = document.createElement("div");
  sub.className = "tiny muted";
  sub.textContent = "Close out the day for a clean dopamine win. No perfection required.";

  btnFinish.onclick = () => {
    const daily = ensureDailyState(currentDay);
    if (!daily.morningDone) {
      openFinishGateModal(currentDay);
      return;
    }

    addHistorySnapshotForProgramDay(getCurrentDay());

    const summary = recordCompletionAndBuildFinishSummary(currentDay);
    state.program.lastFinishSummary = summary;
    saveState();

    openMissionCompleteModal(summary);
  };

  wrap.appendChild(btnFinish);
  wrap.appendChild(sub);
}

/* =========================================================
   Completion tracking + Finish Day messaging
   ========================================================= */
function recordCompletionAndBuildFinishSummary(day) {
  ensureProgramState();
  ensureBaselineForProgram();

  const targets = computeTargetsForDay(state.baseline, day);
  const base = state.baseline || {};

  const per = targets.map(t => {
    const logged = getLoggedForDaySubstance(day, t.name);
    const baselineVal = Number(base?.[t.name]?.value) || 0;
    const targetVal = Number(t.target) || 0;

    const overTarget = logged > targetVal + 1e-9;
    const belowBaseline = baselineVal > 0 ? (logged <= baselineVal + 1e-9) : true;

    return {
      name: t.name,
      unit: t.unit,
      logged: round2(logged),
      target: round2(targetVal),
      baseline: round2(baselineVal),
      overTarget,
      belowBaseline
    };
  });

  const anyOverTarget = per.some(x => x.overTarget);
  const belowBaselineCount = per.filter(x => x.belowBaseline).length;
  const totalSubs = per.length;

  const meetsTargets = per.length ? per.every(x => !x.overTarget) : true;

  state.program.completedDays[String(day)] = {
    day,
    completedAt: Date.now(),
    meetsTargets,
    anyOverTarget,
    belowBaselineCount,
    totalSubs
  };

  const successfulDays = countSuccessfulDays();
  const completedDays = countCompletedDays();

  return {
    day,
    anyOverTarget,
    meetsTargets,
    belowBaselineCount,
    totalSubs,
    successfulDays,
    completedDays,
    per
  };
}

function countSuccessfulDays() {
  ensureProgramState();
  const items = Object.values(state.program.completedDays || {});
  return items.filter(x => x && x.meetsTargets === true).length;
}

function countCompletedDays() {
  ensureProgramState();
  return Object.keys(state.program.completedDays || {}).length;
}

function getLoggedForDaySubstance(day, name) {
  ensureProgramState();
  const entries = (state.program.logs?.[String(day)]?.[name]?.entries) || [];
  return sumEntries(entries);
}

/* =========================================================
   Dismissible Modals
   ========================================================= */
function openDismissibleModal(buildCardFn) {
  const existing = document.getElementById("nhOverlayPractice");
  if (existing) existing.remove();

  const overlay = document.createElement("div");
  overlay.id = "nhOverlayPractice";
  overlay.style.position = "fixed";
  overlay.style.inset = "0";
  overlay.style.background = "rgba(0,0,0,.45)";
  overlay.style.backdropFilter = "blur(4px)";
  overlay.style.display = "flex";
  overlay.style.alignItems = "center";
  overlay.style.justifyContent = "center";
  overlay.style.padding = "18px";
  overlay.style.zIndex = "9998";

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.remove();
  });

  const card = buildCardFn(() => overlay.remove());
  overlay.appendChild(card);
  document.body.appendChild(overlay);
}

function openFinishGateModal(day) {
  openDismissibleModal((close) => {
    const card = document.createElement("div");
    card.className = "card";
    card.style.width = "100%";
    card.style.maxWidth = "420px";

    const h = document.createElement("h2");
    h.textContent = "Quick check-in";

    const p = document.createElement("p");
    p.className = "muted";
    p.textContent = "Before you finish the day, do your Daily Anchor. Missed it earlier? No problem. You can do it now in about 2 minutes.";

    const btnDoNow = document.createElement("button");
    btnDoNow.className = "btn primary";
    btnDoNow.textContent = "Do Daily Anchor now (2 minutes)";

    const btnClose = document.createElement("button");
    btnClose.className = "btn ghost";
    btnClose.textContent = "Close";

    btnDoNow.onclick = () => {
      close();
      openDailyAnchorModal(day);
    };

    btnClose.onclick = () => close();

    card.appendChild(h);
    card.appendChild(p);
    card.appendChild(btnDoNow);
    card.appendChild(btnClose);
    return card;
  });
}

function openDailyAnchorModal(day) {
  openDismissibleModal((close) => {
    const daily = ensureDailyState(day);

    const card = document.createElement("div");
    card.className = "card";
    card.style.width = "100%";
    card.style.maxWidth = "420px";

    const h = document.createElement("h2");
    h.textContent = "Daily Anchor";

    const meta = document.createElement("div");
    meta.className = "tiny muted";
    meta.textContent = `Day ${day} · Best done in the morning, but any time works.`;

    const list = document.createElement("div");
    list.className = "list";
    list.style.marginTop = "10px";

    const steps = [
      { title: "Hydrate", body: "Hydrate if it fits your timing. Keep it light." },
      { title: "Move", body: "2 to 5 minutes easy movement. Loosen the system." },
      { title: "Breathe", body: "10 slow exhales. Calm over force." },
      { title: "Affirmations", body: "One line. Keep it believable. Keep it kind." }
    ];

    steps.forEach(s => {
      const row = document.createElement("div");
      row.className = "tiny";
      row.style.padding = "8px 0";
      row.style.borderTop = "1px solid rgba(255,255,255,.08)";
      row.innerHTML = `<strong>${escapeHtml(s.title)}:</strong> <span class="muted">${escapeHtml(s.body)}</span>`;
      list.appendChild(row);
    });

    const btnComplete = document.createElement("button");
    btnComplete.className = "btn primary";
    btnComplete.style.marginTop = "12px";
    btnComplete.textContent = daily.morningDone ? "Daily Anchor Completed ✅" : "Complete Daily Anchor";

    btnComplete.onclick = () => {
      daily.morningDone = true;
      saveState();
      render();
      close();
    };

    const btnClose = document.createElement("button");
    btnClose.className = "btn ghost";
    btnClose.textContent = "Close";
    btnClose.onclick = () => close();

    card.appendChild(h);
    card.appendChild(meta);
    card.appendChild(list);
    card.appendChild(btnComplete);
    card.appendChild(btnClose);

    return card;
  });
}

function openCleanHabitsModal(day) {
  openDismissibleModal((close) => {
    const daily = ensureDailyState(day);

    const card = document.createElement("div");
    card.className = "card";
    card.style.width = "100%";
    card.style.maxWidth = "420px";

    const h = document.createElement("h2");
    h.textContent = "Clean Habits";



    const meta = document.createElement("div");
    meta.className = "tiny muted";
    meta.textContent = `Day ${day} · Choose 1+ (you can check multiple)`;

    const list = document.createElement("div");
    list.className = "list";
    list.style.marginTop = "10px";

    const selected = new Set((daily.cleanHabits || []).map(String));

    CLEAN_HABITS.forEach(label => {
      const item = document.createElement("label");
      item.style.display = "flex";
      item.style.alignItems = "center";
      item.style.gap = "10px";
      item.style.padding = "10px 0";
      item.style.borderTop = "1px solid rgba(255,255,255,.08)";
      item.style.cursor = "pointer";

      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = selected.has(label);
      cb.style.transform = "scale(1.1)";

      const text = document.createElement("div");
      text.className = "tiny";
      text.textContent = label;

      cb.onchange = () => {
        if (cb.checked) selected.add(label);
        else selected.delete(label);

        daily.cleanHabits = Array.from(selected);
        saveState();
        render();
      };

      item.appendChild(cb);
      item.appendChild(text);
      list.appendChild(item);
    });

    const footer = document.createElement("div");
    footer.className = "tiny muted";
    footer.style.marginTop = "10px";
    footer.textContent = "Supportive actions, not rules. Any honest effort counts.";

    const btnClose = document.createElement("button");
    btnClose.className = "btn ghost";
    btnClose.style.marginTop = "12px";
    btnClose.textContent = "Close";
    btnClose.onclick = () => close();

    card.appendChild(h);
    card.appendChild(meta);
    card.appendChild(list);
    card.appendChild(footer);
    card.appendChild(btnClose);

    return card;
  });
}

/* =========================================================
   Mission Complete modal
   - Updated: Day 30 shows "Complete Program" option
   ========================================================= */
function openMissionCompleteModal(summary) {
  ensureProgramState();

  const currentDay = getCurrentDay();
  const daysLeft = Math.max(0, 30 - currentDay);

  const s = summary || state.program.lastFinishSummary || null;

  let overlay = document.getElementById("nhModalOverlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "nhModalOverlay";
    overlay.style.position = "fixed";
    overlay.style.inset = "0";
    overlay.style.background = "rgba(0,0,0,.55)";
    overlay.style.backdropFilter = "blur(4px)";
    overlay.style.display = "flex";
    overlay.style.alignItems = "center";
    overlay.style.justifyContent = "center";
    overlay.style.padding = "18px";
    overlay.style.zIndex = "9999";
    document.body.appendChild(overlay);
  }
  overlay.innerHTML = "";

  const card = document.createElement("div");
  card.className = "card";
  card.style.width = "100%";
  card.style.maxWidth = "420px";

  const h = document.createElement("h2");
  h.textContent = "You did it.";

  const p = document.createElement("p");
  p.className = "muted";
  p.innerHTML = `Day <strong>${currentDay}</strong> complete. <strong>${daysLeft}</strong> days left.`;

  const msg = document.createElement("p");
  msg.className = "tiny muted";
  msg.style.marginTop = "8px";
  msg.textContent = buildFinishSupportMessage(s);

  // Buttons
  const btnPrimary = document.createElement("button");
  btnPrimary.className = "btn primary";

  const btnSecondary = document.createElement("button");
  btnSecondary.className = "btn ghost";
  btnSecondary.textContent = "Close";

  if (currentDay >= 30) {
    btnPrimary.textContent = "Complete Program";
    btnPrimary.onclick = () => {
      closeModal();
      completeProgramNow();
    };
  } else {
    btnPrimary.textContent = `Start Day ${currentDay + 1}`;
    btnPrimary.onclick = () => {
      state.program.currentDay = Math.min(30, currentDay + 1);
      state.program.viewDay = state.program.currentDay;
      saveState();
      renderStartDayFrame(overlay, state.program.currentDay);
    };
  }

  btnSecondary.onclick = () => closeModal();

  card.appendChild(h);
  card.appendChild(p);
  card.appendChild(msg);
  card.appendChild(btnPrimary);
  card.appendChild(btnSecondary);

  overlay.appendChild(card);

  function closeModal() {
    const el = document.getElementById("nhModalOverlay");
    if (el) el.remove();
    render();
  }
}

function buildFinishSupportMessage(summary) {
  if (!summary || !summary.per || !Array.isArray(summary.per)) {
    return "You don’t need a perfect day to earn a finished day. Keep it calm and keep going.";
  }

  const totalSubs = summary.totalSubs || summary.per.length || 0;
  const belowCount = Number(summary.belowBaselineCount) || 0;

  if (!totalSubs) {
    return "Finished is finished. No perfection required. Keep going.";
  }

  if (belowCount === totalSubs) {
    return `Quick comparison: today was below your baseline across ${totalSubs} of ${totalSubs}. That is progress.`;
  }

  const successful = Number(summary.successfulDays) || 0;
  const completed = Number(summary.completedDays) || 0;

  if (summary.anyOverTarget) {
    const baseLine = `Quick comparison: today was below your baseline on ${belowCount} of ${totalSubs}.`;
    const reminder = successful > 0
      ? `One higher day does not change the fact you already finished ${successful} day${successful === 1 ? "" : "s"} on target.`
      : "One higher day does not cancel your momentum.";

    return `${baseLine} Today was a higher day on some targets. ${reminder} Tomorrow is still your next step.`;
  }

  if (completed > 0) {
    return `Quick comparison: today was below your baseline on ${belowCount} of ${totalSubs}. Keep going. Completed days: ${completed}.`;
  }

  return `Quick comparison: today was below your baseline on ${belowCount} of ${totalSubs}. Keep going.`;
}

function renderStartDayFrame(overlay, day) {
  const q = DAILY_QUOTES[(day - 1) % DAILY_QUOTES.length] || "Start clean. Stay calm.";

  overlay.innerHTML = "";

  const card = document.createElement("div");
  card.className = "card";
  card.style.width = "100%";
  card.style.maxWidth = "420px";

  const h = document.createElement("h2");
  h.textContent = `Start Day ${day}`;

  const quoteBox = document.createElement("div");
  quoteBox.className = "list";
  quoteBox.style.marginTop = "10px";

  const quote = document.createElement("div");
  quote.className = "tiny";
  quote.style.fontSize = "13px";
  quote.style.lineHeight = "1.5";
  quote.innerHTML = `<strong>“${escapeHtml(q)}”</strong>`;

  const frame = document.createElement("div");
  frame.className = "tiny muted";
  frame.style.marginTop = "8px";
  frame.textContent = "Today is practice. Keep it calm. Keep it honest. One step is enough.";

  quoteBox.appendChild(quote);
  quoteBox.appendChild(frame);

  const btnStart = document.createElement("button");
  btnStart.className = "btn primary";
  btnStart.textContent = "Start Day";

  const btnClose = document.createElement("button");
  btnClose.className = "btn ghost";
  btnClose.textContent = "Not now";

  btnStart.onclick = () => {
    const el = document.getElementById("nhModalOverlay");
    if (el) el.remove();
    saveState();
    render();
  };

  btnClose.onclick = () => {
    const el = document.getElementById("nhModalOverlay");
    if (el) el.remove();
    render();
  };

  card.appendChild(h);
  card.appendChild(quoteBox);
  card.appendChild(btnStart);
  card.appendChild(btnClose);

  overlay.appendChild(card);
}

function renderSnapshot(day, targets) {
  if (!programSnapshot) return;
  programSnapshot.innerHTML = "<strong>Today snapshot</strong>";

  targets.forEach(t => {
    const entries = (state.program.logs?.[String(day)]?.[t.name]?.entries) || [];
    const logged = sumEntries(entries);

    const div = document.createElement("div");
    div.className = "tiny";
    div.textContent = `${t.name}: ${fmtNum(logged)} ${t.unit} / ${fmtNum(t.target)} ${t.unit}`;
    programSnapshot.appendChild(div);
  });

  const insight = document.createElement("div");
  insight.className = "tiny muted";
  insight.textContent = "Targets are a compass, not a judge.";
  programSnapshot.appendChild(insight);
}

/* =========================================================
   PROGRAM LOG
   - Quick Tap + spacing + last logged display
   ========================================================= */
function renderProgramLog(day, targets) {
  if (!programLog) return;
  programLog.innerHTML = "";

  if (!targets.length) {
    const msg = document.createElement("div");
    msg.className = "tiny muted";
    msg.textContent = "No targets yet. Go back to Baseline and start the program again.";
    programLog.appendChild(msg);
    return;
  }

  const dayKey = String(day);
  if (!state.program.logs[dayKey]) state.program.logs[dayKey] = {};

  targets.forEach(t => {
    if (!state.program.logs[dayKey][t.name]) state.program.logs[dayKey][t.name] = { entries: [] };

    if (state.baseline?.[t.name] && state.baseline[t.name].hasLoggedOnce == null) {
      state.baseline[t.name].hasLoggedOnce = false;
    }
    ensureBaselineSubSettings(t.name);

    const block = document.createElement("div");
    block.className = "list";
    block.style.marginBottom = "10px";

    const header = document.createElement("div");
    header.style.display = "flex";
    header.style.justifyContent = "space-between";
    header.style.alignItems = "baseline";
    header.style.gap = "10px";

    const title = document.createElement("div");
    title.innerHTML = `<strong>${escapeHtml(t.name)}</strong> <span class="tiny muted">target ${fmtNum(t.target)} ${t.unit}</span>`;
    header.appendChild(title);

    const total = sumEntries(state.program.logs[dayKey][t.name].entries);
    const totalEl = document.createElement("div");
    totalEl.className = "tiny muted";
    totalEl.textContent = `logged ${fmtNum(total)} ${t.unit}`;
    header.appendChild(totalEl);

    block.appendChild(header);

    // Last logged + spacing goal (optional)
    const metaRow = document.createElement("div");
    metaRow.style.display = "flex";
    metaRow.style.justifyContent = "space-between";
    metaRow.style.gap = "10px";
    metaRow.style.marginTop = "8px";

    const last = document.createElement("div");
    last.className = "tiny muted";

    const spacing = document.createElement("div");
    spacing.className = "tiny muted";
    spacing.style.textAlign = "right";

    const entriesForMeta = state.program.logs[dayKey][t.name].entries || [];
    const latestEntry = getLatestEntryByTime(entriesForMeta);
    if (latestEntry && latestEntry.time) {
      const ago = minutesAgoFromHHMM(latestEntry.time);
      last.textContent = `Last logged: ${ago}`;
    } else {
      last.textContent = "Last logged: none yet";
    }

    const spacingMin = Number(state.baseline?.[t.name]?.spacingMinutes);
    spacing.textContent = isFinite(spacingMin) && spacingMin > 0
      ? `Spacing goal: ${fmtSpacing(spacingMin)}`
      : "Spacing goal: none";

    metaRow.appendChild(last);
    metaRow.appendChild(spacing);
    block.appendChild(metaRow);

    // Unit row
    const unitRow = document.createElement("div");
    unitRow.style.display = "flex";
    unitRow.style.gap = "10px";
    unitRow.style.marginTop = "10px";
    unitRow.style.alignItems = "center";

    const unitLabel = document.createElement("div");
    unitLabel.className = "tiny muted";
    unitLabel.textContent = "Unit:";
    unitRow.appendChild(unitLabel);

    const unitSelect = makeUnitSelect(t.unit);
    unitSelect.onchange = () => {
      setUnitForSubstance(t.name, unitSelect.value);
      saveState();
      render();
    };
    unitRow.appendChild(unitSelect);
    block.appendChild(unitRow);

    // Quick Tap + settings
    const quickWrap = document.createElement("div");
    quickWrap.style.marginTop = "10px";
    quickWrap.style.display = "grid";
    quickWrap.style.gap = "10px";

    const quickRow = document.createElement("div");
    quickRow.className = "row2";
    quickRow.style.marginTop = "0";

    const btnQuick = document.createElement("button");
    btnQuick.className = "btn";
    btnQuick.textContent = "Quick Tap (log now)";

    const quickLabel = document.createElement("div");
    quickLabel.className = "tiny muted";
    quickLabel.style.display = "flex";
    quickLabel.style.alignItems = "center";
    quickLabel.style.justifyContent = "flex-end";
    quickLabel.textContent = "";

    quickRow.appendChild(btnQuick);
    quickRow.appendChild(quickLabel);
    quickWrap.appendChild(quickRow);

    const settingsRow = document.createElement("div");
    settingsRow.style.display = "flex";
    settingsRow.style.gap = "10px";
    settingsRow.style.alignItems = "center";

    const presetWrap = document.createElement("div");
    presetWrap.style.flex = "1";

    const presetLbl = document.createElement("div");
    presetLbl.className = "tiny muted";
    presetLbl.textContent = "Quick add amount (optional)";
    presetWrap.appendChild(presetLbl);

    const presetInput = document.createElement("input");
    presetInput.type = "number";
    presetInput.step = "0.01";
    presetInput.min = "0";
    presetInput.className = "input";
    presetInput.value = (state.baseline?.[t.name]?.quickAddAmount ?? "") === "" ? "" : String(state.baseline[t.name].quickAddAmount);
    presetWrap.appendChild(presetInput);

    const spaceWrap = document.createElement("div");
    spaceWrap.style.width = "140px";

    const spaceLbl = document.createElement("div");
    spaceLbl.className = "tiny muted";
    spaceLbl.textContent = "Spacing (hours)";
    spaceWrap.appendChild(spaceLbl);

    const spaceInput = document.createElement("input");
    spaceInput.type = "number";
    spaceInput.step = "0.25";
    spaceInput.min = "0";
    spaceInput.className = "input";
    const currentSpacingMin = Number(state.baseline?.[t.name]?.spacingMinutes);
    spaceInput.value = isFinite(currentSpacingMin) && currentSpacingMin > 0 ? String(round2(currentSpacingMin / 60)) : "";
    spaceWrap.appendChild(spaceInput);

    settingsRow.appendChild(presetWrap);
    settingsRow.appendChild(spaceWrap);
    quickWrap.appendChild(settingsRow);

    const quickHint = document.createElement("div");
    quickHint.className = "tiny muted";
    quickHint.textContent = "Quick Tap logs your preset amount at the current time. Spacing is a gentle reference, not a rule.";
    quickWrap.appendChild(quickHint);

    const toastQuick = document.createElement("div");
    toastQuick.className = "tiny muted";
    toastQuick.style.marginTop = "2px";
    toastQuick.style.display = "none";
    quickWrap.appendChild(toastQuick);

    presetInput.onchange = () => {
      const v = String(presetInput.value || "").trim();
      if (!v) {
        state.baseline[t.name].quickAddAmount = null;
        saveState();
        render();
        return;
      }
      const num = Number(v);
      if (!isFinite(num) || num < 0) {
        showToast(toastQuick, "Quick add amount must be a number.");
        return;
      }
      state.baseline[t.name].quickAddAmount = round2(num);
      saveState();
      render();
    };

    spaceInput.onchange = () => {
      const v = String(spaceInput.value || "").trim();
      if (!v) {
        state.baseline[t.name].spacingMinutes = null;
        saveState();
        render();
        return;
      }
      const hours = Number(v);
      if (!isFinite(hours) || hours < 0) {
        showToast(toastQuick, "Spacing must be a number.");
        return;
      }
      const minutes = Math.round(hours * 60);
      state.baseline[t.name].spacingMinutes = minutes > 0 ? minutes : null;
      saveState();
      render();
    };

    btnQuick.onclick = () => {
      ensureBaselineSubSettings(t.name);

      const preset = Number(state.baseline?.[t.name]?.quickAddAmount);
      if (!isFinite(preset) || preset <= 0) {
        showToast(toastQuick, "Set a quick add amount first.");
        return;
      }

      const time = nowHHMM();
      state.program.logs[dayKey][t.name].entries.push({
        id: uid(),
        time,
        amount: round2(preset),
        raw: `${preset}${t.unit}`
      });

      if (state.baseline?.[t.name]) state.baseline[t.name].hasLoggedOnce = true;

      const spacingM = Number(state.baseline?.[t.name]?.spacingMinutes);
      if (isFinite(spacingM) && spacingM > 0) {
        const latestBefore = getLatestEntryByTime(
          state.program.logs[dayKey][t.name].entries.slice(0, -1)
        );
        if (latestBefore?.time) {
          const diff = minutesBetweenHHMM(latestBefore.time, time);
          if (isFinite(diff) && diff >= 0 && diff < spacingM) {
            showToast(toastQuick, "Logged. You are early vs spacing goal. That’s okay.");
          } else {
            showToast(toastQuick, "Logged.");
          }
        } else {
          showToast(toastQuick, "Logged.");
        }
      } else {
        showToast(toastQuick, "Logged.");
      }

      saveState();
      render();
    };

    block.appendChild(quickWrap);

    // Manual add row
    const addRow = document.createElement("div");
    addRow.style.display = "flex";
    addRow.style.gap = "10px";
    addRow.style.marginTop = "12px";

    const timeInput = document.createElement("input");
    timeInput.type = "time";
    timeInput.className = "input";
    timeInput.style.width = "42%";
    timeInput.value = nowHHMM();

    const amtInput = document.createElement("input");
    amtInput.type = "text";
    amtInput.inputMode = "text";
    amtInput.placeholder = `Amount (e.g., 12${t.unit})`;
    amtInput.className = "input";
    amtInput.style.width = "40%";

    const addBtn = document.createElement("button");
    addBtn.className = "btn small";
    addBtn.textContent = "Add";
    addBtn.style.width = "18%";

    const toast = document.createElement("div");
    toast.className = "tiny muted";
    toast.style.marginTop = "8px";
    toast.style.display = "none";

    addBtn.onclick = () => {
      const time = (timeInput.value || "").trim() || nowHHMM();

      const parsed = parseAmountWithUnit(amtInput.value);
      if (!parsed.ok) {
        showToast(toast, `Type like: 12${t.unit}, 12mg, 0.5g`);
        return;
      }

      const converted = convertValue(parsed.value, parsed.unit, t.unit);
      if (!converted.ok) {
        showToast(toast, "Unit mismatch. Try mg or g, or switch unit.");
        return;
      }

      state.program.logs[dayKey][t.name].entries.push({
        id: uid(),
        time,
        amount: round2(converted.value),
        raw: parsed.raw,
      });

      if (state.baseline?.[t.name]) state.baseline[t.name].hasLoggedOnce = true;

      saveState();
      render();
    };

    addRow.appendChild(timeInput);
    addRow.appendChild(amtInput);
    addRow.appendChild(addBtn);
    block.appendChild(addRow);

    const showHelper = state.baseline?.[t.name] && state.baseline[t.name].hasLoggedOnce === false;
    if (showHelper) {
      const gentle = document.createElement("div");
      gentle.className = "tiny muted";
      gentle.style.marginTop = "6px";
      gentle.textContent = `If you type just a number, it uses the selected unit (e.g. .5 = 0.5 ${t.unit}).`;
      block.appendChild(gentle);
    }

    block.appendChild(toast);

    // Entries list
    const entriesWrap = document.createElement("div");
    entriesWrap.style.marginTop = "10px";

    const entries = state.program.logs[dayKey][t.name].entries;

    if (!entries.length) {
      const empty = document.createElement("div");
      empty.className = "tiny muted";
      empty.textContent = "No entries yet (optional).";
      entriesWrap.appendChild(empty);
    } else {
      entries
        .slice()
        .sort((a, b) => (a.time || "").localeCompare(b.time || ""))
        .forEach(e => {
          const row = document.createElement("div");
          row.style.display = "flex";
          row.style.justifyContent = "space-between";
          row.style.alignItems = "center";
          row.style.gap = "10px";
          row.style.padding = "8px 0";
          row.style.borderTop = "1px solid rgba(255,255,255,.08)";

          const left = document.createElement("div");
          left.className = "tiny";
          left.textContent = `${e.time} - ${fmtNum(e.amount)} ${t.unit}`;

          const del = document.createElement("button");
          del.className = "btn small ghost";
          del.textContent = "✕";
          del.style.width = "44px";
          del.style.padding = "10px 0";

          del.onclick = () => {
            state.program.logs[dayKey][t.name].entries =
              state.program.logs[dayKey][t.name].entries.filter(x => x.id !== e.id);
            saveState();
            render();
          };

          row.appendChild(left);
          row.appendChild(del);
          entriesWrap.appendChild(row);
        });
    }

    block.appendChild(entriesWrap);
    programLog.appendChild(block);
  });
}

/* =========================================================
   Targets
   ========================================================= */
function computeTargetsForDay(baseline, day) {
  // Placeholder linear taper (existing behavior)
  const ratio = 1 - (day - 1) / 29;
  return Object.entries(baseline || {}).map(([name, obj]) => ({
    name,
    unit: obj.unit || "mg",
    baseline: obj.value,
    target: round2(obj.value * ratio),
  }));
}

function renderTargets(targets) {
  if (!programTargets) return;
  programTargets.innerHTML = "";
  if (!targets.length) {
    const div = document.createElement("div");
    div.className = "tiny muted";
    div.textContent = "No baseline yet. Go through Awareness Days 1–2 first.";
    programTargets.appendChild(div);
    return;
  }

  targets.forEach(t => {
    const div = document.createElement("div");
    div.className = "tiny";
    div.textContent = `${t.name}: ${fmtNum(t.target)} ${t.unit}`;
    programTargets.appendChild(div);
  });
}

/* =========================================================
   JOURNAL
   ========================================================= */
function renderJournal() {
  ensureProgramState();
  const day = getViewDay();
  if (journalTitle) journalTitle.textContent = `Journal - Day ${day}`;
  const k = String(day);
  if (journalText) journalText.value = state.program.journal[k] || "";
  if (journalSavedHint) journalSavedHint.textContent = "";
}

/* =========================================================
   AWARENESS
   ========================================================= */
function guessDefaultUnit(name) {
  const n = String(name || "").toLowerCase();
  if (n.includes("kratom")) return "g";
  if (n.includes("caffeine")) return "mg";
  if (n.includes("nicotine")) return "mg";
  if (n.includes("milligram") || n.includes("mg")) return "mg";
  if (n.includes("gram") || n.includes(" grams") || /(^|[^a-z])g([^a-z]|$)/.test(n)) return "g";
  return "mg";
}

function normalizeSubName(name) {
  return String(name || "").trim().replace(/\s+/g, " ").toLowerCase();
}

function addSub(day) {
  const input = (day === "day1" ? aw1SubName : aw2SubName);
  const name = (input.value || "").trim();
  if (!name) return;

  const key = normalizeSubName(name);
  if (state[day].some(s => normalizeSubName(s.name) === key)) {
    input.value = "";
    return;
  }

  state[day].push({
    name,
    unit: guessDefaultUnit(name),
    entries: [],
    hasLoggedOnce: false
  });

  input.value = "";
  saveState();
  render();
}

function renderSubs(day, mount) {
  if (!mount) return;
  mount.innerHTML = "";
  if (!state[day].length) {
    const empty = document.createElement("div");
    empty.className = "tiny muted";
    empty.textContent = "Add a substance above to start logging.";
    mount.appendChild(empty);
    return;
  }

  state[day].forEach((sub) => {
    if (!sub.unit) sub.unit = "mg";
    if (sub.hasLoggedOnce == null) sub.hasLoggedOnce = false;

    const card = document.createElement("div");
    card.className = "list";
    card.style.marginBottom = "10px";

    const top = document.createElement("div");
    top.style.display = "flex";
    top.style.justifyContent = "space-between";
    top.style.alignItems = "baseline";
    top.style.gap = "10px";

    const title = document.createElement("div");
    title.innerHTML = `<strong>${escapeHtml(sub.name)}</strong>`;
    top.appendChild(title);

    const total = sumEntries(sub.entries || []);
    const totalEl = document.createElement("div");
    totalEl.className = "tiny muted";
    totalEl.textContent = `total ${fmtNum(total)} ${sub.unit}`;
    top.appendChild(totalEl);

    card.appendChild(top);

    const unitRow = document.createElement("div");
    unitRow.style.display = "flex";
    unitRow.style.gap = "10px";
    unitRow.style.marginTop = "10px";
    unitRow.style.alignItems = "center";

    const unitLabel = document.createElement("div");
    unitLabel.className = "tiny muted";
    unitLabel.textContent = "Unit:";
    unitRow.appendChild(unitLabel);

    const unitSelect = makeUnitSelect(sub.unit);
    unitSelect.onchange = () => {
      sub.unit = unitSelect.value;
      saveState();
      render();
    };
    unitRow.appendChild(unitSelect);
    card.appendChild(unitRow);

    const addRow = document.createElement("div");
    addRow.style.display = "flex";
    addRow.style.gap = "10px";
    addRow.style.marginTop = "10px";

    const timeInput = document.createElement("input");
    timeInput.type = "time";
    timeInput.className = "input";
    timeInput.style.width = "42%";
    timeInput.value = nowHHMM();

    const amtInput = document.createElement("input");
    amtInput.type = "text";
    amtInput.inputMode = "text";
    amtInput.placeholder = `Amount (e.g., 12${sub.unit})`;
    amtInput.className = "input";
    amtInput.style.width = "40%";

    const addBtn = document.createElement("button");
    addBtn.className = "btn small";
    addBtn.textContent = "Add";
    addBtn.style.width = "18%";

    const toast = document.createElement("div");
    toast.className = "tiny muted";
    toast.style.marginTop = "8px";
    toast.style.display = "none";

    addBtn.onclick = () => {
      const time = (timeInput.value || "").trim() || nowHHMM();

      const parsed = parseAmountWithUnit(amtInput.value);
      if (!parsed.ok) {
        showToast(toast, `Type like: 12${sub.unit}, 12mg, 0.5g`);
        return;
      }

      const converted = convertValue(parsed.value, parsed.unit, sub.unit);
      if (!converted.ok) {
        showToast(toast, "Unit mismatch. Try mg or g, or switch unit.");
        return;
      }

      sub.entries.push({
        id: uid(),
        time,
        amount: round2(converted.value),
        raw: parsed.raw,
      });

      sub.hasLoggedOnce = true;
      saveState();
      render();
    };

    addRow.appendChild(timeInput);
    addRow.appendChild(amtInput);
    addRow.appendChild(addBtn);
    card.appendChild(addRow);

    if (!sub.hasLoggedOnce) {
      const gentle = document.createElement("div");
      gentle.className = "tiny muted";
      gentle.style.marginTop = "6px";
      gentle.textContent = `If you type just a number, it uses the selected unit (e.g. .5 = 0.5 ${sub.unit}).`;
      card.appendChild(gentle);
    }

    card.appendChild(toast);

    const entriesWrap = document.createElement("div");
    entriesWrap.style.marginTop = "10px";

    if (!sub.entries.length) {
      const empty = document.createElement("div");
      empty.className = "tiny muted";
      empty.textContent = "No doses logged yet.";
      entriesWrap.appendChild(empty);
    } else {
      sub.entries
        .slice()
        .sort((a, b) => (a.time || "").localeCompare(b.time || ""))
        .forEach((e) => {
          const row = document.createElement("div");
          row.style.display = "flex";
          row.style.justifyContent = "space-between";
          row.style.alignItems = "center";
          row.style.gap = "10px";
          row.style.padding = "8px 0";
          row.style.borderTop = "1px solid rgba(255,255,255,.08)";

          const left = document.createElement("div");
          left.className = "tiny";
          left.textContent = `${e.time} - ${fmtNum(e.amount)} ${sub.unit}`;

          const del = document.createElement("button");
          del.className = "btn small ghost";
          del.textContent = "✕";
          del.style.width = "44px";
          del.style.padding = "10px 0";

          del.onclick = () => {
            sub.entries = sub.entries.filter(x => x.id !== e.id);
            saveState();
            render();
          };

          row.appendChild(left);
          row.appendChild(del);
          entriesWrap.appendChild(row);
        });
    }

    card.appendChild(entriesWrap);

    const removeBtn = document.createElement("button");
    removeBtn.className = "btn ghost";
    removeBtn.textContent = "Remove substance";
    removeBtn.style.marginTop = "10px";
    removeBtn.onclick = () => {
      state[day] = state[day].filter(s => s !== sub);
      saveState();
      render();
    };
    card.appendChild(removeBtn);

    mount.appendChild(card);
  });
}

/* =========================================================
   BASELINE
   ========================================================= */
function computeBaseline() {
  const totals1 = totalsByNameWithUnit(state.day1 || []);
  const totals2 = totalsByNameWithUnit(state.day2 || []);

  const map = new Map();

  // merge by normalized name
  Object.keys(totals1).forEach(name => map.set(normalizeSubName(name), { name }));
  Object.keys(totals2).forEach(name => map.set(normalizeSubName(name), { name }));

  const baseline = {};
  for (const [norm, obj] of map.entries()) {
    const name1 = findOriginalNameByNorm(Object.keys(totals1), norm) || obj.name;
    const name2 = findOriginalNameByNorm(Object.keys(totals2), norm) || obj.name;
    const displayName = (name1 && name1.trim()) ? name1 : (name2 || obj.name);

    const d1 = totals1[name1]?.total ?? 0;
    const u1 = totals1[name1]?.unit ?? guessDefaultUnit(displayName);
    const d2 = totals2[name2]?.total ?? 0;
    const u2 = totals2[name2]?.unit ?? u1;

    let d2Converted = d2;
    if (u1 !== u2) {
      const conv = convertValue(d2, u2, u1);
      d2Converted = conv.ok ? conv.value : d2;
    }

    baseline[displayName] = {
      value: round2((Number(d1) + Number(d2Converted)) / 2),
      unit: u1,
      hasLoggedOnce: false,
      quickAddAmount: null,
      spacingMinutes: null
    };
  }

  return baseline;
}

function findOriginalNameByNorm(names, norm) {
  const hit = (names || []).find(n => normalizeSubName(n) === norm);
  return hit || null;
}

function renderBaseline() {
  if (!baselineList) return;
  baselineList.innerHTML = "";

  const keys = Object.keys(state.baseline || {});
  if (!keys.length) {
    const empty = document.createElement("div");
    empty.className = "tiny muted";
    empty.textContent = "No baseline yet. Complete Awareness Days 1–2 with at least one dose each day.";
    baselineList.appendChild(empty);
    return;
  }

  keys.sort((a, b) => a.localeCompare(b)).forEach(name => {
    const unit = state.baseline[name].unit || "mg";
    const div = document.createElement("div");
    div.className = "tiny";
    div.style.display = "flex";
    div.style.justifyContent = "space-between";
    div.style.padding = "8px 0";
    div.style.borderTop = "1px solid rgba(255,255,255,.08)";
    div.innerHTML = `<span>${escapeHtml(name)}</span><span class="muted">${fmtNum(state.baseline[name].value)} ${unit}</span>`;
    baselineList.appendChild(div);
  });
}

/* =========================================================
   CRAVING SCREEN (4-step flow)
   - Replaces existing craving content with scrollable steps
   ========================================================= */
function renderCravingScreen() {
  const root = screens.craving;
  if (!root) return;

  // Replace existing content in the craving screen
  root.innerHTML = "";

  const step = clampInt(state.cravingStep ?? 0, 0, 3);

  const h = document.createElement("h2");
  h.textContent = "Craving Reset";

  const sub = document.createElement("p");
  sub.className = "tiny muted";
  sub.textContent = "This is support, not discipline. You are allowed to slow down.";

  // Progress row
  const prog = document.createElement("div");
  prog.className = "tiny muted";
  prog.style.marginTop = "6px";
  prog.textContent = `Step ${step + 1} of 4`;

  // Scroll area (the "pages you scroll through")
  const scroll = document.createElement("div");
  scroll.style.marginTop = "12px";
  scroll.style.maxHeight = "62vh";
  scroll.style.overflowY = "auto";
  scroll.style.display = "grid";
  scroll.style.gap = "10px";
  scroll.style.paddingRight = "2px";

  const pages = [
    buildCravingPage1(),
    buildCravingPage2(),
    buildCravingPage3(),
    buildCravingPage4()
  ];

  // Render all pages, but highlight the active one so it is instant-read
  pages.forEach((pageEl, idx) => {
    pageEl.style.border = "1px solid rgba(255,255,255,.08)";
    pageEl.style.boxShadow = "none";
    pageEl.style.opacity = idx === step ? "1" : "0.75";
    pageEl.style.filter = idx === step ? "none" : "saturate(0.9)";
    scroll.appendChild(pageEl);
  });

  // Navigation buttons
  const nav = document.createElement("div");
  nav.className = "row2";
  nav.style.marginTop = "12px";

  const btnPrev = document.createElement("button");
  btnPrev.className = "btn";
  btnPrev.textContent = "Previous";
  btnPrev.style.opacity = step <= 0 ? "0.55" : "1";
  btnPrev.disabled = step <= 0;

  const btnNext = document.createElement("button");
  btnNext.className = "btn primary";
  btnNext.textContent = step >= 3 ? "Finish" : "Next";

  btnPrev.onclick = () => {
    state.cravingStep = clampInt((state.cravingStep ?? 0) - 1, 0, 3);
    saveState();
    render();
  };

  btnNext.onclick = () => {
    const next = clampInt((state.cravingStep ?? 0) + 1, 0, 4);
    if (next > 3) {
      // Finish: return to where they came from
      state.cravingStep = 0;
      const backTo = state.cravingReturnPhase || "program";
      state.cravingReturnPhase = null;
      state.phase = backTo;
      saveState();
      render();
      return;
    }
    state.cravingStep = next;
    saveState();
    render();
  };

  nav.appendChild(btnPrev);
  nav.appendChild(btnNext);

  // Back row
  const backRow = document.createElement("div");
  backRow.className = "row2";
  backRow.style.marginTop = "10px";

  const btnBack = document.createElement("button");
  btnBack.className = "btn ghost";
  btnBack.textContent = "Back";

  const btnBackToProgram = document.createElement("button");
  btnBackToProgram.className = "btn";
  btnBackToProgram.textContent = "Back to Program";

  btnBack.onclick = () => {
    const backTo = state.cravingReturnPhase || "program";
    state.cravingReturnPhase = null;
    saveState();
    state.phase = backTo;
    saveState();
    render();
  };

  btnBackToProgram.onclick = () => {
    state.cravingReturnPhase = null;
    state.phase = state.program?.completed?.done ? "completion" : "program";
    saveState();
    render();
  };

  backRow.appendChild(btnBack);
  backRow.appendChild(btnBackToProgram);

  root.appendChild(h);
  root.appendChild(sub);
  root.appendChild(prog);
  root.appendChild(scroll);
  root.appendChild(nav);
  root.appendChild(backRow);

  // Auto scroll the active page into view
  try {
    const active = scroll.children[step];
    if (active && active.scrollIntoView) {
      active.scrollIntoView({ block: "start", behavior: "smooth" });
    }
  } catch {}
}

function buildCravingPage1() {
  const card = document.createElement("div");
  card.className = "list";

  const t = document.createElement("div");
  t.className = "tiny";
  t.innerHTML = "<strong>Step 1</strong> · Interrupt the loop";

  const p1 = document.createElement("div");
  p1.className = "tiny muted";
  p1.style.marginTop = "6px";
  p1.textContent = "Say it out loud or in your head: This is a craving. This is a body signal.";

  const p2 = document.createElement("div");
  p2.className = "tiny muted";
  p2.style.marginTop = "10px";
  p2.textContent = "Do 10 slow exhales. Longer out-breath than in-breath.";

  const hint = document.createElement("div");
  hint.className = "tiny muted";
  hint.style.marginTop = "10px";
  hint.textContent = "If you can, drop your shoulders. Unclench your jaw. Relax your hands.";

  card.appendChild(t);
  card.appendChild(p1);
  card.appendChild(p2);
  card.appendChild(hint);
  return card;
}

function buildCravingPage2() {
  const card = document.createElement("div");
  card.className = "list";

  const t = document.createElement("div");
  t.className = "tiny";
  t.innerHTML = "<strong>Step 2</strong> · Name the feeling";

  const p = document.createElement("div");
  p.className = "tiny muted";
  p.style.marginTop = "6px";
  p.textContent = "Pick one word. Simple is better than accurate.";

  const chips = document.createElement("div");
  chips.style.marginTop = "10px";
  chips.style.display = "flex";
  chips.style.flexWrap = "wrap";
  chips.style.gap = "8px";

  const options = ["Stressed", "Tired", "Overwhelmed", "Lonely", "Bored", "Anxious", "Restless", "Unfocused", "Irritated", "Sad"];
  options.forEach(label => {
    const b = document.createElement("button");
    b.className = "btn small";
    b.style.width = "auto";
    b.style.padding = "10px 12px";
    b.textContent = label;
    b.onclick = () => {
      state.cravingLastFeeling = label;
      saveState();
      render();
    };
    chips.appendChild(b);
  });

  const chosen = document.createElement("div");
  chosen.className = "tiny muted";
  chosen.style.marginTop = "10px";
  chosen.textContent = state.cravingLastFeeling ? `Chosen: ${state.cravingLastFeeling}` : "Chosen: (none yet)";

  const note = document.createElement("div");
  note.className = "tiny muted";
  note.style.marginTop = "10px";
  note.textContent = "Naming it reduces its power. You are turning reaction into awareness.";

  card.appendChild(t);
  card.appendChild(p);
  card.appendChild(chips);
  card.appendChild(chosen);
  card.appendChild(note);
  return card;
}

function buildCravingPage3() {
  const card = document.createElement("div");
  card.className = "list";

  const t = document.createElement("div");
  t.className = "tiny";
  t.innerHTML = "<strong>Step 3</strong> · Check the basics";

  const p = document.createElement("div");
  p.className = "tiny muted";
  p.style.marginTop = "6px";
  p.textContent = "Most cravings are a need wearing a costume.";

  const needs = [
    { k: "water", label: "Water" },
    { k: "food", label: "Food" },
    { k: "sleep", label: "Sleep" },
    { k: "rest", label: "Rest" }
  ];

  const list = document.createElement("div");
  list.style.marginTop = "10px";
  list.style.display = "grid";
  list.style.gap = "8px";

  if (!state.cravingNeeds || typeof state.cravingNeeds !== "object") state.cravingNeeds = {};
  needs.forEach(n => {
    const row = document.createElement("label");
    row.style.display = "flex";
    row.style.alignItems = "center";
    row.style.gap = "10px";
    row.style.cursor = "pointer";
    row.style.padding = "8px 0";
    row.style.borderTop = "1px solid rgba(255,255,255,.08)";

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = !!state.cravingNeeds[n.k];
    cb.style.transform = "scale(1.1)";

    const text = document.createElement("div");
    text.className = "tiny muted";
    text.textContent = `Do I need ${n.label.toLowerCase()} right now?`;

    cb.onchange = () => {
      state.cravingNeeds[n.k] = cb.checked;
      saveState();
    };

    row.appendChild(cb);
    row.appendChild(text);
    list.appendChild(row);
  });

  const hint = document.createElement("div");
  hint.className = "tiny muted";
  hint.style.marginTop = "10px";
  hint.textContent = "If any box feels true, start there first. One small fix changes the whole urge.";

  card.appendChild(t);
  card.appendChild(p);
  card.appendChild(list);
  card.appendChild(hint);
  return card;
}

function buildCravingPage4() {
  const card = document.createElement("div");
  card.className = "list";

  const t = document.createElement("div");
  t.className = "tiny";
  t.innerHTML = "<strong>Step 4</strong> · Choose one support action";

  const p = document.createElement("div");
  p.className = "tiny muted";
  p.style.marginTop = "6px";
  p.textContent = "Pick one. Do it for 60 to 120 seconds. Then reassess.";

  const actions = [
    "Drink water",
    "Walk for 2 minutes",
    "Stretch for 60 seconds",
    "Cold splash or face rinse",
    "Music and slow breathing",
    "Message someone supportive",
    "Eat a simple snack"
  ];

  const grid = document.createElement("div");
  grid.style.marginTop = "10px";
  grid.style.display = "grid";
  grid.style.gap = "8px";

  actions.forEach(label => {
    const b = document.createElement("button");
    b.className = "btn";
    b.textContent = label;
    b.onclick = () => {
      state.cravingChosenAction = label;
      saveState();
      render();
    };
    grid.appendChild(b);
  });

  const chosen = document.createElement("div");
  chosen.className = "tiny muted";
  chosen.style.marginTop = "10px";
  chosen.textContent = state.cravingChosenAction ? `Chosen: ${state.cravingChosenAction}` : "Chosen: (none yet)";

  const finish = document.createElement("div");
  finish.className = "tiny muted";
  finish.style.marginTop = "10px";
  finish.textContent = "If the urge drops even 10 percent, that counts. You are training the system.";

  card.appendChild(t);
  card.appendChild(p);
  card.appendChild(grid);
  card.appendChild(chosen);
  card.appendChild(finish);
  return card;
}

function clampInt(n, a, b) {
  const x = Number(n);
  if (!isFinite(x)) return a;
  return Math.max(a, Math.min(b, Math.round(x)));
}

/* =========================================================
   COMPLETION FLOW
   - User taps "Complete Program" after finishing Day 30
   ========================================================= */
function completeProgramNow() {
  ensureProgramState();

  const summary = state.program.lastFinishSummary || null;

  const completedDays = countCompletedDays();
  const successfulDays = countSuccessfulDays();

  const everMissedTarget = hasAnyMissedTargetEver();
  const doneAt = Date.now();

  state.program.completed = {
    done: true,
    doneAt,
    completedDays,
    successfulDays,
    everMissedTarget,
    summary: summary ? sanitizeSummaryForCompletion(summary) : null
  };

  // Add special History entry (de-duped)
  addCompletionHistoryEntry();

  // Go to completion screen
  state.phase = "completion";
  saveState();
  render();
}

function sanitizeSummaryForCompletion(summary) {
  if (!summary || !summary.per || !Array.isArray(summary.per)) return null;
  return {
    day: summary.day,
    anyOverTarget: !!summary.anyOverTarget,
    meetsTargets: !!summary.meetsTargets,
    belowBaselineCount: Number(summary.belowBaselineCount) || 0,
    totalSubs: Number(summary.totalSubs) || 0
  };
}

function hasAnyMissedTargetEver() {
  ensureProgramState();
  const days = Object.values(state.program.completedDays || {});
  return days.some(d => d && d.meetsTargets === false);
}

function addCompletionHistoryEntry() {
  if (!Array.isArray(state.history)) state.history = [];

  // De-dupe by prefix
  const tag = "Completed Program -";
  state.history = state.history.filter(x => !String(x.note || "").startsWith(tag));

  const completedDays = countCompletedDays();
  const successfulDays = countSuccessfulDays();

  const note = `Completed Program - ${successfulDays}/${completedDays} days on target`;

  state.history.push({
    date: todayKey(),
    note,
    createdAt: Date.now(),
  });

  if (state.history.length > HISTORY_CAP) {
    state.history = state.history.slice(state.history.length - HISTORY_CAP);
  }

  saveState();
}

function renderCompletionScreen() {
  const root = screens.completion;
  if (!root) return;

  ensureProgramState();
  const c = state.program.completed || null;

  root.innerHTML = "";

  const h = document.createElement("h2");
  h.textContent = "Program Complete";

  const sub = document.createElement("p");
  sub.className = "muted";
  sub.textContent = "You finished a full 30 day cycle. This is a real accomplishment.";

  const box = document.createElement("div");
  box.className = "list";
  box.style.marginTop = "10px";

  const line1 = document.createElement("div");
  line1.className = "tiny";
  line1.innerHTML = `<strong>Saved:</strong> Completion snapshot is stored on this device.`;
  box.appendChild(line1);

  const stats = document.createElement("div");
  stats.className = "tiny muted";
  stats.style.marginTop = "8px";

  if (c && c.done) {
    stats.textContent = `Days completed: ${c.completedDays}. Days on target: ${c.successfulDays}.`;
  } else {
    stats.textContent = "Completion snapshot not found yet. Finish Day 30, then complete the program.";
  }
  box.appendChild(stats);

  // Conditional honesty line only if imperfect
  if (c && c.done && c.everMissedTarget) {
    const honesty = document.createElement("div");
    honesty.className = "tiny muted";
    honesty.style.marginTop = "10px";
    honesty.textContent = "Not perfectly. Not flawlessly. But honestly.";
    box.appendChild(honesty);
  }

  const big = document.createElement("div");
  big.className = "tiny";
  big.style.marginTop = "12px";
  big.innerHTML = "<strong>Celebrate:</strong> Take a moment. Let your nervous system feel the win.";
  box.appendChild(big);

  const shareBox = document.createElement("div");
  shareBox.className = "list";
  shareBox.style.marginTop = "10px";

  const shareTitle = document.createElement("div");
  shareTitle.className = "tiny";
  shareTitle.innerHTML = "<strong>Share (optional)</strong>";
  shareBox.appendChild(shareTitle);

  const shareHint = document.createElement("div");
  shareHint.className = "tiny muted";
  shareHint.style.marginTop = "6px";
  shareHint.textContent = "Generates a simple card. No substances. No details.";
  shareBox.appendChild(shareHint);

  const btnShare = document.createElement("button");
  btnShare.className = "btn";
  btnShare.style.marginTop = "10px";
  btnShare.textContent = "Share completion card";

  const shareToast = document.createElement("div");
  shareToast.className = "tiny muted";
  shareToast.style.marginTop = "8px";
  shareToast.style.display = "none";

  btnShare.onclick = async () => {
    const payload = buildSharePayload();
    const ok = await shareCompletionCard(payload, shareToast);
    if (!ok) showToast(shareToast, "Share opened. If blocked, try again.");
  };

  shareBox.appendChild(btnShare);
  shareBox.appendChild(shareToast);

  const actions = document.createElement("div");
  actions.className = "row2";
  actions.style.marginTop = "12px";

  const btnToProgram = document.createElement("button");
  btnToProgram.className = "btn";
  btnToProgram.textContent = "Back to Program";

  const btnCraving = document.createElement("button");
  btnCraving.className = "btn";
  btnCraving.textContent = "Feeling a craving?";

  btnToProgram.onclick = () => {
    state.phase = "program";
    saveState();
    render();
  };

  btnCraving.onclick = () => {
    state.cravingReturnPhase = "completion";
    state.cravingStep = 0;
    saveState();
    state.phase = "craving";
    saveState();
    render();
  };

  actions.appendChild(btnToProgram);
  actions.appendChild(btnCraving);

  const btnRow2 = document.createElement("div");
  btnRow2.className = "row2";
  btnRow2.style.marginTop = "10px";

  const btnResources = document.createElement("button");
  btnResources.className = "btn";
  btnResources.textContent = "Resources";

  const btnHome = document.createElement("button");
  btnHome.className = "btn ghost";
  btnHome.textContent = "Home";

  btnResources.onclick = () => {
    state.phase = "resources";
    saveState();
    render();
  };

  btnHome.onclick = () => {
    state.phase = "intro";
    saveState();
    render();
  };

  btnRow2.appendChild(btnResources);
  btnRow2.appendChild(btnHome);

  root.appendChild(h);
  root.appendChild(sub);
  root.appendChild(box);
  root.appendChild(shareBox);
  root.appendChild(actions);
  root.appendChild(btnRow2);
}

/* =========================================================
   Resources extras: craving + completion buttons
   ========================================================= */
function ensureResourcesExtras() {
  if (!screens.resources) return;

  // Insert under the Resources intro list, before About button if possible
  let wrap = document.getElementById("resourcesExtrasWrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.id = "resourcesExtrasWrap";
    wrap.style.display = "grid";
    wrap.style.gap = "10px";
    wrap.style.marginTop = "10px";

    const aboutBtn = document.getElementById("btnOpenAboutResources");
    if (aboutBtn && aboutBtn.parentNode === screens.resources) {
      screens.resources.insertBefore(wrap, aboutBtn);
    } else {
      screens.resources.appendChild(wrap);
    }
  }

  wrap.innerHTML = "";

  const btnCraving = document.createElement("button");
  btnCraving.className = "btn";
  btnCraving.textContent = "Feeling a craving?";

  btnCraving.onclick = () => {
    state.cravingReturnPhase = "resources";
    state.cravingStep = 0;
    saveState();
    state.phase = "craving";
    saveState();
    render();
  };

  wrap.appendChild(btnCraving);

  ensureProgramState();
  if (state.program?.completed?.done) {
    const btnCompletion = document.createElement("button");
    btnCompletion.className = "btn";
    btnCompletion.textContent = "Completion snapshot";

    btnCompletion.onclick = () => {
      state.phase = "completion";
      saveState();
      render();
    };

    wrap.appendChild(btnCompletion);
  }
}

/* =========================================================
   Share card (brand-light V1)
   ========================================================= */
function buildSharePayload() {
  ensureProgramState();
  const c = state.program.completed || null;

  const onTarget = c?.successfulDays ?? countSuccessfulDays();
  const done = c?.completedDays ?? countCompletedDays();

  const title = "30 Days Complete";
  const subtitle = "Consistency. Awareness. Self-trust.";
  const detail = `On target: ${onTarget}/${done}`;

  return { title, subtitle, detail };
}

function renderShareCanvas(payload) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");

  // background
  ctx.fillStyle = "#0b0b0d";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // glow
  ctx.fillStyle = "rgba(77,163,255,0.12)";
  ctx.beginPath();
  ctx.arc(220, 180, 360, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255,255,255,0.06)";
  ctx.beginPath();
  ctx.arc(980, 260, 420, 0, Math.PI * 2);
  ctx.fill();

  // card
  const pad = 90;
  const x = pad, y = 170, w = canvas.width - pad * 2, h = canvas.height - 340;

  roundRect(ctx, x, y, w, h, 42);
  ctx.fillStyle = "#16171b";
  ctx.fill();

  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 4;
  ctx.stroke();

  // header small
  ctx.fillStyle = "rgba(245,245,247,0.75)";
  ctx.font = "bold 34px system-ui, -apple-system, Segoe UI, Roboto, Arial";
  ctx.fillText("COMPLETION", x + 64, y + 110);

  // title
  ctx.fillStyle = "#f5f5f7";
  ctx.font = "800 92px system-ui, -apple-system, Segoe UI, Roboto, Arial";
  wrapText(ctx, payload.title, x + 64, y + 250, w - 128, 106);

  // subtitle
  ctx.fillStyle = "rgba(245,245,247,0.78)";
  ctx.font = "600 44px system-ui, -apple-system, Segoe UI, Roboto, Arial";
  wrapText(ctx, payload.subtitle, x + 64, y + 510, w - 128, 56);

  // detail
  ctx.fillStyle = "rgba(245,245,247,0.68)";
  ctx.font = "500 40px system-ui, -apple-system, Segoe UI, Roboto, Arial";
  ctx.fillText(payload.detail, x + 64, y + h - 140);

  // footer
  ctx.fillStyle = "rgba(245,245,247,0.45)";
  ctx.font = "500 32px system-ui, -apple-system, Segoe UI, Roboto, Arial";
  ctx.fillText(todayKey(), x + 64, y + h - 80);

  return canvas;
}

async function shareCompletionCard(payload, toastEl) {
  try {
    const canvas = renderShareCanvas(payload);
    const dataUrl = canvas.toDataURL("image/png");

    const shareText = `${payload.title}\n${payload.subtitle}\n${payload.detail}`;

    // Try file share if supported
    const blob = await (await fetch(dataUrl)).blob();
    const file = new File([blob], "completion.png", { type: "image/png" });

    if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
      await navigator.share({
        title: payload.title,
        text: shareText,
        files: [file]
      });
      showToast(toastEl, "Shared.");
      return true;
    }

    // Fallback: open image and copy text
    window.open(dataUrl, "_blank", "noopener,noreferrer");
    await copyToClipboard(shareText);
    showToast(toastEl, "Opened card. Text copied.");
    return true;
  } catch {
    return false;
  }
}

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = String(text || "").split(" ");
  let line = "";
  let yy = y;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " ";
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, yy);
      line = words[n] + " ";
      yy += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line.trim()) ctx.fillText(line.trim(), x, yy);
}

/* =========================================================
   HISTORY (DISPLAY-ONLY) — de-dupe by Program Day
   ========================================================= */
function hasAnyHistory() {
  return Array.isArray(state.history) && state.history.length > 0;
}

function snapshotIfLeavingProgram(_reason) {
  if (!state.program?.started) return;
  if (state.phase !== "program") return;

  const current = getCurrentDay();
  const view = getViewDay();
  if (view !== current) return;

  addHistorySnapshotForProgramDay(current);
}

function addHistorySnapshotForProgramDay(day) {
  if (!state.program?.started) return;
  if (!Array.isArray(state.history)) state.history = [];

  const dayTag = `Day ${day} -`;
  state.history = state.history.filter(x => !String(x.note || "").startsWith(dayTag));

  const targets = computeTargetsForDay(state.baseline, day);
const dailyKey = String(day);
const positiveHabitsCount = (state.program?.daily?.[dailyKey]?.cleanHabits || []).length;

  let note = "";
  if (!targets.length) {
    note = `Day ${day} - (no baseline yet)`;
  } else {
    const parts = targets.map(t => {
      const entries = (state.program.logs?.[String(day)]?.[t.name]?.entries) || [];
      const logged = sumEntries(entries);
      return `${t.name}: ${fmtNum(logged)}/${fmtNum(t.target)} ${t.unit}`;
    });
    note = `Day ${day} - ${parts.join(" • ")} • Clean habits completed: ${(ensureDailyState(day).cleanHabits || []).length}`;


  }

  state.history.push({
    date: todayKey(),
    note,
    createdAt: Date.now(),
  });

  if (state.history.length > HISTORY_CAP) {
    state.history = state.history.slice(state.history.length - HISTORY_CAP);
  }

  saveState();
}

function getLatestHistoryItem() {
  const items = Array.isArray(state.history) ? state.history : [];
  if (!items.length) return null;

  const withCreated = items.some(x => typeof x.createdAt === "number");
  if (withCreated) {
    return items.slice().sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))[0];
  }

  return items
    .slice()
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")))[0];
}

function clearHistory() {
  if (!confirm("Clear History? This removes the display-only proof list on this device.")) return;
  state.history = [];
  saveState();
  render();
}

function renderHistory() {
  if (!historyList) return;
  historyList.innerHTML = "";

  const items = Array.isArray(state.history) ? state.history : [];

  const actions = document.createElement("div");
  actions.className = "row2";
  actions.style.marginTop = "6px";
  actions.style.marginBottom = "10px";

  const btnCopyLatest = document.createElement("button");
  btnCopyLatest.className = "btn";
  btnCopyLatest.textContent = "Copy latest";

  const btnClear = document.createElement("button");
  btnClear.className = "btn ghost";
  btnClear.textContent = "Clear history";

  actions.appendChild(btnCopyLatest);
  actions.appendChild(btnClear);
  historyList.appendChild(actions);

  const copiedHint = document.createElement("div");
  copiedHint.className = "tiny muted";
  copiedHint.style.display = "none";
  copiedHint.style.margin = "6px 0 12px";
  copiedHint.textContent = "Copied";
  historyList.appendChild(copiedHint);

  btnCopyLatest.onclick = async () => {
    const latest = getLatestHistoryItem();
    const text = latest?.note ? String(latest.note) : "";
    if (!text) return;

    const ok = await copyToClipboard(text);
    if (ok) {
      copiedHint.style.display = "block";
      clearTimeout(copiedHint._t);
      copiedHint._t = setTimeout(() => (copiedHint.style.display = "none"), 900);
    }
  };

  btnClear.onclick = () => clearHistory();

  if (!items.length) {
    const empty = document.createElement("div");
    empty.className = "tiny muted";
    empty.textContent = "No history yet. It appears as you finish days.";
    historyList.appendChild(empty);
    return;
  }

  const sorted = items
    .slice()
    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

  sorted.forEach(item => {
    const row = document.createElement("div");
    row.className = "tiny";
    row.style.padding = "8px 0";
    row.style.borderTop = "1px solid rgba(255,255,255,.08)";
    row.innerHTML = `<strong>${escapeHtml(item.date || "Saved")}</strong><div class="muted" style="margin-top:4px;">${escapeHtml(item.note || "Snapshot")}</div>`;
    historyList.appendChild(row);
  });
}

/* =========================================================
   Extra screens creation (no HTML edits needed)
   ========================================================= */
function ensureExtraScreensExist() {
  const appWrap = document.querySelector(".app");
  if (!appWrap) return;

  if (!screens.craving) {
    const sec = document.createElement("section");
    sec.id = "screenCraving";
    sec.className = "card hidden";
    appWrap.appendChild(sec);
    screens.craving = sec;
  }

  if (!screens.completion) {
    const sec = document.createElement("section");
    sec.id = "screenCompletion";
    sec.className = "card hidden";
    appWrap.appendChild(sec);
    screens.completion = sec;
  }
}

/* =========================================================
   HELPERS
   ========================================================= */
function hasAtLeastOneCompleteDose(day) {
  return (state[day] || []).some(s =>
    (s.entries || []).some(e => e.time && isFinite(parseFloat(e.amount)))
  );
}
function hasAnyCompleteDose(day) { return hasAtLeastOneCompleteDose(day); }

function sumEntries(entries) {
  return (entries || []).reduce((sum, e) => sum + (parseFloat(e.amount) || 0), 0);
}

function totalsByNameWithUnit(subs) {
  const out = {};
  subs.forEach(s => {
    const nm = String(s.name || "").trim();
    if (!nm) return;
    out[nm] = { total: round2(sumEntries(s.entries || [])), unit: s.unit || "mg" };
  });
  return out;
}

function makeUnitSelect(current) {
  const sel = document.createElement("select");
  sel.className = "input";
  sel.style.padding = "10px 12px";
  sel.style.width = "120px";

  ["mg", "g"].forEach(u => {
    const opt = document.createElement("option");
    opt.value = u;
    opt.textContent = u;
    if (u === current) opt.selected = true;
    sel.appendChild(opt);
  });

  return sel;
}

function setUnitForSubstance(name, unit) {
  if (state.baseline?.[name]) state.baseline[name].unit = unit;

  ["day1", "day2"].forEach(d => {
    const s = (state[d] || []).find(x => x.name === name);
    if (s) s.unit = unit;
  });
}

function ensureBaselineSubSettings(name) {
  if (!state.baseline || !state.baseline[name]) return;
  if (state.baseline[name].quickAddAmount === undefined) state.baseline[name].quickAddAmount = null;
  if (state.baseline[name].spacingMinutes === undefined) state.baseline[name].spacingMinutes = null;
}

function parseAmountWithUnit(input) {
  const raw = String(input || "").trim();
  if (!raw) return { ok: false };

  const compact = raw.replace(/\s+/g, "").toLowerCase();

  const match = compact.match(/-?\d{1,3}(?:,\d{3})*(?:\.\d+)?|-?\d+(?:\.\d+)?/);
  if (!match) return { ok: false };

  const numStr = match[0].replace(/,/g, "");
  const value = Number(numStr);
  if (!isFinite(value)) return { ok: false };

  let unit = null;
  if (compact.includes("mg")) unit = "mg";
  else if (compact.includes("g")) unit = "g";
  else unit = null;

  return { ok: true, value, unit, raw };
}

function convertValue(value, fromUnit, toUnit) {
  if (!fromUnit) return { ok: true, value };
  if (fromUnit === toUnit) return { ok: true, value };

  if (fromUnit === "mg" && toUnit === "g") return { ok: true, value: value / 1000 };
  if (fromUnit === "g" && toUnit === "mg") return { ok: true, value: value * 1000 };

  return { ok: false };
}

function todayKey() { return new Date().toISOString().slice(0, 10); }

function addDays(d, n) {
  const dt = new Date(d);
  dt.setDate(dt.getDate() + n);
  return dt.toISOString().slice(0, 10);
}

function nowHHMM() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

function showToast(el, msg) {
  if (!el) return;
  el.textContent = msg;
  el.style.display = "block";
  clearTimeout(el._t);
  el._t = setTimeout(() => (el.style.display = "none"), 1400);
}

function flashSaved() {
  if (!journalSavedHint) return;
  journalSavedHint.textContent = "Saved";
  setTimeout(() => (journalSavedHint.textContent = ""), 800);
}

function uid() { return Math.random().toString(16).slice(2) + Date.now().toString(16); }
function round2(n) { return Math.round((n + Number.EPSILON) * 100) / 100; }

function fmtNum(n) {
  const x = Number(n) || 0;
  return Number.isInteger(x) ? String(x) : x.toFixed(2);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

/* ===== Time helpers for spacing ===== */
function toMinutesFromHHMM(hhmm) {
  const s = String(hhmm || "");
  const parts = s.split(":");
  if (parts.length !== 2) return null;
  const h = Number(parts[0]);
  const m = Number(parts[1]);
  if (!isFinite(h) || !isFinite(m)) return null;
  if (h < 0 || h > 23 || m < 0 || m > 59) return null;
  return h * 60 + m;
}

function minutesAgoFromHHMM(hhmm) {
  const t = toMinutesFromHHMM(hhmm);
  if (t == null) return "unknown";
  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  let diff = nowMin - t;
  if (!isFinite(diff)) return "unknown";
  if (diff < 0) diff = 0;
  return fmtDuration(diff);
}

function minutesBetweenHHMM(older, newer) {
  const a = toMinutesFromHHMM(older);
  const b = toMinutesFromHHMM(newer);
  if (a == null || b == null) return null;
  let diff = b - a;
  if (diff < 0) diff = 0;
  return diff;
}

function fmtDuration(minutes) {
  const m = Math.max(0, Math.round(Number(minutes) || 0));
  const h = Math.floor(m / 60);
  const r = m % 60;
  if (h <= 0) return `${r}m ago`;
  if (r === 0) return `${h}h ago`;
  return `${h}h ${r}m ago`;
}

function fmtSpacing(minutes) {
  const m = Math.max(0, Math.round(Number(minutes) || 0));
  const h = Math.floor(m / 60);
  const r = m % 60;
  if (h <= 0) return `${m}m`;
  if (r === 0) return `${h}h`;
  return `${h}h ${r}m`;
}

function getLatestEntryByTime(entries) {
  const list = Array.isArray(entries) ? entries : [];
  if (!list.length) return null;

  let best = null;
  let bestKey = "";
  for (const e of list) {
    const t = String(e?.time || "");
    if (!t || t.length < 4) continue;
    if (!best || t > bestKey) {
      best = e;
      bestKey = t;
    }
  }
  return best;
}

/* ===== CONNECT HELPERS ===== */
async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return !!ok;
  } catch {
    return false;
  }
}

function flashCopied() {
  if (!emailCopiedHint) return;
  emailCopiedHint.style.display = "block";
  clearTimeout(emailCopiedHint._t);
  emailCopiedHint._t = setTimeout(() => {
    emailCopiedHint.style.display = "none";
  }, 900);
}

/* ===== STORAGE ===== */
function loadState() {
  try {
    const loaded = JSON.parse(localStorage.getItem(STORAGE_KEY)) || freshState();

    loaded.day1Date ||= todayKey();
    loaded.day2Date ||= addDays(loaded.day1Date, 1);
    loaded.day1 ||= [];
    loaded.day2 ||= [];
    loaded.baseline ||= {};
    loaded.program ||= { started: false, currentDay: 1, viewDay: 1, logs: {}, journal: {}, daily: {}, completedDays: {}, lastFinishSummary: null, completed: null };
    loaded.program.logs ||= {};
    loaded.program.journal ||= {};
    loaded.program.daily ||= {};
    loaded.program.completedDays ||= {};
    if (loaded.program.lastFinishSummary == null) loaded.program.lastFinishSummary = null;
    if (loaded.program.completed == null) loaded.program.completed = null;

    // NEW (additive): craving step state for the 4-step flow
    if (!isFinite(loaded.cravingStep)) loaded.cravingStep = 0;
    if (loaded.cravingNeeds == null || typeof loaded.cravingNeeds !== "object") loaded.cravingNeeds = {};
    if (loaded.cravingLastFeeling == null) loaded.cravingLastFeeling = null;
    if (loaded.cravingChosenAction == null) loaded.cravingChosenAction = null;

    if (!Array.isArray(loaded.history)) loaded.history = loaded.history || [];

    loaded.history.forEach((h, i) => {
      if (typeof h.createdAt !== "number") {
        h.createdAt = Date.now() - (loaded.history.length - i) * 1000;
      }
    });

    loaded.day1.forEach(s => { if (s.hasLoggedOnce == null) s.hasLoggedOnce = (s.entries?.length || 0) > 0; });
    loaded.day2.forEach(s => { if (s.hasLoggedOnce == null) s.hasLoggedOnce = (s.entries?.length || 0) > 0; });

    Object.keys(loaded.baseline).forEach(k => {
      if (loaded.baseline[k].hasLoggedOnce == null) loaded.baseline[k].hasLoggedOnce = false;
      if (loaded.baseline[k].quickAddAmount === undefined) loaded.baseline[k].quickAddAmount = null;
      if (loaded.baseline[k].spacingMinutes === undefined) loaded.baseline[k].spacingMinutes = null;
      if (!loaded.baseline[k].unit) loaded.baseline[k].unit = guessDefaultUnit(k);
    });

    return loaded;
  } catch {
    return freshState();
  }
}

function freshState() {
  return {
    phase: "intro",
    aboutReturnPhase: null,
    cravingReturnPhase: null,

    // NEW (additive): craving screen local state
    cravingStep: 0,
    cravingNeeds: {},
    cravingLastFeeling: null,
    cravingChosenAction: null,

    day1Date: todayKey(),
    day2Date: addDays(todayKey(), 1),
    day1: [],
    day2: [],
    baseline: {},
    program: { started: false, currentDay: 1, viewDay: 1, logs: {}, journal: {}, daily: {}, completedDays: {}, lastFinishSummary: null, completed: null },
    history: []
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}