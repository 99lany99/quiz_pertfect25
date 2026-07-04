const STORAGE_KEY = "quiz-completed-dates";

const dashboardView = document.getElementById("dashboardView");
const quizView = document.getElementById("quizView");
const dateGrid = document.getElementById("dateGrid");
const dateStartButton = document.getElementById("dateStartButton");
const typeGrid = document.getElementById("typeGrid");
const dashboardMessage = document.getElementById("dashboardMessage");
const dashboardSummary = document.getElementById("dashboardSummary");
const typeSummary = document.getElementById("typeSummary");
const randomStartButton = document.getElementById("randomStartButton");
const backButton = document.getElementById("backButton");
const modeLabel = document.getElementById("modeLabel");
const progressLabel = document.getElementById("progressLabel");
const quizCard = document.getElementById("quizCard");
const questionText = document.getElementById("questionText");
const answerText = document.getElementById("answerText");
const wrongText = document.getElementById("wrongText");
const pointText = document.getElementById("pointText");
const reasonText = document.getElementById("reasonText");
const revealButton = document.getElementById("revealButton");
const nextButton = document.getElementById("nextButton");
const finishPanel = document.getElementById("finishPanel");
const shuffleRetryButton = document.getElementById("shuffleRetryButton");
const returnButton = document.getElementById("returnButton");

const rawQuizData = Array.isArray(globalThis.quizData) ? globalThis.quizData : [];
const quizItems = normalizeQuizData(rawQuizData);

let completedDates = loadCompletedDates();
let currentSession = null;
let lastFinishedStudy = null;
let currentIndex = 0;
let revealed = false;
let selectedDate = "";
let dateScrollRafId = 0;

function normalizeQuizData(items) {
  return items
    .map((item, index) => {
      if (!item || typeof item !== "object") {
        return null;
      }

      const date = typeof item["날짜"] === "string" ? item["날짜"].trim() : "";
      const question = typeof item["한글 해석(문제)"] === "string" ? item["한글 해석(문제)"].trim() : "";
      const wrong = typeof item["내 문장(✖)"] === "string" ? item["내 문장(✖)"].trim() : "";
      const answer = typeof item["교정된 문장(✔)"] === "string" ? item["교정된 문장(✔)"].trim() : "";
      const point = typeof item["핵심 포인트"] === "string" ? item["핵심 포인트"].trim() : "";
      const reason = typeof item["틀린 이유"] === "string" ? item["틀린 이유"].trim() : "";
      const types = parseTypes(item["틀린 유형"]);

      if (!date || !question || !answer) {
        return null;
      }

      return {
        id: `${date}-${index}`,
        date,
        dateSort: getDateSortValue(date),
        question,
        wrong,
        answer,
        point,
        reason,
        types
      };
    })
    .filter(Boolean);
}

function parseTypes(rawValue) {
  if (typeof rawValue !== "string") {
    return [];
  }

  const normalized = rawValue
    .split("/")
    .map((value) => normalizeStudyType(value))
    .filter(Boolean);

  return [...new Set(normalized)];
}

function normalizeStudyType(value) {
  const type = String(value || "").trim();
  if (!type) {
    return "";
  }

  if (type.startsWith("문법")) {
    return "문법";
  }

  if (type.startsWith("어휘") || type === "표현" || type.startsWith("뉘앙스")) {
    return "어휘";
  }

  return type;
}

function getDateSortValue(date) {
  const parts = parseDateParts(date);
  if (!parts) {
    return Number.POSITIVE_INFINITY;
  }

  const year = Number.isFinite(parts.year) ? parts.year : 0;
  return year * 10000 + parts.month * 100 + parts.day;
}

function formatDateLabel(date) {
  const parts = parseDateParts(date);
  if (!parts) {
    return date;
  }

  if (Number.isFinite(parts.year)) {
    return `${parts.year}년 ${parts.month}월 ${parts.day}일`;
  }

  return `${parts.month}월 ${parts.day}일`;
}

function parseDateParts(date) {
  const value = String(date || "").trim();
  if (!value) {
    return null;
  }

  let match = /^(\d{4})\.(\d{1,2})\.(\d{1,2})$/.exec(value);
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    if (Number.isFinite(year) && Number.isFinite(month) && Number.isFinite(day)) {
      return { year, month, day };
    }
  }

  match = /^(\d{1,2})\.(\d{1,2})$/.exec(value);
  if (match) {
    const month = Number(match[1]);
    const day = Number(match[2]);
    if (Number.isFinite(month) && Number.isFinite(day)) {
      return { year: Number.NaN, month, day };
    }
  }

  return null;
}

function loadCompletedDates() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((value) => typeof value === "string") : [];
  } catch (error) {
    return [];
  }
}

function saveCompletedDates() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completedDates));
  } catch (error) {
    // 저장소를 사용할 수 없어도 퀴즈는 계속 진행되도록 둡니다.
  }
}

function escapeAndHighlightPoint(point) {
  const parts = String(point || "").split("➔");
  if (parts.length < 2) {
    return escapeHtml(String(point || "-"));
  }

  const left = escapeHtml(parts[0].trim());
  const right = escapeHtml(parts.slice(1).join("➔").trim());
  return `${left} ➔ <span class="point-highlight">${right}</span>`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getUniqueDates() {
  const map = new Map();

  quizItems.forEach((item) => {
    if (!map.has(item.date)) {
      map.set(item.date, []);
    }
    map.get(item.date).push(item);
  });

  return [...map.entries()]
    .map(([date, items]) => ({
      date,
      items,
      count: items.length,
      dateSort: items[0]?.dateSort ?? Number.POSITIVE_INFINITY
    }))
    .sort((a, b) => a.dateSort - b.dateSort);
}

function cssSafeId(value) {
  return String(value || "").replace(/[^a-zA-Z0-9_-]/g, "-");
}

function getSelectedTimelineDate(groups) {
  if (groups.some((group) => group.date === selectedDate)) {
    return selectedDate;
  }

  return groups[0]?.date || "";
}

function updateSelectedDateVisual() {
  const items = dateGrid.querySelectorAll(".picker-item");
  items.forEach((item) => {
    const isSelected = item.dataset.date === selectedDate;
    item.classList.toggle("selected", isSelected);
    item.setAttribute("aria-selected", String(isSelected));
    if (isSelected) {
      setPickerItemState(item, 1, 1);
    }
  });
  updatePickerItemPresentation();
}

function setPickerItemState(item, scale, opacity) {
  item.style.setProperty("--picker-scale", String(scale));
  item.style.setProperty("--picker-opacity", String(opacity));
}

function updatePickerItemPresentation() {
  const items = [...dateGrid.querySelectorAll(".picker-item")];
  if (items.length === 0) {
    return;
  }

  const containerRect = dateGrid.getBoundingClientRect();
  const containerCenter = containerRect.top + containerRect.height / 2;
  const maxDistance = Math.max(containerRect.height * 0.55, 1);
  let closestItem = null;
  let closestDistance = Number.POSITIVE_INFINITY;

  items.forEach((item) => {
    const rect = item.getBoundingClientRect();
    const itemCenter = rect.top + rect.height / 2;
    const rawDistance = Math.abs(itemCenter - containerCenter);
    if (rawDistance < closestDistance) {
      closestDistance = rawDistance;
      closestItem = item;
    }
  });

  if (closestItem?.dataset.date && closestItem.dataset.date !== selectedDate) {
    selectedDate = closestItem.dataset.date;
  }

  items.forEach((item) => {
    const isSelected = item.dataset.date === selectedDate;
    item.classList.toggle("selected", isSelected);
    item.setAttribute("aria-selected", String(isSelected));
    if (isSelected) {
      setPickerItemState(item, 1, 1);
      return;
    }

    const rect = item.getBoundingClientRect();
    const itemCenter = rect.top + rect.height / 2;
    const distance = Math.min(Math.abs(itemCenter - containerCenter), maxDistance);
    const ratio = 1 - distance / maxDistance;
    const scale = 0.9 + ratio * 0.1;
    const opacity = 0.42 + ratio * 0.58;

    setPickerItemState(item, scale.toFixed(3), opacity.toFixed(3));
  });
}

function scrollSelectedDateIntoView(behavior = "smooth") {
  if (!selectedDate) {
    return;
  }

  const target = document.getElementById(`picker-${cssSafeId(selectedDate)}`);
  if (target && typeof target.scrollIntoView === "function") {
    const scrollOptions = { block: "center" };
    if (behavior === "smooth" || behavior === "auto") {
      scrollOptions.behavior = behavior;
    }

    target.scrollIntoView(scrollOptions);
  }
}

function selectDate(date, shouldScroll = false) {
  if (!date) {
    return;
  }

  selectedDate = date;
  updateSelectedDateVisual();
  dateStartButton.disabled = false;

  if (shouldScroll) {
    scrollSelectedDateIntoView();
  }
}

function onDateWheelScroll() {
  if (dateScrollRafId) {
    cancelAnimationFrame(dateScrollRafId);
  }

  dateScrollRafId = requestAnimationFrame(() => {
    updatePickerItemPresentation();
  });
}

function getUniqueTypes() {
  const map = new Map();

  quizItems.forEach((item) => {
    item.types.forEach((type) => {
      if (!map.has(type)) {
        map.set(type, []);
      }
      map.get(type).push(item);
    });
  });

  return [...map.entries()]
    .map(([type, items]) => ({
      type,
      items,
      count: items.length
    }))
    .sort((a, b) => a.type.localeCompare(b.type, "ko"));
}

function shuffle(items) {
  const cloned = [...items];
  for (let i = cloned.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [cloned[i], cloned[j]] = [cloned[j], cloned[i]];
  }
  return cloned;
}

function setMessage(target, text) {
  if (target) {
    target.textContent = text;
  }
}

function showDashboard(message = "") {
  dashboardView.classList.remove("hidden");
  quizView.classList.add("hidden");
  setMessage(dashboardMessage, message);
  renderDashboard();
}

function showQuiz() {
  dashboardView.classList.add("hidden");
  quizView.classList.remove("hidden");
}

function startSession({ mode, date = "", items = [] }) {
  const safeItems = Array.isArray(items) ? items.filter(Boolean) : [];

  if (safeItems.length === 0) {
    currentSession = null;
    showDashboard("표시할 퀴즈가 없습니다.");
    return;
  }

  currentSession = {
    mode,
    date,
    items: safeItems
  };
  lastFinishedStudy = null;
  currentIndex = 0;
  revealed = false;
  finishPanel.classList.add("hidden");
  updateQuizControls();
  showQuiz();
  renderCurrentCard();
}

function startDateSession(date) {
  const items = quizItems.filter((item) => item.date === date);
  modeLabel.textContent = `${formatDateLabel(date)} 퀴즈`;
  selectDate(date);
  startSession({ mode: "date", date, items });
}

function startTypeSession(type) {
  const items = shuffle(quizItems.filter((item) => item.types.includes(type)));
  modeLabel.textContent = `${type} 학습`;
  startSession({ mode: "type", date: type, items });
}

function startRandomSession() {
  modeLabel.textContent = "랜덤 퀴즈";
  startSession({ mode: "random", items: shuffle(quizItems) });
}

function finishDateSession() {
  if (!currentSession || currentSession.mode !== "date" || !currentSession.date) {
    return;
  }

  lastFinishedStudy = {
    mode: currentSession.mode,
    key: currentSession.date
  };
  if (!completedDates.includes(currentSession.date)) {
    completedDates = [...completedDates, currentSession.date];
    saveCompletedDates();
  }
}

function renderDashboard() {
  const groups = getUniqueDates();
  const types = getUniqueTypes();
  const totalCount = quizItems.length;
  const completedCount = completedDates.filter((date) => groups.some((group) => group.date === date)).length;

  dashboardSummary.textContent = totalCount > 0
    ? `총 ${groups.length}개 날짜, ${totalCount}문제 / 완료 ${completedCount}개 날짜`
    : "표시할 데이터가 없습니다.";
  typeSummary.textContent = types.length > 0 ? `${types.length}개 유형` : "표시할 데이터가 없습니다.";

  dateGrid.innerHTML = "";
  typeGrid.innerHTML = "";

  if (groups.length === 0) {
    const empty = document.createElement("p");
    empty.className = "message";
    empty.textContent = "quizData가 비어 있습니다. data.js를 확인해 주세요.";
    dateGrid.appendChild(empty);
    selectedDate = "";
    dateStartButton.disabled = true;
    return;
  }

  selectedDate = groups.some((group) => group.date === selectedDate) ? selectedDate : (groups[0]?.date || "");

  const topSpacer = document.createElement("div");
  topSpacer.className = "picker-spacer";
  dateGrid.appendChild(topSpacer);

  groups.forEach((group) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "date-button picker-item";
    button.id = `picker-${cssSafeId(group.date)}`;
    button.dataset.date = group.date;
    button.setAttribute("role", "option");
    button.setAttribute("aria-selected", String(group.date === selectedDate));
    if (completedDates.includes(group.date)) {
      button.classList.add("completed");
    }
    if (group.date === selectedDate) {
      button.classList.add("selected");
    }
    button.innerHTML = `
      <span class="date-label">${escapeHtml(formatDateLabel(group.date))}</span>
      <span class="date-count">${group.count}문제</span>
    `;
    button.addEventListener("click", () => selectDate(group.date, true));
    dateGrid.appendChild(button);
  });

  const bottomSpacer = document.createElement("div");
  bottomSpacer.className = "picker-spacer";
  dateGrid.appendChild(bottomSpacer);

  dateStartButton.disabled = false;
  updateSelectedDateVisual();
  scrollSelectedDateIntoView("auto");

  if (types.length === 0) {
    const empty = document.createElement("p");
    empty.className = "message";
    empty.textContent = "유형 데이터가 없습니다. 틀린 유형을 확인해 주세요.";
    typeGrid.appendChild(empty);
    return;
  }

  types.forEach((group) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "date-button type-button";
    button.setAttribute("role", "listitem");
    button.innerHTML = `
      <span class="date-label">${escapeHtml(group.type)}</span>
      <span class="date-count">${group.count}문제</span>
    `;
    button.addEventListener("click", () => startTypeSession(group.type));
    typeGrid.appendChild(button);
  });
}

function renderCurrentCard() {
  if (!currentSession || currentSession.items.length === 0) {
    questionText.textContent = "문제가 없습니다.";
    answerText.textContent = "-";
    wrongText.textContent = "-";
    pointText.textContent = "-";
    reasonText.textContent = "-";
    progressLabel.textContent = "0 / 0";
    nextButton.disabled = true;
    revealButton.disabled = true;
    return;
  }

  const item = currentSession.items[currentIndex];
  const total = currentSession.items.length;

  questionText.textContent = item.question || "문제가 없습니다.";
  answerText.textContent = item.answer || "-";
  wrongText.textContent = item.wrong ? `내 문장: ${item.wrong}` : "내 문장: -";
  pointText.innerHTML = item.point ? `핵심 포인트: ${escapeAndHighlightPoint(item.point)}` : "핵심 포인트: -";
  reasonText.textContent = item.reason || "-";
  progressLabel.textContent = `${currentIndex + 1} / ${total}`;

  quizCard.classList.remove("is-flipped");
  revealed = false;
  nextButton.disabled = true;
  revealButton.disabled = false;
  revealButton.textContent = "정답 보기";
  quizCard.setAttribute("aria-label", `퀴즈 카드 ${currentIndex + 1}번`);
}

function renderFinishPanel() {
  const isRetryable = Boolean(lastFinishedStudy);
  finishPanel.classList.remove("hidden");
  shuffleRetryButton.hidden = !isRetryable;
  shuffleRetryButton.disabled = !isRetryable;
}

function revealCard() {
  if (!currentSession || revealed) {
    return;
  }

  revealed = true;
  quizCard.classList.add("is-flipped");
  revealButton.textContent = "카드 닫기";
  nextButton.disabled = false;
}

function hideCard() {
  if (!currentSession) {
    return;
  }

  revealed = false;
  quizCard.classList.remove("is-flipped");
  revealButton.textContent = "정답 보기";
  nextButton.disabled = true;
}

function goToNextCard() {
  if (!currentSession) {
    return;
  }

  if (currentIndex < currentSession.items.length - 1) {
    currentIndex += 1;
    renderCurrentCard();
    return;
  }

  if (currentSession.mode === "date") {
    finishDateSession();
  }

  const finishedStudy = {
    mode: currentSession.mode,
    key: currentSession.date
  };
  if (finishedStudy.key) {
    lastFinishedStudy = finishedStudy;
  }
  currentSession = null;
  renderFinishPanel();
  quizCard.classList.add("is-flipped");
  revealButton.disabled = true;
  nextButton.disabled = true;
  modeLabel.textContent = "완료";
  progressLabel.textContent = `${currentIndex + 1} / ${currentIndex + 1}`;
}

function updateQuizControls() {
  revealButton.disabled = false;
  nextButton.disabled = true;
}

randomStartButton.addEventListener("click", () => {
  if (quizItems.length === 0) {
    showDashboard("데이터가 없어 랜덤 퀴즈를 시작할 수 없습니다.");
    return;
  }

  startRandomSession();
});

dateGrid.addEventListener("scroll", onDateWheelScroll, { passive: true });

dateStartButton.addEventListener("click", () => {
  const date = selectedDate || getUniqueDates()[0]?.date || "";
  if (!date) {
    showDashboard("선택할 날짜가 없습니다.");
    return;
  }

  startDateSession(date);
});

backButton.addEventListener("click", () => {
  currentSession = null;
  finishPanel.classList.add("hidden");
  showDashboard("메인으로 돌아왔습니다.");
});

shuffleRetryButton.addEventListener("click", () => {
  if (!lastFinishedStudy) {
    showDashboard("다시 풀 문제를 찾지 못했습니다.");
    return;
  }

  const items = lastFinishedStudy.mode === "type"
    ? shuffle(quizItems.filter((item) => item.types.includes(lastFinishedStudy.key)))
    : shuffle(quizItems.filter((item) => item.date === lastFinishedStudy.key));

  if (items.length === 0) {
    showDashboard("다시 풀 문제를 찾지 못했습니다.");
    return;
  }

  finishPanel.classList.add("hidden");
  if (lastFinishedStudy.mode === "type") {
    startSession({ mode: "type", date: lastFinishedStudy.key, items });
    modeLabel.textContent = `${lastFinishedStudy.key} 셔플 재도전`;
  } else {
    startSession({ mode: "date", date: lastFinishedStudy.key, items });
    modeLabel.textContent = `${formatDateLabel(lastFinishedStudy.key)} 셔플 재도전`;
  }
});

returnButton.addEventListener("click", () => {
  currentSession = null;
  lastFinishedStudy = null;
  finishPanel.classList.add("hidden");
  showDashboard("메인으로 돌아왔습니다.");
});

quizCard.addEventListener("click", () => {
  if (!currentSession) {
    return;
  }

  if (revealed) {
    hideCard();
  } else {
    revealCard();
  }
});

revealButton.addEventListener("click", () => {
  if (!currentSession) {
    return;
  }

  if (revealed) {
    hideCard();
  } else {
    revealCard();
  }
});

nextButton.addEventListener("click", () => {
  goToNextCard();
});

document.addEventListener("keydown", (event) => {
  if (quizView.classList.contains("hidden")) {
    return;
  }

  if (event.key === "Escape") {
    hideCard();
  }

  if (event.key === "Enter" || event.key === " ") {
    if (document.activeElement === quizCard || document.activeElement === revealButton) {
      event.preventDefault();
      if (revealed) {
        hideCard();
      } else {
        revealCard();
      }
    }
  }
});

renderDashboard();
showDashboard(quizItems.length > 0 ? "날짜를 선택하거나 랜덤 시작을 눌러보세요." : "quizData를 찾지 못했습니다.");
